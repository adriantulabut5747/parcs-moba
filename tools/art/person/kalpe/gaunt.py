# ================================================================== gauntlets: a long leather glove, a guard over the knuckles, steel on the back of every finger
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
_FG=np.load('fingers.npz')
def gauntlet(s):
    S,E,H,D,f2,f3,f4,f5=armframe(s); side='L' if s>0 else 'R'; m=np.array([s,1,1]); ax=nrm((f3+f4)/2-H); L=np.linalg.norm((f3+f4)/2-H); sd=np.cross(ax,D)*s   # sd: towards the first finger
    if sd@(f2-f5)<0: sd=-sd
    # the glove runs well up under the arm guard, narrows to the wrist and opens over the heel of the hand
    pr=lambda u,v:np.interp(v,[0,.10,.35,.62,.80,1.],[.0135,.0120,.0085,.0062,.0052,.0040])+0*u
    fold=lambda u,v:.0016*np.sin(v*30+2.2*np.sin(u*TAU+1)+.8*np.sin(u*TAU*3))*ss(.35,.6,v)*ss(1.,.9,v)+.0016*np.exp(-((v-.045)/.022)**2)
    def wg(P):
        k=((np.asarray(P)-E)@(H-E))/((H-E)@(H-E)); q=ss(.955,1.03,k); return {'fore'+side:1-q,'hand'+side:q}
    armpart('cuff'+side,'glove',s,1,.70,1.045,9,16,0,360,pr,fold,den=1.2,thick=.005,hv=8,w=wg)
    armpart('gs'+side,'leather',s,1,.882,.930,4,16,0,360,lambda u,v:.0118+.0022*np.sin(v*PI),lambda u,v:.0010*(np.abs(v-.5)<.34),den=1.3,thick=.0045,hv=8,w='fore'+side)
    # over the back of the hand: one shaped plate that turns down at both sides, with a raised dome for each knuckle
    K=[J[f'l-finger-{k}-1']*m for k in (2,3,4,5)]; ks=[((k-H)@sd,(k-H)@ax) for k in K]; nu,nv=15,8; g=np.zeros((nv,nu,3)); nn_=np.zeros((nv,nu,3)); us=np.linspace(-1,1,nu); x0,x1=ks[3][0]-.016,ks[0][0]+.017; kx=np.array([k[0] for k in ks][::-1]); ky=np.array([k[1] for k in ks][::-1])
    for j,u in enumerate(us):
        xk=(x0+x1)/2+(x1-x0)/2*u; yk=np.interp(xk,kx,ky)+.006-.010*min(np.abs(xk-kx).min()/.013,1)**2
        for i,t in enumerate(np.linspace(0,1,nv)):
            w_=.66+.34*t**.8; x=(x0+x1)/2*(.55+.45*t)+(x1-x0)/2*u*w_; y=.022+(yk-.022)*t-.012*(1-t)*u*u*-1; bend=math.radians(46)*u*abs(u)**1.2; d=nrm(D*math.cos(bend)+sd*math.sin(bend)); c=H+ax*y+sd*x*(1-.18*u*u)-D*.012; h=BT.ray_cast(Vector(c+d*.075),Vector(-d),.12); q=np.array(h[0]) if h[0] is not None else c+d*.016; g[i,j]=q; nn_[i,j]=d
    g=smooth_grid(g,2); g=g+nn_*(.0042+.0022*(1-us**2))[None,:,None]
    def dome(P,amp):
        o=np.zeros(P.shape[:-1])
        for k,(kxx,kyy) in enumerate(ks): r=np.hypot((P-H)@sd-kxx,((P-H)@ax-kyy+.004)*.85); o=np.maximum(o,amp*np.clip(1-(r/.0155)**2,0,1)**.8)
        return o
    n2=nn_; lo=g+n2*dome(g,.0062)[...,None]; hg=resample(g,(nv-1)*9+1,(nu-1)*7+1); hn=nrm(resample(n2,(nv-1)*9+1,(nu-1)*7+1)); hi=hg+hn*(dome(hg,.0068)+.0011*np.exp(-((((hg-H)@ax-L*.52)/.0016)**2)))[...,None]
    def rim(G,n,th):
        a=np.concatenate([(G[0]-n[0]*th)[None],G,(G[-1]-n[-1]*th)[None]]); q=np.concatenate([n[:1],n,n[-1:]]); return np.concatenate([(a[:,0]-q[:,0]*th)[:,None],a,(a[:,-1]-q[:,-1]*th)[:,None]],1)
    p=grid_part('hand'+side+'p','plate',rim(lo,n2,.0052),rim(hi,hn,.0052),w='hand'+side,den=1.7); fix_out(p,D)
    # fingers
    th_i=J['l-finger-2-1']*m-J['l-finger-1-1']*m
    from sculpt_r import RAD
    for f in range(1,6):
        P=[J[f'l-finger-{f}-{j}']*m for j in (1,2,3,4)]; sg,Cu,Ce=_FG[f'c{f}']; up=D if f>1 else nrm(D*.35-nrm(th_i)*.95)
        for j in ((0,1) if f>1 else (1,2)):
            T=nrm(P[j+1]-P[j]); U=nrm(up-T*(T@up)); Ev=np.cross(T,U)*s; a0,a1=((.10,.93),(.06,.93),(.04,.62))[j if f>1 else j]; nv,nu=5,9; t=np.linspace(a0,a1,nv); A=np.radians(np.linspace(-84,84,nu)); q=(A/A[-1]); st=j+t; c=P[j]+(P[j+1]-P[j])*t[:,None]+U*np.interp(st,sg,Cu)[:,None]+Ev*np.interp(st,sg,Ce)[:,None]
            def R_(st,tt,q): 
                r=np.interp(st,*RAD[f])/1000; v=(tt-a0)/(a1-a0); return r[:,None]*(1+.07*np.exp(-(q/.5)**2))+.0020+.0013*v[:,None]**2+.0016*(1-v[:,None])**3
            # the far edge runs to a soft point over the next joint
            def grid(nv,nu):
                t=np.linspace(a0,a1,nv); A=np.radians(np.linspace(-84,84,nu)); q=A/A[-1]; tt=t[:,None]+(a1-a0)*(.13*(1-np.abs(q)**1.4)-.06)[None]*((t-a0)/(a1-a0))[:,None]**1.5; tt=tt+(a1-a0)*(.10*np.abs(q)**2)[None]*(1-(t-a0)/(a1-a0))[:,None]**2; st=j+t; c=P[j]+(P[j+1]-P[j])*t[:,None]+U*np.interp(st,sg,Cu)[:,None]+Ev*np.interp(st,sg,Ce)[:,None]; r=R_(st,t,q); G=c[:,None]+(P[j+1]-P[j])*(tt-t[:,None])[...,None]+U*(np.cos(A)*r)[...,None]+Ev*(np.sin(A)*r)[...,None]; return G,c
            G,c=grid(nv,nu); plate_from(f'fg{side}{f}{j+1}','plate',G,c,.0030,f'f{f}{j+1}{side}',den=1.9,hu=6,hv=8,bump=lambda u,v:.0013*np.exp(-np.abs(u-.5)/.05)*np.clip(1-(2*v-1)**6,0,1))
