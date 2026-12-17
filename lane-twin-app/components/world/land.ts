import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { distance, mix, type Ground, type Point, type Road } from './ground'
import { land, palette } from './look'

/** Terrain in its real colours (satellite mosaic), with fine ground detail added up close, cut like a physical model. */
export function landMesh(g: Ground, colour: THREE.Texture) {
  const { grid: n, minX, maxX, minZ, maxZ } = g.meta
  const geo = new THREE.PlaneGeometry(maxX - minX, maxZ - minZ, n - 1, n - 1).rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let k = 0; k < n * n; k++) pos.setY(k, g.heights[k])
  geo.computeVertexNormals()
  const mat = new THREE.MeshStandardMaterial({ map: colour, roughness: 1, metalness: 0 })
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 land;').replace('#include <begin_vertex>', '#include <begin_vertex>\nland = position;')
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 land;
        float spot(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        float cloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(spot(i), spot(i + vec2(1, 0)), f.x), mix(spot(i + vec2(0, 1)), spot(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float px = length(fwidth(land.xz)), close = 1. - smoothstep(.04, .55, px);
        // Beyond the mosaic's own detail: its soft colour, broken into field parcels with furrows.
        vec3 soft = texture2D(map, vMapUv, 7.).rgb;
        vec2 q = mat2(.94, .34, -.34, .94) * land.xz + cloud(land.xz * .03) * 14., cell = floor(q / vec2(19., 13.)), in_ = fract(q / vec2(19., 13.));
        float pick = spot(cell), green = spot(cell + 7.);
        vec3 crop = mix(vec3(.23, .17, .085), mix(vec3(.10, .15, .045), vec3(.21, .22, .07), green), step(.38, pick));
        float rows = .86 + .14 * sin((pick > .6 ? q.x : q.y) * 5.2) * (1. - smoothstep(.1, .5, px));
        float bund = smoothstep(0., .035, min(min(in_.x, 1. - in_.x) * 1.4, min(in_.y, 1. - in_.y)));
        float grain = cloud(land.xz * .5) * .34 + cloud(land.xz * 2.3) * .33 + cloud(land.xz * 11.) * .33;
        vec3 field = mix(soft, crop, .62) * rows * mix(.62, 1., bund) * (.5 + grain * 1.);
        diffuseColor.rgb = mix(diffuseColor.rgb, field * 1.25, close);
        float grey = dot(diffuseColor.rgb, vec3(.3, .55, .15));
        diffuseColor.rgb = mix(vec3(grey), diffuseColor.rgb, ${land.colour.toFixed(2)}) * ${land.bright.toFixed(2)};`)
  }
  const top = new THREE.Mesh(geo, mat)
  top.receiveShadow = top.castShadow = true

  // The cut sides and the table it stands on.
  const rim: number[] = [], shade: number[] = [], index: number[] = [], soil = new THREE.Color(palette.soil), rock = new THREE.Color(palette.rock)
  const edge: number[] = []
  for (let i = 0; i < n; i++) edge.push(i)
  for (let j = 1; j < n; j++) edge.push(j * n + n - 1)
  for (let i = n - 2; i >= 0; i--) edge.push((n - 1) * n + i)
  for (let j = n - 2; j >= 0; j--) edge.push(j * n)
  edge.forEach((k, i) => {
    const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k)
    for (const [h, c] of [[y, soil], [y - 5, soil], [y - 5, rock], [-land.depth, rock]] as const) { rim.push(x, h, z); shade.push(c.r, c.g, c.b) }
    if (i) for (const o of [0, 2]) { const a = i * 4 + o, b = a - 4; index.push(b, a, b + 1, a, a + 1, b + 1) }
  })
  const side = new THREE.BufferGeometry()
  side.setAttribute('position', new THREE.Float32BufferAttribute(rim, 3))
  side.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3))
  side.setIndex(index)
  side.computeVertexNormals()
  const wall = new THREE.Mesh(side, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }))
  const table = new THREE.Mesh(new THREE.CircleGeometry(6000, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: palette.table, roughness: 0.9 }))
  table.position.y = -land.depth
  table.receiveShadow = true
  const group = new THREE.Group()
  group.add(top, wall, table)
  return group
}

/** Points every `step` units along a path, so a ribbon can follow the ground. */
export function resample(path: Point[], step: number) {
  const out: Point[] = [path[0]]
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], n = Math.max(1, Math.ceil(distance(a, b) / step))
    for (let j = 1; j <= n; j++) out.push({ x: mix(a.x, b.x, j / n), z: mix(a.z, b.z, j / n) })
  }
  return out
}
/** Corner cutting, so roads bend instead of snapping. */
export function round(path: Point[], times = 2): Point[] {
  for (let t = 0; t < times; t++) {
    const out = [path[0]]
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i]
      out.push({ x: mix(a.x, b.x, 0.25), z: mix(a.z, b.z, 0.25) }, { x: mix(a.x, b.x, 0.75), z: mix(a.z, b.z, 0.75) })
    }
    out.push(path[path.length - 1])
    path = out
  }
  return path
}

/** One mesh for many ribbons. `along` in uv.x is the distance from the start of each. */
export function ribbons(paths: Point[][], width: number, lift: number, g: Ground, mat: THREE.Material, level?: (p: Point) => number) {
  const pos: number[] = [], uv: number[] = [], index: number[] = []
  for (const p of paths) {
    let d = 0
    const first = pos.length / 3
    p.forEach((q, i) => {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = distance(a, b) || 1
      const nx = (-(b.z - a.z) / l) * (width / 2), nz = ((b.x - a.x) / l) * (width / 2)
      if (i) d += distance(p[i - 1], q)
      for (const s of [1, -1]) { const x = q.x + nx * s, z = q.z + nz * s; pos.push(x, (level ? level(q) : g.height(x, z)) + lift, z); uv.push(d, (s + 1) / 2) }
      if (i) { const k = first + i * 2; index.push(k - 2, k - 1, k, k - 1, k + 1, k) }
    })
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, mat)
  mesh.receiveShadow = true
  return mesh
}

export function flat(color: string, order: number) {
  return new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -order, polygonOffsetUnits: -order })
}

/** Road surface with a dashed centre line. The lime part, up to the truck, is drawn by `drive`. */
export function highway(r: Road, g: Ground, live: boolean, level: (p: Point) => number) {
  const path = resample(r.path, 1.5), group = new THREE.Group()
  group.add(ribbons([path], land.route, 0, g, flat(palette.asphalt, 2), level))
  const dash = flat(palette.paint, 3)
  dash.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float along;').replace('#include <begin_vertex>', '#include <begin_vertex>\nalong = uv.x;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float along;').replace('#include <color_fragment>', `#include <color_fragment>\nif (mod(along, ${land.period.toFixed(1)}) > ${(land.period * 0.5).toFixed(2)}) discard;`)
  }
  group.add(ribbons([path], land.dash, 0.02, g, dash, level))
  // A wide trail reads from above, a thin one from beside the truck.
  const lime = new THREE.MeshBasicMaterial({ color: palette.lime, side: THREE.DoubleSide, toneMapped: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })
  const trails = live ? [land.trail, 0.22].map((w) => ribbons([path], w, 0.04, g, lime, level)) : []
  if (trails.length) group.add(...trails)
  return { group, drive(d: number, close: boolean) {
    trails.forEach((t, k) => {
      t.visible = close === (k === 1)
      const uv = t.geometry.attributes.uv
      let i = 0
      while (i < uv.count / 2 && uv.getX(i * 2) <= d) i++
      t.geometry.setDrawRange(0, Math.max(0, i - 1) * 6)
    })
  } }
}

/** Repeats a model at many places with one draw call per material. */
export function repeat(model: THREE.Object3D, spots: THREE.Matrix4[], paint?: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial) {
  const group = new THREE.Group(), m = new THREE.Matrix4()
  model.updateMatrixWorld(true)
  model.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || !spots.length) return
    const inst = new THREE.InstancedMesh(o.geometry, paint ? paint(o.material) : o.material, spots.length)
    spots.forEach((s, i) => inst.setMatrixAt(i, m.multiplyMatrices(s, o.matrixWorld)))
    inst.castShadow = inst.receiveShadow = true
    inst.computeBoundingSphere()
    group.add(inst)
  })
  return group
}
export const place = (x: number, y: number, z: number, yaw = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(s, s, s))

