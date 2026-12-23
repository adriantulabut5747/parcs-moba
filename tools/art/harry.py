from wear import *
# Harry, the Lamplighter Fisherman: yellow oilskins gone dark with cave water, a lamp on his hat, a storm lantern in his fist.
reset()
skn = skin('skin', '#c99273', '#a2503a', spots=0.4, spotcol='#7a4a34', stubble='#9a978c')
gry = hair('gray', '#6b6b68', '#cfccc2', strands=260, sheen=0.25, rgh=0.55)
oil = leather('oil', '#d79a1c', rgh=0.34, wear=0.55, wearcol='#fbe08a', crease=1.4)
oild = leather('oild', '#b07a14', rgh=0.4, wear=0.5, wearcol='#f3d070', crease=1.4)
patch = cloth('patch', '#3c5a5e', '#1f3338', wear=0.4)
knit = cloth('knit', '#24343c', '#121c21', weave=110, wear=0.4, folds=0.6, h=0.004)
wad = leather('wad', '#232b2c', rgh=0.35, wear=0.5, wearcol='#5a6a66')
brs = metal('brass', '#c08a34', rgh=0.3, wearcol='#ffe3a0', grime=0.9)
irn = metal('iron', '#454b50', rgh=0.42, grime=1.1)
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.4)
rp = rope_mat('rope', '#b79a66', '#4f3c1f')
wd = wood('rod', '#6b3a1c', '#2c1509', rgh=0.35, wearcol='#c08a50')
bone_ = plain('bone', '#e6dcc0', rgh=0.4)
glass = plain('glass', '#ffcf6a', rgh=0.15, emi=1.4, ao=0, bump=0)
wed = plain('weed', '#3f6b34', rgh=0.45, wear=0.2)
fsh = plain('fish', '#a9c4c8', rgh=0.22, met=0.35, wear=0.3)
eye_ = plain('eye', '#0b0a0c', rgh=0.1)
crk = plain('cork', '#c08650', rgh=0.8)
red = plain('red', '#c23a22', rgh=0.35)

HD = head(skn)
eyes(z=1.30)
neck(knit)
ball((0, -0.402, 1.225), (0.040, 0.042, 0.036), skn, n=14, m=9)
brows(gry, w=0.12, h=0.036, z=1.40, x=0.125, tilt=-0.10, d=0.034)
rn = random.Random(8)
# long hair, parted by the hat, to his shoulders
for row, (z, l, n) in enumerate(((1.42, 0.40, 13), (1.34, 0.46, 11))):
    for i in range(n):
        a = math.radians(lerp(-22, 202, i / (n - 1))) + rn.uniform(-0.05, 0.05)
        x, y = math.cos(a), math.sin(a); k = rn.uniform(0.86, 1.12); r = 0.38 + 0.012 * row
        w2 = rn.uniform(-0.1, 0.1)
        lock([(x * r * 0.97, y * r * 0.95, z), (x * (r + 0.055), y * (r + 0.04), z - l * 0.4), (math.cos(a + w2) * (r + 0.03), math.sin(a + w2) * (r + 0.02), z - l * 0.72 * k), (math.cos(a + w2) * (r - 0.02), math.sin(a + w2) * (r + 0.01), z - l * k)], 0.10, 0.042, gry, up=(x, y, 0.1), steps=10, n=8, tip=0.05)
# moustache and jaw fuzz
for s in (1, -1):
    lock([(0.010 * s, -0.405, 1.175), (0.075 * s, -0.42, 1.158), (0.14 * s, -0.385, 1.105), (0.16 * s, -0.365, 1.05)], 0.044, 0.03, gry, up=(0, -1, 0.2), steps=11, n=9)
# sou'wester
H0 = Matrix.Translation((0, 0.015, 1.555)) @ Matrix.Rotation(math.radians(6), 4, 'X')
def brim(u, v):
    a = u * TAU
    ca, sa = math.cos(a), math.sin(a)
    back = smooth((sa + 0.35) / 1.2)
    ext = lerp(0.185, 0.36, back)
    r = 0.345 + ext * v
    z = 0.012 - 0.10 * v * v * (0.7 + 0.3 * abs(ca)) - back * 0.20 * v ** 1.5 + 0.05 * smooth((-sa - 0.3) / 0.7) * v ** 2
    z += 0.006 * math.sin(a * 9) * v
    return Vector((ca * r * 1.03, sa * r, z))
