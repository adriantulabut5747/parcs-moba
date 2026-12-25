import sys; sys.path.insert(0,'/tmp/work/k3')
from forge import *; from cloth import *
bpy.ops.wm.read_factory_settings(use_empty=True)
a=np.load('rigged.npz'); V,F=a['v'],a['f']; T=np.load('top.npz')
nu,nv=100,56; th=np.linspace(0,TAU,nu,endpoint=False); t=np.linspace(0,1,nv)
# t 0 at the bottom, on the shoulders; 1 at the top edge under the jaw
def ring(z,rx,ry,cy,front=0,back=0): 
    y=-np.cos(th); return np.stack([rx*np.sin(th),cy+ry*y,z+front*np.clip(-y,0,1)**1.5+back*np.clip(y,0,1)],1)
G0=np.array([ring(1.490+.34*q, .165-.050*sm(q*3)+.004*np.sin(q*9), .150-.030*sm(q*3), -.035+.0*q, -.02*(1-q),0) for q in t])
G1=G0.copy(); top=ring(1.606,.094,.098,-.042,-.030,.018); bot=ring(1.500,.168,.150,-.030,-.035,.0)
G1[-1]=top; G1[-2]=top-[0,0,.006]; G1[0]=bot
f=grid_faces(nv,nu,True); pin=np.zeros((nv,nu)); pin[-1]=1; pin[-2]=.8; pin[0]=.0
# uneven sag round the neck
G1[-1,:,2]+=.004*np.sin(th*3+1); 
c=V[F].mean(1); bf=F[(c[:,2]>1.38)&(np.abs(c[:,0])<.3)]; tc=T['v'][T['f']].mean(1); tf=T['f'][(tc[:,2]>1.36)&(np.abs(tc[:,0])<.26)]
R=simulate(G0.reshape(-1,3),f,pin.ravel(),G1.reshape(-1,3),[(V,bf),(T['v'],tf)],frames=int(sys.argv[1]),move=30,bend=.5,tension=20,gap=.004,selfgap=.005,quality=6,mass=.3)
np.savez('cowl.npz',v=R,f=f,nv=nv,nu=nu)
s,cm=scene(); o=mesh('b',V,F); o.data.materials.append(clay()); p=mesh('p',T['v'],T['f']); p.data.materials.append(clay((.06,.07,.10),.8)); p=mesh('p',R,f); p.data.materials.append(clay((.03,.03,.035),.8)); md=p.modifiers.new('s','SUBSURF'); md.levels=md.render_levels=1
h=(0,-.03,1.60); cm.data.lens=90; sheet(cm,[((0,-1.6,1.66),h),((-1.0,-1.2,1.68),h),((.8,1.35,1.68),h)],'k_cowl.jpg',(620,620))
