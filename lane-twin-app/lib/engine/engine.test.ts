import { describe, expect, it } from 'vitest'
import golden from './heat-check.golden.json'
import { CARGO, CONSTANTS, applyProfile, fitAirResponse, recommend, simulateOutage, simulateVehicleHold } from './index'
import type { Exposure, OutageInput } from './index'
import { potatoRoom, potatoTruck, vaccineRoom } from './cases'
import { solve } from './heat'

// heat-check.golden.json holds unrounded numbers returned by heat_check.py's own functions (see heat-check.golden.py).

const at = (r: { t: number[] }, series: number[], h: number) => series[r.t.findIndex((t) => Math.abs(t - h) < 1e-6)]
const LUMPED = { kEff: Infinity, cells: 1, outerCells: 1 } // the script's two-node limit: no gradient in the stock

describe('heat_check.py parity, chamber', () => {
  for (const [name, g] of Object.entries(golden.chamber)) {
    it(`${name} case`, () => {
      const r = solve({
        ...potatoRoom({ massKg: 500_000, ach: g.ach, insul: g.insul, area500: g.area, resp: g.resp, kEff: Infinity }),
        ...LUMPED, airStart: 4, cargoStart: 4, outdoor: () => 42, offHours: 288, horizon: 288, outStep: 1, band: [-50, 99], freezeC: -99,
      })
      expect(at(r, r.mean, 6) - 4).toBeCloseTo(g.pulp6, 2)
      expect(at(r, r.mean, 24) - 4).toBeCloseTo(g.pulp24, 2)
      expect(at(r, r.mean, 72) - 4).toBeCloseTo(g.pulp72, 2)
      expect(Math.abs(at(r, r.air, 1) - 4 - g.air1)).toBeLessThan(0.05)
      expect(Math.abs(at(r, r.air, 6) - 4 - g.air6)).toBeLessThan(0.02)
      for (const [target, hours] of [[5, g.h5], [8, g.h8], [10, g.h10]]) {
        const i = r.mean.findIndex((v) => v >= target)
        const h = r.t[i - 1] + (target - r.mean[i - 1]) / (r.mean[i] - r.mean[i - 1])
        expect(Math.abs(h - hours) / hours).toBeLessThan(0.005)
      }
    })
  }

  it('30 C night', () => {
    const r = solve({
      ...potatoRoom({ massKg: 500_000, ach: 2.7, insul: 1, area500: 1000, resp: 1, kEff: Infinity }),
      ...LUMPED, airStart: 4, cargoStart: 4, outdoor: () => 30, offHours: 6, horizon: 6, outStep: 1, band: [-50, 99], freezeC: -99,
    })
    expect(at(r, r.mean, 6) - 4).toBeCloseTo(golden.night30.pulp6, 2)
    expect(at(r, r.air, 6) - 4).toBeCloseTo(golden.night30.air6, 1)
  })

  it('pulls the stock back at about the script rate once cooling restarts', () => {
    const r = solve({
      ...potatoRoom({ massKg: 500_000, ach: 2.7, insul: 1, area500: 3000, resp: 1, kEff: Infinity }),
      ...LUMPED, airStart: 4, cargoStart: 8, outdoor: () => 42, offHours: 0, horizon: 48, outStep: 1, band: [-50, 99], freezeC: -99,
    })
    const hoursPerK = 24 / (at(r, r.mean, 12) - at(r, r.mean, 36))
    expect(Math.abs(hoursPerK - golden.recoveryHoursPerK) / golden.recoveryHoursPerK).toBeLessThan(0.02)
  })
})

