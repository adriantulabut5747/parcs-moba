"""Lays the painted pieces flat, joins them, and packs everything the game loads for a wild map.
python gather.py <map key>   reads $OUTDIR, writes assets/maps/<key>*"""
import json, math, os, struct, sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lay, place
from multiprocessing import Pool
IN = os.environ.get('OUTDIR', '/tmp/work/bake'); KEY = sys.argv[1] if len(sys.argv) > 1 else 'rootwild'; OUT = os.environ.get('DEST', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../assets/maps')) + '/' + KEY
C45 = math.sqrt(.5); SP = math.sin(math.radians(48)); CP = math.cos(math.radians(48)); TONE = dict(sat=0.96, gain=1.0, mid=1.0)
lin = lambda c: np.where(c <= 0.04045, c / 12.92, ((np.maximum(c, 0) + 0.055) / 1.055) ** 2.4)
enc = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - 0.055)
J = lambda n: json.load(open('%s/%s.json' % (IN, n)))


HALF = dict(ground=((-54.0, 1.0, -20.0, 20.0), (-1.0, 54.0, -20.0, 20.0)), scene=((-62.0, 3.0, -36.0, 28.0), (-3.0, 62.0, -36.0, 28.0)))


def flat(part, w, reg=None):
    """All pieces of a layer as one picture over the ground's plane. RGBA, colour times alpha, 0..1."""
    j = json.load(open(IN + '/%s.json' % part)) if os.path.exists(IN + '/%s.json' % part) else dict(tile=13.0, pad=0.6, ppu=44.0, reg=dict(ground=(-54.0, 54.0, -20.0, 20.0), scene=(-62.0, 62.0, -36.0, 28.0)))
    x0, x1, z0, z1 = reg or j['reg'][part]; k = w / (x1 - x0); h = int(round((z1 - z0) * k)); T, PD, ppu = j['tile'], j['pad'], j['ppu']; A = np.zeros((h, w, 4), np.float32); W = np.zeros((h, w), np.float32); half = T / 2 + PD
    for a in range(-9, 10):
        for b in range(-9, 10):
            p = '%s/%s_%d_%d.png' % (IN, part, a, b)
            if not os.path.exists(p): continue
            r, f = a * T, b * T; cx, cz = (r + f) * C45, (r - f) * C45; R = half * 2 * C45; i0, i1 = max(0, int((cx - R - x0) * k)), min(w, int((cx + R - x0) * k) + 2); j0, j1 = max(0, int((cz - R - z0) * k)), min(h, int((cz + R - z0) * k) + 2)
            if i0 >= i1 or j0 >= j1: continue
            X, Z = np.meshgrid(x0 + (np.arange(i0, i1) + .5) / k, z0 + (np.arange(j0, j1) + .5) / k); u = (X + Z) * C45 - r; v = (X - Z) * C45 - f; e = half - np.maximum(np.abs(u), np.abs(v)); m = e > 0.02
            if not m.any(): continue
            im = np.asarray(Image.open(p).convert('RGBA'), np.float32) / 255; im = im.copy(); im[..., :3] *= im[..., 3:]; px = (u[m] + half) * ppu - .5; py = (half - v[m]) * SP * ppu - .5; wt = np.clip((e[m] - 0.05) / (PD * 2 - 0.1), 0, 1) + 1e-4
            for c in range(4): s = ndi.map_coordinates(im[..., c], [py, px], order=1, mode='nearest'); A[j0:j1, i0:i1, c][m] += s * wt
            W[j0:j1, i0:i1][m] += wt
    return A / np.maximum(W, 1e-6)[..., None], W > 0


def bleed(A):
    """Colour runs out past the edge, so thin edges never darken."""
    a = A[..., 3:]; C = A[..., :3].copy(); w = a.copy(); out = np.where(a > 0.02, C / np.maximum(a, 1e-3), 0); have = (a[..., 0] > 0.35)
    ix = ndi.distance_transform_edt(~have, return_distances=False, return_indices=True); far = out[ix[0], ix[1]]; return np.where(have[..., None], out, far)


def save(a, p, q=84, alpha=None, **k):
    im = np.clip(a * 255 + .5, 0, 255).astype(np.uint8); im = Image.fromarray(im if alpha is None else np.dstack([im, np.clip(alpha * 255 + .5, 0, 255).astype(np.uint8)])); im.save(p, 'WEBP', quality=q, method=5, exact=True, **k); return os.path.getsize(p)


