import { spanOf } from './derive'
import { get, set } from './store'

/** Seconds of playback for a whole incident, and for the shared 12 hours of the lane. */
const SITE_S = 15, LANE_S = 18
let raf = 0

/** Drives the hour while `playing` is true. Call once; returns a stop function. */
export function runClock() {
  let last = performance.now()
  const step = (now: number) => {
    raf = requestAnimationFrame(step)
    const dt = Math.min((now - last) / 1000, 0.1), s = get()
    last = now
    if (!s.playing) return
    const span = spanOf(s), hour = Math.min(span, s.hour + (dt * span) / (s.stop ? SITE_S : LANE_S))
    set({ hour, playing: hour < span })
  }
  raf = requestAnimationFrame(step)
  return () => cancelAnimationFrame(raf)
}
export function togglePlay() {
  const s = get()
  set(s.playing ? { playing: false } : { playing: true, hour: s.hour >= spanOf(s) - 1e-6 ? 0 : s.hour })
}
