'use client'
import { memo, useMemo } from 'react'
import { LANE_HOURS, type Plan } from '@/lib/twin/derive'
import type { StopId } from '@/lib/twin/sites'
import { NEAR } from './data/zones'

const W = 144, H = 40

const Lines = memo(function Lines({ id, plan, limits }: { id: StopId; plan: Plan; limits: [number, number] }) {
  const d = useMemo(() => {
    const r = plan.result, [lo, hi] = limits, seen = r.cargoOuter.filter((_, i) => r.t[i] <= LANE_HOURS), pad = (hi - lo) * 0.15
    const top = Math.max(...seen, hi) + pad, bottom = Math.min(...seen, lo) - pad, y = (c: number) => ((top - c) / (top - bottom)) * H
    const mid = (lo + hi) / 2, near = ((hi - lo) / 2) * NEAR
    return {
      line: r.cargoOuter.map((c, i) => `${i ? 'L' : 'M'}${((r.t[i] * W) / LANE_HOURS).toFixed(1)} ${y(c).toFixed(1)}`).join(''),
      hi: y(hi), lo: y(lo), nearHi: y(mid + near), nearLo: y(mid - near),
    }
  }, [plan, limits])
  const windows = [['ok', [[d.nearHi, d.nearLo]]], ['watch', [[d.hi, d.nearHi], [d.nearLo, d.lo]]], ['act', [[0, d.hi], [d.lo, H]]]] as const
  return (
    <>
      <defs>{windows.map(([level, rows]) => <clipPath key={level} id={`sp-${id}-${level}`}>{rows.map(([a, b], i) => <rect key={i} width={W} y={a} height={Math.max(0, b - a)} />)}</clipPath>)}</defs>
      {[d.hi, d.lo].map((y, i) => <line key={i} className="c-limit" x2={W} y1={y} y2={y} />)}
      <path className="c-ahead" d={d.line} />
      <g clipPath={`url(#sp-${id}-past)`}>{windows.map(([level]) => <path key={level} className="c-stock" data-level={level} d={d.line} clipPath={`url(#sp-${id}-${level})`} />)}</g>
    </>
  )
})

/** Stock temperature over the shared 12 hours: bright up to the clock, thin for the forecast, dashed limits. */
export default function Spark({ id, plan, limits, hour }: { id: StopId; plan: Plan; limits: [number, number]; hour: number }) {
  const x = Math.min(1, hour / LANE_HOURS) * W
  return (
    <svg className="curves spark" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <defs><clipPath id={`sp-${id}-past`}><rect width={x} height={H} /></clipPath></defs>
      <Lines id={id} plan={plan} limits={limits} />
      <line className="c-now" x1={x} x2={x} y1={0} y2={H} />
    </svg>
  )
}
