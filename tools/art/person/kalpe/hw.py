import json,struct,numpy as np
from PIL import Image,ImageDraw
b=open('out/kalpe.bin','rb').read(); n=struct.unpack('<I',b[:4])[0]; m=json.loads(b[4:4+n]); a=m['arrays']; bl=b[4+n:]
def A(k):
    d,w,o,c=a[k][:4]; dt={'Int16':np.int16,'Uint8':np.uint8,'Uint16':np.uint16,'Uint32':np.uint32,'Int8':np.int8}.get(d,None) or np.dtype(d); return np.frombuffer(bl,dt,c*w if c*w*np.dtype(dt).itemsize+o<=len(bl) else c,o).reshape(-1,w)
P=A('pos')[:,:3]/32767.
lo,hi=np.array(m['lo']),np.array(m['hi']); print(m['scale'],lo,hi,P.min(0),P.max(0))
P=A('pos')[:,:3]/32767.*m['scale']; print(P.min(0),P.max(0))
ji,jw=A('ji'),A('jw')/255.; B=[x[0] for x in m['bones']]; h=B.index('head'); W=(jw*(ji==h)).sum(1); ex=A('ex')
s=(ex[:,1]>128)&(P[:,1]>1.45)&(np.abs(P[:,0])<.02); s2=(ex[:,1]>128)&(P[:,1]>1.45)
im=Image.new('RGB',(1100,600),(20,20,20)); d=ImageDraw.Draw(im)
for q,ox,ax in((s,0,2),(s2,550,2)):
    for p,w in zip(P[q],W[q]):
        x=ox+(p[2]+.13)*1900; y=600-(p[1]-1.48)*1900; d.ellipse([x-3,y-3,x+3,y+3],fill=(int(255*w),int(255*(1-w)),90))
for k in range(0,12): y=600-k*.025*1900; d.line([0,y,1100,y],fill=(60,60,60)); d.text((2,y),str(round(1.48+k*.025,3)),fill=(200,200,200))
im.save('hw.png')
q=(ex[:,1]>128)&(np.abs(P[:,0])<.02)&(P[:,1]>1.60)&(P[:,1]<1.70)&(P[:,2]>.1)
o=np.argsort(-P[q][:,1])
for i in np.where(q)[0][o][::14]: print(P[i].round(3),[(B[ji[i,k]],round(float(jw[i,k]),2)) for k in range(4) if jw[i,k]>0])
