"""The gold drawn into the ground, in a picture of its own and as sharp as the eye can ask.  python inlay.py <map> [wet]"""
import os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'world.py')).read()
exec(src[:src.rindex('\nmain()')])
SX, SY = 4096, 2120
X, Y = grid(GX, GY); up = lambda a: ND.zoom(a, (SY / GY, SX / GX), order=1)
n = [up(pnoise(X.shape, k + IDX, q)).astype(np.float32) for k, q in ((1, 40), (2, 110), (3, 16))]
X, Y = grid(SX, SY)
rm, ld = room(X, Y), land(X, Y)
w1, w2, w3, sdf, wet = T.ground(X, Y, rm, ld, *n, cap, M)
im = Image.fromarray((np.clip(sdf + 0.5, 0, 1) * 255 + 0.5).astype(np.uint8), 'L')
im.save(f'{D}/{NAME}_i.webp', quality=88, method=6); im.resize((SX * 5 // 8, SY * 5 // 8), Image.LANCZOS).save(f'{D}/{NAME}_i_m.webp', quality=86, method=6)
# the ground's mix of tiles too, so an edit to the drawing needs no new bake
a = np.stack([w1, w2, w3], -1)
Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((GX // 2 * 2, GY // 2 * 2), Image.LANCZOS).resize((1024, 530), Image.LANCZOS).save(f'{D}/{NAME}_a.webp', quality=92, method=6)
if os.path.exists(f'{D}/{NAME}_b.webp'):
    b = np.asarray(Image.open(f'{D}/{NAME}_b.webp').convert('RGB')).copy()
    if b.shape[1] >= 2048:
        b[..., 0] = b[..., 1]; b[..., 2] = np.asarray(Image.fromarray((np.clip(wet, 0, 1) * 255).astype(np.uint8)).resize((b.shape[1], b.shape[0]), Image.LANCZOS))
        Image.fromarray(b).save(f'{D}/{NAME}_b.webp', quality=92, method=6)
print('inlay', os.path.getsize(f'{D}/{NAME}_i.webp') // 1024, 'KB', os.path.getsize(f'{D}/{NAME}_i_m.webp') // 1024, 'KB')
