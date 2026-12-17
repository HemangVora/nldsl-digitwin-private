"""Five floors of flats over open parking, with stacked balconies."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('wall', 'DDD2BA', .9); mat('trim', 'F0EADC', .85); mat('roof', 'A79F91', .95); mat('glass', '222B30', .25); mat('accent', 'C08A5A', .9); mat('tank', '1D1F21', .6)
b = Part('flats')
X0, X1, Y0, Y1, G, S, N = -6.5, 6.5, -5, 5, 2.9, 3.05, 5
TOP = G + N * S
b += slab(X0 - .3, X1 + .3, Y0 - .3, Y1 + .3, -.05, .15, 'roof')
for x in (-6.2, -2.2, 2.2, 6.2):
    for y in ((-4.7, 4.7) if abs(x) > 3 else (-4.7,)): b += slab(x - .22, x + .22, y - .22, y + .22, .15, G, 'trim', '-z +z')
b += slab(-2.4, 2.4, -1.5, 4.4, .15, G, 'accent', '-z +z'); b += face([(-.7, -1.52, .15), (.7, -1.52, .15), (.7, -1.52, 2.4), (-.7, -1.52, 2.4)], 'glass', (0, -1, 0))
b += face(rect(X0, X1, Y0, Y1, G), 'trim', (0, 0, -1))
shell(b, X0, X1, Y0, Y1, G, TOP, 'wall')
# tall stair bay in the middle of the front, in the second colour
b += slab(-1.25, 1.25, Y0 - .55, Y0, G, TOP + 1.0, 'accent', '-z')
for k in range(N):
    z = G + k * S
    b += face([(-.55, Y0 - .59, z + .9), (.55, Y0 - .59, z + .9), (.55, Y0 - .59, z + 2.1), (-.55, Y0 - .59, z + 2.1)], 'glass', (0, -1, 0))
    for s in (-1, 1):
        # balcony: floor, front wall with coping line, side wall; the door behind it
        xa, xb = (1.75, 4.15) if s > 0 else (-4.15, -1.75)
        b += slab(xa, xb, Y0 - 1.2, Y0, z - .02, z + .14, 'trim', '+y')
        b += slab(xa, xb, Y0 - 1.2, Y0 - 1.1, z + .14, z + 1.0, 'accent' if k % 2 else 'trim', '-z')
        for x, d in ((xa, -1), (xb, 1)): b += face([(x, Y0 - 1.1, z + .14), (x, Y0, z + .14), (x, Y0, z + 1.0), (x, Y0 - 1.1, z + 1.0)], 'trim', (d, 0, 0))
        b += face([(xa + .3, Y0 - .04, z + .14), (xb - .3, Y0 - .04, z + .14), (xb - .3, Y0 - .04, z + 2.35), (xa + .3, Y0 - .04, z + 2.35)], 'glass', (0, -1, 0))
        xa, xb = (4.75, 6.05) if s > 0 else (-6.05, -4.75)
        b += face([(xa, Y0 - .04, z + .95), (xb, Y0 - .04, z + .95), (xb, Y0 - .04, z + 2.25), (xa, Y0 - .04, z + 2.25)], 'glass', (0, -1, 0))
        xs = s * (X1 + .04)
        for y in (-2.9, 2.2): b += face([(xs, y, z + .95), (xs, y + 1.4, z + .95), (xs, y + 1.4, z + 2.25), (xs, y, z + 2.25)], 'glass', (s, 0, 0))
        for x in (1.0, 4.2): b += face([(s * x, Y1 + .04, z + .95), (s * (x + 1.4), Y1 + .04, z + .95), (s * (x + 1.4), Y1 + .04, z + 2.25), (s * x, Y1 + .04, z + 2.25)], 'glass', (0, 1, 0))
    # sunshade band over the windows of each floor
    R = loft([rect(X0, X1, Y0, Y1, z + 2.40), rect(X0, X1, Y0, Y1, z + 2.40, .4), rect(X0, X1, Y0, Y1, z + 2.60)], 'trim', False)
    R.normal_update()
    if min(R.faces, key=lambda f: f.calc_center_median().z).normal.z > 0: bmesh.ops.reverse_faces(R, faces=R.faces[:])
    b += R
parapet(b, X0, X1, Y0, Y1, TOP, 1.0, 'wall')
b += slab(-2.2, 2.2, -.5, 3.6, TOP, TOP + 2.5, 'accent', '-z +z'); b += box(-2.4, 2.4, -.7, 3.8, TOP + 2.5, TOP + 2.66, 'trim')
b += lathe([(1.0, TOP + 2.66), (1.0, TOP + 4.0), (0, TOP + 4.25)], 10, 'tank', 'z', (0, 1.6, 0))
b += lathe([(.7, TOP), (.7, TOP + 1.3), (0, TOP + 1.5)], 8, 'tank', 'z', (4.6, 2.8, 0)); b += lathe([(.7, TOP), (.7, TOP + 1.3), (0, TOP + 1.5)], 8, 'tank', 'z', (4.6, 1.1, 0))
finish('town-tower', VIEWS)
