from wear import *
# Calli, the Ink Scholar: a black bob, round red glasses, navy pleats, a brush as big as she is.
reset()
skn = skin('skin', '#f7dcc4', '#f0a08c')
har = hair('hair', '#08080c', '#2c3046', strands=150, sheen=0.28, rgh=0.42)
nav = cloth('navy', '#24376b', '#111b3a', wear=0.35, folds=1.3, weave=280)
navd = cloth('navyd', '#17244a', '#0a1126', wear=0.35, folds=1.2, weave=280)
wht = cloth('white', '#f2ead9', '#b5a98f', wear=0.3, folds=1.2, weave=320)
gld = gold()
red = plain('redf', '#d8201c', rgh=0.18, wear=0.3)
glas = plain('lens', '#dff0ff', rgh=0.05)
tc = cloth('tc', '#c9c9c9', '#7a7a7a', wear=0.25, weave=320)
ink = plain('ink', '#0a0b12', rgh=0.07)
brs = hair('bristle', '#07070a', '#e9ddc4', strands=360, rgh=0.6)
bam = wood('bam', '#5a1712', '#2a0906', rgh=0.25, wearcol='#c8603a')
pap = plain('pap', '#efe3c4', rgh=0.8, wear=0.2)
lea = leather('lea', '#4a1c14', wearcol='#b0684a')
jad = lensmat('jade', '#0b3f6c', '#7ec8ff', emi=0.35, r=0.03, c=(0, -0.2, 0.86))
soc = cloth('sock', '#0f1220', '#05060c', wear=0.2)

HD = head(skn)
eyes(z=1.295, size=(0.042, 0.070))
neck(skn)
brows(har, w=0.085, h=0.017, z=1.420, tilt=-0.06, d=0.012)
# round red glasses
for s in (1, -1):
    G = Matrix.Translation((0.133 * s, -0.408, 1.292)) @ Matrix.Rotation(0.28 * s, 4, 'Z') @ Matrix.Rotation(PI / 2 + 0.10, 4, 'X')
    tube([(math.cos(TAU * i / 26) * 0.094, math.sin(TAU * i / 26) * 0.094, 0) for i in range(27)], 0.0098, red, n=9, steps=48, up=(0, 0, 1), bone='head', cap=(0, 0), M=G)
    tube([(0.222 * s, -0.385, 1.305), (0.33 * s, -0.28, 1.325), (0.405 * s, -0.10, 1.335)], (0.0075, 0.010), red, n=7, steps=12, bone='head')
    tube([G @ Vector((-0.045 * s - 0.0, 0.055, 0.004)), G @ Vector((-0.022 * s, 0.072, 0.004))], 0.004, glas, n=5, steps=3, bone='head')
tube([(-0.042, -0.428, 1.305), (0, -0.438, 1.318), (0.042, -0.428, 1.305)], 0.0085, red, n=8, steps=7, bone='head')
# the bob: smooth cap, sharp panels to the jaw, blunt fringe
def bobf(d, u, v):
    return 1 + 0.010 * math.sin(u * TAU * 18) + 0.035 * smooth((v - 0.55) / 0.45)
cap(har, grow=1.07, edge=lambda a: 0.76 if math.sin(a) > -0.30 else lerp(0.76, 0.33, smooth((-math.sin(a) - 0.30) / 0.36)), nu=54, nv=18, th=0.030, fn=bobf)
rn = random.Random(2)
for i in range(15):  # blunt ends turned in
    a = math.radians(lerp(-26, 206, i / 14))
    x, y = math.cos(a), math.sin(a)
    lock([(x * 0.425, y * 0.405, 1.33), (x * 0.462, y * 0.44, 1.19), (x * 0.445, y * 0.425, 1.065), (x * 0.375, y * 0.36, 1.005 + 0.012 * (i % 2))], 0.115, 0.05, har, up=(x, y, 0), steps=10, n=9, tip=0.35, shape=lambda t: (0.75 + 0.35 * math.sin(min(1, t * 1.6) * PI / 2)) * (1 - 0.55 * smooth((t - 0.8) / 0.2)))
