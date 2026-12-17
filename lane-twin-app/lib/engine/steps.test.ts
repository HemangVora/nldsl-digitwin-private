import { describe, expect, it } from 'vitest'
import { simulateOutage, simulateSteps, simulateVehicleHold, type Step, type StepsInput } from './index'

const off = (hours: number): Step => ({ hours, cooling: 'off', door: 'shut', outsideC: 42, sun: false })
const on = (hours: number, setC?: number): Step => ({ ...off(hours), cooling: 'on', setC })
const potato: StepsInput = {
  cargo: 'potato-chips', place: 'chamber', massKg: 500_000, startC: 9.03, limitsC: [7.2, 10],
  insulation: 'worn', steps: [off(8), on(16)],
}
const vaccine: StepsInput = {
  cargo: 'vaccine-freeze-sensitive', place: 'cold-room', massKg: 300, startC: 5, limitsC: [2, 8],
  insulation: 'new', steps: [off(5), on(7)],
}
const truck: StepsInput = { ...potato, place: 'truck-cooled', massKg: 10_000, startC: 9, steps: [{ ...off(6), sun: true }] }
const pallet: StepsInput = { ...vaccine, place: 'pallet', massKg: 1000 }
const empty = { degreeDays: 0, minutesOutside: 0, freezeEvents: 0, since: null }
const series = ['air', 'cargoMean', 'cargoOuter', 'low', 'high'] as const

