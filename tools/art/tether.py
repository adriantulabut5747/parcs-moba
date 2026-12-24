from wear import *
# Tether, the Climber: a navy hood over a plated mask with eight amber eyes, two spools of silk on his back, a lamp on a stalk and a pick in each hand.
reset()
def _tech(name, a, b, wc):  # ripstop: a small raised grid, seams worn pale
    def f(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 8, 5); f2 = g.noise(W, 90, 3)
        u = g.m2('ABSOLUTE', g.minus(g.m2('FRACT', g.mul(s[0], 34)), 0.5)); v = g.m2('ABSOLUTE', g.minus(g.m2('FRACT', g.mul(s[1], 34)), 0.5)); k = g.rng(g.m2('MAXIMUM', u, v), 0.41, 0.48)
        c = g.mix(g.rng(n, 0.3, 0.7), a, b); c = g.mix(g.mul(k, 0.30), c, wc)
        return dict(col=c, rgh=g.rng(n, 0.3, 0.7, 0.48, 0.66), h=g.plus(g.mul(k, 0.5), g.plus(g.mul(f2, 0.25), g.mul(g.noise(W, 14, 4), 1.4))), hs=0.0035)
    return surface(name, f, ao=0.85, wear=0.5, wearcol=wc)
nvy = _tech('navy', '#2c3f80', '#1a2554', '#8593cc'); nvd = _tech('navyd', '#1b2650', '#0f1633', '#5b6aa6'); rus = _tech('rust', '#b8492f', '#772417', '#eaa07c')
msk = metal('mask', '#5d6888', rgh=0.38, wearcol='#dfe6f8', grime=0.8, dent=0.4); mkd = metal('maskd', '#2a3048', rgh=0.44, wearcol='#8d98bc', grime=0.8)
bra = gold('#c99a3e') if False else metal('brass', '#c9963a', rgh=0.24, wearcol='#ffe6ac', grime=0.7); stl = metal('steel', '#c3cad4', rgh=0.22, grime=0.7, wearcol='#ffffff')
slk = rope_mat('silk', '#f4eedd', '#b9ad92'); rop = rope_mat('rope', '#d9b878', '#7c5a2c'); wrp = cloth('wrap', '#c9cdd8', '#8b90a2', weave=260, wear=0.2, folds=1.4)
tc = cloth('tc', '#d4d4d4', '#7c7c7c', weave=180, wear=0.35, rgh=0.55); blk = leather('blk', '#1d1c22', rgh=0.42, wearcol='#80798a'); brn = leather('brn', '#6a4026', wearcol='#c8935e'); tan = leather('tan', '#b98a5a', wearcol='#ecc898')
sol = plain('sole', '#26201c', rgh=0.8); rub = plain('rub', '#15151a', rgh=0.6); chk = plain('chalk', '#f4f2ec', rgh=0.95)
amb = plain('amber', '#ff8c1c', rgh=0.08, emi=0.62, ao=0, bump=0, top=0); ambd = plain('amberd', '#7a3c08', rgh=0.15, ao=0, bump=0, top=0); wht = plain('glint', '#fffaf0', rgh=0.05, emi=1.0, ao=0, bump=0, top=0)
R = HEAD_R
def sf(x, z, d): return Vector((x, -R[1] * math.sqrt(max(0.03, 1 - (x / R[0]) ** 2 - ((z - HEAD_C.z) / R[2]) ** 2)) - d, z))
def nrm(x, z): return Vector((x / R[0] ** 2, (sf(x, z, 0).y) / R[1] ** 2, (z - HEAD_C.z) / R[2] ** 2)).normalized()
# the mask: brow plate, two cheek plates that meet at a keel, a chin guard with breathing slots
ball(HEAD_C, (0.392, 0.372, 0.372), mkd, n=36, m=24, bone='head')
def panel(edge, mat, lift, th=0.018, nu=14, nv=10):
    def f(u, v): x, z = edge(u, v); k = math.sin(clamp(u, .0, 1.) * PI) ** 0.5 * math.sin(clamp(v, .0, 1.) * PI) ** 0.5; return sf(x, z, lift + 0.010 * k)
    sheet(f, nu, nv, mat, bone='head', su=0.35, sv=0.25, solid=th, flip=False)
