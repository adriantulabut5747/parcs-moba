"""The floor of the wild map: earth, sunken stones, grass, water-worn bed, all stood up small and real, then looked at from the
game's own eye and laid flat. python ground.py [x z size] for a look at one piece."""
import os
from wk import *
import flora
from lay import Fields, free_at, seg, MAP, TOWERS, CORES, RIVER
from scipy.spatial import Voronoi, cKDTree
from scipy import ndimage as ndi


def mats():
    M = {}
    # earth: warm, trodden, a little stony; colour laid on by hand in the grid
    t = NT('earth'); c = t.at('col'); wp = t.warp(t.pos(), 0.22, 1.1); n = t.noise(5.0, 5, 0.6); q = t.noise(26, 4, 0.6); g = t.noise(1.4, 3)
    st = t.n('ShaderNodeMapping'); t.put(st.inputs['Vector'], t.warp(t.warp(t.pos(), 1.5, 0.45), 0.35, 2.2)); st.inputs['Rotation'].default_value = (0, 0, 0.62); st.inputs['Scale'].default_value = (1.0, 2.3, 1.0); br = t.noise(2.6, 4, 0.62, st.outputs[0]); dr = t.at('dry', out='Fac')
    # old mud: plates parted by cracks where it dried, broad strokes of light and dark across it, umber in the hollows
    e1 = t.vor(2.3, 'DISTANCE_TO_EDGE', wp); e2 = t.vor(6.5, 'DISTANCE_TO_EDGE', t.warp(t.pos(), 0.09, 4.0)); k1 = t.mul(t.ramp(e1, 0.0, 0.055, 1, 0), t.ramp(t.add(g, t.mul(dr, 0.10)), 0.555, 0.62)); k2 = t.mul(t.ramp(e2, 0.0, 0.05, 1, 0), t.ramp(t.noise(1.0, 3, 0.5), 0.59, 0.66)); ck = t.mul(t.math('MAXIMUM', t.mul(k1, 0.8), t.mul(k2, 0.6)), dr)
    c = t.mix(t.ramp(br, 0.36, 0.66, 0.0, 0.55), t.mix(1.0, c, np.array([0.66, 0.60, 0.54]), 'MULTIPLY'), t.mix(1.0, c, np.array([1.62, 1.50, 1.32]), 'MULTIPLY')); c = t.mix(t.ramp(n, 0.52, 0.36, 0, 0.55), c, t.mix(1.0, c, np.array([0.55, 0.48, 0.42]), 'MULTIPLY')); c = t.mix(t.ramp(q, 0.54, 0.72, 0, 0.42), c, t.mix(1.0, c, np.array([1.55, 1.48, 1.36]), 'MULTIPLY')); c = t.mix(t.mul(ck, 0.72), c, t.mix(1.0, c, np.array([0.34, 0.28, 0.24]), 'MULTIPLY'))
    M['earth'] = t.skin(c, 0.92, t.bump(t.sub(t.add(t.add(t.mul(n, 1.0), t.mul(q, 0.35)), t.mul(br, 0.7)), t.mul(ck, 0.8)), 0.075), spec=0.15)
    # flagstone and pebble: grey green, pale where it's worn, dark in the pits
    t = NT('flag'); v = t.at('tintc', 'INSTANCER'); b = t.at('col'); n = t.noise(2.2, 5, 0.6); q = t.noise(14, 4, 0.65); e = t.at('edge', out='Fac')
    c = t.mix(t.ramp(n, 0.32, 0.68), t.mix(1.0, b, np.array([0.66, 0.70, 0.70]), 'MULTIPLY'), t.mix(1.0, b, np.array([1.22, 1.18, 1.05]), 'MULTIPLY')); c = t.mix(t.ramp(q, 0.55, 0.8, 0, 0.4), c, t.mix(1.0, c, np.array([0.5, 0.5, 0.5]), 'MULTIPLY'))
    c = t.mix(t.mul(e, t.ramp(q, 0.3, 0.6, 0.25, 0.8)), c, t.mix(1.0, b, np.array([1.48, 1.45, 1.30]), 'MULTIPLY'))
    mo = t.mul(t.ramp(t.noise(3.1, 4, 0.7), 0.47, 0.62), t.ramp(t.at('m', out='Fac'), 0.0, 1.0)); c = t.mix(mo, c, srgb('#5d7a2c') * 0.9)
    M['flag'] = t.skin(c, 0.78, t.bump(t.add(n, t.mul(q, 0.5)), 0.03), spec=0.35)
    # grass: dark at the foot, bright at the tip, each tuft its own green
    t = NT('grass'); v = t.at('tintc', 'INSTANCER'); h = t.at('t', out='Fac')
    c = t.mix(t.ramp(h, 0.0, 0.85), t.mix(1.0, v, np.array([0.30, 0.38, 0.34]), 'MULTIPLY'), t.mix(1.0, v, np.array([1.25, 1.18, 0.95]), 'MULTIPLY'))
    M['grass'] = t.skin(c, 0.55, trans=0.35, tcol=t.mix(1.0, c, np.array([1.3, 1.25, 0.6]), 'MULTIPLY'), spec=0.25)
    # little leaves, flowers
    t = NT('leaf'); v = t.at('tintc', 'INSTANCER'); h = t.at('t', out='Fac'); c = t.mix(t.ramp(h, 0.0, 0.5), t.mix(1.0, v, np.array([1.35, 1.35, 1.2]), 'MULTIPLY'), v); M['leaf'] = t.skin(c, 0.5, trans=0.25, spec=0.35)
    t = NT('pebble'); v = t.at('tintc', 'INSTANCER'); q = t.noise(20, 3); c = t.mix(t.ramp(q, 0.3, 0.7), t.mix(1.0, v, np.array([0.7, 0.7, 0.72]), 'MULTIPLY'), t.mix(1.0, v, np.array([1.25, 1.22, 1.15]), 'MULTIPLY')); M['pebble'] = t.skin(c, 0.7, spec=0.35)
    t = NT('root'); n = t.noise(9, 5, 0.6); c = t.mix(t.ramp(n, 0.3, 0.7), srgb('#3c2c1c'), srgb('#7a6144')); mo = t.mul(t.ramp(t.nz(), 0.5, 0.95), t.ramp(t.noise(3, 4, 0.7), 0.42, 0.62)); c = t.mix(mo, c, srgb('#5c7c2e')); M['root'] = t.skin(c, 0.85, t.bump(n, 0.03), spec=0.2)
    return M


