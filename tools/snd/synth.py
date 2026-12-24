# Every sound in the game is worked out here from numbers: no recordings, no samples.
import numpy as np
from scipy import signal as sg
from scipy.fft import rfft, irfft, next_fast_len
SR = 44100; TAU = 2 * np.pi
class R:                                                   # one dice for each sound, so adding a sound never changes another
    g = np.random.default_rng(1)
def seed(s): R.g = np.random.default_rng(s)
def N(d): return max(1, int(round(d * SR)))
def T(d): return np.arange(N(d)) / SR
def rr(a, b): return R.g.uniform(a, b)
def noise(d): return R.g.standard_normal(N(d)) * .33
def pink(d):
    x = R.g.standard_normal(N(d)); return sg.lfilter([.049922035, -.095993537, .050612699, -.004408786], [1, -2.494956002, 2.017265875, -.522189400], x) * 1.6
def perc(d, a=.002, k=8.): t = T(d); return (1 - np.exp(-t / max(a, 1e-4) * 3)) * np.exp(-t * k)
def curve(d, *pts):                                        # straight lines through (time, value)
    p = np.array(pts, float); return np.interp(T(d), p[:, 0], p[:, 1])
def smooth(d, *pts):
    p = np.array(pts, float); t = T(d); i = np.clip(np.searchsorted(p[:, 0], t, 'right') - 1, 0, len(p) - 2); a, b = p[i], p[i + 1]; u = np.clip((t - a[:, 0]) / np.maximum(1e-6, b[:, 0] - a[:, 0]), 0, 1); u = u * u * (3 - 2 * u); return a[:, 1] + (b[:, 1] - a[:, 1]) * u
def _b(kind, f, o=2): return sg.butter(o, np.clip(np.array(f, float) / (SR / 2), 1e-5, .995), kind, output='sos')
def lp(x, f, o=2): return sg.sosfilt(_b('low', f, o), x, axis=-1)
def hp(x, f, o=2): return sg.sosfilt(_b('high', f, o), x, axis=-1)
def bp(x, a, b, o=2): return sg.sosfilt(_b('band', [a, b], o), x, axis=-1)
def res(x, f, q): b, a = sg.iirpeak(min(f, SR * .49), q, fs=SR); return sg.lfilter(b, a, x, axis=-1)
def eq(x, f, db, q=1.):
    A = 10 ** (db / 40); w = TAU * f / SR; al = np.sin(w) / (2 * q); c = np.cos(w); return sg.lfilter([1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A], x, axis=-1)
def shelf(x, f, db):                                       # tilts the top
    A = 10 ** (db / 40); w = TAU * f / SR; c, s = np.cos(w), np.sin(w); al = s / 2 * np.sqrt(2); r = 2 * np.sqrt(A) * al
    return sg.lfilter([A * ((A + 1) + (A - 1) * c + r), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r)], [(A + 1) - (A - 1) * c + r, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r], x, axis=-1)
def sat(x, k=1.5): return np.tanh(x * k) / np.tanh(k)
# noise pushed through a moving band: the air a blade cuts, wind, water
def air(d, f, w=.5, src=None, tilt=0.):                    # f: centre in Hz over time (array or points), w: width in octaves (number or array)
    x = noise(d) if src is None else src; n = len(x); nf, h = 1024, 256; win = np.sqrt(sg.get_window('hann', nf)); m = n // h + 5; p = np.pad(x, (nf, nf * 2)); fr = np.fft.rfftfreq(nf, 1 / SR); lf = np.log2(np.maximum(fr, 20)); o = np.zeros(n + nf * 3)
    f = np.asarray(f if np.ndim(f) == 1 and len(f) == n else curve(d, *f)); w = np.broadcast_to(np.asarray(w, float), n) if np.ndim(w) == 0 else np.asarray(w)
    for i in range(m):
        s = i * h + nf - nf // 2; c = min(n - 1, max(0, i * h)); g = np.exp(-.5 * ((lf - np.log2(f[c])) / w[c]) ** 2)
        if tilt: g = g * (np.maximum(fr, 40) / f[c]) ** tilt
        o[s:s + nf] += irfft(rfft(p[s:s + nf] * win) * g) * win
    return o[nf:nf + n] * .5
