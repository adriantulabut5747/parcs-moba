# The second eleven's things: gifts and a sleigh, cards, picks, a chariot with two bronze horses, a motorcycle, a snail shell, ice, gems. Their own sheet, loaded only when one of them plays.
# SIZE=2048 python bits2.py  ->  assets/bits2.bin + bits2_{c,n,r}.webp. Things that fly or drive point along -Y (the game's +Z).
import bits
from bits import *
for o in list(PARTS): bpy.data.objects.remove(o)
PARTS.clear(); WHO.clear()
rn = random.Random(11)
CAT = lambda P: [Vector(p) for p in P]


def ringpts(r, n=28, M=I4, ry=None): return [M @ Vector((math.cos(TAU * i / n) * r, 0, math.sin(TAU * i / n) * (ry or r))) for i in range(n + 1)]


def rail(pts, r, mat, n=8, steps=None, **k): return tube(CAT(pts), r, mat, n=n, steps=steps or max(6, len(pts) * 5), **k)


# ---- materials ----
def _wrap(ca, cb, cc):
    def b(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 6, 4)
        u = g.m2('FRACT', g.mul(g.plus(s[0], s[1]), 5.2)); v = g.m2('FRACT', g.mul(g.minus(s[0], s[1]), 5.2))
        a, b_ = g.m2('ABSOLUTE', g.minus(u, 0.5)), g.m2('ABSOLUTE', g.minus(v, 0.5))
        dt = g.rng(g.plus(a, b_), 0.17, 0.22, 1, 0); ln = g.rng(g.m2('MAXIMUM', a, b_), 0.455, 0.475)
        c = g.mix(g.rng(n, 0.3, 0.7), ca, cb); c = g.mix(g.plus(dt, g.mul(ln, 0.55)), c, cc)
        return dict(col=c, rgh=g.rng(dt, 0, 1, 0.34, 0.20), h=g.plus(g.mul(dt, 0.4), g.mul(g.noise(W, 26, 4), 0.4)), hs=0.003)
    return b
gw = surface('g_wrap', _wrap('#c2201d', '#8e1212', '#f3d9a0'), ao=0.6, wear=0.3, wearcol='#ff8a78')
rib = cloth('g_rib', '#d2d2d2', '#8a8a8a', weave=260, wear=0.2, rgh=0.36)
def _cane(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; w = g.m2('FRACT', g.plus(g.mul(s[1], 7.6), g.mul(s[0], 6.2)))
    c = g.ramp(w, [(0.0, '#c81d1a'), (0.46, '#c81d1a'), (0.50, '#fbf3e8'), (0.96, '#fbf3e8'), (1.0, '#c81d1a')])
    return dict(col=c, rgh=0.12, h=g.mul(g.noise(W, 30, 3), 0.3), hs=0.002)
cny = surface('g_candy', _cane, ao=0.5, top=0.15)
coalm = stone('g_coal', '#24222a', '#0a090d', scale=2.4, rgh=0.35, crack=0.6); embr = plain('g_embr', '#e8480c', rgh=0.5, emi=1.0, ao=0, bump=0.2)
brz = metal('g_brz', '#c08038', rgh=0.24, wearcol='#ffdca0', grime=0.8, dent=0.6); brd = metal('g_brd', '#7c4c1e', rgh=0.36, wearcol='#e8b070', grime=0.9)
ash = wood('g_ash', '#b08a58', '#6a4a28', rgh=0.42); crm = cloth('g_crm', '#97202a', '#3e070c', weave=260, wear=0.4, folds=1.0); wrp = cloth('g_wrp', '#2a2424', '#100c0c', weave=200, wear=0.5)
sil = metal('g_sil', '#c9d0dc', rgh=0.2, grime=0.5); chrm = metal('g_chrome', '#e6ebf2', rgh=0.07, grime=0.45, dent=0.1, wear=0.2)
dks = metal('g_dks', '#343a4c', rgh=0.34, wearcol='#b8c2d8'); rby = plain('g_ruby', '#ff3a52', rgh=0.08, emi=0.85, ao=0, bump=0, top=0)
def _bone(g, P, W):
    n = g.noise(W, 9, 6, 0.6, 0.5); f = g.noise(W, 60, 4); v = g.vor(W, 16, 'DISTANCE_TO_EDGE'); cr = g.mul(g.rng(v, 0.0, 0.022, 1, 0), g.rng(g.noise(W, 6, 3), 0.50, 0.58))
    c = g.mix(g.rng(n, 0.3, 0.7), '#fbf4e4', '#e9dcc0'); c = g.mix(g.mul(cr, 0.85), c, '#4a3826')
    return dict(col=c, rgh=g.rng(f, 0.3, 0.7, 0.30, 0.46), h=g.minus(g.mul(f, 0.25), cr), hs=0.0035)
bon = surface('g_bone', _bone, ao=0.55, wear=0.5, wearcol='#fffaf0')
crd = plain('g_cardblk', '#17151c', rgh=0.42, ao=0.2, bump=0.2); crg = metal('g_cardgold', '#e0b04c', rgh=0.2, grime=0.2)
def _back(g, P, W):  # the great card's face: a black field of fine gold diamonds
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 7, 4)
    u = g.m2('FRACT', g.mul(g.plus(s[0], g.mul(s[1], 0.62)), 8.0)); v = g.m2('FRACT', g.mul(g.minus(s[0], g.mul(s[1], 0.62)), 8.0))
    a, b_ = g.m2('ABSOLUTE', g.minus(u, 0.5)), g.m2('ABSOLUTE', g.minus(v, 0.5)); ln = g.rng(g.m2('MAXIMUM', a, b_), 0.44, 0.475); dt = g.rng(g.plus(a, b_), 0.09, 0.13, 1, 0)
    c = g.mix(g.rng(n, 0.3, 0.7), '#1d1a24', '#121018'); c = g.mix(g.mul(ln, 0.6), c, '#b88a3a'); c = g.mix(dt, c, '#e8c070')
    return dict(col=c, rgh=g.rng(ln, 0, 1, 0.45, 0.24), h=g.plus(ln, dt), hs=0.003)
bak = surface('g_back', _back, ao=0.4)
msk = metal('g_msk', '#5d6888', rgh=0.38, wearcol='#dfe6f8', grime=0.8, dent=0.4); rus = cloth('g_rus', '#b8492f', '#772417', weave=200, wear=0.4)
def _gem(g, P, W):
    v = g.vor(W, 9, 'DISTANCE_TO_EDGE'); n = g.noise(W, 7, 4, 0.6, 1.2); fl = g.mul(g.rng(v, 0.0, 0.03, 1, 0), 0.6)
    c = g.mix(g.rng(n, 0.3, 0.7), '#6a22d8', '#c48cff'); c = g.mix(fl, c, '#f4e6ff')
    return dict(col=c, rgh=0.07, h=g.mul(fl, 0.3), hs=0.001, emi=g.plus(0.16, g.mul(g.rng(n, 0.45, 0.72), 0.30)))
gem = surface('g_gem', _gem, ao=0.2, wear=0.7, wearcol='#f6e9ff')
def _ice(g, P, W):
    n = g.noise(W, 9, 4, 0.6, 0.8); v = g.noise(W, 34, 3, 0.7, 0.4)
    c = g.ramp(n, [(0.32, '#1a6aa6'), (0.54, '#5cc2ea'), (0.76, '#d4f6ff')]); c = g.mix(g.rng(v, 0.58, 0.70, 0.0, 0.6), c, '#ffffff')
    return dict(col=c, rgh=g.rng(n, 0.3, 0.7, 0.05, 0.22), h=g.plus(g.mul(n, 0.8), g.mul(v, 0.35)), hs=0.004, emi=g.rng(n, 0.35, 0.8, 0.05, 0.30))
