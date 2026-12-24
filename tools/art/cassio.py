from wear import *
# Cassio, the Road King: the biggest of them. A leather jacket under a denim cut, a red bandana, goggles pushed up, and a drive chain wound round one fist.
reset()
skn = skin('skin', '#e2a679', '#b8643c'); har = hair('hair', '#0e0906', '#4a3324', strands=200, sheen=0.3); brd = hair('beard', '#120b07', '#4c3626', strands=260, sheen=0.25, rgh=0.5)
def _band(g, P, W):  # paisley, stamped small
    v = g.vor(W, 15, 'F1'); d = g.n('SeparateXYZ', _0=P).outputs; r1 = g.mul(g.rng(v, 0.20, 0.24), g.rng(v, 0.28, 0.32, 1, 0)); dt = g.rng(v, 0.05, 0.09, 1, 0); n = g.noise(W, 10, 4)
    c = g.mix(g.rng(n, 0.3, 0.7), '#a02a22', '#641812'); c = g.mix(g.mul(g.m2('MAXIMUM', r1, dt), 0.85), c, '#e8d2b8')
    return dict(col=c, rgh=0.75, h=g.mul(g.noise(W, 16, 4), 1.6), hs=0.004)
ban = surface('bandana', _band, ao=0.8, wear=0.4, wearcol='#d88a78')
lea = leather('lea', '#1a1411', rgh=0.36, wearcol='#6e5546', crease=1.3, wear=0.45); led = leather('led', '#120e0c', rgh=0.40, wearcol='#5c4a3e', wear=0.5)
def _den(name, a, b, wc):
    def f(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 7, 5); f2 = g.noise(W, 110, 3); t = g.m2('SINE', g.mul(g.plus(s[0], s[1]), 900)); sl = g.rng(g.noise(W, 30, 4, 0.6, 1.4), 0.5, 0.75)
        c = g.mix(g.rng(n, 0.3, 0.7), a, b); c = g.mix(g.mul(g.rng(t, -0.2, 0.8), 0.18), c, wc); c = g.mix(g.mul(sl, 0.35), c, wc)
        return dict(col=c, rgh=0.82, h=g.plus(g.mul(f2, 0.35), g.mul(g.noise(W, 13, 4), 1.6)), hs=0.004)
    return surface(name, f, ao=0.9, wear=0.9, wearcol='#c4d2e8')
den = _den('denim', '#4a6490', '#2c4068', '#8ea6cc'); cut = _den('cut', '#33425c', '#1d283c', '#7488a8')
tee = cloth('tee', '#a4a9b0', '#5e636c', weave=300, wear=0.4, folds=1.4, stain=0.4) if 'stain' in cloth.__code__.co_varnames else cloth('tee', '#a4a9b0', '#5e636c', weave=300, wear=0.4, folds=1.4)
bra = metal('brass', '#c69a44', rgh=0.24, wearcol='#ffe9b0', grime=0.8); chm = metal('chrome', '#d6dbe2', rgh=0.12, wearcol='#ffffff', grime=0.4); irn = metal('iron', '#5a6069', rgh=0.34, wearcol='#e4e9f0', grime=1.0)
duf = leather('duf', '#7a4e30', rgh=0.5, wearcol='#d0a07a'); tc = leather('tc', '#c4c4c4', rgh=0.36, wearcol='#ffffff', crease=0.6); sol = plain('sole', '#14110f', rgh=0.8); red = plain('patch', '#8a1f18', rgh=0.7); crm = plain('cream', '#efe2c4', rgh=0.75); ink = plain('ink', '#0a0807', rgh=0.5)
def _amb(g, P, W): return dict(col=g.mix(g.rng(g.n('SeparateXYZ', _0=W).outputs[2], 1.60, 1.72), '#7a3a08', '#ffb848'), rgh=0.05, h=0, hs=0.0, emi=0.10)
amb = plain('goglass', '#e08a1e', rgh=0.05, emi=0.10, ao=0.2, bump=0)
def sf(x, z, d, k=1.0): return Vector((x, -HEAD_R[1] * k * math.sqrt(max(0.03, 1 - (x / HEAD_R[0] / k) ** 2 - ((z - HEAD_C.z) / HEAD_R[2] / k) ** 2)) - d, z))
head(skn, ears=True) if 'ears' in head.__code__.co_varnames else head(skn); neck(skn, r=0.105) if 'r' in neck.__code__.co_varnames else neck(skn)
eyes(z=1.318, x=0.134, size=(0.038, 0.056))
for s in (1, -1):  # ears
    ball((0.402 * s, 0.015, 1.300), (0.030, 0.052, 0.068), skn, n=14, m=10, bone='head'); ball((0.424 * s, 0.000, 1.300), (0.014, 0.030, 0.042), plain('earin', '#b06a48', rgh=0.6), n=10, m=8, bone='head')
    tube([Vector((0.428 * s, -0.004 + math.cos(q) * 0.0, 1.246 + 0.0)) + Vector((0, math.cos(q) * 0.017, math.sin(q) * 0.017 - 0.010)) for q in [TAU * i / 14 for i in range(15)]], 0.0050, bra, n=6, steps=22, bone='head', cap=(0, 0), up=(1, 0, 0))
