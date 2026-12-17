export type CargoId = 'potato-seed' | 'potato-table' | 'potato-chips' | 'vaccine-freeze-sensitive'

/** assumed = no source opened; must be fitted or measured on site. range = the low and high values the engine runs. */
export type Constant = { value: number; unit: string; source: string; assumed: boolean; range?: [number, number] }

export type CargoProfile = {
  name: string
  bandC: [number, number]
  /** At or below this the engine counts a freeze event. */
  freezeC: Constant
  cpJkgK: Constant
  respires: boolean
  rule: string
  sources: string[]
}

export type Insulation = 'new' | 'worn' | 'poor'
export type OutsideC = number | ((h: number) => number)

export type OutageInput = {
  cargo: CargoId
  massKg: number
  airStartC: number
  cargoStartC: number
  outsideC: OutsideC
  outageHours: number
  horizonHours: number
  insulation: Insulation
  airChangesPerDay: number
  /** Spare cooling above the holding load once refrigeration is back, kW. */
  recoveryKw?: number
}

export type Exposure = { degreeDays: number; minutesOutside: number; freezeEvents: number; since: string | null }

export type VehicleHoldInput = {
  cargo: CargoId
  massKg: number
  cargoStartC: number
  outsideC: OutsideC
  holdHours: number
  horizonHours: number
  body: 'reefer-off' | 'tarpaulin'
  exposure: Exposure
}

export type Spread = { earliest: number | null; central: number | null; latest: number | null }
/** warm / cold = estimated stock leaves the band; freeze = it reaches the freezing point. */
export type HeatEvent = { kind: 'warm' | 'cold' | 'freeze'; hours: Spread }

export type SimResult = {
  /** Hours from the start of the outage or hold. */
  t: number[]
  air: number[]
  cargoMean: number[]
  /** Outer bags: the layer that meets the air first. Equal to cargoMean for vaccine (no outer layer modelled). */
  cargoOuter: number[]
  /** Lowest and highest cargoOuter over every run of the constants' stated ranges. */
  low: number[]
  high: number[]
  bandExitHours: Spread
  /** When the room or box air leaves the band, i.e. when an alarm set at the band limit would sound. */
  airAlarmHours: number | null
  events: HeatEvent[]
  constants: Record<string, Constant>
  notes: string[]
}

export type VehicleHoldResult = SimResult & { exposure: Exposure }

export type TracePoint = { t: string; c: number }
export type Excursion = { start: string; end: string; minC: number; maxC: number; kind: 'warm' | 'cold' }
export type VvmType = 'VVM2' | 'VVM7' | 'VVM14' | 'VVM30'

export type ProfileReport = {
  minutesOutside: number
  excursions: Excursion[]
  degreeDaysAboveBand: number
  freezeEvents: number
  mktC: number | null
  vvmSpentPct: number | null
  /** The VVM type used for vvmSpentPct. Assumed unless the caller passed it from the label. */
  vvmType: VvmType | null
  /** Time between readings that is too long to judge. It is not counted as inside or outside the band. */
  hoursMissing: number
  hoursCovered: number
  advice: string
}

export type AirFit =
  | { tauHours: number; holdC: number; rmse2h: number; persistence2h: number; n: number }
  | { insufficient: string }

export type Recommendation = { level: 'ok' | 'watch' | 'act'; step: string; startWithinHours: number | null; reason: string }

/** What holds the cargo. A covered truck and a pallet have no plant of their own. */
export type PlaceKind = 'chamber' | 'cold-room' | 'truck-cooled' | 'truck-covered' | 'pallet'

/** One stretch of an incident. Steps run one after another and everything carries over. */
export type Step = {
  hours: number
  /** on: the air around the cargo is driven to setC. For a covered truck or pallet this means it stands in a cold room. */
  cooling: 'on' | 'off'
  /** Air target while cooling is on. Below the limits it is a plant that is stuck on. Default: startC held inside the limits. */
  setC?: number
  door: 'shut' | 'ajar'
  /** Air outside the store, truck or pallet. */
  outsideC: number
  /** Full sun on the truck or pallet. Ignored for buildings. */
  sun: boolean
}

export type StepsInput = {
  cargo: CargoId
  place: PlaceKind
  massKg: number
  startC: number
  /** The admin's limits. They may be tighter or wider than the cargo's default band. */
  limitsC: [number, number]
  insulation: Insulation
  steps: Step[]
}

export type StepsResult = SimResult & {
  stepAt: { from: number; to: number }[]
  exposure: Exposure
}
