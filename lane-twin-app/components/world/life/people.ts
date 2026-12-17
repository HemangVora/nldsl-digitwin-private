import * as T from 'three'
import type { Frame, LifeContext } from './index'
import { distance, mix, type Point } from '../ground'
import { random, settle } from '../land'
import { scale, yard } from '../look'
import type { Building } from '../site'
import { jobs, type Stop } from './jobs'
import { left, travelMetres, turn, type Rest, type Travel } from './motion'
import { workers } from './worker'

type Worker = ReturnType<NonNullable<Awaited<ReturnType<typeof workers>>>['make']>
type Crew = ReturnType<typeof crew>
type Mode = 'routine' | 'alarm' | 'response' | 'manual' | 'hall' | 'transfer'

/** Some gates are beyond the six metre padding on the building's grid.
 * Join the nearest yard cell only over checked, continuous walkable ground. */
export function routing(h: Building) {
  const walk = h.walk!, nav = h.nav!
  const rects = [...nav.ramps, ...nav.floors]
  const maxZ = Math.max(nav.spawn.z, ...rects.map(r => r.maxZ)) + 5
  const maxX = Math.max(nav.spawn.x, ...rects.map(r => r.maxX)) + 5
  const edge = (p: Point) => ({ x: Math.min(p.x,maxX), z: Math.min(p.z,maxZ) })
  const test = { x:0, z:0 }
  function clear(a: Point,b: Point) {
    const n = Math.ceil(distance(a,b)/.09)
    let level = walk.height(a)
    for (let i=1; i<=n; i++) {
      test.x = mix(a.x,b.x,i/n)
      test.z = mix(a.z,b.z,i/n)
      const y = walk.height(test)
      if (!walk.free(test) || Math.abs(level-y) > .45) return false
      level = y
    }
    return true
  }
  function plan(a: Point,b: Point) {
    const via = walk.path(edge(a),edge(b))
    if (!via || !clear(a,via[0]) || !clear(via[via.length-1],b)) return null
    if (via.length>1 && clear(a,via[1])) via.shift()
    if (via.length>1 && clear(via[via.length-2],b)) via.pop()
    via.push(b)
    return via
  }
  return { plan, clear }
}

function equipment(source: T.Object3D | null, parent: T.Object3D) {
  const obj = source?.clone() ?? new T.Group()
  const wheels: T.Object3D[] = []
  obj.traverse(o => { if (o.name.startsWith('wheel-')) wheels.push(o) })
  const mast = obj.getObjectByName('mast-inner'), carriage = obj.getObjectByName('carriage')
  parent.add(obj)
  return { obj, wheels, mast, carriage }
}

type Props = { trolley: T.Object3D | null; forklift: T.Object3D | null; generator: T.Object3D | null; sack: T.Object3D | null; pallet: T.Object3D | null }

