"""Plants of Lantern Deep: a wood that lights itself. Dark leaves, and in them pods, caps, bells and beads that give real light."""
from flora import *
from flora import _take


def lamp(name, stops, glow, k, rough=.4, trans=.35, spec=.4):
    """A stuff that shines. stops: colours from t 0 to 1; glow: (t dark, t bright); k: how hard."""
    t = NT(name); v = t.at('tintc', 'INSTANCER'); h = t.at('t', out='Fac'); c = srgb(stops[0][1])
    for (a, _), (b, q) in zip(stops[:-1], stops[1:]): c = t.mix(t.ramp(h, a, b, 0, 1), c, srgb(q))
    e = c; c = t.mix(1.0, c, v, 'MULTIPLY'); return t.skin(c, rough, trans=trans, tcol=c, spec=spec, emit=(e, t.ramp(h, glow[0], glow[1], 0, k)))


def lathe(p, rs, zs, m=12, T=None, rib=0, ribk=.1):
    """Round thing about the upright through p: radii and heights."""
    p = np.asarray(p, float); V = np.array([[p[0] + math.cos(TAU * k / m) * w * (1 + ribk * math.cos(rib * TAU * k / m)), p[1] + math.sin(TAU * k / m) * w * (1 + ribk * math.cos(rib * TAU * k / m)), p[2] + z] for w, z in zip(rs, zs) for k in range(m)]); n = len(rs)
    return V, [(j * m + k, j * m + (k + 1) % m, (j + 1) * m + (k + 1) % m, (j + 1) * m + k) for j in range(n - 1) for k in range(m)], np.repeat(np.linspace(0, 1, n) if T is None else T, m)


def pod(p, z):
    """A paper lantern on its thread, pinched at the foot. p: where it hangs from."""
    t = np.linspace(0, 1, 9); r = z * .62 * np.sin(PI * np.clip(.10 + .90 * t ** .8, 0, 1)) ** .75 * (1 - .15 * t) + .004; return lathe(np.asarray(p) + [0, 0, -.35 * z], r, -1.45 * z * t, 15, np.clip(.10 + 1.0 * np.sin(PI * np.clip(t * 1.08 - .04, 0, 1)) ** 1.5, 0, 1), 5, .17)


def ball(p, z, m=8): a = np.linspace(-PI / 2, PI / 2, 6); return lathe(p, np.maximum(.03, np.cos(a)) * z, np.sin(a) * z, m, np.linspace(.6, 1, 6))


def bough(seed, mat, ml, pods=9, size=(.13, .21), drop=.5):
    """A crown with lanterns let down from its edge and out of its leaves."""
    r = np.random.default_rng(seed); A = [_take(crown(seed, mat))]; V = A[0][0]; B, C = [], []
    for i in range(600):
        if len(C) >= pods: break
        a = r.uniform(-2.6, 1.0) if i % 3 else r.uniform(0, TAU); q = r.uniform(.45, 1.5); x, y = math.cos(a) * q, math.sin(a) * q; near = V[(V[:, 0] - x) ** 2 + (V[:, 1] - y) ** 2 < .03]
        if len(near) < 4 or any((x - u) ** 2 + (y - v) ** 2 < .30 for u, v in C): continue
        C.append((x, y)); z = r.uniform(*size); d = np.array([-.55, -.55, .35]); top = near[(near @ d).argmax()] + d * .10; B.append(pod(top, z)); A.append((np.array([top + (-.007, .007, 0), top + (.007, -.007, 0), top + (.005, -.005, -.36 * z), top + (-.005, .005, -.36 * z)]), [(0, 1, 2, 3)], np.full(4, .3)))
    return two('bough', A, B, mat, ml)


