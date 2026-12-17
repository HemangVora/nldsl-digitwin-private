import prices from '@/data/potato-prices-gujarat.json'
import { CARGO } from '@/lib/engine'
import { alarms, nowAt, type Level, type Now } from '@/lib/twin/derive'
import { STOPS } from '@/lib/twin/sites'
import type { State } from '@/lib/twin/store'

/** Himatnagar, about 40 km away, is the nearest market to Modasa in the file. Rows run newest first. */
const row = prices.records.find((r) => r.Market.startsWith('Himatnagar'))
/** The file states no unit. Agmarknet convention is rupees per 100 kg, and every place that shows the value says "unit assumed". */
const PER_KG = 100
export const price = row ? { market: 'Himatnagar', date: row.Arrival_Date, modal: Number(row.Modal_Price) } : null

/** Outer or inner stock outside the limits. */
export const isPast = (n: Now) => n.out || n.heat.core > 1
/** nowAt() gives `left` up to any distance; three hours is where it starts to count as at risk. */
const SOON = 3

export function figures(s: State) {
  const sites = STOPS.map((id) => ({ id, n: nowAt(s, id), c: s.config[id], alarm: alarms(s, id) }))
  const risk = sites.filter(({ n }) => isPast(n) || (n.left !== null && n.left < SOON))
  const kg = (list: typeof sites) => list.reduce((sum, x) => sum + x.c.massKg, 0)
  const potatoKg = kg(risk.filter((x) => CARGO[x.c.cargo].respires))
  const rung = (h: number | null) => h !== null && h <= s.hour + 1e-6
  const worst: Level = sites.some(({ n }) => isPast(n)) ? 'act' : sites.some(({ n }) => n.level !== 'ok') ? 'watch' : 'ok'
  return {
    inRange: sites.filter(({ n }) => !isPast(n)).length, of: sites.length, worst,
    riskT: kg(risk) / 1000, rupees: price ? (potatoKg / PER_KG) * price.modal : null,
    alarms: sites.reduce((sum, { alarm }) => sum + Number(rung(alarm.air)) + Number(rung(alarm.stock)), 0),
    /** One person for each site whose first alarm has sounded. */
    told: sites.filter(({ alarm }) => rung(alarm.first)).map(({ c }) => c.tell),
    sensors: sites.reduce((sum, { c }) => sum + c.sensors.length, 0),
  }
}

export const inRupees = (n: number) =>
  n >= 1e7 ? `${(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `${(n / 1e5).toFixed(1)} lakh` : Math.round(n).toLocaleString('en-IN')
