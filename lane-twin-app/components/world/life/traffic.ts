import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { clamp, distance, ease, mix, type Point } from '../ground'
import { random } from '../land'
import { land, scale, yard } from '../look'
import { advance, left } from './motion'
import type { Frame, LifeContext } from './index'

const types = ['car', 'auto', 'bus', 'bike', 'tractor', 'lorry']
const cruise = [10, 6, 8, 9, 5, 7]
const paints = [0xe7e0d3, 0x9aacae, 0xb87552, 0x726c66, 0x477b93, 0xe4b264]

/** Bake node transforms and material colours once. Each type has a body batch
 * and one batch per wheel pivot. */
function batches(source: T.Object3D, count: number, root: T.Group) {
  source.updateMatrixWorld(true)
  const parts = new Map<T.Object3D, T.BufferGeometry[]>()
  source.traverse(o => {
    if (!(o instanceof T.Mesh)) return
    let pivot: T.Object3D | null = o
    while (pivot && !pivot.name.startsWith('wheel-')) pivot = pivot.parent
    pivot ??= source
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    g.applyMatrix4(new T.Matrix4().copy(pivot.matrixWorld).invert().multiply(o.matrixWorld))
    if (!g.attributes.normal) g.computeVertexNormals()
    for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a)
    const color = new T.Color().copy(o.material.color ?? new T.Color())
    const rgb = new T.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)
    for (let i = 0; i < rgb.count; i++) rgb.setXYZ(i, color.r, color.g, color.b)
    g.setAttribute('color', rgb)
    if (!parts.has(pivot)) parts.set(pivot, [])
    parts.get(pivot)!.push(g)
  })
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .76 })
  const tint = new T.Color()
  const list = Array.from(parts, ([pivot, pieces]) => {
    const geo = mergeGeometries(pieces)
    for (const piece of pieces) piece.dispose()
    geo.computeBoundingBox()
    const mesh = new T.InstancedMesh(geo, mat, count)
    mesh.frustumCulled = false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.count = 0
    root.add(mesh)
    const wheel = pivot !== source
    const radius = wheel ? Math.max(.12, geo.boundingBox!.getSize(new T.Vector3()).y / 2) : 0
    if (!wheel) mesh.setColorAt(0, tint)
    return { mesh, radius, local: pivot.matrixWorld.clone() }
  })
  const matrix = new T.Matrix4(), spin = new T.Matrix4()
  const size = new T.Box3().setFromObject(source).getSize(new T.Vector3())
  return {
    length: size.x, width: size.z,
    reset() { for (const b of list) b.mesh.count = 0 },
    put(pose: T.Matrix4, travel: number, paint: number) {
      for (const b of list) {
        matrix.multiplyMatrices(pose, b.local)
        if (b.radius) matrix.multiply(spin.makeRotationZ(travel / b.radius))
        else b.mesh.setColorAt(b.mesh.count, tint.setHex(paint).lerp(white, .51))
        b.mesh.setMatrixAt(b.mesh.count++, matrix)
      }
    },
    upload() {
      for (const { mesh } of list) {
        mesh.instanceMatrix.needsUpdate = true
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      }
    },
    dispose() { for (const b of list) { b.mesh.dispose(); b.mesh.geometry.dispose() } mat.dispose() },
  }
}
const CLEAR_END = 34
const white = new T.Color(0xffffff)
type Model = ReturnType<typeof batches>

// A uniformly spaced lookup table avoids allocating samples or re-scanning
// long road polylines every frame. Sample elevations only during setup.
function track(c: LifeContext, path: Point[], highway: boolean) {
  let length = 0
  const table: T.Vector3[] = []
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], end = length + distance(a, b)
    while (table.length < end) {
      const t = (table.length - length) / (end - length)
      const p = { x: mix(a.x, b.x, t), z: mix(a.z, b.z, t) }
      table.push(new T.Vector3(p.x, highway ? c.level(p) : c.ground.height(p.x, p.z) + .16, p.z))
    }
    length = end
  }
  return {
    length: table.length - 1,
    at(d: number, out: T.Vector3) {
      const u = clamp(d, 0, table.length - 1), i = Math.floor(u)
      return out.copy(table[i]).lerp(table[Math.min(i + 1, table.length - 1)], u - i)
    },
  }
}

