"""Lays the painted pieces flat, joins them, and packs everything the game loads for a wild map.
python gather.py <map key>   reads $OUTDIR, writes assets/maps/<key>*"""
import json, math, os, struct, sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lay, place
from theme import TH
from multiprocessing import Pool
IN = os.environ.get('OUTDIR', '/tmp/work/bake'); KEY = sys.argv[1] if len(sys.argv) > 1 else 'rootwild'; OUT = os.environ.get('DEST', os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../assets/maps')) + '/' + KEY
C45 = math.sqrt(.5); SP = math.sin(math.radians(48)); CP = math.cos(math.radians(48)); TONE = None
lin = lambda c: np.where(c <= 0.04045, c / 12.92, ((np.maximum(c, 0) + 0.055) / 1.055) ** 2.4)
enc = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - 0.055)
J = lambda n: json.load(open('%s/%s.json' % (IN, n)))


PIECE = ((-62.0, -20.0, -31.0, 31.0), (-21.0, 21.0, -31.0, 31.0), (20.0, 62.0, -31.0, 31.0))   # the picture in three, a little over each other


def flat(part, w, reg=None):
    """All pieces of a layer as one picture over the ground's plane. RGBA, colour times alpha, 0..1."""
    j = json.load(open(IN + '/%s.json' % part)) if os.path.exists(IN + '/%s.json' % part) else dict(tile=13.0, pad=0.6, ppu=44.0, reg=dict(ground=(-62.0, 62.0, -31.0, 31.0)))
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
    c = np.clip(c, 0, 1) ** mid * gain; l = (c @ np.array([.3, .59, .11], np.float32))[..., None]; c = l + (c - l) * sat; return np.clip(c + np.array(TH.toe, np.float32) * toe * np.exp(-l * 9.0), 0, 1)


def settle(c, k):
    """The grass made one quiet green and set a little lower than the bare earth, so the way through shows at a glance. k: dots a unit."""
    r, g, b = c[..., 0], c[..., 1], c[..., 2]; l = c @ np.array([.3, .59, .11], np.float32); G = lambda a, u: ndi.gaussian_filter(a, u * k, mode='nearest'); s = lambda a, x, y: (lambda t: t * t * (3 - 2 * t))(np.clip((a - x) / (y - x), 0, 1))
    # smooth faces are paving, however mossy: they keep their own colour, a little greyer; blades of grass are all fine light and dark
    tx = G(np.abs(l - G(l, .06)), .10) / np.maximum(G(l, .10), .02); st = (1 - s(tx, .055, .13)) * s(l, .16, .26); c = c + (l[..., None] * np.array([1.01, 1.0, .97], np.float32) - c) * (.34 * st)[..., None]
    q = TH.blade; m = s(g / np.maximum(r, 1e-3), q[0], q[1]) * s(g / np.maximum(b, 1e-3), q[2], q[3]) * s(l, .06, .12) * s(tx, .07, .15); f = s(G(m, .16), .34, .74); m = m * (.25 + .75 * f)      # grass blade by blade, and as a body
    e = s(G(r - g, .10), .015, .06) * s(l, .10, .2) * (1 - f) * (1 - st)                                                                      # bare earth
    # one hue: the yellow and the blue green both drawn toward a deep leaf green, light kept
    q = l[..., None] * np.array(TH.turf, np.float32); q = q * (l / np.maximum(q @ np.array([.3, .59, .11], np.float32), 1e-3))[..., None]; w = (m * (.30 + .30 * f))[..., None]; o = c + (q - c) * w
    # broad patches closer to each other in light
    L = G(l * f, 1.1) / np.maximum(G(f, 1.1), .05); t = .195; o = o * (1 + f * (np.clip((t + (L - t) * .55) / np.maximum(L, .04), .6, 1.5) * .93 - 1))[..., None]
    # the turf stands over the earth: a dark line under its rim, a light one along its lip
    near = G(f, .22); rim = f * s(near, .98, .62); low = (1 - f) * s(near, .06, .42); o = o * (1 + .20 * rim * m - .34 * low * (e > .02))[..., None]
    # earth: crisper crumbs, warmer and lighter down the middle
    d = l - G(l, .09); o = o + (e * d * .60)[..., None] + e[..., None] * o * np.array([.06, .075, .065], np.float32) * (1 - low)[..., None]; return np.clip(o, 0, 1)


