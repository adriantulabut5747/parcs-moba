import sys; sys.path.insert(0,'/tmp/work/k3')
from forge import *; from cloth import *
bpy.ops.wm.read_factory_settings(use_empty=True)
a=np.load('rigged.npz'); V,F,W=a['v'],a['f'],a['w']; ix={n:i for i,n in enumerate(a['bn'])}; J=dict(zip(a['jn'],a['jp']))
S,E=J['l-shoulder'],J['l-elbow']
def armt(P,s): m=np.array([s,1,1]); d=(E-S)*m; return ((P-S*m)@d)/(d@d)
tors=W[:,[ix[n] for n in('hips','spine','chest','clavL','clavR')]].sum(1); aL,aR=W[:,ix['armL']],W[:,ix['armR']]
c=V[F].mean(1); tf=lambda w:w[F].mean(1)
tL,tR=armt(c,1),armt(c,-1)
arm=tf(W[:,ix['armL']]+W[:,ix['armR']]+W[:,ix['foreL']]+W[:,ix['foreR']])
isL=(c[:,0]>.17)&(tL>.02); isR=(c[:,0]<-.17)&(tR>.02)
keep=(tf(tors)+arm>.5)&(c[:,2]>1.03)&(c[:,2]<1.60)&(tf(W[:,ix['head']]+W[:,ix['neck']])<.62)&~(isL&(tL>.98))&~(isR&(tR>.50))
# the open neck: where his left side folds over his right
ax=np.abs(c[:,0]); front=c[:,1]<-.02; keep&=~(front&(c[:,2]>1.335+ax*2.15))
v,f,ids=sub_mesh(V,F,keep); lv=int(sys.argv[2]); v2,f2,_=subdivide(v,f,lv); n=normals(v2,f2); print(len(v),len(v2))
z=v2[:,2]; x=v2[:,0]; t1,t2=armt(v2,1),armt(v2,-1); onL=ss(.15,.24,x)*ss(-.1,.15,t1); onR=ss(.15,.24,-x)*ss(-.1,.15,t2)
off=.011+.010*ss(1.14,1.24,z)*ss(1.50,1.42,z)*(1-onL-onR)+.014*onL*ss(0,.3,t1)+.020*onR*ss(0,.45,t2)
L=v2+n*off[:,None]
# spare length: the body of it is cut longer and hangs over the sash; sleeves are cut long and pushed up
V0=L.copy(); k=ss(1.36,1.12,z)*(1-onL-onR); V0[:,2]-=.055*k
da=nrm(E-S); V0+=da*(.050*onL*ss(.1,1.,t1))[:,None]; V0+=(da*[-1,1,1])*(.020*onR*ss(.1,.5,t2))[:,None]
# edges
e=np.sort(np.concatenate([f2[:,[i,(i+1)%4]] for i in range(4)]),1); q,cn=np.unique(e,axis=0,return_counts=True); rim=np.zeros(len(v2),bool); rim[q[cn==1].ravel()]=1
pin=np.zeros(len(v2)); pin[(z<1.115)&(onL+onR<.2)]=1; pin[rim&(z>1.30)&(onL<.5)&(onR<.5)]=1; pin[rim&(onL>.5)]=1; pin[(onL+onR<.3)&(z>1.44)]=np.maximum(pin,.35)[(onL+onR<.3)&(z>1.44)]
V1=L.copy(); w=(z<1.115)&(onL+onR<.2); V1[w]=v2[w]+n[w]*.007
R=simulate(V0,f2,pin,V1,[(V,F)],frames=int(sys.argv[1]),move=22,bend=.12,tension=20,gap=.004,quality=5)
print('order kept',np.abs(v2[:len(v)]-v).max())
np.savez('top.npz',v=R,f=f2,lo=f,ids=ids,p0=L)
s,cm=scene(); o=mesh('b',V,F); o.data.materials.append(clay()); p=mesh('p',R,f2); p.data.materials.append(clay((.06,.07,.10),.8)); md=p.modifiers.new('s','SUBSURF'); md.levels=md.render_levels=1
sheet(cm,[((0,-2.6,1.4),(0,0,1.33)),((-1.9,-1.8,1.4),(0,0,1.33)),((1.2,2.4,1.4),(0,0,1.33))],'k_top.jpg',(620,700))
