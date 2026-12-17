"""Three-wheeled auto rickshaw: green body, yellow hood, driver."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from kit import *
common(); skin()
mat('paint', '2F6B45', .45); mat('hood', 'DDAF35', .7, double=True); mat('seat', '5A2F2A', .75); mat('shirt', '9A8B6A', .85); mat('trousers', '4A4A48', .85)
b = Part('body')
# front cowl: narrow nose that widens back to the windscreen
def ring(x, w, z0, z1, r=.12):
    return [(x, -w, z0), (x, -w, z1 - r), (x, -w + r * .8, z1), (x, w - r * .8, z1), (x, w, z1 - r), (x, w, z0)]
def cowl(z, xf, w, xr, wr):
    return [(xr, -wr, z), (xf + .22, -w, z), (xf + .05, -w * .62, z), (xf, 0, z), (xf + .05, w * .62, z), (xf + .22, w, z), (xr, wr, z)]
b += loft([cowl(.40, -1.10, .30, -.62, .42), cowl(.62, -1.17, .40, -.60, .55), cowl(.88, -1.12, .47, -.58, .60), cowl(1.0, -1.04, .48, -.58, .60)], 'paint')
# floor, sills and rear body
b += bevel(box(-.75, .45, -.60, .60, .30, .40, 'paint'), .02)
tail = [(.28, .30), (.28, .72), (.42, .86), (1.30, .86), (1.42, .74), (1.42, .46), (1.32, .30)]
body = prism(tail, -.64, .64, 'paint'); bevel(body, .05, 2)
b += cut(body, *[lathe([(0, s * .38), (.265, s * .38), (.265, s * .8), (0, s * .8)], 14, 'dark', at=(.88, 0, .24)) for s in (-1, 1)])
for s in (-1, 1):   # arch lips, sill trim, grab rail, lamps
    b += tube([(.88 + .285 * math.cos(a), s * .645, .24 + .285 * math.sin(a)) for a in [math.pi * k / 7 for k in range(8)]], .02, 4, 'dark', False)
    b += drop(box(-.6, .28, s * .6 - .015, s * .6 + .015, .33, .37, 'metal'), '-z')
    b += box(1.40, 1.435, s * .52 - .06, s * .52 + .06, .58, .72, 'lamp-red')
    b += lathe([(.045, -1.0), (.045, -1.12), (0, -1.135)], 8, ['paint', 'lamp'], 'x', (0, s * .36, .80))
b += lathe([(.1, -1.10), (.1, -1.19), (.085, -1.205), (0, -1.215)], 12, ['metal', 'metal', 'lamp'], 'x', (0, 0, .80))
b += bevel(box(1.40, 1.50, -.62, .62, .34, .42, 'dark'), .02)
b += drop(box(1.41, 1.437, -.17, .17, .47, .58, 'hood'), '-x')
for z in (.63, .68, .73): b += drop(box(1.415, 1.432, -.34, .34, z - .012, z + .012, 'dark'), '-x')
# windscreen frame and glass
A0, A1 = (-1.03, .98), (-.76, 1.57)      # bottom and top (x, z)
for s in (-1, 1):
    b += tube([(A0[0] + .1, s * .50, A0[1]), (A1[0], s * .525, A1[1])], .024, 5, 'dark', False)
b += tube([(A0[0] + .03, -.48, A0[1] + .02), (A0[0] - .0, 0, A0[1] + .02), (A0[0] + .03, .48, A0[1] + .02)], .02, 4, 'dark', False)
scr = [(A0[0] + .085, -.49, A0[1] + .02), (A0[0] + .085, .49, A0[1] + .02), (A1[0], .53, A1[1]), (A1[0], -.53, A1[1])]
mat('screen', '5C7078', .1, .1, double=True)
b += face(scr, 'screen', (-1, 0, .4))
b += tube([(-.93, .05, 1.03), (-.83, .3, 1.28)], .008, 3, 'dark')
# hood: canvas arch over ribs, rolling down behind the bench
def sec(x, z, w, drop_, lean=0):
    h = [(w, z - drop_), (w, z - .16), (w * .9, z - .045), (w * .5, z)]
    return [(x + lean * (1 if k == 0 else 0), y, zz) for k, (y, zz) in enumerate([(-a, c) for a, c in h] + [(a, c) for a, c in reversed(h)])]
top = [sec(-.88, 1.63, .57, .13), sec(-.70, 1.68, .60, .20), sec(-.1, 1.73, .62, .21), sec(.62, 1.73, .63, .21)]
b += loft(top, 'hood', False, False)
back = [sec(.62, 1.73, .63, .21), sec(.70, 1.73, .63, .88), sec(1.06, 1.68, .625, .83), sec(1.26, 1.52, .62, .67), sec(1.36, 1.2, .61, .35)]
b += loft(back, 'hood', False, False)
b += face([(1.36, y, z) for _, y, z in back[-1]], 'hood', (1, 0, 0))
b += face([(1.366, -.26, .96), (1.366, .26, .96), (1.366, .26, 1.13), (1.366, -.26, 1.13)], 'dark', (1, 0, 0))
for x, z in ((-.1, 1.73), (.62, 1.73)):
    b += tube([(p[0], p[1] * 1.005, p[2] + .004) for p in sec(x, z, .63, .22)], .014, 3, 'dark', False)
for s in (-1, 1):
    b += face([(.80, s * .634, 1.12), (1.04, s * .632, 1.12), (1.02, s * .632, 1.42), (.80, s * .634, 1.42)], 'dark', (0, s, 0))
    b += tube([(.30, s * .60, .72), (.30, s * .61, 1.54)], .02, 5, 'dark', False)
    b += tube([(-.80, s * .555, 1.12), (-.90, s * .72, 1.16)], .01, 3, 'dark', False)
    b += bevel(box(-.92, -.89, s * .75 - .05, s * .75 + .05, 1.08, 1.22, 'dark'), .012)
# seats, partition, handlebar
b += bevel(box(-.30, .06, -.42, .42, .40, .70, 'seat'), .04)
b += bevel(box(.10, .16, -.56, .56, .40, 1.06, 'paint'), .02)
b += bevel(box(.42, .95, -.56, .56, .82, .95, 'seat'), .04); b += bevel(box(.92, 1.06, -.56, .56, .92, 1.38, 'seat'), .04)
b += tube([(-.72, 0, .9), (-.62, 0, 1.06)], .03, 5, 'dark'); b += tube([(-.60, -.27, 1.06), (-.62, 0, 1.09), (-.60, .27, 1.06)], .016, 4, 'dark')
person(b, (-.12, 0, .78), (-.50, -.16, .79), (-.56, -.17, .48), (-.10, 0, 1.12), (-.15, 0, 1.385), (-.58, -.26, 1.07), (-.30, -.30, 1.0))
# front fork and mudguard
b += tube([(-.86, .085, .24), (-.78, .085, .6)], .025, 5, 'dark'); b += tube([(-.86, -.085, .24), (-.78, -.085, .6)], .025, 5, 'dark')
g = [(.275, math.radians(a)) for a in (15, 50, 85, 120, 155)]
b += loft([[(-.86 - r * math.cos(a), y, .22 + r * math.sin(a)) for y in (-.075, .075)] + [(-.86 - (r + .02) * math.cos(a), y, .22 + (r + .02) * math.sin(a)) for y in (.075, -.075)] for r, a in g], 'paint')
b += box(.83, .93, -.5, .5, .19, .27, 'dark')
wheel('wheel-front', .22, .11, (-.86, 0, .22), -1, 16, 5, .58, dish=.2)
wheel('wheel-rear-l', .22, .12, (.88, .56, .22), 1, 16, 5, .58, dish=.2); wheel('wheel-rear-r', .22, .12, (.88, -.56, .22), -1, 16, 5, .58, dish=.2)
finish('veh-auto')
