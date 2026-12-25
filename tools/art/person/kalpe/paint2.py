import os; VAR=os.environ.get('VAR','A'); HRC=dict(A=['04050c','0c1120','1e2c4c','5a80bc'],B=['040408','0a0b14','181e30','42506e'],C=['4e5a76','8f9dbb','cfd9ea','f7faff'])[VAR]
# skin, eyes, lashes, hands, hair. Runs inside paint.py
SK,SKR,SKD,SKH=hx('d6a27e'),hx('c97a5c'),hx('8a4a36'),hx('eec3a0')
HAIRD,HAIRM,HAIRL=hx('17100f'),hx('38231c'),hx('7d5238')
def skin(q,P):
    """flesh: many thin tints over each other"""
    n=fbm(P,28,4,.55,3)-.5; f=fbm(P,190,3,.6,4)-.5; c=SK[None]*np.ones((q.n,1),np.float32); c=c*(1+.10*n+.05*f)[:,None]; c=mix(c,SKR[None],np.clip(.10+.35*n,0,.3)); a=np.clip(q.ao*1.18,0,1)
    c=mix(c*np.array([.52,.34,.30],np.float32),c,a**.75); c=mix(c,SKH[None],.30*np.clip(q.fold,0,1)*a); c=mix(c,c*np.array([.80,.66,.60],np.float32),np.clip(-q.fold,0,1)*.55); d1,d2,i=cells(P,900,5); h=.00004*ss(0,.4,d2-d1); return c*(.93+.11*q.up)[:,None],.50+.10*n,h,a
def seg(x,z,pts):
    """distance to a bent line, how far along it (0..1), and which side"""
    pts=np.asarray(pts,np.float32); L_=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(pts,axis=0).T))]); best=np.full(len(x),1e9,np.float32); tt=np.zeros(len(x),np.float32); sd=np.zeros(len(x),np.float32)
    for k in range(len(pts)-1):
        a,b=pts[k],pts[k+1]; d=b-a; l2=(d*d).sum(); u=np.clip(((x-a[0])*d[0]+(z-a[1])*d[1])/l2,0,1); e=np.hypot(x-a[0]-u*d[0],z-a[1]-u*d[1]); m=e<best; best=np.where(m,e,best); tt=np.where(m,(L_[k]+u*(L_[k+1]-L_[k]))/L_[-1],tt); sd=np.where(m,np.sign((z-a[1])*d[0]-(x-a[0])*d[1])*np.sign(d[0]+1e-9),sd)
    return best,tt,sd
def curve(p,n=24):
    from scipy.interpolate import CubicSpline as CS
    p=np.asarray(p,float); k=np.linspace(0,1,len(p)); return CS(k,p)(np.linspace(0,1,n))
