"""Lay every piece out on one square sheet, and read the fine shapes onto it: where each dot is, which way it faces, how open it is.
   python sheet.py [noao]  ->  sheet.npz (buffers), sheet.pkl (pieces with their place on the sheet)"""
import pickle,sys,ctypes,numpy as np,time
from numpy.ctypeslib import ndpointer as ndp
sys.path.insert(0,'/tmp/work/k3')
from forge import normals,nrm
SZ=2048; PAD=5; t0=time.time()
L=ctypes.CDLL('/tmp/work/k3/rast.so'); f32=ndp(np.float32,flags='C'); i32=ndp(np.int32,flags='C')
L.raster.argtypes=[f32,ctypes.c_int,ctypes.c_int,ctypes.c_int,i32,f32]
def raster(uv,S=SZ):
    id=np.full(S*S,-1,np.int32); ba=np.zeros((S*S,2),np.float32); L.raster(np.ascontiguousarray(uv,np.float32),len(uv),S,S,id,ba); return id,ba
D=pickle.load(open('parts.pkl','rb')); parts=D['parts']
DEN=dict(glove=1.25,moon=2.2,plate=1.5,scarf=1.0,scarft=1.0,scarft_in=.35,face=2.75,hand=1.55,eye=4.6,lash=3.6,straw=1.75,strawin=.4,steel=1.35,gold=1.7,goldg=1.9,lining2=.4,sole=.75,mail2=1.0,armskin=1.0,iron=1.45,crest=2.1,lamel=1.35,haircap=1.0,lacquer=1.0,cord=.9,redcord=.7,leather=1.1,linen2=1.05,coat=.78,mask=2.0)
HAIRC=[(168,760)]*4                                     # four painted locks
by={p['name']:p for p in parts}
# right-hand pieces that are the left one seen in a mirror share its paint
SAME={'hipR0':0,'hipR1':0,'hipR2':0,'hipR3':0,'bootR':1,'soleR':1,'wrapR':1,'shinR':1,'ssR0':1,'ssR1':1,'handRp':1,'kneeR0':1,'kneeR1':1,'gsR':1,**{f'fgR{f}{j}':1 for f in range(1,6) for j in (1,2,3)}}
for p in parts:
    if p['name'] in SAME: p['share']=p['name'].replace('R','L')
def islands(p):
    F=np.asarray(p['F'])
    if p['pc'] is not None and p['name'] not in ('face',): return np.zeros(len(F),int)
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    c=np.round(p['uv'].reshape(-1,2)*2e4).astype(int); _,k=np.unique(c,axis=0,return_inverse=True); k=k.reshape(F.shape); n=k.max()+1; a=np.concatenate([k[:,i] for i in range(k.shape[1])]); b=np.concatenate([k[:,(i+1)%k.shape[1]] for i in range(k.shape[1])])
    _,lab=connected_components(coo_matrix((np.ones(len(a)),(a,b)),(n,n))); g=lab[k[:,0]]; _,g=np.unique(g,return_inverse=True); return g
rects=[]                                                # part, island, w, h (den-weighted metres)
for i,p in enumerate(parts):
    p['uv']=np.asarray(p['uv'],float); p['huv']=np.asarray(p['huv'],float); p['isl']=islands(p) if p['share'] in (None,1) and not(p['name']=='handR') else np.zeros(len(p['F']),int)
    if p['name']=='top': p['gd']={0:1.5}
    if p['name']=='pants': p['gd']={0:1.3}
    if p['name']=='armR0': p['gd']={0:1.2,1:.8}
    if p['name']=='face':                               # the front of the face gets the room; sides and back are laid apart, smaller
        print('face pieces',[(int(k),int((p['isl']==k).sum()),p['uv'][p['isl']==k].reshape(-1,2).min(0).round(3).tolist(),p['uv'][p['isl']==k].reshape(-1,2).max(0).round(3).tolist(),np.asarray(p['V0'])[np.asarray(p['F'])[p['isl']==k]].reshape(-1,3).mean(0).round(3).tolist()) for k in range(p['isl'].max()+1)])
        c=p['uv'].mean(1); g=p['isl']; big=g==3; g=np.where(big&(c[:,1]<.437),20,np.where(big&(c[:,1]>.673),21,g)); g=np.where((g==4)|(g==5)|(g==7)|(g==8)|(g==6),22+g,g); _,p['isl']=np.unique(g,return_inverse=True); p['gd']={i:{0:1.7,1:1.7,2:.75,3:2.75,20:1.35,21:1.35}.get(int(k),.6) for i,k in enumerate(_)}
    p['hk']=len(p['HF'])//len(p['F']); p['hisl']=np.repeat(p['isl'],p['hk']) if len(p['HF'])==len(p['F'])*p['hk'] and p['isl'].max()>0 else np.zeros(len(p['HF']),int)
    p['d']=DEN.get(p['mat'],p['den']); p['box']={}
    if p['name']=='jaw': p['d']=3.6
    if (p['share'] and p['share']!=1) or p['name']=='handR': continue
    for g in range(p['isl'].max()+1):
        u=p['uv'][p['isl']==g].reshape(-1,2); a,b=u.min(0),u.max(0); dd=p.get('gd',{}).get(g,p['d']); p.setdefault('gd',{})[g]=dd; w,h=(b-a)*dd; p['box'][g]=[a,b]; rects.append((i,g,w,h))
