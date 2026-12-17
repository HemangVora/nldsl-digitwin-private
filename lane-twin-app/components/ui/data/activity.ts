import { nextStep } from '@/lib/twin/copy'
import { alarms, plans, type Leg, type Level } from '@/lib/twin/derive'
import { KIND, SITES, STOPS, type StepKind, type StopId } from '@/lib/twin/sites'
import type { State } from '@/lib/twin/store'
import { stretches } from './zones'

export type Activity = { key: string; hour: number; stop: StopId; level: Level; text: string }

const STARTS: Record<StepKind, string> = {
  running: 'Cooling comes on', cut: 'Power goes off', 'cut-open': 'Power goes off, door open', stuck: 'Cooling sticks on',
  road: 'Truck drives on', 'held-sun': 'Truck held in the sun', 'held-shade': 'Truck held in the shade', 'cold-store': 'Truck reaches a cold store',
  'cool-room': 'Pallet goes into the cool room', hall: 'Pallet waits in the cargo hall', apron: 'Pallet stands on the apron',
}
const FROM_ZERO: Partial<Record<StepKind, string>> = { running: 'Cooling is on', road: 'Truck leaves', 'cool-room': 'Pallet is in the cool room', 'cold-store': 'Truck is at a cold store' }

function startOf(leg: Leg, before: Leg | undefined) {
  if (leg.by === 'backup') return 'Backup power starts'
  if (leg.by === 'action') return `Action takes effect: ${KIND[leg.kind].name.toLowerCase()}`
  if (!before) return FROM_ZERO[leg.kind] ?? STARTS[leg.kind]
  return before.by === 'backup' && leg.kind === 'running' ? 'Mains power is back' : STARTS[leg.kind]
}

function ofSite(s: State, id: StopId): Activity[] {
  const { plan, without } = plans(s, id), r = plan.result, c = s.config[id], action = s.action[id], out: Activity[] = []
  const add = (hour: number, level: Level, text: string) => { if (hour <= plan.end + 1e-6) out.push({ key: `${id}${out.length}-${text}`, hour, stop: id, level, text }) }

  plan.legs.forEach((leg, i) => add(leg.from, leg.by === 'plan' && KIND[leg.kind].tone !== 'calm' ? 'watch' : 'ok', startOf(leg, plan.legs[i - 1])))
  if (action) {
    const leg = without.legs.find((l) => action.hour < l.to) ?? without.legs[without.legs.length - 1]
    add(action.hour, 'ok', `Action accepted: ${nextStep({ id, leg } as Parameters<typeof nextStep>[0], c.cargo === 'vaccine-freeze-sensitive').button.toLowerCase()}`)
  }

  const one = SITES[id].stock === 'stock', name = SITES[id].stock.replace(/^./, (x) => x.toUpperCase()), exit = r.bandExitHours.central
  const runs = stretches(r.t, r.cargoOuter, c.limitsC)
  let beenOut = false
  runs.forEach(({ from, zone, side }, i) => {
    const before = runs[i - 1], limit = `${side === 'warm' ? c.limitsC[1] : c.limitsC[0]} °C`
    if (zone === 'past') {
      // The forecast states when the stock first leaves its limits. Use that hour, so the feed, the card and the alarm agree.
      const hour = !beenOut && exit !== null && Math.abs(exit - from) < 0.05 ? exit : from
      beenOut = true
      add(hour, 'act', before ? `${name} ${side === 'warm' ? (one ? 'passes' : 'pass') : one ? 'drops below' : 'drop below'} ${limit}` : `${name} ${one ? 'starts' : 'start'} past ${limit}`)
    } else if (before?.zone === 'past') add(from, 'ok', `${name} back in range`)
    else if (zone === 'near') add(from, 'watch', `${name} near ${limit}`)
  })

  const alarm = alarms(s, id), told = `${c.tell} told`
  if (alarm.air !== null) add(alarm.air, 'watch', `Air alarm. ${told}`)
  if (alarm.stock !== null) add(alarm.stock, 'act', `Probe alarm. ${told}`)
  return out
}

/** Everything that happens in the simulated incidents, oldest first. Nothing here comes from outside the simulation. */
export const activity = (s: State): Activity[] => STOPS.flatMap((id) => ofSite(s, id)).sort((a, b) => a.hour - b.hour)

let last: { s: State; all: Activity[] } | null = null
/** What the clock has passed, newest first, for one site or for all. The list is rebuilt only when a setup, incident or action changes. */
export function passed(s: State, stop: StopId | null): Activity[] {
  if (!last || last.s.config !== s.config || last.s.incident !== s.incident || last.s.action !== s.action) last = { s, all: activity(s) }
  return last.all.filter((e) => e.hour <= s.hour + 1e-6 && (!stop || e.stop === stop)).reverse()
}
