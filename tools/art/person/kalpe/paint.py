"""Paint Kalpe: every dot of the sheet gets its colour, shine, metal and relief from where it is on him.  python paint.py [quick]"""
import pickle,sys,ctypes,numpy as np,time
from numpy.ctypeslib import ndpointer as ndp
from scipy.ndimage import gaussian_filter,distance_transform_edt
from scipy.spatial import cKDTree
sys.path.insert(0,'/tmp/work/k3'); t0=time.time(); S=2048
D=pickle.load(open('sheet.pkl','rb')); B=dict(np.load('sheet.npz')); parts=D['parts']; nm={p['name']:i for i,p in enumerate(parts)}
L=ctypes.CDLL('/tmp/work/k3/rast.so'); f32=ndp(np.float32,flags='C')
L.fbm.argtypes=[f32,ctypes.c_int,ctypes.c_float,ctypes.c_int,ctypes.c_float,ctypes.c_uint32,f32]; L.cells.argtypes=[f32,ctypes.c_int,ctypes.c_float,ctypes.c_uint32,f32]
def fbm(p,f=10,o=4,g=.5,s=1): p=np.ascontiguousarray(p,np.float32); r=np.zeros(len(p),np.float32); L.fbm(p,len(p),f,o,g,s,r); return r
def cells(p,f=10,s=1): p=np.ascontiguousarray(p,np.float32); r=np.zeros((len(p),3),np.float32); L.cells(p,len(p),f,s,r); return r[:,0],r[:,1],r[:,2]
def p2(a,b,c=0): return np.stack([a,b,np.broadcast_to(np.float32(c),a.shape)],1).astype(np.float32)
PXG=0.     # how big a dot is on the piece being painted: no edge is ever drawn sharper than that, or it shows as stairs
def ss(a,b,x):
    if PXG and np.isscalar(a) and np.isscalar(b) and 0<abs(b-a)<1.5*PXG and abs(a)<.2 and abs(b)<.2: m,h=(a+b)/2,.75*PXG*(1 if b>a else -1); a,b=m-h,m+h
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def hx(h): return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],np.float32)
def mix(a,b,t): t=np.asarray(t); return a+(b-a)*(t[:,None] if t.ndim==1 else t)
def band(d,w,a):
    if PXG and np.isscalar(w) and w<.02 and a<.0025: a=max(a,.80*PXG); k=min(1.,w/(.62*PXG)); w=max(w,.62*PXG); return k*(1-ss(w-a,w+a,np.abs(d)))
    return 1-ss(w-a,w+a,np.abs(d))
N=S*S; C=np.zeros((N,3),np.float32); R=np.full(N,.7,np.float32); M=np.zeros(N,np.float32); G=np.zeros(N,np.float32); H=np.zeros(N,np.float32); A=np.ones(N,np.float32); PX=np.full(N,1/600,np.float32)
part=B['part']; own=np.zeros(N,bool)
# ------- how sharply the fine shape bends (1/m), over a small and a wider neighbourhood
def grid(a): return a.reshape(S,S,-1)
Pi,Ni=grid(B['P']),grid(B['N']); pi=part.reshape(S,S)
def curv(k):
    o=np.zeros((S,S),np.float32); w=o.copy()
    for ax in (0,1):
        a=np.roll(Pi,-k,ax)-np.roll(Pi,k,ax); b=np.roll(Ni,-k,ax)-np.roll(Ni,k,ax); ok=(np.roll(pi,-k,ax)==pi)&(np.roll(pi,k,ax)==pi)&(pi>=0); q=(a*b).sum(-1)/((a*a).sum(-1)+1e-9); o+=np.where(ok,q,0); w+=ok
    o=o/np.maximum(w,1); m=(pi>=0).astype(np.float32); return (gaussian_filter(np.clip(o,-600,600)*m,1.2*k)/np.maximum(.05,gaussian_filter(m,1.2*k))).ravel()
K1,K2=curv(2),curv(6); print('bends',round(time.time()-t0,1))
FLOOR=dict(coat=.46,coat_in=.40,apron=.46,pants=.44,navy=.44,sash=.46,scarft=.48,linen=.46,linen2=.46,boot=.42,leather=.46,armskin=.44,lapel=.44,plate=.36,obi=.40)   # nothing hidden is painted black: folds open up when he moves
class T:                                                # what a brush sees
    def __init__(s,ix,p):
        s.ix=ix; s.p=p; s.s,s.t=B['pc'][ix,0],B['pc'][ix,1]; s.u,s.v=B['mu'][ix,0],B['mu'][ix,1]; s.P=B['Po'][ix]; s.Pw=B['P'][ix]; s.Pl=B['Pl'][ix]; s.Plo=B['Plo'][ix]; s.N=B['N'][ix]; s.ao=B['ao'][ix]; s.ao=np.maximum(s.ao,FLOOR.get(p['mat'],0)) if isinstance(p,dict) else s.ao; s.k,s.k2=K1[ix],K2[ix]; s.isl=B['isl'][ix]; s.n=len(ix)
        z=p['size']; s.U,s.V=(z if z is not None else (1,1)); g=np.array([p['gd'][k] for k in range(len(p['gd']))],np.float32)*D['SC']; s.px=1/g[s.isl]; PX[ix]=s.px
        s.du=np.minimum(s.s,1-s.s)*s.U; s.dv=np.minimum(s.t,1-s.t)*s.V; s.r=np.hypot(s.s,s.t); s.th=np.arctan2(s.t,s.s)
        s.up=np.clip(s.N[:,2]*.5+.5,0,1); s.edge=np.clip(s.k/260,0,1); s.pit=np.clip(-s.k/260,0,1); s.fold=np.clip(s.k2/70,-1,1)
    def out(s,c,r,m=0,h=0,a=1,g=0): ix=s.ix; C[ix]=c; R[ix]=r; M[ix]=m; H[ix]=h; A[ix]=a; G[ix]=g; own[ix]=True
    def attr(s,a):                                      # any number known per point of the plain shape
        t=B['lid'][s.ix]; i=D['lpv'][np.maximum(t,0)]; b=B['lba'][s.ix]; w=np.stack([1-b[:,0]-b[:,1],b[:,0],b[:,1]],1); return (np.asarray(a,np.float32)[np.minimum(i,len(a)-1)]*w).sum(1)
