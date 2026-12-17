"""Small modelling kit shared by the vehicle, town and farm scripts.
Blender space: X along the vehicle (front at -X), Y across, Z up. The GLB is Y up, so a wheel axle along Blender Y is local Z there."""
import bpy, bmesh, math, os, random
import numpy as np
from mathutils import Vector, Matrix

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
MATS = {}      # name -> (index, material)
PARTS = []

bpy.ops.wm.read_factory_settings(use_empty=True)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]


def mat(name, hexa, rough=.6, metal=0.0, emit=0.0, double=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    c = (*lin(hexa), 1)
    b.inputs['Base Color'].default_value = c
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = c
        b.inputs['Emission Strength'].default_value = emit
    m.diffuse_color = c
    m.use_backface_culling = not double
    MATS[name] = (len(MATS), m)


def mi(name):
    return MATS[name][0]


def common():
    mat('glass', '1B262B', .12, .1)
    mat('dark', '24262A', .7)
    mat('rubber', '1A1A1B', .9)
    mat('metal', 'A9ABA8', .38, .7)
    mat('lamp', 'F1EAD2', .25, 0, .15)
    mat('lamp-red', 'A8231C', .3, 0, .1)


# ---------- raw shapes, each returns a bmesh ----------
def poly(verts, faces, m):
    bm = bmesh.new()
    vs = [bm.verts.new(v) for v in verts]
    for i, f in enumerate(faces):
        fc = bm.faces.new([vs[k] for k in f])
        fc.material_index = mi(m if isinstance(m, str) else m[i])
    return bm


def fixn(bm):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return bm


def box(x0, x1, y0, y1, z0, z1, m):
    v = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    return fixn(poly(v, f, m))


def prism(pts, y0, y1, m, axis='y'):
    """Outline (x,z) pushed along y; axis 'x': outline (y,z) along x; axis 'z': outline (x,y) along z."""
    n = len(pts)
    put = {'y': lambda a, b, c: (a, c, b), 'x': lambda a, b, c: (c, a, b), 'z': lambda a, b, c: (a, b, c)}[axis]
    v = [put(a, b, y0) for a, b in pts] + [put(a, b, y1) for a, b in pts]
    f = [tuple(range(n)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return fixn(poly(v, f, m))


def loft(rings, m, caps=True, closed=True):
    """rings: equal-length vertex lists. m: a name, or fn(ring, k) -> name."""
    n = len(rings[0])
    v = [p for r in rings for p in r]
    f, ms = [], []
    g = m if callable(m) else (lambda i, k: m)
    for i in range(len(rings) - 1):
        for k in range(n if closed else n - 1):
            f.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
            ms.append(g(i, k))
    if caps:
        f += [tuple(range(n)), tuple(range((len(rings) - 1) * n, len(rings) * n))]
        ms += [g(0, -1), g(len(rings) - 2, -1)]
    return fixn(poly(v, f, ms))


def lathe(prof, segs, m, axis='y', at=(0, 0, 0)):
    """prof: [(r, h)] spun about axis. r = 0 closes with a fan. m: name or one name per step."""
    bm = bmesh.new()
    rows = []
    for r, h in prof:
        row = []
        for s in range(segs if r > 1e-6 else 1):
            a = 2 * math.pi * s / segs
            c, d = r * math.cos(a), r * math.sin(a)
            p = {'y': (c, h, d), 'z': (c, d, h), 'x': (h, c, d)}[axis]
            row.append(bm.verts.new(Vector(p) + Vector(at)))
        rows.append(row)
    for i in range(len(rows) - 1):
        a, b = rows[i], rows[i + 1]
        mm = mi(m if isinstance(m, str) else m[i])
        for s in range(segs):
            t = (s + 1) % segs
            if len(a) == 1 and len(b) == 1: continue
            if len(a) == 1: f = bm.faces.new((a[0], b[s], b[t]))
            elif len(b) == 1: f = bm.faces.new((a[s], a[t], b[0]))
            else: f = bm.faces.new((a[s], a[t], b[t], b[s]))
            f.material_index = mm
    return fixn(bm)


def tube(path, r, segs, m, caps=True, phase=0.0):
    """Tube along a polyline. r: number, or one per point, each a number or (across, along) half sizes."""
    P = [Vector(p) for p in path]
    R = list(r) if isinstance(r, (list, tuple)) else [r] * len(P)
    T = [(P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized() for i in range(len(P))]
    ref = Vector((0, 1, 0)) if abs(T[0].y) < .85 else Vector((1, 0, 0))
    rings = []
    for p, t, q in zip(P, T, R):
        u = (ref - t * ref.dot(t)).normalized()
        w = t.cross(u)
        ref = u
        a, b = q if isinstance(q, tuple) else (q, q)
        rings.append([p + u * a * math.cos(2 * math.pi * (k + phase) / segs) + w * b * math.sin(2 * math.pi * (k + phase) / segs)
                      for k in range(segs)])
    return loft(rings, m, caps)


def ball(at, size, m, segs=8, rows=5, top=False):
    """Ellipsoid. top: only the upper part (a cap of hair, a dome)."""
    a, b, c = size
    lo = .5 if top else 0
    prof = []
    for i in range(rows + 1):
        t = math.pi * (1 - (lo * 0 + i / rows * (.56 if top else 1)))
        prof.append((math.sin(t), -math.cos(t)) if not top else (math.sin(math.pi * .56 * (1 - i / rows)), math.cos(math.pi * .56 * (1 - i / rows))))
    if not top: prof[0] = (0, prof[0][1])
    prof[-1] = (0, prof[-1][1])
    bm = lathe(prof, segs, m, 'z')
    bmesh.ops.transform(bm, matrix=Matrix.Translation(at) @ Matrix.Diagonal((a, b, c, 1)), verts=bm.verts[:])
    return bm


def face(pts, m, d):
    """One flat polygon turned towards d."""
    bm = poly(pts, [tuple(range(len(pts)))], m)
    bm.normal_update()
    for f in bm.faces:
        if f.normal.dot(Vector(d)) < 0: f.normal_flip()
    return bm


# ---------- changes ----------
def bevel(bm, off, seg=1, angle=35, where=None):
    e = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(angle) and (not where or where(e))]
    bmesh.ops.bevel(bm, geom=e, offset=off, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True, material=-1)
    return bm


def drop(bm, *dirs):
    """Remove faces nobody sees, by outward direction."""
    bm.normal_update()
    d = {'-x': (-1, 0, 0), '+x': (1, 0, 0), '-y': (0, -1, 0), '+y': (0, 1, 0), '-z': (0, 0, -1), '+z': (0, 0, 1)}
    kill = [f for f in bm.faces if any(f.normal.dot(Vector(d[k])) > .97 for k in dirs)]
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    return bm


def move(bm, at=(0, 0, 0), rx=0, ry=0, rz=0, scale=1):
    M = Matrix.Translation(at) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Scale(scale, 4)
    bmesh.ops.transform(bm, matrix=M, verts=bm.verts[:])
    return bm


def tint(bm, m, direction, dot=.7):
    bm.normal_update()
    d = Vector(direction).normalized()
    for f in bm.faces:
        if f.normal.dot(d) > dot: f.material_index = mi(m)
    return bm


def join(*bms):
    out = bmesh.new()
    for b in bms:
        me = bpy.data.meshes.new('t')
        b.to_mesh(me); b.free()
        out.from_mesh(me)
        bpy.data.meshes.remove(me)
    return out


def _ob(bm):
    me = bpy.data.meshes.new('t')
    bm.to_mesh(me); bm.free()
    for _, m in MATS.values(): me.materials.append(m)
    o = bpy.data.objects.new('t', me)
    bpy.context.collection.objects.link(o)
    return o


def cut(bm, *cutters):
    """Boolean difference. The cutter's own materials line the hole, so a window cutter carries its glass."""
    a, b = _ob(bm), _ob(join(*cutters))
    md = a.modifiers.new('b', 'BOOLEAN')
    md.operation, md.object, md.solver = 'DIFFERENCE', b, 'EXACT'
    ev = a.evaluated_get(bpy.context.evaluated_depsgraph_get())
    out = bmesh.new()
    me = ev.to_mesh(); out.from_mesh(me); ev.to_mesh_clear()
    for o in (a, b): bpy.data.objects.remove(o)
    bmesh.ops.dissolve_limit(out, angle_limit=.002, verts=out.verts[:], edges=out.edges[:], delimit={'MATERIAL'})
    return out


def pane(x0, x1, y0, y1, z0, z1, inward, frame='dark', glass='glass'):
    """Window cutter whose inner face is glass. inward: direction pointing into the body."""
    return tint(box(x0, x1, y0, y1, z0, z1, frame), glass, inward)


# ---------- nodes ----------
class Part:
    def __init__(self, name, at=(0, 0, 0), parent=None):
        self.name, self.at, self.parent, self.bm, self.ob = name, Vector(at), parent, bmesh.new(), None
        PARTS.append(self)

    def __iadd__(self, b):
        self.add(b); return self

    def add(self, *bms, mirror=False):
        for b in bms:
            me = bpy.data.meshes.new('t')
            b.to_mesh(me); b.free()
            self.bm.from_mesh(me)
            if mirror:
                me.transform(Matrix.Diagonal((1, -1, 1, 1))); me.flip_normals()
                self.bm.from_mesh(me)
            bpy.data.meshes.remove(me)

    def build(self, smooth=50):
        bm = self.bm
        bmesh.ops.transform(bm, matrix=Matrix.Translation(-self.at), verts=bm.verts[:])
        bm.normal_update()
        for f in bm.faces: f.smooth = True
        for e in bm.edges:
            e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < math.radians(smooth) 
        o = _ob(bm)
        o.name = o.data.name = self.name
        used = sorted({p.material_index for p in o.data.polygons})
        names = list(MATS)
        idx = [p.material_index for p in o.data.polygons]
        o.data.materials.clear()
        for u in used: o.data.materials.append(MATS[names[u]][1])
        o.data.polygons.foreach_set('material_index', [used.index(i) for i in idx])
        w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = True; w.weight = 80
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier='w')
        self.ob = o


CLONES = []


def wheel(name, r, w, at, side, segs=18, holes=6, rim=.6, rimmat='metal', parent=None, lugs=0, dual=False, hub=.16, dish=.25, hubdark=True):
    """Wheel with its axle along Y and its visible face towards side (-1 or +1). Node rotation stays identity."""
    p = Part(name, (0, 0, 0), parent)
    p.place = Vector(at)
    h, rr, b = w / 2, r * rim, min(.03, r * .08)
    d = h * (1 - dish)
    prof = [(0, -h * .6), (r - b, -h), (r, -h + b)]
    ms = ['dark', 'rubber']
    if dual:
        prof += [(r, -h * .12), (r * .84, 0), (r, h * .12)]; ms += ['rubber'] * 3
    prof += [(r, h - b * 1.6), (r - b * 1.6, h), (rr, h * .88), (rr * .86, d), (0, d)]
    ms += ['rubber', 'rubber', 'rubber', rimmat, rimmat]
    bm = lathe(prof, segs, ms)
    bm = join(bm, lathe([(r * hub, d), (r * hub * .8, h * 1.02), (0, h * 1.02)], 8, 'dark' if hubdark else rimmat))
    for i in range(holes):
        a = 2 * math.pi * (i + .5) / holes
        s = rr * min(.2, 1.5 / holes)
        R0, R1 = rr * .46, rr * .78
        k = lambda R: d + .006
        v = []
        for R, q in ((R0, -s * .7), (R1, -s), (R1, s), (R0, s * .7)):
            v.append((R * math.cos(a) - q * math.sin(a), k(R), R * math.sin(a) + q * math.cos(a)))
        q = poly(v, [(0, 1, 2, 3)], 'dark'); q.normal_update()
        if list(q.faces)[0].normal.y < 0: bmesh.ops.reverse_faces(q, faces=q.faces[:])
        bm = join(bm, q)
    for i in range(lugs):
        a = math.pi * 2 * (i + (.5 if i % 2 else 0) * 0) / lugs
        s = 1 if i % 2 else -1
        L = box(r - .03, r + .03, -.034, .034, -h * .5, h * .5, 'rubber')
        drop(L, '-x')
        move(L, rx=math.pi / 2 + s * .5)
        move(L, (0, s * h * .4, 0))
        move(L, ry=a)
        bm = join(bm, L)
    if side < 0:
        bmesh.ops.transform(bm, matrix=Matrix.Diagonal((1, -1, 1, 1)), verts=bm.verts[:])
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    p.add(bm)
    return p


def clone(name, src, at, parent=None):
    CLONES.append((name, src, Vector(at), parent))


def person(part, hip, knees, feet, chest, head, hands, elbows, shirt='shirt', trousers='trousers', hair='hair', helmet=None, face=(-1, 0)):
    """Seated rider from joint positions; the right-hand side (y < 0) is listed and y > 0 is mirrored."""
    H, C, D = Vector(hip), Vector(chest), Vector(head)
    part.add(tube([H - Vector((0, 0, .09)), H + Vector((0, 0, .04)), H.lerp(C, .5), C, C + (D - C) * .32, C + (D - C) * .5],
                  [(.14, .11), (.175, .13), (.16, .115), (.195, .125), (.13, .09), (.05, .05)], 8, shirt))
    part.add(tube([C + (D - C) * .4, D], [.052, .05], 6, 'skin', False))
    part.add(ball(D + Vector((0, 0, .02)), (.095, .078, .125), 'skin', 8, 5))
    if helmet:
        h = ball(D + Vector((.012, 0, .03)), (.145, .128, .165), helmet, 12, 7)
        h.normal_update()
        for f in h.faces:
            if f.normal.x < -.45 and -.5 < f.normal.z < .42: f.material_index = mi('glass')
        part.add(h)
    else:
        part.add(ball(D + Vector((.016, 0, .045)), (.1, .087, .118), hair, 8, 3, True))
    for s in (-1, 1):
        f = lambda p: Vector((p[0], p[1] * -s, p[2])) if s > 0 else Vector(p)
        k, a = f(knees), f(feet)
        part.add(tube([H + Vector((0, s * .09, -.01)), (H + Vector((0, s * .09, 0))).lerp(k, .6), k, k.lerp(a, .4), a],
                      [.088, .08, .066, .06, .045], 6, trousers))
        part.add(bevel(box(a.x - .19, a.x + .07, a.y - .045, a.y + .045, a.z - .075, a.z + .01, 'shoes'), .025))
        sh = C + Vector((.0, s * .18, .03))
        e, h = f(elbows), f(hands)
        part.add(tube([sh + Vector((0, -s * .06, .012)), sh.lerp(e, .5), e], [.062, .056, .046], 6, shirt))
        part.add(tube([e, h], [.04, .03], 6, 'skin'))
        part.add(ball(h, (.05, .042, .04), 'skin', 6, 3))


def skin():
    mat('skin', '8A5A3C', .7); mat('hair', '17120F', .8); mat('shoes', '2B2522', .8)


def sack(at, size=(.9, .55, .3), yaw=0, tilt=0, m='sack', rnd=random.Random(4)):
    a, b, c = (s / 2 for s in size)
    b1 = box(-a, a, -b, b, -c, c, m)
    for v in b1.verts: v.co += Vector((rnd.uniform(-.03, .03), rnd.uniform(-.03, .03), rnd.uniform(-.02, .02)))
    bevel(b1, c * .75)
    drop(b1, '-z')
    b1.normal_update()
    bmesh.ops.delete(b1, geom=[f for f in b1.faces if f.normal.z < -.3], context='FACES')
    return move(b1, at, rz=yaw, rx=tilt)


# ---------- output ----------
def finish(name, views=None, smooth=50):
    obs = {}
    for p in PARTS:
        p.build(smooth)
        p.ob.location = getattr(p, 'place', p.at)
        obs[p.name] = p.ob
    for n, src, at, par in CLONES:
        o = bpy.data.objects.new(n, obs[src].data)
        bpy.context.collection.objects.link(o)
        o.location = at; obs[n] = o
    links = [(p.name, p.parent) for p in PARTS] + [(c[0], c[3]) for c in CLONES]
    for n, par in links:
        if par:
            obs[n].parent = obs[par]
            obs[n].location = obs[n].location - obs[par].location
    bpy.context.view_layer.update()
    path = f'{ROOT}/public/models/{name}.glb'
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=False, export_animations=False,
                              export_texcoords=False, export_cameras=False, export_lights=False, export_attributes=False)
    print('OK', name, os.path.getsize(path), flush=True)
    preview(name, list(obs.values()), views)


def preview(name, obs, views):
    pts = [o.matrix_world @ Vector(c) for o in obs for c in o.bound_box]
    lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
    mid, rad = (lo + hi) / 2, (hi - lo).length / 2
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE'
    sc.eevee.taa_render_samples = 32
    sc.eevee.use_raytracing = False
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (.55, .62, .72, 1); bg.inputs[1].default_value = .65
    s = bpy.data.lights.new('s', 'SUN'); s.energy = 4.2; s.angle = .02; s.color = (1, .9, .76)
    so = bpy.data.objects.new('s', s); so.rotation_euler = (math.radians(50), 0, math.radians(-38)); sc.collection.objects.link(so)
    g = bpy.data.meshes.new('g'); R = rad * 30
    g.from_pydata([(-R, -R, 0), (R, -R, 0), (R, R, 0), (-R, R, 0)], [], [(0, 1, 2, 3)])
    gm = bpy.data.materials.new('g'); gm.use_nodes = True
    gb = next(n for n in gm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); gb.inputs['Base Color'].default_value = (.3, .28, .25, 1); gb.inputs['Roughness'].default_value = 1
    g.materials.append(gm); sc.collection.objects.link(bpy.data.objects.new('g', g))
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.lens = 60; cam.data.clip_end = 5000
    W, Hh = 900, 620
    sc.render.resolution_x, sc.render.resolution_y = W, Hh
    views = views or [(-1, -.95, .5), (1, -.9, .75), (0, -1, .08), (-1, 0, .12)]
    tiles = []
    for i, v in enumerate(views):
        d = Vector(v).normalized()
        cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
        # fit: widest of the projected bounds
        q = d.to_track_quat('Z', 'Y').inverted()
        e = [q @ (p - mid) for p in pts]
        need = max(max(abs(p.x) / (36 / 2 / 60), abs(p.y) / (36 / 2 / 60 * Hh / W)) + p.z for p in e)
        cam.location = mid + d * need * 1.1
        f = f'{bpy.app.tempdir}/v{i}.png'
        sc.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f); a = np.empty(W * Hh * 4, np.float32); im.pixels.foreach_get(a); tiles.append(a.reshape(Hh, W, 4))
    sheet = np.concatenate([np.concatenate(tiles[2:4], 1), np.concatenate(tiles[0:2], 1)], 0)
    out = bpy.data.images.new('sheet', W * 2, Hh * 2); out.pixels.foreach_set(sheet.ravel())
    out.filepath_raw = f'{ROOT}/models-src/previews/{name}.png'; out.file_format = 'PNG'; out.save()