sheet(brim, 52, 7, oil, bone='head', su=2.4, sv=0.3, solid=0.018, flip=False, weld=1e-5, M=H0)
for v, m in ((0.55, oild), (0.985, oild)):
    tube([brim(i / 52, v) + Vector((0, 0, 0.004)) for i in range(53)], 0.0075 if v < 0.9 else 0.014, m, n=8, steps=104, up=(0, 0, 1), bone='head', cap=(0, 0), M=H0)
def crown(u, v):
    a = u * TAU
    k = 1 - v
    r = 0.352 * math.sin(min(1, k * 1.0) * PI / 2) ** 0.72
    sg = 1 + 0.022 * abs(math.sin(a * 3)) * math.sin(k * PI)
    return Vector((math.cos(a) * r * 1.03 * sg, math.sin(a) * r * sg, 0.31 * math.sin(v * PI / 2) + 0.0))
sheet(crown, 48, 10, oil, bone='head', su=2.0, sv=0.5, solid=0.0, flip=False, weld=1e-5, M=H0)
for i in range(6):
    a = TAU * i / 6
    tube([crown(a / TAU, 0.05 + 0.9 * j / 10) * 1.004 for j in range(11)], 0.0068, oild, n=6, steps=14, bone='head', M=H0)
ball((0, 0, 0.312), (0.026, 0.026, 0.014), brs, n=12, m=6, bone='head', M=H0)
band((0, 0, 0.022), (0.352, 0.345), 0.042, 0.010, wad, bone='head', n=36, M=H0)
# hat lamp
L0 = H0 @ Matrix.Translation((0, -0.355, 0.095)) @ Matrix.Rotation(PI / 2 - 0.12, 4, 'X')
lathe([(0.0, -0.05), (0.032, -0.05), (0.036, -0.02), (0.045, 0.0), (0.072, 0.03), (0.08, 0.045), (0.078, 0.055), (0.066, 0.05), (0.0, 0.03)], brs, n=22, bone='head', M=L0)
ball((0, 0, 0.045), (0.060, 0.060, 0.020), glass, n=18, m=8, bone='head', M=L0)
band((0, 0, 0.052), (0.066, 0.066), 0.014, 0.014, brs, bone='head', n=20, M=L0)
tube([(0, 0.055, -0.03), (0, 0.08, 0.0), (0, 0.075, 0.03)], 0.012, brs, n=8, steps=7, bone='head', M=L0)
for s in (1, -1):
    tube([(0.345 * s, 0.0, 0.03), (0.35 * s, -0.09, 0.05), (0.25 * s, -0.27, 0.07), (0.05 * s, -0.36, 0.075)], (0.013, 0.006), wad, n=6, steps=14, bone='head', M=H0, up=(0, 0, 1))
# a hook and fly in the hatband
fishhook(H0 @ Matrix.Translation((0.27, -0.255, 0.05)) @ Matrix.Rotation(0.8, 4, 'Z'), 0.022, 0.005, irn, 'head')
for i in range(4):
    lock([(0.262, -0.262, 0.05), (0.275 + 0.008 * i, -0.285, 0.065 + 0.012 * i), (0.28 + 0.014 * i, -0.30, 0.055 + 0.026 * i)], 0.016, 0.006, red if i % 2 else wed, bone='head', M=H0, steps=5, n=5)

# body: oilskin coat over a thick jersey
T = torso(knit, w=0.198, d=0.158, waist=0.98)
scarf(knit, z=0.975, r=(0.16, 0.155), fat=0.06, turns=2)
def coat(u, v):
    a = lerp(-PI / 2 + 0.16, 1.5 * PI - 0.02, u)
    z = lerp(0.95, 0.56, v)
    w = lerp(0.168, 0.236, smooth(v * 2.1))
    d = lerp(0.145, 0.20, smooth(v * 2.1))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
