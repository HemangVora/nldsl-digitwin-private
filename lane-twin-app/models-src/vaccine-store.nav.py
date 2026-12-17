#!/usr/bin/env python3
"""Writes public/models/vaccine-store.nav.json from the PARAMS block of vaccine-store.sculta, then proves by flood fill
that a walker of 0.35 m radius can reach every room, the office, the dry store and the dock from spawn.
Usage: python3 vaccine-store.nav.py [--map]      Output axes are GLB axes: x east, y up, z = -(Sculta y). Angles in radians."""
import json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "vaccine-store.sculta")).read()
P = {}
exec(src.split("# PARAMS\n")[1].split("# END PARAMS")[0], {}, P)
globals().update(P)

r3 = lambda v: round(v, 3) + 0.0
FY = -BY / 2
def rect(x0, y0, x1, y1):
    "Sculta plan rectangle to a GLB [minX, minZ, maxX, maxZ]"
    return [r3(min(x0, x1)), r3(min(-y0, -y1)), r3(max(x0, x1)), r3(max(-y0, -y1))]
def box(cx, cy, w, d): return rect(cx - w / 2, cy - d / 2, cx + w / 2, cy + d / 2)

room = {i: dict(c=RX1 + GP * (i - 1) + RD3 * (i // 3), w=RW3 if i == 3 else RW, l=RL3 if i == 3 else RL, t=PT3 if i == 3 else PT,
                nb=2 if i == 3 else 3, ks=KS3 if i == 3 else KS) for i in (1, 2, 3)}
ix, iy = BX / 2 - WT, BY / 2 - WT
walls = []
# outer walls with the openings left free; OUT covers the pilasters
OUT = 0.10
front_free = sorted([(D1 - DDW / 2, D1 + DDW / 2), (D1 + GP - DDW / 2, D1 + GP + DDW / 2), (MX - MW / 2, MX + MW / 2)])
x = -BX / 2 - OUT
for a, b in front_free + [(BX / 2 + OUT, None)]:
    walls.append(rect(x, FY - OUT, a, FY + WT)); x = b
walls += [rect(-BX / 2 - OUT, FY, -ix, BY / 2 + OUT), rect(ix, FY, BX / 2 + OUT, BY / 2 + OUT), rect(-BX / 2, iy, BX / 2, BY / 2 + OUT)]
# main door leaves, held open
walls += [box(MX + s * (MW / 2 - 0.03), FY + WT + 0.52, 0.06, 1.0) for s in (-1, 1)]
# columns
walls += [box(G1 + GP * k, CY, CS, CS) for k in range(5)]
rooms, stock, sensors = [], [], []
NAME = {1: "Cold room 1", 2: "Cold room 2", 3: "Freezer room"}
for i, r in room.items():
    c, w, l, t = r["c"], r["w"], r["l"], r["t"]
    y0, y1 = RF + t, RF + t + l
    xl, xr = c - w / 2 - t, c + w / 2 + t
    walls += [rect(xl, RF, c - DW / 2, y0), rect(c + DW / 2, RF, xr, y0), rect(xl, y1, xr, y1 + t), rect(xl, RF, c - w / 2, y1 + t), rect(c + w / 2, RF, xr, y1 + t)]
    # open door leaf: bounding rectangle of the turned leaf
    hx, hy, a = c - DW / 2 - 0.02, RF - 0.036, math.radians(-DA)
    pts = [(hx + u * math.cos(a) - v * math.sin(a), hy + u * math.sin(a) + v * math.cos(a)) for u in (-0.04, DL - 0.04) for v in (-0.20, 0.04)]
    walls.append(rect(min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts)))
    rooms.append(dict(id=str(i), name=NAME[i], minX=r3(c - w / 2), maxX=r3(c + w / 2), minZ=r3(-y1), maxZ=r3(-y0), y=r3(FL + RU), height=RH))
    for s in (-1, 1):
        rx = c + s * (w / 2 - KG - KD / 2)
        walls.append(rect(rx - KD / 2, y0 + r["ks"], rx + KD / 2, y0 + r["ks"] + KB * r["nb"]))
        for b in range(r["nb"]):
            for k in range(KN):
                stock.append(dict(room=str(i), x=r3(rx), y=r3(FL + RU + K0 + KT * k), z=r3(-(y0 + r["ks"] + KB * (b + 0.5))), yaw=r3(-s * math.pi / 2)))
    # air: on the back panel, in line with the door. stock: on the front edge of the third shelf, left rack, middle bay
    sensors.append(dict(room=str(i), kind="air", x=r3(c), y=r3(FL + RU + 1.60), z=r3(-(y1 - 0.004)), yaw=0.0))
    sensors.append(dict(room=str(i), kind="stock", x=r3(c - w / 2 + KG + KD + 0.004), y=r3(FL + RU + K0 + 2 * KT - 0.028), z=r3(-(y0 + r["ks"] + KB * (1.5 if r["nb"] == 3 else 1.0))), yaw=r3(math.pi / 2)))