for s in (1, -1):
    sg = s
    def brow(u, v, s=s): return (lerp(0.012, 0.330, u) * s, lerp(1.640 - 0.055 * u, 1.425 + 0.045 * u - 0.02 * math.sin(u * PI), v))
    def cheek(u, v, s=s): return (lerp(0.010 + 0.02 * v, 0.345 - 0.10 * v * v, u) * s, lerp(1.412 + 0.045 * u - 0.02 * math.sin(u * PI), 1.120 + 0.075 * u, v))
    for e_, m_ in ((brow, msk), (cheek, msk)):
        def f(u, v, e_=e_, s=s): x, z = e_(u if s > 0 else 1 - u, v); k = (math.sin(clamp(u) * PI) * math.sin(clamp(v) * PI)) ** 0.35; return sf(x, z, 0.006 + 0.016 * k)
        sheet(f, 16, 12, m_, bone='head', su=0.35, sv=0.25, solid=0.014, flip=True)
    for (x, z) in ((0.045, 1.600), (0.300, 1.470), (0.055, 1.165), (0.275, 1.215)): ball(sf(x * s, z, 0.024), 0.0095, bra, n=10, m=7, bone='head')
tube([sf(0, z, 0.020 - 0.004 * math.cos((z - 1.38) * 14)) for z in (1.66, 1.58, 1.50, 1.42, 1.34, 1.26, 1.18, 1.10)], (0.016, 0.014), rus, n=8, steps=26, bone='head', up=(0, -1, 0), pw=3)
chin = lambda u, v: sf(lerp(-0.165, 0.165, u) * (1 - 0.25 * v), lerp(1.150, 1.030, v), 0.018 + 0.026 * (math.sin(u * PI) * math.sin(clamp(v * 0.8 + 0.1) * PI)))
sheet(chin, 16, 8, msk, bone='head', su=0.34, sv=0.14, solid=0.016, flip=True)
for i in range(5): x = (i - 2) * 0.042; tube([sf(x, 1.118, 0.044), sf(x * 0.94, 1.070, 0.052)], 0.0085, rub, n=7, steps=4, bone='head', up=(0, -1, 0))
# eight eyes: two that look at you, six that watch everything else
def lens(x, z, r, bone, big=False):
    n = nrm(x, z); p = sf(x, z, 0.0) + n * (0.024 if big else 0.022); q = n.to_track_quat('-Y', 'Z').to_matrix().to_4x4(); M = Matrix.Translation(p) @ q
    lathe([(r * 1.32, -0.010), (r * 1.32, 0.008), (r * 1.18, 0.018), (r * 1.02, 0.014), (r * 0.98, 0.004)], bra if big else mkd, n=26 if big else 16, bone='head', M=M @ Matrix.Rotation(PI / 2, 4, 'X'))
    ball((0, 0.0, 0), (r, r * 0.55, r * (1.0)), ambd, n=22, m=14, bone=bone, M=M); ball((0, -r * 0.20, 0), (r * 0.86, r * 0.52, r * 0.86), amb, n=24, m=16, bone=bone, M=M)
    if big: ball((0, -r * 0.44, 0), (r * 0.42, r * 0.33, r * 0.56), rub, n=16, m=12, bone=bone, M=M); ball((-r * 0.16, -r * 0.735, r * 0.26), (r * 0.15, r * 0.06, r * 0.17), wht, n=10, m=7, bone=bone, M=M)
    else: ball((-r * 0.26, -r * 0.60, r * 0.30), (r * 0.22, r * 0.12, r * 0.22), wht, n=8, m=6, bone=bone, M=M)
for s in (1, -1):
    b = 'eyeL' if s > 0 else 'eyeR'
    lens(0.135 * s, 1.305, 0.066, b, big=True)
    lens(0.092 * s, 1.440, 0.034, b); lens(0.212 * s, 1.428, 0.026, b); lens(0.268 * s, 1.335, 0.020, b)