g2=lambda x,z,cx,cz,sx,sz: np.exp(-((x-cx)/sx)**2-((z-cz)/sz)**2)
@mat('face')
def _(q):
    P=q.Pl; x,y,z=P[:,0]*100,P[:,1]*100,P[:,2]*100; ax=np.abs(x); sg=np.sign(x); front=ss(-6,-11,y); c,r,h,a=skin(q,P)
    # ---- broad tones: warm middle, cooler jaw, carved cheeks
    red=.55*g2(ax,z,4.3,169.6,1.9,1.5)+.50*g2(x,z,0,168.8,1.3,1.1)+.22*g2(ax,z,3.2,175.9,2.2,1.0); ear=ss(6.6,7.3,ax)*ss(-9,-6,y)*(z>167)*(z<175); c=mix(c,hx('cc7656')[None]*(.65+.35*a)[:,None],np.clip(red*.42*front+.40*ear,0,.6))
    beard=ss(168.2,166.2,z)*ss(159.5,161.5,z)*ss(-3,-8,y); beard=beard*(1-.85*g2(x,z,0,165.0,2.5,1.0)); beard=np.maximum(beard*.7,ss(5.6,6.6,ax)*ss(171,167,z)*.5*(z>160)*ss(-1,-5,y)); pore=fbm(P,620,2,.5,8); c=mix(c,c*np.array([.80,.78,.80],np.float32),np.clip(beard*(.45+.75*(pore-.5)*1.4),0,.6))
    cheek=np.exp(-((z-(168.2-.55*(6.2-ax)))/1.1)**2)*ss(3.4,5.4,ax)*ss(7.6,6.4,ax); temple=ss(5.2,7,ax)*ss(173,176,z); jaw=ss(161.9,160.2,z)*ss(-15.5,-13,y+0*z); under=ss(161.4,159.6,z)
    sh=np.clip(.30*cheek+.24*temple+.55*under+.30*g2(ax,z,1.45,171.6,.55,2.2)+.34*g2(x,z,0,163.25,1.5,.30)+.18*g2(ax,z,1.3,167.7,.5,.4),0,.75)*front; c=c*mix(np.ones((1,3),np.float32),np.array([[.56,.40,.36]],np.float32),sh)
    hl=np.clip(.55*np.exp(-(x/.36)**2)*ss(169.0,170.2,z)*ss(174.6,173.2,z)+.75*g2(x,z,0,168.95,.42,.34)+.34*g2(ax,z,4.35,171.35,1.15,.40)+.24*g2(x,z,0,177.2,3,1.4)+.30*g2(x,z,0,161.8,.9,.5)+.30*g2(ax,z,.42,166.62,.16,.22),0,1); c=mix(c,hx('f8d6b6')[None],hl*.46*a)
    # ---- mouth
    ml=165.12+.10*np.cos(ax*1.9)*ss(1.6,0,ax)-.10*ss(1.2,2.4,ax); hw=2.42; uL=np.clip(1-(ax/hw)**2.0,0,1); up=ml+(.92*uL**.85-.17*np.exp(-(ax/.26)**2)); lo=ml-(1.16*np.clip(1-(ax/2.05)**2.2,0,1)**.8); lip=np.where(z>ml,ss(.16,-.14,z-up),ss(-.20,.14,z-lo))*ss(hw+.05,hw-.12,ax)*(y<-14.2); lc=mix(hx('ab6450')[None],hx('c88a72')[None],np.where(z>ml,.10,.62)*np.ones(q.n)+.0); lc=mix(lc,hx('e9ad9c')[None],.85*g2(ax,z,.55,164.35,.7,.26)); lc=lc*(.92+.16*(fbm(np.stack([P[:,0]*5,P[:,2]*.6,0*x],1),130,3,.6,6)-.2))[:,None]*(.55+.45*a)[:,None]; c=mix(c,lc,lip*.78); r=r-.11*lip; inn=(y>-15.8)&(np.abs(z-165.1)<2.2)&(ax<3)&(z>163); ln=band(z-ml,.085,.07)*ss(hw+.22,hw-.3,ax)*front; c=mix(c,hx('6a2f28')[None],ln*(.40+.30*ss(.9,2.2,ax))); c=mix(c,hx('5a2620')[None],.18*g2(ax,z,2.48,164.98,.20,.15)*front); c=mix(c,hx('4a1a16')[None],1.*(q.isl>=6)*(a<.4))
    # ---- nostrils and the wing of the nose
    c=mix(c,hx('4a211a')[None],np.clip(1.1*ss(.52,.22,a)*g2(ax,z,.75,167.6,.8,.7),0,.85)); pass
    # ---- eyes: socket, crease, liner, water line
    for s in (1,-1):
        X,U,L_=D['LID'][s]; ok=~np.isnan(U); X,U,L_=X[ok]*100,U[ok]*100,L_[ok]*100; ec=D['EC'][s]*100; dx=(x-ec[0]); m=(sg==s)*(y<-9); o=dx*s; u=ec[2]+np.interp(dx,X,gaussian_filter(U,1.2)); l=ec[2]+np.interp(dx,X,gaussian_filter(L_,1.2)); ins=ss(-1.55,-1.15,o)*ss(1.72,1.30,o)
        c=c*mix(np.ones((1,3),np.float32),np.array([[.60,.41,.36]],np.float32),np.clip((.60*g2(o,z,.1,ec[2]+.62,1.9,.50)+.40*g2(o,z,-1.35,ec[2]+.35,.55,.75)+.32*g2(o,z,.1,ec[2]-1.20,1.5,.34)+.25*g2(o,z,1.75,ec[2]-.15,.5,.4))*m,0,.85))
        cr,_,_=seg(o,z,curve([(-1.30,ec[2]+.02),(-.70,ec[2]+.48),(.20,ec[2]+.70),(1.10,ec[2]+.52),(1.75,ec[2]+.12)])); c=mix(c,hx('5b2c22')[None],band(cr,.045,.05)*.62*m); c=mix(c,SKH[None],.26*band(cr-.17,.07,.07)*(z>ec[2]+.2)*m)
        lin=ss(.36,.15,z-u)*(z>ec[2]-.42)*ss(-1.30,-.95,o)*ss(1.62,1.35,o)*(z>u-.35); c=mix(c,hx('1c0f0d')[None],np.clip(lin,0,1)*.94*m); w,_,_=seg(o,z,[(1.15,ec[2]-.02),(1.62,ec[2]-.10),(2.02,ec[2]+.10)]); c=mix(c,hx('1c0f0d')[None],band(w,.075,.06)*.80*m)
        wl=ss(-.16,-.02,z-l)*(z<l+.4)*ins; c=mix(c,hx('d08f80')[None],wl*.65*m); c=mix(c,hx('4a231c')[None],band(z-l+.20,.045,.05)*ss(-.6,1.2,o)*ins*.70*m); c=mix(c,hx('b8604e')[None],.7*g2(o,z,-1.30,ec[2]-.42,.18,.16)*m)
        # brow: strokes laid from the nose outward, thick then sharp
        bl=curve([(-1.92,174.16),(-1.15,174.48),(-.10,174.93),(.95,175.12),(1.80,174.86),(2.42,174.30)]); d,t,sd=seg(o,z,bl); wd=np.interp(t,[0,.10,.35,.62,.85,1],[.22,.38,.43,.35,.21,.03]); ang=np.interp(t,[0,.25,.7,1],[1.25,.55,.12,-.25]); k=fbm(np.stack([(o*np.cos(ang)+z*np.sin(ang))*.9,(-o*np.sin(ang)+z*np.cos(ang))*9.5,0*o],1),1.35,3,.65,7+s); e=ss(1.10,.55,d/np.maximum(.02,wd)+(k-.5)*1.15); e=np.maximum(e,.72*ss(1.05,.35,d/np.maximum(.02,wd)))
        if s>0: e=e*(1-band(o-.98-.16*(z-175),.085,.05))              # the old cut through his left brow
        c=mix(c,hx('241511')[None]*(.8+.5*k)[:,None],np.clip(e,0,1)*.95*m); h=h+.00025*e*k*m
        if s>0:
            wob=(fbm(P,210,3,.6,12)-.5)*.16; cu,tc,_=seg(o+wob,z,curve([(1.20,176.4),(1.04,175.2),(.90,174.3)])); cd,td,_=seg(o+wob,z,curve([(.66,171.75),(.52,171.0),(.50,170.35)])); wdt=lambda t:.012+.038*np.sin(np.pi*np.clip(t,0,1))**.7; k1=np.maximum(ss(.05,-.03,cu-wdt(tc)),ss(.05,-.03,cd-wdt(td))); red_=np.maximum(ss(.20,.0,cu-wdt(tc)),ss(.20,.0,cd-wdt(td))); c=mix(c,c*np.array([.93,.70,.64],np.float32),red_*.55*m); c=mix(c,hx('e0ab90')[None],k1*.62*m); h-=.00022*k1*m
    # the roots: fine dark strokes that thin out below the hairline
    HL=np.array([[0,20],[12,21.5],[26,23],[38,21],[48,17],[56,9],[62,-5],[68,-21],[74,-34],[79,-26],[84,-2],[95,7],[108,3],[118,-13],[128,-32],[140,-44],[160,-48],[180,-49]],float); hr=P-np.asarray(D.get('HC0',[0,-.040,1.775])); hth=np.degrees(np.arctan2(hr[:,0],-hr[:,1])); hph=np.degrees(np.arcsin(hr[:,2]/np.linalg.norm(hr,axis=1))); hd_=hph-np.interp(np.abs(hth),HL[:,0],HL[:,1])
    s1=fbm(np.stack([hth*.055,hph*.006,0*hth],1),9,3,.6,21); s2=fbm(np.stack([hth*.13,hph*.010,0*hth],1),9,2,.6,22); root=ss(-8.0,-.5,hd_+12*(s1-.5)+8*(s2-.5)); root=root*ss(1.60,1.64,P[:,2])*(1-ear); c=mix(c,hx('1f1411')[None]*(.8+.7*s2)[:,None],np.clip(root*.96,0,.96)); h=h+.0002*root*s2; r=r-.06*root
    T=np.clip(.75*np.exp(-(x/2.0)**2)*ss(166.5,169,z),0,1); r=r-.10*T*front; q.out(np.clip(c,0,1),np.clip(r,.28,.8),0,h)
