from wear import *
# Dextar, the Duelist: midnight blue and blood red, a collar like two blades, a rapier with a swept guard and a marked knife.
reset()
skn = skin('skin', '#f1cbb0', '#c9785e')
har = hair('hair', '#0a0b14', '#2a3354', strands=280, sheen=0.5, rgh=0.34)
nav = cloth('nav', '#242b49', '#0f1224', weave=360, wear=0.35, folds=0.9, rgh=0.6)
navl = leather('navl', '#232840', rgh=0.36, wearcol='#7d8ab8')
red = cloth('red', '#a51a2c', '#4a0812', weave=320, wear=0.3, folds=0.9, rgh=0.55)
blk = leather('blk', '#15151c', rgh=0.36, wearcol='#7b7f92')
sil = metal('sil', '#c9d0dc', rgh=0.2, grime=0.5); stl = metal('steel', '#dfe5ee', rgh=0.14, grime=0.25, brushed=1)
dks = metal('dks', '#343a4c', rgh=0.34, wearcol='#b8c2d8'); gem = plain('gem', '#ff3a52', rgh=0.08, emi=0.85, ao=0, bump=0, top=0)
tc = cloth('tc', '#c9c9c9', '#6e6e6e', wear=0.25, weave=320); wht = cloth('wht', '#e9e6df', '#a7a39a', wear=0.1, weave=420)
head(skn); eyes(z=1.305, size=(0.040, 0.062), tilt=0.10); neck(skn)
brows(har, w=0.105, h=0.026, z=1.408, x=0.132, tilt=0.20, d=0.024)
cap(har, grow=1.045, edge=lambda a: 0.60 if math.sin(a) > -0.15 else lerp(0.60, 0.26, smooth((-math.sin(a) - 0.15) / 0.5)), nv=14, th=0.022, fn=lambda d, u, v: 1 + 0.014 * math.sin(u * TAU * 19))
rn = random.Random(8)
def sf(x, z, d): return (x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z)
# swept over from a parting on his left, one long lock across the brow
for i, (x0, x1, z1, w, dy) in enumerate(((0.15, 0.335, 1.40, 0.10, 0.012), (0.13, 0.245, 1.475, 0.10, 0.022), (0.09, -0.02, 1.455, 0.115, 0.036), (0.06, -0.15, 1.400, 0.12, 0.034), (0.02, -0.265, 1.345, 0.12, 0.026), (-0.04, -0.345, 1.290, 0.12, 0.012))):
    lock([sf(x0, 1.690, 0.005), sf(lerp(x0, x1, 0.5), lerp(1.69, z1, 0.42) + 0.03, 0.04 + dy), sf(x1, z1, 0.020 + dy)], w / 1.55, 0.034, har, up=(0, -1, 0.35), steps=12, n=9, tip=0.03)
for r, (el, n, side, L, lift) in enumerate(((6, 6, 58, 0.36, 0.10), (-22, 7, 70, 0.36, -0.10), (-46, 7, 74, 0.34, -0.50), (-70, 7, 74, 0.30, -1.2))):
    for i in range(n):
        q = (i / (n - 1) - 0.5) * 2; ph = math.radians(side * q); e = math.radians(el)
        d = Vector((math.sin(ph), -math.sin(e) * math.cos(ph), math.cos(e) * math.cos(ph)))
        p = HEAD_C + Vector((d.x * HEAD_R[0], d.y * HEAD_R[1], d.z * HEAD_R[2]))
        l = L * rn.uniform(0.85, 1.15); bk = Vector((d.x * 0.5 + rn.uniform(-0.12, 0.12), 1.0, lift)).normalized()
        lock([p - d * 0.02, p + d * 0.045 + bk * l * 0.4, p + d * 0.05 + bk * l], 0.088, 0.034, har, up=tuple(d), steps=10, n=8, tip=0.03)
nape(har, z=(1.34, 1.22, 1.12), n=9, w=0.080)
for s in (1, -1):
    lock([(0.378 * s, -0.13, 1.45), (0.415 * s, -0.12, 1.33), (0.390 * s, -0.10, 1.19)], 0.044, 0.022, har, up=(s, 0, 0), steps=9, tip=0.03)