def grade(c, sat=1.0, gain=1.0, mid=1.0, toe=1.0):
    """Saturation and weight, and the blackest dark turned to the deep teal of shaded air."""
    c = np.clip(c, 0, 1) ** mid * gain; l = (c @ np.array([.3, .59, .11], np.float32))[..., None]; c = l + (c - l) * sat; return np.clip(c + np.array([.040, .075, .076], np.float32) * toe * np.exp(-l * 9.0), 0, 1)


def ground(a):
    i, w, sfx = a; A, m = flat('ground', w, HALF['ground'][i]); return 'ground%d%s' % (i, sfx), A.shape, save(grade(A[..., :3], **TONE), OUT + '_ground%d%s.webp' % (i, sfx), 80), float((~m).mean())


def scen(a):
    i, w, sfx = a; A, m = flat('scene', w, HALF['scene'][i]); C = bleed(A); return 'scene%d%s' % (i, sfx), A.shape, save(grade(C, **TONE), OUT + '_scene%d%s.webp' % (i, sfx), 80, A[..., 3], alpha_quality=60), float((~m).mean())


def mini(w=1080):
    """The small map: the whole place as the camera sees it, turned so the lane climbs from corner to corner, the way walked lifted out of the wood."""
    G, _ = flat('ground', w); S, _ = flat('scene', int(w * 124 / 108)); k = w / 108; n = 440; H = 37.0; r, f = np.meshgrid((np.arange(n) + .5) / n * 2 * H - H, H - (np.arange(n) + .5) / n * 2 * H); x = (r + f) * C45; z = (r - f) * C45
    at = lambda A, x0, z0: np.dstack([ndi.map_coordinates(ndi.gaussian_filter(A[..., c], 0.9), [(z - z0) * k - .5, (x - x0) * k - .5], order=1, mode='constant') for c in range(A.shape[2])])
    g, s = at(G, -54, -20)[..., :3], at(S, -62, -36); q = s[..., :3] + g * (1 - s[..., 3:]); fr = lay.free_at(x, z); fr = ndi.gaussian_filter(fr, 1.0); lane = np.clip(1 - (np.abs(z) - 4.2) / 1.6, 0, 1) * (fr > 0); q = g * 0.75 + q * 0.25 if False else np.where((fr > -0.1)[..., None], g, q)
    q = grade(q, 1.12, 1.0, 0.80) * (np.where(fr > 0, 1.18, 0.40) + 0.20 * lane)[..., None]; e = np.clip(1 - np.abs(fr) / 0.32, 0, 1)[..., None]; q = q * (1 - e * 0.55) + np.array([.80, .86, .62]) * e * 0.30; return save(q, OUT + '_mini.webp', 88)


def cards(ppu=88.0):
    """Cuts every plant out, packs them on one sheet, twice: large and small."""
    import glob; L = []
    for p in sorted(glob.glob(IN + '/plant_*.png')):
        k, v = os.path.basename(p)[6:-4].rsplit('_', 1); im = np.asarray(Image.open(p).convert('RGBA'), np.float32) / 255; H, W = im.shape[:2]; ys, xs = np.nonzero(im[..., 3] > 0.05); x0, x1, y0, y1 = max(0, xs.min() - 3), min(W, xs.max() + 4), max(0, ys.min() - 3), min(H, ys.max() + 4); L.append((k, int(v), im[y0:y1, x0:x1], [(x0 - W / 2) / ppu, (x1 - W / 2) / ppu, (H / 2 - y1) / ppu, (H / 2 - y0) / ppu]))
    S = {}; info = {}
    for size, sc, sfx in ((2048, 1.0, ''), (1024, 0.5, '_m')):
        # shelves, tallest first
        O = sorted(range(len(L)), key=lambda i: -L[i][2].shape[0]); sheet = np.zeros((4096, size, 4), np.float32); x = y = sh = 0; pd = 6 if sc == 1 else 4
        for i in O:
            im = L[i][2]; h, w = int(round(im.shape[0] * sc)), int(round(im.shape[1] * sc)); q = im.copy(); q[..., :3] *= q[..., 3:]; q = np.dstack([np.asarray(Image.fromarray(q[..., c]).resize((w, h), Image.LANCZOS)) for c in range(4)]) if sc != 1 else q
            if x + w + pd > size: x = 0; y += sh + pd; sh = 0
            sheet[y:y + h, x:x + w] = q; info.setdefault(i, {})[sfx] = (x / size, y, (x + w) / size, y + h); x += w + pd; sh = max(sh, h)
        H = int(math.ceil((y + sh) / 64) * 64); A = np.clip(sheet[:H], 0, 1); C = bleed(A); S[sfx] = (size, H, save(C, OUT + '_cards%s.webp' % sfx, 86, A[..., 3], alpha_quality=85))
        for i in info: a = info[i][sfx]; info[i][sfx] = [a[0], a[1] / H, a[2], a[3] / H]
    return {(L[i][0], L[i][1]): (L[i][3], info[i]) for i in info}, S


