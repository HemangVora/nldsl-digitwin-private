// Orthographic CPU contact sheet from the exported skin. Run with node check.mjs.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { deflateSync, crc32 } from 'node:zlib'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
const data = readFileSync(new URL('../../../public/models/worker.glb',import.meta.url))
const { scene, animations } = await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
const w=1300,h=2450, pixels=Buffer.alloc(h*(3*w+1),222), zbuf=new Float32Array(w*h).fill(-Infinity)
for(let y=0;y<h;y++)pixels[y*(3*w+1)]=0
function tri(a,b,c,col) {
  const u=b.clone().sub(a),v=c.clone().sub(a), n=u.clone().cross(v).normalize()
  const area=u.x*v.y-u.y*v.x
  if(area>=0)return
  const light=.55+.65*Math.max(0,n.x*.44+n.y*.75-n.z*.52)
  for(let y=Math.ceil(Math.min(a.y,b.y,c.y));y<=Math.max(a.y,b.y,c.y);y++)
    for(let x=Math.ceil(Math.min(a.x,b.x,c.x));x<=Math.max(a.x,b.x,c.x);x++){
      const i=((x-a.x)*v.y-(y-a.y)*v.x)/area,j=(u.x*(y-a.y)-u.y*(x-a.x))/area
      if(i<0||j<0||i+j>1)continue
      const z=a.z+i*u.z+j*v.z
      if(z<=zbuf[y*w+x])continue
      zbuf[y*w+x]=z
      for(let k=0;k<3;k++)pixels[y*(3*w+1)+1+x*3+k]=Math.min(255,255*light*col[k])
    }
}
let tris=0
scene.traverse(o=>{if(o.isMesh)tris+=o.geometry.index.count/3})
assert(tris<5000)
assert.deepEqual(animations.map(c=>c.name).sort(),['carry','idle','inspect','push','run','walk','wave'])
const mixer=new T.AnimationMixer(scene)
for(const [row,clip] of animations.entries()){
  scene.getObjectByName('tool-box').visible=clip.name==='carry'
  scene.getObjectByName('tool-tablet').visible=clip.name==='inspect'
  const act=mixer.clipAction(clip).play()
  for(const track of clip.tracks){
    const n=track.getValueSize(), a=track.values
    for(let i=0;i<n;i++)assert(Math.abs(a[i]-a[a.length-n+i])<1e-5,clip.name+' loop seam')
  }
  const running=clip.name==='run'
  if(running||['carry','push','walk'].includes(clip.name)){
    // Flat support between heel strike and toe-off, for each foot.
    for(const side of ['L','R']){
      const contact=[]
      for(let i=running?2:3;i<=(running?4:10);i++){
        mixer.setTime(i/24+(side==='L'?clip.duration/2:0));scene.updateMatrixWorld(true)
        const p=scene.getObjectByName('boot'+side).getWorldPosition(new T.Vector3())
        contact.push(p.z+i*(running?2.6:1.3)/24)
        assert(Math.abs(p.y-.085)<.001)
      }
      assert(Math.max(...contact)-Math.min(...contact)<.001,clip.name+' foot slide')
    }
  }
  console.log(clip.name,clip.duration)
  for(const [j,t] of [0,.125,.25,.5,.75].entries()){
    mixer.setTime(t*clip.duration);scene.updateMatrixWorld(true)
    scene.traverseVisible(m=>{
      if(!m.isMesh)return
      const pts=[]
      for(let i=0;i<m.geometry.attributes.position.count;i++){
        const p=m.getVertexPosition(i,new T.Vector3()).applyMatrix4(m.matrixWorld)
        p.applyAxisAngle(T.Object3D.DEFAULT_UP,[.35,1.16,1.57,-.72,-2.56][j])
        pts.push(new T.Vector3(j*260+130+174*p.x,row*350+324-174*p.y,174*p.z))
      }
      const idx=m.geometry.index.array,col=m.material.color.clone().convertLinearToSRGB().toArray()
      for(let i=0;i<idx.length;i+=3)tri(pts[idx[i]],pts[idx[i+1]],pts[idx[i+2]],col)
    })
  }
  act.stop()
}
function chunk(type,body){
  const b=Buffer.alloc(12+body.length)
  b.writeUInt32BE(body.length);b.write(type,4);body.copy(b,8)
  b.writeUInt32BE(crc32(b.subarray(4,-4)),b.length-4)
  return b
}
const hdr=Buffer.alloc(13)
hdr.writeUInt32BE(w);hdr.writeUInt32BE(h,4);hdr[8]=8;hdr[9]=2
writeFileSync(new URL('contact.png',import.meta.url),Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',hdr),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]))