V = sheet(coat, 32, 9, oil, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.4, solid=0.024, flip=True)
tube([coat(1.0, i / 12) + Vector((0.004, -0.014, 0)) for i in range(13)], (0.013, 0.010), oild, n=7, steps=18, bone=lambda v, t: torso_w(v))
ch = [('ctL', math.radians(20), 2), ('ctB', math.radians(90), 2), ('ctR', math.radians(160), 2)]
A = (0.60, 0.20, (0.232, 0.198), (0.335, 0.315))
skirt(oil, A[0], A[1], A[2], A[3], arc=(-PI / 2 + 0.30, 1.5 * PI - 0.26), chains=ch, nu=40, nv=9, ragged=0.035, wav=0.035, waves=7, seed=2, solid=0.018, legw=0.45)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# storm flaps on the shoulders and toggles
yf = yoke(oild, z0=0.965, z1=0.845, r0=(0.165, 0.155), r1=(0.285, 0.218), arc=(-PI / 2 + 0.30, 1.5 * PI - 0.30), solid=0.016)
tube([yf(i / 40, 0.985) for i in range(41)], 0.0085, wad, n=6, steps=60, up=(0, 0, 1), bone=lambda v, t: yf.bw(v, 0, 0))
for i in range(4):
    z = 0.875 - i * 0.083
    p = stick(V, (0.0, -0.4, z), 0.006)
    tube([(-0.055, 0.0, 0), (0, -0.012, 0.006), (0.055, 0.0, 0)], 0.0072, rp, n=6, steps=8, bone=lambda v, t: torso_w(v), M=p)
    tube([(-0.03, -0.018, 0.0), (0.03, -0.018, 0.0)], lambda t: 0.0135 * (0.6 + 0.4 * math.sin(t * PI)), bone_, n=9, steps=7, bone=lambda v, t: torso_w(v), M=p)
pt = stick(V, (0.15, -0.25, 0.80), 0.004, roll=0.12)
plate([(-0.042, -0.038), (0.042, -0.040), (0.038, 0.038), (-0.04, 0.036)], 0.012, patch, 'chest', M=pt)
for q in range(4):
    for r in (-1, 1):
        box((-0.03 + q * 0.02, -0.010, 0.038 * r), (0.0045, 0.006, 0.017), rp, 'chest', bevel=0.0015, seg=1, M=pt)
# belt in the side's colour
band((0, 0, 0.585), (0.245, 0.210), 0.056, 0.016, tc, bone='hips', n=32, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.230, 0.585)), 0.095, 0.072, brs, 'hips')
for a in (0.9, 2.3, 3.9, 5.5):
    box((0, 0, 0), (0.026, 0.022, 0.066), oild, 'hips', bevel=0.005, M=Matrix.Translation((math.cos(a) * 0.256, math.sin(a) * 0.220, 0.585)) @ Matrix.Rotation(a + PI / 2, 4, 'Z'))
# net bag with two cave fish at the right hip, cork floats
NB = Matrix.Translation((-0.262, -0.06, 0.50)) @ Matrix.Rotation(-1.25, 4, 'Z')
for k, (x, z, r) in enumerate(((-0.015, -0.07, 0.35), (0.028, -0.095, -0.3))):
    q = NB @ Matrix.Translation((x, 0, z)) @ Matrix.Rotation(r, 4, 'Y')
    ball((0, 0, 0), (0.030, 0.022, 0.082), fsh, n=12, m=10, bone='hips', M=q, fn=lambda d: 1 - 0.25 * smooth(d.z))
    ball((0, 0, 0.085), (0.036, 0.007, 0.026), fsh, n=8, m=5, bone='hips', M=q)
    ball((0.016, -0.018, -0.052), 0.008, eye_, n=7, m=5, bone='hips', M=q)
for i in range(10):
    a = TAU * i / 10
    for d in (1, -1):
        tube([(math.cos(a + d * t * 1.3) * 0.070 * math.sin(PI * (0.15 + 0.85 * t)) ** 0.6, math.sin(a + d * t * 1.3) * 0.045 * math.sin(PI * (0.15 + 0.85 * t)) ** 0.6, 0.02 - 0.21 * t) for t in (0, .2, .4, .6, .8, .97)], 0.0034, rp, n=4, steps=9, bone='hips', M=NB)
band((0, 0, 0.022), (0.036, 0.026), 0.018, 0.008, rp, bone='hips', n=14, M=NB)
for i, (x, z) in enumerate(((0.06, 0.0), (0.075, -0.05))):
    ball((x, -0.03, z), (0.02, 0.02, 0.026), red if i else crk, n=10, m=7, bone='hips', M=NB)
