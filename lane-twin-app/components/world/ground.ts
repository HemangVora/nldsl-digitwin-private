import type { Rect } from '@/lib/twin/nav'
import { land } from './look'

export type Point = { x: number; z: number }
export type Metadata = Rect & { grid: number; lowest: number; highest: number; unit: number }
export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) => t * t * (3 - 2 * t)
export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)
const between = (a: Point, b: Point, t: number) => ({ x: mix(a.x, b.x, t), z: mix(a.z, b.z, t) })

export function points(line: number[]) {
  const list: Point[] = []
  for (let i = 0; i < line.length; i += 2) {
    const p = { x: line[i], z: line[i + 1] }
    if (!i || distance(p, list[list.length - 1]) > 0) list.push(p)
  }
  return list
}

// The map endpoints are town centres, directly under the uncompressed buildings.
export function trimEnd(path: Point[], centre: Point, radius: number) {
  const i = path.findIndex(p => distance(p, centre) > radius)
  if (i <= 0) return path
  let a = path[i - 1], b = path[i]
  for (let j = 0; j < 16; j++) {
    const mid = between(a, b, 0.5)
    if (distance(mid, centre) < radius) a = mid
    else b = mid
  }
  return [b, ...path.slice(i)]
}

export function road(path: Point[]) {
  const lengths = [0]
  for (let i = 1; i < path.length; i++) lengths.push(lengths[i - 1] + distance(path[i - 1], path[i]))
  const length = lengths[lengths.length - 1]
  function at(d: number) {
    if (d <= 0) return path[0]
    if (d >= length) return path[path.length - 1]
    const i = lengths.findIndex(n => n >= d)
    return between(path[i - 1], path[i], (d - lengths[i - 1]) / (lengths[i] - lengths[i - 1]))
  }
  function sample(fraction: number) {
    const d = clamp(fraction) * length, a = at(d - 4), b = at(d + 4)
    // Truck cab points down local -X.
    return { ...at(d), d, yaw: Math.atan2(b.z - a.z, a.x - b.x) }
  }
  return { path, length, at, sample }
}
export type Road = ReturnType<typeof road>

export function terrain(meta: Metadata, bytes: ArrayBuffer, sites: Point[], routes: Road[]) {
  const { minX, minZ, maxX, maxZ, grid: n } = meta
  const dx = (maxX - minX) / (n - 1), dz = (maxZ - minZ) / (n - 1)
  const data = new DataView(bytes)
  // Low ground is lifted more than the peaks, so the plains have shape and the hills do not turn into needles.
  let heights = Float32Array.from({ length: n * n }, (_, i) =>
    land.relief * Math.max(0, (data.getUint16(2 * i, true) * meta.unit - meta.lowest) / (meta.highest - meta.lowest)) ** land.curve)
  for (let pass = 0; pass < land.soften; pass++) heights = heights.map((y, k) => {
    const i = k % n, j = Math.floor(k / n)
    return i && j && i < n - 1 && j < n - 1 ? y * 0.4 + (heights[k - 1] + heights[k + 1] + heights[k - n] + heights[k + n]) * 0.15 : y
  })
  // Match the two triangles of each plane cell, including the diagonal.
  function height(x: number, z: number) {
    const u = clamp((x - minX) / dx, 0, n - 1), v = clamp((z - minZ) / dz, 0, n - 1)
    const i = Math.min(n - 2, Math.floor(u)), j = Math.min(n - 2, Math.floor(v))
    const a = u - i, b = v - j, k = i + j * n
    const nw = heights[k], ne = heights[k + 1], sw = heights[k + n], se = heights[k + n + 1]
    return a + b <= 1 ? nw + a * (ne - nw) + b * (sw - nw) : se + (1 - a) * (sw - se) + (1 - b) * (ne - se)
  }
  const pads = sites.map(p => ({ ...p, y: height(p.x, p.z) }))
  // Spread a smoothed centre-line grade across the full road bed.
  const nearest = new Float32Array(n * n).fill(Infinity), grade = new Float32Array(n * n)
  for (const route of routes) for (let s = 0; s < route.length + 1; s++) {
    const { x, z } = route.at(s)
    let y = 0
    for (let offset = -12; offset <= 12; offset += 2) {
      const p = route.at(s + offset)
      y += height(p.x, p.z) / 13
    }
    const r = land.verge
    for (let j = Math.max(0, Math.ceil((z - r - minZ) / dz)); j <= Math.min(n - 1, (z + r - minZ) / dz); j++) {
      for (let i = Math.max(0, Math.ceil((x - r - minX) / dx)); i <= Math.min(n - 1, (x + r - minX) / dx); i++) {
        const k = j * n + i, d = Math.hypot(minX + i * dx - x, minZ + j * dz - z)
        if (d < nearest[k]) { nearest[k] = d; grade[k] = y }
      }
    }
  }
  for (let k = 0; k < heights.length; k++) {
    const x = minX + (k % n) * dx, z = minZ + Math.floor(k / n) * dz
    if (nearest[k] < land.verge) heights[k] = mix(grade[k], heights[k], ease(clamp((nearest[k] - land.shoulder) / (land.verge - land.shoulder))))
    let closest = Infinity, y = 0
    for (const pad of pads) {
      const d = Math.hypot(x - pad.x, z - pad.z)
      if (d < closest) { closest = d; y = pad.y }
    }
    if (closest < land.blend) heights[k] = mix(y, heights[k], ease(clamp((closest - land.pad) / (land.blend - land.pad))))
  }
  return { meta, heights, height }
}
export type Ground = ReturnType<typeof terrain>
