import os; VAR=os.environ.get('VAR','A'); HRC=dict(A=['04050c','0c1120','1e2c4c','5a80bc'],B=['040408','0a0b14','181e30','42506e'],C=['4e5a76','8f9dbb','cfd9ea','f7faff'])[VAR]
# The painted look: every surface runs dark to light in a few clear colours, the light laid on by hand, bright edges on the metal, little noise
def ramp(v,cols):
    k=np.array([hx(c) if isinstance(c,str) else c for c in cols],np.float32); v=np.clip(np.asarray(v,np.float32),0,1)*(len(k)-1); i=np.minimum(v.astype(int),len(k)-2); f=(v-i)[:,None]; f=f*f*(3-2*f)*.5+f*.5; return k[i]*(1-f)+k[i+1]*f
LP=np.array([0,-.42,.91],np.float32)
def lit(q,base=.38,up=.30,fold=.30,ao=.85,n=.10,seed=3):
    """how light this spot is painted, 0 to 1"""
    l_=q.N@LP; v=base+up*np.where(l_<0,.30*l_,l_)+.17*np.clip(q.N[:,1],0,1)+fold*np.clip(q.fold*1.15,-1,1)+n*2*(fbm(q.P,6,3,.5,seed)-.5); a=np.clip(q.ao*1.55-.05,0,1); return v*(1-ao+ao*a)-.10*(1-a)
GR=['4a2408','a8660f','f2b632','ffe27a','fffbe0']
def goldc(q,x,k=0.):
    """a gold edge seen across: x 0 at the outside, 1 at the inside"""
    v=.40+.22*(q.N@LP)+.42*np.exp(-((x-.34)/.20)**2)-.30*ss(.70,1.,x)-.22*ss(.16,.0,x)+k; return ramp(v*(.55+.45*np.clip(q.ao*1.6,0,1)),GR)
STL=['10182e','33466e','7f9ac8','d3e4ff','ffffff']
def rimd(q):
    n=q.p['name']; o=.0085 if n[:3]=='rib' or n[:4]=='sode' else .0068 if n[:5]in('kneeL','kneeR') and n[-1]=='0' else .0046 if n[:4]=='knee' else 0.   # the fold round the plate's edge comes first
    return np.maximum((q.dv if q.p['wrap'] else np.minimum(q.du,q.dv))-o,0)
