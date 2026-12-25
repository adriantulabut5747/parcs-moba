# ================================================================== the man himself: skin, eyes, lashes, hair
_hg=lambda P:(lambda w:P+(P-np.array([0,-.030,1.600]))*(.075*w[...,None]))(sm((np.asarray(P,float)[...,2]-1.545)/.075))
EC={s:_hg(np.array([s*.0297,-.1340,1.7226])) for s in (1,-1)}; ER=.0160*1.075
HT=bvh(V,F); HN=normals(V,F)
ctr=V[F].mean(1); fn=nrm(np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]))
HC0=np.array([0,-.040,1.775])                      # the middle of the head
def sph(th,ph): th,ph=np.radians(th),np.radians(ph); return np.stack([np.sin(th)*np.cos(ph),-np.cos(th)*np.cos(ph),np.sin(ph)*np.ones_like(th)],-1)
# how far out the head is in every direction: ears left out, holes filled, everything a little smoother than life
_ta,_pa=np.arange(-180,180,3.),np.arange(-88,89,3.)
def _radii():
    earv=(np.abs(V[:,0])>.066)&(np.abs(V[:,2]-1.715)<.05)&(np.abs(V[:,1]+.030)<.045)&(V[:,2]>1.6); TR=bvh(V,F[~earv[F].any(1)]); R=np.full((len(_pa),len(_ta)),np.nan)
    for i,p in enumerate(_pa):
        for j,t in enumerate(_ta):
            d=Vector(sph(t,p)); r=0
            for _ in range(6):
                h=TR.ray_cast(Vector(HC0)+d*(r+.0003),d,.32-r)
                if h[0] is None: break
                r=(h[0]-Vector(HC0)).length
            if r>.05: R[i,j]=r
    R[np.ix_(_pa<=-36,np.arange(len(_ta)))]=np.nan; e_=(np.abs(np.abs(_ta)-98)<27)[None]&((_pa>-50)&(_pa<8))[:,None]; R[e_&(R>.092)]=np.nan
    bad=np.isnan(R); X=np.where(bad,np.nanmedian(R),R); print('ear side',np.round(R[_pa==-7][0,80:100],3))
    for _ in range(600): Y=(np.roll(X,1,1)+np.roll(X,-1,1)+np.concatenate([X[:1],X[:-1]])+np.concatenate([X[1:],X[-1:]]))/4; X=np.where(bad,Y,X)
    for _ in range(2): X=.4*X+.6*(np.roll(X,1,1)+np.roll(X,-1,1)+np.concatenate([X[:1],X[:-1]])+np.concatenate([X[1:],X[-1:]]))/4
    k=int(np.searchsorted(_pa,-37)); X[:k]=np.minimum(X[:k],X[k]*1.0+0*X[:k]); return X
_RR=_radii(); from scipy.ndimage import map_coordinates as _mc
def scalp(th,ph,off=0.):
    """a point over the head: th 0 is the face, 90 his left ear, 180 the back; ph is height"""
    th=np.atleast_1d(np.asarray(th,float)); ph=np.broadcast_to(np.asarray(ph,float),th.shape); X=np.concatenate([_RR[:,-3:],_RR,_RR[:,:3]],1); r=_mc(X,[(ph+88)/3,((th+180)%360)/3+3],order=1,mode='nearest'); return HC0+sph(th,ph)*(r+np.asarray(off))[:,None]
# hairline: how high the hair starts, round the head
_hl=np.array([[0,20],[12,21.5],[26,23],[38,21],[48,17],[56,9],[62,-5],[68,-21],[74,-34],[79,-26],[84,-2],[95,7],[108,3],[118,-13],[128,-32],[140,-44],[160,-48],[180,-49]],float)
hairline=lambda th:np.interp(np.abs((np.asarray(th)+180)%360-180),_hl[:,0],_hl[:,1])
rel=ctr-HC0; fth=np.degrees(np.arctan2(rel[:,0],-rel[:,1])); fph=np.degrees(np.arcsin(rel[:,2]/np.linalg.norm(rel,axis=1)))
# ------------------------------------------------------------------ which skin shows
D=np.array([sph(a,b) for b in (-60,-35,-10,12,35,60) for a in range(0,360,30)]); 
def openness(fi):
    o=[]
    for i in fi:
        c,n=ctr[i],fn[i]; k=0;m=0
        for d in D:
            if d@n<.15: continue
            m+=1; h=HT.ray_cast(Vector(c+n*.0006),Vector(d),.5); k+=h[0] is None
        o.append(k/max(m,1))
    return np.array(o)
headf=np.where((ctr[:,2]>1.50)&(np.abs(ctr[:,0])<.12)&~((fph>hairline(fth)+9)&(ctr[:,2]>1.60)))[0]; op=openness(headf); inside=((np.abs(ctr[headf,0])<.030)&(np.abs(ctr[headf,2]-1.650)<.028)&(ctr[headf,1]>-.176))|(np.linalg.norm(ctr[headf]-np.where(ctr[headf,:1]>0,EC[1],EC[-1]),axis=1)<ER*.99); headf=headf[~(inside&(op<=.03))]
# left and right share one drawing on the hands and arms
mt=cKDTree(V*[-1,1,1]); mv=mt.query(V)[1]; fkey={tuple(sorted(q)):i for i,q in enumerate(F.tolist())}; 
def flatlen(fs):
    A3=np.linalg.norm(np.cross(V[F[fs][:,2]]-V[F[fs][:,0]],V[F[fs][:,3]]-V[F[fs][:,1]]),axis=1)/2; q=UV[FT[fs]]; a,b=q[:,2]-q[:,0],q[:,3]-q[:,1]; A2=np.abs(a[:,0]*b[:,1]-a[:,1]*b[:,0])/2; return math.sqrt(A3.sum()/A2.sum())
