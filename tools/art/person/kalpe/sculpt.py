"""Hands worth looking at: every finger gets its bones back. Knuckles stand out, pads fill, tips are round, and each joint bends in one place."""
import numpy as np,sys; sys.path.insert(0,'/tmp/work/k3')
from scipy.ndimage import gaussian_filter1d as gf
a=dict(np.load('rigged0.npz')); V=a['v'].astype(float); W=a['w'].astype(float); BN=[str(x) for x in a['bn']]; bh,bt=a['bh'],a['bt']; ix={n:i for i,n in enumerate(BN)}
nrm=lambda v:v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True)); sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1)); ss=lambda a,b,x:sm((np.asarray(x,float)-a)/(b-a))
# half-width of a finger along its length (0, 1, 2 are the joints, 3 the tip), in mm
from sculpt_r import RAD as R
g=lambda k:bh[ix[k]]; H=g('handL'); D=nrm(np.cross(g('f21L')-H,g('f51L')-H)); nV=V.copy(); nW=W.copy(); INFO={}
fs=np.stack([W[:,[ix[f'f{f}{j}L'] for j in (1,2,3)]].sum(1) for f in range(1,6)],1); own=fs.argmax(1); allf=fs.sum(1)
for f in range(1,6):
    ii=[ix[f'f{f}{j}L'] for j in (1,2,3)]; P=np.array([bh[i] for i in ii]+[bt[ii[2]]]); sel=np.where((own==f-1)&(allf>.30))[0]; X=V[sel]; best=np.full(len(X),9.); s=np.zeros(len(X)); q=np.zeros((len(X),3)); tn=np.zeros((len(X),3))
    for j in range(3):
        d=P[j+1]-P[j]; t=(X-P[j])@d/(d@d); tc=np.clip(t,0 if j else -.8,1 if j<2 else 1.0); p=P[j]+tc[:,None]*d; r=np.linalg.norm(X-p,axis=1); m=r<best; best[m]=r[m]; s[m]=j+tc[m]; q[m]=p[m]; tn[m]=nrm(d)
    # which way is up on this finger
    if f==1: idx=g('f21L')-g('f11L'); up=nrm(D*.35-nrm(idx)*.95)
    else: up=D
    # smooth direction of the finger, so the frame turns gently at a joint
    sg=np.linspace(-.8,3,77); jt=np.array([nrm(P[j+1]-P[j]) for j in range(3)]); Tg=np.stack([np.interp(sg,[-.8,.5,1.5,2.5,3],[jt[0][k],jt[0][k],jt[1][k],jt[2][k],jt[2][k]]) for k in range(3)],1); Tg=nrm(Tg)
    T=nrm(np.stack([np.interp(s,sg,Tg[:,k]) for k in range(3)],1)); U=nrm(up-T*(T@up)[:,None]); E=np.cross(T,U); rel=X-q; cu,ce=(rel*U).sum(1),(rel*E).sum(1); ca=(rel*T).sum(1)
    # the true middle of the flesh, section by section
    Cu=np.zeros(77); Ce=np.zeros(77); ok=np.zeros(77,bool)
    for i,b in enumerate(sg):
        m=np.abs(s-b)<.17
        if m.sum()>5: Cu[i]=(cu[m].max()+cu[m].min())/2; Ce[i]=(ce[m].max()+ce[m].min())/2; ok[i]=1
    lo=.35 if f>1 else 1.0
    ok&=(sg>lo)&(sg<2.75); Cu=gf(np.interp(sg,sg[ok],Cu[ok]),4); Ce=gf(np.interp(sg,sg[ok],Ce[ok]),4)
    # towards the tip the bone and the flesh meet
    x=cu-np.interp(s,sg,Cu); y=ce-np.interp(s,sg,Ce); r=np.hypot(x,y)+1e-9; th=np.arctan2(y,x)  # 0 is the back of the finger
    Rt=np.interp(s,*R[f])/1000; back=np.clip(np.cos(th),0,1); palm=np.clip(-np.cos(th),0,1); side=np.abs(np.sin(th))
    shape=1+.10*back*sum(np.exp(-((s-j)/.16)**2) for j in (1,2))+.10*palm*sum(np.exp(-((s-c)/.27)**2) for c in (.48,1.5,2.5))-.10*palm*sum(np.exp(-((s-c)/.10)**2) for c in (1.,2.))-.05*back*np.exp(-((s-2.55)/.3)**2)+.02*side
    w=ss(.05,.55,s) if f>1 else ss(.80,1.25,s); w=w*ss(.30,.75,allf[sel]); rn=r*(1-w)+w*Rt*shape
    nx,ny=np.cos(th)*rn,np.sin(th)*rn; NP=q+U*(nx+np.interp(s,sg,Cu))[:,None]+E*(ny+np.interp(s,sg,Ce))[:,None]+T*ca[:,None]
    # the end: a round pad about one middle
    st=2.66; C=P[2]+(P[3]-P[2])*(st-2); Tt=jt[2]; Ut=nrm(up-Tt*(Tt@up)); Et=np.cross(Tt,Ut); C=C+Ut*np.interp(st,sg,Cu)+Et*np.interp(st,sg,Ce); rt=np.interp(st,*R[f])/1000; v=X-C; al=v@Tt; dr=nrm(np.stack([v@Ut,v@Et,np.maximum(al,-.004)*1.0],1)); el=np.array([.98,1.04,1.22])*rt; k=1/np.sqrt(((dr/el)**2).sum(1)); TP=C+(dr[:,0]*k)[:,None]*Ut+(dr[:,1]*k)[:,None]*Et+(dr[:,2]*k)[:,None]*Tt; kt=ss(-.002,.004,al)*(s>2.3); nV[sel]=NP*(1-kt)[:,None]+TP*kt[:,None]
    # one joint, one bend: the weights change over a short stretch round each knuckle
    k=ss(.35,.62,s) if f>1 else ss(1.0,1.3,s); tot=W[sel].sum(1); fw=np.zeros((len(sel),3)); b1,b2=ss(.76,1.24,s),ss(1.76,2.24,s); fw[:,0]=1-b1; fw[:,1]=b1*(1-b2); fw[:,2]=b2
    if f>1: ww=np.zeros((len(sel),W.shape[1])); ww[:,ii]=fw; nW[sel]=W[sel]*(1-k)[:,None]+ww*k[:,None]
    else: ww=np.zeros((len(sel),W.shape[1])); ww[:,ii]=fw; nW[sel]=W[sel]*(1-k)[:,None]+ww*k[:,None]
    INFO[f]=(sg,Cu,Ce); print('finger',f,len(sel),'centre up mm',(Cu[[24,34,44,54,64]]*1000).round(1),'side',(Ce[[24,34,44,54,64]]*1000).round(1),'moved mm',np.linalg.norm(nV[sel]-V[sel],axis=1).max().round(4)*1000)
