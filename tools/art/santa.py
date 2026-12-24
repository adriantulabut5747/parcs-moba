from wear import *
# Santa, the Giver: a broad old man in red wool and white fur, a sack bigger than he is, and a candy cane he swings like a hammer.
reset()
skn = skin('skin', '#efb498', '#d9553c')
wht = fur('beard', '#a9a199', '#fffaf0')
fr = fur('trimfur', '#b9b0a4', '#fffdf6', scale=0.8)
red = cloth('red', '#b3201a', '#5e0c0a', weave=240, wear=0.3, folds=1.2, trim=None)
redd = cloth('redd', '#8a1512', '#430706', weave=240, wear=0.3, folds=1.2)
tc = leather('tc', '#c9c9c9', rgh=0.4, wearcol='#ffffff')
gld = gold(); blk = leather('blk', '#1c1715', rgh=0.34, wearcol='#7a6a5e')
sac = cloth('sac', '#8a6a3e', '#4a3318', weave=120, wear=0.5, folds=1.6); rp = rope_mat('rp', '#e0b04a', '#6a4410')
grn = plain('holly', '#1f6b2e', rgh=0.32, bump=0.5); ber = plain('berry', '#d61f1a', rgh=0.16)
def _cane(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs
    w = g.m2('FRACT', g.plus(g.mul(s[1], 7.6), g.mul(s[0], 6.2)))
    c = g.ramp(w, [(0.0, '#c81d1a'), (0.46, '#c81d1a'), (0.50, '#fbf3e8'), (0.96, '#fbf3e8'), (1.0, '#c81d1a')])
    return dict(col=c, rgh=0.12, h=g.mul(g.noise(W, 30, 3), 0.3), hs=0.002)
cny = surface('candy', _cane, ao=0.5, top=0.15)
head(skn); eyes(z=1.315)
ball((0, -0.402, 1.235), (0.052, 0.040, 0.040), skn, n=16, m=11, bone='head')
for s in (1, -1):  # cheeks
    ball((0.205 * s, -0.300, 1.225), (0.060, 0.030, 0.045), skn, n=14, m=9, bone='head')
brows(wht, w=0.125, h=0.044, z=1.432, x=0.135, tilt=-0.06, d=0.045)
rn = random.Random(4)
cap(wht, grow=1.015, edge=lambda a: 0.66 if math.sin(a) > -0.10 else lerp(0.66, 0.22, smooth((-math.sin(a) - 0.10) / 0.4)), nv=13, th=0.012, fn=lambda d, u, v: 1 + 0.012 * math.sin(u * TAU * 19))
cap(red, grow=1.07, edge=lambda a: lerp(0.40, 0.27, smooth(0.5 - 0.6 * math.sin(a))), nv=9, th=0.012)
# hair at the sides and nape, then the beard in layers on springs
for lay, (n, zz, ln, o) in enumerate(((17, 1.40, 0.36, 0.0), (15, 1.47, 0.29, 0.030))):
    for i in range(n):
        a = math.radians(lerp(-27, 207, i / (n - 1))); x, y = math.cos(a), math.sin(a); l = ln * rn.uniform(0.85, 1.15); sw = rn.uniform(-0.05, 0.05)
        x2, y2 = math.cos(a + sw), math.sin(a + sw)
        lock([(x * (0.375 + o), y * (0.355 + o), zz), (x * (0.425 + o), y * (0.405 + o), zz - l * 0.38), (x2 * (0.425 + o), y2 * (0.405 + o), zz - l * 0.74), (x2 * (0.475 + o), y2 * (0.455 + o), zz - l)], 0.066, 0.040, wht, up=(x, y, 0.2), steps=11, n=8, tip=0.05)
for s in (1, -1):
    for j in range(3):
        lock([(0.015 * s, -0.415, 1.195 - 0.010 * j), (0.100 * s, -0.440 + 0.01 * j, 1.180 - 0.016 * j), (0.195 * s, -0.375, 1.135 - 0.022 * j), (0.265 * s, -0.300, 1.165 - 0.050 * j)], 0.050, 0.040, wht, up=(0, -1, 0.2), steps=12, n=8, tip=0.04)
bp = [(0, -0.36, 1.12), (0, -0.40, 0.96), (0, -0.40, 0.80), (0, -0.37, 0.68)]
b1, t1 = path_bones('beard', bp, 2, 'head'); bw = chain_w('beard', 2, 'head', hold=0.3)
for lay, (n, w, y0, ln) in enumerate(((9, 0.315, -0.215, 0.40), (8, 0.260, -0.300, 0.42), (7, 0.200, -0.350, 0.40), (5, 0.125, -0.385, 0.32))):
    for i in range(n):
        t = (i / (n - 1) - 0.5) * 2; x = t * w; yy = y0 + abs(t) ** 2 * (0.17 if lay == 0 else 0.10)
        l = ln * (1 - 0.40 * abs(t) ** 1.7) + rn.random() * 0.035
        z0 = 1.165 + 0.05 * abs(t) ** 2 * (2 - lay * 0.5)
        lock([(x, yy + 0.02, z0), (x * 1.02, yy - 0.045, z0 - l * 0.35), (x * 0.80, yy - 0.050, z0 - l * 0.70), (x * 0.52 + rn.uniform(-0.03, 0.03), yy - 0.005, z0 - l)], 0.062, 0.050, wht, up=(0, -1, 0), steps=12, n=8, tip=0.05, bone=lambda v, t2: bw(v, clamp((1.10 - v.z) / 0.42)))
# the cap: a bar of fur, a crown that falls over to one side, a pompom on a spring
HB = Matrix.Translation((0, 0.015, 1.545)) @ Matrix.Rotation(-0.20, 4, 'X')
def furring(r, z, fat, n, M, bone, seed=1, sq=1.0):
    q = random.Random(seed)
    tube([(math.cos(TAU * i / 36) * r[0], math.sin(TAU * i / 36) * r[1], z) for i in range(37)], (fat * sq, fat), fr, n=12, steps=72, bone=bone, M=M, up=(0, 0, 1), cap=(0, 0), fn=lambda a, t: 1 + 0.06 * math.sin(t * TAU * 25) + 0.05 * math.sin(a * 3 + t * TAU * 14))
furring((0.375, 0.362), 0.0, 0.062, 36, HB, 'head')
cp = [(0, 0.0, 0.0), (0.0, 0.01, 0.13), (0.06, 0.05, 0.255), (0.20, 0.12, 0.315), (0.36, 0.17, 0.235), (0.45, 0.185, 0.08), (0.47, 0.18, -0.07)]
hb, ht = path_bones('cap', [tuple(HB @ Vector(p)) for p in cp[2:]], 3, 'head')
hw = chain_w('cap', 3, 'head', hold=0.05)
rr = (0.372, 0.352, 0.262, 0.165, 0.112, 0.075, 0.040)
P = bez([HB @ Vector(p) for p in cp], 30)
def rad(t): x = t * 6; i = min(5, int(x)); return lerp(rr[i], rr[i + 1], smooth(x - i) * 0.6 + (x - i) * 0.4)
tube([tuple(p) for p in P], lambda t: rad(t) * (1 + 0.018 * math.sin(t * 52) * smooth(t * 3)), red, n=30, steps=40, up=(0, 1, 0), bone=lambda v, t: [('head', 1.0)] if t < 0.34 else hw(v, clamp((t - 0.34) / 0.66)))
ball(tuple(P[-1] + Vector((0.004, 0, -0.045))), (0.074, 0.074, 0.074), fr, n=18, m=13, bone='sp_cap_2', fn=lambda d: 1 + 0.05 * math.sin(d.x * 14) * math.sin(d.y * 13) * math.sin(d.z * 12 + 1))
HO = HB @ Matrix.Translation((-0.20, -0.375, 0.02)) @ Matrix.Rotation(-0.5, 4, 'Z')  # holly
for a in (0.35, 2.75, 1.55):
    leafpts = [(math.cos(TAU * i / 16) * (0.060 if i % 2 == 0 else 0.046) * (1.0 if abs(math.cos(TAU * i / 16)) > 0.4 else 0.8) + 0.055, math.sin(TAU * i / 16) * (0.033 if i % 2 == 0 else 0.024)) for i in range(16)]
    plate(leafpts, 0.009, grn, 'head', M=HO @ Matrix.Translation((0, -0.018, 0)) @ Matrix.Rotation(-a, 4, 'Y'), bevel=0.002, seg=1, bend=lambda v: Vector((v.x, v.y - (v.z / 0.03) ** 2 * 0.006 + (v.x / 0.1) ** 2 * 0.02, v.z)))
for x, z in ((0.016, 0.006), (-0.016, 0.004), (0.0, 0.028)):
    ball((x, -0.036, z), 0.018, ber, n=12, m=8, bone='head', M=HO)
# the body: a belly under a double-breasted coat, fur down the front, a wide belt in the side's colour
T = torso(red, w=0.225, d=0.185, waist=1.08, z1=0.965)
ball((0, -0.045, 0.690), (0.245, 0.205, 0.185), red, n=30, m=18, bone=lambda v, i=0: torso_w(v))
tube([(0, -0.180, 0.93), (0, -0.240, 0.83), (0, -0.262, 0.70), (0, -0.250, 0.58), (0, -0.284, 0.47), (0, -0.318, 0.35)], (0.042, 0.030), fr, n=11, steps=40, up=(0, -1, 0), bone=lambda v, t: torso_w(v), fn=lambda a, t: 1 + 0.06 * math.sin(t * 110) + 0.05 * math.sin(a * 3))
for z, y in ((0.865, -0.208), (0.775, -0.256)):
    for s in (1, -1):
        lathe([(0.0, 0.0), (0.021, 0.0), (0.023, 0.006), (0.015, 0.012), (0.0, 0.010)], gld, n=14, bone='chest', M=Matrix.Translation((0.085 * s, y + 0.024, z)) @ Matrix.Rotation(PI / 2, 4, 'X') @ Matrix.Rotation(0.35 * s, 4, 'Y'))
band((0, -0.028, 0.602), (0.246, 0.222), 0.078, 0.020, tc, bone='hips', n=36, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.278, 0.602)), 0.125, 0.112, gld, 'hips', th=0.02)
for a in (-2.35, -0.78):
    band((0, 0, 0), (0.010, 0.046), 0.030, 0.008, gld, bone='hips', n=14, M=Matrix.Translation((math.cos(a) * 0.262, -0.028 + math.sin(a) * 0.238, 0.602)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'Y'))