@mat('armskin')
def _(q): c,r,h,a=skin(q,q.Pl); q.out(c,r,0,h)
@mat('hand')
def _(q):
    p=q.p; W_=p['w']; P=q.Pl; c,r,h,a=skin(q,P); red=q.attr(sum(W_.get(f'f{i}3L',0*p['V'][:,0]) for i in range(1,6))); c=mix(c,SKR[None],.30*red); B_={b[0]:(b[2],b[3]) for b in D['bones']}
    pl=parts[nm['handLp']]['V'].mean(0); V=p['V']; mid=(np.asarray(W_['handL'])>.6); dors=pl-V[mid].mean(0); dors/=np.linalg.norm(dors)
    # nails
    for i in range(1,6):
        h0,t0_=[np.asarray(v,float) for v in B_[f'f{i}3L']]; ax=t0_-h0; ln=np.linalg.norm(ax); ax/=ln; w=q.attr(W_[f'f{i}3L']); 
        if i==1: b2=np.asarray(B_['f21L'][0],float)-np.asarray(B_['f11L'][0],float); d_=dors*.35-b2/np.linalg.norm(b2)*.95
        else: d_=dors
        d_=d_-ax*(d_@ax); d_/=np.linalg.norm(d_); sd=np.cross(ax,d_); rel=P-h0; s_=rel@ax; l_=rel@sd; tip=np.quantile(s_[w>.8],.99) if (w>.8).any() else ln; m=(w>.6)*(q.N@d_>.35); hw=np.quantile(np.abs(l_[w>.8]),.9)*.80; sq=np.maximum(np.abs(l_)/hw,np.abs(s_-(tip-.0068))/.0074); sq=np.where(s_<tip-.0068,np.hypot(np.clip(np.abs(l_)/hw-.55,0,9)/.45,np.clip(np.abs(s_-(tip-.0068))/.0074-.4,0,9)/.6)*1.0,sq); k=ss(1.05,.88,sq)*m; c=mix(c,hx('e2ac96')[None]*(.7+.3*a)[:,None],k*.8); c=mix(c,hx('f4dccb')[None],k*ss(tip-.0022,tip-.0012,s_)*.7); c=mix(c,hx('8c4c3a')[None],band(sq-1.02,.09,.05)*m*.55); r=r-.20*k; h=h+.0004*k
    # half-finger gloves: leather to the first knuckle
    g1=q.attr(sum(W_.get(f'f{i}{j}L',0*V[:,0]) for i in range(2,6) for j in (2,3))+W_.get('f13L',0)+.55*W_.get('f12L',0)); k=ss(.56,.46,g1); cl,rl,hl=hide(q,hx('33303c'),False); c=mix(c,c*.45,ss(.75,.56,g1)*(1-k)*.8); c=mix(c,cl,k); c=mix(c,hx('6a5a52')[None]*(.4+.6*a)[:,None],band(g1-.44,.035,.02)*k*.8); r=r+(rl-r)*k; h=h*(1-k)+hl*k+.0009*k; q.out(c,r,0,h)
