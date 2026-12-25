// how high the hat's charm gets over the edge of the brim, and where, for every move
import { load, clipBy, THREE } from './lib.mjs'; const o = await load('kalpeB', true), b = o.body, M = o.d.meta, B = M.bones; const abs = {}; for (const x of B) abs[x[0]] = new THREE.Vector3(x[2], x[3], x[4]); const END = { sp_charm_0: abs.sp_charm_1, sp_charm_1: new THREE.Vector3(...M.tips.sp_charm) };
const bone = (k) => o.f.sk.bones[B.findIndex(x => x[0] === k)].matrixWorld;
const c0 = new THREE.Vector3(...M.brim.c).sub(abs.head), n0 = new THREE.Vector3(...M.brim.n);
for (const mv of ['idle', 'run', 'atk1', 'atk2', 'atk3', 'sk1', 'sk2', 'sk3', 'WIN', 'STUDY', 'STUN', 'RECALL', 'DASH']) { const run = mv === 'run'; for (let i = 0; i < 90; i++) b.step(1 / 60, {}); if (!run && mv !== 'idle') b.play(clipBy(b, mv)); let hi = -9, at = 0, hq = 0, over = 0;
  for (let i = 0; i < 90; i++) { b.step(1 / 60, run ? { mv: 1, spd: 5, scale: 1.976 } : {}); o.f.mesh.updateWorldMatrix(true, true); o.f.mesh.updateMatrixWorld(true); for (const k of ['sp_charm_1', 'sp_charm_0']) { const H = bone('head'); const e = END[k].clone().sub(abs[k]).applyMatrix4(bone(k)); const v = e.sub(c0.clone().applyMatrix4(H)), n = n0.clone().transformDirection(H), h = v.dot(n), q = v.addScaledVector(n, -h).length() / M.brim.r; if (q < 1.03 && h > .02) over++; if (h > hi) { hi = h; at = i / 60; hq = q; } } }
  console.log(mv.padEnd(7), 'highest', (hi * 100).toFixed(1), 'cm at', at.toFixed(2), 'reach', hq.toFixed(2), 'over the hat', over); }
process.exit(0);