def flesh(name,mat,fs,lv,w=None,den=1.,off=0.,share=None):
    fs=np.asarray(fs); sc_=flatlen(fs); q=F[fs]; ids=np.unique(q); m=np.full(len(V),-1); m[ids]=np.arange(len(ids)); lo=m[q]
    vv=V+HN*off; hv,hf,_=subdivide(vv[ids],lo,lv); uvl=UV[FT[fs]]*sc_
    if share is not None:   # take the twin's corners
        for a,(face,f) in enumerate(zip(q,fs)):
            t=fkey[tuple(sorted(mv[face]))]; pos={int(x):k for k,x in enumerate(F[t])}; uvl[a]=UV[FT[t]][[pos[int(mv[x])] for x in face]]*sc_
    q1=np.array([[0,1,2,3]]); tv,tf,_=subdivide(np.array([[0,0,0],[1,0,0],[1,1,0],[0,1,0]],float),q1,lv,linear=True); st=tv[tf][:,:,:2]; s,t=st[...,0],st[...,1]; wq=np.stack([(1-s)*(1-t),s*(1-t),s*t,(1-s)*t],-1); huv=np.einsum('kcw,fwd->fkcd',wq,uvl).reshape(-1,4,2)
    p=Part(name,mat,(vv[ids],lo),(hv,hf),uvl,huv,w or W[ids],None,None,den); p.ids=ids; return put(p)
def lidw(P,Wt):
    """the upper lids follow their own bones"""
    out={BN[i]:Wt[:,i] for i in range(len(BN)) if Wt[:,i].max()>.001}
    for s,S in ((1,'L'),(-1,'R')):
        e=EC[s]; q=P-e; r=np.linalg.norm(q,axis=1); a=np.degrees(np.arctan2(q[:,2],-q[:,1])); on=(np.abs(q[:,0])<.024)&(q[:,1]<-.004)&(r<ER*1.55); k=on*sm((a-LIDA[s](q[:,0])+7)/5)*sm((LIDA[s](q[:,0])+34-a)/22)*sm((.0235-np.abs(q[:,0]))/.007)*sm((ER*1.5-r)/(ER*.32)); out={n:x*(1-k) for n,x in out.items()}; out['lid'+S]=k
    return out
# where the lids end over each eye, seen from the front
def lids(s):
    e=EC[s]; xs=np.linspace(-.0205,.0205,42); up=[];lo_=[]
    for x in xs:
        col=[]
        for z in np.linspace(-.014,.014,113):
            h=HT.ray_cast(Vector((e[0]+x,-.4,e[2]+z)),Vector((0,1,0)),1.); yb=e[1]-math.sqrt(max(0,ER**2-x*x-z*z)); col.append((z,h[0] is None or h[0].y>yb+.0002,h[0].y if h[0] is not None else 9))
        zs=[c[0] for c in col if c[1]]
        if len(zs)<3: up.append(np.nan); lo_.append(np.nan)
        else: up.append(max(zs)); lo_.append(min(zs))
    return xs,np.array(up),np.array(lo_)
LID={s:lids(s) for s in (1,-1)}; LIDA={}
for s,(x,u,l) in LID.items():
    ok=~np.isnan(u); LIDA[s]=(lambda q,x=x[ok],u=u[ok]:np.degrees(np.arcsin(np.clip(np.interp(q,x,u)/ER,-1,1)))); print('eye',s,'opens',x[ok].min(),x[ok].max(),'high',np.nanmax(u),np.nanmin(l))
for s,S in ((1,'L'),(-1,'R')): bone('lid'+S,'head',EC[s],EC[s]+[0,-.02,.0]); bone('eye'+S,'head',EC[s],EC[s]+[0,-.03,0])
ids=np.unique(F[headf]); face=flesh('face','face',headf,2,den=3.6,w=lidw(V[ids],W[ids]))
# ------------------------------------------------------------------ the mask: dark cloth drawn tight over nose and jaw, and a moon of steel under it
MA=np.arange(-96,97,4.); MZ=np.linspace(1.560,1.735,71)
HULL=dict(A=.50,B=.6,C=.45)[VAR]
def _mask():
    earv=(np.abs(V[:,0])>.066)&(np.abs(V[:,2]-1.715)<.05)&(np.abs(V[:,1]+.030)<.045)&(V[:,2]>1.6); TR=bvh(V,F[~earv[F].any(1)]); c=np.stack([0*MZ,-.050+0*MZ,MZ],1); R=wrapon(TR,c,(0,0,1),(0,-1,0),np.radians(MA),0,reach=.16,default=.07)
    for j in range(len(MA)):   # cloth pulled straight from the nose to the chin
        h=[]
        for i in range(len(MZ)):
            while len(h)>1 and (R[h[-1],j]-R[h[-2],j])*(i-h[-2])<=(R[i,j]-R[h[-2],j])*(h[-1]-h[-2]): h.pop()
            h.append(i)
        R[:,j]=np.interp(np.arange(len(MZ)),h,R[h,j])*HULL+(1-HULL)*R[:,j]
    R=smooth_grid(R[...,None],3)[...,0]; R=np.maximum(R,smooth_grid(R[...,None],10)[...,0]); return R
MR=_mask(); _A,_Z=np.meshgrid(np.abs(MA),MZ); MR=MR*(1-.075*ss(1.672,1.612,_Z)*ss(18,55,_A))+.0045*np.exp(-(_A/16)**2)*np.exp(-((_Z-1.606)/.014)**2)+.0022*np.exp(-(_A/13)**2)*np.exp(-((_Z-1.697)/.012)**2); from scipy.interpolate import RectBivariateSpline as _RB
MF=_RB(MZ,np.radians(MA),MR,kx=3,ky=3); mztop=dict(A=lambda a:1.7120-.0095*ss(math.radians(5),math.radians(24),np.abs(a))+.013*ss(math.radians(40),math.radians(88),np.abs(a)),B=lambda a:1.7000-.003*ss(0,1,np.abs(a))+0*a,C=lambda a:1.7095-.0125*ss(math.radians(5),math.radians(28),np.abs(a))+.015*ss(math.radians(42),math.radians(88),np.abs(a)))[VAR]
def maskpart(name,mat,zt,zb,A1,off,nv,nu,bump=None,rim=.004,den=2.2,w=None):
    def mk(nv,nu,fine):
        a=np.linspace(-A1,A1,nu); a=a*(1-.0*a); t=np.concatenate([[-1],np.linspace(0,1,nv),[2]]); T_,A_=np.meshgrid(t,a,indexing='ij'); q=np.clip(T_,0,1); z=zt(A_)*(1-q)+zb(A_)*q; off_=off(A_) if callable(off) else off; r=MF.ev(z,A_)+off_+.0030*np.exp(-(A_/math.radians(7))**2)*ss(1.60,1.66,z)
        if fine and bump is not None: r=r+bump(A_,q)
        r=r-np.where((T_<0)|(T_>1),rim+off_*.6,0); return np.stack([r*np.sin(A_),-.050-r*np.cos(A_),z],-1)
    p=grid_part(name,mat,mk(nv,nu,0),mk((nv-1)*9+1,(nu-1)*9+1,1),w=w or 'head',den=den); fix_out(p,np.array([0,-1.,0])); return p
