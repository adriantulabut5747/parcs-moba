import sys, numpy as np, os
D='/home/claude/makehumancommunity/makehuman/makehuman/data/'
V=[];F=[];G=[];VT=[];FT=[];g=''
for l in open(D+'3dobjs/base.obj'):
    s=l.split()
    if not s: continue
    if s[0]=='v': V.append([float(x) for x in s[1:4]])
    elif s[0]=='vt': VT.append([float(x) for x in s[1:3]])
    elif s[0]=='g': g=s[1]
    elif s[0]=='f':
        a=[x.split('/') for x in s[1:]]
        F.append([int(x[0])-1 for x in a]); FT.append([int(x[1])-1 for x in a]); G.append(g)
V=np.array(V);VT=np.array(VT)
def T(n):
    o=np.zeros_like(V)
    for l in open(D+'targets/'+n+'.target'):
        s=l.split()
        if len(s)==4 and s[0][0]!='#': o[int(s[0])]=[float(x) for x in s[1:]]
    return o
if __name__=='__main__':
    from collections import Counter
    print(Counter(len(f) for f in F), V.shape, VT.shape)
    b=sorted({i for f,g in zip(F,G) if g=='body' for i in f}); print('body verts',len(b),max(b))
    for n in ['l-eye','r-eye','l-shoulder','l-elbow','l-hand','l-upper-leg','l-knee','l-ankle','neck','head','spine-1','spine-2','spine-3','spine-4','pelvis']:
        i=sorted({i for f,g in zip(F,G) if g=='joint-'+n for i in f}); print(n, V[i].mean(0).round(3) if i else None)
