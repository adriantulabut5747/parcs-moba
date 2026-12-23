from wear import *
# Ken, the Trapper: a flat stiff brim of oiled hide, smoked-hide duster with fringe, net and rope, a hatchet in each hand.
reset()
skn = skin('skin', '#d99a6c', '#b9553a', stubble='#3a2418')
hide = leather('hide', '#8a5a33', rgh=0.66, wearcol='#d0a069', crease=0.8)
oil = leather('oil', '#3a2619', rgh=0.4, wearcol='#94673f')
shirt = cloth('shirt', '#5b2a20', '#2c120e', wear=0.35, folds=1.2, stripe=('#2a1512', 13, 'X', 0.8))
trs = cloth('trs', '#231d1a', '#110e0c', wear=0.45, folds=1.3)
red = cloth('red', '#b3231c', '#5e0f0d', wear=0.4, folds=0.6)
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.4)
gld = metal('brass', '#b98a3c', rgh=0.34, wearcol='#f3d391')
stl = metal('steel', '#c9d0d8', rgh=0.22, grime=0.4, dent=0.4)
iron = metal('iron', '#40403f', rgh=0.5)
hr = hair('hair', '#170d08', '#5a3521')
fr = fur('fur', '#4a3524', '#c9ae8c')
rp = rope_mat('rope', '#b3925c', '#4a3518')
hik = wood('hik', '#a9794a', '#6b4526')
horn = plain('horn', '#d8c6a0', rgh=0.35, wear=0.5, bump=0.8, scale=16)
bone_ = plain('bone', '#e6dcc4', rgh=0.5)

head(skn)
eyes(z=1.315)
brows(hr, z=1.405, tilt=-0.05, h=0.028)
neck(skn)
cap(hr, grow=1.05, edge=lambda a: 0.60 if math.sin(a) > -0.2 else 0.36, nv=10, fn=lambda d, u, v: 1 - 0.07 * smooth((d.z - 0.4) / 0.25))
nape(hr, z=(1.36, 1.2, 1.04), n=9, w=0.085)
for s in (1, -1):
    lock([(0.35 * s, -0.14, 1.50), (0.415 * s, -0.16, 1.36), (0.40 * s, -0.17, 1.19)], 0.07, 0.03, hr, up=(s, -0.3, 0))
# the hat: flat brim, low creased crown
H = Matrix.Translation((0, 0.02, 1.575)) @ Matrix.Rotation(math.radians(-8), 4, 'X')
def brim(u, v):
    a = u * TAU
    r = lerp(0.36, 0.625, v)
    z = -0.012 * v + 0.045 * v * v * abs(math.cos(a)) ** 3 - 0.03 * v * v * max(0, -math.sin(a)) ** 2
    return Vector((math.cos(a) * r, math.sin(a) * r * 0.98, z))
sheet(brim, 48, 6, oil, bone='head', su=3.0, sv=0.27, solid=0.018, M=H, flip=False, weld=1e-5, offset=0)
tube([brim(i / 48, 1) for i in range(49)], (0.011, 0.014), hide, n=7, steps=64, up=(0, 0, 1), bone='head', cap=(0, 0), M=H)
def crown(a, t):
    return 1 - 0.05 * t * abs(math.sin(a))
def dent(u, v):
    a = u * TAU
    if v < 0.62:
        k = v / 0.62
        r = lerp(0.372, 0.305, k ** 1.3)
        z = lerp(0.0, 0.225, k)
    else:
        k = (v - 0.62) / 0.38
        r = lerp(0.297, 0.0, k)
        z = 0.232 - 0.055 * smooth(k * 1.4) + 0.02 * math.sin(k * PI)
    x, y = math.cos(a) * r, math.sin(a) * r * 0.97
    pinch = 0.03 * math.exp(-((x / 0.09) ** 2)) * smooth((-y - 0.08) / 0.12) * smooth((z - 0.05) / 0.1)
    return Vector((x, y + pinch, z - 0.022 * math.exp(-(x / 0.07) ** 2) * smooth(z / 0.2)))
sheet(dent, 44, 16, oil, bone='head', su=1.9, sv=0.5, solid=0.0, M=H, flip=False, weld=1e-4)
band((0, 0, 0.04), (0.366, 0.355), 0.062, 0.012, red, bone='head', n=40, M=H)
for z in (0.014, 0.066):
    band((0, 0, z), (0.375, 0.364), 0.007, 0.006, bone_, bone='head', n=40, M=H)