def ph(f): return np.cumsum(f) * TAU / SR                  # a moving pitch as a phase
def tone(d, f, k=None): return np.sin(ph(np.broadcast_to(f, N(d)) if np.ndim(f) == 0 else f)) * (1 if k is None else k)
def drop(d, f0, f1, tau, k, a=.001): t = T(d); return np.sin(ph(f1 + (f0 - f1) * np.exp(-t / tau))) * perc(d, a, k)
def modal(d, f, amp, dec, a=.0006, beat=0.):               # a struck thing: many tones, each dying at its own speed
    t = T(d); o = np.zeros(len(t))
    for i, (q, m, k) in enumerate(zip(f, amp, dec)):
        if q > SR * .46: continue
        p = rr(0, TAU); o += m * np.sin(TAU * q * t + p) * np.exp(-t * k)
        if beat: o += m * .7 * np.sin(TAU * q * (1 + beat * rr(.4, 1.6)) * t + rr(0, TAU)) * np.exp(-t * k * 1.1)
    return o * (1 - np.exp(-t / a))
BAR = np.array([1, 2.756, 5.404, 8.933, 13.34, 18.64]); BELL = np.array([.5, 1, 1.183, 1.506, 2, 2.514, 2.662, 3.011, 4.166, 5.433, 6.796, 8.215]); DISC = np.array([1, 1.73, 2.33, 3.91, 4.11, 6.30, 6.71, 9.34, 10.8, 13.1, 15.7]); SKIN = np.array([1, 1.594, 2.136, 2.296, 2.653, 2.918, 3.156, 3.501, 3.600, 4.06])
def metal(d, f, bright=1., k=5., n=16, beat=.002):         # a blade or plate
    q = f * np.concatenate([DISC, DISC[2:] * 1.37])[:n] * np.array([rr(.985, 1.015) for _ in range(n)]); return modal(d, q, np.array([bright ** i * rr(.6, 1.2) for i in range(n)]) , k * (1 + .22 * np.arange(n)), beat=beat)
def wood(d, f, k=38.):
    q = f * np.array([1, 2.57, 4.2, 5.4, 7.9, 11.3]); return modal(d, q, [1, .6, .42, .3, .2, .12], k * np.array([1, 1.4, 1.9, 2.3, 3, 4])) + bp(noise(d), f * 1.5, f * 9) * perc(d, .0004, 130) * 1.6
def crackle(d, rate, f=(900, 6000), k=(140, 500), amp=1.): # sparks, splinters, gravel: many tiny knocks
    o = np.zeros(N(d)); n = R.g.poisson(rate * d)
    for _ in range(n):
        s = int(rr(0, len(o) - 1)); q = np.exp(rr(np.log(f[0]), np.log(f[1]))); w = perc(.05, .0002, rr(*k)); g = res(noise(.05), q, 4) * 4 * w * rr(.15, 1) ** 2; e = min(len(o), s + len(g)); o[s:e] += g[:e - s]
    return o * amp
def bubble(f, k=26., up=1.35): d = min(.3, 5 / k); t = T(d); return np.sin(ph(f * (1 + (up - 1) * t / d))) * perc(d, .002, k)
def saw(f, n=None):                                        # a clean saw for a moving pitch
    f = np.asarray(f, float); p = np.cumsum(f) / SR; dt = f / SR; q = p % 1; y = 2 * q - 1
    a = q < dt; b = q > 1 - dt; u = q[a] / dt[a]; y[a] -= 2 * u - u * u - 1; u = (q[b] - 1) / dt[b]; y[b] -= u * u + 2 * u + 1; return y
def put(o, x, at, g=1.):
    i = N(at) if at > 0 else 0
    if o.ndim == 1: e = min(len(o), i + len(x)); o[i:e] += x[:e - i] * g if i < len(o) else 0
    else: e = min(o.shape[1], i + x.shape[-1]); o[:, i:e] += x[..., :e - i] * g
    return o
