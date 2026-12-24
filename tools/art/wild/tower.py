"""The guardians of the wild map. python tower.py tower|core
Three split stones lean together, roots as thick as a man have climbed them and hold a crystal in the light. Nothing here was cut by a mason."""
import os, sys, math, random
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.dirname(H)]
from mapkit import *
import kit, wk

what = sys.argv[1]; reset()
RT = lambda a, ax='Z': Matrix.Rotation(a, 4, ax)
TR = lambda *v: Matrix.Translation(v)
bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0, 0.2))]
sig = plain('signal', '#e8f4ff', rgh=0.06, emi=1.0)
sg2 = plain('signalb', '#cfe0f0', rgh=0.10, emi=0.55)
m = stone('stone', '#66726f', '#28302f', moss=('#526f28', 0.52), rgh=0.80, scale=0.8, crack=0.7, wear=0.9, wearcol='#a9ab98')
bk = wood('bark', '#5a4530', '#241a11', rgh=0.88, scale=1.1, wear=0.55, wearcol='#94784f')
ms = plain('moss', '#4a6a22', rgh=0.95, wear=0.6, wearcol='#86a03c', ao=0.8); lf = plain('leaf', '#3f7a34', rgh=0.55, wear=0.5, wearcol='#94bf52', ao=0.8, top=0.3); lt = plain('leaft', '#2c6a58', rgh=0.55, wear=0.5, wearcol='#6fb08a', ao=0.8, top=0.3); ld = plain('leafd', '#1c3418', rgh=0.85)


def slab(seed, size, at, yaw=0.0, lean=0.0, side=0.0, mat=None, sink=0.25, tris=900, **k):
    """A real split block: sculpted fine, then thinned; stands at `at`, leaning towards the middle by `lean`."""
    s = np.array(size); V, F = wk.march(wk.rock_field(seed, size, cuts=1, cw=0.6, chip=0.0, **k), -s * 0.56 - 0.25, s * 0.56 + 0.25, max(size) / 34)
    M = TR(*at) @ RT(yaw) @ RT(-lean, 'Y') @ RT(side, 'X') @ TR(0, 0, s[2] * 0.5 - sink); o = part([tuple(v) for v in V], [tuple(int(i) for i in f[::-1]) for f in F], mat or m, bone='body', M=M, angle=60)
    d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1.0, tris / len(F)); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='d'); return o


def crystal(c, r, h, bone, n=6, seed=1, mat=None, dirn=(0, 0, 1), team=1):
    """A grown crystal: uneven sides, one long point, a short broken one beneath."""
    rn = random.Random(seed); k = [rn.uniform(0.80, 1.16) for _ in range(n)]; a0 = rn.uniform(0, 6); da = [rn.uniform(-0.16, 0.16) for _ in range(n)]; V = [Vector((0, 0, -h * 0.42))]
    for z, s in ((-0.20, 0.80), (0.10, 1.0), (0.24, 0.78)):
        for i in range(n): a = a0 + TAU * i / n + da[i]; V.append(Vector((math.cos(a) * r * s * k[i], math.sin(a) * r * s * k[i], h * (z + (rn.uniform(-0.05, 0.05) if z > 0.2 else 0)))))
    V.append(Vector((r * 0.12, -r * 0.08, h * 0.58))); F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]
    for j in range(2):
        for i in range(n): a, b = 1 + j * n + i, 1 + j * n + (i + 1) % n; F.append((a, b, b + n, a + n))
    F += [(1 + 2 * n + i, 1 + 2 * n + (i + 1) % n, 1 + 3 * n) for i in range(n)]
    q = Vector((0, 0, 1)).rotation_difference(Vector(dirn).normalized()).to_matrix().to_4x4(); return part(V, F, mat or sig, bone=bone, team=team, flat=True, M=TR(*c) @ q, bevel=0.014)


def cluster(at, seed, n=5, r=0.10, h=0.5, spread=0.55, out=(0, 0)):
    rn = random.Random(seed)
    for i in range(n):
        a = rn.uniform(0, TAU); q = rn.uniform(0, 1); d = (math.cos(a) * spread * q + out[0], math.sin(a) * spread * q + out[1], 1.0); hh = h * (1.1 - 0.6 * q) * rn.uniform(0.8, 1.15)
        crystal((at[0] + math.cos(a) * r * 1.5 * q, at[1] + math.sin(a) * r * 1.5 * q, at[2] + hh * 0.32), r * (1.1 - 0.4 * q) * rn.uniform(0.8, 1.2), hh, 'body', n=5, seed=seed * 9 + i, mat=sg2 if i % 2 else sig, dirn=d)