bow_knot(H @ Matrix.Translation((0.05, 0.372, 0.04)) @ Matrix.Rotation(PI, 4, 'Z'), 0.12, 0.06, red, 'head')
F0 = H @ Matrix.Translation((0.365, 0.04, 0.05)) @ Matrix.Rotation(math.radians(158), 4, 'X') @ Matrix.Rotation(math.radians(90), 4, 'Z')
fe = plain('fea', '#efe6d2', rgh=0.8); fd = plain('fed', '#4a2f1d', rgh=0.8)
feather(F0, 0.34, 0.075, fe, 'head', bend=0.25, quill=bone_)
feather(F0 @ Matrix.Translation((0.03, 0.012, 0.0)) @ Matrix.Rotation(0.22, 4, 'Y'), 0.26, 0.065, fd, 'head', bend=0.25, quill=bone_)
# body
T = torso(shirt, w=0.182, d=0.142)
# neckerchief
def nk(u, v):
    a = lerp(-PI / 2 - 1.35, -PI / 2 + 1.35, u)
    dr = math.cos((u - 0.5) * PI)
    r = lerp(0.145, 0.19, v)
    return Vector((math.cos(a) * r, math.sin(a) * (r - 0.0) - 0.02 * v, 0.985 - v * (0.03 + 0.17 * dr ** 1.5)))
sheet(nk, 18, 6, red, bone='chest', su=0.5, sv=0.2, solid=0.012, flip=True)
scarf(red, z=0.985, r=(0.143, 0.138), fat=0.05, turns=1)
# duster
def coat_b(u, v):
    a = lerp(-PI / 2 + 0.42, 1.5 * PI - 0.42, u)
    z = lerp(0.955, 0.56, v)
    w = lerp(0.158, 0.216, smooth(v * 2.4)) * lerp(1, 0.95, smooth((v - 0.5) * 2))
    d = lerp(0.135, 0.176, smooth(v * 2.2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
C = sheet(coat_b, 32, 9, hide, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.02, flip=True)
for s in (1, -1):  # lapels and collar
    def lp(u, v, s=s):
        p = coat_b(0.0 if s > 0 else 1.0, v * 0.72)
        w = 0.075 * math.sin((1 - v) ** 0.7 * PI * 0.62 + 0.15)
        return Vector((p.x + s * (u * w - 0.006), p.y - 0.018 - 0.012 * math.sin(u * PI) + 0.045 * u * abs(p.x), p.z + 0.012 * u))
    sheet(lp, 4, 10, oil, bone=lambda v, a, b: torso_w(v), su=0.08, sv=0.3, solid=0.012, flip=s > 0)
def collar(u, v):
    a = lerp(-0.55, PI + 0.55, u)
    r = lerp(0.165, 0.205, v)
    return Vector((math.cos(a) * r, math.sin(a) * r * 0.95, lerp(0.955, 1.02, v) - 0.05 * v * v))
sheet(collar, 24, 4, oil, bone='chest', su=0.6, sv=0.07, solid=0.016, flip=True)
ch = [('tL', math.radians(12), 2), ('tBL', math.radians(66), 2), ('tBR', math.radians(114), 2), ('tR', math.radians(168), 2)]
A = (0.60, 0.155, (0.212, 0.178), (0.345, 0.315))
for a0, a1, sd in ((-32, 86, 3), (94, 212, 4)):
    skirt(hide, A[0], A[1], A[2], A[3], arc=(math.radians(a0), math.radians(a1)), chains=ch, nu=18, nv=9, ragged=0.06, wav=0.03, waves=6, seed=2, solid=0.016)
    skirt(shirt, A[0] - 0.01, A[1] + 0.02, (0.203, 0.169), (0.333, 0.303), arc=(math.radians(a0 + 2), math.radians(a1 - 2)), chains=ch, nu=14, nv=6, wav=0.03, waves=6, seed=2, solid=0.0)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# a yoke of hide over the shoulders, fringed all round
yf = yoke(hide, z0=0.972, z1=0.80, r0=(0.155, 0.147), r1=(0.292, 0.225), arc=(-PI / 2 + 0.34, 1.5 * PI - 0.34), solid=0.016)
for i in range(46):
    p = yf(i / 45, 0.96)
    b = yf.bw(p, 0, 0)
    o = Vector((p.x, p.y * 1.3, 0)).normalized()
    l = 0.066 + 0.014 * ((i * 7) % 3)
    tube([p, p + o * 0.008 + Vector((0, 0, -l * 0.5)), p + o * 0.004 + Vector((0, 0, -l))], lambda t: (0.0072 * (1 - 0.35 * t), 0.0022), hide, n=5, steps=4, up=tuple(o), pw=4, bone=lambda v, t, b=b: b)
tube([yf(i / 40, 0.93) + Vector((0, 0, 0.004)) for i in range(41)], (0.0085, 0.006), oil, n=6, steps=60, up=(0, 0, 1), bone=lambda v, t: yf.bw(v, 0, 0))
# belt in the side's colour
band((0, 0, 0.60), (0.222, 0.188), 0.05, 0.014, tc, bone='hips', n=30, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.205, 0.60)), 0.075, 0.058, gld, 'hips')
for x, w in ((0.13, 0.07), (-0.13, 0.07)):
    pouch(Matrix.Translation((x, -0.172, 0.565)) @ Matrix.Rotation(0.55 * (1 if x > 0 else -1), 4, 'Z'), (w, 0.045, 0.088), oil, 'hips', gld)