# the hood
HE = lambda a: lerp(0.90, 0.350, smooth((-math.sin(a) - 0.22) / 0.60))
def hk(d, v, a):  # how far the cloth stands off the skull: a drawn hem, a soft point at the back, folds that bunch at the nape
    bk = max(0, d.y); lo = smooth((v - 0.55) / 0.4)
    k = 1.0 + 0.028 * smooth((v - 0.84) / 0.12) + 0.135 * math.exp(-((d.y - 0.62) / 0.34) ** 2 - ((d.z - 0.72) / 0.30) ** 2 - (d.x / 0.34) ** 2)
    k += lo * bk * (0.040 * math.sin(d.z * 24 + 1.6 * math.sin(d.x * 5)) + 0.022 * math.sin(d.z * 41 + d.x * 9))
    k += 0.016 * math.sin(abs(d.x) * 11 + d.z * 7) * smooth(abs(d.x) * 2 - 0.5) * (1 - 0.6 * lo) + 0.010 * math.sin(d.z * 15 - d.y * 8)
    return k
cap(nvy, grow=1.075, edge=HE, nu=84, nv=34, th=0.030, fn=lambda d, u, v: hk(d, v, u * TAU))
def hd(a, v, g=0.0):
    th = HE(a) * v * PI; d = Vector((math.sin(th) * math.cos(a), math.sin(th) * math.sin(a), math.cos(th))); k = 1.075 * hk(d, v, a) + g
    return HEAD_C + Vector((d.x * R[0] * k, d.y * R[1] * k, d.z * R[2] * k))
tube([hd(TAU * i / 96 - PI / 2, 1.0, 0.035) for i in range(97)], 0.0185, rus, n=9, steps=150, bone='head', cap=(0, 0), up=(0, 0, 1))
tube([hd(TAU * i / 96 - PI / 2, 0.90, 0.076) for i in range(97)], 0.0048, nvd, n=6, steps=150, bone='head', cap=(0, 0), up=(0, 0, 1))
tube([hd(PI / 2, lerp(0.0, 0.97, i / 24), 0.080) for i in range(25)], (0.0150, 0.0070), rus, n=7, steps=44, bone='head', up=(1, 0, 0)); tube([hd(-PI / 2, lerp(0.0, 0.94, i / 12), 0.080) for i in range(13)], (0.0150, 0.0070), rus, n=7, steps=20, bone='head', up=(1, 0, 0))
for s in (1, -1):  # drawstring, brass eyelets, steel ends
    p = hd(-PI / 2 + s * 0.96, 0.93, 0.095); ball(p, 0.0135, bra, n=12, m=8, bone='head')
    dsb, dst = path_bones('ds%s' % ('L' if s > 0 else 'R'), [p, p + Vector((0.012 * s, -0.030, -0.075)), p + Vector((0.0, -0.022, -0.185))], 2, 'head'); globals().setdefault('LB', []).extend(dsb); globals().setdefault('LT', {}).update(dst)
    dc = chain_w('ds%s' % ('L' if s > 0 else 'R'), 2, 'head'); tube([p, p + Vector((0.012 * s, -0.030, -0.075)), p + Vector((0.0, -0.022, -0.185))], 0.0070, slk, n=7, steps=14, bone=dc, up=(1, 0, 0)); tube([p + Vector((0.0, -0.022, -0.175)), p + Vector((0.0, -0.020, -0.215))], 0.0110, stl, n=9, steps=4, bone=lambda v, t, dc=dc: dc(v, 1.0), up=(1, 0, 0))
def hb(i, dz=0.0, n=64):  # the lamp's strap follows the hood
    a = TAU * i / n; lo_, hi_ = 0.0, 1.0; zt = 1.608 + 0.035 * math.sin(a) + dz
    for _ in range(22):
        m_ = (lo_ + hi_) / 2
        if hd(a, m_ * 0.35 / HE(a) if False else m_).z > zt: lo_ = m_
        else: hi_ = m_
    return hd(a, (lo_ + hi_) / 2, 0.088)