# body: a fitted coat, red breast panel with silver frogs
T = torso(nav, w=0.176, d=0.138, waist=0.82)
def cb_(u, v, g=0.0):
    a = lerp(-PI / 2 - 0.02, 1.5 * PI - 0.02, u); z = lerp(0.952, 0.565, v)
    w = lerp(0.152, 0.192, smooth(v * 2.2)) * lerp(1, 0.86, smooth((v - 0.4) * 2)); d = lerp(0.130, 0.156, smooth(v * 2)) * lerp(1, 0.90, smooth((v - 0.45) * 2))
    return Vector((math.cos(a) * (w + g), math.sin(a) * (d + g), z))
sheet(lambda u, v: cb_(u, v), 36, 10, nav, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.016, flip=True)
def pn(u, v):
    a = -PI / 2 + lerp(-1, 1, u) * lerp(0.62, 0.26, v); z = lerp(0.935, 0.585, v)
    w = lerp(0.152, 0.192, smooth(v * 2.2)) * lerp(1, 0.86, smooth((v - 0.4) * 2)); d = lerp(0.130, 0.156, smooth(v * 2)) * lerp(1, 0.90, smooth((v - 0.45) * 2))
    return Vector((math.cos(a) * (w + 0.016), math.sin(a) * (d + 0.017), z))
sheet(pn, 12, 9, red, bone=lambda v, a, b: torso_w(v), su=0.2, sv=0.36, solid=0.008, flip=True)
for s in (0.0, 1.0):
    tube([pn(s, i / 12) + Vector((0, -0.007, 0)) for i in range(13)], 0.0072, sil, n=6, steps=26, bone=lambda v, t: torso_w(v))
for i in range(4):
    v = 0.14 + i * 0.22; a, b = pn(0.06, v), pn(0.94, v)
    tube([a + Vector((0, -0.010, 0)), pn(0.5, v) + Vector((0, -0.016, -0.006)), b + Vector((0, -0.010, 0))], 0.0068, sil, n=6, steps=12, bone=lambda v, t: torso_w(v), up=(0, 0, 1))
    for q in (a, b): ball(tuple(q + Vector((0, -0.011, 0))), 0.0135, sil, n=10, m=7, bone=lambda v, i=0: torso_w(v))
# the collar: two tall blades, red inside, a gem at the throat
for s in (1, -1):
    def cl(u, v, s=s, o=0.0):
        a = lerp(-0.80, 1.36, u); r = lerp(0.150, 0.300 + 0.03 * math.sin(u * PI), v) + o
        h = lerp(0.10, 0.225, smooth(1 - u) ** 0.8) * v
        return Vector((math.cos(a) * r * s, math.sin(a) * r * 0.92 + 0.01, 0.945 + h - 0.02 * v * u))
    sheet(lambda u, v: cl(u, v), 14, 5, nav, bone='chest', su=0.4, sv=0.2, solid=0.012, flip=s < 0)
    sheet(lambda u, v: cl(u, v, o=-0.013), 14, 5, red, bone='chest', su=0.4, sv=0.2, solid=0.006, flip=s < 0)
    tube([cl(i / 14, 1.0, o=-0.004) for i in range(15)], 0.0085, sil, n=7, steps=28, bone='chest')
    tube([cl(0.0, i / 6, o=-0.004) for i in range(7)], 0.0085, sil, n=7, steps=12, bone='chest')
M = Matrix.Translation((0, -0.176, 0.945))
plate([(0, 0.044), (0.032, 0), (0, -0.05), (-0.032, 0)], 0.016, sil, 'chest', M=M)
plate([(0, 0.030), (0.021, 0), (0, -0.035), (-0.021, 0)], 0.020, gem, 'chest', M=M @ Matrix.Translation((0, -0.004, 0)))
# belts, the scabbard, a half cape in the side's colour off the left shoulder
band((0, 0, 0.572), (0.178, 0.152), 0.050, 0.016, blk, bone='hips', n=30, pw=2.2)
buckle(Matrix.Translation((0, -0.172, 0.572)), 0.066, 0.058, sil, 'hips')
SM = Matrix.Translation((0.205, -0.04, 0.555)) @ Matrix.Rotation(math.radians(30), 4, 'X') @ Matrix.Rotation(math.radians(-12), 4, 'Z')
tube([(0, 0.0, 0), (0, 0.32, 0), (0, 0.62, 0)], lambda t: (0.016 * (1 - 0.35 * t), 0.021 * (1 - 0.35 * t)), blk, n=10, steps=10, up=(0, 0, 1), bone='hips', M=SM)
for y, r in ((0.0, 0.021), (0.20, 0.0195), (0.61, 0.0145)):
    lathe([(0.0, -0.014), (r, -0.014), (r + 0.004, 0), (r, 0.014), (0.0, 0.014)], sil, n=12, bone='hips', M=SM @ Matrix.Translation((0, y, 0)) @ Matrix.Rotation(PI / 2, 4, 'X'))