# steel teeth of a small snare on the belt, a powder horn, a rope coil
hn = [(-0.215, -0.03, 0.56), (-0.25, -0.09, 0.50), (-0.235, -0.16, 0.455), (-0.19, -0.20, 0.45)]
tube(hn, lambda t: 0.034 * (1 - 0.72 * t), horn, n=12, steps=12, bone='hips')
ball(hn[0], (0.036, 0.036, 0.036), gld, n=12, m=7, bone='hips')
ball(hn[-1], 0.0125, gld, n=8, m=5, bone='hips')
strap(C, [(0.13, 0.12, 0.93), (0.135, -0.04, 0.96), (0.09, -0.15, 0.88), (-0.02, -0.19, 0.76), (-0.13, -0.16, 0.66), (-0.2, -0.05, 0.6)], 0.03, 0.01, oil, bone=lambda v, i: torso_w(v), steps=26)
coil((0, 0, 0), 0.085, 0.0125, rp, 'hips', turns=4, M=Matrix.Translation((0.262, 0.03, 0.50)) @ Matrix.Rotation(PI / 2 - 0.12, 4, 'Z') @ Matrix.Rotation(0.12, 4, 'X'))
# the net rolled on his back, weights hanging
N0 = Matrix.Translation((0, 0.255, 0.80)) @ Matrix.Rotation(math.radians(16), 4, 'Y')
rn = random.Random(7)
def netr(a, t): return 1 + 0.06 * math.sin(a * 3 + t * 20) + 0.04 * math.sin(a * 7 - t * 31)
loft([dict(p=(x, 0, 0), r=r, rot=frame((1, 0, 0), (0, 0, 1))) for x, r in ((-0.27, 0.02), (-0.255, 0.05), (-0.2, 0.066), (-0.1, 0.07), (0, 0.066), (0.1, 0.071), (0.2, 0.066), (0.255, 0.05), (0.27, 0.02))], cloth('netc', '#5b4a30', '#2a2012', weave=150, h=0.004), n=16, bone='chest', M=N0, fn=netr)
for k in range(9):  # mesh over the roll
    for sg in (1, -1):
        tube([(-0.24 + 0.06 * k + sg * 0.03 * math.sin(j / 10 * TAU) + 0.012 * j / 10, math.cos(TAU * j / 10) * 0.075, math.sin(TAU * j / 10) * 0.075) for j in range(11)], 0.0058, rp, n=5, steps=16, bone='chest', M=N0, cap=(0, 0))
for x in (-0.15, 0.15):
    band((x, 0, 0), (0.077, 0.077), 0.03, 0.009, oil, bone='chest', n=18, M=N0, tilt=Matrix.Rotation(PI / 2, 4, 'Y'))