for i in range(8):
    x = lerp(-0.285, 0.285, i / 7)
    z1 = 1.462 - 0.16 * abs(x) ** 1.5 + 0.008 * (i % 2)
    def sf(x, z, d): return (x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z)
    lock([sf(x * 0.55, 1.70, 0.012), sf(x * 0.9, 1.60, 0.034), sf(x, z1, 0.018)], 0.093, 0.040, har, up=(0, -1, 0.35), steps=9, n=9, shape=lambda t: (0.8 + 0.3 * t) * (1 - 0.45 * smooth((t - 0.85) / 0.15)))
for s in (1, -1):  # sharp front panels
    lock([(0.335 * s, -0.215, 1.52), (0.405 * s, -0.235, 1.33), (0.395 * s, -0.245, 1.12), (0.325 * s, -0.265, 0.985)], 0.115, 0.048, har, up=(s, -0.75, 0), steps=13, n=9, tip=0.12)
# hair ornament: a writing brush through a small bun, ribbon in the side's colour
ball((0, 0.12, 1.80), (0.115, 0.105, 0.085), har, n=20, m=12, fn=lambda d: 1 + 0.03 * math.sin(math.atan2(d.y, d.x) * 7 + d.z * 4))
P = Matrix.Translation((0, 0.12, 1.805)) @ Matrix.Rotation(math.radians(72), 4, 'Y')
tube([(0, 0, -0.24), (0, 0, 0.22)], 0.0125, red, n=9, steps=6, bone='head', M=P)
band((0, 0, 0.215), (0.012, 0.012), 0.03, 0.007, gld, bone='head', n=12, M=P)
tube([(0, 0, 0.225), (0, 0, 0.27), (0, 0, 0.33)], lambda t: 0.020 * (1 - 0.92 * t ** 1.4), brs, n=10, steps=7, bone='head', M=P)
ball((0, 0, -0.245), 0.018, gld, n=9, m=6, bone='head', M=P)
band((0, 0.12, 1.755), (0.098, 0.090), 0.035, 0.014, tc, bone='head', n=22, team=1)
rb, rt = [], {}
for s, nm in ((1, 'rbL'), (-1, 'rbR')):
    pp = [(0.05 * s, 0.215, 1.755), (0.10 * s, 0.37, 1.70), (0.13 * s, 0.475, 1.48), (0.15 * s, 0.51, 1.22)]
    x, y_ = path_bones(nm, pp, 2, 'head'); rb += x; rt.update(y_)
    strip(pp, 0.062, 0.010, tc, chain_w(nm, 2, 'head'), n=12, up=(0.3 * s, 1, 0.2), team=1, end=lambda t: 0.6 + 0.6 * t)
for i in range(3):
    tassel((0.225 + 0.0 * i, 0.09 + 0.02 * i, 1.735 - 0.006 * i), 0.09 + 0.02 * i, 0.010, red, 'head', knot=gld)