ch = [('cF', math.radians(300), 2), ('cL', math.radians(20), 2), ('cB', math.radians(90), 2), ('cR', math.radians(160), 2), ('cG', math.radians(240), 2)]
A = (0.590, 0.330, (0.232, 0.212), (0.330, 0.310))
skirt(red, A[0], A[1], A[2], A[3], arc=(-PI / 2 + 0.05, 1.5 * PI - 0.05), chains=ch, nu=44, nv=7, wav=0.022, waves=7, solid=0.016, curve=0.8)
def hemw(v, t):
    a = lerp(-PI / 2 + 0.05, 1.5 * PI - 0.05, t); ds = sorted((abs((a - an + PI) % TAU - PI), nm) for nm, an, _ in ch); tot = ds[0][0] + ds[1][0] + 1e-6; k = smooth(1 - ds[0][0] / tot)
    return [(f'sp_{ds[0][1]}_1', k), (f'sp_{ds[1][1]}_1', 1 - k)]
tube([(math.copysign(abs(math.cos(a)) ** (2 / 2.2), math.cos(a)) * 0.336 * (1 + 0.022 * math.sin(a * 7 + 1) / 0.33), math.copysign(abs(math.sin(a)) ** (2 / 2.2), math.sin(a)) * 0.316 * (1 + 0.022 * math.sin(a * 7 + 1) / 0.33), 0.332) for a in [lerp(-PI / 2 + 0.05, 1.5 * PI - 0.05, i / 60) for i in range(61)]], (0.044, 0.038), fr, n=11, steps=96, up=(0, 0, 1), bone=hemw, fn=lambda a, t: 1 + 0.06 * math.sin(t * 190) + 0.05 * math.sin(a * 3))
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# fur collar
tube([(math.cos(TAU * i / 30) * 0.205, math.sin(TAU * i / 30) * 0.185 - 0.01, 0.955 + 0.022 * math.sin(TAU * i / 30)) for i in range(31)], (0.062, 0.050), fr, n=11, steps=56, up=(0, 0, 1), bone='chest', cap=(0, 0), fn=lambda a, t: 1 + 0.06 * math.sin(t * TAU * 21) + 0.05 * math.sin(a * 3))
# the sack, over the left shoulder, on a gold cord across the chest
sb, stp = path_bones('sack', [(0.06, 0.24, 0.98), (0.10, 0.44, 0.78), (0.10, 0.50, 0.52)], 1, 'chest')
sk = lambda v, i=0: [('chest', 0.35), ('sp_sack_0', 0.65)]
ball((0.07, 0.385, 0.735), (0.270, 0.215, 0.285), sac, n=30, m=20, bone=sk, fn=lambda d: 1 + 0.035 * math.sin(d.x * 6 + d.z * 4) + 0.03 * math.sin(d.z * 9 - d.x * 5) + 0.10 * max(0, d.z) ** 6)
lathe([(0.085, 0.0), (0.060, 0.035), (0.075, 0.070), (0.125, 0.110), (0.110, 0.114), (0.05, 0.06), (0.0, 0.05)], sac, n=24, bone='chest', M=Matrix.Translation((0.09, 0.300, 0.995)) @ Matrix.Rotation(0.35, 4, 'X') @ Matrix.Rotation(0.15, 4, 'Y'), fn=lambda a, t: 1 + 0.10 * math.sin(a * 9) * t)
band((0, 0, 0), (0.060, 0.060), 0.028, 0.014, gld, bone='chest', n=20, M=Matrix.Translation((0.094, 0.312, 1.025)) @ Matrix.Rotation(0.35, 4, 'X') @ Matrix.Rotation(0.15, 4, 'Y'))
box((0.265, 0.36, 0.905), (0.135, 0.125, 0.125), grn, 'sp_sack_0', bevel=0.012, M=Matrix.Rotation(0.0, 4, 'Z'))
for m_, sz in ((ber, (0.139, 0.030, 0.129)), (ber, (0.030, 0.129, 0.129))):
    box((0.265, 0.36, 0.906), sz, m_, 'sp_sack_0', bevel=0.006)
