import * as THREE from 'three'
import type { Now } from '@/lib/twin/derive'
import { BUILDING, loadNav, type Nav } from '@/lib/twin/nav'
import { roomOf } from '@/lib/twin/sites'
import { clamp, ease, mix, type Point } from './ground'
import { place, random, repeat, settle } from './land'
import { lights, motion, palette, yard } from './look'
import { walker, type Walker } from './walk'

export type Load = (name: string) => Promise<THREE.Object3D | null>
const WARM = new THREE.Color(palette.warm), HOT = new THREE.Color(palette.hot)
type Skin = { mat: THREE.MeshStandardMaterial; base: THREE.Color; live: 'outer' | 'core' | null }
const std = (m: THREE.Material | THREE.Material[]) => (Array.isArray(m) ? m[0] : m) as THREE.MeshStandardMaterial

/** Materials that show forecast stock temperature: own colour while in range, amber near the limit, red past it. */
export function skins() {
  const list: Skin[] = [], goal = new THREE.Color()
  return {
    paint: (live: Skin['live']) => (m: THREE.MeshStandardMaterial) => { const mat = m.clone(); list.push({ mat, base: m.color.clone(), live }); return mat },
    show(heat: Now['heat'], dt: number) {
      for (const s of list) {
        if (!s.live) { s.mat.color.copy(s.base).multiplyScalar(motion.neutral); continue }
        const h = heat[s.live]
        if (h <= 1) goal.copy(s.base).lerp(WARM, clamp((h - motion.warm) / (1 - motion.warm)))
        else goal.copy(WARM).lerp(HOT, clamp((h - 1) / (motion.hot - 1)))
        s.mat.color.lerp(goal, Math.min(1, dt * 8))
      }
    },
  }
}
export function shade(o: THREE.Object3D) { o.traverse((m) => { if (m instanceof THREE.Mesh) m.castShadow = m.receiveShadow = true }); return o }

export class Building {
  /** False where a road passes, in the site's own metres. */
  clear: (x: number, z: number) => boolean = () => true
  group = new THREE.Group()
  nav: Nav | null = null
  walk: Walker | null = null
  /** Everything a sensor can be mounted on. */
  solid = new THREE.Group()
  size: [number, number, number]
  middle: Point = { x: 0, z: 0 }
  /** 0 = roof on, 1 = lifted off. */
  open = 0
  moved = true
  private fans: THREE.Object3D[] = []
  private belts: THREE.Object3D[] = []
  private roofs: { o: THREE.Object3D; y: number; mats: THREE.Material[] }[] = []
  private fronts: THREE.Object3D[] = []
  private stock = new THREE.Group()
  private skins = skins()
  private lamp = new THREE.PointLight(lights.inside, 0, 60, 1.4)
  private generator: THREE.Object3D | null = null
  private pallet: THREE.Object3D | null = null
  private trip: { path: Point[]; s: number; to: string } | null = null
  private speed = 1
  private power = 1

  constructor(public id: keyof typeof BUILDING) {
    this.size = [...yard.fallback[id]]
    this.group.add(this.solid, this.lamp)
  }

