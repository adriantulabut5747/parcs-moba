"""Kalpe's own face: pushes and pulls on the bare head, one brush after another."""
import numpy as np
a=np.load('/tmp/work/k3/body.npz'); V=a['v'].copy(); F=a['f']
X,Y,Z=0,1,2
EYE=np.array([.0320,-.1347,1.7224]); ER=.0158
head=V[:,2]>1.55
def fall(d): d=np.clip(1-d,0,1); return d*d*(3-2*d)
def w_at(c,r,p=None):
    p=V if p is None else p; r=np.broadcast_to(np.asarray(r,float),(3,)); return fall(np.sqrt((((p-c)/r)**2).sum(1)))*head
def both(c): c=np.array(c,float); return [c] if abs(c[0])<1e-6 else [c,c*[-1,1,1]]
def move(c,r,d):
    global V
    D=np.zeros_like(V)
    for q in both(c):
        s=np.sign(q[0]) if q[0] else 1
        dd=np.array(d,float); dd=dd*[s,1,1] if q[0] else dd
        D+=w_at(q,r)[:,None]*dd
    V=V+D
def scale(c,r,s,about=None):
    global V
    D=np.zeros_like(V)
    for q in both(c):
        o=q if about is None else np.array(about,float)*([1,1,1] if q[0]>=0 else [-1,1,1])
        D+=w_at(q,r)[:,None]*((V-o)*(np.asarray(s,float)-1))
    V=V+D
def rot(c,r,ax,deg):
    global V
    D=np.zeros_like(V)
    for q in both(c):
        t=np.radians(deg)*(1 if q[0]>=0 or ax==0 else -1); p=V-q; i,j=[(1,2),(2,0),(0,1)][ax]
        n=p.copy(); n[:,i]=p[:,i]*np.cos(t)-p[:,j]*np.sin(t); n[:,j]=p[:,i]*np.sin(t)+p[:,j]*np.cos(t)
        D+=w_at(q,r)[:,None]*(n-p)
    V=V+D
# ---- the skull: a little narrower at the temples, a longer straight jaw
scale((0,-.03,1.72),(.14,.20,.16),(.955,1,1))
move((0,-.10,1.80),(.10,.10,.06),(0,.004,.0))             # forehead slopes back
# cheeks in, cheekbones out
move((.058,-.095,1.652),(.030,.06,.034),(-.0065,.004,0))    # hollow under the cheekbone
move((.056,-.118,1.690),(.022,.03,.018),(.0022,-.0030,.001))   # cheekbone
move((.030,-.150,1.690),(.020,.02,.016),(0,-.0012,0))
# jaw: angle square, line crisp, chin forward
move((.058,-.050,1.622),(.026,.040,.026),(.0030,.004,-.003))
move((.040,-.110,1.605),(.026,.040,.020),(-.0030,0,-.001))
move((0,-.150,1.612),(.024,.03,.024),(0,-.0052,-.0025))
scale((0,-.150,1.606),(.030,.03,.018),(1.10,1,1))
move((0,-.158,1.628),(.022,.014,.008),(0,.0020,0))          # dip under the lower lip
# nose: slim, straight bridge, neat wings
scale((0,-.160,1.680),(.034,.040,.030),(.76,1,1))
scale((0,-.160,1.712),(.022,.030,.030),(.78,1,1))
move((0,-.158,1.722),(.010,.018,.020),(0,-.0055,0))
move((0,-.160,1.707),(.010,.016,.018),(0,-.0032,0))
move((0,-.178,1.680),(.012,.014,.012),(0,-.0010,.0016))
move((.013,-.160,1.671),(.007,.010,.007),(-.0005,.0005,.0010))
# brow: a strong ridge that sits low over the eye, lifting to the outside
move((.026,-.158,1.7405),(.022,.016,.0085),(0,-.0034,-.0026))
move((.050,-.140,1.7450),(.018,.020,.010),(.0012,-.0022,.0010))
move((.0125,-.156,1.7300),(.0075,.012,.011),(0,.0030,0))        # the hollow beside the bridge
# eyes: bigger, a little longer, outer corner up
scale(EYE,(.036,.030,.026),(1.32,1.0,1.78))
move((.0505,-.128,1.7205),(.013,.02,.012),(.0012,.0012,.0024))
move((.0160,-.146,1.7175),(.007,.014,.007),(-.0008,-.0005,-.0010))
# lower face: narrower toward the chin, a little shorter in the middle
low=fall((V[:,2]-1.600)/.045)*fall(np.maximum(0,V[:,1]+.055)/.05)*head; V[:,0]*=1-.115*low
mid=np.clip((1.695-V[:,2])/.05,0,1)*fall(np.maximum(0,V[:,1]+.09)/.06)*head*np.clip((V[:,2]-1.57)/.03,0,1); V[:,2]+=.0042*mid
# mouth: smaller, fuller, corners just up
scale((0,-.165,1.648),(.040,.030,.022),(.84,1,1.0))
move((0,-.170,1.6405),(.015,.012,.0070),(0,-.0024,.0004))
move((0,-.170,1.6555),(.013,.012,.0060),(0,-.0012,-.0002))
move((.0205,-.156,1.6475),(.008,.012,.007),(0,.0010,.0012))
# close the lips: what is just inside the slit meets in the middle
m=fall(np.abs(V[:,0])/.024)*fall(np.abs(V[:,2]-1.6480)/.0042)*(V[:,1]<-.150)*head; V[:,2]+=(1.6480-V[:,2])*m*.80
move((0,-.166,1.660),(.004,.008,.006),(0,.0010,0))          # groove above the lip
# the whole face a touch slimmer, jaw line cut cleaner, mouth a little softer
scale((0,-.10,1.67),(.12,.13,.13),(.955,1,1))
move((.046,-.085,1.612),(.022,.05,.016),(-.0020,0,-.0022))
move((.030,-.128,1.632),(.014,.02,.016),(-.0028,.0022,0))
move((0,-.170,1.6400),(.017,.012,.0055),(0,-.0014,-.0006))
hw=fall(np.clip((1.62-V[:,2])/.06,0,1)); V[:,0]*=1-.075*hw*head          # narrower head and face all over
jw=fall(np.abs(V[:,2]-1.615)/.045)*fall(np.maximum(0,V[:,1]+.10)/.07)*head; V[:,0]*=1-.05*jw
move((.030,-.140,1.7375),(.022,.014,.0055),(0,-.0008,-.0016))
# ears: smaller and flatter to the head
scale((.082,-.045,1.70),(.028,.045,.042),(.86,.90,.90),about=(.068,-.052,1.70))
# neck: sinewy, a touch slimmer
nk=np.exp(-((V[:,2]-1.56)/.05)**2)*(abs(V[:,0])<.10); V[:,0]*=1-.05*nk
np.savez('/tmp/work/k3/kbody.npz',v=V,f=F,uv=a['uv'],ft=a['ft'],jn=a['jn'],jp=a['jp'])
