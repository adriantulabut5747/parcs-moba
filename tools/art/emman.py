from wear import *
# Emman, the Poacher: a bear's head for a hood, its hide for a cloak, greasepaint, a felling axe as tall as he is.
reset()
skn = skin('skin', '#dba27a', '#b9553a', paint='#1d3a20', stubble='#2a1a10')
fr = fur('bear', '#24150c', '#8a5f3a')
frd = fur('beard', '#150c07', '#4d3320')
suede = leather('suede', '#7a5638', rgh=0.8, wear=0.3)
green = cloth('green', '#2f4a2a', '#16240f', wear=0.5, folds=1.2)
moss = cloth('moss', '#5b6b34', '#2c3617', wear=0.4, folds=1.2, stripe=('#2c3617', 11, 'Y', 0.85))
trs = cloth('trs', '#3a3324', '#1c180f', wear=0.5, folds=1.3)
patch = cloth('patch', '#7a5a34', '#4a3318', wear=0.3)
lea = leather('lea', '#3b2416', wearcol='#9a6a3e')
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.4)
stl = metal('steel', '#c3cad2', rgh=0.24, grime=0.6, dent=0.7)
rust = metal('rust', '#5a4a40', rgh=0.55, grime=1.2)
gld = metal('brass', '#b98a3c', rgh=0.34, wearcol='#f3d391')
hik = wood('hik', '#8a5a30', '#4a2c14')
ivory = plain('ivory', '#eadfc2', rgh=0.35, wear=0.3)
nose = plain('nose', '#0c0808', rgh=0.18)
gum = plain('gum', '#4a1712', rgh=0.4)
rp = rope_mat('rope', '#b3925c', '#4a3518')

head(skn)
eyes(z=1.305)
neck(skn)
# hood: the bear's skull over his
def hf(d, u, v):
    k = 1 + 0.02 * math.sin(u * TAU * 9 + v * 7) * math.sin(v * 15)
    return k * (1 + 0.05 * smooth((d.y) / 0.8))
cap(fr, grow=1.115, edge=lambda a: 0.66 if math.sin(a) > -0.25 else lerp(0.66, 0.375, smooth((-math.sin(a) - 0.25) / 0.45)), nv=16, nu=44, th=0.03, fn=hf)
# brow and muzzle
def mz(d):
    return 1 + 0.03 * math.sin(d.x * 20) * math.sin(d.z * 17)
ball((0, -0.36, 1.655), (0.150, 0.215, 0.105), fr, n=22, m=14, fn=mz)
ball((0, -0.20, 1.735), (0.235, 0.20, 0.10), fr, n=20, m=12, fn=mz)
ball((0, -0.555, 1.69), (0.052, 0.036, 0.036), nose, n=14, m=9)
for s in (1, -1):
    ball((0.105 * s, -0.385, 1.60), (0.062, 0.135, 0.062), fr, n=14, m=9, fn=mz)
    ball((0.115 * s, -0.375, 1.748), (0.022, 0.016, 0.024), nose, n=10, m=7)
    ball((0.112 * s, -0.355, 1.775), (0.052, 0.04, 0.022), frd, n=10, m=6)
    # ears
    M = Matrix.Translation((0.27 * s, -0.02, 1.76)) @ Matrix.Rotation(0.55 * s, 4, 'Y')
    ball((0, 0, 0), (0.105, 0.055, 0.105), fr, n=16, m=10, M=M, fn=mz)
    ball((0, -0.036, 0.004), (0.066, 0.03, 0.066), frd, n=12, m=8, M=M)
    # canines and small teeth over his brow
    tube([(0.088 * s, -0.485, 1.585), (0.092 * s, -0.50, 1.535), (0.086 * s, -0.485, 1.478)], lambda t: 0.0185 * (1 - 0.86 * t), ivory, n=9, steps=7, bone='head')
    for i in range(4):
        tube([((0.118 + 0.014 * i) * s, -0.45 + 0.042 * i, 1.575), ((0.120 + 0.014 * i) * s, -0.452 + 0.042 * i, 1.533)], lambda t: 0.012 * (1 - 0.8 * t), ivory, n=6, steps=4, bone='head')