def ground(a):
    i, w, sfx = a; A, m = flat('ground', w, PIECE[i]); C = bleed(A) if (A[..., 3] < 0.99).any() else A[..., :3]; C = settle(np.clip(C, 0, 1).astype(np.float32), w / (PIECE[i][1] - PIECE[i][0])); return 'land%d%s' % (i, sfx), A.shape, save(grade(C, **TONE), OUT + '_land%d%s.webp' % (i, sfx), 80), float((~m).mean())


# the blue-leaved bush reads best as a quiet guest among the greens; white blossoms are held back so the sun does not burn them out
TONE = TH.tone; TINT = TH.tint


FREE = None
GL = {}


def hid(x, z):
    """Tall things stand only where neither player's eye would lose the ground behind them."""
    global FREE
    if FREE is None: FREE = lay.Fields(2).free
    at = lambda x, z: FREE[int(np.clip((z + 20) * 2, 0, FREE.shape[0] - 1)), int(np.clip((x + 54) * 2, 0, FREE.shape[1] - 1))]
    return all(at(x + d * C45, z - d * C45) < -.35 for d in (-2.6, -1.8, -1, 0, 1, 1.8, 2.6))


def fill(C, Q, sun, ix):
    """Undergrowth for the bare dark places between the plants, only where nobody walks and nobody's sight is taken."""
    g = np.random.default_rng(77); N = 24000; x, z = g.uniform(-56, 56, N), g.uniform(-24, 24, N); fr = np.array([place.free_at(a, b) for a, b in zip(x, z)], np.float32).ravel(); h = place.hmax(x, z); out = []; at = [(c[0], c[2]) for c in C if c[4] >= 0 and c[1] < float(place.land(c[0], c[2])) + .9]
    for a, b, q, m in zip(x, z, fr, h):
        if not -13 < q < -1.1 or m < .75 or ((Q[:, 1] - a) ** 2 + (Q[:, 3] - b) ** 2 < (.80 * np.maximum(Q[:, 5], Q[:, 7])) ** 2).any() or min((a - i) ** 2 + (b - j) ** 2 for i, j in at) < 1.55 ** 2: continue
        d = 2 * fbm2(a, b); k = ('mons', int(g.integers(3))) if d < .8 else ('fern', int(g.integers(4))) if d < 1.0 else ('taro', int(g.integers(4))) if d < 1.2 else ('bush', int(g.integers(4))); s = min(g.uniform(.95, 1.35), m / .95); at.append((a, b)); v = .55 + .45 * float(sun[int(np.clip((b + 23) * 4, 0, 183)), int(np.clip((a + 52) * 4, 0, 415))]); out.append((a, float(place.land(a, b)) - .04, b, s, ix[k], g.normal(0, 1), .8, v * .55, v * .55, v, v))
    print('fill', len(out)); return out


fbm2 = lambda a, b: 0.5 + 0.25 * math.sin(a * .53 + b * .29 + .7) + 0.25 * math.sin(b * .47 - a * .31 + 2.2)


