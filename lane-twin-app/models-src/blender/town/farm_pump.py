"""Tube-well pump house with its outlet running into an open cistern."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('wall', 'D9CBB0', .9); mat('trim', 'B8AE9C', .9); mat('roof', 'A79F91', .95); mat('glass', '20282B', .3); mat('door', '4B7286', .7); mat('metal', '5E7F8C', .45, .4); mat('water', '5F8F95', .08); mat('wood', '6E5138', .9)
b = Part('pump-house')
b += slab(-2.7, .5, -1.7, 1.4, -.05, .2, 'trim')
shell(b, -2.5, .3, -1.3, 1.2, .2, 2.7, 'wall', front=[(.5, 1.45, .2, 2.15, 'door'), (1.9, 2.45, 1.35, 1.95, 'winp')], left=[(.8, 1.6, 1.4, 2.0, 'flatp')], back=[(1, 1.8, 1.4, 2.0, 'flat')], depth=.12)
for z in (.75, 1.6): b += face([(-1.95, -1.17, z), (-1.1, -1.17, z), (-1.1, -1.17, z + .05), (-1.95, -1.17, z + .05)], 'glass', (0, -1, 0))
b += (bevel(box(-2.8, .6, -1.75, 1.5, 2.7, 2.86, 'roof'), .04))
# bore head, outlet pipe, valve wheel
b += lathe([(.2, .0), (.2, .55), (.26, .55), (.26, .62), (0, .62)], 10, 'metal', 'z', (1.0, -.6, 0)); b += slab(.6, 1.4, -1.0, -.2, -.05, .08, 'trim')
b += tube([(1.0, -.6, .6), (1.0, -.6, 1.2), (1.16, -.6, 1.36), (2.0, -.6, 1.36), (2.22, -.6, 1.26), (2.3, -.6, 1.0)], .09, 8, 'metal')
b += lathe([(.14, 1.44), (.14, 1.5)], 8, 'metal', 'x', (0, -.6, 1.36)); b += tube([(1.6, -.6, 1.4), (1.6, -.6, 1.66)], .025, 4, 'metal'); b += lathe([(0, 1.64), (.15, 1.65), (.15, 1.68), (0, 1.69)], 10, 'door', 'z', (1.6, -.6, 0))
b += tube([(2.3, -.6, 1.02), (2.36, -.6, .8), (2.4, -.6, .5)], [.07, .085, .12], 6, 'water', False)
# cistern with water, and its channel
x0, x1, y0, y1 = 1.75, 4.15, -1.5, 1.1
t = loft([rect(x0, x1, y0, y1, -.05), rect(x0, x1, y0, y1, .72), rect(x0, x1, y0, y1, .76, -.03), rect(x0, x1, y0, y1, .76, -.17), rect(x0, x1, y0, y1, .4, -.2)], 'trim', False)
t.normal_update()
if max(t.faces, key=lambda f: f.calc_center_median().z).normal.z < 0: bmesh.ops.reverse_faces(t, faces=t.faces[:])
b += t; b += face(rect(x0, x1, y0, y1, .6, -.18), 'water', (0, 0, 1))
for y in (-2.9,): 
    for x in (2.55, 3.05): b += slab(x - .05, x + .05, y, -1.5, -.05, .2, 'trim')
    b += face([(2.6, -2.9, .1), (3.0, -2.9, .1), (3.0, -1.5, .1), (2.6, -1.5, .1)], 'water', (0, 0, 1)); b += slab(2.6, 3.0, -1.53, -1.49, .1, .62, 'water', '-z +y')
# power pole and cable, meter box
b += tube([(-3.2, .9, -.05), (-3.2, .9, 5.2)], [.1, .07], 6, 'wood'); b += box(-3.25, -3.15, .4, 1.4, 4.8, 4.9, 'wood')
for y in (.5, 1.3): b += lathe([(.05, 4.9), (.06, 5.02), (0, 5.06)], 6, 'wall', 'z', (-3.2, y, 0))
b += tube([(-3.2, .5, 4.95), (-2.95, 0, 3.7), (-2.52, -.5, 2.5)], .02, 3, 'glass', False)
b += drop(box(.3, .42, -.95, -.5, 1.3, 1.9, 'door'), '-x')
finish('farm-pump', VIEWS)
