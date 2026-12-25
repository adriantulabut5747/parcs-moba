"""Everything Kalpe wears, piece by piece, over the draped cloth."""
import sys; sys.path.insert(0,'/tmp/work/k3')
from forge import *
from cloth import subdivide, sub_mesh
from scipy.spatial import cKDTree
bpy.ops.wm.read_factory_settings(use_empty=True)
B=np.load('rigged.npz'); V,F,W=B['v'],B['f'],B['w'].astype(float); BN=[str(x) for x in B['bn']]; ix={n:i for i,n in enumerate(BN)}; J=dict(zip([str(x) for x in B['jn']],B['jp']))
T=np.load('top.npz'); PT=np.load('pants.npz'); CW=np.load('cowl.npz'); TL=np.load('tails.npz')
UV,FT=B['uv'],B['ft']
rng=np.random.default_rng(8)
import os; VAR=os.environ.get('VAR','A'); from facev import reshape; V=reshape(V,F,VAR); tree=cKDTree(V)
def bw(P,only=None,k=8,soft=0):
    """how the body under a point moves"""
    d,i=tree.query(P,k=k); q=1/(d+.004)**2; q/=q.sum(1,keepdims=True); w=(W[i]*q[...,None]).sum(1)
    if only is not None:
        m=np.zeros(W.shape[1]); m[[ix[n] for n in only]]=1; w=w*m; s=w.sum(1,keepdims=True); w=np.where(s>1e-4,w/np.maximum(s,1e-9),m/m.sum())
    return w/w.sum(1,keepdims=True)
EXTRA=[]   # more bones: name, parent, head, tail
def bone(n,p,h,t): EXTRA.append((n,p,np.array(h,float),np.array(t,float)))
def joined(*ms):
    vs,fs,o=[],[],0
    for v,f in ms: vs.append(v); fs.append(f+o); o+=len(v)
    return np.concatenate(vs),np.concatenate(fs)
def face_uv(f_ids,scale): return UV[FT[f_ids]]*scale
def two(fn):
    for s,S in ((1,'L'),(-1,'R')): fn(s,S)
def profile(G,h,N,fine=True):
    pass
def strap(name,mat,P,N,wd,ht,w,nu=5,fine=17,closed=False,den=1.0,cross=None,side=None,**k):
    """a band laid along points P with outward normals N"""
    P=np.asarray(P,float); N=nrm(np.asarray(N,float)); n=len(P)
    t=nrm(np.roll(P,-1,0)-np.roll(P,1,0)) if closed else nrm(np.gradient(P,axis=0)); S=nrm(np.cross(t,N)); wd=np.broadcast_to(wd,(n,))
    def mk(us):
        us=np.asarray(us); e=np.minimum(us,1-us); h=ht*sm(e/.10) if cross is None else cross(us); 
        return P[:,None]+S[:,None]*((us-.5)[None,:,None]*wd[:,None,None])+N[:,None]*(h-.0025*(e<1e-6))[None,:,None]
    lo=mk(np.array([0,.09,.5,.91,1.]) if nu==5 else np.linspace(0,1,nu)); 
    if closed: lo=np.concatenate([lo,lo[:1]],0)
    hi=mk(np.linspace(0,1,fine)); 
    if closed: hi=np.concatenate([hi,hi[:1]],0)
    a=np.linspace(0,1,len(hi)); from scipy.interpolate import CubicSpline
    hi=CubicSpline(a,hi,axis=0)(np.linspace(0,1,(len(hi)-1)*4+1))
    p=grid_part(name,mat,lo,hi,w=w,den=den,flip=True,**k); fix_out(p,N.mean(0) if not closed else None,P); return p
def fix_out(p,n=None,P=None):
    """turn the faces to the outside"""
    nn=normals(p.V,p.F)
    if n is not None: s=(nn@n).sum()
    else: c=P.mean(0); s=((p.V-c)*nn)[:, :2].sum()
    if s<0:
        for a in ('F','HF','uv','huv'): setattr(p,a,getattr(p,a)[:,::-1])
        p.pcF=1; p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