# body: crossed robe top
T = torso(nav, w=0.168, d=0.134, waist=0.82)
def wrapf(u, v):
    a = lerp(-PI / 2 - 0.15, 1.5 * PI - 0.32, u)
    z = lerp(0.96, 0.60, v)
    w = lerp(0.150, 0.186, smooth(v * 2)) * lerp(1, 0.92, smooth((v - 0.4) * 2))
    d = lerp(0.134, 0.156, smooth(v * 2)) * lerp(1, 0.95, smooth((v - 0.4) * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
sheet(wrapf, 30, 8, nav, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.016, flip=True)
for s in (1, -1):
    o = 0.006 if s > 0 else 0.0
    for k, (m, w, dz) in enumerate(((wht, 0.034, 0.018), (navd, 0.036, -0.012), (gld, 0.008, -0.034))):
        tube([(0.115 * s, 0.075, 0.985 + dz), (0.132 * s, -0.055, 0.965 + dz), (0.055 * s, -0.154 - o - 0.004 * k, 0.88 + dz), (-0.055 * s, -0.167 - o - 0.004 * k, 0.775 + dz * 0.8)], (w, 0.010), m, n=8, steps=18, up=(0, -1, 0.5), bone=lambda v, t: torso_w(v))
yf = yoke(navd, z0=0.968, z1=0.838, r0=(0.152, 0.146), r1=(0.272, 0.205), arc=(-PI / 2 + 0.62, 1.5 * PI - 0.62), solid=0.014)
tube([yf(i / 40, 0.985) for i in range(41)], 0.0078, gld, n=6, steps=60, up=(0, 0, 1), bone=lambda v, t: yf.bw(v, 0, 0))
ball((0, -0.190, 0.850), (0.024, 0.014, 0.024), jad, n=12, m=8, bone='chest')
# gold belt with a talisman
band((0, 0, 0.612), (0.172, 0.148), 0.072, 0.014, gld, bone='spine', n=30, pw=2.1)
band((0, 0, 0.612), (0.184, 0.160), 0.026, 0.008, navd, bone='spine', n=30, pw=2.1)
plate([(-0.042, -0.05), (0.042, -0.05), (0.052, 0.0), (0.042, 0.05), (-0.042, 0.05), (-0.052, 0.0)], 0.016, gld, 'spine', M=Matrix.Translation((0, -0.182, 0.612)))
ball((0, -0.194, 0.612), (0.026, 0.012, 0.030), jad, n=12, m=8, bone='spine')
# pleats
ch = [('dF', math.radians(270), 2), ('dL', math.radians(342), 2), ('dBL', math.radians(54), 2), ('dBR', math.radians(126), 2), ('dR', math.radians(198), 2)]
A = (0.592, 0.265, (0.178, 0.152), (0.325, 0.305))
np_ = 20
def pleat(mat, z0, z1, r0, r1, solid, amp=0.055):
    def f(u, v):
        a = u * TAU
        ph = (u * np_) % 1
        k = 1 + amp * (0.5 - ph) * 2 * v ** 0.6
        r = (lerp(r0[0], r1[0], v ** 0.75) * k, lerp(r0[1], r1[1], v ** 0.75) * k)
        return Vector((math.cos(a) * r[0], math.sin(a) * r[1], lerp(z0, z1, v)))
    def bw(v, a, b):
        best = sorted(ch, key=lambda c: abs((math.atan2(v.y, v.x) - c[1] + PI) % TAU - PI))[:2]
        d = [abs((math.atan2(v.y, v.x) - c[1] + PI) % TAU - PI) for c in best]
        w0 = 1 - d[0] / (d[0] + d[1] + 1e-6)
        t = clamp((z0 - v.z) / (z0 - z1))
        out = []
        for c, w in zip(best, (w0, 1 - w0)):
            if t < 0.15: out.append(('hips', w))
            else:
                q = clamp((t - 0.15) / 0.85) * 2
                i = min(1, int(q))
                out.append((f'sp_{c[0]}_{i}', w))
        return out
    sheet(f, np_ * 4, 7, mat, bone=bw, su=2.4, sv=0.5, solid=solid, flip=True, weld=1e-5)
pleat(wht, A[0] - 0.02, A[1] - 0.030, (0.165, 0.14), (0.312, 0.292), 0.010)
pleat(nav, A[0], A[1], A[2], A[3], 0.014)
for z, m in ((0.022, gld), (0.052, wht)):
    pleat(m, A[1] + z + 0.010, A[1] + z, (0.323 - z * 0.42, 0.303 - z * 0.42), (0.328 - z * 0.42, 0.308 - z * 0.42), 0.018, amp=0.054)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# the talisman book on a cord at her hip
BK = Matrix.Translation((0.215, -0.10, 0.50)) @ Matrix.Rotation(PI / 2 - 0.35, 4, 'Z') @ Matrix.Rotation(0.12, 4, 'Y')
box((0, 0, 0), (0.115, 0.044, 0.15), pap, 'hips', bevel=0.004, M=BK)
for y in (-0.026, 0.026):
    box((0, y, 0), (0.125, 0.010, 0.162), lea, 'hips', bevel=0.004, M=BK)
box((-0.058, 0, 0), (0.012, 0.060, 0.162), lea, 'hips', bevel=0.004, M=BK)
for s1 in (1, -1):
    for s2 in (1, -1):
        box((0.052 * s1, -0.030, 0.068 * s2), (0.026, 0.008, 0.026), gld, 'hips', bevel=0.003, seg=1, M=BK)
tube([(math.cos(TAU * i / 18) * 0.026, -0.033, math.sin(TAU * i / 18) * 0.026) for i in range(16)], 0.0045, gld, n=6, steps=22, bone='hips', M=BK)
for i in range(3):  # paper charms hanging out of it
    plate([(-0.016, -0.055), (0.016, -0.055), (0.016, 0.045), (-0.016, 0.045)], 0.004, pap, 'hips', bevel=0.001, seg=1, M=BK @ Matrix.Translation((0.01 + 0.03 * (i - 1), 0.0, -0.10 - 0.012 * i)) @ Matrix.Rotation(0.12 * (i - 1), 4, 'Y'))
    box((0.01 + 0.03 * (i - 1), -0.004, -0.115 - 0.012 * i), (0.006, 0.004, 0.05), red, 'hips', bevel=0.001, seg=1, M=BK)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.056, 0.049, 0.045))
    # long square sleeves, white lined, gold edged
    def slv(a, t): return 1 + 0.03 * math.sin(a * 5 + t * 5)
    sleeve(s, nav, [(0.0, 0.080), (0.08, 0.084), (0.17, 0.100), (0.26, 0.126), (0.335, 0.150)], fn=slv, n=20)
    loft([dict(p=(0, 0, -0.28), r=0.118), dict(p=(0, 0, -0.350), r=0.142), dict(p=(0, 0, -0.351), r=0.130), dict(p=(0, 0, -0.27), r=0.09)], wht, n=20, bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0))
    band((0, 0, -0.327), (0.146, 0.146), 0.016, 0.010, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=24)
    fist(s, skn, size=0.92)
    leg(s, soc, r=(0.080, 0.066, 0.057))
    boot(s, lea, plain('sole', '#120808', rgh=0.6), h=0.10, w=0.070, lg=0.126)
    band((HIP.x * s, 0.004, 0.118), (0.068, 0.072), 0.018, 0.010, gld, bone='shin' + L, n=18)
    band((HIP.x * s, 0.004, 0.30), (0.074, 0.074), 0.022, 0.010, wht, bone='leg' + L, n=18)
