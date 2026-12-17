import { describe, expect, it } from 'vitest'
import { alarms, nowAt, plans } from './derive'
import { SITES, STOPS } from './sites'
import { initial } from './store'
import { TOUR } from './tour'

const at = (title: string) => { const s = initial(); return { ...s, ...TOUR.find((t) => t.title === title)!.set(s) } }

describe('preset incidents', () => {
  it.each(STOPS.flatMap((id) => SITES[id].incidents.map((i) => [id, i.id, i] as const)))('%s, %s runs and ends where its steps end', (id, _, incident) => {
    const s = initial()
    s.incident[id] = incident
    const { plan } = plans(s, id)
    expect(plan.end).toBeCloseTo(incident.steps.reduce((n, x) => n + x.hours, 0))
    expect(Number.isFinite(nowAt({ ...s, hour: plan.end / 2 }, id).stockC)).toBe(true)
  })
})

describe('what the tour says is what the model gives', () => {
  it('every step opens', () => { for (const t of TOUR) for (const id of STOPS) expect(plans({ ...initial(), ...t.set(initial()) }, id).plan.result.t.length).toBeGreaterThan(2) })
  it('air alarm in minutes, bags in hours', () => {
    const a = alarms(at('Cut the power'), 'potato')
    expect(a.air! * 60).toBeLessThan(15)
    expect(a.stock!).toBeGreaterThan(2)
  })
  it('backup power after 30 minutes keeps the store in range', () => expect(plans(at('Change the setup, run it again'), 'potato').plan.result.bandExitHours.central).toBeNull())
  it('a plant stuck on freezes vaccine', () => expect(Math.min(...plans(at('Too cold is also an incident'), 'vaccine').plan.result.cargoOuter)).toBeLessThan(-0.5))
  it('the pallet passes 8 °C within minutes of standing in the sun', () => expect((plans(at('Held at the airport'), 'airport').plan.result.bandExitHours.central! - 1) * 60).toBeLessThan(15))
  it('moving the pallet early cuts the time over the limit', () => {
    const p = plans(at('Act, and see what it changes'), 'airport')
    expect(p.plan.result.exposure.minutesOutside).toBeLessThan(p.without.result.exposure.minutesOutside * 0.8)
  })
  it('a sensor in another room raises no alarm', () => {
    const s = initial()
    s.config.potato = { ...s.config.potato, sensors: [{ id: 'a', kind: 'air', room: '2', x: 0, y: 0, z: 0, yaw: 0 }] }
    expect(alarms(s, 'potato')).toMatchObject({ watched: false, first: null })
  })
  it('a sensor is needed for an alarm', () => {
    const s = initial()
    s.config.potato = { ...s.config.potato, sensors: [] }
    expect(alarms(s, 'potato')).toMatchObject({ watched: false, first: null })
  })
})
