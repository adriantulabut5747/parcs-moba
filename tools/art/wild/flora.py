"""Plants of the wild map, modelled: ferns, broad leaves, bushes, ivy, saplings, crowns, tall grass, roots."""
from wk import *


def fern(seed, mat, n=9, L=1.0):
    r = np.random.default_rng(seed); B = []
    for i in range(n):
        a = TAU * i / n + r.normal(0, 0.25); l = L * r.uniform(0.7, 1.05); up = r.uniform(0.75, 1.25); bend = r.uniform(1.3, 2.0); m = 13; x = z = 0.0; th = up; P = []
        for k in range(m + 1): P.append((x, z, th)); x += math.cos(th) * l / m; z += math.sin(th) * l / m; th -= bend / m
        for k in range(1, m + 1):
            t = k / m; w = l * 0.24 * math.sin(PI * min(1, 0.16 + t * 0.86)) ** 0.8 + 0.01
            for s in (-1, 1):
                V, F, T = leaflet(w, l * 0.036, k, curl=0.25, nseg=3, fold=0.2); V = turn(V, 0, 0, s * (1.15 - 0.35 * t)); q = P[k]; V = turn(V, 0, -q[2], 0) + np.array([q[0], 0, q[1]]); B.append((turn(V, 0, 0, a), F, T * 0.3 + t * 0.7))
        # the rib
        V, F = [], []
        for k in range(m + 1): q = P[k]; w = l * 0.012 * (1 - k / m * 0.8); V += [(q[0], -w, q[1] + 0.003), (q[0], w, q[1] + 0.003)]
        for k in range(m): F.append((2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1))
        B.append((turn(np.array(V), 0, 0, a), F, np.ones(len(V)) * 0.9))
    V, F, T = gather(B); return mesh('fern', V, F, mat, {'t': T})


def broad(seed, mat, n=8, L=0.8, w=0.2, up=(0.5, 1.2), stalk=0.25):
    """Big soft leaves on stalks, like taro."""
    r = np.random.default_rng(seed); B = []
    for i in range(n):
        a = TAU * i * 0.382 + r.normal(0, 0.2); l = L * r.uniform(0.65, 1.05); u = r.uniform(*up); h = stalk * r.uniform(0.6, 1.5); V, F, T = leaflet(l, w * l / L * r.uniform(0.85, 1.15), seed * 50 + i, curl=0.45, nseg=7, tip=1.9, fold=0.22, wav=0.12); V = turn(V, 0, -(u - 0.55), 0) + np.array([h * math.cos(u) * 0.8, 0, h * math.sin(u) + 0.02]); B.append((turn(V, 0, 0, a), F, T))
        s = np.array([(0, -0.012, 0), (0, 0.012, 0), (h * math.cos(u) * 0.8, 0.008, h * math.sin(u) + 0.02), (h * math.cos(u) * 0.8, -0.008, h * math.sin(u) + 0.02)]); B.append((turn(s, 0, 0, a), [(0, 1, 2, 3)], np.full(4, 0.2)))
    V, F, T = gather(B); return mesh('broad', V, F, mat, {'t': T})


def clump(seed, mat, R=0.8, H=0.7, leaves=420, leaf=0.15, wide=0.36, spiky=0.0, flat=1.0, lobes=5):
    """A leafy mound: leaves standing off a lumpy dome, all looking out and up."""
    r = np.random.default_rng(seed); B = []; Lb = [(r.uniform(-0.55, 0.55) * R, r.uniform(-0.55, 0.55) * R, r.uniform(0.45, 0.8) * R, r.uniform(0.55, 1.0)) for _ in range(lobes)] + [(0, 0, R * 0.8, 1.0)]
    for i in range(leaves):
        lx, ly, lr, lh = Lb[int(r.integers(len(Lb)))]; a = r.uniform(0, TAU); e = math.asin(r.uniform(-0.05, 1.0)); k = r.uniform(0.72, 1.0); c, s = math.cos(e), math.sin(e); p = np.array([lx + math.cos(a) * c * lr * k, ly + math.sin(a) * c * lr * k, max(0.02, s * H * lh * k * (lr / R * 0.4 + 0.7))]); l = leaf * r.uniform(0.7, 1.3)
        V, F, T = leaflet(l, l * wide * 0.5, i, curl=0.3 * (1 - spiky), nseg=3, tip=1.5 + spiky, fold=0.35); pit = e * (0.75 if not spiky else 1.0) + r.normal(0, 0.35) - 0.15; B.append((turn(V, r.normal(0, 0.5), -pit, a + r.normal(0, 0.45)) + p, F, np.full(len(V), 0.0) + np.clip(k * 1.4 - 0.75 + 0.35 * s, 0, 1) * 0.8 + T * 0.2))
    V, F, T = gather(B); return mesh('clump', V, F, mat, {'t': T})