# the great brush, wet end up and forward
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(63), 4, 'X')
tube([(0, 0, -0.52), (0, 0, -0.10), (0, 0, 0.62)], lambda t: 0.0215 + 0.003 * math.sin(t * PI), bam, n=12, steps=14, bone='weapR', M=M)
for z in (-0.40, -0.14, 0.13, 0.36, 0.52):
    band((0, 0, z), (0.0235, 0.0235), 0.018, 0.006, gld, bone='weapR', n=14, M=M)
lathe([(0.0, 0.58), (0.024, 0.58), (0.030, 0.60), (0.056, 0.67), (0.064, 0.70), (0.066, 0.735), (0.060, 0.75), (0.0, 0.75)], gld, n=22, bone='weapR', M=M)
band((0, 0, 0.705), (0.064, 0.064), 0.018, 0.007, red, bone='weapR', n=22, M=M)
bz = [(0, 0, 0.735), (0, 0.0, 0.84), (0.0, -0.02, 0.96), (0.0, -0.065, 1.09)]
tube(bz, lambda t: 0.074 * (math.sin(min(1, t * 2.0 + 0.55) * PI / 2)) * (1 - 0.985 * smooth((t - 0.30) / 0.70)), brs, n=16, steps=16, bone='weapR', M=M, fn=lambda a, t: 1 + 0.05 * math.sin(a * 8 + t * 6))
tube([(0, -0.004, 0.875), (0.0, -0.022, 0.965), (0.0, -0.067, 1.098)], lambda t: 0.0665 * (1 - 0.97 * smooth(t)) + 0.0012, ink, n=16, steps=12, bone='weapR', M=M, fn=lambda a, t: 1 + 0.06 * math.sin(a * 5 + t * 9))
for i, (y, z, r) in enumerate(((-0.05, 0.90, 0.013), (0.052, 0.925, 0.010), (-0.06, 0.985, 0.009))):
    ball((0.03 * (1 if i % 2 else -1), y, z), (r, r, r * 1.5), ink, n=8, m=6, bone='weapR', M=M)
ball((0, 0, -0.53), (0.026, 0.026, 0.022), gld, n=12, m=8, bone='weapR', M=M)
tassel(tuple(M @ Vector((0, 0.0, -0.545))), 0.13, 0.013, red, 'weapR', knot=gld)
done('calli', [weap_bone(-1)] + rb + cb, {**rt, **tp})
