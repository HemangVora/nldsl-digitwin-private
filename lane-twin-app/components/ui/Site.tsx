'use client'
import { CARGO } from '@/lib/engine'
import { duration, nextStep, temp } from '@/lib/twin/copy'
import { alarms, at, nowAt, plans, type Level, type Now } from '@/lib/twin/derive'
import { KIND, SITES, type StopId } from '@/lib/twin/sites'
import { act, set, setWalk, undo, useTwin, type State } from '@/lib/twin/store'
import { scrubTo } from './control'
import { outside } from './geometry'
import { Mark } from './parts'

export function SiteHead({ id }: { id: StopId }) {
  return (
    <header className="site-head">
      <h1>{SITES[id].name}</h1>
      <p>{SITES[id].place}, example site</p>
      <div>
        {id !== 'truck' && <button className="plain" onClick={() => setWalk(true)}>Walk inside</button>}
        <button id="open-setup" className="plain" onClick={() => set({ setup: true })}>Set up</button>
      </div>
    </header>
  )
}

/** The one figure an admin needs at this hour, and what it counts. */
function readout(s: State, id: StopId, n: Now): { level: Level; figure: string; line: string } {
  const { plan } = plans(s, id), r = plan.result, limits = s.config[id].limitsC, [lo, hi] = limits
  const { stock } = SITES[id], one = stock === 'stock'
  if (n.left !== null) {
    const exit = r.bandExitHours.central
    const cold = r.events.find((e) => e.kind !== 'freeze' && e.hours.central === exit)?.kind === 'cold'
    return { level: n.level, figure: n.left * 60 < 1 ? '< 1 min' : duration(n.left), line: `until the ${stock} ${cold ? (one ? 'drops below' : 'drop below') : one ? 'passes' : 'pass'} ${cold ? lo : hi} °C` }
  }
  const { since, total } = outside(r.t, r.cargoOuter, limits, Math.min(s.hour, plan.end))
  if (n.out) {
    const side = n.stockC > hi ? `over ${hi} °C` : `under ${lo} °C`
    return { level: 'act', figure: temp(n.stockC), line: `${stock}, ${side} ${since ? `for ${duration(Math.min(s.hour, plan.end) - since)}` : 'from the start'}` }
  }
  if (n.heat.core > 1) return { level: 'act', figure: 'Past limit', line: `in the inner stock, not yet in the ${stock}` }
  if (total > 0) return { level: n.level, figure: 'In range', line: `again, after ${duration(total)} outside the limits` }
  const { earliest } = r.bandExitHours
  return { level: n.level, figure: 'In range', line: earliest === null ? 'through this whole incident' : `by the central estimate, at the earliest out at ${duration(earliest)}` }
}

function alarmLine(s: State, id: StopId) {
  const a = alarms(s, id)
  if (!a.watched) return s.config[id].sensors.length ? 'No sensor in the affected room, so no alarm' : 'No sensor here, so no alarm'
  if (a.air !== null && a.stock !== null) return `Air alarm ${duration(a.air)}, probe ${duration(a.stock)}`
  if (a.air !== null) return `Air alarm ${duration(a.air)}`
  return a.stock !== null ? `Probe alarm ${duration(a.stock)}` : 'No alarm in this incident'
}

const outAt = (h: number) => (h * 60 < 1 ? 'Out from the start' : `Out at ${duration(h)}`)

/** What the action changed, in one line. */
function compare(s: State, id: StopId) {
  const { plan, without } = plans(s, id), a = plan.result.bandExitHours.central, b = without.result.bandExitHours.central
  if (a === null) return b === null ? 'Stays in range either way' : `Stays in range. Without it: ${outAt(b).toLowerCase()}`
  if (b === null) return `${outAt(a)}. Without it: stays in range`
  if (Math.abs(a - b) > 1 / 60) return `${outAt(a)}. Without it: ${duration(b)}`
  const limits = s.config[id].limitsC
  const [x, y] = [plan, without].map((p) => outside(p.result.t, p.result.cargoOuter, limits, p.end).total)
  return Math.abs(x - y) > 1 / 60 ? `Outside the limits for ${duration(x)}. Without it: ${duration(y)}` : `${outAt(a)} either way`
}

function Step({ s, id, n }: { s: State; id: StopId; n: Now }) {
  const { plan, without } = plans(s, id), action = s.action[id], c = s.config[id]
  const vaccine = c.cargo === 'vaccine-freeze-sensitive'
  if (action) {
    // Worded for the hour of the decision, not for what is happening now.
    const leg = without.legs.find((l) => action.hour < l.to) ?? n.leg
    return (
      <div className="step">
        <p role="status"><strong>{nextStep({ ...n, leg }, vaccine).done}</strong> at {action.hour.toFixed(1)} h <button className="link" onClick={() => undo(id)}>Undo</button></p>
        <p>{compare(s, id)}</p>
      </div>
    )
  }
  if (plan.result.bandExitHours.central === null) return null
  // Once the trouble is over there is nothing left to decide.
  if (id !== 'truck' && !plan.legs.some((l) => l.to > s.hour && KIND[l.kind].tone !== 'calm')) return null
  const next = nextStep(n, vaccine), late = s.hour + c.actMin / 60 >= plan.end
  return (
    <div className="step">
      <p><strong>{next.title}</strong></p>
      {late
        ? <button className="plain" onClick={() => scrubTo(0)}>Go back to the start</button>
        : <button className="primary" onClick={() => act(id, next.title)}>{next.button}</button>}
    </div>
  )
}

/** The simulated temperatures at this hour, and what the whole incident adds up to. */
function Readings({ s, id, n }: { s: State; id: StopId; n: Now }) {
  const { plan } = plans(s, id), r = plan.result, { degreeDays, minutesOutside, freezeEvents } = r.exposure
  // The model has an inner and an outer layer only for potatoes.
  const layers = CARGO[s.config[id].cargo].respires
  const cells = [
    ['Stock air', n.airC],
    ...(layers ? [['Outer stock', n.stockC], ['Inner stock', at(r.t, r.cargoMean, Math.min(s.hour, plan.end))]] as const : [['Stock', n.stockC]] as const),
    ['Outside', s.incident[id].outsideC],
  ] as const
  const sum = minutesOutside < 1 ? 'no time outside the limits' : [
    `${duration(minutesOutside / 60)} out`, ...(degreeDays >= 0.01 ? [`${degreeDays.toFixed(2)} degree-days`] : []), ...(freezeEvents > 0 ? ['reaches freezing'] : []),
  ].join(', ')
  return (
    <>
      <dl className="readings">{cells.map(([name, c]) => <div key={name}><dt>{name}</dt><dd>{temp(c)}</dd></div>)}</dl>
      <p className="exposure">Whole incident: {sum}</p>
    </>
  )
}

export function Answer({ id }: { id: StopId }) {
  const s = useTwin((x) => x), n = nowAt(s, id), { level, figure, line } = readout(s, id, n)
  return (
    <section className="answer" data-tour="answer" aria-label="Forecast">
      <p className="figure" data-level={level}><Mark level={level} /><b data-word={figure === 'In range' || figure === 'Past limit' || undefined}>{figure}</b></p>
      <p className="line">{line}</p>
      <Readings s={s} id={id} n={n} />
      <div className="alarm"><p>{alarmLine(s, id)}</p><button className="link" aria-expanded={s.why} onClick={() => set({ why: !s.why, about: false })}>Why</button></div>
      <Step s={s} id={id} n={n} />
    </section>
  )
}