def tube(P, R, n=8, seed=0, lump=0.12, uv=False):
    """A root or a branch along points P with radii R: (V, F)."""
    P = np.asarray(P, float); m = len(P); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True) + 1e-9; u = np.array([0, 0, 1.0]) if abs(D[0][2]) < 0.9 else np.array([1.0, 0, 0]); V, F = [], []; r = np.random.default_rng(seed); ph = r.uniform(0, 6, 3)
    for i in range(m):
        a = np.cross(D[i], u); a /= np.linalg.norm(a) + 1e-9; b = np.cross(a, D[i]); u = b
        for k in range(n): t = TAU * k / n; q = R[i] * (1 + lump * (math.sin(t * 2 + ph[0] + i * 0.35) + 0.7 * math.sin(t * 3 + ph[1] - i * 0.5) + 0.5 * math.sin(i * 1.3 + ph[2]))); V.append(P[i] + a * math.cos(t) * q + b * math.sin(t) * q)
    for i in range(m - 1):
        for k in range(n): F.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
    k0 = len(V); V.append(P[-1] + D[-1] * R[-1] * 0.8)
    for k in range(n): F.append(((m - 1) * n + k, (m - 1) * n + (k + 1) % n, k0))
    if not uv: return np.array(V, np.float32), F
    # the seam's points twice, so bark can run round
    W = np.array(V[:k0], np.float32).reshape(m, n, 3); W = np.concatenate([W, W[:, :1]], 1); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); q = TAU * float(np.mean(R)) / 1.1; rep = round(q) if q > 1.4 else max(0.4, q); U = np.stack(np.broadcast_arrays(np.linspace(0, rep, n + 1)[None], s[:, None] / 1.4), -1); G = []
    for i in range(m - 1):
        for k in range(n): a = i * (n + 1) + k; G += [(a, a + 1, a + n + 2), (a, a + n + 2, a + n + 1)]
    return W.reshape(-1, 3), np.array(G), U.reshape(-1, 2).astype(np.float32)


def crown(seed, mat, R=1.6, H=1.35):
    """A piece of a tree's roof: twigs of leaves standing in tiers, light on top, open and dark beneath."""
    r = np.random.default_rng(seed); B = []; Lb = [(0, 0, 0.55, 1.0)] + [(math.cos(a) * R * 0.5, math.sin(a) * R * 0.5, r.uniform(0.42, 0.55), r.uniform(0.62, 0.9)) for a in np.arange(5) * TAU / 5 + r.uniform(0, 6)]
    for lx, ly, lr, lh in Lb:
        lr = lr * R
        for i in range(74):
            a = i * 2.399 + r.normal(0, 0.2); e = math.asin(min(1, max(-0.25, 1 - (i + 0.5) / 62 * 1.05))); c, s = math.cos(e), math.sin(e); k = r.uniform(0.82, 1.06); p = np.array([lx + math.cos(a) * c * lr * k, ly + math.sin(a) * c * lr * k, H * lh * 0.35 + s * H * 0.62 * lh * k]); 
            # a twig: leaves in a fan
            for j in range(9):
                l = 0.235 * r.uniform(0.75, 1.2); V, F, T = leaflet(l, l * 0.21, i * 9 + j, curl=0.35, nseg=3, tip=1.7, fold=0.35); fan = (j / 8 - 0.5) * 2.5 + r.normal(0, 0.12); V = turn(V, r.normal(0, 0.3), 0.12 + abs(fan) * 0.1, fan); V = turn(V, 0, -(e * 0.62) + r.normal(0, 0.14) + 0.12, a) + p; B.append((V, F, np.clip(0.18 + 0.66 * max(0, s) + 0.18 * T + r.normal(0, 0.07), 0, 1) * np.ones(len(V))))
    V, F, T = gather(B); return mesh('crown', V, F, mat, {'t': T})


