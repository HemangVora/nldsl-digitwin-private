// Proves that every room of the air cargo terminal can be reached on foot. Usage: node air-nav-check.mjs
// 1. Flood-fills a 5 cm grid from `spawn` for a walker of 0.35 m radius, steps of 0.25 m at most.
// 2. Cuts the real GLB meshes (terminal, aircraft, tug) from 0.35 to 1.9 m above the walker's floor: no reached cell may
//    have a surface within 0.28 m, so the nav walls are tested against the models themselves.
// 3. Drops a ray at every stock position: the model must have a surface there to carry the pallet.
import { readFileSync } from 'node:fs'

const R = 0.35, CELL = 0.05, STEP = 0.25, CLEAR = 0.28
const dir = new URL('../public/models/', import.meta.url)
const nav = JSON.parse(readFileSync(new URL('air-terminal.nav.json', dir)))
let bad = 0
const say = (ok, text) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`) }

// ---- meshes ----
function triangles(name, at = { x: 0, y: 0, z: 0, yaw: 0 }) {
  const b = readFileSync(new URL(`${name}.glb`, dir)), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = 28 + n, out = []
  const read = (i) => {
    const a = j.accessors[i], v = j.bufferViews[a.bufferView], w = a.type === 'VEC3' ? 3 : 1, [s, get] = { 5123: [2, 'readUInt16LE'], 5125: [4, 'readUInt32LE'], 5126: [4, 'readFloatLE'] }[a.componentType]
    const o = bin + (v.byteOffset ?? 0) + (a.byteOffset ?? 0), step = v.byteStride ?? s * w
    return Array.from({ length: a.count }, (_, k) => Array.from({ length: w }, (_, c) => b[get](o + k * step + c * s)))
  }
  const walk = (i, up) => {
    const o = j.nodes[i], [x, y, z, w] = o.rotation ?? [0, 0, 0, 1], s = o.scale ?? [1, 1, 1], t = o.translation ?? [0, 0, 0]
    const to = (p) => {
      const [a, d, e] = [p[0] * s[0], p[1] * s[1], p[2] * s[2]], u = [2 * (y * e - z * d), 2 * (z * a - x * e), 2 * (x * d - y * a)]
      return up([a + w * u[0] + y * u[2] - z * u[1] + t[0], d + w * u[1] + z * u[0] - x * u[2] + t[1], e + w * u[2] + x * u[1] - y * u[0] + t[2]])
    }
    if (o.mesh != null && !/curtain/.test(o.name)) for (const p of j.meshes[o.mesh].primitives) {
      const v = read(p.attributes.POSITION).map(to), f = read(p.indices).flat()
      for (let k = 0; k < f.length; k += 3) out.push([v[f[k]], v[f[k + 1]], v[f[k + 2]]])
    }
    for (const c of o.children ?? []) walk(c, to)
  }
  const c = Math.cos(at.yaw), q = Math.sin(at.yaw)
  for (const i of j.scenes[j.scene ?? 0].nodes) walk(i, (p) => [p[0] * c + p[2] * q + at.x, p[1] + at.y, -p[0] * q + p[2] * c + at.z])
  return out
}

// ---- grid ----
const x0 = -33, z0 = -55, nx = Math.round(66 / CELL), nz = Math.round(78 / CELL)
const px = (k) => x0 + (k % nx + 0.5) * CELL, pz = (k) => z0 + (Math.floor(k / nx) + 0.5) * CELL
const cell = (x, z) => Math.floor((z - z0) / CELL) * nx + Math.floor((x - x0) / CELL)
const inside = (f, x, z) => x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ
const height = new Float32Array(nx * nz), shut = new Uint8Array(nx * nz)
for (let k = 0; k < nx * nz; k++) {
  const x = px(k), z = pz(k), f = nav.floors.find((a) => inside(a, x, z)), m = nav.ramps.find((a) => inside(a, x, z))
  if (f) height[k] = f.y
  else if (m) height[k] = m.from + (m.to - m.from) * (m.axis === 'x' ? (x - m.minX) / (m.maxX - m.minX) : (z - m.minZ) / (m.maxZ - m.minZ))
}
for (const [a, b, c, d] of nav.walls) for (let i = Math.max(0, Math.floor((b - R - z0) / CELL)); i <= Math.min(nz - 1, (d + R - z0) / CELL); i++) for (let h = Math.max(0, Math.floor((a - R - x0) / CELL)); h <= Math.min(nx - 1, (c + R - x0) / CELL); h++) {
  const k = i * nx + h
  if (Math.hypot(Math.max(a - px(k), 0, px(k) - c), Math.max(b - pz(k), 0, pz(k) - d)) < R) shut[k] = 1
}
// breadth first; `block` closes extra cells, used to prove a route on its own
function flood(x, z, block = () => false) {
  const dist = new Float32Array(nx * nz).fill(-1), q = [cell(x, z)]
  if (shut[q[0]]) return dist
  dist[q[0]] = 0
  for (let i = 0; i < q.length; i++) {
    const k = q[i], h = k % nx
    for (const m of [h > 0 ? k - 1 : -1, h < nx - 1 ? k + 1 : -1, k - nx, k + nx]) if (m >= 0 && m < nx * nz && dist[m] < 0 && !shut[m] && Math.abs(height[m] - height[k]) <= STEP && !block(m)) { dist[m] = dist[k] + CELL; q.push(m) }
  }
  return dist
}
const reach = (dist, room) => {
  let cells = 0, near = Infinity
  for (let k = 0; k < dist.length; k++) if (dist[k] >= 0 && inside(room, px(k), pz(k))) { cells++; near = Math.min(near, dist[k]) }
  return { m2: cells * CELL * CELL, near }
}
const seen = flood(nav.spawn.x, nav.spawn.z)
for (const room of nav.rooms) {
  const a = reach(seen, room)
  say(a.m2 > 5, `room ${room.id} ${room.name}: ${a.m2.toFixed(0)} m2 can be walked, first step inside after ${a.near.toFixed(1)} m`)
}
const [ramp, steps] = nav.ramps, hall = nav.rooms.find((a) => a.id === '2')
for (const [name, other] of [['ramp alone', steps], ['steps alone', ramp]]) say(reach(flood(nav.spawn.x, nav.spawn.z, (k) => inside(other, px(k), pz(k))), hall).m2 > 5, `hall by the ${name}`)
for (const s of nav.stock) {
  let best = Infinity
  for (let k = 0; k < seen.length; k++) if (seen[k] >= 0 && Math.abs(px(k) - s.x) < 3 && Math.abs(pz(k) - s.z) < 3 && height[k] > 0.9) best = Math.min(best, Math.hypot(px(k) - s.x, pz(k) - s.z))
  say(best < 2.6, `stock in room ${s.room} at ${s.x}, ${s.z}: a walker gets within ${best.toFixed(2)} m of its centre`)
}

// ---- models against the grid ----
const tris = [...triangles('air-terminal'), ...nav.props.flatMap((p) => triangles(p.model, p))], hit = new Map(), w = Math.ceil(CLEAR / CELL)
for (const t of tris) {
  const low = Math.min(...t.map((p) => p[1])), high = Math.max(...t.map((p) => p[1]))
  if (high < 0.35 || low > 3 || (high < 1.05 && high - low < 0.01)) continue      // floors and everything overhead
  const n = Math.max(1, Math.ceil(Math.max(...[0, 1, 2].map((k) => Math.hypot(...[0, 1, 2].map((c) => t[k][c] - t[(k + 1) % 3][c])))) / CELL))
  for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) {
    const [x, y, z] = [0, 1, 2].map((c) => t[0][c] + (t[1][c] - t[0][c]) * a / n + (t[2][c] - t[0][c]) * b / n), i = Math.floor((z - z0) / CELL), h = Math.floor((x - x0) / CELL)
    if (y > 2.95 || h < w || i < w || h >= nx - w || i >= nz - w) continue
    for (let u = -w; u <= w; u++) for (let v = -w; v <= w; v++) {
      const k = (i + u) * nx + h + v
      if (seen[k] >= 0 && !hit.has(k) && y > height[k] + 0.35 && y < height[k] + 1.9 && Math.hypot(px(k) - x, pz(k) - z) < CLEAR) hit.set(k, [x, y, z].map((c) => c.toFixed(2)).join(','))
    }
  }
}
say(hit.size === 0, `${hit.size} reached cells touch a model  ${[...new Set([...hit.values()])].filter((_, i, l) => i % Math.ceil(l.length / 10) === 0).join('  ')}`)

// ---- stock rests on something ----
const decks = tris.filter((t) => Math.max(...t.map((p) => p[1])) < 3.8 && Math.max(...t.map((p) => p[0])) - Math.min(...t.map((p) => p[0])) < 8)
const top = (x, z, y) => {
  let best = -Infinity
  for (const [a, b, c] of decks) {
    if (Math.max(a[0], b[0], c[0]) < x || Math.min(a[0], b[0], c[0]) > x || Math.max(a[2], b[2], c[2]) < z || Math.min(a[2], b[2], c[2]) > z) continue
    const d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2])
    if (Math.abs(d) < 1e-9) continue
    const u = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d, v = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d
    if (u < 0 || v < 0 || u + v > 1) continue
    const h = u * a[1] + v * b[1] + (1 - u - v) * c[1]
    if (h < y + 0.03) best = Math.max(best, h)
  }
  return best
}
for (const s of nav.stock) {
  let best = -Infinity                          // rollers have gaps: take the highest point under two short lines
  for (let d = -0.32; d <= 0.32; d += 0.02) best = Math.max(best, top(s.x + 0.4, s.z + d, s.y), top(s.x + d, s.z + 0.4, s.y))
  say(Math.abs(best - s.y) < 0.015, `stock in room ${s.room} at ${s.x}, ${s.z}: deck ${best.toFixed(3)}, position ${s.y}`)
}
process.exit(bad ? 1 : 0)
