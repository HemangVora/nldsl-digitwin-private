import type { Nav } from '@/lib/twin/nav'
import { motion } from './look'
import type { Point } from './ground'

/** Highest step a walker takes without a ramp. */
const STEP = 0.45

/** Walking rules for one building, in its own metres. */
export function walker(nav: Nav) {
  const r = motion.radius
  const walls = nav.walls.map(([a, b, c, d]) => [a - r, b - r, c + r, d + r])
  const inside = (p: Point, q: { minX: number; maxX: number; minZ: number; maxZ: number }) => p.x >= q.minX && p.x <= q.maxX && p.z >= q.minZ && p.z <= q.maxZ
  function height(p: Point) {
    for (const q of nav.ramps) if (inside(p, q)) {
      const t = q.axis === 'x' ? (p.x - q.minX) / (q.maxX - q.minX) : (p.z - q.minZ) / (q.maxZ - q.minZ)
      return q.from + (q.to - q.from) * t
    }
    let y = 0
    for (const q of nav.floors) if (inside(p, q)) y = Math.max(y, q.y)
    return y
  }
  const free = (p: Point) => !walls.some(([a, b, c, d]) => p.x > a && p.x < c && p.z > b && p.z < d)
  const canStep = (a: Point, b: Point) => free(b) && Math.abs(height(a) - height(b)) <= STEP
  /** Move by dx, dz, sliding along whatever is in the way. */
  function move(from: Point, dx: number, dz: number): Point {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.1))
    let p = from
    for (let i = 0; i < n; i++) {
      for (const q of [{ x: p.x + dx / n, z: p.z + dz / n }, { x: p.x + dx / n, z: p.z }, { x: p.x, z: p.z + dz / n }]) if (canStep(p, q)) { p = q; break }
    }
    return p
  }
  function clear(a: Point, b: Point) {
    const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.15)
    let last = a
    for (let i = 1; i <= n; i++) {
      const p = { x: a.x + ((b.x - a.x) * i) / n, z: a.z + ((b.z - a.z) * i) / n }
      if (!canStep(last, p)) return false
      last = p
    }
    return true
  }
  const pad = 6, c = motion.cell
  const xs = [...nav.floors.flatMap((q) => [q.minX, q.maxX]), ...nav.ramps.flatMap((q) => [q.minX, q.maxX]), nav.spawn.x]
  const zs = [...nav.floors.flatMap((q) => [q.minZ, q.maxZ]), ...nav.ramps.flatMap((q) => [q.minZ, q.maxZ]), nav.spawn.z]
  const x0 = Math.min(...xs) - pad, z0 = Math.min(...zs) - pad
  const w = Math.ceil((Math.max(...xs) + pad - x0) / c), h = Math.ceil((Math.max(...zs) + pad - z0) / c)
  const spot = (k: number) => ({ x: x0 + ((k % w) + 0.5) * c, z: z0 + (Math.floor(k / w) + 0.5) * c })
  let ok: Uint8Array | null = null

  /** Shortest walk between two points (A* on a grid, then straightened), or null if there is none. */
  function path(from: Point, to: Point): Point[] | null {
    ok ??= Uint8Array.from({ length: w * h }, (_, k) => (free(spot(k)) ? 1 : 0))
    const open = ok
    const nearest = (p: Point) => {
      let best = -1, d = 3
      for (let k = 0; k < open.length; k++) if (open[k]) { const q = spot(k), e = Math.hypot(q.x - p.x, q.z - p.z); if (e < d && Math.abs(height(q) - height(p)) <= STEP) { d = e; best = k } }
      return best
    }
    const start = nearest(from), goal = nearest(to)
    if (start < 0 || goal < 0) return null
    const cost = new Float32Array(w * h).fill(Infinity), back = new Int32Array(w * h).fill(-1), end = spot(goal)
    const heap: [number, number][] = [[0, start]]
    cost[start] = 0
    const push = (e: [number, number]) => { let i = heap.push(e) - 1; while (i) { const j = (i - 1) >> 1; if (heap[j][0] <= heap[i][0]) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j } }
    const pop = () => {
      const top = heap[0], last = heap.pop()!
      if (heap.length) { heap[0] = last; let i = 0; for (;;) { let s = i; for (const j of [2 * i + 1, 2 * i + 2]) if (j < heap.length && heap[j][0] < heap[s][0]) s = j; if (s === i) break; [heap[i], heap[s]] = [heap[s], heap[i]]; i = s } }
      return top[1]
    }
    while (heap.length) {
      const k = pop()
      if (k === goal) break
      const x = k % w, z = Math.floor(k / w), p = spot(k)
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dz) || x + dx < 0 || x + dx >= w || z + dz < 0 || z + dz >= h) continue
        const n = k + dx + dz * w
        if (!open[n] || (dx && dz && (!open[k + dx] || !open[k + dz * w]))) continue
        const q = spot(n)
        if (Math.abs(height(p) - height(q)) > STEP) continue
        const g = cost[k] + Math.hypot(dx, dz) * c
        if (g < cost[n]) { cost[n] = g; back[n] = k; push([g + Math.hypot(q.x - end.x, q.z - end.z), n]) }
      }
    }
    if (goal !== start && back[goal] < 0) return null
    const cells: Point[] = []
    for (let k = goal; k >= 0; k = back[k]) cells.push(spot(k))
    cells.reverse()
    const out = [cells[0]]
    for (let i = 0; i < cells.length - 1;) {
      let j = Math.min(cells.length - 1, i + 60)
      while (j > i + 1 && !clear(cells[i], cells[j])) j--
      out.push(cells[j]); i = j
    }
    return out
  }
  const roomAt = (p: Point) => nav.rooms.find((q) => inside(p, q)) ?? null
  /** A free place to stand near the middle of a room. */
  function centre(id: string): Point | null {
    const q = nav.rooms.find((x) => x.id === id)
    if (!q) return null
    const mid = { x: (q.minX + q.maxX) / 2, z: (q.minZ + q.maxZ) / 2 }
    let best: Point | null = null, d = Infinity
    for (let x = q.minX + 0.5; x < q.maxX; x += 0.4) for (let z = q.minZ + 0.5; z < q.maxZ; z += 0.4) {
      const e = Math.hypot(x - mid.x, z - mid.z)
      if (e < d && free({ x, z })) { d = e; best = { x, z } }
    }
    return best
  }
  return { height, free, move, path, roomAt, centre }
}
export type Walker = ReturnType<typeof walker>
