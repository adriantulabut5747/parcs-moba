from wear import *
# Euan, the Illusionist: a tall hat tipped low, half a face of carved bone with one gold eye, a black frock coat burnt to threads at the hem, and cards.
reset()
skn = skin('skin', '#f2e4d8', '#c99a8c')
har = hair('hair', '#08080b', '#33343f', strands=300, sheen=0.7, rgh=0.26)
blk = cloth('blk', '#2b2a33', '#121117', weave=380, wear=0.45, folds=1.1, rgh=0.62); stn = cloth('satin', '#1b1a22', '#0c0b10', weave=520, wear=0.15, folds=0.6, rgh=0.30)
lin = cloth('lin', '#9a7430', '#4a3312', weave=420, wear=0.1, folds=1.2, rgh=0.42)
def _vest(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 12, 5)
    u = g.m2('FRACT', g.mul(g.plus(s[0], s[1]), 15)); v = g.m2('FRACT', g.mul(g.minus(s[0], s[1]), 15))
    d = g.m2('MAXIMUM', g.m2('ABSOLUTE', g.minus(u, 0.5)), g.m2('ABSOLUTE', g.minus(v, 0.5))); k = g.rng(d, 0.40, 0.48)
    dt = g.rng(g.plus(g.m2('ABSOLUTE', g.minus(u, 0.5)), g.m2('ABSOLUTE', g.minus(v, 0.5))), 0.10, 0.16, 1, 0)
    c = g.mix(g.rng(n, 0.3, 0.7), '#4a4854', '#33313c'); c = g.mix(k, c, '#1a1920'); c = g.mix(dt, c, '#c9a24c')
    return dict(col=c, rgh=0.5, h=g.plus(g.mul(k, 0.7), dt), hs=0.0018)
vst = surface('vest', _vest, ao=0.6, wear=0.2, wearcol='#8a8796')
def _bone(g, P, W):
    n = g.noise(W, 9, 6, 0.6, 0.5); f = g.noise(W, 60, 4); v = g.vor(W, 16, 'DISTANCE_TO_EDGE'); cr = g.mul(g.rng(v, 0.0, 0.022, 1, 0), g.rng(g.noise(W, 6, 3), 0.50, 0.58))
    c = g.mix(g.rng(n, 0.3, 0.7), '#fbf4e4', '#e9dcc0'); c = g.mix(g.mul(cr, 0.85), c, '#4a3826')
    return dict(col=c, rgh=g.rng(f, 0.3, 0.7, 0.30, 0.46), h=g.minus(g.mul(f, 0.25), cr), hs=0.0035)
