"""Single-storey town house: raised verandah, roof stair, parapet, tank and washing."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('wall', 'CFA25C', .9); mat('trim', 'E8DFCB', .85); mat('roof', 'A79F91', .95); mat('glass', '20282B', .25); mat('door', '4E7368', .7); mat('tank', '1D1F21', .6)
mat('cloth', 'B4574A', .9, double=True); mat('cloth-2', 'DAD8CF', .9, double=True)
b = Part('house')
X0, X1, Y0, Y1, Z, H = -4.4, 4.4, -1.9, 3.6, .5, 3.6
b += slab(X0 - .1, X1 + .1, -3.7, Y1 + .1, -.05, Z, 'roof')
for i in range(2): b += slab(-.9 - .0, .9, -4.3 + i * .3, -3.7, -.05, .17 + i * .165, 'roof', '-z +y')
shell(b, X0, X1, Y0, Y1, Z, H, 'wall', front=[(.9, 2.2, 1.4, 2.6, 'winp'), (3.75, 4.85, Z, 2.6, 'door'), (6.4, 7.7, 1.4, 2.6, 'winp')],
      right=[(2.2, 3.4, 1.5, 2.6, 'win')], back=[(1.2, 2.3, 1.6, 2.6, 'win'), (5.6, 7.0, 1.5, 2.6, 'win')], left=[(2, 3.2, 1.5, 2.6, 'win')])
# painted dado and window surrounds
for x0, x1 in ((X0, -.65), (.45, X1)): b += slab(x0, x1, Y0 - .03, Y0, Z, 1.15, 'door', '-z +y')
# verandah: pillars with caps, low wall, flat roof
b += box(X0 - .3, X1 + .3, -3.9, Y1 + .25, H, H + .18, 'trim')
for x in (-4.1, -1.35, 1.35, 4.1):
    b += slab(x - .13, x + .13, -3.66, -3.4, Z, H, 'trim', '-z +z'); b += slab(x - .2, x + .2, -3.73, -3.33, Z, Z + .35, 'wall'); b += slab(x - .2, x + .2, -3.73, -3.33, H - .2, H, 'wall', '+z')
for x0, x1 in ((-4.0, -1.5), (1.5, 4.0)): b += slab(x0, x1, -3.6, -3.46, Z, 1.15, 'wall')
parapet(b, X0 - .15, X1 + .15, -3.75, Y1 + .1, H + .18, .8, 'wall')
# stair head room, tank, washing line
b += slab(1.9, 4.2, 1.5, 3.5, H + .18, H + 2.5, 'wall', '-z +z'); b += box(1.75, 4.35, 1.3, 3.65, H + 2.5, H + 2.64, 'trim')
b += face([(2.4, 1.49, H + .2), (3.3, 1.49, H + .2), (3.3, 1.49, H + 2.1), (2.4, 1.49, H + 2.1)], 'door', (0, -1, 0))
water_tank(b, 3.1, 2.6, H + 2.64, .62, 1.2, 0, segs=12)
for x in (-3.6, .6): b += tube([(x, -.8, H + .2), (x, -.8, H + 1.9)], .035, 3, 'tank')
b += tube([(-3.6, -.8, H + 1.85), (-1.5, -.8, H + 1.72), (.6, -.8, H + 1.85)], .015, 3, 'tank', False)
for x, w, d, m in ((-3.0, .8, 1.15, 'cloth'), (-2.0, .6, .8, 'cloth-2'), (-1.2, .9, 1.05, 'cloth-2'), (-.1, .5, .75, 'cloth')):
    b += face([(x, -.8, H + 1.77), (x + w, -.8, H + 1.77), (x + w, -.72, H + 1.77 - d), (x, -.74, H + 1.77 - d)], m, (0, -1, 0))
finish('town-low', VIEWS)
