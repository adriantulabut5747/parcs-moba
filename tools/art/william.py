from wear import *
# William, the Tinkerer: coveralls black with grease, goggles pushed up in wild hair, a wrench as long as his leg, Greg in his pack.
reset()
skn = skin('skin', '#e9b48e', '#c96f52', stubble='#3a2a20')
har = hair('hair', '#1a100b', '#5a3a24', strands=260)
cov = cloth('cov', '#5f6c77', '#36404a', wear=0.6, folds=1.5, stain=0.9)
covd = cloth('covd', '#434e58', '#262e36', wear=0.5, folds=1.0, stain=0.9)
tee = cloth('tee', '#d9d2c2', '#9a9280', wear=0.3)
lea = leather('lea', '#5a3820', wearcol='#b78352')
lead = leather('lead', '#2e2019', wearcol='#7a5a42')
brs = metal('brass', '#c39038', rgh=0.28, wearcol='#ffe6a6', grime=0.9)
stl = metal('steel', '#b9c0c8', rgh=0.25, grime=0.9, dent=0.8)
drk = metal('dark', '#4a5058', rgh=0.4, grime=1.1)
redm = metal('redm', '#a8321e', rgh=0.35, wearcol='#e8d8c0', wear=1.1)
glass = lensmat('glass', '#0d4a57', '#5fe6e0', emi=0.22, r=0.07, c=(0.115, -0.30, 1.60))
tc = cloth('tc', '#c9c9c9', '#6a6a6a', wear=0.5, stain=0.8)
dog = fur('dog', '#7a4a22', '#e0b070'); dogw = fur('dogw', '#c9b89a', '#fff6e6'); dogd = fur('dogd', '#2a170c', '#6a4022')
ink = plain('ink', '#0c0a0b', rgh=0.12); tng = plain('tng', '#d9566a', rgh=0.35)
org = wood('org', '#d9822a', '#a05a14', rgh=0.4)

HD = head(skn)
eyes(z=1.30)
neck(skn)
brows(har, w=0.10, h=0.03, z=1.412, tilt=0.05)
cap(har, grow=1.045, edge=lambda a: 0.60 if math.sin(a) > -0.2 else lerp(0.60, 0.30, smooth((-math.sin(a) - 0.2) / 0.5)), nv=12, th=0.02)
rn = random.Random(21)
# a storm of tufts
for i in range(46):
    u, v = rn.random(), rn.random()
    a = TAU * i * 0.381966 * 1.0
    e = lerp(0.06, 0.60, ((i + 0.5) / 46) ** 0.8) * PI
    d = Vector((math.cos(a) * math.sin(e), math.sin(a) * math.sin(e), math.cos(e)))
    if d.y < -0.35 and d.z < 0.62: continue
    p = HEAD_C + Vector((d.x * HEAD_R[0], d.y * HEAD_R[1], d.z * HEAD_R[2])) * 1.02
    sw = Vector((-d.y, d.x, 0)) * rn.choice((1, -1)) * 0.5
    spike(tuple(p), tuple(d * 0.75 + sw + Vector((0, 0.18, 0.16 if e < 1.2 else -0.35))), rn.uniform(0.19, 0.27), 0.115, 0.06, har, curl=(sw.x * 0.5, 0.15, -0.35 if e > 0.9 else 0.05), steps=8)
for x, l, c in ((-0.21, 0.17, -0.5), (-0.10, 0.20, -0.35), (0.02, 0.185, 0.3), (0.13, 0.20, 0.5), (0.23, 0.16, 0.6)):
    z = 1.60 - abs(x) * 0.25
    y = -HEAD_R[1] * math.sqrt(max(0.05, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2))
    lock([(x, y + 0.03, z + 0.06), (x + c * 0.03, y - 0.045, z + 0.01), (x + c * 0.12, y - 0.05, z - l * 0.62)], 0.10, 0.04, har, up=(0, -1, 0.3), steps=9, n=8, tip=0.05)
nape(har, z=(1.36, 1.22, 1.10), n=9, w=0.088)
for s in (1, -1):
    lock([(0.375 * s, -0.12, 1.42), (0.41 * s, -0.13, 1.30), (0.385 * s, -0.13, 1.17)], 0.075, 0.035, har, up=(s, -0.2, 0))
# goggles on the brow
gb = []
for i in range(40):
    a = TAU * i / 40
    gb.append((math.cos(a) * 0.425, math.sin(a) * 0.41, 1.545 - 0.09 * smooth((math.sin(a) + 1) / 2)))