def mfold(a,q):
    o=0*a
    for k,(z0,sl_,am) in enumerate(((.30,.20,.0022),(.55,.34,.0026),(.80,.46,.0024))):   # folds that climb from the jaw to the bridge of the nose
        d=q-(z0-sl_*np.abs(a)/1.5+.02*np.sin(a*7+k)); o=o+am*np.exp(-np.maximum(d,0)/.13)*(d>-.03)*ss(-.03,.0,d)*ss(.05,.22,np.abs(a))
    return o
MW=lambda P:(lambda t:{'head':t,'neck':1-t})(ss(1.585,1.625,P[:,2]))
maskpart('mask','mask',mztop,lambda a:1.590+.012*ss(.9,1.5,np.abs(a)),math.radians(94),.0042,9,25,mfold,w=MW)
_q=lambda a:np.clip(np.abs(a)/math.radians(80),0,1)
if VAR=='B': maskpart('jaw','plate',lambda a:1.7125-.0165*ss(math.radians(3),math.radians(22),np.abs(a))+.019*np.clip((np.abs(a)-math.radians(24))/math.radians(46),0,1)**1.6,lambda a:1.5990+.004*_q(a)+.106*np.clip((np.abs(a)-math.radians(16))/math.radians(54),0,1)**1.35,math.radians(80),lambda a:.0098-.0076*ss(math.radians(36),math.radians(66),np.abs(a)),9,41,lambda a,q:.0075*np.exp(-np.abs(a)/math.radians(9))*ss(0,.25,q)*ss(1.06,.7,q)+.0030*np.exp(-np.abs(np.abs(a)-math.radians(34)-.20*(q-.5))/.10)-.0020*np.exp(-((np.abs(a)-math.radians(20))/.09)**2),rim=.005,den=2.6)
_th=np.arctan2(ctr[:,0],-(ctr[:,1]+.050)); _hid=(np.abs(_th)<math.radians(84))&(ctr[:,2]<mztop(_th)-.013)&(ctr[:,2]>1.600)&(ctr[:,1]<-.045); headf=headf[~_hid[headf]]; PARTS.remove(face); ids=np.unique(F[headf]); face=flesh('face','face',headf,2,den=3.6,w=lidw(V[ids],W[ids])); print('face faces',len(headf))
vf=np.where((ctr[:,2]>1.27)&(ctr[:,2]<1.545)&(np.abs(ctr[:,0])<.105)&(ctr[:,1]<-.02))[0]; flesh('vneck','mail2',vf,2,den=1.1,off=.0015,w=lambda P:bw(P,['spine','chest','neck','clavL','clavR']))
def limbt(P,s,seg): m=np.array([s,1,1]); a,b=((J['l-shoulder'],J['l-elbow']),(J['l-elbow'],J['l-hand']))[seg]; a,b=a*m,b*m; return ((P-a)@(b-a))/((b-a)@(b-a))
sid=ctr[:,0]<0; hd=lambda s:np.where((ctr[:,0]*s>.40)&(limbt(ctr,s,1)>.90)&(ctr[:,2]>.7))[0]
hl,hr_=hd(1),hd(-1); flesh('handL','hand',hl,1,den=1.5); flesh('handR','hand',hr_,1,den=1.5,share=1)
af=np.where((ctr[:,0]<-.12)&(limbt(ctr,-1,0)>.30)&(limbt(ctr,-1,0)<.88)&(ctr[:,2]>1.2))[0]; flesh('armR0','armskin',af,1,den=1.0)
# ------------------------------------------------------------------ eyes
for s,S in ((1,'L'),(-1,'R')):
    e=EC[s]; 
    def ball(n,m):
        r=np.linspace(0,1,n); a=np.linspace(0,TAU,m,endpoint=False); al=r*math.radians(78); q=np.stack([np.sin(al)[:,None]*np.cos(a)[None],-np.cos(al)[:,None]*np.ones((1,m)),np.sin(al)[:,None]*np.sin(a)[None]],-1); b=1+.055*np.exp(-(al/.38)**4)[:,None,None]; return e+q*ER*b
    p=grid_part('eyeb'+S,'eye',ball(7,16),ball(25,64),wrap=True,w='eye'+S,den=6.0)
    for q,X in (('uv',(p.V,p.F)),('huv',(p.HV,p.HF))): P=X[0][X[1]]-e; al=np.arccos(np.clip(-P[...,1]/np.linalg.norm(P,axis=-1),-1,1)); d=P[...,[0,2]]*[s,1]; d=d/np.maximum(1e-9,np.linalg.norm(d,axis=-1,keepdims=True)); setattr(p,q,d*(al*ER)[...,None])
    p.pc=np.concatenate([p.uv/ER,0*p.uv[...,:1]],-1); p.hpc=np.concatenate([p.huv/ER,0*p.huv[...,:1]],-1); p.size=(ER,ER); fix_out(p,None,e[None]); nn=normals(p.V,p.F)
    if (nn*(p.V-e)).sum()<0: p.F,p.HF,p.uv,p.huv,p.pc,p.hpc=[a[:,::-1] for a in (p.F,p.HF,p.uv,p.huv,p.pc,p.hpc)]
    if s<0: p.share='eyebL'
    # lashes along the upper lid, longer to the outside; a short row under
    x,u,l=LID[s]; ok=~np.isnan(u); x,u,l=x[ok],u[ok],l[ok]
    for row,(z,ln,nm) in enumerate(((u,.0082,'lash'),(l,.0032,'lash2'))):
        q=np.linspace(x.min()+.0008,x.max()-.0008,11); zz=np.interp(q,x,blur1(z,3)); o=np.clip((q*s-x.min()*s*0)/.02,-1,1); L=ln*(.62+.42*np.clip(o,-1,1)) if row==0 else ln*(.7+.3*o); base=np.stack([e[0]+q,e[1]-np.sqrt(np.maximum(1e-9,ER**2-q*q-zz*zz))-.0010,e[2]+zz+(.0006 if row==0 else -.0004)],1)
        out=nrm(np.stack([o*s*.75,-1.0*np.ones_like(q),0*q],1)); g=np.stack([base,base+out*(L*.60)[:,None]+[0,0,(-.0002 if row==0 else -.0010)],base+out*(L*.95)[:,None]+np.array([0,0,1.])*((L*.42) if row==0 else (-L*.5))[:,None]])
        p=grid_part(nm+S,'lash',g,resample(g,9,41),w='lid'+S if row==0 else 'head',den=5.0,alpha=True); fix_out(p,np.array([0,-.5,1.])); p.nohi=1
        if s<0: p.share=nm+'L'
