"""10 x 10 m patch of potato: ridged soil with a broken leafy row on each ridge. Rows run along X, and patches tile both ways."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from build import *
mat('soil', '7B5C40', 1); mat('leaf', '4C6835', .85); mat('leaf-2', '657C46', .85)
b = Part('crop'); r = random.Random(11)
N = 11; w = 10 / N
for i in range(N):
    y = -5 + i * w
    for a, c, za, zc in ((y, y + w / 2, .02, .24), (y + w / 2, y + w, .24, .02)):
        b += face([(-5, a, za), (5, a, za), (5, c, zc), (-5, c, zc)], 'soil', (0, 0, 1))
    yc = y + w / 2; M = 13; L, T, R = [], [], []
    for k in range(M):
        x = -5 + 10 * k / (M - 1); big = k % 2; j = lambda q: r.uniform(-q, q)
        e = 0 < k < M - 1
        hw = (.34 if big else .2) + j(.03); h = (.62 if big else .42) + j(.07)
        if not e: hw, h = .22, .44
        X = x + (j(.12) if e else 0)
        L.append((X, yc - hw, .16)); T.append((X, yc + (j(.05) if e else 0), h)); R.append((X, yc + hw, .16))
    for A, B in ((L, T), (T, R)):
        for k in range(M - 1):
            for tri in ((A[k], A[k + 1], B[k + 1]), (A[k], B[k + 1], B[k])):
                b += face(tri, 'leaf-2' if r.random() < .3 else 'leaf', (0, -1 if A is L else 1, .6))
    for k in range(7):       # loose top leaves
        x = -4.6 + k * 1.45 + r.uniform(-.3, .3); a = r.uniform(0, 3.1); s = r.uniform(.24, .34); z = .46
        P = [(x + s * math.cos(a + q), yc + s * .9 * math.sin(a + q), z + r.uniform(-.06, .04)) for q in (0, 2.1, 4.2)]
        top = (x, yc, z + .24)
        for q in range(3): b += face([P[q], P[(q + 1) % 3], top], 'leaf-2', (0, 0, 1))
finish('farm-crop', VIEWS, smooth=12)
