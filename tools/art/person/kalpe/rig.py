"""Kalpe's frame: a little more head and hand than life so he reads from the play camera, then bones and which flesh follows which."""
import bpy, numpy as np, sys
from mathutils import Vector
a=np.load('kbody.npz'); V=a['v'].copy(); F=a['f']; J={n:p.copy() for n,p in zip(a['jn'],a['jp'])}
sm=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def head_grow(P):
    c=np.array([0,-.030,1.600]); w=sm((P[:,2]-1.545)/.075); return P+(P-c)*(.075*w[:,None])
def hand_grow(P):
    P=P.copy()
    for s in (1,-1):
        w0=np.array([s*.539,-.214,1.128]); e=np.array([s*.397,-.014,1.262]); d=(w0-e)/np.linalg.norm(w0-e); t=(P-w0)@d; w=sm((t+.035)/.05)*(P[:,0]*s>.44)*(P[:,2]>.8); P+= (P-w0)*(.11*w[:,None])
    return P
names=list(J); JP=np.array([J[n] for n in names])
V=hand_grow(head_grow(V)); JP=hand_grow(head_grow(JP)); J=dict(zip(names,JP))
BN=[]  # name,parent,head,tail
def add(n,p,h,t): BN.append((n,p,np.array(h,float),np.array(t,float)))
hipz=J['l-upper-leg'][2]
add('root',None,(0,0,0),(0,0,.1)); add('hips','root',(0,.005,hipz+.03),(0,.012,1.10)); add('spine','hips',(0,.010,1.115),(0,.005,1.25)); add('chest','spine',(0,.005,1.265),(0,-.005,1.50)); add('neck','chest',(0,.004,1.545),(0,-.022,1.655)); add('head','neck',J['head']*[0,1,1]+[0,.028,-.010],(0,-.03,1.88))
for s,S in ((1,'L'),(-1,'R')):
    m=np.array([s,1,1]); g=lambda k:J['l-'+k]*m
    add('clav'+S,'chest',g('clavicle')+[s*.004,0,0],g('shoulder')*[.94,1,1]+[0,0,.006]); add('arm'+S,'clav'+S,g('shoulder'),g('elbow')); add('fore'+S,'arm'+S,g('elbow'),g('hand')); add('hand'+S,'fore'+S,g('hand'),(g('finger-3-1')+g('finger-2-1'))/2)
    for k in range(1,6):
        for j in range(1,4): add(f'f{k}{j}{S}','hand'+S if j==1 else f'f{k}{j-1}{S}',g(f'finger-{k}-{j}'),g(f'finger-{k}-{j+1}'))
    add('leg'+S,'hips',g('upper-leg'),g('knee')); add('shin'+S,'leg'+S,g('knee'),g('ankle')); add('foot'+S,'shin'+S,g('ankle'),g('foot-1')+[0,0,.012]); add('toe'+S,'foot'+S,g('foot-1')+[0,0,.014],g('foot-2')+[0,0,.01])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
me=bpy.data.meshes.new('b'); me.from_pydata([tuple(x) for x in V*10],[],[tuple(map(int,q)) for q in F]); ob=bpy.data.objects.new('b',me); sc.collection.objects.link(ob)
ar=bpy.data.armatures.new('a'); ao=bpy.data.objects.new('a',ar); sc.collection.objects.link(ao); bpy.context.view_layer.objects.active=ao; ao.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
for n,p,h,t in BN:
    b=ar.edit_bones.new(n); b.head=Vector(h*10); b.tail=Vector(t*10); b.use_deform=n!='root'
    if p: b.parent=ar.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT'); ob.select_set(True); ao.select_set(True); bpy.context.view_layer.objects.active=ao
print(bpy.ops.object.parent_set(type='ARMATURE_AUTO'))
W=np.zeros((len(V),len(BN)),np.float32); ix={n:i for i,(n,*_) in enumerate(BN)}; gn={g.index:g.name for g in ob.vertex_groups}
for v in me.vertices:
    for g in v.groups: W[v.index,ix[gn[g.group]]]=g.weight
s=W.sum(1); print('no weight',(s<1e-4).sum(), 'max bones',(W>.01).sum(1).max())
np.savez('rigged.npz',v=V,f=F,uv=a['uv'],ft=a['ft'],w=W,bn=np.array([b[0] for b in BN]),bp=np.array([b[1] or '' for b in BN]),bh=np.array([b[2] for b in BN]),bt=np.array([b[3] for b in BN]),jn=np.array(names),jp=JP)
