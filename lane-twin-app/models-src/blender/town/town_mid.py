"""Three-storey family house with balconies and an outside stair."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('wall', '9DB6BD', .9); mat('trim', 'EDE7D8', .85); mat('roof', 'A79F91', .95); mat('glass', '20282B', .25); mat('door', '7A4B33', .7); mat('tank', '1D1F21', .6); mat('accent', 'C98F86', .9); mat('metal', '55595A', .5, .4)
b = Part('house')
X0, X1, Y0, Y1 = -4, 4, -4.2, 4.2
F = [.35, 3.55, 6.75, 9.95]
b += slab(X0 - .15, X1 + .15, Y0 - 1.3, Y1 + .15, -.05, .35, 'roof')
shell(b, X0, X1, Y0, Y1, F[0], F[1], 'wall', front=[(.7, 2.3, 1.25, 2.6, 'winp'), (3.5, 4.7, F[0], 2.6, 'door'), (5.5, 7.3, 1.25, 2.6, 'winp')], back=[(3, 4.4, 1.3, 2.5, 'flatp')], left=[(2, 3.4, 1.3, 2.5, 'flat')])
for k in (1, 2):
    z = F[k]
    shell(b, X0, X1, Y0, Y1, z, F[k + 1], 'wall', front=[(.9, 2.3, z + .9, z + 2.3, 'winp'), (4.3, 6.9, z + .05, z + 2.35, 'winp')],
          back=[(1.2, 2.4, z + 1, z + 2.2, 'flatp'), (5.4, 6.8, z + 1, z + 2.2, 'flatp')], left=[(1.6, 3.0, z + .95, z + 2.2, 'flat'), (5.4, 6.6, z + .95, z + 2.2, 'flatp')],
          right=[(1.2, 2.4, z + .95, z + 2.2, 'flat')] if k == 2 else [(6.4, 7.4, z + .05, z + 2.2, 'door')])
    ledge(b, X0, X1, Y0, Y1, z - .16, z, .08)
    b += slab(X0 if k == 1 else -.3, X1 + .0, Y0 - 1.25, Y0, z - .18, z, 'trim', '+y')
# first-floor balcony: solid painted wall with a coping; second floor: open railing
b += slab(X0, X1, Y0 - 1.25, Y0 - 1.12, F[1], F[1] + .8, 'accent'); b += box(X0 - .04, X1 + .04, Y0 - 1.3, Y0 - 1.08, F[1] + .8, F[1] + .88, 'trim')
for x in (X0, X1 - .13): b += slab(x, x + .13, Y0 - 1.12, Y0, F[1], F[1] + .8, 'accent', '-z +y')
rail(b, [(-.25, Y0 - .05), (-.25, Y0 - 1.2), (X1 - .05, Y0 - 1.2), (X1 - .05, Y0 - .05)], F[2], .95, gap=1.4)
for x in (-.1, X1 - .25): b += slab(x - .1, x + .12, Y0 - 1.2, Y0 - .98, F[1] + .88, F[2] - .18, 'trim', '-z +z')
for x in (X0 + .12, X1 - .25): b += slab(x - .12, x + .12, Y0 - 1.2, Y0 - .96, .35, F[1] - .18, 'trim', '-z +z')
b += box(-.5, X1 + .25, Y0 - 1.4, Y0, F[3] - .28, F[3] - .14, 'trim')
parapet(b, X0 - .05, X1 + .05, Y0 - .05, Y1 + .05, F[3], .85, 'wall')
# outside stair to the first floor
stair(b, X1, X1 + 1.1, -2.6, 2.1, 0, F[1], 7, 'roof'); b += slab(X1, X1 + 1.1, 2.1, 3.4, F[1] - .18, F[1], 'roof', '-x')
b += tube([(X1 + 1.06, -2.5, 1.2), (X1 + 1.06, 2.1, F[1] + .9), (X1 + 1.06, 3.4, F[1] + .9), (X1 + 1.06, 3.4, F[1])], .035, 3, 'metal', False)
b += slab(1.2, 3.7, 1.4, 3.9, F[3], F[3] + 2.3, 'accent', '-z +z'); b += box(1.05, 3.85, 1.25, 4.05, F[3] + 2.3, F[3] + 2.44, 'trim')
water_tank(b, 2.4, 2.6, F[3] + 2.44, .7, 1.3, 0); water_tank(b, -2.6, 2.6, F[3], .55, 1.1, .5)
finish('town-mid', VIEWS)
