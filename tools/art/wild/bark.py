"""Bark that repeats without a seam: colour, and how deep each dot lies. python bark.py [size]"""
import os, sys, numpy as np
from PIL import Image
S = int(sys.argv[1]) if len(sys.argv) > 1 else 512; DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../assets/maps/') + os.environ.get('KEY', 'rootwild')
srgb = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
def soft(seed, su, sv, p=1.0):
    """Endless noise: white noise with everything finer than (su, sv) of the tile taken out."""
    r = np.random.default_rng(seed); f = np.fft.fft2(r.normal(0, 1, (S, S))); y, x = np.meshgrid(np.fft.fftfreq(S) * S, np.fft.fftfreq(S) * S, indexing='ij'); k = np.exp(-((x * su) ** 2 + (y * sv) ** 2) * 2) ; a = np.real(np.fft.ifft2(f * k * ((x != 0) | (y != 0)))); return a / a.std()
V, U = np.meshgrid(np.arange(S) / S, np.arange(S) / S, indexing='ij'); w = soft(1, .16, .10) * 0.045 + soft(2, .05, .04) * 0.014
def warp(A, d): i = np.arange(S); X, Y = np.meshgrid(i, i); x = X + d * S; x0 = np.floor(x).astype(int); f = x - x0; return A[Y, x0 % S] * (1 - f) + A[Y, (x0 + 1) % S] * f
rid = 1 - np.minimum(1, np.abs(warp(soft(3, .030, .17), w)) * 1.25); rid2 = 1 - np.minimum(1, np.abs(warp(soft(4, .014, .070), w * 1.4)) * 1.2); fine = soft(5, .004, .016); big = soft(6, .14, .18)
furrow = np.clip(rid, 0, 1) ** 2.2; h = 1 - furrow * 0.85 - np.clip(rid2, 0, 1) ** 2.5 * 0.35 + fine * 0.05 + big * 0.06; h = (h - h.min()) / (h.max() - h.min())
gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * S / 40; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * S / 40; lit = np.clip(0.5 + gx * 0.55 + gy * 0.25, 0, 1.3)
a, b, c, d = srgb('#2a2019'), srgb('#5f4c39'), srgb('#8a745a'), srgb('#6d6a58'); t = lambda x, lo, hi: np.clip((x - lo) / (hi - lo), 0, 1)[..., None]
col = a + (b - a) * t(h, .15, .6); col = col + (c - col) * t(h, .62, .95) * .75; col = col + (d - col) * t(big, .2, 1.4) * .55; col = col * (0.62 + 0.55 * lit)[..., None] * (1 + fine * 0.05)[..., None]
im = Image.fromarray(np.dstack([np.clip(col * 255, 0, 255), h * 255]).astype(np.uint8)); im.save(DEST + '_bark.webp', quality=86, method=6, exact=True); im.convert('RGB').save('/tmp/work/w/bark.png'); print(os.path.getsize(DEST + '_bark.webp'))