ice = surface('g_ice', _ice, ao=0.35, top=0.25); snw = plain('g_snow', '#f2f8ff', rgh=0.7, bump=0.8, top=0.2)
blkp = plain('g_paint', '#111015', rgh=0.10, ao=0.4, bump=0.05); tyr = plain('g_tyre', '#17161a', rgh=0.78, bump=0.6, ao=0.7); sea2 = leather('g_seat', '#2a1a12', rgh=0.4, wearcol='#a87850')
tcp = plain('g_teamp', '#d8d8d8', rgh=0.12, ao=0.4, bump=0.05); lampm = plain('g_lamp', '#fff0c8', rgh=0.1, emi=1.0, ao=0, bump=0, top=0); tail = plain('g_tail', '#ff2a1c', rgh=0.2, emi=0.9, ao=0, bump=0, top=0); frm = metal('g_iron', '#33353c', rgh=0.4, wear=0.8, wearcol='#aab0ba', grime=1.0)
slr = plain('g_lacq', '#a81518', rgh=0.14, ao=0.7, bump=0.15); slg = plain('g_lacqg', '#15452c', rgh=0.16, ao=0.7, bump=0.15); drf = fur('g_deer', '#5e3a20', '#9c6a3e', rgh=0.75, scale=1.0); drc = fur('g_deerc', '#c9a57a', '#f1ddc0', rgh=0.8, scale=1.0); hrn = plain('g_antler', '#caa878', rgh=0.55, bump=0.9); hof = plain('g_hoof', '#1f1612', rgh=0.35)
def _shellm(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 4.5, 5, 0.6, 0.6)
    b = g.m2('FRACT', g.plus(g.mul(s[1], 3.1), g.mul(n, 0.55)))
    c = g.ramp(b, [(0.0, '#fff0d2'), (0.30, '#f3c58a'), (0.52, '#c9743c'), (0.66, '#93441f'), (0.80, '#e2a263'), (1.0, '#fff0d2')])
    l = g.m2('FRACT', g.mul(s[0], 12)); al = g.m2('ABSOLUTE', g.minus(l, 0.5)); c = g.mix(g.mul(g.rng(al, 0.38, 0.5), 0.5), c, '#6e2f14')
    return dict(col=c, rgh=g.rng(n, 0.3, 0.7, 0.14, 0.30), h=g.plus(g.rng(al, 0.30, 0.5, 1, 0), g.mul(g.noise(W, 20, 3), 0.4)), hs=0.009)
shl = surface('g_shell', _shellm, ao=0.75, wear=0.6, wearcol='#fff6e4'); lip = plain('g_lip', '#ffd9c2', rgh=0.14, ao=0.6)
def _jelly(g, P, W):
    n = g.noise(W, 7, 4, 0.5, 0.4); v = g.vor(W, 46, out=0)
    c = g.mix(g.rng(n, 0.30, 0.70), '#f27a9c', '#ffa9c0'); c = g.mix(g.mul(g.rng(v, 0.05, 0.28, 1, 0), 0.35), c, '#ffd0dc')
    return dict(col=c, rgh=0.10, h=g.plus(g.mul(n, 0.6), g.mul(g.rng(v, 0.0, 0.3, 1, 0), 0.5)), hs=0.0035, emi=0.10)
jel = surface('g_jelly', _jelly, ao=0.4, top=0.2)
def _silk(g, P, W):
    a = g.wave(g.map(W, (1, 1, 5.0)), 5.0, 2.6); b_ = g.wave(g.map(W, (1.6, 1.6, 1.0)), 9, 3.0); n = g.noise(W, 22, 4)
    h = g.m2('MAXIMUM', a, g.mul(b_, 0.8)); c = g.mix(g.rng(h, 0.25, 0.85), '#7f8aa6', '#f4f7ff')
    return dict(col=c, rgh=0.42, h=g.plus(h, g.mul(n, 0.3)), hs=0.012)
slk = surface('g_silk', _silk, ao=0.8); slt = plain('g_silkt', '#eef3ff', rgh=0.35, bump=0.2)


# ---- Santa ----
@bit('gift')
def _():
    box((0, 0, 0.19), (0.40, 0.40, 0.36), gw, 'hips', bevel=0.018, seg=2); box((0, 0, 0.385), (0.44, 0.44, 0.090), gw, 'hips', bevel=0.016, seg=2)
    for M in (I4, RZ(90)):
        box((0, 0, 0.19), (0.085, 0.418, 0.375), rib, 'hips', bevel=0.006, M=M, team=1); box((0, 0, 0.388), (0.092, 0.456, 0.098), rib, 'hips', bevel=0.006, M=M, team=1)
    for i in range(6):
        a = TAU * i / 6 + 0.3; c_, s_ = math.cos(a), math.sin(a); k = 1.0 if i % 2 else 0.84
        rail([(0, 0, 0.44), (c_ * 0.115 * k, s_ * 0.115 * k, 0.545 * k + 0.06), (c_ * 0.205 * k, s_ * 0.205 * k, 0.515), (c_ * 0.135 * k, s_ * 0.135 * k, 0.448), (0.0, 0, 0.445)], (0.042, 0.007), rib, n=8, steps=18, team=1, up=(-s_, c_, 0.001))
    ball((0, 0, 0.468), 0.040, rib, n=12, m=8, bone='hips', team=1)
    for s in (1, -1): sheet(lambda u, v, s=s: Vector((s * (0.02 + v * 0.17), -0.03 + (u - 0.5) * 0.065 - v * 0.09, 0.448 + 0.018 * math.sin(v * 7) - max(0, v - 0.75) * 0.5)), 2, 9, rib, su=0.07, sv=0.2, solid=0.007, team=1)

@bit('coal')
def _():
    shard((0, 0, 0), (0.17, 0.15, 0.13), coalm, seed=3)
    for i in range(5): a = TAU * i / 5; shard((math.cos(a) * 0.10, math.sin(a) * 0.09, 0.05 * math.sin(i * 2.1)), (0.090, 0.085, 0.075), coalm, seed=10 + i)
    ball((0, 0, 0), (0.118, 0.105, 0.092), embr, n=12, m=8, bone='hips')

@bit('cane')
def _():  # as it spins through the air: lying down, the crook in front
    M = RMA @ Tr(0, 0, -0.05); cn = [(0, 0, -0.42), (0, 0, 0.0), (0, 0, 0.40), (0.030, 0, 0.53), (0.115, 0, 0.595), (0.205, 0, 0.545), (0.225, 0, 0.435)]
    tube(cn, lambda t: 0.043 * (1 - 0.10 * t), cny, n=16, steps=60, up=(0, 1, 0), M=M); ball((0, 0, -0.42), (0.044, 0.044, 0.024), cny, n=14, m=8, bone='hips', M=M); ball((0.226, 0, 0.432), (0.039, 0.039, 0.024), cny, n=14, m=8, bone='hips', M=M)
    band((0, 0, 0.27), (0.043, 0.043), 0.040, 0.011, rib, bone='hips', n=16, M=M, team=1); bow_knot(M @ Tr(0, 0, 0.27) @ RZ(180) @ Tr(0, -0.05, 0), 0.20, 0.10, rib, 'hips', team=1, d=0.055)