BLUE=['03050c','081026','122650','2f5a9e','a3ccff']
def plate(q):
    nm_=q.p['name']; d=rimd(q); W=min(q.V,9 if q.p['wrap'] else q.U); jaw=nm_=='jaw'; top=nm_.endswith('0') and nm_[:4]=='sode' or nm_=='rib2' or nm_[:5] in('guard','shinL','shinR') or jaw
    tw=min(.0095 if top else .0070,.17*W)*(.62 if jaw else 1); s_,t=q.s,q.t; v=lit(q,.30,.30,.16,.8,.05); x=(s_-.5)*2
    v=v+.20*np.exp(-((t-.26)/.17)**2)*(1-.55*np.abs(x)**2 if not q.p['wrap'] else 1)-.14*ss(.55,1.,t); sweep=(q.u*.75-q.v)/max(q.V,.05); v=v+.10*ss(.06,.0,np.abs((sweep*1.0+.3)%1.6-.5)-.10)*(not jaw); v=v+.45*np.clip(q.edge,0,1)*(d>tw)
    c=ramp(v,BLUE); r=.36-.08*np.clip(v,0,1); m=np.full(q.n,.30,np.float32); h=np.zeros(q.n,np.float32)
    c=mix(c,hx('050814')[None],(ss(tw+.0026,tw+.0006,d))*.85); li=band(d-tw-.0056,.0009,.0007); c=mix(c,hx('6fb1ff')[None],li*(.40 if W>.05 else .0)); h-=.0007*band(d-tw-.0014,.0011,.0007)
    g=1-ss(tw-.0004,tw+.0005,d); cg=goldc(q,d/tw) if top else ramp((.36+.24*(q.N@LP)+.45*np.exp(-((d/tw-.4)/.25)**2))*(.6+.4*np.clip(q.ao*1.6,0,1)),STL)
    if jaw:   # dark steel folded down from the nose, three claw cuts lit from inside on his left cheek
        X=q.P[:,0]; Z=q.P[:,2]; ax=np.abs(X); c=ramp(v*.62+.05,['010206','060a16','111b33','30486f','9fb9dc']); m=np.full(q.n,.55,np.float32); r=.34+.10*(fbm(q.P,60,3,.6,3)-.5)+.05*(fbm(q.P*np.array([1,1,.12]),220,2,.6,3)-.5)
        ln=0*r
        for (x0,z0,x1,z1) in ((.004,1.6960,.052,1.7020),(.004,1.6720,.058,1.6900),(.010,1.6480,.050,1.6660)):   # lames that overlap like the scales of a gauntlet
            zz=z0+(z1-z0)*np.maximum(0,(ax-x0)/(x1-x0))**1.6; dd=Z-zz; ln=np.maximum(ln,ss(.0011,.0003,np.abs(dd))); c=c*(1-.55*np.exp(-np.maximum(-dd,0)/.0045)*(dd<0))[:,None]; c=mix(c,hx('8fa9d0')[None],.62*band(dd-.0014,.0007,.0005)); h=h+.0011*ss(-.0004,.0006,dd)*np.exp(-np.maximum(dd,0)/.012)
        c=mix(c,hx('010208')[None],ln*.95); c=mix(c,hx('cfe0f7')[None],ss(1-(tw+.0004)/tw,1,1-ss(tw*.35,tw*.95,d))*.0+.75*band(d-tw*.45,tw*.28,.0006)); em=0*r
        for k in range(3):   # the cuts
            cx,cz=.0300+.0105*k,1.6640+.0052*k; a=(X-cx)*.50+(Z-cz)*.866; b=(X-cx)*.866-(Z-cz)*.50; L_=.0165-.0022*abs(k-1); wd=.0017*np.clip(1-(a/L_)**2,0,1)**.8; cu=ss(.0004,-.0004,np.abs(b)-wd)*(np.abs(a)<L_); ed=ss(.0012,.0002,np.abs(b)-wd)*(np.abs(a)<L_*1.04); c=mix(c,hx('c9dbf5')[None],ed*.55); c=mix(c,mix(hx('1a86ff')[None],hx('d8f3ff')[None],ss(.6,.0,np.abs(b)/np.maximum(wd,1e-5))),cu); em=np.maximum(em,cu); h-=.0010*cu
        q.out(np.clip(c,0,1),np.clip(r,.2,.8),np.clip(m*(1-em),0,1),h,1,em*.85); return
    elif jaw:   # three breathing cuts each side, and a small moon on the chin ridge
        X=np.abs(q.Po[:,0]) if hasattr(q,'Po') else np.abs(q.P[:,0]); Z=q.P[:,2]
        for k in range(3): dd=np.abs((X-.030-.0085*k)*.93-(Z-(1.640+.004*k))*.42); ln=np.abs((Z-(1.640+.004*k))*.93+(X-.030-.0085*k)*.42); cu=ss(.0019,.0010,dd)*ss(.0125-.0015*k,.0105-.0015*k,ln); ed=ss(.0032,.0022,dd)*ss(.0140-.0015*k,.0120-.0015*k,ln); c=mix(c,ramp(.75+0*X,GR),ed*.9); m=np.maximum(m,ed*.8); c=mix(c,hx('03050c')[None],cu); h-=.0010*cu
    elif nm_[:5] in('guard','shinL','shinR'):   # a long gold blade shape laid down the middle, a moon at its head
        X,Y=(s_-.5)*q.U,t*q.V; w_=.0115*np.clip((Y-q.V*.26)/(q.V*.10),0,1)*np.clip((q.V*.90-Y)/(q.V*.55),0,1); dd=np.abs(X)-w_; k=ss(.0008,-.0004,dd)*(Y>q.V*.26)*(Y<q.V*.90); cg2=ramp(.52+.34*np.sign(X)*ss(0,.002,np.abs(X))*-1+.10*(q.N@LP),GR); c=mix(c,hx('050814')[None],ss(.0036,.0010,dd)*(Y>q.V*.24)*(Y<q.V*.92)*.8); c=mix(c,cg2,k); m=np.maximum(m,k*.8); h+=.0010*k; mo=crescent(X,Y-q.V*.17,min(.017,q.V*.085)); k=ss(-.0005,.0006,mo); c=mix(c,ramp(.62+.25*(-(Y-q.V*.17)/.017),GR),k); m=np.maximum(m,k*.8); h+=.0010*k
    c=mix(c,cg,g); r=r+(.27-r)*g; m=np.maximum(m,g*(.80 if top else .70)); h+=.0014*g*np.sqrt(np.clip(1-(2*np.clip(d/tw,0,1)-.8)**2,0,1)); q.out(np.clip(c,0,1),r,m,h)
def crest(q):
    d=rimd(q); tw=.0095; t,x=q.t,(q.s-.5)*2; v=lit(q,.30,.32,.10,.8,.04)+.20*np.exp(-((t-.22)/.2)**2)*(1-.5*x*x)-.12*ss(.5,1,t)+.4*np.clip(q.edge,0,1)*(d>tw); c=ramp(v,BLUE); r=.34*np.ones(q.n,np.float32); m=np.full(q.n,.3,np.float32); h=0*r
    X,Y=(q.s-.5)*q.U,(q.t-.50)*q.V; R_=min(.034,q.V*.30); mo=crescent(X,Y,R_); g=ss(-.0005,.0007,mo); hal=band(np.hypot(X,Y)-R_*1.22,.0011,.0006)
    for sg in (1,-1):
        for i in range(3): y0=(-.013+.013*i); w_=.0030*np.clip((np.abs(X)-R_*1.35)/.010,0,1)*np.clip((R_*3.2-.010*i-np.abs(X))/.045,0,1); g=np.maximum(g,ss(.0007,-.0003,np.abs(Y-y0-.004*np.sin(X*70))-w_)*(X*sg>R_*1.35)*(w_>.0002))
    c=mix(c,hx('050814')[None],np.clip(ss(tw+.003,tw+.0006,d)+.0*g,0,1)*.85); c=mix(c,hx('6fb1ff')[None],band(d-tw-.006,.0009,.0007)*.45); c=mix(c,ramp(.58+.30*np.clip(-Y/R_,-1,1)+.12*(q.N@LP),GR),np.maximum(g,hal*.9)); k=1-ss(tw-.0004,tw+.0005,d); c=mix(c,goldc(q,d/tw),k); gg=np.maximum(np.maximum(g,hal),k); q.out(np.clip(c,0,1),r-.07*gg,np.maximum(m,gg*.8),h+.0011*g+.0014*k)
