"""Closes his hand round a handle for real: each finger is bent until its own flesh lies on the wood, the thumb comes over them."""
import json,struct,sys,numpy as np
from scipy.spatial.transform import Rotation as R; from scipy.optimize import minimize
PRS=[3.,2.8,2.0]
BIN='/tmp/work/kvB/out/kalpe.bin'; b=open(BIN,'rb').read(); n=struct.unpack('<I',b[:4])[0]; m=json.loads(b[4:4+n]); TY=dict(int16=np.int16,int8=np.int8,uint16=np.uint16,uint8=np.uint8,uint32=np.uint32)
A={k:np.frombuffer(b,TY[t],w*c,4+n+o).reshape(c,w) for k,(t,w,o,c) in m['arrays'].items()}; P=A['pos'][:,:3]*(m['scale']/32767); BN=[x[0] for x in m['bones']]; ix={k:i for i,k in enumerate(BN)}; B={x[0]:np.array(x[2:5]) for x in m['bones']}; E={k:np.array(v) for k,v in m['ends'].items()}
K=m['kat']; c0,k0,e0=[np.array(K[q],float) for q in('c','k','edge')]; k0/=np.linalg.norm(k0); H=B['handR']; nr=lambda v:v/np.linalg.norm(v)
kn=np.mean([B[f'f{i}1R'] for i in range(2,6)],0); f=nr((B['f31R']+B['f41R'])/2-H); pal=nr(c0-kn-.012*f); fx=nr(np.cross(f,pal)); fl0=np.cross(k0,e0)
W=np.zeros((len(P),len(BN)),np.float32); 
for j in range(4): np.add.at(W,(np.arange(len(P)),A['ji'][:,j]),A['jw'][:,j]/255.)
def grab(names,lo=.05): i=[ix[x] for x in names]; s=W[:,i].sum(1); q=s>lo; v=P[q]; w=W[q][:,i]; u,ii=np.unique((v*2e4).round().astype(int),axis=0,return_index=True); return v[ii],w[ii]
FV={i:grab([f'f{i}{j}R' for j in(1,2,3)],.5) for i in range(1,6)}; PV,_=grab(['handR'],.9); PV=PV[np.linalg.norm(PV-H,axis=1)<.13]
def oval(q,c,k,ax,a,b_):
    """how far outside an oval bar (long half a along ax, short half b)"""
    d=q-c; x=d@ax; y=d@np.cross(k,ax); r=np.hypot(x,y)+1e-9; th=np.arctan2(y/b_,x/a); X,Y=a*np.cos(th),b_*np.sin(th); nx,ny=np.cos(th)/a,np.sin(th)/b_; l=np.hypot(nx,ny); return (x-X)*nx/l+(y-Y)*ny/l
def pose(i,x):
    pts=[B[f'f{i}{j}R'] for j in(1,2,3)]+[E[f'f{i}3R']]; rs=[]; Q=[pts[0]]; r=R.from_rotvec(pal*x[0]) if i>1 else R.from_rotvec(x[:3])
    for j in range(3):
        if i>1: r=r*R.from_rotvec(fx*x[j+1])
        elif j: r=r*R.from_rotvec(tx*x[2+j])
        rs.append(r); Q.append(Q[-1]+r.apply(pts[j+1]-pts[j]))
    V,w=FV[i]; o=np.zeros_like(V); s=0
    for j in range(3): o+=w[:,j:j+1]*(rs[j].apply(V-pts[j])+Q[j])
    s=w.sum(1,keepdims=True); o=o/s*1.; return o+(1-np.minimum(1,s))*0,Q,w.argmax(1)
