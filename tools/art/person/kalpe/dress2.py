# ================================================================== arms
def armframe(s):
    m=np.array([s,1,1]); S,E,H=J['l-shoulder']*m,J['l-elbow']*m,J['l-hand']*m; f2,f5,f3,f4=[J[f'l-finger-{k}-1']*m for k in (2,5,3,4)]; d=np.cross(f2-H,f5-H)*s; return S,E,H,nrm(d),f2,f3,f4,f5
def armpart(name,mat,s,seg,t0,t1,nv,nu,a0,a1,off,bump=None,hu=6,hv=5,w=None,full=True,den=1.2,flare=0,thick=.004,tr=None,fwd=None,edge=1,**k):
    """a sleeve or a plate round the upper arm (seg 0) or the lower arm (seg 1); 0 degrees is the back of the arm"""
    S,E,H,D,*_=armframe(s); p,q=((S,E),(E,H))[seg]; ax=nrm(q-p); tt=np.linspace(t0,t1,nv); c=p+(q-p)*tt[:,None]; angs=np.radians(np.linspace(a0,a1,nu,endpoint=not full)); fw=D if fwd is None else fwd
    R=wrapon(tr or BT,c,ax,fw,angs,0,reach=.22); R=smooth_grid(R[...,None],3,full)[...,0]; tv=np.linspace(0,1,nv)[:,None]; u=np.linspace(0,1,nu,endpoint=not full)[None]
    fo=off if callable(off) else (lambda u,v:off+0*u*v); R=R+fo(u,tv)+flare*(1-tv)**2
    lo=ringpoints(c,ax,fw,angs,R); HV,HU=(nv-1)*hv+1,(nu*hu if full else (nu-1)*hu+1); hi=resample(lo,HV,HU,full); hc=p+(q-p)*np.linspace(t0,t1,HV)[:,None]; rad=nrm(hi-(hc[:,None]))
    if bump is not None: hi=hi+rad*bump(np.linspace(0,1,HU,endpoint=not full)[None],np.linspace(0,1,HV)[:,None])[...,None]
    if edge:  # the rims turn in to the arm
        k_=.6*thick; ri=np.zeros(HV); 
        lo2=lo.copy(); 
        def rim(G,cc,frac):
            n0=nrm(G[0]-cc[0]); n1=nrm(G[-1]-cc[-1]); a=np.concatenate([(G[0]-n0*thick)[None],G,(G[-1]-n1*thick)[None]]); 
            if not full:
                x0=nrm(a[:,0]-np.concatenate([cc[:1],cc,cc[-1:]])); x1=nrm(a[:,-1]-np.concatenate([cc[:1],cc,cc[-1:]])); a=np.concatenate([(a[:,0]-x0*thick)[:,None],a,(a[:,-1]-x1*thick)[:,None]],1)
            return a
        lo=rim(lo,c,0); hi=rim(hi,hc,0)
    side={1:'L',-1:'R'}[s]; ww=w or (lambda P:bw(P,['arm'+side,'fore'+side,'hand'+side],k=20))
    pt=grid_part(name,mat,lo,hi,wrap=full,w=ww,den=den,**k); nn=normals(pt.V,pt.F); cc=np.repeat(np.concatenate([c[:1],c,c[-1:]]) if edge else c,lo.shape[1],0)
    if (nn*(pt.V-cc)).sum()<0:
        for z in ('F','HF','uv','huv'): setattr(pt,z,getattr(pt,z)[:,::-1])
        pt.pc=pt.pc[:,::-1]; pt.hpc=pt.hpc[:,::-1]
    pt.frame=(p,q,fw); return pt
wrapb=lambda n,d,sl=.35:(lambda u,v:d*np.abs(((v*n+u*sl*(1 if True else 0)+.05*np.sin(u*TAU*2))%1))**.6)
# right arm: linen wound from above the elbow, an iron guard over it
eo=lambda a,b,o=.0050,f=.0045:(lambda u,v:o+f*(np.clip(1-v/.16,0,1)**2*a+np.clip(1-(1-v)/.16,0,1)**2*b)+0*u)
armpart('bandR0','linen',-1,0,.79,.955,4,14,0,360,eo(1,1),wrapb(4,.0022),den=1.2,thick=.006)
armpart('bandR','linen',-1,1,.03,.93,8,12,0,360,eo(1,1),wrapb(9,.0026),den=1.2,thick=.006)
ridge=lambda u,v:.0050*np.exp(-((u-.5)/.022)**2)*np.clip(1-(v*2-1)**8,0,1)
gof=lambda b,c,f:(lambda u,v:b+c*(1-(2*u-1)**2)+f*sm((.42-v)/.42)+.004*sm((v-.75)/.25))
armpart('guardR','plate',-1,1,.10,.815,7,11,-112,112,gof(.0115,.0085,.009),ridge,full=False,den=1.7,hu=8,hv=8,thick=.007)

