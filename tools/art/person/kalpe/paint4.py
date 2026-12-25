# Night steel: dark plates with bright edges, charcoal cloth, one vivid blue scarf, moonlight for the few things that glow
if VAR=='B':
    GLD=['1c1006','5a3814','a87a38','dcb974','fff0d0']
    GR=['151e30','4a5f84','93aad0','dce8fa','ffffff']                      # every trim is moon silver now
    BLUE=['04060b','0c121d','1d2839','4a5e7e','b6cdee']
    SHIRT=['020305','06090f','0d131e','1c2638','536788']
    SCF=['01020a','040e2e','08246f','174bb4','5c9cf0']; HRC=['030306','080a11','121722','263046']
    STR=['1b0f08','49301a','8c6838','c9a566','f1e2b6']
    NV=['04060c','0a0f1a','141c2d','26334d','6078a2']
    ICE=['0a2a66','1a86ff','8fdcff','f2fdff']
    def asgold(f):
        def g(q):
            global GR; o=GR; GR=GLD
            try: f(q)
            finally: GR=o
        return g
    for k_ in ('gold','goldrim'): P_[k_]=asgold(P_[k_])
    _jaw=plate
    def plate4(q):
        nm_=q.p['name']
        if nm_=='jaw': _jaw(q); return
        wrap=q.p['wrap']; so=nm_[:4]=='sode'; d=rimd(q); W=min(q.V,9 if wrap else q.U); s_,t=q.s,q.t; x=(s_-.5)*2; kn=nm_[:4]=='knee'; big=so or kn or nm_[:3]=='rib' or nm_[:5] in('guard','shinL','shinR'); tw=min(.0088 if kn and nm_[-1]=='0' else .0072 if kn else .0062 if big else .0046,.16*W)
        v=lit(q,.27,.30,.18,.85,.05)+(.14 if kn else 0); v=v+.17*np.exp(-((t-.22)/.20)**2)-.16*ss(.45,1.,t)
        if not wrap: v=v+.085*np.clip(x/.06,-1,1)*(1-.5*np.abs(x)); ri=np.exp(-(np.abs(x)*q.U/2/.0022)**2)*(W>.05); v=v+.42*ri*ss(.0,.10,t)
        else: xa=np.angle(np.exp(1j*q.s*TAU_)); v=v+.09*np.clip(-xa/.06,-1,1)*np.exp(-np.abs(xa)/1.2)+.40*np.exp(-(xa/.018)**2)
        br=fbm(np.stack([q.u*22,q.v*700,0*q.u],1),1.,3,.6,5)-.5; v=v+.075*br; dn=fbm(q.P,34,3,.55,9); v=v-.07*ss(.60,.74,dn)+.42*np.clip(q.edge,0,1)*(d>tw)
        c=ramp(v,BLUE); r=.33+.16*br+.10*ss(.55,.75,dn)-.06*np.clip(v,0,1); m=np.full(q.n,.62,np.float32); h=np.zeros(q.n,np.float32)
        c=c*(1-.80*ss(tw+.0030,tw+.0003,d)*(d>tw-.0002))[:,None]; h-=.0008*band(d-tw-.0014,.0011,.0007)
        if W>.05: e2=d-tw-.0068; c=c*(1-.62*band(e2,.0008,.0005))[:,None]; c=mix(c,hx('86a6d6')[None],.42*band(e2-.0013,.0005,.0004)); h-=.0005*band(e2,.0008,.0005)
        if nm_[:5] in('guard','shinL','shinR'):   # a long hollow down the middle with a hard bright lip
            X,Y=(s_-.5)*q.U,t*q.V; w_=.0100*np.clip((Y-q.V*.16)/(q.V*.16),0,1)*np.clip((q.V*.90-Y)/(q.V*.60),0,1); dd=np.abs(X)-w_; on=(Y>q.V*.16)*(Y<q.V*.90); c=mix(c,ramp(.10+.22*(np.sign(X)<0)+.10*(q.N@LP),BLUE),ss(.0006,-.0006,dd)*on); lip=band(dd-.0012,.0009,.0006)*on; c=mix(c,ramp(.62+.25*(q.N@LP),STL),lip*.85); h+=.0008*lip-.0011*ss(.0006,-.0010,dd)*on
        if so and nm_[-1]=='0':
            X,Y=(s_-.5)*q.U,t*q.V; wd=q.U*.5*np.sqrt(np.clip(1-((Y/q.V-.50)/.50)**2,0,1)); dd=np.minimum(wd-np.abs(X)-.020,np.minimum(Y-.030,q.V-Y-.024)); k_=ss(-.0004,.0006,dd); c=c*(1-.38*k_)[:,None]; sh=np.exp(-np.maximum(dd,0)/.0035)*k_; c=c*(1-.45*sh)[:,None]; lip=band(dd+.0016,.0010,.0006); c=mix(c,ramp(.52+.34*(q.N@LP),STL),lip*.80); h+=.0009*lip-.0012*k_; r=r+.06*k_
        if kn and nm_[-1]=='0':   # a second edge inside the first and a small moon
            X,Y=(s_-.5)*q.U,t*q.V; k_=ss(.0165,.0180,d); c=c*(1-.34*k_)[:,None]; c=c*(1-.45*np.exp(-np.maximum(d-.0175,0)/.0035)*k_)[:,None]; lip=band(d-.0162,.0011,.0006); c=mix(c,ramp(.55+.34*(q.N@LP),STL),lip*.85); h+=.0009*lip-.0011*k_
            dx,dy=X,q.V*.36-Y; mo=ss(-.0006,.0008,np.minimum(.0165-np.hypot(dx,dy),np.hypot(dx-.0058,dy-.0050)-.0138)); c=mix(c,ramp(.62+.3*(q.N@LP),['0c121e','2f3d57','8ea6cc','e2edfb','ffffff']),mo); m=np.maximum(m,mo*.8); r=r+(.26-r)*mo; h+=.0012*mo
        g=1-ss(tw-.0004,tw+.0005,d); y_=np.clip(d/tw,0,1); cg=ramp((.40+.26*(q.N@LP)+.42*np.exp(-((y_-.42)/.22)**2)-.22*ss(.75,1.,y_))*(.62+.38*np.clip(q.ao*1.6,0,1)),['0c121e','2f3d57','7d95bd','d6e4fa','ffffff']); c=mix(c,cg,g); r=r+(.24-r)*g; m=np.maximum(m,g*.78); h+=.0013*g*np.sqrt(np.clip(1-(2*y_-.8)**2,0,1))
        rd=q.dv if wrap else np.minimum(q.du,q.dv); o_=.0085 if so or nm_[:3]=='rib' else .0068 if kn and nm_[-1]=='0' else .0046 if kn else .0030   # the fold that gives the plate its thickness is dark steel: pale, it breaks up into white dots when it is seen from the side
        if o_: f_=ss(o_*.98,o_*.70,rd); c=c*(1-.80*f_)[:,None]; r=r+(.5-r)*f_
        q.out(np.clip(c,0,1),np.clip(r,.18,.8),m,h)
    TAU_=6.2831853; plate=plate4; P_['plate']=plate4
    def moon4(q):
        x=(q.s%1); v=.27+.36*(q.N@LP)+.42*np.clip(q.edge,0,1)-.3*np.clip(q.pit,0,1); c=ramp(v,['0a101c','2b3b58','7389b2','c6d8f4','ffffff']); k=np.exp(-((x-.36)/.035)**2)*ss(.02,.14,q.t)*ss(.98,.86,q.t); c=mix(c,hx('58baff')[None],k); q.out(np.clip(c,0,1),.26*np.ones(q.n,np.float32),.70*(1-k),0,1,k*.42)
    P_['moon']=moon4
    def scarf4(q):
        rows=np.concatenate([[-.05],np.linspace(0,1,185),[1.03,1.05,1.09,1.14,1.22,1.30]]); T=np.interp(q.t,np.linspace(0,1,len(rows)),rows); A=q.s*TAU_+np.pi; t=np.clip(T,0,1); ph=3.0*t**.88+(A-.9)/TAU_+.09*np.sin(2*A+.6); x=ph%1; hh=np.interp(np.cos(A),[-1,0,1],[.034,.036,.062]); y=x*hh; on=ss(.06,.10,t)*ss(1.,.95,t)
        v=lit(q,.29,.18,.24,.60,.0)+.16*np.clip(q.edge,0,1)-.22*np.clip(q.pit,0,1); v=v+.16*np.exp(-((x-.24)/.15)**2)*on-.40*ss(.62,1.,x)*on-.18*(1-on)*(t>.5); c=ramp(v,SCF); th=.5+.5*np.sin(q.v*1500+.6*np.sin(q.u*900)); c=c*(.975+.05*th)[:,None]
        e=np.maximum(band(y-.0098,.0009,.0004)*on,band(q.dv-.0085,.0009,.0004)*(t<.5)); c=mix(c,ramp(.30+.50*v,GR),e*.55); q.out(np.clip(c,0,1),.78-.1*e,.1*e,.0003*e)
    P_['scarf']=scarf4
    def scarft4(q):
        t=q.t; v=lit(q,.38,.26,.34,.66,.03)+.10*np.clip(q.edge,0,1); c=ramp(v,SCF); d=q.du; y=(1-t)*q.V; c=mix(c,ramp(v-.10,['010208','040b22','0a1a4c','1d4596','74aef2']),ss(.55,.0,t)*.35); x=(q.s-.5)*q.U; g=np.maximum(band(d-.0052,.0011,.0005),band(y-.016,.0022,.0006)); g=np.maximum(g,band(y-.026,.0009,.0005)); R_=min(.36*q.U,.030); mo=np.minimum(R_-np.hypot(x,y-.080),np.hypot(x-.42*R_,y-.080-.20*R_)-.84*R_); g=np.maximum(g,ss(-.0004,.0005,mo)); c=mix(c,ramp(.32+.55*v,GR),g*.9); q.out(np.clip(c,0,1),.74-.25*g,.4*g,.0005*g)
    P_['scarft']=scarft4; P_['scarft_in']=lambda q:q.out(np.clip(ramp(lit(q,.17,.14,.34,.85,.03),SCF),0,1),.82,0,0)
    def navy4(q):
        V,F=q.p['V0'],np.asarray(q.p['F']); E=np.sort(np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]),1); e,n=np.unique(E,axis=0,return_counts=True); e=e[n==1]; X=np.concatenate([V[e[:,0]]*(1-k)+V[e[:,1]]*k for k in np.linspace(0,1,9)]); cuff=X[np.abs(X[:,0])>.24]; d=cKDTree(cuff).query(q.P)[0]; P=q.P; fh,fk=shirtfolds(P); x_=np.abs(P[:,0]); v=lit(q,.29,.28,.36,.80,.05)+.36*(fk-.62)+.08*ss(.12,.24,x_); c=ramp(v,SHIRT); r=np.full(q.n,.74,np.float32)
        z=P[:,2]-1.345; bk=(P[:,1]>.02)*(x_<.14); an=np.arctan2(z,P[:,0]); dry=fbm(np.stack([np.hypot(P[:,0],z)*70,an*1.6,0*z],1),1.5,4,.6,9); mo=crescent(P[:,0],-z,.078); g=ss(-.0008,.0010,mo-.006*np.clip(dry-.55,0,1)*3)*bk*0; c=mix(c,ramp(.46+.45*v,GR),g*.92); q.out(np.clip(c,0,1),r-.18*g,.15*g,.55*fh.astype(np.float32)+.0003*g)
    P_['navy']=navy4
    def lapel4(q):
        d=q.du; v=lit(q,.27,.26,.28,.85,.03); c=ramp(v,NV); g=band(d-.0050,.0013,.0005); c=mix(c,ramp(.42+.5*v,GR),g); q.out(np.clip(c,0,1),.66-.25*g,.4*g,.0006*g)
    P_['lapel']=lapel4
    def pants4(q):
        P=q.P; x_=np.abs(P[:,0])-.1; a=np.arctan2(P[:,1],x_); z=P[:,2]; v=lit(q,.29,.34,.78,.85,.0)+.03*np.sin(z*16+2)+.13*np.exp(-((a+1.05)/.42)**2)*ss(.42,.60,z)-.10*ss(.62,.42,z); v=v+.07; v=v-.5*np.maximum(0,v-.60); v=np.maximum(v,.36*ss(.49,.44,z)); PNT=['04060b','0b111d','172033','2c3b59','7489b2']; c=ramp(v,PNT)
        w=scales(a*.115,z,.040,.0165); ka=ss(.70,.50,z); ln=np.maximum(np.maximum(band(w-.93,.06,.04),band(w-.62,.05,.05)),band(w-.30,.05,.05)); c=mix(c,ramp(v+.20,['04060c','0c1426','1a2a4c','33507f','7f9cc8']),ln*ka*0); c=mix(c,ramp(v,SCF),.22*ss(.52,.40,z))
        s_=band(a+.10,.145,.008); c=mix(c,ramp(v-.05,['030408','080c14','10161f','222c3d','55688a']),s_*.85); ed=band((np.abs(a+.10)-.145)*np.maximum(np.hypot(P[:,1],x_),.05),.0026,.0024)*ss(.90,.80,z); c=mix(c,ramp(.30+.62*v,GR),ed*.85); q.out(np.clip(c,0,1),.78-.2*ed,.3*ed,.0004*ed)
    P_['pants']=pants4
    def apron4(q):
        d=border(q,0,0); t=q.t; v=lit(q,.31,.24,.46,.85,.04); c=mix(ramp(v,NV),ramp(v+.04,SCF),ss(.30,.98,t)); e=band(d-.0055,.0014,.0006); y=(1-t)*q.V; e=np.maximum(e,band(y-.022,.0010,.0006)); c=mix(c,ramp(.42+.5*v,GR),e); q.out(np.clip(c,0,1),.70-.25*e,.4*e,.0005*e)
    P_['apron']=apron4
    P_['linen']=wrapc(['06090f','1a2130','3f4c63','8596b2'],.027,1.0,2); P_['linen2']=wrapc(['04060b','0d1320','1f2a40','5a6e94'],.030,1.0,6); P_['lining']=lambda q:q.out(ramp(lit(q,.36,.22,.34,.85,.03),['080c16','222d44','64779a','b9cbe8']),.8,0,0)
    P_['obi']=lambda q:(lambda v,g:q.out(np.clip(mix(ramp(v,['030407','0a0e16','182130','44546e']),ramp(.4+.5*v,GR),g),0,1),.55-.2*g,.4*g,.0005*g))(lit(q,.32,.26,.2,.85,.03),band(q.dv-.0050,.0012,.0006))
    LTH=('050608','11141b','272d39','66748e')
    def strap4(q):   # a dark band with a bright thread along both edges
        c,r,h=leather(q,LTH,False); 
        if q.p['name'][:2]=='ss': v=lit(q,.30,.30,.1,.8,.03); c=ramp(v-.04,LTH); g=band(q.dv-.0042,.0011,.0005); c=mix(c,ramp(.40+.45*v,GR),g); r=r-.2*g; q.out(np.clip(c,0,1),r,.5*g,h+.0006*g); return
        q.out(np.clip(c,0,1),r,0,h)
    P_['leather']=strap4
    def boot4(q):   # dark straps crossed over the instep, a steel cap on the toes, a pale line above the sole
        P=q.P; x=np.abs(P[:,0])-.210; y,z=P[:,1],P[:,2]; b=lit(q,.20,.20,.24,.85,.04)+.16*np.clip(q.edge,0,1); top=ss(.052,.060,z+.05*ss(-.12,-.2,y)*0)
        f=(-y*1.0+np.abs(x)*-.75+z*.9)/.044; k=f%1; i_=np.floor(f); st=ss(.030,.040,z)*ss(-.158,-.150,y); v=b+(.16*np.exp(-((k-.30)/.20)**2)-.30*ss(.80,.98,k)-.12*ss(.10,.0,k)+.05*(i_%2))*st; c=ramp(v,['010204','070a10','141b29','2c3a55','6f88b2']); e=band(k-.10,.018,.012)*st; c=mix(c,ramp(.25+.55*v,GR),e*.55); h=.0016*np.sin(np.pi*np.clip(k,0,1))**.6*st
        cap=ss(-.1555,-.1575,y+.55*np.abs(x)**1.5*4-.0*z)*ss(.024,.028,z); vc=.24+.44*np.clip(q.N@LP,0,1)**2+.40*np.clip(q.edge,0,1); c=mix(c,ramp(vc,BLUE),cap); lip=band(y+.55*np.abs(x)**1.5*4+.1600,.0022,.0008)*ss(.024,.028,z); c=mix(c,ramp(.45+.5*(q.N@LP),STL),lip); r=.62-.1*e; r=r+(.32-r)*cap; m=.55*cap*(1-lip)+.75*lip
        ln=band(z-.0265,.0016,.0007); c=mix(c,ramp(.34+.5*b,GR),ln*.9); c=c*(1-.6*ss(.0245,.018,z))[:,None]; q.out(np.clip(c,0,1),np.clip(r-.2*ln,.2,1),np.clip(m+.4*ln,0,1),h+.0012*lip+.0006*ln)
    P_['boot']=boot4; P_['sole']=lambda q:(lambda u,g:q.out(np.clip(ramp(np.maximum(lit(q,.30,.25,.2,.60,.05),.34*u)-.16*g*u,['040404','0d0c0d','2a2628','5e5856']),0,1),.8,0,-.0012*g*u))((q.N[:,2]<-.6).astype(np.float32),band(((q.P[:,1]+.35*np.abs(np.abs(q.P[:,0])-.210))/.016)%1-.5,.16,.06))
    def straw4(q,inn=False):
        r,th=q.r,q.th; R0=q.p['size'][0]; rr=r*R0; n=fbm(np.stack([np.cos(th)*2.2,np.sin(th)*2.2,rr*3],1),9,3,.5,2)-.5; st=fbm(np.stack([np.cos(th)*26,np.sin(th)*26,rr*7],1),1.7,3,.6,6)-.5; ring=.0195; x=(rr/ring)%1
        v=lit(q,.33,.20,.14,.80,.0)+.16*n+.15*st+.11*np.exp(-((x-.45)/.28)**2)-.15*np.exp(-((np.minimum(x,1-x))/.10)**2)+.12*ss(.95,.25,r)-.09; h=.0008*np.exp(-((x-.5)/.34)**2)
        if inn: ri=np.abs(((th/6.2832*16)%1)-.5)*6.2832/16*rr; q.out(np.clip(ramp(v*.70-.10+.22*band(ri,.0028,.0012),STR),0,1),.8,0,h+.002*band(ri,.0028,.0010)); return
        ri=np.abs(((th/6.2832*10)%1)-.5)*6.2832/10*rr; rb=band(ri,.0024,.0010)*(r>.30); v=v+.17*rb-.16*band(ri-.0052,.0022,.0014)*(r>.30)*(1-rb); c=ramp(v,STR); rg=np.full(q.n,.68,np.float32)
        INKB=['020308','060b18','0f1930','2c4168']
        X,Y=rr*np.cos(th),rr*np.sin(th); X,Y=X*.42-Y*.907,X*.907+Y*.42; Ro=.128; mo=np.minimum(Ro-np.hypot(X,Y),np.hypot(X-.044,Y)-Ro*.86); an=np.arctan2(Y,X); dry=fbm(np.stack([np.hypot(X,Y)*80,an*2.2,0*r],1),1.5,4,.6,9); fl_=fbm(np.stack([np.hypot(X,Y)*240,an*1.1,0*r],1),1.5,3,.6,9)-.5; k=ss(-.0012,.0012,mo-.004*np.clip(fl_,0,1))*(1-.55*ss(.10,.30,fl_+.18*ss(1.0,2.1,np.abs(np.abs(an)-np.pi))-.12)); c=mix(c,ramp(v-.02,INKB),k*.96)   # a moon in one stroke of ink, for whoever looks down on him
        d=(1-r)*R0; bd=ss(.0225,.0213,d); lac=np.maximum(bd,ss(.262,.256,r)); c=mix(c,ramp(v-.04,INKB),lac); y=np.maximum(band(d-.0222,.0008,.0004),band(rr-.0572,.0009,.0004)); c=mix(c,ramp(.42+.5*v,GR),y*.95); rg=rg-.26*lac; q.out(np.clip(c,0,1),rg-.2*y,.4*y,h*(1-lac)+.0009*rb*(1-lac)+.0004*y)
    P_['straw'],P_['strawin']=straw4,lambda q:straw4(q,True)
    P_['goldrim']=lambda q:(lambda x,v:q.out(np.clip(ramp(v,['040507','0d1018','20283a','5d6f90']),0,1),.5,0,.0010*(1-x*x)))(np.abs((q.t*q.V/.0135+q.s)%1-.5)*2,lit(q,.36,.34,.1,.7,.0)+.18*(1-(np.abs((q.t*q.V/.0135+q.s)%1-.5)*2)**2)-.10)
    P_['armskin']=lambda q:(lambda v,w:q.out(np.clip(ramp(v+.12*w,NV),0,1),.72,0,.0006*w))(lit(q,.32,.28,.22,.85,.03),np.abs(((q.P[:,2]*62+q.P[:,0]*34)%1)-.5)*2)
    HW,HA,HS=(lambda H,K,I,P_: (H,)+(lambda a: (a,(lambda s: s/np.linalg.norm(s))((I-P_)-a*((I-P_)@a))))((K-H)/np.linalg.norm(K-H)))(np.array([.54119,-.21076,1.20763],np.float32),np.array([.59919,-.30282,1.13927],np.float32),np.array([.5763,-.33566,1.15963],np.float32),np.array([.60287,-.2675,1.12164],np.float32))
    def wraps(v,f,on,e=.55):   # flat straps wound one over the next: light where each one swells, dark where it dives under its neighbour, a thin bright edge
        k=f%1; n=np.floor(f); w=v+(.15*np.exp(-((k-.34)/.22)**2)-.30*ss(.82,.99,k)-.12*ss(.10,.0,k)+.06*((n%2)-.5))*on; return w,band(k-.10,.020,.014)*on*e,(.0015*np.sin(np.pi*np.clip(k,0,1))**.6)*on
    def handax(q): P=q.P*np.array([1,1,1],np.float32); P=np.stack([np.abs(P[:,0]),P[:,1],P[:,2]],1)-HW; return P@HA,P@HS
    def hand4(q):   # a full dark glove: leather straps wound round the palm and the heel of the hand, grain on the fingers, worn bright on the knuckles
        q.ao=np.maximum(q.ao,.55)
        y,x=handax(q); on=ss(.064,.056,y)*ss(.052,.044,x); v=lit(q,.33,.30,.34,.85,.03)+.32*np.clip(q.edge,0,1)-.25*np.clip(q.pit,0,1); g=fbm(q.P,340,3,.6,4)-.5; cr=1-np.abs(fbm(q.P,95,3,.55,11)*2-1); cr=ss(.80,.97,cr)*(1-on)
        v,e,h=wraps(v,(y+.42*x)/.0150,on); c=ramp(v+.10*g-.13*cr,['030407','0a0d14','1c2331','566683']); c=mix(c,ramp(.25+.55*v,GR),e); q.out(np.clip(c,0,1),.54+.14*g-.10*e,.2*e,.0004*g-.0005*cr+h)
    P_['hand']=hand4
    def glove4(q):   # the long cuff of the glove: the same straps, wound down over the wrist, under a stitched welt
        q.ao=np.maximum(q.ao,.60)
        d_=q.t*q.V; on=ss(.018,.024,d_); v=lit(q,.33,.32,.34,.85,.03)+.28*np.clip(q.edge,0,1)-.20*np.clip(q.pit,0,1); g=fbm(q.P,340,3,.6,4)-.5; sg_=np.where(q.P[:,0]>0,1.,-1.); v,e,h=wraps(v,(d_+.0150*((q.s*sg_)%1))/.0150,on)
        c=ramp(v+.10*g,['030407','0b0e16','1f2737','5c6d8c']); s_=band(d_-.0085,.0009,.0004)*(np.modf(q.u/.0052)[0]<.62)*.6; c=mix(c,ramp(.25+.55*v,GR),np.maximum(e,s_)); q.out(np.clip(c,0,1),.55+.14*g-.10*e,.2*e,.0004*g+.0004*s_+h)
    P_['glove']=glove4
    _face3=face
    def face4(q):   # skin shows only round the eyes; the rest of the head is wrapped, and the eyes throw their light on what is near them
        _face3(q); P=q.Plo*100; x,y,z=P[:,0],P[:,1],P[:,2]; ax=np.abs(x); ix=q.ix; win=ss(6.2,5.5,ax)*ss(-5.9,-6.9,y)*ss(166.6,167.6,z); c=C[ix].copy(); lum=c@np.array([.3,.6,.1],np.float32); flesh_=ss(.010,.045,lum)
        lum2=np.clip(lum*2.1,0,1); c2=ramp(np.clip(.10+1.15*np.sqrt(np.clip(lum,0,1)),0,1),['08080f','221f2e','5c4a55','a98d8a','e6cdc2']); c=mix(c,c2,flesh_*.94); gl=0*x
        for s in (1,-1):
            ec=D['EC0'][s]*100; o=(x-ec[0])*s; zz=z-ec[2]; gl=np.maximum(gl,np.exp(-(np.hypot((o-.3)/2.3,(zz+.15)/(.95+.25*(zz<0)))**2)))
        gl=gl*(y<-7)*flesh_; c=c+gl[:,None]*np.array([.02,.13,.27],np.float32)*.75; v=lit(q,.30,.25,.2,.8,.03); C[ix]=np.clip(mix(ramp(v,NV),c,win),0,1); R[ix]=mix(np.stack([.72+0*x],1),np.stack([R[ix]],1),win)[:,0]; G[ix]=.20*gl*win
    P_['face']=face4
    P_['mail']=P_['mail2']=lambda q:(lambda v,a,b:q.out(np.clip(ramp(v+.20*np.maximum(a,b)-.14,['020305','070a10','121826','3d4b66']),0,1),.46,.55,.0007*np.maximum(a,b)))(lit(q,.32,.26,.2,.85,.0),np.exp(-((((q.u+q.v)/.0052)%1-.5)/.17)**2),np.exp(-((((q.u-q.v)/.0052)%1-.5)/.17)**2))

    P_['sash']=P_['sash_in']=lambda q:(lambda v,e:q.out(np.clip(mix(ramp(v,SCF),ramp(.36+.5*v,GR),e),0,1),.76-.15*e,.2*e,.0004*e))(lit(q,.27,.24,.45,.85,.04),np.maximum(band(q.dv-.0060,.0011,.0006),band(q.du-.0050,.0010,.0006)*(q.p['name'][:5]!='sashw'))*.6)
    def cord4(cols):
        def f(q): a=(q.t*q.V/.0135+q.s)%1; x=np.abs(a-.5)*2; v=lit(q,.34,.32,.1,.75,.0)+.24*(1-x*x)-.14; q.out(np.clip(ramp(v,cols),0,1),.7,0,.0009*(1-x*x))
        return f
    P_['cord']=cord4(['06080c','1b212d','4c586e','a8b8d2']); P_['redcord']=cord4(SCF)
    def coat4(q,inn=False):
        d=border(q,0,0); t=q.t; v=lit(q,.34,.22,.36,.85 if not inn else .45,.05)+(.12 if inn else 0); c=ramp(v,NV if not inn else SHIRT); c=mix(c,ramp(v+.02,SCF),ss(.55,1.,t)*(.75 if not inn else .5)); g=np.maximum(band(d-.0060,.0014,.0006),band(d-.0150,.0008,.0005)*.6)*(1. if not inn else .6); c=mix(c,ramp(.40+.5*v,GR),g*.8); q.out(np.clip(c,0,1),.76-.2*g,.3*g,.0004*g)
    P_['coat']=coat4; P_['coat_in']=lambda q:coat4(q,True)
    def lacq4(q):   # black lacquer, a thread of moonlight down each side and rings of silver
        v=lit(q,.24,.30,.10,.7,.02)+.12*np.clip(q.edge,0,1); c=ramp(v,['010204','05070e','10182c','4a628f']); y=q.v; g=np.maximum(band(((y/.115)%1-.5)*.115,.0011,.0006),band(((y/.115)%1-.56)*.115,.0008,.0005)); th=band((q.s%.5-.25)*q.U,.0008,.0005)*(np.abs((y/.115)%1-.5)<.42); g=np.maximum(g,th*.6); c=mix(c,ramp(.48+.45*v,GR),g); q.out(np.clip(c,0,1),.20+.1*g,.6*g,.0003*g)
    P_['lacquer']=lacq4