bon = surface('bone', _bone, ao=0.55, wear=0.5, wearcol='#fffaf0')
gld = gold(); sil = metal('sil', '#c9d0dc', rgh=0.2, grime=0.5); blkl = leather('blkl', '#17161b', rgh=0.30, wearcol='#76727e'); sol = plain('sole', '#0b0a0c', rgh=0.7)
wht = cloth('wht', '#f0ece2', '#aaa498', weave=420, wear=0.1); tc = cloth('tc', '#d2d2d2', '#7a7a7a', weave=420, wear=0.2, rgh=0.42); ink = plain('ink', '#060507', rgh=0.5, ao=0)
crd = plain('cardblk', '#17151c', rgh=0.52, ao=0.2, bump=0.2); crg = metal('cardgold', '#e0b04c', rgh=0.2, grime=0.2)
def heart(n=22, k=1.0, flip=1): return [(0.0118 * 16 * math.sin(q) ** 3 * k / 3.4, flip * 0.0118 * (13 * math.cos(q) - 5 * math.cos(2 * q) - 2 * math.cos(3 * q) - math.cos(4 * q)) * k / 3.4) for q in (TAU * (i + 0.5) / n for i in range(n))]
def card(M, bone, suit, w=0.150, h=0.215, th=0.010):
    c = 0.018
    def rr(w, h, c): return [(-w / 2 + c, -h / 2), (w / 2 - c, -h / 2), (w / 2, -h / 2 + c), (w / 2, h / 2 - c), (w / 2 - c, h / 2), (-w / 2 + c, h / 2), (-w / 2, h / 2 - c), (-w / 2, -h / 2 + c)]
    plate(rr(w, h, c), th, bon, bone, M=M, bevel=0.002, seg=1); plate(rr(w - 0.018, h - 0.018, c * 0.7), th + 0.004, crd, bone, M=M, bevel=0.001, seg=1)
    k = w / 0.150
    if suit == 0: plate([(0, 0.052 * k), (0.034 * k, 0), (0, -0.052 * k), (-0.034 * k, 0)], th + 0.010, crg, bone, M=M, bevel=0.002, seg=1)
    if suit == 1: plate(heart(k=k * 1.05), th + 0.010, crg, bone, M=M, bevel=0.002, seg=1)
    if suit >= 2:
        plate([(-0.006 * k, 0.0), (0.006 * k, 0.0), (0.018 * k, -0.058 * k), (-0.018 * k, -0.058 * k)], th + 0.009, crg, bone, M=M, bevel=0.001, seg=1)
        if suit == 2: plate(heart(k=k * 0.95, flip=-1), th + 0.010, crg, bone, M=M @ Matrix.Translation((0, 0, 0.006)), bevel=0.002, seg=1)
        else:
            for x, z in ((0, 0.028), (0.023, -0.010), (-0.023, -0.010)): plate([(x * k + math.cos(TAU * i / 12) * 0.0215 * k, z * k + math.sin(TAU * i / 12) * 0.0215 * k) for i in range(12)], th + 0.010, crg, bone, M=M, bevel=0.002, seg=1)
    for sx in (1, -1): plate([(0, 0.013), (0.008, 0), (0, -0.013), (-0.008, 0)], th + 0.008, crg, bone, M=M @ Matrix.Translation((-0.048 * k * sx, 0, 0.074 * k * sx)), bevel=0.001, seg=1)