armpart('koteL','mail',1,1,.0,.94,8,12,0,360,eo(1,1,.0068),None,den=1.2,thick=.006)
armpart('guardL','plate',1,1,.14,.835,7,11,-112,112,gof(.0125,.0085,.008),ridge,full=False,den=1.7,hu=8,hv=8,thick=.007)
armpart('elbowL','plate',1,1,-.15,.13,5,9,-76,76,lambda u,v:.0175+.0185*(1-(2*u-1)**2)*(1-(2*v-1)**2),lambda u,v:.004*np.exp(-((u-.5)/.03)**2),full=False,den=1.6,tr=TT,fwd=armframe(1)[3]*.35+np.array([.15,.95,.1]),hu=8,hv=8,thick=.007)

# ================================================================== the big shoulder guard on his left
def shoulder(s,rows,base,t0,step,ln,half,flare,fw):
    S,E,H,D,*_=armframe(s); ax=nrm(E-S); f0=np.array([fw[0]*s,fw[1],fw[2]]); fwd=nrm(f0-ax*(ax@f0)); out=[]
    for i in range(rows):
        nu,nv=13,4; a=np.radians(np.linspace(-half-2*i,half+2*i,nu)); v=np.linspace(0,1,nv)[:,None]; q=(a/np.radians(half))[None]; tt=t0+step*i+ln*v+.085*v*(1-np.abs(q)**1.5)-.05*(1-v)*np.abs(q)**2*(i==0); R=base+.0050*i+flare*v**1.6-.004*(i==0)*(1-v)**2; R=R*(1-.13*np.abs(q)**2.2)
        c=S+(E-S)*tt[...,None]; r=np.cross(ax,fwd); G=c+fwd*(np.cos(a)[None]*R)[...,None]+r*(np.sin(a)[None]*R)[...,None]; out.append((G,S+(E-S)*tt.mean(1)[:,None]))
    return out,S,ax,fwd
