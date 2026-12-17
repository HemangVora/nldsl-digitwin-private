import { useSyncExternalStore } from 'react'
import { SITES, STOPS, type Config, type Incident, type IncidentStep, type Sensor, type StopId } from './sites'

export type Decision = { at: string; stop: StopId; hour: number; what: string; incident: string }
/** An accepted action: the remedy starts actMin after this hour. */
export type Action = { hour: number }

export type State = {
  /** null = the whole lane. */
  stop: StopId | null
  walk: boolean
  /** Walk mode: room the visitor asked to be taken to. The world clears it on arrival or when they steer themselves. */
  goRoom: string | null
  /** Admin setup panel. */
  setup: boolean
  /** Sensor being placed by clicking in the 3D view. */
  placing: Sensor['kind'] | null
  why: boolean
  about: boolean
  config: Record<StopId, Config>
  incident: Record<StopId, Incident>
  action: Record<StopId, Action | null>
  hour: number
  playing: boolean
  /** Index into TOUR, or null. */
  tour: number | null
  log: Decision[]
  /** Fields the admin has changed, as "stop.field". Everything else is an assumed default. */
  touched: string[]
}

const each = <T,>(f: (id: StopId) => T) => Object.fromEntries(STOPS.map((id) => [id, f(id)])) as Record<StopId, T>
export const initial = (): State => ({
  stop: null, walk: false, goRoom: null, setup: false, placing: null, why: false, about: false,
  config: each((id) => SITES[id].config), incident: each((id) => SITES[id].incidents[0]), action: each(() => null),
  hour: 0, playing: false, tour: null, log: [], touched: [],
})

let state = initial()
const first = state
const subs = new Set<() => void>()
const KEY = 'lane-twin-v2'

export const get = () => state
export function set(patch: Partial<State> | ((s: State) => Partial<State>)) {
  const p = typeof patch === 'function' ? patch(state) : patch
  const keep = 'config' in p || 'incident' in p || 'log' in p || 'touched' in p
  state = { ...state, ...p }
  if (keep && state.tour === null && typeof localStorage !== 'undefined') {
    const { config, incident, log, touched } = state
    try { localStorage.setItem(KEY, JSON.stringify({ config, incident, log, touched })) } catch { /* this visit only */ }
  }
  for (const f of subs) f()
}
export function restore() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (s && STOPS.every((id) => s.config?.[id]?.limitsC && s.incident?.[id]?.steps?.length)) set({ config: s.config, incident: s.incident, log: s.log ?? [], touched: s.touched ?? [] })
  } catch { /* start from defaults */ }
}
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
/** The selector must return a value that is stable while the state is unchanged. */
export const useTwin = <T,>(pick: (s: State) => T): T => useSyncExternalStore(subscribe, () => pick(state), () => pick(first))

const clear = { hour: 0, playing: false }
export const goTo = (stop: StopId | null) => set({ stop, walk: false, goRoom: null, placing: null, why: false, about: false, ...(stop ? {} : { setup: false }), ...clear })
export const setWalk = (walk: boolean) => set({ walk, goRoom: null, placing: null, ...(walk ? { setup: false, why: false } : {}) })

export function configure(id: StopId, patch: Partial<Config>) {
  set((s) => ({
    config: { ...s.config, [id]: { ...s.config[id], ...patch } }, action: { ...s.action, [id]: null }, ...clear,
    touched: [...new Set([...s.touched, ...Object.keys(patch).map((k) => `${id}.${k}`)])],
  }))
}
export function setIncident(id: StopId, incident: Incident) {
  set((s) => ({ incident: { ...s.incident, [id]: incident }, action: { ...s.action, [id]: null }, ...clear }))
}
let nextId = 0
export const newStep = (kind: IncidentStep['kind'], hours = 2): IncidentStep => ({ id: `n${Date.now().toString(36)}${nextId++}`, kind, hours })
export function editSteps(id: StopId, steps: IncidentStep[]) {
  const i = state.incident[id]
  if (steps.length) setIncident(id, { ...i, id: 'own', name: 'Your own incident', steps })
}
export function addSensor(id: StopId, s: Omit<Sensor, 'id'>) {
  configure(id, { sensors: [...state.config[id].sensors, { ...s, id: `j${Date.now().toString(36)}${nextId++}` }] })
  set({ placing: null })
}
export const removeSensor = (id: StopId, sensor: string) => configure(id, { sensors: state.config[id].sensors.filter((x) => x.id !== sensor) })

export function act(id: StopId, what: string) {
  set((s) => ({
    action: { ...s.action, [id]: { hour: s.hour } },
    log: [{ at: new Date().toISOString(), stop: id, hour: s.hour, what, incident: s.incident[id].name }, ...s.log].slice(0, 50),
  }))
}
export const undo = (id: StopId) => set((s) => ({ action: { ...s.action, [id]: null } }))