describe('heat_check.py parity, vehicle and vaccine', () => {
  for (const [k, rise] of Object.entries(golden.reefer)) {
    it(`reefer K=${k}, cargo in step with the air`, () => {
      const c = potatoTruck({ massKg: 10_000, body: 'reefer-off', k: Number(k), kEff: Infinity, resp: 1, solar: 8 })
      const r = solve({ ...c, ...LUMPED, hOff: 1e5, airStart: 4, cargoStart: 4, outdoor: () => 42, offHours: 6, horizon: 6, outStep: 1, band: [-50, 99], freezeC: -99 })
      expect(Math.abs(at(r, r.mean, 6) - 4 - rise)).toBeLessThan(0.03)
    })
  }
  for (const [k, [mean, outer]] of Object.entries(golden.tarp)) {
    it(`tarpaulin k=${k}`, () => {
      const c = potatoTruck({ massKg: 10_000, body: 'tarpaulin', k: 0, kEff: Number(k), resp: 0, solar: 10 })
      const r = solve({ ...c, airStart: 10, cargoStart: 10, outdoor: () => 42, offHours: 6, horizon: 6, outStep: 1, band: [-50, 99], freezeC: -99 })
      expect(Math.abs(at(r, r.mean, 6) - 10 - mean)).toBeLessThan(0.05)
      expect(Math.abs(at(r, r.outer, 6) - 10 - outer)).toBeLessThan(0.1)
    })
  }
  for (const [key, hours] of Object.entries(golden.vaccineRoomHoursTo8)) {
    it(`vaccine room ${key}`, () => {
      const [kg, u] = key.split('@').map(Number)
      const r = solve({ ...vaccineRoom({ massKg: kg, ach: 0, u, areaPerKg: 1 }), hOff: 1e5, airStart: 5, cargoStart: 5, outdoor: () => 43, offHours: 24, horizon: 24, outStep: 0.25, band: [2, 8], freezeC: -0.5 })
      expect(Math.abs(r.exitHours! - hours) / hours).toBeLessThan(0.02)
    })
  }
})

const potato: OutageInput = { cargo: 'potato-table', massKg: 500_000, airStartC: 4, cargoStartC: 4, outsideC: 42, outageHours: 6, horizonHours: 24, insulation: 'new', airChangesPerDay: 2.7 }
const vaccine: OutageInput = { cargo: 'vaccine-freeze-sensitive', massKg: 100, airStartC: 5, cargoStartC: 5, outsideC: 43, outageHours: 6, horizonHours: 24, insulation: 'new', airChangesPerDay: 0 }