ball(sf(0, 1.262, 0.004), (0.036, 0.034, 0.028), skn, n=14, m=10, bone='head')
tube([sf(-0.226, 1.400, 0.001), sf(-0.200, 1.330, 0.0025), sf(-0.206, 1.265, 0.001)], lambda t: 0.0075 * (0.3 + math.sin(clamp(t, .03, .97) * PI)), plain('scar', '#c88560', rgh=0.5), n=6, steps=12, bone='head', up=(0, -1, 0))
# a boxed beard and a moustache that means it
def bd(u, v, g=0.0):
    a = lerp(-1.50, 1.50, u); q_ = abs(a / 1.50); f = max(0, math.cos(a * 1.05)); zt = 1.205 + 0.030 * smooth((q_ - 0.10) / 0.25) + 0.085 * smooth((q_ - 0.42) / 0.58); zb = 1.000 + 0.120 * q_ ** 1.5; z = lerp(zt, zb, v)
    q = clamp((z - HEAD_C.z) / HEAD_R[2], -0.985, 0.985); r = math.sqrt(1 - q * q); k = 1.004 + 0.085 * smooth(v / 0.45) * (0.45 + 0.55 * f) + g; dn = max(0, v - 0.45) * 0.11 * f
    return Vector((math.sin(a) * (HEAD_R[0] * r * k + dn * 0.5), -math.cos(a) * (HEAD_R[1] * r * k + dn), z - dn * 0.25))
sheet(bd, 48, 12, brd, bone='head', su=1.0, sv=0.25, solid=0.010, flip=False)
rn = random.Random(8)
for row, (v0, l, n_, w) in enumerate(((0.10, 0.075, 28, 0.050), (0.34, 0.080, 26, 0.054), (0.60, 0.085, 25, 0.058), (0.88, 0.080, 24, 0.060))):  # four rows of tufts, short at the cheek
    for i in range(n_):
        u = 0.025 + 0.95 * (i + 0.5 * (row % 2)) / (n_ - 0.5); f = math.sin(u * PI); p0, p1 = bd(u, v0, 0.002), bd(u, min(1, v0 + 0.28), 0.022); o = (p0 - HEAD_C).normalized(); dr = Vector((rn.uniform(-0.012, 0.012) + (u - 0.5) * -0.03, 0, -l * (0.45 + 0.55 * f)))
        e_ = p0 + dr + Vector((p1.x - p0.x, p1.y - p0.y, 0)) * (0.55 if v0 < 0.8 else 0.0) + o * 0.016; lock([p0, p0.lerp(e_, 0.55) + o * 0.014, e_], w, 0.024 + 0.008 * f, brd, up=o, steps=7, n=8, shape=lambda t: (0.70 + 0.45 * math.sin(clamp(t * 1.3) * PI * 0.6)) * (1 - 0.88 * smooth((t - 0.5) / 0.5)))
for s in (1, -1):
    for k, (dz, w) in enumerate(((0.0, 0.040), (-0.018, 0.036))): lock([sf(0.002 * s, 1.216 + dz, 0.014), sf(0.070 * s, 1.212 + dz, 0.034 - 0.006 * k), sf(0.140 * s, 1.184 + dz, 0.036 - 0.006 * k), sf(0.198 * s, 1.150 + dz, 0.040), sf(0.236 * s, 1.166 + dz, 0.040)], w, 0.028, brd, up=(0, -1, 0.1), steps=18, n=9, shape=lambda t: (0.80 + 0.40 * math.sin(clamp(t * 1.5) * PI / 2)) * (1 - 0.90 * smooth((t - 0.5) / 0.5)))