def smooth_path(P,n,closed=False,k=3):
    P=np.asarray(P,float); from scipy.interpolate import CubicSpline
    if closed: P=np.concatenate([P,P[:1]]); d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]); return CubicSpline(d,P,bc_type='periodic')(np.linspace(0,d[-1],n,endpoint=False))
    d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]); return CubicSpline(d,P)(np.linspace(0,d[-1],n))
def blur1(x,n=2,closed=False):
    x=np.array(x,float)
    for _ in range(n):
        y=(np.roll(x,1,0)+2*x+np.roll(x,-1,0))/4
        if not closed: y[0],y[-1]=x[0],x[-1]
        x=y
    return x
# ------------------------------------------------------------------ surfaces to lay things on
topv,topf=T['v'].astype(float),T['f']; pv,pf=PT['v'].astype(float),PT['f']
over=joined((V,F),(topv,topf),(pv,pf)); OT=bvh(*over); ON=normals(*over); BT=bvh(V,F); TT=bvh(*joined((V,F),(topv,topf)))
def laid(tree_,P,D,off,blur=3,closed=False,reach=1.):
    """move points along D until they meet the surface, then off it; gives points and soft normals"""
    H=[];N=[]
    for p,d in zip(P,np.broadcast_to(D,np.shape(P))):
        h=tree_.ray_cast(Vector(p),Vector(d),reach); H.append(h[0] if h[0] is not None else p); N.append(h[1] if h[0] is not None and h[1].dot(Vector(d))<0 else -np.asarray(d))
    H=blur1(np.array(H,float),blur,closed); N=nrm(blur1(np.array(N,float),blur+4,closed)); return H+N*off,N
# ================================================================== the draped cloth itself
def garment(name,mat,npz,lv,uvs=1.0,den=1.0,only=None,cut=None):
    v0,f0,ids=npz['v'].astype(float),npz['f'],npz['ids']; lo=npz['lo']; 
    # the plain one: soft average of the fine one round each corner, so the two agree
    n0=len(ids); e=np.concatenate([f0[:,[i,(i+1)%4]] for i in range(4)]); sv=v0.copy(); cnt=np.ones(len(v0)); s2=v0.copy()
    for _ in range(2*lv):
        s2=v0*0; cnt=np.zeros(len(v0)); np.add.at(s2,e[:,0],sv[e[:,1]]); np.add.at(cnt,e[:,0],1); np.add.at(s2,e[:,1],sv[e[:,0]]); np.add.at(cnt,e[:,1],1); sv=.5*sv+.5*s2/cnt[:,None]
    L=sv[:n0]; 
    # which faces of the body it was cut from, for the flat layout
    key={tuple(sorted(q)):i for i,q in enumerate(F.tolist())}; fi=np.array([key[tuple(sorted(ids[q]))] for q in lo]); 
    # keep corner order the same as the body's
    uvl=np.zeros((len(lo),4,2))
    for a,(q,b) in enumerate(zip(lo,fi)):
        pos={int(x):k for k,x in enumerate(F[b])}; uvl[a]=UV[FT[b]][[pos[int(ids[x])] for x in q]]
    # fine layout: split each patch like the fine cloth was split
    k=2**lv; hf=f0.reshape(len(lo),k*k,4); huv=np.zeros((len(lo),k*k,4,2))
    # find each fine corner's place in its patch from a flat test subdivision
    q=np.array([[0,1,2,3]]); tv,tf,_=subdivide(np.array([[0,0,0],[1,0,0],[1,1,0],[0,1,0]],float),q,lv,linear=True); st=tv[tf][:,:,:2]
    s,t=st[...,0],st[...,1]; w=np.stack([(1-s)*(1-t),s*(1-t),s*t,(1-s)*t],-1); huv=np.einsum('kcw,fwd->fkcd',w,uvl); huv=huv.reshape(-1,4,2); assert len(huv)==len(f0)
    p0=npz['p0'].astype(float) if 'p0' in npz else v0
    p=Part(name,mat,(L,lo),(v0,f0),uvl,huv,(lambda P:bw(P,only)),None,None,den); p.wsrc=V[ids]; p.isl=None; return put(p)
