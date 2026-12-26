// The whole game in Node: every screen can be opened, touched and photographed.
import { THREE, renderer, shot, save, createCanvas, loadImage, GlobalFonts } from './gl.mjs';
import { DiskAssets } from './stage.mjs';
import fs from 'fs';
const F = new URL('../../assets/fonts/', import.meta.url).pathname; for (const [f, n] of [['sora-latin-400-normal', 'Sora'], ['sora-latin-600-normal', 'Sora'], ['sora-latin-800-normal', 'Sora'], ['barlow-condensed-latin-600-normal', 'Barlow Condensed'], ['barlow-condensed-latin-700-normal', 'Barlow Condensed'], ['cinzel-latin-900-normal', 'Cinzel']]) GlobalFonts.registerFromPath(F + f + '.woff2', n);
const { App } = await import('../../src/client/app.js'); const root = new URL('../../assets/', import.meta.url).pathname, sheets = process.env.UI || root + 'ui/';
export const quiet = () => ({ play() {}, event() {}, listen() {}, mood() {}, pulse() {}, scene() {}, vol() {}, unlock() {}, away() {}, tick() {} });
export async function app({ W = 915, H = 412, touch = true, set = {}, px = 1, quality, audio, net, dpr = 2 } = {}) {
  globalThis.localStorage ??= { getItem: () => null, setItem() {} }; globalThis.navigator ??= {}; const g = renderer(4, 4), cv = createCanvas(4, 4); const A = new DiskAssets(); A.got = A.want = 0; A.json = async (p) => JSON.parse(fs.readFileSync(root + p)); const mem = { getItem: () => JSON.stringify(set), setItem() {} };
  const a = new App({ R: g.r, cv, A, audio: audio || quiet(), touch, aa: touch, store: mem, net }); if (quality) { a.set.quality = quality; a.tier(); } a.tierCap = px; const cap = a.q.cap; a.q.cap = Math.max(W * H * px * px, +process.env.CAP || 0);
  const rs = a.R.setSize.bind(a.R); a.R.setSize = (w, h, s) => { g.W = w; g.H = h; const x = g.gl.getExtension('STACKGL_resize_drawingbuffer'); g.cv.width = w; g.cv.height = h; x?.resize?.(w, h); rs(w, h, false); }; const tier = a.tier.bind(a); a.tier = () => { tier(); a.q.cap = Math.max(W * H * px * px, +process.env.CAP || 0); };
  a.size(W, H, dpr); for (const [n, f] of [['ic', 'icons'], ['pt', 'faces'], ['fr', 'frames'], ['maps', 'maps'], ['cards', 'cards'], ['cards2', 'cards2']]) { const d = fs.existsSync(sheets + f + '.webp') ? sheets : root + 'ui/'; if (fs.existsSync(d + f + '.webp')) a.ui.sheet(n, await loadImage(fs.readFileSync(d + f + '.webp')), JSON.parse(fs.readFileSync(d + f + '.json'))); } if (fs.existsSync(root + 'ui/logo.webp')) { const im = await loadImage(fs.readFileSync(root + 'ui/logo.webp')); a.ui.pic.logo = { img: im, r: im.height / im.width }; }
  a.g = g; a.photo = (s = 1) => { const p = shot(g), c = createCanvas(Math.round(W * s), Math.round(H * s)), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(p, 0, 0, c.width, c.height); x.drawImage(cv, 0, 0, c.width, c.height); return c; };
  a.run = (sec, dt = 1 / 30) => { for (let t = 0; t < sec; t += dt) a.frame(dt); }; a.tapAt = (x, y) => { a.down(1, x, y, 0, !touch); a.up(1); }; return a;
}
export { save, createCanvas, THREE };
