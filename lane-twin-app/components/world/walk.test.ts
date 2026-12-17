import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { Nav } from '@/lib/twin/nav'
import { points, road, terrain } from './ground'
import { walker } from './walk'

const load = (n: string) => JSON.parse(readFileSync(`public/models/${n}.nav.json`, 'utf8')) as Nav

describe.each(['cold-store', 'vaccine-store', 'air-terminal'].filter((n) => existsSync(`public/models/${n}.nav.json`)))('%s on foot', (name) => {
  const nav = load(name), w = walker(nav)
  it.each(nav.rooms.map((r) => [r.id, r.name]))('reaches room %s (%s) from the door', (id) => {
    const to = w.centre(id)!
    const path = w.path(nav.spawn, to)!
    expect(path.length).toBeGreaterThan(1)
    expect(w.roomAt(path[path.length - 1])?.id).toBe(id)
    // The straightened path must hold up against the same collision the visitor meets.
    let p = path[0]
    for (const q of path.slice(1)) p = w.move(p, q.x - p.x, q.z - p.z)
    expect(Math.hypot(p.x - to.x, p.z - to.z)).toBeLessThan(1)
  })
  it('never walks through a wall', () => {
    const [a, b, c, d] = nav.walls[0], z = (b + d) / 2
    expect(w.move({ x: a - 1, z }, c - a + 2, 0).x).toBeLessThan(a)
  })
})

describe('roads and ground', () => {
  it('drives the whole route, start to end', () => {
    const r = road(points([0, 0, 100, 0, 100, 50]))
    expect(r.length).toBe(150)
    expect(r.sample(0)).toMatchObject({ x: 0, z: 0 })
    expect(r.sample(1)).toMatchObject({ x: 100, z: 50 })
    expect(r.sample(0.3).yaw).toBeCloseTo(Math.PI)
  })
  it('is flat under a site', () => {
    const meta = JSON.parse(readFileSync('public/world/terrain.json', 'utf8')), b = readFileSync('public/world/height.bin')
    const site = { x: 396, z: -139 }
    const g = terrain(meta, b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer, [site], [])
    expect(g.height(site.x + 60, site.z - 30)).toBeCloseTo(g.height(site.x, site.z), 3)
  })
})