@mat('eye')
def _(q):
    x,z=q.s,q.t; r=q.r; th=q.th; c=mix(hx('e2d8d2')[None],hx('a98d86')[None],ss(.42,1.02,r)); c=mix(c,hx('b8574c')[None],.30*ss(.62,.68,fbm(np.stack([np.cos(th)*2,np.sin(th)*2,r*.8],1),6,4,.6,3))*ss(.5,.9,r)); R0=.435; k=r/R0; f=fbm(np.stack([np.cos(th)*3,np.sin(th)*3,k*.35],1),7,3,.6,5); ir=mix(hx('4d220a')[None],hx('c4741c')[None],np.clip(.15+1.2*(f-.22)+.45*ss(.1,-.8,z/R0),0,1)); ir=mix(ir,hx('f0b95a')[None],.60*band(k-.52,.13,.12)*(.4+f)+.35*ss(.1,-1.,z/R0)*ss(.4,.7,k)); ir=mix(ir,hx('1e0f0a')[None],ss(.72,.95,k)*.95); ir=mix(ir,hx('0b0606')[None],ss(.47,.41,k)); c=mix(c,ir,ss(1.04,.96,k)); up=ss(-.12,.20,z); c=c*(1-.70*up)[:,None]; cl=ss(.085,.055,np.hypot(x+.12,z-.045)); c2=ss(.045,.025,np.hypot(x-.13,z+.13)); c=mix(c,np.ones((1,3),np.float32),np.maximum(cl,.55*c2)); q.out(c,.06,0,0,1,.30*cl+.05*ss(1.,.9,k)*(k>.42)*ss(.1,-.6,z/R0))