def mixed(kind, x, z, y):
    """A richer jungle from the same planting: some of the common bushes give way to rarer plants, in small drifts, the same way every time."""
    k, v = kind; q = lambda n: (math.sin(math.floor(x * 1.0 + n) * 127.1 + math.floor(z * 1.0 + n) * 311.7 + n * 74.7) * 43758.5453) % 1.0; w = lambda n, f: 0.5 + 0.25 * math.sin(x * .41 * f + z * .23 * f + 1.3 + n) + 0.25 * math.sin(z * .37 * f - x * .19 * f + 4.1 + 2 * n); d = w(0, 1); a = q(1); b = int(q(2) * 6)
    if k in ('teal', 'bush'):
        if q(5) < .16 and hid(x, z): return ('tfern', b % 2, 1.0)
        if a < (.42 if k == 'teal' else .62): return (k, v, 1)
        # what is rare comes in families: one kind rules each corner of the wood
        F = sorted([(w(1, .9), 'heli', 3, .92), (w(2.1, 1.1), 'hibi', 3, .92), (w(3.3, .8), 'mons', 3, 1.08), (w(4.6, 1.2) * .97, 'crot', 2, .76), (w(5.4, .9) * .80, 'snow', 3, .86), (w(6.7, 1.0) * .98, 'hart', 3, 1.05)], reverse=True)
        n = F[0 if q(3) < .72 else 1]; return (n[1], b % n[2], n[3])
    if k == 'palm': return ('bana', b % 2, 1.0) if a < .42 else ('palm', v, 1)
    if k == 'taro': return ('mons', b % 3, .85) if a < .20 else ('hart', b % 3, .92) if a < .38 else ('taro', v, 1)
    if k == 'fern': return ('hart', b % 3, .80) if a < .10 else (k, v, 1)
    if k == 'caps': return ('glow', b % 2, 1.0) if d > .56 else ('caps', v, .92)
    return (k, v, 1)


def shown(rows, ix, Q):
    """Mushrooms that shine are looked at: none half inside a stone, and no bush grown across them."""
    deep = KEY == 'lanterndeep'; G = {v for k, v in ix.items() if k[0] in (('tfern', 'caps') if deep else ('glow',))}; soft = {v for k, v in ix.items() if v not in G and k[0] in ('bush', 'teal', 'fern', 'taro', 'mons', 'hart', 'crot', 'snow', 'heli', 'hibi', 'tfern', 'bloom', 'caps')}; keep = []; n = 0; Q = Q[Q[:, 0] < 50]; co, si = np.cos(Q[:, 4]), np.sin(Q[:, 4])
    def top(x, z):
        dx, dz = x - Q[:, 1], z - Q[:, 3]; u = np.hypot(co * dx - si * dz, 0) / (.52 * Q[:, 5]), np.hypot(si * dx + co * dz, 0) / (.52 * Q[:, 6]); q = u[0] ** 2 + u[1] ** 2; t = np.where(q < 1, Q[:, 2] + Q[:, 7] * (1 - .3 * q), -9.0); return float(t.max())
    for r in rows:
        if r[4] in G and any(top(r[0] + sx * t * C45, r[2] + t * C45) > r[1] + 1.11 * t + .30 for t in (0, .3, .6, 1.0, 1.5) for sx in (-1, 1)): n += 1; continue
        keep.append(r)
    g = np.array([(r[0], r[2], r[3], r[1]) for r in keep if r[4] in G] or [(1e3, 1e3, 1, 0)]); out = []
    for r in keep:
        if r[4] in soft:
            dx, dz = r[0] - g[:, 0], r[2] - g[:, 1]
            if ((dx ** 2 + dz ** 2 < (1.45 * g[:, 2]) ** 2) & (dz > -.55) & (np.abs(r[1] - g[:, 3]) < 2)).any(): continue
        out.append(r)
    if deep:  # the tall ones there are lamps; a bush that shares their place in the picture would slice them
        P48 = math.radians(48); F, U, R = np.array([C45 * math.cos(P48), -math.sin(P48), -C45 * math.cos(P48)]), np.array([C45 * math.sin(P48), math.cos(P48), -C45 * math.sin(P48)]), np.array([C45, 0, C45]); X = np.array([r[:4] for r in out], float); soft2 = np.array([r[4] in soft for r in out]); tall = [i for i, r in enumerate(out) if r[4] in {v for k, v in ix.items() if k[0] == 'tfern'}]; u, v, w = X[:, :3] @ R, X[:, :3] @ U, X[:, :3] @ F; bad = set(); cut = 0
        for i in tall:
            b = [j for j in np.nonzero(soft2 & (np.abs(u - u[i]) < .45 * X[:, 3] + .75 * X[i, 3]) & (v - v[i] > -.7) & (v - v[i] < 1.9 * X[i, 3]) & (np.abs(w - w[i]) < 2.4))[0] if j not in bad]
            if len(b) > 2 or any(top(X[i, 0] - t * C45, X[i, 2] + t * C45) > X[i, 1] + 1.11 * t + .4 for t in (0, .4, .8, 1.3)): bad.add(i); cut += 1
            else: bad.update(b)
        out = [r for i, r in enumerate(out) if i not in bad]; print('tall ones', len(tall), 'taken out', cut, 'bushes for them', len(bad) - cut)
    print('shown: %d mushrooms were buried, %d bushes stepped aside, %d left' % (n, len(keep) - len(out), len(g))); return out