head(skn); neck(skn)
def sf(x, z, d): return Vector((x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
# one ink eye, and a gold one deep in the mask
eyes(z=1.300, x=0.130, size=(0.038, 0.060))
# the mask on his right: brow to jaw, an almond hole, a cheekbone cut deep, a thin gold crack
def mk(u, v, g=0.0):
    x = lerp(0.030 - 0.030 * smooth((v - 0.45) / 0.3) + 0.018 * math.sin(v * 9), -0.372, u); z = lerp(1.500 - 0.05 * u, 1.115 + 0.13 * u ** 1.6, v)
    cheek = 0.022 * math.exp(-(((x + 0.20) / 0.11) ** 2 + ((z - 1.235) / 0.035) ** 2)) - 0.018 * math.exp(-(((x + 0.185) / 0.10) ** 2 + ((z - 1.165) / 0.030) ** 2)) + 0.026 * math.exp(-(((x + 0.14) / 0.12) ** 2 + ((z - 1.415) / 0.030) ** 2)) + 0.030 * math.exp(-(((x - 0.005) / 0.030) ** 2 + ((z - 1.265) / 0.055) ** 2))
    return sf(x, z, 0.026 + cheek + g)
nu, nv = 40, 38; V, F, UV = [], [], []
def hole(x, z): ex, ez = (x + 0.132) / 0.074, (z - 1.302 + (x + 0.132) * 0.22) / 0.052; return ex * ex + ez * ez - 1
for j in range(nv + 1):
    for i in range(nu + 1): V.append(mk(i / nu, j / nv))
qs = [(j * (nu + 1) + i, (j + 1) * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1, j * (nu + 1) + i + 1) for j in range(nv) for i in range(nu)]
kp, ct = set(), set(); kk = []
for q in qs:
    c = sum((V[a] for a in q), Vector()) / 4; o = hole(c.x, c.z) < 0; kk.append(o); (ct if o else kp).update(q)
UV0 = {a: (V[a].x * 1.0, V[a].z * 1.0) for a in range(len(V))}
for a in kp & ct:
    p = V[a]; ang = math.atan2((p.z - 1.302 + (p.x + 0.132) * 0.22) / 0.052, (p.x + 0.132) / 0.074); nx = -0.132 + math.cos(ang) * 0.074; nz = 1.302 + math.sin(ang) * 0.052 - math.cos(ang) * 0.074 * 0.22
    yy = p.y; V[a] = Vector((nx, yy, nz))
for q, o in zip(qs, kk):
    if not o: F.append(q); UV += [UV0[a] for a in q]
ob = part(V, [tuple(reversed(f)) for f in F] if False else F, bon, 'head', par=UV, solid=0.020, offset=1, weld=1e-5, name='mask')
ball(sf(-0.132, 1.302, -0.004), (0.084, 0.024, 0.066), ink, n=20, m=12, bone='head')
gey = plain('goldeye', '#ffcf4a', rgh=0.1, emi=1.0, ao=0, bump=0, top=0)
ball(sf(-0.132, 1.300, 0.012), (0.030, 0.014, 0.036), gey, n=16, m=10, bone='eyeR'); ball(sf(-0.132, 1.300, 0.024), (0.009, 0.006, 0.026), ink, n=10, m=8, bone='eyeR')
tube([sf(-0.132 + math.cos(TAU * i / 24) * 0.080, 1.302 + math.sin(TAU * i / 24) * 0.058 - math.cos(TAU * i / 24) * 0.080 * 0.22, 0.050 + 0.006 * math.sin(TAU * i / 24)) for i in range(25)], 0.0070, gld, n=7, steps=40, bone='head', cap=(0, 0), up=(0, -1, 0))
tube([mk(0.40, 0.70, 0.022), mk(0.44, 0.80, 0.022), mk(0.36, 0.90, 0.022), mk(0.38, 1.0, 0.020)], lambda t: 0.0050 * (1 - 0.3 * t), gld, n=6, steps=14, bone='head', up=(0, -1, 0))
tube([mk(0.0, i / 14, 0.012) for i in range(15)], 0.0085, bon, n=7, steps=26, bone='head', up=(0, -1, 0))
# a thin smile past the mask's edge
tube([sf(0.040, 1.150, 0.002), sf(0.105, 1.152, 0.003), sf(0.165, 1.178, 0.002)], lambda t: 0.0075 * (0.4 + 0.6 * math.sin(clamp(t, .02, .98) * PI)), plain('lipd', '#8a4a48', rgh=0.4), n=6, steps=10, bone='head', up=(0, -1, 0))
# slicked hair
cap(har, grow=1.035, edge=lambda a: 0.60 if math.sin(a) > -0.10 else lerp(0.60, 0.25, smooth((-math.sin(a) - 0.10) / 0.45)), nv=14, th=0.020, fn=lambda d, u, v: 1 + 0.010 * math.sin(u * TAU * 26))
rn = random.Random(3)
for i in range(13):
    a = math.radians(lerp(14, 166, i / 12)); x, y = math.cos(a), math.sin(a); l = 0.30 + 0.05 * math.sin(a * 2) + rn.uniform(-0.02, 0.03)
    lock([(x * 0.385, y * 0.370, 1.40), (x * 0.415, y * 0.400, 1.28), (x * 0.385, y * 0.390, 1.40 - l * 0.8), (x * 0.40, y * 0.43, 1.40 - l)], 0.062, 0.026, har, up=(x, y, 0.1), steps=10, n=8, tip=0.04)
for s in (1, -1): lock([(0.375 * s, -0.10, 1.44), (0.402 * s, -0.115, 1.33), (0.372 * s, -0.165, 1.20)], 0.040, 0.018, har, up=(s, 0, 0), steps=9, tip=0.03)
lock([sf(0.04, 1.62, 0.02), sf(0.13, 1.545, 0.055), sf(0.215, 1.44, 0.040), sf(0.235, 1.35, 0.024)], 0.036, 0.020, har, up=(0, -1, 0.2), steps=12, n=7, tip=0.03)
# the hat
HM = Matrix.Translation((0.010, -0.005, 1.610)) @ Matrix.Rotation(0.15, 4, 'X') @ Matrix.Rotation(-0.07, 4, 'Y')
nap = fur('nap', '#101015', '#3c3a48', scale=0.5) if False else cloth('nap', '#2a2832', '#141319', weave=620, wear=0.5, folds=0.35, rgh=0.40)
lathe([(0.0, 0.452), (0.300, 0.452), (0.362, 0.444), (0.382, 0.424), (0.376, 0.400), (0.356, 0.27), (0.350, 0.15), (0.360, 0.050), (0.378, 0.026), (0.450, 0.010), (0.520, 0.004), (0.540, 0.012), (0.540, 0.000), (0.515, -0.012), (0.450, -0.008), (0.370, 0.002), (0.0, 0.004)], nap, n=52, bone='head', M=HM, fn=(lambda a, t: 1) if False else None)
def brm(i, n=52): a = TAU * i / n; return HM @ Vector((math.cos(a) * 0.540, math.sin(a) * 0.540, 0.006 + 0.050 * abs(math.cos(a)) ** 3))
tube([brm(i) for i in range(53)], (0.016, 0.013), stn, n=8, steps=80, bone='head', cap=(0, 0), up=(0, 0, 1))
def brim_up(u, v): a = TAU * u; r = lerp(0.41, 0.540, v); return HM @ Vector((math.cos(a) * r, math.sin(a) * r, 0.014 + 0.050 * v * v * abs(math.cos(a)) ** 3))
sheet(brim_up, 52, 5, nap, bone='head', su=3.0, sv=0.12, solid=0.010, flip=False, weld=1e-5)
band((0, 0, 0.098), (0.359, 0.359), 0.086, 0.010, tc, bone='head', n=48, M=HM, team=1)
for z in (0.052, 0.144): band((0, 0, z), (0.361, 0.361), 0.012, 0.013, gld, bone='head', n=48, M=HM)
card(HM @ Matrix.Rotation(0.62, 4, 'Z') @ Matrix.Translation((0, -0.386, 0.185)) @ Matrix.Rotation(-0.06, 4, 'X') @ Matrix.Rotation(0.24, 4, 'Y'), 'head', 2, w=0.128, h=0.182)
# body: waistcoat, cravat, frock coat
torso(vst, w=0.176, d=0.140, waist=0.82)
for i in range(4): ball((0.0, -0.150 + 0.010 * abs(i - 1), 0.835 - i * 0.062), (0.0125, 0.008, 0.0125), bon, n=10, m=7, bone=torso_w)
tube([(0.0, -0.154, 0.715), (0.05, -0.165, 0.665), (0.105, -0.150, 0.690)], 0.006, gld, n=6, steps=4, bone='spine') if False else links([(0.002, -0.158, 0.715), (0.055, -0.172, 0.660), (0.115, -0.150, 0.695)], 0.0115, 0.0034, gld, 'spine')
def ct_(u, v, g=0.0):  # the coat's body, open in front
    a = lerp(-PI / 2 + 0.60, 1.5 * PI - 0.60, u); z = lerp(0.960, 0.585, v)
    w = lerp(0.158, 0.206, smooth(v * 2.2)) * lerp(1, 0.86, smooth((v - 0.4) * 2)); d = lerp(0.136, 0.166, smooth(v * 2)) * lerp(1, 0.90, smooth((v - 0.45) * 2))
    return Vector((math.cos(a) * (w + g), math.sin(a) * (d + g), z))
sheet(ct_, 34, 10, blk, bone=lambda v, a, b: torso_w(v), su=1.0, sv=0.4, solid=0.018, flip=True)
for s in (1, -1):
    def lp(u, v, s=s):  # satin lapels rolled back over the chest
        z = lerp(0.965, 0.640, v); w = 0.085 * math.sin(clamp(v * 1.02 + 0.12) * PI) ** 0.7; x = lerp(0.060, 0.098, smooth(v * 1.5)) * (1 - 0.35 * v) + u * w
        return Vector((x * s, -0.150 - 0.026 * math.sin(v * PI) + (x / 0.19) ** 2 * 0.060 - 0.016 * math.sin(u * PI), z))
    sheet(lp, 6, 14, stn, bone=lambda v, a, b: torso_w(v), su=0.09, sv=0.33, solid=0.010, flip=s > 0)
    tube([lp(1, i / 14) + Vector((0, -0.004, 0)) for i in range(15)], 0.0050, gld, n=6, steps=26, bone=lambda v, t: torso_w(v))
    for q in (0.655, 0.610): ball((0.082 * s, -0.176, q), (0.015, 0.009, 0.015), gld, n=12, m=8, bone=torso_w)
# standing collar and cravat
def col_(u, v):
    a = lerp(-PI / 2 + 0.52, 1.5 * PI - 0.52, u); z0 = 0.935; b = max(0, math.sin(a)); r = lerp(0.150, 0.205 + 0.03 * b, v)
    return Vector((math.cos(a) * r, math.sin(a) * r * 0.92 + 0.012, z0 + v * (0.125 + 0.035 * b)))
sheet(col_, 30, 6, blk, bone='chest', su=0.9, sv=0.14, solid=0.014, flip=True)
sheet(lambda u, v: col_(u, v) * 1.0 + Vector((-math.cos(lerp(-PI / 2 + 0.52, 1.5 * PI - 0.52, u)) * 0.012, -math.sin(lerp(-PI / 2 + 0.52, 1.5 * PI - 0.52, u)) * 0.012, 0)), 30, 6, lin, bone='chest', su=0.9, sv=0.14, solid=0.006, flip=True)
tube([col_(i / 24, 1) + Vector((0, 0, 0.002)) for i in range(25)], 0.0075, gld, n=7, steps=40, bone='chest')
for k_, (dx, zz, sc) in enumerate(((0.0, 0.930, 1.0), (0.026, 0.885, 0.85), (-0.020, 0.845, 0.75))):
    ball((dx, -0.158 - 0.006 * k_, zz), (0.062 * sc, 0.030, 0.040), tc, n=16, m=10, bone='chest', team=1, fn=lambda d: 1 + 0.12 * math.sin(math.atan2(d.z, d.x) * 6))
ball((0.0, -0.192, 0.925), (0.017, 0.010, 0.021), bon, n=12, m=8, bone='chest'); band((0, 0, 0), (0.017, 0.021), 0.006, 0.005, gld, bone='chest', n=16, M=Matrix.Translation((0, -0.190, 0.925)) @ Matrix.Rotation(PI / 2, 4, 'X'))
band((0, 0, 0.578), (0.182, 0.150), 0.036, 0.012, blkl, bone='hips', n=30, pw=2.3)
# coat skirts, split behind, the hem burnt to threads
ch = [('tL', math.radians(35), 3), ('tR', math.radians(145), 3)]
A = (0.605, 0.110, (0.190, 0.158), (0.330, 0.330))
for m_, o, rg in ((blk, 0.0, 0.16), (lin, -0.012, 0.10)):
    for a0, a1 in ((-52, 87), (93, 232)):
        skirt(m_, A[0], A[1] + (0.022 if o else 0), (A[2][0] + o, A[2][1] + o), (A[3][0] + o, A[3][1] + o), arc=(math.radians(a0), math.radians(a1)), chains=ch, nu=30, nv=12, wav=0.020, waves=7, seed=6, solid=0.009, ragged=rg)
for i in range(26):  # threads
    a = math.radians(lerp(-48, 228, (i + rn.random() * 0.6) / 26))
    if abs(math.degrees(a) - 90) < 5: continue
    c, s_ = math.cos(a), math.sin(a); l = rn.uniform(0.05, 0.10); cw = chain_w('tL' if a < PI / 2 else 'tR', 3, 'hips')
    tube([(c * 0.318, s_ * 0.318, 0.165), (c * 0.334, s_ * 0.334, 0.125), (c * 0.345 + rn.uniform(-0.02, 0.02), s_ * 0.345 + rn.uniform(-0.02, 0.02), 0.150 - l)], lambda t: 0.0065 * (1 - 0.7 * t), blk, n=5, steps=6, bone=cw)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# three cards that hang in the air behind him
cbx, ctx = [], {}
for i, (x, y, z, r) in enumerate(((0.36, 0.33, 1.02, -0.42), (0.02, 0.47, 0.90, 0.10), (-0.34, 0.34, 1.05, 0.40))):
    b_, t_ = path_bones('card%d' % i, [(x * 0.7, 0.18, 0.86), (x, y, z)], 1, 'chest'); cbx += b_; ctx.update(t_)
    card(Matrix.Translation((x, y, z)) @ Matrix.Rotation(-x * 0.9, 4, 'Z') @ Matrix.Rotation(0.18, 4, 'X') @ Matrix.Rotation(r, 4, 'Y'), 'sp_card%d_0' % i, i, w=0.170, h=0.245)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, blk, r=(0.062, 0.054, 0.048))
    sleeve(s, blk, [(0.0, 0.082), (0.07, 0.076), (0.15, 0.066), (0.24, 0.064), (0.285, 0.070)], n=20)
    loft([dict(p=(0, 0, -0.232), r=0.050), dict(p=(0, 0, -0.234), r=0.077), dict(p=(0, 0, -0.284), r=0.082), dict(p=(0, 0, -0.288), r=0.064)], stn, n=20, bone='fore' + L, M=armM(s), flip=s < 0)
    band((0, 0, -0.232), (0.075, 0.075), 0.010, 0.006, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=20)
    loft([dict(p=(0, 0, -0.270), r=0.045), dict(p=(0, 0, -0.275), r=0.068), dict(p=(0, 0, -0.318), r=0.070), dict(p=(0, 0, -0.322), r=0.050)], wht, n=18, bone='fore' + L, M=armM(s), flip=s < 0)
    ball((0.072, 0, -0.300), (0.008, 0.012, 0.012), gld, n=10, m=7, bone='fore' + L, M=armM(s), flip=s < 0)
    fist(s, blkl, size=1.05)
    leg(s, blk, r=(0.092, 0.074, 0.062))
    boot(s, blkl, sol, h=0.115, w=0.070, lg=0.146, toe=1.0)
    x = HIP.x * s
    loft([dict(p=(x, 0.004, 0.196), r=(0.060, 0.064)), dict(p=(x, 0.004, 0.198), r=(0.074, 0.078)), dict(p=(x, 0.000, 0.140), r=(0.073, 0.080)), dict(p=(x, -0.018, 0.092), r=(0.080, 0.104)), dict(p=(x, -0.020, 0.074), r=(0.082, 0.108)), dict(p=(x, -0.020, 0.072), r=(0.070, 0.094))], wht, n=20, bone=leg_w(L))
    for i in range(3): ball((x + 0.078 * s, -0.012 - 0.004 * i, 0.176 - 0.034 * i), 0.0085, blkl, n=8, m=6, bone=leg_w(L))
# a fan of cards in his right hand, one between the fingers of the left
W = weap(-1, k=1.0)
for i in range(4):
    r = lerp(-0.62, 0.62, i / 3); card(W @ Matrix.Rotation(0.95, 4, 'X') @ Matrix.Translation((0, 0.020 * i - 0.030, 0)) @ Matrix.Rotation(r, 4, 'Y') @ Matrix.Translation((0, 0, 0.175)), 'weapR', [0, 2, 1, 3][i], w=0.140, h=0.205)
card(weap(1, k=1.0) @ Matrix.Rotation(0.95, 4, 'X') @ Matrix.Rotation(0.25, 4, 'Y') @ Matrix.Translation((0, 0, 0.150)), 'weapL', 2, w=0.140, h=0.205)
done('euan', [weap_bone(1), weap_bone(-1)] + cb + cbx, {**tp, **ctx})
