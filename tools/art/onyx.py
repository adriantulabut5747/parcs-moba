from wear import *
# Onyx, the Long Shot: black watch cap, knotted face cloth, a gold scope lens over one eye, a great black war bow.
reset()
skn = skin('skin', '#e8b088', '#cf6f50')
blk = cloth('blk', '#24262c', '#121318', wear=0.45, folds=1.2)
slate = cloth('slate', '#39404c', '#1b1f27', wear=0.4, folds=1.2)
knit = cloth('knit', '#1c1e23', '#0c0d10', weave=120, wear=0.35, folds=0.5, h=0.004)
web = cloth('web', '#4b4a42', '#2b2a24', weave=420, wear=0.6, folds=0.2)
lea = leather('lea', '#241a14', wearcol='#8d6741')
gld = gold()
iron = metal('iron', '#3a3d44', rgh=0.38)
cape = cloth('cape', '#1a1c22', '#0a0b0e', wear=0.5, folds=1.6)
tc = cloth('tc', '#b9b9b9', '#6a6a6a', wear=0.4)
lens = lensmat('lens', '#8a2c04', '#ffb62e', emi=0.55, r=0.062, c=(0.139, -0.40, 1.33), lines='#2a0f02')
bowm = wood('bowm', '#2a2226', '#0d0a0c', rgh=0.3, wearcol='#7a5a3a')
amb = plain('amb', '#ffc14a', rgh=0.2, emi=1.0, ao=0, bump=0)
flt = plain('flt', '#e9dfc8', rgh=0.9)

HD = head(skn)
eyes(z=1.325)
neck(blk)
face_mask(blk, wrap=PI / 2 - 0.02)
nape(hair('hair', '#0b090a', '#2a2324'), z=(1.36, 1.24, 1.15), n=9, w=0.085)
# the knot behind, its two tails on springs
bow_knot(Matrix.Translation((0, 0.405, 1.26)) @ Matrix.Rotation(PI, 4, 'Z'), 0.13, 0.07, blk, 'head')
b1, t1 = path_bones('tailA', [(0.02, 0.41, 1.25), (0.05, 0.50, 1.16), (0.09, 0.56, 0.98), (0.10, 0.60, 0.78)], 2, 'head')
b2, t2 = path_bones('tailB', [(-0.02, 0.41, 1.25), (-0.05, 0.49, 1.15), (-0.07, 0.53, 1.0), (-0.09, 0.55, 0.86)], 2, 'head')
strip([(0.02, 0.41, 1.25), (0.05, 0.50, 1.16), (0.09, 0.56, 0.98), (0.10, 0.60, 0.78)], 0.085, 0.014, tc, chain_w('tailA', 2, 'head'), n=12, up=(0, 1, 0), team=1, end=lambda t: 0.7 + 0.4 * t)
strip([(-0.02, 0.41, 1.25), (-0.05, 0.49, 1.15), (-0.07, 0.53, 1.0), (-0.09, 0.55, 0.86)], 0.075, 0.014, tc, chain_w('tailB', 2, 'head'), n=10, up=(0, 1, 0), team=1, end=lambda t: 0.7 + 0.4 * t)
# watch cap: ribbed cuff, slouched crown
cap(knit, grow=1.07, edge=lambda a: 0.42 + 0.035 * math.sin(a) + 0.15 * max(0, math.sin(a)) ** 0.7, nv=14, th=0.018, fn=lambda d, u, v: 1 + 0.055 * smooth((d.y + 0.2) / 1.0) * smooth((d.z - 0.1) / 0.6) + 0.006 * math.sin(u * TAU * 22))
cuff = []
for i in range(41):
    a = TAU * i / 40
    th = (0.415 + 0.035 * math.sin(a)) * PI
    cuff.append((math.cos(a) * math.sin(th) * HEAD_R[0] * 1.115, math.sin(a) * math.sin(th) * HEAD_R[1] * 1.115, HEAD_C.z + math.cos(th) * HEAD_R[2] * 1.115))