GOLD,GOLD2,GOLDD=hx('f0bd55'),hx('ffdf94'),hx('7a4a17')
NAVY,NAVY2,NAVYD,NAVYL=hx('1b2850'),hx('2a478a'),hx('121a36'),hx('5b8bd0')
def cloth(q,c,f1=.10,fold=.26,ao=.55,dirt=0,seed=1,sat=.06):
    """folds painted in: lit ridges a little warmer and lighter, valleys deeper and cooler"""
    n=fbm(q.P,9,4,.5,seed)-.5; c=c*(1+f1*2*n)[:,None]; f=q.fold
    c=c*(1+fold*np.clip(f,0,1)+.0)[:,None]+(np.clip(f,0,1)*.022)[:,None]*np.array([1,1,1.15]); c=c*(1-fold*1.25*np.clip(-f,0,1))[:,None]
    a=np.clip(q.ao*1.12,0,1)**.8; c=c*mix(np.array([1-ao*.95,1-ao*.9,1-ao*.72],np.float32)[None],np.ones((1,3),np.float32),a); return c*(.90+.16*q.up)[:,None]
def weave(q,per=.0042,h=.00011,twill=False):
    if twill: w=np.sin((q.u+q.v)/per*2*np.pi)*.5+.5
    else: w=np.abs(np.sin(q.u/per*np.pi))*np.where(np.floor(q.v/per)%2>0,1,.6)*.5+np.abs(np.sin(q.v/per*np.pi))*.5
    k=ss(1.6,3.2,per/q.px); return 1+.07*(w-.5)*k,h*w*k                     # fades where the sheet is too coarse for it
def gold(q,n=None,rough=.30,dark=1.):
    n=fbm(q.P,60,3,.5,7) if n is None else n; c=mix(GOLD[None]*np.ones((q.n,1)),GOLD2[None],np.clip(q.edge*1.1+.25*(n-.5)+.10,0,1)); c=mix(c,GOLDD[None],np.clip(1.15*q.pit+(1-np.clip(q.ao*1.25,0,1))*.75*dark+.35*ss(.58,.75,n),0,.92)); return c,rough+.18*(n-.5)+.25*q.pit
def scales(u,v,w,h):
    """fish-scale waves (seigaiha): which ring of which wave"""
    r=np.floor(v/h); best=None; d=np.full(len(u),9.,np.float32)
    for k in (1,0,-1):                                  # lower rows lie over upper ones
        rr=r+k; cx=(np.round(u/w-.5*(rr%2))+.5*(rr%2))*w; dd=np.hypot(u-cx,(v-(rr+1)*h)*(w/2)/(w/2)); ins=(dd<w*.5)&(d>8)&(v<=(rr+1)*h+1e-6); d=np.where(ins,dd/(w*.5),d)
    return np.where(d>8,1,d)
def crescent(x,y,r=1.,o=.42,k=.80):
    """a moon: + inside, distances in units of r"""
    return np.minimum(r-np.hypot(x,y),np.hypot(x-o*r*.72,y+o*r*.55)-k*r)
def border(q,ins,w,sides='lrb'):
    d=np.full(q.n,9.,np.float32)
    if 'l' in sides: d=np.minimum(d,np.minimum(q.s,1-q.s)*q.U)
    if 'b' in sides: d=np.minimum(d,(1-q.t)*q.V)
    if 't' in sides: d=np.minimum(d,q.t*q.V)
    return d
def thread(q,mask,c,r,m,h,hh=.0005,n=None):
    """lay gold thread over cloth where mask is 1"""
    st=.5+.5*np.sin((q.u+q.v)/.0022*2*np.pi)*ss(1.5,3,.0022/q.px); g=mix(GOLD[None]*np.ones((q.n,1)),GOLD2[None],.35*st+.35*np.clip(q.fold,0,1))*(.45+.55*np.clip(q.ao*1.2,0,1))[:,None]
    return mix(c,g,mask),r+(.40-r)*mask,np.maximum(m,mask*.9),h+hh*mask+.00008*st*mask
P_={}
def mat(*n):
    def f(fn):
        for x in n: P_[x]=fn
        return fn
    return f
# ===================================================================== cloth
def wrinkle(al,ac,seed):
    """long, broken creases that run along al; -1 in the valley, soft swells between"""
    n=fbm(np.stack([al,ac,0*al+seed*3.7],1).astype(np.float32),1,3,.45,seed)-.5; return .75*np.clip(n*3.2,-1,1)-1.0*np.exp(-(n/.045)**2)+.15
