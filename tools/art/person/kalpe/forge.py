"""The hero forge: parts as (fine shape, plain shape) pairs that share one flat layout, so the fine one can be painted onto the plain one."""
import bpy, math, numpy as np, sys; sys.path.insert(0,'/tmp/work/k3')
from mathutils import Vector
from mathutils.bvhtree import BVHTree
PI=math.pi; TAU=2*PI
sm=lambda t: np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def ss(a,b,x): return sm((np.asarray(x,float)-a)/(b-a))
def nrm(v): return v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True))
def bvh(V,F): return BVHTree.FromPolygons([tuple(map(float,x)) for x in V],[tuple(map(int,q)) for q in F])
def grid_faces(nv,nu,wrap=False):
    """rows nv, columns nu of points; wrap joins the last column to the first"""
    c=nu if wrap else nu-1; i=np.arange(nv-1)[:,None]*nu; a=np.arange(c)[None]; b=(a+1)%nu
    return np.stack([i+a,i+b,i+nu+b,i+nu+a],-1).reshape(-1,4)
def normals(V,F):
    V=np.asarray(V,float); n=np.zeros_like(V); q=np.asarray(F)
    if q.shape[1]==4: fn=np.cross(V[q[:,2]]-V[q[:,0]],V[q[:,3]]-V[q[:,1]])
    else: fn=np.cross(V[q[:,1]]-V[q[:,0]],V[q[:,2]]-V[q[:,0]])
    for k in range(q.shape[1]): np.add.at(n,q[:,k],fn)
    return nrm(n)
def smooth_grid(G,n=1,wrap=False,w=.5,rows=True):
    G=np.array(G,float)
    for _ in range(n):
        if wrap: G=(1-w)*G+w*.5*(np.roll(G,1,1)+np.roll(G,-1,1))
        else: H=G.copy(); H[:,1:-1]=(1-w)*G[:,1:-1]+w*.5*(G[:,2:]+G[:,:-2]); G=H
        if rows: H=G.copy(); H[1:-1]=(1-w)*G[1:-1]+w*.5*(G[2:]+G[:-2]); G=H
    return G
def resample(G,nv,nu,wrap=False):
    """a smooth finer (or coarser) version of a grid of points"""
    from scipy.interpolate import CubicSpline
    G=np.asarray(G,float); a=np.linspace(0,1,G.shape[0]); G=CubicSpline(a,G,axis=0)(np.linspace(0,1,nv)) if G.shape[0]>3 else np.stack([[np.interp(np.linspace(0,1,nv),a,G[:,j,k]) for k in range(G.shape[2])] for j in range(G.shape[1])]).transpose(2,0,1)
    if wrap: H=np.concatenate([G,G[:,:1]],1); return CubicSpline(np.linspace(0,1,H.shape[1]),H,axis=1,bc_type='periodic')(np.linspace(0,1,nu,endpoint=False))
    return CubicSpline(np.linspace(0,1,G.shape[1]),G,axis=1)(np.linspace(0,1,nu))
def wrapon(tree,ctr,ax,fwd,angs,off,reach=.4,far=True,default=.05):
    """Shoot out from a line of centres and stand a skin a little off whatever is hit. angs: angles from fwd, turning to ax x fwd"""
    ctr=np.asarray(ctr,float); nv=len(ctr); ax=np.broadcast_to(ax,ctr.shape); fwd=np.broadcast_to(fwd,ctr.shape); R=np.zeros((nv,len(angs)))
    for i in range(nv):
        a=nrm(ax[i]); f=nrm(fwd[i]-a*(fwd[i]@a)); s=np.cross(a,f)
        for j,t in enumerate(angs):
            d=Vector(f*math.cos(t)+s*math.sin(t)); o=Vector(ctr[i]); best=None; go=0
            for _ in range(8 if far else 1):
                h=tree.ray_cast(o+d*go,d,reach-go)
                if h[0] is None: break
                best=(h[0]-o).length; go=best+.0005
            R[i,j]=best if best else default
    return R
def ringpoints(ctr,ax,fwd,angs,R):
    ctr=np.asarray(ctr,float); ax=np.broadcast_to(ax,ctr.shape); fwd=np.broadcast_to(fwd,ctr.shape); a=nrm(ax); f=nrm(fwd-a*(fwd*a).sum(1,keepdims=True)); s=np.cross(a,f)
    return ctr[:,None]+f[:,None]*(np.cos(angs)[None,:,None]*R[...,None])+s[:,None]*(np.sin(angs)[None,:,None]*R[...,None])