def vine(pts, r0, r1, seed, steps=20, n=8):
    s = seed * 1.7; tube([Vector(p) for p in pts], lambda t: r0 + (r1 - r0) * t ** 0.8, bk, n=n, steps=steps, bone='body', fn=lambda a, t: 1 + 0.16 * math.sin(a * 3 + t * 14 + s) + 0.10 * math.sin(a * 5 - t * 23 + s * 2) + 0.10 * math.sin(t * 31 + s))


def around(n, fn, turn=0.0):
    for i in range(n):
        k = len(PARTS); fn(i); M = RT(turn + TAU * i / n)
        for o in PARTS[k:]: o.data.transform(M)


def tufts(L, seed):
    rn = random.Random(seed)
    for i, (x, y, z, s) in enumerate(L): leafage((x, y, z), (s, s, s * 0.6), int(26 + 34 * s), 0.24 + 0.14 * s, lf if i % 3 else lt, seed + i, low=-0.3, sway=0, bone='body')


if what == 'tower':
    bones += [('top', 'body', (0, 0, 4.35)), ('ring', 'body', (0, 0, 4.35))]
    slab(31, (1.05, 1.30, 3.7), (0.78, -0.10, 0), 0.2, 0.17, 0.05, sides=6, tilt=0.10, top=0.7); slab(47, (0.95, 1.20, 3.0), (-0.52, 0.74, 0), 2.25, 0.19, -0.05, sides=6, tilt=0.10, top=0.7); slab(12, (0.95, 1.10, 2.5), (-0.50, -0.76, 0), 4.05, 0.18, 0.04, sides=6, tilt=0.12, top=0.7)
    slab(5, (0.9, 0.7, 0.8), (1.20, 0.80, 0), 0.7, 0, 0.2, tris=320, sink=0.25); slab(8, (0.8, 0.9, 0.62), (0.35, -1.30, 0), 1.9, 0.1, 0, tris=320, sink=0.2); slab(9, (0.7, 0.6, 0.55), (-1.28, 0.02, 0), 0.2, 0.1, 0.1, tris=280, sink=0.2)
    # roots: up from the ground, round the stones, into a hand that holds the light
    vine([(1.75, -0.65, -0.05), (1.25, -0.62, 0.35), (0.75, -0.78, 1.15), (-0.05, -0.92, 1.9), (-0.62, -0.30, 2.6), (-0.45, 0.42, 3.15), (0.12, 0.52, 3.6), (0.42, 0.16, 4.05), (0.30, -0.10, 4.55)], 0.23, 0.05, 1, 30)
    vine([(-1.72, 0.85, -0.05), (-1.22, 0.60, 0.4), (-1.02, 0.10, 1.05), (-0.80, -0.72, 1.7), (-0.05, -0.82, 2.35), (0.66, -0.55, 2.95), (0.52, 0.05, 3.5), (-0.10, 0.42, 3.95), (-0.30, 0.18, 4.6)], 0.21, 0.045, 2, 30)
    vine([(0.65, 1.75, -0.05), (0.62, 1.18, 0.35), (0.10, 1.12, 1.05), (-0.75, 0.95, 1.65), (-0.98, 0.15, 2.2), (-0.52, -0.52, 2.8), (0.12, -0.52, 3.4), (0.42, -0.30, 4.0), (0.12, -0.34, 4.65)], 0.20, 0.045, 3, 30)
    vine([(-0.9, -1.75, -0.05), (-0.62, -1.28, 0.3), (-0.05, -1.05, 0.9), (0.62, -0.72, 1.55), (1.12, -0.05, 2.1), (0.80, 0.55, 2.7), (0.10, 0.62, 3.2), (-0.36, 0.20, 3.7), (-0.34, -0.16, 4.35)], 0.18, 0.04, 4, 30)
    vine([(1.85, 0.55, -0.05), (1.45, 0.35, 0.3), (1.30, 0.20, 1.0), (1.18, 0.52, 1.7), (0.72, 0.72, 2.3)], 0.14, 0.03, 5, 16, 6)
    for i, (x, y, z, r) in enumerate([(0.95, 0.12, 3.05, .30), (-0.52, 0.60, 2.62, .26), (-0.45, -0.62, 2.15, .28), (1.2, .8, .52, .3), (.35, -1.3, .40, .27)]): ball((x, y, z), (r, r * 0.9, r * 0.32), ms, n=12, m=7, bone='body')
    tufts([(1.0, 0.25, 3.18, .30), (-0.55, 0.72, 2.75, .26), (-0.62, -0.72, 2.25, .24), (1.55, -0.25, .25, .34), (-1.35, -0.5, .22, .36), (0.2, 1.55, .22, .30), (-0.35, -1.65, .2, .28)], 60)
    cluster((1.28, 0.18, 0.55), 3, 5, 0.11, 0.62, out=(0.5, 0.1)); cluster((-0.95, -0.95, 0.35), 4, 4, 0.10, 0.52, out=(-0.4, -0.4)); cluster((-0.75, 1.15, 0.30), 6, 4, 0.10, 0.50, out=(-0.25, 0.5))
    crystal((0, 0, 4.35), 0.40, 1.55, 'top', n=6, seed=2)
    for i in range(3): a = TAU * i / 3 + 0.4; crystal((math.cos(a) * 0.62, math.sin(a) * 0.62, 4.45 + 0.12 * i), 0.075, 0.34, 'ring', n=5, seed=20 + i, mat=sg2)
    tr, lo = 12500, 4600