function crew(h: Building, make: (i: number, sack: T.Object3D | null) => Worker, props: Props, rng: () => number) {
  const root = new T.Group(), walk = h.walk!, routes = routing(h)
  root.name='shift'
  h.group.add(root)
  const people = jobs(h).map((job,i) => {
    const born = job.routine[0]
    const node = new T.Group()
    node.position.set(born.x,walk.height(born)+.022,born.z)
    node.rotation.y = born.yaw
    root.add(node)
    const worker = make(i,h.id === 'potato' ? props.sack : null)
    node.add(worker.body)
    const kit = job.lift ? equipment(props.forklift,node) :
      job.routine.some(q => q.gait === 'push') || (h.id === 'airport' && i === 0) ? equipment(props.trolley,node) : null
    let freight: T.Object3D | null = null
    if (kit && job.lift && props.forklift) {
      worker.body.position.set(0,.245,-.43)
      worker.body.scale.setScalar(.97)
      if (h.id !== 'airport' && props.generator) {
        freight = props.generator.clone()
        freight.scale.setScalar(.61)
        freight.position.set(0,.1,1.43)
        freight.visible = false
        kit.obj.add(freight)
      }
    } else if (kit) {
      kit.obj.position.z = .77
      kit.obj.visible = false
      if (h.id === 'airport' && i === 0 && props.pallet) {
        const load = props.pallet.clone()
        load.scale.setScalar(.19)
        load.position.set(0,.02,.25)
        kit.obj.add(load)
      }
    }
    const cart = !job.lift && job.routine[0].gait==='push'
    if (cart && kit) kit.obj.visible=true
    const driver = job.lift && !!props.forklift
    worker.play(driver ? 'drive' : born.pose,0)
    return { worker, job, node, kit, freight, driver, cart, wait: rng()*born.wait,
      stop: 1, mode:'routine' as Mode, schedule:job.routine, path:null as Point[] | null,
      leg:0, pose:born.pose as Rest | Travel, lift:0, blocked:0, at:born as Stop | null,
      cache:new Map<Stop,Point[]>(), parked:false, yaw:born.yaw }
  })
  const visitor = new T.Vector3(), position = new T.Vector3(), next = { x:0,z:0 }
  function safe(me: typeof people[number], dx: number, dz: number) {
    const p = me.node.position
    next.x=p.x+dx
    next.z=p.z+dz
    if (!routes.clear(p,next)) return false
    for (const other of people) {
      if (other===me) continue
      const q = other.node.position
      const d = distance(next,q)
      if (d < (me.driver || other.driver ? 1.32 : .8) && d <= distance(p,q)) return false
    }
    if (distance(next,visitor)<1.15 && distance(next,visitor)<=distance(p,visitor)) return false
    p.set(next.x,walk.height(next)+.022,next.z)
    return true
  }
  function move(me: typeof people[number], goal: Stop, dt: number) {
    const p = me.node.position
    const travel = travelMetres(dt,me.wait,goal.gait)
    me.wait = Math.max(0,me.wait-dt)
    const near = distance(p,visitor)
    if (near < 1.1 && !me.driver) {
      const angle = Math.atan2(p.x-visitor.x,p.z-visitor.z)
      for (let i=0;i<5;i++) {
        const dir = angle + (i%2 ? 1 : -1)*Math.ceil(i/2)*.68
        if (safe(me, Math.sin(dir)*dt*1.7,Math.cos(dir)*dt*1.7)) {
          me.at=null
          me.yaw=dir
          me.pose='walk'
          me.path=null
          break
        }
      }
      return
    }
    if (!travel || me.parked || !me.path) {
      if (me.pose==='walk') me.pose='idle'
      return
    }
    const q = me.path[me.leg], d = distance(p,q)
    const angle = Math.atan2(q.x-p.x,q.z-p.z)
    if (d > .001) {
      const step = Math.min(d,travel)
      me.yaw = angle
      if (!safe(me, (q.x-p.x)*step/d,(q.z-p.z)*step/d)) {
        me.blocked += dt
        if (me.blocked > .22 && !me.driver) {
          // Pass on the left. In a narrow aisle the blocked walker waits.
          const side = angle + Math.PI*.55
          if (safe(me,Math.sin(side)*step,Math.cos(side)*step)) {
            me.yaw=side
            me.at=null
            me.pose='walk'
            if (me.blocked>1.02) { me.path=null; me.blocked=0 }
            return
          }
        }
        if (me.blocked>1.5) { me.path=null; me.blocked=0; me.wait=.3 }
        me.pose='idle'
        return
      }
      me.at=null
      me.blocked=0
      me.pose=goal.gait
      if (d>step+.001) return
    }
    if (++me.leg<me.path.length) return
    me.at=goal
    me.path=null
    me.yaw=goal.yaw
    me.wait=goal.wait
    me.pose=goal.pose
    if (++me.stop===me.schedule.length) {
      me.parked=me.mode!=='routine'
      me.stop=me.parked ? me.stop-1 : 0
    }
  }
  let cursor=0, shadowTime=0
  function planOne() {
    for (let i=0;i<people.length;i++) {
      const m=people[cursor++%people.length]
      if (m.path || m.parked || m.wait>.2) continue
      const goal=m.schedule[m.stop]
      m.path=routes.plan(m.node.position,goal)
      m.leg=0
      if (m.path && m.mode==='routine' && m.at===m.job.routine[1-m.stop]) m.cache.set(goal,m.path)
      if (!m.path) m.wait=1
      return true
    }
    return false
  }
  function update(dt: number,s: Frame) {
    const n=s.now[h.id], kind=n.leg.kind, a=s.state.action[h.id]
    const trouble=kind==='cut'||kind==='cut-open'||kind==='stuck'||kind==='apron'||kind==='hall'
    const accepted=a && s.state.hour>=a.hour
    const mode: Mode = !trouble ? 'routine'
      : kind==='hall' ? (accepted ? 'transfer' : 'hall')
      : !accepted ? 'alarm' : kind==='stuck' ? 'manual' : 'response'
    if (s.state.walk && s.state.stop===h.id) visitor.copy(s.camera.position).sub(h.group.position).divideScalar(h.group.scale.x)
    else visitor.set(Infinity,0,Infinity)
    let near=false
    for (const m of people) {
      const p=m.node.position
      position.copy(p).multiplyScalar(h.group.scale.x).add(h.group.position)
      const d=position.distanceTo(s.camera.position)
      m.node.visible=d<420 && !(s.state.walk && d<1.6)
      if (d>=scale.stock || !dt) continue
      near=true
      if (m.mode!==mode) {
        m.mode=mode
        m.schedule=m.job[mode]
        m.stop=0
        m.parked=false
        m.wait=m.blocked=0
        m.path=null
        m.pose='idle'
      }
      const goal=m.schedule[m.stop]
      if (!m.path && m.at===m.job.routine[1-m.stop] && mode==='routine') {
        m.path=m.cache.get(goal) ?? null
        m.leg=0
      }
      move(m,goal,dt)
      m.node.rotation.y=turn(m.node.rotation.y,m.yaw,dt)
      m.worker.play(m.driver ? 'drive' : m.pose,dt)
      if (m.kit) {
        const kit=m.kit
        kit.obj.visible=m.driver || m.pose==='push' || (m.cart && mode==='routine')
        if (m.driver) {
          const loaded=mode==='response' && m.stop>0
          if (m.freight) m.freight.visible=loaded && !(m.parked && s.state.config[h.id].backupMin!==null)
          m.lift=mix(m.lift,m.wait>0 && !m.parked ? .89 : loaded && !m.parked ? .24 : .04,dt*2)
          if (kit.mast) kit.mast.position.y=m.lift*.5
          if (kit.carriage) kit.carriage.position.y=m.lift
          if (m.freight) m.freight.position.y=.1+m.lift
        }
        if (m.pose==='walk' || m.pose==='push') for (const wheel of kit.wheels)
          wheel.rotation.x+=dt*1.3/(m.driver ? .22 : .13)
      }
    }
    if (near && (shadowTime+=dt)>.12) {
      h.moved=true
      shadowTime=0
    }
    return near
  }
  return { update, planOne, dispose() { root.removeFromParent() } }
}

