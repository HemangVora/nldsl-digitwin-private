"""Draws docs/system-architecture.html. Solid = runs in the prototype today, dashed = Stage 3."""
import pathlib
W, H, X, Y = 328, 88, [64, 536, 1008, 1480], [292, 408, 524, 640]
cols = [("1", "Assets and sensors", [("Cold store chambers", "JediSense nodes: air and stock", 0), ("Plant panel (PLC)", "Alarms, read over Modbus", 0), ("Truck with load", "JediSense unit on the road leg", 0), ("Admin setup", "Cargo, limits, load, backup power", 1)]),
        ("2", "Data", [("MQTT broker", "Device readings, time-stamped", 0), ("Checks and joins", "Gaps, stuck values, site and lot", 0), ("Weather and prices", "Open-Meteo live, data.gov.in", 1), ("ULIP FASTag toll events", "After the data request", 0)]),
        ("3", "Twin core", [("State of each asset", "Store, truck, terminal and lot", 1), ("Heat-balance model", "Room air, outer and inner stock", 1), ("Cargo profiles", "Potato, vaccine: limits and harm", 1), ("What-if engine", "Act now against do nothing", 1)]),
        ("4", "Decisions", [("Operator screen", "3D map, time left, next step", 1), ("Phone alert", "Deadline and one action", 0), ("Decision log", "What was done, and when", 1), ("Lot condition record", "Follows the lot; offered to ULIP", 0)])]
o = []
DASH = ' stroke-dasharray="6 5"'
def t(x, y, s, size, fill, anchor="start", w=400):
    o.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{w}">{s}</text>')
def path(d, plan=0, arrow=1, halo=0):
    if halo: o.append(f'<path d="{d}" fill="none" stroke="#080808" stroke-width="10"/>')
    colour, head = ("#8a8a8a", "g") if plan else ("#d7ff4f", "l")
    end = f' marker-end="url(#{head})"' if arrow else ""
    o.append(f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="2"{DASH if plan else ""}{end}/>')
def box(x, y, w, h, run):
    o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#171717" stroke="{"#4a4a4a" if run else "#8a8a8a"}"{"" if run else DASH}/>')
t(64, 96, "JediSense Lane Twin: system architecture", 44, "#f5f5f5", w=500)
t(64, 140, "What is connected to what, from the sensor in the chamber to the action at the site", 22, "#a0a0a0")
for (n, h, _), x in zip(cols, X):
    o.append(f'<rect x="{x}" y="200" width="376" height="556" fill="#111" stroke="#3a3a3a"/>')
    t(x + 24, 252, n, 24, "#d7ff4f", w=500); t(x + 50, 252, h, 24, "#f5f5f5", w=500)
a, b, c, d = [(x + 24, x + 24 + W) for x in X]
m = [y + H // 2 for y in Y]
mid = W // 2
path(f"M{a[1]} {m[2]}H488V{m[0]}", 1, 0); path(f"M{a[1]} {m[1]}H488", 1, 0); path(f"M{a[1]} {m[0]}H{b[0]-2}", 1)
path(f"M{b[0]+mid} {Y[0]+H}V{Y[1]-2}", 1)
path(f"M{b[0]} {m[3]}H{X[1]+10}V{m[1]}H{b[0]-2}", 1)
path(f"M{b[1]} {m[1]}H960V{m[0]-14}H{c[0]-2}", 1)
path(f"M{b[1]} {m[2]}H976V{m[0]+4}H{c[0]-2}")
path(f"M{a[0]+mid} {Y[3]+H}V784H992V{m[0]+22}H{c[0]-2}")
for i in range(3): path(f"M{c[0]+mid} {Y[i]+H}V{Y[i+1]-2}")
path(f"M{c[1]} {m[3]}H1440V{m[0]}H{d[0]-2}"); path(f"M1440 {m[1]}H{d[0]-2}", 1)
path(f"M{d[0]} {m[2]}H1408V{m[1]}H{c[1]+2}", 1, 1, 1)
path(f"M{d[1]} {m[0]}H{X[3]+366}V{m[2]}H{d[1]+2}")
path(f"M{d[0]+mid} {Y[1]+H}V{Y[2]-2}", 1); path(f"M{d[0]+mid} {Y[2]+H}V{Y[3]-2}", 1)
for (_, _, nodes), x in zip(cols, X):
    for (k, s, run), y in zip(nodes, Y):
        box(x + 24, y, W, H, run)
        t(x + 44, y + 38, k, 21, "#f5f5f5" if run else "#cfcfcf", w=500); t(x + 44, y + 66, s, 18, "#a0a0a0")
path("M1668 756V844H120V758", 1)
o.append('<rect x="540" y="824" width="840" height="40" fill="#080808"/>')
t(960, 851, "The operator acts at the site, sensors measure the effect, and the twin runs again", 21, "#f5f5f5", "middle")
box(64, 912, 36, 20, 1); t(114, 929, "Runs in the prototype today, on simulated incidents", 19, "#a0a0a0")
box(660, 912, 36, 20, 0); t(710, 929, "To be connected or built in Stage 3", 19, "#a0a0a0")
t(1856, 929, "Uvera Innovation Hub, DT26-1457", 19, "#a0a0a0", "end")
mk = lambda i, c: f'<marker id="{i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>'
page = """<!doctype html><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500&display=swap');body{margin:0;background:#080808}text{font-family:"Space Grotesk",sans-serif}svg{display:block}</style>"""
page += '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="980" viewBox="0 0 1920 980"><defs>' + mk("l", "#d7ff4f") + mk("g", "#8a8a8a") + '</defs><rect width="1920" height="980" fill="#080808"/>' + "".join(o) + "</svg>\n"
pathlib.Path(__file__).parents[1].joinpath("docs/system-architecture.html").write_text(page)