# rope coil on the other hip, harpoon head hanging
coil((0.262, 0.03, 0.475), 0.082, 0.0125, rp, 'hips', turns=4, M=Matrix.Translation((0.262, 0.03, 0.475)) @ Matrix.Rotation(PI / 2, 4, 'Y') @ Matrix.Translation((-0.262, -0.03, -0.475)))
fishhook(Matrix.Translation((0.215, -0.17, 0.565)) @ Matrix.Rotation(0.5, 4, 'Z'), 0.036, 0.009, irn, 'hips')
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.068, 0.06, 0.054))
    sleeve(s, oil, [(0.0, 0.088), (0.07, 0.09), (0.15, 0.088), (0.22, 0.086), (0.285, 0.088)], fn=lambda a, t: 1 + 0.035 * math.sin(a * 3 + t * 14), n=18)
    band((0, 0, -0.268), (0.089, 0.089), 0.045, 0.012, oild, bone='fore' + L, M=armM(s), flip=s < 0, n=18)
    band((0, 0, -0.305), (0.066, 0.066), 0.03, 0.014, knit, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    fist(s, wad)
    leg(s, wad, r=(0.115, 0.10, 0.092), puff=lambda t: 1 + 0.04 * math.sin(t * 26))
    boot(s, wad, plain('sole', '#14110f', rgh=0.8), h=0.23, w=0.088, lg=0.145)
    band((HIP.x * s, 0.01, 0.235), (0.102, 0.102), 0.022, 0.012, oild, bone='shin' + L, n=18)
    for i in range(3):
        a = rn.uniform(-2.6, -0.4)
        x, y = HIP.x * s + math.cos(a) * 0.095, math.sin(a) * 0.098
        z = rn.uniform(0.17, 0.26)
        tube([(x, y, z), (x * 1.02, y - 0.012, z - 0.05), (x, y - 0.008, z - 0.11)], lambda t: (0.015 * (1 - 0.8 * t), 0.004), wed, n=5, steps=6, bone='shin' + L, up=(math.cos(a), math.sin(a), 0))
# rod: cork grip, brass reel, long bend, line and hook
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(66), 4, 'X')
def bendz(t): return Vector((0, -0.16 * t ** 2.4, lerp(-0.26, 1.06, t)))
tube([bendz(i / 14) for i in range(15)], lambda t: 0.0165 * (1 - 0.74 * t), wd, n=9, steps=32, bone='weapR', M=M)
for z0, z1 in ((-0.27, -0.13), (-0.04, 0.10)):
    lathe([(0, z0), (0.021, z0), (0.0255, z0 + 0.012), (0.0235, (z0 + z1) / 2), (0.0255, z1 - 0.012), (0.019, z1), (0, z1)], crk, n=14, bone='weapR', M=M)
for z in (-0.275, -0.125, 0.105):
    band((0, 0, z), (0.021, 0.021), 0.016, 0.007, brs, bone='weapR', n=14, M=M)
RL = M @ Matrix.Translation((0, 0.062, 0.155)) @ Matrix.Rotation(PI / 2, 4, 'Y')
lathe([(0, -0.032), (0.050, -0.032), (0.053, -0.026), (0.050, -0.02), (0.028, -0.018), (0.028, 0.018), (0.050, 0.02), (0.053, 0.026), (0.050, 0.032), (0, 0.032)], brs, n=22, bone='weapR', M=RL)
lathe([(0.027, -0.018), (0.041, -0.017), (0.043, 0), (0.041, 0.017), (0.027, 0.018)], rp, n=18, bone='weapR', M=RL)
tube([(0, 0, 0.032), (0, 0, 0.046), (0.03, 0.02, 0.048), (0.036, 0.024, 0.072)], 0.007, irn, n=7, steps=9, bone='weapR', M=RL)
box((0, 0.028, 0.155), (0.018, 0.05, 0.03), brs, 'weapR', bevel=0.004, M=M)
for t in (0.45, 0.62, 0.77, 0.90, 1.0):
    p = bendz(t)
    lathe([(0.010, -0.002), (0.0135, -0.002), (0.0135, 0.002), (0.010, 0.002), (0.010, -0.002)], brs, n=10, bone='weapR', M=M @ Matrix.Translation(p + Vector((0, 0.018, 0))))
    band(tuple(p), (0.012 * (1.3 - t * 0.6),) * 2, 0.018, 0.004, rp, bone='weapR', n=8, M=M)
tube([(0, 0.075, 0.17)] + [bendz(t) + Vector((0, 0.018, 0)) for t in (0.45, 0.62, 0.77, 0.90, 1.0)], 0.0022, bone_, n=4, steps=24, bone='weapR', M=M)
# lantern in the left hand, swinging on its own bone
hl = hand_m(1) @ Vector((0, 0, -0.045))
lb, lt = path_bones('lamp', [tuple(hl), (hl.x, hl.y, hl.z - 0.2)], 1, 'handL')
lantern(Matrix.Translation(hl) @ Matrix.Rotation(PI / 4 * 0, 4, 'Z'), 'sp_lamp_0', irn, glass, brs, k=1.18)
done('harry', [weap_bone(-1)] + cb + lb, {**tp, **lt})
