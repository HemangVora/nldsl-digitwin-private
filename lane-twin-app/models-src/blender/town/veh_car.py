"""Small Indian hatchback."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
common(); mat('paint', 'A9AFB0', .3, .25)
b = Part('body')
# lower body: sections along the car; each is (x, half width, underside, shoulder, top edge)
S = [(-1.90, .62, .34, .55, .62), (-1.84, .76, .24, .60, .70), (-1.62, .83, .2, .68, .79), (-1.2, .85, .19, .76, .88), (-.78, .86, .19, .82, .95),
     (0, .865, .19, .84, .97), (.9, .865, .19, .86, .99), (1.5, .85, .2, .87, 1.0), (1.80, .80, .24, .86, .99), (1.90, .72, .34, .80, .93)]
rings = []
for x, w, z0, zs, zt in S:
    h = [(w * .86, z0), (w * .98, z0 + (zs - z0) * .28), (w, z0 + (zs - z0) * .72), (w * .97, zs), (w * .87, zt), (w * .45, zt + .022)]
    rings.append([(x, -y, z) for y, z in h] + [(x, y, z) for y, z in reversed(h)])
low = loft(rings, 'paint')
arch = [lathe([(0, s * .6), (.335, s * .6), (.335, s * .95), (0, s * .95)], 16, 'dark', at=(x, 0, .30)) for s in (-1, 1) for x in (-1.2, 1.22)]
low = cut(low, *arch)
b += low
# cabin
zb, zt, hb, ht = .93, 1.50, .765, .60
BX, TX = (-.92, 1.80), (-.22, 1.38)
def side(x, z, s, o=.0): return (x, s * (hb + (ht - hb) * (z - zb) / (zt - zb) + o), z)
cab = poly([(BX[0], -hb, zb), (BX[1], -hb, zb), (BX[1], hb, zb), (BX[0], hb, zb), (TX[0], -ht, zt), (TX[1], -ht, zt), (TX[1], ht, zt), (TX[0], ht, zt)],
           [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], 'paint')
fixn(cab); bevel(cab, .07, 2, where=lambda e: max(v.co.z for v in e.verts) > 1); b += drop(cab, '-z')
def fr(y, z, o=.008, e=0):
    i = 1 if e else 0
    return (BX[i] + (TX[i] - BX[i]) * (z - zb) / (zt - zb) + (o if e else -o), y, z)
b += face([fr(-.70, .965), fr(.70, .965), fr(.575, 1.45), fr(-.575, 1.45)], 'glass', (-1, 0, .5))
b += face([fr(-.66, 1.08, e=1), fr(.66, 1.08, e=1), fr(.56, 1.43, e=1), fr(-.56, 1.43, e=1)], 'glass', (1, 0, .3))
def patch(xs, ks, s, m, n=3):
    """A lamp laid on the body surface between ring positions ks at each x."""
    def at(x, k):
        i = max(j for j in range(len(S) - 1) if S[j][0] <= x); t = (x - S[i][0]) / (S[i + 1][0] - S[i][0])
        k0 = min(int(k), 4); u = k - k0
        g = lambda r: Vector(r[k0]).lerp(Vector(r[k0 + 1]), u)
        p = g(rings[i]).lerp(g(rings[i + 1]), t); p.y *= -s
        return p
    R = []
    for x, (a, c) in zip(xs, ks):
        kk = [a, 3.0, c] if a < 3 else [a, (a + c) / 2, c]
        R.append([at(x, k) for k in kk])
    q = loft(R, m, False, False)
    for f in q.faces:
        f.normal_update()
        if f.normal.dot(Vector((0, s, .3))) < 0: f.normal_flip()
    q.normal_update()
    for v in q.verts: v.co += v.normal * .007
    global b
    b += q
for s in (-1, 1):
    for q in ([(-.62, .985), (.28, .985), (.28, 1.425), (-.13, 1.425)], [(.35, .985), (1.12, .985), (1.10, 1.425), (.35, 1.425)], [(1.19, 1.0), (1.46, 1.06), (1.26, 1.425), (1.17, 1.425)]):
        b += face([side(x, z, s, .006) for x, z in q], 'glass', (0, s, 0))
    b += box(-.66, -.60, s * .80 - .1, s * .80 + .1, .985, 1.015, 'dark')
    for x in (-.72, .315, 1.0):     # door gaps
        z0 = .33 if x < .9 else .66
        b += face([(x - .006, s * .8675, z0), (x + .006, s * .8675, z0), (x + .006, s * .868, .80), (x - .006, s * .868, .80)], 'dark', (0, s, 0))
    for x in (.12, .86): b += drop(box(x, x + .15, s * .855 - .02, s * .855 + .02, .765, .79, 'dark'), '-z')
    b += drop(box(-.78, .84, s * .84 - .02, s * .84 + .02, .2, .285, 'dark'), '+z')
    b += bevel(box(-.70, -.56, s * .93 - .09, s * .93 + .09, .98, 1.1, 'paint'), .03)
    b += face([(-.556, s * .93 - .07, 1.0), (-.556, s * .93 + .07, 1.0), (-.556, s * .93 + .07, 1.08), (-.556, s * .93 - .07, 1.08)], 'glass', (1, 0, 0))
    # lamps wrap round the corners
    patch([-1.895, -1.84, -1.62, -1.52], [(2.75, 3.95), (2.6, 3.95), (2.75, 3.9), (3.2, 3.8)], s, 'lamp')
    patch([1.70, 1.80, 1.896], [(2.3, 3.95), (1.9, 3.97), (1.9, 3.97)], s, 'lamp-red')
    b += face([(1.906, s * y, z) for y, z in ((.50, .905), (.625, .90), (.70, .81), (.70, .70), (.56, .70))], 'lamp-red', (1, 0, 0))
    b += lathe([(.05, -1.885), (.05, -1.905), (0, -1.91)], 8, ['dark', 'lamp'], 'x', (0, s * .56, .37))
b += bevel(box(-1.925, -1.8, -.50, .50, .27, .44, 'dark'), .025)
b += bevel(box(-1.918, -1.85, -.50, .50, .51, .605, 'dark'), .015)
b += drop(box(-1.922, -1.91, -.50, .50, .55, .565, 'metal'), '+x')
b += bevel(box(1.80, 1.925, -.62, .62, .27, .42, 'dark'), .025)
mat('plate', 'E9E6DC', .6)
b += face([(-1.932, y, z) for y, z in ((-.22, .4), (.22, .4), (.22, .49), (-.22, .49))], 'plate', (-1, 0, 0))
b += drop(box(-1.931, -1.9, -.22, .22, .40, .49, 'plate'), '+x')
b += drop(box(1.88, 1.93, -.24, .24, .62, .73, 'plate'), '-x')
b += tube([(1.15, 0, 1.49), (1.32, 0, 1.63)], [.012, .006], 4, 'dark')
b += drop(bevel(box(1.33, 1.50, -.52, .52, 1.465, 1.50, 'paint'), .015))
for s in (-1, 1): b += tube([(-.95 + .03, s * .25, .975), (-.86, s * .02 + .1, 1.02)], .008, 3, 'dark')
for x in (-1.2, 1.22): b += box(x - .05, x + .05, -.62, .62, .25, .35, 'dark')
for n, x in (('front', -1.2), ('rear', 1.22)):
    if n == 'front':
        wheel('wheel-front-l', .29, .19, (x, .755, .29), 1, 20, 7, .66, dish=.2, hubdark=False, hub=.12); wheel('wheel-front-r', .29, .19, (x, -.755, .29), -1, 20, 7, .66, dish=.2, hubdark=False, hub=.12)
    else:
        clone('wheel-rear-l', 'wheel-front-l', (x, .755, .29)); clone('wheel-rear-r', 'wheel-front-r', (x, -.755, .29))
finish('veh-car')
