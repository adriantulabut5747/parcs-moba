"""The bare human body everyone starts from: the MakeHuman base mesh (CC0), its grown-up male shape and nothing else.
Saves verts (metres, Z up, facing -Y), quads, UVs, joints."""
import numpy as np, sys
sys.path.insert(0,'/tmp/work/k3')
from body0 import *
m='macrodetails/'
mus=.62; ideal=.75
O=V.copy()
O+=T(m+'caucasian-male-young')*.35+T(m+'asian-male-young')*.55+T(m+'african-male-young')*.10
O+=T(m+'universal-male-young-averagemuscle-averageweight')*(1-mus)*1.0+T(m+'universal-male-young-maxmuscle-averageweight')*mus
p=m+'proportions/male-young-%smuscle-averageweight-idealproportions'
O+=ideal*((1-mus)*T(p%'average')+mus*T(p%'max'))
nb=13380
body=[f for f,g in zip(F,G) if g=='body']; bt=[f for f,g in zip(FT,G) if g=='body']
J={}
for g in set(G):
    if g.startswith('joint-'):
        i=sorted({i for f,h in zip(F,G) if h==g for i in f}); J[g[6:]]=O[i].mean(0)
lo=O[:nb,1].min(); s=1.84/(O[:nb,1].max()-lo)
def W(P): P=np.asarray(P)-[0,lo,0]; return np.stack([P[...,0],-P[...,2],P[...,1]],-1)*s
B=W(O[:nb])
np.savez('body.npz',v=B,f=np.array(body),uv=VT,ft=np.array(bt),jn=np.array(list(J)),jp=W(np.array(list(J.values()))),
  eye=W(O[sorted({i for f,g in zip(F,G) if g=='helper-l-eye' for i in f})]))
print('scale',s,'h',B[:,2].max()); 
for k in ['l-shoulder','l-elbow','l-hand','l-upper-leg','l-knee','l-ankle','neck','head','head-2','l-eye','jaw','l-clavicle','l-scapula','spine-1','spine-2','spine-3','spine-4','pelvis','mouth']: print(k,W(J[k]).round(3))
