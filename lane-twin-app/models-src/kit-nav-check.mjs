// Proves that a building can be walked. Usage: node kit-nav-check.mjs [building ...]   (default: cold-store)
// 1. Flood-fills a 5 cm grid from `spawn` for a walker of 0.35 m radius and lists the rooms it reaches.
// 2. Does the same from open ground, so the ramps and steps are proved too.
// 3. Cuts the real GLB meshes (building and props) between knee and head height and checks that no reached
//    cell has a surface closer than 0.28 m, so the hand-written walls are tested against the model itself.
import { existsSync, readFileSync } from 'node:fs'

const R = 0.35, CELL = 0.05, STEP = 0.25, CLEAR = 0.28
const dir = new URL('../public/models/', import.meta.url)

function mesh(name, place = { x: 0, y: 0, z: 0, yaw: 0 }, skip = () => false) {
  const b = readFileSync(new URL(`${name}.glb`, dir)), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = 28 + n
  const read = (i) => {
    const a = j.accessors[i], v = j.bufferViews[a.bufferView], w = { SCALAR: 1, VEC3: 3 }[a.type]
    const [size, get] = { 5121: [1, 'readUInt8'], 5123: [2, 'readUInt16LE'], 5125: [4, 'readUInt32LE'], 5126: [4, 'readFloatLE'] }[a.componentType]
    const at = bin + (v.byteOffset ?? 0) + (a.byteOffset ?? 0), stride = v.byteStride ?? size * w
    return Array.from({ length: a.count }, (_, k) => Array.from({ length: w }, (_, c) => b[get](at + k * stride + c * size)))
  }
  const out = [], names = new Set()
  const walk = (i, up) => {
    const o = j.nodes[i], [x, y, z, w] = o.rotation ?? [0, 0, 0, 1], s = o.scale ?? [1, 1, 1], t = o.translation ?? [0, 0, 0]
    names.add(o.name)
    const own = o.matrix ? (p) => [0, 1, 2].map((k) => o.matrix[k] * p[0] + o.matrix[4 + k] * p[1] + o.matrix[8 + k] * p[2] + o.matrix[12 + k]) : (p) => {
      const [a, d, e] = [p[0] * s[0], p[1] * s[1], p[2] * s[2]]
      const u = [2 * (y * e - z * d), 2 * (z * a - x * e), 2 * (x * d - y * a)]
      return [a + w * u[0] + y * u[2] - z * u[1] + t[0], d + w * u[1] + z * u[0] - x * u[2] + t[1], e + w * u[2] + x * u[1] - y * u[0] + t[2]]
    }
    const to = (p) => up(own(p))
    if (o.mesh != null && !skip(o.name)) for (const p of j.meshes[o.mesh].primitives) {
      const v = read(p.attributes.POSITION).map(to), f = p.indices != null ? read(p.indices).flat() : v.map((_, k) => k)
      for (let k = 0; k < f.length; k += 3) out.push([v[f[k]], v[f[k + 1]], v[f[k + 2]]])
    }
    for (const c of o.children ?? []) walk(c, to)
  }
  const c = Math.cos(place.yaw), q = Math.sin(place.yaw)
  for (const i of j.scenes[j.scene ?? 0].nodes) walk(i, (p) => [p[0] * c + p[2] * q + place.x, p[1] + place.y, -p[0] * q + p[2] * c + place.z])
  return { tris: out, names }
}

