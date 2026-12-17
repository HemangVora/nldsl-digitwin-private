import { simulateSteps, type StepsResult } from '@/lib/engine'
import { engineStep, KIND, middle, placeOf, roomOf, SITES, STOPS, type Config, type Incident, type StepKind, type StopId } from './sites'
import type { Action, State } from './store'

export type Level = 'ok' | 'watch' | 'act'
export type Leg = { kind: StepKind; name: string; from: number; to: number; /** Added by backup power or by the accepted action. */ by: 'plan' | 'backup' | 'action' }
export type Plan = { legs: Leg[]; end: number; result: StepsResult }

/** The incident as it will really run: backup power and the accepted action change what follows. */
function legsOf(id: StopId, c: Config, i: Incident, action: Action | null): Leg[] {
  const out: Leg[] = []
  let t = 0
  const push = (kind: StepKind, hours: number, by: Leg['by']) => {
    if (hours > 1e-6) out.push({ kind, name: by === 'backup' ? 'Backup power' : KIND[kind].name, from: t, to: (t += hours), by })
  }
  for (const s of i.steps) {
    const wait = c.backupMin === null ? Infinity : c.backupMin / 60
    if (SITES[id].hasBackup && (s.kind === 'cut' || s.kind === 'cut-open') && s.hours > wait) {
      push(s.kind, wait, 'plan')
      push('running', s.hours - wait, 'backup')
    } else push(s.kind, s.hours, 'plan')
  }
  if (!action) return out
  const from = action.hour + c.actMin / 60
  const kept = out.filter((l) => l.from < from).map((l) => ({ ...l, to: Math.min(l.to, from) }))
  if (from < t) kept.push({ kind: SITES[id].remedy, name: KIND[SITES[id].remedy].name, from, to: t, by: 'action' })
  return kept
}

const cache = new Map<StopId, { c: Config; i: Incident; a: Action | null; plan: Plan; without: Plan }>()
function planOf(id: StopId, c: Config, i: Incident, a: Action | null): Plan {
  const legs = legsOf(id, c, i, a)
  return {
    legs, end: legs[legs.length - 1].to,
    result: simulateSteps({
      cargo: c.cargo, place: placeOf(id, c), massKg: c.massKg, startC: c.startC, limitsC: c.limitsC, insulation: c.insulation,
      steps: legs.map((l) => engineStep(id, c, l.kind, l.to - l.from, i.outsideC)),
    }),
  }
}
/** plan = what happens now. without = the same incident if nobody acts. */
export function plans(s: State, id: StopId) {
  const c = s.config[id], i = s.incident[id], a = s.action[id], old = cache.get(id)
  if (old && old.c === c && old.i === i && old.a === a) return old
  const without = old && old.c === c && old.i === i ? old.without : planOf(id, c, i, null)
  const fresh = { c, i, a, without, plan: a ? planOf(id, c, i, a) : without }
  cache.set(id, fresh)
  return fresh
}

export function at(t: number[], v: number[], h: number) {
  if (h <= t[0]) return v[0]
  if (h >= t[t.length - 1]) return v[v.length - 1]
  let lo = 0, hi = t.length - 1
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (t[m] <= h) lo = m; else hi = m }
  return v[lo] + ((v[hi] - v[lo]) * (h - t[lo])) / (t[hi] - t[lo])
}

export type Now = {
  id: StopId
  level: Level
  stockC: number
  airC: number
  leg: Leg
  /** 0 = middle of the limits, 1 = at a limit. */
  heat: { outer: number; core: number }
  coolingOn: boolean
  backupOn: boolean
  doorOpen: boolean
  /** Hours until the central estimate leaves the limits; null = it does not, or already has. */
  left: number | null
  out: boolean
  /** Truck: share of the route driven. */
  driven: number
}

/** Everything the world and the panels show at one hour. */
export function nowAt(s: State, id: StopId): Now {
  const { plan } = plans(s, id), r = plan.result, h = Math.min(s.hour, plan.end)
  const [lo, hi] = s.config[id].limitsC, mid = middle([lo, hi]), half = (hi - lo) / 2 || 1
  const stockC = at(r.t, r.cargoOuter, h), coreC = at(r.t, r.cargoMean, h)
  const leg = plan.legs.find((l) => h < l.to) ?? plan.legs[plan.legs.length - 1]
  const heat = { outer: Math.abs(stockC - mid) / half, core: Math.abs(coreC - mid) / half }
  const exit = r.bandExitHours.central
  const road = plan.legs.filter((l) => l.kind === 'road')
  const total = road.reduce((n, l) => n + l.to - l.from, 0)
  return {
    id, stockC, airC: at(r.t, r.air, h), leg, heat,
    level: heat.outer > 1 ? 'act' : exit !== null && exit > h && exit - h < 3 ? 'watch' : heat.outer > 0.85 ? 'watch' : 'ok',
    coolingOn: !['cut', 'cut-open', 'held-sun', 'held-shade', 'hall', 'apron'].includes(leg.kind),
    backupOn: leg.by === 'backup', doorOpen: leg.kind === 'cut-open',
    left: exit !== null && exit > h ? exit - h : null, out: heat.outer > 1,
    driven: total ? road.reduce((n, l) => n + Math.max(0, Math.min(h, l.to) - l.from), 0) / total : 0,
  }
}

/** When each kind of sensor the admin placed would raise the alarm. null = no such sensor, or it never does. */
export function alarms(s: State, id: StopId) {
  const { plan } = plans(s, id), { airAlarmHours, bandExitHours } = plan.result
  // An air sensor only hears its own room. A probe at the airport travels with the pallet.
  const roomAt = (h: number) => roomOf(id, (plan.legs.find((l) => h < l.to) ?? plan.legs[plan.legs.length - 1]).kind)
  const here = s.config[id].sensors.filter((x) => (x.kind === 'stock' && id === 'airport') || plan.legs.some((l) => roomOf(id, l.kind) === x.room))
  const air = airAlarmHours !== null && here.some((x) => x.kind === 'air' && x.room === roomAt(airAlarmHours)) ? airAlarmHours : null
  const stock = here.some((x) => x.kind === 'stock') ? bandExitHours.central : null
  return { watched: here.length > 0, air, stock, first: air === null ? stock : stock === null ? air : Math.min(air, stock) }
}

/** Length of the timeline on screen: one site's own, or a shared 12 hours for the whole lane. */
export const LANE_HOURS = 12
export const spanOf = (s: State) => (s.stop ? plans(s, s.stop).plan.end : LANE_HOURS)

/** Stops in the order they need help, judged from hour zero of each incident. */
export function firstToLast(s: State): { id: StopId; exit: number | null }[] {
  return STOPS.map((id) => ({ id, exit: plans(s, id).plan.result.bandExitHours.central })).sort((a, b) => (a.exit ?? Infinity) - (b.exit ?? Infinity))
}