def reed(seed, mat, n=46, L=(0.95, 1.5), R=0.52):
    """Tall grass to hide in: broad blades that stand and bow at the tip."""
    r = np.random.default_rng(seed); B = []
    for i in range(n):
        a = r.uniform(0, TAU); q = R * math.sqrt(r.random()); l = r.uniform(*L) * (1 - 0.25 * q / R); aa = a + r.normal(0, 0.9); B.append(blade(l, r.uniform(0.028, 0.052), r.uniform(0.5, 1.5), aa, r.uniform(0.02, 0.32), 7, (math.cos(a) * q, math.sin(a) * q), fold=0.35))
    V, F, T = gather(B); return mesh('reed', V, F, mat, {'t': np.clip(T * 0.95 + 0.02, 0, 1)})


def two(name, A, B, ma, mb):
    """One plant of two stuffs: green and petal."""
    V, F, T = gather(A); U, G, S = gather(B); o = mesh(name, np.concatenate([V, U]), [tuple(f) for f in F] + [tuple(i + len(V) for i in f) for f in G], ma, {'t': np.concatenate([T, S])}); o.data.materials.append(mb); ix = np.zeros(len(o.data.polygons), np.int32); ix[len(F):] = 1; o.data.polygons.foreach_set('material_index', ix); return o


def vine(seed, mat, strands=7, W=0.75):
    """A curtain of creepers let down over an edge: leaves on strings of uneven length, thick at the lip."""
    r = np.random.default_rng(seed); B = []
    for i in range(strands):
        x = (i + 0.5) / strands * 2 - 1; L = r.uniform(0.8, 2.3) * (1 - 0.45 * x * x); px, py = x * W + r.normal(0, 0.05), 0.0; n = int(L / 0.042)
        for k in range(n):
            t = k / n; z = 0.10 - t * L; px += r.normal(0, 0.012); l = r.uniform(0.11, 0.18) * (1.15 - 0.5 * t); side = -1 if k % 2 else 1; V, F, T = leaflet(l, l * 0.40, i * 99 + k, curl=0.35, nseg=3, tip=1.6, fold=0.25); V = turn(V, r.normal(0, 0.4), 0.9 + r.normal(0, 0.3), side * r.uniform(0.3, 1.2) - 0.75 * PI); out = np.array([-0.707, -0.707, 0]) * r.uniform(0.02, 0.10); B.append((V + np.array([px * 0.707, -px * 0.707, z]) + out, F, np.clip(0.85 - 0.55 * t + r.normal(0, 0.12), 0.05, 1) * np.ones(len(V))))
    for i in range(70):  # the lip
        px = r.uniform(-1, 1) * W * 1.1; l = r.uniform(0.11, 0.17); V, F, T = leaflet(l, l * 0.42, i, curl=0.3, nseg=3, tip=1.6, fold=0.25); V = turn(V, r.normal(0, 0.4), r.uniform(-0.3, 0.6), r.uniform(0, TAU)); B.append((V + np.array([px * 0.707, -px * 0.707, 0]) + np.array([-0.707, -0.707, 0]) * r.uniform(-0.25, 0.10) + np.array([0, 0, r.uniform(0.02, 0.17)]), F, np.clip(0.8 + T * 0.2 + r.normal(0, 0.1), 0, 1)))
    V, F, T = gather(B); return mesh('vine', V, F, mat, {'t': T})