# ---- a running four-legged thing, twice: legs gathered under it, legs stretched out ----
def runner(M, body, belly, hoof, k, deer=False, harness=None):
    g = 1 if k else 0  # 1 = stretched
    up = 0.05 if g else 0.0
    P = lambda q: M @ (Vector(q) + Vector((0, 0, up)))
    tube([P(q) for q in ((0, 0.62, 0.93), (0, 0.36, 0.97), (0, 0.0, 0.90), (0, -0.34, 0.94), (0, -0.56, 1.03))], lambda t: ((0.105 + 0.105 * math.sin(PI * min(1, t * 1.06 + 0.05)) ** 0.7 - 0.030 * math.exp(-((t - 0.52) / 0.16) ** 2)), (0.12 + 0.125 * math.sin(PI * min(1, t * 1.04 + 0.06)) ** 0.7 - 0.030 * math.exp(-((t - 0.42) / 0.16) ** 2))), body, n=18, steps=26, up=(0, 0, 1))
    # chest muscles, haunches
    for s in (1, -1):
        ball(P((0.105 * s, 0.42, 0.90)), (0.105, 0.19, 0.20), body, n=16, m=11, bone='hips'); ball(P((0.100 * s, -0.42, 0.91)), (0.092, 0.145, 0.185), body, n=16, m=11, bone='hips')
    dn = 0.10 if g else -0.02  # head forward when stretched
    nk = [(0, -0.44, 1.02), (0, -0.62 - dn * 0.6, 1.24 - dn * 0.3), (0, -0.74 - dn, 1.45 - dn * 0.8)]
    tube([P(q) for q in nk], lambda t: (0.118 - 0.050 * t, 0.165 - 0.080 * t), body, n=16, steps=14, up=(0, 1, 0.6))
    hd = [(0, -0.68 - dn, 1.49 - dn * 0.8), (0, -0.84 - dn, 1.45 - dn), (0, -1.00 - dn, 1.36 - dn * 1.2), (0, -1.10 - dn, 1.29 - dn * 1.3)]
    tube([P(q) for q in hd], lambda t: (0.086 - 0.036 * t + 0.010 * smooth((t - 0.8) / 0.2), 0.108 - 0.050 * t), body, n=16, steps=16, up=(0, 0, 1))
    hx = Vector(hd[0])
    for s in (1, -1):
        e = P(hx + Vector((0.074 * s, -0.115, 0.018))); ball(e, (0.016, 0.024, 0.026), embr if not deer else blk, n=10, m=7, bone='hips')
        if not deer: tube([P(hx + Vector((0.070 * s, -0.150, 0.055))), P(hx + Vector((0.082 * s, -0.110, 0.058))), P(hx + Vector((0.066 * s, -0.060, 0.045)))], 0.012, body, n=7, steps=8)
        ball(P(Vector(hd[3]) + Vector((0.034 * s, -0.012, 0.012))), (0.012, 0.014, 0.014), blk, n=8, m=6, bone='hips')
        er = hx + Vector((0.052 * s, 0.015, 0.070)); tube([P(er), P(er + Vector((0.030 * s, 0.01, 0.075))), P(er + Vector((0.026 * s, -0.005 + 0.05 * g, 0.150)))], lambda t: (0.030 * (1 - 0.85 * t), 0.018 * (1 - 0.6 * t)), body, n=9, steps=8, up=(0, 1, 0))
        # legs: thigh, shin, hoof
        for f, y, z in ((1, -0.42, 0.84), (0, 0.44, 0.82)):
            ph = (0.10 if s > 0 else -0.10)
            if g: a, b_ = ((-1.10 + ph, 0.22) if f else (1.00 + ph, -0.30))
            else: a, b_ = ((-0.42 + ph * 1.6, 1.75) if f else (-0.62 + ph * 1.6, 0.62))
            h0 = Vector((0.095 * s, y, z)); k0 = h0 + Vector((0, math.sin(a) * 0.36, -math.cos(a) * 0.36)); a2 = a + b_ if f else a + (b_ if g else 1.35); fo = k0 + Vector((0, math.sin(a2) * 0.34, -math.cos(a2) * 0.34)); a3 = a2 + (0.5 if f or g else 0.3); ho = fo + Vector((0, math.sin(a3) * 0.085, -math.cos(a3) * 0.085))
            tube([P(h0), P(h0.lerp(k0, 0.5)), P(k0)], lambda t, f=f: ((0.085 if f else 0.100) * (1 - 0.52 * t), (0.105 if f else 0.140) * (1 - 0.60 * t)), body, n=12, steps=10, up=(1, 0, 0) if False else (0, 1, 0.01))
            ball(P(k0), (0.050, 0.056, 0.056), body, n=12, m=8, bone='hips'); tube([P(k0), P(k0.lerp(fo, 0.55)), P(fo)], lambda t: 0.047 * (1 - 0.34 * t), belly, n=11, steps=9); ball(P(fo), 0.040, belly, n=10, m=7, bone='hips')
            tube([P(fo), P(ho)], lambda t: 0.036 + 0.016 * t, belly, n=10, steps=4); d = (P(ho) - P(fo)).normalized(); tube([P(ho), P(ho) + d * 0.062], lambda t: 0.050 + 0.010 * t, hoof, n=12, steps=3)
    return P, hx, dn


def horse(M, k):
    P, h, dn = runner(M, brz, brd, blk, k)
    # a cut crest for a mane, as on an old helmet; armour plates and a red chest cloth
    n = 11; nk = [Vector((0, -0.38, 1.20)), Vector((0, -0.52 - dn * 0.6, 1.42 - dn * 0.3)), Vector((0, -0.62 - dn, 1.60 - dn * 0.8)), Vector((0, -0.78 - dn, 1.60 - dn))]
    B = bez(nk, n)
    for i, p in enumerate(B):
        t = i / (n - 1); d = (B[min(n - 1, i + 1)] - B[max(0, i - 1)]).normalized(); o = Vector((0, -d.z, d.y)); o = o if o.z > 0 or o.y > 0 else -o; L = 0.155 + 0.05 * math.sin(PI * t); bk = Vector((0, 0.07 * (1 + k), 0))
        tube([P(p - o * 0.03), P(p + o * L * 0.6 + bk * 0.5), P(p + o * L + bk)], lambda q: (0.024 * (1 - 0.35 * q), 0.040 * (1 - 0.45 * q)), crm, n=7, steps=7, up=(0, 1, 0))
    tube([P((0, 0.60, 1.03)), P((0, 0.82, 1.08 + 0.05 * k)), P((0, 1.02, 0.92 + 0.12 * k)), P((0, 1.16, 0.70 + 0.28 * k))], lambda t: 0.055 + 0.045 * math.sin(PI * min(1, t * 1.2)) - 0.055 * smooth((t - 0.72) / 0.28), crm, n=11, steps=18, fn=lambda a, t: 1 + 0.16 * math.sin(a * 5 + t * 9))
    for y in (-0.10, 0.12): band(P((0, y, 0.92)), (0.196, 0.226), 0.050, 0.012, brd, bone='hips', n=22, M=I4, tilt=0) if False else tube([P((math.cos(TAU * i / 22) * 0.200, y, 0.915 + math.sin(TAU * i / 22) * 0.228)) for i in range(23)], (0.026, 0.010), brd, n=8, steps=44, cap=(0, 0), up=(0, 1, 0))
    tube([P((math.cos(TAU * i / 22) * 0.166, -0.47 - 0.10 * math.sin(TAU * i / 22 + PI), 1.03 + math.sin(TAU * i / 22) * 0.198)) for i in range(23)], (0.036, 0.014), rib, n=8, steps=44, cap=(0, 0), up=(0, 1, 0), team=1)
    plate([(0, 0.10), (0.050, 0.045), (0.040, -0.06), (0, -0.13), (-0.040, -0.06), (-0.050, 0.045)], 0.016, gd, 'hips', M=Tr(*P(h + Vector((0, -0.12, 0.070)))) @ RX(-62), bevel=0.006)


