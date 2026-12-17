import { CONSTANTS as C } from './constants'

const B_RESP = Math.log(C.respiration15C.value / C.respiration3C.value) / 12

/** W/kg, exponential through the two NHB points. */
export const respiration = (t: number, factor: number) => factor * C.respiration3C.value * Math.exp(B_RESP * (t - 3))

const pSat = (t: number) => 611.2 * Math.exp((17.62 * t) / (243.12 + t)) // Pa, Magnus
const enthalpy = (t: number, w: number) => 1.006 * t + w * (2501 + 1.86 * t) // kJ/kg dry air
const ROOM_RH = 0.9

function outsideEnthalpy(t: number) {
  const wet = Math.min(C.wetBulb.value, t)
  const ws = (0.622 * pSat(wet)) / (101325 - pSat(wet))
  const w = ((2501 - 2.326 * wet) * ws - 1.006 * (t - wet)) / (2501 + 1.86 * t - 4.186 * wet)
  return enthalpy(t, Math.max(0, w))
}

/** The body around the cargo and the cargo itself. Built in cases.ts. */
export type HeatCase = {
  massKg: number
  cp: number
  /** Stock face that meets the air, m2. */
  area: number
  /** Stock depth behind that face, m, cut into `cells` layers; the first `outerCells` are the outer bags. */
  depth: number
  cells: number
  outerCells: number
  kEff: number
  hOff: number
  /** Air to stock with cooling and fans on: through the exposed face, or W/K over every layer when air is blown through the stack. */
  hOn: number
  throughStack: number | null
  /** Wall gain, W/K. null = no enclosure: the stock faces the driving temperature directly (tarpaulin). */
  ua: number | null
  airHeatCap: number
  /** Outside air leaking in, kg/s x 1000 (W per kJ/kg). */
  leak: number
  resp: number
  solar: number
  /** Cooling above the holding load after the outage, W. null = no refrigeration at all. */
  spareW: number | null
}

export type HeatStep = {
  to: number
  outsideC: number
  target: number | null
  leakFactor: number
  sun: boolean
}

export type HeatPlan = {
  airStart: number
  cargoStart: number
  horizon: number
} & ({ steps: HeatStep[] } | {
  outdoor: (h: number) => number
  offHours: number
  setC?: number
})

export type HeatRun = HeatCase & HeatPlan & {
  outStep: number
  band: [number, number]
  freezeC: number
}

export type HeatOut = {
  t: number[]
  air: number[]
  mean: number[]
  outer: number[]
  exitHours: number | null
  exitKind: 'warm' | 'cold' | null
  warm: number | null
  cold: number | null
  exitInCore: boolean
  freezeHours: number | null
  airAlarmHours: number | null
  minutesOutside: number
  degreeDays: number
  freezeEvents: number
}

const FINE_S = 30
const COARSE_S = 300

/**
 * Air node + stock cut into layers, solved implicitly (backward Euler, tridiagonal).
 * With one layer it is heat_check.py's two-node chamber; with 48 layers and no enclosure it is its slab().
 */
