"""Coachbuilt Indian lorry with a decorated crown over the cab, high slatted body and a load of sacks."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
common()
mat('paint', 'BE5F2E', .42); mat('accent', 'E2B441', .5); mat('accent-2', '2F6E86', .5); mat('trim', 'EDE4D0', .55)
mat('wood', '7D5233', .8); mat('sack', 'B99A68', .95)
b = Part('body')

# cab
front = lambda z: -3.86 + max(0, z - 1.55) * .24
cab = prism([(-3.78, .72), (-3.86, 1.0), (front(1.55), 1.55), (front(2.66), 2.66), (-2.0, 2.66), (-2.0, .72)], -1.14, 1.14, 'paint')
bevel(cab, .06)
tilt = math.atan(.24)
cuts = []
for s in (-1, 1):
    g = pane(-.06, .06, -.47, .47, -.36, .36, (1, 0, 0)); cuts.append(move(g, (front(2.12) + .02, s * .5, 2.12), ry=tilt))
    y = (-1.2, -1.1) if s < 0 else (1.1, 1.2)
    q = prism([(-3.5, 1.75), (-3.36, 2.42), (-3.02, 2.42), (-3.02, 1.75)], *y, 'dark'); cuts.append(tint(q, 'glass', (0, -s, 0)))
    cuts.append(pane(-2.96, -2.3, *y, 1.75, 2.42, (0, -s, 0)))
    cuts.append(lathe([(0, s * .8), (.62, s * .8), (.62, s * 1.3), (0, s * 1.3)], 16, 'dark', at=(-2.75, 0, .52)))
b += cut(cab, *cuts)
# crown: an arched board leaning forward over the windscreen, and the rack behind it
N = 8
arch = [(-1.25, 2.6)] + [(-1.25 + 2.5 * i / N, 3.12 + .34 * math.sin(math.pi * i / N) ** .8) for i in range(N + 1)] + [(1.25, 2.6)]
cr = prism(arch, -.13, .13, 'paint', 'x'); bevel(cr, .03)
b += move(cr, (-3.72, 0, 0))
inner = [(y * .9, 2.69 + (z - 2.6) * .8) for y, z in arch]
pl = lambda pts, x, m: fixf(poly([(x, y, z) for y, z in pts], [tuple(range(len(pts)))], m), (-1, 0, 0))
def fixf(bm, d):
    bm.normal_update()
    for f in bm.faces:
        if f.normal.dot(Vector(d)) < 0: f.normal_flip()
    return bm
b += pl(inner, -3.858, 'accent')
b += pl([(y * .8, 2.75 + (z - 2.6) * .62) for y, z in arch], -3.864, 'accent-2')
disc = lambda y, z, r, x, m, n=8: pl([(y + r * math.cos(2 * math.pi * k / n), z + r * math.sin(2 * math.pi * k / n)) for k in range(n)], x, m)
for y, r in ((0, .2), (-.52, .13), (.52, .13)):
    b += disc(y, 2.97, r, -3.870, 'trim', 10); b += disc(y, 2.97, r * .58, -3.876, 'paint')
for y in (-.82, -.27, .27, .82): b += pl([(y - .05, 2.95), (y, 2.83), (y + .05, 2.95), (y, 3.07)], -3.870, 'accent')
b += drop(bevel(box(-3.66, -1.96, -1.22, 1.22, 2.62, 2.78, 'paint'), .04), '-z')
for s in (-1, 1): b += drop(box(-3.62, -1.96, s * 1.2 - .03, s * 1.2 + .03, 2.95, 3.02, 'accent'), '-x')
for s in (-1, 1):
    for x in (-2.8, -2.0): b += drop(box(x, x + .05, s * 1.2 - .025, s * 1.2 + .025, 2.76, 2.96, 'accent'), '-z', '+z')
# sun visor strip, waist band, grille, lamps, bumper
b += bevel(prism([(-3.62, 2.60), (-3.95, 2.50), (-3.95, 2.55), (-3.62, 2.66)], -1.12, 1.12, 'trim'), .012)
b += box(-3.89, -3.8, -1.1, 1.1, 1.56, 1.64, 'accent')
for s in (-1, 1): b += box(-3.72, -2.0, s * 1.145 - .012, s * 1.145 + .012, 1.5, 1.6, 'accent')
b += bevel(box(-3.91, -3.8, -.62, .62, .98, 1.46, 'trim'), .03)
b += pl([(-.55, 1.03), (.55, 1.03), (.55, 1.41), (-.55, 1.41)], -3.915, 'dark')
for z in (1.1, 1.18, 1.26, 1.34): b += drop(box(-3.935, -3.915, -.55, .55, z - .014, z + .014, 'metal'), '+x')
for s in (-1, 1):
    b += lathe([(.15, -3.82), (.15, -3.91), (.12, -3.935), (0, -3.95)], 10, ['metal', 'metal', 'lamp'], 'x', (0, s * .86, 1.2))
    b += box(-3.9, -3.8, s * .86 - .1, s * .86 + .1, 1.4, 1.48, 'accent')
    b += disc(s * .86, .99, .05, -3.872, 'lamp-red', 6)
b += bevel(box(-4.12, -3.86, -1.2, 1.2, .55, .84, 'trim'), .035)
for i in range(7):
    y = -1.05 + i * .35
    b += pl([(y - .12, .58), (y, .58), (y + .12, .81), (y, .81)], -4.126, 'paint')
for s in (-1, 1):   # mirrors, black tassels, doors
    b += tube([(-3.62, s * 1.12, 2.4), (-3.78, s * 1.36, 2.38), (-3.78, s * 1.36, 1.8), (-3.72, s * 1.12, 1.72)], .016, 4, 'dark', False)
    b += bevel(box(-3.81, -3.75, s * 1.4 - .1, s * 1.4 + .1, 1.88, 2.28, 'dark'), .02)
    b += tube([(-4.05, s * 1.12, .56), (-4.05, s * 1.12, .42), (-4.04, s * 1.12, .26)], [.015, .05, .03], 4, 'dark')
    b += box(-2.5, -2.36, s * 1.15 - .012, s * 1.15 + .012, 1.64, 1.68, 'metal')
    b += tube([(-3.1, s * 1.16, 1.18), (-2.95, s * 1.16, 1.34), (-2.35, s * 1.16, 1.34), (-2.2, s * 1.16, 1.18)], .022, 4, 'accent', False)

# chassis
for s in (-1, 1): b += drop(box(-3.7, 3.9, s * .45 - .05, s * .45 + .05, .72, .98, 'dark'), '+z')
b += box(1.95, 2.05, -1, 1, .44, .56, 'dark'); b += box(-2.8, -2.7, -1, 1, .44, .56, 'dark')
b += bevel(box(-1.4, -.5, -1.08, -.62, .5, .95, 'metal'), .06); b += bevel(box(-1.4, -.6, .65, 1.08, .52, .95, 'accent-2'), .03)
for s in (-1, 1):
    b += box(-.2, 1.1, s * 1.1 - .02, s * 1.1 + .02, .56, .64, 'trim'); b += box(-.2, 1.1, s * 1.1 - .02, s * 1.1 + .02, .76, .84, 'trim')
    b += box(2.72, 2.76, s * .85 - .28, s * .85 + .28, .28, .98, 'dark')
    b += box(3.9, 3.97, s * .95 - .16, s * .95 + .16, .78, .9, 'lamp-red')
b += bevel(box(3.86, 3.96, -1.15, 1.15, .52, .66, 'trim'), .02)

# load body: bright framed panels below, slats above, sacks over the rim
X0, X1, Z0, Z1, HW = -1.84, 4.0, 1.0, 2.62, 1.22
b += box(X0, X1, -HW, HW, .98, 1.1, 'dark')
bays = 6; step = (X1 - X0) / bays
side = []
for s in (-1,):
    b.add(drop(box(X0, X1, s * HW - .025, s * HW + .025, 1.1, 2.5, 'wood'), '-z'), mirror=True)
    b.add(drop(bevel(box(X0 - .02, X1 + .02, s * HW - .07, s * HW + .06, 2.5, 2.62, 'paint'), .025), '-x', '+x'), mirror=True)
    b.add(drop(box(X0, X1, s * HW - .05, s * HW, 1.86, 1.95, 'paint'), '+y', '-x', '+x'), mirror=True)
    for i in range(bays + 1):
        x = X0 + .05 + (X1 - X0 - .1) * i / bays
        b.add(drop(box(x - .05, x + .05, s * HW - .07, s * HW, 1.0, 2.5, 'paint'), '+y', '-z', '+z'), mirror=True)
    for i in range(bays):
        xa, xb = X0 + .05 + (X1 - X0 - .1) * i / bays + .1, X0 + .05 + (X1 - X0 - .1) * (i + 1) / bays - .1
        y = s * HW - .03; xm = (xa + xb) / 2
        q = lambda p, yy, m: fixf(poly([(x, yy, z) for x, z in p], [tuple(range(len(p)))], m), (0, -1, 0))
        b.add(q([(xa, 1.16), (xb, 1.16), (xb, 1.82), (xa, 1.82)], y, 'accent' if i % 2 else 'accent-2'), mirror=True)
        b.add(q([(xm - .26, 1.49), (xm, 1.24), (xm + .26, 1.49), (xm, 1.74)], y - .006, 'trim'), mirror=True)
        b.add(q([(xm - .13, 1.49), (xm, 1.37), (xm + .13, 1.49), (xm, 1.61)], y - .012, 'paint'), mirror=True)
        b.add(q([(xa, 2.06), (xb, 2.06), (xb, 2.13), (xa, 2.13)], y, 'dark'), mirror=True)
        b.add(q([(xa, 2.3), (xb, 2.3), (xb, 2.37), (xa, 2.37)], y, 'dark'), mirror=True)
b += box(X0 - .03, X0 + .03, -HW, HW, 1.1, 2.75, 'wood')
b += drop(box(X1 - .03, X1 + .03, -HW, HW, 1.1, 2.55, 'wood'), '-z')
for z0, z1, m in ((1.16, 1.82, 'accent-2'), (2.05, 2.42, 'accent')):
    for s in (-1, 1):
        b += fixf(poly([(X1 + .036, s * .62 + a * .52, z) for a, z in ((-1, z0), (1, z0), (1, z1), (-1, z1))], [(0, 1, 2, 3)], m), (1, 0, 0))
for y in (-1.2, 0, 1.2): b += drop(box(X1, X1 + .08, y - .05, y + .05, 1.0, 2.6, 'paint'), '-x', '-z')
b += drop(box(X1, X1 + .07, -1.2, 1.2, 1.86, 1.95, 'paint'), '-x')
rnd = random.Random(7)
b += poly([(X0, -HW, 2.36), (X1, -HW, 2.36), (X1, HW, 2.36), (X0, HW, 2.36)], [(0, 1, 2, 3)], 'sack')
for i in range(5):
    for j in range(3):
        b += sack((X0 + .6 + i * 1.16, (j - 1) * .76, 2.52 + (.12 if j == 1 else 0) + rnd.uniform(-.03, .04)), (1.2, .8, .42), rnd.uniform(-.08, .08), (1 - j) * -.1)
for i in range(4):
    b += sack((X0 + 1.1 + i * 1.15, rnd.uniform(-.2, .2), 2.79), (1.0, .66, .34), 1.57 + rnd.uniform(-.25, .25))

R = .5
wheel('wheel-front-l', R, .27, (-2.75, 1.0, R), 1, 16, 6, rimmat='accent'); wheel('wheel-front-r', R, .27, (-2.75, -1.0, R), -1, 16, 6, rimmat='accent')
wheel('wheel-rear-l', R, .54, (2.0, .9, R), 1, 16, 6, rimmat='accent', dual=True, dish=.12); wheel('wheel-rear-r', R, .54, (2.0, -.9, R), -1, 16, 6, rimmat='accent', dual=True, dish=.12)
finish('veh-lorry')
