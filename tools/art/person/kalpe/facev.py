"""Three faces for him: the lids drawn as curves, the brow, nose, cheeks and jaw cut to match. Works on the bare head in place."""
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1)); ss=lambda a,b,x:sm((x-a)/(b-a))
_g=lambda P:(lambda P,w:P+(P-np.array([0,-.030,1.600]))*(.075*w[...,None]))(np.asarray(P,float),sm((np.asarray(P,float)[...,2]-1.545)/.075))
EC=_g(np.array([.0297,-.1340,1.7226])); ER=.0160*1.075
# outer edge positive, up positive, millimetres from the middle of the eye
EYES=dict(
 A=dict(U=[(-13.5,-4.2),(-9.5,-1.3),(-4,1.5),(2,3.0),(7.5,3.5),(11.5,3.2),(15,2.6)],L=[(-13.5,-4.2),(-9.5,-4.6),(-4,-4.5),(2,-4.0),(7.5,-2.6),(11.5,-.4),(15,2.6)]),
 B=dict(U=[(-13.5,-3.9),(-9.5,-1.7),(-4,.6),(2,2.0),(8,2.9),(12,3.3),(16,3.6)],L=[(-13.5,-3.9),(-9.5,-4.0),(-4,-3.6),(2,-2.9),(8,-1.2),(12,1.1),(16,3.6)]),
 C=dict(U=[(-14,-3.8),(-9.5,-.7),(-4,2.1),(2,3.6),(8,4.1),(12,3.7),(15.8,2.8)],L=[(-14,-3.8),(-9.5,-4.6),(-4,-5.0),(2,-4.7),(8,-3.2),(12,-.7),(15.8,2.8)]))
def opening(V,F,s=1,n=61):
    t=BVHTree.FromPolygons([Vector(p) for p in V],[tuple(map(int,f)) for f in F]); e=EC*[s,1,1]; X=np.linspace(-.021,.021,n)*s; U=[];L=[]
    for x in X:
        g=[]
        for z in np.linspace(-.015,.015,121):
            h=t.ray_cast(Vector((e[0]+x,-.4,e[2]+z)),Vector((0,1,0)),1.); yb=e[1]-np.sqrt(max(0,ER**2-x*x-z*z)); g.append((z,h[0] is None or h[0].y>yb+.0002))
        z=[a for a,b in g if b]; U.append(max(z) if len(z)>2 else np.nan); L.append(min(z) if len(z)>2 else np.nan)
    return X*s,np.array(U),np.array(L)
def reshape(V,F,var):
    from scipy.interpolate import PchipInterpolator as PI_
    V=np.array(V,float); E=EYES[var]; X,U,L=opening(V,F); ok=~np.isnan(U); X,U,L=X[ok],U[ok],L[ok]; x0,x1=X[0]-.0012,X[-1]+.0012; zc0=(U[0]+L[0])/2; zc1=(U[-1]+L[-1])/2
    xo=np.concatenate([[x0],X,[x1]]); uo=np.concatenate([[zc0],U,[zc1]]); lo=np.concatenate([[zc0],L,[zc1]])
    un=np.array(E['U'])/1000; ln=np.array(E['L'])/1000; fu,fl=PI_(un[:,0],un[:,1]),PI_(ln[:,0],ln[:,1]); n0,n1=un[0,0],un[-1,0]
    for s in (1,-1):
        e=EC*[s,1,1]; d=V-e; o=d[:,0]*s; z=d[:,2]; r=np.linalg.norm(d,axis=1); on=(d[:,1]<.004)&(np.abs(o)<.05)&(np.abs(z)<.05)&(V[:,0]*s>0)
        t=(o-x0)/(x1-x0); tc=np.clip(t,0,1); zu=np.interp(o,xo,uo); zl=np.interp(o,xo,lo); nx=n0+(n1-n0)*tc; wu=fu(nx); wl=fl(nx)
        far=np.hypot(np.maximum(0,np.maximum(x0-o,o-x1))/.011,0); fx=1-sm(far)                   # past the corners
        dx=((n0-x0)*(1-tc)+(n1-x1)*tc); q=(z-zl)/np.maximum(1e-4,zu-zl); mid=wl+(wu-wl)*np.clip(q,0,1); inz=mid-z
        up=(wu-zu)*(1-sm((z-zu)/.021)); dn=(wl-zl)*(1-sm((zl-z)/.019)); dz=np.where(z>zu,up,np.where(z<zl,dn,inz)); fz=1-sm(np.maximum(0,np.maximum(z-zu,zl-z))/.024)
        w=fx*on; no=o+dx*w*fz; nz=z+dz*w; ny=d[:,1].copy(); rr=no**2+nz**2; k=(r<.030)&(rr<(.96*r)**2); keep=-np.sqrt(np.maximum(0,r*r-rr)); b=(1-sm((r-.019)/.009))*k*w; ny=ny*(1-b)+np.minimum(keep,-np.sqrt(np.maximum(0,(ER*1.012)**2-rr)))*b
        # skin never dips into the ball
        V=np.where(on[:,None],e+np.stack([no*s,ny,nz],1),V)
    head=V[:,2]>1.56
    def br(c,rad,mv=None,sc=None):
        """a brush in head millimetres: (outward, forward, up) from the middle of the eye"""
        nonlocal V
        D=np.zeros_like(V)
        for s in ((1,-1) if c[0] is not None else (1,)):
            q=EC*[s,1,1]+np.array([c[0]*s,-c[1],c[2]])/1000 if c[0] is not None else np.array([0,EC[1]-c[1]/1000,EC[2]+c[2]/1000]); l=(V-q)/(np.array(rad)/1000); w=np.clip(1-np.sqrt((l**2).sum(1)),0,1); w=w*w*(3-2*w)*head
            if mv is not None: D+=w[:,None]*np.array([mv[0]*s if c[0] is not None else 0,-mv[1],mv[2]])/1000
            if sc is not None: D+=w[:,None]*(V-q)*(np.array(sc)-1)
        V=V+D
    K=dict(A=1.,B=1.25,C=.65)[var]
    br((-9,24,11),(17,18,10),(0,3.0*K,-2.6*K)); br((4,22,12.5),(18,18,10),(0,3.4*K,-2.8*K)); br((17,12,12),(14,18,11),(.6,2.2*K,-1.2*K))      # the brow bone: heavy, low, close to the nose
    br((-3,20,6),(16,12,6),(0,-.8,0))                                                                                    # the fold under it
    br((None,30,5),(8,16,18),(0,2.2,0)); br((None,30,14),(10,12,9),(0,1.6,-.6)); br((-19,22,-6),(7,14,16),(-1.2,-1.6,0))                    # a high straight nose bridge
    br((14,14,-20),(17,20,11),(1.6,2.6,1.4)); br((13,14,-40),(17,24,20),(-3.6,-3.2,0))                                         # cheekbone out, cheek in
    br((22,-10,-66),(22,40,24),(-3.0,-2,1.5)); br((None,20,-98),(18,30,20),(0,3.0,1.0))                                       # jaw narrows to the chin
    return V
