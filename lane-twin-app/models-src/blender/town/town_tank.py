"""Overhead concrete water tank on a ring of columns."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('concrete', 'C9C2B2', .9); mat('trim', '8FB0BC', .85); mat('concrete-2', 'A69F90', .95); mat('metal', '55595A', .5, .4, double=True)
b = Part('tank')
N, R0, R1, ZB = 8, 4.0, 3.3, 13.0
b += lathe([(4.9, -.05), (4.9, .25), (0, .25)], 16, 'concrete-2', 'z')
P = lambda a, r, z: (r * math.cos(a), r * math.sin(a), z)
rad = lambda z: R0 + (R1 - R0) * z / ZB
A = [2 * math.pi * (k + .5) / N for k in range(N)]
for a in A: b += tube([P(a, R0, .2), P(a, R1, ZB)], .3, 4, 'concrete', False)
for z in (4.4, 8.7):
    for a, c in zip(A, A[1:] + A[:1]): b += tube([P(a, rad(z), z), P(c, rad(z), z)], [(.2, .26)] * 2, 3, 'concrete-2', False)
b += tube([(0, 0, .2), (0, 0, ZB + .6)], .3, 6, 'trim', False)
b += lathe([(3.6, ZB - .1), (3.6, ZB + .35), (5.2, ZB + 1.7), (5.9, ZB + 1.72), (5.9, ZB + 1.9), (5.2, ZB + 1.9), (5.2, ZB + 5.2), (5.4, ZB + 5.25), (5.4, ZB + 5.5), (3.4, ZB + 6.35), (0, ZB + 6.8)], 16,
           ['concrete-2', 'concrete', 'concrete-2', 'concrete-2', 'concrete-2', 'concrete', 'trim', 'trim', 'concrete', 'concrete'], 'z')
c = lathe([(5.24, ZB + 3.3), (5.24, ZB + 4.1)], 16, 'trim', 'z'); b += c
b += lathe([(5.82, ZB + 2.82), (5.82, ZB + 2.92)], 16, 'metal', 'z'); b += lathe([(5.82, ZB + 2.38), (5.82, ZB + 2.43)], 16, 'metal', 'z')
for k in range(8): b += tube([P(2 * math.pi * k / 8, 5.82, ZB + 1.9), P(2 * math.pi * k / 8, 5.82, ZB + 2.9)], .04, 3, 'metal', False)
# ladder up to the walkway
for x in (-.25, .25): b += tube([(x, -R0 - .55, .2), (x, -5.75, ZB + 2.9)], .045, 3, 'metal', False)
for i in range(9):
    t = (i + .5) / 9; y = -R0 - .55 + (-5.75 + R0 + .55) * t; z = .2 + (ZB + 2.7) * t
    b += face([(-.25, y, z - .035), (.25, y, z - .035), (.25, y, z + .035), (-.25, y, z + .035)], 'metal', (0, -1, 0))
finish('town-tank', VIEWS)
