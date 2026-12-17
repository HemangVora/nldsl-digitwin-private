'use client'
import { memo, useMemo } from 'react'
import { togglePlay } from '@/lib/twin/clock'
import { alarms, LANE_HOURS, plans, type Plan } from '@/lib/twin/derive'
import { KIND, SITES, STOPS, type StopId } from '@/lib/twin/sites'
import { goTo, useTwin } from '@/lib/twin/store'
import { scrubTo } from './control'
import { stretches } from './data/zones'
import { Mark } from './parts'

const part = (h: number) => `${(Math.min(h, LANE_HOURS) / LANE_HOURS) * 100}%`
const span = (from: number, to: number) => ({ left: part(from), width: `${((Math.min(to, LANE_HOURS) - from) / LANE_HOURS) * 100}%` })
/** Blocks shorter than this have no room for their name. */
const NAMED = 1
const TICKS = [0, 2, 4, 6, 8, 10, 12]

/** Steps of one incident, with a bar under the hours its stock is near or past a limit, and its alarms. */
const Row = memo(function Row({ plan, limits, air, stock }: { plan: Plan; limits: [number, number]; air: number | null; stock: number | null }) {
  const bars = useMemo(() => stretches(plan.result.t, plan.result.cargoOuter, limits).filter((x) => x.zone !== 'in' && x.from < LANE_HOURS), [plan, limits])
  return (
    <div className="lane-row" data-early={(air !== null && air < 0.5) || undefined}>
      {plan.legs.filter((l) => l.from < LANE_HOURS).map((l) => (
        <span key={l.from} className="block" data-tone={KIND[l.kind].tone} data-by={l.by} style={span(l.from, l.to)}>{Math.min(l.to, LANE_HOURS) - l.from >= NAMED ? l.name : ''}</span>
      ))}
      {bars.map((x) => <span key={x.from} className="zone" data-zone={x.zone} style={span(x.from, x.to)} />)}
      {([[air, 'watch', 'Air alarm'], [stock, 'act', 'Probe alarm']] as const).map(([h, level, word]) => h !== null && h <= LANE_HOURS && <span key={word} className="lane-alarm" style={{ left: part(h) }}><Mark level={level} word={word} /></span>)}
    </div>
  )
})

function Line({ id }: { id: StopId }) {
  const s = useTwin((x) => x), { plan } = plans(s, id), a = alarms(s, id)
  return <Row plan={plan} limits={s.config[id].limitsC} air={a.air} stock={a.stock} />
}

/** One clock for every incident. */
export default function LaneTimeline() {
  const hour = useTwin((s) => Math.min(s.hour, LANE_HOURS)), playing = useTwin((s) => s.playing)
  return (
    <section className="lane-time" aria-label="Incidents over 12 hours">
      <div className="lane-run">
        <button className="primary" onClick={togglePlay}>{playing ? 'Pause' : hour >= LANE_HOURS ? 'Run again' : hour > 0 ? 'Continue' : 'Run all incidents'}</button>
        <p><output aria-live="off" aria-label="Hour">{hour.toFixed(1)} h</output><small>of {LANE_HOURS} h, simulated</small></p>
        <ul className="legend"><li><Mark level="watch" />Air alarm</li><li><Mark level="act" />Probe alarm</li><li><span className="key" data-zone="near" />Near a limit</li><li><span className="key" data-zone="past" />Past it</li></ul>
      </div>
      <ul className="lane-names">{STOPS.map((id) => <li key={id}><button onClick={() => goTo(id)}>{SITES[id].name}</button></li>)}</ul>
      <div className="lane-plot">
        <div className="ticks" aria-hidden>{TICKS.map((h) => <span key={h} style={{ left: part(h) }}>{h} h</span>)}</div>
        {STOPS.map((id) => <Line key={id} id={id} />)}
        <input className="scrub" type="range" aria-label="Hour" min={0} max={LANE_HOURS} step="any" value={hour} aria-valuetext={`${hour.toFixed(1)} h`} onChange={(e) => scrubTo(Number(e.target.value))} />
        <div className="playhead" aria-hidden style={{ left: part(hour) }}><output data-edge={hour < 0.4 ? 'left' : hour > LANE_HOURS - 0.4 ? 'right' : undefined}>{hour.toFixed(1)} h</output></div>
      </div>
    </section>
  )
}