P_['plate'],P_['crest']=plate,crest
# ---------------------------------------------------------------- cloth
SCF=dict(A=['01040f','04113c','0a318e','2272de','8ccaff'],B=['010208','040b20','0a1c4c','1d4596','74aef2'],C=['01040f','04113c','0a318e','2272de','8ccaff'])[VAR]
def scarf(q):
    v=lit(q,.33,.24,.24,.62,.02)+.12*np.clip(q.edge,0,1)-.26*np.clip(q.pit,0,1); d=q.dv if q.p['wrap'] else np.minimum(q.du,q.dv); c=ramp(v,SCF); e=band(d-.0075,.0016,.0008); r=.72*np.ones(q.n,np.float32); m=0*r; h=0*r; c=mix(c,ramp(.45+.45*v,GR),e*.95); m=e*.7; h=.0005*e; c=mix(c,ramp(v-.18,SCF),ss(.0062,.0050,d)*.8); q.out(np.clip(c,0,1),r-.3*e,m,h)
def scarft(q):
    v=lit(q,.40,.24,.32,.72,.05); t=q.t; c=ramp(v,SCF); c=mix(c,ramp(v,['03081e','0a1a4c','163a96','3f7fe0','b9dcff']),ss(.35,.80,t)); d=q.du; x=(q.s-.5)*q.U; y=t*q.V; L_=q.V; r=.72*np.ones(q.n,np.float32)
    g=np.maximum(band(d-.0050,.0016,.0007),band(L_-y-.010,.0034,.0008)); g=np.maximum(g,band(L_-y-.022,.0012,.0007))
    for k,(dy,o) in enumerate(((.060,.42),(.108,.62),(.150,.85))):   # the moon, filling
        R_=.0145-.0015*k; Y=y-(L_-dy); mo=np.minimum(R_-np.hypot(x,Y),np.hypot(x-o*R_*.95,Y+o*R_*.5)-R_*.86); g=np.maximum(g,ss(-.0004,.0006,mo))
    c=mix(c,ramp(.38+.50*v,GR),g); q.out(np.clip(c,0,1),r-.32*g,.75*g,.0006*g)
P_['scarf'],P_['scarft'],P_['scarft_in']=scarf,scarft,lambda q:q.out(ramp(lit(q,.22,.18,.42,.85,.05),SCF),.8,0,0)
SHIRT=['020306','05080f','0a1120','16243f','4c6a98']
def navy(q):
    V,F=q.p['V0'],np.asarray(q.p['F']); E=np.sort(np.concatenate([F[:,[i,(i+1)%4]] for i in range(4)]),1); e,n=np.unique(E,axis=0,return_counts=True); e=e[n==1]; X=np.concatenate([V[e[:,0]]*(1-k)+V[e[:,1]]*k for k in np.linspace(0,1,9)]); cuff=X[np.abs(X[:,0])>.24]; d=cKDTree(cuff).query(q.P)[0]
    P=q.P; fh,fk=shirtfolds(P); v=lit(q,.28,.27,.34,.85,.10)+.34*(fk-.62); x_=np.abs(P[:,0]); v=v+.10*ss(.12,.24,x_); c=ramp(v,SHIRT); r=np.full(q.n,.76,np.float32); m=np.zeros(q.n,np.float32)
    # a woven lattice you only see when the light catches it: long diamonds with a small moon in each
    dw,dh=.030,.052; A_=P[:,0]/dw+P[:,2]/dh; B_=P[:,0]/dw-P[:,2]/dh; la=np.minimum(np.abs(((A_)%1)-.5),np.abs(((B_)%1)-.5)); i_,j_=np.floor(A_+.5),np.floor(B_+.5); cx,cz=(i_+j_)*.5*dw,(i_-j_)*.5*dh; mo_=crescent(P[:,0]-cx,-(P[:,2]-cz),.0068); wv=np.maximum(band(.5-la-.0,.030,.02)*0+ss(.045,.018,np.minimum(np.abs((A_%1)-.5),np.abs((B_%1)-.5)))*.75,ss(-.0004,.0006,mo_)); wv=wv*ss(.225,.200,x_)*ss(1.02,1.06,P[:,2]); c=mix(c,ramp(v+.15,SHIRT),wv*.75); r=r-.20*wv
    # waves only at the ends of the sleeves
    w=scales(q.u,q.v,.034,.0145); k=ss(.105,.035,d); ln=np.maximum(np.maximum(band(w-.94,.06,.05),band(w-.62,.05,.05)),band(w-.30,.05,.05)); c=mix(c,ramp(v+.32,SHIRT),ln*k*.8)
    c=mix(c,ramp(v-.24,SHIRT),ss(.0245,.0235,d)); g=np.maximum(band(d-.0262,.0019,.0007),band(d-.0045,.0030,.0008))
    # the moon on his back
    z=P[:,2]-1.355; bk=(P[:,1]>.02)*(x_<.13); R_=.066; mo=crescent(P[:,0],-z,R_); g2_=np.maximum(ss(-.0008,.0010,mo),band(np.hypot(P[:,0],z)-R_*1.16,.0018,.0008))*bk
    for i in range(3): yy=z-(-.018-.016*i); g2_=np.maximum(g2_,ss(.0008,-.0004,np.abs(yy-.005*np.sin(P[:,0]*45+i))-.0034*np.clip((x_-R_*1.24)/.012,0,1)*np.clip((.150-.012*i-x_)/.05,0,1))*(x_>R_*1.24)*(x_<.150)*(P[:,1]>.02))
    g=np.maximum(g,g2_); c=mix(c,ramp(.34+.62*v,GR),g); q.out(np.clip(c,0,1),r-.36*g,.75*g,.55*fh.astype(np.float32)+.0006*g)
