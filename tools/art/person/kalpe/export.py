"""Puts him in the game's own format: a full figure for the menu and computers, a light one for phones."""
import pickle,sys,os,struct,json,math,numpy as np,bpy; sys.path.insert(0,'/tmp/work/k3'); from hairuv import hairuv
from mathutils.bvhtree import BVHTree; from mathutils import Vector; from scipy.spatial import cKDTree; from forge import normals
EYE=.06; OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/work/k3/out'; os.makedirs(OUT,exist_ok=True); D=pickle.load(open('sheet.pkl','rb')); nrm=lambda v:v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True)); sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
G=lambda v:np.stack([v[...,0],v[...,2],-v[...,1]],-1)
# ---- eyes a touch larger than life, lids, lashes and all
for p in D['parts']:
    if p['mat'] not in('face','lash','eye'): continue
    V=np.asarray(p['V'],float); 
    for S in(1,-1):
        c=np.asarray(D['EC'][S],float); r=np.linalg.norm((V-c)*[1,.6,1],axis=1); w=1-sm((r-.0135)/.0155); w=np.where(V[:,1]<c[1]+.012,w,0) if p['mat']!='eye' else (V[:,0]*S>0)*1.; V=V+(V-c)*(w*EYE)[:,None]*[1,1,1.12]
    p['V']=V
# ---- the scabbard lies against the belt, clear of his ribs, with room for a hand round it   (saya)
_h=np.asarray([b for b in D['bones'] if b[0]=='sp_sc_0'][0][2],float); _a=math.radians(-8.5); _R=np.array([[math.cos(_a),-math.sin(_a),0],[math.sin(_a),math.cos(_a),0],[0,0,1.]]); _mv=lambda P:_h+(np.asarray(P,float)-_h)@_R.T+np.array([.036,0,0.])
for p in D['parts']:
    if isinstance(p['w'],dict) and 'sp_sc_0' in p['w'] and len(p['w'])==1: p['V']=_mv(p['V']); print('moved',p['name'],end=' ')
D['bones']=[(b[0],b[1],_mv(b[2]),_mv(b[3])) if b[0]=='sp_sc_0' else b for b in D['bones']]
# ---- bones: each limb gets a second bone that takes the twist, so wrists and shoulders don't wring
B0=[(b[0],b[1],np.asarray(b[2],float),np.asarray(b[3],float)) for b in D['bones']]; BN=[]
for n,p,h,t in B0:
    if n in('foreL','foreR'): p='armt'+n[-1]
    BN.append((n,p,h,t))
    if n in('armL','armR'): BN.append(('armt'+n[-1],n,h,t))
    if n in('foreL','foreR'): BN.append(('foret'+n[-1],n,h,t))
P0={n:(p,h,t) for n,p,h,t in BN}
BN.append(('rib','chest',P0['chest'][1]+np.array([0,.01,.05]),P0['chest'][2]))
for S in 'LR':   # every big joint has a bone that turns half as far, so bent limbs keep their thickness; the shoulder plates ride on one of their own
    for n,a,p in (('sho','arm','clav'),('paul','arm','clav'),('elb','fore','armt'),('wri','hand','fore'),('hpj','leg','hips'),('kne','shin','leg')): BN.append((n+S,p if p=='hips' else p+S,P0[a+S][1],P0[a+S][2]))
ix={b[0]:i for i,b in enumerate(BN)}; pos_={b[0]:(b[2],b[3]) for b in BN}
order=[];
def add(n):
    if n in order: return
    p=BN[ix[n]][1]
    if p and p!='None' and p in ix: add(p)
    order.append(n)
for b in BN: add(b[0])
BN=[BN[ix[n]] for n in order]; ix={b[0]:i for i,b in enumerate(BN)}; tips={}
for n,p,h,t in BN:
    if n.startswith('sp_') and not any(q[1]==n for q in BN): tips[n.rsplit('_',1)[0]]=G(t).round(4).tolist()
def weights(w,V):
    W=np.zeros((len(V),len(BN)),np.float32)
    if isinstance(w,str): W[:,ix[w]]=1; return W
    for n,v in w.items(): W[:,ix[n]]+=np.asarray(v,np.float32)
    for S in 'LR':
        for a,b in (('arm'+S,'armt'+S),('fore'+S,'foret'+S)):
            h,t=pos_[a]; k=((V-h)@(t-h))/((t-h)@(t-h)); k=sm((k-.10)/.75) if a[0]=='a' else np.clip((k-.12)/.80,0,1); m=W[:,ix[a]].copy(); W[:,ix[a]]=m*(1-k); W[:,ix[b]]+=m*k
    W=W/np.maximum(1e-6,W.sum(1,keepdims=True)); fing=[ix[n] for n in ix if n[0]=='f' and n[1:2].isdigit()]
    h0=W[:,ix['hips']].copy(); l0,r0=W[:,ix['legL']].copy(),W[:,ix['legR']].copy(); fr=dict(L=l0/np.maximum(l0+r0,1e-9),R=r0/np.maximum(l0+r0,1e-9))   # between the legs both hip joints share the pelvis evenly
    for S in 'LR':
        I=lambda *n:[ix[k+S] for k in n]
        for j,up,lo in (('sho',[ix['clav'+S],ix['chest'],ix['spine'],ix['neck']],I('arm','armt')),('elb',I('arm','armt'),I('fore','foret')),('wri',I('fore','foret'),[ix['hand'+S]]),('hpj',[ix['hips']],[ix['leg'+S]]),('kne',I('leg'),I('shin'))):
            if j=='hpj':
                u,l=h0*fr[S],W[:,lo].sum(1); s=u+l; on=(u>1e-4)&(l>1e-4); t=np.where(on,l/np.maximum(s,1e-9),0); h=1-np.abs(2*t-1); W[:,up[0]]-=np.where(on,u*(1-np.clip(1-2*t,0,1)/np.maximum(1-t,1e-9)),0); W[:,lo]*=np.where(on,np.clip(2*t-1,0,1)/np.maximum(t,1e-9),1)[:,None]; W[:,ix[j+S]]+=np.where(on,h*s,0); continue
            u=W[:,up].sum(1); l=W[:,lo].sum(1); s=u+l; on=(u>1e-4)&(l>1e-4); t=np.where(on,l/np.maximum(s,1e-9),0); h=1-np.abs(2*t-1); ku=np.where(on,np.clip(1-2*t,0,1)/np.maximum(1-t,1e-9),1); kl=np.where(on,np.clip(2*t-1,0,1)/np.maximum(t,1e-9),1); W[:,up]*=ku[:,None]; W[:,lo]*=kl[:,None]; W[:,ix[j+S]]+=np.where(on,h*s,0)
    c_=pos_['rib'][0]; q=sm((V[:,2]-(c_[2]-.17))/.10)*sm((c_[2]+.17-V[:,2])/.10); m=W[:,ix['chest']].copy(); W[:,ix['chest']]=m*(1-q); W[:,ix['rib']]=m*q
    return W/np.maximum(1e-6,W.sum(1,keepdims=True))
