import { duration, type CargoId, type OutsideC, type TracePoint } from '@/lib/engine'
import lane from '@/data/lane.json'
import prices from '@/data/potato-prices-gujarat.json'
import room1 from '@/data/sandbox-room1.json'
import site from '@/data/site.json'

export { lane, room1, site }

const t0 = Date.parse(room1.start)
export const READINGS = room1.c.length
export const readingTime = (i: number) => new Date(t0 + i * room1.stepSec * 1000)
export const traceTo = (i: number): TracePoint[] =>
  room1.c.slice(0, i + 1).map((c, k) => ({ t: readingTime(k).toISOString(), c }))

const ist = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
export const fmtIst = (d: Date) => ist.format(d)

/** Markets of north Gujarat in the file; Modasa has no rows. */
const NEAR = ['Himatnagar', 'Mehsana', 'Deesa', 'Kapadvanj', 'Vijapur']
const latest = prices.records[0].Arrival_Date
const rows = NEAR.flatMap((m) => {
  const r = prices.records.find((x) => x.Arrival_Date === latest && x.Market.startsWith(m))
  return r ? [{ market: m, modal: Number(r.Modal_Price) }] : []
})
export const market = {
  date: latest, rows,
  low: Math.min(...rows.map((r) => r.modal)), high: Math.max(...rows.map((r) => r.modal)),
}

export type Weather = { nowC: number; rh: number; at: string; hourly: { time: string[]; c: number[] } }

/** Outside temperature by hour from now, from the hourly forecast; holds the last value after it ends. */
export function outsideFrom(w: Weather): OutsideC {
  const start = Math.max(0, w.hourly.time.findIndex((t) => t.slice(0, 13) === w.at.slice(0, 13)))
  const c = w.hourly.c.slice(start)
  return (h) => {
    const i = Math.min(Math.floor(h), c.length - 1), j = Math.min(i + 1, c.length - 1)
    return c[i] + (c[j] - c[i]) * (h - Math.floor(h))
  }
}

export const CARGO_LABEL: Record<CargoId, string> = {
  'potato-seed': 'Potato, seed', 'potato-table': 'Potato, table', 'potato-chips': 'Potato, chips',
  'vaccine-freeze-sensitive': 'Vaccine, freeze sensitive',
}

export type Level = 'ok' | 'watch' | 'act' | 'none'
export const LEVEL_WORD: Record<Level, string> = { ok: 'In range', watch: 'Watch', act: 'Act', none: 'No sensor' }

export function levelOf(c: number | null, [lo, hi]: [number, number]): Level {
  if (c === null) return 'none'
  if (c < lo || c > hi) return 'act'
  return c < lo + 0.3 || c > hi - 0.3 ? 'watch' : 'ok'
}

export function sampleAt(t: number[], v: number[], h: number) {
  if (h <= t[0]) return v[0]
  const i = t.findIndex((x) => x >= h)
  if (i < 0) return v[v.length - 1]
  const f = (h - t[i - 1]) / (t[i] - t[i - 1] || 1)
  return v[i - 1] + (v[i] - v[i - 1]) * f
}

export const hours = (h: number | null) => (h === null ? 'not reached' : duration(h))