# right-hand rooms
walls += [rect(QX - 0.06, DY - 0.06, SDX - SDW / 2, DY + 0.06), rect(SDX + SDW / 2, DY - 0.06, ix, DY + 0.06), rect(QX - 0.06, DY, QX + 0.06, iy), rect(QX - 0.06, OY - 0.06, ix, OY + 0.06)]
oy2 = OY - 0.062; oy1 = oy2 - 0.12 - ODW
walls += [rect(QX - 0.05, FY + WT, QX + 0.05, oy1 + 0.06), rect(QX - 0.05, oy2 - 0.06, QX + 0.05, OY), rect(QX + 0.05, oy2 - 0.13, QX + 0.07 + ODW, oy2)]
ds = DY + 0.06 + 0.55
walls += [rect(ix - KG - KD, ds, ix - KG, ds + 3 * KB), rect(QX + 0.06 + KG, ds, QX + 0.06 + KG + KD, ds + 3 * KB)]
# equipment
walls += [box(IX0 + IP * (IN - 1) / 2, IYC, IP * (IN - 1) + 0.97, 0.76), rect(-4.97, iy - 0.64, -2.43, iy)]
walls += [box(G1, -5.15, TBD, TBW), box(-3.30, -4.70, TBW, TBD), box(1.40, 4.20, TBW, TBD), box(3.75, 4.20, TBW, TBD), box(9.95, OY + 0.08 + TBD / 2, TBW, TBD)]
walls += [box(ix - 0.62, OY + 0.85 + 1.32, 1.0, 2 * 1.32 + 1.2), box(-ix + 0.62, -5.95 + 1.32, 1.0, 2 * 1.32 + 1.2), box(-3.375, FY + WT + 0.62, 2.55, 1.0), rect(-6.50, -6.62, -4.83, -5.58)]
walls += [box(11.35, -6.55, 1.75, 0.80), box(13.01, OY - 0.29, 1.84, 0.50), box(11.35, -5.80, 0.56, 0.62), box(11.05, -7.75, 0.56, 0.66)]
# outside: platform edges and rails, ramp sides, plant
PYF = FY - PD
E = 0.16       # rails and bumpers
sx0, sx1 = MX - SW / 2, MX + SW / 2
rq1 = FY - 0.10 - RQ
walls += [rect(PX0, PYF - E, sx0, PYF + E), rect(sx1, PYF - E, PX1, PYF + E), rect(PX0, PYF, PX0 + 0.14, FY), rect(PX1 - 0.12, PYF, PX1, rq1 - 0.02)]
walls += [rect(sx0 - 0.08, PYF - SG * (SN - 1) - 0.1, sx0 - 0.02, PYF + 0.15), rect(sx1 + 0.02, PYF - SG * (SN - 1) - 0.1, sx1 + 0.08, PYF + 0.15)]
walls += [rect(PX1 - 0.02, rq1 - 0.12, PX1 + RR, rq1 - 0.02)]
walls += [box(CUX, CUY + CUP * (CUN - 1) / 2, 1.15, CUP * (CUN - 1) + 1.5), box(GCX, GCY, GW, GL), rect(GCX + GW / 2, GCY - 2.06, GCX + GW / 2 + 0.41, GCY + 2.06), rect(GCX - 0.86, GCY - GL / 2 - 0.46, GCX + 0.86, GCY - GL / 2), rect(CUX + 0.5, CUY - 0.7, -BX / 2, CUY + CUP * (CUN - 1) + 0.2)]

floors = [dict(zip(("minX", "minZ", "maxX", "maxZ"), q), y=y) for q, y in [
    (rect(-BX / 2, FY, BX / 2, BY / 2), FL), (rect(PX0, PYF, PX1, FY), FL),
    (rect(YX0, YY0, YX1, PYF - SG * (SN - 1)), YD), (rect(YX0, PYF - SG * (SN - 1), sx0, PYF), YD), (rect(sx1, PYF - SG * (SN - 1), YX1, PYF), YD),
    (rect(YX0, PYF, PX0, BY / 2), YD), (rect(PX1, PYF, YX1, rq1 - 0.04), YD), (rect(PX1 + RR, rq1 - 0.04, YX1, FY), YD), (rect(BX / 2, FY, YX1, BY / 2), YD), (rect(YX0, BY / 2, YX1, YY1), YD)]]
def ramp(q, axis, a, b): return dict(zip(("minX", "minZ", "maxX", "maxZ"), q), axis=axis, **{"from": a, "to": b})
ramps = [ramp(rect(sx0, PYF - SG * (SN - 1), sx1, PYF), "z", FL, YD),   # the steps, walked as a slope
         ramp(rect(PX1, rq1 - 0.04, PX1 + RR, FY), "x", FL, YD)]
