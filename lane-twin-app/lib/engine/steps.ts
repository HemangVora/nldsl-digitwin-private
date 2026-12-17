import { CARGO, CONSTANTS as C } from './constants'
import { check, commonNotes, roomCases, runAll, vehicleCases } from './simulate'
import type { StepsInput, StepsResult } from './types'

const DESIGN_K = 38 // 43 C outside, 5 C inside, as for the vaccine room in cases.ts

function casesFor({ place, cargo, massKg, insulation }: StepsInput) {
  if (place === 'chamber' || place === 'cold-room') {
    const { respires } = CARGO[cargo]
    if (place === 'chamber' && !respires) throw new RangeError('The chamber model holds potatoes only. Use the cold room for vaccine.')
    if (place === 'cold-room' && respires) throw new RangeError('The cold room model holds vaccine only. Use the chamber for potatoes.')
    const { cases, constants } = roomCases({ cargo, massKg, insulation, airChangesPerDay: C.airChangesShut.value })
    return { cases, constants: { ...constants, airChangesShut: C.airChangesShut, airChangesAjar: C.airChangesAjar } }
  }
  const cooled = place === 'truck-cooled'
  const { cases, constants } = vehicleCases({ cargo, massKg, body: cooled ? 'reefer-off' : 'tarpaulin' })
  if (!cooled) return { cases, constants: { ...constants, airToBagsFans: C.airToBagsFans } }
  // A plain hold brings the box back at once. Here the unit has a size, so a step can end before the air is at setC.
  return {
    cases: cases.map((c) => ({ ...c, spareW: C.truckSpareCooling.value * c.ua! * DESIGN_K })),
    constants: { ...constants, truckSpareCooling: C.truckSpareCooling },
  }
}

export function simulateSteps(input: StepsInput): StepsResult {
  const { cargo, place, massKg, startC, limitsC } = input
  const [lo, hi] = limitsC
  check({ massKg, startC, lowerLimitC: lo, upperLimitC: hi }, ['massKg'])
  if (lo >= hi) throw new RangeError('The lower limit must be below the upper limit')
  for (const { hours, outsideC, setC = startC } of input.steps) check({ hours, outsideC, setC }, [])
  let horizon = 0
  const stepAt: StepsResult['stepAt'] = []
  const steps = input.steps.filter(({ hours }) => {
    const from = horizon
    horizon += hours
    if (horizon > from) stepAt.push({ from, to: horizon }) // also drops a step too short to move the clock
    return horizon > from
  })
  if (!steps.length) throw new RangeError('An incident needs at least one step longer than 0 hours')

  const { cases, constants } = casesFor(input)
  const room = place === 'chamber' || place === 'cold-room'
  const hold = Math.min(hi, Math.max(lo, startC))
  const { result, central, inCore } = runAll(cargo, cases, {
    airStart: startC, cargoStart: startC, horizon,
    steps: steps.map((s, i) => ({
      to: stepAt[i].to, outsideC: s.outsideC, sun: s.sun && !room,
      target: s.cooling === 'on' ? s.setC ?? hold : null,
      leakFactor: room && s.door === 'ajar' ? C.airChangesAjar.value / C.airChangesShut.value : 1,
    })),
  }, limitsC)

  const notes = commonNotes(cargo, inCore, Math.max(...result.high))
  const on = steps.some((s) => s.cooling === 'on')
  if (place === 'truck-covered' || place === 'pallet') {
    notes.push('With cooling off, the air line is outside air plus any sun heating, the temperature that drives the stock. It is not a measured air temperature.')
    if (on) notes.push('With cooling on, the stock stands in a cold room that is already at its set temperature, with fans running and no sun.')
  } else if (on) notes.push('Spare cooling is a design figure, not this plant\'s.')
  if (!room && steps.some((s) => s.sun)) notes.push('Full sun is added to the outside temperature for the whole of each sunny step in the central run; the low run has none.')
  if (!room && !CARGO[cargo].respires) notes.push('No ice or cool packs are included.')
  if (place === 'cold-room' && massKg > 1000) notes.push('Above 1,000 kg the 10 m3 room is enlarged in proportion to the load.')

  const { degreeDays, minutesOutside, freezeEvents } = central
  return { ...result, constants, notes, stepAt, exposure: { degreeDays, minutesOutside, freezeEvents, since: null } }
}
