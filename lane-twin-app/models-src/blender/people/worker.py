import bpy
from pathlib import Path
from math import sin, cos, pi, acos, sqrt, atan2
from mathutils import Matrix, Vector, Quaternion

here = Path(__file__).resolve().parent
import sys
sys.path.insert(0,str(here))
from pattern import mats, meshes, tools, bones, clips, pose
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 24
link = scene.collection.objects.link
for name,rgba in mats.items():
    m=bpy.data.materials.new(name)
    m.diffuse_color=rgba
    m.roughness=.53 if name in ('helmet','screen') else .86
    mats[name]=m

rig = bpy.data.objects.new('Porter', bpy.data.armatures.new('Skeleton'))
link(rig)
bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
def bone(name, p, parent=None):
    b=rig.data.edit_bones.new(name)
    b.head=p
    b.tail=Vector(p)+Vector((0,0,.08))
    if parent: b.parent=rig.data.edit_bones[parent]

for name,(p,parent) in bones.items(): bone(name,p,parent)
bpy.ops.object.mode_set(mode="OBJECT")
def finish(name):
    verts,faces,weights,colors=meshes[name]
    me=bpy.data.meshes.new(name)
    me.from_pydata(verts,[],faces)
    me.update()
    for color in dict.fromkeys(colors): me.materials.append(mats[color])
    for f,c in zip(me.polygons,colors):
        f.material_index=me.materials.find(c)
        f.use_smooth=len(f.vertices)==4
    obj=bpy.data.objects.new(name,me)
    link(obj)
    if name=='uniform':
        groups={b.name: obj.vertex_groups.new(name=b.name) for b in rig.data.bones}
        for i,w in enumerate(weights):
            for k,v in w.items(): groups[k].add([i],v,'REPLACE')
        obj.modifiers.new('Deform','ARMATURE').object=rig
        obj.parent=rig
    verts.clear();faces.clear();weights.clear();colors.clear()
    return obj

body=finish('uniform')
def tool(name,offset):
    obj=finish(name)
    obj.parent=rig
    obj.parent_type='BONE'
    obj.parent_bone='handR'
    obj.matrix_basis=rig.data.bones['handR'].matrix_local.to_3x3().inverted().to_4x4() @ Matrix.Translation(Vector(offset)-Vector((0,0,.08)))
    return obj
carton=tool('tool-box',tools['tool-box'])
tablet=tool('tool-tablet',tools['tool-tablet'])
P='pelvis'
basis=rig.data.bones[P].matrix_local.to_quaternion()
Z=lambda a: Quaternion((0,0,1),a)
rig.animation_data_create()
for name,count in clips.items():
    act=bpy.data.actions.new(name)
    act.use_fake_user=True
    rig.animation_data.action=act
    for i in range(count+1):
        translation,rot=pose(name,i,count)
        rig.pose.bones[P].location=basis.inverted()@translation
        for b,q in rot.items():
            p=rig.pose.bones[b]
            p.rotation_quaternion=basis.inverted()@q@basis
            if p.rotation_quaternion.w<0:p.rotation_quaternion.negate()
        for p in rig.pose.bones:
            p.keyframe_insert('rotation_quaternion',frame=i)
        rig.pose.bones[P].keyframe_insert('location',frame=i)
scene.frame_set(0)
bpy.ops.export_scene.gltf(filepath=str(here.parents[2]/'public/models/worker.glb'),
    export_format='GLB',export_animations=True,export_animation_mode='ACTIONS',
    export_force_sampling=True,export_frame_range=False,export_yup=True,
    export_skins=True,export_leaf_bone=False)

# Snapshot the evaluated skin at five times, including a profile, in a single render.
for row,(name,count) in enumerate(clips.items()):
    rig.animation_data.action=bpy.data.actions[name]
    for col,frac in enumerate((0,.125,.25,.5,.75)):
        scene.frame_set(round(count*frac))
        deps=bpy.context.evaluated_depsgraph_get()
        mat=Matrix.Translation(((col-2)*1.49,0,(3-row)*2.08-.81))@Z([.47,1.24,1.57,-.61,-2.42][col])
        for ob in [body]+([carton] if name=='carry' else [tablet] if name=='inspect' else []):
            ev=ob.evaluated_get(deps)
            snap=bpy.data.objects.new(name,bpy.data.meshes.new_from_object(ev))
            link(snap)
            snap.matrix_world=mat@ev.matrix_world
    label=bpy.data.curves.new(name,'FONT')
    label.body=name
    label.size=.245
    o=bpy.data.objects.new(name,label)
    link(o)
    o.location=(-5,0,(3-row)*2.08)
    o.rotation_euler.x=pi/2
    label.materials.append(mats['rubber'])
for ob in (body,tablet,carton):ob.hide_render=True
cam=scene.camera=bpy.data.objects.new('Check',bpy.data.cameras.new('Check'))
link(cam)
cam.location=(-.62,-16,0)
cam.rotation_euler.x=pi/2
cam.data.type='ORTHO'
cam.data.ortho_scale=14.6
scene.render.engine='BLENDER_WORKBENCH'
sh=scene.display.shading
sh.light='STUDIO'
sh.color_type='MATERIAL'
sh.show_cavity=True
sh.cavity_type='WORLD'
scene.world=bpy.data.worlds.new('Paper')
scene.world.color=(.55,.55,.55)
sh.background_type='WORLD'
scene.view_settings.view_transform='Standard'
scene.render.resolution_x=1240
scene.render.resolution_y=2020
scene.render.resolution_percentage=100
scene.render.filepath=str(here/'contact.png')
bpy.ops.render.render(write_still=True)
