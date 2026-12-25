import numpy as np
a=np.load('body.npz'); v=a['v']; f=a['f']
h=v[:,2]>1.57
def rng(m): p=v[m]; return p.min(0).round(4),p.max(0).round(4)
print('head verts',h.sum(), 'faces',sum(all(h[i] for i in q) for q in f))
m=h&(abs(v[:,0])<.004)
idx=np.where(m)[0]; idx=idx[np.argsort(-v[idx,2])]
print('midline front:'); 
for i in idx:
    if v[i,1]<-.06: print(i,v[i].round(4))
# open edges -> eye holes, mouth etc
from collections import Counter
c=Counter()
for q in f:
    for i in range(4): c[tuple(sorted((q[i],q[(i+1)%4])))]+=1
b=[e for e,n in c.items() if n==1]; print('open edges',len(b))
print('eye',a['eye'].min(0),a['eye'].max(0))
# front-most verts around the eye
s=h&(v[:,0]>.008)&(v[:,0]<.062)&(abs(v[:,2]-1.722)<.02)&(v[:,1]<-.08)
print('n eye region',s.sum())
# profile rays: silhouette width by height
for z in np.arange(1.60,1.86,.01):
    k=h&(abs(v[:,2]-z)<.006); p=v[k]
    if len(p): print(round(z,3),'x',p[:,0].max().round(4),'y',p[:,1].min().round(4),p[:,1].max().round(4))
