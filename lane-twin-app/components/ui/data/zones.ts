/** Stretches of a temperature line inside, near and past the limits. Pure, shared by the activity feed and the lane timeline. */
export type Zone = 'in' | 'near' | 'past'
export type Stretch = { from: number; to: number; zone: Zone; side: 'warm' | 'cold' }

/** Share of the half band where the stock counts as near a limit. Same figure as nowAt(). */
export const NEAR = 0.85

export function stretches(t: number[], v: number[], [lo, hi]: [number, number]): Stretch[] {
  const mid = (lo + hi) / 2, half = (hi - lo) / 2, near = half * NEAR, out: Stretch[] = []
  const levels = [lo, mid - near, mid, mid + near, hi]
  for (let i = 1; i < t.length; i++) {
    const dt = t[i] - t[i - 1], dv = v[i] - v[i - 1]
    if (dt <= 0) continue
    const cuts = levels.map((c) => (c - v[i - 1]) / dv).filter((f) => f > 0 && f < 1).sort((a, b) => a - b)
    let a = 0
    for (const b of [...cuts, 1]) {
      const c = v[i - 1] + (dv * (a + b)) / 2, far = Math.abs(c - mid)
      const zone: Zone = far > half ? 'past' : far > near ? 'near' : 'in', side = c > mid ? 'warm' : 'cold'
      const last = out[out.length - 1], from = t[i - 1] + a * dt, to = t[i - 1] + b * dt
      if (last && last.zone === zone && (zone === 'in' || last.side === side)) last.to = to
      else out.push({ from, to, zone, side })
      a = b
    }
  }
  return out
}