tube(cuff, lambda t: (0.026 * (1 + 0.07 * math.sin(t * TAU * 44)), 0.05), knit, n=12, steps=132, up=(0, 0, 1), bone='head', cap=(0, 0), pw=3)
# the crest: a gold crosshair pin
P0 = Matrix.Translation((-0.0, -0.415, 1.475)) @ Matrix.Rotation(0.28, 4, 'X')
lathe([(0.028, -0.006), (0.036, -0.006), (0.036, 0.006), (0.028, 0.006), (0.028, -0.006)], gld, n=18, bone='head', M=P0 @ Matrix.Rotation(PI / 2, 4, 'X'))
for a in range(4):
    box((0, 0, 0.030), (0.007, 0.012, 0.03), gld, 'head', bevel=0.002, seg=1, M=P0 @ Matrix.Rotation(a * PI / 2, 4, 'Y'))
ball((0, -0.002, 0), 0.008, gld, n=8, m=5, bone='head', M=P0)
# scope lens over his left eye, on a leather band
E0 = Matrix.Translation((0.128, -0.372, 1.325)) @ Matrix.Rotation(0.30, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'X')
lathe([(0.052, -0.012), (0.082, -0.012), (0.088, 0.0), (0.086, 0.03), (0.078, 0.044), (0.066, 0.05), (0.060, 0.044), (0.060, 0.022), (0.0, 0.022)], gld, n=28, bone='head', M=E0)
ball((0, 0, 0.022), (0.060, 0.060, 0.014), lens, n=20, m=8, bone='head', M=E0)
lathe([(0.088, 0.008), (0.095, 0.008), (0.095, 0.02), (0.088, 0.02)], iron, n=24, bone='head', M=E0, fn=lambda a, t: 1 + 0.02 * math.sin(a * 24))
box((0.0, 0.098, 0.015), (0.03, 0.022, 0.028), iron, 'head', bevel=0.004, M=E0)
bd = []
for i in range(41):
    a = TAU * i / 40
    bd.append((math.cos(a) * 0.42, math.sin(a) * 0.402, 1.40 - 0.07 * math.cos(a) * (1 if math.sin(a) < 0 else 0.4) + 0.02 * math.sin(a)))
strap(HD, bd[:-1], 0.036, 0.012, lea, bone='head', steps=40, closed=True)