P_['navy']=navy
def lapel(q):
    d=q.du; v=lit(q,.26,.24,.25,.85,.05); c=ramp(v,['04060f','0a1230','15275c','2f55a8','86b2f0']); g=np.maximum(band(d-.0048,.0036,.0007),band(d-.0128,.0010,.0006)); x=np.minimum(d/.0084,1); c=mix(c,goldc(q,x),g); q.out(c,.62-.3*g,.78*g,.0008*g)
P_['lapel']=lapel
def pants(q):
    P=q.P; a=np.arctan2(P[:,1],np.abs(P[:,0])-.1); v=lit(q,.30,.34,.55,.85,.07)+.06*np.sin(P[:,2]*16+2); c=ramp(v,['05060e','0d1126','1c254a','3d5796','9fc0f0']); s_=band(a+.10,.17,.012); zq=P[:,2]; ka=ss(.70,.56,zq); ws=scales(a*.115,zq,.050,.020); lq=np.maximum(np.maximum(band(ws-.93,.06,.04),band(ws-.62,.05,.05)),band(ws-.30,.05,.05)); c=mix(c,ramp(v+.24,['05060e','0d1126','1f3a7c','3f78d8','9fd0ff']),lq*ka*.75); r=.80*np.ones(q.n,np.float32); m=0*r; ed=band(np.abs(a+.10)-.17,.024,.010); zz=P[:,2]; hx_=np.abs(((zz/.052)%1)-.5)*.052+np.abs(a+.10)*.10; dia=band(hx_-.0125,.0018,.0008)*s_; c=mix(c,ramp(v+.10,BLUE),s_*.85); g=np.clip(ed+dia,0,1); c=mix(c,ramp(.32+.60*v,GR),g*.95); q.out(np.clip(c,0,1),r-.3*g,.7*g,.0005*g)
P_['pants']=pants
def maskc(q):
    v=lit(q,.26,.24,.55,.85,.03); d=q.t*q.V; c=ramp(v,['030409','090d1a','141d38','2f4678','8db4ee'] if VAR!='C' else ['040405','0c0d12','1a1d26','414857','a9b4c8']); wv=.5+.5*np.sin(q.u*2600)*np.sin(q.v*2600); c=c*(.965+.07*wv)[:,None]; e=band(d-.0030,.0011,.0006); c=mix(c,ramp(.55+.4*v,GR if VAR=='C' else SCF),e*.95); mo=0*d
    if VAR=='C':
        X=q.P[:,0]-.0475; Z=q.P[:,2]-1.668; mo=ss(-.0004,.0004,np.minimum(.0098-np.hypot(X,Z),np.hypot(X-.0040,Z-.0034)-.0084))*(q.P[:,1]<-.03); c=mix(c,ramp(.62+.3*v+12*Z,GR),mo)
    q.out(np.clip(c,0,1),.70-.1*e-.3*mo,(e*(VAR=='C')+mo).clip(0,1)*.75,.0005*e+.0006*mo+.00003*wv)
P_['mask']=maskc
def coat2(q,inn=False):
    d=border(q,0,0); t=q.t; wob=fbm(p2(q.u,q.v),5,3,.5,4)-.5; v=lit(q,.30,.18,.46,.85,.06)
    if inn: c=ramp(v-.02,SCF); g=band(d-.006,.0018,.0009); c=mix(c,ramp(.3+.6*v,GR),g); q.out(np.clip(c,0,1),.7-.3*g,.7*g,0); return
    v=v+.16*ss(.15,1.,t+wob*.3); c=ramp(v,SHIRT); c=mix(c,ramp(v,SCF),.75*ss(.62,1.0,t+wob*.35)); w=scales(q.u,q.v,.058,.0235); k=ss(.50,.92,t+wob*.5); ln=np.maximum(np.maximum(band(w-.93,.06,.04),band(w-.62,.05,.04)),band(w-.30,.05,.04)); c=mix(c,ramp(v+.42,SCF),ln*k*.85)
    c=mix(c,ramp(v-.22,SHIRT),1-ss(.0165,.0180,d)); g=np.maximum(band(d-.0180,.0016,.0008),band(d-.0045,.0036,.0008)); c=mix(c,np.where((d<.0095)[:,None],goldc(q,np.clip(d/.0085,0,1)),ramp(.35+.6*v,GR)),g); q.out(np.clip(c,0,1),.70-.34*g,.75*g,.0008*g)
P_['coat']=coat2; P_['coat_in']=lambda q:coat2(q,True)
def apron(q):
    d=border(q,0,0); t=q.t; v=lit(q,.28,.18,.42,.85,.05)+.08*t; c=ramp(v,['04060f','0b1330','172b64','3158ac','8cb8f4']); x=(q.s-.5)*q.U; y=(t-.66)*q.V; R_=min(.050,q.U*.34); mo=crescent(x,y,R_); g=np.maximum(ss(-.0008,.0010,mo),band(np.hypot(x,y)-R_*1.17,.0016,.0008)); 
    for i,(yy,hw,sh) in enumerate(((R_*1.42,.052,.006),(R_*1.72,.038,-.006),(R_*2.0,.022,.004))): g=np.maximum(g,ss(.0008,-.0004,np.abs(y-yy-.005*np.sin((x-sh)*55))-.0030*np.sqrt(np.clip(1-((x-sh)/hw)**2,0,1)))*(np.abs(x-sh)<hw))
    c=mix(c,ramp(.36+.56*v,GR),g); e=np.maximum(band(d-.0045,.0036,.0008),band(d-.0135,.0012,.0007)); c=mix(c,goldc(q,np.clip(d/.0085,0,1)),e); g=np.maximum(g,e); q.out(np.clip(c,0,1),.66-.32*g,.76*g,.0009*g)
