import json,struct,numpy as np
from scipy.spatial.transform import Rotation as R; from scipy.optimize import minimize
b=open('out/kalpe.bin','rb').read(); n=struct.unpack('<I',b[:4])[0]; m=json.loads(b[4:4+n]); B={x[0]:np.array(x[2:5]) for x in m['bones']}; E={k:np.array(v) for k,v in m['ends'].items()}; K=m['kat']; c,k,ed=[np.array(K[q]) for q in('c','k','edge')]; k/=np.linalg.norm(k)
S='R'; H=B['handR']; kn=np.mean([B[f'f{i}1R'] for i in range(2,6)],0); f=(B['f31R']+B['f41R'])/2-H; f/=np.linalg.norm(f); pal=c-kn-.012*f; pal/=np.linalg.norm(pal); fx=np.cross(f,pal); fx/=np.linalg.norm(fx)
def cyl(p): d=p-c; h=d@k; d=d-k*h; return round(float(np.degrees(np.arctan2(d@np.cross(k,U),d@U))),0),round(float(np.linalg.norm(d))*1000,1),round(float(h)*1000,1)
U=pal-k*(pal@k); U/=np.linalg.norm(U)
print('handle radius? finger curl positions (angle from palm-out, mm from axis, mm along)')
def finger(i,cu,a=(62,82,48)):
    q=cu*{2:.86,3:1,4:1.05,5:1.1}[i]; P=[B[f'f{i}1R']]; rot=R.identity(); pts=[B[f'f{i}1R'],B[f'f{i}2R'],B[f'f{i}3R'],E[f'f{i}3R']]
    for j in range(3): rot=rot*R.from_rotvec(fx*np.radians(a[j]*q)); P.append(P[-1]+rot.apply(pts[j+1]-pts[j]))
    return P
for i in range(2,6): print(i,[cyl(p) for p in finger(i,1)])
t=[B['f11R'],B['f12R'],B['f13R'],E['f13R']]; print('thumb rest',[cyl(p) for p in t]); mx=np.cross(t[1]-t[0],t[2]-t[1]); mx/=np.linalg.norm(mx); print('thumb axis',mx)
import sys
np.save('/tmp/work/k3/th.npy',np.array([0])); 
def thumb(x):
    r=R.from_rotvec(x[:3]); P=[t[0],t[0]+r.apply(t[1]-t[0])]; r=r*R.from_rotvec(mx*x[3]); P.append(P[-1]+r.apply(t[2]-t[1])); r=r*R.from_rotvec(mx*x[4]); P.append(P[-1]+r.apply(t[3]-t[2])); return P
mid=finger(3,1); idx=finger(2,1)
def rad(p): d=p-c; h=d@k; d=d-k*h; return np.linalg.norm(d),h,np.degrees(np.arctan2(d@np.cross(k,U),d@U))
TA=float(sys.argv[1]) if len(sys.argv)>1 else 0; TH=float(sys.argv[2]) if len(sys.argv)>2 else 26; TR=float(sys.argv[3]) if len(sys.argv)>3 else 31
tgt=c+k*TH/1000+(U*np.cos(np.radians(TA))+np.cross(k,U)*np.sin(np.radians(TA)))*TR/1000
def cost(x):
    P=thumb(x); q=[P[1],(P[1]+P[2])/2,P[2],(P[2]+P[3])/2,P[3]]; pen=sum(max(0,.028-rad(p)[0])**2 for p in q)*3e4
    return np.sum((P[3]-tgt)**2)*1e4+pen+.015*np.sum(x[:3]**2)+.01*(x[3]-.5)**2+.01*(x[4]-.6)**2+10*(max(0,-x[3])**2+max(0,-x[4])**2+max(0,x[3]-1.1)**2+max(0,x[4]-1.3)**2)
best=min((minimize(cost,np.r_[np.random.default_rng(s).normal(0,.5,3),.5,.6],method='Nelder-Mead',options=dict(maxiter=6000,xatol=1e-5,fatol=1e-9)) for s in range(8)),key=lambda r:r.fun); x=best.x
print('cost',best.fun,'rotvec deg',np.degrees(x[:3]).round(1),'bends',np.degrees(x[3:]).round(1),[cyl(p) for p in thumb(x)],'miss mm',np.linalg.norm(thumb(x)[3]-tgt)*1000)
print('---- fingers')
RH=float(sys.argv[4]) if len(sys.argv)>4 else 25
out={}
def fin(i,x):
    pts=[B[f'f{i}1R'],B[f'f{i}2R'],B[f'f{i}3R'],E[f'f{i}3R']]; P=[pts[0]]; rot=R.from_rotvec(pal*x[0])
    for j in range(3): rot=rot*R.from_rotvec(fx*x[j+1]); P.append(P[-1]+rot.apply(pts[j+1]-pts[j]))
    return P
prev=None
for i in range(2,6):
    r1=[RH+4,RH,RH-1.5]
    def cf(x):
        P=fin(i,x); e=0
        for j in range(1,4): e+=(rad(P[j])[0]*1000-r1[j-1])**2*(1 if j<3 else 1.5)
        for j in range(3):
            for u in(.3,.6): e+=20*max(0,RH-3-rad(P[j]*(1-u)+P[j+1]*u)[0]*1000)**2*.2
        e+=350*x[0]**2
        for q,(a,b_) in zip(x[1:],((-.15,1.55),(.4,1.75),(.15,1.25))): e+=4000*(max(0,a-q)**2+max(0,q-b_)**2)
        e+=25*(x[3]-.62*x[2])**2
        # stay beside the neighbour, square across the handle
        e+=.02*((P[3]-c)@k*1000-(P[0]-c)@k*1000)**2
        return e
    b_=min((minimize(cf,[0,a,1.2,.8],method='Nelder-Mead',options=dict(maxiter=5000,xatol=1e-5,fatol=1e-7)) for a in(-.1,.1,.25,.4)),key=lambda r:r.fun); out[i]=b_.x; print(i,round(b_.fun,2),np.degrees(b_.x).round(1),[cyl(p) for p in fin(i,b_.x)])
print('GRIP',json.dumps([np.degrees(out[i]).round(1).tolist() for i in range(2,6)]),'THUMB',json.dumps(np.degrees(best.x).round(1).tolist()),'AX',mx.round(4).tolist())