def terrain(F, M, pad=0.0):
    """The bare floor with its colour."""
    X, Z = F.X, F.Z; h = (F.n1 - 0.5) * 0.10 + (F.n2 - 0.5) * 0.05
    h = h - 0.07 * F.dirt + 0.03 * sstep(0.9, 0.2, np.abs(F.dirtd)) * (1 - F.dirt)
    w = sstep(-0.35, 1.5, F.water); h = h - 0.42 * w + 0.05 * sstep(-0.9, -0.2, F.water) * sstep(0.2, -0.2, F.water) * (F.n3 > 0.45)
    # foot-worn dips and ruts
    h = h - 0.05 * F.dirt * sstep(0.55, 0.75, fbm(X * 0.35, Z, 0.9, 3, 77))
    a, b, c = srgb('#a18956'), srgb('#775d3a'), srgb('#bca46e'); n = fbm(X, Z, 0.33, 4, 91); m = fbm(X * 0.5, Z, 1.1, 4, 92)
    col = a + (b - a) * sstep(0.45, 0.72, n)[..., None] * 0.8; col = col + (c - col) * (sstep(0.50, 0.72, m) * 0.75)[..., None]; br = fbm(X * 0.8 + Z * 0.35, Z * 0.25 - X * 0.1, 0.55, 3, 93); col = col * (0.86 + 0.30 * sstep(0.35, 0.65, br))[..., None]
    mg = sstep(0.95, 0.0, F.dirtd) * sstep(0.44, 0.60, fbm(X, Z, 0.62, 4, 95)) + 0.75 * sstep(0.60, 0.70, fbm(X, Z, 0.42, 4, 96)); mg = np.clip(mg, 0, 1) * sstep(0.40, 0.58, fbm(X, Z, 3.1, 3, 97)); col = col + (srgb('#5f6b2a') - col) * (0.72 * mg)[..., None]; col = col * (1 - 0.34 * sstep(0.55, 0.0, F.dirtd))[..., None]
    soil = srgb('#3d3a1e') * 0.9; g = 1 - F.dirt; col = col + (soil - col) * sstep(0.15, 0.8, g)[..., None]
    bed = srgb('#5f6a52'); bed2 = srgb('#34493f'); q = bed + (bed2 - bed) * sstep(0.3, 1.6, F.water)[..., None]; col = col + (q - col) * w[..., None]
    F.height = h
    V = np.stack([X, -Z, h], -1).reshape(-1, 3); H, W = X.shape; i = np.arange(H * W).reshape(H, W); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); f = f[(F.free[:-1, :-1] > -0.45).ravel()]
    return mesh('earth', V, f, M['earth'], {'col': col.reshape(-1, 3), 'dry': (sstep(0.35, 1.5, F.dirtd) * sstep(-1.2, -1.9, F.water)).ravel().astype(np.float32)})