describe('simulateOutage', () => {
  it('keeps the outer bags between the mean and the script hot-spot bound', () => {
    for (const [insulation, bound] of [['new', golden.hotspot6h['1']], ['poor', golden.hotspot6h['3']]] as const) {
      const r = simulateOutage({ ...potato, insulation, airChangesPerDay: 0 })
      const outer = at(r, r.cargoOuter, 6) - 4
      expect(outer).toBeGreaterThan(at(r, r.cargoMean, 6) - 4)
      expect(outer).toBeLessThan(bound)
    }
    const sealed = simulateOutage({ ...potato, insulation: 'poor', airChangesPerDay: 0 })
    expect(at(sealed, sealed.high, 6) - 4).toBeLessThan(golden.hotspot6h['3'])
    // The script's bound counts wall heat only. With the door ajar, add the leaked heat (about 48 kJ/kg) to it.
    const leakW = (24 / 86400) * 1382 * 1.2 * 48_000
    const ajar = simulateOutage({ ...potato, insulation: 'poor', airChangesPerDay: 24 })
    expect(at(ajar, ajar.high, 6) - 4).toBeLessThan(golden.hotspot6h['3'] + (leakW * 6 * 3600) / (50_000 * 3433))
  })

  it('brackets the central run and orders the exits', () => {
    const r = simulateOutage({ ...potato, outageHours: 72, horizonHours: 72 })
    r.t.forEach((_, i) => {
      expect(r.low[i]).toBeLessThanOrEqual(r.cargoOuter[i])
      expect(r.high[i]).toBeGreaterThanOrEqual(r.cargoOuter[i])
    })
    const { earliest, central, latest } = r.bandExitHours
    expect(earliest!).toBeLessThan(central!)
    expect(central!).toBeLessThan(latest!)
    const i = r.high.findIndex((v) => v > 5)
    expect(earliest!).toBeGreaterThan(r.t[i - 1] - 1e-9)
    expect(earliest!).toBeLessThanOrEqual(r.t[i])
    expect(r.airAlarmHours!).toBeLessThan(earliest!)
  })

  it('returns null when the band is not left', () => {
    const r = simulateOutage({ ...potato, outageHours: 1, horizonHours: 4, outsideC: 20 })
    expect(r.bandExitHours).toEqual({ earliest: null, central: null, latest: null })
    expect(r.events).toEqual([])
  })

  it('cools the stock again after the outage', () => {
    const r = simulateOutage({ ...potato, outageHours: 24, horizonHours: 96 })
    expect(at(r, r.cargoOuter, 96)).toBeLessThan(at(r, r.cargoOuter, 24))
    expect(at(r, r.air, 96)).toBeLessThan(at(r, r.air, 24))
    const strong = simulateOutage({ ...potato, outageHours: 24, horizonHours: 96, recoveryKw: 60 })
    expect(at(strong, strong.cargoMean, 48)).toBeLessThan(at(r, r.cargoMean, 48))
  })

  it('does not let the core warm on its own once fans and cooling are back', () => {
    const r = simulateOutage({ ...potato, horizonHours: 120 })
    // steady state: respiration heat / (8 W/m2K x 0.03 m2/kg) keeps the stock this far above the air
    expect(at(r, r.cargoMean, 120) - 4).toBeCloseTo(0.0186 / (8 * 0.03), 2)
    expect(r.bandExitHours.central).toBeNull()
  })

  it('warms a small vaccine room far sooner than a full potato chamber', () => {
    const v = simulateOutage(vaccine).bandExitHours
    const p = simulateOutage(potato).bandExitHours
    expect(v.earliest!).toBeGreaterThan(0.9)
    expect(v.earliest!).toBeLessThan(1.5)
    expect(v.central!).toBeLessThan(2.5)
    expect(p.central === null || p.central > 2 * v.central!).toBe(true)
  })

  it('reports cold exits and freezing', () => {
    const v = simulateOutage({ ...vaccine, outsideC: -10, outageHours: 24 })
    expect(v.events.map((e) => e.kind)).toEqual(['cold', 'freeze'])
    expect(v.events[1].hours.central!).toBeGreaterThan(v.events[0].hours.central!)
    const p = simulateOutage({ ...potato, cargo: 'potato-chips', airStartC: 8, cargoStartC: 8, outsideC: 0, outageHours: 120, horizonHours: 120, airChangesPerDay: 24, insulation: 'poor' })
    expect(p.events[0].kind).toBe('cold')
  })

  it('accepts an hourly outside temperature and an out-of-band start', () => {
    const r = simulateOutage({ ...potato, outsideC: (h) => 30 + 8 * Math.sin((h / 24) * 2 * Math.PI), cargoStartC: 6 })
    expect(r.bandExitHours).toEqual({ earliest: 0, central: 0, latest: 0 })
  })

  it('rejects missing inputs instead of filling them', () => {
    expect(() => simulateOutage({ ...potato, massKg: NaN })).toThrow(/massKg/)
    expect(() => simulateOutage({ ...potato, outsideC: () => NaN })).toThrow(/outsideC/)
  })

  it('sources every constant and runs inside 50 ms', () => {
    for (const r of [simulateOutage(potato), simulateOutage(vaccine)])
      for (const c of Object.values(r.constants)) {
        expect(Number.isFinite(c.value)).toBe(true)
        expect(c.source.length).toBeGreaterThan(5)
        expect(c.assumed).toBe(/ASSUMED/.test(c.source))
      }
    for (const massKg of [1000, 500_000]) {
      simulateOutage({ ...potato, massKg, outageHours: 96, horizonHours: 120 })
      const t0 = performance.now()
      for (let i = 0; i < 5; i++) simulateOutage({ ...potato, massKg, outageHours: 96, horizonHours: 120 })
      expect((performance.now() - t0) / 5).toBeLessThan(50)
    }
  })
})

describe('simulateVehicleHold', () => {
  const none: Exposure = { degreeDays: 0, minutesOutside: 0, freezeEvents: 0, since: null }
  const base = { cargo: 'potato-table', massKg: 10_000, cargoStartC: 4, outsideC: 42, holdHours: 6, horizonHours: 12, exposure: none } as const

  it('contains the script mean for a reefer held 6 h', () => {
    const r = simulateVehicleHold({ ...base, body: 'reefer-off' })
    const mean = at(r, r.cargoMean, 6) - 4
    expect(mean).toBeGreaterThan(0.5)
    expect(mean).toBeLessThan(golden.reefer['0.7'])
    expect(at(r, r.cargoOuter, 6)).toBeGreaterThan(at(r, r.cargoMean, 6))
  })
  it('warms far faster under a tarpaulin', () => {
    const tarp = simulateVehicleHold({ ...base, body: 'tarpaulin' })
    const reefer = simulateVehicleHold({ ...base, body: 'reefer-off' })
    expect(tarp.bandExitHours.central!).toBeLessThan(reefer.bandExitHours.central!)
  })
  it('carries the exposure forward and adds to it', () => {
    const before: Exposure = { degreeDays: 1.5, minutesOutside: 90, freezeEvents: 1, since: '2026-12-16T00:00:00Z' }
    const r = simulateVehicleHold({ ...base, body: 'tarpaulin', exposure: before })
    expect(r.exposure.degreeDays).toBeGreaterThan(1.5)
    expect(r.exposure.minutesOutside).toBeGreaterThan(90)
    expect(r.exposure.freezeEvents).toBe(1)
    expect(r.exposure.since).toBe(before.since)
    expect(before.degreeDays).toBe(1.5)
    const quiet = simulateVehicleHold({ ...base, body: 'reefer-off', outsideC: 4, holdHours: 1, horizonHours: 1, exposure: before })
    expect(quiet.exposure).toEqual(before)
  })
  it('handles vaccine in a van', () => {
    const r = simulateVehicleHold({ ...base, cargo: 'vaccine-freeze-sensitive', massKg: 300, cargoStartC: 5, body: 'reefer-off' })
    expect(r.bandExitHours.central!).toBeGreaterThan(0)
    expect(r.bandExitHours.central!).toBeLessThan(6)
  })
})

