from PIL import Image; import sys
O='/tmp/work/k3/out/kalpe'
for k,q in (('c',90),('n',90),('r',84)):
    im=Image.open(f'/tmp/work/k3/k_{k}.png'); im.save(f'{O}_{k}.webp',quality=q,method=4,exact=True,alpha_quality=80); im.resize((1024,1024),Image.LANCZOS).save(f'{O}_{k}_m.webp',quality=q-4,method=4,exact=True,alpha_quality=80)