def bloom(seed, ma, mb, n=16, tall=(0.32, 0.62), size=0.10, petals=5):
    """Wild flowers in a knot of leaves."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(26): l = r.uniform(0.22, 0.42); V, F, T = leaflet(l, l * 0.17, i, curl=0.6, nseg=4, tip=1.6, fold=0.3); a = r.uniform(0, TAU); q = r.uniform(0, 0.22); A.append((turn(V, 0, -r.uniform(0.35, 1.1), a) + np.array([math.cos(a) * q, math.sin(a) * q, 0]), F, T * 0.8 + 0.1))
    for i in range(n):
        a, q, h = r.uniform(0, TAU), 0.40 * math.sqrt(r.random()), r.uniform(*tall); c = np.array([math.cos(a) * q, math.sin(a) * q, 0]); top = c * 1.25 + np.array([0, 0, h]); s = np.array([c + (-.006, 0, 0), c + (.006, 0, 0), top + (.004, 0, 0), top + (-.004, 0, 0)]); A.append((s, [(0, 1, 2, 3)], np.full(4, 0.45))); z = size * r.uniform(0.7, 1.2); tx, ty = r.normal(0, 0.35, 2) - np.array([-0.15, 0.15])
        for j in range(petals): V, F, T = leaflet(z, z * 0.36, i * 9 + j, curl=0.3, nseg=3, tip=0.9, fold=-0.1); B.append((turn(turn(V, 0, -0.45, TAU * j / petals), tx, ty, 0) + top, F, 0.25 + 0.75 * T))
    return two('bloom', A, B, ma, mb)


def caps(seed, ma, mb, n=9):
    """A family of mushrooms: pale stems, round hats."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(n):
        a = r.uniform(0, TAU); q = 0.34 * math.sqrt(r.random()) * (1 if i else 0); R = r.uniform(0.07, 0.17) * (1.35 if i == 0 else 1); h = R * r.uniform(1.4, 2.4); c = np.array([math.cos(a) * q, math.sin(a) * q, 0]); lean = r.normal(0, 0.12, 2); m = 12
        def ring(rs, zs): return np.array([[c[0] + lean[0] * z + math.cos(TAU * k / m) * w, c[1] + lean[1] * z + math.sin(TAU * k / m) * w, z] for w, z in zip(rs, zs) for k in range(m)])
        fc = lambda n: [(j * m + k, j * m + (k + 1) % m, (j + 1) * m + (k + 1) % m, (j + 1) * m + k) for j in range(n - 1) for k in range(m)]
        A.append((ring([R * .26, R * .20, R * .22], [0, h * .5, h]), fc(3), np.full(3 * m, 0.9))); t = np.linspace(0, 1, 6); B.append((ring(R * np.maximum(0.004, np.cos(t * 1.5707)) ** 0.8, h * .92 + R * .62 * np.sin(t * PI / 2)), fc(6), np.repeat(0.25 + 0.75 * t, m)))
    return two('caps', A, B, ma, mb)


def lily(seed, ma, mb):
    """Round leaves lying on still water, a flower or two."""
    r = np.random.default_rng(seed); A, B, P = [], [], []
    for i in range(40):
        a, q, R = r.uniform(0, TAU), 0.72 * math.sqrt(r.random()), r.uniform(0.11, 0.21); x, y = math.cos(a) * q, math.sin(a) * q
        if any((x - u) ** 2 + (y - v) ** 2 < (R + w) ** 2 * 0.9 for u, v, w in P): continue
        P.append((x, y, R)); m = 18; g = r.uniform(0, TAU); t = np.linspace(0.16, TAU - 0.16, m); V = np.concatenate([[(x, y, 0.012)], np.stack([x + np.cos(t + g) * R * 0.62, y + np.sin(t + g) * R * 0.62, np.full(m, 0.014)], 1), np.stack([x + np.cos(t + g) * R, y + np.sin(t + g) * R, 0.02 + 0.012 * np.sin(t * 3 + g)], 1)]); A.append((V, [(0, 1 + k, 2 + k) for k in range(m - 1)] + [(1 + k, 1 + m + k, 2 + m + k, 2 + k) for k in range(m - 1)], np.concatenate([[0.25], np.full(m, 0.45 + r.uniform(-.1, .2)), np.full(m, 0.85)])))
    for u, v, w in P[:2]:
        for j in range(14): z = 0.12 if j < 8 else 0.085; V, F, T = leaflet(z, z * 0.30, j, curl=-0.5, nseg=3, tip=1.3, fold=0.2); B.append((turn(V, 0, -(0.45 if j < 8 else 0.95), TAU * j / 8 + (0 if j < 8 else 0.3)) + np.array([u, v, 0.03]), F, 0.3 + 0.7 * T))
    return two('lily', A, B, ma, mb)