tube([sf(-0.046, 1.140, 0.034), sf(0.0, 1.132, 0.040), sf(0.046, 1.142, 0.034)], lambda t: 0.0085 * (0.4 + 0.7 * math.sin(clamp(t, .03, .97) * PI)), plain('lipm', '#8a4434', rgh=0.5), n=6, steps=8, bone='head', up=(0, -1, 0))
cap(har, grow=1.018, edge=lambda a: 0.655 if math.sin(a) > 0.05 else lerp(0.655, 0.36, smooth((-math.sin(a) + 0.05) / 0.42)), nu=60, nv=16, th=0.010)
for i in range(17):
    a = math.radians(lerp(2, 178, i / 16)); c, q = math.cos(a), math.sin(a); lock([(c * 0.392, q * 0.374, 1.40), (c * 0.412, q * 0.394, 1.29), (c * 0.372, q * 0.360, 1.165 + rn.uniform(-0.012, 0.012))], 0.082, 0.026, har, up=(c, q, 0), steps=7, n=8, tip=0.15)
for s in (1, -1): lock([(0.386 * s, -0.080, 1.450), (0.402 * s, -0.095, 1.340), (0.388 * s, -0.115, 1.235)], 0.058, 0.016, har, up=(s, -0.2, 0), steps=7, n=8, tip=0.4)
# bandana, tied behind, two tails on springs
cap(ban, grow=1.075, edge=lambda a: lerp(0.505, 0.378, smooth((-math.sin(a) + 0.35) / 0.9)), nu=60, nv=16, th=0.018, fn=lambda d, u, v: 1 + 0.014 * math.sin(math.atan2(d.y, d.x) * 9 + v * 7) * smooth(v * 2 - 0.4) + 0.006 * math.sin(v * 18 + d.x * 8))
def bh(a, v=1.0, g=1.105): e = lerp(0.505, 0.378, smooth((-math.sin(a) + 0.35) / 0.9)); th = e * v * PI; return HEAD_C + Vector((math.sin(th) * math.cos(a) * HEAD_R[0] * g, math.sin(th) * math.sin(a) * HEAD_R[1] * g, math.cos(th) * HEAD_R[2] * g))
tube([bh(TAU * i / 60 + PI / 2) + Vector((0, 0, 0.012)) for i in range(61)], (0.021, 0.012), ban, n=8, steps=100, bone='head', cap=(0, 0), up=(0, 0, 1), fn=lambda a, t: 1 + 0.10 * math.sin(t * TAU * 21 + a))
kn = bh(PI / 2) + Vector((0, 0.026, 0.006)); ball(kn, (0.044, 0.034, 0.036), ban, n=16, m=11, bone='head', fn=lambda d: 1 + 0.10 * math.sin(d.x * 9 + d.z * 6))
BB, BT = [], {}
for s in (1, -1):
    pp = [tuple(kn), (0.075 * s, kn.y + 0.095, kn.z - 0.060), (0.100 * s, kn.y + 0.130, kn.z - 0.240)]; nm = 'bt' + ('L' if s > 0 else 'R'); b_, t_ = path_bones(nm, pp, 2, 'head'); BB += b_; BT.update(t_); strip(pp, 0.088, 0.012, ban, chain_w(nm, 2, 'head'), n=12, up=(0.2 * s, 1, 0.2), end=lambda t: 0.45 + 0.9 * t - 0.5 * smooth((t - 0.85) / 0.15))
# goggles pushed up on it
tube([bh(TAU * i / 60 - PI / 2, 0.74, 1.128) + Vector((0, 0, 0.0)) for i in range(61)], (0.0085, 0.021), led, n=8, steps=90, bone='head', cap=(0, 0), up=(0, 0, 1), pw=4)
for s in (1, -1):
    c = bh(-PI / 2 + 0.335 * s, 0.74, 1.150); o = (c - HEAD_C).normalized(); G = Matrix.Translation(c) @ o.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    lathe([(0.0, -0.016), (0.080, -0.016), (0.090, 0.004), (0.090, 0.028), (0.080, 0.042), (0.069, 0.042), (0.066, 0.028), (0.0, 0.028)], bra, n=30, bone='head', M=G); ball((0, 0, 0.022), (0.068, 0.068, 0.026), amb, n=22, m=12, bone='head', M=G)
    lathe([(0.082, -0.020), (0.098, -0.014), (0.098, 0.002), (0.084, 0.006)], led, n=30, bone='head', M=G)
