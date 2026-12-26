"""The plants of the hill forest: maples, firs, birches, bracken, lupins, rowan and plume grass, each in the place of one of the jungle's."""
from wk import *
from flora import crown, fern, broad, clump, vine, bloom, umbels, snowball, reed, two, tube, lily, heartleaf, _take


def pine(seed, mat, ms, H=2.7, R=1.12, low=-1.5):
    """A fir's head: tiers of drooping boughs round a stem, needles in flat sprays, light on the shoulders."""
    r = np.random.default_rng(seed); B = []; S = []; n = 13; P = np.array([[0.03 * math.sin(t * 6), 0, low + t * H] for t in np.linspace(0, 1, 9)]); V, F = tube(P, np.linspace(.085, .012, 9), 8, seed, .2); S.append((V, F, np.full(len(V), .4)))
    for k in range(n):
        t = k / (n - 1); z = low + 0.10 + t * (H - 0.16); L0 = R * (1 - t) ** 0.82 + 0.10; m = int(round(8 - 3.4 * t)); a0 = r.uniform(0, TAU)
        for j in range(m):
            a = a0 + TAU * j / m + r.normal(0, .16); L = L0 * r.uniform(.78, 1.10); up = 0.22 - 0.50 * (1 - t) + r.normal(0, .07); g = max(5, int(L / 0.050))
            for i in range(1, g + 1):
                s = i / g; x = L * s; y = L * (up * s - 0.12 * s + 0.20 * s * s); w = 0.40 * L0 * (1 - s) ** .7 * min(1, .35 + 2.2 * s) + .045
                for e in (-1, 1):
                    l = w * r.uniform(.8, 1.15); V, F, T = leaflet(l, .023, i, curl=.42, nseg=3, tip=1.3, fold=.2); V = turn(V, 0, -.05 + r.normal(0, .10), e * (1.02 - .30 * s)); V = turn(V, 0, -math.atan(up), 0) + np.array([x, 0, y]); V = turn(V, 0, 0, a) + np.array([0, 0, z]); B.append((V, F, np.clip(.12 + .50 * s + .26 * T + .16 * t + r.normal(0, .06), 0, 1)))
            V, F, T = leaflet(.12, .02, 1, curl=.1, nseg=3); V = turn(V, 0, 0, a) + np.array([math.cos(a) * L, math.sin(a) * L, z + L * (up + .08)]); B.append((V, F, np.full(len(V), .9)))
    return two('pine', B, S, mat, ms)