FINE = ('reed', 'hart', 'hibi', 'heli', 'mons', 'bloom', 'glow', 'caps', 'lily')   # flowers and painted leaves near the lane, drawn finer than the green mass


def cards(ppu=88.0):
    """Cuts every plant out, packs them on one sheet, twice: large and small."""
    import glob; L = []
    for p in sorted(glob.glob(IN + '/plant_*.png')):
        k, v = os.path.basename(p)[6:-4].rsplit('_', 1); pp = 132.0 if k in FINE else ppu; im = np.array(Image.open(p).convert('RGBA'), np.float32) / 255; im[..., :3] = np.clip(im[..., :3] * TINT.get((k, int(v) % 2), (1, 1, 1)), 0, 1); H, W = im.shape[:2]; ys, xs = np.nonzero(im[..., 3] > 0.05); x0, x1, y0, y1 = max(0, xs.min() - 3), min(W, xs.max() + 4), max(0, ys.min() - 3), min(H, ys.max() + 4); L.append((k, int(v), im[y0:y1, x0:x1], [(x0 - W / 2) / pp, (x1 - W / 2) / pp, (H / 2 - y1) / pp, (H / 2 - y0) / pp]))
    S = {}; info = {}; GL.clear()
    if TH.glow:   # which of them shine: what colour, and where on the leaf the light sits
        for k, v, im, (x0, x1, y0, y1) in L:
            c = lin(im[..., :3]); m = (c.max(-1) > .40) & (im[..., 3] > .5); q = m.sum() / max(1, (im[..., 3] > .5).sum())
            if q > .004: j, i = np.nonzero(m); h, w = m.shape; a = c[m].mean(0); GL[k, v] = [round(float(t), 3) for t in (*(a / a.max()), x0 + (x1 - x0) * i.mean() / w, y1 - (y1 - y0) * j.mean() / h, math.hypot(i.std() / w * (x1 - x0), j.std() / h * (y1 - y0)), min(1, q * 8))]
        print('shining', {'%s%d' % k: v for k, v in GL.items()})
    for size, sc, sfx in ((2048, 1.0, ''), (1536, 0.66, '_m')):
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
    small = lambda a, w, h: np.asarray(Image.fromarray(a.astype(np.float32)).resize((w, h), Image.BOX)); b = small(v, 832, 368); save(np.dstack([b, b, b]), OUT + '_b.webp', 90); ik = float(np.quantile(k, .99))
    if TH.glow:   # what the plants themselves give: kept for the stones, and added to the light people stand in
        q = lin(np.asarray(Image.open(IN + '/light_glow.png').convert('RGB'), np.float32) / 255); q = np.dstack([small(q[..., c], 208, 92) for c in range(3)]); q = np.clip(q / np.quantile(q.max(-1), .992), 0, 1); save(np.sqrt(q), OUT + '_g.webp', 92); k = np.dstack([small(k[..., c], 208, 92) for c in range(3)]) + q * ik * .9
    l = np.dstack([np.sqrt(np.clip(small(k[..., c], 208, 92) / ik, 0, 1)) for c in range(3)]); save(l, OUT + '_l.webp', 92); return tint.tolist(), full.tolist(), sky.tolist(), ik


def masks():
    F = lay.Fields(10); w = np.clip(0.5 + F.water * 0.25, 0, 1); g = (1 - F.dirt) * lay.sstep(0.0, 0.5, F.free) * lay.sstep(0.2, -0.5, F.water); f = np.clip(0.5 + F.free * 0.1, 0, 1); return save(np.dstack([w, g, f]), OUT + '_mask.webp', 92)