# let the new shape settle: a little smoothing where fingers meet the palm
F=a['f']; E_=np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]); dv=nV-V; n=len(V); hot=(V[:,0]>.42)&(V[:,2]>.8); dg=np.maximum(1,np.bincount(E_[:,0],minlength=n)+np.bincount(E_[:,1],minlength=n))
for _ in range(3):
    m=np.stack([np.bincount(E_[:,0],dv[E_[:,1],k],n)+np.bincount(E_[:,1],dv[E_[:,0],k],n) for k in range(3)],1)/dg[:,None]; k_=np.where(allf>.6,.15,.6)*hot; dv=dv+(m-dv)*k_[:,None]
nV=V+dv
# the same on his right: find each point's twin in the mirror
from scipy.spatial import cKDTree
L_=np.where(hot)[0]; d,i=cKDTree(V).query(V[L_]*[-1,1,1]); print('twin miss',d.max()); nV[i]=nV[L_]*[-1,1,1]; sw_=lambda b:b[:-1]+{'L':'R','R':'L'}[b[-1]] if b[-1] in 'LR' else b; mp=np.array([ix.get(sw_(b),k) for k,b in enumerate(BN)]); nW[i]=0; tmp=np.zeros((len(L_),W.shape[1])); tmp[:,mp]=nW[L_]; nW[i]=tmp
a['v']=nV.astype(a['v'].dtype); a['w']=nW.astype(np.float32); np.savez('rigged.npz',**a); np.savez('fingers.npz',**{f'c{f}':np.stack(INFO[f]) for f in INFO},D=D)