HB = [hb(i) for i in range(65)]; tube(HB, (0.0068, 0.022), blk, n=8, steps=100, bone='head', cap=(0, 0), up=(0, 0, 1), pw=4)
LP = hb(64 - 9) if False else HB[-10 if False else 55]
# the lamp on a stalk, from the headband
tube([LP, LP + Vector((0.070, -0.040, 0.095)), LP + Vector((0.050, -0.150, 0.180)), LP + Vector((-0.045, -0.235, 0.165))], 0.0125, blk, n=8, steps=22, bone='head', fn=lambda a, t: 1 + 0.14 * math.sin(t * TAU * 22))
LM = Matrix.Translation(LP + Vector((-0.060, -0.252, 0.152))) @ Matrix.Rotation(0.35, 4, 'Z') @ Matrix.Rotation(PI / 2 + 0.55, 4, 'X')
lathe([(0.0, -0.060), (0.022, -0.056), (0.030, -0.038), (0.044, -0.010), (0.052, 0.022), (0.056, 0.030), (0.050, 0.034), (0.044, 0.022), (0.0, 0.012)], bra, n=22, bone='head', M=LM); ball((0, 0, 0.022), (0.043, 0.043, 0.018), plain('lamp', '#ffd890', rgh=0.1, emi=1.0, ao=0, bump=0, top=0), n=18, m=10, bone='head', M=LM)
ball(LP, 0.030, bra, n=14, m=10, bone='head')
scarf(wrp, z=0.965, r=(0.150, 0.146), fat=0.058, turns=3)
sb, st = path_bones('wrp', [(0.055, 0.150, 0.955), (0.090, 0.275, 0.890), (0.115, 0.335, 0.720), (0.090, 0.350, 0.560)], 3, 'chest'); strip([(0.055, 0.140, 0.955), (0.090, 0.275, 0.890), (0.115, 0.335, 0.720), (0.090, 0.350, 0.560)], 0.075, 0.014, wrp, chain_w('wrp', 3, 'chest'), n=18, up=(0, 1, 0), ragged=1)
# suit
torso(nvy, w=0.182, d=0.140, waist=0.80)
for s in (1, -1):
    def side(u, v, s=s): a = lerp(-0.62, 0.70, u); z = lerp(0.905, 0.585, v); w = lerp(0.176, 0.168, v) * (1 - 0.06 * math.sin(v * PI)) + 0.012; return Vector((math.cos(a) * w * s, math.sin(a) * (w * 0.80), z))
    sheet(side, 8, 12, rus, bone=lambda v, a, b: torso_w(v), su=0.22, sv=0.32, solid=0.010, flip=s < 0)
def onT(x, z, g=0.0):  # a point on the suit's front
    return Vector((x, -math.sqrt(max(0.02, 1 - (x / 0.196) ** 2)) * 0.150 - g, z))
def onB(x, z, g=0.0): p = onT(x, z, g); return Vector((p.x, -p.y, z))
for s in (1, -1):  # harness: a Y to a ring
    strap([onT(0.012 * s, 0.800, 0.006), onT(0.075 * s, 0.860, 0.010), onT(0.135 * s, 0.925, 0.004), Vector((0.135 * s, 0.0, 0.985)), onB(0.115 * s, 0.920, 0.004), onB(0.06 * s, 0.80, 0.004)], 0.040, 0.013, brn, torso_w, n=30) if False else tube([onT(0.012 * s, 0.800, 0.008), onT(0.075 * s, 0.862, 0.014), onT(0.128 * s, 0.925, 0.012), Vector((0.140 * s, 0.0, 0.978)), onB(0.120 * s, 0.920, 0.010), onB(0.06 * s, 0.80, 0.008)], (0.021, 0.0085), brn, n=8, steps=34, bone=torso_w, up=(0, 0, 1) if False else (s, 0, 0.2), pw=4)
    ball(onT(0.088 * s, 0.882, 0.026), (0.015, 0.008, 0.015), bra, n=10, m=7, bone=torso_w)
tube([onT(0, 0.785, 0.008), onT(0, 0.70, 0.010), onT(0, 0.610, 0.008)], (0.021, 0.0085), brn, n=8, steps=14, bone=torso_w, up=(1, 0, 0), pw=4)
tube([onT(math.cos(TAU * i / 20) * 0.034, 0.795 + math.sin(TAU * i / 20) * 0.034, 0.022) for i in range(21)], 0.0095, bra, n=8, steps=30, bone=torso_w, cap=(0, 0), up=(0, -1, 0))
# coil of rope across the chest, over his left shoulder
for i in range(4):
    o = i * 0.021; tube([Vector((0.165, -0.010, 0.968 + o * 0.35)), onT(0.120, 0.905 - o * 0.4, 0.036 + 0.010 * (i % 2)), onT(0.0, 0.775 - o * 0.9, 0.040 + 0.008 * ((i + 1) % 2)), onT(-0.135, 0.655 - o * 0.9, 0.032), Vector((-0.212, 0.012, 0.625 - o)), onB(-0.10, 0.700 - o, 0.040), onB(0.06, 0.860 - o * 0.4, 0.050), Vector((0.165, 0.030, 0.968 + o * 0.35))], 0.0125, rop, n=7, steps=60, bone=torso_w, cap=(0, 0), up=(0, 0, 1))