# body
T = torso(slate, w=0.182, d=0.142)
scarf(blk, z=0.985, r=(0.155, 0.15), fat=0.062, turns=2)
def vest(u, v):
    a = lerp(-PI / 2 + 0.09, 1.5 * PI - 0.09, u)
    z = lerp(0.925, 0.585, v)
    w = lerp(0.165, 0.207, smooth(v * 2.6)) * lerp(1, 0.93, smooth((v - 0.4) * 2))
    d = lerp(0.135, 0.167, smooth(v * 2.4)) * lerp(1, 0.95, smooth((v - 0.4) * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
V = sheet(vest, 32, 8, blk, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.35, solid=0.018, flip=True)
for x in (1, -1):
    tube([(0.022 * x, -0.166, 0.925 - 0.01), (0.022 * x, -0.186, 0.80), (0.022 * x, -0.176, 0.60)], (0.008, 0.007), gld if x > 0 else iron, n=6, steps=10, bone=lambda v, t: torso_w(v))
# harness and chest rig
for s in (1, -1):
    strap(V, [(0.105 * s, 0.13, 0.90), (0.125 * s, 0.02, 0.955), (0.125 * s, -0.09, 0.93), (0.10 * s, -0.165, 0.83), (0.08 * s, -0.17, 0.68)], 0.034, 0.011, web, bone=lambda v, i: torso_w(v), steps=18)
strap(V, [(math.cos(TAU * i / 16) * 0.24, math.sin(TAU * i / 16) * 0.2, 0.745) for i in range(16)], 0.036, 0.011, web, bone=lambda v, i: torso_w(v), steps=32, closed=True)
for x in (-0.085, 0, 0.085):
    pouch(stick(V, (x, -0.3, 0.69), 0.012), (0.066, 0.04, 0.085), lea, 'spine', gld)
buckle(stick(V, (0.0, -0.3, 0.768), 0.018), 0.05, 0.036, gld, 'chest')
# belt
band((0, 0, 0.585), (0.193, 0.158), 0.042, 0.014, lea, bone='hips', n=28, pw=2.3)
buckle(Matrix.Translation((0, -0.174, 0.585)), 0.062, 0.046, gld, 'hips')
for s in (1, -1):
    pouch(Matrix.Translation((0.165 * s, -0.095, 0.555)) @ Matrix.Rotation(0.95 * s, 4, 'Z'), (0.075, 0.045, 0.09), blk, 'hips', iron)
flask(Matrix.Translation((-0.105, -0.175, 0.50)), 0.022, 0.085, plain('smk', '#3a3f3a', rgh=0.5), iron, 'hips', gld)
# a short shooting cape off one shoulder, gold edge
ch = [('cpL', math.radians(62), 3), ('cpR', math.radians(118), 3)]
A = (0.955, 0.36, (0.165, 0.155), (0.36, 0.33))
skirt(cape, A[0], A[1], A[2], A[3], arc=(math.radians(12), math.radians(165)), chains=ch, nu=26, nv=12, ragged=0.10, wav=0.035, waves=7, seed=9, hip='chest', solid=0.012, curve=0.8)
cb = chain_bones(ch, *A, hip='chest')
tp = tips(ch, A[1], A[3])
# quiver across the back with fletched bolts
Q = Matrix.Translation((-0.06, 0.225, 0.80)) @ Matrix.Rotation(math.radians(28), 4, 'Y') @ Matrix.Rotation(math.radians(-6), 4, 'X')
lathe([(0.0, -0.24), (0.046, -0.24), (0.052, -0.22), (0.060, 0.10), (0.062, 0.12), (0.050, 0.12), (0.048, 0.08), (0.0, 0.08)], lea, n=18, bone='chest', M=Q)
for z in (-0.2, -0.05, 0.1):
    band((0, 0, z), (0.054 + 0.012 * (z + 0.2) / 0.3,) * 2, 0.022, 0.006, gld if z > 0 else iron, bone='chest', n=18, M=Q)
rn = random.Random(4)
for i in range(6):
    a = TAU * i / 6
    q = Q @ Matrix.Translation((math.cos(a) * 0.027, math.sin(a) * 0.027, 0.1 + rn.random() * 0.03)) @ Matrix.Rotation(rn.uniform(-0.12, 0.12), 4, 'X') @ Matrix.Rotation(rn.uniform(-0.12, 0.12), 4, 'Y')
    tube([(0, 0, -0.05), (0, 0, 0.13)], 0.0055, bowm, n=6, steps=3, bone='chest', M=q)
    for j in range(3):
        plate([(0.004, 0.03), (0.024, 0.045), (0.026, 0.10), (0.004, 0.115)], 0.003, flt if i % 2 else tc, 'chest', bevel=0, M=q @ Matrix.Rotation(j * TAU / 3, 4, 'Z'), team=0 if i % 2 else 1)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, slate, r=(0.07, 0.058, 0.05))
    # gloves with a gold knuckle ring, bracers
    loft([dict(p=(0, 0, -0.195), r=0.062), dict(p=(0, 0, -0.205), r=0.067), dict(p=(0, 0, -0.325), r=0.056), dict(p=(0, 0, -0.333), r=0.05)], lea, n=16, bone='fore' + L, M=armM(s), flip=s < 0)
    for z in (-0.22, -0.265, -0.31):
        band((0, 0, z), (0.066 - 0.06 * (-z - 0.22),) * 2, 0.018, 0.006, iron if s < 0 else gld, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    fist(s, blk)
    if s < 0:
        pauldron(s, iron, n=3, r=0.108, trim=gld, studs=gld)
    else:
        band((0, 0, -0.105), (0.070, 0.070), 0.055, 0.009, tc, bone='armL', M=armM(s), n=18, team=1)
        pauldron(s, blk, n=2, r=0.104, span=(-38, 60), th=0.016)
    leg(s, blk, r=(0.105, 0.09, 0.068), puff=lambda t: 1 + 0.08 * math.sin(clamp((t - 0.35) / 0.45) * PI))
    boot(s, lea, plain('sole', '#121010', rgh=0.8), h=0.215, w=0.076, lg=0.13, lace=web, cuff=blk)
    # knee pads, thigh strap
    def kp(u, v, s=s):
        a = lerp(-1.0, 1.0, u); b = lerp(-1.0, 1.0, v)
        return Vector((HIP.x * s + math.sin(a) * 0.092 * math.cos(b * 0.5), -math.cos(a) * 0.092 - 0.012 * math.cos(b * 1.4), 0.268 - b * 0.055))
    sheet(kp, 8, 6, iron, bone='shin' + L, su=0.16, sv=0.12, solid=0.012, bevel=0.003, seg=1, flip=True)
    band((0.1 * s, 0, 0.385), (0.1, 0.104), 0.026, 0.009, web, bone='leg' + L, n=18)
pouch(Matrix.Translation((-0.205, -0.015, 0.375)) @ Matrix.Rotation(-PI / 2, 4, 'Z'), (0.075, 0.04, 0.10), lea, 'legR', gld)
# the war bow, held in the left hand; the string and its light are apart so the draw can move them
B = weap(1, k=1.2)
def limb(sg):
    pts = [(0, -0.01, 0.055 * sg), (0, -0.055, 0.17 * sg), (0, -0.075, 0.33 * sg), (0, -0.02, 0.50 * sg), (0, 0.075, 0.62 * sg), (0, 0.075, 0.70 * sg), (0, 0.03, 0.75 * sg)]
    tube(pts, lambda t: (0.021 * (1 - 0.35 * t), 0.030 * (1 - 0.55 * t)), bowm, n=10, steps=20, up=(1, 0, 0), pw=3, bone='weapL', M=B)
    tube([Vector(p) + Vector((0, -0.02 * (1 - i / 7), 0)) for i, p in enumerate(pts[1:6])], (0.0075, 0.007), gld, n=6, steps=16, bone='weapL', M=B)
    for z, y in ((0.10, -0.03), (0.33, -0.075), (0.60, 0.06)):
        box((0, y, z * sg), (0.048, 0.055, 0.03), gld, 'weapL', bevel=0.007, M=B @ Matrix.Rotation(0.0, 4, 'X'))
    plate([(0, 0.0), (0.05, 0.03), (0.075, 0.10), (0.03, 0.075), (0.0, 0.10)] if sg > 0 else [(0, 0.0), (0.05, -0.03), (0.075, -0.10), (0.03, -0.075), (0.0, -0.10)], 0.012, gld, 'weapL', bevel=0.003, M=B @ Matrix.Translation((0, -0.085, 0.30 * sg)) @ Matrix.Rotation(-PI / 2, 4, 'Z') @ Matrix.Rotation(PI, 4, 'Z'))
limb(1); limb(-1)
tube([(0, 0, -0.075), (0, -0.008, 0), (0, 0, 0.075)], (0.02, 0.024), lea, n=10, steps=8, up=(0, 1, 0), bone='weapL', M=B)
lathe([(0.0, -0.016), (0.034, -0.016), (0.040, 0.0), (0.034, 0.016), (0.0, 0.016)], gld, n=20, bone='weapL', M=B @ Matrix.Translation((0, -0.045, 0.0)) @ Matrix.Rotation(PI / 2, 4, 'X'))
ball((0, -0.062, 0), (0.017, 0.012, 0.017), amb, n=10, m=6, bone='weapL', M=B)
sb = B @ Vector((0, 0.05, 0))
for sg in (1, -1):
    tube([(0, 0.035, 0.745 * sg), (0, 0.05, 0.0)], 0.0042, amb, n=5, steps=12, bone=lambda v, t: [('weapL', 1 - t), ('string', t)], M=B)
done('onyx', [weap_bone(1), weap_bone(-1), ('string', 'weapL', tuple(sb))] + b1 + b2 + cb, {**t1, **t2, **tp})
