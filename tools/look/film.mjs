// node tools/look/film.mjs out.jpg hero [map] [phone] [foe]: every attack and skill of one hero in the real rules and the real match view, eight pictures a row.
import { stage, sheet, save, step, DESK, PHONE, HERO } from './stage.mjs';
const [out, hh, map = 0, q = '', foe = 6] = process.argv.slice(2), h = +hh, W = 460, H = 330, pics = [], lab = [];
const st = await stage({ map: +map, heroes: [h, +foe], W, H, q: q === 'phone' ? PHONE : DESK }), v = st.v, S = st.S; v.start(S, 0); const X = 3;
const rest = (d) => { const a = S.u[0], b = S.u[1]; a.lv = b.lv = 15; a.sk = [6, 6, 3]; for (const [u, x] of [[a, X - d / 2], [b, X + d / 2]]) { u.x = x; u.y = 0; u.hp = u.s?.hp || u.hp; u.mp = 9999; u.cd = u.cd.map(() => 0); u.dead = 0; } };
const calm = (n) => { for (let i = 0; i < n; i++) { step(S, [{ m: -1, a: 0, x: null }, { m: -1, a: 0, x: null }]); v.tick(S); v.frame(1 / 30, 1); } };
const snap = (t) => { const a = S.u[0], b = S.u[1], cx = X, c = v.cam; const f = c.fov, p = c.position.clone(), r = c.quaternion.clone(), as = c.aspect; c.fov = +process.env.FOV || 23; c.aspect = W / H; c.position.set(cx, 0.8 + 20.5 * Math.sin(0.8), 20.5 * Math.cos(0.8)); c.lookAt(cx, 0.8, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); pics.push(st.draw()); c.fov = f; c.position.copy(p); c.quaternion.copy(r); c.aspect = as; c.updateProjectionMatrix(); lab.push(t); };
for (let i = 0; i < 20; i++) calm(1); const R = HERO[h], far = R.base.range > 3 ? 5.2 : 1.9;
const K = [['basic', far, 40, 5], ...[1, 2, 3].map((i) => [R.skills[i].key, i])];
for (const row of K) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(row[0])) continue;
  const atk = row[0] === 'basic', i = atk ? 0 : row[1], d = atk ? far : Math.min(4.6, Math.max(1.8, (R.skills[i].range || 4) * 0.7)); S.fx?.splice?.(0); rest(d); calm(12); rest(d); const u = S.u[0], T = S.u[1];
  const n = 8, gap = atk ? 5 : i === 3 ? 7 : 5; let c = 0;
  for (let t = 0; t < n * gap; t++) { const cmd = { m: -1, a: atk ? 1 : 0, x: null }; if (!atk && (t === 0 || t === +process.env.RE)) cmd.x = [i, T.x, T.y, T.id]; if (!atk && (t === 0 || t === +process.env.RE)) cmd.t = T.id; step(S, [cmd, { m: -1, a: 0, x: null }]); T.hp = Math.max(T.hp, 900); v.tick(S); v.frame(1 / 60, 0.5); v.frame(1 / 60, 1); if (t % gap === gap - 2) snap(`${R.key} ${row[0]} ${((t + 1) / 30).toFixed(2)}`); }
  calm(40);
}
save(sheet(pics, 8, 300, lab), out); process.exit(0);