def palm(seed, mat): return fern(seed, mat, n=15, L=1.75)


def make(M):
    """Every kind and look of plant once: {(kind, v): object}."""
    O = {}
    for v in range(6): O['crown', v] = crown(200 + v, M['crown'])
    for v in range(3): O['palm', v] = palm(300 + v, M['palm'])
    for v in range(4):
        O['bush', v] = clump(400 + v, M['bush'], R=0.85, H=0.85, leaves=900, leaf=0.17, wide=0.5, lobes=6); O['teal', v] = clump(500 + v, M['teal'], R=0.8, H=0.8, leaves=620, leaf=0.27, wide=0.30, spiky=0.7, lobes=5)
        O['fern', v] = fern(600 + v, M['fern'], n=9 + v, L=0.95); O['taro', v] = broad(700 + v, M['broad'], n=9 + v % 3, L=0.72, w=0.21, stalk=0.34)
    for v in range(3): O['vine', v] = vine(900 + v, M['ivy'], strands=9 + v)
    for v, c in enumerate(('blue', 'white', 'blue', 'gold')): O['bloom', v] = bloom(920 + v, M['fern'], M[c], n=(20, 14, 13, 16)[v], size=(0.085, 0.10, 0.115, 0.09)[v], petals=(5, 6, 5, 6)[v])
    for v in range(3): O['caps', v] = caps(940 + v, M['stem'], M['cap'], n=7 + 2 * v)
    for v in range(2): O['lily', v] = lily(950 + v, M['pad'], M['white' if v else 'rose'])
    for (k, v), o in O.items(): o.name = '%s_%d' % (k, v)
    return O


def bark(q, sides=9, steps=8):
    """The same trunk for the game: few faces, a place on the bark for every corner. (V, F, U)"""
    keep = tube.__defaults__; got = []; x, z, y = q['top']; q = dict(q, top=(x, z, y - 0.30 - q['r'] * 1.2)); real = globals()['tube']
    def few(P, R, n=8, seed=0, lump=0.12):
        m = len(P); big = n >= 16; k = steps if big else (4 if n == 8 else 6); i = np.unique(np.round(np.linspace(0, m - 1, k)).astype(int)); R = np.asarray(R); got.append(real(np.asarray(P)[i], R[i], sides if big else 5, seed, lump, uv=True)); return np.zeros((3, 3)), []
    globals()['tube'] = few
    try: trunk(q, only=0)
    finally: globals()['tube'] = real
    V, F, U, k = [], [], [], 0
    for v, f, u in got: V.append(v); F.append(f + k); U.append(u); k += len(v)
    return np.concatenate(V), np.concatenate(F), np.concatenate(U)


