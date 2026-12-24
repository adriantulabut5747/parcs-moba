"""The two pictures the water reads: how far each spot is from the shore, and the lamps lying upside down in it.
python water.py lanterndeep   (after world.py, which leaves the lamps in the map file)"""
import json, math, struct, sys
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'world.py')).read()
exec(src[:src.rindex('\nmain()')])
AW, AH, PW, PH = 140.0, 72.0, 1120, 576
b = open(f'{D}/{NAME}.bin', 'rb').read()
i = b.index(b'{'); dep = json.JSONDecoder().raw_decode(b[i:].decode('latin1'))[0]
meta = dep.get('meta', dep)
x = (np.arange(PW) + 0.5) / PW * AW - AW / 2; y = (np.arange(PH) + 0.5) / PH * AH - AH / 2
X, Y = np.meshgrid(x.astype(np.float32), y.astype(np.float32))
ld = land(X, Y)
# true distance outside, from the outline itself
px = AW / PW
dist = np.where(ld > 0, -ND.distance_transform_edt(ld > 0) * px, ND.distance_transform_edt(ld <= 0) * px)
s = np.clip(0.5 - dist / 10, 0, 1)
Image.fromarray((s * 255 + 0.5).astype(np.uint8)).convert('RGB').save(f'{D}/{NAME}_s.webp', quality=94, method=6)
out = np.zeros((PH, PW, 3), np.float32)
W = -meta.get('water', -1.05)
for lx, h, lz, r, g, bl, e in meta['lamps']:
    zc = lz + (h + W) / math.tan(math.radians(50))
    c = np.array([r, g, bl], np.float32) * (e / 60) ** 0.6
    dx, dz = X - lx, Y - zc
    core = np.exp(-(dx / 0.20) ** 2 - (dz / 0.42) ** 2) * 0.95
    glow = np.exp(-np.sqrt((dx / 0.42) ** 2 + (np.where(dz > 0, dz / 1.7, dz / 0.8)) ** 2)) * 0.16
    pool = np.exp(-((X - lx) ** 2 + (Y - lz) ** 2) / 10.0) * 0.012
    out += (core + glow + pool)[..., None] * c
out = 1 - np.exp(-out * 1.5)
Image.fromarray((np.sqrt(np.clip(out, 0, 1)) * 255 + 0.5).astype(np.uint8)).save(f'{D}/{NAME}_w.webp', quality=92, method=6)
print('water', len(meta['lamps']), 'lamps', os.path.getsize(f'{D}/{NAME}_w.webp') // 1024, 'KB', os.path.getsize(f'{D}/{NAME}_s.webp') // 1024, 'KB')