def shirtfolds(P):
    x,y,z=P[:,0],P[:,1],P[:,2]; ax=np.abs(x); a=np.arctan2(x,-y); n1=fbm(P,7,2,.5,41)-.5; h=np.zeros(len(P)); tor=ss(.235,.17,ax)
    # gathered over the belt, the creases dying out as they climb
    k=ss(1.27,1.11,z-.12*n1)*tor; h+=.0042*k*wrinkle(z*7,a*.150*38+n1*2,43)
    # pulled from under each arm down across the chest and the back
    for s in (1,-1):
        dx,dz=.215-s*x,1.415-z; d=np.hypot(dx,dz); an=np.arctan2(dz,dx); k=ss(.27,.08,d)*ss(.04,.08,d)*ss(-.1,.35,an)*ss(2.0,1.5,an)*tor; h+=.0040*k*wrinkle(d*7,an*5.2+n1*.8,45+s)
    # slack hanging between them, slanting with the way the shirt is crossed
    k=tor*ss(1.10,1.2,z)*ss(1.50,1.40,z); h+=.0024*k*wrinkle((x*.9-z*.42)*6,(z*.9+x*.42)*19+n1*2,48)
    # sleeves: a few slanting rings
    t=(ax-.19)*.75+(1.45-z)*.75; h+=.0036*ss(.19,.25,ax)*wrinkle(a*1.6,t*46+a*1.2+n1*1.5,50)
    return h,np.clip(.80+h/.0075,0,1)
@mat('navy')
def _(q):
    V,F=q.p['V'],np.asarray(q.p['F']); E=np.sort(np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]),1); e,n=np.unique(E,axis=0,return_counts=True); e=e[n==1]; X=np.concatenate([V[e[:,0]]*(1-k)+V[e[:,1]]*k for k in np.linspace(0,1,9)]); cuff=X[np.abs(X[:,0])>.24]; d=cKDTree(cuff).query(q.P)[0]; f,h=weave(q)
    z=q.P[:,2]; x_=np.abs(q.P[:,0]); c=mix(NAVY[None],NAVY2[None],np.clip(.10+.62*ss(.13,.36,x_)+.30*ss(1.30,1.50,z)*ss(.05,.16,x_),0,1)); c=mix(c,hx('3e6fbe')[None],.42*ss(.085,.0,d)); c=cloth(q,c,fold=.36,ao=.70)*f[:,None]; r=np.full(q.n,.78,np.float32); m=np.zeros(q.n,np.float32); fh,fk=shirtfolds(q.P); c=c*(.50+.68*fk**1.2)[:,None]
    # wave cloth fading in on the shoulders and sleeves
    w=scales(q.u/1.0,q.v,.032,.013); fd=fbm(q.P,7,3,.5,5)-.5; k=np.clip(ss(.13,.27,x_+fd*.10)*.80+.16,0,1); ln=np.maximum(np.maximum(band(w-.94,.06,.05),band(w-.64,.045,.05)),band(w-.34,.04,.05)); c=mix(c,mix(c*1.30,hx('8db9ec')[None],.36),ln*k*.62)
    c=mix(c,c*np.array([.52,.52,.60]),band(d-.011,.0115,.001)); g=np.maximum(band(d-.0232,.0013,.0008),band(d-.0035,.0016,.0008)); c,r,m,h=thread(q,g,c,r,m,h); q.out(c,r,m,h+fh.astype(np.float32))
@mat('pants')
def _(q):
    f,h=weave(q,.007,.0002); st=band(((np.arctan2(q.P[:,1],np.abs(q.P[:,0])-.1)*.09)%.024)-.012,.0010,.0010); c=cloth(q,np.tile(hx('272c40'),(q.n,1)),fold=.34)*f[:,None]; c=mix(c,c*1.5,st*.5); q.out(c,.86,0,h)
@mat('mask')
def _(q):
    f,h=weave(q,.0040,.00020,True); c=np.tile(hx('2a2d38'),(q.n,1)); c=cloth(q,c,fold=.42,ao=.62)*f[:,None]; d=np.minimum(q.t,1-q.t)*q.V; c=mix(c,c*1.35+.02,band(d-.004,.0012,.0008)*.8); q.out(c,.90,0,h)
def coat(q,inn=False):
    d=border(q,0,0); t=q.t; f,h=weave(q); v=q.v; wob=fbm(p2(q.u,q.v),5,3,.5,4)-.5
    if inn:
        c=mix(hx('1d3b66')[None],hx('3f78ae')[None],ss(.15,1,t+wob*.2)); w=scales(q.u,q.v,.040,.016); c=mix(c,c*1.22,band(w-.93,.08,.07)*.6); c=cloth(q,c,fold=.30,ao=.60)*f[:,None]; r=np.full(q.n,.62,np.float32); m=0*r; c,r,m,h=thread(q,band(d-.006,.0016,.0009),c,r,m,h); q.out(c,r,m,h); return
    c=mix(hx('1b2850')[None],hx('2c4c92')[None],ss(.10,.95,t+wob*.25)); c=mix(c,hx('3e6fbe')[None],.55*ss(.72,1.05,t+wob*.3))
    w=scales(q.u,q.v,.044,.0176); k=ss(.42,.95,t+wob*.55); ln=np.maximum(np.maximum(band(w-.94,.06,.05),band(w-.64,.045,.05)),band(w-.34,.04,.05)); c=mix(c,mix(c*1.25,hx('8db9ec')[None],.42),ln*k*.80)
    c=cloth(q,c,fold=.34,ao=.62)*f[:,None]; r=np.full(q.n,.74,np.float32); m=0*r
    c=mix(c,hx('0f1630')[None]*(.5+.5*q.ao)[:,None],1-ss(.0175,.0190,d)); x=(q.u+0*q.v); run=np.where((1-t)*q.V<np.minimum(q.s,1-q.s)*q.U,q.u,q.v); key=band(((run/.021)%1-.5),.17,.06)*band(d-.0100,.0030,.0008)*(1-band(((run/.021)%1-.5),.075,.05)*band(d-.0100,.0014,.0007))
    g=np.maximum(np.maximum(band(d-.0182,.0011,.0007),band(d-.0022,.0020,.0008)),key*.95); c,r,m,h=thread(q,g,c,r,m,h); q.out(c,r,m,h+.0006*(1-ss(.018,.0195,d)))
