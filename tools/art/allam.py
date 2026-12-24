from wear import *
# Allam, the Sprinter: flame hair raked back, a racing lens on the brow, a yellow and blue race top, and a lightning coil on his back that feeds two big gauntlets.
reset()
skn = skin('skin', '#eab48c', '#d9775a')
def _fl(g, P, W):
    y = g.n('SeparateXYZ', _0=P).outputs[1]
    s = g.noise(g.map(P, (230, 5, 1)), 1, 3, 0.6, 0.15); s2 = g.noise(g.map(P, (46, 3, 1)), 1, 3, 0.55, 0.3)
    t = g.plus(g.mul(y, 1.75), g.mul(g.minus(s2, 0.5), 0.42))
    c = g.ramp(t, [(0.0, '#7a1408'), (0.22, '#c42a0c'), (0.50, '#ee6a12'), (0.74, '#ffa41e'), (0.95, '#ffd650')])
    c = g.mix(g.rng(s, 0.62, 0.30, 0.0, 0.5), c, '#8a1a08')
    return dict(col=c, rgh=g.rng(s, 0.3, 0.7, 0.26, 0.5), h=g.plus(g.mul(s, 0.8), g.mul(s2, 1.4)), hs=0.0035)
har = surface('hair', _fl, ao=0.7, top=0.2)
har2 = hair('hair2', '#6e1206', '#c8340e', strands=280, sheen=0.3, rgh=0.36)
yel = cloth('yel', '#f2b41c', '#a86a08', weave=380, wear=0.25, folds=0.7, rgh=0.6)
blu = cloth('blu', '#1f4f9e', '#0d2550', weave=380, wear=0.25, folds=0.7, rgh=0.6)
nav = cloth('nav', '#1b2338', '#0b1020', weave=420, wear=0.25, folds=0.6, rgh=0.55)
red = leather('red', '#c22a1c', rgh=0.32, wearcol='#f09070')
wht = leather('wht', '#ece6d6', rgh=0.42, wearcol='#ffffff')
tc = cloth('tc', '#c9c9c9', '#7a7a7a', wear=0.25, weave=300)
gld = gold(); cop = metal('cop', '#c8763c', rgh=0.28, grime=0.4)
gun = metal('gun', '#39424f', rgh=0.36, wearcol='#c9d4e4'); pal = leather('pal', '#c9bfa6', rgh=0.5, wearcol='#fff4dc')
lnl = lea = leather('lea', '#2b2a30', rgh=0.45, wearcol='#8b8894')
arc_ = plain('arc', '#ffc926', rgh=0.25, emi=0.8, ao=0, bump=0, top=0); arb = plain('arb', '#3fb4ff', rgh=0.25, emi=0.75, ao=0, bump=0, top=0)
lens = lensmat('lens', '#a83208', '#ffd23a', emi=0.35, r=0.16, c=(0, -0.38, 1.56))
head(skn); eyes(z=1.305); neck(skn)
# close sides, then the flame: rows of blades thrown back off the brow
cap(har2, grow=1.045, edge=lambda a: lerp(0.60, 0.74, smooth(math.sin(a) * 1.3)) if math.sin(a) > -0.15 else lerp(0.60, 0.25, smooth((-math.sin(a) - 0.15) / 0.5)), nv=15, th=0.022, fn=lambda d, u, v: 1 + 0.016 * math.sin(u * TAU * 21))
rn = random.Random(11); hb, ht = [], {}
for nm, x0 in (('hA', 0.0), ('hB', 0.16), ('hC', -0.16)):
    pp = [(x0, 0.10, 1.72), (x0 * 1.4, 0.40, 1.84), (x0 * 1.6, 0.74, 1.93)]
    a, b = path_bones(nm, pp, 2, 'head'); hb += a; ht.update(b)