def lights():
    """How much sun and sky every spot of the floor gets."""
    im = {n: lin(np.asarray(Image.open(IN + '/light_%s.png' % n).convert('RGB'), np.float32) / 255) for n in ('sun', 'sky')}; s, k = im['sun'], im['sky']; mx = np.quantile(s[..., 0], .98); v = np.clip(s[..., 0] / mx, 0, 1); full = np.array([np.quantile(s[..., c], .98) for c in range(3)]); sky = np.median(k[v > .9], 0); tint = sky / (sky + full)
    small = lambda a, w, h: np.asarray(Image.fromarray(a.astype(np.float32)).resize((w, h), Image.BOX)); b = small(v, 832, 368); save(np.dstack([b, b, b]), OUT + '_b.webp', 90); ik = float(np.quantile(k, .99)); l = np.dstack([np.sqrt(np.clip(small(k[..., c], 208, 92) / ik, 0, 1)) for c in range(3)]); save(l, OUT + '_l.webp', 92); return tint.tolist(), full.tolist(), sky.tolist(), ik


def masks():
    F = lay.Fields(10); w = np.clip(0.5 + F.water * 0.25, 0, 1); g = (1 - F.dirt) * lay.sstep(0.0, 0.5, F.free) * lay.sstep(0.2, -0.5, F.water); f = np.clip(0.5 + F.free * 0.1, 0, 1); return save(np.dstack([w, g, f]), OUT + '_mask.webp', 92)


def reeds():
    F = lay.Fields(8); g = np.random.default_rng(6); P = []; m = (F.brush > 0.02) & (F.free > 0.1); j, i = np.nonzero(m); o = g.permutation(len(i)); X = F.X[j, i][o] + g.uniform(-.06, .06, len(i)); Z = F.Z[j, i][o] + g.uniform(-.06, .06, len(i)); B = F.brush[j, i][o]
    for x, z, b in zip(X, Z, B):
        if all((x - u) ** 2 + (z - v) ** 2 > 0.52 ** 2 for u, v, _ in P): P.append((x, z, b))
    return P


def air():
    """Where mist lies and where light falls through."""
    g = np.random.default_rng(12); M, R = [], []; F = lay.Fields(2); ok = lambda x, z: F.free[np.clip(((z + 20) * 2).astype(int), 0, F.free.shape[0] - 1), np.clip(((x + 54) * 2).astype(int), 0, F.free.shape[1] - 1)]
    x = g.uniform(-50, 50, 4000); z = g.uniform(-22, 19, 4000); fr = np.where(np.abs(z) > 19.5, -5, ok(x, z))
    for a, b, q in zip(x, z, fr):
        if -4.5 < q < -0.6 and all((a - m[0]) ** 2 + (b - m[1]) ** 2 > 5.5 ** 2 for m in M): M.append([round(a, 1), round(b, 1), round(float(g.uniform(.5, 1.6)), 2), round(float(g.uniform(4.5, 7.5)), 1), round(float(g.uniform(.30, .62)), 2)])
        if -2.2 < q < 1.2 and b < 0 and all((a - m[0]) ** 2 + (b - m[1]) ** 2 > 7.5 ** 2 for m in R): R += [[round(a + float(d), 1), round(b + float(g.uniform(-.8, .8)), 1), round(float(g.uniform(.5, 1.5)), 2), round(float(g.uniform(8, 12)), 1), round(float(g.uniform(.10, .24)), 2)] for d in (-1.1, 0.3, 1.5)]
    return M, R


