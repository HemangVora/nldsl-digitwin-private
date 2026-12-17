import { clamp, type Point } from '../ground'

export const speed = { walk: 1.3, carry: 1.3, push: 1.3, run: 2.6 } as const
export type Travel = keyof typeof speed
export type Rest = 'idle' | 'inspect' | 'wave'

/** Consume dwell first. Only the time left after the stop may advance the walk. */
export function travelMetres(dt: number, dwell: number, gait: Travel) {
  return Math.max(0, dt - dwell) * speed[gait]
}

/** Signed left normal in the east (+X), south (+Z) map plane. */
export function left(out: Point, dx: number, dz: number, offset: number) {
  const f = offset / (Math.hypot(dx, dz) || 1)
  out.x = dz * f
  out.z = -dx * f
  return out
}

/** Gap measured bumper to bumper, also valid when a scrub puts the truck on top of us. */
export function advance(dt: number, cruise: number, gap: number) {
  const spare = Math.max(0, gap - 2)
  return Math.min(spare, dt * cruise * clamp(spare / (cruise * 1.4)))
}
export function turn(from: number, to: number, dt: number) {
  const a = to - from
  return from + Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 9)
}
