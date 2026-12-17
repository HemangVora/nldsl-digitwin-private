import { potatoRoom, potatoTruck, vaccineRoom, vaccineVan } from './cases'
import { CARGO, CONSTANTS as C, INSULATION } from './constants'
import { solve, type HeatCase, type HeatOut, type HeatPlan } from './heat'
import type { CargoId, Constant, HeatEvent, OutageInput, OutsideC, SimResult, Spread, VehicleHoldInput, VehicleHoldResult } from './types'

const OUT_STEPS = [0.05, 0.1, 0.25, 0.5, 1, 2, 4, 6, 12, 24]

export function check(values: Record<string, number>, positive: string[]) {
  for (const [name, v] of Object.entries(values)) {
    if (!Number.isFinite(v)) throw new RangeError(`${name} is missing or not a number`)
    if (positive.includes(name) ? v <= 0 : name.endsWith('C') ? v < -60 || v > 80 : v < 0) throw new RangeError(`${name} is out of range: ${v}`)
  }
}

function outdoorFn(outsideC: OutsideC) {
  const f = typeof outsideC === 'number' ? () => outsideC : outsideC
  return (h: number) => {
    const c = f(h)
    if (!Number.isFinite(c)) throw new RangeError(`outsideC is missing at hour ${h.toFixed(2)}`)
    return c
  }
}

/** Every combination of the listed values. */
function combos<K extends string>(axes: Record<K, number[]>): Record<K, number>[] {
  let rows: Record<string, number>[] = [{}]
  for (const [key, values] of Object.entries<number[]>(axes)) rows = rows.flatMap((r) => values.map((v) => ({ ...r, [key]: v })))
  return rows as Record<K, number>[]
}

const ends = (c: Constant) => c.range ?? [c.value, c.value]
const all = (c: Constant) => [...new Set([c.value, ...ends(c)])]

function spread(runs: HeatOut[], pick: (r: HeatOut) => number | null): Spread {
  const hours = runs.map(pick)
  const known = hours.filter((h): h is number => h !== null)
  return {
    earliest: known.length ? Math.min(...known) : null,
    central: hours[0],
    latest: known.length === hours.length ? Math.max(...known) : null,
  }
}

/** cases[0] is the central run; the rest are the corners of the stated ranges. */
export function runAll(cargo: CargoId, cases: HeatCase[], run: HeatPlan, band = CARGO[cargo].bandC) {
  const { freezeC } = CARGO[cargo]
  const outStep = OUT_STEPS.find((s) => run.horizon / s <= 240) ?? run.horizon / 240
  const runs = cases.map((c) => solve({ ...c, ...run, outStep, band, freezeC: freezeC.value }))
  const central = runs[0]

  const events: HeatEvent[] = []
  for (const kind of ['warm', 'cold'] as const) {
    const hours = spread(runs, (r) => 'steps' in run ? r[kind] : r.exitKind === kind ? r.exitHours : null)
    if (hours.earliest !== null) events.push({ kind, hours })
  }
  const freeze = spread(runs, (r) => r.freezeHours)
  if (freeze.earliest !== null) events.push({ kind: 'freeze', hours: freeze })

  events.sort((a, b) => a.hours.earliest! - b.hours.earliest!)

  const result: Omit<SimResult, 'constants' | 'notes'> = {
    t: central.t, air: central.air, cargoMean: central.mean, cargoOuter: central.outer,
    low: central.t.map((_, i) => Math.min(...runs.map((r) => r.outer[i]))),
    high: central.t.map((_, i) => Math.max(...runs.map((r) => r.outer[i]))),
    bandExitHours: spread(runs, (r) => r.exitHours),
    airAlarmHours: central.airAlarmHours,
    events,
  }
  return { result, central, inCore: runs.some((r) => r.exitInCore) }
}