def write(path, chunks, meta):
    blob = b''; meta = dict(meta, arrays={})
    for k, a in chunks.items():
        while len(blob) % 4: blob += b'\0'
        meta['arrays'][k] = [str(a.dtype), int(a.shape[1]) if a.ndim > 1 else 1, len(blob), int(a.shape[0])]; blob += a.tobytes()
    js = json.dumps(meta, separators=(',', ':')).encode()
    while (len(js) + 4) % 4: js += b' '
    open(path, 'wb').write(struct.pack('<I', len(js)) + js + blob)


if __name__ == '__main__':
    what = sys.argv[2].split(',') if len(sys.argv) > 2 else ['ground', 'scene', 'light', 'shape', 'mini']
    W = [(4096, ''), (2048, '_m')]; jobs = [(ground, (i, *w)) for i in (0, 1) for w in W] * ('ground' in what) + [(scen, (i, *w)) for i in (0, 1) for w in W] * ('scene' in what)
    if jobs:
        with Pool(2) as P: [print(r.get()) for r in [P.apply_async(f, (a,)) for f, a in jobs]]
    if 'light' in what: t = lights(); json.dump(t, open(IN + '/lights.json', 'w')); print('light', t, masks())
    if 'shape' in what:
        K, S = cards(); print('cards', S); Z = np.load(IN + '/shape.npz'); kinds = [tuple(k) for k in json.load(open(IN + '/shape.json'))['kinds']]; names = sorted(K); ix = {k: i for i, k in enumerate(names)}; V, F, C, vis = Z['V'], Z['F'], Z['C'], Z['vis']; g = np.random.default_rng(8); sc = float(np.abs(V).max()) * 1.0001
        R = reeds(); rows = [(x, y, z, s, ix[kinds[int(k)]], h, d, *v) for (x, y, z, s, k, h, d), v in zip(C, vis)]; sun = np.asarray(Image.open(OUT + '_b.webp').convert('L').resize((416, 184)), np.float32) / 255
        for x, z, b in R: q = float(sun[int(np.clip((z + 23) * 4, 0, 183)), int(np.clip((x + 52) * 4, 0, 415))]); s = g.uniform(0.86, 1.2) * (0.82 + 0.25 * min(1, b / 0.6)); rows.append((x, 0, z, s, ix['reed', int(g.integers(4))], g.normal(0, 1), 1.0, q, q, min(1, q + .15), min(1, q + .15)))
        A = np.array(rows, np.float32); A = A[np.argsort(A[:, 0] - A[:, 2])]; cp = np.round(np.concatenate([A[:, :3] * 400, A[:, 3:4] * 8000], 1)).astype(np.int16); ck = np.stack([A[:, 4], np.clip(128 + A[:, 5] * 40, 0, 255), A[:, 6] * 255, g.integers(0, 256, len(A))], 1).astype(np.uint8); cv = np.clip(A[:, 7:] * 255, 0, 255).astype(np.uint8)
        # one row a sprite: where it lies on the sheet, how big it is, how it stands (0 on the ground, 1 up in a tree, 2 tall grass)
        sp = [[*[round(v, 5) for v in K[k][1]['']], *[round(v, 4) for v in K[k][0]], 1 if k[0] in ('crown', 'palm') else 2 if k[0] == 'reed' else 0] for k in names]; spm = [[round(v, 5) for v in K[k][1]['_m']] for k in names]
        t = json.load(open(IN + '/lights.json')); write(OUT + '.bin', dict(pos=np.round(V / sc * 32767).astype(np.int16), idx=F.astype(np.uint16) if len(V) < 65536 else F.astype(np.uint32), cp=cp, ck=ck, cv=cv), dict(scale=sc, half={k: [list(q) for q in v] for k, v in HALF.items()}, mist=air()[0], rays=air()[1], sp=sp, spm=spm, tint=t[0], sun=[-0.85, 1.18, -0.50], ik=t[3], wild=1)); print('shape', len(V), len(F), 'cards', len(A), 'reeds', len(R), os.path.getsize(OUT + '.bin'))
    if 'mini' in what: print('mini', mini())