# the scarf's rolled edge: ease out any fold that crossed itself
for p in D['parts']:
    if p['name']!='cowl': continue
    V=np.asarray(p['V'],float); F=np.asarray(p['F']); nb=[set() for _ in V]
    for f in F.tolist():
        for i in range(len(f)): nb[f[i]].add(f[(i+1)%len(f)]); nb[f[(i+1)%len(f)]].add(f[i])
    for it in range(30):
        N=normals(V,F); G1=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); G2=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,-1]]-V[F[:,0]]); bad=(np.einsum('fkc,fc->fk',N[F],G1).min(1)<0)|(np.einsum('fkc,fc->fk',N[F],G2).min(1)<0)|(np.einsum('fc,fc->f',G1,G2)<0); b=set(F[bad].ravel().tolist())
        if it==0: print('scarf folds',bad.sum(),end=' > ')
        if not b: break
        b|={j for i in b for j in nb[i]}; b|={j for i in b for j in nb[i]} if it>12 else set(); W_=V.copy()
        for i in b: W_[i]=V[i]*.25+V[list(nb[i])].mean(0)*.75
        V=W_
    print(bad.sum(),'after',it); p['V']=V
CL=dict(scarf=1,scarft=1,scarft_in=1,plate=0,navy=1,pants=1,mask=1,coat=1,coat_in=1,apron=1,apron_in=1,sash=1,sash_in=1,obi=.8,lapel=1,lining=1,lining2=1,linen=1,linen2=1,cord=.6,tassel=.7,straw=.3,strawin=.3,armskin=1,hand=.5,boot=.8,sole=.8,leather=.8,glove=.6)
# ---- palms and finger pads: no thicker than a hand is, so he can close them
def slim(w,V):
    if not isinstance(w,dict): return V
    out=np.zeros_like(V); K_=np.asarray(D['KAT']['c'],float)
    for S in 'LR':
        nm=[f'f{i}{j}{S}' for i in range(1,6) for j in(1,2,3)]+['hand'+S]
        if not any(n in w and np.any(np.asarray(w[n])>.01) for n in nm): continue
        H=pos_['hand'+S][0]; k_=np.mean([pos_[f'f{i}1{S}'][0] for i in range(2,6)],0); f_=(pos_['f31'+S][0]+pos_['f41'+S][0])/2-H; f_/=np.linalg.norm(f_); x_=pos_['f21'+S][0]-pos_['f51'+S][0]; pl=np.cross(f_,x_); pl/=np.linalg.norm(pl); pl*=np.sign((pos_['f33'+S][1]-k_)@pl)
        for n in nm:
            if n not in w: continue
            q=np.asarray(w[n],float)
            if n[0]=='h': r=(V-k_)@pl; a=(V-k_)@f_; d=np.maximum(0,r-.002); fade=sm((a+.125)/.05); out-=(q*d*.36*fade)[:,None]*pl
            else:
                A,B_=pos_[n]; ax=B_-A; ax/=np.linalg.norm(ax); r=(V-A)-((V-A)@ax)[:,None]*ax
                if n[1]=='1': out-=(q*.14)[:,None]*r; continue
                pd=pl-ax*(pl@ax); pd/=np.linalg.norm(pd); d=np.maximum(0,r@pd); out-=(q*d*.36)[:,None]*pd; sd=np.cross(ax,pd); out-=(q*(r@sd)*.10)[:,None]*sd
    return V+out
PT=[]
for p in D['parts']:
    if p['name'][:3]=='hip' and p['mat']=='lamel': continue   # the loose cloth hides these and they only catch on it
    V,F=np.asarray(p['V'],float),np.asarray(p['F']); V=slim(p['w'],V); N=normals(V,F); W=weights(p['w'],V) if p['name'][:4]!='sode' and p['name'][:4]!='moon' and p['name']!='elbowL' else weights({('elb' if p['name']=='elbowL' else 'paul')+('L' if V[:,0].mean()>0 else 'R'):np.ones(len(V))},V); ex=np.zeros((len(V),4),np.float32); ex[:,0]=1; m=p['mat']
    if (W.sum(1)<.5).any() or not np.isfinite(W).all(): print('ZERO',p['name'],int((W.sum(1)<.5).sum()),len(V),list(p['w'])[:6] if isinstance(p['w'],dict) else p['w'])
    if m=='face' or m=='armskin' and os.environ.get('VAR')!='B': ex[:,1]=1
    if m=='face' and os.environ.get('VAR')=='B': ex[:,1]=.55
    if m=='hand' and os.environ.get('VAR')!='B': S=p['name'][-1]; g=sum(np.asarray(p['w'].get(f'f{i}{j}{S}',0*V[:,0])) for i in range(2,6) for j in(2,3))+p['w'].get(f'f13{S}',0)+.55*np.asarray(p['w'].get(f'f12{S}',0)); ex[:,1]=sm((g-.46)/.10)
    if m=='haircap': ex[:,2]=.5
    ex[:,3]=CL.get(m,0); f2=F; uv=p['auv']
    if m=='lash': F=np.concatenate([F,F[:,::-1]]); uv=np.concatenate([uv,uv[:,::-1]])
    PT.append(dict(n=p['name'],mat=m,V=V,F=F,N=N,uv=uv,W=W,ex=ex,team=p['team'],copy=p.get('copy',0)))
