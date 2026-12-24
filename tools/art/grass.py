"""Where the living grass stands: tall in the brush, short tufts over the lawns, a fringe along the edges.
python grass.py <map>   (after world.py, whose pictures say where the grass grows)"""
import math, os, sys
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'world.py')).read()
exec(src[:src.rindex('\nmain()')])
rn = np.random.default_rng(77 + IDX)
A = np.asarray(Image.open(f'{D}/{NAME}_a.webp').convert('RGB')).astype(np.float32) / 255
VS = np.asarray(Image.open(f'{D}/{NAME}_b.webp').convert('RGB')).astype(np.float32) / 255
at = lambda I, x, y: I[np.clip(((y + H2 / 2) / H2 * I.shape[0]).astype(int), 0, I.shape[0] - 1), np.clip(((x + W2 / 2) / W2 * I.shape[1]).astype(int), 0, I.shape[1] - 1)]
out = []   # x, z, scale, turn, kind, tint
def spread(x, y, r):
    """Drop points that stand closer than r to an earlier one."""
    keep, G = [], {}
    for i, (a, b) in enumerate(zip(x, y)):
        k = (int(a // r), int(b // r)); ok = True
        for p in range(-1, 2):
            for q in range(-1, 2):
                for j in G.get((k[0] + p, k[1] + q), ()):
                    if (x[j] - a) ** 2 + (y[j] - b) ** 2 < r * r:
                        ok = False
        if ok:
            keep.append(i); G.setdefault(k, []).append(i)
    return np.array(keep, int)
XY = lambda n: (rn.uniform(-W2 / 2, W2 / 2, n).astype(np.float32), rn.uniform(-H2 / 2, H2 / 2, n).astype(np.float32))
# brush: tall and close, lower at its rim, with a wandering outline
for b in M['brush']:
    x1, y1, x2, y2, r = b
    n = 9000
    x = rn.uniform(min(x1, x2) - r - 0.6, max(x1, x2) + r + 0.6, n).astype(np.float32); y = rn.uniform(min(y1, y2) - r - 0.6, max(y1, y2) + r + 0.6, n).astype(np.float32)
    d = cap(x, y, b) + 0.16 * np.sin(x * 3.1 + y * 1.7) + 0.10 * np.sin(y * 5.3 - x * 2.2)
    ok = (d < 0.30) & (room(x, y) > -0.35); x, y, d = x[ok], y[ok], d[ok]
    k = spread(x, y, 0.235)
    for i in k:
        s = 0.62 + 0.42 * min(1, max(0, (0.30 - d[i]) / 0.7)) + rn.uniform(-0.08, 0.14)
        out.append((x[i], y[i], s, rn.uniform(0, 1), 0, rn.uniform(0, 1)))
nb = len(out)
# lawns: tufts where the painted grass is thick, bunched by noise
x, y = XY(60000)
g = at(A, x, y)[:, 1]; rm = room(x, y); ld = land(x, y)
br = np.min([cap(x, y, b) for b in M['brush']], 0)
clump = 0.5 + 0.5 * np.sin(x * 1.9 + 1.3 * np.sin(y * 1.1)) * np.sin(y * 2.3 + 1.1 * np.sin(x * 0.8))
ok = (g > 0.55) & (ld > 0.12) & (br > 0.25) & (rn.uniform(0, 1, len(x)) < np.where(rm > 0.2, 0.25 + 0.5 * clump, 0.95))
x, y, rm = x[ok], y[ok], rm[ok]
k = spread(x, y, 0.42)
for i in k:
    out.append((x[i], y[i], rn.uniform(0.20, 0.32) if rm[i] > 0 else rn.uniform(0.30, 0.52), rn.uniform(0, 1), 1, rn.uniform(0, 1)))
nl = len(out) - nb
# the fringe: hangs over the edge of every lawn
for p, L in [even(l, 0.24) for l in contour(land)]:
    no = outward(p)
    q = p - no * 0.06
    gg = at(A, (p - no * 0.35)[:, 0], (p - no * 0.35)[:, 1])[:, 1]
    for i in range(len(p)):
        if gg[i] > 0.45 or rn.random() < 0.10:
            out.append((q[i, 0] + rn.normal(0, 0.05), q[i, 1] + rn.normal(0, 0.05), rn.uniform(0.34, 0.60), rn.uniform(0, 1), 2, rn.uniform(0, 1)))
o = np.array(out, np.float32)
sl = np.clip(((o[:, 0] + 56) / 112 * 8).astype(int), 0, 7)
order = np.lexsort((rn.uniform(0, 1, len(o)), sl)); o, sl = o[order], sl[order]   # shuffled inside a slice, so a thinner lawn is just a shorter list
starts = [int(np.searchsorted(sl, i)) for i in range(9)]
P_ = np.stack([np.round(o[:, 0] * 500), np.round(o[:, 1] * 500)], 1).astype(np.int16)
K_ = np.stack([np.round(o[:, 2] * 180), np.round(o[:, 3] * 255), o[:, 4] * 100, np.round(o[:, 5] * 255)], 1).clip(0, 255).astype(np.uint8)
write(f'{D}/{NAME}_g.bin', dict(p=P_, k=K_), dict(starts=starts))
print('grass', len(o), 'brush', nb, 'lawn', nl, 'fringe', len(o) - nb - nl, os.path.getsize(f'{D}/{NAME}_g.bin') // 1024, 'KB')