t=[B['f11R'],B['f12R'],B['f13R'],E['f13R']]; tx=nr(np.cross(t[1]-t[0],t[2]-t[1]))
def solve(off,slip,bar,ax_dir=0.,verbose=0,x0=None,only=None):
    r=R.from_rotvec(fl0*np.radians(slip)); k,e=r.apply(k0),r.apply(e0); c=c0+pal*off[0]+f*off[1]; q=R.from_rotvec(k*np.radians(ax_dir)); ax=q.apply(e); a,b_=bar; out={}; cost=0; X=x0 or {}
    dp=oval(PV,c,k,ax,a,b_); al=(PV-c)@k; dp=dp[abs(al)<.075]; out['palm']=dp.min()
    for i in range(2,6):
        def cf(x):
            V,Q,g=pose(i,x); d=oval(V,c,k,ax,a,b_)*1000; z=0
            for j,wt in ((0,.35),(1,1.),(2,1.2)): z+=wt*(d[g==j].min()+PRS[j])**2
            z+=.6*np.sum(np.clip(-d-4.5,0,9)**2)/10+350*x[0]**2+60*(x[3]-.60*x[2])**2
            for q_,(lo,hi) in zip(x[1:],((-.05,1.60),(.35,1.85),(.15,1.35))): z+=6000*(max(0,lo-q_)**2+max(0,q_-hi)**2)
            return z+.012*((Q[3]-c)@k*1000-(Q[0]-c)@k*1000)**2
        st=[X[i]] if i in X else [[0,a_,1.25,.75] for a_ in(.25,.6,1.0)]
        z=min((minimize(cf,s,method='Nelder-Mead',options=dict(maxiter=900,xatol=2e-4,fatol=1e-4)) for s in st),key=lambda r:r.fun); out[i]=z.x; cost+=z.fun
        V,Q,g=pose(i,z.x); d=oval(V,c,k,ax,a,b_)*1000
        if verbose: print('  finger',i,'cost %.1f'%z.fun,'bend',np.degrees(z.x).round(0),'gap mm',[round(float(d[g==j].min()),1) for j in range(3)],'pad angle',round(float(np.degrees(np.arctan2((Q[3]-c)@np.cross(k,ax),(Q[3]-c)@ax)))))
    # the thumb lies over the first two fingers
    FQ={i:pose(i,out[i]) for i in(2,3)}; ob=np.concatenate([FQ[2][0],FQ[3][0]]); from scipy.spatial import cKDTree; T=cKDTree(ob); 
    sg=[]
    for i in(2,3):
        Q=FQ[i][1]; rr=[.0145,.0128,.0115] if i==2 else [.0148,.0130,.0117]
        for j in range(3): sg.append((Q[j],Q[j+1],rr[j],rr[min(2,j+1)]*.97))
    def cap(V):
        m_=np.full(len(V),1.)
        for p,q_,r0,r1 in sg: d=q_-p; u=np.clip((V-p)@d/(d@d),0,1); m_=np.minimum(m_,np.linalg.norm(V-p-u[:,None]*d,axis=1)-(r0+(r1-r0)*u))
        return m_
    Q2,Q3=FQ[2][1],FQ[3][1]; pt=(Q2[1]*.25+Q2[2]*.75)*.45+(Q3[1]*.2+Q3[2]*.8)*.55; o_=pt-c; o_-=k*(o_@k); tgt=pt+nr(o_)*.0265
    def ct(x):
        V,Q,g=pose(1,x); d=np.minimum(oval(V,c,k,ax,a,b_),cap(V))*1000; tip=Q[2]*.35+Q[3]*.65; z=.9*np.sum(((tip-tgt)*1000)**2)*.10+(d[g==2].min()+.6)**2+1.2*np.sum(np.clip(-d-1.5,0,9)**2)/8+3*np.sum(x[:3]**2)
        return z+3000*(max(0,-.10-x[3])**2+max(0,x[3]-.95)**2+max(0,-.05-x[4])**2+max(0,x[4]-1.2)**2)+6*(x[4]-.5)**2
    if 1 in X: st=[X[1]]
    else:
        rg=np.random.default_rng(3); cand=np.c_[rg.normal(0,.5,(500,3)),rg.uniform(-.1,.9,500),rg.uniform(0,1.1,500)]
        def rough(x): _,Q,_g=pose(1,x); q_=np.stack([Q[1]*.5+Q[2]*.5,Q[2],Q[2]*.5+Q[3]*.5,Q[3]]); d=np.minimum(oval(q_,c,k,ax,a,b_),cap(q_))*1000-13; return .09*np.sum(((Q[2]*.35+Q[3]*.65-tgt)*1000)**2)+4*np.sum(np.clip(-d,0,40)**2)/8+3*np.sum(x[:3]**2)
        st=sorted(cand,key=rough)[:5]
    z=min((minimize(ct,s,method='Nelder-Mead',options=dict(maxiter=2500,xatol=2e-4,fatol=1e-4)) for s in st),key=lambda r:r.fun); out[1]=z.x; V,Q,g=pose(1,z.x); d=np.minimum(oval(V,c,k,ax,a,b_),cap(V))*1000
    if verbose: print('  thumb cost %.1f'%z.fun,np.degrees(z.x).round(0),'gap',[round(float(d[g==j].min()),1) for j in range(3)],'miss mm',round(float(np.linalg.norm(Q[2]*.35+Q[3]*.65-tgt)*1000),1)); 
    out['cost']=cost+z.fun; out['fc']=cost; return out
if __name__=='__main__':
    bar=(.0196,.0142); print('palm normal',pal.round(3),'along fingers',f.round(3))
    for o1 in (-.030,-.022,-.014,-.006):
        for o0 in (0,.004,.008):
            z=solve((o0,o1),4,bar); print(o0,o1,'palm gap mm',round(z['palm']*1000,1),'fingers',round(z['fc'],1),'all',round(z['cost'],1))