for i,h in enumerate(D['hair']):
    V,F=np.asarray(h['v'],float),np.asarray(h['f']); ex=np.zeros((len(V),4),np.float32); ex[:,0]=1; ex[:,2]=1; PT.append(dict(n='hair%d'%i,mat='hair',V=V,F=F,N=normals(V,F),uv=hairuv(D,h),W=weights(h['w'],V),ex=ex,team=0,copy=1))
# ---- behind the lips it is dark
_im=np.asarray(__import__('PIL.Image',fromlist=['x']).open('k_c.png').convert('RGBA')).astype(int); _l=[p for p in D['parts'] if p['mat']=='lash'][0]; _u=np.asarray(_l['auv']).reshape(-1,2); _c=None
for q in _u.mean(0)[None]+np.random.default_rng(1).normal(0,.004,(4000,2)):
    x,y=int(q[0]*2048),int(q[1]*2048); a=_im[y-1:y+2,x-1:x+2]
    if a.size and a[...,3].min()>240 and a[...,:3].max()<48: _c=q; break
print('dark texel',_c)
if _c is not None and 0:   # his mouth is under the mask now
    V=np.array([[x,-.1545+44*x*x,z] for z in(1.6455,1.6525,1.6600) for x in np.linspace(-.027,.027,9)]); F=np.array([[r*9+i,r*9+i+1,r*9+i+10,r*9+i+9] for r in range(2) for i in range(8)]); H_=ix['head'] if 'ix' in globals() else 0; W=np.zeros((len(V),len(PT[0]['W'][0]))); W[:,ix['head']]=1; ex=np.zeros((len(V),4),np.float32); ex[:,0]=.2
    PT.append(dict(n='mouthin',mat='lash',V=V,F=F,N=normals(V,F),uv=np.tile(np.asarray(_c),(len(F),4,1)),W=W,ex=ex,team=0,copy=0))
# ---- how shut in each point is
sv=[];sf=[];o=0
for q in PT:
    if q['mat']=='lash': continue
    sv+=[tuple(x) for x in q['V']]; sf+=[tuple(int(j)+o for j in f) for f in q['F']]; o+=len(q['V'])
T=BVHTree.FromPolygons(sv,sf); r=np.random.default_rng(2); k=np.arange(28)+.5; ph=np.arccos(1-k/28*.94); th=np.pi*(1+5**.5)*k; H=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1)
for q in PT:
    V,N=q['V'],q['N']; a=np.ones(len(V)); hr=q['mat'] in('hair','haircap'); R=.10 if hr else .30
    for i in range(len(V)):
        n=N[i]; t=np.cross(n,[0,1,0] if abs(n[1])<.9 else [1,0,0]); t/=np.linalg.norm(t)+1e-9; b=np.cross(n,t); c=0.; s_=0.
        for h in H:
            d=t*h[0]+b*h[1]+n*h[2]; w=h[2]; z=T.ray_cast(Vector(V[i]+n*.0035),Vector(d),R); s_+=w
            if z[0] is None: c+=w
            else: c+=w*(z[3]/R)**1.5
        a[i]=c/s_
    q['ex'][:,0]=np.clip(a*1.06,0,1) if hr else (.62+.38*a) if q['mat']=='eye' else (.30+.70*np.clip(a*1.1,0,1))
for q in PT:
    # the whole jaw belongs to the skull: only the throat and the nape bend
    if q['mat']=='face' or q['n']=='face':
        V=q['V']-np.array([0,0,D['LEG']]); hh,nn_=ix['head'],ix['neck']; f_=-V[:,1]; t_=np.clip((V[:,2]-(1.650-(f_+.03)*.65)+.028)/.056,0,1); t_=t_*t_*(3-2*t_); so=[ix[n] for n in ('clavL','clavR','chest','sp_sc_0') if n in ix]; mv=q['W'][:,so]*np.clip(t_*2.5,0,1)[:,None]; q['W'][:,so]-=mv; q['W'][:,nn_]+=mv.sum(1); tot=q['W'][:,hh]+q['W'][:,nn_]; k_=np.clip((V[:,2]-1.47)/.03,0,1); q['W'][:,hh]=tot*t_*k_+q['W'][:,hh]*(1-k_); q['W'][:,nn_]=tot-q['W'][:,hh]
for q in PT:
    if q['n']=='face': z0=q['V'][:,2]-D['LEG']; k_=np.clip((z0-1.744+.12*np.clip(np.abs(q['V'][:,0])-.045,0,.04))/.034,0,1); q['ex'][:,0]=q['ex'][:,0]*(1-.55*k_*k_*(3-2*k_))   # in the hat's shade
    if q['n']=='lipsgone': V=q['V']; k=np.clip((q['ex'][:,0]-.62)/.22,0,1); b=(abs(V[:,0])<.036)&(V[:,2]>1.640)&(V[:,2]<1.665)&(V[:,1]<-.08); q['ex'][b,0]*=(.04+.96*k)[b]; print('lips in the dark',int((k[b]<.5).sum()),'of',int(b.sum()))