def reeds():
    F = lay.Fields(8); g = np.random.default_rng(6); P = []; m = (F.brush > 0.02) & (F.free > 0.1); j, i = np.nonzero(m); o = g.permutation(len(i)); X = F.X[j, i][o] + g.uniform(-.06, .06, len(i)); Z = F.Z[j, i][o] + g.uniform(-.06, .06, len(i)); B = F.brush[j, i][o]
    for x, z, b in zip(X, Z, B):
        if all((x - u) ** 2 + (z - v) ** 2 > 0.52 ** 2 for u, v, _ in P): P.append((x, z, b))
    return P


def stones(Q):
    """The dozen shapes one after the other, and every rock on the map as a line of ten numbers, kind by kind."""
    D = np.load(IN + '/stones.npz'); info = json.load(open(IN + '/stones.json')); P, U, I, M, rows, v0, i0, m0 = [], [], [], [], [], 0, 0, 0; g = np.random.default_rng(3)
    for i, q in enumerate(info):
        a = np.array(q['avg']); p = D['p%d' % i] * a; f = D['f%d' % i]; P.append(np.stack([p[:, 0], p[:, 2], -p[:, 1]], 1)); U.append(D['u%d' % i]); I.append(f); L = Q[Q[:, 0] == q['k'] * 10 + q['s']]
        for r in L: rows.append([r[1], r[2], r[3], r[4], r[5] / a[0], r[7] / a[2], r[6] / a[1], r[8], r[9], r[10]])
        M.append([v0, len(p), i0, f.size, m0, len(L)]); v0 += len(p); i0 += f.size; m0 += len(L)
    return dict(rp=np.round(np.concatenate(P) * 4000).astype(np.int16), ru=np.round(np.clip(np.concatenate(U), 0, 1) * 65535).astype(np.uint16), ri=np.concatenate(I).astype(np.uint16), rm=np.array(rows, np.float32)), M


def great(Q):
    """The great old things, packed the same way, and the sheet of water that falls over one of them."""
    D = np.load(IN + '/great.npz'); P, U, I, M, rows, v0, i0, m0 = [], [], [], [], [], 0, 0, 0
    for i in range(6):
        p, f = D['p%d' % i], D['f%d' % i]; P.append(np.stack([p[:, 0], p[:, 2], -p[:, 1]], 1)); U.append(D['u%d' % i]); I.append(f); L = Q[Q[:, 0] == 50 + i]
        for r in L: rows.append([r[1], r[2], r[3], r[4], r[5], r[7], r[6], 0, r[9], r[2]])
        M.append([v0, len(p), i0, f.size, m0, len(L)]); v0 += len(p); i0 += f.size; m0 += len(L)
    W = np.load('/tmp/work/w/great_sheet.npz'); v = W['V']; z = np.zeros((len(v), 1)); foot = v[W['K'][:, 1] < 0.01].mean(0)
    # the sheet lies a hand's breadth clear of the thinned stone, wherever that bulges
    p, f = D['p5'], D['f5']; r = np.random.default_rng(3); a = np.sqrt(r.random((60, len(f), 1))); b = r.random((60, len(f), 1)); S = (p[f[:, 0]] * (1 - a) + p[f[:, 1]] * a * (1 - b) + p[f[:, 2]] * a * b).reshape(-1, 3); d = np.array([0, -0.80, 0.60]); v = v.copy(); push = np.zeros(len(v))
    from scipy.spatial import cKDTree
    e1 = np.array([1.0, 0, 0]); e2 = np.cross(d, e1); T = cKDTree(np.stack([S @ e1, S @ e2], 1)); hit = T.query_ball_point(np.stack([v @ e1, v @ e2], 1), 0.13)
    for i, h in enumerate(hit):
        if h: t = (S[h] - v[i]) @ d; t = t[np.abs(t) < 0.55]; push[i] = max(0, t.max() + 0.07) if len(t) else 0
    g = ndi.gaussian_filter(ndi.maximum_filter(push.reshape(34, 19), 3), 0.8); v = v + g.reshape(-1, 1) * d
    return dict(gp=np.round(np.concatenate(P) * 3000).astype(np.int16), gu=np.round(np.clip(np.concatenate(U), 0, 1) * 65535).astype(np.uint16), gi=np.concatenate(I).astype(np.uint16), gm=np.array(rows, np.float32), fp=np.round(np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1) * 3000).astype(np.int16), fu=np.concatenate([W['U'], W['K']], 1).astype(np.float32), fi=W['F'].astype(np.uint16)), M, [round(float(foot[0]), 3), round(float(-foot[1]), 3)]