nav = dict(note='Metres, Y up. Angles are radians, as three.js rotation.y: a person at yaw 0 looks to -Z, a model at yaw 0 faces +Z. The steps are listed as a ramp. Walls also guard the platform edges. generator and docks give places for the kit generator and the van.',
           size=[r3(YX1 - YX0), 6.85, r3(YY1 - YY0)], building=[BX, 5.96, BY], spawn=dict(x=MX, z=r3(-(PYF - 4.0)), yaw=0.0), floors=floors, ramps=ramps, walls=walls, rooms=rooms, stock=stock, sensors=sensors,
           generator=dict(x=GCX, y=r3(YD + 0.165), z=r3(-GCY), yaw=r3(math.pi / 2), maxLength=GL, maxWidth=GW),
           docks=[dict(x=r3(D1 + GP * k), y=YD, z=r3(-(PYF - 0.17 - 2.75)), yaw=r3(math.pi / 2)) for k in (0, 1)])

# ---------- proof ----------
R, S, STEP = 0.35, 0.05, 0.20
nx, nz = int((YX1 - YX0) / S), int((YY1 - YY0) / S)
X = lambda i: YX0 + (i + 0.5) * S
Z = lambda j: -YY1 + (j + 0.5) * S
def height(x, z):
    h = None
    for q in nav["ramps"]:
        if q["minX"] <= x <= q["maxX"] and q["minZ"] <= z <= q["maxZ"]:
            f = (x - q["minX"]) / (q["maxX"] - q["minX"]) if q["axis"] == "x" else (z - q["minZ"]) / (q["maxZ"] - q["minZ"])
            return q["from"] + f * (q["to"] - q["from"])
    for q in nav["floors"]:
        if q["minX"] <= x <= q["maxX"] and q["minZ"] <= z <= q["maxZ"]: h = q["y"] if h is None else max(h, q["y"])
    return h
def build(R):
    free = [[height(X(i), Z(j)) for i in range(nx)] for j in range(nz)]
    for a, b, c, d in walls:
        for j in range(max(0, int((b - R + YY1) / S) - 1), min(nz, int((d + R + YY1) / S) + 2)):
            for i in range(max(0, int((a - R - YX0) / S) - 1), min(nx, int((c + R - YX0) / S) + 2)):
                ex, ez = max(a - X(i), 0, X(i) - c), max(b - Z(j), 0, Z(j) - d)
                if ex * ex + ez * ez < R * R: free[j][i] = None
    return free
def flood(free):
    i0, j0 = int((nav["spawn"]["x"] - YX0) / S), int((nav["spawn"]["z"] + YY1) / S)
    assert free[j0][i0] is not None, "spawn is blocked"
    seen = [[0] * nx for _ in range(nz)]; seen[j0][i0] = 1; todo = [(i0, j0)]
    while todo:
        n = []
        for i, j in todo:
            for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= a < nx and 0 <= b < nz and not seen[b][a] and free[b][a] is not None and abs(free[b][a] - free[j][i]) <= STEP: seen[b][a] = 1; n.append((a, b))
        todo = n
    return seen
goals = {f'room {q["id"]} centre': ((q["minX"] + q["maxX"]) / 2, (q["minZ"] + q["maxZ"]) / 2) for q in rooms}
goals |= {f'room {q["room"]} {q["kind"]} sensor, 0.6 m away': (q["x"] + 0.6 * math.sin(q["yaw"]), q["z"] + 0.6 * math.cos(q["yaw"])) for q in sensors}
goals |= {"dock": (D1, -(FY - 1.5)), "packing tables": (2.6, -5.4), "refrigerators": (3.75, -7.4), "distribution boards": (-3.5, -7.3), "office": (12.9, 4.9), "dry store": (SDX, -5.0),
          "cold box bay": (12.0, 1.5), "condensing units": (-17.6, -4.9), "generator pad": (15.9, -4.6)}
def main():
    ok = True
    for rad in (R, 0.45):
        seen = flood(build(rad)); print(f"walker radius {rad} m, grid {S} m, largest step {STEP} m")
        for k, (x, z) in goals.items():
            hit = bool(seen[int((z + YY1) / S)][int((x - YX0) / S)]); ok &= hit or rad > R
            print(f"  {'reached' if hit else 'BLOCKED'}  {k}")
    if "--map" in sys.argv:
        f = build(R); seen = flood(f)
        for j in range(0, nz, 8): print("".join("." if seen[j][i] else (" " if f[j][i] is not None else "#") for i in range(0, nx, 5)))
    if not ok: sys.exit("not every place can be reached; nav file not written")
    out = os.path.join(HERE, "../public/models/vaccine-store.nav.json")
    txt = json.dumps(nav, separators=(",", ":")).replace('],"', '],\n"').replace("},{", "},\n{")
    open(out, "w").write(txt + "\n")
    print(f"wrote {os.path.normpath(out)}: {len(walls)} walls, {len(stock)} stock places, {len(sensors)} sensors")
main()
