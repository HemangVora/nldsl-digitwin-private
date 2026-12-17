import { describe, expect, it } from 'vitest'
import { alarms, plans } from '@/lib/twin/derive'
import { SITES, STOPS, type Sensor } from '@/lib/twin/sites'
import { initial, type State } from '@/lib/twin/store'
import { activity, passed } from './activity'
import { figures, inRupees, price } from './figures'
import { highest24h, parseWeather } from './weather'
import { stretches } from './zones'

const sensor = (kind: Sensor['kind']): Sensor => ({ id: kind, kind, room: '1', x: 0, y: 0, z: 0, yaw: 0 })
const bare = (s: State): State => ({ ...s, config: Object.fromEntries(STOPS.map((id) => [id, { ...s.config[id], sensors: [] }])) as unknown as State['config'] })
const watched = (s: State): State => ({ ...s, config: { ...s.config, potato: { ...s.config.potato, sensors: [sensor('air'), sensor('stock')] } } })
const texts = (s: State, id: string) => activity(s).filter((e) => e.stop === id).map((e) => e.text)

describe('stretches', () => {
  it('cuts the line at the near mark and at the limit, on both sides', () => {
    const out = stretches([0, 10], [5, 15], [0, 10])
    expect(out.map((x) => x.zone)).toEqual(['in', 'near', 'past'])
    expect(out[1].from).toBeCloseTo(4.25)
    expect(out[2].from).toBeCloseTo(5)
    expect(stretches([0, 10], [15, -5], [0, 10]).map((x) => `${x.zone} ${x.side}`)).toEqual(['past warm', 'near warm', 'in warm', 'near cold', 'past cold'])
  })
})

describe('activity', () => {
  it('is in order of time, inside each incident, for every preset', () => {
    for (const id of STOPS) for (const incident of SITES[id].incidents) {
      const s = initial()
      s.incident[id] = incident
      const all = activity(s), { end } = plans(s, id).plan
      expect(all.map((e) => e.hour)).toEqual(all.map((e) => e.hour).sort((a, b) => a - b))
      expect(new Set(all.map((e) => e.key)).size).toBe(all.length)
      expect(all.filter((e) => e.stop === id).every((e) => e.hour >= 0 && e.hour <= end + 1e-6)).toBe(true)
    }
  })
  it('has an alarm only where a sensor is, at the hour the twin gives, and names who was told', () => {
    expect(activity(bare(initial())).some((e) => /alarm/i.test(e.text))).toBe(false)
    const s = watched(bare(initial())), a = alarms(s, 'potato'), found = activity(s).filter((e) => /alarm/i.test(e.text))
    expect(found.map((e) => [e.text, e.hour])).toEqual([['Air alarm. Shift operator told', a.air], ['Probe alarm. Shift operator told', a.stock]])
  })
  it('says the stock passed its limit at the same hour as the forecast', () => {
    const s = initial()
    expect(activity(s).find((e) => e.stop === 'potato' && e.level === 'act')?.hour).toBe(plans(s, 'potato').plan.result.bandExitHours.central)
  })
  it('tells backup power from mains, and an action from its effect', () => {
    const s = initial()
    s.config.potato = { ...s.config.potato, backupMin: 30 }
    expect(texts(s, 'potato')).toEqual(expect.arrayContaining(['Power goes off', 'Backup power starts', 'Mains power is back']))
    const t = { ...initial(), action: { ...initial().action, airport: { hour: 1.2 } } }
    const mine = activity(t).filter((e) => e.stop === 'airport')
    expect(mine.find((e) => e.text === 'Action accepted: move the pallet')?.hour).toBe(1.2)
    expect(mine.find((e) => e.text === 'Action takes effect: cool room')?.hour).toBeCloseTo(1.2 + 20 / 60)
  })
  it('shows what the clock has passed, newest first', () => {
    const s = initial(), early = passed(s, null), late = passed({ ...s, hour: 12 }, null)
    expect(early.length).toBeGreaterThan(0)
    expect(early.every((e) => e.hour === 0)).toBe(true)
    expect(late.length).toBeGreaterThan(early.length)
    expect(late[0].hour).toBeGreaterThanOrEqual(late[late.length - 1].hour)
    expect(passed({ ...s, hour: 12 }, 'truck').every((e) => e.stop === 'truck')).toBe(true)
  })
})

describe('figures', () => {
  it('starts with no alarm and nobody told, and counts both as the clock passes them', () => {
    const s = watched(bare(initial())), a = alarms(s, 'potato')
    expect(figures(s)).toMatchObject({ of: 4, sensors: 2 })
    expect(figures({ ...s, hour: a.air! + 0.01 })).toMatchObject({ alarms: 1, told: ['Shift operator'] })
    expect(figures({ ...s, hour: a.stock! + 0.01 })).toMatchObject({ alarms: 2, told: ['Shift operator'] })
    expect(figures({ ...bare(initial()), hour: 12 })).toMatchObject({ alarms: 0, told: [] })
  })
  it('values potatoes only, from the Himatnagar row', () => {
    expect(price).toEqual({ market: 'Himatnagar', date: '16/12/2026', modal: 1300 })
    const s = initial(), only = (keep: string) => ({ ...s, hour: 7, incident: Object.fromEntries(STOPS.map((id) => [id, id === keep ? s.incident[id] : { ...s.incident[id], steps: [{ id: 'x', kind: SITES[id].remedy, hours: 12 }] }])) as State['incident'] })
    const store = figures(only('potato')), vaccine = figures({ ...only('vaccine'), hour: 4.9 })
    expect(store.riskT).toBe(500)
    expect(store.rupees).toBe(6_500_000)
    expect(vaccine.riskT).toBeCloseTo(0.3)
    expect(vaccine.rupees).toBe(0)
  })
  it('writes rupees the Indian way', () => expect([0, 95_000, 130_000, 65e5, 1.25e7].map(inRupees)).toEqual(['0', '95,000', '1.3 lakh', '65.0 lakh', '1.25 crore']))
})

describe('weather', () => {
  const time = Array.from({ length: 48 }, (_, i) => `2026-12-${17 + Math.floor(i / 24)}T${String(i % 24).padStart(2, '0')}:00`)
  const good = { nowC: 24, rh: 40, at: '2026-12-17T14:15', hourly: { time, c: time.map((_, i) => (i === 3 ? 50 : i === 37 ? 31.4 : i === 38 ? 45 : 20)) } }
  it('takes the highest of the next 24 hours, not of the hours already gone', () => expect(highest24h(good)).toBe(31.4))
  it('gives nothing rather than a guess', () => {
    expect(highest24h({ ...good, at: '2027-01-01T00:00' })).toBeNull()
    expect(highest24h({ ...good, at: '2026-12-18T20:00' })).toBeNull()
    for (const bad of [null, { error: 'x' }, { ...good, nowC: null }, { ...good, hourly: undefined }]) expect(parseWeather(bad)).toBeNull()
    expect(parseWeather(good)).toBe(good)
  })
})