tube([bh(-PI / 2 - 0.09, 0.74, 1.170), bh(-PI / 2, 0.74, 1.185), bh(-PI / 2 + 0.09, 0.74, 1.170)], 0.013, bra, n=8, steps=8, bone='head')
# body: big chest, grey tee, jacket open, the cut over it
torso(tee, w=0.250, d=0.194, waist=0.90, z1=0.965)
def body(u, v, a0, z0, z1, g): a = lerp(-PI / 2 + a0, 1.5 * PI - a0, u); z = lerp(z0, z1, v); w = lerp(0.210, 0.282, smooth(v * 1.9)) * (1 - 0.06 * smooth((v - 0.5) * 2)); d = lerp(0.176, 0.224, smooth(v * 1.9)) * (1 - 0.05 * smooth((v - 0.5) * 2)); return Vector((math.cos(a) * (w + g), math.sin(a) * (d + g), z))
sheet(lambda u, v: body(u, v, 0.42 + 0.16 * (1 - v), 0.975, 0.570, 0.0), 42, 12, lea, bone=lambda v, a, b: torso_w(v), su=1.4, sv=0.42, solid=0.018, flip=True)
sheet(lambda u, v: body(u, v, 0.62 + 0.10 * (1 - v), 0.965, 0.615, 0.022), 42, 12, cut, bone=lambda v, a, b: torso_w(v), su=1.4, sv=0.36, solid=0.016, flip=True)
for s in (1, -1):
    e = 0 if s < 0 else 1; ed = lambda v, e=e: body(e, v, 0.42 + 0.16 * (1 - v), 0.975, 0.570, 0.006); tube([ed(i / 14) for i in range(15)], 0.0085, chm, n=6, steps=60, bone=torso_w, up=(0, -1, 0), fn=lambda a, t: 1 + 0.25 * math.sin(t * TAU * 30))
    ec = lambda v, e=e: body(e, v, 0.62 + 0.10 * (1 - v), 0.965, 0.615, 0.034); tube([ec(i / 14) for i in range(15)], 0.0095, cut, n=6, steps=26, bone=torso_w, up=(0, -1, 0)); [ball(ec(0.16 + 0.20 * i) + Vector((0.016 * s, -0.004, 0)), 0.0125, bra, n=10, m=7, bone=torso_w) for i in range(4)]
    lp = lambda u, v, s=s: Vector((lerp(0.070 + 0.030 * v, 0.165 - 0.030 * v + 0.03 * math.sin(v * PI), u) * s, -0.208 - 0.022 * math.sin(v * PI) + (lerp(0.07, 0.165, u) / 0.26) ** 2 * 0.050 - 0.012 * math.sin(u * PI), lerp(0.985, 0.820, v) + 0.030 * u * (1 - v))); sheet(lp, 7, 9, lea, bone='chest', su=0.10, sv=0.18, solid=0.014, flip=s > 0); ball(lp(0.75, 0.72) + Vector((0, -0.010, 0)), 0.0115, chm, n=10, m=7, bone='chest')
    box((0.165 * s, -0.186, 0.745), (0.082, 0.022, 0.078), cut, torso_w if False else 'chest', bevel=0.010, seg=2, M=Matrix.Translation((0.165 * s, -0.186, 0.745)) @ Matrix.Rotation(0.62 * s, 4, 'Z') @ Matrix.Translation((-0.165 * s, 0.186, -0.745)))