P_['coat']=coat; P_['coat_in']=lambda q:coat(q,True)
@mat('apron')
def _(q):
    d=border(q,0,0); f,h=weave(q); t=q.t; c=mix(hx('141a33')[None],hx('22305e')[None],ss(.2,1,t)); a=(q.u*.7071+q.v*.7071),(q.u*.7071-q.v*.7071); w=.030; di=np.maximum(np.abs((a[0]/w)%1-.5),np.abs((a[1]/w)%1-.5)); c=mix(c,c*1.45+.01,band(di-.46,.05,.04)*.6+band(di,.10,.05)*.4); c=cloth(q,c,fold=.30)*f[:,None]; r=np.full(q.n,.70,np.float32); m=0*r
    x=(q.s-.5)*q.U; y=(q.t-.70)*q.V; mo=crescent(x,y,.040); g=ss(-.0007,.0007,mo)                       # the moon on the front cloth, three cuts of wind under it
    for i,(yy,hw,sh) in enumerate(((.052,.046,.008),(.066,.036,-.006),(.079,.022,.004))): g=np.maximum(g,band(y-yy-.006*np.sin((x-sh)*60),.0021*np.sqrt(np.clip(1-((x-sh)/hw)**2,0,1)),.0008)*(np.abs(x-sh)<hw))
    g=np.maximum(g,band(np.hypot(x-.012,y+.010)-.0,.0045,.0008)); g=np.maximum(g,np.maximum(band(d-.0125,.0011,.0007),band(d-.0030,.0026,.0008))); c,r,m,h=thread(q,g,c,r,m,h,.0009); q.out(c,r,m,h)
@mat('apron_in','lining2')
def _(q): f,h=weave(q); q.out(cloth(q,np.tile(hx('1a2444'),(q.n,1)))*f[:,None],.8,0,h)
@mat('sash','sash_in')
def _(q):
    f,h=weave(q,.0038,.00012,True); c=np.tile(np.array([.56,.56,.56],np.float32),(q.n,1)); f_=q.fold; n=fbm(q.P,9,3,.5,3)-.5; c=c*(1+.22*n+.46*np.clip(f_,0,1)-.60*np.clip(-f_,0,1))[:,None]*(.42+.58*np.clip(q.ao*1.15,0,1))[:,None]*f[:,None]; r=np.full(q.n,.66,np.float32); m=0*r
    if q.p['name'][:5]!='sashw':
        d=(1-q.t)*q.V; e=q.du; g=np.maximum(np.maximum(band(d-.004,.003,.0008),band(d-.052,.0016,.0008)),band(d-.012,.0012,.0008)); z=((q.u/q.U*5)%1-.5); g=np.maximum(g,band(np.abs(z)*.030+(d-.036),.0022,.0008)*(d<.05)*(d>.012)); g=np.maximum(g,band(np.abs(z)*.030+(d-.028),.0016,.0008)*(d<.05)*(d>.012)); g=np.maximum(g,band(e-.004,.0011,.0007)*(d>.002)); c,r,m,h=thread(q,g,c,r,m,h)
    q.out(c,r,m,h)
@mat('obi')
def _(q):
    f,h=weave(q); c=np.tile(hx('17192a'),(q.n,1)); w=.028; a,b=(q.u+q.v)/w,(q.u-q.v)/w; di=np.maximum(np.abs(a%1-.5),np.abs(b%1-.5)); g=np.maximum(band(di-.47,.045,.03),band(di-.20,.05,.03)*.8); c=cloth(q,c); r=np.full(q.n,.6,np.float32); m=0*r; c,r,m,h=thread(q,np.maximum(g*.85,band(q.dv-.004,.0025,.0008)),c,r,m,h,.0004); q.out(c,r,m,h)
@mat('lapel')
def _(q):
    f,h=weave(q); d=q.du; c=np.tile(hx('151d3c'),(q.n,1)); w=.022; a,b=(q.u-q.U/2+q.v)/w,(q.u-q.U/2-q.v)/w; di=np.maximum(np.abs(a%1-.5),np.abs(b%1-.5)); c=mix(c,hx('3a5ea8')[None],band(di-.45,.06,.05)*.42*(d>.012)); c=cloth(q,c,fold=.2)*f[:,None]; r=np.full(q.n,.66,np.float32); m=0*r; c,r,m,h=thread(q,np.maximum(band(d-.0115,.0010,.0006),band(d-.0034,.0024,.0007)),c,r,m,h,.0006); q.out(c,r,m,h)
@mat('lining')
def _(q): f,h=weave(q); c=cloth(q,np.tile(hx('dccfb2'),(q.n,1)),ao=.5); q.out(c*f[:,None],.85,0,h)
def wrap(q,c0,per,sl,dirt=.3,seed=2):
    a=q.t*q.V/per+q.s*sl+.12*(fbm(p2(np.cos(q.s*6.2832)*.05,np.sin(q.s*6.2832)*.05,0)+p2(0*q.t,0*q.t,0)+p2(q.t*.2,q.t*0),14,3,.5,seed)-.5); k=np.floor(a); x=a-k; f,h=weave(q,.0036,.00016); n=fbm(q.P,30,4,.55,seed+3); fr=cells(np.stack([k*3.7,q.s*9,0*q.s],1),1,4)[2]
    c=c0[None]*(.90+.20*fr)[:,None]; c=cloth(q,c,ao=.55)*f[:,None]; c=c*(.62+.38*ss(0,.16,x))[:,None]*(1+.10*ss(.80,.95,x))[:,None]; c=mix(c,c*np.array([.66,.56,.44]),dirt*ss(.46,.70,n)); c=mix(c,c*.55,band(x-.0,.035,.03)); return c,.90,h+.0016*ss(0,.10,x)*(1-.35*x)
