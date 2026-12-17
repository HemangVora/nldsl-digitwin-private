export type Rect = { minX: number; maxX: number; minZ: number; maxZ: number }
export type Nav = {
  size: [number, number, number]
  min?: [number, number, number]
  max?: [number, number, number]
  /** Doors to open so a visitor can walk in. */
  doors?: { node: string; open: { y?: number; scaleY?: number } }[]
  /** Other models that belong to this site. */
  props?: { model: string; x: number; y: number; z: number; yaw: number }[]
  /** Place for a backup generator, and for a vehicle at the loading bay. */
  generator?: { x: number; y?: number; z: number; yaw: number }
  docks?: { x: number; y?: number; z: number; yaw: number }[]
  spawn: { x: number; z: number; yaw: number }
  floors: (Rect & { y: number })[]
  ramps: (Rect & { axis: 'x' | 'z'; from: number; to: number })[]
  walls: [number, number, number, number][]
  rooms: (Rect & { id: string; name: string; y: number; height: number })[]
  stock: { room: string; x: number; y: number; z: number; yaw: number }[]
  sensors: { room: string; x: number; y: number; z: number; yaw: number }[]
}
/** Building model and walk map of each stop. The truck has none. */
export const BUILDING = { potato: 'cold-store', vaccine: 'vaccine-store', airport: 'air-terminal' } as const
const cache = new Map<string, Promise<Nav>>()
export function loadNav(name: string): Promise<Nav> {
  if (!cache.has(name)) cache.set(name, fetch(`/models/${name}.nav.json`).then((r) => { if (!r.ok) throw new Error(`${name}.nav.json: ${r.status}`); return r.json() }))
  return cache.get(name)!
}
