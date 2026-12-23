from wear import *
# Mae, the Parasol: red hair in a high tail, a green dress with gold at every hem, a paper umbrella with a sword's grip.
reset()
skn = skin('skin', '#f6cfae', '#ee8a70')
har = hair('hair', '#7a1410', '#ee4a24', strands=300, sheen=0.4, rgh=0.36)
drs = cloth('dress', '#1f7a4d', '#0e4028', wear=0.3, folds=1.7, weave=300)
drd = cloth('dressd', '#125036', '#08281a', wear=0.3, folds=1.3, weave=300)
wht = cloth('white', '#f3ead8', '#b9ab90', wear=0.3, folds=1.3, weave=320)
gld = gold()
bot = leather('boot', '#5a1216', rgh=0.34, wearcol='#c8615a')
tc = cloth('tc', '#c9c9c9', '#7a7a7a', wear=0.25, weave=320)
pap = cloth('paper', '#3a0f16', '#1a060a', weave=420, wear=0.5, folds=0.4, rgh=0.55)
papr = cloth('paperr', '#c41f1c', '#7a0f10', weave=420, wear=0.4, folds=0.4, rgh=0.5)
bam = wood('bam', '#b98a48', '#6b4a20', rgh=0.4, wearcol='#f0d090')
lac = leather('lac', '#12090b', rgh=0.2, wearcol='#7a2a24', crease=0.2)
stl = metal('steel', '#d7dde4', rgh=0.18)
pet = plain('petal', '#ffd7de', rgh=0.5); pet2 = plain('petal2', '#ff8fa6', rgh=0.5); cen = plain('cen', '#ffcf4a', rgh=0.4)
jad = lensmat('jade', '#0b5c36', '#8dffc0', emi=0.25, r=0.03, c=(0, -0.2, 0.86))

HD = head(skn)
eyes(z=1.30, size=(0.042, 0.070))
for s in (1, -1):  # lashes
    for i in range(3):
        a = 0.55 + i * 0.36
        x, z = 0.128 + 0.040 * math.cos(a), 1.30 + 0.070 * math.sin(a)
        y = -HEAD_R[1] * math.sqrt(1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)
        tube([(x * s, y - 0.012, z), ((x + 0.020) * s, y - 0.014, z + 0.012), ((x + 0.034) * s, y - 0.004, z + 0.028)], lambda t: 0.006 * (1 - 0.8 * t), lac, n=6, steps=5, bone='eyeL' if s > 0 else 'eyeR')
neck(skn)
brows(har, w=0.085, h=0.017, z=1.415, tilt=0.10, d=0.012)
cap(har, grow=1.05, edge=lambda a: 0.60 if math.sin(a) > -0.15 else lerp(0.60, 0.27, smooth((-math.sin(a) - 0.15) / 0.5)), nv=14, th=0.022, fn=lambda d, u, v: 1 + 0.012 * math.sin(u * TAU * 15))
# side-swept fringe
for i, (x0, x1, z1, w, dy) in enumerate(((-0.06, -0.335, 1.33, 0.13, 0.010), (0.00, -0.235, 1.395, 0.13, 0.024), (0.07, -0.10, 1.44, 0.12, 0.030), (0.12, 0.05, 1.462, 0.11, 0.026), (0.15, 0.20, 1.425, 0.12, 0.024), (0.17, 0.315, 1.35, 0.12, 0.012))):
    def sf(x, z, d): return (x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z)
    xm = lerp(x0, x1, 0.5)
    lock([sf(x0, 1.685, 0.005), sf(xm, lerp(1.685, z1, 0.45) + 0.02, 0.035 + dy), sf(x1, z1, 0.022 + dy)], w, 0.045, har, up=(0, -1, 0.35), steps=12, n=10, tip=0.05)
for s in (1, -1):  # long side locks
    b = f'sideL' if s > 0 else 'sideR'