@mat('linen')
def _(q): c,r,h=wrap(q,hx('d9cbad'),.022,1.0,.42); q.out(c,r,0,h)
@mat('linen2')
def _(q): c,r,h=wrap(q,hx('4a5068'),.030,1.0,.22,6); q.out(c,r,0,h)
# ===================================================================== leather, cord, straw
def hide(q,c0,stitch=True,ins=.0045):
    d1,d2,i=cells(np.stack([q.u,q.v,0*q.u],1),240,3); g=ss(.02,.35,d2-d1); n=fbm(q.P,34,4,.55,8); c=c0[None]*(.84+.34*n)[:,None]; c=c*(.90+.12*g)[:,None]; d=np.minimum(q.du if not q.p['wrap'] else 9,q.dv if q.p['wrap'] or q.V<.2 else 9); a=np.clip(q.ao*1.15,0,1)
    c=mix(c,c*1.45+.03,np.clip(q.edge*.9+.7*band(d-.0012,.0010,.0008),0,1)*.7); c=c*(1-.55*q.pit)[:,None]*(.42+.58*a)[:,None]; c=mix(c,c*1.35+.03,ss(.60,.74,fbm(np.stack([q.u*1.5,q.v*9,0*q.u],1) if q.U<q.V else np.stack([q.u*9,q.v*1.5,0*q.u],1),14,4,.6,5))*.45); h=.00022*g; r=.50+.14*n
    if stitch: run=q.v if q.U<q.V else q.u; k=band(((run/.0075)%1)-.5,.30,.08)*band(d-ins,.0009,.0006); c=mix(c,c*.6,band(d-ins,.0018,.0008)*.6); c=mix(c,hx('d8b67c')[None]*(.5+.5*a)[:,None],k); h=h-.0004*band(d-ins,.0016,.0008)+.0006*k
    return c,r,h
@mat('leather')
def _(q): c,r,h=hide(q,hx('6b4127')); q.out(c,r,0,h)
@mat('boot')
def _(q):
    c,r,h=hide(q,hx('2b2c3a'),False); z=q.P[:,2]; f=B['pc'][q.ix]; y=q.P[:,1]; c2,_,h2=hide(q,hx('54341f'),False); k=1-ss(.050,.054,z+.10*np.clip(-(y+.02),-.2,.05)); c=mix(c,c2,k); ln=band(z+.10*np.clip(-(y+.02),-.2,.05)-.052,.0014,.0007); c=mix(c,hx('d8b67c')[None]*(.4+.6*q.ao)[:,None],ln*.9); q.out(c,r,0,h+.0006*k+.0004*ln)
@mat('sole')
def _(q): n=fbm(q.P,60,4,.6,2); c=hx('3a2c20')[None]*(.7+.6*n)[:,None]*(.5+.5*q.ao)[:,None]; q.out(c,.92,0,.0005*n)
def twist(q,c0,c1,per,k=3):
    a=q.s*k+q.t*q.V/per; x=np.abs(a%1-.5)*2; st=.5+.5*np.sin((q.s*k*6-q.t*q.V/per*5)*6.2832); c=mix(c1[None],c0[None],ss(0,.55,1-x))*(.88+.16*st)[:,None]*(.40+.60*np.clip(q.ao*1.2,0,1))[:,None]; return c,.0014*(1-x*x)
@mat('cord')
def _(q): c,h=twist(q,hx('ecdcb4'),hx('8a7450'),.016); q.out(c,.82,0,h)
@mat('redcord')
def _(q): c,h=twist(q,hx('c42a26'),hx('5c0d10'),.013); q.out(c,.62,0,h)
@mat('tassel')
def _(q): st=fbm(np.stack([np.cos(q.s*6.2832)*.4,np.sin(q.s*6.2832)*.4,q.t*.05],1),26,3,.6,4); c=mix(hx('a88b58')[None],hx('f4e6c0')[None],ss(.3,.7,st))*(.45+.55*np.clip(q.ao*1.2,0,1))[:,None]; g=band(q.t-.16,.10,.02); c=mix(c,GOLD[None]*(.5+.5*q.ao)[:,None],g); q.out(c,.7-.3*g,g*.9,.0012*st)
def strawc(q,inn=False):
    r,th=q.r,q.th; R0=q.p['size'][0]; rr=r*R0; k=300; a=th/6.2832*k; i=np.floor(a); fr=np.modf(np.sin(i*12.9898)*43758.5453)[0]%1; fib=np.abs((a%1)-.5)*2; n=fbm(np.stack([np.cos(th)*2.2,np.sin(th)*2.2,rr*3],1),13,4,.55,2); st=fbm(np.stack([np.cos(th)*r*.0+i*.37,rr*14,0*r],1),2.2,3,.6,3)
    c=mix(hx('a87632')[None],hx('eccb82')[None],np.clip(.20+.45*fr+.55*(st-.25),0,1)); c=c*(.72+.32*ss(0,.55,1-fib))[:,None]; ring=.0150; x=(rr/ring)%1; e=band(x-.5,.10,.06); over=np.where((i+np.floor(rr/ring))%2>0,1.,.86); c=c*over[:,None]; c=mix(c,c*np.array([.62,.50,.34]),e*.75); c=c*(.80+.36*n)[:,None]; a_=np.clip(q.ao*1.15,0,1); h=.0007*ss(0,.6,1-fib)*over+.0005*(1-e); rgh=np.full(q.n,.74,np.float32); m=0*rgh
    if not inn:
        # one brush stroke round the crown, dry at its end, and the moon's gold thread at the brim
        w=.055*(1-.55*ss(.35,1,((th-1.1)/6.2832)%1)); u=((th-1.1)/6.2832)%1; dry=fbm(np.stack([rr*70,u*2.5,0*r],1),1.6,4,.6,9); b=band(r-.52-.03*np.sin(u*6.28),w/R0*.255*1.0*2.1,.010)*(u<.94)*ss(.18+.42*ss(.45,.94,u),.30+.42*ss(.45,.94,u),dry+.12); c=mix(c,hx('1a2751')[None]*(.65+.5*n)[:,None],b*.93)
        c=mix(c,c*.45,band(r-.855,.012,.006)*.7); g=band(r-.905,.030,.006); c=mix(c,hx('1b2850')[None],g*.95); y=np.maximum(band(r-.938,.006,.004),band(r-.872,.006,.004)); z=band(((th/6.2832*48)%1)-.5,.12,.05)*band(r-.905,.014,.005); y=np.maximum(y,z); c=mix(c,GOLD[None],y); m=y*.9; rgh=rgh-.35*y; c=c*(.50+.50*a_)[:,None]*(.86+.18*np.clip(1-r,0,1))[:,None]
    else:
        ri=band(((th/6.2832*16)%1)-.5,.035/np.maximum(.2,r)*.6,.012); c=mix(c*.80,hx('c9994c')[None]*.8,ri); h=h+.002*ri; c=c*(.34+.66*a_)[:,None]
    q.out(c,rgh,m,h)