tube(gb + gb[:1], (0.009, 0.026), lead, n=8, steps=80, up=(0, 0, 1), bone='head', cap=(0, 0))
for s in (1, -1):
    G = Matrix.Translation((0.118 * s, -0.355, 1.572)) @ Matrix.Rotation(0.30 * s, 4, 'Z') @ Matrix.Rotation(PI / 2 - 0.36, 4, 'X')
    lathe([(0.066, -0.03), (0.090, -0.03), (0.096, -0.01), (0.096, 0.02), (0.108, 0.026), (0.108, 0.046), (0.094, 0.056), (0.080, 0.052), (0.080, 0.036), (0.0, 0.036)], brs, n=26, bone='head', M=G)
    ball((0, 0, 0.036), (0.080, 0.080, 0.018), glass, n=20, m=8, bone='head', M=G)
    for i in range(6):
        a = TAU * i / 6
        ball((math.cos(a) * 0.101, math.sin(a) * 0.101, 0.046), 0.0075, stl, n=7, m=4, bone='head', M=G)
    lathe([(0.0, 0.0), (0.097, 0.0), (0.103, 0.006), (0.0, 0.007)], lead, n=22, bone='head', M=G @ Matrix.Translation((0, 0, -0.034)))
tube([(-0.032, -0.415, 1.578), (0, -0.425, 1.585), (0.032, -0.415, 1.578)], (0.014, 0.010), brs, n=8, steps=6, bone='head', up=(0, 0, 1))
# a smudge of grease, a pencil behind the ear
tube([(0.40, -0.17, 1.375), (0.415, 0.08, 1.42)], 0.0125, org, n=6, steps=4, bone='head')
tube([(0.40, -0.17, 1.375), (0.396, -0.205, 1.369)], lambda t: 0.012 * (1 - 0.85 * t), dogw, n=6, steps=3, bone='head')

# body: coveralls, half unzipped over a tee
T = torso(tee, w=0.18, d=0.142)
def cv(u, v):
    a = lerp(-PI / 2 + 0.05, 1.5 * PI - 0.05, u)
    z = lerp(0.955, 0.50, v)
    op = 0.30 * smooth((z - 0.80) / 0.15)
    a = lerp(-PI / 2 + 0.03 + op, 1.5 * PI - 0.03 - op, u)
    w = lerp(0.164, 0.212, smooth(v * 2.1)) * lerp(1, 0.98, smooth((v - 0.5) * 2))
    d = lerp(0.142, 0.182, smooth(v * 2.1))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
V = sheet(cv, 34, 11, cov, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.45, solid=0.022, flip=True)
for s in (0.0, 1.0):  # zip teeth
    tube([cv(s, i / 12) + Vector((0, -0.012, 0)) for i in range(13)], lambda t: 0.0062 * (1 + 0.35 * math.sin(t * 160)), brs, n=6, steps=70, bone=lambda v, t: torso_w(v))
box((0, -0.196, 0.795), (0.012, 0.008, 0.03), brs, 'chest', bevel=0.002)
# collar wings
for s in (1, -1):
    plate([(0, 0), (0.095, 0.03), (0.115, -0.03), (0.045, -0.085)] if s > 0 else [(0, 0), (-0.095, 0.03), (-0.115, -0.03), (-0.045, -0.085)], 0.013, cov, 'chest', M=Matrix.Translation((0.052 * s, -0.150, 0.945)) @ Matrix.Rotation(0.5 * s, 4, 'Z') @ Matrix.Rotation(-0.5, 4, 'X'))