torso=['hips','spine','chest','clavL','clavR','armL','armR']
# order of the split patches has to be known: check it on the real thing
import cloth as _c
def subdivide(V,F,n,extra=None,linear=False):
    me=bpy.data.meshes.new('t'); me.from_pydata([tuple(x) for x in V],[],[tuple(map(int,q)) for q in F]); o=bpy.data.objects.new('t',me); bpy.context.scene.collection.objects.link(o); m=o.modifiers.new('s','SUBSURF'); m.levels=n; m.subdivision_type='SIMPLE' if linear else 'CATMULL_CLARK'; m.boundary_smooth='PRESERVE_CORNERS'
    dg=bpy.context.evaluated_depsgraph_get(); m2=o.evaluated_get(dg).to_mesh(); v=np.empty(len(m2.vertices)*3,np.float32); m2.vertices.foreach_get('co',v); q=np.empty(len(m2.loops),np.int32); m2.loops.foreach_get('vertex_index',q); v=v.reshape(-1,3).copy(); q=q.reshape(-1,4).copy(); bpy.data.objects.remove(o); return v,q,{}
top=garment('top','navy',T,2,only=torso,den=1.0)
def snug(p):
    """the sleeves are gathered in towards their ends, so no one looks up an empty sleeve"""
    for s in (1,-1):
        S_,E_=[J[k]*np.array([s,1,1]) for k in ('l-shoulder','l-elbow')]; ax=nrm(E_-S_); L_=np.linalg.norm(E_-S_); t1=.50 if s<0 else .97
        for V_ in (p.V,p.HV):
            t=((V_-S_)@ax)/L_; r=V_-S_-((V_-S_)@ax)[:,None]*ax; ok=(V_[:,0]*s>.20)&(t>t1-.42); d,i=tree.query(V_); g=.0095; k=ss(t1-.42,t1-.03,t)*ok; far=np.clip(d-g,0,None); V_-=nrm(r)*(far*k*.92)[:,None]
snug(top)
def trueup(p):
    """cut the sleeve ends clean: every hem point onto one flat ring across the arm, easing back up the sleeve"""
    for s in (1,-1):
        S_,E_=[J[k]*np.array([s,1,1]) for k in ('l-shoulder','l-elbow')]; ax=nrm(E_-S_); edge={}
        for V_,F_ in ((p.V,p.F),(p.HV,p.HF)):
            e=np.sort(np.concatenate([F_[:,[i,(i+1)%4]] for i in range(4)]),1); u,n=np.unique(e,axis=0,return_counts=True); b=np.unique(u[n==1]); b=b[V_[b,0]*s>.24]; k=(V_-S_)@ax; to=edge.setdefault('t',np.median(k[b])); d,i=cKDTree(V_[b]).query(V_); w=np.where(V_[:,0]*s>.20,np.clip(1-d/.045,0,1)**1.5,0); from_=np.zeros(len(V_)); dd,ii=cKDTree(V_[b]).query(V_,k=6); ww=1/(dd+1e-4); from_=((to-k[b])[ii]*ww).sum(1)/ww.sum(1); w[b]=1; from_[b]=to-k[b]; V_+=ax*(from_*w)[:,None]
        print('sleeve hem',s,round(float(edge['t']),3))
trueup(top)
pants=garment('pants','pants',PT,2,only=['hips','spine','legL','legR','shinL','shinR'],den=.8)
# the scarf: one long cloth wound three times round his neck, high under the jaw, hanging to a soft point on his chest
SCY=-.030
def _table():
    zz=np.linspace(1.40,1.70,61); a=np.linspace(0,TAU,96,endpoint=False); R=wrapon(BT,np.stack([0*zz,SCY+0*zz,zz],1),(0,0,1),(0,-1,0),a,0,reach=.26,far=False,default=.12); R=smooth_grid(R[...,None],2,True)[...,0]
    from scipy.interpolate import RectBivariateSpline as RB
    return RB(zz,np.linspace(-TAU,2*TAU,3*96,endpoint=False),np.concatenate([R]*3,1),kx=1,ky=3)
SCT=_table(); _pa=np.linspace(0,TAU,96,endpoint=False)
def _per(y,k=4):
    from scipy.ndimage import gaussian_filter1d as gf
    y=gf(y,k,mode='wrap'); return lambda a:np.interp(np.asarray(a)%TAU,np.append(_pa,TAU),np.append(y,y[0]))