export function solve(p: HeatRun): HeatOut {
  const n = p.cells
  const [lo, hi] = p.band
  const cell = (p.massKg * p.cp) / n
  const link = n > 1 ? (p.kEff * p.area * n) / p.depth : 0
  const face = (h: number) => p.area / (1 / h + (n > 1 ? p.depth / n / 2 / p.kEff : 0))
  const contact = (g: number) => Float64Array.from({ length: n }, (_, i) => (i === 0 ? g : 0))
  const gOff = contact(face(p.hOff))
  const gOn = p.throughStack === null ? contact(face(p.hOn)) : new Float64Array(n).fill(p.throughStack / n)
  const plan = 'steps' in p ? p.steps : null
  const outdoorAt = 'outdoor' in p ? p.outdoor : null
  const offHours = 'offHours' in p ? p.offHours : 0
  let target = 'setC' in p ? p.setC ?? p.airStart : p.airStart
  let leak = p.leak
  let solar = p.solar
  let current = plan?.[0]

  const u = new Float64Array(n).fill(p.cargoStart)
  const base = new Float64Array(n)
  const gain = new Float64Array(n)
  const sweep = new Float64Array(n)
  const exposedAir = (s: HeatStep) => s.target ?? s.outsideC + (s.sun ? p.solar : 0)
  let air = p.ua !== null ? p.airStart : current ? exposedAir(current) : outdoorAt!(0) + solar
  let mean = p.cargoStart
  let outer = p.cargoStart
  let core = p.cargoStart

  const out: HeatOut = {
    t: [0], air: [air], mean: [mean], outer: [outer], exitHours: null, exitKind: null, exitInCore: false,
    warm: null, cold: null, freezeHours: null, airAlarmHours: air > hi || air < lo ? 0 : null, minutesOutside: 0, degreeDays: 0, freezeEvents: 0,
  }
  if (outer > hi || outer < lo) {
    out.exitHours = 0
    out.exitKind = outer > hi ? 'warm' : 'cold'
    out[out.exitKind] = 0
  }
  let frozen = outer <= p.freezeC
  if (frozen) {
    out.freezeHours = 0
    out.freezeEvents = 1
  }

  /** Tridiagonal solve for the stock after dt as a straight line in the new air temperature: u = base + gain * air. */
  const stock = (dt: number, g: Float64Array, heat: number, slope: number) => {
    const c = cell / dt
    for (let i = 0; i < n; i++) {
      const links = (i > 0 ? link : 0) + (i < n - 1 ? link : 0)
      const b = c + links + g[i] - (i > 0 ? link * sweep[i - 1] : 0)
      sweep[i] = link / b
      base[i] = (c * u[i] + heat + slope * (u[i] - mean) + (i > 0 ? link * base[i - 1] : 0)) / b
      gain[i] = (g[i] + (i > 0 ? link * gain[i - 1] : 0)) / b
    }
    for (let i = n - 2; i >= 0; i--) {
      base[i] += sweep[i] * base[i + 1]
      gain[i] += sweep[i] * gain[i + 1]
    }
  }

  const step = (t0: number, dt: number) => {
    const outdoor = current ? current.outsideC : outdoorAt!(t0 + dt / 3600)
    const env = outdoor + solar
    const off = current ? current.target === null : t0 < offHours - 1e-9
    const g = off ? gOff : gOn
    const respW = p.resp ? respiration(mean, p.resp) * p.massKg : 0
    const heat = respW / n
    const slope = heat * B_RESP
    let a = current && p.ua === null ? air : env
    stock(dt, g, heat, slope)
    if (p.ua !== null) {
      let q0 = 0
      let dq = 0
      if (leak) {
        const k = (0.622 * ROOM_RH) / 101325
        const w = k * pSat(air)
        const dw = (w * 17.62 * 243.12) / (243.12 + air) ** 2
        q0 = leak * (outsideEnthalpy(outdoor) - enthalpy(air, w))
        dq = leak * (1.006 + 1.86 * w + dw * (2501 + 1.86 * air))
      }
      const ca = p.airHeatCap / dt
      let diag = ca + p.ua + dq
      let rhs = ca * air + p.ua * env + q0 + dq * air
      for (let i = 0; i < n; i++) {
        diag += g[i] * (1 - gain[i])
        rhs += g[i] * base[i]
      }
      a = rhs / diag
      if (!off && p.spareW !== null) {
        const load = p.ua * (env - air) + q0
        if (a > target) {
          const cooling = Math.max(0, load) + respW + p.spareW
          a = Math.max(target, (rhs - cooling) / diag)
        } else if (current && a < target) {
          const heating = Math.max(0, -load) + p.spareW
          a = Math.min(target, (rhs + heating) / diag)
        }
      }
    }
    for (let i = 0; i < n; i++) u[i] = base[i] + gain[i] * a

    let outerSum = 0
    let sum = 0
    for (let i = 0; i < n; i++) {
      sum += u[i]
      if (i < p.outerCells) outerSum += u[i]
    }
    const was = { air, outer, core }
    air = a
    mean = sum / n
    outer = outerSum / p.outerCells
    core = n > p.outerCells ? (sum - outerSum) / (n - p.outerCells) : outer

    const cross = (from: number, to: number, limit: number) =>
      t0 + (to === from ? 0 : Math.min(1, Math.max(0, (limit - from) / (to - from)))) * (dt / 3600)
    if (out.airAlarmHours === null && (air > hi || air < lo)) out.airAlarmHours = cross(was.air, air, air > hi ? hi : lo)
    const warm = Math.max(outer, core)
    const cold = Math.min(outer, core)
    if (warm > hi || cold < lo) {
      out.minutesOutside += dt / 60
      out.degreeDays += (Math.max(0, warm - hi) * dt) / 86400
      if (warm > hi) out.warm ??= core > outer ? cross(was.core, core, hi) : cross(was.outer, outer, hi)
      if (cold < lo) out.cold ??= core < outer ? cross(was.core, core, lo) : cross(was.outer, outer, lo)
      if (out.exitHours === null) {
        out.exitKind = warm > hi ? 'warm' : 'cold'
        out.exitInCore = out.exitKind === 'warm' ? core > outer : core < outer
        out.exitHours = out[out.exitKind]
      }
    }
    if (cold <= p.freezeC && !frozen) {
      out.freezeEvents++
      out.freezeHours ??= cross(Math.min(was.outer, was.core), cold, p.freezeC)
    }
    frozen = cold <= p.freezeC
  }

  const advance = (from: number, to: number, sinceSwitch: number) => {
    const span = (to - from) * 3600
    const steps = Math.max(1, Math.ceil(span / (sinceSwitch < 1 ? FINE_S : COARSE_S) - 1e-9))
    for (let k = 0; k < steps; k++) step(from + (k * span) / steps / 3600, span / steps)
  }
  const sample = (h: number) => {
    out.t.push(h)
    out.air.push(air)
    out.mean.push(mean)
    out.outer.push(outer)
  }
  const points = Math.max(1, Math.round(p.horizon / p.outStep))
  if (plan) {
    const count = Math.min(points, 260 - plan.length)
    let from = 0, switched = 0, i = 1
    for (const s of plan) {
      if (current && (s.target !== current.target || s.sun !== current.sun || s.outsideC !== current.outsideC || s.leakFactor !== current.leakFactor))
        switched = from
      current = s
      target = s.target ?? p.airStart
      solar = s.sun ? p.solar : 0
      leak = p.leak * s.leakFactor
      if (p.ua === null) {
        air = exposedAir(s)
        out.air[out.air.length - 1] = air
        if (air > hi || air < lo) out.airAlarmHours ??= from
      }
      while (i < count && (i * p.horizon) / count <= s.to + 1e-10) {
        const h = (i++ * p.horizon) / count
        if (h >= s.to - 1e-10 || h <= from) continue
        advance(from, h, from - switched)
        sample(h)
        from = h
      }
      advance(from, s.to, from - switched)
      sample(s.to)
      from = s.to
    }
  } else {
    for (let i = 0; i < points; i++) {
      const from = (i * p.horizon) / points
      const to = ((i + 1) * p.horizon) / points
      if (offHours > from && offHours < to) {
        advance(from, offHours, from)
        advance(offHours, to, 0)
      } else advance(from, to, from < offHours ? from : from - offHours)
      sample(to)
    }
  }
  return out
}