bow_knot(Matrix.Translation((0.265, 0.36, 0.975)) @ Matrix.Rotation(-PI / 2, 4, 'X'), 0.13, 0.06, ber, 'sp_sack_0', d=0.04)
tube([(0.115, 0.275, 1.005), (0.205, 0.09, 0.985), (0.180, -0.10, 0.945), (0.05, -0.236, 0.845), (-0.12, -0.222, 0.745), (-0.232, -0.10, 0.690), (-0.245, 0.08, 0.72), (-0.13, 0.235, 0.80)], 0.0145, rp, n=9, steps=60, bone=lambda v, t: torso_w(v), fn=lambda a, t: 1 + 0.16 * math.sin(a * 2 + t * 190))
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, red, r=(0.086, 0.078, 0.070))
    sleeve(s, red, [(0.0, 0.108), (0.06, 0.110), (0.13, 0.105), (0.20, 0.098), (0.265, 0.098)], n=20, fn=lambda a, t: 1 + 0.03 * math.sin(a * 5 + t * 9))
    tube([(math.cos(TAU * i / 24) * 0.098, math.sin(TAU * i / 24) * 0.098, -0.278) for i in range(25)], (0.036, 0.036), fr, n=10, steps=44, up=(0, 0, 1), bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0), fn=lambda a, t: 1 + 0.07 * math.sin(t * TAU * 16) + 0.05 * math.sin(a * 3))
    fist(s, blk, size=1.22)
    leg(s, redd, r=(0.128, 0.122, 0.092), puff=lambda t: 1 + 0.06 * math.sin(clamp(t / 0.8) * PI))
    boot(s, blk, plain('sole', '#0f0c0b', rgh=0.8), h=0.205, w=0.094, lg=0.155)
    tube([(HIP.x * s + math.cos(TAU * i / 24) * 0.104, 0.004 + math.sin(TAU * i / 24) * 0.108, 0.212) for i in range(25)], (0.034, 0.032), fr, n=10, steps=44, up=(0, 0, 1), bone='shin' + L, cap=(0, 0), fn=lambda a, t: 1 + 0.07 * math.sin(t * TAU * 16))
    band((HIP.x * s, -0.005, 0.118), (0.092, 0.106), 0.022, 0.008, blk, bone='foot' + L, n=18)
    buckle(Matrix.Translation(((HIP.x + 0.100) * s, -0.02, 0.118)) @ Matrix.Rotation(PI / 2 * s, 4, 'Z'), 0.034, 0.032, gld, 'foot' + L)
# the cane: as tall as his chest, a crook at the top, a bow in the side's colour
W = weap(-1, k=1.0)
cn = [(0, 0, -0.42), (0, 0, 0.0), (0, 0, 0.44), (0, -0.030, 0.56), (0, -0.115, 0.625), (0, -0.205, 0.575), (0, -0.225, 0.465)]
tube(cn, lambda t: 0.036 * (1 - 0.10 * t), cny, n=16, steps=60, up=(1, 0, 0), bone='weapR', M=W)
ball((0, 0, -0.42), (0.037, 0.037, 0.02), cny, n=14, m=8, bone='weapR', M=W); ball((0, -0.226, 0.462), (0.033, 0.033, 0.02), cny, n=14, m=8, bone='weapR', M=W)
band((0, 0, 0.335), (0.036, 0.036), 0.035, 0.010, tc, bone='weapR', n=16, M=W, team=1)
bow_knot(W @ Matrix.Translation((0, -0.045, 0.335)), 0.17, 0.085, tc, 'weapR', team=1, d=0.05)
done('santa', [weap_bone(-1)] + b1 + hb + cb + sb, {**t1, **ht, **tp, **stp})
