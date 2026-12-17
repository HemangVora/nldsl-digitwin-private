"""Reads every town, vehicle and farm GLB: nodes, size, triangles, materials, and that wheels can spin about local Z."""
import json, struct, glob, os, sys
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'public', 'models'))
LIM = {'veh': 3500, 'town': 700, 'farm': 900}
for p in sorted(sum((glob.glob(f'{R}/{k}-*.glb') for k in LIM), [])):
    b = open(p, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); A = g['accessors']
    tris = 0; lo = [9e9] * 3; hi = [-9e9] * 3; wheels = []; bad = []; other = []
    def walk(i, o):
        global tris
        nd = g['nodes'][i]; t = [a + c for a, c in zip(o, nd.get('translation', (0, 0, 0)))]
        if 'rotation' in nd or 'scale' in nd: bad.append(nd['name'] + ' has rotation/scale')
        if 'mesh' in nd:
            l = [9e9] * 3; h = [-9e9] * 3
            for q in g['meshes'][nd['mesh']]['primitives']:
                tris += A[q['indices']]['count'] // 3; a = A[q['attributes']['POSITION']]
                l = [min(x, y) for x, y in zip(l, a['min'])]; h = [max(x, y) for x, y in zip(h, a['max'])]
            for k in range(3): lo[k] = min(lo[k], l[k] + t[k]); hi[k] = max(hi[k], h[k] + t[k])
            if nd['name'].startswith('wheel'):
                wheels.append(nd['name']); e = [y - x for x, y in zip(l, h)]
                if abs(e[0] - e[1]) > .06 * e[0] or e[2] > e[0] or abs(l[0] + h[0]) > .03 or abs(l[1] + h[1]) > .03: bad.append(f"{nd['name']} not centred on Z: {l} {h}")
                if abs(t[1] + l[1]) > .06: bad.append(f"{nd['name']} off the ground by {t[1] + l[1]:.3f}")
            else: other.append(nd['name'])
        for c in nd.get('children', []): walk(c, t)
    for i in g['scenes'][0]['nodes']: walk(i, (0, 0, 0))
    k = os.path.basename(p).split('-')[0]
    if tris > LIM[k]: bad.append(f'OVER {LIM[k]}')
    if 'images' in g: bad.append('has images')
    if abs(lo[1]) > .06: bad.append(f'bottom at {lo[1]:.2f}')
    if k == 'veh' and 'paint' not in [m['name'] for m in g['materials']]: bad.append('no paint')
    print(f"{os.path.basename(p):16} {len(b)/1024:6.0f}KB {tris:5}t  {'x'.join(f'{y-x:.2f}' for x, y in zip(lo, hi))}  x[{lo[0]:.2f},{hi[0]:.2f}] {other} {wheels} mats={[m['name'] for m in g['materials']]} {bad or 'ok'}")