print('ao',{m:round(float(np.mean([q['ex'][:,0].mean() for q in PT if q['mat']==m])),2) for m in('hair','haircap','face','coat','pants','navy')})
def light(q,ratio):
    """fewer triangles, the same picture on them"""
    me=bpy.data.meshes.new('a'); me.from_pydata([tuple(x) for x in q['V']],[],[tuple(map(int,f)) for f in q['F']]); u=me.uv_layers.new(name='a'); u.data.foreach_set('uv',q['uv'].reshape(-1).astype(np.float32)); ob=bpy.data.objects.new('a',me); bpy.context.scene.collection.objects.link(ob); m=ob.modifiers.new('d','DECIMATE'); m.ratio=ratio; m.use_collapse_triangulate=True
    if q.get('keep') is not None: g=ob.vertex_groups.new(name='k'); [g.add([i],float(w),'REPLACE') for i,w in enumerate(q['keep'])]; m.vertex_group='k'; m.vertex_group_factor=4; m.invert_vertex_group=True
    dg=bpy.context.evaluated_depsgraph_get(); m2=ob.evaluated_get(dg).to_mesh(); V=np.empty(len(m2.vertices)*3,np.float32); m2.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); lv=np.empty(len(m2.loops),np.int32); m2.loops.foreach_get('vertex_index',lv); uv=np.empty(len(m2.loops)*2,np.float32); m2.uv_layers[0].data.foreach_get('uv',uv); ls=np.empty(len(m2.polygons),np.int32); m2.polygons.foreach_get('loop_total',ls); assert (ls==3).all(),set(ls); F=lv.reshape(-1,3).copy(); uv=uv.reshape(-1,3,2).copy(); bpy.data.objects.remove(ob)
    d,i=cKDTree(q['V']).query(V,k=min(3,len(q['V']))); w=1/(d+1e-5); w/=w.sum(1,keepdims=True); mixv=lambda A:(A[i]*w[...,None]).sum(1); return dict(q,V=V,F=F,uv=uv,N=nrm(mixv(q['N'])),W=mixv(q['W']),ex=mixv(q['ex']))