# ------------------------------------------------------------------ hair
HAIR=[]; rh=np.random.default_rng(21)
TIE=scalp([180],[-9],.030)[0]; TD=nrm(TIE-HC0)
def spl(P,n):
    P=np.asarray(P,float); from scipy.interpolate import PchipInterpolator; d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]); from scipy.interpolate import CubicSpline; return CubicSpline(d/d[-1],P)(np.linspace(0,1,n))
def lock(P,wd,ht,w='head',out=None,n=9,strip=None,prof=None,twist=0,lod=1,den=1):
    """one tapered lock of hair along P: a lens in section, laid on a shared strip of strands"""
    P=spl(P,n); t=np.linspace(0,1,n); T=nrm(np.gradient(P,axis=0)); O=nrm(P-HC0) if out is None else np.broadcast_to(out,P.shape) if np.ndim(out)==1 else out(P); N=nrm(O-T*(O*T).sum(1,keepdims=True)); S=np.cross(T,N)
    if np.any(twist): a=np.radians(np.asarray(twist)*t if np.ndim(twist)==0 else np.interp(t,np.linspace(0,1,len(twist)),twist)); N,S=N*np.cos(a)[:,None]+S*np.sin(a)[:,None],S*np.cos(a)[:,None]-N*np.sin(a)[:,None]
    pr=(np.interp(t,[0,.12,.40,.70,.90,1.],[.45,.80,1.,.80,.40,.04]) if prof is None else np.interp(t,np.linspace(0,1,len(prof)),prof))*wd/2; h=ht*np.interp(t,[0,.15,.5,.85,1.],[.5,1,1,.6,.05]); 
    us=np.array([-1,-.52,0,.52,1.]); hh=np.array([0,.78,1.,.78,0]); G=P[:,None]+S[:,None]*(us[None]*pr[:,None])[...,None]+N[:,None]*(hh[None]*h[:,None])[...,None]; un=P[:,None]-N[:,None]*(.35*h)[:,None,None]; G=np.concatenate([G,un],1)   # 5 over, 1 under
    f=[];uv=[];st=rh.integers(4) if strip is None else strip; su=np.array([0,.24,.5,.76,1.,.5,0.])
    for i in range(n-1):
        for j in range(6):
            a,b=i*6+j,i*6+(j+1)%6; f.append([a,b,b+6,a+6]); c0,c1=su[j],su[j+1] if j<5 else 0.; uv.append([[c0,t[i]],[c1,t[i]],[c1,t[i+1]],[c0,t[i+1]]])
    f=np.array(f); uv=np.array(uv); v=G.reshape(-1,3); nn=normals(v,f); c=np.repeat(P,6,0)
    if (nn*(v-c)).sum()<0: f=f[:,::-1]; uv=uv[:,::-1]
    HAIR.append(dict(v=v,f=f,uv=uv,strip=int(st),w=w,t=np.repeat(t,6),lod=lod,len=np.linalg.norm(np.diff(P,axis=0),axis=1).sum(),wd=wd)); return P
def way(pts): a=np.array(pts,float); return scalp(a[:,0],a[:,1],a[:,2])
# the cap: every strand runs from the hairline to the tie
def capgrid(nv,nu,off):
    th_=np.linspace(-180,180,nu,endpoint=False); G=np.zeros((nv,nu,3)); vv=np.linspace(0,1,nv)
    for j,a in enumerate(th_):
        d0=sph(a,hairline(a)-1.5); sn=np.arccos(np.clip(d0@TD,-1,1))
        d=nrm(np.stack([(d0*np.sin((1-v)*sn)+TD*np.sin(v*sn))/np.sin(sn) for v in vv])); th2=np.degrees(np.arctan2(d[:,0],-d[:,1])); ph2=np.degrees(np.arcsin(np.clip(d[:,2],-1,1))); G[:,j]=scalp(th2,ph2,off(vv,a))
    return G
