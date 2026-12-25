# the ends of the trouser legs: a full, gathered break of cloth over the shin guards that turns in and goes down behind them, with no torn or doubled edge
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
from collections import Counter
def ss(a,b,x): t=np.clip((np.asarray(x,float)-a)/(b-a),0,1); return t*t*(3-2*t)
def edges(F):
    F=np.asarray(F); return np.concatenate([F[:,[i,(i+1)%F.shape[1]]] for i in range(F.shape[1])])
def solve(V,F,s,TOP):
    E=edges(F); E=E[E[:,0]!=E[:,1]]; k=np.sort(E,1); u,c=np.unique(k,axis=0,return_counts=True); bd=u[c==1]; side=V[:,0]*s>0; hem=bd[(V[bd[:,0],2]<.5)&side[bd[:,0]]]
    nb={}; [ (nb.setdefault(a,[]).append(b),nb.setdefault(b,[]).append(a)) for a,b in hem.tolist()]; st=next(iter(nb)); loop=[st]; pr=None
    while True:
        nx=[q for q in nb[loop[-1]] if q!=pr]; pr=loop[-1]; q=nx[0]
        if q==st: break
        loop.append(q)
    return np.array(loop),u,side
def hemfix(V,F,s,K,A,wr,ro=None,fine=False,TOP=.475):
    V=np.array(V,float); n=len(V); loop,E,side=solve(V,F,s,TOP); z=V[:,2]; t=(K[2]-z)/(K[2]-A[2]); cx=(K[0]+(A[0]-K[0])*t)*s; cy=K[1]+(A[1]-K[1])*t; dx,dy=(V[:,0]-cx)*s,V[:,1]-cy; r=np.hypot(dx,dy); th=np.arctan2(dx,-dy)
    reg=side&(z<TOP); fix=np.zeros(n,bool); fix[loop]=True; free=reg&~fix
    # even turns round the hem, set to where it already is
    N=len(loop); e=np.arange(N)/N*2*np.pi; best=max(((abs(np.exp(1j*(th[loop]-g*e)).sum()),g) for g in (1,-1))); ph=np.angle(np.exp(1j*(th[loop]-best[1]*e)).sum()); tl=best[1]*e+ph
    L=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr(); D=np.asarray(L.sum(1)).ravel(); bu=np.where(side,1.,0.); bu[loop]=0; bc=np.exp(1j*th); bc[loop]=np.exp(1j*tl)
    ix=np.nonzero(free)[0]; ok=np.nonzero(~free)[0]; M=(sp.diags(D)-L).tocsr(); lu=sl.splu(M[ix][:,ix].tocsc()); u=bu.copy(); u[ix]=lu.solve(-(M[ix][:,ok]@bu[ok])); T=bc.copy(); T[ix]=lu.solve(-(M[ix][:,ok]@bc[ok].real))+1j*lu.solve(-(M[ix][:,ok]@bc[ok].imag)); T=np.angle(T)
    if ro is None:   # how far out the cloth stands just over the break
        m=side&(z>.440)&(z<.500)&(r>.05); a=th[m]; B=lambda a:np.stack([np.ones_like(a)]+[f(k*a) for k in (1,2,3) for f in (np.cos,np.sin)],1); co=np.linalg.lstsq(B(a),r[m],rcond=None)[0]; ro=lambda a:B(a)@co
    w=u; Zp=np.interp(w,[0,.15,.30,.42,.52,.64,.80,1],[.372,.386,.397,.396,.402,.418,.445,TOP]); lm=np.interp(w,[0,.15,.30,.42,.52,.64,.80,1],[0,0,.10,.55,.90,1.05,1.05,1.0]); R0=wr(T); R1=ro(T)
    g=ss(.16,.45,w)*ss(1.0,.62,w); f=.0030*np.sin(5*T+.7*s)+.0022*np.sin(3*T+1.9)
    if fine: f=f+.0030*np.abs(np.sin(6.5*T+.9*s+.5*np.sin(2*T)))*ss(1,.4,w)*1.3-.0015
    R=R0+(R1-R0)*lm+g*f; Zp=Zp+g*.0040*np.sin(2*T+.6*s)
    tt=(K[2]-Zp)/(K[2]-A[2]); X=(K[0]+(A[0]-K[0])*tt)+np.sin(T)*R; Y=K[1]+(A[1]-K[1])*tt-np.cos(T)*R; N_=np.stack([X*s,Y,Zp],1); b=np.where(reg,1-ss(.66,1.,w),0)[:,None]; return V*(1-b)+N_*b,np.where(reg,1-ss(.45,.95,w),0),ro