def deer(M, k):
    P, h, dn = runner(M, drf, drc, hof, k, deer=True)
    for s in (1, -1):  # antlers
        a0 = h + Vector((0.040 * s, -0.005, 0.085)); a1 = a0 + Vector((0.13 * s, 0.10, 0.18)); a2 = a0 + Vector((0.20 * s, 0.02, 0.40)); m = [a0, a0 + Vector((0.07 * s, 0.06, 0.08)), a1, a2]
        tube([P(q) for q in m], lambda t: 0.021 * (1 - 0.62 * t), hrn, n=8, steps=16)
        for q, d in ((1, (0.02 * s, -0.13, 0.09)), (2, (0.02 * s, -0.13, 0.13)), (2, (0.11 * s, 0.05, 0.11))): tube([P(m[q]), P(m[q] + Vector(d) * 0.6 + Vector((0, 0, 0.01))), P(m[q] + Vector(d) + Vector((0, 0, 0.05)))], lambda t: 0.0155 * (1 - 0.68 * t), hrn, n=7, steps=8)
    tube([P((0, 0.62, 1.00)), P((0, 0.72, 1.06)), P((0, 0.78, 1.02))], lambda t: 0.050 * (1 - 0.55 * t), drc, n=9, steps=7)
    ball(P(Vector((0, -1.115 - dn, 1.30 - dn * 1.3))), (0.034, 0.028, 0.030), blk, n=12, m=8, bone='hips')
    ball(P((0, -0.52, 1.00)), (0.125, 0.125, 0.17), drc, n=14, m=10, bone='hips')
    # a red harness with bells
    for y, r, z, tm in ((-0.12, (0.196, 0.228), 0.915, 0),): tube([P((math.cos(TAU * i / 22) * r[0], y, z + math.sin(TAU * i / 22) * r[1])) for i in range(23)], (0.030, 0.011), slr, n=8, steps=44, cap=(0, 0), up=(0, 1, 0))
    tube([P((math.cos(TAU * i / 22) * 0.170, -0.50 + 0.10 * math.sin(TAU * i / 22), 1.04 + math.sin(TAU * i / 22) * 0.200)) for i in range(23)], (0.038, 0.014), rib, n=8, steps=44, cap=(0, 0), up=(0, 1, 0), team=1)
    for i in range(7): a = -PI / 2 + (i - 3) * 0.42; ball(P((math.cos(a) * 0.190, -0.50 + 0.10 * math.sin(a) - 0.02, 1.04 + math.sin(a) * 0.222)), 0.028, gd, n=10, m=7, bone='hips')


for nm, fn in (('horse', horse), ('deer', deer)):
    for k in (0, 1):
        bit(nm + str(k))(lambda fn=fn, k=k: fn(I4, k))


@bit('sleigh')
def _():
    # the tub: a curled side board either side, floor, back, a sack of presents
    out_ = [(-0.80, 0.34), (-0.82, 0.62), (-0.98, 0.92), (-0.88, 1.06), (-0.70, 0.98), (-0.52, 0.74), (-0.10, 0.64), (0.30, 0.72), (0.52, 0.98), (0.72, 1.12), (0.88, 1.02), (0.80, 0.80), (0.68, 0.42), (0.55, 0.32)]
    for s in (1, -1):
        M = Tr(0.40 * s, 0, 0) @ RZ(90); oc = [(p[0], p[1]) for p in [tuple(v) for v in bez([Vector((q[0], 0, q[1])) for q in out_ + [out_[0]]], 64)][:-1]] if False else [(v.x, v.z) for v in bez([Vector((q[0], 0, q[1])) for q in out_], 60)]
        plate(oc, 0.05, slr, 'hips', M=M, bevel=0.012, seg=2)
        rail([M @ Vector((x, -0.03 * s, z)) for x, z in [(v.x, v.z) for v in bez([Vector((q[0], 0, q[1])) for q in out_[1:12]], 40)]], 0.020, gd, n=8, steps=70)
        for x, z, r in ((-0.86, 0.96, 0.05), (0.78, 1.02, 0.055)): ball(M @ Vector((x, -0.035 * s, z)), (0.02, r, r), gd, n=14, m=9, bone='hips')
        # a gold scroll on the side and the side's colour as a sash
        rail([M @ Vector((-0.46 + 0.92 * t, -0.034 * s, 0.50 + 0.05 * math.sin(t * TAU))) for t in [i / 10 for i in range(11)]], (0.034, 0.012), rib, n=8, steps=40, team=1, up=(0, 0, 1))
        # runner: a long iron-shod skid that curls up in front
        rail([(0.36 * s, 0.98, 0.10), (0.36 * s, 0.40, 0.055), (0.36 * s, -0.60, 0.055), (0.36 * s, -1.02, 0.12), (0.36 * s, -1.24, 0.34), (0.36 * s, -1.14, 0.54), (0.36 * s, -1.00, 0.48)], (0.026, 0.030), gd, n=10, steps=50, up=(1, 0, 0))
        for y in (-0.48, 0.0, 0.48): rail([(0.36 * s, y - 0.06, 0.07), (0.37 * s, y, 0.22), (0.39 * s, y + 0.02, 0.38)], 0.020, gd, n=8, steps=10)
    box((0, 0.02, 0.36), (0.76, 1.24, 0.06), wd, 'hips', bevel=0.010)
    sheet(lambda u, v: Vector(((u - 0.5) * 0.78, -0.62 - 0.33 * math.sin(v * 1.35) * v, 0.36 + v * 0.66)), 4, 9, slr, su=0.8, sv=0.8, solid=0.045)
    sheet(lambda u, v: Vector(((u - 0.5) * 0.78, 0.58 + 0.20 * v * v, 0.36 + v * 0.70)), 4, 9, slr, su=0.8, sv=0.8, solid=0.045)
    box((0, 0.36, 0.60), (0.74, 0.34, 0.10), crm, 'hips', bevel=0.04, seg=3); box((0, 0.56, 0.84), (0.74, 0.11, 0.42), crm, 'hips', bevel=0.04, seg=3, M=I4)
    ball((0, -0.24, 0.66), (0.31, 0.27, 0.36), leather('g_sack', '#7a4a26', rgh=0.7, wearcol='#caa06a'), n=22, m=15, bone='hips', fn=lambda d: 1 + 0.05 * math.sin(d.x * 9 + d.z * 5) + 0.04 * math.sin(d.y * 11))
    for i, (x, y, z, w, m) in enumerate(((-0.13, -0.30, 1.00, 0.18, gw), (0.12, -0.18, 1.02, 0.20, slg), (0.02, -0.34, 1.10, 0.15, crg), (-0.10, -0.12, 1.06, 0.15, slr))):
        M = Tr(x, y, z) @ RZ(20 + 31 * i) @ RX(8 * (-1) ** i); box((0, 0, 0), (w, w, w * 0.9), m, 'hips', bevel=0.010, M=M)
        for q in (I4, RZ(90)): box((0, 0, 0), (w * 0.2, w * 1.03, w * 0.94), rib, 'hips', bevel=0.004, M=M @ q, team=1)
    for s in (1, -1): lantern(Tr(0.30 * s, -0.96, 1.02), 0.9) if False else ball((0.40 * s, -0.96, 1.10), 0.052, lampm, n=12, m=9, bone='hips')


