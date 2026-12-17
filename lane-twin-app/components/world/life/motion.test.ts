import { describe, expect, it } from 'vitest'
import { advance, left, travelMetres, turn } from './motion'

describe('jobs in real seconds', () => {
  it('consumes a stop before the loaded leg, even across a frame boundary', () => {
    expect(travelMetres(.02, .03, 'carry')).toBe(0)
    expect(travelMetres(.03, .01, 'carry')).toBeCloseTo(.026)
    expect(travelMetres(5, 3, 'push')).toBeCloseTo(2.6)
    expect(travelMetres(1, 0, 'run')).toBe(2.6)
    expect(travelMetres(1, 0, 'walk')).toBe(1.3)
  })
})
describe('traffic', () => {
  it('keeps left on both axes and in reverse', () => {
    const out = { x: 0, z: 0 }
    expect(left(out, 4, 0, 1).z).toBe(-1)
    expect(left(out, -4, 0, 1).z).toBe(1)
    expect(left(out, 0, -2, 2).x).toBe(-2)
    expect(left(out, 0, 2, 2).x).toBe(2)
  })
  it('slows and queues without crossing the minimum bumper gap', () => {
    expect(advance(.1, 10, 50)).toBe(1)
    expect(advance(.1, 10, 6)).toBeLessThan(1)
    expect(advance(2, 10, 3)).toBeLessThanOrEqual(1)
    expect(advance(.5, 10, -4)).toBe(0)
    let gap = 80
    for (let i = 0; i < 600; i++) gap -= advance(.05, 14, gap)
    expect(gap).toBeCloseTo(2)
  })
  it('steers through the shorter arc across north', () => {
    expect(turn(3.13, -3.13, .05)).toBeCloseTo(Math.PI, 2)
  })
})