for i in range(6):
    x = -0.22 + i * 0.088
    tube([(x, 0.03, -0.055), (x + 0.004, 0.05, -0.11), (x, 0.045, -0.15 - 0.02 * (i % 2))], 0.0045, rp, n=5, steps=5, bone='chest', M=N0)
    ball((x, 0.045, -0.158 - 0.02 * (i % 2)), (0.016, 0.016, 0.02), iron, n=8, m=6, bone='chest', M=N0)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    loft([dict(p=(0, 0, 0.055), r=0.03), dict(p=(0, 0, 0.035), r=0.074), dict(p=(0, 0, -0.03), r=0.084), dict(p=(0, 0, -0.10), r=0.079), dict(p=(0, 0, -0.17), r=0.076), dict(p=(0, 0, -0.25), r=0.078), dict(p=(0, 0, -0.275), r=0.078)], hide, n=16, bone=arm_w(L), M=armM(s), flip=s < 0, cap=(1, 1), fn=lambda a, t: 1 + 0.03 * math.sin(a * 4 + t * 9))
    # fur cuff
    loft([dict(p=(0, 0, -0.235), r=0.072), dict(p=(0, 0, -0.245), r=0.098), dict(p=(0, 0, -0.275), r=0.108), dict(p=(0, 0, -0.305), r=0.096), dict(p=(0, 0, -0.312), r=0.05)], fr, n=20, bone='fore' + L, M=armM(s), flip=s < 0, fn=lambda a, t: 1 + 0.09 * math.sin(a * 9 + t * 7) * math.sin(t * PI))
    fringe(None, [(0.082, 0.035, -0.02), (0.085, 0.02, -0.09), (0.078, 0.01, -0.16), (0.078, 0.0, -0.22)], hide, lambda v, i, L=L: [('arm' + L, 0.6), ('fore' + L, 0.4)], 11, L=0.055, w=0.013, out=(1, 0.2, 0)) if False else None
    arm_pts = [armM(s) @ Vector((0.0, 0.082, -0.02 - 0.2 * i / 10)) for i in range(11)]
    for i, p in enumerate(arm_pts):
        o = (armM(s).to_3x3() @ Vector((0, 1, 0)))
        tube([p, p + o * 0.012 + Vector((0, 0, -0.03)), p + o * 0.016 + Vector((0, 0, -0.062))], lambda t: (0.0065 * (1 - 0.35 * t), 0.002), hide, n=5, steps=4, up=(0, 1, 0), pw=4, bone=('arm' if i < 8 else 'fore') + L)
    fist(s, oil)
    leg(s, trs, r=(0.106, 0.092, 0.07), puff=lambda t: 1 + 0.06 * math.sin(clamp((t - 0.35) / 0.45) * PI))
    boot(s, oil, plain('sole', '#1a120c', rgh=0.8), h=0.225, w=0.077, lg=0.135, cuff=fr)
    for z in (0.12, 0.17):
        band((HIP.x * s, 0.0, z), (0.077, 0.083), 0.016, 0.006, hide, bone='shin' + L, n=16)
        buckle(Matrix.Translation((HIP.x * s + 0.082 * s, -0.02, z)) @ Matrix.Rotation(PI / 2 * s, 4, 'Z'), 0.026, 0.022, gld, 'shin' + L, th=0.007)
# hatchets
for s in (1, -1):
    W = weap(s, k=1.3)
    b = 'weapL' if s > 0 else 'weapR'
    # the haft stands in the fist, head up front
    M = W @ Matrix.Rotation(math.radians(52), 4, 'X')
    tube([(0, 0.012, -0.13), (0, 0.0, -0.05), (0, 0.004, 0.10), (0, -0.004, 0.30)], lambda t: (0.0135, 0.019), hik, n=10, steps=12, up=(0, 1, 0), bone=b, M=M, flip=False)
    for i in range(5):
        band((0, 0.004, -0.055 + i * 0.022), (0.0145, 0.02), 0.02, 0.0045, oil, bone=b, n=10, M=M)
    axe_head(M @ Matrix.Translation((0, 0.0, 0.262)), 0.15, 0.19, 0.03, stl, b, beard=0.22, back=0.5)
    for q in (1, -1):
        tube([(0.018 * q, -0.012, 0.225), (0.02 * q, 0.012, 0.25), (0.018 * q, -0.012, 0.275), (0.02 * q, 0.012, 0.3)], 0.005, red if q > 0 else hide, n=5, steps=8, bone=b, M=M)
    feather(M @ Matrix.Translation((0, 0.03, 0.2)), 0.12, 0.032, fe, b, bend=0.2)
done('ken', [weap_bone(1), weap_bone(-1)] + cb, tp)
