'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { duration, temp } from '@/lib/twin/copy'
import { nowAt, type Now } from '@/lib/twin/derive'
import { toWorld } from '@/lib/twin/geo'
import { roomOf, SITES, STOPS, type StopId } from '@/lib/twin/sites'
import { addSensor, get, goTo, set, setWalk } from '@/lib/twin/store'
import { clamp, distance, mix, points, road, terrain, trimEnd, type Ground, type Point, type Road } from './ground'
import { flat, highway, landMesh, place, random, repeat, resample, ribbons, round, straighten } from './land'
import { land, lights, motion, palette, performanceBudget, scale, view, yard } from './look'
import './world.css'
import { names, town } from './town'
import { createLife } from './life'
import { Building, shade, skins, type Load } from './site'

type Spec = { target: THREE.Vector3; radius: number; yaw: number; polar: number; fov: number; shiftX: number; shiftY: number }
const HOUSES = ['potato', 'vaccine', 'airport'] as const
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
declare global { interface Window { __world?: { ready: boolean; stats: () => { calls: number; triangles: number; fps: number } } } }

export default function World() {
  const host = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    const el = host.current!
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }) } catch { queueMicrotask(() => setState('failed')); return }
    let dpr = Math.min(devicePixelRatio, performanceBudget.dpr)
    renderer.setPixelRatio(dpr)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = lights.exposure
    el.prepend(renderer.domElement)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene(), fog = new THREE.Fog(palette.haze, 1000, 3000)
    scene.background = new THREE.Color(palette.haze)
    scene.fog = fog
    const pm = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment()
    scene.environment = pm.fromScene(room, 0.04).texture
    scene.environmentIntensity = lights.environment
    const sky = new THREE.HemisphereLight(lights.sky, lights.bounce, lights.ambient)
    const sun = new THREE.DirectionalLight(lights.sun, lights.strength), toSun = new THREE.Vector3(...lights.direction).normalize()
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(lights.shadow)
    sun.shadow.bias = lights.bias
    sun.shadow.normalBias = lights.normalBias
    sun.shadow.radius = lights.radius
    // Stays with the visitor inside a building, so a room without power is dim and not black.
    const torch = new THREE.PointLight(lights.inside, 0, 16, 1.6)
    scene.add(sky, sun, sun.target, torch)

    const cam = new THREE.PerspectiveCamera(view.fov, 1, 1, 5000)
    const ctl = new OrbitControls(cam, renderer.domElement)
    ctl.enableDamping = true
    ctl.maxPolarAngle = view.maxPolar
    ctl.minDistance = view.minRadius
    ctl.maxDistance = view.maxRadius
    ctl.screenSpacePanning = false

    const layer = document.createElement('div')
    el.append(layer)
    const tag = (cls: string, kind: 'div' | 'button' = 'div') => {
      const t = document.createElement(kind), b = document.createElement('b'), s = document.createElement('span')
      t.className = cls; t.append(b, s); t.hidden = true; layer.append(t)
      return { t, b, s, x: 0, y: 0, w: 0, h: 0, seen: '' }
    }
    type Tag = ReturnType<typeof tag>
    const write = (k: Tag, name: string, line: string, level?: string) => {
      const now = `${name}|${line}|${level}`
      if (k.seen === now) return
      k.seen = now; k.b.textContent = name; k.s.textContent = line; if (level) k.t.dataset.level = level
      k.w = 0
    }
    const stops = Object.fromEntries(STOPS.map((id) => { const k = tag('stop-label', 'button'); k.t.addEventListener('click', () => goTo(id)); return [id, k] })) as Record<StopId, Tag>
    const roomTag = tag('room-tag'), sensorTags = new Map<string, Tag>()

    const cache = new Map<string, Promise<THREE.Object3D | null>>(), gltf = new GLTFLoader()
    const load: Load = async (name) => {
      if (!cache.has(name)) cache.set(name, gltf.loadAsync(`/models/${name}.glb`).then((g) => g.scene, () => { console.info(`[world] no model yet: ${name}`); return null }))
      return (await cache.get(name)!)?.clone(true) ?? null
    }

    const at = Object.fromEntries(HOUSES.map((id) => [id, toWorld(SITES[id].lon, SITES[id].lat)])) as Record<(typeof HOUSES)[number], Point>
    const houses = HOUSES.map((id) => new Building(id))
    const truck = new THREE.Group(), bodies: Partial<Record<'covered' | 'cooled', THREE.Object3D>> = {}, wheels: { o: THREE.Object3D; dir: number }[] = [], load2 = skins()
    const sensors = new THREE.Group(), sensorOf = new Map<string, THREE.Object3D>()
    let level: (p: Point) => number = () => 0
    let ground: Ground | null = null, lane: Road | null = null, drive: (d: number, close: boolean) => void = () => {}, nodeModel: THREE.Object3D | null = null, ghost: THREE.Object3D | null = null
    let dead = false, dirty = true

    /** Leaves the gate, goes round the building if it has to, then joins the map route. */
    const join = (site: Point, outside: Point): Point[] => {
      const gate = { x: site.x, z: site.z + 32 }, side = outside.x < site.x ? -1 : 1
      return outside.z < site.z + 30 ? [gate, { x: site.x + side * 46, z: site.z + 46 }, { x: site.x + side * 70, z: site.z + 34 }, { x: site.x + side * 74, z: site.z - 10 }] : [gate]
    }
    let places: THREE.Group | null = null
    let life: Awaited<ReturnType<typeof createLife>> | null = null
    async function build() {
      const json = (n: string) => fetch(`/world/${n}.json`).then((r) => r.json())
      const [meta, lines, routes, bytes] = await Promise.all([json('terrain'), json('lines'), json('routes'), fetch('/world/height.bin').then((r) => r.arrayBuffer())])
      if (dead) return
      const make = (line: number[], a: (typeof HOUSES)[number], b: (typeof HOUSES)[number]) => {
        let p = straighten(resample(points(line), 2))
        p = trimEnd(p, at[a], land.parking[a])
        p = trimEnd([...p].reverse(), at[b], land.parking[b]).reverse()
        return road(round([...join(at[a], p[0]), ...p, ...join(at[b], p[p.length - 1]).reverse()]))
      }
      lane = make(routes['potato-airport'].line, 'potato', 'airport')
      const second = make(routes['vaccine-airport'].line, 'vaccine', 'airport')
      const g = (ground = terrain(meta, bytes, Object.values(at), [lane, second]))
      const picture = await new THREE.TextureLoader().loadAsync('/world/ground.webp')
      picture.colorSpace = THREE.SRGBColorSpace
      picture.anisotropy = 8
      scene.add(landMesh(g, picture))
      const open = (p: Point) => Object.values(at).every((q) => distance(p, q) > 82)
      const cut = (line: number[]) => {
        const out: Point[][] = [[]]
        for (const p of resample(points(line), 3)) if (open(p)) out[out.length - 1].push(p); else if (out[out.length - 1].length) out.push([])
        return out.filter((p) => p.length > 1)
      }
      const streets: Point[][] = lines.roads.flatMap(cut)
      scene.add(ribbons(lines.rivers.flatMap(cut), land.river, 0.1, g, flat(palette.river, 1)), ribbons(streets, land.street, 0.16, g, flat(palette.road, 1)))
      // The road bed is level from edge to edge and sits a little above the land, flush at the sites.
      level = (p) => g.height(p.x, p.z) + mix(land.roadY, 0.4, clamp((Math.min(...Object.values(at).map((q) => distance(p, q))) - 70) / 40))
      const main = highway(lane, g, true, level)
      drive = main.drive
      scene.add(main.group, highway(second, g, false, level).group)
      const ways = [lane, second].map((w) => resample(w.path, 4)).flat()
      for (const h of houses) {
        const p = at[h.id]
        h.group.position.set(p.x, g.height(p.x, p.z) + 0.02, p.z)
        h.clear = (x, z) => ways.every((q) => Math.hypot(q.x - p.x - x, q.z - p.z - z) > 10)
        scene.add(h.group)
      }
      scene.add(truck)
      const trucks = Promise.all((['covered', 'cooled'] as const).map(async (body) => {
        const o = await load(body === 'covered' ? 'truck-tarpaulin' : 'truck-reefer')
        if (!o) return
        shade(o).traverse((m) => {
          if (m.name.startsWith('wheel-')) wheels.push({ o: m, dir: m.name.endsWith('right') ? -1 : 1 })
          if (m instanceof THREE.Mesh && /tarpaulin|reefer_panel/.test(`${m.name} ${m.parent?.name} ${(m.material as THREE.Material).name}`)) m.material = load2.paint('outer')(m.material)
        })
        bodies[body] = o
        truck.add(o)
      }))
      const trees = (async () => {
        const [neem, babul] = await Promise.all(['kit-neem', 'kit-babul'].map(load)), r = random(yard.seed), spots: THREE.Matrix4[][] = [[], []]
        for (const way of [lane!, second]) for (let d = 40; d < way.length - 40; d += yard.treeStep * (0.35 + r())) {
          const p = way.at(d), q = way.at(d + 2), l = distance(p, q) || 1, off = (r() < 0.5 ? -1 : 1) * (17 + r() * r() * 40)
          const x = p.x - ((q.z - p.z) / l) * off, z = p.z + ((q.x - p.x) / l) * off
          if (open({ x, z })) spots[r() < 0.55 ? 0 : 1].push(place(x, g.height(x, z), z, r() * 6.3, scale.treeMin + r() * scale.treeSpread))
        }
        const city = await town(load, g, picture.image as HTMLImageElement, (p, room) => Object.values(at).every((q) => distance(p, q) > 104) && ways.every((q) => distance(p, q) > room + 4))
        scene.add(city.group)
        places = names(g, toWorld, getComputedStyle(el).fontFamily)
        scene.add(places)
        ;[neem, babul].forEach((m, i) => { if (m) scene.add(repeat(m, spots[i])) })
      })()
      nodeModel = await load('jedisense-node')
      await Promise.all([trucks, trees, ...houses.map((h) => h.load(load, h.id === 'airport' ? '3' : SITES[h.id].room))])
      if (dead) return
      scene.add(sensors)
      void createLife({ scene, load, still, ground: g, level, lanes: [lane, second], roads: streets, houses }).then((l) => { if (dead) l.dispose(); else { life = l; dirty = true } }, (e) => console.error('[world] people and traffic did not load', e))
      dirty = true
      window.__world!.ready = true
      setState('ready')
    }

    // Camera
    const spec = (): Spec => ({ target: new THREE.Vector3(), radius: 900, yaw: 0, polar: 1, fov: view.fov, shiftX: 0, shiftY: 0 })
    const wide = () => el.clientWidth >= view.desktop
    const eye = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0 }
    const houseOf = (id: StopId | null) => houses.find((h) => h.id === id) ?? null
    function aim(): Spec {
      const s = get(), out = spec(), tall = el.clientHeight, w = el.clientWidth, h = houseOf(s.stop)
      const tan = Math.tan((view.fov * Math.PI) / 360), full = wide()
      if (s.walk && h) {
        const dir = new THREE.Vector3(-Math.sin(eye.yaw) * Math.cos(eye.pitch), Math.sin(eye.pitch), -Math.cos(eye.yaw) * Math.cos(eye.pitch))
        out.target.set(h.group.position.x + eye.x, h.group.position.y + eye.y + motion.eye, h.group.position.z + eye.z).add(dir)
        return Object.assign(out, { radius: 1, yaw: eye.yaw, polar: Math.PI / 2 + eye.pitch, fov: view.walkFov })
      }
      if (s.stop && full) { out.shiftX = h || s.stop ? (view.card - view.side) / 2 : 0; out.shiftY = h ? view[h.id].lift : view.lift }
      const freeW = full ? (w - view.side - view.card) / w : 0.94, freeH = full ? (tall - view.bottom - view.top) / tall : 0.9
      const fit = (ww: number, hh: number) => Math.max(ww / 2 / (tan * cam.aspect * freeW), hh / 2 / (tan * freeH))
      if (s.stop === 'truck') {
        const t = view.truck
        out.target.copy(truck.position).y += t.aimY
        return Object.assign(out, { radius: Math.max(t.distance, fit(13, 6)), yaw: truck.rotation.y + Math.PI / 2 - t.side, polar: Math.PI / 2 - (t.elevation * Math.PI) / 180 })
      }
      if (h) {
        const v = view[h.id], [x, y, z] = h.size, c = Math.abs(Math.cos(v.yaw)), n = Math.abs(Math.sin(v.yaw)), up = (v.elevation * Math.PI) / 180
        out.target.set(h.group.position.x + h.middle.x, h.group.position.y + y * 0.2, h.group.position.z + h.middle.z)
        return Object.assign(out, { yaw: v.yaw, polar: Math.PI / 2 - up, radius: v.margin * fit(x * c + z * n, (x * n + z * c) * Math.sin(up) + y * Math.cos(up) * 0.7) })
      }
      const v = view.network, up = (v.elevation * Math.PI) / 180
      out.target.set(0, 0, 40)
      if (full) out.shiftY = (view.bottom - view.top) / 2
      return Object.assign(out, { yaw: v.yaw, polar: Math.PI / 2 - up, radius: v.margin * fit(1120, 700 * Math.sin(up)) })
    }
    const current = (): Spec => {
      const d = cam.position.clone().sub(ctl.target), r = d.length() || 1
      return { target: ctl.target.clone(), radius: r, yaw: Math.atan2(d.x, d.z), polar: Math.acos(clamp(d.y / r, -1, 1)), fov: cam.fov, shiftX: shift.x, shiftY: shift.y }
    }
    const shift = { x: 0, y: 0 }
    function apply(s: Spec) {
      ctl.target.copy(s.target)
      cam.position.setFromSphericalCoords(s.radius, s.polar, s.yaw).add(s.target)
      cam.lookAt(s.target)
      cam.fov = s.fov; shift.x = s.shiftX; shift.y = s.shiftY
    }
    let flight: { from: Spec; t: number } | null = null
    let seen = { stop: null as StopId | null, walk: false, setup: false }
    const fly = () => { flight = { from: current(), t: 0 } }
    ctl.addEventListener('start', () => { if (!get().walk) flight = null })

    // Walking
    const keys = new Set<string>()
    let path: Point[] = [], asked: string | null = null
    const typing = (e: KeyboardEvent) => e.target instanceof HTMLElement && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)
    const steer = () => { path = []; if (get().goRoom) set({ goRoom: null }) }
    const down = (e: KeyboardEvent) => {
      const s = get()
      if (e.key === 'Escape') { if (s.placing) set({ placing: null }); else if (s.walk) setWalk(false) }
      if (!s.walk || typing(e) || !/^(Key[WASD]|Arrow|Shift)/.test(e.code)) return
      e.preventDefault(); keys.add(e.code); if (!e.code.startsWith('Shift')) steer()
    }
    const up = (e: KeyboardEvent) => keys.delete(e.code), blur = () => keys.clear()
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', blur)
    const stick = document.createElement('div'), knob = document.createElement('i'), push = { x: 0, y: 0 }
    stick.className = 'walk-stick'; stick.hidden = true; stick.append(knob); layer.append(stick)
    const pushed = (e: PointerEvent) => {
      const b = stick.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2, l = Math.max(1, Math.hypot(x, y) / motion.stick)
      push.x = x / l / motion.stick; push.y = y / l / motion.stick
      knob.style.transform = `translate(${x / l}px,${y / l}px)`
    }
    stick.addEventListener('pointerdown', (e) => { stick.setPointerCapture(e.pointerId); steer(); pushed(e) })
    stick.addEventListener('pointermove', (e) => { if (stick.hasPointerCapture(e.pointerId)) pushed(e) })
    const letGo = () => { push.x = push.y = 0; knob.style.transform = '' }
    stick.addEventListener('pointerup', letGo); stick.addEventListener('pointercancel', letGo)
    function walkOn(dt: number) {
      const s = get(), h = houseOf(s.stop), w = h?.walk
      if (!w || !h) return
      const want = s.goRoom ?? (s.tour !== null ? SITES[h.id].room : null)
      if (want !== asked) { asked = want; const to = want ? w.centre(want) : null; path = (to && w.path(eye, to)) || []; if (want && !path.length) set({ goRoom: null }) }
      const on = (...k: string[]) => (k.some((c) => keys.has(c)) ? 1 : 0)
      const fwd = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - push.y, side = on('KeyD') - on('KeyA') + push.x
      eye.yaw -= (on('ArrowRight') - on('ArrowLeft')) * dt * 1.8
      let dx = 0, dz = 0
      if (path.length) {
        while (path.length > 1 && distance(eye, path[0]) < 0.35) path.shift()
        const d = distance(eye, path[0])
        if (d < 0.2) { path = []; if (s.goRoom) set({ goRoom: null }) } else {
          const turn = wrap(Math.atan2(-(path[0].x - eye.x), -(path[0].z - eye.z)) - eye.yaw)
          eye.yaw += turn * Math.min(1, dt * 3.2)
          eye.pitch *= 1 - Math.min(1, dt * 2)
          const v = Math.min(motion.walk * dt * clamp(1.25 - Math.abs(turn), 0.15, 1), d)
          dx = ((path[0].x - eye.x) / d) * v; dz = ((path[0].z - eye.z) / d) * v
        }
      } else if (fwd || side) {
        const l = Math.max(1, Math.hypot(fwd, side)), v = ((keys.has('ShiftLeft') || keys.has('ShiftRight') ? motion.hurry : motion.walk) * 1.25 * dt) / l, c = Math.cos(eye.yaw), n = Math.sin(eye.yaw)
        dx = (-n * fwd + c * side) * v; dz = (-c * fwd - n * side) * v
      }
      if (dx || dz) Object.assign(eye, w.move(eye, dx, dz))
      eye.y = mix(eye.y, w.height(eye), Math.min(1, dt * 10))
    }

    // Placing sensors and looking around
    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), press = { x: 0, y: 0, on: false }
    let hover = false
    const point = (e: PointerEvent) => { const b = renderer.domElement.getBoundingClientRect(); mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); hover = true }
    const shown = (o: THREE.Object3D | null): boolean => !o || (o.visible && shown(o.parent))
    function hit() {
      const s = get(), h = houseOf(s.stop), root = h ? h.solid : s.stop === 'truck' ? truck : null
      if (!root) return null
      ray.setFromCamera(mouse, cam)
      const found = ray.intersectObject(root, true).find((i) => shown(i.object))
      if (!found) return null
      const at = (h ? h.group : truck).worldToLocal(found.point.clone())
      const n = found.face ? found.face.normal.clone().transformDirection(found.object.matrixWorld) : new THREE.Vector3(0, 0, 1)
      const room = h ? h.walk?.roomAt(at)?.id : SITES.truck.room
      return room ? { room, x: at.x, y: at.y, z: at.z, yaw: Math.hypot(n.x, n.z) > 0.3 ? Math.atan2(n.x, n.z) - (h ? 0 : truck.rotation.y) : 0 } : null
    }
    const canvas = renderer.domElement
    const onDown = (e: PointerEvent) => { Object.assign(press, { x: e.clientX, y: e.clientY, on: true }); point(e); if (get().walk) { canvas.setPointerCapture(e.pointerId); steer() } }
    const onMove = (e: PointerEvent) => {
      point(e)
      if (!press.on || !get().walk) return
      eye.yaw += (e.clientX - press.x) * motion.turn; eye.pitch = clamp(eye.pitch + (e.clientY - press.y) * motion.turn, -motion.pitch, motion.pitch)
      press.x = e.clientX; press.y = e.clientY
    }
    const onUp = (e: PointerEvent) => {
      const s = get()
      if (press.on && s.placing && s.stop && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 5) { const p = hit(); if (p) addSensor(s.stop, { kind: s.placing, ...p }) }
      press.on = false
    }
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointerleave', () => { hover = false })

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      cam.aspect = w / h
      if (!get().walk) { apply(aim()); flight = null }
    }
    const ro = new ResizeObserver(size)
    ro.observe(el)

    const v = new THREE.Vector3(), timer = new THREE.Timer()
    /** Screen position of a point, or false when it is behind the camera or off screen. */
    const put = (k: Tag, p: THREE.Vector3) => {
      v.copy(p).project(cam)
      const ok = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05
      k.t.hidden = !ok
      if (!ok) return false
      k.x = ((v.x + 1) / 2) * el.clientWidth; k.y = ((1 - v.y) / 2) * el.clientHeight
      if (!k.w) { k.w = k.t.offsetWidth; k.h = k.t.offsetHeight }
      const side = wide() && !get().walk ? view.side : 0
      k.x = clamp(k.x, k.w / 2 + side + 8, el.clientWidth - k.w / 2 - side - 8)
      return true
    }
    const spread = (list: Tag[]) => {
      list.sort((a, b) => b.y - a.y)
      list.forEach((a, i) => { for (const b of list.slice(0, i)) if (Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 4 && a.y > b.y - b.h - view.labelGap) a.y = b.y - b.h - view.labelGap })
      for (const a of list) a.t.style.transform = `translate(-50%,-100%) translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px)`
    }

    let fps = 60, slow = 0, rolled = 0, half = 0, frame = 0, warned = false
    const world = new THREE.Vector3(), focus = new THREE.Vector3()
    function tick(ms: number) {
      timer.update(ms)
      const real = timer.getDelta(), dt = Math.min(real, 0.05), s = get()
      frame++
      if (real > 0 && real < 0.5) fps = mix(fps, 1 / real, 0.05)
      slow = window.__world?.ready && fps < performanceBudget.slowFps ? slow + real * 1000 : 0
      if (slow > performanceBudget.sampleMs && dpr > performanceBudget.low) { dpr = performanceBudget.low; renderer.setPixelRatio(dpr); size() }
      const now = Object.fromEntries(STOPS.map((id) => [id, nowAt(s, id)])) as Record<StopId, Now>

      if (s.stop !== seen.stop || s.walk !== seen.walk || s.setup !== seen.setup) {
        el.toggleAttribute('data-half', !!s.stop && !s.walk)
        const h = houseOf(s.stop)
        if (s.walk && (!seen.walk || s.stop !== seen.stop) && h?.nav) { const p = h.nav.spawn; Object.assign(eye, { x: p.x, z: p.z, yaw: p.yaw, pitch: 0, y: h.walk!.height(p) }); path = []; asked = null }
        seen = { stop: s.stop, walk: s.walk, setup: s.setup }
        fly()
        dirty = true
      }

      // Truck
      if (lane && ground) {
        const d = lane.sample(now.truck.driven), far = cam.position.distanceTo(truck.position)
        const k = s.stop === 'truck' && !flight ? 1 : clamp(far / scale.truck, 1, scale.truckMax)
        world.set(d.x, level(d), d.z)
        const gone = world.distanceTo(truck.position)
        if (gone > 1e-4 || truck.scale.x !== k) dirty = true
        if (s.stop === 'truck' && !flight && gone < 400) { world.sub(truck.position); cam.position.add(world); ctl.target.add(world); world.add(truck.position) }
        truck.position.copy(world)
        truck.rotation.y = gone > 60 ? d.yaw : truck.rotation.y + wrap(d.yaw - truck.rotation.y) * Math.min(1, dt * 5)
        truck.scale.setScalar(k)
        for (const w of wheels) w.o.rotation.z += (w.dir * (d.d - rolled)) / scale.wheel
        rolled = d.d
        drive(d.d, far < 160 || !!s.stop)
        for (const [body, o] of Object.entries(bodies)) o.visible = body === s.config.truck.body
        load2.show(now.truck.heat, dt)
      }

      // Buildings
      for (const h of houses) {
        const far = cam.position.distanceTo(h.group.position), k = clamp(far / scale.site, 1, scale.siteMax)
        if (Math.abs(k - h.group.scale.x) > 1e-3) { h.group.scale.setScalar(k); dirty = true }
        h.update(dt, now[h.id], { open: s.stop === h.id && !s.walk, near: far < scale.stock, backup: s.config[h.id].backupMin !== null, still, time: ms / 1000 })
        if (h.moved) { dirty = true; h.moved = false }
      }
      if (places) places.visible = !s.stop && !s.walk
      life?.update(dt, { state: s, now, camera: cam, time: ms / 1000 })

      // Camera
      if (s.walk) walkOn(dt)
      if (flight) {
        flight.t = Math.min(1, flight.t + dt / (still ? view.reduced : view.flight))
        const a = flight.from, b = aim(), t = flight.t, e = t * t * t * (t * (t * 6 - 15) + 10), across = a.target.distanceTo(b.target)
        const out = spec()
        out.target.lerpVectors(a.target, b.target, e)
        out.radius = Math.exp(mix(Math.log(a.radius), Math.log(b.radius), e)) + Math.sin(Math.PI * e) * Math.max(0, across * 0.5 - Math.max(a.radius, b.radius) * 0.6)
        out.yaw = a.yaw + wrap(b.yaw - a.yaw) * e
        for (const k of ['polar', 'fov', 'shiftX', 'shiftY'] as const) out[k] = mix(a[k], b[k], e)
        apply(out)
        if (t >= 1) flight = null
      } else if (s.walk) apply(aim())
      else {
        if (!s.stop && s.playing && !still) cam.position.sub(ctl.target).applyAxisAngle(THREE.Object3D.DEFAULT_UP, view.drift * dt).add(ctl.target)
        ctl.update()
      }
      ctl.enabled = !s.walk
      if (ground && !s.walk) cam.position.y = Math.max(cam.position.y, ground.height(cam.position.x, cam.position.z) + view.clearance)
      const r = cam.position.distanceTo(ctl.target), inside = s.walk && !flight
      cam.near = inside ? view.near : Math.max(0.08, r * 0.02)
      cam.far = r * 3 + view.far
      cam.setViewOffset(el.clientWidth, el.clientHeight, shift.x, shift.y, el.clientWidth, el.clientHeight)
      cam.updateProjectionMatrix()
      fog.near = lights.nearFog + r * 1.1
      fog.far = lights.farFog + r * 2.1
      torch.position.copy(cam.position)
      torch.intensity = mix(torch.intensity, s.walk ? 7 : 0, Math.min(1, dt * 3))

      // Shadows follow whatever is being looked at
      const want = clamp(r * 0.72, s.walk ? 45 : 26, 620)
      if (Math.abs(want - half) > half * 0.2) { half = want; Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: half * 6 }); sun.shadow.camera.updateProjectionMatrix(); dirty = true }
      if (sun.target.position.distanceTo(ctl.target) > half * 0.15) { sun.target.position.copy(ctl.target); sun.position.copy(toSun).multiplyScalar(half * 3).add(ctl.target); dirty = true }
      if (dirty && frame % 3 === 0) { renderer.shadowMap.needsUpdate = true; dirty = false }

      // Sensors
      const list = s.stop && !flight ? s.config[s.stop].sensors : [], spreadList: Tag[] = [], home = houseOf(s.stop)
      for (const [id, o] of sensorOf) if (!list.some((q) => q.id === id)) { o.removeFromParent(); sensorOf.delete(id); sensorTags.get(id)?.t.remove(); sensorTags.delete(id) }
      const root = home ? home.group : truck, n = s.stop ? now[s.stop] : null
      const pose = (o: THREE.Object3D, q: { x: number; y: number; z: number; yaw: number }) => { o.position.set(q.x, q.y, q.z); o.rotation.y = q.yaw; o.scale.setScalar(s.walk ? scale.walkSensor : s.stop === 'truck' ? 3 : scale.sensor) }
      if (n && nodeModel) for (const q of list) {
        let o = sensorOf.get(q.id)
        if (!o) { o = nodeModel.clone(true); sensorOf.set(q.id, o); sensorTags.set(q.id, tag('sensor-tag')) }
        if (o.parent !== root) root.add(o)
        // The airport probe is packed with the cartons, so it goes where the pallet goes.
        const packed = home?.id === 'airport' && q.kind === 'stock'
        if (packed) { home.focus('', focus); pose(o, { x: focus.x, y: focus.y - 1.2, z: focus.z, yaw: 0 }) } else pose(o, Number.isFinite(q.x) ? q : home ? home.mount(q.kind, q.room) : q.kind === 'air' ? { x: 3, y: 3, z: 1.2, yaw: 0 } : { x: 1, y: 2.2, z: 1.2, yaw: 0 })
        const k = sensorTags.get(q.id)!, mine = !home || packed || q.room === roomOf(home.id, n.leg.kind)
        write(k, q.kind === 'air' ? 'Air' : 'Probe', mine ? temp(q.kind === 'air' ? n.airC : n.stockC) : 'no cargo here')
        o.getWorldPosition(world).y += o.scale.x * 0.12
        if (put(k, world)) spreadList.push(k)
      }
      if (ghost && (!s.placing || !hover)) ghost.visible = false
      if (s.placing && hover && nodeModel && s.stop) {
        ghost ??= nodeModel.clone(true)
        const p = hit()
        if (ghost.parent !== root) root.add(ghost)
        ghost.visible = !!p
        if (p) pose(ghost, p)
      }
      canvas.style.cursor = s.placing ? 'crosshair' : s.walk ? 'grab' : ''

      // Labels
      if (n && home && !flight && !s.walk) {
        home.focus(SITES[home.id].room, focus)
        write(roomTag, home.id === 'airport' ? 'Pallet' : home.nav?.rooms.find((q) => q.id === SITES[home.id].room)?.name ?? 'Room 1', temp(n.stockC), n.level)
        if (put(roomTag, home.group.localToWorld(focus))) spreadList.push(roomTag)
      } else roomTag.t.hidden = true
      spread(spreadList)
      const labels: Tag[] = []
      for (const id of STOPS) {
        const k = stops[id], q = now[id], h = houseOf(id)
        if (s.stop || !window.__world?.ready) { k.t.hidden = true; continue }
        write(k, SITES[id].name, q.out ? 'over the limit' : q.left !== null ? `${duration(q.left)} left` : temp(q.stockC), q.level)
        if (h) world.copy(h.group.position).y += h.size[1] * h.group.scale.x + view.labelLift
        else world.copy(truck.position).y += 4 * truck.scale.x + view.labelLift
        if (put(k, world)) labels.push(k)
      }
      spread(labels)
      const touch = s.walk && matchMedia('(pointer: coarse)').matches
      if (stick.hidden === touch) stick.hidden = !touch
      renderer.render(scene, cam)
    }

    window.__world = { ready: false, stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, fps: Math.round(fps) }) }
    size()
    build().catch((e) => { console.error(e); if (!dead) setState('failed') })
    renderer.setAnimationLoop((ms) => { try { tick(ms) } catch (e) { if (!warned) { warned = true; console.error(e) } } })
    return () => {
      dead = true
      renderer.setAnimationLoop(null)
      life?.dispose()
      ro.disconnect(); ctl.dispose(); pm.dispose(); room.dispose()
      removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', blur)
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); for (const m of [o.material].flat()) m.dispose() } })
      renderer.dispose(); canvas.remove(); layer.remove()
      delete window.__world
    }
  }, [])

  return (
    <div ref={host} className="world" role="application" aria-label="3D view of the sites and the road between them">
      {state !== 'ready' && <p className="world-note">{state === 'loading' ? 'Building the lane' : 'The 3D view could not start on this device. Forecasts still work.'}</p>}
    </div>
  )
}