coff=lambda v,a:.0018+.0135*sm(v/.22)+.010*sm((v-.55)/.45)*(1-.4*0)
CG=capgrid(12,44,coff); HG=resample(CG,121,44*9,True); thh=np.linspace(-PI,PI,44*9,endpoint=False)[None]; vv_=np.linspace(0,1,121)[:,None]
def ridge_(x,ph,k): return np.abs(np.sin(x*k+ph))
clump=.0034*(ridge_(thh+.05*np.sin(vv_*4),.3,9.5)**.7+.6*ridge_(thh+.04*np.sin(vv_*6+1),1.1,23)**.7-1)*sm(vv_/.10)*(1-.35*vv_); HG=HG+nrm(HG-HC0)*clump[...,None]
cap=grid_part('cap','haircap',CG,HG,wrap=True,w='head',den=1.3,alpha=True); fix_out(cap,None,HC0[None]); nn=normals(cap.V,cap.F)
if (nn*(cap.V-HC0)).sum()<0: cap.F,cap.HF,cap.uv,cap.huv,cap.pc,cap.hpc=[a[:,::-1] for a in (cap.F,cap.HF,cap.uv,cap.huv,cap.pc,cap.hpc)]
tth,tph=math.degrees(math.atan2(TD[0],-TD[1])),math.degrees(math.asin(TD[2]))
def swept(a,v0,lift,wd,ht,n=9,wob=0,**k):
    d0=sph(a,hairline(a)); sn=math.acos(np.clip(d0@TD,-1,1)); vs=np.array([v0,v0+(1-v0)*.2,v0+(1-v0)*.45,v0+(1-v0)*.72,.985]); d=nrm(np.stack([(d0*math.sin((1-v)*sn)+TD*math.sin(v*sn))/math.sin(sn) for v in vs])); ax=nrm(np.cross(d,TD)); d=nrm(d+ax*(wob*np.sin(vs*PI))[:,None]); of=coff(vs,a)+lift*np.array([.15,1,1.15,.9,.5])
    P=scalp(np.degrees(np.arctan2(d[:,0],-d[:,1])),np.degrees(np.arcsin(d[:,2])),of); return lock(P,wd,ht,n=n,prof=[.35,.85,1.,.85,.6,.45],**k)
for i,a in enumerate((-172,-155,-138,-122,-106,-92,-78,78,92,106,122,138,155,172)): swept(a+rh.uniform(-3,3),rh.uniform(0,.04),rh.uniform(.003,.007),rh.uniform(.030,.042),rh.uniform(.007,.010),wob=rh.uniform(-.05,.05),n=8)
def bang(a0,a1,a2,ph2,wd,off=.012,lift=.034,ht=.007,ph1=36,w='head',n=11,**k):
    r=way([(a0,70,.016),(a0+(a1-a0)*.45,56,lift),(a1,ph1,lift*.90),(a1+(a2-a1)*.62,ph1+(ph2-ph1)*.56,off*1.35),(a2,ph2,off)]); return lock(r,wd,ht,n=n,w=w,prof=[.35,.80,1.,.95,.66,.05],**k)
sl=lambda S:(lambda t:{'head':1-sm((t-.30)/.5),f'sp_lock{S}_0':sm((t-.30)/.5)})
_m=lambda *l:tuple((s*a,s*b,p,w,o,k) for a,b,p,w,o,k in l for s in (1,-1))
HP=dict(A=((12,3,-27,.024,.015,.004),(6,-9,-15,.022,.018,.007),(20,24,-17,.026,.016,.006),(24,38,-32,.030,.017,.009),(30,49,-22,.030,.021,.013),(-6,-22,-14,.026,.016,.006),(-14,-36,-31,.030,.018,.009),(-24,-48,-24,.030,.021,.013),(-10,-29,-22,.018,.023,.012),(17,31,-26,.018,.022,.012))+_m((36,58,-44,.034,.022,.014),(42,64,-30,.036,.025,.019),(48,70,-52,.034,.021,.016),(54,76,-38,.034,.024,.020),(38,50,-10,.030,.012,.006),(50,62,-14,.030,.012,.006)),
 B=((8,-4,-11,.026,.015,.005),(-6,-20,-15,.030,.016,.007),(-16,-38,-22,.030,.018,.009),(18,26,-13,.030,.016,.007),(26,42,-24,.030,.018,.010),(-2,8,-7,.024,.013,.004),(12,16,-9,.024,.013,.004))+_m((34,54,-36,.034,.021,.013),(44,66,-50,.034,.022,.017),(52,74,-34,.034,.022,.019),(38,50,-10,.030,.012,.006),(50,62,-14,.030,.012,.006)),
 C=((10,0,-25,.025,.017,.005),(14,10,-12,.024,.020,.009),(4,-13,-12,.026,.019,.008),(-6,-30,-37,.031,.020,.010),(-16,-44,-28,.032,.023,.014),(18,26,-20,.028,.018,.007),(24,42,-36,.031,.020,.010),(30,52,-26,.032,.023,.015),(-2,-23,-14,.020,.025,.013),(17,34,-27,.019,.025,.013))+_m((36,58,-50,.036,.024,.015),(42,64,-34,.038,.027,.021),(48,70,-58,.036,.023,.018),(54,78,-42,.036,.026,.023),(38,50,-10,.030,.012,.006),(50,62,-14,.030,.012,.006)))
# a few sharp points out from under the brim: one long one between the eyes, the rest swept to his right
def point(a0,a1,p1,wd,off,kick=.0,ht=.0085,n=13,pr=(.7,1.,1.,.96,.84,.60,.02)):
    r=way([(a0,46,.012),(a0+(a1-a0)*.25,34,.016),(a0+(a1-a0)*.60,(34+p1)*.5+3,off*1.15),(a0+(a1-a0)*.86,p1+(34-p1)*.16,off),(a1,p1,off*.8+kick)]); return lock(r,wd,ht,n=n,prof=list(pr))