P_['straw']=strawc; P_['strawin']=lambda q:strawc(q,True)
@mat('goldrim')
def _(q): a=(q.t*q.V/.0105+q.s*1.0); x=np.abs(a%1-.5)*2; c=hx('26376e')[None]*(.65+.55*(1-x*x))[:,None]*(.5+.5*q.ao)[:,None]; g=band(((q.t*q.V/.063)%1)-.5,.09,.02); cg,_=gold(q); c=mix(c,cg,g); q.out(c,.55-.2*g,g,.0009*(1-x*x)*(1-g)+.0012*g)
# ===================================================================== metal
def steelc(q,c0,seed=4,edge=.9):
    n=fbm(q.P,22,5,.6,seed); f=fbm(q.P*np.array([1,1,6]),50,3,.6,seed+1); c=c0[None]*(.80+.40*n)[:,None]; e=np.clip(q.edge*1.3*(.35+1.1*n),0,1); c=mix(c,hx('c3cbd8')[None],e*edge); a=np.clip(q.ao*1.2,0,1); c=c*(1-.6*q.pit)[:,None]*(.36+.64*a)[:,None]; sc=ss(.70,.78,fbm(np.stack([q.u*3+q.v,q.v*26-q.u*9,0*q.u],1),16,3,.6,seed+2)); c=mix(c,c*1.5+.05,sc*.35); return c,.40+.22*(f-.3)-.12*e+.15*(1-a),n
def rivet(q,x,y,r=.0038): d=np.hypot(q.u-x,q.v-y); k=1-ss(r-.0006,r+.0006,d); return k,.0014*np.sqrt(np.clip(1-(d/r)**2,0,1)),band(d-r,.0012,.0007)
@mat('iron')
def _(q):
    c,r,n=steelc(q,hx('4a5570')); d=np.minimum(q.du,q.dv); h=0*r; m=np.ones(q.n,np.float32); big=q.U>.12 and q.V>.15
    if big:                                             # cut grooves along the plate, a moon and wind near the top
        x=(q.s-.5)*q.U; 
        for k in (-.27,-.135,.135,.27): g=band(x-k*q.U,.0012,.0007)*(q.t>.30)*(q.t<.90); h-=.0007*g; c=mix(c,c*.35,g*.8)
        y=(q.t-.19)*q.V; mo=crescent(x,y,.021 if q.V<.3 else .026); g=ss(-.0006,.0006,mo); g=np.maximum(g,band(np.abs(x)*.9-(y-.030),.0012,.0007)*(np.abs(x)<.030)*(y>.02)); cg,rg=gold(q,n); c=mix(c,cg,g); r=r+(rg-r)*g; h+=.0008*g
    g=np.maximum(1-ss(.0062,.0072,d),band(d-.0105,.0009,.0006)); cg,rg=gold(q,n); c=mix(c,cg,g); r=r+(rg-r)*g; h+=.0010*(1-ss(.0062,.0076,d)); c=mix(c,c*.45,band(d-.0080,.0010,.0007)*.7)
    for x in (.013,q.U-.013):
        for y in (.013,q.V-.013): k,hh,e=rivet(q,x,y); c=mix(c,c*.4,e*.8); c=mix(c,mix(GOLD[None],GOLD2[None],.4)*(.55+.45*q.ao)[:,None],k); h+=hh
    q.out(c,r,m,h)
@mat('crest')
def _(q):
    c,r,n=steelc(q,hx('3b4560')); d=np.minimum(q.du,q.dv); x=(q.s-.5)*q.U; y=(q.t-.5)*q.V; h=0*r; g=ss(-.0006,.0006,crescent(x,y,.021)); 
    for sg in (1,-1):
        for i in range(3): g=np.maximum(g,band(y-(-.010+.010*i)-.004*np.sin(x*90),.0016*ss(.075,.045,np.abs(x))+.0002,.0007)*((x*sg)>.030)*((x*sg)<.080-.010*i))
    g=np.maximum(g,np.maximum(1-ss(.0058,.0068,d),band(d-.0098,.0008,.0006))); cg,rg=gold(q,n); c=mix(c,cg,g); q.out(c,r+(rg-r)*g,1,h+.0011*g)