cc = [('hcA', math.radians(20), 3), ('hcB', math.radians(75), 3)]
C = (0.945, 0.34, (0.215, 0.17), (0.36, 0.315))
skirt(tc, C[0], C[1], C[2], C[3], arc=(math.radians(-42), math.radians(108)), chains=cc, nu=24, nv=10, wav=0.030, waves=8, seed=2, hip='chest', solid=0.012, curve=0.75, team=1)
skirt(sil, C[1] + 0.014, C[1] - 0.004, (0.360, 0.315), (0.364, 0.319), arc=(math.radians(-42), math.radians(108)), chains=cc, nu=24, nv=1, wav=0.030, waves=8, seed=2, hip='chest', solid=0.016)
ccb = chain_bones(cc, *C, hip='chest'); cct = tips(cc, C[1], C[3])
links([(0.17, -0.12, 0.925), (0.06, -0.185, 0.875), (-0.07, -0.185, 0.885), (-0.17, -0.11, 0.93)], 0.012, 0.0036, sil, 'chest')
# coat tails, split at the back, red lined
ch = [('tL', math.radians(40), 2), ('tR', math.radians(140), 2)]
A = (0.590, 0.165, (0.182, 0.152), (0.285, 0.285))
for m_, o in ((nav, 0.0), (red, -0.010)):
    for a0, a1 in ((-14, 84), (96, 194)):
        skirt(m_, A[0], A[1] + (0.012 if o else 0), (A[2][0] + o, A[2][1] + o), (A[3][0] + o, A[3][1] + o), arc=(math.radians(a0), math.radians(a1)), chains=ch, nu=15, nv=8, wav=0.014, waves=6, seed=5, solid=0.009)
for a0, a1 in ((-14, 84), (96, 194)):
    skirt(red, A[1] + 0.030, A[1] - 0.004, (0.283, 0.283), (0.290, 0.290), arc=(math.radians(a0), math.radians(a1)), chains=ch, nu=15, nv=1, wav=0.014, waves=6, seed=5, solid=0.014)
    skirt(sil, A[1] + 0.042, A[1] + 0.034, (0.282, 0.282), (0.284, 0.284), arc=(math.radians(a0), math.radians(a1)), chains=ch, nu=15, nv=1, wav=0.014, waves=6, seed=5, solid=0.014)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, nav, r=(0.062, 0.054, 0.049))
    sleeve(s, nav, [(0.0, 0.080), (0.07, 0.077), (0.15, 0.068), (0.21, 0.066)], n=18)
    if s < 0: pauldron(s, dks, n=3, r=0.098, trim=sil, studs=sil)
    loft([dict(p=(0, 0, -0.205), r=0.056), dict(p=(0, 0, -0.208), r=0.086), dict(p=(0, 0, -0.245), r=0.074), dict(p=(0, 0, -0.300), r=0.062), dict(p=(0, 0, -0.310), r=0.05)], navl, n=18, bone='fore' + L, M=armM(s), flip=s < 0)
    band((0, 0, -0.212), (0.082, 0.082), 0.014, 0.008, sil, bone='fore' + L, M=armM(s), flip=s < 0, n=18)
    band((0, 0, -0.300), (0.060, 0.060), 0.018, 0.008, red, bone='fore' + L, M=armM(s), flip=s < 0, n=18)
    fist(s, blk)
    leg(s, nav, r=(0.094, 0.078, 0.064))
    boot(s, blk, plain('sole', '#0c0b0e', rgh=0.8), h=0.29, w=0.073, lg=0.138)
    loft([dict(p=(HIP.x * s, 0.004, 0.268), r=(0.082, 0.086)), dict(p=(HIP.x * s, 0.004, 0.276), r=(0.098, 0.100)), dict(p=(HIP.x * s, -0.004, 0.318), r=(0.104, 0.108)), dict(p=(HIP.x * s, -0.004, 0.322), r=(0.094, 0.098))], navl, n=18, bone='shin' + L)
    band((HIP.x * s, -0.004, 0.316), (0.103, 0.107), 0.010, 0.006, sil, bone='shin' + L, n=18)
    plate([(-0.030, -0.05), (0, -0.075), (0.030, -0.05), (0.034, 0.03), (0, 0.055), (-0.034, 0.03)], 0.012, dks, 'shin' + L, M=Matrix.Translation((HIP.x * s, -0.092, 0.235)) @ Matrix.Rotation(0.04, 4, 'X'), bend=lambda v: Vector((v.x, v.y + (v.x / 0.09) ** 2 * 0.05, v.z)))
    band((HIP.x * s, -0.002, 0.135), (0.076, 0.082), 0.018, 0.007, navl, bone='shin' + L, n=16)