sb, st = [], {}
for s, nm in ((1, 'sL'), (-1, 'sR')):
    pp = [(0.365 * s, -0.16, 1.40), (0.415 * s, -0.17, 1.22), (0.375 * s, -0.17, 1.03), (0.33 * s, -0.175, 0.90)]
    x, y_ = path_bones(nm, pp, 2, 'head'); sb += x; st.update(y_)
    lock(pp, 0.085, 0.045, har, bone=chain_w(nm, 2, 'head', hold=0.25), up=(s, -0.4, 0), steps=14, n=9, tip=0.04)
    lock([(0.375 * s, -0.09, 1.40), (0.425 * s, -0.08, 1.24), (0.395 * s, -0.09, 1.10)], 0.09, 0.04, har, up=(s, -0.1, 0), steps=10, n=8, tip=0.05)
    band((0.352 * s, -0.173, 0.965), (0.021, 0.024), 0.022, 0.006, gld, bone=f'sp_{nm}_1', n=12)
nape(har, z=(1.36, 1.25, 1.16), n=9, w=0.09)
# high ponytail on springs, bow in the side's colour
tl = [(0.0, 0.18, 1.735), (0.0, 0.42, 1.86), (0.02, 0.60, 1.68), (0.03, 0.62, 1.36), (0.05, 0.57, 1.02), (0.08, 0.60, 0.80)]
tb, tt = path_bones('pony', tl, 4, 'head')
pw_ = chain_w('pony', 4, 'head', hold=0.10)
lock(tl, 0.115, 0.085, har, bone=pw_, up=(1, 0, 0), steps=26, n=14, tip=0.04, shape=lambda t: (0.45 + 0.75 * math.sin(min(1, t * 1.7) * PI / 2)) * (1 - smooth((t - 0.55) / 0.45) * 0.96), fn=None)
rn = random.Random(4)
for i in range(11):
    a = TAU * i / 11
    c, sn = math.cos(a), math.sin(a)
    q = []
    end = rn.uniform(0.72, 1.0)
    for j, p in enumerate(tl):
        k = (0.034, 0.078, 0.092, 0.082, 0.062, 0.03)[j]
        q.append(Vector(p) + Vector((c * k, sn * k * 0.75, 0)))
    q[-1] = q[-2].lerp(q[-1], end) + Vector((c * 0.05 + rn.uniform(-0.03, 0.03), sn * 0.05, 0))
    lock(q, 0.088, 0.062, har, bone=pw_, up=(c, sn, 0), steps=20, n=8, tip=0.03, shape=lambda t: (0.55 + 0.45 * math.sin(min(1, t * 2.2) * PI / 2)) * (1 - 0.97 * smooth((t - 0.62) / 0.38)))
band((0, 0.215, 1.755), (0.058, 0.048), 0.045, 0.016, gld, bone='head', n=18, M=Matrix.Translation((0, 0.215, 1.755)) @ Matrix.Rotation(-0.95, 4, 'X') @ Matrix.Translation((0, -0.215, -1.755)))
bow_knot(Matrix.Translation((0, 0.13, 1.80)) @ Matrix.Rotation(-0.6, 4, 'X'), 0.30, 0.15, tc, 'head', team=1, d=0.075)
rb, rt = [], {}
for s, nm in ((1, 'rbL'), (-1, 'rbR')):
    pp = [(0.03 * s, 0.19, 1.78), (0.15 * s, 0.33, 1.74), (0.20 * s, 0.44, 1.52), (0.22 * s, 0.47, 1.26)]
    x, y_ = path_bones(nm, pp, 2, 'head'); rb += x; rt.update(y_)
    strip(pp, 0.07, 0.010, tc, chain_w(nm, 2, 'head'), n=12, up=(s, 1, 0.2), team=1, end=lambda t: 0.6 + 0.6 * t)
