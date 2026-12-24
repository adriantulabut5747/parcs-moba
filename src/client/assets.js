// Fetches models and pictures once, counts what has arrived, and hands them out as three.js wants them.
import * as THREE from 'three';
import { unpack } from './pack.js';

const M = typeof __FILES__ === 'undefined' ? {} : __FILES__; // path → [short hash, bytes]
const HAS = Object.keys(M).length > 0;
export class Assets {
  constructor(base = 'assets/') { this.base = base; this.c = new Map(); this.got = 0; this.want = 0; this.on = null; }
  has(p) { return !HAS || p in M || p + '.z' in M; } // was it shipped with this build?
  url(p) { const m = M[p]; return this.base + p + (m ? '?v=' + m[0] : ''); }
  once(k, f) { let p = this.c.get(k); if (!p) { p = f().catch((e) => { this.c.delete(k); throw e; }); this.c.set(k, p); } return p; }
  async raw(p) {
    const size = M[p]?.[1] || 1e5; this.want += size; let r;
    for (let i = 0; ; i++) { try { r = await fetch(this.url(p)); if (!r.ok) throw new Error(p + ' ' + r.status); r = await r.blob(); break; } catch (e) { if (i > 2) throw e; await new Promise((q) => setTimeout(q, 500 * 2 ** i)); } }
    this.got += size; this.on?.(this.got / this.want); return r;
  }
  bin(p) { return this.once('b' + p, async () => unpack(await (await this.raw(p + '.z')).arrayBuffer())); }
  tex(p, srgb, clamp) {
    return this.once('t' + p + (srgb ? 1 : 0), async () => {
      const im = await createImageBitmap(await this.raw(p), { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      const t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = clamp ? 1 : 4;
      t.wrapS = t.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (clamp === 'grey') { t.format = THREE.RedFormat; t.unpackAlignment = 1; t.anisotropy = 4; } t.needsUpdate = true;
      t.onUpdate = () => { im.close?.(); t.onUpdate = null; }; // the phone needs that memory back
      return t;
    });
  }
  async json(p) { return JSON.parse(await (await this.raw(p)).text()); }
  async img(p) { return this.once('i' + p, async () => createImageBitmap(await this.raw(p))); }
  // plain numbers of a picture, small
  async pix(p, w, h) { return this.once('p' + p, async () => { const im = await createImageBitmap(await this.raw(p), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h); im.close?.(); return g.getImageData(0, 0, w, h).data; }); }
  drop(test) { for (const [k, p] of this.c) if (test(k.slice(1))) { this.c.delete(k); p.then((t) => t?.dispose?.()).catch(() => {}); } }
}