# ---- Aquilles ----
@bit('spear')
def _():
    M = RMA; tube([(0, 0, -0.72), (0, 0, 0.0), (0, 0, 0.72)], 0.021, ash, n=11, steps=20, M=M)
    for z in (-0.10, -0.066, -0.033, 0.0, 0.033, 0.066, 0.10): band((0, 0, z), (0.021, 0.021), 0.031, 0.007, wrp, bone='hips', n=12, M=M)
    lathe([(0.0, 0.0), (0.025, 0.0), (0.029, 0.012), (0.023, 0.03), (0.018, 0.09), (0.0, 0.10)], brz, n=14, bone='hips', M=M @ Tr(0, 0, 0.700))
    plate([(0.0, 0.0), (0.036, 0.045), (0.060, 0.115), (0.053, 0.185), (0.026, 0.265), (0.0, 0.345), (-0.026, 0.265), (-0.053, 0.185), (-0.060, 0.115), (-0.036, 0.045)], 0.022, stl, 'hips', M=M @ Tr(0, 0, 0.765), bevel=0.008, seg=2)
    tube([(0, 0, 0.77), (0, 0, 1.03)], lambda t: 0.0165 * (1 - 0.75 * t), brz, n=8, steps=6, M=M); lathe([(0.0, -0.16), (0.018, -0.05), (0.027, -0.02), (0.025, 0.02), (0.0, 0.02)], brz, n=12, bone='hips', M=M @ Tr(0, 0, -0.72))
    band((0, 0, 0.655), (0.021, 0.021), 0.040, 0.012, rib, bone='hips', n=12, M=M, team=1)
    for s in (1, -1): sheet(lambda u, v, s=s: Vector((s * (0.02 + 0.05 * v), 0.02 * math.sin(v * 6), 0.64 - v * 0.30 + (u - 0.5) * 0.05)), 2, 8, rib, su=0.06, sv=0.3, solid=0.006, M=M, team=1)

@bit('chariot')
def _():
    for s in (1, -1):  # wheels: rim, eight spokes, hub with a blade
        W = Tr(0.60 * s, 0.12, 0.44) @ RZ(90); tube(ringpts(0.41, 36, W), (0.034, 0.040), brz, n=10, steps=72, cap=(0, 0), up=(1, 0, 0)); tube(ringpts(0.452, 36, W), (0.040, 0.012), irn, n=8, steps=72, cap=(0, 0), up=(1, 0, 0))
        for i in range(8): a = TAU * i / 8; tube([W @ Vector((math.cos(a) * 0.06, 0, math.sin(a) * 0.06)), W @ Vector((math.cos(a) * 0.24, 0, math.sin(a) * 0.24)), W @ Vector((math.cos(a) * 0.40, 0, math.sin(a) * 0.40))], lambda t: 0.022 + 0.012 * abs(t - 0.5), brd, n=8, steps=8)
        lathe([(0.0, -0.10), (0.075, -0.09), (0.085, 0.0), (0.075, 0.07), (0.040, 0.12), (0.022, 0.26), (0.0, 0.30)], gd, n=16, bone='hips', M=Tr(0.60 * s, 0.12, 0.44) @ RY(90 * s))
    tube([(-0.60, 0.12, 0.44), (0.60, 0.12, 0.44)], 0.038, irn, n=10, steps=6)
    box((0, 0.16, 0.50), (0.94, 0.86, 0.055), ash, 'hips', bevel=0.012)
    def wall(u, v): a = PI * (1.06 - 1.12 * u) ; k = 0.30 + 0.44 * math.sin(PI * u) ** 1.5; return Vector((math.cos(a) * 0.50, 0.30 - math.sin(a) * 0.60, 0.50 + v * k))
    sheet(wall, 30, 7, brz, su=1.6, sv=0.7, solid=0.034); rail([wall(i / 30, 1.0) for i in range(31)], 0.030, gd, n=9, steps=60); rail([wall(i / 30, 0.05) for i in range(31)], 0.022, gd, n=8, steps=60)
    rail([wall(i / 30, 0.50) + (wall(i / 30, 0.5) - Vector((0, 0.3, wall(i / 30, 0.5).z))).normalized() * 0.022 for i in range(31)], (0.050, 0.012), rib, n=8, steps=60, up=(0, 0, 1), team=1)
    c = wall(0.5, 0.62); ball(c + Vector((0, -0.03, 0)), (0.15, 0.035, 0.15), gd, n=22, m=12, bone='hips')
    for i in range(12): a = TAU * i / 12; plate([(0, 0.24), (0.026, 0.15), (-0.026, 0.15)], 0.016, gd, 'hips', M=Tr(*(c + Vector((0, -0.03, 0)))) @ RY(math.degrees(a)), bevel=0.003)
    ball(c + Vector((0, -0.055, 0)), (0.08, 0.028, 0.08), rby, n=18, m=10, bone='hips')
    tube([(0, -0.10, 0.52), (0, -0.70, 0.60), (0, -1.40, 0.86)], lambda t: 0.036 * (1 - 0.25 * t), ash, n=10, steps=16); tube([(-0.52, -1.38, 0.98), (-0.24, -1.40, 1.10), (0, -1.40, 0.90), (0.24, -1.40, 1.10), (0.52, -1.38, 0.98)], 0.030, brd, n=9, steps=24)
    for s in (1, -1): rail([(0.20 * s, 0.0, 1.06), (0.26 * s, -0.9, 1.20), (0.33 * s, -1.75, 1.42)], (0.014, 0.006), le, n=6, steps=14)


# ---- Euan ----
def heart(n=22, k=1.0, flip=1): return [(0.0118 * 16 * math.sin(q) ** 3 * k / 3.4, flip * 0.0118 * (13 * math.cos(q) - 5 * math.cos(2 * q) - 2 * math.cos(3 * q) - math.cos(4 * q)) * k / 3.4) for q in (TAU * (i + 0.5) / n for i in range(n))]
def rr(w, h, c): return [(-w / 2 + c, -h / 2), (w / 2 - c, -h / 2), (w / 2, -h / 2 + c), (w / 2, h / 2 - c), (w / 2 - c, h / 2), (-w / 2 + c, h / 2), (-w / 2, h / 2 - c), (-w / 2, -h / 2 + c)]
def suit_(M, suit, k, th, mat=None):  # 0 spade, 1 heart, 2 club, 3 diamond, as the rules count them
    mat = mat or crg; o = dict(bevel=0.002, seg=1, M=M)
    if suit == 3: plate([(0, 0.052 * k), (0.034 * k, 0), (0, -0.052 * k), (-0.034 * k, 0)], th, mat, 'hips', **o)
    if suit == 1: plate(heart(k=k * 1.05), th, mat, 'hips', **o)
    if suit in (0, 2):
        plate([(-0.006 * k, 0.0), (0.006 * k, 0.0), (0.018 * k, -0.058 * k), (-0.018 * k, -0.058 * k)], th * 0.96, mat, 'hips', **o)
        if suit == 0: plate(heart(k=k * 0.95, flip=-1), th, mat, 'hips', bevel=0.002, seg=1, M=M @ Tr(0, 0, 0.006 * k))
        else:
            for x, z in ((0, 0.028), (0.023, -0.010), (-0.023, -0.010)): plate([(x * k + math.cos(TAU * i / 12) * 0.0215 * k, z * k + math.sin(TAU * i / 12) * 0.0215 * k) for i in range(12)], th, mat, 'hips', **o)
