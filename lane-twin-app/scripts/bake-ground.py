#!/usr/bin/env python3
"""Bake real land colour for the 3D world: EOxCloudless 2016 by EOX, CC BY 4.0 (contains modified Copernicus Sentinel data).
Run: python3 -I scripts/bake-ground.py <tile cache folder>"""
import math, os, sys, time, urllib.request
import numpy as np
from PIL import Image, ImageFilter
W, S, E, N, Z = 72.35, 22.85, 73.55, 23.85, 12
cache, out = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'world', 'ground.webp')
tx = lambda lon: (lon + 180) / 360 * 2**Z
ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2**Z
x0, x1, y0, y1 = int(tx(W)), int(tx(E)), int(ty(N)), int(ty(S))
big = Image.new('RGB', ((x1 - x0 + 1) * 256, (y1 - y0 + 1) * 256))
for x in range(x0, x1 + 1):
    for y in range(y0, y1 + 1):
        p = f'{cache}/{Z}/{y}/{x}.jpg'
        if not os.path.exists(p):
            os.makedirs(os.path.dirname(p), exist_ok=True)
            req = urllib.request.Request(f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{Z}/{y}/{x}.jpg', headers={'User-Agent': 'lane-twin-demo'})
            open(p, 'wb').write(urllib.request.urlopen(req, timeout=40).read()); time.sleep(0.05)
        big.paste(Image.open(p).convert('RGB'), ((x - x0) * 256, (y - y0) * 256))
box = ((tx(W) - x0) * 256, (ty(N) - y0) * 256, (tx(E) - x0) * 256, (ty(S) - y0) * 256)
# Latitude is close to linear in tile rows over one degree (under 0.4 %), so a straight crop lines up with the height grid.
im = big.crop(tuple(round(v) for v in box)).resize((4096, 3700), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 70, 2))
a = np.asarray(im).astype(float) / 255
grey = a.mean(2, keepdims=True)
a = grey + (a - grey) * 1.35
lo, hi = np.percentile(a, 1), np.percentile(a, 99.3)
a = np.clip((a - lo) / (hi - lo), 0, 1) ** 0.95
Image.fromarray((a * 255).astype('uint8')).save(out, quality=84, optimize=True, progressive=True)
print(im.size, os.path.getsize(out) // 1024, 'KB')