@mat('lamel')
def _(q):
    """rows of small lacquered scales laced with pale cord"""
    w=.0150; nw=max(4,round(q.U/w)); a=q.s*nw; i=np.floor(a); x=a-i-.5; v=q.t*q.V; n=fbm(q.P,24,4,.55,3); fr=np.modf(np.abs(np.sin(i*7.13+1.7))*917.3)[0]; y0=q.V-.004-.0035*np.sqrt(np.clip(1-(2*x)**2,0,1)); c=hx('1c2c5e')[None]*(.82+.30*n+.14*fr)[:,None]; c=mix(c,hx('6c93d8')[None],np.clip(q.edge*.8+band(np.abs(x)-.42,.045,.03)*.22,0,1)*.65); a_=np.clip(q.ao*1.15,0,1); h=.0011*np.sqrt(np.clip(1-(2*x)**2,0,1)); r=.24+.25*(n-.3); m=np.full(q.n,.12,np.float32)
    c=mix(c,c*.30,band(np.abs(x)-.5,.035,.025))
    bt=1-ss(.0052,.0062,q.V-v); cg,rg=gold(q,n); lc=(np.abs(np.abs(x)-.19)<.12)&(v>q.V*.12)&(v<q.V*.56); lf=band(np.abs(np.abs(x)-.19),.095,.025)*ss(q.V*.10,q.V*.13,v)*(1-ss(q.V*.54,q.V*.57,v)); br=.75+.25*np.sin((v/.0024+np.abs(x)*4)*6.2832)*ss(1.4,2.6,.0024/q.px); c=mix(c,c*.35,band(np.abs(np.abs(x)-.19),.13,.03)*ss(q.V*.08,q.V*.13,v)*(1-ss(q.V*.56,q.V*.60,v))*.8); c=mix(c,hx('d9cda8')[None]*br[:,None],lf)
    r=np.where(lf>.5,.8,r); m=m*(1-lf); c=mix(c,cg,bt); r=r+(rg-r)*bt; m=np.maximum(m*(1-bt),bt); c=c*(.36+.64*a_)[:,None]; q.out(c,r,m,h*(1-bt)+.0009*lf+.0012*bt)
@mat('mail','mail2')
def _(q):
    w=.0074 if q.p['mat']=='mail' else .0085; 
    if q.p['mat']=='mail': n_=round(q.U/w); u=q.s*n_
    else: u=q.u/w
    v=q.v/w; h=np.zeros(q.n,np.float32)
    for ox,oy in ((0,0),(.5,.5)): d=np.hypot((u+ox)%1-.5,(v+oy)%1-.5); h=np.maximum(h,band(d-.40,.105,.07)*(1.0 if ox else .8))
    n=fbm(q.P,40,3,.5,5); a_=np.clip(q.ao*1.15,0,1); c=mix(hx('10121c')[None],mix(hx('7d879c')[None],hx('c8cfdc')[None],n*.8),h)*(.36+.64*a_)[:,None]
    if q.p['mat']=='mail2': pass
    q.out(c,.88-.5*h,h*.92,.0010*h)
@mat('gold')
def _(q):
    c,r=gold(q); h=0*r; p=q.p
    if p['name']=='buckle':
        x,y=q.s,q.t; mo=ss(-.012,.012,crescent(x,y,.60)); ed=band(q.r-.80,.035,.012); rays=band((q.th/6.2832*36)%1-.5,.22,.08)*(q.r>.86)*(q.r<1.0); bg=(q.r<.78)*(1-mo); c=mix(c,hx('1b2a5c')[None]*(.55+.45*q.ao)[:,None],bg*.96); c=mix(c,c*.4,np.maximum(ed,rays*.6)); h=.0014*mo-.0007*ed-.0006*rays; M_=1-bg*.9; q.out(c,r*(1-.0*bg)+.0,M_,h); return
    if p['round'] is None:
        d=q.dv; g=np.maximum(band(d-.0045,.0009,.0006),band(d-.0075,.0006,.0006)); wv=band(q.t-.5-.16*np.sin(q.s*6.2832*5),.05,.03)*(d>.009); c=mix(c,c*.32,np.maximum(g,wv)*.8); h=-.0007*np.maximum(g,wv)
    else: g=np.maximum(band(q.r/.15-.72,.05,.03),band(((q.th/6.2832*12)%1)-.5,.06,.04)*(q.r/.15<.62)); c=mix(c,c*.4,g*.7); h=-.0008*g
    q.out(c,r,1,h)
@mat('goldg')
def _(q):
    c,r,n=steelc(q,hx('2c3346')); x=q.r; k=6; a=(q.th/6.2832*k)%1-.5; pet=x-(.62+.14*np.cos(a*6.2832)); g=np.maximum(np.maximum(1-ss(.055,.075,np.abs(x-.97)),band(pet,.022,.012)),band(x-.36,.022,.012)); g=np.maximum(g,band(a,.018/np.maximum(.2,x),.014)*(x>.38)*(x<.60)); cg,rg=gold(q,n); c=mix(c,cg,g); c=mix(c,c*.35,band(pet-.05,.03,.02)*(1-g)*.8); q.out(c,r+(rg-r)*g,1,.0009*g)
@mat('steel')
def _(q):
    """the blade: a mirror back, a misty temper line, a keen edge"""
    e=1-np.abs(q.s-.5)*2; v=q.t*q.V; wv=.29+.022*np.sin(v*61)+.018*np.sin(v*143+1.3)+.035*(fbm(p2(v,0*v),26,3,.5,3)-.5)*2; ham=ss(1-wv-.035,1-wv+.035,e); n=fbm(np.stack([q.u*6,v,0*v],1),30,4,.6,6); c=mix(hx('3a475f')[None]*(1+.5*ss(.62,.36,e)*ss(.34,.38,e))[:,None],hx('dbe6f3')[None],ham*(.72+.4*n)); c=mix(c,hx('28344a')[None],(1-ss(.06,.13,e))*.8); rd=band(e-.36,.012,.010); c=mix(c,hx('ffffff')[None],rd*.7); gr=band(e-.21,.045,.014)*(q.t<.72); c=mix(c,hx('3b465f')[None],gr*.75); c=mix(c,hx('ffffff')[None],ss(.965,.99,e)*.9); ln=band(e-(1-wv),.016,.016); c=mix(c,hx('dff0ff')[None],ln*.6)
    q.out(c*(.75+.25*q.ao)[:,None],.20+.20*ham*(.6+.6*n)-.08*(1-ham),1,-.0005*gr+.0003*rd,1,.015+.05*ham+.16*ln)