def shades(Z, res=3):
    k = res / place.RES; z = lambda a: ndi.zoom(a, k, order=1); a, b, s = z(Z['sr']), z(Z['sl']), z(Z['sk']); return np.clip(np.stack([a * 25, b * 18, s * 255, np.zeros_like(a)], -1) + .5, 0, 255).astype(np.uint8)


def air():
    """Where mist lies and where light falls through."""
    g = np.random.default_rng(12); M, R = [], []; F = lay.Fields(2); ok = lambda x, z: F.free[np.clip(((z + 20) * 2).astype(int), 0, F.free.shape[0] - 1), np.clip(((x + 54) * 2).astype(int), 0, F.free.shape[1] - 1)]
    x = g.uniform(-50, 50, 4000); z = g.uniform(-22, 19, 4000); fr = np.where(np.abs(z) > 19.5, -5, ok(x, z))
    for a, b, q in zip(x, z, fr):
        if -4.5 < q < -0.6 and all((a - m[0]) ** 2 + (b - m[1]) ** 2 > 5.5 ** 2 for m in M): M.append([round(a, 1), round(b, 1), round(float(g.uniform(.5, 1.6)), 2), round(float(g.uniform(4.5, 7.5)), 1), round(float(g.uniform(.30, .62)), 2)])
        if -2.4 < q < 1.0 and b < 9 and all((a - m[0]) ** 2 + (b - m[1]) ** 2 > 7.2 ** 2 for m in R): R.append([round(a, 1), round(b, 1), round(float(g.uniform(3.2, 5.2)), 2), round(float(g.uniform(10, 14)), 1), round(float(g.uniform(.14, .24)), 2)])
    return M, R


def write(path, chunks, meta):
    blob = b''; meta = dict(meta, arrays={})
    for k, a in chunks.items():
        while len(blob) % 4: blob += b'\0'
        meta['arrays'][k] = [str(a.dtype), int(a.shape[1]) if a.ndim > 1 else 1, len(blob), int(a.shape[0])]; blob += a.tobytes()
    js = json.dumps(meta, separators=(',', ':')).encode()
    while (len(js) + 4) % 4: js += b' '
    open(path, 'wb').write(struct.pack('<I', len(js)) + js + blob)


def calm(V, F):
    """A single corner that stands up alone out of flat ground is a slip of the net, not a stone: lay it down again."""
    top, sm, k = np.full(len(V), -9.0), np.zeros(len(V)), np.zeros(len(V)); E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]])
    np.maximum.at(top, E[:, 0], V[E[:, 1], 1]); np.add.at(sm, E[:, 0], V[E[:, 1], 1]); np.add.at(k, E[:, 0], 1); bad = (V[:, 1] - top > .6) & (np.abs(V[:, 2]) < 25); V[bad, 1] = (sm / np.maximum(k, 1))[bad]; print('laid flat', int(bad.sum())); return V


