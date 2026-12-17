import { describe, expect, it } from 'vitest'
import type { Leg } from '@/lib/twin/derive'
import type { IncidentStep } from '@/lib/twin/sites'
import { dragHours, edges, hourAt, LONGEST, outside, pixels, snapHours, stepOf } from './geometry'

describe('timeline scale', () => {
  it('round trips fractional hours and clamps scrubbing outside the track', () => {
    expect(pixels(1.5, 6, 800)).toBe(200)
    expect(hourAt(pixels(0.7, 6.7, 301), 6.7, 301)).toBeCloseTo(0.7)
    expect([hourAt(-10, 6, 800), hourAt(900, 6, 800), hourAt(1, 6, 0)]).toEqual([0, 6, 0])
  })

  it('snaps to quarter hours between a quarter and the longest step', () => {
    expect([-2, 0, 0.37, 0.375, 1.8, 9999].map(snapHours)).toEqual([0.25, 0.25, 0.25, 0.5, 1.75, LONGEST])
  })

  it('keeps the dragged edge under the pointer as the incident grows', () => {
    expect(dragHours(400, 800, 2, 6)).toBe(4)
    expect(dragHours(500, 800, 2, 6)).toBe(8)
    expect(dragHours(20, 800, 2, 6)).toBe(0.25)
    expect(dragHours(799, 800, 2, 6)).toBe(LONGEST)
    expect(dragHours(800, 800, 2, 6)).toBeNull()
  })
})

describe('incident edits', () => {
  const steps: IncidentStep[] = [
    { id: 'a', kind: 'cut', hours: 8 }, { id: 'b', kind: 'running', hours: 4 }, { id: 'c', kind: 'running', hours: 1 },
  ]
  const leg = (from: number, to: number, by: Leg['by'] = 'plan'): Leg => ({ from, to, by, name: 'Cooling on', kind: 'running' })

  it('finds the step of a block and skips generated blocks', () => {
    expect(stepOf(leg(0, 0.5), steps)).toBe(0)
    expect(stepOf(leg(0.5, 8, 'backup'), steps)).toBeNull()
    expect(stepOf(leg(8, 12), steps)).toBe(1)
    expect(stepOf(leg(10, 13, 'action'), steps)).toBeNull()
  })

  it('offers an edge between steps, not at the end', () => {
    expect(edges([leg(0, 8), leg(8, 12), leg(12, 13)], steps)).toEqual([
      { index: 0, from: 0, hour: 8, after: 5 }, { index: 1, from: 8, hour: 12, after: 1 },
    ])
  })

  it('moves the end of a cut that backup power covers, but not the start of backup', () => {
    expect(edges([leg(0, 0.5), leg(0.5, 8, 'backup'), leg(8, 12), leg(12, 13)], steps).map((e) => e.hour)).toEqual([8, 12])
  })

  it('offers no edge where the action starts', () => {
    expect(edges([leg(0, 6), leg(6, 13, 'action')], steps)).toEqual([])
    expect(edges([leg(0, 8), leg(8, 13, 'action')], steps)).toEqual([])
  })
})

describe('time outside the limits', () => {
  const t = [0, 1, 2, 3], v = [5, 9, 9, 5]
  it('interpolates where the limit is crossed', () => {
    expect(outside(t, v, [2, 8], 0.5)).toEqual({ total: 0, since: null })
    const out = outside(t, v, [2, 8], 1.75)
    expect(out.since).toBeCloseTo(0.75)
    expect(out.total).toBeCloseTo(1)
  })
  it('remembers the total after the stock is back', () => {
    const back = outside(t, v, [2, 8], 3)
    expect(back.since).toBeNull()
    expect(back.total).toBeCloseTo(1.5)
  })
  it('counts stock that starts outside, on either side', () => {
    expect(outside([0, 4], [1, 1], [2, 8], 0)).toEqual({ total: 0, since: 0 })
    expect(outside([0, 4], [1, 1], [2, 8], 3)).toEqual({ total: 3, since: 0 })
  })
  it('counts both sides when one interval jumps across the limits', () => {
    const out = outside([0, 10], [0, 10], [2, 8], 10)
    expect(out.total).toBeCloseTo(4)
    expect(out.since).toBeCloseTo(8)
  })
})
