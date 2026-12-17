"""State-transport style bus: rows of real windows, roof rack, rear ladder."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
common(); mat('paint', 'B5482F', .45); mat('trim', 'E9E1CD', .5); mat('accent', 'E0B24A', .5)
b = Part('body')
L0, L1, HW = -5.2, 5.2, 1.24
def sec(x, w, z0, zt, r=.28):
    h = [(w - .03, z0), (w, z0 + .1), (w, 1.18), (w, 1.30), (w - .02, zt - r), (w - r * .32, zt - r * .3), (w - r * 1.1, zt)]
    return [(x, -y, z) for y, z in h] + [(x, y, z) for y, z in reversed(h)]
def col(i, k):
    if k == 2 or k == 10: return 'accent'
    return 'paint' if k in (0, 1, 11, 12, 13) else ('trim' if k >= 0 else 'paint')
rings = [sec(L0 - .02, 1.06, .62, 2.86), sec(L0 + .04, 1.17, .5, 2.97), sec(L0 + .2, HW, .46, 3.02), sec(L1 - .14, HW, .46, 3.02), sec(L1 - .02, 1.17, .5, 2.97), sec(L1, 1.1, .56, 2.9)]
body = loft(rings, col)
cuts = []
for s in (-1, 1):
    y = (-1.3, -1.17) if s < 0 else (1.17, 1.3)
    n = 8; x0 = -3.55; w = 1.02
    for i in range(n):
        cuts.append(pane(x0 + i * w + .06, x0 + (i + 1) * w - .06, *y, 1.52, 2.36, (0, -s, 0)))
    cuts.append(pane(-4.78, -3.7, *y, 1.38, 2.36, (0, -s, 0)) if s > 0 else pane(-4.72, -3.72, *y, .62, 2.36, (0, -s, 0)))
    for x in (-2.95, 2.45):
        cuts.append(lathe([(0, s * .8), (.62, s * .8), (.62, s * 1.35), (0, s * 1.35)], 14, 'dark', at=(x, 0, .5)))
    cuts.append(pane(L0 - .2, L0 + .03, *((.05, 1.0) if s > 0 else (-1.0, -.05)), 1.42, 2.42, (1, 0, 0)))
cuts.append(pane(L1 - .06, L1 + .2, -.85, .85, 1.6, 2.35, (-1, 0, 0)))
b += cut(body, *cuts)
for s in (-1, 1):       # window bars, rub rail, lamps, mirrors
    for i in range(8):
        xa = -3.55 + i * 1.02
        b += drop(box(xa + .06, xa + .96, s * 1.222 - .008, s * 1.222 + .008, 1.74, 1.765, 'metal'), '-x', '+x', '-y' if s > 0 else '+y', '-z')
        b += drop(box(xa + .06, xa + .96, s * 1.222 - .008, s * 1.222 + .008, 1.95, 1.975, 'metal'), '-x', '+x', '-y' if s > 0 else '+y', '-z')
        b += drop(box(xa + .49, xa + .53, s * 1.215 - .01, s * 1.215 + .01, 1.52, 2.36, 'trim'), '-z', '+z', '-y' if s > 0 else '+y')
    b += drop(box(-2.2, 1.7, s * 1.245 - .01, s * 1.245 + .012, .74, .80, 'trim'), '-z')
    b += lathe([(.14, L0 + .02), (.14, L0 - .05), (.11, L0 - .075), (0, L0 - .09)], 10, ['metal', 'metal', 'lamp'], 'x', (0, s * .78, .92))
    b += drop(box(L0 - .05, L0, s * .5 - .07, s * .5 + .07, .87, .97, 'accent'), '+x')
    b += drop(box(L1 - .02, L1 + .03, s * .92 - .1, s * .92 + .1, .86, 1.12, 'lamp-red'), '-x')
    b += tube([(L0 + .1, s * 1.05, 2.5), (L0 - .22, s * 1.3, 2.45), (L0 - .22, s * 1.32, 2.2)], .018, 4, 'dark', False)
    b += bevel(box(L0 - .25, L0 - .19, s * 1.32 - .1, s * 1.32 + .1, 1.84, 2.24, 'dark'), .02)
    b += tube([(L0 - .03, s * .15, 1.43), (L0 - .04, s * .62, 1.72)], .012, 3, 'dark', False)
b += bevel(box(L0 - .16, L0 + .1, -1.16, 1.16, .44, .68, 'dark'), .05); b += bevel(box(L1 - .06, L1 + .14, -1.16, 1.16, .46, .66, 'dark'), .05)
b += bevel(box(L0 - .05, L0 + .02, -.5, .5, 1.06, 1.3, 'dark'), .02)
for z in (1.12, 1.18, 1.24): b += drop(box(L0 - .065, L0 - .05, -.46, .46, z - .012, z + .012, 'metal'), '+x')
b += bevel(box(L0 - .07, L0 + .06, -.72, .72, 2.54, 2.80, 'dark'), .03)          # blank destination board
b += face([(L0 - .076, y, z) for y, z in ((-.66, 2.59), (.66, 2.59), (.66, 2.75), (-.66, 2.75))], 'glass', (-1, 0, 0))
# entrance door on the vehicle's left (-Y here, +Z in the GLB), the kerb side in India
b += drop(box(-4.24, -4.2, -1.235, -1.17, .62, 2.36, 'trim'), '+y', '-z', '+z'); b += drop(box(-4.72, -3.72, -1.235, -1.17, 1.3, 1.36, 'paint'), '+y', '-x', '+x')
b += box(-4.7, -3.74, -1.27, -1.1, .4, .46, 'dark')
# roof rack with a few bundles, ladder
for s in (-1, 1):
    b += drop(box(-2.6, 4.7, s * .95 - .02, s * .95 + .02, 3.2, 3.24, 'metal'), '-z')
    for x in (-2.58, -.75, 1.05, 2.85, 4.66): b += drop(box(x, x + .04, s * .95 - .02, s * .95 + .02, 2.94, 3.2, 'metal'), '-z', '+z')
for x in (-2.6, 4.66): b += drop(box(x, x + .04, -.95, .95, 3.2, 3.24, 'metal'), '-z')
for i in range(6): b += drop(box(-2.3 + i * 1.35, -2.2 + i * 1.35, -.95, .95, 3.03, 3.06, 'metal'), '-z', '-y', '+y')
mat('bundle', '7C6A52', .9); mat('bundle-2', '46606B', .9)
for x, y, sz, r, m in ((2.0, .2, (1.1, .8, .42), .2, 'bundle'), (3.2, -.35, (.9, .7, .5), -.3, 'bundle-2'), (3.4, .5, (.8, .5, .34), .1, 'bundle'), (1.1, -.4, (.7, .6, .4), .5, 'bundle-2')):
    b += sack((x, y, 3.06 + sz[2] * .16), sz, r, 0, m)
for y in (.95, .6): b += tube([(L1 + .07, y, .8), (L1 + .07, y, 2.95), (L1 - .2, y, 3.2)], .018, 4, 'metal', False)
for i in range(7): b += drop(box(L1 + .055, L1 + .085, .6, .95, .95 + i * .3, .975 + i * .3, 'metal'), '-y', '+y')
b += drop(box(L1, L1 + .02, -.25, .25, .74, .86, 'accent'), '-x')
b += box(-2.1, 1.6, -.9, .9, .4, .52, 'dark'); b += box(3.2, 4.9, -.9, .9, .42, .52, 'dark')
for x in (-2.95, 2.45): b += box(x - .06, x + .06, -1, 1, .42, .54, 'dark')
R = .5
wheel('wheel-front-l', R, .28, (-2.95, 1.06, R), 1, 18, 6, rimmat='trim'); wheel('wheel-front-r', R, .28, (-2.95, -1.06, R), -1, 18, 6, rimmat='trim')
wheel('wheel-rear-l', R, .5, (2.45, .95, R), 1, 18, 6, rimmat='trim', dish=.14); wheel('wheel-rear-r', R, .5, (2.45, -.95, R), -1, 18, 6, rimmat='trim', dish=.14)
finish('veh-bus')