def cl(u, v): a = lerp(-PI / 2 + 0.66, 1.5 * PI - 0.66, u); b = max(0, math.sin(a)); r = lerp(0.172, 0.222 + 0.02 * b, v); return Vector((math.cos(a) * r, math.sin(a) * r * 0.92 + 0.006, 0.950 + v * (0.070 + 0.030 * b)))
sheet(cl, 34, 5, lea, bone='chest', su=0.9, sv=0.10, solid=0.020, flip=True)
# the patch on his back: a wheel with wings
PM = Matrix.Translation((0, 0.256, 0.800)) @ Matrix.Rotation(PI, 4, 'Z')
def disc(r, y, mat, n=30): plate([(math.cos(TAU * i / n) * r, math.sin(TAU * i / n) * r) for i in range(n)], 0.012, mat, 'chest', M=PM @ Matrix.Translation((0, y, 0)), bevel=0.002, seg=1)
disc(0.098, 0.004, red); disc(0.086, -0.001, crm); disc(0.076, -0.006, ink)
tube([PM @ Vector((math.cos(TAU * i / 30) * 0.054, -0.016, math.sin(TAU * i / 30) * 0.054)) for i in range(31)], 0.0085, crm, n=7, steps=46, bone='chest', cap=(0, 0), up=(0, 1, 0)); ball(PM @ Vector((0, -0.016, 0)), 0.014, crm, n=12, m=8, bone='chest')
for i in range(8): a = TAU * i / 8; tube([PM @ Vector((math.cos(a) * 0.012, -0.015, math.sin(a) * 0.012)), PM @ Vector((math.cos(a) * 0.052, -0.015, math.sin(a) * 0.052))], 0.0042, crm, n=5, steps=3, bone='chest')
for s in (1, -1):
    for i in range(4): plate([(0.0, 0.0), (0.095 - 0.012 * i, 0.026 - 0.004 * i), (0.110 - 0.014 * i, 0.012 - 0.004 * i), (0.085 - 0.012 * i, -0.010), (0.0, -0.016)], 0.010, crm if i % 2 == 0 else red, 'chest', M=Matrix.Translation((0.084 * s, 0.250, 0.835 - i * 0.026)) @ Matrix.Rotation(-0.42 * s, 4, 'Z') @ Matrix.Rotation(-0.25 * s, 4, 'Y') @ Matrix.Scale(s, 4, (1, 0, 0)), bevel=0.002, seg=1)
# bedroll across the small of his back
q = Matrix.Translation((0, 0.278, 0.590)) @ Matrix.Rotation(PI / 2, 4, 'Y')
lathe([(0.0, -0.190), (0.060, -0.190), (0.074, -0.178), (0.078, -0.10), (0.080, 0.0), (0.078, 0.10), (0.074, 0.178), (0.060, 0.190), (0.0, 0.190)], duf, n=26, bone='hips', M=q, fn=lambda a, t: 1 + 0.025 * math.sin(a * 5 + t * 20))
for z in (-0.105, 0.105): band((0, 0, z), (0.080, 0.080), 0.026, 0.010, led, bone='hips', n=26, M=q); buckle(q @ Matrix.Translation((0.0, 0.092, z)) @ Matrix.Rotation(PI, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'Y'), 0.036, 0.034, bra, 'hips', 0.007)
# belt, buckle, wallet chain
band((0, 0, 0.560), (0.238, 0.196), 0.056, 0.018, tc, bone='hips', n=38, pw=2.3, team=1); box((0, -0.216, 0.560), (0.105, 0.022, 0.074), bra, 'hips', bevel=0.014, seg=2); tube([(math.cos(TAU * i / 18) * 0.024, -0.231, 0.560 + math.sin(TAU * i / 18) * 0.024) for i in range(19)], 0.006, ink, n=6, steps=28, bone='hips', cap=(0, 0), up=(0, 1, 0))
for i in range(10): a = TAU * i / 10 + 0.31; ball((math.cos(a) * 0.254, math.sin(a) * 0.212, 0.560), 0.0105, bra, n=9, m=6, bone='hips') if abs(math.sin(a) + 1) > 0.10 else None
links([(-0.205, -0.135, 0.545), (-0.265, -0.075, 0.420), (-0.290, 0.020, 0.420), (-0.232, 0.120, 0.540)], 0.0155, 0.0048, chm, 'hips')
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, lea, r=(0.108, 0.094, 0.078))
    sleeve(s, lea, [(0.0, 0.134), (0.07, 0.122), (0.14, 0.100), (0.20, 0.094), (0.265, 0.092), (0.285, 0.096)], n=22)
    for i, z in enumerate((0.030, -0.005, -0.040)): band((0, 0, z), (0.131 - 0.003 * i, 0.131 - 0.003 * i), 0.012, 0.008, led, bone='arm' + L, M=armM(s), flip=s < 0, n=22)
    tube([armM(s) @ Vector((math.cos(TAU * i / 30) * 0.138, math.sin(TAU * i / 30) * 0.138, 0.018 + 0.030 * math.sin(TAU * i / 30))) for i in range(31)], 0.017, cut, n=7, steps=46, bone=lambda v, t, L=L: [('chest', 0.5), ('arm' + L, 0.5)], cap=(0, 0), up=(0, 0, 1), fn=lambda a, t: 1 + 0.35 * math.sin(t * TAU * 27 + a))
    band((0, 0, -0.272), (0.097, 0.097), 0.022, 0.009, led, bone='fore' + L, M=armM(s), flip=s < 0, n=22); ball((0, 0.104, -0.272), 0.011, chm, n=9, m=6, bone='fore' + L, M=armM(s))
    fist(s, skn, size=1.40); 
    loft([dict(p=(0, 0, -0.290), r=0.062), dict(p=(0, 0, -0.292), r=0.082), dict(p=(0, 0, -0.340), r=0.086), dict(p=(0, 0, -0.372), r=0.088), dict(p=(0, 0, -0.375), r=0.070)], led, n=20, bone='hand' + L, M=armM(s), flip=s < 0)
    leg(s, den, r=(0.120, 0.104, 0.092)); x = HIP.x * s
    tube([(x + 0.105 * s, 0, 0.480), (x + 0.108 * s, 0, 0.330), (x + 0.100 * s, 0, 0.180)], 0.0055, crm if False else bra, n=5, steps=12, bone=leg_w(L), up=(0, 1, 0))
    boot(s, lea, sol, h=0.180, w=0.092, lg=0.172, toe=1.08)
    loft([dict(p=(x, 0.004, 0.236), r=0.084), dict(p=(x, 0.004, 0.238), r=0.108), dict(p=(x, 0.004, 0.196), r=0.110), dict(p=(x, 0.004, 0.193), r=0.090)], led, n=22, bone='shin' + L)
    band((x, 0.0, 0.108), (0.100, 0.104), 0.024, 0.009, led, bone='foot' + L, n=24); buckle(Matrix.Translation((x + 0.080 * s, -0.072, 0.108)) @ Matrix.Rotation(0.85 * s, 4, 'Z'), 0.036, 0.034, bra, 'foot' + L, 0.007)
