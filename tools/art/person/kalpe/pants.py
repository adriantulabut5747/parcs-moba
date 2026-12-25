import bpy,numpy as np,sys; sys.path.insert(0,'/tmp/work/k3')
from cloth import *
bpy.ops.wm.read_factory_settings(use_empty=True)
a=np.load('rigged.npz'); V,F=a['v'],a['f']; W=a['w']; ix={n:i for i,n in enumerate(a['bn'])}
z=V[:,2]; low=W[:,ix['hips']]+W[:,ix['spine']]+W[:,ix['legL']]+W[:,ix['legR']]+W[:,ix['shinL']]+W[:,ix['shinR']]
ok=(low>.45)&(z>.36)&(z<1.13); keep=ok[F].all(1)&(np.abs(V[F].mean(1)[:,0])<.4)
v,f,ids=sub_mesh(V,F,keep); print(len(v),len(f))
v2,f2,_=subdivide(v,f,int(sys.argv[2])); print(len(v2))
# outward direction: away from the bone line of each leg, from the body's axis higher up
z=v2[:,2]; s=np.sign(v2[:,0]); s[s==0]=1; J=dict(zip(a['jn'],a['jp'])); H,K,A=J['l-upper-leg'],J['l-knee'],J['l-ankle']
t=np.clip((H[2]-z)/(H[2]-K[2]),0,1); u=np.clip((K[2]-z)/(K[2]-A[2]),0,1); c=np.where(z[:,None]>K[2],H+(K-H)*t[:,None],K+(A-K)*u[:,None]); c=c*np.stack([s,1+0*s,1+0*s],1); c[:,2]=z
top=np.clip((z-.90)/.14,0,1); top=top*top*(3-2*top); ax=np.stack([0*z,.01+0*z,z],1); d=(v2-c)*(1-top[:,None])+(v2-ax)*top[:,None]; d[:,2]=0; r=np.linalg.norm(d,axis=1); d/=r[:,None]+1e-6
sm=lambda x: np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
loose=.050*sm((1.03-z)/.12)*sm((z-.415)/.07)+.007
# towards the middle the cloth of the two legs must not cross
inn=np.clip(np.abs(v2[:,0])/.05,0,1); L=v2+d*loose[:,None]; x=L[:,0]; bad=(np.abs(x)<.006)&(z<.88); 
L[(z<.88)&(L[:,0]*s<.006),0]=(s*.006)[(z<.88)&(L[:,0]*s<.006)]
pin=((z>1.075)|(z<.415)).astype(float)
# cut longer than the leg, then drawn up: the spare cloth breaks into folds over the band
V0=L.copy(); k=sm((1.05-z)/.62); V0[:,2]-=.115*k; V0[:,0]+=.030*s*k*.6
V1=L.copy(); 
R=simulate(V0,f2,pin,V1,[(V,F[(V[F].mean(1)[:,2]<1.25)&(V[F].mean(1)[:,2]>.25)&(np.abs(V[F].mean(1)[:,0])<.36)])],frames=int(sys.argv[1]) if len(sys.argv)>1 else 55,move=28,bend=.25,tension=22,gap=.005,selfgap=float(sys.argv[3]),quality=5)
np.savez('pants.npz',v=R,f=f2,ids=ids,lo=f,v0=V0)
exec(open('look0.py').read().split("if __name__")[0])
s,c=scene(); o=mesh('b',V,F); o.data.materials.append(clay()); p=mesh('p',R,f2); p.data.materials.append(clay((.06,.07,.10),.8)); md=p.modifiers.new('s','SUBSURF'); md.levels=md.render_levels=1
sheet(c,[((0,-3.4,.8),(0,0,.72)),((-2.4,-2.4,.8),(0,0,.72)),((0,3.4,.8),(0,0,.72))],'k_pants.jpg',(600,700))