def at(F, A, x, z):
    """Reads a field at points."""
    x0, x1, z0, z1 = F.box; o = ndi.map_coordinates(A.astype(np.float32), [(np.atleast_1d(z) - z0) * F.res - 0.5, (np.atleast_1d(x) - x0) * F.res - 0.5], order=1, mode='nearest'); return o if np.ndim(x) else float(o[0])


def spread(box, r, seed, n=None):
    """Points not nearer than r to each other, roughly even."""
    x0, x1, z0, z1 = box; g = np.random.default_rng(seed); nx, nz = int((x1 - x0) / r), int((z1 - z0) / r); i, j = np.meshgrid(np.arange(nx), np.arange(nz)); p = np.stack([x0 + (i + 0.5 + 0.5 * (j % 2) + g.uniform(-0.42, 0.42, i.shape)) * r, z0 + (j + 0.5 + g.uniform(-0.42, 0.42, i.shape)) * r], -1).reshape(-1, 2); return p


def slabs(F, M, seed=4):
    """Old stones sunk in the way: pieces of one big broken pavement nobody remembers, half taken back by grass."""
    r = np.random.default_rng(seed); x0, x1, z0, z1 = F.box; V, E, C, ED, MO = [], [], [], [], []; k = 0; keep = []
    pts = spread((-54, 54, -20, 20), 1.28, seed); pts += r.normal(0, 0.12, pts.shape); vo = Voronoi(pts)
    clus = lambda x, z: fbm(x, z, 0.17, 3, 41)
    for i, p in enumerate(pts):
        x, z = p
        if not (x0 - 2 < x < x1 + 2 and z0 - 2 < z < z1 + 2): continue
        d = float(at(F, F.dirtd, x, z)); w = float(at(F, F.water, x, z)); fr = float(free_at(x, z)); c = float(clus(x, z)); ring = float(at(F, F.rings, x, z))
        if fr < 0.7 or w > -0.5: continue
        want = 0.10 + 1.5 * (c - 0.47) * 2.2 - 0.10 * max(0, d); want = max(want, 0.9 if -1.6 < ring < 0.5 else 0)
        if r.random() > want: continue
        reg = vo.regions[vo.point_region[i]]
        if -1 in reg or len(reg) < 4: continue
        P = vo.vertices[reg]; P = P - p
        if np.abs(P).max() > 1.6: continue
        a = np.argsort(np.arctan2(P[:, 1], P[:, 0])); P = P[a]
        polys = [P]
        if r.random() < 0.35:  # split by an old crack
            th = r.uniform(0, PI); n = np.array([math.cos(th), math.sin(th)]); polys = [clip(P, n, -0.03), clip(P, -n, -0.03)]
        for q in polys:
            if q is None or len(q) < 3: continue
            q = inset(q, r.uniform(0.05, 0.12)); 
            if q is None: continue
            q = chop(q, r); edge = rough_edge(q, r); keep.append(1); n = len(edge); cen = edge.mean(0)
            tilt = r.normal(0, 0.035, 2); hh = float(at(F, F.height, x, z)) + r.uniform(0.035, 0.085); base = srgb(['#6f7560', '#7d7e67', '#5f6b60', '#7f785f'][int(r.integers(4))]) * r.uniform(0.8, 1.12)
            rows = [(1.0, -0.25), (1.0, -0.022), (0.965, 0.0), (0.90, 0.006), (0.55, 0.010 + r.uniform(-0.008, 0.01))]
            for s, dz in rows:
                e = cen + (edge - cen) * s if s < 1 else edge
                for u in e: V.append((x + u[0], -(z + u[1]), hh + dz + tilt @ u)); C.append(base); ED.append(1.0 if s in (0.965,) else (0.5 if s == 0.90 else 0)); MO.append(1.0 if s >= 0.9 else 0.35)
            V.append((x + cen[0], -(z + cen[1]), hh + 0.008 + tilt @ cen)); C.append(base); ED.append(0); MO.append(0)
            for j in range(len(rows) - 1):
                for m in range(n): E.append((k + j * n + m, k + (j + 1) * n + m, k + (j + 1) * n + (m + 1) % n, k + j * n + (m + 1) % n))
            for m in range(n): E.append((k + 4 * n + m, k + 5 * n, k + 4 * n + (m + 1) % n))
            k = len(V)
    say('slabs', len(keep)); return mesh('flag', V, E, M['flag'], {'col': np.array(C), 'edge': np.array(ED, np.float32), 'm': np.array(MO, np.float32)}, smooth=False) if V else None