# the drive chain: wound on his right fist, a long free end with a hook
def drive(M, bone, pts, k=1.0, n=None):  # roller chain: paired side plates and rollers
    P = bez([Vector(p) for p in pts], 121); Ls = [0]
    for i in range(120): Ls.append(Ls[-1] + (P[i + 1] - P[i]).length)
    st = 0.046 * k; m = max(2, int(Ls[-1] / st)); j = 0
    for i in range(m + 1):
        d = i * Ls[-1] / m
        while j < 119 and Ls[j + 1] < d: j += 1
        p = P[j].lerp(P[j + 1], clamp((d - Ls[j]) / max(1e-6, Ls[j + 1] - Ls[j]))); tg = (P[min(120, j + 2)] - P[max(0, j - 1)]).normalized(); sd = Vector((1, 0, 0)) - tg * tg.x
        sd = sd.normalized() if sd.length > 0.2 else Vector((0, 1, 0)); up = tg.cross(sd); R_ = Matrix((sd, tg, up)).transposed().to_4x4(); Q = M @ Matrix.Translation(p) @ R_; bb = bone(d / Ls[-1]) if callable(bone) else bone
        tube([(-0.030 * k, 0, 0), (0.030 * k, 0, 0)], 0.0125 * k, chm, n=9, steps=2, bone=bb, M=Q)
        if i < m:
            w = 0.024 * k if i % 2 else 0.0165 * k
            for sx in (1, -1): box((sx * w, st / 2, 0), (0.0075 * k, st * 1.55, 0.026 * k), irn, bb, bevel=0.0030 * k, seg=1, M=Q)
Wc = weap(-1, k=1.0)
drive(Wc, 'weapR', [(math.cos(q) * 0.112, math.sin(q) * 0.100 - 0.004, -0.030 + 0.075 * q / (TAU * 1.9)) for q in [TAU * 1.9 * i / 26 for i in range(27)]], k=0.86)
CP = [(0.0, -0.085, 0.030), (0.0, -0.150, 0.170), (0.0, -0.110, 0.380), (0.0, -0.060, 0.620), (0.0, -0.030, 0.860)]
wp = [Wc @ Vector(p) for p in CP]; CB, CT = path_bones('chn', [tuple(p) for p in wp], 5, 'weapR')
cwx = lambda t: 'sp_chn_%d' % min(4, int(t * 5))
drive(Wc, cwx, CP, k=1.05)
fishhook(Wc @ Matrix.Translation((0.0, -0.028, 0.880)) @ Matrix.Rotation(PI, 4, 'X') @ Matrix.Scale(1.5, 4), 0.040, 0.013, chm, 'sp_chn_4')
done('cassio', [weap_bone(-1)] + CB + BB, {**CT, **BT})
