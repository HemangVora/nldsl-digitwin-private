import { CARGO, CONSTANTS as C, VVM } from './constants'
import type { CargoId, Excursion, ProfileReport, TracePoint, VvmType } from './types'

const R = 8.314
const KELVIN = 273.15

/** Time-ordered readings in ms, without unreadable times, non-numbers, sensor error codes or repeated times. */
export function cleanTrace(trace: TracePoint[]) {
  const rows = trace
    .map(({ t, c }) => ({ ms: Date.parse(t), c }))
    // DS18B20-type probes report 85 °C at power-on and -127 °C when disconnected
    .filter((r) => Number.isFinite(r.ms) && typeof r.c === 'number' && Number.isFinite(r.c) && r.c > -60 && r.c < 85)
    .sort((a, b) => a.ms - b.ms)
  return rows.filter((r, i) => i === 0 || r.ms !== rows[i - 1].ms)
}

/** A step is a gap when it is over four times the usual step, and over 15 minutes. */
export function gapLimitMs(rows: { ms: number }[]) {
  const steps = rows.slice(1).map((r, i) => r.ms - rows[i].ms).sort((a, b) => a - b)
  return Math.max(15 * 60e3, 4 * (steps[Math.floor(steps.length / 2)] ?? 0))
}

function vvmRate(type: VvmType) {
  const [[t1, d1], [t2, d2]] = VVM[type]
  const ea = (R * Math.log(d2 / d1)) / (1 / (t2 + KELVIN) - 1 / (t1 + KELVIN))
  return (c: number) => Math.exp((-ea / R) * (1 / (c + KELVIN) - 1 / (t1 + KELVIN))) / d1 // share of the VVM per day
}

/** Time share of a straight line from a to b spent past `limit`, and its mean height past it. sign +1 above, -1 below. */
function past(a: number, b: number, limit: number, sign: 1 | -1) {
  const x = sign * (a - limit)
  const y = sign * (b - limit)
  if (x <= 0 && y <= 0) return { from: 0, to: 0, area: 0 }
  if (x >= 0 && y >= 0) return { from: 0, to: 1, area: (x + y) / 2 }
  const cut = x / (x - y)
  return x > 0 ? { from: 0, to: cut, area: (x * cut) / 2 } : { from: cut, to: 1, area: (y * (1 - cut)) / 2 }
}

export function applyProfile(trace: TracePoint[], cargo: CargoId, options: { vvm?: VvmType } = {}): ProfileReport {
  const { bandC: [lo, hi], freezeC, respires } = CARGO[cargo]
  const rows = cleanTrace(trace)
  const vvmType = respires ? null : (options.vvm ?? 'VVM7')
  const report: ProfileReport = {
    minutesOutside: 0, excursions: [], degreeDaysAboveBand: 0, freezeEvents: 0, mktC: null, vvmSpentPct: null, vvmType,
    hoursMissing: 0, hoursCovered: 0, advice: 'No data. A temperature trace with times is needed.',
  }
  if (!rows.length) return report

  const gap = gapLimitMs(rows)
  const rate = vvmType && vvmRate(vvmType)
  const mktTerm = (c: number) => Math.exp(-C.mktEa.value / R / (c + KELVIN))
  let mktSum = 0
  let vvmSum = 0
  type Open = { start: number; end: number; minC: number; maxC: number; kind: 'warm' | 'cold' }
  let open = null as Open | null
  const close = () => {
    if (open) report.excursions.push({ ...open, start: new Date(open.start).toISOString(), end: new Date(open.end).toISOString() } satisfies Excursion)
    open = null
  }
  const touch = (ms: number, c: number) => {
    const kind = c > hi ? 'warm' : c < lo ? 'cold' : null
    if (!kind) return
    if (open && open.kind !== kind) close()
    open ??= { start: ms, end: ms, minC: c, maxC: c, kind }
    open.end = Math.max(open.end, ms)
    open.minC = Math.min(open.minC, c)
    open.maxC = Math.max(open.maxC, c)
  }

  let frozen = rows[0].c <= freezeC.value
  if (frozen) report.freezeEvents++
  touch(rows[0].ms, rows[0].c)
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1]
    const b = rows[i]
    const ms = b.ms - a.ms
    if (b.c <= freezeC.value && !frozen) report.freezeEvents++
    frozen = b.c <= freezeC.value
    if (ms > gap) {
      close()
      report.hoursMissing += ms / 3600e3
      touch(b.ms, b.c)
      continue
    }
    const days = ms / 86400e3
    report.hoursCovered += days * 24
    const warm = past(a.c, b.c, hi, 1)
    const cold = past(a.c, b.c, lo, -1)
    report.degreeDaysAboveBand += warm.area * days
    report.minutesOutside += (warm.to - warm.from + cold.to - cold.from) * (ms / 60e3)
    // close at the crossing on the way in, open at the crossing on the way out
    const leaving = a.c > hi ? warm : a.c < lo ? cold : null
    const entering = b.c > hi ? warm : b.c < lo ? cold : null
    if (leaving && leaving.to < 1) {
      const current = open as Open | null // closures also assign it, so tsc cannot narrow it here
      if (current) current.end = a.ms + leaving.to * ms
      close()
    }
    if (entering && entering.from > 0) touch(a.ms + entering.from * ms, b.c)
    touch(b.ms, b.c)
    mktSum += ((mktTerm(a.c) + mktTerm(b.c)) / 2) * days
    if (rate) vvmSum += ((rate(a.c) + rate(b.c)) / 2) * days
  }
  close()

  if (!respires && report.hoursCovered > 0) {
    report.mktC = C.mktEa.value / R / -Math.log(mktSum / (report.hoursCovered / 24)) - KELVIN
    report.vvmSpentPct = 100 * vvmSum
  }
  report.advice = advise(report, cargo, options.vvm !== undefined)
  return report
}

function advise(r: ProfileReport, cargo: CargoId, vvmKnown: boolean): string {
  const { bandC: [lo, hi], respires } = CARGO[cargo]
  const warm = r.excursions.some((e) => e.kind === 'warm')
  const cold = r.excursions.some((e) => e.kind === 'cold')
  const parts: string[] = []
  if (r.freezeEvents)
    parts.push(
      respires
        ? 'The recorded temperature reached the freezing point of potato. Cut and inspect a sample from that spot under your approved procedure.'
        : 'The recorded temperature reached the freezing point. Hold this stock apart and follow your approved procedure, such as a shake test where it applies. A VVM and MKT do not show freezing.',
    )
  if (warm)
    parts.push(
      respires
        ? `The recorded temperature went above ${hi} °C. Measure pulp temperature in the outer bags and check a sample for sprouting.`
        : `The recorded temperature went above ${hi} °C. Hold the stock apart, read the VVM on the vials and report it under your approved procedure.`,
    )
  if (cold && !r.freezeEvents)
    parts.push(
      respires
        ? `The recorded temperature went below ${lo} °C. Measure pulp temperature${cargo === 'potato-chips' ? ' and test a sample for sugar or fry colour before dispatch' : ' and check a sample for chilling'}.`
        : `The recorded temperature went below ${lo} °C but did not reach the freezing point. Move stock away from the cold spot and report it under your approved procedure.`,
    )
  if (!parts.length) parts.push(`The recorded temperature stayed within ${lo} to ${hi} °C while readings were present. This describes the record, not the product.`)
  if (r.vvmSpentPct !== null && !vvmKnown) parts.push('VVM use assumes type VVM7. Check the type on the label.')
  if (r.hoursMissing) parts.push(`No data for ${r.hoursMissing.toFixed(1)} h of this period.`)
  return parts.join(' ')
}