def card(M, suit, k=1.0):
    w, h, th, c = 0.150 * k, 0.215 * k, 0.012 * k, 0.018 * k
    plate(rr(w, h, c), th, bon, 'hips', M=M, bevel=0.003, seg=1); plate(rr(w - 0.018 * k, h - 0.018 * k, c * 0.7), th + 0.005 * k, crd, 'hips', M=M, bevel=0.001, seg=1); suit_(M, suit, k, th + 0.012 * k)
    for sx in (1, -1): plate([(0, 0.013 * k), (0.008 * k, 0), (0, -0.013 * k), (-0.008 * k, 0)], th + 0.009 * k, crg, 'hips', M=M @ Tr(-0.048 * k * sx, 0, 0.074 * k * sx), bevel=0.001, seg=1)
for i in range(4): bit('card' + str(i))(lambda i=i: card(RX(-90) @ RX(0), i, 2.5))

@bit('bigcard')
def _():  # one unit wide; the game makes it as big as the mark on the ground
    M = RX(-90); w, h = 1.0, 1.42
    plate(rr(w, h, 0.10), 0.040, bon, 'hips', M=M, bevel=0.010, seg=2); plate(rr(w - 0.10, h - 0.10, 0.075), 0.048, crg, 'hips', M=M, bevel=0.004, seg=1); plate(rr(w - 0.13, h - 0.13, 0.066), 0.056, bak, 'hips', M=M, bevel=0.003, seg=1)
    plate(rr(w - 0.25, h - 0.25, 0.18), 0.064, crg, 'hips', M=M, bevel=0.004, seg=1); plate(rr(w - 0.275, h - 0.275, 0.17), 0.072, bak, 'hips', M=M, bevel=0.003, seg=1)
    # the middle: a mask, half bone, half black, in a ring of gold with a suit at each point
    tube([M @ Vector((math.cos(TAU * i / 40) * 0.27, -0.040, math.sin(TAU * i / 40) * 0.27)) for i in range(41)], (0.018, 0.012), crg, n=8, steps=80, cap=(0, 0), up=(0, 0, 1)); tube([M @ Vector((math.cos(TAU * i / 40) * 0.225, -0.040, math.sin(TAU * i / 40) * 0.225)) for i in range(41)], (0.007, 0.008), crg, n=6, steps=80, cap=(0, 0), up=(0, 0, 1))
    for i in range(16): a = 360 * i / 16; plate([(0, 0.335 + 0.05 * (i % 2 == 0)), (0.020, 0.285), (-0.020, 0.285)], 0.086, crg, 'hips', M=M @ RY(a), bevel=0.003, seg=1)
    fc = [(0.0, -0.175), (0.075, -0.125), (0.125, -0.03), (0.135, 0.07), (0.105, 0.14), (0.0, 0.158)]
    for s, m in ((1, bon), (-1, crd)):
        q = [(x * s, z) for x, z in fc]; q = q if s > 0 else q[::-1]; plate(q, 0.110, m, 'hips', M=M, bevel=0.008, seg=2)
        e = [(0.035 * s, 0.020), (0.062 * s, 0.048), (0.098 * s, 0.036), (0.066 * s, 0.006)]; plate(e if s > 0 else e[::-1], 0.118, ink if s > 0 else crg, 'hips', M=M, bevel=0.002, seg=1)
        rail([M @ Vector((0.006 * s, -0.060, -0.078)), M @ Vector((0.050 * s, -0.060, -0.082)), M @ Vector((0.082 * s, -0.058, -0.048))], 0.0065, crg if s < 0 else ink, n=6, steps=10)
    rail([M @ Vector((0, -0.060, 0.155)), M @ Vector((0.006, -0.064, 0.02)), M @ Vector((0, -0.060, -0.172))], 0.006, crg, n=6, steps=10)
    for i, (x, z, r) in enumerate(((-0.33, 0.535, 0), (0.33, 0.535, 0), (0.33, -0.535, 180), (-0.33, -0.535, 180))): suit_(M @ Tr(x, 0, z) @ RY(r), i, 1.45, 0.092)
    for z, r in ((0.435, 0), (-0.435, 180)): suit_(M @ Tr(0, 0, z) @ RY(r), 0, 2.0, 0.092)


# ---- Tether, Dextar ----
@bit('hook')
def _():  # the end of the line: a pick head with a claw either side
    M = RMA; tube([(0, 0, -0.16), (0, 0, 0.05)], (0.024, 0.030), msk, n=10, steps=8, M=M, pw=3); band((0, 0, -0.06), (0.024, 0.030), 0.08, 0.010, rus, bone='hips', n=14, M=M, team=1)
    tube([(0, 0, 0.02), (0, 0, 0.14), (0, 0, 0.34)], lambda t: 0.034 * (1 - 0.88 * t), stl, n=8, steps=10, M=M)
    for i in range(3):
        a = TAU * i / 3; c_, s_ = math.cos(a), math.sin(a); tube([(0, 0, 0.0), (c_ * 0.10, s_ * 0.10, 0.02), (c_ * 0.165, s_ * 0.165, 0.10), (c_ * 0.135, s_ * 0.135, 0.22)], lambda t: (0.013 * (1 - 0.6 * t), 0.030 * (1 - t) ** 0.7 + 0.004), stl, n=8, steps=16, M=M, up=(-s_, c_, 0.001))
    tube([M @ Vector((math.cos(TAU * i / 14) * 0.034, 0, -0.19 + math.sin(TAU * i / 14) * 0.034)) for i in range(15)], 0.009, gd, n=6, steps=24, cap=(0, 0), up=(1, 0, 0) if False else (0, 0.1, 1))

@bit('knife')
def _():
    M = RMA @ Matrix.Scale(1.35, 4); tube([(0, 0, -0.115), (0, 0, 0.055)], (0.0165, 0.0185), blk, n=10, steps=6, M=M)
    for z in (-0.12, 0.06): band((0, 0, z), (0.016, 0.018), 0.018, 0.009, sil, bone='hips', n=12, M=M)
    plate([(-0.030, 0.075), (-0.034, 0.14), (-0.022, 0.27), (0.004, 0.40), (0.024, 0.26), (0.030, 0.14), (0.026, 0.075)], 0.014, dks, 'hips', M=M, bevel=0.005); plate([(0, 0.105), (0.013, 0.145), (0, 0.255), (-0.013, 0.145)], 0.020, rby, 'hips', M=M, bevel=0.002, seg=1)
    for s in (1, -1): sheet(lambda u, v, s=s: Vector((s * (0.01 + 0.05 * v), 0.02 * math.sin(v * 7), -0.12 - v * 0.24 + (u - 0.5) * 0.02)), 2, 9, rby, su=0.03, sv=0.25, solid=0.005, M=M)


# ---- Rime, VI ----
def ishard(M, L, r, n=6, tip=0.30, mat=None, tw=0.3, base=0.55): lathe([(0.0, -0.02), (r * base, 0.0), (r, L * 0.22), (r * 0.92, L * (1 - tip)), (0.0, L)], mat or ice, n=n, bone='hips', M=M @ Matrix.Rotation(tw, 4, 'Z'), fn=lambda a, t: 1 + 0.10 * math.sin(a * 2 + 1.3))
@bit('icespike')
def _():
    ishard(RX(-6), 1.30, 0.20, tip=0.42, tw=0.2)
    for i, (x, y, L, r, ax, ay) in enumerate(((0.20, 0.05, 0.88, 0.13, -4, 24), (-0.19, -0.02, 0.98, 0.14, 6, -20), (0.05, -0.20, 0.66, 0.12, 28, 6), (-0.06, 0.19, 0.74, 0.12, -26, -5), (0.26, -0.18, 0.42, 0.09, 24, 32), (-0.27, 0.16, 0.44, 0.09, -22, -34))): ishard(Tr(x, y, -0.02) @ RY(ay) @ RX(ax), L, r, tip=0.40, tw=i * 0.9)
    for i in range(9): a = TAU * i / 9; ball((math.cos(a) * 0.30, math.sin(a) * 0.28, 0.0), (0.13, 0.12, 0.075), snw, n=12, m=7, bone='hips')