def pack(parts,name,extra):
    P=[];N=[];U=[];J=[];Wt=[];X=[];T_=[];I=[];o=0; ID=[]; NM=[]
    for q in parts:
        F=q['F']; uv=q['uv']; tr=[(0,1,2),(0,2,3)] if F.shape[1]==4 else [(0,1,2)]
        if F.shape[1]==4:   # cut each four-sided face along its shorter way
            v=q['V'][F]; s=np.linalg.norm(v[:,0]-v[:,2],axis=1)>np.linalg.norm(v[:,1]-v[:,3],axis=1); F=np.where(s[:,None],np.roll(F,-1,1),F); uv=np.where(s[:,None,None],np.roll(uv,-1,1),uv)
        f=np.concatenate([F[:,t] for t in tr]); u=np.concatenate([uv[:,t] for t in tr]); a=f.reshape(-1); b=np.round(u.reshape(-1,2)*65535).astype(np.int64).clip(0,65535); key=a.astype(np.int64)*(1<<34)+b[:,0]*(1<<17)+b[:,1]; _,first,inv=np.unique(key,return_index=True,return_inverse=True); vi=a[first]; g=inv.reshape(-1,3); vv=q['V'][f]; area=np.linalg.norm(np.cross(vv[:,1]-vv[:,0],vv[:,2]-vv[:,0]),axis=1); g=g[area>1e-10]
        W=q['W'][vi]; j=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,j,1); w[w<.02]=0; w/=w.sum(1,keepdims=True); j=np.where(w>0,j,0)
        P.append(q['V'][vi]); N.append(q['N'][vi]); U.append(b[first]); J.append(j); Wt.append(w); X.append(q['ex'][vi]); T_.append(np.full(len(vi),q['team'])); ID.append(np.full(len(vi),len(NM)%250)); NM.append(q['n']); I.append(g+o); o+=len(vi)
    np.concatenate(ID).astype(np.uint8).tofile(f'/tmp/work/q/ids_{name}.bin'); json.dump(NM,open(f'/tmp/work/q/ids_{name}.json','w'))
    P,N,U,J,Wt,X,T_,I=[np.concatenate(z) for z in (P,N,U,J,Wt,X,T_,I)]; P=G(P); N=G(nrm(N)); sc=float(np.abs(P).max())*1.0001; w=np.round(Wt*255).astype(int); w[:,0]+=255-w.sum(1)
    c=dict(pos=np.concatenate([np.round(P/sc*32767),T_[:,None]*32767],1).astype(np.int16),nor=np.concatenate([np.round(N*127),0*T_[:,None]],1).astype(np.int8),uv=U.astype(np.uint16),ji=J.astype(np.uint8),jw=w.astype(np.uint8),ex=np.round(np.clip(X,0,1)*255).astype(np.uint8),idx=I.reshape(-1).astype(np.uint16 if len(P)<65536 else np.uint32))
    meta=dict(scale=sc,lo=P.min(0).round(4).tolist(),hi=P.max(0).round(4).tolist(),parts=[],tris=len(I),verts=len(P),groups=['body'],bones=[[n,ix[p] if p in ix else -1,*G(h).round(5).tolist()] for n,p,h,t in BN],rig='human',tips=tips,ends={n:G(t).round(5).tolist() for n,p,h,t in BN if not n.startswith('sp_')},**extra); blob=b''; meta['arrays']={}
    for k_,a in c.items():
        while len(blob)%4: blob+=b'\0'
        meta['arrays'][k_]=[str(a.dtype),int(a.shape[1]) if a.ndim>1 else 1,len(blob),int(a.shape[0])]; blob+=a.tobytes()
    js=json.dumps(meta,separators=(',',':')).encode()
    while (len(js)+4)%4: js+=b' '
    open(f'{OUT}/{name}.bin','wb').write(struct.pack('<I',len(js))+js+blob); print(name,'tris',len(I),'verts',len(P),'KB',(len(js)+len(blob))//1024,'bones',len(BN),'max w',round(float((q["W"]>.02).sum(1).max()),1))
K=D['KAT']; ek=dict(kat=dict(c=G(K['c']).round(5).tolist(),k=G(K['k']).round(5).tolist(),edge=G(K['edge']).round(5).tolist(),flat=G(K['flat']).round(5).tolist()))
_P={q['n']:q['V'] for q in PT}; _s=G(_P['sheath']); _m=G(_P['shmouth']); _e=G(_P['shend']); _b=[b for b in BN if b[0]=='sp_sc_0'][0]; _d=nrm(G(_b[3])-G(_b[2]))
_t=(_s-G(_b[2]))@_d; _c=lambda q:q.mean(0); _i=_t<np.percentile(_t,30); _q=_s[_i]-_c(_s[_i]); _q=_q-np.outer(_q@_d,_d); _u,_sv,_vt=np.linalg.svd(_q,full_matrices=False); _long=_vt[0]; _sh=np.cross(_d,_long)
_h=G(_P['hat']); _r=G(_P['hatrim']); _rc=_r.mean(0); _u,_sv,_vt2=np.linalg.svd(_r-_rc,full_matrices=False); _n=_vt2[2]*np.sign(_vt2[2][1])
_tm=(_m-G(_b[2]))@_d; _te=(_e-G(_b[2]))@_d
ek['saya']=dict(m=(G(_b[2])+_d*_tm.min()).round(4).tolist(),e=(G(_b[2])+_d*_te.max()).round(4).tolist(),long=_long.round(4).tolist(),r=[round(float(abs(_q@_long).max()),4),round(float(abs(_q@_sh).max()),4)],ring=round(float(_tm.max()-_tm.min()),4)); ek['brim']=dict(c=_rc.round(4).tolist(),n=_n.round(4).tolist(),r=round(float(np.linalg.norm(_r-_rc,axis=1).mean()),4),top=round(float(((_h-_rc)@_n).max()),4))
print('saya',ek['saya'],'brim',ek['brim'])
print('hands over 4:',{q['n']:float(np.sort(q['W'],1)[:,:-4].sum(1).max()).__round__(3) for q in PT if np.sort(q['W'],1)[:,:-4].sum(1).max()>.12})
def tess(q,al=.62):
    """cut every face in four and round it by its own normals: the same picture, a smooth outline"""
    V,F,N,uv=q['V'],np.asarray(q['F']),q['N'],q['uv']; n=len(V); E=np.stack([np.sort(F[:,[i,(i+1)%4]],1) for i in range(4)],1); ue,inv=np.unique(E.reshape(-1,2),axis=0,return_inverse=True); inv=inv.reshape(-1,4)
    def phong(ids):
        P=V[ids]; M=P.mean(1,keepdims=True); d=((M-P)*N[ids]).sum(-1,keepdims=True); off=-(d*N[ids]).mean(1); L=np.linalg.norm(P-M,axis=-1).max(1)[:,None]; o=np.linalg.norm(off,axis=1,keepdims=True); off=off*np.minimum(1,.30*L/np.maximum(o,1e-9)); return M[:,0]+al*off
    ev=phong(ue); fv=phong(F); mx=lambda A:np.concatenate([A,A[ue].mean(1),A[F].mean(1)]); ei=n+inv; fi=n+len(ue)+np.arange(len(F)); um=np.stack([(uv[:,i]+uv[:,(i+1)%4])/2 for i in range(4)],1); uc=uv.mean(1); f=[];u=[]
    for i in range(4): f.append(np.stack([F[:,i],ei[:,i],fi,ei[:,i-1]],1)); u.append(np.stack([uv[:,i],um[:,i],uc,um[:,i-1]],1))
    return dict(q,V=np.concatenate([V,ev,fv]),F=np.concatenate(f),uv=np.concatenate(u),N=nrm(mx(N)),W=mx(q['W']),ex=mx(q['ex']))
# ---- skin and glove that always lie under something hard are left out, so nothing can push through when a hand closes or a joint bends
def cull(under,overs,rings=2,far=.022):
    ov=[q for q in PT if q['n'] in overs]; sv=[];sf=[];o=0
    for q in ov: sv+=[tuple(x) for x in q['V']]; sf+=[tuple(int(j)+o for j in f) for f in q['F']]; o+=len(q['V'])
    if not sf: print('no cover for',under); return
    T=BVHTree.FromPolygons(sv,sf)
    for q in PT:
        if q['n']!=under: continue
        V,N,F=q['V'],q['N'],np.asarray(q['F']); cv=np.zeros(len(V),bool)
        for i in range(len(V)):
            z=T.ray_cast(Vector(V[i]-N[i]*.0015),Vector(N[i]),far); cv[i]=z[0] is not None
        for _ in range(rings):
            op=np.unique(F[(~cv)[F].any(1)]); c2=cv.copy(); c2[op]=False; cv=c2
        dead=cv[F].all(1); keep=~dead; print('cut',under,int(dead.sum()),'of',len(F),end=' | ')
        F=F[keep]; q['uv']=np.asarray(q['uv'])[keep]; us=np.unique(F); mp=np.full(len(V),-1); mp[us]=np.arange(len(us)); q['F']=mp[F]
        for k in('V','N','W','ex'): q[k]=q[k][us]
def under(name,overs,deep=.0045,far=.016,back=.005):   # what lies under a hard plate moves with the plate and sits a little deeper, so it can never show through
    from scipy.spatial import cKDTree
    ov=[q for q in PT if q['n'] in overs]; sv=[];sf=[];sw=[];o=0
    for q in ov: sv+=[tuple(x) for x in q['V']]; sw.append(q['W']); sf+=[tuple(int(j)+o for j in f) for f in q['F']]; o+=len(q['V'])
    if not sf: print('no cover for',name); return
    T=BVHTree.FromPolygons(sv,sf); sw=np.concatenate(sw); K=cKDTree(np.array(sv))
    for q in PT:
        if q['n']!=name: continue
        V,N,F=q['V'],q['N'],np.asarray(q['F']); cv=np.zeros(len(V))
        for i in range(len(V)):
            hit=T.ray_cast(Vector(V[i]-N[i]*back),Vector(N[i]),far+back); cv[i]=1. if hit[0] is not None else 0.
        E=np.concatenate([F[:,[i,(i+1)%F.shape[1]]] for i in range(F.shape[1])]); key=np.unique(np.round(V*2e5).astype(np.int64),axis=0,return_inverse=True)[1].ravel(); n=key.max()+1
        c=np.zeros(n); np.maximum.at(c,key,cv); a,b=key[E[:,0]],key[E[:,1]]; a,b=np.r_[a,b],np.r_[b,a]; dg=np.bincount(a,minlength=n)+1.
        for _ in range(2): c=(c+np.bincount(a,c[b],n))/dg
        k=np.clip(c[key]*1.25,0,1); k=k*k*(3-2*k); d,j=K.query(V,k=4); w=1/(d+1e-4); w/=w.sum(1,keepdims=True); W2=(sw[j]*w[...,None]).sum(1)
        q['V']=V-N*(deep*k)[:,None]; q['W']=q['W']*(1-k)[:,None]+W2*k[:,None]; q['W']/=q['W'].sum(1,keepdims=True); print('under',name,int((k>.5).sum()),end=' | ')
def tuck():   # the trousers go in behind the top strap and stay there however far the knee bends
    from scipy.spatial import cKDTree
    g={q['n']:q for q in PT}; LG=D['LEG']; Z0=.315+LG
    for S in 'LR':
        for n in('shin'+S,'wrap'+S):
            q=g[n]; z=q['V'][:,2]; q['V'][:,2]=np.where(z>Z0,Z0+(z-Z0)*(.20 if n[0]=='s' else .12),z)
        w=g['wrap'+S]; st=g['ss'+S+'0']; q=g['pants']; V=q['V']; sd=(V[:,0]>0)==(S=='L'); lo=sd&(V[:,2]<.62); c=st['V'].mean(0)
        k=np.clip((.500-V[:,2])/.075,0,1)*lo; k=k*k*(3-2*k); d,j=cKDTree(w['V']).query(V,k=6); W2=w['W'][j].mean(1); q['W']=q['W']*(1-k)[:,None]+W2*k[:,None]
        # the hem itself, drawn in under the strap
        up=np.sort(w['V'][w['V'][:,2]>Z0-.01][:,2]); m=lo&(V[:,2]<.425); wt=w['V'][np.abs(w['V'][:,2]-Z0)<.03]; cc=wt[:,:2].mean(0); a=np.arctan2(*(wt[:,:2]-cc).T[::-1]); r=np.hypot(*(wt[:,:2]-cc).T); dv=V[:,:2]-cc; aa=np.arctan2(dv[:,1],dv[:,0]); rr=np.hypot(dv[:,0],dv[:,1]); o=np.argsort(a); R=np.interp(aa,np.r_[a[o]-2*np.pi,a[o],a[o]+2*np.pi],np.r_[r[o],r[o],r[o]]); h=np.clip((.435-V[:,2])/.02,0,1)*lo; t=np.minimum(rr,R-.004); V[:,:2]+=dv*((t/np.maximum(rr,1e-6)-1)*h)[:,None]; V[:,2]-=h*.025; print('tuck',S,int(m.sum()),'hem r',rr[m].min().round(3),rr[m].max().round(3),'wrap r',r.min().round(3),r.max().round(3),end=' | ')
def web(sg=.040,n_=22):   # the seat of the trousers: one soft saddle between the thighs that takes an even share of both legs, so it neither zigzags nor tears; under it each leg keeps to itself
    from scipy.spatial import cKDTree
    q=next(q for q in PT if q['n']=='pants'); V=np.asarray(q['V'],float); k=np.clip((.150-np.abs(V[:,0]))/.085,0,1)*np.clip((V[:,2]-.55)/.10,0,1)*np.clip((1.10-V[:,2])/.10,0,1); k=k*k*(3-2*k)
    F=np.asarray(q['F']); key=np.unique(np.round(V*2e5).astype(np.int64),axis=0,return_inverse=True)[1].ravel(); n=key.max()+1; c=np.bincount(key,minlength=n); X=np.stack([np.bincount(key,V[:,i],n)/c for i in range(3)],1); kk=np.bincount(key,k,n)/c
    E=np.concatenate([F[:,[i,(i+1)%F.shape[1]]] for i in range(F.shape[1])]); E=key[E]; E=np.unique(np.sort(E[E[:,0]!=E[:,1]],1),axis=0); a,b=np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]]; dg=np.maximum(np.bincount(a,minlength=n),1); X0=X.copy()
    def fn(X):
        T=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]) if F.shape[1]==4 else F; T=key[T]; g=np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]]); N=np.stack([sum(np.bincount(T[:,j],g[:,i],n) for j in range(3)) for i in range(3)],1); return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
    n0=fn(X)
    for i in range(n_): X=X+(np.stack([np.bincount(a,X[b,j],n) for j in range(3)],1)/dg[:,None]-X)*(kk*.7)[:,None]
    n1=fn(X); N=np.asarray(q['N'],float); s_=np.sign((N*n0[key]).sum()); N=N+(n1-n0)[key]*s_; q['N']=N/np.linalg.norm(N,axis=1,keepdims=True); q['V']=V=X[key]
    W=q['W']; bi=ix; lg=lambda S:sum(W[:,bi[x+S]] for x in('leg','shin','kne','hpj')); sd=np.sign(lg('L')-lg('R')); sd=np.sign(np.bincount(key,sd,n))[key]; o=np.where(sd==0)[0]; sd[o]=np.sign(V[o,0]); m=np.where(k>.001)[0]; out=W.copy(); U=np.unique(key,return_index=True)[1]; VU,WU,SU=V[U],W[U],sd[U]; TU=cKDTree(VU); cr=np.clip((V[:,2]-.76)/.085,0,1); cr=cr*cr*(3-2*cr)
    for i in m:
        j=np.asarray(TU.query_ball_point(V[i],sg*2.4)); w=np.exp(-((VU[j]-V[i])**2).sum(1)/(2*sg*sg))*np.where(SU[j]==sd[i],1,cr[i]); out[i]=(WU[j]*w[:,None]).sum(0)/w.sum()
        if cr[i]<1:   # a leg of its own: what it had from the other one goes back to this one
            A,B=('L','R') if sd[i]>0 else ('R','L')
            for x in('leg','shin','kne','hpj'): t=out[i,bi[x+B]]*(1-cr[i]); out[i,bi[x+B]]-=t; out[i,bi[x+A]]+=t
    out=W*(1-k)[:,None]+out*k[:,None]; Q=out[U]; ks=np.clip((.17-np.abs(X[:,0]))/.05,0,1)*np.clip((X[:,2]-.58)/.06,0,1)*np.clip((1.10-X[:,2])/.08,0,1)
    for _ in range(14): Q=Q+(np.stack([np.bincount(a,Q[b,j_],n) for j_ in range(Q.shape[1])],1)/dg[:,None]-Q)*(ks*.8)[:,None]   # and no step where one hands over to the other
    q['W']=Q[key]; q['W']/=q['W'].sum(1,keepdims=True); print('web',len(m),'moved cm',round(float(np.linalg.norm(X-X0,axis=1).max()*100),1),end=' | ')
