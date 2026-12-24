// The real match view, run in Node: used by every "look at it" script.
import fs from 'fs';
import { THREE, renderer, shot, save, texture, bin, createCanvas, loadImage, GlobalFonts } from './gl.mjs';
import { View } from '../../src/client/view.js';
import { LOOK } from '../../src/client/world.js';
import '../../src/sim/heroes/index.js';
import { HERO } from '../../src/sim/registry.js';
import { newMatch, step } from '../../src/sim/sim.js';
import { makeBot, botStep } from '../../src/sim/bot.js';
export { THREE, shot, save, createCanvas, loadImage, GlobalFonts, LOOK, HERO, newMatch, step, makeBot, botStep, View };
const root = new URL('../../assets/', import.meta.url).pathname;
export class DiskAssets {
  constructor() { this.c = new Map(); }
  once(k, f) { let p = this.c.get(k); if (!p) this.c.set(k, (p = f())); return p; }
  fall(p) { return fs.existsSync(root + p) ? p : p.includes('heroes/') || p.includes('_core') || p.includes('_tower') ? p.replace('_m.webp', '.webp').replace('_l.bin', '.bin') : p; }
  bin(p) { return this.once('b' + p, async () => bin(root + this.fall(p))); }
  tex(p, s, c) { return this.once('t' + p, async () => { const t = await texture(root + this.fall(p), s); if (c) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }); }
  pix(p, w, h) { return this.once('p' + p, async () => { const im = await loadImage(fs.readFileSync(root + p)); const c = createCanvas(w, h), g = c.getContext('2d'); g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data; }); }
  async img(p) { return loadImage(fs.readFileSync(root + p)); }
  drop() {}
  has(p) { return fs.existsSync(root + p); }
}
export const PHONE = { high: false, low: true, tex: '_m', shadow: 1024, parts: 800, dens: 0.7 }, DESK = { high: true, low: false, tex: '', shadow: 2048, parts: 1500, dens: 1 };
export async function stage({ map = 0, heroes = [8, 7], W = 1280, H = 592, q = PHONE, seed = 5 }) {
  const g = renderer(W, H), R = g.r; R.shadowMap.enabled = q.shadow > 0; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = LOOK[map].exposure;
  const v = new View(R, new DiskAssets(), q); await v.load(map, heroes); v.size(W, H);
  const S = newMatch({ seed, map, heroes: heroes.map((h) => ({ h, spell: HERO[h].spell })) });
  return { g, R, v, S, W, H, draw() { R.render(v.scene, v.cam); return shot(g); } };
}
// steps the rules and the picture together, 2 pictures a step as on a 60 Hz screen
export function run(st, n, cmds) { for (let i = 0; i < n; i++) { step(st.S, cmds(st.S)); st.v.tick(st.S); st.v.frame(1 / 60, 0.5); st.v.frame(1 / 60, 1); } }
export function sheet(pics, cols, w, labels) { const h = Math.round((pics[0].height / pics[0].width) * w), rows = Math.ceil(pics.length / cols), c = createCanvas(cols * w, rows * (h + 18)), g = c.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, c.width, c.height); g.font = '13px sans-serif'; pics.forEach((p, i) => { const x = (i % cols) * w, y = ((i / cols) | 0) * (h + 18); g.drawImage(p, x, y, w, h); g.fillStyle = '#eee'; g.fillText(labels?.[i] || '', x + 4, y + h + 13); }); return c; }
