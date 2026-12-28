"""Parting Line • orthographic product illustration, original procedural model.
Blender 4.3 / Cycles. See art-source/README.md before editing.
"""
from pathlib import Path
from math import cos, sin, pi
import os
import bpy
from mathutils import Vector
from bpy import ops
out = Path(os.environ.get('PL_OUTPUT', str(Path(__file__).resolve().parent / 'renders')))
out.mkdir(exist_ok=True, parents=True)
ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = int(os.environ.get("PL_SAMPLES", 76))
scene.cycles.use_denoising = False
scene.cycles.max_bounces = 4
scene.render.resolution_x = int(os.environ.get("PL_WIDTH", 2400))
scene.render.resolution_y = round(scene.render.resolution_x * .70)
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.world = bpy.data.worlds.new("Softbox")
scene.world.color = (.44,.49,.59)
parts={}
active='core'
def finish(o,m,bevel=0,smooth=False):
    parts.setdefault(active,[]).append(o)
    o.data.materials.append(m)
    if bevel:
        mod=o.modifiers.new("Milled edge","BEVEL")
        mod.width=bevel
        mod.segments=4
        mod.harden_normals=True
        mod.limit_method='ANGLE'
    if bevel or smooth:
        if smooth:
            for poly in o.data.polygons: poly.use_smooth=True
        n=o.modifiers.new("Keep flats","WEIGHTED_NORMAL")
        n.keep_sharp=True
    return o
def mat(name,c,rough=.3,metal=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    shader=m.node_tree.nodes.get("Principled BSDF")
    shader.inputs['Base Color'].default_value=(*c,1)
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=rough
    return m
shell=mat('Bone porcelain',(.74,.752,.724),.26)
rim=mat('Warm gray PBT',(.39,.405,.397),.37)
white=mat('Registration',(.97,.959,.903))
red=mat('Glazed vermilion',(.93,.036,.006),.21)
burgundy=mat('Enamel recess',(.267,.013,.005),.33)
black=mat('Graphite',(.021,.024,.026),.35,.45)
rubber=mat('Boot',(.009,.011,.013),.52)
silver=mat('Bright nickel',(.62,.673,.708),.19,.92)
gun=mat('Anodised',(.17,.193,.199),.26,.89)
gold=mat('Phosphor bronze',(.878,.40,.089),.21,.79)
def box(loc,size,m,b=.015,angle=0):
    ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object
    o.dimensions=size
    ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler[1]=angle
    return finish(o,m,b)
def cyl(loc,r,d,m,b=.008,axis='x',v=64):
    rot={'x':(0,pi/2,0),'y':(pi/2,0,0),'z':(0,0,0)}[axis]
    ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=d,rotation=rot,location=loc)
    return finish(bpy.context.object,m,b,v>10)
def disc(start,end,r,m,b=.01,v=64):
    return cyl(((start+end)/2,0,0),r,abs(end-start),m,b,'x',v)
def section(a,b,w,h,c,m,bevel=.04):
    # Octagonal cross-section with proper rectangular flats.
    cross=[(-w,-h+c),(-w+c,-h),(w-c,-h),(w,-h+c),(w,h-c),(w-c,h),(-w+c,h),(-w,h-c)]
    mesh=bpy.data.meshes.new("Die")
    faces=[[i,(i+1)%8,8+(i+1)%8,i+8] for i in range(8)]+[list(reversed(range(8))),list(range(8,16))]
    mesh.from_pydata([(x,y,z) for x in sorted([a,b]) for y,z in cross],[],faces)
    o=bpy.data.objects.new("Die",mesh)
    scene.collection.objects.link(o)
    return finish(o,m,bevel)