if __name__ == '__main__':
    what = sys.argv[2].split(',') if len(sys.argv) > 2 else ['ground', 'light', 'shape']
    W = [(int(os.environ.get('WIDE', 2880)), ''), (1792, '_m')]; jobs = [(ground, (i, *w)) for i in (0, 1, 2) for w in W] * ('ground' in what)
    if jobs:
        with Pool(2) as P: [print(r.get()) for r in [P.apply_async(f, (a,)) for f, a in jobs]]
    if 'light' in what: t = lights(); json.dump(t, open(IN + '/lights.json', 'w')); print('light', t, masks())
    if 'shape' in what:
        K, S = cards(); print('cards', S); Z = np.load(IN + '/shape.npz'); kinds = [tuple(k) for k in json.load(open(IN + '/shape.json'))['kinds']]; names = sorted(K); ix = {k: i for i, k in enumerate(names)}; V, F, C, vis = calm(Z['V'].copy(), Z['F']), Z['F'], Z['C'], Z['vis']; g = np.random.default_rng(8); sc = float(np.abs(V).max()) * 1.0001
        R = reeds(); rows = [(x, y, z, s * m[2], ix[m[:2]], h, d, *v) for (x, y, z, s, k, h, d), v in zip(C, vis) for m in [mixed(kinds[int(k)], x, z, y)]]; sun = np.asarray(Image.open(OUT + '_b.webp').convert('L').resize((416, 184)), np.float32) / 255
        rows += fill(C, Z['Q'], sun, ix)
        for x, z, b in R: q = float(sun[int(np.clip((z + 23) * 4, 0, 183)), int(np.clip((x + 52) * 4, 0, 415))]); s = g.uniform(0.86, 1.2) * (0.82 + 0.25 * min(1, b / 0.6)); rows.append((x, 0, z, s, ix['reed', int(g.integers(4))], g.normal(0, 1), 1.0, q, q, min(1, q + .15), min(1, q + .15)))
        rows = shown(rows, ix, Z['Q'])
        A = np.array(rows, np.float32); A = A[np.argsort(A[:, 0] - A[:, 2])]; cp = np.round(np.concatenate([A[:, :3] * 400, A[:, 3:4] * 8000], 1)).astype(np.int16); ck = np.stack([A[:, 4], np.clip(128 + A[:, 5] * 40, 0, 255), A[:, 6] * 255, g.integers(0, 256, len(A))], 1).astype(np.uint8); cv = np.clip(A[:, 7:] * 255, 0, 255).astype(np.uint8)
        # one row a sprite: where it lies on the sheet, how big it is, how it stands (0 on the ground, 1 up in a tree, 2 tall grass)
        sp = [[*[round(v, 5) for v in K[k][1]['']], *[round(v, 4) for v in K[k][0]], 1 if k[0] in ('crown', 'palm', 'bana', 'tfern') else 2 if k[0] == 'reed' else 3 if k[0] == 'vine' else 0, *([1] if k in GL else [])] for k in names]; spm = [[round(v, 5) for v in K[k][1]['_m']] for k in names]
        t = json.load(open(IN + '/lights.json')); st = stones(Z['Q']); sh = shades(Z); gr = great(Z['Q'])
        i16 = lambda a, k: np.round(a * k).astype(np.int16); arr = dict(pos=np.round(V / sc * 32767).astype(np.int16), idx=F.astype(np.uint16) if len(V) < 65536 else F.astype(np.uint32), cp=cp, ck=ck, cv=cv, wp=i16(Z['WV'], 400), wu=i16(Z['WU'], 1024), wn=np.round(np.pad(Z['WN'], ((0, 0), (0, 1))) * 127).astype(np.int8), wi=Z['WF'].astype(np.uint16) if len(Z['WV']) < 65536 else Z['WF'].astype(np.uint32), **st[0], **gr[0], sh=sh.reshape(-1, 4))
        write(OUT + '.bin', arr, dict(scale=sc, piece=[list(p) for p in PIECE], stone=st[1], great=gr[1], foot=gr[2], shw=sh.shape[1], mist=air()[0], rays=air()[1], sp=sp, spm=spm, tint=t[0], sky=t[2], full=t[1], sun=[-0.85, 1.18, -0.50], ik=t[3], wild=1, **(dict(glow=[GL.get(k, 0) for k in names]) if GL else {}))); print('shape', len(V), len(F), 'wood', len(Z['WF']), 'cards', len(A), 'reeds', len(R), os.path.getsize(OUT + '.bin'))
