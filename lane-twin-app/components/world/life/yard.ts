import * as T from 'three'
import { clamp, ease } from '../ground'
import { shade, type Building } from '../site'
import { lights, yard } from '../look'
import type { Frame, LifeContext } from './index'

const flightPeriod = 126

async function apron(c: LifeContext, h: Building) {
  // Building may already have settled these into static props. Replace those
  // instances for the duration of the animation so only one freighter is seen.
  const [plane,tug] = await Promise.all(['air-freighter','air-tug'].map(name=>c.load(name).catch(()=>null)))
  const root = new T.Group()
  h.group.add(root)
  const parked: T.Object3D[] = []
  const anchor = h.nav?.props?.find(p=>p.model==='air-freighter')
  const x = anchor?.x ?? yard.freighter[0], z = anchor?.z ?? yard.freighter[2], y = anchor?.y ?? 1
  for (const prop of h.nav?.props ?? []) {
    if (!(prop.model==='air-freighter' && plane || prop.model==='air-tug' && tug)) continue
    const old=h.solid.children.find(o=>o.visible && Math.abs(o.position.x-prop.x)<.01 && Math.abs(o.position.z-prop.z)<.01)
    if (old) { parked.push(old); old.visible=false }
  }
  const wheels: T.Object3D[]=[]
  if (plane) {
    root.add(shade(plane))
    const door=plane.getObjectByName('cargo-door')
    if (door) door.rotation.x=0
  }
  if (tug) {
    root.add(shade(tug))
    tug.traverse(o=>{ if(o.name.includes('wheel-')) wheels.push(o) })
  }
  const shadowMaterial = new T.MeshBasicMaterial({ color:0x25211e, transparent:true, opacity:.24, depthWrite:false, side:T.DoubleSide })
  const shape = new T.Shape()
  shape.moveTo(-19,0)
  for (const s of [1,-1]) {
    const points = [[-17,1.6],[-5,2],[3,16],[6,16],[2,2],[12,1.4],[17,6],[18,6],[16,.8],[19,0]]
    if (s<0) points.reverse()
    for (const p of points) shape.lineTo(p[0],s*p[1])
  }
  shape.closePath()
  const shadow = new T.Mesh(new T.ShapeGeometry(shape).rotateX(-Math.PI/2),shadowMaterial)
  if (plane) root.add(shadow)
  const [sx,sy,sz] = lights.direction
  return {
    update(time:number,dt:number) {
      if (plane) {
        // Roll away to the west, then return from the east. Position, grade
        // and pitch match at touchdown and when the aircraft stops.
        const t=time%flightPeriod
        const outbound=t<flightPeriod/2
        const travel=Math.max(0,outbound ? t-15 : flightPeriod-t-15)
        const run=travel<9 ? 1.34*travel*travel : 108.54+(travel-9)*24.12
        const lift=Math.max(0,run-32)
        const height=.225*lift*ease(clamp(lift/90))
        const px=x+(outbound ? -run : run)
        plane.visible=run<930
        plane.position.set(px,y+height,z)
        plane.rotation.z=(outbound ? -.155 : .052)*ease(clamp((run-22)/42))
        const dx=px-sx*height/sy, dz=z-sz*height/sy
        const k=h.group.scale.x, base=h.group.position
        const apron=dx>=-30 && dx<=30 && dz>=-52 && dz<-12
        shadow.position.set(dx,apron ? y+.025 : (c.ground.height(base.x+dx*k,base.z+dz*k)-base.y)/k+.095,dz)
        shadow.visible=plane.visible && height<115
        shadowMaterial.opacity=.2*(1-clamp(height/115))
      }
      if (tug) {
        const a=time*.146
        tug.position.set(14+10*Math.cos(a),y,-23+4.8*Math.sin(a))
        tug.rotation.y=Math.atan2(4.8*Math.cos(a),10*Math.sin(a))
        const roll=.146*dt*Math.hypot(10*Math.sin(a),4.8*Math.cos(a))
        for (const wheel of wheels) wheel.rotation.z+=roll/(wheel.name.startsWith('tug') ? .31 : .17)
      }
      if (dt && h.group.scale.x===1) h.moved=true
    },
    dispose() {
      root.removeFromParent()
      for (const prop of parked) prop.visible=true
      shadow.geometry.dispose()
      shadowMaterial.dispose()
    },
  }
}