def clip(P, n, o):
    out = []
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]; da, db = a @ n - o, b @ n - o
        if da <= 0: out.append(a)
        if da * db < 0: out.append(a + (b - a) * da / (da - db))
    return np.array(out) if len(out) > 2 else None


def inset(P, d):
    c = P.mean(0); Q = P
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]; e = b - a; l = np.linalg.norm(e)
        if l < 1e-4: continue
        n = np.array([e[1], -e[0]]) / l
        if n @ (a - c) < 0: n = -n
        Q = clip(Q, n, n @ a - d)
        if Q is None: return None
    return Q


def chop(P, r):
    """Corners broken off."""
    for _ in range(int(r.integers(1, 4))):
        a = r.uniform(0, TAU); n = np.array([math.cos(a), math.sin(a)]); m = (P @ n).max(); lo = (P @ n).min(); Q = clip(P, n, m - r.uniform(0.04, 0.22) * (m - lo)); P = Q if Q is not None else P
    return P


def rough_edge(P, r):
    out = []
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]; e = b - a; l = np.linalg.norm(e); n = max(1, int(l / 0.11)); t = np.array([e[1], -e[0]]) / max(l, 1e-5)
        for j in range(n): q = a + e * (j / n); out.append(q + t * (r.normal(0, 0.010) if j else 0))
    return np.array(out)