# (angle from the crown toward the brow, count, how far round each side, length, width, lift)
rows = ((38, 5, 46, 0.62, 0.165, 0.34), (16, 6, 60, 0.66, 0.165, 0.36), (-8, 6, 66, 0.60, 0.16, 0.27), (-30, 7, 72, 0.50, 0.165, -0.10), (-50, 7, 74, 0.44, 0.17, -0.55), (-70, 7, 72, 0.36, 0.165, -1.3), (-90, 7, 66, 0.27, 0.15, -2.6))
for r, (el, n, side, L, w, lift) in enumerate(rows):
    for i in range(n):
        q = (i / (n - 1) - 0.5) * 2; ph = math.radians(side * q); e = math.radians(el)
        d = Vector((math.sin(ph), -math.sin(e) * math.cos(ph), math.cos(e) * math.cos(ph)))
        p = HEAD_C + Vector((d.x * HEAD_R[0], d.y * HEAD_R[1], d.z * HEAD_R[2])) * 1.0
        l = L * rn.uniform(0.88, 1.14) * (1 - 0.34 * abs(q) ** 1.5)
        bk = Vector((d.x * 0.42 + rn.uniform(-0.05, 0.05), 1.0, lift * (1 - 0.75 * abs(q)))).normalized()
        nm = 'hA' if abs(q) < 0.4 else 'hB' if q > 0 else 'hC'
        P = [p - d * 0.03, p + d * 0.055 + bk * l * 0.34, p + d * 0.045 + bk * l * 0.70, p + d * 0.02 + bk * l + Vector((0, 0, l * 0.16 * (1 - abs(q)) if el > -40 else 0)) + (d * 0.05 if el < -40 else d * 0)]
        lock(P, w * rn.uniform(0.86, 1.05) / 2 * 1.15, 0.036, har, bone=chain_w(nm, 2, 'head', hold=0.42), up=tuple(d), steps=13, n=9, tip=0.02)
for s in (1, -1):
    lock([(0.372 * s, -0.13, 1.47), (0.413 * s, -0.115, 1.36), (0.405 * s, -0.07, 1.22)], 0.042, 0.020, har2, up=(s, 0, 0), steps=9, tip=0.02)
    lock([(0.355 * s, -0.02, 1.50), (0.44 * s, 0.10, 1.47), (0.50 * s, 0.30, 1.50)], 0.062, 0.030, har, up=(s, 0, 0.2), steps=9, tip=0.02)
# headband and the racing lens pushed up on it
band((0, 0, 0), (0.402, 0.388), 0.045, 0.012, lea, bone='head', n=44, M=Matrix.Translation((0, 0.012, 1.50)) @ Matrix.Rotation(-0.24, 4, 'X'))
LM = Matrix.Translation((0, 0.012, 1.505)) @ Matrix.Rotation(-0.24, 4, 'X')
def lv(u, v, o=0.0):
    a = lerp(-1.02, 1.02, u) - PI / 2; k = 1 - (abs(u - 0.5) * 2) ** 5 * 0.55
    return Vector((math.cos(a) * (0.424 + o), math.sin(a) * (0.424 + o), (v - 0.5) * 0.135 * k + 0.03 + 0.012 * math.cos((u - 0.5) * PI)))
sheet(lambda u, v: lv(u, v), 26, 5, lens, bone='head', su=0.8, sv=0.13, solid=0.016, M=LM, flip=True)
for v in (0.0, 1.0):
    tube([lv(i / 24, v, 0.006) for i in range(25)], 0.0095, gun, n=7, steps=44, bone='head', M=LM, up=(0, 0, 1))
for s in (1, -1):
    lathe([(0.0, 0.0), (0.040, 0.0), (0.045, 0.008), (0.040, 0.022), (0.022, 0.028), (0.0, 0.028)], gld, n=16, bone='head', M=LM @ Matrix.Translation((0.362 * s, -0.222, 0.03)) @ Matrix.Rotation(1.02 * s, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'X'))