function gate(h: Building) {
  const root=new T.Group()
  // Two capped exhaust stacks beside the standby plant. No emissions.
  const steel=new T.MeshStandardMaterial({ color:0x817e76, roughness:.7,metalness:.35 })
  const stack=new T.CylinderGeometry(.145,.185,4.65,10)
  const cap=new T.ConeGeometry(.26,.17,10)
  const flues=new T.Group()
  for (const dx of [-.37,.37]) {
    const pipe=new T.Mesh(stack,steel), hood=new T.Mesh(cap,steel)
    pipe.position.set(dx,2.325,0)
    hood.position.set(dx,4.84,0)
    flues.add(pipe,hood)
  }
  flues.position.set(h.middle.x+h.size[0]/2+7,0,h.id==='potato' ? -6 : -4.6)
  h.group.add(flues)
  const pole=new T.Mesh(new T.CylinderGeometry(.024,.032,1.42,7),new T.MeshStandardMaterial({color:0x686762}))
  const cloth=new T.Mesh(new T.PlaneGeometry(1.16,.45,10,2).translate(.58,.43,0),new T.MeshStandardMaterial({
    color:0xd49a51,side:T.DoubleSide,roughness:1,
  }))
  const pos=cloth.geometry.attributes.position as T.BufferAttribute
  pos.setUsage(T.DynamicDrawUsage)
  root.add(pole,cloth)
  root.position.set(h.middle.x+3.3,3.17,h.middle.z+h.size[2]/2+17)
  h.group.add(root)
  return {
    update(time:number) {
      for (let i=0;i<pos.count;i++) {
        const x=pos.getX(i)
        pos.setZ(i,x*(.12*Math.sin(7*x-time*3)+.075*Math.sin(4*x-time*1.7)))
      }
      pos.needsUpdate=true
      cloth.geometry.computeVertexNormals()
    },
    dispose() {
      root.removeFromParent()
      flues.removeFromParent()
      steel.dispose(); stack.dispose(); cap.dispose()
      pole.geometry.dispose(); pole.material.dispose()
      cloth.geometry.dispose(); cloth.material.dispose()
    },
  }
}

export async function yardLife(c: LifeContext) {
  const airport=c.houses.find(h=>h.id==='airport')
  const flight=airport ? await apron(c,airport) : null
  const gates=c.houses.filter(h=>h.id!=='airport').map(gate)
  const wing=new T.BufferGeometry()
  wing.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,.28,.04,.05,.64,0,-.18,.25,.015,-.09,0,0,-.15],3))
  wing.setIndex([0,1,3,1,2,3,0,3,4])
  const feathers=new T.MeshBasicMaterial({color:0x393937,side:T.DoubleSide})
  const birds=Array.from({length:5},(_,i)=>{
    const pair=new T.Group(), l=new T.Mesh(wing,feathers), r=l.clone()
    r.scale.x=-1
    pair.add(l,r)
    c.scene.add(pair)
    return { pair,l,r, origin:c.houses[i%Math.max(1,c.houses.length)]?.group.position ?? c.scene.position }
  })
  let elapsed=0
  return {
    update(dt:number,s:Frame) {
      elapsed+=dt
      flight?.update(elapsed,dt)
      if (dt) for (const flag of gates) flag.update(elapsed)
      for (let i=0;i<birds.length;i++) {
        const {pair,l,r,origin}=birds[i], a=elapsed*.175+i*2.43
        pair.position.set(origin.x+Math.sin(a)*45,origin.y+24+Math.cos(a*3)*2+i,origin.z+Math.cos(a)*34)
        pair.visible=pair.position.distanceTo(s.camera.position)<460
        pair.rotation.y=Math.atan2(45*Math.cos(a),-34*Math.sin(a))
        pair.rotation.z=-.23
        l.rotation.z=.11+.37*Math.sin(elapsed*14+i)*Math.max(0,Math.cos(a*5))
        r.rotation.z=-l.rotation.z
      }
    },
    dispose() {
      flight?.dispose()
      for (const flag of gates) flag.dispose()
      for (const b of birds) b.pair.removeFromParent()
      wing.dispose(); feathers.dispose()
    },
  }
}
