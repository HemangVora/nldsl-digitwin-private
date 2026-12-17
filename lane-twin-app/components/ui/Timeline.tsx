'use client'
import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { togglePlay } from '@/lib/twin/clock'
import { alarms, plans, type Plan } from '@/lib/twin/derive'
import { KIND, SITES, type Config, type IncidentStep, type StepKind, type StopId } from '@/lib/twin/sites'
import { editSteps, get, newStep, setIncident, useTwin } from '@/lib/twin/store'
import { scrubTo } from './control'
import { NEAR } from './data/zones'
import { dragHours, edges, LONGEST, pixels, QUARTER, snapHours, stepOf, type Edge } from './geometry'
import { NumberField } from './parts'

const CHART = 64, MOST_STEPS = 8

/** Width of an element, kept up to date. */
function useWidth() {
  const [width, setWidth] = useState(0)
  const ref = useCallback((el: HTMLElement | null) => {
    if (!el) return
    const watch = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return [ref, width] as const
}

/** The scale follows the stock and the limits. Air and the widest estimates may run off the top. */
function scaleOf(plan: Plan, without: Plan, [lo, hi]: [number, number]) {
  const all = [...plan.result.cargoOuter, ...without.result.cargoOuter, lo, hi], pad = (hi - lo) * 0.25
  const top = Math.max(...all) + pad, bottom = Math.min(...all) - pad
  return (c: number) => ((top - c) / (top - bottom)) * CHART
}

const Chart = memo(function Chart({ plan, without, limits, width }: { plan: Plan; without: Plan; limits: [number, number]; width: number }) {
  const d = useMemo(() => {
    const y = scaleOf(plan, without, limits)
    const line = (p: Plan, v: number[]) => v.map((c, i) => `${i ? 'L' : 'M'}${pixels(p.result.t[i], plan.end, width).toFixed(1)} ${y(c).toFixed(1)}`).join('')
    const r = plan.result, back = r.t.map((h, i) => `L${pixels(h, plan.end, width).toFixed(1)} ${y(r.low[i]).toFixed(1)}`).reverse().join('')
    const mid = (limits[0] + limits[1]) / 2, near = ((limits[1] - limits[0]) / 2) * NEAR
    return {
      stock: line(plan, r.cargoOuter), air: line(plan, r.air), range: `${line(plan, r.high)}${back}Z`,
      without: without === plan ? null : line(without, without.result.cargoOuter),
      limits: limits.map(y), hi: y(limits[1]), lo: y(limits[0]), nearHi: y(mid + near), nearLo: y(mid - near),
    }
  }, [plan, without, limits, width])
  // One curve, drawn three times through three windows, so its colour changes exactly at the limits.
  const windows = [
    ['ok', [[d.nearHi, d.nearLo]]],
    ['watch', [[d.hi, d.nearHi], [d.nearLo, d.lo]]],
    ['act', [[0, d.hi], [d.lo, CHART]]],
  ] as const
  return (
    <svg className="curves" width={width} height={CHART} aria-hidden>
      <defs>{windows.map(([level, rows]) => <clipPath key={level} id={`tl-${level}`}>{rows.map(([a, b], i) => <rect key={i} x={0} width={width} y={a} height={Math.max(0, b - a)} />)}</clipPath>)}</defs>
      <path className="c-range" d={d.range} />
      {d.limits.map((y, i) => <line key={i} className="c-limit" x1={0} x2={width} y1={y} y2={y} />)}
      <path className="c-air" d={d.air} />
      {d.without && <path className="c-without" d={d.without} />}
      {windows.map(([level]) => <path key={level} className="c-stock" data-level={level} d={d.stock} clipPath={`url(#tl-${level})`} />)}
    </svg>
  )
})

/** Values of the two limits beside the chart, kept apart when the band is thin. */
function Limits({ plan, without, limits }: { plan: Plan; without: Plan; limits: [number, number] }) {
  const y = scaleOf(plan, without, limits), hi = Math.min(y(limits[1]), CHART - 22), lo = Math.max(y(limits[0]), hi + 14)
  return <div className="limits" aria-hidden>{[[limits[1], hi], [limits[0], lo]].map(([c, top], i) => <span key={i} style={{ top }}>{c}°</span>)}</div>
}

function Alarms({ air, stock, end, width }: { air: number | null; stock: number | null; end: number; width: number }) {
  const both = air !== null && stock !== null && Math.abs(pixels(stock - air, end, width)) < 88
  const marks = [['Air alarm', air], ['Probe alarm', stock]] as const
  return marks.map(([name, hour], i) => hour !== null && (
    <span key={name} className="alarm-mark" data-flip={pixels(hour, end, width) > width - 88 || undefined} style={{ left: pixels(hour, end, width) }}>
      {both ? (i === 0 ? 'Alarms' : '') : name}
    </span>
  ))
}

/** Small menu of one block: what happens, for how long, or take it out. */
function BlockMenu({ id, index, left, close }: { id: StopId; index: number; left: number; close: (refocus: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null), steps = useTwin((s) => s.incident[id].steps), step = steps[index]
  useEffect(() => {
    box.current?.querySelector('button')?.focus()
    const away = (e: globalThis.PointerEvent) => { if (!box.current?.contains(e.target as Node)) close(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [close])
  const change = (patch: Partial<IncidentStep>) => editSteps(id, steps.map((s, i) => (i === index ? { ...s, ...patch } : s)))
  return (
    <div ref={box} className="block-menu" role="dialog" aria-label={`Change ${KIND[step.kind].name}`} style={{ left }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); close(true) } }}>
      {SITES[id].kinds.map((kind) => <button key={kind} aria-pressed={kind === step.kind} onClick={() => { change({ kind }); close(true) }}>{KIND[kind].name}</button>)}
      <div className="row"><span>Lasts</span><NumberField label="Hours" value={step.hours} set={(h) => change({ hours: snapHours(h) })} min={QUARTER} max={LONGEST} step={QUARTER} unit="h" /></div>
      {steps.length > 1 && <button onClick={() => { editSteps(id, steps.filter((_, i) => i !== index)); close(false) }}>Remove</button>}
    </div>
  )
}

function Handle({ id, edge, name, end, width, track }: { id: StopId; edge: Edge; name: string; end: number; width: number; track: () => DOMRect | undefined }) {
  const hours = edge.hour - edge.from
  const resize = (next: number | null) => {
    const steps = get().incident[id].steps
    if (next !== null && Math.abs(next - steps[edge.index].hours) > 1e-6) editSteps(id, steps.map((s, i) => (i === edge.index ? { ...s, hours: next } : s)))
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = track()
    if (box && e.currentTarget.hasPointerCapture(e.pointerId)) resize(dragHours(e.clientX - box.left, box.width, edge.from, edge.after))
  }
  const key = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -QUARTER, ArrowDown: -QUARTER, ArrowRight: QUARTER, ArrowUp: QUARTER }[e.key]
    if (!by) return
    e.preventDefault()
    resize(snapHours(hours + by))
  }
  return (
    <div className="handle" role="slider" tabIndex={0} aria-label={`Length of ${name}`} aria-valuemin={QUARTER} aria-valuemax={LONGEST} aria-valuenow={hours} aria-valuetext={`${hours} h`}
      style={{ left: pixels(edge.hour, end, width) }} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={move} onKeyDown={key} />
  )
}

function Blocks({ id, plan, width }: { id: StopId; plan: Plan; width: number }) {
  const steps = useTwin((s) => s.incident[id].steps), [open, setOpen] = useState<string | null>(null)
  const row = useRef<HTMLDivElement>(null)
  const close = useCallback((refocus: boolean) => {
    if (refocus) row.current?.querySelector<HTMLElement>('[aria-expanded=true]')?.focus()
    setOpen(null)
  }, [])
  const track = useCallback(() => row.current?.getBoundingClientRect(), [])
  const index = steps.findIndex((s) => s.id === open)
  const openLeg = plan.legs.find((l) => stepOf(l, steps) === index)
  const add = () => {
    const kinds = SITES[id].kinds, last = steps[steps.length - 1].kind, kind: StepKind = kinds.find((k) => k !== last) ?? last
    const step = newStep(kind, Math.max(1, snapHours(plan.end / 6)))
    editSteps(id, [...steps, step])
    setOpen(step.id)
  }
  return (
    <div className="blocks" ref={row} role="group" aria-label="Steps of the incident">
      {plan.legs.map((leg, i) => {
        const at = stepOf(leg, steps), w = pixels(leg.to - leg.from, plan.end, width)
        const style = { left: pixels(leg.from, plan.end, width), width: w }, text = w > 48 ? leg.name : ''
        const label = `${leg.name}, ${Number((leg.to - leg.from).toFixed(2))} h`
        return at === null
          ? <span key={`${leg.by}${i}`} className="block" data-tone={KIND[leg.kind].tone} data-by={leg.by} style={style} title={label}>{text}</span>
          : <button key={steps[at].id} className="block" data-tone={KIND[leg.kind].tone} style={style} title={label} aria-label={label} aria-haspopup="dialog" aria-expanded={open === steps[at].id}
              onPointerDown={(e) => { if (open === steps[at].id) e.nativeEvent.stopImmediatePropagation() }} onClick={() => setOpen(open === steps[at].id ? null : steps[at].id)}>{text}</button>
      })}
      {edges(plan.legs, steps).map((e) => <Handle key={steps[e.index].id} id={id} edge={e} name={KIND[steps[e.index].kind].name} end={plan.end} width={width} track={track} />)}
      {steps.length < MOST_STEPS && <button className="add" aria-label="Add a step" title="Add a step" onClick={add}>+</button>}
      {index >= 0 && openLeg && <BlockMenu key={open} id={id} index={index} close={close} left={Math.max(0, Math.min(pixels(openLeg.from, plan.end, width), width - 216))} />}
    </div>
  )
}

function Track({ id, config }: { id: StopId; config: Config }) {
  const s = useTwin((x) => x), { plan, without } = plans(s, id), [ref, width] = useWidth()
  const hour = Math.min(s.hour, plan.end), x = pixels(hour, plan.end, width), alarm = alarms(s, id)
  return (
    <div className="track">
      <Limits plan={plan} without={without} limits={config.limitsC} />
      <div className="plot" ref={ref}>
        {width > 0 && <>
          <div className="marks" aria-hidden><Alarms air={alarm.air} stock={alarm.stock} end={plan.end} width={width} /></div>
          <Chart plan={plan} without={without} limits={config.limitsC} width={width} />
          <input className="scrub" type="range" aria-label="Hour" min={0} max={plan.end} step="any" value={hour} aria-valuetext={`${hour.toFixed(1)} h`}
            onChange={(e) => scrubTo(Number(e.target.value))} />
          <div className="playhead" aria-hidden style={{ transform: `translateX(${x}px)` }}><output data-edge={x < 24 ? 'left' : x > width - 24 ? 'right' : undefined}>{hour.toFixed(1)} h</output></div>
          <Blocks id={id} plan={plan} width={width} />
        </>}
      </div>
    </div>
  )
}

/** Chart, slider and incident editor in one strip. */
export default function Timeline({ id }: { id: StopId }) {
  const incident = useTwin((s) => s.incident[id]), config = useTwin((s) => s.config[id]), playing = useTwin((s) => s.playing)
  const { incidents } = SITES[id], own = !incidents.some((i) => i.id === incident.id)
  return (
    <section className="timeline" data-tour="timeline" aria-label="Incident">
      <div className="timeline-side">
        <select aria-label="Incident" value={incident.id} onChange={(e) => {
          const next = incidents.find((i) => i.id === e.target.value)
          if (next) setIncident(id, { ...next, outsideC: incident.outsideC }) // the weather is the admin's setting, not the incident's
        }}>
          {incidents.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
          {own && <option value={incident.id}>{incident.name}</option>}
        </select>
        <button className="plain" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      <Track id={id} config={config} />
    </section>
  )
}