for q in HP[VAR] if VAR in HP else ((9,-7,-26,.021,.017,.004),(-4,-27,-14,.026,.018,.008),(-18,-45,-24,.028,.018,.010),(-34,-60,-10,.028,.017,.014),(22,33,-12,.024,.017,.008),(34,54,-22,.027,.018,.012),(48,66,-6,.026,.016,.014),(2,-15,-2,.014,.020,.006),(28,43,0,.013,.020,.008),(-30,-47,-4,.028,.012,.006),(-44,-60,-8,.030,.012,.006),(38,50,-6,.026,.012,.006),(50,62,-8,.030,.012,.006)): point(*q)
# long pieces in front of the ears
for s,S in ((1,'L'),(-1,'R')):
    P=way([(s*46,40,.026),(s*62,20,.026),(s*70,-6,.019),(s*70,-32,.014)]); P=np.concatenate([P,[[s*.092,-.094,1.680],[s*.098,-.110,1.640],[s*.090,-.122,1.600]]]); bone(f'sp_lock{S}_0','head',P[2],P[5]); lock(P,.036,.011,w=sl(S),n=14,prof=[.6,.95,1.,.95,.74,.40,.02]); Q=way([(s*40,44,.026),(s*52,26,.027),(s*60,6,.022),(s*63,-16,.016)]); lock(np.concatenate([Q,[[s*.083,-.108,1.700]]]),.026,.009,n=10,prof=[.6,1.,.95,.62,.03]); lock(P+np.array([s*.004,.016,.012])*np.linspace(.3,1,len(P))[:,None],.017,.007,w=sl(S),n=12,prof=[.5,.9,1.,.85,.6,.3,.03]); P=way([(s*52,34,.022),(s*72,12,.022),(s*79,-14,.014),(s*78,-36,.012)]); P=np.concatenate([P,[[s*.080,-.058,1.668]]]); lock(P,.018,.006,w=sl(S),n=10)
# under them, close to the skin, so no light comes through over the ears
for s in (1,-1):
    lock(way([(s*48,36,.016),(s*66,24,.011),(s*77,11,.007),(s*83,-1,.005),(s*86,-12,.004)]),.034,.005,n=8); lock(way([(s*70,40,.016),(s*84,26,.011),(s*92,13,.008),(s*98,2,.006)]),.034,.005,n=8)
    lock(np.array([[s*.076,-.035,1.812],[s*.083,-.034,1.785],[s*.087,-.034,1.757],[s*.088,-.034,1.728],[s*.087,-.030,1.700]]),.030,.006,out=lambda P:np.tile([0,-1.,0],(len(P),1)),n=7)
# short hair at the nape, under the tail
for a in (-150,-132,132,150,-168,168,180): P=way([(a,-26,.013),(a*.995,-38,.015),(a*.985,-47,.013),(a*.97,-53,.017)]); lock(P,.030,.006,n=7)
# the tail: up from the tie, over the hat's brim, ends loose
back=nrm(np.array([0,1.,-.28])); spine=np.array([TIE-back*.006,TIE+back*.036,TIE+[0,.078,-.040],TIE+[0,.104,-.110],TIE+[0,.112,-.200],TIE+[0,.116,-.310],TIE+[0,.128,-.430],TIE+[0,.150,-.570]]); SPN=spl(spine,40)
for i,(a,b) in enumerate(((.10,.34),(.34,.58),(.58,.80),(.80,1.))): bone(f'sp_pony_{i}','head' if i==0 else f'sp_pony_{i-1}',SPN[int(a*39)],SPN[int(b*39)])
def pw(t,k=1.):
    x=np.clip((t*k-.10)/.225,0,4); o={'head':1-sm(x/.7)}; r=1-o['head']; c=np.clip(x-.4,0,3)
    for i in range(4): o[f'sp_pony_{i}']=r*np.clip(1-np.abs(c-i),0,1)
    return o
from scipy.interpolate import CubicSpline as _CS
for i in range(24):
    a=TAU*(i*.381966*1.0)+.2; rr=math.sqrt((i+.6)/24); ln=rh.uniform(.74,1.) if i>7 else rh.uniform(.9,1.02); ln=min(ln,1.) ; t=np.linspace(0,ln,7); C=np.stack([np.interp(t,np.linspace(0,1,40),SPN[:,k]) for k in range(3)],1); T=nrm(np.gradient(C,axis=0)); X=np.tile([1.,0,0],(7,1)); Y=np.cross(T,X); sp=np.array([.010,.014,.027,.036,.040,.042,.052])*(.35+.85*rr)*rh.uniform(.85,1.2)
    P=C+X*(np.cos(a)*sp)[:,None]*1.15+Y*(np.sin(a)*sp)[:,None]*.75+rh.normal(0,.004,(7,3))*np.linspace(0,1,7)[:,None]; o=lambda P,a=a,C=C,ln=ln:(lambda q:nrm(P-np.stack([np.interp(q,np.linspace(0,1,len(C)),C[:,k]) for k in range(3)],1)+np.array([0,0.004,.004])))(np.linspace(0,1,len(P)))
    k_,r_=hatcone(P,-.016); P=P-HATN*(np.maximum(0,k_)*(r_<1.08))[:,None]
    lock(P,rh.uniform(.032,.046)*(1 if i<16 else .62),rh.uniform(.008,.012),w=(lambda t,ln=ln:pw(t,ln)),out=o,n=20,prof=[.35,.75,1.,1.,.85,.55,.05],twist=rh.uniform(-25,25))
# the tie: a red cord wound three times and a gold clasp
Q=TIE+back*.012; u_=nrm(np.cross(back,[1,0,0])); 
for k in range(3): a=np.linspace(0,TAU,12,endpoint=False); C=Q+back*(.0085*(k-1)); rope(f'tie{k}','redcord',C+(np.cos(a)*.0245)[:,None]*np.array([1.,0,0])+(np.sin(a)*.0215)[:,None]*u_,.0050,'head',True,n=5,den=.8)
def intohat(P,o=0.):
    k,r=hatcone(P,o); return P-HATN*(np.maximum(0,k)*ss(1.06,.98,r))[...,None]
for h in HAIR: h['v']=intohat(h['v'],-.003)
def hidden(V_,F_,d=.030):
    k,r=hatcone(V_); hh=(np.asarray(V_)-HATC)@HATN; return ((hh>.020)&(r<.80))[F_].all(1)
HAIR=[h for h in HAIR if not hidden(h['v'],h['f']).all()]
for h in HAIR: m=~hidden(h['v'],h['f']); h['f'],h['uv']=h['f'][m],h['uv'][m]
for p in PARTS:
    if p.name in('cap','face'): p.V=intohat(p.V,-.006 if p.name=='cap' else -.012); p.HV=intohat(p.HV,-.006 if p.name=='cap' else -.012)
