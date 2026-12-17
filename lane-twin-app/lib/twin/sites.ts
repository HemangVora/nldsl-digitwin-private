import type { CargoId, Insulation, PlaceKind, Step } from '@/lib/engine'
import { room1 } from '@/lib/data'

export type StopId = 'potato' | 'truck' | 'vaccine' | 'airport'
export const STOPS: StopId[] = ['potato', 'truck', 'vaccine', 'airport']

export type StepKind =
  | 'running' | 'cut' | 'cut-open' | 'stuck'
  | 'road' | 'held-sun' | 'held-shade' | 'cold-store'
  | 'cool-room' | 'hall' | 'apron'

export type Sensor = { id: string; kind: 'air' | 'stock'; room: string; x: number; y: number; z: number; yaw: number }

export type Config = {
  cargo: CargoId
  massKg: number
  startC: number
  limitsC: [number, number]
  insulation: Insulation
  /** Truck: covered with a tarpaulin, or an insulated body with a cooling unit. */
  body: 'covered' | 'cooled'
  /** Minutes until backup power takes the load. null = no backup. */
  backupMin: number | null
  /** Minutes from a decision until it takes effect. */
  actMin: number
  tell: 'Shift operator' | 'Store manager' | 'Owner'
  sensors: Sensor[]
}

export type IncidentStep = { id: string; kind: StepKind; hours: number }
export type Incident = { id: string; name: string; steps: IncidentStep[]; outsideC: number }

export type Site = {
  id: StopId
  name: string
  place: string
  /** World position in units; see lib/twin/geo.ts. */
  lon: number
  lat: number
  /** Word used for the stock in sentences. */
  stock: string
  /** Room that the incident plays in. */
  room: string
  hasBackup: boolean
  cargos: CargoId[]
  load: { min: number; max: number; step: number; unit: string; perUnitKg: number }
  kinds: StepKind[]
  /** What the accepted action puts the cargo into. */
  remedy: StepKind
  config: Config
  incidents: Incident[]
}

/** One sensor for the air and one in the stock, at the room's own mounting points (NaN). */
const pair = (room = '1'): Sensor[] => (['air', 'stock'] as const).map((kind) => ({ id: `first-${kind}`, kind, room, x: NaN, y: NaN, z: NaN, yaw: 0 }))

const steps = (...s: [StepKind, number][]): IncidentStep[] => s.map(([kind, hours], i) => ({ id: `s${i}`, kind, hours }))
const HOT = 42 // NHB design day, dry bulb, Delhi 0.4 %
const base = { insulation: 'worn' as const, body: 'covered' as const, backupMin: null, actMin: 30, tell: 'Shift operator' as const, sensors: pair() }
const potatoes: CargoId[] = ['potato-seed', 'potato-table', 'potato-chips']