_f=lambda a:(1+np.cos(a-.16))/2; _b=lambda a:(1-np.cos(a))/2
SZT=lambda a:1.643-.027*_f(a)**1.5+.014*_b(a); SZB=lambda a:1.560-.112*_f(a)**2.8-.020*_b(a)
_Rt=_per(np.max([SCT.ev(SZT(_pa)+d,_pa) for d in (-.028,-.016,-.006,.004)],0)+.0175); _Rb=_per(SCT.ev(SZB(_pa),_pa)+.017+.016*_f(_pa)**3); print('scarf r top',_Rt(np.radians([0,45,90,135,180])).round(3),'bottom',_Rb(np.radians([0,45,90,135,180])).round(3))
def scph(t,A): return 3.0*t**.88+(A-.9)/TAU+.09*np.sin(2*A+.6)
def scarfwrap(Tv,nu,fine):
    a=np.linspace(0,TAU,nu,endpoint=False)+PI; T,A_=np.meshgrid(Tv,a,indexing='ij'); A=A_%TAU; t=np.clip(T,0,1); zt,zb,Rt,Rb=SZT(A),SZB(A),_Rt(A),_Rb(A); z=zb+(zt-zb)*t; r=Rb+(Rt-Rb)*(t**1.25)+(.020+.008*_f(A))*np.sin(t*PI)**.75
    r=np.maximum(r,SCT.ev(z,A)+.012)
    ph=scph(t,A_); x=ph%1; i=np.floor(ph); W=A_-TAU*i; fade=np.clip(t/.05,0,1)*np.clip((1-t)/.05,0,1); d=.0165*fade*(ss(0,.13,x)*(1-.85*x**1.2)-.45)*(.86+.14*np.sin(W*1.3))
    if fine:
        for n_,am,k1,k2 in ((1.7,.0036,.83,1.9),(3.1,.0018,1.21,.4)):   # creases that run with the cloth, open out and die away
            y=(x*n_+.40*np.sin(W*k1+k2)+.22*np.sin(W*k1*2.3+k2*3))%1; pl=ss(0,.16,y)*(1-y)**1.1; d=d+am*fade*(pl-.35)*(.15+.85*np.sin(W*k1*.9+k2*2)**2)*ss(.0,.2,x)*ss(1.,.85,x)
    r=r+d; z=z-d*.15
    k=np.clip((T-1)/.30,0,1); rn=np.maximum(SCT.ev(zt-.034,A)+.004,0); r=np.where(T>1,np.maximum(Rt-(Rt-rn)*k**.9,SCT.ev(np.clip(zt-.034*k,1.41,1.69),A)+.003),r); z=np.where(T>1,zt+.0050*np.sin(np.clip(k*3,0,1)*PI)-.034*k,z)
    r=np.where(T<0,r-.007,r); z=np.where(T<0,z+.004,z); return np.stack([r*np.sin(A),SCY-r*np.cos(A),z],-1)
