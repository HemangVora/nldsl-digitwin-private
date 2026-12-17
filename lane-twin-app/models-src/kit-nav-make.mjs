// Writes public/models/cold-store.nav.json. Every number is read off cold-store.sculta (GLB x = x, y = z, z = -y).
// Usage: node kit-nav-make.mjs
import { writeFileSync } from 'node:fs'

const P = 10, FLOOR = 1.042, DOCK = 1.0
const cx = (n) => (n - 3) * P
const r = (v) => Math.round(v * 1e4) / 1e4
const LEFT = r(Math.PI / 2), BACK = r(Math.PI)
const chambers = [1, 2, 3, 4, 5]

// Dock ramp at the west end, machine room ramp in front of its open bay. Both are kit-ramp.glb: 8 m long, 1.8 m clear.
const west = { x: -29.25, z: 5.9 }, machine = { x: 29.6, z: 2.9 }

const walls = [
  // chamber block out to the plinth edge: end walls, back wall, partitions
  [-25.25, -18.3, -24.86, 0.24], [24.86, -18.3, 25.25, 0.24], [-25.25, -18.3, 25.25, -18],
  ...[1, 2, 3, 4].map((i) => [(i - 2.5) * P - 0.1, -18, (i - 2.5) * P + 0.1, 0]),
  // chamber front wall, with a 1.9 m gap at each door
  [-25.1, 0, cx(1) - 0.95, 0.24], ...[1, 2, 3, 4].map((n) => [cx(n) + 0.95, 0, cx(n + 1) - 0.95, 0.24]), [cx(5) + 0.95, 0, 25.1, 0.24],
  // sliding door leaves, parked open
  ...chambers.map((n) => [cx(n) + 1.12, 0.2, cx(n) + 3.28, 0.57]),
  // racks with bags, both sides of each aisle
  ...chambers.flatMap((n) => [[cx(n) - 4.9, -17.88, cx(n) - 0.85, -0.12], [cx(n) + 0.85, -17.88, cx(n) + 4.9, -0.12]]),
  // corridor ends and front wall, with 3.1 m gaps at the three dock doors
  [-25.25, 0.2, -24.9, 4.44], [24.9, 0.2, 25.25, 4.44],
  [-25.1, 4.2, -16.55, 4.44], [-13.45, 4.2, -1.55, 4.44], [1.55, 4.2, 13.45, 4.44], [16.55, 4.2, 25.1, 4.44],
  // machine room: back, right, front post, compressor
  [25.12, -10.3, 32.98, -10], [32.52, -10.3, 32.98, -1.1], [25.12, -1.4, 25.48, -1.2], [27.2, -7.1, 30.75, -4.3],
  // drops: dock edge, dock ends beside the ramp and the steps, sides of the steps, machine room plinth edge
  [-25.31, 7.4, 25.31, 7.62], [-25.31, 4.4, -25.25, 5], [-25.31, 6.8, -25.25, 7.46], [25.08, 4.4, 25.31, 5.12], [25.25, 6.7, 25.31, 7.46],
  [25.25, 5.04, 26.4, 5.1], [25.25, 6.7, 26.4, 6.76], [25.12, -1.16, machine.x - 0.9, -1.08], [machine.x + 0.9, -1.16, 32.98, -1.08],
  // ramp handrails
  ...[-1, 1].map((s) => [west.x - 4, west.z + s * 0.97 - 0.07, west.x + 4, west.z + s * 0.97 + 0.07]),
  ...[-1, 1].map((s) => [machine.x + s * 0.97 - 0.07, machine.z - 4, machine.x + s * 0.97 + 0.07, machine.z + 4]),
].map((w) => w.map(r))