# body: race top, red bolt, blue sides
T = torso(yel, w=0.176, d=0.14, waist=0.80)
def tp_(u, v, a0, a1):
    a = lerp(a0, a1, u); z = lerp(0.945, 0.57, v)
    w = lerp(0.150, 0.186, smooth(v * 2.4)) * lerp(1, 0.86, smooth((v - 0.35) * 2)); d = lerp(0.13, 0.152, smooth(v * 2)) * lerp(1, 0.90, smooth((v - 0.4) * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
sheet(lambda u, v: tp_(u, v, 0, TAU), 40, 9, yel, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.012, flip=True)
for s in (1, -1):
    c = 0 if s > 0 else PI
    sheet(lambda u, v: tp_(u, v, c - 0.62 + 0.25 * v * s, c + 0.62 + 0.25 * v * s) * 1.0 + Vector((0.013 * s, 0, 0)), 10, 9, blu, bone=lambda v, a, b: torso_w(v), su=0.35, sv=0.4, solid=0.012, flip=True)
    for q in (-0.62, 0.62):
        tube([tp_(0, j / 9, c + q + 0.25 * (j / 9) * s, 0) * 1.0 + Vector((0.022 * s, 0, 0)) for j in range(10)], 0.007, gld, n=6, steps=16, bone=lambda v, t: torso_w(v))
bolt = [(-0.012, 0.125), (0.062, 0.125), (0.030, 0.030), (0.072, 0.030), (-0.040, -0.135), (-0.008, -0.022), (-0.055, -0.022)]
plate([(x * 1.12, y * 1.05) for x, y in bolt], 0.014, red, lambda v, i=0: torso_w(v), M=Matrix.Translation((0, -0.166, 0.785)), bend=lambda v: Vector((v.x, v.y + (v.x / 0.16) ** 2 * 0.07 + max(0, -v.z) * 0.10, v.z)))
# team scarf, two tails streaming
scarf(tc, z=0.972, r=(0.158, 0.150), fat=0.062, turns=2, team=1)
b1, t1 = [], {}
for s, nm in ((1, 'scA'), (-1, 'scB')):
    pp = [(0.07 * s, 0.17, 0.97), (0.13 * s, 0.40, 0.93), (0.17 * s, 0.62, 0.84), (0.19 * s, 0.80, 0.74)]
    a, b = path_bones(nm, pp, 3, 'chest'); b1 += a; t1.update(b)
    strip(pp, 0.105, 0.013, tc, chain_w(nm, 3, 'chest'), n=16, up=(0.4 * s, 0.1, 1), team=1, end=lambda t: 0.75 + 0.45 * t)
band((0, 0, 0.572), (0.176, 0.150), 0.045, 0.014, lea, bone='hips', n=28, pw=2.2)
buckle(Matrix.Translation((0, -0.166, 0.572)), 0.06, 0.05, gld, 'hips')
# the pack: pale leather, a blue flap, the coil's four rings standing on it, a whip antenna
B = Matrix.Translation((0, 0.225, 0.775)) @ Matrix.Rotation(-0.06, 4, 'X')
box((0, 0, -0.03), (0.255, 0.125, 0.225), pal, 'chest', bevel=0.036, seg=3, M=B, puff=0.01)
box((0, 0.012, 0.062), (0.268, 0.135, 0.060), blu, 'chest', bevel=0.022, seg=2, M=B)
box((0, 0.070, -0.055), (0.16, 0.03, 0.10), pal, 'chest', bevel=0.012, M=B)
box((0, 0.075, 0.028), (0.262, 0.012, 0.016), gld, 'chest', bevel=0.003, M=B)
C = B @ Matrix.Translation((0, 0.005, 0.10)) @ Matrix.Rotation(-0.35, 4, 'X')
lathe([(0.0, -0.02), (0.052, -0.02), (0.056, 0.0), (0.030, 0.014), (0.021, 0.03), (0.021, 0.225), (0.0, 0.235)], gun, n=18, bone='chest', M=C)
for i in range(4):
    r = 0.084 - i * 0.011; z = 0.035 + i * 0.052
    lathe([(r - 0.017, z - 0.012), (r, z - 0.014), (r + 0.007, z), (r, z + 0.014), (r - 0.017, z + 0.012)], cop, n=22, bone='chest', M=C)
    tube([(math.cos(TAU * j / 20) * (r + 0.004), math.sin(TAU * j / 20) * (r + 0.004), z) for j in range(21)], 0.0075, arc_ if i % 2 == 0 else arb, n=6, steps=30, bone='chest', M=C, cap=(0, 0), up=(0, 0, 1))
ball((0, 0, 0.250), 0.034, arc_, n=14, m=10, bone='chest', M=C)
for k in range(3):
    a = TAU * k / 3 + 0.4
    tube([(math.cos(a) * 0.024, math.sin(a) * 0.024, 0.215), (math.cos(a) * 0.046, math.sin(a) * 0.046, 0.245), (math.cos(a) * 0.030, math.sin(a) * 0.030, 0.286)], 0.006, cop, n=6, steps=8, bone='chest', M=C)
an, at = path_bones('ant', [(0.10, 0.26, 0.86), (0.13, 0.40, 1.02), (0.15, 0.62, 1.10)], 2, 'chest')
tube([(0.10, 0.25, 0.84), (0.13, 0.40, 1.02), (0.15, 0.62, 1.10)], lambda t: 0.0085 * (1 - 0.6 * t), gun, n=6, steps=14, bone=chain_w('ant', 2, 'chest'))
ball((0.15, 0.625, 1.102), 0.016, arb, n=10, m=7, bone='sp_ant_1')
for s in (1, -1):
    tube([(0.095 * s, 0.17, 0.885), (0.125 * s, 0.02, 0.955), (0.128 * s, -0.13, 0.88), (0.150 * s, -0.12, 0.72), (0.150 * s, 0.06, 0.63), (0.10 * s, 0.17, 0.66)], (0.021, 0.0085), lea, n=8, steps=26, bone='chest', up=(s, -0.6, 0))
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.060, 0.052, 0.046))
    sleeve(s, yel, [(0.0, 0.078), (0.05, 0.080), (0.095, 0.074)], n=18)
    band((0, 0, -0.094), (0.066, 0.066), 0.020, 0.010, blu, bone='arm' + L, M=armM(s), flip=s < 0, n=18)
    # the gauntlet: a stout bell of blue iron, copper rings, prongs over the knuckles, a live strip
    loft([dict(p=(0, 0, -0.170), r=0.054), dict(p=(0, 0, -0.176), r=0.078), dict(p=(0, 0, -0.215), r=0.081), dict(p=(0, 0, -0.270), r=0.074), dict(p=(0, 0, -0.322), r=0.082), dict(p=(0, 0, -0.330), r=0.066)], metal('gblue' + L, '#23519c', rgh=0.3, wearcol='#a9c8f4', grime=0.4), n=20, bone='fore' + L, M=armM(s), flip=s < 0)
    for z, r in ((-0.186, 0.080), (-0.232, 0.079), (-0.278, 0.075)):
        band((0, 0, z), (r, r), 0.016, 0.012, cop, bone='fore' + L, M=armM(s), flip=s < 0, n=20)
    for z, r in ((-0.209, 0.084), (-0.255, 0.080), (-0.300, 0.081)):
        tube([(math.cos(TAU * j / 18) * r, math.sin(TAU * j / 18) * r, z) for j in range(19)], 0.0072, arc_ if z != -0.255 else arb, n=6, steps=26, bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0), up=(0, 0, 1))
    fist(s, gun, size=1.30)
    for y in (-0.045, 0.0, 0.045):
        tube([(0.050, y, -0.352), (0.072, y, -0.410), (0.052, y, -0.468)], lambda t: 0.0135 * (1 - 0.55 * t), cop, n=7, steps=7, bone='hand' + L, M=armM(s), flip=s < 0)
        ball((0.050, y, -0.473), 0.0125, arc_, n=8, m=6, bone='hand' + L, M=armM(s), flip=s < 0)
    ball((0.070, 0, -0.345), (0.022, 0.034, 0.030), arb, n=12, m=8, bone='hand' + L, M=armM(s), flip=s < 0)
    band((0, 0, 0), (0.030, 0.026), 0.012, 0.008, cop, bone='hand' + L, n=14, M=armM(s) @ Matrix.Translation((0.074, 0, -0.345)) @ Matrix.Rotation(PI / 2, 4, 'Y'), flip=s < 0)
    # tights with a gold stripe, spiked race boots
    leg(s, nav, r=(0.092, 0.074, 0.060))
    tube([((0.088 + 0.102) * s, 0, 0.47), ((HIP.x + 0.084) * s, 0, 0.36), ((HIP.x + 0.070) * s, 0, 0.26), ((HIP.x + 0.064) * s, 0, 0.17)], (0.015, 0.006), gld, n=8, steps=14, bone=leg_w(L), up=(s, 0, 0))
    boot(s, red, plain('sole', '#f4f0e6', rgh=0.6), h=0.175, w=0.074, lg=0.142, lace=wht)
    band((HIP.x * s, 0.004, 0.172), (0.078, 0.082), 0.026, 0.012, wht, bone='shin' + L, n=18)
    x = HIP.x * s
    plate([(0.0, 0.0), (0.05, 0.03), (0.13, 0.055), (0.075, 0.0), (0.13, -0.008), (0.03, -0.034)], 0.010, gld, 'foot' + L, M=Matrix.Translation((x + 0.082 * s, 0.02, 0.095)) @ Matrix.Rotation(PI / 2 * s, 4, 'Z') @ Matrix.Rotation(0.25, 4, 'Y'), seg=1)
    band((x, -0.047, 0.031), (0.081, 0.150), 0.009, 0.008, gld, bone='foot' + L, n=26, pw=2.5)
done('allam', hb + b1 + an, {**ht, **t1, **at})