let bad = 0
for (const name of process.argv.length > 2 ? process.argv.slice(2) : ['cold-store']) {
  const nav = JSON.parse(readFileSync(new URL(`${name}.nav.json`, dir)))
  const all = [...nav.walls, ...[...nav.floors, ...(nav.ramps ?? [])].map((f) => [f.minX, f.minZ, f.maxX, f.maxZ]), [nav.spawn.x, nav.spawn.z, nav.spawn.x, nav.spawn.z]]
  const x0 = Math.min(...all.map((w) => w[0])) - 3, z0 = Math.min(...all.map((w) => w[1])) - 3
  const nx = Math.ceil((Math.max(...all.map((w) => w[2])) + 3 - x0) / CELL), nz = Math.ceil((Math.max(...all.map((w) => w[3])) + 3 - z0) / CELL)
  const pos = (k) => [x0 + (k % nx + 0.5) * CELL, z0 + (Math.floor(k / nx) + 0.5) * CELL], cell = (x, z) => Math.floor((z - z0) / CELL) * nx + Math.floor((x - x0) / CELL)
  const inside = (f, x, z) => x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ

  const height = new Float32Array(nx * nz), blocked = new Uint8Array(nx * nz)
  for (let k = 0; k < nx * nz; k++) {
    const [x, z] = pos(k), ramp = (nav.ramps ?? []).find((f) => inside(f, x, z)), floors = nav.floors.filter((f) => inside(f, x, z))
    if (floors.length) height[k] = Math.max(...floors.map((f) => f.y))
    else if (ramp) { const t = ramp.axis === 'x' ? (x - ramp.minX) / (ramp.maxX - ramp.minX) : (z - ramp.minZ) / (ramp.maxZ - ramp.minZ); height[k] = ramp.from + (ramp.to - ramp.from) * t }
  }
  for (const [a, b, c, d] of nav.walls) for (let i = Math.floor((b - R - z0) / CELL); i <= (d + R - z0) / CELL; i++) for (let h = Math.floor((a - R - x0) / CELL); h <= (c + R - x0) / CELL; h++) {
    const [x, z] = pos(i * nx + h)
    if (Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - z, 0, z - d)) < R) blocked[i * nx + h] = 1
  }
  const flood = (x, z) => {
    const seen = new Uint8Array(nx * nz), start = cell(x, z), todo = blocked[start] ? [] : [start]
    for (const k of todo) seen[k] = 1
    while (todo.length) {
      const k = todo.pop(), h = k % nx
      for (const m of [h > 0 && k - 1, h < nx - 1 && k + 1, k - nx, k + nx]) if (m !== false && m >= 0 && m < nx * nz && !seen[m] && !blocked[m] && Math.abs(height[m] - height[k]) <= STEP) { seen[m] = 1; todo.push(m) }
    }
    return seen
  }
  // A room counts when the walker can stand in it, and when every metre of its length has been reached.
  const report = (label, x, z) => {
    const seen = flood(x, z)
    for (const room of nav.rooms) {
      let hit = 0, far = 0
      const rows = new Set(), long = room.maxZ - room.minZ > room.maxX - room.minX, a = long ? room.minZ : room.minX, b = long ? room.maxZ : room.maxX
      for (let k = 0; k < seen.length; k++) if (seen[k]) { const [p, q] = pos(k); if (inside(room, p, q)) { hit++; far = Math.max(far, Math.hypot(p - x, q - z)); rows.add(Math.floor((long ? q : p) - a)) } }
      const ok = hit > 0 && rows.size >= Math.floor(b - a) - 1
      if (!ok) bad++
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} from ${label}: room ${room.id} ${room.name}, ${(hit * CELL * CELL).toFixed(1)} m2 walkable, ${rows.size} of ${Math.ceil(b - a)} m along it`)
    }
    return seen
  }
  const seen = report('spawn', nav.spawn.x, nav.spawn.z)
  report('open ground', x0 + 0.5, z0 + (nz - 10) * CELL)

  const doors = new Set((nav.doors ?? []).map((d) => d.node)), soft = (n) => doors.has(n) || /curtain/.test(n ?? '')
  const main = mesh(name, undefined, soft), props = (nav.props ?? []).filter((p) => existsSync(new URL(`${p.model}.glb`, dir)))
  for (const d of doors) if (!main.names.has(d)) { bad++; console.log(`FAIL ${name}: no node ${d}`) }
  for (const p of nav.props ?? []) if (!props.includes(p)) { bad++; console.log(`FAIL ${name}: ${p.model}.glb is missing`) }
  // Each cell keeps one bit per 10 cm of height, so a surface is recorded once however finely it is cut.
  const solid = new Uint32Array(nx * nz), near = [], reach = Math.ceil(CLEAR / CELL)
  for (const tri of [main, ...props.map((p) => mesh(p.model, p))].flatMap((m) => m.tris)) {
    const ys = tri.map((p) => p[1])
    if (Math.max(...ys) < 0.3 || Math.min(...ys) > 3.1) continue
    const n = Math.max(1, Math.ceil(Math.max(...[0, 1, 2].map((k) => Math.hypot(...[0, 1, 2].map((c) => tri[k][c] - tri[(k + 1) % 3][c])))) / CELL))
    for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) {
      const [x, y, z] = [0, 1, 2].map((c) => tri[0][c] + (tri[1][c] - tri[0][c]) * a / n + (tri[2][c] - tri[0][c]) * b / n), k = cell(x, z)
      if (y >= 0 && y < 3.2 && x > x0 && x < x0 + nx * CELL && k >= 0 && k < solid.length) solid[k] |= 1 << Math.floor(y * 10)
    }
  }
  for (let k = 0; k < seen.length; k++) if (seen[k]) {
    let band = 0
    for (let y = Math.ceil((height[k] + 0.35) * 10); y < (height[k] + 1.9) * 10; y++) band |= 1 << y
    search: for (let u = -reach; u <= reach; u++) for (let v = -reach; v <= reach; v++) if (Math.hypot(u, v) * CELL < CLEAR && solid[k + u * nx + v] & band) { near.push(pos(k)); break search }
  }
  if (near.length) bad++
  console.log(`${near.length ? 'FAIL' : 'ok  '} ${name}: ${near.length} reached cells touch the real mesh`, near.length ? near.filter((_, i, l) => i % Math.ceil(l.length / 8) === 0).map((p) => p.map((c) => c.toFixed(2)).join(',')).join('  ') : '')
}
process.exit(bad ? 1 : 0)