export function commonNotes(cargo: CargoId, inCore: boolean, maxOuter: number): string[] {
  const notes = ['SIMULATED estimate. Not checked against measured pulp or pack temperature at this site.']
  if (CARGO[cargo].respires) {
    notes.push('Outer bags are our addition to heat_check.py: still-air conduction into the stack, with assumed exposed area and conductivity.')
    if (maxOuter > 15) notes.push('Respiration heat above 15 °C is extended beyond the two sourced points (3 and 15 C).')
  } else {
    notes.push('Vaccine is treated as one mass, as in heat_check.py. Packs by a wall, door or coil can change sooner than this.')
  }
  if (inCore) notes.push('In at least one run the inner stock leaves the band before the outer bags, so band exit is earlier than the plotted range.')
  return notes
}

export function roomCases(i: Pick<OutageInput, 'cargo' | 'massKg' | 'insulation' | 'airChangesPerDay' | 'recoveryKw'>) {
  const { massKg, airChangesPerDay: ach } = i
  const profile = CARGO[i.cargo]
  const spareW = i.recoveryKw === undefined ? undefined : i.recoveryKw * 1000
  const constants: Record<string, Constant> = {
    specificHeat: profile.cpJkgK, freezingPoint: profile.freezeC,
    airToBags: C.airToBags, airToBagsFans: C.airToBagsFans, wetBulb: C.wetBulb,
  }
  let cases: HeatCase[]
  if (profile.respires) {
    const insulation = INSULATION.potato[i.insulation]
    Object.assign(constants, {
      insulation, wallGain: C.wallGain, chamberVolume: C.chamberVolume,
      respiration3C: C.respiration3C, respiration15C: C.respiration15C, respirationFactor: C.respirationFactor,
      exposedBagArea: C.exposedBagArea, bagArea: C.bagArea, stackConductivity: C.stackConductivity, outerShare: C.outerShare,
      tuberDensity: C.tuberDensity, pilePorosity: C.pilePorosity,
      ...(spareW === undefined && { spareCooling: C.spareCooling }),
    })
    cases = [
      { insul: insulation.value, area500: C.exposedBagArea.value, resp: C.respirationFactor.value, kEff: C.stackConductivity.value },
      ...combos({ insul: ends(insulation), area500: all(C.exposedBagArea), resp: ends(C.respirationFactor), kEff: ends(C.stackConductivity) }),
    ].map((c) => potatoRoom({ ...c, massKg, ach, spareW }))
  } else {
    const insulation = INSULATION.vaccine[i.insulation]
    const u = C.vaccineRoomU.value
    Object.assign(constants, {
      roomU: C.vaccineRoomU, roomArea: C.vaccineRoomArea, packArea: C.packArea,
      ...(i.insulation !== 'new' && { insulation }),
      ...(spareW === undefined && { spareCooling: C.vaccineSpareCooling }),
    })
    cases = [
      { factor: insulation.value, areaPerKg: C.packArea.value },
      ...combos({ factor: ends(insulation), areaPerKg: ends(C.packArea) }),
    ].map((c) => vaccineRoom({ massKg, ach, spareW, areaPerKg: c.areaPerKg, u: u * c.factor }))
  }

  return { cases, constants }
}

export function simulateOutage(i: OutageInput): SimResult {
  check(
    { massKg: i.massKg, airStartC: i.airStartC, cargoStartC: i.cargoStartC, outageHours: i.outageHours, horizonHours: i.horizonHours, airChangesPerDay: i.airChangesPerDay, recoveryKw: i.recoveryKw ?? 0 },
    ['massKg', 'horizonHours'],
  )
  const { cases, constants } = roomCases(i)
  const { massKg, recoveryKw: spareW } = i
  const profile = CARGO[i.cargo]
  const [lo, hi] = profile.bandC
  const setC = Math.min(hi, Math.max(lo, i.airStartC))
  const { result, inCore } = runAll(i.cargo, cases, {
    airStart: i.airStartC, cargoStart: i.cargoStartC, outdoor: outdoorFn(i.outsideC), offHours: i.outageHours, horizon: i.horizonHours, setC,
  })
  const notes = commonNotes(i.cargo, inCore, Math.max(...result.high))
  if (i.outageHours < i.horizonHours)
    notes.push(`After the outage the air is returned to ${setC.toFixed(1)} °C with fans running. ${spareW === undefined ? 'Spare cooling is a design figure, not this plant\'s.' : 'Spare cooling is the entered value.'}`)
  if (!profile.respires && massKg > 1000) notes.push('Above 1,000 kg the 10 m3 room is enlarged in proportion to the load.')
  return { ...result, constants, notes }
}