for x in (-0.045, -0.015, 0.015, 0.045):
    tube([(x, -0.535, 1.60), (x, -0.54, 1.565)], lambda t: 0.0105 * (1 - 0.55 * t), ivory, n=6, steps=4, bone='head')
ball((0, -0.36, 1.588), (0.125, 0.17, 0.028), gum, n=16, m=7)
# his own hair and a rough short beard under it
for s in (1, -1):
    lock([(0.345 * s, -0.20, 1.48), (0.40 * s, -0.215, 1.34), (0.385 * s, -0.215, 1.17)], 0.06, 0.03, frd, up=(s, -0.4, 0))
# body
T = torso(moss, w=0.186, d=0.146)
def vest(u, v):
    a = lerp(-PI / 2 + 0.36, 1.5 * PI - 0.36, u)
    z = lerp(0.945, 0.555, v)
    w = lerp(0.165, 0.216, smooth(v * 2.4)) * lerp(1, 0.97, smooth((v - 0.5) * 2))
    d = lerp(0.138, 0.178, smooth(v * 2.2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
V = sheet(vest, 30, 9, green, bone=lambda v, a, b: torso_w(v), su=1.1, sv=0.4, solid=0.024, flip=True)
for s in (1, -1):
    tube([vest(0.0 if s > 0 else 1.0, i / 10) + Vector((0, -0.012, 0)) for i in range(11)], (0.015, 0.012), lea, n=7, steps=16, bone=lambda v, t: torso_w(v))
    for i in range(3):
        z = 0.86 - i * 0.09
        p = vest(0.0 if s > 0 else 1.0, (0.945 - z) / 0.39)
        tube([p + Vector((0, -0.02, 0.004)), Vector((p.x * 0.4, p.y - 0.035, z)), Vector((0, p.y - 0.03, z))], 0.0062, rp, n=6, steps=6, bone=lambda v, t: torso_w(v))
        tube([p + Vector((0.004 * s, -0.026, -0.017)), p + Vector((0.004 * s, -0.026, 0.017))], 0.0095, ivory, n=7, steps=4, bone=lambda v, t: torso_w(v))
pt = stick(V, (0.15, -0.2, 0.70), 0.004)
plate([(-0.04, -0.035), (0.04, -0.038), (0.037, 0.034), (-0.038, 0.038)], 0.01, patch, 'spine', M=pt)
# fur collar: the bear's ruff, and its forelegs knotted on his chest
rn = random.Random(3)
for j, (rr, z, n) in enumerate(((0.235, 0.895, 22), (0.20, 0.94, 20))):
    for i in range(n):
        a = TAU * (i + 0.5 * j) / n
        x, y = math.cos(a), math.sin(a)
        lock([(x * rr * 0.72, y * rr * 0.72, z + 0.05), (x * rr * 1.08, y * rr * 0.95, z + 0.02), (x * rr * 1.2, y * rr * 1.02, z - 0.075 - rn.random() * 0.03)], 0.07, 0.035, fr, bone=lambda v, t: [('chest', 1 - 0.45 * smooth((abs(v.x) - 0.15) / 0.1)), ('arm' + ('L' if v.x > 0 else 'R'), 0.45 * smooth((abs(v.x) - 0.15) / 0.1))], up=(x, y, 0.4), steps=7, n=7)
for s in (1, -1):
    pts = [(0.19 * s, -0.10, 0.91), (0.125 * s, -0.20, 0.86), (0.045 * s, -0.235, 0.78), (0.055 * s, -0.235, 0.67)]
    tube(pts, lambda t: (0.042 * (1 - 0.15 * t), 0.026), fr, n=12, steps=14, up=(0, -1, 0), bone='chest')
    ball((0.056 * s, -0.236, 0.645), (0.05, 0.034, 0.042), fr, n=14, m=9, bone='chest', fn=mz)
    for i in range(4):
        x = (0.056 + (i - 1.5) * 0.022) * s
        tube([(x, -0.262, 0.632), (x, -0.274, 0.605), (x, -0.262, 0.580)], lambda t: 0.0075 * (1 - 0.8 * t), ivory, n=6, steps=5, bone='chest')
for i in range(3):
    band((0, -0.236, 0.775 + i * 0.013), (0.088, 0.034), 0.014, 0.006, rp, bone='chest', n=18)
# the hide down his back
ch = [('cpL', math.radians(58), 3), ('cpR', math.radians(122), 3)]
A = (0.93, 0.16, (0.20, 0.175), (0.36, 0.33))
skirt(fr, A[0], A[1], A[2], A[3], arc=(math.radians(8), math.radians(172)), chains=ch, nu=28, nv=14, ragged=0.13, wav=0.03, waves=8, seed=6, hip='chest', solid=0.028, curve=0.8)
skirt(suede, A[0] - 0.01, A[1] + 0.03, (0.19, 0.165), (0.345, 0.315), arc=(math.radians(10), math.radians(170)), chains=ch, nu=22, nv=9, ragged=0.13, wav=0.03, waves=8, seed=6, hip='chest', solid=0.0, curve=0.8)
cb = chain_bones(ch, *A, hip='chest'); tp = tips(ch, A[1], A[3])
# hind paws hanging at the hem
for s, nm in ((1, 'cpL'), (-1, 'cpR')):
    c = Vector((0.275 * s, 0.20, 0.20))
    tube([c + Vector((-0.02 * s, 0.02, 0.12)), c + Vector((0, 0.01, 0.04)), c], lambda t: (0.045, 0.03), fr, n=10, steps=7, up=(0, 1, 0), bone=f'sp_{nm}_2')
    for i in range(4):
        q = c + Vector(((i - 1.5) * 0.02, 0.018, -0.005))
        tube([q, q + Vector((0, 0.012, -0.03)), q + Vector((0, 0.0, -0.055))], lambda t: 0.0075 * (1 - 0.8 * t), ivory, n=6, steps=5, bone=f'sp_{nm}_2')
# belt, knife, trap
band((0, 0, 0.578), (0.215, 0.182), 0.054, 0.016, tc, bone='hips', n=30, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.202, 0.578)), 0.08, 0.062, gld, 'hips')
pouch(Matrix.Translation((-0.145, -0.165, 0.548)) @ Matrix.Rotation(-0.6, 4, 'Z'), (0.08, 0.05, 0.095), lea, 'hips', gld)
KN = Matrix.Translation((0.225, -0.075, 0.53)) @ Matrix.Rotation(PI / 2 - 0.2, 4, 'Z') @ Matrix.Rotation(0.2, 4, 'Y')
plate([(-0.03, 0.03), (0.03, 0.03), (0.026, -0.10), (0.0, -0.15), (-0.022, -0.10)], 0.02, lea, 'hips', M=KN)
tube([(0, 0, 0.03), (0.004, 0, 0.115)], (0.017, 0.013), ivory, n=9, steps=5, bone='hips', M=KN)
box((0, 0, 0.034), (0.07, 0.022, 0.012), gld, 'hips', bevel=0.003, M=KN)
# a jawed trap folded at his back hip
TR = Matrix.Translation((-0.225, 0.10, 0.50)) @ Matrix.Rotation(PI / 2 + 0.55, 4, 'Z')
for q in (1, -1):
    tube([(math.cos(PI * i / 12) * 0.085, 0.01 * q, math.sin(PI * i / 12) * 0.085 * q * 0.9) for i in range(13)], 0.0085, rust, n=6, steps=18, bone='hips', M=TR)
    for i in range(1, 9):
        a = PI * i / 9
        p = Vector((math.cos(a) * 0.085, 0.01 * q, math.sin(a) * 0.0765 * q))
        tube([p, p * 0.72 + Vector((0, -0.01, 0))], lambda t: 0.0085 * (1 - 0.85 * t), stl, n=5, steps=3, bone='hips', M=TR)