describe('simulateSteps', () => {
  for (const input of [potato, vaccine]) {
    it(`matches the ${input.place} outage, including the range`, () => {
      const { cargo, massKg, startC, insulation, steps } = input
      const old = simulateOutage({
        cargo, massKg, airStartC: startC, cargoStartC: startC, insulation, outsideC: 42, airChangesPerDay: 2.7,
        outageHours: steps[0].hours, horizonHours: steps[0].hours + steps[1].hours,
      })
      const r = simulateSteps(input)
      for (const key of series)
        expect(Math.max(...old.t.map((h, i) => Math.abs(r[key][r.t.indexOf(h)] - old[key][i])))).toBeLessThan(0.02)
      expect(Math.abs(r.bandExitHours.central! / old.bandExitHours.central! - 1)).toBeLessThan(0.01)
      expect(r.bandExitHours).toEqual(old.bandExitHours)
      expect(r.airAlarmHours).toBe(old.airAlarmHours)
    })

    it(`warms faster with the ${input.place} door ajar`, () => {
      const shut = simulateSteps(input)
      const ajar = simulateSteps({ ...input, steps: [{ ...input.steps[0], door: 'ajar' }, input.steps[1]] })
      expect(ajar.bandExitHours.central).toBeLessThan(shut.bandExitHours.central!)
      expect(ajar.airAlarmHours).toBeLessThan(shut.airAlarmHours!)
    })
  }

  for (const place of ['truck-cooled', 'truck-covered'] as const) {
    it(`matches a sunny ${place} hold`, () => {
      const old = simulateVehicleHold({
        cargo: truck.cargo, massKg: truck.massKg, cargoStartC: truck.startC, body: place === 'truck-cooled' ? 'reefer-off' : 'tarpaulin',
        holdHours: 6, horizonHours: 6, outsideC: 42, exposure: empty,
      })
      expect(simulateSteps({ ...truck, place })).toMatchObject({ ...old, notes: expect.any(Array), constants: expect.any(Object) })
    })
  }

  it('retains air, stock and the range through a short change in conditions', () => {
    const steps = [off(3.17), { ...on(0.000001), outsideC: 20 }, off(2)]
    const r = simulateSteps({ ...potato, steps })
    const i = r.t.indexOf(3.17)
    expect(i).toBeGreaterThan(0)
    expect(r.t[i + 1]).toBe(3.17 + 0.000001)
    expect(r.cargoOuter[i]).toBeGreaterThan(r.cargoMean[i])
    for (const key of series) expect(Math.abs(r[key][i + 1] - r[key][i])).toBeLessThan(0.01)
  })

  it('keeps every boundary once, even for fractional hours and long lists', () => {
    const steps = Array.from({ length: 60 }, (_, i) => i % 2 ? on(0.1) : off(0.3))
    const r = simulateSteps({ ...vaccine, steps: [off(0), ...steps] })
    expect(r.stepAt).toHaveLength(60)
    expect(r.stepAt.slice(0, 2)).toEqual([{ from: 0, to: 0.3 }, { from: 0.3, to: 0.4 }])
    expect(r.t.length).toBeLessThanOrEqual(260)
    expect(r.t.every((h, i) => !i || h > r.t[i - 1])).toBe(true)
    for (const { from, to } of r.stepAt) expect(r.t).toEqual(expect.arrayContaining([from, to]))
  })

  it('splitting the same hold keeps the stock and air curves', () => {
    const a = simulateSteps({ ...truck, steps: [off(7.31)] })
    const b = simulateSteps({ ...truck, steps: [off(3.655), off(3.655)] })
    for (const key of series)
      expect(Math.max(...a.t.map((h, i) => Math.abs(a[key][i] - b[key][b.t.indexOf(h)])))).toBeLessThan(0.01)
  })

  it('splitting changes nothing in any place, with cooling off or on', () => {
    for (const input of [potato, vaccine, truck, { ...truck, place: 'truck-covered' as const }, pallet])
      for (const step of [{ ...off(5), sun: true }, on(5), on(5, 1)]) {
        const a = simulateSteps({ ...input, startC: 9.5, steps: [step] })
        const b = simulateSteps({ ...input, startC: 9.5, steps: [{ ...step, hours: 2.5 }, { ...step, hours: 2.5 }] })
        for (const key of series)
          expect(Math.max(...a.t.map((h, i) => Math.abs(a[key][i] - b[key][b.t.indexOf(h)])))).toBeLessThan(0.01)
      }
  })

  it('ignores a step too short to move the clock', () => {
    const r = simulateSteps({ ...vaccine, steps: [off(3), on(1e-17), off(1)] })
    expect(r.stepAt).toEqual([{ from: 0, to: 3 }, { from: 3, to: 4 }])
    expect(r.t.every((h, i) => !i || h > r.t[i - 1])).toBe(true)
  })

  it('never leaves tighter limits later, in any place', () => {
    for (const input of [potato, vaccine, truck, { ...truck, place: 'truck-covered' as const }, pallet])
      for (const step of [{ ...off(12), sun: true }, on(12, -3)]) {
        const exits = [0, 0.3, 0.6].map((d) => {
          const [lo, hi] = input.limitsC
          const e = simulateSteps({ ...input, steps: [step], limitsC: [lo + d, hi - d] }).bandExitHours
          return [e.earliest, e.central, e.latest].map((h) => h ?? Infinity)
        })
        for (const k of [0, 1, 2]) {
          expect(exits[1][k]).toBeLessThanOrEqual(exits[0][k])
          expect(exits[2][k]).toBeLessThanOrEqual(exits[1][k])
        }
      }
  })

  it('counts continuous freezing once and drives the air back up on recovery', () => {
    const r = simulateSteps({ ...vaccine, steps: [on(8, -3), on(2, -4), on(12), on(8, -3)] })
    expect(r.events.map((e) => e.kind)).toEqual(['cold', 'freeze'])
    expect(r.exposure.freezeEvents).toBe(2)
    expect(r.exposure.degreeDays).toBe(0)
    expect(r.air[r.t.indexOf(8)]).toBe(-3)
    expect(r.air[r.t.indexOf(22)]).toBe(5)
    expect(r.cargoMean[r.t.indexOf(22)]).toBeGreaterThan(2)
  })

  it('chills chipping potatoes below the lower limit with prolonged stuck cooling', () => {
    const r = simulateSteps({ ...potato, steps: [on(72, 2.2)] })
    expect(r.events[0].kind).toBe('cold')
    expect(r.cargoOuter.at(-1)).toBeLessThan(7.2)
    expect(r.air[1]).toBeGreaterThan(2.2)
  })

  it('limits the rate of a powered truck in both directions', () => {
    const r = simulateSteps({ ...truck, steps: [on(1, -3), on(1, 15)] })
    expect(r.air[1]).toBeGreaterThan(-3)
    expect(r.air[1]).toBeLessThan(9)
    expect(r.air.at(-1)).toBeGreaterThan(r.air[r.t.indexOf(1)])
  })

  it('warms a pallet faster on the apron, then cools it without sun', () => {
    const run = (sun: boolean) => simulateSteps({ ...pallet, steps: [on(1), { ...off(1), sun }, { ...on(5), sun: true }] })
    const apron = run(true), hall = run(false)
    expect(apron.airAlarmHours).toBe(1)
    expect(apron.bandExitHours.central).toBeLessThan(hall.bandExitHours.central!)
    expect(apron.cargoMean[apron.t.indexOf(2)]).toBeGreaterThan(hall.cargoMean[hall.t.indexOf(2)])
    expect(apron.air.at(-1)).toBe(5)
    expect(apron.cargoMean.at(-1)).toBeLessThan(8)
    expect(apron.exposure.minutesOutside).toBeGreaterThan(60)
    expect(apron.exposure.since).toBeNull()
  })

  it('uses the entered limits for exits, alarms and exposure', () => {
    const steps = [{ ...off(4), outsideC: 7 }]
    const wide = simulateSteps({ ...pallet, steps })
    const tight = simulateSteps({ ...pallet, steps, limitsC: [4, 6] })
    expect(wide.events).toEqual([])
    expect(wide.exposure).toEqual(empty)
    expect(wide.airAlarmHours).toBeNull()
    expect(tight.airAlarmHours).toBe(0)
    expect(tight.events[0].hours.central).toBeLessThan(4)
    expect(tight.exposure.degreeDays).toBeGreaterThan(0)
    expect(tight.exposure.minutesOutside).toBeGreaterThan(0)
    expect(simulateSteps({ ...potato, limitsC: [8, 9.5] }).bandExitHours.central).toBeLessThan(simulateSteps(potato).bandExitHours.central!)
  })

  it('keeps the chamber inside the limits with backup after 30 minutes', () => {
    expect(simulateSteps(potato).bandExitHours.central).toBeLessThan(8)
    expect(simulateSteps({ ...potato, steps: [off(0.5), on(23.5)] }).bandExitHours.earliest).toBeNull()
  })

  it('rejects empty incidents, invalid durations and unsupported room loads', () => {
    for (const steps of [[], [off(0)], [off(-1)], [off(NaN)]])
      expect(() => simulateSteps({ ...potato, steps })).toThrow(RangeError)
    expect(() => simulateSteps({ ...potato, place: 'cold-room' })).toThrow(RangeError)
    expect(() => simulateSteps({ ...vaccine, place: 'chamber' })).toThrow(RangeError)
    expect(simulateSteps({ ...truck, place: 'pallet' }).bandExitHours.central).toBeGreaterThan(0)
    expect(simulateSteps({ ...vaccine, place: 'truck-cooled' }).bandExitHours.central).toBeGreaterThan(0)
  })

  it('takes less than 60 ms per 72 hour incident', () => {
    for (const input of [potato, truck, vaccine, pallet]) {
      const run = () => simulateSteps({ ...input, steps: [{ ...off(24), sun: true }, on(24), off(24)] })
      run()
      const start = performance.now()
      for (let i = 0; i < 5; i++) run()
      expect((performance.now() - start) / 5).toBeLessThan(60)
    }
  })
})
