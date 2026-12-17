"""Building helpers: walls with real recesses, parapets, stairs, railings. Front of every building is -Y here, +Z in the GLB."""
from kit import *

ALL = {'-x', '+x', '-y', '+y', '-z', '+z'}


def slab(x0, x1, y0, y1, z0, z1, m, hide='-z'):
    return drop(box(x0, x1, y0, y1, z0, z1, m), *[h for h in hide.split() if h])


def wall(p, a, b, z0, z1, m, holes=(), depth=.16, shade=.42, shademat='trim', reveal=None):
    """Wall from a to b (plan points, outside on the right-hand side). holes: (from, to, low, high, kind)
    kind: 'win' glass with a mullion and a sunshade, 'winp' the same without sunshade, 'door', 'shut' roller shutter, 'void' dark opening,
    'flat' and 'flatp' glass laid on the wall with and without a sunshade."""
    A, B = Vector((*a, 0)), Vector((*b, 0)); u = (B - A).normalized(); L = (B - A).length; n = Vector((u.y, -u.x, 0))
    P = lambda s, z, o=0: A + u * s + n * o + Vector((0, 0, z))
    Q = lambda s0, s1, h0, h1, mm, o=0: p.add(face([P(s0, h0, o), P(s1, h0, o), P(s1, h1, o), P(s0, h1, o)], mm, n))
    def hood(s0, s1, h1):
        v = [P(s0 - .15, h1 + .06), P(s1 + .15, h1 + .06), P(s1 + .15, h1 + .02, shade), P(s0 - .15, h1 + .02, shade)]
        w = [q + Vector((0, 0, .09)) for q in v]
        p.add(fixn(poly(v + w, [(0, 1, 2, 3), (4, 5, 6, 7), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)], shademat)))
    for h in holes:      # cheap windows laid on the wall, for the sides few people look at
        if h[4][:4] == 'flat':
            Q(h[0], h[1], h[2], h[3], 'glass', .04)
            if h[4] == 'flat': hood(h[0], h[1], h[3])
    s = 0
    for h in sorted(q for q in holes if q[4][:4] != 'flat'):
        s0, s1, h0, h1, kind = h[:5]
        if s0 > s: Q(s, s0, z0, z1, m)
        if h0 > z0: Q(s0, s1, z0, h0, m)
        if h1 < z1: Q(s0, s1, h1, z1, m)
        r = reveal or m; d = -(depth if kind != 'void' else depth * 4)
        p.add(face([P(s0, h0), P(s0, h0, d), P(s0, h1, d), P(s0, h1)], r, u), face([P(s1, h0), P(s1, h0, d), P(s1, h1, d), P(s1, h1)], r, -u),
              face([P(s0, h1), P(s0, h1, d), P(s1, h1, d), P(s1, h1)], r, (0, 0, -1)))
        if h0 > z0 + .01: p.add(face([P(s0, h0), P(s0, h0, d), P(s1, h0, d), P(s1, h0)], r, (0, 0, 1)))
        Q(s0, s1, h0, h1, {'win': 'glass', 'winp': 'glass', 'door': 'door', 'shut': h[5] if len(h) > 5 else 'shutter', 'void': 'glass'}[kind], d)
        if kind in ('win', 'winp'):
            c = (s0 + s1) / 2; Q(c - .035, c + .035, h0, h1, 'trim', d + .02)
        if kind == 'shut':
            for k in (.25, .5, .75): Q(s0, s1, h0 + (h1 - h0) * k - .025, h0 + (h1 - h0) * k + .025, 'glass', d + .01)
        if kind == 'win':
            hood(s0, s1, h1)
        s = s1
    if s < L: Q(s, L, z0, z1, m)


def shell(p, x0, x1, y0, y1, z0, z1, m, front=(), right=(), back=(), left=(), **k):
    wall(p, (x0, y0), (x1, y0), z0, z1, m, front, **k); wall(p, (x1, y0), (x1, y1), z0, z1, m, right, **k)
    wall(p, (x1, y1), (x0, y1), z0, z1, m, back, **k); wall(p, (x0, y1), (x0, y0), z0, z1, m, left, **k)