def rings(F, M, seed=9):
    """The round of worked stones under every tower and heart: wedges in two or three circles, chipped and sunk, moss between."""
    r = np.random.default_rng(seed); V, E, C, ED, MO = [], [], [], [], []; x0, x1, z0, z1 = F.box
    spec = [(*t, [(0.0, 0.95, 5), (1.0, 1.75, 11), (1.82, 2.45, 17)]) for t in TOWERS] + [(*t, [(0.0, 1.4, 6), (1.46, 2.5, 13), (2.58, 3.5, 21), (3.75, 4.5, 28)]) for t in CORES]
    for cx, cz, L in spec:
        if not (x0 - 5 < cx < x1 + 5 and z0 - 5 < cz < z1 + 5): continue
        for li, (r0, r1, n) in enumerate(L):
            a0 = r.uniform(0, TAU)
            for i in range(n):
                if r.random() < (0.05, 0.08, 0.2, 0.42)[li]: continue
                g = 0.030 / max(r1, 0.6); a, b = a0 + TAU * i / n + g + r.normal(0, 0.012), a0 + TAU * (i + 1) / n - g + r.normal(0, 0.012); ri, ro = r0 + r.uniform(0.0, 0.04), r1 - r.uniform(0.0, 0.09 + 0.05 * li); st = max(3, int((b - a) * ro / 0.12))
                P = [(math.cos(a + (b - a) * j / st) * ro, math.sin(a + (b - a) * j / st) * ro) for j in range(st + 1)]
                s2 = max(1, int((b - a) * max(ri, 0.05) / 0.12)); P += [(math.cos(b + (a - b) * j / s2) * max(ri, 0.05), math.sin(b + (a - b) * j / s2) * max(ri, 0.05)) for j in range(s2 + 1)]
                P = np.array(P) + r.normal(0, 0.008, (len(P), 2)); c = P.mean(0)
                if r.random() < 0.5 and li:
                    an = r.uniform(0, TAU); nn = np.array([math.cos(an), math.sin(an)]); m = (P @ nn).max(); lo = (P @ nn).min(); Q = clip(P, nn, m - 0.14 * (m - lo)); P = Q if Q is not None else P
                c = P.mean(0); k = len(V); n2 = len(P); tilt = r.normal(0, 0.018, 2); hh = 0.05 - 0.012 * li + r.uniform(-0.01, 0.012); base = srgb(['#8a8c7c', '#7c8478', '#949080'][int(r.integers(3))]) * r.uniform(0.86, 1.12)
                wear = r.uniform(-0.012, 0.004); rows = [(1.0, -0.25, 0, 1), (1.0, -0.028, 0, 1), (0.965, -0.004, 1, 1), (0.90, 0.004, .5, .8), (0.55, 0.004 + wear, 0, .4)]
                for s, dz, ed, mo in rows:
                    for u in P: q = c + (u - c) * s; V.append((cx + q[0], -(cz + q[1]), hh + dz + tilt @ (q - c))); C.append(base); ED.append(ed); MO.append(mo)
                V.append((cx + c[0], -(cz + c[1]), hh + 0.004 + wear)); C.append(base); ED.append(0); MO.append(0.2)
                for j in range(len(rows) - 1):
                    for m in range(n2): E.append((k + j * n2 + m, k + (j + 1) * n2 + m, k + (j + 1) * n2 + (m + 1) % n2, k + j * n2 + (m + 1) % n2))
                for m in range(n2): E.append((k + 4 * n2 + m, k + 5 * n2, k + 4 * n2 + (m + 1) % n2))
    return mesh('ring', V, E, M['flag'], {'col': np.array(C), 'edge': np.array(ED, np.float32), 'm': np.array(MO, np.float32)}, smooth=False) if V else None


def grass(F, M, seed=1):
    r = np.random.default_rng(seed); kinds = [tuft('g', M['grass'], 10 + i, blades=18, L=(0.08, 0.17), w=0.013, r=0.085) for i in range(6)] + [tuft('g', M['grass'], 40 + i, blades=20, L=(0.16, 0.34), w=0.016, r=0.11, bend=(0.6, 1.7)) for i in range(5)]
    P = spread(F.box, 0.088, seed); x, z = P[:, 0], P[:, 1]; fr = free_at(x, z); d = at(F, F.dirt, x, z); w = at(F, F.water, x, z); n = fbm(x, z, 1.1, 3, 55); big = fbm(x, z, 0.21, 3, 66); ring = at(F, F.rings, x, z)
    lush = np.clip(1 - d, 0, 1); lush = lush * sstep(0.0, -0.45, w + (n - 0.5) * 0.5)
    # stray tufts creep onto the earth in patches
    pr = lush * (0.55 + 0.7 * sstep(0.3, 0.5, n)) + 0.16 * sstep(0.57, 0.70, n) * (w < -0.3); pr *= np.where(ring < -0.2, 0.10, 1.0)
    k = (r.random(len(x)) < pr) & (fr > -0.5); x, z, fr, n, big, lush = x[k], z[k], fr[k], n[k], big[k], lush[k]
    edge = sstep(1.7, 0.2, fr); tall = r.random(len(x)) < 0.10 + 0.62 * edge * sstep(0.42, 0.6, n)
    idx = np.where(tall, 6 + r.integers(0, 5, len(x)), r.integers(0, 6, len(x))); s = (0.72 + 0.55 * lush) * r.uniform(0.75, 1.3, len(x)) * (0.85 + 0.35 * edge)
    a, b, c = srgb('#74a036'), srgb('#437c48'), srgb('#a5b047'); q = sstep(0.35, 0.65, big)[:, None]; col = a + (b - a) * q; y = (sstep(0.52, 0.70, fbm(x, z, 0.38, 3, 67)) * 0.7)[:, None]; col = col + (c - col) * y; col = col * r.uniform(0.78, 1.2, (len(x), 1)) * (1 - 0.30 * edge[:, None]); 
    rot = np.stack([r.normal(0, 0.12, len(x)), r.normal(0, 0.12, len(x)), r.uniform(0, TAU, len(x))], 1); h = at(F, F.height, x, z)
    say('grass', len(x)); return scatter('grass', np.stack([x, -z, h], 1), kinds, idx, rot, s, col)