P_['apron']=apron
_sash=P_['sash']
def sash(q):
    v=lit(q,.36,.24,.55,.85,.06); c=ramp(v,['1c1c1c','4a4a4a','8c8c8c','cfcfcf','ffffff'])*.92; r=np.full(q.n,.62,np.float32); m=0*r; h=0*r
    if q.p['name'][:5]!='sashw' and q.p['mat']=='sash':
        d=(1-q.t)*q.V; e=q.du; g=np.maximum(np.maximum(band(d-.005,.0042,.0008),band(d-.060,.0020,.0008)),band(e-.005,.0016,.0007)*(d>.002)); z=((q.u/q.U*4)%1-.5); g=np.maximum(g,band(np.abs(z)*.044+(d-.044),.0032,.0008)*(d<.058)*(d>.012)); c=mix(c,ramp(.36+.56*v,GR),g); r=r-.3*g; m=.75*g; h=.0006*g
    q.out(np.clip(c,0,1),r,m,h)
P_['sash']=P_['sash_in']=sash
P_['lining']=lambda q:q.out(ramp(lit(q,.46,.24,.34,.8,.04),['3a2c26','8c7660','dcc9a4','fff2d6']),.8,0,0)
P_['apron_in']=P_['lining2']=lambda q:q.out(ramp(lit(q,.40,.20,.36,.85,.05),['070c1a','142145','25407e','4c74c0']),.8,0,0)
def wrapc(cols,per,sl,seed):
    def f(q):
        a=q.t*q.V/per+q.s*sl; k=np.floor(a); x=a-k; fr=np.modf(np.abs(np.sin(k*12.98+seed))*437.5)[0]; v=lit(q,.36,.26,.22,.85,.04)+.10*(fr-.5)+.26*np.exp(-((x-.45)/.28)**2)-.32*ss(.16,.0,x); q.out(np.clip(ramp(v,cols),0,1),.82,0,.0022*ss(0,.12,x)*(1-.4*x))
    return f
P_['linen']=wrapc(['3a2a22','8a705a','d9c19a','fff3d8'],.027,1.0,2); P_['linen2']=wrapc(['05060f','141a34','2c3a6c','6d8cd0'],.036,1.0,6)
P_['obi']=lambda q:(lambda v,g:q.out(np.clip(mix(ramp(v,['04050c','0d1228','1c2c60','4670c0']),ramp(.4+.5*v,GR),g),0,1),.6-.3*g,.75*g,.0006*g))(lit(q,.3,.24,.2,.85,.04),band(q.dv-.0045,.0032,.0008))
# ---------------------------------------------------------------- leather, boots, cords
def leather(q,cols=('1c0d08','4a2614','8a4d26','d08a4a'),st=True):
    v=lit(q,.32,.26,.2,.85,.10)+.35*np.clip(q.edge,0,1); d=np.minimum(q.du if not q.p['wrap'] else 9,q.dv if q.p['wrap'] or q.V<.2 else 9); v=v+.22*band(d-.0016,.0012,.0008); c=ramp(v,cols); h=0*v
    if st: run=q.v if q.U<q.V else q.u; k=band(((run/.0095)%1)-.5,.30,.08)*band(d-.0050,.0011,.0006); c=mix(c,hx('f0cf8a')[None],k*.8); h=.0006*k
    return c,.52-.1*np.clip(v,0,1),h
P_['leather']=lambda q:(lambda c,r,h:q.out(np.clip(c,0,1),r,0,h))(*leather(q))
def boot(q):
    P=q.P; v=lit(q,.28,.32,.28,.85,.06)+.3*np.clip(q.edge,0,1); c=ramp(v,['05060f','10162e','26376c','5c86d0']); z=P[:,2]+.10*np.clip(-(P[:,1]+.02),-.2,.05); k=1-ss(.050,.053,z); c2=ramp(v+.05,['1c0d08','4a2614','8a4d26','d08a4a']); c=mix(c,c2,k); ln=band(z-.0535,.0020,.0007); c=mix(c,ramp(.4+.5*v,GR),ln); q.out(np.clip(c,0,1),.62-.25*ln,.7*ln,.0008*ln)
