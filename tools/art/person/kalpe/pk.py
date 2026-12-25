import bpy,pickle,numpy as np,sys,math
from mathutils.bvhtree import BVHTree as B; from mathutils import Vector as V
a,e,D_,tx,ty,tz,fx,fy=map(float,sys.argv[1:9]); D=pickle.load(open('sheet.pkl','rb')); t=np.array([tx,ty,tz]); c=t+D_*np.array([math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)]); f=(t-c)/np.linalg.norm(t-c); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); h=math.tan(math.radians(12)); d=f+r*(fx*2-1)*h*700/900+u*(1-fy*2)*h; d/=np.linalg.norm(d); G=lambda q:V((q[0],-q[2],q[1])); R=[]
for p in D['parts']:
    k=B.FromPolygons([tuple(x) for x in p['V']],[tuple(int(i) for i in q) for q in p['F']]).ray_cast(G(c),G(d))
    if k[0] is not None: F=p['F'][k[2]]; R.append((round(k[3],4),p['name'],k[2],[round(x,3) for x in k[0]],np.round(p['auv'][k[2]].mean(0)*2048).tolist()))
print(*sorted(R)[:4],sep='\n')