_tv=np.concatenate([[-.05],np.linspace(0,1,29),[1.05,1.14,1.30]]); cowl=grid_part('cowl','scarf',scarfwrap(_tv,64,0),scarfwrap(np.concatenate([[-.05],np.linspace(0,1,185),[1.03,1.05,1.09,1.14,1.22,1.30]]),448,1),wrap=True,w=lambda P:bw(P,['chest','neck','clavL','clavR'],k=30),den=1.7); fix_out(cowl,None,cowl.V)
# coat tails and the side's own sash: each hangs from its own little chain of bones
def tail(n,mat,team=0,nu=6,nv=11,den=.8,G=None,par='hips'):
    G=TL[n].astype(float) if G is None else G; g=smooth_grid(G,5); lo=resample(g,nv,nu); hi=resample(G,(G.shape[0]-1)*2+1,(G.shape[1]-1)*2+1); mid=lo[:,nu//2 if nu%2 else slice(nu//2-1,nu//2+1)]; mid=mid.mean(1) if mid.ndim==3 else mid; seg=4 if len(G)>50 else 3
    d=np.linspace(0,1,nv); at=np.linspace(.04,1,seg+1); pts=np.stack([np.interp(at,d,mid[:,k]) for k in range(3)],1)
    for i in range(seg): bone(f'sp_{n}_{i}',par if i==0 else f'sp_{n}_{i-1}',pts[i],pts[i+1])
    def w(P,t=np.repeat(d,nu)):
        o={}; x=(t-.04)/.96*seg; o[par]=sm(1-x*1.6); r=1-o[par]; c=np.clip(x-.35,0,seg-1)
        for i in range(seg): o[f'sp_{n}_{i}']=r*np.clip(1-np.abs(c-i),0,1)
        return o
    for bk in (0,1):
        off=.0022 if not bk else -.0050; nl,nh=[normals(x.reshape(-1,3),grid_faces(*x.shape[:2])).reshape(x.shape) for x in (lo,hi)]; ctr=np.array([0,.01]); sg=np.sign((nl[...,:2]*(lo[...,:2]-ctr)).sum()); p=grid_part(n+('_in' if bk else ''),mat+('_in' if bk else ''),lo+nl*sg*off,hi+nh*sg*off,w=w,team=team,alpha=True,den=den*(.6 if bk else 1)); fix_out(p,None,np.array([[0,.01,.8]])); 
        if bk:
            for a in ('F','HF','uv','huv'): setattr(p,a,getattr(p,a)[:,::-1])
            p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
for n,k_ in (('backL',1.),('backR',1.),('sideL',.80),('sideR',.74)): g_=TL[n]; tail(n,'coat',G=g_[:max(51 if len(g_)*k_>48 else 40,int(len(g_)*k_))].astype(float))
tail('frontC','apron',nu=6,nv=9,den=1.1,G=TL['frontC'][:42].astype(float))
for n in ('sashA','sashB'): tail(n,'sash',1,nu=4,nv=12)
# the scarf's two long ends, down his back
def scarfend(x0,x1,ln,w0,w1,ph,out_):
    nv,nu=64,15; t=np.linspace(0,1,nv)[:,None]; u=np.linspace(-1,1,nu)[None]; w=w0+(w1-w0)*t**.8; y=.070+.058*sm(t*4.2)+out_*sm(t*1.2)+.020*np.sin(t*7+ph)*t; z=1.592-ln*t-.030*np.exp(-((t-.0)/.05)**2)*0
    fold=(.011*np.sin(u*5.2+ph+t*1.6)+.006*np.sin(u*9+t*3))*(.35+.65*(1-t)**.5); X_=x0+(x1-x0)*t+u*w/2+.012*np.sin(t*5+ph)*t; y=y+np.clip((.0270-X_**2)/.42,0,.06)*sm(t*3.2); return np.stack([X_,y+fold,z+.030*np.abs(u)**2*t*t-.05*(u>0)*u*t**6*w1/.1],-1)
tail('scarfA','scarft',nu=6,nv=20,den=1.0,G=scarfend(.050,.110,.66,.070,.125,.4,.070),par='chest'); tail('scarfB','scarft',nu=6,nv=18,den=1.0,G=scarfend(-.030,-.055,.50,.060,.105,2.,.090),par='chest')
# ================================================================== round the waist
th=np.linspace(0,TAU,28,endpoint=False)
def waist(name,mat,z0,z1,off,nv,bump,base=.018,hv=33,w=None,den=1.0,team=0,tilt=0,closed=True):
    zz=np.linspace(z0,z1,nv); R=wrapon(BT,np.stack([0*zz,.012+0*zz,zz],1),(0,0,1),(0,-1,0),th,0,reach=.5)+base; R=smooth_grid(R[...,None],3,True)[...,0]
    H=resample(np.concatenate([R[...,None]]*3,-1),hv,28*6,True)[...,0]; tH=np.linspace(0,TAU,28*6,endpoint=False); zh=np.linspace(z0,z1,hv)
    e=lambda t:np.sqrt(np.clip(1-(2*np.abs(t-.5))**6,0,1))
    lo=np.zeros((nv,28,3)); 
    def pt(r,a,z,t): r=r+off*e(t)-.004*(1-e(t)); return np.stack([r*np.sin(a),.012-r*np.cos(a),z+tilt*np.cos(a-.6)],-1)
    lo=pt(R,th[None],zz[:,None],np.linspace(0,1,nv)[:,None]); tt=np.linspace(0,1,hv)[:,None]; hi=pt(H+bump(tH[None],tt),tH[None],zh[:,None],tt); p=grid_part(name,mat,lo,hi,wrap=True,w=w or (lambda P:bw(P,['hips','spine'],k=20)),den=den,team=team); fix_out(p,None,p.V); return p
obi=waist('obi','obi',1.052,1.158,.012,7,lambda a,t:.0035*np.abs(((t*3.2+.18*np.sin(a*1.5+1)+.1*np.sin(a*4))%1)-.0)**.7+.0018*np.sin(a*23+t*9)*np.sin(t*PI)+.001*np.sin(a*51-t*14),den=1.0)
sashw=waist('sashw','sash',1.036,1.086,.020,5,lambda a,t:.004*np.abs(((t*2.1+.25*np.sin(a*2+.5))%1))**.8+.0022*np.sin(a*31+t*7)*np.sin(t*PI),team=1,tilt=.006,den=.9,base=.030)
belt=waist('belt','leather',1.094,1.126,.009,5,lambda a,t:0*a+.0012*(np.abs(t-.5)<.36),den=1.3,tilt=-.008,base=.027)
# the buckle: a round gold guard with a moon cut in it
def disc(name,mat,c,n,r,h,w,up=(0,0,1),nu=24,rings=(0,.5,.86,1,1.0),hts=(1,1,1,.75,-.3),den=2.,dish=0,**k):
    n=nrm(np.asarray(n,float)); u=nrm(np.cross(up,n)); v=np.cross(n,u); a=np.linspace(0,TAU,nu,endpoint=False)
    def mk(rr,hh,a): return np.asarray(c)+(np.asarray(rr)[:,None]*r)[...,None]*(np.cos(a)[None,:,None]*u+np.sin(a)[None,:,None]*v)+(np.asarray(hh)*h+dish*np.asarray(rr)**2)[:,None,None]*n
    lo=mk([1e-3 if x==0 else x for x in rings],hts,a); f=np.linspace(0,1,(len(rings)-1)*8+1); hi=mk(np.maximum(1e-3,np.interp(f,np.linspace(0,1,len(rings)),rings)),np.interp(f,np.linspace(0,1,len(rings)),hts),np.linspace(0,TAU,nu*4,endpoint=False))
    p=grid_part(name,mat,lo,hi,wrap=True,w=w,den=den,**k)
    # laid flat as a round piece
    for q,X in (('uv',(p.V,p.F)),('huv',(p.HV,p.HF))): P=X[0][X[1]]-np.asarray(c); lay=np.stack([P@u,P@v],-1); hh=(P@n); lay*=(1+np.maximum(0,(h*.7-hh))/r*.5)[...,None]; setattr(p,q,lay)
    p.pc=p.uv/r; p.hpc=p.huv/r; p.pc=np.concatenate([p.pc,0*p.pc[...,:1]],-1); p.hpc=np.concatenate([p.hpc,0*p.hpc[...,:1]],-1); fix_out(p,n); p.size=(r,r); p.round=1; return p
bz=1.108; hitp,hn=laid(BT,[[0.,-.5,bz]],[[0,1,0]],.041,0); buckle=disc('buckle','gold',hitp[0]+[0,-.024,-.006],[0,-1,.05],.052,.011,'hips',den=2.2)
np.random.seed(3)
def rope(name,mat,P,r,w,closed=False,n=6,den=1.2,turn=None):
    P=np.asarray(P,float); t=nrm(np.roll(P,-1,0)-np.roll(P,1,0)) if closed else nrm(np.gradient(P,axis=0)); up=np.broadcast_to(np.array([.13,.21,.97]),P.shape); s=nrm(np.cross(t,up)); u=np.cross(s,t); r=np.broadcast_to(r,(len(P),))
    def mk(a): return P[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*s[:,None]+np.sin(a)[None,:,None]*u[:,None])
    lo=mk(np.linspace(0,TAU,n,endpoint=False)); 
    if closed: lo=np.concatenate([lo,lo[:1]])
    k=len(lo); H=resample(lo,(k-1)*6+1,24,True); C=H.mean(1,keepdims=True); d=H-C; L=np.linalg.norm(np.diff(P,axis=0),axis=1).sum(); tw=np.linspace(0,L/(r.mean()*7),len(H))[:,None]; a=np.linspace(0,TAU,24,endpoint=False)[None]; H=C+d*(1.08*(.80+.24*np.abs(np.sin((a-tw*TAU)*1.0+0))**.6))[...,None]
    p=grid_part(name,mat,lo,H,wrap=True,w=w,den=den); nn=normals(p.V,p.F); cc=lo.mean(1,keepdims=True); 
    if (nn.reshape(lo.shape)*(lo-cc)).sum()<0:
        for q in ('F','HF','uv','huv'): setattr(p,q,getattr(p,q)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
    return p
def loop(z,off,wob): 
    a=np.linspace(0,TAU,26,endpoint=False); R=wrapon(BT,[[0,.012,z]],(0,0,1),(0,-1,0),a,0,reach=.5)[0]; R=blur1(R,3,True)+off; return np.stack([R*np.sin(a),.012-R*np.cos(a),z+wob*np.sin(a*2+1)],1)
rope('cord1','cord',loop(1.139,.036,.003),.0060,lambda P:bw(P,['hips','spine'],k=20),True); rope('cord2','cord',loop(1.150,.034,.004),.0055,lambda P:bw(P,['hips','spine'],k=20),True)
# its ends hang by the right hip, with tassels
kp=laid(BT,[[-.078,-.5,1.142]],[[0,1,0]],.042,0)[0][0]
for i,(dx,ln) in enumerate(((-.012,.17),(.012,.22))):
    P=smooth_path([kp,kp+[dx*1.2,-.028,-.05],kp+[dx*1.8,-.026,-ln*.6],kp+[dx*2,-.016,-ln]],8); bone(f'sp_cord{i}_0','hips',P[0],P[3]); bone(f'sp_cord{i}_1',f'sp_cord{i}_0',P[3],P[-1]-[0,0,.07]); q=np.linspace(0,1,8)
    ww=lambda PP,i=i,k=kp,ln=ln:(lambda t:{'hips':sm(1-t*5),f'sp_cord{i}_0':(1-sm(1-t*5))*(1-sm((t-.35)/.3)),f'sp_cord{i}_1':(1-sm(1-t*5))*sm((t-.35)/.3)})(np.clip((k[2]-PP[:,2])/ln,0,2))
    rope(f'cend{i}','cord',P,.0055,ww); e=P[-1]; z=np.array([0,.012,.018,.026,.05,.078,.0815,.0805]); r=np.array([.005,.0105,.0085,.0095,.0115,.0122,.0085,.0004]); a=np.linspace(0,TAU,14,endpoint=False); fl=1+np.array([0,0,0,.05,.09,.12,.12,0])[:,None]*(-1.)**np.arange(14)[None]; lo=e[None,None]+np.stack([np.cos(a)[None]*r[:,None]*fl,np.sin(a)[None]*r[:,None]*fl,np.broadcast_to(-z[:,None],(8,14))],-1); p=grid_part(f'tass{i}','tassel',lo,wrap=True,w=ww,den=1.1); fix_out(p,None,np.array([[e[0],e[1],0]]))
# a knot of the same cord
a=np.linspace(0,TAU,14,endpoint=False); K=kp+np.stack([.017*np.sin(a)+.010*np.sin(2*a),-.010+.006*np.cos(3*a),.012*np.cos(a)-.008*np.cos(2*a)],1); rope('knot','cord',K,.006,'hips',True)
# ================================================================== the crossed front
def lapel(name,mat,pts,wd,ht,off,n,**k):
    P=smooth_path([[x,-.5,z] for x,z in pts],n); H,N=laid(TT,P,(0,1,0),off,5); return strap(name,mat,H,N,wd,ht,lambda P:bw(P,['hips','spine','chest','clavL','clavR','neck'],k=24),nu=5,fine=17,**k)
A=[(.108,1.556),(.092,1.50),(.062,1.42),(.012,1.325),(-.048,1.235),(-.098,1.150)]; mir=lambda L,z:[(-x,y) for x,y in L if y>z]
sh=lambda L,d:[(x-d*.85,y+d*.45) for x,y in L]
lapel('inL','lining',[(x+.034,z) for x,z in mir(A,1.30)],.040,.0045,.0065,12,den=1.0); lapel('lapL','lapel',[(x-.012,z) for x,z in mir(A,1.30)]+[(-.010,1.296)],.052,.0065,.0075,13,den=1.2)
lapel('inR','lining',sh(A,.021),.036,.0045,.0120,14,den=1.0); lapel('lapR','lapel',A,.056,.0075,.0150,16,den=1.3)
_a=np.array(A)[::-1]; _xr=lambda z:np.interp(z,_a[:,1],_a[:,0]); _c=top.V[top.F].mean(1); _in=(_c[:,1]<0)&(_c[:,2]>1.28)&(_c[:,0]<_xr(_c[:,2])-.004)&(_c[:,0]>-_xr(_c[:,2])-.012+.004); _hk=len(top.HF)//len(top.F); _m=np.repeat(~_in,_hk); top.F,top.uv,top.HF,top.huv=top.F[~_in],top.uv[~_in],top.HF[_m],top.huv[_m]; print('cut from the neck',_in.sum())
# ================================================================== the plates round his ribs: three, each tucked under the next
def lame(name,mat,zt,zb,o0,o1,nv=5,nu=30,w=None,den=1.7,bump=None,lip=.009,base=.012,cy=.012,hv=40,bow=0.):
    """a ring of plate with its own upper and lower line; o0 and o1: how far it stands off at the top and at the bottom"""
    a=np.linspace(0,TAU,nu,endpoint=False); zz=np.linspace(1.02,1.42,41); R0=wrapon(TT,np.stack([0*zz,cy+0*zz,zz],1),(0,0,1),(0,-1,0),a,0,reach=.205,default=.15); R1=wrapon(BT,np.stack([0*zz,cy+0*zz,zz],1),(0,0,1),(0,-1,0),a,0,reach=.205,far=False,default=.15); R0=np.clip(R0,R1+.004,R1+.026); R0=smooth_grid(R0[...,None],14,True)[...,0]
    from scipy.interpolate import RectBivariateSpline as RB
    Rf=RB(zz,np.linspace(-TAU,2*TAU,3*nu,endpoint=False),np.concatenate([R0]*3,1),kx=2,ky=3)
    def mk(ts,aa,fine):
        T_,A_=np.meshgrid(ts,aa,indexing='ij'); t=np.clip(T_,0,1); z=zt(A_)*(1-t)+zb(A_)*t; r=Rf.ev(z,A_)+base+o0*(1-t)+o1*t+bow*np.sin(t*PI)
        if fine and bump is not None: r=r+bump(A_,t)
        ins=np.where((T_<0)|(T_>1),lip,0); r=r-ins; return np.stack([r*np.sin(A_),cy-r*np.cos(A_),z],-1)
    lo=mk(np.concatenate([[-1],np.linspace(0,1,nv),[2]]),a,0); hi=mk(np.concatenate([[-1],np.linspace(0,1,hv),[2]]),np.linspace(0,TAU,nu*8,endpoint=False),1)
    p=grid_part(name,mat,lo,hi,wrap=True,w=w or (lambda P:bw(P,['hips','spine','chest'],k=30)),den=den); fix_out(p,None,p.V); return p
_pk=lambda a,p=1.:np.maximum(0,np.cos(a))**p; keel=lambda a,t:.0050*np.exp(-(np.angle(np.exp(1j*a))/.050)**2)
_bk=lambda a,p=1.:np.maximum(0,-np.cos(a))**p; keel2=lambda a,t:.0085*np.exp(-np.abs(np.angle(np.exp(1j*a)))/.085)-.0030*np.exp(-((np.abs(np.angle(np.exp(1j*a)))-.55)/.30)**2)
lame('rib2','plate',lambda a:1.204+.004*_pk(a,2),lambda a:1.158-.026*_pk(a,7),.0066,.0118,bump=keel2)
lame('rib1','plate',lambda a:1.258+.006*_pk(a,2),lambda a:1.206-.027*_pk(a,7),.0092,.0150,bump=keel2)
lame('rib0','plate',lambda a:1.292+.046*_pk(a,7)+.014*_bk(a,3),lambda a:1.260-.028*_pk(a,7),.0122,.0182,nv=7,bump=keel2)
exec(open('dress2.py').read())