else:
    bones += [('top', 'body', (0, 0, 2.75)), ('ring', 'body', (0, 0, 2.2)), ('ring2', 'body', (0, 0, 3.4))]
    for i, (s, w, d, h, r, l) in enumerate([(61, 1.0, 1.35, 3.3, 1.92, -.10), (62, .9, 1.1, 2.4, 1.98, -.16), (63, .95, 1.25, 3.0, 1.90, -.12), (64, .85, 1.0, 2.1, 2.02, -.18), (65, 1.0, 1.3, 3.6, 1.95, -.09), (66, .9, 1.05, 2.3, 1.98, -.15)]):
        a = TAU * i / 6 + 0.25; slab(s, (w * .85, d, h), (math.cos(a) * r, math.sin(a) * r, 0), a, l, 0.05 * (-1) ** i, sides=6, tilt=0.10, top=0.6, tris=620, sink=0.3); ball((math.cos(a) * (r + .1), math.sin(a) * (r + .1), h - .42), (0.30, 0.26, 0.10), ms, n=12, m=7, bone='body')
    slab(71, (2.9, 2.7, 0.9), (0, 0, 0), 0.4, 0, 0, tris=700, sink=0.42)
    def root_(i):
        s = 1 if i % 2 else -1; j = 0.12 * math.sin(i * 2.3)
        vine([(2.75, (0.75 + j) * s, -0.05), (2.05, 0.62 * s, 0.25), (1.35, 0.42 * s, 0.65), (0.98, 0.05 * s, 1.35), (1.08, -0.35 * s, 2.15), (0.95, -0.58 * s, 2.95), (0.45, -0.52 * s, 3.65), (0.05, -0.15 * s, 4.05)], 0.23, 0.04, i + 7, 24)
    around(7, root_)
    crystal((0, 0, 2.55), 0.66, 2.5, 'top', n=7, seed=5)
    for i in range(6): a = TAU * i / 6 + 0.55; cluster((math.cos(a) * 1.12, math.sin(a) * 1.12, 0.42), 30 + i, 4, 0.11, 0.62, out=(math.cos(a) * .5, math.sin(a) * .5))
    for i in range(5): a = TAU * i / 5; crystal((math.cos(a) * 1.0, math.sin(a) * 1.0, 2.2 + .15 * (i % 2)), 0.07, 0.34, 'ring', n=5, seed=50 + i, mat=sg2)
    for i in range(3): a = TAU * i / 3 + .7; crystal((math.cos(a) * .7, math.sin(a) * .7, 3.45), 0.06, 0.28, 'ring2', n=5, seed=70 + i, mat=sg2)
    tufts([(math.cos(a) * 2.3, math.sin(a) * 2.3, .22, .36) for a in (0.0, 1.3, 2.5, 3.6, 4.9, 5.7)] + [(math.cos(TAU * i / 6 + .25) * 1.95, math.sin(TAU * i / 6 + .25) * 1.95, h, .26) for i, h in ((0, 3.0), (2, 2.7), (4, 3.3))] + [(0, 0, 4.05, .34)], 90)
    tr, lo = 13500, 5000

kit.BASE_BONES.clear()
finish('maps/rootwild_' + what, bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='still'), tris=tr, low=lo)