def birch(seed, ml, ms):
    """A young birch or three: thin white stems with dark marks, gold leaves that hang loose and let the light by."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(3):
        a = r.uniform(0, TAU); q = (.05, .30, .36)[i]; h = r.uniform(1.75, 2.15) * (1, .80, .66)[i]; c = np.array([math.cos(a) * q, math.sin(a) * q, 0]); ln = np.array([r.normal(0, .10), r.normal(0, .10), 0]) + c * .35; P = np.array([c + ln * t + np.array([.03 * math.sin(t * 5 + i), .03 * math.cos(t * 4), h * t]) for t in np.linspace(0, 1, 15)]); V, F = tube(P, np.linspace(.040, .010, 15), 8, seed + i, .12); A.append((V, F, np.where((np.arange(len(V)) // 8 + i) % 4 == 0, .12, .92)))
        for k in range(15):
            t = .34 + .66 * (k + r.random()) / 15; b = r.uniform(0, TAU); l = (.62 - .36 * t) * r.uniform(.7, 1.1); p0 = P[int(t * 14)]; d = np.array([math.cos(b), math.sin(b), .55]); Q = np.array([p0 + d * l * s - np.array([0, 0, .42 * l * s * s]) for s in np.linspace(0, 1, 5)]); V, F = tube(Q, np.linspace(.010, .003, 5), 4, k); A.append((V, F, np.full(len(V), .35)))
            for j in range(30):
                s = r.uniform(.2, 1.05); p = p0 + d * l * s - np.array([0, 0, .42 * l * s * s]) + r.normal(0, .060, 3); z = r.uniform(.055, .090); V, F, T = leaflet(z, z * .42, j, curl=.3, nseg=3, tip=1.2, fold=.25); V = turn(V, r.normal(0, .5), .75 + r.normal(0, .45), r.uniform(0, TAU)); B.append((V + p, F, np.clip(.30 + .45 * t + .25 * s + r.normal(0, .12), 0, 1) * np.ones(len(V))))
    return two('birch', A, B, ms, ml)


def lupin(seed, ma, mb, spikes=9):
    """Tall spires packed with small flowers, pale at the tip, over a mound of cut leaves."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(34):
        a = r.uniform(0, TAU); q = .34 * math.sqrt(r.random()); h = r.uniform(.12, .38); c = np.array([math.cos(a) * q, math.sin(a) * q, h])
        for j in range(8): l = r.uniform(.13, .19); V, F, T = leaflet(l, l * .17, j, curl=.35, nseg=4, tip=1.1, fold=.35); A.append((turn(turn(V, 0, -.20, TAU * j / 8), r.normal(0, .22), r.normal(0, .22), 0) + c, F, .25 + .55 * T))
    for i in range(spikes):
        a = TAU * (i + r.uniform(-.3, .3)) / spikes; q = .06 if i == 0 else r.uniform(.16, .44); H = r.uniform(.95, 1.40) * (1.15 if i == 0 else 1); c = np.array([math.cos(a) * q, math.sin(a) * q, 0]); ln = c * .40 + np.array([r.normal(0, .06), r.normal(0, .06), 0]); P = np.array([c + ln * t + np.array([0, 0, H * t]) for t in np.linspace(0, 1, 6)]); V, F = tube(P, np.linspace(.016, .007, 6), 5, i); A.append((V, F, np.full(len(V), .55))); n = 14
        for k in range(n):
            t = k / (n - 1); z = .40 + .60 * t; R = (.112 * (1 - t) ** .70 + .016) * r.uniform(.92, 1.08); m = 7 if t < .6 else 5
            for j in range(m):
                an = TAU * (j + .5 * (k % 2)) / m + r.normal(0, .08); l = R * r.uniform(.9, 1.12)   # each a small hood with a lip
                V, F, T = leaflet(l, l * .30, j, curl=-.75, nseg=4, tip=.62, fold=-.45); V = turn(V, 0, .10 - .75 * t, an); B.append((V + c + ln * z + np.array([0, 0, H * z]), F, np.clip(.08 + .62 * T + .32 * t, 0, 1)))
                V, F, T = leaflet(l * .62, l * .22, j, curl=.5, nseg=3, tip=.8, fold=.2); V = turn(V, 0, .25 - .6 * t, an); B.append((V + c + ln * z + np.array([0, 0, H * z - .012]), F, np.clip(.45 + .5 * T, 0, 1)))
    return two('lupin', A, B, ma, mb)


def rowan(seed, ma, mb, heads=20):
    """A shrub hung with bunches of red berries."""
    r = np.random.default_rng(seed); o = clump(seed, ma, R=.78, H=.86, leaves=560, leaf=.23, wide=.34, lobes=5); A = [_take(o)]; V0 = A[0][0]; B = []; C = []
    for i in range(500):
        a, e = r.uniform(0, TAU), math.asin(r.uniform(.05, .98)); d = np.array([math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)]); q = np.linalg.norm(V0 - (V0 @ d)[:, None] * d, axis=1); near = V0[q < .10]
        if not len(near): continue
        c = d * ((near @ d).max() - .01); 
        if any(np.linalg.norm(c - x) < .235 for x in C): continue
        C.append(c)
        for j in range(24):
            p = c + r.normal(0, .044, 3) * np.array([1, 1, .75]); z = r.uniform(.021, .030); m = 7; rs = [.05, .8, 1, .7, .05]; zs = [-1, -.6, .1, .75, 1]; W = np.array([[p[0] + math.cos(TAU * k / m) * w * z, p[1] + math.sin(TAU * k / m) * w * z, p[2] + y * z] for w, y in zip(rs, zs) for k in range(m)]); B.append((W, [(u * m + k, u * m + (k + 1) % m, (u + 1) * m + (k + 1) % m, (u + 1) * m + k) for u in range(4) for k in range(m)], np.repeat([.1, .25, .55, .8, 1.0], m)))
        if len(C) >= heads: break
    return two('rowan', A, B, ma, mb)