box((0, 0, 0), (0.20, 0.02, 0.022), rust, 'hips', bevel=0.004, M=TR)
links([(0.09, 0, 0), (0.12, -0.01, -0.06), (0.09, 0.0, -0.13)], 0.014, 0.0042, rust, 'hips', M=TR)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.066, 0.058, 0.052))
    sleeve(s, moss, [(0.0, 0.082), (0.06, 0.083), (0.13, 0.082), (0.185, 0.08), (0.20, 0.084)], fn=lambda a, t: 1 + 0.035 * math.sin(a * 4 + t * 9))
    band((0, 0, -0.195), (0.077, 0.077), 0.034, 0.013, moss, bone=lambda v, i, L=L: [('arm' + L, 0.4), ('fore' + L, 0.6)], M=armM(s), flip=s < 0, n=16)
    # laced leather bracers
    loft([dict(p=(0, 0, -0.232), r=0.055), dict(p=(0, 0, -0.238), r=0.066), dict(p=(0, 0, -0.32), r=0.058), dict(p=(0, 0, -0.326), r=0.05)], lea, n=16, bone='fore' + L, M=armM(s), flip=s < 0)
    for i in range(3):
        band((0, 0, -0.252 - i * 0.028), (0.0655 - i * 0.003,) * 2, 0.01, 0.005, rp, bone='fore' + L, M=armM(s), flip=s < 0, n=14)
    fist(s, skn if s > 0 else lea)
    leg(s, trs, r=(0.108, 0.094, 0.072), puff=lambda t: 1 + 0.07 * math.sin(clamp((t - 0.35) / 0.45) * PI))
    M = Matrix.Translation((HIP.x * s, -0.095, 0.275)) @ Matrix.Rotation(0.12, 4, 'X')
    def kp(v): return Vector((v.x, v.y + (v.x / 0.1) ** 2 * 0.05, v.z))
    plate([(-0.055, -0.05), (0.055, -0.045), (0.05, 0.05), (-0.05, 0.047)], 0.012, patch, 'shin' + L, M=M, bend=kp)
    boot(s, lea, plain('sole', '#1a120c', rgh=0.8), h=0.215, w=0.079, lg=0.138, lace=rp)
    for i in range(12):
        a = TAU * i / 12
        x, y = math.cos(a), math.sin(a)
        lock([(HIP.x * s + x * 0.07, y * 0.075, 0.235), (HIP.x * s + x * 0.098, y * 0.105, 0.225), (HIP.x * s + x * 0.10, y * 0.107, 0.165)], 0.05, 0.022, fr, bone='shin' + L, up=(x, y, 0.3), steps=6, n=6)