# chest pocket: gear and screwdriver
PK = stick(V, (0.105, -0.3, 0.79), 0.006)
box((0, -0.004, -0.01), (0.082, 0.020, 0.078), covd, 'chest', bevel=0.006, M=PK)
box((0, -0.010, 0.026), (0.088, 0.018, 0.022), cov, 'chest', bevel=0.005, M=PK)
gr = []
for i in range(40):
    a = TAU * i / 40
    r = 0.030 if (i // 2) % 2 else 0.0235
    gr.append((math.cos(a) * r, math.sin(a) * r))
plate(gr, 0.010, brs, 'chest', bevel=0.002, seg=1, M=PK @ Matrix.Translation((-0.016, -0.006, 0.048)))
tube([(0.022, -0.004, 0.01), (0.022, -0.004, 0.055)], 0.004, stl, n=6, steps=3, bone='chest', M=PK)
tube([(0.022, -0.004, 0.050), (0.022, -0.004, 0.098)], lambda t: 0.0115 * (0.8 + 0.25 * math.sin(t * PI)), redm, n=8, steps=6, bone='chest', M=PK)
# name patch
NP = stick(V, (-0.105, -0.3, 0.815), 0.005)
plate([(-0.044, -0.02), (0.044, -0.02), (0.044, 0.02), (-0.044, 0.02)], 0.008, tc, 'chest', M=NP, team=1)
# tool belt
band((0, 0, 0.572), (0.224, 0.190), 0.064, 0.018, lea, bone='hips', n=32, pw=2.2)
buckle(Matrix.Translation((0, -0.214, 0.572)), 0.094, 0.078, brs, 'hips')
for a, w in ((-2.25, 0.085), (-0.62, 0.095), (0.25, 0.08), (2.9, 0.085)):
    pouch(Matrix.Translation((math.cos(a) * 0.240, math.sin(a) * 0.206, 0.545)) @ Matrix.Rotation(a + PI / 2, 4, 'Z'), (w, 0.055, 0.105), lea, 'hips', brs)
for i, (dx, m, h) in enumerate(((-0.02, stl, 0.075), (0.012, redm, 0.06))):
    q = Matrix.Translation((math.cos(-0.62) * 0.245, math.sin(-0.62) * 0.21, 0.58)) @ Matrix.Rotation(-0.62 + PI / 2, 4, 'Z')
    tube([(dx, 0, 0), (dx, 0, h)], 0.009, m, n=7, steps=4, bone='hips', M=q)
    if i == 0: ball((dx, 0, h), (0.022, 0.009, 0.018), stl, n=9, m=6, bone='hips', M=q)
# grease rag in the side's colour, big, tucked at the back hip
rg, rt = path_bones('rag', [(-0.175, 0.17, 0.60), (-0.20, 0.235, 0.46), (-0.205, 0.255, 0.31)], 2, 'hips')
for dx, l, w in ((0.0, 0.30, 0.12), (0.05, 0.24, 0.10)):
    strip([(-0.175 + dx, 0.165, 0.61), (-0.20 + dx, 0.235, 0.60 - l * 0.5), (-0.205 + dx, 0.255, 0.60 - l)], w, 0.012, tc, chain_w('rag', 2, 'hips'), n=9, up=(-0.5, 0.8, 0), team=1, end=lambda t: 0.45 + 0.75 * t)
# legs
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.066, 0.058, 0.052))
    sleeve(s, cov, [(0.0, 0.088), (0.06, 0.09), (0.13, 0.087), (0.19, 0.084), (0.215, 0.09)], fn=lambda a, t: 1 + 0.05 * math.sin(a * 4 + t * 11), n=18)
    band((0, 0, -0.212), (0.083, 0.083), 0.044, 0.014, covd, bone=lambda v, i, L=L: [('arm' + L, 0.3), ('fore' + L, 0.7)], M=armM(s), flip=s < 0, n=18)
    loft([dict(p=(0, 0, -0.262), r=0.054), dict(p=(0, 0, -0.266), r=0.067), dict(p=(0, 0, -0.335), r=0.062), dict(p=(0, 0, -0.341), r=0.05)], lead, n=16, bone='fore' + L, M=armM(s), flip=s < 0)
    for z in (-0.284, -0.318):
        band((0, 0, z), (0.066, 0.066), 0.011, 0.005, lea, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    fist(s, lead)
    leg(s, cov, r=(0.112, 0.100, 0.086), puff=lambda t: 1 + 0.06 * math.sin(clamp((t - 0.3) / 0.5) * PI) + 0.02 * math.sin(t * 34))
    M = Matrix.Translation((HIP.x * s, -0.098, 0.275)) @ Matrix.Rotation(0.12, 4, 'X')
    plate([(-0.06, -0.055), (0.06, -0.055), (0.056, 0.055), (-0.056, 0.055)], 0.016, covd, 'shin' + L, M=M, bend=lambda v: Vector((v.x, v.y + (v.x / 0.1) ** 2 * 0.045, v.z)))
    boot(s, lead, plain('sole', '#15110e', rgh=0.8), h=0.19, w=0.086, lg=0.142, lace=lea)
    ball((HIP.x * s, -0.125, 0.052), (0.080, 0.066, 0.052), stl, n=16, m=10, bone='foot' + L, cut=None)
    band((HIP.x * s, 0.0, 0.200), (0.102, 0.102), 0.04, 0.014, cov, bone='shin' + L, n=18)
# backpack with Greg in it
B = Matrix.Translation((0, 0.265, 0.735))
box((0, 0, -0.005), (0.300, 0.155, 0.290), lea, 'chest', bevel=0.045, seg=3, M=B, puff=0.015)
box((0, 0.088, -0.055), (0.21, 0.05, 0.15), lead, 'chest', bevel=0.02, M=B)
box((0, 0.112, 0.0), (0.22, 0.02, 0.05), lea, 'chest', bevel=0.008, M=B)
for s in (1, -1):
    buckle(B @ Matrix.Translation((0.06 * s, 0.128, -0.022)) @ Matrix.Rotation(PI, 4, 'Z'), 0.03, 0.036, brs, 'chest')
    tube([(0.10 * s, -0.045, 0.13), (0.135 * s, -0.16, 0.235), (0.145 * s, -0.33, 0.215), (0.155 * s, -0.445, 0.08), (0.165 * s, -0.40, -0.10), (0.135 * s, -0.12, -0.13)], (0.024, 0.009), lead, n=8, steps=26, bone='chest', M=B, up=(s, 0, 0))
    tube([(0.165 * s, -0.02, 0.06), (0.172 * s, 0.0, -0.13)], 0.03, redm if s > 0 else stl, n=12, steps=6, bone='chest', M=B)
tube([(-0.15, 0.0, 0.15), (0, 0.01, 0.17), (0.15, 0.0, 0.15)], 0.022, covd, n=9, steps=12, bone='chest', M=B)
# Greg: head and paws over the flap, on his own bone
gz = Vector((0.0, 0.325, 0.985))
gb1, gt = path_bones('greg', [tuple(gz + Vector((0, 0, -0.05))), tuple(gz + Vector((0, 0.0, 0.12)))], 1, 'chest')
def greg_head(M, bone):
    ball((0, 0, 0), (0.090, 0.085, 0.082), dog, n=20, m=13, bone=bone, M=M)
    ball((0, -0.072, -0.022), (0.046, 0.052, 0.036), dogw, n=14, m=9, bone=bone, M=M)
    ball((0, -0.122, -0.006), (0.019, 0.014, 0.014), ink, n=10, m=7, bone=bone, M=M)
    ball((0, -0.02, 0.045), (0.022, 0.066, 0.042), dogw, n=10, m=8, bone=bone, M=M)
    ball((0.016, -0.108, -0.056), (0.015, 0.010, 0.024), tng, n=8, m=6, bone=bone, M=M)
    for s in (1, -1):
        ball((0.040 * s, -0.074, 0.018), (0.0135, 0.010, 0.0165), ink, n=10, m=7, bone=bone, M=M)
        ball((0.036 * s, -0.084, 0.024), 0.004, dogw, n=6, m=4, bone=bone, M=M)
        lock([(0.055 * s, 0.0, 0.070), (0.098 * s, -0.008, 0.075), (0.118 * s, -0.018, 0.0), (0.108 * s, -0.022, -0.055)], 0.052, 0.018, dogd, bone=bone, M=M, up=(s, -0.2, 0.3), steps=8, n=8, tip=0.3)
GM = Matrix.Translation(gz + Vector((0, 0.03, 0.04))) @ Matrix.Rotation(PI - 0.5, 4, 'Z')
greg_head(GM, 'sp_greg_0')
ball(tuple(gz + Vector((0, 0, -0.05))), (0.075, 0.065, 0.08), dog, n=14, m=9, bone='sp_greg_0')
for s in (1, -1):
    ball((0.07 * s, 0.385, 0.895), (0.026, 0.03, 0.022), dogw, n=10, m=7, bone='chest')
# the great wrench
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(60), 4, 'X')
prof = [(-0.030, -0.34), (0.030, -0.34), (0.034, -0.30), (0.028, -0.10), (0.030, 0.30), (0.052, 0.38), (0.092, 0.42), (0.100, 0.50), (0.086, 0.575), (0.050, 0.60), (0.046, 0.515), (0.0, 0.482), (-0.046, 0.515), (-0.050, 0.60), (-0.086, 0.575), (-0.100, 0.50), (-0.092, 0.42), (-0.052, 0.38), (-0.030, 0.30), (-0.028, -0.10), (-0.034, -0.30)]
WM = M @ Matrix.Rotation(PI / 2, 4, 'Z')
plate(prof, 0.046, stl, 'weapR', bevel=0.009, M=WM)
plate([(-0.016, -0.06), (0.016, -0.06), (0.018, 0.28), (-0.018, 0.28)], 0.052, redm, 'weapR', bevel=0.003, M=WM)
for i in range(9):
    band((0, 0, -0.285 + i * 0.024), (0.027, 0.037), 0.0225, 0.007, lead, bone='weapR', n=12, M=M)
lathe([(0.020, -0.028), (0.046, -0.028), (0.050, -0.018), (0.050, 0.018), (0.046, 0.028), (0.020, 0.028)], brs, n=8, bone='weapR', M=M @ Matrix.Translation((0, 0, 0.345)) @ Matrix.Rotation(PI / 2, 4, 'Y'))
lathe([(0.0, -0.036), (0.018, -0.036), (0.020, 0.036), (0.0, 0.036)], drk, n=14, bone='weapR', M=M @ Matrix.Translation((0, 0, 0.345)) @ Matrix.Rotation(PI / 2, 4, 'Y'))
if __name__ == '__main__':
    done('william', [weap_bone(-1)] + rg + gb1, {**rt, **gt})