# the rapier: a long thin blade with a fuller, a swept basket, a red grip
W = weap(-1, k=1.0) @ Matrix.Rotation(PI / 2, 4, 'X')
tube([(0, 0, -0.105), (0, 0, 0.0), (0, 0, 0.075)], lambda t: (0.0155 * (1 + 0.10 * math.sin(t * 36)), 0.0175 * (1 + 0.10 * math.sin(t * 36))), red, n=10, steps=22, bone='weapR', M=W)
lathe([(0.0, -0.030), (0.017, -0.026), (0.025, -0.008), (0.020, 0.010), (0.012, 0.016), (0.0, 0.016)], sil, n=16, bone='weapR', M=W @ Matrix.Translation((0, 0, -0.118)))
lathe([(0.012, 0.0), (0.050, -0.012), (0.074, -0.034), (0.080, -0.030), (0.056, -0.004), (0.030, 0.012), (0.016, 0.026), (0.0, 0.026)], sil, n=26, bone='weapR', M=W @ Matrix.Translation((0, 0, 0.085)))
for a in (0.0, 0.7, -0.7):
    c_, s_ = math.cos(a - PI / 2), math.sin(a - PI / 2)
    tube([(c_ * 0.070, s_ * 0.070, 0.058), (c_ * 0.086, s_ * 0.086, -0.01), (c_ * 0.055, s_ * 0.055, -0.085), (c_ * 0.010, s_ * 0.010, -0.112)], 0.0062, sil, n=6, steps=14, bone='weapR', M=W)
tube([(-0.115, 0, 0.088), (-0.06, 0, 0.082), (0, 0, 0.090), (0.06, 0, 0.082), (0.115, 0, 0.088)], lambda t: 0.0085, sil, n=8, steps=16, bone='weapR', M=W)
for s in (1, -1): ball((0.118 * s, 0, 0.088), 0.0145, sil, n=10, m=7, bone='weapR', M=W)
tube([(0, 0, 0.10), (0, 0, 0.55), (0, 0, 0.90), (0, 0, 1.02)], lambda t: (0.0052 * (1 - 0.3 * t), 0.0215 * (1 - 0.35 * t) * (1 - smooth((t - 0.86) / 0.14) * 0.93)), stl, n=8, steps=26, up=(0, 1, 0), pw=1.35, bone='weapR', M=W)
tube([(0, -0.0, 0.11), (0, -0.0, 0.42)], (0.0066, 0.0055), gem, n=6, steps=5, up=(0, 1, 0), bone='weapR', M=W)
# the marked knife in the other hand, held low
K = weap(1, k=1.0) @ Matrix.Rotation(PI / 2, 4, 'X')
tube([(0, 0, -0.075), (0, 0, 0.055)], (0.0155, 0.0175), blk, n=10, steps=6, bone='weapL', M=K)
for z in (-0.08, 0.06): band((0, 0, z), (0.015, 0.017), 0.018, 0.008, sil, bone='weapL', n=12, M=K)
plate([(-0.026, 0.075), (-0.030, 0.14), (-0.018, 0.27), (0.004, 0.36), (0.020, 0.26), (0.026, 0.14), (0.022, 0.075)], 0.012, dks, 'weapL', M=K @ Matrix.Rotation(PI / 2, 4, 'Z'), bevel=0.004)
plate([(0, 0.115), (0.011, 0.145), (0, 0.235), (-0.011, 0.145)], 0.017, gem, 'weapL', M=K @ Matrix.Rotation(PI / 2, 4, 'Z'), bevel=0.002, seg=1)
done('dextar', [weap_bone(1), weap_bone(-1)] + ccb + cb, {**cct, **tp})
