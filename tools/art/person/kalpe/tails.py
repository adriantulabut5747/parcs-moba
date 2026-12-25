import sys; sys.path.insert(0,'/tmp/work/k3')
from forge import *; from cloth import *
bpy.ops.wm.read_factory_settings(use_empty=True)
a=np.load('rigged.npz'); V,F=a['v'],a['f']; T=np.load('top.npz'); P=np.load('pants.npz')
tp=bvh(P['v'],P['f'])
# angle round the waist: 0 in front, + to his left. each panel: from angle, to angle, length, flare, how torn
PAN=dict(backL=(118,183,.70,.30,.0),backR=(177,242,.66,.30,.0),sideL=(62,122,.52,.26,.0),sideR=(238,298,.46,.26,.0),frontL=(17,56,.36,.15,0),frontR=(-54,-17,.31,.14,0),frontC=(-17,17,.50,.10,0),sashA=(100,122,.74,.34,0),sashB=(126,146,.62,.36,0))
z0=1.075; out={}
def sheet_of(a0,a1,ln,fl,lift,nu,nv,flat=False):
    th=np.radians(np.linspace(a0,a1,nu)); R0=wrapon(tp,[[0,.01,1.06]],(0,0,1),(0,-1,0),th,0,reach=.5)[0]; R0=np.convolve(np.pad(R0,4,'edge'),np.ones(9)/9,'valid')+lift
    G=np.zeros((nv,nu,3)); mid=np.radians((a0+a1)/2)
    for i,t in enumerate(np.linspace(0,1,nv)):
        r=R0+fl*t**.9*.62+.018*sm(t*6); thh=mid+(th-mid)*(1+.18*t); 
        pl=(.010 if not flat else .001)*np.sin((th-th[0])*26)*sm(t*3)   # pleats
        G[i]=np.stack([(r+pl)*np.sin(thh),.01-(r+pl)*np.cos(thh),np.full(nu,z0-ln*t)],1)
    return G
c=P['v'][P['f']].mean(1); pf=P['f'][c[:,2]>.52]
for n,(a0,a1,ln,fl,_) in PAN.items():
    if len(sys.argv)>2 and n not in sys.argv[2].split(','): continue
    sash=n.startswith('sash'); nv=int(ln/.0095); th0=np.radians(abs(a1-a0)); nu=max(12,int((.17*th0+(.10 if not sash else .02))/.0095)); G=sheet_of(a0,a1,ln,fl,.028 if n=='frontC' else .016 if not sash else .055,nu,nv,n=='frontC')
    f=grid_faces(nv,nu); pin=np.zeros((nv,nu)); pin[:2]=1; b=[(P['v'],pf)]
    if sash and 'backL' in out: b=[(out[k].reshape(-1,3),grid_faces(*out[k].shape[:2])[:,::-1]) for k in('backL','sideL') if k in out]
    pass
    R=simulate(G.reshape(-1,3),f,pin.ravel(),G.reshape(-1,3),b,frames=int(sys.argv[1]),move=2,bend=.6 if not sash else .3,tension=18,gap=.006,quality=5,air=2.5)
    out[n]=R.reshape(nv,nu,3)
np.savez('tails.npz',**out)
s,cm=scene()
for v,f,k in((V,F,(.55,.42,.35)),(T['v'],T['f'],(.06,.07,.10)),(P['v'],P['f'],(.07,.07,.075))): o=mesh('b',v,f); o.data.materials.append(clay(k,.7))
for n,g in out.items(): o=mesh(n,g.reshape(-1,3),grid_faces(*g.shape[:2])); o.data.materials.append(clay((.5,.03,.03) if 'sash' in n else (.05,.07,.13),.7)); md=o.modifiers.new('s','SOLIDIFY'); md.thickness=.004
h=(0,0,.75); sheet(cm,[((0,-3.8,1.0),h),((-2.9,-2.5,1.1),h),((2.2,3.1,1.1),h)],'k_tails.jpg',(620,700))