tube([onT(-0.02 + math.cos(TAU * i / 14) * 0.012, 0.752 + 0.05 * math.sin(TAU * i / 14), 0.066) for i in range(15)], 0.010, rop, n=6, steps=20, bone=torso_w, cap=(0, 0), up=(1, 0, 0))
# belt in his side's colour, carabiners, chalk bag, brass winch
band((0, 0, 0.560), (0.190, 0.158), 0.056, 0.020, tc, bone='hips', n=36, pw=2.3, team=1); band((0, 0, 0.560), (0.192, 0.160), 0.012, 0.023, blk, bone='hips', n=36, pw=2.3)
buckle(Matrix.Translation((0, -0.182, 0.560)), 0.070, 0.060, bra, 'hips', 0.012)
def carab(M, k=1.0, mat=stl): tube([((0.020 * math.copysign(abs(math.cos(q)) ** 0.7, math.cos(q))) * k, 0, (0.036 * math.sin(q) - 0.036) * k) for q in [TAU * i / 18 for i in range(19)]], 0.0062 * k, mat, n=7, steps=30, bone='hips', M=M, cap=(0, 0), up=(0, 1, 0))
for x, y, r_, m_ in ((0.110, -0.160, 0.5, stl), (0.150, -0.130, 0.8, bra), (-0.115, -0.158, -0.5, stl)): carab(Matrix.Translation((x, y, 0.542)) @ Matrix.Rotation(r_, 4, 'Z') @ Matrix.Rotation(0.12, 4, 'Y'), 1.35, m_)
CM = Matrix.Translation((0.165, 0.085, 0.520)) @ Matrix.Rotation(-0.9, 4, 'Z')
lathe([(0.0, -0.085), (0.036, -0.082), (0.052, -0.060), (0.056, -0.020), (0.050, 0.020), (0.054, 0.030), (0.046, 0.030), (0.040, 0.012), (0.0, 0.008)], wrp, n=20, bone='hips', M=CM); lathe([(0.0, 0.016), (0.030, 0.014), (0.042, 0.010), (0.0, 0.0)], chk, n=16, bone='hips', M=CM); band((0, 0, 0.020), (0.054, 0.054), 0.014, 0.006, rus, bone='hips', n=20, M=CM)
WM = Matrix.Translation((-0.205, 0.0, 0.545)) @ Matrix.Rotation(PI / 2, 4, 'Y')
lathe([(0.0, -0.040), (0.058, -0.040), (0.062, -0.030), (0.040, -0.024), (0.040, 0.014), (0.062, 0.020), (0.058, 0.030), (0.0, 0.030)], bra, n=26, bone='hips', M=WM)
for i in range(4): tube([(math.cos(TAU * k / 20) * 0.045, math.sin(TAU * k / 20) * 0.045, -0.018 + i * 0.0095) for k in range(21)], 0.0055, slk, n=6, steps=28, bone='hips', M=WM, cap=(0, 0), up=(0, 0, 1))
tube([(0, 0, -0.040), (0, 0, -0.058), (0.030, 0, -0.060), (0.046, 0, -0.060), (0.046, 0, -0.082)], 0.0075, stl, n=7, steps=16, bone='hips', M=WM, up=(0, 1, 0))
# the pack: a hard shell, two spools of silk standing on it, a bundle of folded climbing legs
box((0, 0.225, 0.790), (0.250, 0.115, 0.270), nvd, 'chest', bevel=0.040, seg=3); box((0, 0.290, 0.745), (0.180, 0.030, 0.130), rus, 'chest', bevel=0.012, seg=2)
for s in (1, -1):
    q = Matrix.Translation((0.078 * s, 0.262, 0.955)) @ Matrix.Rotation(PI / 2, 4, 'Y')
    lathe([(0.0, -0.062), (0.074, -0.062), (0.082, -0.054), (0.074, -0.046), (0.028, -0.044), (0.028, 0.044), (0.074, 0.046), (0.082, 0.054), (0.074, 0.062), (0.0, 0.062)], bra, n=30, bone='chest', M=q)
    for i in range(7): tube([(math.cos(TAU * k / 26) * (0.060 + 0.003 * (i % 2)), math.sin(TAU * k / 26) * (0.060 + 0.003 * (i % 2)), -0.036 + i * 0.012) for k in range(27)], 0.0078, slk, n=6, steps=36, bone='chest', M=q, cap=(0, 0), up=(0, 0, 1))
    ball((0, 0, 0.066 * s), 0.018, stl, n=12, m=8, bone='chest', M=q)
    # folded plated limbs: hip, knee up behind the shoulder, claw down
    lb, lt = path_bones('leg%s' % ('L' if s > 0 else 'R'), [(0.115 * s, 0.270, 0.840), (0.330 * s, 0.400, 1.010), (0.470 * s, 0.330, 0.720)], 2, 'chest'); (globals().setdefault('LB', [])).extend(lb); globals().setdefault('LT', {}).update(lt)
    c_ = chain_w('leg%s' % ('L' if s > 0 else 'R'), 2, 'chest', hold=0.05)
    a, b_, d_ = Vector((0.115 * s, 0.270, 0.840)), Vector((0.330 * s, 0.410, 1.030)), Vector((0.480 * s, 0.330, 0.690))
    tube([a, a.lerp(b_, 0.5) + Vector((0, 0.012, 0.012)), b_], lambda t: 0.021 + 0.012 * math.sin(clamp(t * 1.1) * PI), msk, n=9, steps=16, bone=lambda v, t, c_=c_: c_(v, t * 0.5), pw=3)
    tube([b_, b_.lerp(d_, 0.45) + Vector((0.028 * s, 0.01, 0.02)), d_], lambda t: 0.030 * (1 - t) ** 0.7 + 0.004, msk, n=9, steps=20, bone=lambda v, t, c_=c_: c_(v, 0.5 + t * 0.5), pw=3)
    ball(b_, 0.034, rus, n=14, m=10, bone=lambda v, i=0, c_=c_: c_(v, 0.5)); ball(b_ + Vector((0.026 * s, -0.012, 0)), 0.014, bra, n=10, m=7, bone=lambda v, i=0, c_=c_: c_(v, 0.5)); ball(a, 0.034, bra, n=14, m=10, bone='chest')
    L = 'L' if s > 0 else 'R'
    arm(s, nvy, r=(0.070, 0.062, 0.054))
    def sh(u, v, s=s): a_ = u * TAU; r_ = 0.088 - 0.006 * v; return armM(s) @ Vector((math.cos(a_) * r_, math.sin(a_) * r_, lerp(0.050, -0.075, v)))
    pauldron(s, rus, n=2, r=0.098, trim=bra)
    for i in range(6): band((0, 0, -0.262 - 0.0125 * i), (0.0595, 0.0595), 0.0135, 0.006, wrp, bone='fore' + L, M=armM(s) @ Matrix.Translation((0, 0, 0)) @ Matrix.Rotation(0.06 * (1 if i % 2 else -1), 4, 'X'), flip=s < 0, n=18)
    G = armM(s) @ Matrix.Rotation(PI, 4, 'Z')  # launcher on the outside of the wrist
    box((0.0, 0.070, -0.225), (0.056, 0.036, 0.105), stl, 'fore' + L, bevel=0.012, seg=2, M=G, puff=0) if False else box((0.0, 0.074, -0.230), (0.058, 0.038, 0.110), stl, 'fore' + L, bevel=0.012, seg=2, M=G)
    tube([(0, 0.082, -0.285), (0, 0.082, -0.318)], 0.016, bra, n=12, steps=4, bone='fore' + L, M=G); tube([(0, 0.082, -0.312), (0, 0.082, -0.335)], lambda t: 0.012 * (1 - t) + 0.002, stl, n=8, steps=5, bone='fore' + L, M=G)
    for z in (-0.195, -0.262): band((0, 0, z), (0.066, 0.066), 0.016, 0.007, blk, bone='fore' + L, M=armM(s), flip=s < 0, n=18)
    fist(s, blk, size=1.05)
    leg(s, nvy, r=(0.092, 0.076, 0.066)); x = HIP.x * s
    def pan(u, v, s=s, x=x): a_ = lerp(-0.85, 0.85, u); r_ = lerp(0.100, 0.080, v); return Vector((x + math.cos(a_) * r_ * s, math.sin(a_) * r_, lerp(0.460, 0.150, v)))
    sheet(pan, 7, 10, rus, bone=lambda v, a, b, f=leg_w(L): f(v, 0), su=0.16, sv=0.3, solid=0.009, flip=s < 0)
    ball((x, -0.082, 0.262), (0.058, 0.030, 0.062), rus, n=18, m=12, bone=leg_w(L)); ball((x, -0.106, 0.262), (0.034, 0.014, 0.038), msk, n=14, m=9, bone=leg_w(L))
    for z in (0.300, 0.222): band((x, 0, z), (0.083, 0.085), 0.016, 0.008, blk, bone=leg_w(L), n=22)
    for z, r_ in ((0.435, 0.104),): band((x, 0, z), (r_, r_), 0.030, 0.010, brn, bone=leg_w(L), n=24)
    boot(s, blk, sol, h=0.128, w=0.076, lg=0.150, lace=rop, cuff=rus)
    # toe spikes
    for dx in (-0.024, 0.024): tube([(x + dx, -0.128, 0.026), (x + dx, -0.168, 0.018), (x + dx, -0.190, 0.004)], lambda t: 0.010 * (1 - 0.75 * t), stl, n=7, steps=6, bone='foot' + L)