def trunk(q, only=None):
    """A living trunk with roots that run out over the ground: (V, F) in Blender's axes, and the same with few faces."""
    r = np.random.default_rng(q['seed']); out = []
    for few in (0, 1) if only is None else (only,):
        r = np.random.default_rng(q['seed']); L = []; A = np.array([q['x'], -q['z'], q['y'] - 0.3]); B = np.array([q['top'][0], -q['top'][1], q['top'][2] + 0.1]); m = 5 if few else 16; t = np.linspace(0, 1, m); side = np.array([-(B - A)[1], (B - A)[0], 0]); C = A + (B - A) * t[:, None] + np.outer(np.sin(t * PI * 1.6) * 0.10 * q['h'], r.normal(0, 1, 3) * np.array([1, 1, 0])); R = q['r'] * (1.05 - 0.45 * t + 1.1 * np.exp(-t * 9)); L.append(tube(C, R, 6 if few else 16, q['seed'], 0.10))
        for i in range(2 + (q['r'] > 0.3) * 1):  # limbs under the leaves
            a = r.uniform(0, TAU); k = 0.7 + 0.1 * i; p = A + (B - A) * k; d = np.array([math.cos(a), math.sin(a), 0.55]); s = np.linspace(0, 1, 3 if few else 7)[:, None]; L.append(tube(p + d * s * q['h'] * 0.26, q['r'] * (0.45 - 0.3 * s[:, 0]), 4 if few else 8, i))
        for i in range(q['roots']):
            a = TAU * i / q['roots'] + r.normal(0, 0.3); ln = q['r'] * r.uniform(3.0, 6.5); m2 = 5 if few else 18; s = np.linspace(0, 1, m2); wob = np.sin(s * 5 + r.uniform(0, 6)) * 0.16 * ln * s; rx, ry = A[0] + math.cos(a) * (q['r'] * 0.5 + s * ln) - math.sin(a) * wob, A[1] + math.sin(a) * (q['r'] * 0.5 + s * ln) + math.cos(a) * wob; g0 = np.array([q['land'](u, -v) for u, v in zip(rx, ry)]); z = np.maximum(g0, 0) * 0 + g0 + q['r'] * 1.5 * np.exp(-s * 4.5) + 0.03; L.append(tube(np.stack([rx, ry, z], 1), q['r'] * (0.55 * (1 - s) ** 0.8 + 0.10), 5 if few else 10, i))
        V, F, k = [], [], 0
        for v, f in L: V.append(v); F += [tuple(j + k for j in p) for p in f]; k += len(v)
        out.append((np.concatenate(V), F))
    return out


def leafmats():
    M = {}
    def leaf(name, dark, light, trans=0.35, rough=0.42, spec=0.4):
        t = NT(name); v = t.at('tintc', 'INSTANCER'); h = t.at('t', out='Fac'); n = t.noise(1.7, 3); c = t.mix(h, srgb(dark), srgb(light)); c = t.mix(1.0, c, v, 'MULTIPLY'); c = t.mix(t.ramp(n, 0.35, 0.65, 0, 0.35), c, t.mix(1.0, c, np.array([1.25, 1.1, 0.6]), 'MULTIPLY')); M[name] = t.skin(c, rough, trans=trans, tcol=t.mix(1.0, c, np.array([1.5, 1.5, 0.5]), 'MULTIPLY'), spec=spec)
    leaf('fern', '#1c4a2a', '#79a83c'); leaf('broad', '#2c6a40', '#5f9c50', 0.3, 0.3, 0.5); leaf('bush', '#12372a', '#4f8c45', 0.35, 0.45); leaf('teal', '#103a3a', '#3f8a72', 0.3, 0.38, 0.5); leaf('ivy', '#17402a', '#5b8f3a', 0.2, 0.35, 0.5); leaf('palm', '#1d4a30', '#6da046', 0.4, 0.4); leaf('crown', '#0f3327', '#5a9440', 0.4, 0.45); leaf('reed', '#143222', '#8aa845', 0.35, 0.45, 0.35)
    leaf('blue', '#2f5fae', '#9fd0ff', 0.3, 0.6, 0.2); leaf('white', '#c9b36a', '#f6f1e2', 0.3, 0.6, 0.2); leaf('gold', '#b56a1c', '#ffd95e', 0.3, 0.6, 0.2); leaf('rose', '#d98aa0', '#fbe6ea', 0.3, 0.6, 0.2); leaf('stem', '#8c7f62', '#d8ccad', 0.1, 0.7, 0.2); leaf('cap', '#5a2f1e', '#a8683c', 0.1, 0.45, 0.4); leaf('pad', '#1f5a3c', '#5fa04c', 0.1, 0.35, 0.6)
    return M
