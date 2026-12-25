import bpy, numpy as np, time
def sub_mesh(V,F,keep):
    """faces -> own vertex list, and where each came from"""
    f=F[keep]; ids,inv=np.unique(f,return_inverse=True); return V[ids],inv.reshape(f.shape),ids
def subdivide(V,F,n,extra=None):
    """Catmull-Clark on positions; keeps a table of how each new vertex blends the old ones (linear) for weights and uv"""
    me=bpy.data.meshes.new('t'); me.from_pydata([tuple(x) for x in V],[],[tuple(map(int,q)) for q in F]); o=bpy.data.objects.new('t',me); bpy.context.scene.collection.objects.link(o)
    m=o.modifiers.new('s','SUBSURF'); m.levels=n; m.boundary_smooth='PRESERVE_CORNERS'
    if extra is not None:
        for k,a in extra.items(): at=me.attributes.new(k,'FLOAT','POINT'); at.data.foreach_set('value',a.astype(np.float32))
    dg=bpy.context.evaluated_depsgraph_get(); m2=o.evaluated_get(dg).to_mesh(); v=np.empty(len(m2.vertices)*3,np.float32); m2.vertices.foreach_get('co',v); q=np.empty(len(m2.loops),np.int32); m2.loops.foreach_get('vertex_index',q)
    ex={}
    if extra is not None:
        for k in extra: b=np.empty(len(m2.vertices),np.float32); m2.attributes[k].data.foreach_get('value',b); ex[k]=b
    v=v.reshape(-1,3).copy(); q=q.reshape(-1,4).copy(); bpy.data.objects.remove(o); return v,q,ex
def simulate(V0,F,pin,V1,bodies,frames=60,move=25,mass=.25,tension=18,shear=10,bend=.35,shrink=0,gap=.004,selfgap=0,air=1.5,grav=1.0,pressure=0,quality=8,verbose=1):
    """V0: the cut of the cloth; pinned points travel to V1 over the first frames; bodies: list of (v,f) it must stay outside of"""
    sc=bpy.context.scene; made=[]
    for k,(bv,bf) in enumerate(bodies):
        me=bpy.data.meshes.new('c'); me.from_pydata([tuple(x) for x in bv],[],[tuple(map(int,q)) for q in bf]); o=bpy.data.objects.new('c%d'%k,me); sc.collection.objects.link(o); md=o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=gap; o.collision.thickness_inner=.02; o.collision.cloth_friction=8; o.collision.use_culling=True; o.collision.damping=.6; made.append(o)
    me=bpy.data.meshes.new('cl'); me.from_pydata([tuple(x) for x in V0],[],[tuple(map(int,q)) for q in F]); o=bpy.data.objects.new('cl',me); sc.collection.objects.link(o); made.append(o)
    g=o.vertex_groups.new(name='pin')
    for w in np.unique(np.round(pin,2)):
        if w>0: g.add([int(i) for i in np.where(np.abs(np.round(pin,2)-w)<.001)[0]],float(w),'REPLACE')
    o.shape_key_add(name='a'); k=o.shape_key_add(name='b'); k.data.foreach_set('co',np.asarray(V1,np.float32).reshape(-1)); k.value=0; k.keyframe_insert('value',frame=1); k.value=1; k.keyframe_insert('value',frame=move)
    m=o.modifiers.new('cloth','CLOTH'); s=m.settings; s.quality=quality; s.mass=mass; s.tension_stiffness=s.compression_stiffness=tension; s.shear_stiffness=shear; s.bending_stiffness=bend; s.tension_damping=s.compression_damping=8; s.bending_damping=.6; s.air_damping=air; s.vertex_group_mass='pin'; s.pin_stiffness=1; s.shrink_min=shrink; s.effector_weights.gravity=grav
    if pressure: s.use_pressure=True; s.uniform_pressure_force=pressure
    c=m.collision_settings; c.collision_quality=2; c.distance_min=gap; c.use_self_collision=selfgap>0; c.self_distance_min=max(selfgap,.001)
    m.point_cache.frame_start=1; m.point_cache.frame_end=frames; sc.frame_start=1; sc.frame_end=frames; t=time.time()
    for i in range(1,frames+1): sc.frame_set(i)
    dg=bpy.context.evaluated_depsgraph_get(); e=o.evaluated_get(dg).to_mesh(); v=np.empty(len(e.vertices)*3,np.float32); e.vertices.foreach_get('co',v); v=v.reshape(-1,3).copy()
    if verbose: print('cloth',len(V0),'pts',round(time.time()-t,1),'s, moved',np.abs(v-V0).max().round(3),flush=True)
    for q in made: bpy.data.objects.remove(q)
    return v