const T0 = Date.parse('2026-12-01T00:00:00Z')
const trace = (n: number, stepH: number, f: (h: number) => number) =>
  Array.from({ length: n }, (_, i) => ({ t: new Date(T0 + i * stepH * 3600e3).toISOString(), c: f(i * stepH) }))

describe('applyProfile', () => {
  const V = 'vaccine-freeze-sensitive' as const

  it('gives different verdicts on the same trace', () => {
    const tr = trace(49, 0.5, (h) => (h >= 6 && h < 12 ? 9 : 5))
    const v = applyProfile(tr, V)
    expect(v.excursions).toHaveLength(1)
    expect(v.excursions[0]).toMatchObject({ kind: 'warm', maxC: 9 })
    expect(v.minutesOutside).toBeGreaterThan(330)
    expect(v.minutesOutside).toBeLessThan(361)
    expect(applyProfile(tr, 'potato-chips').excursions.every((e) => e.kind === 'cold')).toBe(true)
  })
  it('matches the script MKT and VVM arithmetic', () => {
    const r = applyProfile(trace(721, 1, (h) => (h >= 100 && h < 106 ? 25 : 5)), V)
    expect(Math.abs(r.mktC! - golden.mkt.warm)).toBeLessThan(0.03)
    const hot = applyProfile(trace(61, 0.1, () => 42), V)
    expect(hot.vvmSpentPct!).toBeCloseTo(golden.vvm6hAt42.VVM7, 2)
    expect(applyProfile(trace(61, 0.1, () => 42), V, { vvm: 'VVM30' }).vvmSpentPct!).toBeCloseTo(golden.vvm6hAt42.VVM30, 2)
  })
  it('counts freezing as an event although it lowers MKT', () => {
    const r = applyProfile(trace(721, 1, (h) => (h >= 100 && h < 106 ? -5 : 5)), V)
    expect(r.freezeEvents).toBe(1)
    expect(r.mktC!).toBeLessThan(5)
    expect(r.advice).toMatch(/shake test/i)
  })
  it('does not count time inside a gap', () => {
    const tr = [...trace(10, 0.25, () => 12), ...trace(200, 0.25, () => 12).slice(150)]
    const r = applyProfile(tr, V)
    expect(r.minutesOutside).toBeCloseTo((9 + 49) * 15, 5)
    expect(r.hoursMissing).toBeGreaterThan(30)
    expect(r.excursions).toHaveLength(2)
  })
  it('computes degree-days above the band', () => {
    expect(applyProfile(trace(49, 1, () => 7), 'potato-table').degreeDaysAboveBand).toBeCloseTo(4, 5)
  })
  it('says no data for an empty trace and gives no MKT for potato', () => {
    expect(applyProfile([], V)).toMatchObject({ mktC: null, vvmSpentPct: null, advice: expect.stringMatching(/No data/) })
    const p = applyProfile(trace(5, 1, () => 4), 'potato-table')
    expect([p.mktC, p.vvmSpentPct]).toEqual([null, null])
  })
})

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}
/** Synthetic test series only: first-order air kicked by door openings, irregular steps and gaps. */
function kicked(days: number, tau: number, hold: number, noise: number) {
  const r = rng(7)
  const out: { t: string; c: number }[] = []
  let c = hold, next = 5
  for (let h = 0; h < days * 24; ) {
    const step = 0.04 + 0.06 * r()
    c = hold + (c - hold) * Math.exp(-step / tau)
    h += step
    if (h > next) { c += 2 + 3 * r(); next = h + 10 + 14 * r() }
    const inGap = h % 70 > 64
    if (!inGap) out.push({ t: new Date(T0 + h * 3600e3).toISOString(), c: c + noise * (r() + r() - 1) })
  }
  return out
}