class Part:
    """lo: V,F,uv(per corner, metres), nor optional. hi: the same with more points. w: weights (points of lo x bones) or a bone name. pc: what the painter reads (per point: s,t,extra)"""
    def __init__(s,name,mat,lo,hi=None,uv=None,hiuv=None,w='chest',pc=None,hpc=None,den=1.0,team=0,two=False,isl=None,flat=False,alpha=False):
        s.name=name; s.mat=mat; s.V,s.F=np.asarray(lo[0],float),np.asarray(lo[1]); s.HV,s.HF=(np.asarray(hi[0],float),np.asarray(hi[1])) if hi is not None else (s.V,s.F); s.uv=uv; s.huv=hiuv if hi is not None else uv; s.w=w; s.pc=pc; s.hpc=hpc if hi is not None else pc; s.den=den; s.team=team; s.isl=isl if isl is not None else np.zeros(len(s.F),int); s.alpha=alpha; s.flat=flat
PARTS=[]
def put(p): PARTS.append(p); return p
def lens(G,wrap):
    """how long the grid is along both ways, for a flat layout with little stretch"""
    g=np.concatenate([G,G[:,:1]],1) if wrap else G; du=np.linalg.norm(np.diff(g,axis=1),axis=-1).mean(0); dv=np.linalg.norm(np.diff(g,axis=0),axis=-1).mean(1); return np.concatenate([[0],np.cumsum(du)]),np.concatenate([[0],np.cumsum(dv)])
def grid_part(name,mat,G,H=None,wrap=False,w='chest',flip=False,den=1.0,team=0,alpha=False,thick=0,**k):
    """G: plain grid (nv,nu,3); H: fine grid over the same patch (None: as smooth as G allows). thick>0 closes it with a back and rims"""
    G=np.asarray(G,float); nv,nu=G.shape[:2]
    if H is None: H=resample(G,(nv-1)*4+1,nu*4 if wrap else (nu-1)*4+1,wrap)
    out=[]
    U,Vv=lens(H,wrap)
    for X in (G,H):
        a,b=X.shape[:2]; f=grid_faces(a,b,wrap); r=f//b; c=f%b; cc=c.copy()
        if wrap: cc[:,1]=np.where(c[:,1]==0,b,c[:,1]); cc[:,2]=np.where(c[:,2]==0,b,c[:,2])
        su=cc/(b if wrap else b-1); tv=r/(a-1); uv=np.stack([np.interp(su,np.linspace(0,1,len(U)),U),np.interp(tv,np.linspace(0,1,len(Vv)),Vv)],-1)
        pc=np.stack([np.tile(np.arange(b)/(b if wrap else b-1),a),np.repeat(np.arange(a)/(a-1),b),np.zeros(a*b)],1); cpc=np.stack([su,tv,0*su],-1)
        if flip: f=f[:,::-1]; uv=uv[:,::-1]; cpc=cpc[:,::-1]
        out.append((X.reshape(-1,3),f,uv,cpc))
    (v,f,uv,pc),(hv,hf,huv,hpc)=out
    p=Part(name,mat,(v,f),(hv,hf),uv,huv,w,pc,hpc,den,team,alpha=alpha); p.size=(U[-1],Vv[-1]); p.grid=G.shape[:2]; p.wrap=wrap; p.__dict__.update(k); return put(p)
# ------- looking at it
from look0 import scene,aim,mesh,clay,sheet
def show(parts,views,out,res=(600,900),lens_=70,cols=None,hi=True,lod=0):
    s,c=scene()
    for p in parts:
        o=mesh(p.name,p.HV if hi else p.V,p.HF if hi else p.F); col=(cols or {}).get(p.mat,(.4,.4,.42)); o.data.materials.append(clay(col,.6 if p.mat not in ('iron','gold','steel') else .3))
    c.data.lens=lens_; sheet(c,views,out,res)
FULL=[((0,-6,1.1),(0,0,.93)),((-4,-4.4,1.3),(0,0,.93)),((3.2,5,1.3),(0,0,.93))]