def add(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o
def mix(*xs):                                              # (sound, gain, when)
    n = max(len(x) + (N(a) if a else 0) for x, g, a in xs); o = np.zeros(n)
    for x, g, a in xs: put(o, x, a, g)
    return o
def conv(x, h): n = x.shape[-1] + h.shape[-1] - 1; m = next_fast_len(n, True); return irfft(rfft(x, m) * rfft(h, m), m)[..., :n]
_ir = {}
def room(kind):                                            # a space: first echoes off the walls, then a tail that loses its top first
    if kind in _ir: return _ir[kind]
    k = R.g; R.g = np.random.default_rng(77); d, pre, hi, lo, er = {'yard': (.9, .012, 4200, 200, .8), 'hall': (2.6, .026, 5200, 110, .55), 'cave': (3.4, .034, 3000, 90, .7), 'wood': (1.3, .016, 2600, 180, .6), 'temple': (3.0, .03, 6400, 130, .5)}[kind]; o = np.zeros((2, N(d * 1.15 + pre)))
    for c in (0, 1):
        x = R.g.standard_normal(o.shape[1]); t = np.arange(o.shape[1]) / SR; b = [(lo, 500, 1.), (500, 1600, .86), (1600, hi, .62), (hi, 14000, .34)]
        for a, e, s in b: o[c] += bp(x, a, e, 1) * np.exp(-6.9 * t / (d * s)) * (.9 if a < 1600 else .55)
        o[c] *= np.minimum(1, t / .02); o[c] = np.roll(o[c], N(pre)); o[c][:N(pre)] = 0
        for i in range(9): j = N(rr(.004, .06) + pre * .3); o[c][j] += rr(-1, 1) * er * 12 / (1 + i * .5)
        o[c] /= np.sqrt((o[c] ** 2).sum())
    R.g = k; _ir[kind] = o; return o
def wet(x, kind, g, stereo=False, pre=None):
    h = room(kind); y = np.stack([conv(x if x.ndim == 1 else x[c], h[c]) for c in (0, 1)]); n = y.shape[1]; o = np.zeros((2, n)); o[:, :x.shape[-1]] = x; o += y * g; return o if stereo else o.mean(0) * 1.2
def loud(x, win=.06):                                      # how strong the loudest moment feels, in dB
    m = x if x.ndim == 1 else x.mean(0); m = shelf(hp(m, 110), 1700, 3.5); w = N(win); m = np.pad(m, (0, w)); c = np.cumsum(np.insert(m * m, 0, 0)); return 10 * np.log10(max(1e-12, ((c[w:] - c[:-w]) / w).max()))
def trim(x, db=-54):
    m = np.abs(x) if x.ndim == 1 else np.abs(x).max(0); th = m.max() * 10 ** (db / 20); i = np.where(m > th)[0]
    return x[..., max(0, i[0] - 20):i[-1] + 1]
def fin(x, level=-15., fade=.03, ceil=.89):                # same strength for every sound, never over the top, silent ends
    x = hp(x, 28, 1); lo = lp(x, 210); m = np.abs(lo).max() + 1e-9; x = x + bp(np.tanh(lo / m * 3.2), 240, 1300) * m * .5; x = trim(x);     # a phone's speaker has no bass: give the low part a voice it can play
    x = x * 10 ** ((level - loud(x)) / 20); p = np.abs(x).max()
    if p > ceil: x = np.where(np.abs(x) > ceil * .6, np.sign(x) * (ceil * .6 + (ceil * .4) * np.tanh((np.abs(x) - ceil * .6) / (ceil * .4))), x)
    f = min(N(fade), x.shape[-1] // 3); x = x.copy(); x[..., -f:] *= np.linspace(1, 0, f) ** 1.5; a = min(40, x.shape[-1]); x[..., :a] *= np.linspace(0, 1, a); return x
def hz(s): return 440 * 2 ** ((({'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}[s[0]] + (s.count('#') - s[1:].count('b'))) + 12 * (int(s[-1]) + 1) - 69) / 12)