print('hair locks',len(HAIR),'tris',sum(len(h['f'])*2 for h in HAIR),'flesh',{p.name:len(p.F)*2 for p in PARTS if p.mat in('face','mail2','hand','armskin')})

def wd_(w,P,t=None):
    if isinstance(w,str): return {w:np.ones(len(P),np.float32)}
    if callable(w): w=w(t) if t is not None else w(P)
    if isinstance(w,dict): return {k:np.broadcast_to(np.asarray(v,np.float32),(len(P),)).copy() for k,v in w.items() if np.max(v)>.002}
    w=np.asarray(w); return {BN[i]:w[:,i].astype(np.float32) for i in range(len(BN)) if w[:,i].max()>.002}
LEG=.080
EC0={k:np.array(v,float) for k,v in EC.items()}; HC00=np.array(HC0,float)
BE=dict(A=.20,B=.20,C=.24)[VAR]
def bigeyes(P):
    """larger, sharper eyes, their outer corners lifted"""
    P=np.array(P,float)
    for s_ in (1,-1):
        c=EC0[s_]; d=P-c; r=np.hypot(d[...,0],d[...,2]*1.1); f=ss(.050,.019,r)*ss(.012,-.004,d[...,1])*(P[...,2]>1.6); a=math.radians(3)*s_*f; x,z=d[...,0],d[...,2]; X=x*np.cos(a)-z*np.sin(a); Z=x*np.sin(a)+z*np.cos(a); P[...,0]+=f*0+(X*(1+BE*f)-x); P[...,2]+=Z*(1+BE*f)-z; P[...,1]+=.10*f*np.minimum(0,d[...,1])
    return P
def warp(P):
    """one last pull on everything at once, flesh, cloth and bones alike, so that he reads as one body"""
    P=np.array(P,float); x,y,z=P[...,0].copy(),P[...,1].copy(),P[...,2].copy(); s_=np.where(x>=0,1.,-1.)
    K_,H_,A_=J0['l-knee'],J0['l-upper-leg'],J0['l-ankle']; t=np.clip((z-K_[2])/(H_[2]-K_[2]),-.3,1); ax_=(K_[0]+(H_[0]-K_[0])*t)*s_; ay=K_[1]+(H_[1]-K_[1])*t; dx,dy=x-ax_,y-ay; r=np.hypot(dx,dy)+1e-9
    # the trousers: full at the hip, drawn in towards the knee, a small break of cloth over the band
    am=np.interp(z,[.40,.455,.52,.60,.70,.80,.90],[0,-.012,-.022,-.018,-.004,.004,0])*np.minimum(1,r/.080)*np.where(r>.16,np.clip(1-(r-.16)/.08,0,1),1); P[...,0]+=am*dx/r*ss(0,.07,np.abs(x)); P[...,1]+=am*dy/r
    # calves and boots with some weight in them
    u=np.clip((z-A_[2])/(K_[2]-A_[2]),0,1); cx=(A_[0]+(K_[0]-A_[0])*u)*s_; cy=A_[1]+(K_[1]-A_[1])*u; ex,ey=x-cx,y-cy; rr=np.hypot(ex,ey); near=np.clip(1-(rr-.13)/.05,0,1); k=near*(.15*ss(.10,.17,z)*ss(.46,.40,z)+.05*np.exp(-((z-.33)/.06)**2)); P[...,0]+=k*ex; P[...,1]+=k*ey+near*.007*np.exp(-((z-.335)/.065)**2)*np.clip(ey/.05,0,1)
    f=ss(.165,.09,z)*np.clip(1-(np.hypot(x-A_[0]*s_-.012*s_,np.clip(y+.10,0,9))-.16)/.05,0,1)*(np.abs(x)>.05); P[...,0]+=f*.13*(x-(A_[0]+.012)*s_); P[...,1]+=f*.08*(y-A_[1]); P[...,2]+=f*.10*np.clip(z-.02,0,.1)
    # a waist, not a corset; a chest and shoulders that belong to it
    a=.070*np.exp(-np.abs((z-1.130)/.125)**2.4); P[...,0]-=a*np.clip(x,-.17,.17); P[...,1]-=.40*a*np.clip(y-.012,-.13,.13)
    b_=ss(.62,.86,z)*ss(1.10,1.0,z); P[...,0]-=.075*b_*np.clip(x,-.24,.24)
    c=np.maximum(ss(1.16,1.42,z)*ss(1.60,1.52,z),ss(.30,.40,np.abs(x))*(z>.85)); P[...,0]+=.085*c*np.clip(x,-.17,.17); P[...,1]+=.05*ss(1.22,1.38,z)*ss(1.56,1.48,z)*np.clip(y-.012,-.13,.0)
    # lower arms: thicker from the elbow to the wrist
    for sg in (1,-1):
        m=np.array([sg,1,1]); E_,W_=J0['l-elbow']*m,J0['l-hand']*m; Q=np.stack([x,y,z],-1); d_=W_-E_; L2=d_@d_; q=((Q-E_)@d_)/L2; o=Q-(E_+np.clip(q,0,1.0)[...,None]*d_); o=o-np.clip(0,0,1)*o; rr=np.linalg.norm(o,axis=-1); k=np.interp(q,[-.10,.12,.35,.75,.95,1.10,1.25],[0,.05,.10,.13,.12,.04,0])*np.clip(1-(rr-.085)/.04,0,1)*(x*sg>.30); P+=k[...,None]*o
    P[...,2]+=LEG*np.clip((z-.13)/(.93-.13),0,1); return P