const nav = {
  note: 'Metres, Y up. Angles are radians, as three.js rotation.y: a person at yaw 0 looks to -Z, a model at yaw 0 faces +Z. Outside floors and ramps the ground is y 0. A ramp runs from height "from" at the low end of its axis to "to" at the high end. The last group of walls also guards 1 m drops.',
  size: [58.84, 13.86, 26.91],
  min: [-25.62, 0, -18.91],
  max: [33.22, 13.86, 8],
  spawn: { x: 0, z: 6.4, yaw: 0 },
  // Nodes that are closed in the GLB. Set position.y and scale.y on the node to roll the shutter up.
  doors: [-15, 0, 15].map((x, i) => ({ node: `dock-door-${i + 1}`, x, z: 4.26, width: 3.1, open: { y: 4.1, scaleY: 0.08 } })),
  // Models that belong with this building and that the walls above already allow for.
  props: [
    { model: 'kit-ramp', x: west.x, y: 0, z: west.z, yaw: -LEFT },
    { model: 'kit-ramp', x: machine.x, y: 0, z: machine.z, yaw: 0 },
    { model: 'compressor', x: 29.6, y: 1.035, z: -5.2, yaw: 0 },
  ],
  floors: [
    { minX: -25.25, maxX: 25.25, minZ: 4.4, maxZ: 7.4, y: DOCK },
    { minX: -24.9, maxX: 24.9, minZ: 0.2, maxZ: 4.4, y: FLOOR },
    ...chambers.map((n) => ({ minX: cx(n) - 4.9, maxX: cx(n) + 4.9, minZ: -18, maxZ: 0.2, y: FLOOR })),
    { minX: 25.14, maxX: 32.52, minZ: -10, maxZ: -1.1, y: 1.035 },
  ],
  ramps: [
    { minX: west.x - 4, maxX: west.x + 4, minZ: west.z - 0.9, maxZ: west.z + 0.9, axis: 'x', from: 0, to: 1 },
    { minX: machine.x - 0.9, maxX: machine.x + 0.9, minZ: machine.z - 4, maxZ: machine.z + 4, axis: 'z', from: 1, to: 0 },
    { minX: 25.25, maxX: 26.75, minZ: 5.1, maxZ: 6.7, axis: 'x', from: 1, to: 0 }, // the existing steps
  ],
  walls,
  rooms: [
    ...chambers.map((n) => ({ id: String(n), name: `Chamber ${n}`, minX: cx(n) - 4.9, maxX: cx(n) + 4.9, minZ: -18, maxZ: 0, y: FLOOR, height: 9.97 })),
    { id: '6', name: 'Corridor', minX: -24.9, maxX: 24.9, minZ: 0.24, maxZ: 4.2, y: FLOOR, height: 4.57 },
    { id: '7', name: 'Machine room', minX: 25.14, maxX: 32.52, minZ: -10, maxZ: -1.2, y: 1.035, height: 4.37 },
  ],
  stock: chambers.flatMap((n) => [-1, 1].flatMap((s) => [...Array(8).keys()].flatMap((bay) => [...Array(4).keys()].map((tier) => (
    { room: String(n), x: r(cx(n) + s * 2.93), y: r(1.1475 + 2.2 * tier), z: r(-1.3 - 2.2 * bay), yaw: s < 0 ? BACK : 0 }))))),
  sensors: [
    // on the back wall at the end of the aisle, and on a rack post halfway along it, at chest height between the bags
    ...chambers.flatMap((n) => [{ room: String(n), x: cx(n), y: 2.6, z: -18, yaw: 0, on: 'wall' }, { room: String(n), x: r(cx(n) + 0.905), y: 2.6, z: -9, yaw: -LEFT, on: 'stock' }]),
    { room: '6', x: -4.2, y: 2.6, z: 0.205, yaw: 0, on: 'wall' },
    { room: '7', x: 28.9, y: 2.6, z: -10, yaw: 0, on: 'wall' },
  ],
}
const lines = Object.entries(nav).map(([k, v]) => {
  const body = Array.isArray(v) && typeof v[0] === 'object' ? `[\n${v.map((e) => `    ${JSON.stringify(e)}`).join(',\n')}\n  ]` : JSON.stringify(v)
  return `  ${JSON.stringify(k)}: ${body}`
})
writeFileSync(new URL('../public/models/cold-store.nav.json', import.meta.url), `{\n${lines.join(',\n')}\n}\n`)