def litter(F, M, seed=2):
    """Pebbles, fallen leaves, clover, small flowers, twigs."""
    r = np.random.default_rng(seed); out = []
    peb = []
    for i in range(8):
        V, Fc = march(rock_field(100 + i, (1.0, r.uniform(0.6, 0.95), r.uniform(0.4, 0.6)), sides=6, cham=6, strata=0, cuts=0, rough=0.02), (-0.8,) * 3, (0.8,) * 3, 0.075); peb.append(mesh('peb', V, Fc, M['pebble'], smooth=False))
    P = spread(F.box, 0.235, seed + 1); x, z = P[:, 0], P[:, 1]; fr = free_at(x, z); d = at(F, F.dirt, x, z); w = at(F, F.water, x, z); n = fbm(x, z, 0.7, 3, 71); ring = at(F, F.rings, x, z)
    dd = at(F, F.dirtd, x, z); rim = sstep(-0.1, 0.12, dd) * sstep(0.85, 0.15, dd); pr = 0.05 * d + 0.42 * sstep(0.55, 0.70, n) * d + 0.40 * rim * sstep(0.44, 0.56, n) + 0.62 * sstep(-0.35, 0.1, w) * sstep(2.0, 0.2, w) + 0.12 * (w > 0); pr = np.where(ring < 0, 0.03, pr); k = (r.random(len(x)) < pr) & (fr > -1); x, z, w = x[k], z[k], w[k]; s = 0.05 + 0.16 * r.random(len(x)) ** 3.0; s = np.where(w > -0.35, s * r.uniform(0.9, 2.6, len(x)), s); h = at(F, F.height, x, z)
    col = np.array([srgb(c) for c in ('#8c8a7a', '#7a8076', '#98907c', '#6e7470')])[r.integers(0, 4, len(x))] * r.uniform(0.62, 1.0, (len(x), 1)) * np.where(w > -0.4, 0.72, 0.92)[:, None]; rot = np.stack([r.normal(0, 0.3, len(x)), r.normal(0, 0.3, len(x)), r.uniform(0, TAU, len(x))], 1)
    out.append(scatter('peb', np.stack([x, -z, h + s * 0.08], 1), peb, r.integers(0, 8, len(x)), rot, s, col)); say('pebbles', len(x))
    # grit
    P = spread(F.box, 0.13, seed + 5); x, z = P[:, 0], P[:, 1]; d = at(F, F.dirt, x, z); w = at(F, F.water, x, z); n = fbm(x, z, 1.3, 3, 75); k = (r.random(len(x)) < 0.34 * d * sstep(0.35, 0.6, n) + 0.3 * sstep(-0.3, 0.2, w)) & (free_at(x, z) > -0.6); x, z = x[k], z[k]; s = 0.018 + 0.035 * r.random(len(x)) ** 2; h = at(F, F.height, x, z); col = np.array([srgb(c) for c in ('#9a8f74', '#7c7560', '#6b6450')])[r.integers(0, 3, len(x))]
    out.append(scatter('grit', np.stack([x, -z, h + 0.004], 1), [o.copy() for o in peb[:4]], r.integers(0, 4, len(x)), np.stack([r.normal(0, .4, len(x)), r.normal(0, .4, len(x)), r.uniform(0, TAU, len(x))], 1), s, col))
    # fallen leaves
    lv = []
    for i in range(6): V, Fc, T = leaflet(1.0, r.uniform(0.22, 0.34), i, curl=r.uniform(-0.15, 0.25), fold=r.uniform(0.1, 0.4), wav=0.3); V[:, 0] -= 0.5; lv.append(mesh('lv', V, Fc, M['leaf'], {'t': T}))
    P = spread(F.box, 0.42, seed + 9); x, z = P[:, 0], P[:, 1]; fr = free_at(x, z); w = at(F, F.water, x, z); n = fbm(x, z, 0.5, 3, 81); k = (r.random(len(x)) < 0.05 + 0.55 * sstep(0.52, 0.7, n) * sstep(4.5, 0.5, fr)) & (fr > -1) & (w < 0.1); x, z = x[k], z[k]; s = r.uniform(0.10, 0.22, len(x)); h = at(F, F.height, x, z)
    col = np.array([srgb(c) for c in ('#b8842f', '#8f5a26', '#a8a23c', '#6f7a2c', '#c2662c')])[r.choice(5, len(x), p=[.25, .25, .2, .22, .08])] * r.uniform(0.7, 1.1, (len(x), 1)); out.append(scatter('fall', np.stack([x, -z, h + 0.03 + 0.03 * r.random(len(x))], 1), lv, r.integers(0, 6, len(x)), np.stack([r.normal(0, .35, len(x)), r.normal(0, .35, len(x)), r.uniform(0, TAU, len(x))], 1), s, col)); say('leaves', len(x))
    # clover and broad little plants: rosettes
    ro = []
    for i in range(5):
        B = [];
        for j in range(int(r.integers(6, 10))): V, Fc, T = leaflet(1.0, 0.27, i * 9 + j, curl=0.5, fold=0.25); a = TAU * j / 7 + r.normal(0, 0.3); B.append((turn(V, 0, -r.uniform(0.25, 0.9), a, r.uniform(0.6, 1.0)), Fc, T))
        V, Fc, T = gather(B); ro.append(mesh('ro', V, Fc, M['leaf'], {'t': T}))
    P = spread(F.box, 0.36, seed + 13); x, z = P[:, 0], P[:, 1]; fr = free_at(x, z); d = at(F, F.dirt, x, z); w = at(F, F.water, x, z); n = fbm(x, z, 0.45, 3, 85); k = (r.random(len(x)) < (0.05 + 0.75 * sstep(0.54, 0.68, n)) * (1 - d) * (0.3 + 0.7 * sstep(3, 0.4, fr))) & (fr > -1.5) & (w < -0.4); x, z = x[k], z[k]; s = r.uniform(0.10, 0.24, len(x)); h = at(F, F.height, x, z); col = np.array([srgb(c) for c in ('#4c8a3c', '#6aa045', '#3f7a4a')])[r.integers(0, 3, len(x))] * r.uniform(0.75, 1.1, (len(x), 1))
    out.append(scatter('ros', np.stack([x, -z, h + 0.02], 1), ro, r.integers(0, 5, len(x)), np.stack([r.normal(0, .1, len(x)), r.normal(0, .1, len(x)), r.uniform(0, TAU, len(x))], 1), s, col)); say('plants', len(x))
    # flowers in clusters along the edges
    fl = []
    for i in range(3):
        B = []
        for j in range(5): V, Fc, T = leaflet(1.0, 0.38, j, curl=0.25, tip=0.8, fold=-0.1); B.append((turn(V, 0, -0.35, TAU * j / 5, 1.0), Fc, T))
        V, Fc, T = gather(B); fl.append(mesh('fl', V, Fc, M['leaf'], {'t': T}))
    cx = r.uniform(F.box[0], F.box[1], 900); cz = r.uniform(F.box[2], F.box[3], 900); fr = free_at(cx, cz); k = (fr > -0.5) & (fr < 1.5) & (at(F, F.water, cx, cz) < -0.5) & (at(F, F.dirt, cx, cz) < 0.3) & (r.random(900) < 0.55); cx, cz = cx[k], cz[k]; X, Z, CO = [], [], []
    for a, b in zip(cx, cz): m = int(r.integers(5, 14)); X.append(a + r.normal(0, 0.28, m)); Z.append(b + r.normal(0, 0.28, m)); c = srgb(['#7fb4ea', '#f2d765', '#ece6d8', '#e58fb0'][r.choice(4, p=[.45, .25, .22, .08])]); CO.append(np.repeat(c[None], m, 0) * r.uniform(0.8, 1.1, (m, 1)))
    if X: X, Z, CO = map(np.concatenate, (X, Z, CO)); h = at(F, F.height, X, Z); out.append(scatter('flo', np.stack([X, -Z, h + r.uniform(0.12, 0.2, len(X))], 1), fl, r.integers(0, 3, len(X)), np.stack([r.normal(0, .3, len(X)), r.normal(0, .3, len(X)), r.uniform(0, TAU, len(X))], 1), r.uniform(0.045, 0.075, len(X)), CO))
    return out