P_['boot']=boot
# ---------------------------------------------------------------- straw: broad golden rings, bright ribs, one dark blue band at the brim
STR=['26120a','5e3514','a8742e','deb468','fbe8bc']
def straw(q,inn=False):
    r,th=q.r,q.th; R0=q.p['size'][0]; rr=r*R0; n=fbm(np.stack([np.cos(th)*2.2,np.sin(th)*2.2,rr*3],1),9,3,.5,2)-.5; k=150; a=th/6.2832*k*np.maximum(1,np.round(r*2)); i=np.floor(a); fr=np.modf(np.abs(np.sin(i*12.9898))*437.58)[0]; fib=np.abs((a%1)-.5)*2; ring=.0195; x=(rr/ring)%1; ri=np.abs(((th/6.2832*10)%1)-.5)*6.2832/10*rr
    v=lit(q,.30,.20,.16,.80,.0)+.14*n+.10*(fr-.5)+.10*(1-fib)+.16*np.exp(-((x-.45)/.28)**2)-.22*np.exp(-((np.minimum(x,1-x))/.09)**2)+.20*ss(.85,.15,r)-.10; h=.0009*np.exp(-((x-.5)/.34)**2)+.0004*(1-fib)
    if inn: ri=np.abs(((th/6.2832*16)%1)-.5)*6.2832/16*rr; v=v*.75-.10+.30*band(ri,.0028,.0010); q.out(np.clip(ramp(v,STR),0,1),.8,0,h+.002*band(ri,.0028,.0010)); return
    rb=band(ri,.0030,.0009)*(r>.17); v=v+.34*rb-.22*band(ri-.0055,.0022,.0012)*(r>.17)*(1-rb); c=ramp(v,STR); m=0*v; rg=np.full(q.n,.66,np.float32)
    u=((th-1.1)/6.2832)%1; dry=fbm(np.stack([rr*60,u*2.5,0*r],1),1.6,4,.6,9); b=band(r-.50-.03*np.sin(u*6.28),.135*(1-.50*ss(.35,1,u)),.012)*(u<.95)*ss(.14+.46*ss(.5,.95,u),.24+.46*ss(.5,.95,u),dry+.12); c=mix(c,ramp(v-.02,['04071a','0a1540','17337e','4a7cd2']),b*.94)   # one stroke of the brush round the crown
    d=(1-r)*R0; bd=ss(.0300,.0288,d); c=mix(c,ramp(v-.06,['04071a','0a1744','183a86','5c93e6']),bd); y=np.maximum(band(d-.0300,.0020,.0008),band(d-.0055,.0024,.0008)); y=np.maximum(y,band(((th/6.2832*36)%1)-.5,.13,.03)*band(d-.0178,.0055,.0010)); c=mix(c,ramp(.30+.60*v+.1,GR),y); q.out(np.clip(c,0,1),rg-.36*y,.78*y,h*(1-bd)+.0011*rb+.0006*y)
P_['straw'],P_['strawin']=straw,lambda q:straw(q,True)
def goldrim(q): a=(q.t*q.V/.0135+q.s*1.0); x=np.abs(a%1-.5)*2; v=lit(q,.34,.34,.1,.7,.0)+.22*(1-x*x)-.12; c=ramp(v,STR); g=band(((q.t*q.V/.0857)%1)-.5,.10,.02); c=mix(c,ramp(v+.1,GR),g); q.out(np.clip(c,0,1),.6-.3*g,.8*g,.0010*(1-x*x)*(1-g)+.0014*g)
P_['goldrim']=goldrim
def gold3(q):
    v=.34+.34*(q.N@LP)+.42*np.clip(q.edge,0,1)-.40*np.clip(q.pit,0,1)+.12*np.clip(q.fold,-1,1); v=v*(.45+.55*np.clip(q.ao*1.6,0,1)); p=q.p; m=.85*np.ones(q.n,np.float32); h=0*m; r=.26*np.ones(q.n,np.float32); c=ramp(v+.06,GR)
    if p['name'] in('buckle','charm','pomcap'):
        x,y=q.s,q.t; k=ss(-.012,.012,crescent(x,y,.62)); bg=(q.r<.80)*(1-k); c=mix(c,ramp(.34-.3*y,SCF),bg*.97); c=mix(c,ramp(.62-.38*y,GR),k); c=mix(c,hx('3a1c06')[None],band(q.r-.82,.022,.012)*.9); ry=band((q.th/6.2832*24)%1-.5,.10,.05)*(q.r>.86); c=mix(c,c*.35,ry*.7); h=.0018*k-.0008*band(q.r-.82,.022,.012); m=m*(1-bg*.9)
    elif p['round'] is None: d=q.dv; g=band(d-.0050,.0012,.0007); c=mix(c,c*.25,g*.9); h=-.0008*g
    q.out(np.clip(c,0,1),r,m,h)
P_['gold']=gold3
P_['tassel']=lambda q:(lambda st,v,g:q.out(np.clip(mix(ramp(v,SCF),ramp(v+.1,GR),g),0,1),.7-.35*g,.8*g,.0012*st))(fbm(np.stack([np.cos(q.s*6.2832)*.4,np.sin(q.s*6.2832)*.4,q.t*.05],1),26,3,.6,4),lit(q,.42,.22,.1,.7,.0)+.5*(fbm(np.stack([np.cos(q.s*6.2832)*.4,np.sin(q.s*6.2832)*.4,q.t*.05],1),26,3,.6,4)-.45),ss(.31,.285,q.t))
# ---------------------------------------------------------------- the man: smooth painted skin
SKN=dict(A=['2c1822','78463f','c88e74','efc0a0','ffeadb'],B=['241420','643a3a','b0785f','deac8a','ffe2c8'],C=['2e1a26','844f4a','d6a087','f6ceb3','fff2e8'])[VAR]
def skin(q,P,b=.32):
    v=lit(q,b,.20,.20,.70,.0); a=np.clip(q.ao*1.5,0,1); c=ramp(v+.02*(fbm(P,40,2,.5,3)-.5),SKN); return c,.50*np.ones(q.n,np.float32),0*v,a
