// node world.mjs map out.png x y [W H] [pitch dist]
import fs from 'fs';
import { THREE, renderer, shot, save, texture, bin } from './gl.mjs';
import { World, LOOK } from '../../src/client/world.js';
const [n, out, x = 0, y = 0, W = 1280, H = 592, pitch = 54, dist = 23] = process.argv.slice(2).map((v, i) => i === 1 ? v : +v);
const g = renderer(W, H), R = g.r;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping;
const A = { bin: async (f) => bin('assets/' + f), tex: async (f, s, c) => { const t = await texture('assets/' + f, s); if (c) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; } };
let t = Date.now();
const w = await World.load(n, R, A, { high: true, shadow: 1024 });
R.toneMappingExposure = LOOK[n].exposure;
const cam = new THREE.PerspectiveCamera(36, W / H, 1, 200);
for (const p of String(process.env.AT || `${x},${y}`).split(' ')) {
  const [px, py] = p.split(',').map(Number);
  cam.position.set(px, dist * Math.sin(pitch * Math.PI / 180), py + dist * Math.cos(pitch * Math.PI / 180)); cam.lookAt(px, 0, py);
  w.aim(px, py); w.U.uTime.value = 3;
  R.render(w.scene, cam);
  const f = process.env.AT ? out.replace('.', `_${p.replace(',', '_')}.`) : out;
  save(shot(g), f);
  console.log(f, 'draws', R.info.render.calls, 'tris', R.info.render.triangles, Date.now() - t, 'ms');
}
