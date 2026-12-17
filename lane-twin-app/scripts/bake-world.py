#!/usr/bin/env python3
"""Bake the lane's real terrain, roads, rivers and routes into public/world.
Elevation: Terrarium tiles (Mapzen, AWS Open Data). Roads, rivers, routes: OpenStreetMap (ODbL), via Overpass and OSRM.
Run: python3 -I scripts/bake-world.py <dir with osm.json, potato-airport.json, vaccine-airport.json>"""
import io, json, math, os, sys, urllib.request
import numpy as np
from PIL import Image

W, S, E, N = 72.35, 22.85, 73.55, 23.85
LON0, LAT0, M = 72.95, 23.35, 90.0               # 1 world unit = 90 m of map
KX, KZ = 111320 * math.cos(math.radians(LAT0)) / M, 110574 / M
GRID = 400
src, out = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'world')
xy = lambda lon, lat: ((lon - LON0) * KX, -(lat - LAT0) * KZ)

Z = 10
tx = lambda lon: (lon + 180) / 360 * 2**Z
ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2**Z
x0, x1, y0, y1 = int(tx(W)), int(tx(E)), int(ty(N)), int(ty(S))
mosaic = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256))
for x in range(x0, x1 + 1):
    for y in range(y0, y1 + 1):
        req = urllib.request.Request(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{x}/{y}.png', headers={'User-Agent': 'lane-twin-demo'})
        a = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=40).read())).convert('RGB')).astype(float)
        mosaic[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768

def blur(a, r):
    k = np.ones(2 * r + 1) / (2 * r + 1)
    for _ in range(2):
        a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, 'edge'), k, 'valid'), 0, a)
        a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, 'edge'), k, 'valid'), 1, a)
    return a

m = blur(mosaic, 1)
grid = np.zeros((GRID, GRID))
for j in range(GRID):
    fy = (ty(N + (S - N) * j / (GRID - 1)) - y0) * 256 - 0.5
    for i in range(GRID):
        fx = (tx(W + (E - W) * i / (GRID - 1)) - x0) * 256 - 0.5
        a, b = int(np.clip(fy, 0, m.shape[0] - 2)), int(np.clip(fx, 0, m.shape[1] - 2))
        u, v = min(max(fy - a, 0), 1), min(max(fx - b, 0), 1)
        grid[j, i] = (m[a, b] * (1 - v) + m[a, b + 1] * v) * (1 - u) + (m[a + 1, b] * (1 - v) + m[a + 1, b + 1] * v) * u
np.round(np.clip(grid, 0, 6000) * 10).astype('<u2').tofile(os.path.join(out, 'height.bin'))

def simplify(p, tol):
    if len(p) < 3: return p
    (ax, ay), (bx, by) = p[0], p[-1]
    L = math.hypot(bx - ax, by - ay) or 1e-9
    d = [abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / L if L > 1e-6 else math.hypot(x - ax, y - ay) for x, y in p[1:-1]]
    k = max(range(len(d)), key=d.__getitem__)
    return simplify(p[:k + 2], tol)[:-1] + simplify(p[k + 1:], tol) if d[k] > tol else [p[0], p[-1]]
flat = lambda p: [round(c, 1) for q in p for c in q]
inside = lambda q: W <= q[0] <= E and S <= q[1] <= N

roads, rivers = [], []
for e in json.load(open(os.path.join(src, 'osm.json')))['elements']:
    run = []
    for g in e['geometry'] + [None]:
        if g and inside((g['lon'], g['lat'])): run.append(xy(g['lon'], g['lat'])); continue
        if len(run) > 1:
            p = simplify(run, 0.5)
            if 'waterway' in e['tags']: rivers.append(flat(p))
            else: roads.append(flat(p))
        run = []
json.dump({'source': 'OpenStreetMap contributors, ODbL', 'roads': roads, 'rivers': rivers}, open(os.path.join(out, 'lines.json'), 'w'), separators=(',', ':'))

routes = {}
for name in ('potato-airport', 'vaccine-airport'):
    r = json.load(open(os.path.join(src, name + '.json')))['routes'][0]
    routes[name] = {'km': round(r['distance'] / 1000, 1), 'hours': round(r['duration'] / 3600, 2),
                    'line': flat(simplify([xy(*c) for c in r['geometry']['coordinates']], 0.25))}
json.dump({'source': 'OSRM public router, OpenStreetMap data, 2026-12-17', **routes}, open(os.path.join(out, 'routes.json'), 'w'), separators=(',', ':'))
json.dump({'grid': GRID, 'minX': xy(W, N)[0], 'maxX': xy(E, N)[0], 'minZ': xy(W, N)[1], 'maxZ': xy(W, S)[1], 'unit': 0.1,
           'lowest': float(grid.min()), 'highest': float(grid.max()), 'source': 'Terrarium elevation tiles, Mapzen, AWS Open Data'}, open(os.path.join(out, 'terrain.json'), 'w'))
print('height', grid.min(), grid.max(), 'roads', len(roads), 'rivers', len(rivers), {k: (v['km'], len(v['line']) // 2) for k, v in routes.items()})
