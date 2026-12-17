import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { initial } from '@/lib/twin/store'
import { nowAt } from '@/lib/twin/derive'
import { road, distance, type Ground } from '../ground'
import { createLife, type Frame } from './index'
import { BUILDING } from '@/lib/twin/nav'
import { Building } from '../site'
import { walker } from '../walk'
import { jobs } from './jobs'
import { routing } from './people'

function site(id: keyof typeof BUILDING) {
  const h = new Building(id)
  const nav = JSON.parse(readFileSync('public/models/'+BUILDING[id]+'.nav.json','utf8'))
  h.nav = nav
  h.walk = walker(nav)
  h.size = nav.size
  if (nav.min) h.middle = { x:(nav.min[0]+nav.max[0])/2,z:(nav.min[2]+nav.max[2])/2 }
  return h
}
describe.each(['potato','vaccine','airport'] as const)('%s assignments',id=>{
  const h=site(id), routes=routing(h)
  it('checks endpoints and connections against the actual site map',()=>{
    const errors: string[]=[]
    for (const job of jobs(h)) {
      for (const seq of [[...job.routine,job.routine[0]],[job.routine[0],...job.alarm,...job.response],[job.routine[0],...job.hall,...job.transfer],[job.routine[0],...job.manual]]) {
        for (let i=1;i<seq.length;i++) {
          const a=seq[i-1],b=seq[i]
          if (a===b) continue
          if (!h.walk!.free(a)||!h.walk!.free(b)||!routes.plan(a,b)) errors.push([a.x,a.z,'to',b.x,b.z].join(' '))
        }
      }
    }
    expect(errors).toEqual([])
  },20000)
})

async function load(name: string) {
  const bytes = readFileSync('public/models/'+name+'.glb')
  const g = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length) as ArrayBuffer,'')
  g.scene.animations = g.animations
  return g.scene
}
it('runs the real rigs, equipment and incidents without a renderer', async()=>{
  const scene = new T.Scene(), houses = [site('potato'), site('vaccine'), site('airport')]
  const camera = new T.PerspectiveCamera()
  const state = initial()
  const line = Array.from({ length:81 },(_,i)=>({x:i*3,z:80}))
  const ground = {height:()=>0} as unknown as Ground
  for (let i=0;i<houses.length;i++) {
    houses[i].group.position.x=i*70
    scene.add(houses[i].group)
  }
  const ctx={scene,houses,ground,lanes:[road(line)],roads:[line],level:()=>0,load,still:false}
  const life = await createLife(ctx)
  const now = { potato:nowAt(state,'potato'),vaccine:nowAt(state,'vaccine'),airport:nowAt(state,'airport'),truck:nowAt(state,'truck') }
  const frame: Frame = { state,now,camera,time:0 }
  const teams = houses.map(h=>h.group.getObjectByName('shift')!.children)
  expect(teams.map(t=>t.length)).toEqual([14,12,16])
  const origin = teams.flat().map(m=>m.position.clone())
  const normal = () => {
    now.potato.leg = {...now.potato.leg,kind:'running'}
    now.vaccine.leg = {...now.vaccine.leg,kind:'running'}
    now.airport.leg = {...now.airport.leg,kind:'cool-room'}
  }
  normal()
  let closest=Infinity,blocked=0
  for (let i=0;i<1850;i++) {
    if (i===300) {
      now.potato.leg.kind='cut'
      now.vaccine.leg.kind='stuck'
      now.airport.leg.kind='apron'
    }
    if (i===430) for (const h of houses) state.action[h.id]={hour:0}
    if (i===1750) normal()
    life.update(.05,frame)
    if (i===299) expect(teams.flat().filter((m,j)=>distance(m.position,origin[j])>1).length).toBeGreaterThan(20)
    if (i===1749) {
      const target = houses.map(h=>jobs(h))
      const delivered = target[0][13].response
      expect(distance(teams[0][13].position,delivered[delivered.length-1])).toBeLessThan(.15)
      for (const j of [0,1]) {
        expect(distance(teams[1][j].position,target[1][j].manual[0])).toBeLessThan(.15)
        expect(houses[2].walk!.roomAt(teams[2][j].position)?.id).toBe('1')
      }
    }
    for (let j=0;j<teams.length;j++) {
      const team=teams[j]
      for (let k=0;k<team.length;k++) {
        const p=team[k].position
        if (!houses[j].walk!.free(p)) blocked++
        for (let l=0;l<k;l++) closest=Math.min(closest,distance(p,team[l].position))
      }
    }
  }
  expect(blocked).toBe(0)
  expect(closest).toBeGreaterThanOrEqual(.79)
  // Walk up to the gate marshal. The local yielding step must clear the eye.
  const marshal = teams[0][12]
  state.stop='potato'
  state.walk=true
  camera.position.copy(marshal.position).addScalar(.1)
  for (let i=0;i<30;i++) life.update(.05,frame)
  expect(distance(marshal.position,camera.position)).toBeGreaterThan(1)
  camera.position.set(700,500,800)
  life.update(.01,frame)
  expect(teams.flat().some(m=>m.visible)).toBe(false)
  life.dispose()
  expect(scene.children).toHaveLength(3)
  const still = await createLife({...ctx,still:true,load: name=>name.startsWith('veh-') && name!=='veh-car' ? Promise.reject(new Error('absent')) : load(name)})
  camera.position.set(0,10,0)
  const crew = houses[0].group.getObjectByName('shift')!
  const start = crew.children.map(m=>m.position.clone())
  for(let i=0;i<12;i++) still.update(1,frame)
  expect(crew.children.map(m=>m.position)).toEqual(start)
  let vehicles=0
  scene.traverse(o=>{ if(o instanceof T.InstancedMesh) vehicles+=o.count })
  expect(vehicles).toBeGreaterThan(0)
  still.dispose()
},30000)
