"""Round fodder stack on a pole, with loose sheaves beside it."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('straw', 'C9A75E', 1); mat('straw-2', 'A98645', 1); mat('straw-3', 'DCC183', 1); mat('wood', '6E5138', .9)
b = Part('hay'); r = random.Random(5)
prof = [(2.0, 0), (2.12, .55), (2.22, 1.25), (2.28, 1.8), (1.95, 2.35), (1.45, 3.0), (.85, 3.65), (.28, 4.2), (0, 4.3)]
st = lathe(prof, 18, ['straw-2', 'straw', 'straw', 'straw-3', 'straw-3', 'straw', 'straw-3', 'straw-2'], 'z')
for v in st.verts:
    if .1 < v.co.z < 4: v.co *= 1 + r.uniform(-.035, .035); v.co.z += r.uniform(-.06, .06)
b += st
b += tube([(0, 0, 4.1), (.05, .02, 5.0)], .05, 5, 'wood')
b += lathe([(2.27, 1.72), (2.42, 1.56), (2.2, 1.5)], 18, 'straw-2', 'z')       # shaggy eave
for i in range(26):     # straws sticking out
    a = r.uniform(0, 6.28); z = r.uniform(.5, 3.2); R = 2.1 if z < 1.9 else 2.1 - (z - 1.9) * .85
    p = Vector((R * math.cos(a), R * math.sin(a), z)); q = p + Vector((math.cos(a) * .3, math.sin(a) * .3, -.28)); s = Vector((-math.sin(a), math.cos(a), 0)) * .09
    b += face([p - s, p + s, q], 'straw-3' if i % 2 else 'straw-2', (math.cos(a), math.sin(a), .5))
for x, y, t, a in ((2.9, -1.0, .1, .3), (3.35, -.35, -.12, 1.4), (2.75, -.2, .05, 2.2), (-2.6, -1.5, .1, .8), (3.2, .5, .1, 0)):      # standing sheaves
    s = lathe([(.42, 0), (.16, .72), (.34, 1.25), (0, 1.32)], 9, ['straw', 'straw-3', 'straw-2'], 'z')
    b += move(s, (x, y, .03), rx=t, rz=a)
    b += move(lathe([(.175, .68), (.175, .76)], 9, 'wood', 'z'), (x, y, .03), rx=t, rz=a)
for x, y, a in ((-2.75, .4, .35), (-2.9, 1.15, .2)):
    b += drop(bevel(box(x - .5, x + .5, y - .3, y + .3, -.03, .42, 'straw'), .05), '-z')
b += drop(bevel(box(-3.3, -2.35, .5, 1.1, .42, .86, 'straw-3'), .05), '-z')
finish('farm-hay', VIEWS, smooth=32)