  async load(get: Load, room: string) {
    const [model, nav] = await Promise.all([get(BUILDING[this.id]), loadNav(BUILDING[this.id]).catch(() => null)])
    this.nav = nav
    if (nav) {
      this.walk = walker(nav)
      this.size = nav.size
      if (nav.min && nav.max) this.middle = { x: (nav.min[0] + nav.max[0]) / 2, z: (nav.min[2] + nav.max[2]) / 2 }
      const r = nav.rooms.find((x) => x.id === room)
      if (r) this.lamp.position.set((r.minX + r.maxX) / 2, r.y + Math.min(r.height, 9) - 0.7, (r.minZ + r.maxZ) / 2)
    }
    if (model) {
      shade(model)
      const inRoof = (o: THREE.Object3D | null): boolean => !!o && (/roof|canopy/.test(o.name) || inRoof(o.parent))
      model.traverse((o) => {
        if (/fan_\d/.test(o.name)) this.fans.push(o)
        if (/front-wall|corridor-front/.test(o.name)) this.fronts.push(o)
        if (/roof|canopy/.test(o.name) && !inRoof(o.parent)) {
          const mats: THREE.Material[] = []
          o.traverse((m) => { if (m instanceof THREE.Mesh) { m.material = std(m.material).clone(); mats.push(m.material) } })
          this.roofs.push({ o, y: o.position.y, mats })
        }
      })
      for (const d of nav?.doors ?? []) {
        const o = model.getObjectByName(d.node)
        if (o) { if (d.open.y !== undefined) o.position.y = d.open.y; if (d.open.scaleY !== undefined) o.scale.y = d.open.scaleY }
      }
      settle(model, (o) => /fan_\d|roof|canopy|front/.test(o.name) || !!nav?.doors?.some((d) => d.node === o.name))
      for (const part of [...this.roofs.map((r) => r.o), ...this.fronts]) settle(part, (o) => /fan_\d|roof|canopy|front/.test(o.name))
      this.solid.add(model)
    }
    await Promise.all([this.loadStock(get, room), this.loadProps(get), this.dress(get)])
    this.moved = true
  }

  private async loadStock(get: Load, room: string) {
    const { nav, id } = this
    if (!nav) return
    this.solid.add(this.stock)
    if (id === 'airport') {
      const pallet = await get('air-pallet')
      if (!pallet) return
      const main = new Set<string>(), rest = nav.stock.filter((s) => main.has(s.room) || !main.add(s.room))
      this.stock.add(repeat(pallet, rest.map((s) => place(s.x, s.y, s.z, s.yaw)), this.skins.paint(null)))
      this.pallet = shade(pallet)
      const own = this.skins.paint('outer')
      pallet.traverse((m) => { if (m instanceof THREE.Mesh) m.material = /net|pallet|base/.test(m.name) ? m.material : own(std(m.material)) })
      this.stock.add(pallet)
      return
    }
    const piece = await get(id === 'potato' ? 'potato-bag-stack' : 'vaccine-carton-stack')
    if (!piece) return
    const top = new Map<string, number>()
    for (const s of nav.stock) top.set(s.room, Math.max(top.get(s.room) ?? -Infinity, s.y))
    const zs = nav.stock.map((s) => s.z), ends = [Math.max(...zs), Math.min(...zs)]
    const outer = (s: Nav['stock'][number]) => s.y === top.get(s.room) || ends.includes(s.z)
    const spots = (f: (s: Nav['stock'][number]) => boolean) => nav.stock.filter(f).map((s) => place(s.x, s.y, s.z, s.yaw))
    this.stock.add(
      repeat(piece, spots((s) => s.room === room && outer(s)), this.skins.paint('outer')),
      repeat(piece, spots((s) => s.room === room && !outer(s)), this.skins.paint('core')),
      repeat(piece, spots((s) => s.room !== room), this.skins.paint(null)),
    )
  }

  private async loadProps(get: Load) {
    const { id, nav } = this
    const list = [...(nav?.props ?? [])]
    if (id === 'potato' && !list.some((p) => p.model === 'compressor')) { const [x, y, z] = yard.compressor; list.push({ model: 'compressor', x, y, z, yaw: 0 }) }
    if (id === 'airport') for (const [model, [x, y, z]] of [['air-freighter', yard.freighter], ['air-tug', yard.tug]] as const) if (!list.some((p) => p.model === model)) list.push({ model, x, y, z, yaw: model === 'air-tug' ? 0.4 : 0 })
    const dock = nav?.docks?.[0]
    if (id === 'vaccine' && dock) list.push({ model: 'van', x: dock.x, y: dock.y ?? 0, z: dock.z, yaw: dock.yaw })
    await Promise.all(list.map(async (p) => {
      const o = await get(p.model)
      if (!o) return
      shade(o).position.set(p.x, p.y, p.z)
      o.rotation.y = p.yaw
      o.traverse((m) => { if (m.name === 'flywheel' || m.name === 'motor-pulley') this.belts.push(m) })
      if (p.model === 'kit-generator') { this.generator = o; o.visible = false }
      if (!/generator|compressor/.test(p.model)) settle(o, () => false)
      this.solid.add(o)
    }))
    if (id === 'airport' || this.generator) return
    const g = await get('kit-generator')
    if (!g) return
    const pad = nav?.generator ?? { x: this.middle.x + this.size[0] / 2 + 4, z: this.middle.z, yaw: Math.PI / 2 }
    shade(g).position.set(pad.x, pad.y ?? 0, pad.z)
    g.rotation.y = pad.yaw
    g.visible = false
    this.generator = g
    this.solid.add(g)
  }