def face(q):
    P=q.Plo; x,y,z=P[:,0]*100,P[:,1]*100,P[:,2]*100; ax=np.abs(x); sg=np.sign(x); front=ss(-6,-11,y); EZ=D['EC0'][1][2]*100
    v=lit(q,.52,.10,.14,.62,.0)-.18*ss(5.0,7.4,ax)*front-.13*g2(ax,z,1.62,EZ+.1,.55,1.5)*front-.10*g2(ax,z,1.35,EZ-2.1,.4,1.0)*front
    v=v+.30*np.exp(-(x/.26)**2)*ss(EZ-4,EZ-2,z)*ss(EZ+1.6,EZ+.2,z)+.20*g2(ax,z,4.3,EZ-2.0,1.5,.50)+.10*g2(ax,z,3.0,EZ-1.45,1.3,.25); c=ramp(v,SKN); c=mix(c,hx('c8584e')[None],(VAR!='B')*.20*g2(ax,z,3.9,EZ-2.7,2.0,.9)*front+(VAR!='B')*.40*ss(6.6,7.3,ax)*ss(-9,-6,y)*(z>167)); r=.44*np.ones(q.n,np.float32); h=0*r
    INK=hx('07050a'); K=dict(A=0,B=1,C=2)[VAR]
    for s in (1,-1):
        X,U,L_=D['LID'][s]; ok=~np.isnan(U); X,U,L_=X[ok]*100,U[ok]*100,L_[ok]*100; ec=D['EC0'][s]*100; dx=(x-ec[0]); m=(sg==s)*(y<-8.5); o=dx*s; oo=np.sort(X*s); srt=np.argsort(X*s); Us,Ls=gaussian_filter(U[srt],1.0),gaussian_filter(L_[srt],1.0); u=ec[2]+np.interp(o,oo,Us); l=ec[2]+np.interp(o,oo,Ls); o0,o1=oo[0],oo[-1]; zc0=(Us[0]+Ls[0])/2; zc1=(Us[-1]+Ls[-1])/2; ins=ss(o0-.10,o0+.2,o)*ss(o1+.15,o1-.25,o)
        # the socket: deep and cool under the brow, by the nose and past the outer corner
        zz=z-ec[2]; sk=np.clip(.95*g2(o,zz,-.2,.72,1.9,.42)+.85*g2(o,zz,-1.55,.25,.50,.80)+.42*g2(o,zz,.1,-.72,1.3,.24)+.55*g2(o,zz,1.9,.45,.8,.45),0,1)*m; c=c*mix(np.ones((1,3),np.float32),np.array([[.30,.18,.24]],np.float32),sk*(1.,1.,.85)[K])
        # the fold of the lid, one clean line that follows it
        fz=z-(u+.30+.05*np.sin((o-o0)/(o1-o0)*np.pi)); c=mix(c,hx('260d14')[None],ss(.055,.015,np.abs(fz))*ss(o0+.05,o0+.7,o)*ss(o1+.45,o1-.3,o)*.80*m); c=mix(c,hx('ffcfae')[None],band(z-(u+.17),.045,.05)*ss(o0+.5,o0+1.1,o)*ss(o1-.1,o1-.7,o)*(.30,.10,.42)[K]*m)
        # the dark along the upper lid, thicker outward, running on into a short wing
        th=np.interp(o,[o0,o0+.5,0,o1-.4,o1],[.05,.09,.13,.19,.20]); lin=ss(th+.03,th-.03,z-u)*(z>u-.45)*(z>l-.02)*ss(o0-.10,o0+.05,o)*ss(o1+.10,o1-.05,o); c=mix(c,INK[None],np.clip(lin,0,1)*.98*m)
        w1=(o1-.35,ec[2]+np.interp(o1-.35,oo,Us)+.09); wl,t,_=seg(o,z,curve([w1,(o1+.05,ec[2]+zc1+.12),(o1+.42,ec[2]+zc1+.30),(o1+(.70,.85,.60)[K],ec[2]+zc1+(.50,.62,.36)[K])])); c=mix(c,INK[None],ss(.03,-.03,wl-np.interp(t,[0,.4,1],[.13,.10,.0]))*.98*m); ic,t,_=seg(o,z,[(o0+.12,ec[2]+zc0+.03),(o0-.30,ec[2]+zc0-.24)]); c=mix(c,INK[None],ss(.03,-.03,ic-.085*(1-t))*.95*m)
        lo=ss(.025,-.025,np.abs(z-l+.05)-np.interp(o,[o0,-.3,.6,o1],[.055,.02,.045,.10]))*ins; c=mix(c,hx('16080c')[None],lo*(.92,.95,.75)[K]*m); c=mix(c,hx('ffd2b4')[None],.36*band(z-l+.27,.05,.06)*ss(-.9,-.2,o)*ss(1.4,.7,o)*m*(1,.3,1)[K])
        # the brow: heavy hair laid outward, low by the nose, sharp at its end
        bl=curve([[(-1.62,.52),(-.95,.86),(.10,1.26),(1.10,1.58),(1.95,1.62),(2.85,1.22)],[(-1.66,.34),(-.95,.66),(.10,1.08),(1.10,1.48),(2.05,1.66),(3.0,1.40)],[(-1.50,.86),(-.75,1.10),(.25,1.42),(1.15,1.62),(1.95,1.56),(2.75,1.12)]][K]); d,t,sd=seg(o,zz,bl); wd=np.interp(t,[0,.05,.25,.55,.80,1],[[.10,.20,.27,.24,.14,.0],[.12,.25,.33,.29,.17,.0],[.07,.16,.21,.19,.11,.0]][K]); dirx=(o*.90+zz*.42); acr=(-o*.42+zz*.90); k=fbm(np.stack([dirx*.8,acr*9,0*o],1),1.3,3,.6,7+s); e=ss(.07,-.06,d-wd*(.78+.55*(k-.30)))*ss(-.02,.10,t+.10*k)
        if s>0 and K!=1: e=e*(1-band(o-1.22-.20*(zz-1.5),.065,.03))              # the old cut through his left brow
        c=c*(1-.42*ss(.42,.0,d-wd)*m)[:,None]; bc=(['05060c','0c0f1a','2a3248'],['040408','0a0b12','1c2234'],['0a0c14','222838','66738e'])[K]; c=mix(c,ramp(.15+.75*k,bc),np.clip(e,0,1)*.97*m); h=h+.0004*e*(.4+k)*m
        if s>0 and K!=1:
            for pts in ([(1.55,2.9),(1.36,2.1),(1.24,1.35)],[(.80,-.85),(.62,-1.7),(.60,-2.7)]): cu,tc,_=seg(o,zz,curve(pts)); k1=ss(.030,-.020,cu-(.012+.045*np.sin(np.pi*np.clip(tc,0,1)))); c=mix(c,c*np.array([.72,.45,.45],np.float32),ss(.20,.0,cu)*.6*m); c=mix(c,hx('f2bfae')[None],k1*.70*m)
    # the hat's shade falls over the brow with a clear edge
    e0=EZ+(.85,-2.2,1.65)[K]+.05*ax**1.3-.10*x; hs=ss(e0-.55,e0+.45,z)*(1-ss(0,.0,z)*0); hs=np.maximum(hs,(.45,.86,.25)[K]*ss(e0-3.2,e0,z)); c=c*mix(np.ones((1,3),np.float32),np.array([[.23,.26,.40]],np.float32),hs*(.88,.97,.80)[K])
    HL=np.array([[0,20],[12,21.5],[24,25],[34,31],[46,30],[56,24],[63,8],[70,-18],[74,-34],[79,-26],[84,-2],[95,7],[108,3],[118,-13],[128,-32],[140,-44],[160,-48],[180,-49]],float); hr=P-np.asarray(D['HC00']); hth=np.degrees(np.arctan2(hr[:,0],-hr[:,1])); hph=np.degrees(np.arcsin(hr[:,2]/np.linalg.norm(hr,axis=1))); hd_=hph-np.interp(np.abs(hth),HL[:,0],HL[:,1]); ear=ss(6.6,7.3,ax)*ss(-9,-6,y)*(z>167)*(z<175)
    s1=fbm(np.stack([hth*.055,hph*.006,0*hth],1),9,3,.6,21); root=ss(-6.0,-1.0,hd_+13*(s1-.5))*ss(1.60,1.64,P[:,2])*(1-ear); c=mix(c,ramp(.2+.5*s1,HRC[:3] if VAR!='C' else ['07080e','141824','2c3448']),np.clip(root*.98,0,.98)); r=r+.30*root; q.out(np.clip(c,0,1),np.clip(r,.28,.8),0,h)