J0={k:np.array(v,float) for k,v in J.items()}
# ---- knees: a long pointed plate over the cloth, a smaller one looking out from under it
PTT=bvh(PT['v'].astype(float),PT['f'])
def knee(s):
    side='L' if s>0 else 'R'; m=np.array([s,1,1]); K=J['l-knee']*m; H_=J['l-upper-leg']*m; A_=J['l-ankle']*m; fw=nrm(np.array([.20*s,-1,0]))
    def pl(nm,z0,z1,nv,nu,wid,off,th_):
        v=np.linspace(0,1,nv); z=z0+(z1-z0)*v; c=np.array([(K+(H_-K)*((q-K[2])/(H_[2]-K[2]))) if q>K[2] else (K+(A_-K)*((K[2]-q)/(K[2]-A_[2]))) for q in z]); c[:,2]=z; c[:,1]=-.012; ax=np.array([0,0,-1.]); G=[]; u=np.linspace(0,1,nu); al=np.linspace(-70,70,57)
        R=wrapon(PTT,c,ax,fw,np.radians(al),0,reach=.25); R=smooth_grid(R[...,None],5)[...,0]
        for i in range(nv):
            h=wid(v[i]); a=np.linspace(-h,h,nu); r=np.interp(a,al,R[i])+off(2*u-1,v[i]); G.append(ringpoints(c[i:i+1],ax,fw,np.radians(a),r[None])[0])
        G=np.array(G)
        def w(P):
            q=np.array([PTT.find_nearest(Vector(x))[0] for x in np.asarray(P,float)]); w=bw(q,['leg'+side,'shin'+side],k=16); return .68*w+.32*w.mean(0,keepdims=True)
        return plate_from(nm,'plate',G,c,th_,w,den=1.6,hu=6,hv=6,bump=lambda u,v:.0050*np.exp(-((u-.5)/.030)**2)*np.clip(np.sin(PI*np.clip(v*1.02,0,1)),0,1)**.5)
    pl('knee'+side+'1',.500,.408,5,9,lambda v:np.interp(v,[0,.35,.7,1],[42,43,30,5]),lambda x,v:.0075+.011*(1-x*x)+.003*v,.0045)
    pl('knee'+side+'0',.640,.455,8,11,lambda v:np.interp(v,[0,.12,.30,.48,.72,.90,1],[4,17,33,42,35,16,3]),lambda x,v:.0085+.016*(1-x*x)*min(1,.35+2.2*v)+.012*np.sin(PI*min(1,v*1.05))*(1-abs(x))+.004*max(0,v-.55),.0065)
knee(1); knee(-1)
for p in PARTS: p.wd=wd_(p.w,p.V)
for h in HAIR: h['w']=wd_(h['w'],h['v'],h['t'])
for p in PARTS:   # the pants' middle seam: let one leg flow into the other
    if p.name!='pants': continue
    F_=np.asarray(p.F); E_=np.concatenate([F_[:,[i,(i+1)%F_.shape[1]]] for i in range(F_.shape[1])]); E_=E_[E_[:,0]!=E_[:,1]]; X_=np.asarray(p.V,float); from scipy.spatial import cKDTree as _T; pr=_T(X_).query_pairs(1e-5,output_type='ndarray'); E_=np.concatenate([E_,pr]) if len(pr) else E_
    n_=len(X_); k_=(ss(.13,.03,np.abs(X_[:,0]))*ss(.52,.66,X_[:,2])); dg=np.bincount(np.concatenate([E_[:,0],E_[:,1]]),minlength=n_)
    for b_ in list(p.wd):
        w_=np.array(p.wd[b_],float); w0=w_.copy()
        for _ in range(30): m_=(np.bincount(E_[:,0],w_[E_[:,1]],n_)+np.bincount(E_[:,1],w_[E_[:,0]],n_))/np.maximum(dg,1); w_=w_+(m_-w_)*k_*.8
        p.wd[b_]=w_
    t_=sum(np.asarray(v) for v in p.wd.values()); p.wd={k:np.asarray(v)/t_ for k,v in p.wd.items()}; print('pants seam smoothed')
import hem
for p in PARTS:
    if p.name in('koteL','bandR'): hem.slim(p,J0)
    if p.name=='pants': hem.fix(p,{1:[q for q in PARTS if q.name=='wrapL'][0].V,-1:[q for q in PARTS if q.name=='wrapR'][0].V},J0)
for p in PARTS: same=p.HV is p.V; p.V0,p.HV0=np.array(p.V,float),np.array(p.HV,float); hd=bigeyes if p.name in('face','eybL','eyebL','eyebR','lashL','lashR','lash2L','lash2R') else (lambda P:P); p.V=warp(hd(p.V)); p.HV=p.V if same else warp(hd(p.HV))
for h in HAIR: h['v']=warp(h['v'])
for p in PARTS:   # the collar's end goes down behind the rib plates
    if p.name in('lapL','lapR'):
        for A_ in ([p.V] if p.V is p.HV else [p.V,p.HV]): A_[:,1]+=.035*ss(1.315,1.265,A_[:,2])
EXTRA=[(n,p,warp(a),warp(b)) for n,p,a,b in EXTRA]; EC={k:warp(v) for k,v in EC.items()}; J={k:warp(v) for k,v in J.items()}; KAT['c']=warp(KAT['c']); TIE=warp(TIE); HC0=warp(HC0); HATD=(warp(HATD[0]),)+tuple(HATD[1:]); BH,BT_=warp(B['bh']),warp(B['bt'])
import pickle
out=[]
for p in PARTS:
    d={k:getattr(p,k,None) for k in ('name','mat','V','F','uv','HV','HF','huv','pc','hpc','den','team','alpha','share','round','size','nohi','wrap','V0','HV0')}; d['w']=p.wd; out.append(d)
from scipy.spatial import cKDTree as _K
pickle.dump(dict(parts=out,hair=HAIR,LEG=LEG,bones=[(BN[i],str(B['bp'][i]),BH[i],BT_[i]) for i in range(len(BN))]+EXTRA,EC=EC,ER=ER,LID=LID,J=J,V=V,F=F,W=W,BN=BN,KAT=KAT,TIE=TIE,HC0=HC0,HAT=HATD,EC0=EC0,HC00=HC00,J0=J0),open('parts.pkl','wb'))