# the felling axe
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(64), 4, 'X')
tube([(0, 0.035, -0.36), (0, 0.012, -0.28), (0, 0.0, -0.10), (0, 0.006, 0.18), (0, -0.004, 0.46), (0, -0.004, 0.66)], lambda t: (0.019, 0.026), hik, n=12, steps=20, up=(0, 1, 0), bone='weapR', M=M)
for i in range(8):
    band((0, 0.0, -0.09 + i * 0.024), (0.0195, 0.0265), 0.022, 0.006, lea, bone='weapR', n=12, M=M)
axe_head(M @ Matrix.Translation((0, -0.004, 0.575)), 0.30, 0.36, 0.06, stl, 'weapR', beard=0.32, back=0.55, eye=0.045)
box((0, -0.004, 0.575), (0.056, 0.07, 0.19), rust, 'weapR', bevel=0.01, M=M)
for i in range(4):
    tube([(0.026, -0.045, 0.655 - i * 0.045), (0.0, 0.045, 0.64 - i * 0.045), (-0.026, -0.045, 0.655 - i * 0.045)], 0.008, rp, n=6, steps=8, bone='weapR', M=M)
for s in (1, -1):
    tube([(0.030 * s, -0.075, 0.60), (0.024 * s, -0.12, 0.575), (0.03 * s, -0.075, 0.55), (0.024 * s, -0.14, 0.53)], 0.0048, tc, n=5, steps=9, bone='weapR', M=M, team=1)
done('emman', [weap_bone(-1)] + cb, tp)
