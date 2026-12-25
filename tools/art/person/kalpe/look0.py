# quick clay pictures of a mesh in npz (v,f): python look0.py file out.png [head|body]
import bpy, sys, numpy as np, math
from mathutils import Vector
def scene(res=(700,1000), cam=((0,-6,1.0),(0,0,.95)), lens=70):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=24; s.cycles.use_denoising=True; s.render.resolution_x,s.render.resolution_y=res; s.render.threads_mode='FIXED'; s.render.threads=4
    s.view_settings.view_transform='Standard'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.4,.5,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
    def area(p,e,sz,c):
        l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=sz; l.color=c; o=bpy.data.objects.new('a',l); o.location=p; o.rotation_euler=(Vector((0,0,1.2))-Vector(p)).to_track_quat('-Z','Y').to_euler(); s.collection.objects.link(o)
    area((-2.2,-3,3.2),160,1.2,(1,.95,.88)); area((3,-1.5,2),45,2,(.7,.8,1)); area((1.5,3,3),140,1,(1,.9,.8))
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); s.collection.objects.link(o); s.camera=o; aim(o,*cam); return s,o
def aim(o,p,t): o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
def mesh(name,v,f,smooth=True):
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(x) for x in v],[],[tuple(int(i) for i in q) for q in f]); m.update(); 
    if smooth: m.shade_smooth()
    o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o); return o
def clay(c=(.55,.42,.35),r=.5):
    m=bpy.data.materials.new('clay'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Subsurface Weight'].default_value=.15; b.inputs['Subsurface Radius'].default_value=(.01,.004,.002); return m
def sheet(o,views,out,res=(600,900),lens=70):
    from PIL import Image
    s=bpy.context.scene; s.render.resolution_x,s.render.resolution_y=res; ims=[]
    for i,(p,t) in enumerate(views):
        aim(o,p,t); s.render.filepath='/tmp/work/k3/_v%d.png'%i; bpy.ops.render.render(write_still=True); ims.append(Image.open(s.render.filepath).convert('RGB'))
    W=Image.new('RGB',(res[0]*len(ims),res[1])); [W.paste(im,(i*res[0],0)) for i,im in enumerate(ims)]; W.save(out,quality=90)
def eyes(o):
    pass
if __name__=='__main__':
    a=np.load(sys.argv[1]); bpy.ops.wm.read_factory_settings(use_empty=True)
    s,c=scene(); o=mesh('b',a['v'],a['f']); o.data.materials.append(clay()); md=o.modifiers.new('s','SUBSURF'); md.levels=md.render_levels=1
    for sg in (1,-1):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.0122,location=(sg*.0316,-.1330+.002,1.7215)); e=bpy.context.object; e.data.shade_smooth(); e.data.materials.append(clay((.8,.8,.8),.1))
    if sys.argv[3]=='head':
        c.data.lens=85; h=(0,-.08,1.70); sheet(c,[((0,-1.0,1.70),h),((-.62,-.78,1.71),h),((-1.0,-.08,1.70),h)],sys.argv[2],(640,760))
    else: sheet(c,[((0,-6,1.1),(0,0,.93)),((-4,-4.4,1.1),(0,0,.93)),((0,6,1.1),(0,0,.93))],sys.argv[2],(620,900))
