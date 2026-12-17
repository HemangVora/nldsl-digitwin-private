import { CARGO, type CargoId } from '@/lib/engine'
import { spanOf } from '@/lib/twin/derive'
import { middle, type StopId } from '@/lib/twin/sites'
import { configure, get, initial, restore, set, setIncident, setWalk } from '@/lib/twin/store'
import { TOUR } from '@/lib/twin/tour'

/** `tour` is set in the same patch as the step's state, so the store never saves a tour setup as the admin's own. */
export const enterTour = (i: number) => set((s) => ({ ...TOUR[i].set({ ...s, tour: i }), tour: i }))

export function endTour() {
  set((s) => ({ ...initial(), tour: s.tour })) // still in the tour: not saved
  set({ tour: null })
  restore()
}

const SEEN = 'lane-twin-tour'
export function firstVisit() {
  try { return localStorage.getItem(SEEN) === null } catch { return true }
}
export function markSeen() {
  try { localStorage.setItem(SEEN, '1') } catch { /* asked again next time */ }
}

/** New cargo brings its own limits. A start temperature nobody entered moves with them, except at the store, where it is a reading. */
export function changeCargo(id: StopId, cargo: CargoId) {
  const limitsC = CARGO[cargo].bandC, before = get().touched
  const moves = id !== 'potato' && !before.includes(`${id}.startC`)
  configure(id, { cargo, limitsC, ...(moves ? { startC: Number(middle(limitsC).toFixed(1)) } : {}) })
  set({ touched: [...before.filter((k) => k !== `${id}.limitsC` && k !== `${id}.cargo`), `${id}.cargo`] })
}

export function changeOutside(id: StopId, outsideC: number) {
  setIncident(id, { ...get().incident[id], outsideC })
  set((s) => ({ touched: [...new Set([...s.touched, `${id}.outsideC`])] }))
}

export const scrubTo = (hour: number) => set((s) => ({ hour: Math.min(spanOf(s), Math.max(0, hour)), playing: false }))

/** Esc closes the top thing only. */
export function escape() {
  const s = get()
  if (s.placing) set({ placing: null })
  else if (s.why || s.about) set({ why: false, about: false })
  else if (s.walk) setWalk(false)
  else if (s.setup) set({ setup: false })
}