@mat('grip')
def _(q):
    a=q.s*2; per=.0300; b=q.t*q.V/per; d=np.minimum(np.abs(((a+b)%1)-.5),np.abs(((a-b)%1)-.5)); x1,x2=((a+b)%1)-.5,((a-b)%1)-.5; m1,m2=band(x1,.27,.03),band(x2,.27,.03); cl=np.maximum(m1,m2); ov=np.where(np.floor(b*1)%2>0,m1,m2); hh=np.where(ov>.5,1.,.7)*cl; st=.5+.5*np.sin((np.where(ov>.5,x1,x2)*9)*6.2832); c1,c2,i=cells(np.stack([q.u,q.v,0*q.u],1),420,2); ray=mix(hx('8d8672')[None],hx('efe6d0')[None],ss(.55,.1,c1)); cc=hx('1b2550')[None]*(.70+.50*st)[:,None]; c=mix(ray*.85,cc,cl); g=band(x1,.09,.02)*band(x2,.09,.02)*0; c=c*(.42+.58*np.clip(q.ao*1.25,0,1))[:,None]; q.out(c,.72,0,.0016*hh+.0001*st*cl)
@mat('lacquer')
def _(q):
    n=fbm(q.P,12,4,.5,3); c=mix(hx('0c1026')[None],hx('1c2b63')[None],ss(.3,.75,n)); sp=cells(np.stack([q.u,q.v,0*q.u],1),130,8); k=ss(.62,.30,sp[0])*(sp[2]>.55+.40*q.t); w=scales(q.u,q.v,.0378,.0150); wv=np.maximum(band(w-.93,.06,.05),band(w-.60,.045,.05))*(1-ss(.10,.34,q.t+.18*(fbm(p2(q.u,q.v),14,3,.5,2)-.5))); g=np.clip(np.maximum(k*.8,wv),0,1); c=mix(c,GOLD[None],g); c=mix(c,hx('5a78c0')[None],np.clip(q.edge*.6,0,1)*(1-g)*.4); q.out(c*(.45+.55*np.clip(q.ao*1.2,0,1))[:,None],.17+.12*g,g*.95,.0002*g)
# ===================================================================== the man
exec(open('/tmp/work/k3/paint2.py').read())
exec(open('/tmp/work/k3/paint3.py').read())
# ===================================================================== lay it all down
for i,p in enumerate(parts):
    if p['copy']: continue
    ix=np.nonzero(part==i)[0]; q=T(ix,p); PXG=float(np.median(q.px)) if p['mat'] not in('eye','face','straw','strawin','buckle','gold') and VAR=='B' else 0.; P_[p['mat']](q)
print('painted',round(time.time()-t0,1))
PXG=0.; hairs()
# the relief: heights turned into slopes on the sheet, added to the fine shape's own
Hi=H.reshape(S,S); gx=(np.roll(Hi,-1,1)-np.roll(Hi,1,1))*.5; gy=(np.roll(Hi,-1,0)-np.roll(Hi,1,0))*.5; pk=np.where(own,part,-9).reshape(S,S); gx[(np.roll(pk,-1,1)!=pk)|(np.roll(pk,1,1)!=pk)]=0; gy[(np.roll(pk,-1,0)!=pk)|(np.roll(pk,1,0)!=pk)]=0
sx,sy=B['ts'][:,0]-np.clip(gx.ravel()/PX,-1.6,1.6),B['ts'][:,1]-np.clip(gy.ravel()/PX,-1.6,1.6); ht=HN is not None
if ht: m=HN[0]; sx[m],sy[m]=HN[1],HN[2]
mk=np.isin(part,[i for i,p in enumerate(parts) if p['mat'] in('mask','scarf','scarft','navy','pants','coat')]); sx[mk]*=.80; sy[mk]*=.80; mk=np.isin(part,[i for i,p in enumerate(parts) if p['mat']=='scarf']); sx[mk]*=.62; sy[mk]*=.62; mk=np.isin(part,[i for i,p in enumerate(parts) if p['mat'] in('coat','apron','scarft') and VAR=='B']); sx[mk]*=.55; sy[mk]*=.55; sx,sy=np.clip(sx,-2.4,2.4),np.clip(sy,-2.4,2.4); l=1/np.sqrt(sx*sx+sy*sy+1); NM=np.stack([sx*l,sy*l,l],1)*.5+.5
_,ii=distance_transform_edt(~own.reshape(S,S),return_indices=True); j=(ii[0]*S+ii[1]).ravel(); near=j
def im(a): return (np.clip(a[near],0,1)*255+.5).astype(np.uint8).reshape(S,S,-1)
A[~own]=A[near][~own]; from PIL import Image
c=np.concatenate([im(C),im(A[:,None])],-1); n=im(NM); r=im(np.stack([G,R,M],1)); Image.fromarray(c,'RGBA').save('k_c.png',compress_level=1); Image.fromarray(n).save('k_n.png',compress_level=1); Image.fromarray(r).save('k_r.png',compress_level=1); Image.fromarray(c[...,:3]).resize((1024,1024),Image.LANCZOS).save('k_sheet.jpg',quality=92); print('done',round(time.time()-t0,1))