def rect(x0, x1, y0, y1, z, o=0): return [(x0 - o, y0 - o, z), (x1 + o, y0 - o, z), (x1 + o, y1 + o, z), (x0 - o, y1 + o, z)]


def parapet(p, x0, x1, y0, y1, z, h, m, cap='trim', roof='roof', t=.18):
    """Roof deck with an upstand and a chamfered coping that catches the light."""
    R = [rect(x0, x1, y0, y1, z), rect(x0, x1, y0, y1, z + h - .12), rect(x0, x1, y0, y1, z + h - .12, .05), rect(x0, x1, y0, y1, z + h - .03, .05),
         rect(x0, x1, y0, y1, z + h, 0), rect(x0, x1, y0, y1, z + h, -t), rect(x0, x1, y0, y1, z + .02, -t)]
    ms = [m, cap, cap, cap, cap, m]
    b = loft(R, lambda i, k: ms[i], False)
    # loft is an open ring: orient by hand
    b.normal_update()
    f0 = max(b.faces, key=lambda f: f.calc_center_median().z * 1 if abs(f.normal.z) > .9 and f.calc_center_median().z > z + h - .02 else -1)
    if f0.normal.z < 0: bmesh.ops.reverse_faces(b, faces=b.faces[:])
    p.add(b, face(rect(x0, x1, y0, y1, z + .02, -t), roof, (0, 0, 1)))


def ledge(p, x0, x1, y0, y1, z0, z1, o, m='trim'):
    """Projecting floor band all the way round."""
    b = loft([rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z0, o), rect(x0, x1, y0, y1, z1, o), rect(x0, x1, y0, y1, z1)], m, False)
    b.normal_update()
    f = min(b.faces, key=lambda f: f.calc_center_median().z)
    if f.normal.z > 0: bmesh.ops.reverse_faces(b, faces=b.faces[:])
    p.add(b)


def water_tank(p, x, y, z, r=.6, h=1.25, stand=.5, m='tank', segs=8):
    if stand: p.add(slab(x - r * .9, x + r * .9, y - r * .9, y + r * .9, z, z + stand, 'wall'))
    z += stand
    p.add(lathe([(r, z), (r, z + h * .78), (r * .45, z + h * .98), (0, z + h * 1.06)], segs, m, 'z', (x, y, 0)))


def rail(p, pts, z, h, m='metal', gap=.45):
    """Open railing along plan points."""
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        L = math.hypot(bx - ax, by - ay); n = max(1, round(L / gap))
        along = abs(bx - ax) > abs(by - ay); t = .03
        x0, x1, y0, y1 = min(ax, bx), max(ax, bx), min(ay, by), max(ay, by)
        e = (x0, x1, y0 - t, y0 + t) if along else (x0 - t, x0 + t, y0, y1)
        p.add(drop(box(*e, z + h - .07, z + h, m), *(('-x', '+x') if along else ('-y', '+y'))))
        for i in range(n + 1):
            q = Vector((ax, ay, 0)).lerp(Vector((bx, by, 0)), i / n)
            p.add(tube([(q.x, q.y, z), (q.x, q.y, z + h - .07)], .028, 3, m, False))


def stair(p, x0, x1, y0, y1, z0, z1, n, m, up='+y'):
    """Solid flight running along y."""
    for i in range(n):
        a, b = y0 + (y1 - y0) * i / n, y0 + (y1 - y0) * (i + 1) / n
        lo, hi = min(a, b), max(a, b)
        zt = z0 + (z1 - z0) * (i + 1) / n
        p.add(drop(box(x0, x1, lo, hi, max(z0 - .05, zt - 1.0) if i > 3 else z0 - .05, zt, m), '+y' if y1 > y0 else '-y', '-x'))


VIEWS = [(-.8, -1, .55), (.9, 1, .6), (0, -1, .1), (1, -.45, .28)]
