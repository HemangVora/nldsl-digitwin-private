"""Fallback exporter for headless macOS. Run with Blender's bundled python3.13 -B."""
import json, struct
from pathlib import Path
import numpy as np
from pattern import bones, meshes, tools, mats, clips, pose
out=Path(__file__).resolve().parents[3]/'public/models/worker.glb'
buf=bytearray()
nodes=[]; access=[]; views=[]; objects=[]; actions=[]
def attr(data,t,integer=False):
    arr=np.array(data,dtype='<u2' if integer else '<f4')
    item=dict(componentType=5123 if integer else 5126,type=t,count=len(arr),bufferView=len(views))
    if t in ('VEC3','SCALAR'):
        item.update(min=np.atleast_1d(arr.min(0)).tolist(),max=np.atleast_1d(arr.max(0)).tolist())
    views.append(dict(buffer=0,byteOffset=len(buf),byteLength=arr.nbytes))
    buf.extend(arr.tobytes())
    buf.extend(bytes(-len(buf)%4))
    access.append(item)
    return len(access)-1

def up(p):return [p[0],p[2],-p[1]]
def bone(b):return list(bones).index(b)
bind=[]
for b,(p,parent) in bones.items():
    if parent:nodes[bone(parent)].setdefault('children',[]).append(len(nodes))
    nodes.append(dict(name=b,translation=up(np.array(p)-(bones[parent][0] if parent else 0))))
    mat=np.eye(4)
    mat[3,:3]=-np.array(up(p))
    bind.append(mat.flatten())
total=0
for name,(verts,faces,weights,colors) in meshes.items():
    if name in tools:nodes[bone('handR')].setdefault('children',[]).append(len(nodes))
    nodes.append(dict(name=name,mesh=len(objects),**(dict(translation=up(tools[name])) if name in tools else dict(skin=0))))
    parts=[]
    for c in dict.fromkeys(colors):
        # Split caps at the seams, keeping radial normals smooth on the fabric.
        used={};indices=[]
        for i,(f,mat) in enumerate(zip(faces,colors)):
            if mat!=c:continue
            ring=[used.setdefault((v,i if len(f)!=4 or name in tools else -1),len(used)) for v in f]
            for j in range(2,len(f)):indices.extend([ring[0],ring[j-1],ring[j]])
        total+=len(indices)//3
        xyz=np.array([up(verts[v]) for v,_ in used])
        normal=np.zeros_like(xyz)
        a,b,d=np.array(indices).reshape(-1,3).T
        cross=np.cross(xyz[b]-xyz[a],xyz[d]-xyz[a])
        for j in (a,b,d):np.add.at(normal,j,cross)
        normal/=np.maximum(1e-10,np.linalg.norm(normal,axis=1)[:,None])
        attrs=dict(POSITION=attr(xyz,'VEC3'),NORMAL=attr(normal,'VEC3'))
        if name not in tools:
            attrs.update(JOINTS_0=attr([([bone(k) for k in weights[v]]+[0]*4)[:4] for v,_ in used],'VEC4',True),
                         WEIGHTS_0=attr([(list(weights[v].values())+[0]*4)[:4] for v,_ in used],'VEC4'))
        parts.append(dict(attributes=attrs,indices=attr(indices,'SCALAR',True),material=list(mats).index(c)))
    objects.append(dict(name=name,primitives=parts))
for clip,count in clips.items():
    times=attr(np.arange(count+1)/24,'SCALAR')
    frames=[pose(clip,i,count) for i in range(count+1)]
    samples=[];channels=[]
    def channel(b,path,data):
        channels.append(dict(sampler=len(samples),target=dict(node=bone(b),path=path)))
        samples.append(dict(input=times,output=attr(data,'VEC3' if path=='translation' else 'VEC4')))
    channel('pelvis','translation',[up(v+bones['pelvis'][0]) for v,_ in frames])
    for b in bones:
        channel(b,'rotation',[up(r[b].v)+[r[b].w] for _,r in frames])
    actions.append(dict(name=clip,channels=channels,samplers=samples))
doc=dict(asset=dict(version='2.0',generator='Lane Twin / people / cpu.py'),scene=0,scenes=[dict(nodes=[0,len(bones)])],
         nodes=nodes,meshes=objects,animations=actions,accessors=access,bufferViews=views,
         skins=[dict(joints=list(range(len(bones))),inverseBindMatrices=attr(bind,'MAT4'),skeleton=0)],
         materials=[dict(name=k,pbrMetallicRoughness=dict(baseColorFactor=v,metallicFactor=0,roughnessFactor=.78)) for k,v in mats.items()],
         buffers=[dict(byteLength=len(buf))])
j=json.dumps(doc,separators=(',',':')).encode()
j+=b' '*(-len(j)%4)
out.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(buf)+len(j),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
print(total,'triangles',out.stat().st_size,'bytes')
assert total<5000