def wire(pts,r,m):
    curve=bpy.data.curves.new('Formed wire','CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=r
    curve.bevel_resolution=6
    curve.resolution_u=28
    p=curve.splines.new('BEZIER')
    p.bezier_points.add(len(pts)-1)
    for node,pt in zip(p.bezier_points,pts):
        node.co=pt
        node.handle_left_type='AUTO'
        node.handle_right_type='AUTO'
    o=bpy.data.objects.new('Formed wire',curve)
    scene.collection.objects.link(o)
    return finish(o,m)
def screw(x,y,z,axis,r=.064):
    pos=Vector((x,y,z))
    d={'x':Vector((-1,0,0)),'y':Vector((0,-1,0)),'z':Vector((0,0,1))}[axis]
    cyl(pos,r*1.27,.018,black,.005,axis)
    cyl(pos+d*.01,r,.026,silver,.006,axis)
    cyl(pos+d*.024,r*.54,.009,black,.002,axis,6)
def letters(text,x,y,z,size,m):
    curve=bpy.data.curves.new('Engraving','FONT')
    curve.body=text
    curve.align_x='CENTER'
    curve.align_y='CENTER'
    curve.size=size
    curve.extrude=.001
    o=bpy.data.objects.new("Engraving",curve)
    scene.collection.objects.link(o)
    o.location=(x,y,z)
    o.rotation_euler=(pi/2,0,0)
    finish(o,m)
def contacts(x):
    for i in range(6):
        y,z=.465*cos(i*pi/3),.465*sin(i*pi/3)
        cyl((x-.022,y,z),.145,.064,rubber)
        cyl((x-.068,y,z),.111,.049,gold)
        cyl((x-.224,y,z),.074,.31,gold,.019)
        cyl((x-.39,y,z),.074,.102,silver,.035)
    cyl((x-.12,0,0),.174,.24,black,.026,'x',6)
for side,name in ((-1,'inlet'),(1,'outlet')):
    active=name
    s=side
    # Shell, seal, shoulder, boot and cable ferrule
    section(s*.898,s*1.14,1.018,.997,.29,black,.044)
    section(s*.984,s*1.034,1.032,1.01,.30,gun,.012)
    section(s*1.07,s*2.56,1.106,1.07,.344,shell,.065)
    section(s*2.51,s*2.61,.992,.949,.27,rubber,.018)
    section(s*2.58,s*2.84,1.027,1.002,.315,shell,.045)
    section(s*2.824,s*2.942,.864,.847,.261,rim,.032)
    # Four rib separators at the grip, perimeter bolts and alignment grooves.
    for j in range(4):
        x=s*(2.005+.132*j)
        box((x,-1.097,0),(.061,.046,1.088),rim,.019)
        box((x,-1.117,0),(.032,.012,1.025),black,.006)
        box((x,-.019,1.063),(.062,1.106,.04),rim,.015)
        box((x,-.019,1.081),(.037,1.063,.012),black,.005)
    for y in (-.60,.60):
        screw(1.224*s,y,1.073,'z',.063)
    for z in (-.572,.572):
        screw(1.224*s,-1.104,z,'y')
    box((1.55*s,-1.107,-.325),(.376,.034,.076),black,.01)
    box((1.55*s,-1.13,-.325),(.20,.014,.036),red,.005)
    letters('IN' if s<0 else 'OUT',1.56*s,-1.11,.15,.237,black)
    # Seat for a locking tab.
    box((1.35*s,0,1.075),(.42,.79,.054),black,.02)
    box((1.32*s,0,1.13),(.407,.658,.10),gun,.04)
    box((1.3*s,0,1.182),(.196,.347,.006),rubber,.002)
    disc(s*2.92,s*3.09,.794,black,.03)
    disc(s*3.02,s*3.10,.752,silver)
    disc(s*3.09,s*3.348,.751,gun,.04,8)
    disc(s*3.347,s*3.4,.591,silver)
    disc(s*3.37,s*4.14,.402,rubber,.034)
    for j in range(5):
        a=s*(3.411+j*.142)
        disc(a,a+.114*s,.586-j*.039,black,.026)
    disc(s*4.1,s*4.32,.33,silver,.026)
    disc(s*4.278,s*4.345,.344,rubber,.014)
    disc(s*4.345,s*4.627,.274,gold,.024)
    disc(s*4.615,s*4.67,.242,gun,.01)
    disc(s*4.667,s*4.678,.18,rubber,.002)
    if s<0:
        for y in (-.55,.55):
            for z in (-.55,.55):screw(-2.94,y,z,'x',.068)
    else:
        section(.85,.91,.98,.961,.292,black,.027)
        disc(.83,.87,.803,silver)
        disc(.774,.842,.725,black)
        contacts(.778)
active='core'
section(-.867,.867,1.036,1.02,.305,rubber,.042)
section(-.778,.778,1.137,1.118,.373,red,.058)
section(-.673,-.579,1.147,1.127,.371,burgundy,.022)
section(.579,.673,1.147,1.127,.371,burgundy,.022)
for side in [-1,1]:
    section(.775*side,.828*side,1.053,1.023,.30,silver,.019)
    disc(.847*side,.896*side,.795,black)
    for z in [-.55,.55]:screw(.413*side,-1.138,z,'y')
    box((side*.422,0,1.154),(.295,1.047,.163),burgundy,.044)
    box((side*.422,0,1.23),(.221,.904,.105),silver,.026)
contacts(-.89)
# Paired direction mark on front, used again on the live masthead.
for x in (-.172,.172):
    box((x,-1.139,.03),(.191,.018,.681),white,.006,.332)
# Wire bail sprung into a fluted, insulated grip.
wire([(-.417,0,1.24),(-.417,0,1.546),(-.355,0,1.795),(-.258,0,1.845),(0,0,1.845),(.258,0,1.845),(.355,0,1.795),(.417,0,1.546),(.417,0,1.24)],.068,silver)
cyl((0,0,1.841),.123,.615,rubber,.026)
for x in range(-3,4):
    cyl((x*.077,0,1.841),.132,.041,black,.012)
def face(o,point=(0,0,0)):
    o.rotation_euler=(Vector(point)-o.location).to_track_quat('-Z','Y').to_euler()
def area(p,power,size,colour):
    lamp=bpy.data.lights.new('Softbox','AREA')
    lamp.energy=power
    lamp.color=colour
    lamp.shape='DISK'
    lamp.size=size
    o=bpy.data.objects.new(lamp.name,lamp)
    scene.collection.objects.link(o)
    o.location=p
    face(o)
area((-5,-6,8),945,5.5,(1,.957,.87))
area((.5,4,4),820,4,(.95,.981,1))
area((7,-1,1.8),457,3.1,(1,.89,.81))
cam=bpy.data.cameras.new("Plate lens")
scene.camera=bpy.data.objects.new('Axonometric',cam)
scene.collection.objects.link(scene.camera)
scene.camera.location=(-8,-13,9)
face(scene.camera)
cam.type='ORTHO'
cam.ortho_scale=10.7
for key in os.environ.get('PL_LAYERS','inlet core outlet').split():
    for name,objects in parts.items():
        for o in objects:
            o.hide_render=key!=name and key!='all'
    scene.render.filepath=str(out/(key+'.png'))
    ops.render.render(write_still=True)

