"""Row of four shops with rooms above: shutters, cloth awnings, blank boards, a long balcony."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('wall', 'D3A69A', .9); mat('trim', 'EBE3D1', .85); mat('roof', 'A79F91', .95); mat('glass', '20282B', .25); mat('door', '5B6F63', .7); mat('tank', '1D1F21', .6)
mat('shutter', '7F8E91', .5, .3); mat('shutter-2', '5E7F8C', .5, .3); mat('cloth', 'B5523F', .9, double=True); mat('cloth-2', '3F6E62', .9, double=True); mat('metal', '55595A', .5, .4)
b = Part('shops')
X0, X1, Y0, Y1, F1, F2 = -6.6, 6.6, -3.6, 3.8, 3.5, 6.7
b += slab(X0 - .1, X1 + .1, Y0 - 1.2, Y1 + .1, -.05, .3, 'roof')
w = 3.3
shell(b, X0, X1, Y0, Y1, .3, F1, 'wall', depth=.3, front=[(.25, 3.05, .3, 2.6, 'shut'), (3.55, 6.35, .3, 2.6, 'void'), (6.85, 9.65, .3, 2.6, 'void'), (10.15, 12.95, .3, 2.6, 'shut', 'shutter-2')], back=[(5.8, 7.0, .3, 2.5, 'door')])
shell(b, X0, X1, Y0, Y1, F1, F2, 'wall', front=[(.9, 2.3, F1 + .9, F1 + 2.3, 'winp'), (4.2, 5.4, F1 + .05, F1 + 2.35, 'door'), (7.6, 9.0, F1 + .9, F1 + 2.3, 'winp'), (10.6, 12.2, F1 + .9, F1 + 2.3, 'winp')],
      right=[(3, 4.3, F1 + 1, F1 + 2.2, 'flat')], left=[(3, 4.3, F1 + 1, F1 + 2.2, 'flat')], back=[(2, 3.3, F1 + 1, F1 + 2.2, 'flatp'), (9.4, 10.7, F1 + 1, F1 + 2.2, 'flatp')])
# half-raised shutter and counters with goods in the two open shops
b += slab(-3.05, -.25, Y0 + .05, Y0 + .1, 2.05, 2.6, 'shutter', '+y +z')
b += slab(-2.9, -1.2, Y0 - .55, Y0 + .3, .3, 1.1, 'door'); b += slab(.5, 2.8, Y0 - .5, Y0 + .3, .3, .95, 'trim')
for i, m in enumerate(('cloth', 'trim', 'cloth-2')): b += slab(-2.8 + i * .55, -2.35 + i * .55, Y0 - .48, Y0 - .08, 1.1, 1.32, m, '-z +y')
for i, m in enumerate(('cloth-2', 'cloth', 'wall', 'cloth')): b += slab(.6 + i * .55, 1.02 + i * .55, Y0 - .42, Y0 - .02, .95, 1.15, m, '-z +y')
# blank boards, then awnings sloping out
for i, m in enumerate(('door', 'trim', 'shutter-2', 'cloth')):
    x = X0 + i * w
    b += slab(x + .15, x + w - .15, Y0 - .1, Y0, 2.72, 3.22, m, '+y')
for i, m in ((1, 'cloth'), (2, 'cloth-2'), (3, 'cloth')):
    x = X0 + i * w + .12; n = 5; s = (w - .24) / n
    for k in range(n):
        a, c = x + k * s, x + (k + 1) * s; mm = m if k % 2 == 0 else 'trim'
        b += face([(a, Y0 - .02, 2.72), (c, Y0 - .02, 2.72), (c, Y0 - 1.45, 2.15), (a, Y0 - 1.45, 2.15)], mm, (0, -1, 1))
        b += face([(a, Y0 - 1.45, 2.15), (c, Y0 - 1.45, 2.15), (c, Y0 - 1.47, 1.95), (a, Y0 - 1.47, 1.95)], mm, (0, -1, 0))
# balcony above the boards
b += box(X0, X1, Y0 - 1.0, Y0, F1 - .16, F1, 'trim')
rail(b, [(X0 + .04, Y0 - .02), (X0 + .04, Y0 - .95), (X1 - .04, Y0 - .95), (X1 - .04, Y0 - .02)], F1, .95, gap=1.9)
b += box(X0 - .1, X1 + .1, Y0 - 1.1, Y0, F2 - .3, F2 - .16, 'trim')
parapet(b, X0, X1, Y0, Y1, F2, .8, 'wall')
water_tank(b, -4.6, 2.2, F2, .6, 1.2, .5); water_tank(b, 4.4, 2.3, F2, .6, 1.2, .5)
b += slab(-1.4, 1.2, 1.3, 3.6, F2, F2 + 2.2, 'wall', '-z +z'); b += box(-1.55, 1.35, 1.1, 3.75, F2 + 2.2, F2 + 2.33, 'trim')
# sacks and a crate on the step
b += slab(-6.2, -5.5, Y0 - .8, Y0 - .3, .3, .8, 'door'); b += slab(5.2, 5.9, Y0 - .85, Y0 - .3, .3, .75, 'shutter-2')
finish('town-shop', VIEWS)