def band():   # trousers and shirt go in behind the blue sash: they move with it, and sit well inside it
    from scipy.spatial import cKDTree
    sa=next(q for q in PT if q['n']=='sashw'); SV=np.asarray(sa['V'],float); SW=sa['W']; K=cKDTree(SV); lo,hi=np.percentile(SV[:,2],2),np.percentile(SV[:,2],98); c=SV[:,:2].mean(0)
    a=np.arctan2(SV[:,1]-c[1],SV[:,0]-c[0]); r=np.hypot(SV[:,0]-c[0],SV[:,1]-c[1]); nb=48; df=np.abs((a[None]-((np.arange(nb)+.5)/nb*2*np.pi)[:,None]+np.pi)%(2*np.pi)-np.pi); ri=np.array([r[df[i]<max(.09,np.sort(df[i])[8])].min() for i in range(nb)])
    print('band',round(lo,3),round(hi,3),end=' ')
    for n,s in(('pants',1),('top',-1)):
        for q in PT:
            if q['n']!=n: continue
            V=np.asarray(q['V'],float); z=V[:,2]; m=np.hypot(V[:,0]-c[0],V[:,1]-c[1])<.30
            k=np.clip((z-(lo-.050))/.050,0,1)*np.clip((hi+.090-z)/.050,0,1) if s>0 else np.clip((z-(lo-.12))/.05,0,1)*np.clip((hi+.055-z)/.050,0,1)
            k=k*k*(3-2*k)*m; d,j=K.query(V,k=12); w=1/(d+.004); w/=w.sum(1,keepdims=True); W2=(SW[j]*w[...,None]).sum(1); q['W']=q['W']*(1-k)[:,None]+W2*k[:,None]; q['W']/=q['W'].sum(1,keepdims=True)
            aa=np.arctan2(V[:,1]-c[1],V[:,0]-c[0]); rr=np.hypot(V[:,0]-c[0],V[:,1]-c[1]); x=(aa/(2*np.pi)*nb-.5)%nb; i0=np.floor(x).astype(int)%nb; t=x-np.floor(x); lim=ri[i0]*(1-t)+ri[(i0+1)%nb]*t-.0045
            u=np.clip((z-(lo-.004))/.014,0,1)*np.clip((hi+.03-z)/.03,0,1) if s>0 else np.clip((hi+.006-z)/.014,0,1); u=u*u*(3-2*u)*m; want=np.minimum(rr,lim); nr=rr*(1-u)+want*u; g=nr/np.maximum(rr,1e-6)
            q['V']=np.stack([c[0]+(V[:,0]-c[0])*g,c[1]+(V[:,1]-c[1])*g,z],1); print(n,'top',round(float(z[m].max() if s>0 else z[m].min()),3),int((k>.5).sum()),'in mm',round(float((rr-nr).max()*1000),1),end=' ')
    print()