  /** Yard, boundary wall, gate, trees and lamps. */
  private async dress(get: Load) {
    const [w, , d] = this.size, { x: mx, z: mz } = this.middle, air = this.id === 'airport'
    const hx = w / 2 + (air ? 14 : 12), back = mz - d / 2 - (air ? 6 : 9), front = mz + d / 2 + (air ? 20 : 17)
    const slab = new THREE.Mesh(new THREE.BoxGeometry(hx * 2, 0.04, front - back), new THREE.MeshStandardMaterial({ color: palette.yard, roughness: 1 }))
    slab.position.set(mx, 0, (front + back) / 2)
    slab.receiveShadow = true
    this.group.add(slab)
    const [fence, gate, neem, babul, lamp, pole, transformer, forklift, trolley] = await Promise.all(['fence', 'gate', 'neem', 'babul', 'lamp', 'pole', 'transformer', 'forklift', 'trolley'].map((n) => get(`kit-${n}`)))
    const add = (m: THREE.Object3D | null, s: THREE.Matrix4[]) => { if (m) this.group.add(repeat(m, s)) }
    const run: THREE.Matrix4[] = []
    const line = (ax: number, az: number, bx: number, bz: number, yaw: number) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 3); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; run.push(place(mix(ax, bx, t), 0, mix(az, bz, t), yaw)) } }
    const gx = mx
    line(mx - hx, back, mx + hx, back, 0); line(mx - hx, back, mx - hx, front, Math.PI / 2); line(mx + hx, back, mx + hx, front, Math.PI / 2)
    line(mx - hx, front, gx - 4.5, front, 0); line(gx + 4.5, front, mx + hx, front, 0)
    if (!air) { add(fence, run); add(gate, [place(gx, 0, front)]) }
    add(lamp, [[-hx + 2, front - 2], [hx - 2, front - 2], [-hx + 2, back + 2], [hx - 2, back + 2]].map(([x, z]) => place(mx + x, 0, z)))
    const r = random(yard.seed + w * 7)
    const trees: [THREE.Matrix4[], THREE.Matrix4[]] = [[], []]
    for (let i = 0; i < 46; i++) {
      const a = r() * Math.PI * 2, reach = 1.12 + r() * r() * 1.3
      const x = mx + Math.cos(a) * (hx + 4) * reach * 1.1, z = (front + back) / 2 + Math.sin(a) * ((front - back) / 2 + 6) * reach * 1.1
      if (Math.abs(x - gx) < 12 && z > front) continue
      if (Math.abs(x - mx) < hx + 3 && z > back - 3 && z < front + 3) continue
      if (!this.clear(x, z)) continue
      trees[r() < 0.6 ? 0 : 1].push(place(x, 0, z, r() * 6.3, 0.75 + r() * 0.5))
    }
    if (!air) trees[0].push(place(mx - hx + 5, 0, front - 5, 1, 0.8), place(mx + hx - 6, 0, front - 6, 2.4, 0.7))
    add(neem, trees[0]); add(babul, trees[1])
    add(transformer, [place(mx + hx + 3, 0, back + 6, -Math.PI / 2)])
    add(pole, [0, 1, 2].map((i) => place(mx + hx + 3 + i * 24, 0, back - 16 - i * 20, 0.7)))
    if (this.id === 'potato') { add(forklift, [place(mx - 19, 0, front - 10, 0.5)]); add(trolley, [place(5.5, 1.02, 5.6, 0.6), place(-9, 1.02, 5.2, 2)]) }
    if (this.id === 'airport') add(forklift, [place(mx - 12, 0, front - 8, 0.6)])
  }

  /** The place a sensor hangs when the admin has not picked one. */
  mount(kind: 'air' | 'stock', room: string) {
    const s = this.nav?.sensors.filter((x) => x.room === room) ?? []
    return s[kind === 'air' ? 0 : 1] ?? s[0] ?? { x: 0, y: 2, z: 0, yaw: 0 }
  }

  /** Where the tag of the affected stock belongs. */
  focus(room: string, out: THREE.Vector3) {
    if (this.pallet) return out.copy(this.pallet.position).setY(this.pallet.position.y + 3)
    const r = this.nav?.rooms.find((x) => x.id === room)
    return r ? out.set((r.minX + r.maxX) / 2, r.y + r.height + 1.2, (r.minZ + r.maxZ) / 2) : out.set(0, this.size[1], 0)
  }

  update(dt: number, now: Now, look: { open: boolean; near: boolean; backup: boolean; still: boolean; time: number }) {
    const k = this.open
    this.open = look.still ? (look.open ? 1 : 0) : clamp(k + (look.open ? 1 : -1) * dt * motion.openRate)
    if (this.open !== k || this.moved) {
      this.moved = true
      const e = ease(this.open)
      for (const r of this.roofs) {
        r.o.visible = e < 0.99
        r.o.position.y = r.y + e * motion.lift
        for (const m of r.mats) { m.transparent = e > 0; m.opacity = 1 - e }
      }
      for (const f of this.fronts) f.visible = e < 0.5
    }
    const ease2 = Math.min(1, dt * 1.8)
    this.speed = mix(this.speed, now.coolingOn ? 1 : 0, ease2)
    this.power = mix(this.power, now.coolingOn ? 1 : lights.off, ease2)
    this.lamp.intensity = look.near ? lights.power * this.power : 0
    if (!look.still) {
      for (const f of this.fans) f.rotation.z += dt * motion.fan * this.speed
      for (const b of this.belts) b.rotation.z += dt * motion.pulley * this.speed
    }
    if (this.generator) {
      if (this.generator.visible !== look.backup) { this.generator.visible = look.backup; this.moved = true }
      this.generator.position.y = now.backupOn && !look.still ? Math.sin(look.time * motion.frequency) * motion.vibration : 0
    }
    if (this.stock.visible !== look.near) { this.stock.visible = look.near; this.moved = true }
    this.skins.show(now.heat, dt)
    this.movePallet(dt, roomOf(this.id, now.leg.kind), look.still)
  }

  private movePallet(dt: number, to: string, still: boolean) {
    const p = this.pallet, spot = this.nav?.stock.find((s) => s.room === to)
    if (!p || !spot) return
    if (!this.trip) { p.position.set(spot.x, spot.y, spot.z); p.rotation.y = spot.yaw; this.trip = { path: [spot], s: 1, to }; this.moved = true; return }
    if (this.trip.to !== to) this.trip = { to, s: 0, path: [{ x: p.position.x, z: p.position.z }, ...(this.walk?.path({ x: p.position.x, z: p.position.z }, spot) ?? []), spot] }
    const t = this.trip
    if (t.s >= 1) return
    t.s = still ? 1 : Math.min(1, t.s + dt / 1.8)
    const lens = t.path.map((q, i) => (i ? Math.hypot(q.x - t.path[i - 1].x, q.z - t.path[i - 1].z) : 0)), all = lens.reduce((a, b) => a + b, 0)
    let d = ease(t.s) * all, i = 1
    while (i < t.path.length - 1 && d > lens[i]) d -= lens[i++]
    const a = t.path[i - 1], b = t.path[i], f = lens[i] ? clamp(d / lens[i]) : 1
    const x = mix(a.x, b.x, f), z = mix(a.z, b.z, f)
    p.position.set(x, t.s >= 1 ? spot.y : (this.walk?.height({ x, z }) ?? 0) + 0.25, z)
    this.moved = true
  }
}