export const SITES: Record<StopId, Site> = {
  potato: {
    id: 'potato', name: 'Potato cold store', place: 'Modasa', lon: 73.2991, lat: 23.4634, stock: 'outer bags', room: '1', hasBackup: true,
    cargos: potatoes, load: { min: 500, max: 10_000, step: 100, unit: 'bags', perUnitKg: 50 },
    kinds: ['cut', 'cut-open', 'stuck', 'running'], remedy: 'running',
    config: { ...base, cargo: 'potato-chips', massKg: 500_000, startC: room1.c[room1.c.length - 1], limitsC: [7.2, 10] },
    incidents: [
      { id: 'cut', name: 'Power cut', outsideC: HOT, steps: steps(['cut', 8], ['running', 16]) },
      { id: 'open', name: 'Power cut, door open', outsideC: HOT, steps: steps(['cut-open', 8], ['running', 16]) },
      { id: 'stuck', name: 'Cooling stuck on', outsideC: HOT, steps: steps(['stuck', 72], ['running', 24]) },
      { id: 'long', name: 'Plant failure', outsideC: HOT, steps: steps(['cut', 72]) },
    ],
  },
  truck: {
    id: 'truck', name: 'Truck on the road', place: 'Modasa to Ahmedabad', lon: 72.95, lat: 23.59, stock: 'outer bags', room: '1', hasBackup: false,
    cargos: potatoes, load: { min: 1, max: 16, step: 1, unit: 't', perUnitKg: 1000 },
    kinds: ['road', 'held-sun', 'held-shade', 'cold-store'], remedy: 'cold-store',
    config: { ...base, cargo: 'potato-chips', massKg: 10_000, startC: 9, limitsC: [7.2, 10], actMin: 60 },
    incidents: [
      { id: 'sun', name: 'Held in the sun', outsideC: HOT, steps: steps(['road', 0.7], ['held-sun', 5], ['road', 1]) },
      { id: 'shade', name: 'Held in shade', outsideC: HOT, steps: steps(['road', 0.7], ['held-shade', 5], ['road', 1]) },
      { id: 'clear', name: 'Drive straight through', outsideC: HOT, steps: steps(['road', 1.7]) },
    ],
  },
  vaccine: {
    id: 'vaccine', name: 'Vaccine store', place: 'Gandhinagar', lon: 72.6369, lat: 23.2156, stock: 'stock', room: '1', hasBackup: true,
    cargos: ['vaccine-freeze-sensitive'], load: { min: 100, max: 1000, step: 50, unit: 'kg', perUnitKg: 1 },
    kinds: ['cut', 'cut-open', 'stuck', 'running'], remedy: 'running',
    config: { ...base, cargo: 'vaccine-freeze-sensitive', massKg: 300, startC: 5, limitsC: [2, 8], insulation: 'new' },
    incidents: [
      { id: 'cut', name: 'Power cut', outsideC: HOT, steps: steps(['cut', 5], ['running', 7]) },
      { id: 'open', name: 'Power cut, door open', outsideC: HOT, steps: steps(['cut-open', 5], ['running', 7]) },
      { id: 'stuck', name: 'Cooling stuck on', outsideC: HOT, steps: steps(['stuck', 8], ['running', 4]) },
    ],
  },
  airport: {
    id: 'airport', name: 'Air cargo terminal', place: 'Ahmedabad', lon: 72.6266, lat: 23.0734, stock: 'cartons', room: '3', hasBackup: false,
    cargos: ['vaccine-freeze-sensitive', ...potatoes], load: { min: 200, max: 3000, step: 100, unit: 'kg', perUnitKg: 1 },
    kinds: ['cool-room', 'hall', 'apron'], remedy: 'cool-room',
    config: { ...base, cargo: 'vaccine-freeze-sensitive', massKg: 1000, startC: 5, limitsC: [2, 8], actMin: 20, sensors: pair('3') },
    incidents: [
      { id: 'delay', name: 'Flight delayed', outsideC: HOT, steps: steps(['cool-room', 1], ['apron', 4], ['cool-room', 5]) },
      { id: 'customs', name: 'Customs hold', outsideC: HOT, steps: steps(['cool-room', 1], ['hall', 8], ['cool-room', 3]) },
      { id: 'missed', name: 'Missed connection', outsideC: HOT, steps: steps(['apron', 1], ['hall', 4], ['apron', 1], ['cool-room', 4]) },
    ],
  },
}

export const KIND: Record<StepKind, { name: string; tone: 'calm' | 'cold' | 'trouble' }> = {
  running: { name: 'Cooling on', tone: 'calm' },
  cut: { name: 'Power off', tone: 'trouble' },
  'cut-open': { name: 'Power off, door open', tone: 'trouble' },
  stuck: { name: 'Cooling stuck on', tone: 'cold' },
  road: { name: 'On the road', tone: 'calm' },
  'held-sun': { name: 'Held in the sun', tone: 'trouble' },
  'held-shade': { name: 'Held in shade', tone: 'trouble' },
  'cold-store': { name: 'In a cold store', tone: 'calm' },
  'cool-room': { name: 'Cool room', tone: 'calm' },
  hall: { name: 'Cargo hall', tone: 'trouble' },
  apron: { name: 'On the apron', tone: 'trouble' },
}

export function placeOf(id: StopId, c: Config): PlaceKind {
  if (id === 'potato') return 'chamber'
  if (id === 'vaccine') return 'cold-room'
  if (id === 'airport') return 'pallet'
  return c.body === 'covered' ? 'truck-covered' : 'truck-cooled'
}

/** Room the cargo stands in during a step. Only the airport pallet moves between rooms. */
export const roomOf = (id: StopId, kind: StepKind) => (id !== 'airport' ? SITES[id].room : kind === 'cool-room' ? '1' : kind === 'hall' ? '2' : '3')

export const middle = ([lo, hi]: [number, number]) => (lo + hi) / 2

export function engineStep(id: StopId, c: Config, kind: StepKind, hours: number, outsideC: number): Step {
  const s: Step = { hours, cooling: 'off', door: 'shut', outsideC, sun: false }
  const set = Math.min(c.limitsC[1], Math.max(c.limitsC[0], c.startC))
  switch (kind) {
    case 'running': case 'cold-store': case 'cool-room': return { ...s, cooling: 'on', setC: set }
    case 'stuck': return { ...s, cooling: 'on', setC: c.limitsC[0] - 5 }
    case 'cut-open': return { ...s, door: 'ajar' }
    case 'road': return c.body === 'cooled' && id === 'truck' ? { ...s, cooling: 'on', setC: set, sun: true } : { ...s, sun: true }
    case 'held-sun': case 'apron': return { ...s, sun: true }
    default: return s
  }
}