def pit(nw=26,nv=5,R=.088):   # the shirt under the arm: chest and arm hand over to each other over a hand's width, so an arm that swings across folds softly there and never cuts itself
    q=next(q for q in PT if q['n']=='top'); V=np.asarray(q['V'],float); F=np.asarray(q['F']); key=np.unique(np.round(V*2e5).astype(np.int64),axis=0,return_inverse=True)[1].ravel(); n=key.max()+1; c=np.bincount(key,minlength=n)
    X=np.stack([np.bincount(key,V[:,i],n)/c for i in range(3)],1); Q=np.stack([np.bincount(key,q['W'][:,i],n)/c for i in range(q['W'].shape[1])],1); E=np.concatenate([F[:,[i,(i+1)%F.shape[1]]] for i in range(F.shape[1])]); E=key[E]; E=np.unique(np.sort(E[E[:,0]!=E[:,1]],1),axis=0); a,b=np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]]; dg=np.maximum(np.bincount(a,minlength=n),1)
    C=np.array([PIT[0],PIT[1],PIT[2]]); A=np.stack([np.abs(X[:,0]),X[:,1],X[:,2]],1); d=np.linalg.norm((A-C)*[1,.75,1],axis=1); k=np.exp(-(d/R)**4); print('pit',int((k>.5).sum()),end=' ')
    def fn(X):
        T=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]) if F.shape[1]==4 else F; T=key[T]; g=np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]]); N=np.stack([sum(np.bincount(T[:,j],g[:,i],n) for j in range(3)) for i in range(3)],1); return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
    n0=fn(X)
    for _ in range(nw): Q=Q+(np.stack([np.bincount(a,Q[b,j],n) for j in range(Q.shape[1])],1)/dg[:,None]-Q)*(k*.7)[:,None]
    for _ in range(nv): X=X+(np.stack([np.bincount(a,X[b,j],n) for j in range(3)],1)/dg[:,None]-X)*(k*.5)[:,None]
    n1=fn(X); N=np.asarray(q['N'],float); s_=np.sign((N*n0[key]).sum()); N=N+(n1-n0)[key]*s_; l=np.linalg.norm(N,axis=1,keepdims=True); print('flat',int((l<1e-9).sum()),'bare',int((Q.sum(1)<1e-9).sum()),'nan',int(np.isnan(N).sum()),int(np.isnan(np.asarray(q['N'],float)).sum()),end=' '); q['N']=np.where(l>1e-9,N/np.maximum(l,1e-9),q['N']); q['V']=X[key]; q['W']=Q[key]; q['W']/=np.maximum(q['W'].sum(1,keepdims=True),1e-9)