@bit('iceshot')
def _():
    ishard(RMA @ Tr(0, 0, -0.22), 0.72, 0.095, tip=0.55, tw=0.2, base=0.35)
    for i in range(4): a = 360 * i / 4 + 45; ishard(RMA @ RZ(a) @ Tr(0.052, 0, -0.18) @ RY(16), 0.38, 0.040, tip=0.5, tw=i, base=0.4)
def crystal(M, r, h, n=6, top=0.32, bot_=0.42):
    rg = [(0.0, h * top), (r * 0.62, h * top * 0.60), (r, h * 0.05), (r * 0.96, -h * 0.08), (r * 0.52, -h * bot_ * 0.72), (0.0, -h * bot_ - h * 0.16)]; V, F = [], []
    for i in range(len(rg) - 1):
        for j in range(n):
            a0, a1 = TAU * j / n, TAU * (j + 1) / n; p = [Vector((math.cos(a) * q[0], math.sin(a) * q[0] * 0.9, q[1])) for q, a in ((rg[i], a0), (rg[i + 1], a0), (rg[i + 1], a1), (rg[i], a1))]
            q = p[:3] if rg[i][0] == 0 else [p[0], p[1], p[3]] if rg[i + 1][0] == 0 else p; F.append(tuple(range(len(V), len(V) + len(q)))); V += q
    part(V, F, gem, 'hips', M=M, flat=True)
@bit('facet')
def _(): crystal(RX(90), 0.12, 0.50)
@bit('lance')
def _():
    crystal(RX(90) @ Tr(0, 0, 0.0), 0.17, 1.55, top=0.30, bot_=0.62)
    for i in range(5): crystal(RX(90) @ RZ(72 * i) @ Tr(0.20, 0, 0.12) @ RY(-14), 0.050, 0.50)
    for z, r in ((0.12, 0.205), (0.24, 0.150)): tube([RX(90) @ Vector((math.cos(TAU * i / 24) * r, math.sin(TAU * i / 24) * r, z)) for i in range(25)], (0.016, 0.012), gd, n=7, steps=40, cap=(0, 0), up=(0, 1, 0))


# ---- Shifter, Tether ----
@bit('shell')
def _():
    TT = TAU * 2.55; K = 2.5
    def sp(t): a = PI * 0.93 - TT * (1 - t); R = 0.205 * K * math.exp(-2.24 * (1 - t)); return Vector((0, math.sin(a) * R, math.cos(a) * R * 1.02))
    def sr(t): return 0.130 * K * math.exp(-2.07 * (1 - t))
    tube([sp(i / 70) for i in range(71)], lambda t: (sr(t) * 1.32, sr(t)), shl, n=26, steps=130, up=(1, 0, 0), cap=(1, 1), fn=lambda a, t: 1 + 0.018 * math.sin(t * TAU * 34))
    e0, e1 = sp(0.985), sp(1.0); dr = (e1 - e0).normalized()
    tube([e1 + (Matrix.Rotation(TAU * i / 24, 4, dr) @ Vector((sr(1) * 1.02, 0, 0))) * (1 + 0.30 * abs(math.cos(TAU * i / 24))) for i in range(25)], 0.055, lip, n=9, steps=48, cap=(0, 0), up=tuple(dr)); ball(e1 - dr * 0.05, (sr(1) * 1.22, sr(1) * 0.9, sr(1) * 0.9), jel, n=16, m=10, bone='hips')
    for i in range(12): t = 0.52 + i * 0.04; p = sp(t); o = p.normalized(); tube([p + o * sr(t) * 0.86, p + o * (sr(t) + 0.10 * (0.5 + t * 0.6))], lambda q: 0.055 * (1 - 0.72 * q), shl, n=8, steps=4)

@bit('jelly')
def _():
    ball((0, 0, 0.11), (0.21, 0.20, 0.155), jel, n=20, m=13, bone='hips', fn=lambda d: 1 + 0.05 * math.sin(d.x * 6 + 1) - 0.10 * max(0, -d.z))
    for i in range(7): a = TAU * i / 7; ball((math.cos(a) * 0.12, math.sin(a) * 0.115, 0.205 - 0.02 * (i % 2)), 0.022, plain('g_nub', '#ffd9e2', rgh=0.2, ao=0.4, bump=0.2), n=8, m=6, bone='hips')
    for i, (x, y, r) in enumerate(((0.24, 0.06, 0.06), (-0.22, -0.12, 0.07), (0.05, -0.26, 0.05))): ball((x, y, 0.02), (r, r, r * 0.55), jel, n=12, m=8, bone='hips')

@bit('cocoon')
def _():
    pf = lambda z: 0.52 * math.sin(PI * min(1, max(0, (z / 1.95)) ** 0.82)) ** 0.62
    lathe([(max(0.0, pf(z * 1.95 / 22)), z * 1.95 / 22) for z in range(23)], slk, n=30, bone='hips', fn=lambda a, t: 1 + 0.025 * math.sin(a * 3 + t * 9))
    for i in range(13):
        z = 0.16 + i * 0.13; tl = 0.20 * math.sin(i * 2.3); r = pf(z) + 0.008
        tube([(math.cos(q) * r * (1 + 0.02 * math.sin(q * 3 + i)), math.sin(q) * r, z + math.cos(q + i * 1.7) * tl * (0.5 if i in (0, 12) else 1)) for q in [TAU * j / 22 for j in range(23)]], (0.016, 0.010), slt, n=6, steps=44, cap=(0, 0), up=(0, 0, 1))
    for i in range(8): a = TAU * i / 8 + 0.2; tube([(math.cos(a) * 0.30, math.sin(a) * 0.30, 0.18), (math.cos(a) * 0.62, math.sin(a) * 0.62, 0.06), (math.cos(a) * 0.98, math.sin(a) * 0.98, 0.0)], lambda t: 0.018 * (1 - 0.5 * t), slt, n=6, steps=8)
    tube([(0, 0, 1.90), (0.02, 0, 2.05), (0, 0.01, 2.22)], lambda t: 0.045 * (1 - 0.7 * t), slt, n=8, steps=8)


