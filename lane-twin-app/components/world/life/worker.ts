import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Load } from '../site'
import type { Rest, Travel } from './motion'

type Pose = Travel | Rest | 'drive'

export async function workers(load: Load) {
  // World.load normally returns a plain scene clone, dropping the glTF clip list.
  let model = typeof window === 'undefined' ? await load('worker').catch(() => null) : null
  if (!model?.animations.length) {
    const gltf = await new GLTFLoader().loadAsync('/models/worker.glb').catch(() => null)
    if (!gltf) return
    model = gltf.scene
    model.animations = gltf.animations
  }
  const template = model
  const skins: T.SkinnedMesh[] = []
  template.traverse(o => { if (o instanceof T.SkinnedMesh) skins.push(o) })
  if (!skins.length) return
  // A plain Object3D.clone keeps the original skeleton references.
  const base = skins[0], skeleton = base.skeleton.clone()
  skeleton.bones = skeleton.bones.map(b => template.getObjectByName(b.name) as T.Bone)
  base.bind(skeleton, base.bindMatrix)
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: .84 })
  const variants = [
    { helmet: 0xfac048, shirt: 0x386081, skin: 0x985637 },
    { helmet: 0xf4ede1, shirt: 0x667476, skin: 0x784531 },
    { helmet: 0xe99829, shirt: 0x354859, skin: 0xb17349 },
  ]
  // One draw per uniform. Colours remain individually editable in the GLB.
  const uniforms = variants.map(palette => {
    const parts = skins.map(mesh => {
      const g = mesh.geometry.clone(), mat = mesh.material as T.MeshStandardMaterial
      const color = mat.name in palette ? new T.Color(palette[mat.name as keyof typeof palette]) : mat.color
      const rgb = new T.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)
      for (let i = 0; i < rgb.count; i++) rgb.setXYZ(i, color.r, color.g, color.b)
      return g.setAttribute('color', rgb)
    })
    const geo = mergeGeometries(parts)
    for (const p of parts) p.dispose()
    return geo
  })
  for (const skin of skins.slice(1)) skin.removeFromParent()
  base.material = material
  base.geometry = uniforms[0]
  base.castShadow = true
  const instances: T.Skeleton[] = []
  function make(index: number, sack: T.Object3D | null) {
    const body = clone(template)
    body.traverse(o => {
      if (o instanceof T.SkinnedMesh) {
        instances.push(o.skeleton)
        o.geometry = uniforms[index % uniforms.length]
        o.boundingSphere = new T.Sphere(new T.Vector3(0,.9,0), 1.3)
      }
    })
    const box = body.getObjectByName('tool-box')!, tablet = body.getObjectByName('tool-tablet')!
    if (sack) {
      box.clear()
      if (box instanceof T.Mesh) box.geometry = empty
      const bag = sack.clone()
      bag.scale.set(.46,.98,.54)
      bag.rotation.x = Math.PI / 2
      bag.position.z = -.127
      box.add(bag)
    }
    const mixer = new T.AnimationMixer(body)
    const actions = new Map(template.animations.map(clip => [clip.name, mixer.clipAction(clip)]))
    let last: Pose | undefined
    const seat = () => {
      // The driver's hips sit on the seat. Feet rest in the footwell, hands at the wheel.
      body.getObjectByName('pelvis')!.position.set(0,.91,0)
      for (const s of ['L','R']) {
        body.getObjectByName('thigh'+s)!.rotation.set(-1.46,0,0)
        body.getObjectByName('shin'+s)!.rotation.set(1.4,0,0)
        body.getObjectByName('boot'+s)!.rotation.set(.06,0,0)
        body.getObjectByName('arm'+s)!.rotation.set(-.65,0,0)
        body.getObjectByName('elbow'+s)!.rotation.set(-.8,0,0)
        body.getObjectByName('hand'+s)!.rotation.set(0,0,0)
      }
    }
    function play(pose: Pose, dt: number) {
      if (pose !== last) {
        const act = actions.get(pose === 'drive' ? 'idle' : pose)
        mixer.stopAllAction()
        act?.reset().play()
        if (act && pose !== 'drive') act.time = (index * .317) % act.getClip().duration
        box.visible = pose === 'carry'
        tablet.visible = pose === 'inspect'
        last = pose
        mixer.update(0)
        if (pose === 'drive') seat()
      }
      if (pose !== 'drive' && dt) mixer.update(dt)
    }
    return { body, play }
  }
  const empty = new T.BufferGeometry()
  return { make, dispose() {
    for (const s of instances) s.dispose()
    for (const g of uniforms) g.dispose()
    material.dispose()
    empty.dispose()
  } }
}
