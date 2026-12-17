import { CARGO, CONSTANTS as C } from './constants'
import type { CargoId, Recommendation, SimResult } from './types'

/** One wording for every duration on screen. */
export function duration(h: number) {
  const min = Math.round(h * 60)
  return min < 1 ? 'under 1 min' : min < 60 ? `${min} min` : h < 48 ? `${h.toFixed(1)} h` : `${(h / 24).toFixed(1)} days`
}
const hours = duration

/** Names the next step under the operator's own procedure. It does not judge the product. */
export function recommend(result: Pick<SimResult, 't' | 'cargoOuter' | 'bandExitHours' | 'airAlarmHours' | 'events' | 'constants'>, cargo: CargoId, place: 'room' | 'truck' = 'room'): Recommendation {
  const { respires, bandC } = CARGO[cargo]
  const { earliest, central, latest } = result.bandExitHours
  const horizon = result.t[result.t.length - 1]
  const what = respires ? 'outer bags' : 'stock'
  const band = `${bandC[0]} to ${bandC[1]} °C`
  const truck = place === 'truck'
  const probe = respires && truck ? 'Measure pulp temperature in the outer and middle bags' : truck ? 'Measure the temperature inside the packs, at the outer and middle cartons' : respires ? 'Measure pulp temperature in the outer, middle and door-side bags' : 'Measure the temperature inside the packs, at the warmest and coldest shelf'
  const guess = Object.values(result.constants).some((c) => c.assumed)
    ? ` Some inputs are assumed. ${probe}, and record the load and wall condition, to narrow this.`
    : ''

  if (earliest === null) {
    const air = result.airAlarmHours !== null ? ` The air leaves the band after ${hours(result.airAlarmHours)}, but the estimated stock temperature does not.` : ''
    return {
      level: 'ok',
      step: `Keep monitoring${truck ? '' : ' and restore cooling'} under your approved procedure. ${probe}.`,
      startWithinHours: null,
      reason: `No run leaves ${band} within ${horizon} h.${air}${guess}`,
    }
  }

  const first = [...result.events].filter((e) => e.kind !== 'freeze').sort((a, b) => a.hours.earliest! - b.hours.earliest!)[0]
  const cold = first?.kind === 'cold'
  const freeze = result.events.find((e) => e.kind === 'freeze')
  const lead = C.actionLeadHours.value
  // Potato is managed by time and degree-days, so a short exit that the estimate shows reversing stays at "watch".
  const isOut = (c: number) => c < bandC[0] || c > bandC[1]
  const outHours = (result.cargoOuter.filter(isOut).length * horizon) / result.cargoOuter.length
  const reverses = respires && !isOut(result.cargoOuter[result.cargoOuter.length - 1]) && outHours <= lead
  const level = central !== null && central <= lead && !reverses ? 'act' : 'watch'
  const startsOut = isOut(result.cargoOuter[0])
  const move = cold
    ? respires
      ? 'stop cold air reaching the bags and close vents'
      : 'move the stock away from the cold, to a monitored 2 to 8 °C unit'
    : truck
      ? respires
        ? 'get the truck into shade, and move the load to the nearest cold store or a working refrigerated vehicle'
        : 'move the stock to a monitored 2 to 8 °C vehicle or store, and keep doors shut'
    : respires
      ? 'arrange repair or backup power, keep doors shut except for planned ventilation, and cool in the coldest hours'
      : 'move the stock to a monitored 2 to 8 °C unit or start backup power, and keep doors shut'
  const range = startsOut
    ? `The starting stock temperature is already outside ${band}.`
    : `Estimated ${what} leave${respires ? '' : 's'} ${band} on the ${cold ? 'cold' : 'warm'} side: earliest ${hours(earliest)}, central ${central === null ? `not within ${horizon} h` : hours(central)}, latest ${latest === null ? `not within ${horizon} h` : hours(latest)}.${central !== null && reverses ? ' The central estimate returns to the band after cooling is back.' : ''}`
  return {
    level,
    step: level === 'act'
      ? `Under your approved procedure, ${move}. ${probe} now.`
      : `${probe}. If it is moving toward the limit, then under your approved procedure ${move}.`,
    startWithinHours: earliest,
    reason: `${range}${freeze ? ` The freezing point is reached in some runs, earliest ${hours(freeze.hours.earliest!)}.` : ''}${guess}`,
  }
}