@mat('lash')
def _(q):
    up=q.p['name']=='lashL'; n=26 if up else 17; s,t=q.s,q.t; o=s if q.Pl[:,0].mean()>0 else 1-s; a=s*n+t*(1.8*(o-.45)); i=np.floor(a); fr=np.modf(np.abs(np.sin(i*12.99+3))*4375.85)[0]; x=np.abs(a-i-.5)*2; ln=(.55+.45*fr)*(1. if up else .8); al=ss(1.0,.82,x/np.clip(1.10*(1-t/ln),.0,1)+1e-3)*(t<ln); al=np.maximum(al,ss(.34,.22,t) if up else 0*t); q.out(np.tile(hx('140c0b'),(q.n,1)),.6,0,0,al)
@mat('haircap')
def _(q):
    v=q.t; u=q.s; st=fbm(np.stack([np.cos(u*6.2832)*9,np.sin(u*6.2832)*9,v*.8],1),7,4,.62,3); c=ramp(.12+.55*np.clip(st,0,1),HRC if VAR!='C' else ['07080e','141824','2c3448','6c7c9c'])*(.72+.28*np.clip(q.ao*1.2,0,1))[:,None]; e=fbm(np.stack([np.cos(u*6.2832)*26,np.sin(u*6.2832)*26,v*2],1),6,3,.6,5); al=ss(.0,.10,v-.115+.16*(e-.2)); q.out(c,.55,0,.0009*st,al)
def hairs():
    """four locks: strands from root to tip, ends thinning out into the air"""
    global HN; idx=[];nx=[];ny=[]
    for k,(x,y,_,_,ro) in enumerate(D['hairc']):
        w,h=168,760; r=np.random.default_rng(40+k); yy,xx=np.mgrid[0:h,0:w]; u=(xx+.5)/w; v=(yy+.5)/h; uu=u+.030*np.sin(v*5+k*2)*v+.014*np.sin(v*13+k); f=lambda a,b,s:fbm(p2((uu*a+s*7).ravel(),(v*b).ravel(),k*3.1+s),1,3,.6,3+s).reshape(h,w)
        fine=f(120,1.6,1); mid=f(46,1.0,2); big=f(9,.7,3); s=.46*fine+.30*mid+.24*big; sm_=.18*fine+.42*mid+.40*big; iv=np.clip((sm_.ravel()-.30)*1.75+.16*np.sin(v.ravel()*9+k),0,1); c=ramp(iv,HRC); c=c if VAR!='C' else mix(ramp(iv,['07080e','141824','2c3448','6c7c9c']),c,ss(.56,.90,v.ravel()+.30*(mid.ravel()-.45))); shine=np.exp(-((v+.05*(mid-.5)*3-.30)/.075)**2)+.6*np.exp(-((v+.05*(big-.5)*3-.66)/.06)**2); c=mix(c,hx(dict(A='a8ccff',B='7d9ad0',C='ffffff')[VAR])[None],np.clip(shine.ravel()*(sm_.ravel()*1.9-.55),0,1)*.55); e=np.minimum(u,1-u)*2; c=c*(np.interp(v.ravel(),[0,.10,.35,1],[.42,.72,.96,1.05])*(.68+.32*ss(0,.5,e.ravel())))[:,None]
        # which strands reach how far
        cut=f(30,.35,5); tip=1-ss(.0,.10,v-(.60+.80*(cut-.22)+.14*np.sin(np.pi*u))); side=ss(-.02,.12,e-.34*(f(20,3,6)-.30)-.10*ss(.5,1,v)*(f(34,2,7)))
        al=np.minimum(tip,side); al=np.where(v<.55,np.maximum(al,ss(.03,.09,e)),al); hgt=(.9*s+.25*np.sqrt(np.clip(1-(2*u-1)**2,0,1)))*5.6; gx=np.gradient(hgt,axis=1); gy=np.gradient(hgt,axis=0)
        if ro: X,Y=x+PAD_+yy,y+PAD_+xx; nxx,nyy=-gy,-gx
        else: X,Y=x+PAD_+xx,y+PAD_+yy; nxx,nyy=-gx,-gy
        i=(Y*S+X).ravel(); C[i]=c; R[i]=(.44-.10*(s.ravel()-.4)); M[i]=0; A[i]=al.ravel(); G[i]=0; own[i]=True; part[i]=200+k; idx.append(i); nx.append(np.clip(nxx,-1.4,1.4).ravel()); ny.append(np.clip(nyy,-1.4,1.4).ravel())
    HN=(np.concatenate(idx),np.concatenate(nx),np.concatenate(ny))
PAD_=5; HN=None
