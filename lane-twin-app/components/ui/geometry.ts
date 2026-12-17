import type { Leg } from '@/lib/twin/derive'
import type { IncidentStep } from '@/lib/twin/sites'

/** Pure geometry of the timeline: hours, pixels, and which incident step a block or edge belongs to. */
export const QUARTER = 0.25
/** Longest single step. Dragging close to the right end would otherwise ask for thousands of hours. */
export const LONGEST = 120
const EPS = 1e-6

export const snapHours = (hours: number) => Math.min(LONGEST, Math.max(QUARTER, Math.round(hours / QUARTER) * QUARTER))
export const pixels = (hour: number, end: number, width: number) => (end > 0 ? (hour * width) / end : 0)
export const hourAt = (x: number, end: number, width: number) => (width > 0 ? Math.min(end, Math.max(0, (x * end) / width)) : 0)

/** Index of the incident step a block shows. null for blocks made by backup power or by the action. */
export function stepOf(leg: Leg, steps: IncidentStep[]): number | null {
  if (leg.by !== 'plan') return null
  let from = 0
  for (const [index, step] of steps.entries()) {
    if (Math.abs(leg.from - from) < EPS) return index
    from += step.hours
  }
  return null
}

/** after = hours of incident that follow the edge. They keep their length while the edge moves. */
export type Edge = { index: number; from: number; hour: number; after: number }

/** Edges that can be dragged: where one incident step really ends and the next one starts. */
export function edges(legs: Leg[], steps: IncidentStep[]): Edge[] {
  const total = steps.reduce((n, s) => n + s.hours, 0), out: Edge[] = []
  let from = 0
  for (const [index, step] of steps.slice(0, -1).entries()) {
    const hour = from + step.hours
    const at = legs.findIndex((l) => Math.abs(l.to - hour) < EPS)
    if (at >= 0 && legs[at].by !== 'action' && legs[at + 1] && legs[at + 1].by !== 'action') out.push({ index, from, hour, after: total - hour })
    from = hour
  }
  return out
}

/**
 * Hours of the step left of an edge dragged to x. The whole span grows with it, so this inverts
 * x / width = (from + hours) / (from + hours + after).
 */
export function dragHours(x: number, width: number, from: number, after: number) {
  if (width <= 0 || x >= width || after <= 0) return null
  return snapHours((x * after) / (width - x) - from)
}

/** Time outside the limits up to `hour`. since = start of the stretch still running, null when inside. */
export function outside(t: number[], v: number[], [lo, hi]: [number, number], hour: number) {
  const bad = (c: number) => c < lo || c > hi
  let total = 0, since = bad(v[0]) ? t[0] : null
  for (let i = 1; i < t.length && t[i - 1] < hour; i++) {
    const t0 = t[i - 1], dt = t[i] - t0, dv = v[i] - v[i - 1], stop = Math.min(1, (hour - t0) / dt)
    const cuts = [lo, hi].map((limit) => (limit - v[i - 1]) / dv).filter((f) => f > 0 && f < stop).sort((a, b) => a - b)
    let a = 0
    for (const b of [...cuts, stop]) {
      if (bad(v[i - 1] + (dv * (a + b)) / 2)) { total += (b - a) * dt; since ??= t0 + a * dt } else since = null
      a = b
    }
  }
  return { total, since }
}