def plume(seed, ma, mb, n=13):
    """Pampas: a fountain of narrow leaves and tall feathers of silver and gold that catch the low sun."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(120): a = r.uniform(0, TAU); q = r.uniform(0, .16); A.append(blade(r.uniform(.75, 1.35), r.uniform(.010, .017), r.uniform(1.2, 2.5), a, r.uniform(.15, .60), 7, (math.cos(a) * q, math.sin(a) * q), fold=.3))
    for i in range(n):
        a = TAU * i / n + r.normal(0, .2); q = r.uniform(.03, .14); h = r.uniform(1.25, 1.85); tilt = r.uniform(.10, .34); f = lambda t: np.array([math.cos(a) * (q + tilt * h * t ** 1.8 * .9), math.sin(a) * (q + tilt * h * t ** 1.8 * .9), h * t * (1 - .10 * t)]); P = np.array([f(t) for t in np.linspace(0, 1, 8)]); V, F = tube(P, np.linspace(.011, .004, 8), 5, i); A.append((V, F, np.full(len(V), .7)))
        for k in range(150):
            t = .60 + .44 * r.random(); u = (t - .60) / .44; p = f(t); l = .125 * math.sin(PI * min(1, .18 + .80 * u)) * r.uniform(.7, 1.2) + .02; V, F, T = leaflet(l, .0075, k, curl=.55, nseg=3, tip=1.1, fold=.1); V = turn(V, 0, -1.0 + r.normal(0, .28), r.uniform(0, TAU)); B.append((V + p, F, np.clip(.25 + .5 * T + .25 * u + r.normal(0, .1), 0, 1)))
    return two('plume', A, B, ma, mb)


def make(M):
    O = {}
    for v, c in enumerate(('crown', 'orange', 'gilt', 'olive', 'crown', 'gilt')): O['crown', v] = crown(200 + v, M[c])
    for v in range(3): O['palm', v] = pine(300 + v, M['palm'], M['shag'], H=2.6 + .2 * v, R=1.05 + .06 * v)
    for v in range(4):
        O['bush', v] = clump(400 + v, M['bush'], R=.85, H=.85, leaves=900, leaf=.17, wide=.5, lobes=6); O['teal', v] = clump(500 + v, M[('teal', 'orange', 'teal', 'gilt')[v]], R=.8, H=.8, leaves=760, leaf=.24, wide=.36, spiky=.35, lobes=5)
        O['fern', v] = fern(600 + v, M['fern'], n=9 + v, L=.95); O['taro', v] = broad(700 + v, M['broad'], n=9 + v % 3, L=.72, w=.21, stalk=.34)
    for v in range(3): O['vine', v] = vine(900 + v, M['ivy'], strands=9 + v)
    for v, c in enumerate(('blue', 'white', 'blue', 'white')): O['bloom', v] = bloom(920 + v, M['broad'], M[c], n=(20, 14, 13, 18)[v], size=(.085, .10, .115, .075)[v], petals=(5, 6, 5, 6)[v])
    for v in range(3): O['caps', v] = umbels(940 + v, M['stem'], M['cap'], n=6 + 2 * v)
    for v in range(2): O['glow', v] = lupin(970 + v, M['broad'], M['sky' if v else 'blue'], spikes=8 + v)
    for v in range(3): O['mons', v] = fern(1000 + v, M['mons'], n=13 + v, L=1.22)
    for v in range(2): O['bana', v] = birch(1010 + v, M['bana'], M['bark'])
    for v in range(3): O['snow', v] = snowball(1020 + v, M['broad'], M['white' if v != 2 else 'sky'], heads=13 + v)
    for v in range(2): O['crot', v] = clump(1030 + v, M['flame'], R=.72, H=.86, leaves=620, leaf=.24, wide=.40, spiky=.2, lobes=4)
    for v in range(3): O['heli', v] = lupin(1040 + v, M['broad'], M[('blue', 'white', 'sky')[v]], spikes=9 + v)
    for v in range(3): O['hart', v] = heartleaf(1050 + v, M['stem'], M['frost'], n=11 + v)
    for v in range(3): O['hibi', v] = rowan(1060 + v, M['bush' if v else 'broad'], M['berry'], heads=18 + 2 * v)
    for v in range(2): O['tfern', v] = plume(1070 + v, M['fern'], M['silk'])
    for v in range(2): O['lily', v] = lily(950 + v, M['pad'], M['white' if v else 'gold'])
    for (k, v), o in O.items(): o.name = '%s_%d' % (k, v)
    return O