describe('fitAirResponse', () => {
  it('recovers a known response from an irregular gappy series and beats persistence', () => {
    const f = fitAirResponse(kicked(21, 6, 5, 0.1))
    if ('insufficient' in f) throw new Error(f.insufficient)
    expect(f.tauHours).toBeGreaterThan(4)
    expect(f.tauHours).toBeLessThan(8)
    expect(Math.abs(f.holdC - 5)).toBeLessThan(0.5)
    expect(f.rmse2h).toBeLessThan(f.persistence2h)
    expect(f.n).toBeGreaterThan(100)
  })
  it('gives a reason instead of a weak fit', () => {
    const r = rng(3)
    let w = 5
    const cases: [ReturnType<typeof trace>, RegExp][] = [
      [[], /No data/],
      [trace(20, 0.1, () => 5), /hours/],
      [trace(3000, 0.1, () => 5), /barely/],
      [trace(3000, 0.1, () => (w += (r() - 0.5) * 0.2)), /nothing changes|time constant|holding/],
      [trace(3000, 0.1, (h) => 5 + 0.05 * h), /nothing changes|time constant|holding/],
      [trace(200, 5, (h) => 5 + Math.sin(h)), /2 h/],
    ]
    for (const [tr, why] of cases) expect(fitAirResponse(tr)).toEqual({ insufficient: expect.stringMatching(why) })
  })
})

describe('recommend', () => {
  it('waits on potato and acts on vaccine for the same 6 h cut', () => {
    const p = recommend(simulateOutage({ ...potato, insulation: 'worn' }), 'potato-table')
    const v = recommend(simulateOutage(vaccine), 'vaccine-freeze-sensitive')
    expect(p.level).not.toBe('act')
    expect(v.level).toBe('act')
    expect(v.startWithinHours!).toBeLessThan(1.5)
  })
  it('acts on a multi-day failure', () => {
    expect(recommend(simulateOutage({ ...potato, outageHours: 96, horizonHours: 96 }), 'potato-table').level).toBe('act')
  })
  it('never claims an outcome, names the procedure, and says what to measure', () => {
    for (const cargo of Object.keys(CARGO) as (keyof typeof CARGO)[])
      for (const outsideC of [-10, 4, 43])
        for (const outageHours of [1, 96]) {
          const s = CARGO[cargo].bandC[0] + 1
          const r = recommend(simulateOutage({ ...vaccine, cargo, massKg: 1000, airStartC: s, cargoStartC: s, outsideC, outageHours, horizonHours: 96 }), cargo)
          const text = `${r.step} ${r.reason}`
          expect(text).not.toMatch(/\b(safe|unsafe|lost|spoil\w*|ruined|fine)\b/i)
          expect(r.step).toMatch(/approved procedure/)
          expect(text).toMatch(/measure/i)
        }
  })
})

it('exports constants with a source and an honest assumed flag', () => {
  for (const c of Object.values(CONSTANTS)) expect(c.assumed).toBe(/ASSUMED/.test(c.source))
})

describe('review fixes', () => {
  const base = { cargo: 'potato-table' as const, airStartC: 4, cargoStartC: 4, outsideC: 42, outageHours: 24, horizonHours: 24, insulation: 'worn' as const, airChangesPerDay: 2.7 }
  it('keeps the chamber the same size when fewer bags are loaded, so a small load warms faster', () => {
    const rise = (massKg: number) => simulateOutage({ ...base, massKg }).cargoMean.at(-1)! - 4
    expect(rise(50_000)).toBeGreaterThan(rise(500_000) * 3)
  })
  it('gives truck advice for a truck', () => {
    const r = simulateVehicleHold({ cargo: 'potato-chips', massKg: 10_000, cargoStartC: 9, outsideC: 42, holdHours: 6, horizonHours: 6, body: 'tarpaulin', exposure: { degreeDays: 0, minutesOutside: 0, freezeEvents: 0, since: null } })
    expect(recommend(r, 'potato-chips', 'truck').step).toMatch(/shade/)
  })
})
