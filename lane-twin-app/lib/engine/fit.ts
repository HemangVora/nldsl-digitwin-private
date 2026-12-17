import { cleanTrace, gapLimitMs } from './profile'
import type { AirFit, TracePoint } from './types'

const AHEAD_H = 2
const MIN_TRAIN_H = 24
const MIN_TEST_H = 12
const MIN_SPREAD_C = 0.3
const MIN_GAIN = 0.95 // the fit must cut the "nothing changes" error by at least 5 %
const TAU_RANGE: [number, number] = [0.25, 500]

type Pair = { x: number; y: number; h: number }

/** Readings about two hours apart with no gap between them. */
function pairs(rows: { ms: number; c: number }[], gap: number): Pair[] {
  const out: Pair[] = []
  const segment: number[] = [0]
  for (let i = 1; i < rows.length; i++) segment[i] = segment[i - 1] + (rows[i].ms - rows[i - 1].ms > gap ? 1 : 0)
  let j = 0
  for (let i = 0; i < rows.length; i++) {
    const target = rows[i].ms + AHEAD_H * 3600e3
    while (j < rows.length && rows[j].ms < target) j++
    let best = j
    if (j === rows.length || (j > 0 && target - rows[j - 1].ms < rows[j].ms - target)) best = j - 1
    const h = (rows[best].ms - rows[i].ms) / 3600e3
    if (segment[best] === segment[i] && Math.abs(h - AHEAD_H) <= 0.25) out.push({ x: rows[i].c, y: rows[best].c, h })
  }
  return out
}

const coveredHours = (rows: { ms: number }[], gap: number) =>
  rows.slice(1).reduce((s, r, i) => s + (r.ms - rows[i].ms <= gap ? r.ms - rows[i].ms : 0), 0) / 3600e3

function holdFor(tau: number, ps: Pair[]) {
  let num = 0
  let den = 0
  for (const { x, y, h } of ps) {
    const e = Math.exp(-h / tau)
    num += (1 - e) * (y - x * e)
    den += (1 - e) ** 2
  }
  return num / den
}

const rmse = (ps: Pair[], predict: (p: Pair) => number) => Math.sqrt(ps.reduce((s, p) => s + (p.y - predict(p)) ** 2, 0) / ps.length)
const model = (tau: number, hold: number) => (p: Pair) => hold + (p.x - hold) * Math.exp(-p.h / tau)

/** Grid then ternary search over log time constant. null when the best value sits on the edge of the search range. */
function fitTau(ps: Pair[]) {
  const loss = (logTau: number) => {
    const tau = Math.exp(logTau)
    return rmse(ps, model(tau, holdFor(tau, ps)))
  }
  const [a, b] = TAU_RANGE.map(Math.log)
  const STEPS = 40
  let best = 0
  let bestLoss = Infinity
  for (let i = 0; i <= STEPS; i++) {
    const l = loss(a + ((b - a) * i) / STEPS)
    if (l < bestLoss) [best, bestLoss] = [i, l]
  }
  if (best === 0 || best === STEPS) return null
  let lo = a + ((b - a) * (best - 1)) / STEPS
  let hi = a + ((b - a) * (best + 1)) / STEPS
  for (let i = 0; i < 25; i++) {
    const m1 = lo + (hi - lo) / 3
    const m2 = hi - (hi - lo) / 3
    if (loss(m1) < loss(m2)) hi = m2
    else lo = m1
  }
  const tau = Math.exp((lo + hi) / 2)
  return { tau, hold: holdFor(tau, ps) }
}

/**
 * First-order air response, fitted on the first 70 % of readings by its two-hour-ahead error and scored on the last 30 %
 * against "nothing changes". `n` = withheld checks; neighbouring checks overlap, so they are not independent.
 */
export function fitAirResponse(trace: TracePoint[]): AirFit {
  const rows = cleanTrace(trace)
  if (rows.length < 2) return { insufficient: 'No data. An air temperature series with times is needed.' }
  const gap = gapLimitMs(rows)
  const cut = Math.floor(rows.length * 0.7)
  const train = rows.slice(0, cut)
  const test = rows.slice(cut)
  const trainPairs = pairs(train, gap)
  const testPairs = pairs(test, gap)

  const trainH = coveredHours(train, gap)
  const testH = coveredHours(test, gap)
  if (trainH < MIN_TRAIN_H || testH < MIN_TEST_H)
    return { insufficient: `Too few hours of readings: ${trainH.toFixed(1)} h to fit and ${testH.toFixed(1)} h withheld. At least ${MIN_TRAIN_H} h and ${MIN_TEST_H} h are needed.` }
  if (trainPairs.length < 30 || testPairs.length < 12)
    return { insufficient: `Too few readings 2 h apart without a gap: ${trainPairs.length} to fit and ${testPairs.length} withheld. Send readings at least every 15 minutes.` }

  const sorted = train.map((r) => r.c).sort((a, b) => a - b)
  const q = (f: number) => sorted[Math.floor(f * (sorted.length - 1))]
  const spreadC = q(0.98) - q(0.02)
  if (spreadC < MIN_SPREAD_C)
    return { insufficient: `The air temperature barely moves (${spreadC.toFixed(2)} C), so its response cannot be learned.` }

  // Door openings and defrosts fall inside some pairs and would shorten the time constant, so pairs that the
  // fit misses by more than three robust deviations are left out of the next fit. Scoring keeps every pair.
  let used = trainPairs
  let found = fitTau(used)
  for (let i = 0; i < 4 && found; i++) {
    const miss = trainPairs.map((p) => Math.abs(p.y - model(found!.tau, found!.hold)(p)))
    const limit = 3 * 1.4826 * [...miss].sort((x, y) => x - y)[Math.floor(miss.length / 2)]
    const kept = trainPairs.filter((_, k) => miss[k] <= limit)
    if (kept.length < trainPairs.length / 2 || kept.length === used.length) break
    used = kept
    found = fitTau(used)
  }
  if (!found) return { insufficient: 'No time constant can be found: the series does not settle toward a holding temperature.' }
  const { tau: tauHours, hold: holdC } = found

  if (tauHours > trainH / 2)
    return { insufficient: `The fitted time constant (${tauHours.toFixed(0)} h) is too long for ${trainH.toFixed(0)} h of readings.` }
  if (holdC < sorted[0] - 1 || holdC > sorted[sorted.length - 1] + 1)
    return { insufficient: `The fitted holding temperature (${holdC.toFixed(1)} C) is outside anything recorded.` }

  const rmse2h = rmse(testPairs, model(tauHours, holdC))
  const persistence2h = rmse(testPairs, (p) => p.x)
  if (!(rmse2h < MIN_GAIN * persistence2h))
    return { insufficient: `On withheld readings the fit (${rmse2h.toFixed(2)} C) does not clearly beat "nothing changes" (${persistence2h.toFixed(2)} C).` }
  return { tauHours, holdC, rmse2h, persistence2h, n: testPairs.length }
}