print('pieces',len(rects),'area at 1: ',round(sum(r[2]*r[3] for r in rects),3))
CELL=4; W=SZ//CELL; K=ctypes.CDLL('/tmp/work/k3/fit.so'); K.fit.argtypes=[ctypes.c_int,i32,ndp(np.int64,flags='C'),ndp(np.uint8,flags='C'),ctypes.c_int,i32]
def tric(c): return np.concatenate([c[:,[0,1,2]],c[:,[0,2,3]]]) if c.shape[1]==4 else c
from scipy.ndimage import binary_dilation
def cut(sc):
    """the outline of every piece at this size, in small squares, with room round it"""
    out=[]
    for i,g,w,h in rects:
        p=parts[i]; a=p['box'][g][0]; q=tric((p['uv'][p['isl']==g]-a)*p['gd'][g]*sc+PAD)/2; n=int(np.ceil((max(w,h)*sc+2*PAD)/CELL))+1; id=np.full((n*2)**2,-1,np.int32); ba=np.zeros(((n*2)**2,2),np.float32); L.raster(np.ascontiguousarray(q,np.float32),len(q),n*2,n*2,id,ba); m=binary_dilation((id>=0).reshape(n*2,n*2),np.ones((3,3)),2 if PAD>4 else 1); m=m.reshape(n,2,n,2).any((1,3)); H_=int(np.ceil((h*sc+2*PAD)/CELL)); W_=int(np.ceil((w*sc+2*PAD)/CELL)); m=m[:H_,:W_].copy(); out.append(((i,g),m))
    for k,(w,h) in enumerate(HAIRC): out.append((('hair',k),np.ones(((h+2*PAD+3)//CELL,(w+2*PAD+3)//CELL),bool)))
    return out
def pack(sc):
    R=sorted(cut(sc),key=lambda r:-(r[1].sum()+.25*max(r[1].shape)**2)); wh=[];off=[];ms=[];o=0
    for k,m in R:
        for x in (m,m[:,::-1].T if False else m.T[::1]): wh+=[x.shape[1],x.shape[0]]; off.append(o); ms.append(x.astype(np.uint8).ravel()); o+=x.size
    out=np.zeros(len(R)*3,np.int32); ok=K.fit(len(R),np.array(wh,np.int32),np.array(off,np.int64),np.concatenate(ms),W,out)
    return {k:(out[j*3]*CELL,out[j*3+1]*CELL,0,0,out[j*3+2]) for j,(k,m) in enumerate(R)} if ok else None
lo,hi=480,1500; best=None
for _ in range(8):
    m=(lo+hi)/2; r=pack(m)
    if r: lo=m; best=(m,r)
    else: hi=m
SC,PL=best; print('dots a metre',round(SC),round(time.time()-t0,1),'s')
def place(p,uv,isl,i):
    o=np.zeros(uv.shape)
    for g,(a,b) in p['box'].items():
        x,y,_,_,ro=PL[(i,g)]; m=isl==g; q=(uv[m]-a)*p['gd'][g]*SC
        if ro: q=q[...,::-1]
        o[m]=q+[x+PAD,y+PAD]
    return o/SZ
for i,p in enumerate(parts):
    if p['box']: p['auv']=place(p,p['uv'],p['isl'],i); p['ahuv']=place(p,p['huv'],p['hisl'],i)
for p in parts:
    if p['share'] and p['share']!=1:
        q=by[p['share']]; j=parts.index(q) if False else [k for k,x in enumerate(parts) if x is q][0]; um=q['uv'].reshape(-1,2).max(0); un=p['uv'].reshape(-1,2).max(0)
        if SAME.get(p['name'])==1: p['auv']=place(q,np.stack([um[0]-p['uv'][...,0]*um[0]/un[0],p['uv'][...,1]*um[1]/un[1]],-1),np.zeros(len(p['F']),int),j)
        elif p['name'] in SAME: p['auv']=place(q,p['uv']*um/un,np.zeros(len(p['F']),int),j)
        else: p['auv']=q['auv']
        p['ahuv']=None; p['copy']=1
    elif p['name']=='handR': p['auv']=by['handL']['auv']; p['ahuv']=by['handL']['ahuv']; p['copy']=1
    else: p['copy']=0
for p in parts:   # a mirrored twin lists its corners the other way round
    q=by.get({'handR':'handL'}.get(p['name'],p['share'] if isinstance(p['share'],str) else ''))
    if p['copy'] and q is not None and p['name'] not in SAME:
        W=np.asarray(q['V'])*[-1,1,1]; a=np.asarray(p['V'])[np.asarray(p['F'])]; b=W[np.asarray(q['F'])]; fi=np.linalg.norm(a.mean(1)[:,None]-b.mean(1)[None],axis=-1).argmin(1); b=b[fi]; k=np.linalg.norm(a[:,:,None]-b[:,None],axis=-1); print(p['name'],'twin',k.min(2).max()); p['auv']=np.take_along_axis(np.asarray(q['auv'])[fi],k.argmin(2)[...,None],1)
def tri(F): F=np.asarray(F); return np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]) if F.shape[1]==4 else F
own=[i for i,p in enumerate(parts) if not p['copy']]
def gather(hi):
    uv=[];P=[];N=[];PC=[];MU=[];PI_=[]
    for i in own:
        p=parts[i]; V=p['HV'] if hi else p['V']; F=np.asarray(p['HF'] if hi else p['F']); n=normals(V,F); t=tri(F); uv.append(tric(p['ahuv'] if hi else p['auv'])); P.append(V[t]); N.append(n[t]); m=p['huv'] if hi else p['uv']; MU.append(tric(m)); pc=p['hpc'] if hi else p['pc']; PC.append(tric(np.asarray(pc))[...,:2] if pc is not None else tric(m)); PI_.append(np.full(len(t),i))
    return [np.concatenate(x).astype(np.float32) for x in (uv,P,N,PC,MU)]+[np.concatenate(PI_)]
def gather0(hi):
    P=[]
    for i in own:
        p=parts[i]; V=p['HV0'] if hi else p['V0']; P.append(np.asarray(V)[tri(p['HF'] if hi else p['F'])])
    return np.concatenate(P).astype(np.float32)
def lerp(a,id,ba): m=id>=0; o=np.zeros((SZ*SZ,a.shape[-1]),np.float32); t=a[id[m]]; b=ba[m]; o[m]=t[:,0]*(1-b[:,:1]-b[:,1:])+t[:,1]*b[:,:1]+t[:,2]*b[:,1:]; return o
uv,P,N,PC,MU,PI_=gather(True); id,ba=raster(uv*SZ); B={}; m=id>=0; B['Po']=lerp(gather0(True),id,ba)
B['part']=np.where(m,PI_[np.maximum(id,0)],-1).astype(np.int16); B['P']=lerp(P,id,ba); B['N']=nrm(lerp(N,id,ba)); B['pc']=lerp(PC,id,ba); B['isl']=np.where(m,np.concatenate([np.tile(parts[i]['hisl'],2 if np.shape(parts[i]['HF'])[1]==4 else 1) for i in own])[np.maximum(id,0)],0).astype(np.int8); B['mu']=lerp(MU,id,ba); print('hi',m.mean().round(3),round(time.time()-t0,1))
uv,P,N,_,_,PI_=gather(False); id,ba=raster(uv*SZ); ml=id>=0; Nl=nrm(lerp(N,id,ba))
# the shader's own way of finding the sheet's directions on the plain shape
q0,q1=P[:,1]-P[:,0],P[:,2]-P[:,0]; d0,d1=uv[:,1]-uv[:,0],uv[:,2]-uv[:,0]; det=d0[:,0]*d1[:,1]-d0[:,1]*d1[:,0]; Gn=np.cross(q0,q1); nn=(Gn*Gn).sum(1)+1e-20
def grad(k): return (np.cross(q1,Gn)*d0[:,k:k+1]+np.cross(Gn,q0)*d1[:,k:k+1])/nn[:,None]
gu,gv=grad(0),grad(1); T=np.zeros((SZ*SZ,3),np.float32); Bt=T.copy(); T[ml]=gu[id[ml]]; Bt[ml]=gv[id[ml]]
T-=Nl*(T*Nl).sum(1,keepdims=True); Bt-=Nl*(Bt*Nl).sum(1,keepdims=True); k=1/np.sqrt(np.maximum(1e-20,np.maximum((T*T).sum(1),(Bt*Bt).sum(1))))[:,None]; T*=k; Bt*=k
H=np.where(m[:,None],B['N'],Nl); z=(H*Nl).sum(1); d=H-Nl*z[:,None]; a,b,c=(T*T).sum(1),(T*Bt).sum(1),(Bt*Bt).sum(1); e,f=(d*T).sum(1),(d*Bt).sum(1); D_=np.maximum(1e-6,a*c-b*b); x,y=(e*c-f*b)/D_,(f*a-e*b)/D_
z=np.maximum(z,.15); B['ts']=np.stack([x/z,y/z],1).clip(-3,3).astype(np.float32); B['lo']=ml; B['lid']=id; B['lba']=ba; B['Pl']=lerp(P,id,ba); B['Plo']=lerp(gather0(False),id,ba); B['Nl']=Nl
print('ts',np.abs(B['ts'][ml]).mean(0),'cover hi not lo',(m&~ml).mean().round(4),(ml&~m).mean().round(4),round(time.time()-t0,1))
if 'noao' not in sys.argv:
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=40; w=bpy.data.worlds.new('w'); s.world=w; w.light_settings.distance=.16; w.light_settings.ao_factor=1; s.render.threads_mode='FIXED'; s.render.threads=4
    img=bpy.data.images.new('ao',SZ,SZ,float_buffer=True,is_data=True)
    def ob(name,V,F,uv=None):
        me=bpy.data.meshes.new(name); me.from_pydata([],[],[]); F=np.asarray(F,int); k=F.shape[1]; me.vertices.add(len(V)); me.vertices.foreach_set('co',np.asarray(V,np.float32).ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(len(F))*k); me.update(calc_edges=True)
        if uv is not None: l=me.uv_layers.new(name='a'); q=uv.reshape(-1,2).copy(); q[:,1]=1-q[:,1]; l.data.foreach_set('uv',q.astype(np.float32).ravel())
        me.polygons.foreach_set('use_smooth',np.ones(len(F),bool)); o=bpy.data.objects.new(name,me); s.collection.objects.link(o); return o
    mt=bpy.data.materials.new('m'); mt.use_nodes=True; n=mt.node_tree.nodes.new('ShaderNodeTexImage'); n.image=img; mt.node_tree.nodes.active=n
    obs=[]
    for i,p in enumerate(parts):
        o=ob(p['name'],p['HV'],p['HF'],None if p['copy'] else p['ahuv'])
        if not p['copy']: o.data.materials.append(mt); obs.append(o)
    for j,h in enumerate(D['hair']): ob('h%d'%j,h['v'],h['f'])
    for o in bpy.data.objects: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); s.render.bake.margin=0; bpy.ops.object.bake(type='AO',margin=0)
    a=np.empty(SZ*SZ*4,np.float32); img.pixels.foreach_get(a); B['ao']=a.reshape(SZ,SZ,4)[::-1,:,0].reshape(-1).copy(); print('ao',B['ao'][m].mean(),round(time.time()-t0,1))
else: B['ao']=np.load('sheet.npz')['ao']
np.savez('sheet.npz',**B); D['SC']=SC; D['own']=own; D['lpv']=np.concatenate([tri(parts[i]['F']) for i in own]); D['hairc']=[PL[('hair',k)] for k in range(4)]; pickle.dump(D,open('sheet.pkl','wb')); print('done',round(time.time()-t0,1))