def flower(M, r, bone, m1=pet, m2=pet2):
    for i in range(6):
        a = TAU * i / 6
        ball((0, 0, 0), (r * 0.36, r * 0.12, r * 0.46), m1 if i % 2 else m2, n=9, m=7, bone=bone, M=M @ Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, 0, r * 0.52)) @ Matrix.Rotation(0.3, 4, 'X'))
    ball((0, -r * 0.12, 0), (r * 0.2, r * 0.13, r * 0.2), cen, n=9, m=6, bone=bone, M=M)
    for i in range(5):
        a = TAU * i / 5
        ball((math.cos(a) * r * 0.16, -r * 0.24, math.sin(a) * r * 0.16), r * 0.05, gld, n=5, m=4, bone=bone, M=M)
flower(Matrix.Translation((0.315, -0.205, 1.60)) @ Matrix.Rotation(0.85, 4, 'Z') @ Matrix.Rotation(-0.35, 4, 'X'), 0.105, 'head')
# body
T = torso(drs, w=0.168, d=0.134, waist=0.80)
def wrapf(u, v):  # crossed bodice, white under green
    a = lerp(-PI / 2 - 0.15, 1.5 * PI - 0.32, u)
    z = lerp(0.96, 0.60, v)
    w = lerp(0.148, 0.182, smooth(v * 2)) * lerp(1, 0.90, smooth((v - 0.4) * 2))
    d = lerp(0.132, 0.152, smooth(v * 2)) * lerp(1, 0.94, smooth((v - 0.4) * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
sheet(wrapf, 30, 8, drs, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.016, flip=True)
for s in (1, -1):  # crossed collars, white then gold-edged
    o = 0.006 if s > 0 else 0.0
    for k, (m, w, dz) in enumerate(((wht, 0.034, 0.018), (drd, 0.036, -0.012), (gld, 0.008, -0.034))):
        tube([(0.115 * s, 0.075, 0.985 + dz), (0.130 * s, -0.055, 0.965 + dz), (0.055 * s, -0.150 - o - 0.004 * k, 0.88 + dz), (-0.055 * s, -0.163 - o - 0.004 * k, 0.775 + dz * 0.8)], (w, 0.010), m, n=8, steps=18, up=(0, -1, 0.5), bone=lambda v, t: torso_w(v))
ball((0, -0.182, 0.848), (0.022, 0.014, 0.027), jad, n=12, m=8, bone='chest')
band((0, -0.182, 0.848), (0.023, 0.028), 0.012, 0.006, gld, bone='chest', n=18, M=Matrix.Translation((0, -0.182, 0.848)) @ Matrix.Rotation(PI / 2, 4, 'X') @ Matrix.Translation((0, 0.182, -0.848)))
# sash and big back bow
band((0, 0, 0.628), (0.170, 0.146), 0.105, 0.014, tc, bone='spine', n=30, team=1)
for z in (0.578, 0.678):
    band((0, 0, z), (0.172, 0.148), 0.014, 0.018, gld, bone='spine', n=30)
tube([(math.cos(TAU * i / 30) * 0.190, math.sin(TAU * i / 30) * 0.166, 0.628) for i in range(31)], 0.0095, gld, n=7, steps=50, up=(0, 0, 1), bone='spine', cap=(0, 0))
bow_knot(Matrix.Translation((0, 0.205, 0.655)) @ Matrix.Rotation(PI, 4, 'Z'), 0.33, 0.19, drd, 'spine', d=0.09)
bw_, bt = path_bones('sash', [(0, 0.225, 0.62), (0.0, 0.33, 0.45), (0.0, 0.37, 0.22)], 2, 'spine')
for s in (1, -1):
    strip([(0.03 * s, 0.22, 0.63), (0.07 * s, 0.325, 0.45), (0.10 * s, 0.372, 0.20)], 0.085, 0.012, drd, chain_w('sash', 2, 'spine'), n=11, up=(0.1 * s, 1, 0), end=lambda t: 0.7 + 0.45 * t)
    strip([(0.03 * s, 0.226, 0.63), (0.07 * s, 0.332, 0.45), (0.10 * s, 0.380, 0.225)], 0.014, 0.012, gld, chain_w('sash', 2, 'spine'), n=11, up=(0.1 * s, 1, 0))
# skirts: two tiers of petals over white
ch = [('dF', math.radians(270), 2), ('dL', math.radians(342), 2), ('dBL', math.radians(54), 2), ('dBR', math.radians(126), 2), ('dR', math.radians(198), 2)]
A = (0.585, 0.255, (0.178, 0.152), (0.325, 0.305))
skirt(wht, A[0] - 0.02, A[1] - 0.045, (0.165, 0.14), (0.31, 0.29), chains=ch, nu=46, nv=6, ragged=0.0, wav=0.06, waves=12, solid=0.010, curve=0.7)
sk = skirt(drs, A[0], A[1], A[2], A[3], chains=ch, nu=60, nv=9, ragged=0.0, wav=0.045, waves=10, solid=0.014, curve=0.7)
skirt(gld, A[1] + 0.012, A[1] - 0.012, (0.323, 0.303), (0.330, 0.310), chains=ch, nu=60, nv=1, wav=0.045, waves=10, solid=0.017, curve=0.7)
for i in range(7):  # overskirt panels
    a = -PI / 2 + TAU * (i + 0.5) / 7
    skirt(drd if i % 2 else drs, A[0] + 0.012, 0.36, (0.186, 0.160), (0.292, 0.272), arc=(a - 0.40, a + 0.40), chains=ch, nu=9, nv=6, wav=0.0, solid=0.013, curve=0.65)
    skirt(gld, 0.368, 0.346, (0.288, 0.268), (0.296, 0.276), arc=(a - 0.41, a + 0.41), chains=ch, nu=9, nv=1, wav=0.0, solid=0.017, curve=0.65)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
flower(Matrix.Translation((0.135, -0.175, 0.60)) @ Matrix.Rotation(0.65, 4, 'Z'), 0.075, 'hips')
for i in range(3):
    tassel((0.135 + 0.018 * i, -0.19 + 0.012 * i, 0.575), 0.10 + 0.02 * i, 0.012, gld if i == 1 else papr, 'hips', knot=gld)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.056, 0.049, 0.045))
    ball((0, 0, -0.018), (0.088, 0.088, 0.086), drs, n=20, m=12, bone=arm_w(L), M=armM(s), flip=s < 0, fn=lambda d: 1 + 0.045 * math.sin(math.atan2(d.y, d.x) * 9))
    band((0, 0, -0.088), (0.064, 0.064), 0.022, 0.012, gld, bone='arm' + L, M=armM(s), flip=s < 0, n=18)
    # wide falling cuffs
    loft([dict(p=(0, 0, -0.175), r=0.056), dict(p=(0, 0, -0.185), r=0.064), dict(p=(0, 0, -0.25), r=0.083), dict(p=(0, 0, -0.325), r=0.118), dict(p=(0, 0, -0.327), r=0.108), dict(p=(0, 0, -0.25), r=0.072)], drd, n=20, bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0), fn=lambda a, t: 1 + 0.05 * math.sin(a * 6) * t)
    band((0, 0, -0.324), (0.112, 0.112), 0.014, 0.010, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=24)
    band((0, 0, -0.180), (0.058, 0.058), 0.018, 0.010, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    fist(s, skn, size=0.92)
    leg(s, wht, r=(0.080, 0.066, 0.056))
    boot(s, bot, plain('sole', '#1a0a0a', rgh=0.6), h=0.27, w=0.072, lg=0.128, lace=gld)
    band((HIP.x * s, 0.004, 0.268), (0.076, 0.078), 0.03, 0.014, bot, bone='shin' + L, n=18)
    band((HIP.x * s, 0.004, 0.286), (0.078, 0.080), 0.010, 0.012, gld, bone='shin' + L, n=18)
# the umbrella: open, carried on her shoulder. bone umb opens nothing, it only spins
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(-22), 4, 'X') @ Matrix.Rotation(math.radians(-14), 4, 'Y')
def umbrella(M, bone, top, k=1.0, nrib=16):
    """Canopy opens along +Z; grip around the origin."""
    R, H, z0 = 0.62 * k, 0.20 * k, 0.80 * k
    def cn(u, v, dz=0.0):
        a = u * TAU
        r = R * v
        sc = 1 - 0.030 * (0.5 - 0.5 * math.cos(a * nrib)) * v
        z = z0 + H * (1 - v ** 1.7) - 0.012 * (0.5 - 0.5 * math.cos(a * nrib)) * v * (1 - v) * 4 + dz
        return Vector((math.cos(a) * r * sc, math.sin(a) * r * sc, z))
    for (v0, v1, m) in ((0.0, 0.50, pap), (0.50, 0.70, papr), (0.70, 1.0, pap)):
        for dz, fl in ((0.004, False), (-0.004, True)):
            sheet(lambda u, v: cn(u, lerp(v0, v1, v), dz), nrib * 4, 4 if v0 else 5, m, bone=bone, su=3.0, sv=0.6, solid=0.0, flip=fl, weld=1e-5, M=M)
    tube([cn(i / (nrib * 4), 1.0) for i in range(nrib * 4 + 1)], 0.0068, gld, n=6, steps=nrib * 8, up=(0, 0, 1), bone=bone, cap=(0, 0), M=M)
    for i in range(nrib):
        u = i / nrib
        tube([cn(u, 0.06 + 0.98 * j / 8, -0.012) for j in range(9)], (0.0062, 0.009), bam, n=6, steps=12, bone=bone, M=M, up=(0, 0, 1))
        p = cn(u, 0.52, -0.018)
        tube([(0, 0, z0 - 0.13 * k), tuple(p)], 0.0052, bam, n=5, steps=3, bone=bone, M=M)
        ball(tuple(cn(u, 1.045, -0.012)), 0.012, gld, n=7, m=5, bone=bone, M=M)
    lathe([(0, z0 - 0.17 * k), (0.026, z0 - 0.17 * k), (0.03, z0 - 0.12 * k), (0.018, z0 - 0.09 * k), (0, z0 - 0.09 * k)], lac, n=16, bone=bone, M=M)
    lathe([(0.0, z0 + H - 0.01), (0.062, z0 + H - 0.018), (0.060, z0 + H + 0.012), (0.030, z0 + H + 0.03), (0.020, z0 + H + 0.055), (0.026, z0 + H + 0.07), (0.013, z0 + H + 0.10), (0.0, z0 + H + 0.12)], gld, n=20, bone=bone, M=M)
    tube([(0, 0, 0.10), (0, 0, z0 + H)], 0.0125, bam, n=9, steps=8, bone=bone, M=M)
    # sword grip
    tube([(0, 0, -0.155), (0, 0, 0.10)], (0.0205, 0.0165), lac, n=12, steps=10, bone=bone, M=M)
    for i in range(9):
        z = -0.135 + i * 0.026
        for d in (1, -1):
            tube([(0.021, -0.006, z), (0.0, -0.0185 * d if d > 0 else 0.0185, z + 0.013), (-0.021, -0.006, z + 0.026)], (0.0065, 0.003), papr, n=5, steps=5, bone=bone, M=M)
    lathe([(0.0, 0.098), (0.020, 0.096), (0.050, 0.100), (0.054, 0.106), (0.050, 0.112), (0.0, 0.114)], gld, n=20, bone=bone, M=M, fn=lambda a, t: 1 + 0.07 * math.cos(a * 4))
    lathe([(0.0, -0.176), (0.018, -0.174), (0.024, -0.160), (0.022, -0.148), (0.0, -0.146)], gld, n=14, bone=bone, M=M)
    tassel(tuple(M @ Vector((0, 0.0, -0.178))), 0.13, 0.013, papr, bone, knot=gld)
if __name__ == '__main__':
    umbrella(M, 'weapR', None)
    done('mae', [weap_bone(-1)] + sb + tb + rb + bw_ + cb, {**st, **tt, **rt, **bt, **tp})