PIT=(.190,.0,1.395)
def crease():   # between the thighs no light gets in: the fold where the legs meet stays one even dark, and the trousers keep a little clear of the skirt that hangs from the belt
    q=next(q for q in PT if q['n']=='pants'); W=q['W']; lg=lambda S:sum(W[:,ix[x+S]] for x in('leg','shin','kne','hpj')); l,r=lg('L'),lg('R'); V=np.asarray(q['V'],float); c=4*l*r/np.maximum((l+r)**2,1e-6); near=np.clip((.075-np.abs(V[:,0]))/.045,0,1)*np.clip((V[:,2]-.72)/.06,0,1)*np.clip((1.055-V[:,2])/.05,0,1)
    k=np.clip(np.maximum(c*1.6,near*1.1),0,1)*np.clip((1.06-V[:,2])/.05,0,1); k=k*k*(3-2*k); q['ex'][:,0]*=(1-.94*k); lo=1.11; u=np.clip((V[:,2]-(lo-.13))/.06,0,1)*np.clip((lo+.01-V[:,2])/.02,0,1); u=u*u*(3-2*u); q['V']=V-np.asarray(q['N'],float)*(.0065*u)[:,None]; print('crease',int((k>.5).sum()),int((u>.5).sum()),end=' ')
def cup():   # the elbow plate is strapped to the sleeve: it takes the sleeve's own share of both arm bones, so it stays on the elbow however far that bends
    from scipy.spatial import cKDTree
    e=next(q for q in PT if q['n']=='elbowL'); sl=[q for q in PT if q['n'] in('top','koteL')]; SV=np.concatenate([q['V'] for q in sl]); SW=np.concatenate([q['W'] for q in sl]); V=np.asarray(e['V'],float); d,j=cKDTree(SV).query(V,k=3); m=SW[j].mean((0,1)); m/=m.sum(); e['W']=np.repeat(m[None],len(V),0).astype(e['W'].dtype); print('cup',{BN[i][0]:round(float(m[i]),2) for i in np.argsort(-m)[:6]},end=' ')
web()
tuck()
band()
pit()
cup()
crease()
for S in 'LR': under('hand'+S,['hand'+S+'p']); under('cuff'+S,['gs'+S],.002); under('hand'+S,['cuff'+S],.0025); under('boot'+S,['wrap'+S,'shin'+S],.006,.02,.010)
for S in 'LR': cull('hand'+S,['hand'+S+'p','cuff'+S]); cull('cuff'+S,['gs'+S],1)
print()
for q in PT:
    if q['n'].endswith('_in'): q['V']=q['V']+q['N']*.0030   # the lining keeps clear of the cloth, also in the small mesh
import re as _re; NOT=_re.compile(r'^(hand[LR]$|hair|eyeb|lash|armR0|vneck|sole|sheathcord|cord|tie|sashw|knot|grip|blade|guardk|.*_in$|sodeb|in[LR]$|bandR|elbow|charmc|shring|mouthin)')
FULL=[q if NOT.match(q['n']) or q['F'].shape[1]!=4 else tess(q) for q in PT]; print('rounded',[q['n'] for q in PT if not(NOT.match(q['n']) or q['F'].shape[1]!=4)].__len__(),'parts')
pack(FULL,'kalpe',ek)
RAT=dict(plate=.62,scarf=.5,scarft=.8,scarft_in=.6,face=.36,hand=.46,glove=.6,hair=.42,haircap=.45,navy=.40,pants=.46,mask=.5,boot=.5,sole=.6,cord=.45,redcord=.36,gold=.45,goldg=.40,goldrim=.5,straw=.5,strawin=.4,eye=.4,mail2=.3,armskin=.5,leather=.6,lamel=.6,iron=.6,coat=.8,coat_in=.5,sash_in=.6,apron_in=.6,crest=.7,moon=.6,obi=.6,sash=.8)
L=[]
for q in PT:
    if q['n'] in('lash2L','lash2R','guardk2'): continue
    if q['mat']=='face': y=q['V'][:,1]; z=q['V'][:,2]; q['keep']=np.where((y<-.09)&(z>1.62+D['LEG'])&(z<1.76+D['LEG']),1.,.12)
    if q['mat'] in('coat','coat_in','sash','sash_in','apron','apron_in','scarft','scarft_in'): L.append(q); continue   # cloth and its lining keep the same few squares, or one shows through the other
    if q['mat']=='pants': q['keep']=np.where(q['V'][:,2]<.50,1.,.12)   # the hem that goes in behind the strap
    L.append(light(q,RAT.get(q['mat'],.6)))
pack(L,'kalpe_l',ek)