/** Use the nearest long verge outside each town. Smooth the offset at bends. */
function verges(c: LifeContext) {
  const paths: Point[][]=[]
  const offset={ x:0,z:0 }
  for (const h of c.houses) {
    let best=Infinity, chosen: Point[] | undefined, start=0
    for (const line of c.roads) for (let i=0;i+6<line.length;i+=3) {
      const d=distance(h.group.position,line[i])
      if (d>=best || distance(line[i],line[i+6])<10 || paths.some(p=>distance(p[0],line[i])<25)) continue
      best=d
      chosen=line
      start=i
    }
    if (chosen) {
      const line=chosen.slice(start,start+7)
      paths.push(line.map((p,i)=>{
        const a=line[Math.max(0,i-1)], b=line[Math.min(6,i+1)]
        left(offset,b.x-a.x,b.z-a.z,2.2)
        return { x:p.x+offset.x,z:p.z+offset.z }
      }))
    }
  }
  return paths
}

export async function people(c: LifeContext) {
  const [pool, trolley, forklift, generator, sack, pallet] = await Promise.all([
    workers(c.load), ...['kit-trolley','kit-forklift','kit-generator','potato-bag','air-pallet'].map(name=>c.load(name).catch(()=>null)),
  ] as const)
  if (!pool) return
  const rng=random(yard.seed+17)
  const owned = new Set<T.BufferGeometry>()
  for (const o of [trolley,forklift,generator,sack,pallet]) if (o) {
    const shared=new Set<T.BufferGeometry>()
    o.traverse(p=>{ if (p instanceof T.Mesh) shared.add(p.geometry) })
    settle(o,x=>/wheel-|mast-inner|carriage/.test(x.name))
    o.traverse(p=>{ if (p instanceof T.Mesh && !shared.has(p.geometry)) owned.add(p.geometry) })
  }
  const crews: Crew[]=[]
  for (const h of c.houses) if (h.walk && h.nav) crews.push(crew(h,pool.make,{trolley,forklift,generator,sack,pallet},rng))
  // Three pedestrians on the verge at the town ends of secondary roads.
  const town = verges(c).map((line,i)=>{
    const w=pool.make(i,null)
    c.scene.add(w.body)
    w.play('walk',0)
    return { w,line,leg:1,dir:1,t:0 }
  })
  const ready = new Uint8Array(crews.length)
  let first=0
  return {
    update(dt: number,s: Frame) {
      for (let i=0;i<crews.length;i++) ready[i]=+crews[i].update(dt,s)
      for (let i=0;i<crews.length;i++) {
        const k=first++%crews.length
        if (ready[k] && crews[k].planOne()) break
      }
      for (const m of town) {
        const a=m.line[m.leg-m.dir], b=m.line[m.leg], length=distance(a,b)||1
        const body=m.w.body
        const x=mix(a.x,b.x,m.t), z=mix(a.z,b.z,m.t)
        body.position.set(x,c.ground.height(x,z),z)
        const far=body.position.distanceTo(s.camera.position)
        body.visible=far<420
        if (far>=scale.stock || !dt) continue
        body.rotation.y=turn(body.rotation.y,Math.atan2(b.x-a.x,b.z-a.z),dt)
        m.w.play('walk',dt)
        m.t+=dt*1.3/length
        if (m.t>=1) {
          if (m.leg===6||m.leg===0) m.dir*=-1
          m.leg+=m.dir
          m.t=0
        }
      }
    },
    dispose() {
      for (const team of crews) team.dispose()
      for (const m of town) m.w.body.removeFromParent()
      for (const g of owned) g.dispose()
      pool.dispose()
    },
  }
}