def wrapfit(Vw,s,K,A):
    v=np.asarray(Vw,float); z=v[:,2]; m=(z>.33)&(z<.47); v=v[m]; z=z[m]; t=(K[2]-z)/(K[2]-A[2]); dx=v[:,0]*s-(K[0]+(A[0]-K[0])*t); dy=v[:,1]-(K[1]+(A[1]-K[1])*t); r=np.hypot(dx,dy); a=np.arctan2(dx,-dy)
    B=lambda a:np.stack([np.ones_like(a)]+[f(k*a) for k in (1,2) for f in (np.cos,np.sin)],1); co=np.linalg.lstsq(B(a),r,rcond=None)[0]; return lambda a:B(a)@co+.0035
def calm(V,F,it):   # the bag of cloth on the inside of the knee: one soft fold, not a nub
    V=np.array(V,float); E=np.unique(np.sort(edges(F),1),axis=0); E=E[E[:,0]!=E[:,1]]; n=len(V); d=np.maximum(np.bincount(E.ravel(),minlength=n),1)[:,None]; k=(ss(.425,.455,V[:,2])*ss(.66,.56,V[:,2])*ss(.115,.075,np.abs(V[:,0])))[:,None]
    for i in range(it):
        for lam in (.6,-.61 if i%3 else 0.):
            m=np.zeros_like(V); np.add.at(m,E[:,0],V[E[:,1]]); np.add.at(m,E[:,1],V[E[:,0]]); V=V+(m/d-V)*k*lam
    return V
def apart(V,F,J):   # each leg keeps to its own side: where the cloth of one had blown over the middle, it is laid back beside it
    from scipy.sparse.csgraph import connected_components as cc
    V=np.array(V,float); E=np.unique(np.sort(edges(F),1),axis=0); lo=V[:,2]<.700; e=E[lo[E[:,0]]&lo[E[:,1]]]; n=len(V); _,l=cc(sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)),directed=False); nx=0
    for c in np.unique(l[lo]):
        m=(l==c)&lo; md=np.median(V[m,0]); print('leg',m.sum(),round(md,3),'over the middle',int((V[m,0]*np.sign(md)<.004).sum()))
        if abs(md)<.03: print('  JOINED'); continue
        s=np.sign(md); x=V[m,0]*s; k=ss(.700,.640,V[m,2]); lim=.024; y=np.where(x<2*lim,lim+np.exp((x-2*lim)/lim)*lim,x); V[m,0]=s*(x+(y-x)*k)
    K,A,H=J['l-knee'],J['l-ankle'],J['l-upper-leg']; z=V[:,2]; s=np.where(V[:,0]>=0,1.,-1.); t=np.where(z<K[2],(K[2]-z)/(K[2]-A[2]),0); t2=np.where(z>=K[2],(z-K[2])/(H[2]-K[2]),0); cx=(K[0]+(A[0]-K[0])*t+(H[0]-K[0])*t2)*s; cy=K[1]+(A[1]-K[1])*t+(H[1]-K[1])*t2
    dx,dy=V[:,0]-cx,V[:,1]-cy; r=np.hypot(dx,dy)+1e-9; k=ss(.700,.600,z); c=.094; q=np.where(r>c,c+.020*(1-np.exp(-(r-c)/.020*.8)),r); f=1+(q/r-1)*k; V[:,0]=cx+dx*f; V[:,1]=cy+dy*f   # and no bag of it on the inside of the knee
    return V
def fix(p,wraps,J):
    p.V=apart(p.V,p.F,J); p.HV=apart(p.HV,p.HF,J)
    p.V=calm(p.V,p.F,9); p.HV=calm(p.HV,p.HF,140)
    for s in (1,-1):
        wr=wrapfit(wraps[s],s,J['l-knee'],J['l-ankle']); V,w,ro=hemfix(p.V,p.F,s,J['l-knee'],J['l-ankle'],wr); H,_,_=hemfix(p.HV,p.HF,s,J['l-knee'],J['l-ankle'],wr,ro,True); p.V=V; p.HV=H; sh='shin'+('L' if s>0 else 'R')
        for k in p.wd: q=np.asarray(p.wd[k],float); p.wd[k]=q*(1-w)+(w if k==sh else 0)
    print('trouser ends turned in')
def slim(p,J):   # the sleeve's end lies flat inside the cuff of the glove
    s=1 if p.name[-1]=='L' else -1; m=np.array([s,1,1]); E_,W_=J['l-elbow']*m,J['l-hand']*m; d=W_-E_; L=np.linalg.norm(d); d=d/L
    def f(V): V=np.array(V,float); q=(V-E_)@d/L; o=V-E_-np.outer((V-E_)@d,d); return V-o*(.30*ss(.72,.84,q))[:,None]
    same=p.HV is p.V; p.V=f(p.V); p.HV=p.V if same else f(p.HV); print('slim',p.name)