# ---- Cassio ----
@bit('bike')
def _():
    def wheel(y, r, w):
        M = Tr(0, y, r) @ RZ(90); tube(ringpts(r - w * 0.52, 40, M), (w, w * 0.60), tyr, n=14, steps=84, cap=(0, 0), up=(1, 0, 0), pw=2.6)
        for s in (1, -1): tube(ringpts(r - w * 1.02, 36, M @ Tr(0, 0.045 * s, 0)), 0.016, chrm, n=8, steps=72, cap=(0, 0), up=(1, 0, 0))
        for i in range(10): a = TAU * i / 10; tube([M @ Vector((math.cos(a) * 0.05, 0.030 * (-1) ** i, math.sin(a) * 0.05)), M @ Vector((math.cos(a + 0.12) * (r - w), 0, math.sin(a + 0.12) * (r - w)))], 0.011, chrm, n=6, steps=4)
        lathe([(0.0, -0.10), (0.062, -0.095), (0.070, 0.0), (0.062, 0.095), (0.0, 0.10)], chrm, n=16, bone='hips', M=Tr(0, y, r) @ RY(90))
        for i in range(30): a = TAU * i / 30; box((0, 0, 0), (w * 1.62, 0.030, 0.014), tyr, 'hips', bevel=0.004, seg=1, M=Tr(0, y, r) @ RX(math.degrees(a)) @ Tr(0, 0, r - 0.004))
    wheel(0.66, 0.36, 0.125); wheel(-0.92, 0.37, 0.090)
    # frame, engine with fins, tank, seat
    for s in (1, -1):
        rail([(0.06 * s, -0.46, 0.80), (0.13 * s, -0.32, 0.32), (0.13 * s, 0.10, 0.22), (0.12 * s, 0.62, 0.36)], 0.026, frm, n=9, steps=22); rail([(0.05 * s, -0.46, 0.84), (0.08 * s, 0.0, 0.72), (0.11 * s, 0.34, 0.56), (0.12 * s, 0.62, 0.36)], 0.026, frm, n=9, steps=22)
        # forks, raked out
        rail([(0.085 * s, -0.40, 0.98), (0.090 * s, -0.64, 0.70), (0.090 * s, -0.92, 0.37)], lambda t: 0.028 - 0.006 * smooth((t - 0.45) / 0.1), chrm, n=10, steps=20)
        # high bars with red grips
        rail([(0.03 * s, -0.40, 1.00), (0.10 * s, -0.36, 1.20), (0.30 * s, -0.30, 1.30), (0.44 * s, -0.16, 1.24)], 0.020, chrm, n=9, steps=22); rail([(0.40 * s, -0.20, 1.265), (0.46 * s, -0.14, 1.23), (0.52 * s, -0.08, 1.19)], 0.032, rib, n=10, steps=8, team=1)
        rail([(0.30 * s, -0.30, 1.30), (0.36 * s, -0.36, 1.42)], 0.010, chrm, n=6, steps=5); ball((0.37 * s, -0.37, 1.47), (0.065, 0.016, 0.045), chrm, n=14, m=8, bone='hips')
        # pipes: two a side, sweeping back and up, open ends
        for q, z in ((0, 0.24), (1, 0.33)):
            rail([(0.12 * s, -0.16 + 0.16 * q, 0.56), (0.20 * s, -0.22 + 0.16 * q, 0.40), (0.23 * s, 0.10, z), (0.235 * s, 0.70, z + 0.02), (0.235 * s, 1.10 - 0.14 * q, z + 0.09)], lambda t: 0.034 + 0.020 * smooth((t - 0.45) / 0.12), chrm, n=12, steps=34); ball((0.235 * s, 1.105 - 0.14 * q, z + 0.092), (0.043, 0.018, 0.043), blk, n=12, m=7, bone='hips')
        for y, z in ((0.05, 0.50), (-0.02, 0.50)): pass
        box((0.24 * s, -0.05, 0.26), (0.16, 0.10, 0.030), blk, 'hips', bevel=0.010)
    for a, y in ((-20, -0.10), (22, 0.12)):  # the two cylinders
        M = Tr(0, y, 0.40) @ RX(-a)
        for i in range(6): box((0, 0, 0.03 + i * 0.036), (0.215 - 0.004 * i, 0.165, 0.020), frm if i % 2 else chrm, 'hips', bevel=0.008, M=M)
        box((0, 0, 0.27), (0.20, 0.17, 0.070), chrm, 'hips', bevel=0.022, seg=3, M=M)
    ball((0, 0.02, 0.34), (0.155, 0.24, 0.15), frm, n=20, m=12, bone='hips'); lathe([(0.0, 0.0), (0.105, 0.0), (0.115, 0.018), (0.080, 0.040), (0.0, 0.044)], chrm, n=24, bone='hips', M=Tr(0.150, 0.06, 0.33) @ RY(90)); lathe([(0.0, 0.0), (0.105, 0.0), (0.115, 0.018), (0.080, 0.040), (0.0, 0.044)], chrm, n=24, bone='hips', M=Tr(-0.150, 0.06, 0.33) @ RY(-90))
    tube([(0, -0.44, 0.86), (0, -0.30, 0.90), (0, -0.05, 0.86), (0, 0.16, 0.74)], lambda t: (0.150 * math.sin(PI * (0.16 + 0.76 * t)) ** 0.6, 0.110 * math.sin(PI * (0.18 + 0.74 * t)) ** 0.6), blkp, n=20, steps=22, up=(0, 0, 1), pw=2.3)
    for s in (1, -1): rail([(0.120 * s, -0.36, 0.90), (0.156 * s, -0.20, 0.90), (0.150 * s, 0.0, 0.84), (0.09 * s, 0.13, 0.77)], lambda t: (0.040 * math.sin(PI * (0.12 + 0.82 * t)), 0.014), rib, n=8, steps=18, up=(0, 0, 1), team=1)
    lathe([(0.0, 0.0), (0.040, 0.0), (0.036, 0.022), (0.0, 0.026)], chrm, n=16, bone='hips', M=Tr(0, -0.24, 0.995))
    tube([(0, 0.12, 0.72), (0, 0.30, 0.68), (0, 0.50, 0.74), (0, 0.70, 0.86)], lambda t: (0.150 - 0.055 * t, 0.050), sea2, n=16, steps=18, up=(0, 0, 1), pw=2.6)
    sheet(lambda u, v: Vector(((u - 0.5) * 0.27 * (1 - 0.25 * v), 0.66 + math.sin(-0.55 + v * 2.15) * 0.46, 0.36 + math.cos(-0.55 + v * 2.15) * 0.46 - (abs(u - 0.5) * 2) ** 2 * 0.05)), 8, 16, blkp, su=0.27, sv=0.9, solid=0.018)
    sheet(lambda u, v: Vector(((u - 0.5) * 0.20, -0.92 + math.sin(-0.75 + v * 1.55) * 0.42, 0.37 + math.cos(-0.75 + v * 1.55) * 0.42 - (abs(u - 0.5) * 2) ** 2 * 0.035)), 8, 14, blkp, su=0.2, sv=0.7, solid=0.016)
    # lamp in a chrome bowl, tail light, a skull of steel over it
    lathe([(0.0, 0.0), (0.050, 0.010), (0.092, 0.060), (0.104, 0.110), (0.098, 0.122)], chrm, n=24, bone='hips', M=Tr(0, -0.46, 1.00) @ RX(90), solid=0.008); lathe([(0.0, 0.0), (0.094, 0.0), (0.080, 0.022), (0.0, 0.036)], lampm, n=22, bone='hips', M=Tr(0, -0.572, 1.00) @ RX(90)); ball((0, 1.08, 0.66), (0.060, 0.026, 0.036), tail, n=14, m=8, bone='hips')
    rail([(0, 0.80, 0.84), (0, 0.90, 1.06), (0, 0.92, 1.30)], 0.016, chrm, n=8, steps=12); rail([(0.09, 0.86, 0.80), (0.10, 0.92, 1.10), (0.0, 0.94, 1.32), (-0.10, 0.92, 1.10), (-0.09, 0.86, 0.80)], 0.015, chrm, n=8, steps=30); box((0, 0.90, 1.03), (0.15, 0.045, 0.22), sea2, 'hips', bevel=0.020, seg=3)


if __name__ == '__main__':
    out('bits2', cols=6, gap=7.0, spp=(10, 6, 4))
