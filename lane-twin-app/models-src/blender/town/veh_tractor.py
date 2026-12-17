"""Field tractor with a driver, pulling a two-wheeled trolley of sacks. The trolley is its own node, pivoting at the hitch."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
common(); skin()
mat('paint', 'A8322A', .4); mat('accent', 'D9A93E', .5); mat('trolley', '3F6C7E', .55); mat('shirt', 'D8D2C2', .85); mat('trousers', '6A6357', .85); mat('sack', 'B99A68', .95)
b = Part('tractor')
FX, RX = -3.05, -1.15
# bonnet
def sec(x, w, z0, z1): return [(x, -w, z0), (x, -w, z1 - .09), (x, -w + .1, z1), (x, w - .1, z1), (x, w, z1 - .09), (x, w, z0)]
b += loft([sec(-3.46, .22, .86, 1.24), sec(-3.40, .255, .80, 1.31), sec(-2.8, .27, .80, 1.37), sec(-2.02, .29, .80, 1.42)], 'paint')
b += face([(-3.466, y, z) for y, z in ((-.18, .9), (.18, .9), (.18, 1.14), (-.18, 1.14))], 'dark', (-1, 0, 0))
for z in (.96, 1.02, 1.08): b += drop(box(-3.478, -3.466, -.18, .18, z - .01, z + .01, 'metal'), '+x')
for s in (-1, 1):
    b += lathe([(.07, -3.42), (.07, -3.48), (0, -3.49)], 8, ['metal', 'lamp'], 'x', (0, s * .13, 1.21))
    for i in range(4): b += face([(-2.95 + i * .13, s * .2745, 1.0), (-2.88 + i * .13, s * .2755, 1.0), (-2.88 + i * .13, s * .2755, 1.2), (-2.95 + i * .13, s * .2745, 1.2)], 'dark', (0, s, 0))
    b += face([(-3.3, s * .268, 1.235), (-2.1, s * .296, 1.30), (-2.1, s * .296, 1.25), (-3.3, s * .268, 1.205)], 'accent', (0, s, 0))
# engine, gearbox, axles
b += bevel(box(-2.95, -1.95, -.2, .2, .5, .84, 'dark'), .04); b += bevel(box(-2.0, -.85, -.23, .23, .45, .88, 'dark'), .05)
b += box(-3.5, -2.9, -.16, .16, .5, .8, 'dark'); b += box(FX - .05, FX + .05, -.62, .62, .40, .50, 'dark'); b += lathe([(.12, -.66), (.12, .66)], 8, 'dark', at=(RX, 0, .72))
b += tube([(-2.75, -.2, .95), (-2.75, -.36, .98), (-2.75, -.37, 1.4), (-2.75, -.37, 1.95), (-2.71, -.37, 2.02)], [.03, .045, .05, .026, .026], 6, 'dark')
# footplate, fenders, seat, wheel
b += bevel(box(-2.0, -1.45, -.58, .58, .66, .71, 'dark'), .015)
for s in (-1, 1):
    rr = []
    for a in (25, 52, 80, 108, 135, 158):
        a = math.radians(a); q = lambda r: (RX - r * math.cos(a), r * math.sin(a) + .72)
        (xa, za), (xb, zb) = q(.78), q(.83)
        rr.append([(xa, s * .40, za), (xa, s * .86, za), (xb, s * .86, zb), (xb, s * .40, zb)])
    b += loft(rr, 'paint')
    b += fixn(poly([(RX - .7 * math.cos(math.radians(a)), s * .41, .72 + .8 * math.sin(math.radians(a))) for a in (25, 52, 80, 108, 135, 158)], [(0, 1, 2, 3, 4, 5)], 'paint'))
    b += drop(box(-.46, -.42, s * .7 - .05, s * .7 + .05, 1.05, 1.15, 'lamp-red'), '-x')
b += bevel(box(-1.32, -.92, -.22, .22, 1.02, 1.12, 'dark'), .035); b += move(bevel(box(-.04, .04, -.22, .22, 0, .3, 'dark'), .03), (-.90, 0, 1.08), ry=.15)
b += tube([(-2.0, 0, 1.3), (-1.72, 0, 1.46)], .022, 5, 'dark')
ring = [(-1.72 + .19 * math.sin(.5) * math.cos(2 * math.pi * k / 8), .19 * math.sin(2 * math.pi * k / 8), 1.46 + .19 * math.cos(.5) * math.cos(2 * math.pi * k / 8)) for k in range(9)]
b += tube(ring, .015, 3, 'dark', False)
b += box(-2.06, -1.98, -.24, .24, 1.2, 1.44, 'dark')
person(b, (-1.12, 0, 1.22), (-1.58, -.22, 1.20), (-1.72, -.24, .80), (-1.08, 0, 1.60), (-1.13, 0, 1.885), (-1.66, -.16, 1.52), (-1.32, -.28, 1.40))
b += box(-.9, -.42, -.04, .04, .48, .55, 'dark')
# trolley, pivot at the hitch pin
H = (-.45, 0, .52)
t = Part('trolley', H)
for s in (-1, 1): t += tube([(-.47, s * .03, .53), (.45, s * .5, .66), (3.45, s * .5, .70)], .045, 4, 'dark', False)
t += drop(box(-.12, -.06, -.04, .04, .15, .55, 'dark'), '+z')
X0, X1, W, Z0, Z1 = .35, 3.5, .98, .78, 1.42
t += box(X0, X1, -W, W, .74, .84, 'trolley')
for s in (-1, 1):
    t += drop(box(X0, X1, s * W - .025, s * W + .025, .84, Z1, 'trolley'), '-z')
    for i in range(6):
        x = X0 + .04 + i * (X1 - X0 - .08) / 5
        t += drop(box(x - .035, x + .035, s * (W + .045) - .025, s * (W + .045) + .025, .76, Z1 + .02, 'trolley'), '-z', '-y' if s > 0 else '+y')
    t += drop(box(X0, X1, s * (W + .03) - .01, s * (W + .03) + .01, 1.10, 1.18, 'accent'), '-y' if s > 0 else '+y', '-x', '+x', '-z')
    t += box(X1 + .02, X1 + .05, s * .8 - .07, s * .8 + .07, .88, 1.0, 'lamp-red')
for x in (X0, X1): t += drop(box(x - .025, x + .025, -W, W, .84, Z1, 'trolley'), '-z')
t += drop(box(X1 + .02, X1 + .04, -.95, .95, 1.10, 1.18, 'accent'), '-x', '-z')
t += box(2.05, 2.17, -.8, .8, .36, .48, 'dark'); t += box(1.8, 2.45, -.56, .56, .46, .64, 'dark')
t += poly([(X0, -W, 1.2), (X1, -W, 1.2), (X1, W, 1.2), (X0, W, 1.2)], [(0, 1, 2, 3)], 'sack')
rnd = random.Random(3)
for i in range(3):
    for j in range(2):
        t += sack((X0 + .55 + i * 1.02, (j - .5) * .94, 1.36 + rnd.uniform(-.02, .03)), (1.08, .98, .46), rnd.uniform(-.07, .07), (1 - 2 * j) * .06)
for i in range(3): t += sack((X0 + .65 + i * .92, rnd.uniform(-.1, .1), 1.62), (1.1, .72, .40), 1.57 + rnd.uniform(-.3, .3))
t += sack((X0 + 1.5, 0, 1.83), (1.0, .66, .34), .25)
wheel('wheel-front-l', .36, .2, (FX, .66, .36), 1, 16, 5, .56, 'accent'); wheel('wheel-front-r', .36, .2, (FX, -.66, .36), -1, 16, 5, .56, 'accent')
wheel('wheel-rear-l', .70, .36, (RX, .66, .735), 1, 20, 6, .58, 'accent', lugs=12, dish=.3); wheel('wheel-rear-r', .70, .36, (RX, -.66, .735), -1, 20, 6, .58, 'accent', lugs=12, dish=.3)
wheel('wheel-trolley-l', .42, .24, (2.11, .80, .42), 1, 16, 6, .58, parent='trolley'); wheel('wheel-trolley-r', .42, .24, (2.11, -.80, .42), -1, 16, 6, .58, parent='trolley')
finish('veh-tractor')