export function random(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** Draws the parts that never move as one mesh per material. `moves` names the parts to leave alone, with everything inside them. */
export function settle(root: THREE.Object3D, moves: (o: THREE.Object3D) => boolean) {
  root.updateMatrixWorld(true)
  const back = root.matrixWorld.clone().invert(), sets = new Map<string, { mat: THREE.Material; list: THREE.BufferGeometry[] }>(), gone: THREE.Mesh[] = []
  const visit = (o: THREE.Object3D) => {
    if (moves(o)) return
    if (o instanceof THREE.Mesh && !Array.isArray(o.material)) {
      const g = o.geometry as THREE.BufferGeometry, key = `${o.material.uuid} ${Object.keys(g.attributes).sort()} ${!!g.index}`
      if (!sets.has(key)) sets.set(key, { mat: o.material, list: [] })
      sets.get(key)!.list.push(g.clone().applyMatrix4(back.clone().multiply(o.matrixWorld)))
      gone.push(o)
    }
    o.children.forEach(visit)
  }
  root.children.forEach(visit)
  const made = [...sets.values()].map(({ mat, list }) => ({ mat, geo: mergeGeometries(list) }))
  if (made.some((m) => !m.geo)) return
  for (const o of gone) if (o.children.length) o.geometry = new THREE.BufferGeometry(); else o.removeFromParent()
  for (const { mat, geo } of made) { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; root.add(m) }
}

/** A route planned through a town can drive in and back out the same way. Cuts such detours. */
export function straighten(path: Point[], near = 2.5, reach = 60) {
  const out: Point[] = []
  for (let i = 0; i < path.length; i++) {
    out.push(path[i])
    let along = 0, skip = i
    for (let j = i + 1; j < path.length && along < reach; j++) {
      along += distance(path[j - 1], path[j])
      if (along > near * 3 && distance(path[i], path[j]) < near) skip = j
    }
    i = skip
  }
  return out
}