export function vehicleCases(i: Pick<VehicleHoldInput, 'cargo' | 'massKg' | 'body'>) {
  const { massKg, body } = i
  const profile = CARGO[i.cargo]
  const tarp = body === 'tarpaulin'
  const solar = tarp ? C.solarTarp : C.solarBox
  const ks = tarp ? { value: 0, range: [0] } : { value: C.bodyK.value, range: ends(C.bodyK) }
  const constants: Record<string, Constant> = {
    specificHeat: profile.cpJkgK, freezingPoint: profile.freezeC, solar,
    ...(tarp ? { tarpToBags: C.tarpToBags } : { bodyK: C.bodyK, airToBags: C.airToBags, airToBagsFans: C.airToBagsFans }),
  }
  let cases: HeatCase[]
  if (profile.respires) {
    Object.assign(constants, {
      respiration3C: C.respiration3C, respiration15C: C.respiration15C, respirationFactor: C.respirationFactor,
      stackConductivity: C.stackConductivity, stackDepth: C.stackDepth, outerDepth: C.outerDepth, tuberDensity: C.tuberDensity, pilePorosity: C.pilePorosity,
      ...(!tarp && { bodyArea: C.reeferArea }),
    })
    cases = [
      { k: ks.value, kEff: C.stackConductivity.value, resp: C.respirationFactor.value, solar: solar.value },
      ...combos({ k: ks.range, kEff: ends(C.stackConductivity), resp: ends(C.respirationFactor), solar: ends(solar) }),
    ].map((c) => potatoTruck({ ...c, massKg, body }))
  } else {
    Object.assign(constants, { packArea: C.packArea, ...(!tarp && { bodyArea: C.vanArea }) })
    cases = [
      { k: ks.value, areaPerKg: C.packArea.value, solar: solar.value },
      ...combos({ k: ks.range, areaPerKg: ends(C.packArea), solar: ends(solar) }),
    ].map((c) => vaccineVan({ ...c, massKg, body }))
  }

  return { cases, constants }
}

export function simulateVehicleHold(i: VehicleHoldInput): VehicleHoldResult {
  check({ massKg: i.massKg, cargoStartC: i.cargoStartC, holdHours: i.holdHours, horizonHours: i.horizonHours }, ['massKg', 'horizonHours'])
  const { cases, constants } = vehicleCases(i)
  const profile = CARGO[i.cargo]
  const tarp = i.body === 'tarpaulin'
  const [lo, hi] = profile.bandC
  const setC = Math.min(hi, Math.max(lo, i.cargoStartC))
  const { result, central, inCore } = runAll(i.cargo, cases, {
    airStart: i.cargoStartC, cargoStart: i.cargoStartC, outdoor: outdoorFn(i.outsideC), offHours: tarp ? i.horizonHours : i.holdHours, horizon: i.horizonHours, setC,
  })
  const notes = commonNotes(i.cargo, inCore, Math.max(...result.high))
  notes.push('Full sun is added to the outside temperature at every hour in the central run; the low run has none.')
  if (tarp) {
    notes.push('The air line is outside air plus sun heating, the temperature that drives the bags. It is not a measured air temperature.')
    if (i.holdHours < i.horizonHours) notes.push('A tarpaulin has no cooling, so the same exposure continues after the hold.')
  } else {
    notes.push('The doors stay closed, and the box starts at the cargo temperature.')
    if (i.holdHours < i.horizonHours) notes.push(`After the hold the unit is assumed to bring the air to ${setC.toFixed(1)} °C at once: a best case, as no unit capacity was entered.`)
  }
  if (!profile.respires) notes.push('No ice or cool packs are included.')
  return {
    ...result, constants, notes,
    exposure: {
      degreeDays: i.exposure.degreeDays + central.degreeDays,
      minutesOutside: i.exposure.minutesOutside + central.minutesOutside,
      freezeEvents: i.exposure.freezeEvents + central.freezeEvents,
      since: i.exposure.since,
    },
  }
}