def roots(F, M, seed=21):
    """Old roots that come out from under the walls, run a little way over the earth and go back in."""
    r = np.random.default_rng(seed); x0, x1, z0, z1 = F.box; P = spread((-54, 54, -20, 20), 1.7, seed); fr = free_at(P[:, 0], P[:, 1]); P = P[(fr > 0.15) & (fr < 1.0) & (r.random(len(P)) < 0.42)]; n = 0
    for x, z in P:
        e = 0.35; gx = float(free_at(x + e, z) - free_at(x - e, z)); gz = float(free_at(x, z + e) - free_at(x, z - e)); L = math.hypot(gx, gz) + 1e-6; a = math.atan2(gz / L, gx / L) + r.normal(0, 0.55); R0 = r.uniform(0.045, 0.105); LEN = r.uniform(1.6, 3.9)
        for b in range(1 + int(r.random() < 0.55)):
            C, W = [], []; px, pz, h = x - 0.5 * math.cos(a), z - 0.5 * math.sin(a), a + b * r.choice([-1, 1]) * r.uniform(0.35, 0.8); m = int(LEN / 0.09); w0 = r.uniform(0, TAU); s = R0 * (1 if b == 0 else 0.7)
            for i in range(m):
                t = i / (m - 1); h += math.sin(i * 0.23 + w0) * 0.06 + r.normal(0, 0.035); px += math.cos(h) * 0.09; pz += math.sin(h) * 0.09; C.append((px, pz, t)); W.append(s * (1 - t * 0.78))
            C = np.array(C); W = np.array(W)
            if C[:, 0].max() < x0 - 1 or C[:, 0].min() > x1 + 1 or C[:, 1].max() < z0 - 1 or C[:, 1].min() > z1 + 1: continue
            y = at(F, F.height, C[:, 0], C[:, 1]) + W * 0.30 + 0.05 * np.sin(C[:, 2] * 9 + w0) * W / R0 - 0.16 * sstep(0.72, 1.0, C[:, 2]); v, f = flora.tube(np.stack([C[:, 0], -C[:, 1], y], 1), W, 7, n); mesh('rootlet', v, f, M['root']); n += 1
    say('roots', n)


def build(box, res=16):
    M = mats(); F = Fields(res, box); terrain(F, M); slabs(F, M); rings(F, M); grass(F, M); litter(F, M); roots(F, M); return F, M


if __name__ == '__main__':
    x, z, s = (float(v) for v in (sys.argv[1:4] if len(sys.argv) > 3 else (-13.4, 0, 14))); spp = int(sys.argv[4]) if len(sys.argv) > 4 else 32
    sc = reset(spp); F, M = build((x - s, x + s, z - s, z + s)); sky(k=0.9); sun(3.2)
    say('built'); print(eye(x, -z, s * 1.6, s * 1.6, float(os.environ.get('PPU', 72)))); shoot('/tmp/work/w/g.png'); say('shot')