def sw_(s): S='L' if s>0 else 'R'; return lambda P:{'clav'+S:np.full(len(P),.30),'arm'+S:np.full(len(P),.70)}
sw=sw_(1)
def plate_from(name,mat,G,c,th_,w,den=1.6,hu=8,hv=10,bump=None):
    out=lambda G,c:nrm(G-c[:,None]) if c.ndim==2 else np.broadcast_to(c,G.shape)
    o=out(G,c); hi=resample(G,(G.shape[0]-1)*hv+1,(G.shape[1]-1)*hu+1); hc=np.stack([np.interp(np.linspace(0,1,hi.shape[0]),np.linspace(0,1,len(c)),c[:,k]) for k in range(3)],1) if c.ndim==2 else c; ho=out(hi,hc)
    if bump is not None: hi=hi+ho*bump(np.linspace(0,1,hi.shape[1])[None],np.linspace(0,1,hi.shape[0])[:,None])[...,None]
    def rim(G,o):
        a=np.concatenate([(G[0]-o[0]*th_)[None],G,(G[-1]-o[-1]*th_)[None]]); q=np.concatenate([o[:1],o,o[-1:]]); return np.concatenate([(a[:,0]-q[:,0]*th_)[:,None],a,(a[:,-1]-q[:,-1]*th_)[:,None]],1)
    lo=rim(G,o); hi=rim(hi,ho); p=grid_part(name,mat,lo,hi,w=w,den=den); nn=normals(p.V,p.F); oo=rim(o,o*0).reshape(-1,3)
    if (nn*oo).sum()<0:
        for z in ('F','HF','uv','huv'): setattr(p,z,getattr(p,z)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
    return p
exec(open('/tmp/work/k3/gaunt.py').read()); gauntlet(1); gauntlet(-1)
def pauldron(s,n,base,cap,t0,step,ln,half,flare,tip):
    """a domed cap over the shoulder and pointed plates under it, each folded along its middle and flaring at the tip"""
    S,E,H,D,*_=armframe(s); L_=np.linalg.norm(E-S); ax=nrm(E-S); f0=np.array([.66*s,-.10,.74]); fwd=nrm(f0-ax*(ax@f0)); r_=np.cross(ax,fwd); side='L' if s>0 else 'R'; out=[]
    def hit(tt,a):
        tg=np.linspace(-.62,1.2,46); ag=np.radians(np.linspace(-100,100,41)); R=wrapon(TT,S+(E-S)*tg[:,None],ax,fwd,ag,0,reach=.17,far=False,default=.05); R=smooth_grid(R[...,None],3)[...,0]
        from scipy.interpolate import RectBivariateSpline as RB
        return RB(tg,ag,R,kx=2,ky=2).ev(tt,a)
    for i in range(-1,n):
        nu,nv=(17,8) if i<0 else (17,6); h=half+8 if i<0 else half-3*i; q=np.linspace(-1,1,nu)[None]; a=np.radians(h)*q; v=np.linspace(0,1,nv)[:,None]; pt=np.clip(1-np.abs(q),0,1)**1.12
        if i<0: tt=cap+(t0+step*.95+ln*.25-cap)*v+tip*1.10*v**1.3*pt-.10*(1-v)*pt+.16*(1-v)*q**2; R=base+.004-.034*(1-v)**1.9+flare*.55*v**2.2*(.45+.55*pt)
        else: tt=t0+step*(i+.55)+ln*v+tip*(1+.10*i)*v**1.2*pt; R=base-.004+.0046*i+flare*v**1.7*(.40+.60*pt)
        R=R*(1-.12*np.abs(q)**2.2)-.0085*np.abs(q)**.9+.0045; A_=np.broadcast_to(a,R.shape); hh=hit(np.broadcast_to(tt,R.shape),A_)+(.013 if i<0 else .008+.002*i); R=.5*(R+hh+np.sqrt((R-hh)**2+.00006))
        c=S+(E-S)*tt[...,None]; G=c+fwd*(np.cos(a)*R)[...,None]+r_*(np.sin(a)*R)[...,None]; cc=S+(E-S)*tt.mean(1)[:,None]; out.append((G,cc)); nm='cap' if i<0 else str(i+1)
        plate_from(f'sode{side}{nm}','plate',G,cc,.0085,sw_(s),bump=lambda u,v:.0050*np.exp(-np.abs(u-.5)/.030)*np.clip(1-(1-v)**6,0,1),den=1.9,hu=8,hv=9)
    G=np.concatenate([g[2:-1] if k==0 else g[1:-1] for k,(g,_) in enumerate(out)]); g=G-nrm(G-(S+ax*((G-S)@ax)[...,None]))*.012; p=grid_part('sodeb'+side,'lining2',resample(g,7,11),w=sw_(s),den=.4); fix_out(p,-fwd)
    return S,E,ax,fwd,r_,out[0][0]
def crescentblade(S,E,ax,fwd,r_,G,s,Ro=.043,turn=0.):
    """the moon in steel, standing on the shoulder with its horns up"""
    m=G[4,G.shape[1]//2]; n=nrm(fwd+ax*.10); u=nrm(ax-n*(ax@n)); w=np.cross(n,u); u,w=u*math.cos(turn)+w*math.sin(turn),w*math.cos(turn)-u*math.sin(turn); off,Ri=.36*Ro,.80*Ro; cm=math.acos((Ro*Ro+off*off-Ri*Ri)/(2*Ro*off)); tm=PI-cm
    def mk(nth,fine):
        th=np.linspace(-1,1,nth); th=np.sign(th)*np.abs(th)**.92*tm*.995; d=np.cos(th)[:,None]*u+np.sin(th)[:,None]*w; uo=-np.cos(th)*off; rho=uo+np.sqrt(np.maximum(uo**2-off**2+Ri**2,0)); wd=np.maximum(Ro-rho,.0004); mid=(Ro+rho)/2; ht=.0065*np.minimum(1,wd/.012); lift=.0040+.010*(np.abs(th)/tm)**3.0; P=[]
        for x,h in ((1,0),(.55,.62),(0,1.),(-.55,.62),(-1,0),(-.4,-.55),(.4,-.55)): P.append(m+d*(mid+x*wd/2)[:,None]+n*(lift+h*ht)[:,None])
        return np.stack(P,1)
    lo=mk(27,0); p=grid_part('moonL' if s>0 else 'moonR','moon',lo,None,wrap=True,w=sw_(s),den=2.4); cc=lo.mean(1); nn=normals(p.V,p.F)
    if (nn*(p.V-np.repeat(cc,lo.shape[1],0))).sum()<0:
        for z in ('F','HF','uv','huv'): setattr(p,z,getattr(p,z)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
_q=pauldron(1,3,.080,-.27,.00,.200,.17,78,.054,.36); crescentblade(*_q,1)
pauldron(-1,2,.074,-.24,.00,.185,.15,74,.040,.30)
# ================================================================== hip plates
def hip(s):
    for i in range(4):
        nu,nv=8,3; z=np.linspace(1.045-.066*i,1.045-.066*i-.082,nv); a=np.radians(np.linspace(62-1.5*i,116+1.5*i,nu))*s; base=joined((TL['side'+('L' if s>0 else 'R')].reshape(-1,3),grid_faces(*TL['side'+('L' if s>0 else 'R')].shape[:2])),(pv,pf)); 
        if i==0: hip.t=bvh(*base)
        R=wrapon(hip.t,np.stack([0*z,.012+0*z,z],1),(0,0,1),(0,-1,0),a,0,reach=.5,default=.2); R=np.maximum(R.max(),.0)*0+smooth_grid(R[...,None],12)[...,0]; R=R*.5+R.mean(1,keepdims=True)*.5+.016+.010*np.linspace(0,1,nv)[:,None]+.002*i
        c=np.stack([0*z,.012+0*z,z],1); G=ringpoints(c,(0,0,1),(0,-1,0),a,R); side='L' if s>0 else 'R'; k=i/3
        plate_from(f'hip{side}{i}','lamel',G,c,.0045,(lambda P,k=k,side=side:{'hips':np.full(len(P),1-.62*k),'leg'+side:np.full(len(P),.62*k)}),bump=lambda u,v:.0014*np.abs(np.sin(u*PI*8))**.5,den=1.5)
# ================================================================== legs: wound cloth, iron shins, split-toe boots
def leg(s):
    side='L' if s>0 else 'R'; m=np.array([s,1,1]); K,A=J['l-knee']*m,J['l-ankle']*m; ax=nrm(A-K); fw=np.array([.12*s,-1,0]); wl=lambda P:bw(P,['shin'+side,'foot'+side],k=16)
    def ring(name,mat,z0,z1,nv,nu,a0,a1,off,bump,full,th_=.004,den=1.2,flare=None):
        t=(K[2]-np.linspace(z0,z1,nv))/(K[2]-A[2]); c=K+(A-K)*t[:,None]; a=np.radians(np.linspace(a0,a1,nu,endpoint=not full)); R=smooth_grid(wrapon(BT,c,ax,fw,a,0,reach=.2)[...,None],3,full)[...,0]; u=np.linspace(0,1,nu,endpoint=not full)[None]; v=np.linspace(0,1,nv)[:,None]; R=R+off(u,v); G=ringpoints(c,ax,fw,a,R)
        if full:
            hi=resample(G,(nv-1)*7+1,nu*6,True); hc=np.stack([np.interp(np.linspace(0,1,len(hi)),np.linspace(0,1,nv),c[:,k]) for k in range(3)],1); hi=hi+nrm(hi-hc[:,None])*bump(np.linspace(0,1,nu*6,endpoint=False)[None],np.linspace(0,1,len(hi))[:,None])[...,None]
            p=grid_part(name,mat,G,hi,wrap=True,w=wl,den=den); nn=normals(p.V,p.F)
            if (nn*(p.V-np.repeat(c,nu,0))).sum()<0:
                for z in ('F','HF','uv','huv'): setattr(p,z,getattr(p,z)[:,::-1])
                p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
            return p
        return plate_from(name,mat,G,c,th_,wl,den=den,bump=bump)
    ring('wrap'+side,'linen2',.455,.105,9,14,0,360,lambda u,v:.006+0*u*v,lambda u,v:.0034*np.abs((v*9+u*.8+.05*np.sin(u*TAU*2))%1)**.6,True)
    sh=lambda u,v:.012+.012*(1-(2*u-1)**2)+.016*sm((.22-v)/.22)+.007*sm((v-.80)/.20)
    ring('shin'+side,'plate',.430,.118,8,11,-92,92,sh,lambda u,v:.0060*np.exp(-((u-.5)/.024)**2),False,den=1.6,th_=.007)
    for i,z in enumerate((.355,.200)): ring(f'ss{side}{i}','leather',z+.012,z-.012,3,18,0,360,lambda u,v:.012+.0215*np.clip(np.cos(u*TAU)*1.3+.35,0,1),lambda u,v:.001*(np.abs(v-.5)<.36),True,den=1.1)
    # the boot: rings that turn from round the ankle to across the toes
    an,f1,f2=J['l-ankle']*m,J['l-foot-1']*m,J['l-foot-2']*m; fd=nrm((f2-an)*[1,1,0]); up=np.array([0,0,1.]); sd=np.cross(fd,up); nu=16; angs=np.linspace(0,TAU,nu,endpoint=False); rs=[]; cs=[]
    st=[]   # centre, axis (along the foot)
    piv=an+fd*.050+up*.050
    for ph in (0,22,45,66,90): r=math.radians(ph); axx=-up*math.cos(r)+fd*math.sin(r); back=-(fd*math.cos(r)+up*math.sin(r)); st.append((piv+back*(.050+.004*(ph/90)),axx,back))
    for d in (.085,.125,.160,.190,.215): st.append((np.array([*(an+fd*d)[:2],.036-.012*(d-.085)/.13]),fd,-up))
    G=[]
    for c,axx,back in st:
        R=wrapon(BT,[c],axx,back,angs,0,reach=.16,default=.03)[0]; R=blur1(R,3,True); G.append(ringpoints(np.array([c]),axx,back,angs,(R+.0085)[None])[0])
    G=np.array(G); G[:,:,2]=np.maximum(G[:,:,2],.010); G=smooth_grid(G,1,True,w=.35)
    # above the ankle the shaft goes up under the wraps
    topr=[]; 
    for z in (.175,.140): c=np.array([*(an+(K-an)*((z-an[2])/(K[2]-an[2])))[:2],z]); R=wrapon(BT,[c],-up,-fd,angs,0,reach=.16)[0]; topr.append(ringpoints(np.array([c]),-up,-fd,angs,(blur1(R,2,True)+.0085)[None])[0])
    tip=st[-1][0]+fd*.036; end=G[-1]; c1=end.mean(0); G=np.concatenate([np.array(topr),G,[(c1+(end-c1)*[.80,.80,.78]+fd*.022)],[c1+(end-c1)*.40+fd*.031],[c1+(end-c1)*.02+fd*.033]]); G[:,:,2]=np.maximum(G[:,:,2],.010)
    hi=resample(G,(len(G)-1)*6+1,nu*6,True); hc=hi.mean(1,keepdims=True); 
    # the split beside the big toe, creases over the instep
    q=(hi-an); l=q@fd; x=(q@sd)*(1); big=-s; g=np.exp(-((x-big*.012*1)/.0042)**2)*ss(.150,.175,l)*(hi[...,2]>.012); hi=hi-nrm(hi-hc)*(.0075*g)[...,None]; cr=.0022*np.sin(l*150+x*18+np.sin(x*60))*ss(.03,.07,l)*ss(.16,.11,l)*(hi[...,2]>.04); hi=hi+up*cr[...,None]
    p=grid_part('boot'+side,'boot',G,hi,wrap=True,w=lambda P:bw(P,['shin'+side,'foot'+side,'toe'+side],k=24),den=1.2); nn=normals(p.V,p.F)
    if (nn*(p.V-np.repeat(G.mean(1),nu,0))).sum()<0:
        for z in ('F','HF','uv','huv'): setattr(p,z,getattr(p,z)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
    # the sole: the outline of the boot from above, pressed flat
    P=hi.reshape(-1,3); P=P[P[:,2]<.075]; c=np.array([*(an+fd*.085)[:2],0]); a=np.linspace(0,TAU,22,endpoint=False); rel=P-c; an_=np.arctan2(rel@sd,rel@fd); L=np.hypot(rel@sd,rel@fd); R=np.array([L[np.abs((an_-t+PI)%TAU-PI)<.20].max() for t in a]); R=blur1(R,1,True); o=c+(np.cos(a)*R)[:,None]*fd+(np.sin(a)*R)[:,None]*sd
    lo=np.array([c+(o-c)*k_+up*z for k_,z in ((.94,.024),(1.035,.021),(1.045,.012),(1.03,.001),(.94,0),(.60,.0005),(.04,.0005))]); p=grid_part('sole'+side,'sole',lo,wrap=True,w=lambda P:bw(P,['foot'+side,'toe'+side],k=24),den=.9); fix_out(p,None,np.array([c]))
leg(1); leg(-1)
# ================================================================== the straw hat, on his head, tipped back a little
HR=.218; HTILT=math.radians(dict(A=6,B=9,C=5)[VAR]); HPROF=np.array([[.02,.126],[.10,.121],[.30,.101],[.52,.065],[.76,.028],[.95,.004],[1.,-.004]])
def hatcone(P,o=0.):
    """how far above the inside of the hat a point is (more than 0: it would show through)"""
    q=np.asarray(P,float)-HATC; h=q@HATN; r=np.linalg.norm(q-h[...,None]*HATN,axis=-1)/HR; return h-(np.interp(r,HPROF[:,0],HPROF[:,1])-.010+o),r
HATC=np.array([0,-.020,dict(A=1.757,B=1.752,C=1.760)[VAR]]); HATN=np.array([0,math.sin(HTILT),math.cos(HTILT)])
def hat():
    n,c,R=HATN,HATC,HR; u=np.array([1.,0,0]); v=np.cross(n,u); prof=HPROF; nu=40; a=np.linspace(0,TAU,nu,endpoint=False)
    from scipy.interpolate import PchipInterpolator as PI_
    fine=np.stack([PI_(np.linspace(0,1,7),prof[:,k])(np.linspace(0,1,80)) for k in (0,1)],1); ah=np.linspace(0,TAU,nu*8,endpoint=False)
    # an old sword cut takes a bite out of the brim over his right eye; the brim waves a little
    cut=lambda a:np.clip(1-np.abs(np.angle(np.exp(1j*(a-CUTA))))/.115,0,1)
    def mk(pr,a,o=0):
        r=pr[:,0][:,None]; k=1.; w=.0045*(np.sin(3*a+.6)+.6*np.sin(5*a+2))[None]*r**3-.010*np.cos(2*(a+PI/2))[None]*r**3*0
        return c+(r*R*k)[...,None]*(np.cos(a)[None,:,None]*u+np.sin(a)[None,:,None]*v)+(pr[:,1][:,None]+o+w)[...,None]*n
    H=mk(fine,ah); rib=np.exp(-((((ah/TAU*10)%1)-.5)/.045)**2)[None]*ss(.12,.22,fine[:,0])[:,None]; ring=np.abs(np.sin(fine[:,0]*PI*11))**.6; wob=.0030*rib+.0022*ring[:,None]; H=H+n*wob[...,None]; bone('hat','head',c-n*.01,c+n*.14)
    def flat(p,rr):
        for q,X in (('uv',(p.V,p.F)),('huv',(p.HV,p.HF))): P=X[0][X[1]]-c; lay=np.stack([P@u,P@v],-1); setattr(p,q,lay*1.10)
        p.pc=np.concatenate([p.uv/1.1/R,0*p.uv[...,:1]],-1); p.hpc=np.concatenate([p.huv/1.1/R,0*p.huv[...,:1]],-1); p.round=1; p.size=(R,R)
    p=grid_part('hat','straw',mk(prof,a),H,wrap=True,w='hat',den=.85); flat(p,1); fix_out(p,n); pin=prof[1:].copy(); q=grid_part('hatin','strawin',mk(pin,a,-.008),mk(fine[10:],ah,-.008),wrap=True,w='hat',den=.40); flat(q,1); fix_out(q,-n)
    rim=mk(np.array([[1.,-.008]]),a)[0]; rope('hatrim','goldrim',rim,.0062,'hat',True,n=6,den=.7)
    tip=np.array([[.001,.146],[.022,.143],[.040,.136],[.080,.128],[.150,.119],[.200,.113],[.195,.105]]); p=grid_part('hattip','gold',mk(tip,np.linspace(0,TAU,16,endpoint=False)),wrap=True,w='hat',den=1.8); flat(p,1); fix_out(p,n)
    # a little moon and a tassel on a cord, swinging from the brim by his left cheek
    e=mk(np.array([[.93,.0]]),np.array([math.radians(-12)]))[0,0]; P=smooth_path([e,e-[0,0,.03],e-[0,0,.062]],5); bone('sp_charm_0','hat',e,e-[0,0,.065]); bone('sp_charm_1','sp_charm_0',e-[0,0,.065],e-[0,0,.150]); rope('charmc','cord',P,.0030,'sp_charm_0',n=5,den=.8)
    m=e-[0,0,.078]; disc('charm','gold',m,[.35,-1,0],.0165,.0040,'sp_charm_1',nu=16,den=1.6,rings=(0,.6,1.,.9),hts=(1,1,.6,-.6))
    z=np.array([.018,.024,.032,.040,.062,.082,.0852,.0842]); r=np.array([.003,.0085,.0065,.0078,.0100,.0106,.0074,.0004]); q=np.linspace(0,TAU,14,endpoint=False); fl=1+np.array([0,0,0,.05,.09,.12,.12,0])[:,None]*(-1.)**np.arange(14)[None]; lo=m[None,None]+np.stack([np.cos(q)[None]*r[:,None]*fl,np.sin(q)[None]*r[:,None]*fl,np.broadcast_to(-z[:,None],(8,14))],-1); p=grid_part('charmt','tassel',lo,wrap=True,w='sp_charm_1',den=1.0); fix_out(p,None,np.array([[e[0],e[1],0]]))
    return c,n,R
CUTA=math.radians(-118)
HATD=hat()
# ================================================================== the sword and its sheath
KAT={}
def sword():
    S,E,H,D,f2,f3,f4,f5=armframe(-1); pal=-D; k=nrm(f2-f5); c=(f2+f3+f4+f5)/4; fing=nrm((f3+f4)/2-H); k=nrm(k-D*(k@D)); c=c+pal*.030+fing*.012; edge=nrm(np.cross(k,D)); edge=edge*np.sign(edge@fing); bone('weapR','handR',c,c+k*.5); KAT.update(c=c,k=k,edge=edge,flat=np.cross(k,edge))
    fl=np.cross(k,edge); Ln=.82; nv=13; t=np.linspace(0,1,nv); 
    def cur(t): return c+k[None]*(.085+Ln*t)[:,None]-edge[None]*(.055*t**2-.012*t)[:,None]
    def sec(t,tt,wd):   # spine, ridge, edge, ridge
        P=cur(t); W_=wd(t); T=tt*(1-.35*t); return np.stack([P-edge*(W_*.42)[:,None]+fl*(T*.55)[:,None],P-edge*(W_*.10)[:,None]+fl*T[:,None],P+edge*(W_*.58)[:,None],P-edge*(W_*.10)[:,None]-fl*T[:,None],P-edge*(W_*.42)[:,None]-fl*(T*.55)[:,None]],1)
    wd=lambda t:(.056-.013*t)*np.where(t>.90,np.sqrt(np.clip((1.0-t)/.10,0,1))*.92+.0,1); lo=sec(np.array([0,.1,.25,.4,.55,.7,.82,.90,.945,.98,1.]),.0052,wd); th_=np.linspace(0,1,81); hi=sec(th_,.0052,wd); p=grid_part('blade','steel',lo,hi,w='weapR',den=1.5); nn=normals(p.V,p.F)
    # one flat side and its twin share a picture: fold the layout at the edge
    for q in ('uv','huv'): X=getattr(p,q); pc=p.pc if q=='uv' else p.hpc
    fix_out(p,fl); 
    prof=lambda z,r,e=1.35,n=10:np.stack([c+k*zz+(np.cos(a)*rr*e)*edge+(np.sin(a)*rr)*fl for zz,rr in zip(z,r) for a in np.linspace(0,TAU,n,endpoint=False)]).reshape(len(z),n,3)
    z=np.array([-.150,-.149,-.13,-.07,0,.05,.066]); r=np.array([.001,.0135,.0145,.0132,.0128,.0138,.0142]); p=grid_part('grip','grip',prof(z,r),resample(prof(z,r),49,60,True),wrap=True,w='weapR',den=1.7); fix_axis(p,c,k)
    p=grid_part('pommel','gold',prof(np.array([-.1575,-.160,-.150,-.138,-.136]),np.array([.001,.0125,.0165,.0165,.0145])),wrap=True,w='weapR',den=1.6); fix_axis(p,c,k)
    q_=disc('pomcap','gold',c+k*(-.1604),-k,.0122,.0016,'weapR',up=edge,rings=(0,.55,.86,1.,.98),hts=(1,1,.85,.35,-.8),nu=18,den=2.6)   # a little moon let into the end of the handle
    for X_ in ((q_.V,) if q_.V is q_.HV else (q_.V,q_.HV)): d_=(X_-c)@edge; X_+=.32*d_[:,None]*edge
    p=grid_part('collar','gold',prof(np.array([.066,.067,.095,.096]),np.array([.012,.0150,.0140,.007]),1.6),wrap=True,w='weapR',den=1.6); fix_axis(p,c,k)
    disc('guardk','goldg',c+k*.072,k,.045,.0045,'weapR',up=edge,rings=(0,.45,.80,.97,1.,.97),hts=(1,.7,.8,1,.5,-.6),nu=20,den=2.0); disc('guardk2','goldg',c+k*.066,-k,.0445,.001,'weapR',up=edge,rings=(0,.5,1.),hts=(1,1,1),nu=20,den=1.2)
def fix_axis(p,c,k):
    nn=normals(p.V,p.F); r=p.V-c; r=r-(r@k)[:,None]*k
    if (nn*r).sum()<0:
        for z in ('F','HF','uv','huv'): setattr(p,z,getattr(p,z)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
sword()
def sheath():
    a=np.array([.150,-.175,1.150]); b=np.array([.262,.640,.835]); d=nrm(b-a); L=np.linalg.norm(b-a); side=nrm(np.cross(d,[0,0,1])); up=np.cross(side,d); bone('sp_sc_0','hips',[.20,.05,1.06],b); w='sp_sc_0'
    ctr=lambda t:a+d*(L*t)-up*(.05*(t-.15)**2)
    def G(z,r,e=1.5,n=12): 
        an=np.linspace(0,TAU,n,endpoint=False); return np.array([ctr(t)+np.outer(np.cos(an)*q*e,up)+np.outer(np.sin(an)*q,side) for t,q in zip(z,r)])
    z=np.array([0,.001,.15,.35,.55,.75,.90,.97]); r=np.array([.010,.0155,.0155,.0150,.0145,.014,.0135,.0130]); p=grid_part('sheath','lacquer',G(z,r),resample(G(z,r),71,60,True),wrap=True,w=w,den=1.2); fix_axis2(p,ctr,z,12)
    for nme,z,r in (('shmouth',[-.004,-.003,.030,.034],[.010,.0175,.0172,.0150]),('shend',[.935,.938,.985,1.0,1.004],[.0130,.0162,.0160,.0120,.001]),('shring',[.255,.257,.285,.287],[.0140,.0178,.0178,.0140])):
        z=np.array(z); p=grid_part(nme,'gold',G(z,r),wrap=True,w=w,den=1.6); fix_axis2(p,ctr,z,12)
    # cord wound round the sheath
    t=np.linspace(0,1,34); q=.20+.10*t; an=t*TAU*4.5; P=np.array([ctr(x)+up*math.cos(y)*.0265+side*math.sin(y)*.0185 for x,y in zip(q,an)]); rope('sheathcord','redcord',P,.0042,w,n=5,den=.8)
def fix_axis2(p,ctr,z,n):
    nn=normals(p.V,p.F); c=np.repeat(np.array([ctr(t) for t in z]),n,0)
    if (nn*(p.V-c)).sum()<0:
        for q in ('F','HF','uv','huv'): setattr(p,q,getattr(p,q)[:,::-1])
        p.pc=p.pc[:,::-1]; p.hpc=p.hpc[:,::-1]
sheath()
exec(open('dress3.py').read())
if __name__=='__main__' and 'nolook' not in sys.argv:
    COL=dict(plate=(.05,.06,.10),scarf=(.05,.16,.45),scarft=(.05,.16,.45),scarft_in=(.03,.10,.3),face=(.55,.36,.26),hand=(.5,.33,.24),armskin=(.55,.36,.26),mail2=(.1,.1,.11),eye=(.7,.7,.7),lash=(.01,.01,.01),haircap=(.04,.025,.018),apron=(.05,.06,.10),navy=(.045,.07,.15),pants=(.05,.05,.06),mask=(.02,.02,.025),coat=(.045,.07,.15),coat_in=(.2,.03,.03),sash=(.55,.03,.03),sash_in=(.4,.03,.03),obi=(.25,.05,.05),leather=(.12,.06,.03),gold=(.75,.5,.15),goldg=(.75,.5,.15),goldrim=(.7,.45,.15),cord=(.6,.5,.3),redcord=(.5,.03,.03),tassel=(.6,.1,.05),lapel=(.03,.04,.09),lining=(.6,.55,.45),linen=(.5,.45,.36),linen2=(.12,.12,.13),iron=(.12,.13,.15),lamel=(.04,.06,.14),crest=(.10,.11,.14),mail=(.08,.08,.09),boot=(.03,.03,.035),sole=(.06,.04,.03),straw=(.55,.38,.15),strawin=(.4,.28,.12),steel=(.6,.65,.7),grip=(.03,.03,.05),lacquer=(.02,.03,.08),lining2=(.05,.03,.02))
    s,c=scene()
    fine='lo' not in sys.argv
    for h in HAIR: o=mesh('h',h['v'],h['f']); o.data.materials.append(clay((.05,.03,.02),.45))
    for p in PARTS: o=mesh(p.name,p.HV if fine else p.V,p.HF if fine else p.F); o.data.materials.append(clay(COL.get(p.mat,(.8,0,.8)),.35 if p.mat in('iron','gold','steel','goldg','lacquer') else .7))
    print('parts',len(PARTS),'faces lo',sum(len(p.F)*2 for p in PARTS),'hi',sum(len(p.HF)*2 for p in PARTS)); 
    from collections import Counter; cc=Counter()
    for p in PARTS: cc[p.name.rstrip('0123456789LR')]+=len(p.F)*2
    print(cc.most_common(40))
    v=dict(front=[((0,-1.5,1.42),(0,0,1.38)),((-.55,-1.4,1.5),(0,0,1.38)),((.85,-1.2,1.55),(.08,0,1.40))],head=[((0,-1.15,1.76),(0,-.02,1.74)),((-.75,-.85,1.78),(0,-.02,1.74)),((.95,.62,1.80),(0,.04,1.72))],full=[((0,-6,1.2),(0,0,.93)),((-4,-4.4,1.4),(0,0,.93)),((2.6,5.2,1.5),(0,0,.93))],up=[((0,-2.8,1.45),(0,0,1.36)),((2.0,-2.0,1.5),(0,0,1.36)),((-2.0,-1.9,1.5),(0,0,1.36))],leg=[((0,-3,.6),(0,0,.45)),((2.2,-2.0,.6),(0,0,.45)),((-1.6,2.6,.7),(0,0,.45))])
    for q in sys.argv[1].split(','): sheet(c,v[q],f'k_{q}.jpg',(620,900) if q=='full' else (620,700))