P_['face']=face; P_['armskin']=lambda q:(lambda c,r,h,a:q.out(np.clip(c,0,1),r,0,h))(*skin(q,q.P,.33))
def hide(q,c0,stitch=True,ins=.0045): c,r,h=leather(q,('05060f','141a34','2c3a6c','6d8cd0'),False); return c,np.full(q.n,.55,np.float32),h
def eye(q):
    K=dict(A=0,B=1,C=2)[VAR]; x,z=q.s,q.t-.062; r=np.hypot(x,z); th=np.arctan2(z,x); R0=(.395,.35,.405)[K]; k=r/R0; f=fbm(np.stack([np.cos(th)*4,np.sin(th)*4,k*.3],1),7,3,.6,5); f2=fbm(np.stack([np.cos(th)*9,np.sin(th)*9,k*.2],1),7,2,.6,8)
    c=mix(hx(('c4cede','56698a','d8d2cc')[K])[None],hx(('5a6684','141c30','7c6c70')[K])[None],ss(.40,.95,np.abs(q.s)))
    cols=(['020a1e','0a3a90','1f86e8','7fd4ff','eafaff'],['01235e','0a5fd8','2fb0ff','9be8ff','f2fdff'],['1e0a02','7a3404','d8820e','ffc83c','fff2b0'])[K]
    v=.30-.62*z/R0+.42*(f-.4)+.26*(f2-.4)+.30*np.exp(-((k-.52)/.15)**2); 
    if K==1: v=.92-.62*k+.18*(f-.4)
    ir=ramp(np.clip(v,0,1),cols); ir=mix(ir,hx(('01040e','0a3c80','120502')[K])[None],ss(.74,.95,k)*(.95,.7,.95)[K]); ir=mix(ir,hx(('010309','00060f','080201')[K])[None],ss((.38,.24,.38)[K],(.31,.18,.31)[K],k)); c=mix(c,ir,ss(1.05,.96,k)); c=c*(1-(.50,.0,.50)[K]*band(k-1.06,.05,.05))[:,None]
    ed=D['LID'][1]; up=ss(-.26,.17,z+.062); c=c*(1-(.78,.30,.70)[K]*up)[:,None]; cl=ss(.075,.052,np.hypot((x+.135)*.9,z-.020)); c2=ss(.050,.028,np.hypot(x-.13,(z+.150)*1.2)); w=np.maximum(cl,.55*c2)*(1,.0,1)[K]; c=mix(c,np.ones((1,3),np.float32),w); gl=ss(1.0,.80,k)*(k>.34); q.out(np.clip(c,0,1),(.09,.25,.09)[K],0,0,1,np.clip(.55*w+(.34*gl*ss(.35,-.6,z/R0),.80*ss(1.02,.45,k)*(k>.22)+.04,.26*gl*ss(.35,-.6,z/R0))[K]+.02,0,1))
P_['eye']=eye
exec(open('/tmp/work/k3/paint4.py').read())