def starry(seed, mat, ml, n=60, **k):
    """A mound of leaves with small lights caught in it."""
    r = np.random.default_rng(seed); A = [_take(clump(seed, mat, **k))]; V = A[0][0]; B, C = [], []
    for i in range(n * 5):
        if len(C) >= n: break
        a, e = r.uniform(0, TAU), math.asin(r.uniform(.05, .98)); d = np.array([math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)]); q = np.linalg.norm(V - (V @ d)[:, None] * d, axis=1); near = V[q < .08]
        if not len(near): continue
        c = d * ((near @ d).max() + .015)
        if any(np.linalg.norm(c - x) < .10 for x in C): continue
        C.append(c); z = r.uniform(.030, .052)
        for j in range(5): W_, F, T = leaflet(z, z * .42, j, curl=.2, nseg=3, tip=.8, fold=-.1); B.append((turn(turn(W_, 0, -.35, TAU * j / 5 + i), r.normal(-.3, .3), r.normal(-.3, .3), 0) + c, F, np.clip(1 - .5 * np.repeat(np.linspace(0, 1, 4), 5), 0, 1)))
    return two('starry', A, B, mat, ml)


def vein(seed, ma, mb, n=9, L=.75, w=.23):
    """Big leaves on stalks, dark, each with its veins alight."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(n):
        a = TAU * i * .382 + r.normal(0, .2); l = L * r.uniform(.68, 1.08); u = r.uniform(.45, 1.15); h = .34 * r.uniform(.6, 1.4); s = l / L; c = dict(curl=.45, nseg=10, tip=1.7, fold=.20); V, F, T = leaflet(l, w * s, seed * 50 + i, **c); at = np.array([h * math.cos(u) * .8, 0, h * math.sin(u) + .02]); P = lambda V: turn(turn(V, 0, -(u - .55), 0) + at, 0, 0, a); A.append((P(V), F, .25 + .5 * T))
        A.append((turn(np.array([(0, -.012, 0), (0, .012, 0), (at[0], .008, at[2]), (at[0], -.008, at[2])]), 0, 0, a), [(0, 1, 2, 3)], np.full(4, .5)))
        prof = lambda t: w * s * max(0, math.sin(PI * min(1, t ** (1 / 1.7) * .985 + .012))); z = lambda t, y: -.45 * l * t * t + abs(y) * .20 + .006   # on the leaf's own face
        def line(p, q, k):
            d = np.array([-(q[1] - p[1]), q[0] - p[0]]); d /= np.linalg.norm(d) + 1e-9; m = 5; W_ = []; TT = []
            for g in range(m): f = g / (m - 1); x, y = p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f; e = k * (1 - .75 * f); W_ += [(x * l + d[0] * e, y + d[1] * e, z(x, y)), (x * l - d[0] * e, y - d[1] * e, z(x, y))]; TT += [1 - .4 * f] * 2
            B.append((P(np.array(W_)), [(2 * g, 2 * g + 2, 2 * g + 3, 2 * g + 1) for g in range(m - 1)], np.array(TT)))
        line((.02, 0), (.96, 0), .011)
        for q in (.16, .32, .48, .64, .79):
            for sd in (-1, 1): line((q - .06, 0), (min(.97, q + .12), sd * prof(min(.97, q + .12)) * .84), .0075)
    return two('vein', A, B, ma, mb)


def strings(seed, ma, mb, n=11, W=.85):
    """Threads let down over an edge, each strung with beads of light, out of a lip of leaves."""
    r = np.random.default_rng(seed); A, B = [], []
    for i in range(80):
        px = r.uniform(-1, 1) * W * 1.1; l = r.uniform(.12, .19); V, F, T = leaflet(l, l * .42, i, curl=.3, nseg=3, tip=1.6, fold=.25); V = turn(V, r.normal(0, .4), r.uniform(-.3, .7), r.uniform(0, TAU)); A.append((V + np.array([px * .707, -px * .707, 0]) + np.array([-.707, -.707, 0]) * r.uniform(-.25, .12) + np.array([0, 0, r.uniform(-.10, .17)]), F, np.clip(.5 + T * .3 + r.normal(0, .1), 0, 1)))
    for i in range(n):
        x = ((i + .5) / n * 2 - 1) * W + r.normal(0, .04); L = r.uniform(.7, 2.2) * (1 - .4 * (x / W) ** 2); o = np.array([x * .707, -x * .707, 0]) + np.array([-.707, -.707, 0]) * r.uniform(.05, .14); s = np.array([.707, -.707, 0]) * .005; A.append((np.array([o - s, o + s, o + s + (0, 0, -L), o - s + (0, 0, -L)]), [(0, 1, 2, 3)], np.full(4, .6))); k = int(L / .095)
        for j in range(1, k + 1): z = .010 + .020 * (j / k) ** 1.5 * r.uniform(.7, 1.2) + (.020 if j == k else 0); B.append(ball(o + (r.normal(0, .004), r.normal(0, .004), -L * j / k), z, 7))
        for j in range(int(L / .12)): l = r.uniform(.07, .11); V, F, T = leaflet(l, l * .38, j, curl=.4, nseg=3, tip=1.5, fold=.25); A.append((turn(V, 0, .7, r.uniform(0, TAU)) + o + (0, 0, -L * r.random() * .8), F, .35 + .4 * T))
    return two('strings', A, B, ma, mb)


def parasol(seed, ma, mb, n=8, big=1.0, tall=(1.4, 2.4), spots=True, spread=.34):
    """Mushrooms with light under their skin: brightest at the rim and in the spots, dim at the crown."""
    r = np.random.default_rng(seed); A, B, C = [], [], []
    for i in range(400):
        if len(C) >= n: break
        a = r.uniform(0, TAU); q = spread * math.sqrt(r.random()) * (1 if C else 0); R = r.uniform(.075, .165) * (1.5 if not C else 1); x, y = math.cos(a) * q, math.sin(a) * q
        if any((x - u) ** 2 + (y - v) ** 2 < ((R + w) * .78) ** 2 for u, v, w in C): continue
        C.append((x, y, R)); R *= big; h = R * r.uniform(*tall); c = np.array([x, y, 0]) * big; ln = r.normal(0, .10, 2); m = 26; top = c + np.array([ln[0] * h, ln[1] * h, h])
        P = np.array([c + (top - c) * t + np.array([math.sin(t * 3 + i) * .04 * R, 0, 0]) for t in np.linspace(0, 1, 7)]); V, F = tube(P, R * np.array([.26, .20, .165, .15, .15, .16, .20]), 10, i, lump=.06); A.append((V, F, np.concatenate([np.repeat(np.linspace(.2, 1, 7), 10), [1.0]])))
        t = np.linspace(0, 1, 11); rs = R * np.sin(t * PI / 2) ** .92; zs = R * .60 * np.cos(t * PI / 2) ** .85; rs = np.concatenate([rs, [R * 1.01, R * .93, R * .55, R * .18]]); zs = np.concatenate([zs, [-.10 * R, -.13 * R, -.02 * R, .04 * R]]); T = np.concatenate([.05 + .72 * t ** 2.6, [1, 1, .85, .6]]); rs[0] = .003
        V, F, T = lathe(top + (0, 0, -.06 * R), rs, zs, m, T); wv = 1 + .035 * np.sin(np.tile(np.arange(m), len(rs)) / m * TAU * 5 + i) * np.repeat(np.clip(rs / R, 0, 1) ** 3, m); V[:, 2] += (wv - 1) * R * 1.6; tl = turn(np.zeros((1, 3)), 0, 0, 0); V = (V - top) @ np.array(Euler((ln[1] * -1.2 + r.normal(0, .06), ln[0] * 1.2 - .10, 0)).to_matrix()).T + top; B.append((V, F, T))
        if spots:
            for j in range(int(9 + 5 * big)):
                f = r.uniform(.12, .86); g = r.uniform(0, TAU); s = f * PI / 2; p = np.array([math.cos(g) * math.sin(s) ** .92, math.sin(g) * math.sin(s) ** .92, .60 * math.cos(s) ** .85 - .06]) * R * 1.012 + top; z = R * r.uniform(.045, .10) * (1.1 - .4 * f); nrm = np.array([math.cos(g) * math.sin(s), math.sin(g) * math.sin(s), 1.3 * math.cos(s)]); nrm /= np.linalg.norm(nrm); u = np.cross(nrm, [.2, .3, .9]); u /= np.linalg.norm(u); v = np.cross(nrm, u); W_ = [p + nrm * z * .35] + [p + (u * math.cos(TAU * e / 9) + v * math.sin(TAU * e / 9)) * z for e in range(9)]; B.append((np.array(W_), [(0, 1 + e, 1 + (e + 1) % 9) for e in range(9)], np.full(10, 1.0)))
    return two('parasol', A, B, ma, mb)


def lanterns(seed, ma, mb, n=5, tall=(.95, 1.45), pods=(3, 5), size=(.085, .135), leaves=11, bells=False):
    """Stalks that rise out of broad leaves and bow under what they carry."""
    r = np.random.default_rng(seed); A = [_take(broad(seed, ma, n=leaves, L=.52, w=.13, up=(.50, 1.15), stalk=.12))]; B = []
    for i in range(n):
        a = TAU * i / n + r.normal(0, .3); h = r.uniform(*tall); q = r.uniform(.02, .12); out = r.uniform(.30, .55); P = np.array([[math.cos(a) * (q + out * t ** 2.2), math.sin(a) * (q + out * t ** 2.2), h * math.sin(min(1, t * 1.02) * PI * .56) / math.sin(PI * .50)] for t in np.linspace(0, 1, 12)]); V, F = tube(P, np.linspace(.016, .006, 12), 5, i); A.append((V, F, np.full(len(V), .7))); k = int(r.integers(*pods)) if not bells else 7
        for j in range(k):
            t = 1 - j / k * (.50 if bells else .58); f = t * 11; e = int(min(10, f)); p = P[e] + (P[e + 1] - P[e]) * (f - e); z = r.uniform(*size) * (.55 + .45 * (j + 1) / k if bells else 1 - .10 * j); sd = r.uniform(0, TAU); p = p + np.array([math.cos(sd), math.sin(sd), 0]) * .035
            if bells:
                t2 = np.linspace(0, 1, 7); V, F, T = lathe(p, z * (.12 + .44 * t2 ** .55 + .20 * np.maximum(0, t2 - .8) * 5 * .5), -z * 1.5 * t2, 12, .25 + .75 * t2, 6, .10); B.append((V, F, T))
            else: B.append(pod(p, z))
    return two('lanterns', A, B, ma, mb)


def curls(seed, ma, mb, n=4):
    """Young fronds of an old fern, taller than a man, still rolled up, with light in the roll."""
    r = np.random.default_rng(seed); A = [_take(fern(seed, ma, n=9, L=1.15))]; B = []
    for i in range(n):
        a = TAU * i / n + r.normal(0, .35) - .6; H = r.uniform(1.35, 2.15); R0 = r.uniform(.24, .34); q = .08; m = 26; S = [np.array([q + .22 * t ** 2, H * t]) for t in np.linspace(0, 1, 12)]; c = S[-1] + np.array([R0, 0]); sp = [c + np.array([-math.cos(g), math.sin(g)]) * R0 * (1 - g / (TAU * 1.75)) ** .85 for g in np.linspace(.12, TAU * 1.62, m)]; Q = S + sp; P = np.array([[math.cos(a) * x, math.sin(a) * x, y] for x, y in Q]); k = len(P); R = np.concatenate([np.linspace(.050, .036, 12), np.linspace(.036, .022, m)]); T = np.concatenate([np.zeros(12) + .1, np.linspace(.1, 1, m)]); V, F = tube(P, R, 8, i, lump=.04); B.append((V, F, np.concatenate([np.repeat(T, 8), [1.0]])))
        for j in range(4, k - 8):   # small leaves along the back
            d = P[j + 1] - P[j]; d /= np.linalg.norm(d); side = np.array([-math.sin(a), math.cos(a), 0]); 
            for s in (-1, 1): l = .16 * (1 - .6 * j / k) * r.uniform(.8, 1.2); V, F, T = leaflet(l, l * .20, j, curl=.5, nseg=3, tip=1.4, fold=.2); yaw = math.atan2(side[1] * s, side[0] * s); A.append((turn(V, 0, -.35, yaw + r.normal(0, .2)) + P[j], F, .3 + .4 * T))
    return two('curls', A, B, ma, mb)


def puffs(seed, ma, mb, n=8):
    """Clocks of seed, round and soft, each a small moon."""
    r = np.random.default_rng(seed); A = [_take(broad(seed, ma, n=12, L=.50, w=.09, up=(.50, 1.1), stalk=.08))]; B = []; C = []
    for i in range(300):
        if len(C) >= n: break
        a = r.uniform(0, TAU); q = .46 * math.sqrt(r.random()); h = r.uniform(.45, 1.10); R = r.uniform(.12, .20); c = np.array([math.cos(a) * q * 1.25, math.sin(a) * q * 1.25, h])
        if any(np.linalg.norm(c - x) < (R + y) * 1.05 for x, y in C): continue
        C.append((c, R)); P = np.array([c * [t ** 1.4, t ** 1.4, t] for t in np.linspace(0, 1, 6)]); V, F = tube(P, np.linspace(.012, .007, 6), 5, i); A.append((V, F, np.full(len(V), .6))); B.append(ball(c, R * .26, 10))
        for j in range(130):
            y = 1 - 2 * (j + .5) / 130; w = math.sqrt(1 - y * y); an = j * 2.39996; d = np.array([math.cos(an) * w, math.sin(an) * w, y]); b1 = np.cross(d, [.3, .2, .9]); b1 /= np.linalg.norm(b1); b2 = np.cross(d, b1); p = c + d * R; k = R * .012; B.append((np.array([c + d * R * .2 - b1 * k, c + d * R * .2 + b1 * k, p + b1 * k, p - b1 * k]), [(0, 1, 2, 3)], np.array([.5, .5, .8, .8])))
            z = R * .17; W_ = [p + d * .003] + [p + (b1 * math.cos(TAU * e / 6) + b2 * math.sin(TAU * e / 6)) * z + d * z * .35 for e in range(6)]; B.append((np.array(W_), [(0, 1 + e, 1 + (e + 1) % 6) for e in range(0, 6, 2)], np.concatenate([[1.0], np.full(6, .75)])))
    return two('puffs', A, B, ma, mb)


def make(M):
    O = {}; CY = [(0, '#0d4a56'), (.45, '#1fa8b4'), (1, '#b8fff2')]; AM = [(0, '#8a3a0c'), (.45, '#f08a24'), (1, '#ffe39a')]; BL = [(0, '#103c70'), (.45, '#2b8fe0'), (1, '#c4ecff')]; GR = [(0, '#125238'), (.5, '#3ecf8a'), (1, '#d8ffd0')]
    M['cyan'] = lamp('cyan', CY, (.25, 1), 1.5); M['amber'] = lamp('amber', AM, (.10, 1), 1.25); M['azure'] = lamp('azure', BL, (.25, 1), 1.6); M['jade'] = lamp('jade', GR, (.3, 1), 1.3); M['cap1'] = lamp('cap1', [(0, '#0c3a46'), (.35, '#12707c'), (.75, '#38d6d0'), (1, '#d2fff4')], (.28, 1), 1.7, .28, .4, .5); M['cap2'] = lamp('cap2', [(0, '#6a2a10'), (.35, '#c25a1c'), (.75, '#ffab3c'), (1, '#fff0b4')], (.20, 1), 1.8, .28, .4, .5); M['stalk'] = lamp('stalk', [(0, '#5a7a78'), (1, '#c8fff2')], (.45, 1.1), .9, .6, .3, .2); M['stalk2'] = lamp('stalk2', [(0, '#7a6448'), (1, '#ffe6b0')], (.45, 1.1), .9, .6, .3, .2)
    M['fluff'] = lamp('fluff', [(0, '#1c5a66'), (.5, '#3aa6b4'), (1, '#c8fff4')], (.45, 1.1), .62); M['tip'] = lamp('tip', [(0, '#0a2c34'), (.62, '#155a60'), (1, '#5ff0dc')], (.66, 1.02), 1.1); M['ember'] = lamp('ember', [(0, '#2a1410'), (.55, '#8a2e14'), (1, '#ffb04a')], (.58, 1.0), 1.5); M['curl'] = lamp('curl', [(0, '#1c4a3a'), (.35, '#2f8a68'), (1, '#c8ffd8')], (.22, 1), 1.3); M['heartg'] = lamp('heartg', [(0, '#d8fff0'), (.22, '#4fe0d0'), (.48, '#14606c'), (.9, '#0c343e')], (.46, .05), 1.4); M['frondg'] = lamp('frondg', [(0, '#0c3230'), (.7, '#1c6a5c'), (1, '#7ff0c0')], (.74, 1.0), 1.0)
    for v in range(6): O['crown', v] = bough(200 + v, M['crown' if v % 2 else 'canopy'], M['amber' if v != 4 else 'azure'], pods=(8, 0, 10, 5, 9, 0)[v]) if v not in (1, 5) else crown(200 + v, M['crown' if v == 1 else 'canopy'])
    for v in range(3): O['palm', v] = palm(300 + v, M['palm'])
    for v in range(4):
        kw = dict(R=.85, H=.85, leaves=760, leaf=.20, wide=.5, lobes=6); O['bush', v] = clump(400 + v, M['bush'], **kw) if v % 2 == 0 else starry(400 + v, M['bush'], M['azure' if v == 1 else 'jade'], n=54, **kw); O['teal', v] = clump(500 + v, M['tip'], R=.8, H=.85, leaves=560, leaf=.27, wide=.30, spiky=.55, lobes=5)
        O['fern', v] = fern(600 + v, M['frondg' if v % 2 else 'fern'], n=9 + v, L=.98); O['taro', v] = vein(700 + v, M['broad'], M['jade' if v == 2 else 'cyan'], n=9 + v % 3)
    for v in range(3): O['vine', v] = strings(900 + v, M['ivy'], M['cyan' if v != 1 else 'amber'], n=10 + v)
    for v, c in enumerate(('azure', 'amber', 'cyan', 'azure')): O['bloom', v] = bloom(920 + v, M['broad'], M[c], n=(18, 13, 14, 20)[v], size=(.085, .095, .10, .075)[v], petals=(5, 6, 5, 6)[v])
    for v in range(3): O['caps', v] = parasol(940 + v, M['stalk2' if v == 1 else 'stalk'], M['cap2' if v == 1 else 'cap1'], n=6 + 2 * v)
    for v in range(2): O['glow', v] = lanterns(970 + v, M['broad'], M['amber'], n=4 + v, tall=(.62, .95), pods=(2, 4), leaves=9)
    for v in range(3): O['mons', v] = fern(1000 + v, M['frondg' if v == 1 else 'mons'], n=13 + v, L=1.22)
    for v in range(2): O['bana', v] = curls(1010 + v, M['fern'], M['curl'], n=4 + v)
    for v in range(3): O['snow', v] = puffs(1020 + v, M['broad'], M['fluff'], n=8 + v)
    for v in range(2): O['crot', v] = clump(1030 + v, M['ember'], R=.66, H=.82, leaves=420, leaf=.30, wide=.24, spiky=.8, lobes=4)
    for v in range(3): O['heli', v] = lanterns(1040 + v, M['broad'], M[('amber', 'azure', 'amber')[v]], n=5 + v, bells=v == 1)
    for v in range(3): O['hart', v] = heartleaf(1050 + v, M['stem'], M['heartg'], n=11 + v)
    for v in range(3): O['hibi', v] = hibiscus(1060 + v, M['bush'], M['cyan' if v == 1 else 'azure'], heads=9 + v)
    for v in range(2): O['tfern', v] = parasol(1070 + v, M['stalk'], M['cap1'], n=4 + v, big=3.9, tall=(1.7, 2.6), spread=.27)
    for v in range(2): O['lily', v] = lily(950 + v, M['pad'], M['azure' if v else 'amber'])
    for (k, v), o in O.items(): o.name = '%s_%d' % (k, v)
    return O