export async function traffic(c: LifeContext) {
  const root = new T.Group(), rng = random(yard.seed + 41)
  const sources = await Promise.all(types.map(t => c.load('veh-' + t).catch(() => null)))
  const available = sources.flatMap((s, i) => s ? [i] : [])
  if (!available.length) return
  const paths = c.lanes.map(l => track(c, l.path, true))
  for (const line of c.roads) {
    if (paths.length >= c.lanes.length + 18) break
    let length = 0
    for (let i = 1; i < line.length; i++) length += distance(line[i-1], line[i])
    if (length > 110) paths.push(track(c, line, false))
  }
  const fleets = paths.flatMap((path, index) => {
    const highway = index < c.lanes.length
    if (path.length < 35) return []
    const count = highway ? Math.max(2, Math.floor(path.length / 59)) : Math.max(1, Math.floor(path.length / 225))
    return [1,-1].map(sign => ({
      path, sign, index, highway,
      cars: Array.from({ length: count }, (_, i) => {
        const type = available[Math.floor(rng() * available.length)]
        return { type, d: (i + .32 + rng() * .33) * path.length / count, travel: 0,
          speed: cruise[type] * (.9 + rng() * .2), paint: paints[Math.floor(rng() * paints.length)],
          scale: 1, half: 0, next: 0, show: true, slot: i }
      }),
    }))
  })
  const models = new Map<number, Model>()
  for (const i of available) {
    let count = 0
    for (const f of fleets) for (const car of f.cars) if (car.type === i) count++
    if (count) models.set(i, batches(sources[i]!, count, root))
  }
  c.scene.add(root)
  const a = new T.Vector3(), b = a.clone(), p = a.clone(), truck = a.clone(), forward = a.clone()
  const offset = { x: 0, z: 0 }, pose = new T.Matrix4(), rot = new T.Matrix4()
  const all = Array.from(models.values())
  return {
    update(dt: number, s: Frame) {
      for (const model of all) model.reset()
      const dTruck = s.now.truck.driven * (paths[0]?.length ?? 0)
      if (c.lanes.length) {
        paths[0].at(dTruck, truck)
        paths[0].at(dTruck+4,forward).sub(paths[0].at(dTruck-4,a)).setY(0).normalize()
      }
      const truckSize = s.state.stop === 'truck' ? 1 : clamp(truck.distanceTo(s.camera.position) / scale.truck, 1, scale.truckMax)
      for (const f of fleets) {
        const { length } = f.path
        for (const car of f.cars) {
          f.path.at(car.d, p)
          const far = p.distanceTo(s.camera.position)
          car.scale = clamp(far / scale.truck, 1, s.state.stop ? 1.2 : scale.truckMax * .54) * (f.highway ? 1 : .65)
          car.half = models.get(car.type)!.length * car.scale * .5
          car.show = !(car.slot % 2 && far > 350) && !(f.index >= c.lanes.length + 9 && far > 550)
        }
        for (const car of f.cars) {
          let gap = Infinity
          for (const lead of f.cars) {
            if (lead === car) continue
            const d = ((lead.d - car.d) * f.sign + length) % length
            gap = Math.min(gap, d - car.half - lead.half)
          }
          if (f.index === 0 && f.sign > 0 && car.d < dTruck)
            gap = Math.min(gap, dTruck - car.d - car.half - 6.5 * truckSize)
          f.path.at(car.d, p)
          let approach = 1
          for (const h of c.houses) approach = Math.min(approach, clamp((distance(p,h.group.position) - 36) / 70, .29, 1))
          car.next = advance(dt, car.speed * approach, gap)
        }
        for (const car of f.cars) {
          car.travel += car.next / car.scale
          car.d = (car.d + f.sign * car.next + length) % length
          if (!car.show) continue
          // Two roads meet at the terminal gate, so background traffic leaves before the shared stretch.
          if (f.highway && Math.min(car.d, length - car.d) < CLEAR_END + car.half) continue
          const model = models.get(car.type)!
          f.path.at(car.d, p)
          const clearance = 6.5 * truckSize + car.half + .5
          const separation = c.lanes.length ? distance(p,truck) : Infinity
          const look = f.sign * Math.max(2, car.half * .7)
          f.path.at(car.d - look, a)
          f.path.at(car.d + look, b)
          const dx = b.x - a.x, dz = b.z - a.z
          const width = f.highway ? land.route : land.street
          const halfWidth = model.width * car.scale * .5
          // Oncoming vehicles ease left around the centre-running hero truck.
          // Following traffic already observes the stop line above.
          const normal = Math.max(width * .25, halfWidth * 1.06)
          const pass = f.index===0 && f.sign<0 ? ease(clamp((clearance+14-separation)/14)) : 0
          left(offset, dx, dz, mix(normal,halfWidth + 1.65*truckSize + .35,pass))
          p.x += offset.x
          p.z += offset.z
          if (separation < clearance + 8) {
            // Scrubbing can move the truck across an entire queue in one tick.
            const x=p.x-truck.x, z=p.z-truck.z
            const cross=Math.abs(dx*forward.z-dz*forward.x)/(Math.hypot(dx,dz)||1)
            if (Math.abs(x*forward.x+z*forward.z)<clearance+halfWidth*cross &&
              Math.abs(z*forward.x-x*forward.z)<1.55*truckSize+halfWidth+car.half*cross) continue
          }
          pose.makeRotationY(Math.atan2(dz, -dx)).multiply(rot.makeRotationZ(-Math.atan2(b.y-a.y, Math.hypot(dx,dz))))
          pose.multiply(rot.makeScale(car.scale,car.scale,car.scale)).setPosition(p)
          model.put(pose, car.travel, car.paint)
        }
      }
      for (const model of all) model.upload()
    },
    dispose() { root.removeFromParent(); for (const model of all) model.dispose() },
  }
}
