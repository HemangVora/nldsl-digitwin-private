"""Small plain stone building with a curved spire. No emblem of any kind."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('stone', 'CDB48C', .9); mat('stone-2', 'B5996F', .92); mat('stone-3', 'DDCBA8', .88); mat('glass', '2A2420', .8)
b = Part('temple')
b += drop(bevel(box(-3.6, 3.6, -5.2, 4.2, -.05, .55, 'stone-2'), .08, where=lambda e: min(v.co.z for v in e.verts) > .5), '-z')
b += slab(-3.2, 3.2, -4.8, 3.8, .55, .9, 'stone')
for i in range(4): b += slab(-1.3, 1.3, -6.3 + i * .36, -4.8, -.05, .2 + i * .22, 'stone-2', '-z +y')
# sanctum with a stepped plan, rising into the spire
def star(r, z, cy=1.5):
    a, c, d = r, r * .84, r * .5
    pts = []
    for k in range(4):
        t = k * math.pi / 2
        for x, y in ((-d, -a), (d, -a), (d, -c), (c, -c), (c, -d)): pts.append((x * math.cos(t) - y * math.sin(t), cy + x * math.sin(t) + y * math.cos(t), z))
    return pts
prof = [(2.3, .9), (2.05, 1.25), (2.05, 3.45), (2.35, 3.68), (2.02, 3.95), (1.86, 5.6), (1.38, 7.5), (.62, 8.9)]
ms = ['stone-2', 'stone', 'stone-2', 'stone-3', 'stone', 'stone', 'stone']
b += loft([star(r, z) for r, z in prof], lambda i, k: ms[i] if i < 4 or k % 5 != 0 else 'stone-3', False)
b += lathe([(.5, 8.8), (.88, 9.02), (.88, 9.2), (.3, 9.42), (0, 9.75)], 12, 'stone-3', 'z', (0, 1.5, 0))
# pillared porch with a low stepped roof
for x in (-2.0, 2.0):
    for y in (-4.1, -2.2, -.5):
        b += slab(x - .19, x + .19, y - .19, y + .19, .9, 3.35, 'stone-3', '-z +z'); b += slab(x - .3, x + .3, y - .3, y + .3, 3.1, 3.35, 'stone', '+z')
    b += slab(x - .12, x + .12, -3.9, -.7, .9, 1.5, 'stone')
b += bevel(box(-2.7, 2.7, -4.8, -.2, 3.35, 3.65, 'stone-3'), .05)
for r, z, m in ((2.15, 3.65, 'stone-2'), (1.65, 4.0, 'stone'), (1.1, 4.35, 'stone-2')): b += slab(-r, r, -2.4 - r * .9, -2.4 + r * .9, z, z + .35, m)
b += lathe([(.7, 4.7), (.6, 4.95), (.3, 5.12), (0, 5.18)], 8, 'stone-3', 'z', (0, -2.4, 0))
# doorway
b += slab(-.95, .95, -.75, -.4, .9, 3.2, 'stone-3', '-z +y'); b += face([(-.6, -.76, .9), (.6, -.76, .9), (.6, -.76, 2.8), (-.6, -.76, 2.8)], 'glass', (0, -1, 0))
finish('town-temple', VIEWS)