# the picks
def pick(M, bone):
    tube([(0, 0, -0.115), (0, 0.004, 0.10), (0, -0.004, 0.30), (0, -0.018, 0.430)], (0.0155, 0.0205), msk, n=10, steps=22, bone=bone, M=M, up=(1, 0, 0), pw=3)
    for i in range(8): band((0, 0.0, -0.080 + i * 0.022), (0.020, 0.025), 0.018, 0.005, rub if i % 2 else rus, bone=bone, n=14, M=M)
    lathe([(0.0, -0.140), (0.014, -0.140), (0.028, -0.126), (0.028, -0.112), (0.018, -0.104), (0.0, -0.104)], bra, n=16, bone=bone, M=M)
    H = M @ Matrix.Translation((0, -0.018, 0.440)); box((0, 0, 0), (0.040, 0.075, 0.056), bra, bone, bevel=0.012, seg=2, M=H)
    pts = [(0, -0.02, 0.006), (0, -0.12, 0.020), (0, -0.21, -0.010), (0, -0.280, -0.075)]; tube(pts, lambda t: (0.0110 * (1 - 0.55 * t), 0.034 * (1 - t) ** 0.8 + 0.004), stl, n=10, steps=22, bone=bone, M=H, up=(1, 0, 0), pw=1.4)
    for i in range(4): t = 0.45 + i * 0.12; p = bez([Vector(q) for q in pts], 41)[int(t * 40)]; tube([p + Vector((0, 0.004, -0.018)), p + Vector((0, 0.010, -0.040))], lambda k: 0.0075 * (1 - k) + 0.0015, stl, n=6, steps=4, bone=bone, M=H)
    box((0, 0.062, 0.002), (0.030, 0.060, 0.046), stl, bone, bevel=0.008, seg=2, M=H); box((0, 0.098, 0.002), (0.044, 0.022, 0.060), stl, bone, bevel=0.007, seg=2, M=H)
    tube([(math.cos(TAU * i / 14) * 0.022, 0.0, -0.162 + math.sin(TAU * i / 14) * 0.022) for i in range(15)], 0.0055, bra, n=6, steps=22, bone=bone, M=M, cap=(0, 0), up=(0, 1, 0))
pick(weap(1, k=1.32), 'weapL'); pick(weap(-1, k=1.32), 'weapR')
done('tether', [weap_bone(1), weap_bone(-1)] + sb + LB, {**st, **LT})
