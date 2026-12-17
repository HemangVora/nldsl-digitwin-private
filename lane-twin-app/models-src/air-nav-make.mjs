// Writes public/models/air-terminal.nav.json. The numbers come from the constants in air-terminal.sculta, read from the file,
// so the nav data follows the model. GLB axes: x = x, y = z, z = -y. Usage: node air-nav-make.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const src = readFileSync(new URL('air-terminal.sculta', import.meta.url), 'utf8')
const C = {}
for (const [, k, v] of src.matchAll(/^([A-Z][A-Z0-9]*) = ([^\n#]+)/gm)) {
  if (/["[(]\w*["\[]|\[/.test(v)) continue
  try { C[k] = Function(...Object.keys(C), 'bc', 'bx', `return ${v}`)(...Object.values(C), (i) => -C.HX + C.B * (i + 0.5), (i) => -C.HX + C.B * i) } catch { /* not a plain number */ }
}
const { FL, HX, HY, WT, EX, LX0, LX1, LY0, RL, AY, CX0, CX1, CY0, CY1, T, CH, CXM, DW, KX, KY, RT, LN1, LN2, LN3, RX1, RX2, RY1, RY2, KX0, KB, KF, KR, KZ2, KMY, SY, QX, QY, AX, A0, A1, AC, NW, PX, PY } = C
const bc = (i) => -HX + C.B * (i + 0.5), bx = (i) => -HX + C.B * i, ly = (k) => -2.95 + 3.3 * k
const r = (v) => Math.round(v * 1e4) / 1e4 + 0
const L = r(Math.PI / 2), BACK = r(Math.PI)
// model x0, y0, x1, y1 -> [minX, minZ, maxX, maxZ]
const rect = (x0, y0, x1, y1) => [x0, -y1, x1, -y0]
const around = (x, y, w, d) => rect(x - w, y - d, x + w, y + d)
const area = (x0, y0, x1, y1, more) => { const [minX, minZ, maxX, maxZ] = rect(x0, y0, x1, y1).map(r); return { minX, maxX, minZ, maxZ, ...more } }

const gap = 2.44                              // half clear width of an apron door
const in0 = HY - 0.06, out = HY + 0.16        // wall thickness used for walking
const doorHalf = DW / 2 - 0.03                // cool room door, between the jambs
const plane = { x: r(NW + 14.85), y: FL, z: -AC, yaw: 0 }          // nose wheel on its stop line
const tug = { x: r(PX - 2.06), y: FL, z: -20.9, yaw: 0 }           // dolly deck level with the stand
const onPlane = (x0, y0, x1, y1) => rect(plane.x + x0, AC + y0, plane.x + x1, AC + y1)

const walls = [
  // gable walls
  rect(-HX - 0.2, -out, -HX + 0.05, out), rect(HX - 0.05, -out, HX + 0.2, out),
  // apron wall: gaps at the three sliding doors; parked leaves stand just outside it
  rect(-HX - 0.2, in0, bc(3) - gap, AY + 0.34), rect(bc(3) + gap, in0, bc(4) - gap, AY + 0.2), rect(bc(4) + gap, in0, bc(7) - gap, AY + 0.34), rect(bc(7) + gap, in0, HX + 0.2, out),
  // truck wall: gap at the entrance only. It also closes the four dock openings, which are a 1 m drop without a truck
  rect(-HX - 0.2, -HY - 0.2, EX - 1.05, -in0), rect(EX + 1.05, -HY - 0.2, HX + 0.2, -in0),
  ...[1, 2, 3, 4].map((i) => rect(bc(i) - 1.8, -HY - 0.72, bc(i) + 2.08, -HY - 0.2)),      // dock shelters and bumpers outside
  rect(EX - 1.06, -HY - 1.14, EX - 0.96, -HY - 0.2), rect(EX + 0.96, -HY - 1.14, EX + 1.06, -HY - 0.2),
  // portal columns
  ...[...Array(9).keys()].flatMap((i) => [-1, 1].map((s) => around(bx(i) + (i === 0 ? 0.16 : i === 8 ? -0.16 : 0), s * (HY - 0.25), 0.21, 0.28))),
  // cool room: walls with a gap at the door, parked door leaf, controller
  rect(CX0, CY1 - T, CX1, CY1), rect(CX0, CY0, CX0 + T, CY1), rect(CX1 - T, CY0, CX1 + 0.06, CY1),
  rect(CX0, CY0 - 0.06, CXM - doorHalf, CY0 + T), rect(CXM + doorHalf, CY0 - 0.06, CX1, CY0 + T),
  around(CXM + DW / 2 + 1.6, CY0 - 0.15, 1.46, 0.16), around(CXM - 1.95, CY0 - 0.07, 0.18, 0.08),
  // roller beds in the cool room and in the hall, with the lane end stops
  ...[RX1, RX2].map((x) => rect(x - 1.36, RY1 - 1.66, x + 1.36, RY2 + 1.66)),
  ...[LN1, LN2, LN3].map((x) => rect(x - 1.36, ly(0) - 1.84, x + 1.36, ly(2) + 1.66)),
  // rack, scale posts, bollards
  rect(KX0 - 0.16, KF - 0.2, KX0 + 3 * KB + 0.16, KR + 0.16), ...[bc(3), bc(4)].map((x) => around(x + 2.11, SY, 0.17, 0.23)),
  ...[[CX1 + 0.35, CY0 - 0.35], [CXM - DW / 2 - 0.35, CY0 - 0.75], [CXM + DW / 2 + 3.25, CY0 - 0.75], [0, HY - 0.95], [-5.5, HY - 0.95], [5.5, HY - 3.8]].map(([x, y]) => around(x, y, 0.14, 0.14)),
  // customs desk with its staff area, inspection table
  rect(QX - 0.48, QY - 2.25, HX, QY + 1.85), around(QX + 0.1, -2.6, 0.52, 1.22),
  // apron: condensing unit, pallet stand, aircraft (fuselage, wing roots with engines and main gear), tug with dolly
  rect(KX - 1.32, HY, KX + 1.32, KY + 0.62), around(PX, PY, 1.68, 1.4),
  onPlane(-18.9, -2.1, 18.9, 2.1), onPlane(-7.4, -6.2, 1.7, -2.1), onPlane(-7.4, 2.1, 1.7, 6.2), rect(tug.x - 3.9, -tug.z - 1.36, tug.x + 3.85, -tug.z + 1.36),
  // drops and rails: apron edge, entrance landing, ramp and steps
  rect(-AX - 0.06, A0, -AX, A1), rect(AX, A0, AX + 0.06, A1), rect(-AX, A1, AX, A1 + 0.06), rect(-AX, A0 - 0.06, -HX - 0.2, A0), rect(HX + 0.2, A0 - 0.06, AX, A0),
  rect(LX0, LY0, LX0 + 0.09, -HY - 0.2), rect(LX1, LY0 + 0.02, LX1 + RL, LY0 + 0.1),
  rect(LX0 + 0.03, LY0 - 1.5, LX0 + 0.11, LY0 + 0.07), rect(LX1 - 0.11, LY0 - 1.5, LX1 - 0.03, LY0 + 0.07),
].map((w) => w.map(r))

const deck = FL + RT, half = { long: 1.586, short: 1.211 }                  // pallet faces, for the sensors in the stock
const main = { 1: { x: RX2, y: RY2 }, 2: { x: LN2, y: ly(0) }, 3: { x: PX, y: PY } }
const at = (room, x, y, h, yaw) => ({ room, x: r(x), y: r(h), z: r(-y), yaw })
const nav = {
  note: 'Metres, Y up. Angles are radians, as three.js rotation.y: a person at yaw 0 looks to -Z, a model at yaw 0 faces +Z. Outside floors and ramps the ground is y 0. The hall and the apron share one level, y 1. Room 1 stands inside room 2: test room 1 first. The first stock entry of a room is its main position. Walls already allow for the props.',
  size: [60, 11.88, 68.0],
  min: [-30, 0, -52.19],
  max: [30, 11.88, 15.81],
  spawn: { x: r((LX0 + LX1) / 2), z: 19.5, yaw: 0 },
  props: [{ model: 'air-freighter', ...plane }, { model: 'air-tug', ...tug }],
  floors: [
    area(-HX, -HY - 0.15, HX, A0, { y: FL }),
    area(-AX, A0, AX, A1, { y: FL }),
    area(LX0, LY0, LX1, -HY - 0.15, { y: FL }),
  ],
  ramps: [
    area(LX1, LY0 + 0.08, LX1 + RL, -HY - 0.2, { axis: 'x', from: FL, to: 0 }),
    area(LX0 + 0.1, LY0 - 1.5, LX1 - 0.1, LY0, { axis: 'z', from: FL, to: 0 }), // the steps
  ],
  walls,
  rooms: [
    { id: '1', name: 'Cool room', ...area(CX0 + T, CY0 + T, CX1 - T, CY1 - T, { y: FL, height: CH }) },
    { id: '2', name: 'Cargo hall', ...area(-HX, -in0, HX, in0, { y: FL, height: r(WT - FL) }) },
    { id: '3', name: 'Apron', ...area(-AX, A0, AX, A1, { y: FL, height: 12 }) },
  ],
  stock: [
    at('1', main[1].x, main[1].y, deck + 0.008, L),
    at('2', main[2].x, main[2].y, deck, L),
    at('2', LN1, ly(1), deck, L), at('2', LN1, ly(2), deck, L), at('2', LN3, ly(2), deck, L), at('2', LN3, ly(1), deck, L),
    at('2', KX0 + 0.5 * KB, KMY, deck, 0), at('2', KX0 + 2.5 * KB, KMY, deck, 0), at('2', KX0 + 0.5 * KB, KMY, FL + KZ2, 0), at('2', KX0 + 1.5 * KB, KMY, FL + KZ2, 0),
    at('3', main[3].x, main[3].y, deck, 0),
  ],
  sensors: [
    { ...at('1', CXM, CY1 - T, FL + 1.7, 0), on: 'wall' },
    { ...at('1', main[1].x - half.short, main[1].y, deck + 1.0, -L), on: 'stock' },
    { ...at('2', CX1 + 0.005, CY0 + 3.1, FL + 1.7, L), on: 'wall' },
    { ...at('2', main[2].x, main[2].y - half.long, deck + 1.0, 0), on: 'stock' },
    { ...at('3', 0, AY + 0.175, FL + 1.7, BACK), on: 'wall' },
    { ...at('3', main[3].x, main[3].y - half.short, deck + 1.0, 0), on: 'stock' },
  ],
}
const lines = Object.entries(nav).map(([k, v]) => {
  const body = Array.isArray(v) && typeof v[0] === 'object' ? `[\n${v.map((e) => `    ${JSON.stringify(e)}`).join(',\n')}\n  ]` : JSON.stringify(v)
  return `  ${JSON.stringify(k)}: ${body}`
})
const text = `{\n${lines.join(',\n')}\n}\n`
if (/NaN|null|undefined/.test(text)) throw new Error('a constant is missing')
writeFileSync(new URL('../public/models/air-terminal.nav.json', import.meta.url), text)
console.log(`air-terminal.nav.json: ${walls.length} walls, ${nav.stock.length} stock positions, ${nav.sensors.length} sensors`)
