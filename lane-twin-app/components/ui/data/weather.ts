import { useSyncExternalStore } from 'react'
import type { Weather } from '@/lib/data'
import type { StopId } from '@/lib/twin/sites'

/** Real outdoor weather from Open-Meteo, through our own route. A site without a good answer is simply absent. */
const PLACES = ['potato', 'vaccine', 'airport'] as const
type Place = (typeof PLACES)[number]
export type Outdoors = Partial<Record<StopId, Weather>>
const FRESH = 15 * 60_000, RETRY = 60_000

const number = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x)
export function parseWeather(d: unknown): Weather | null {
  const w = d as Weather | null
  if (!w || typeof w !== 'object' || !number(w.nowC) || !number(w.rh) || typeof w.at !== 'string' || !/T\d\d:\d\d/.test(w.at)) return null
  const { time, c } = w.hourly ?? {}
  return Array.isArray(time) && Array.isArray(c) && time.length === c.length ? w : null
}
/** Highest forecast of the 24 hours from the current one. null when the forecast does not cover them. */
export function highest24h(w: Weather): number | null {
  const from = w.hourly.time.findIndex((t) => t.slice(0, 13) === w.at.slice(0, 13)), next = w.hourly.c.slice(from, from + 24)
  return from >= 0 && next.length === 24 && next.every(number) ? Math.max(...next) : null
}
export const clockOf = (w: Weather) => w.at.slice(11, 16)

let outdoors: Outdoors = {}
const none: Outdoors = {}
const asked: Partial<Record<Place, number>> = {}, subs = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | undefined

async function pull(stop: Place) {
  if (Date.now() - (asked[stop] ?? 0) < FRESH) return
  asked[stop] = Date.now()
  const w = await fetch(`/api/weather?stop=${stop}`).then((r) => (r.ok ? r.json() : null)).then(parseWeather).catch(() => null)
  if (!w) delete asked[stop] // asked again at the next tick
  outdoors = { ...outdoors, [stop]: w ?? undefined }
  for (const f of subs) f()
}
const pullAll = () => { for (const p of PLACES) void pull(p) }
function subscribe(f: () => void) {
  subs.add(f)
  if (subs.size === 1) { pullAll(); timer = setInterval(pullAll, RETRY) }
  return () => { subs.delete(f); if (!subs.size) clearInterval(timer) }
}
export const useOutdoors = () => useSyncExternalStore(subscribe, () => outdoors, () => none)
