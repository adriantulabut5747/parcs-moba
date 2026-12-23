// The first eleven: the man in black and Parcademy's list from 20 down to 11. Their Parcade skills carried over to a fight with HP.
// No guns: everyone has a weapon of their own.
import { HERO, PR, ZN, TM } from '../registry.js';
import { TICK, sec, len, dist, atan2, sin, cos, clamp, rand } from '../math.js';
import {
  K, MON, around, along, fan, hurt, cc, add, drop, shield, heal, shoot, zone, later, dash, blink, pet, chase, shove, power, val, byId, foe, canHit, seen, strike, hasSt, alive, mods, hostile, attackRange, pay, shut,
} from '../sim.js';

const hero = (n, d) => (HERO[n] = { id: n, ...d });
const H = (u) => u.k === K.HERO;
const B = (u) => u.k === K.TOWER || u.k === K.CORE;
const SK = (u, i) => HERO[u.h].skills[i];
const heroOnly = (S, p, e) => H(e);
const fx = (S, k, o) => S.ev.push({ k: 'fx', f: k, ...o });
const src = (S, z) => byId(S, z.src);

// ===== 0 · Onyx, the Long Shot =====
hero(0, {
  key: 'onyx', name: 'Onyx', title: 'the Long Shot', role: 'Marksman', kind: 'Ranged', weapon: 'War bow', hard: 2, bars: [8, 3, 5, 5],
  base: { hp: 2140, mp: 430, ad: 118, ar: 17, mr: 15, as: 0.88, ms: 4.35, hpr: 7, mpr: 4, range: 5.9 },
  grow: { hp: 129, mp: 60, ad: 9.6, ar: 3.1, mr: 2, as: 2.3, hpr: 0.6, mpr: 0.4 },
  shot: 17, wind: 0.34,
  build: ['boots_as', 'cuts', 'grin', 'storm', 'splitter', 'drink'], spell: 0,
  skills: [
    { key: 'p', name: 'Dead Aim', text: 'Every fourth arrow is a broadhead: it deals {m}% more and slows by 25% for 1 s. Arrows deal 10% more to anyone over 4.5 steps away.', n: { m: 55 } },
    { key: 'rico', name: 'Ricochet', text: 'A heavy arrow for {d} damage. It springs off the first enemy to two more nearby for 70% of that.', cast: 'dir', range: 8.5, ind: ['line', 0.4], cd: [9, -0.6], mp: [55, 6], wind: 0.22, n: { d: [190, 45] }, r: { d: { ad: 0.75 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'rico', dx: c.dx, dy: c.dy, sp: 19, r: 0.4, left: 8.5, lv, z: 1 }); } },
    { key: 'fade', name: 'Fade', text: 'Fade into your coat for {s} s: enemies can’t see you unless they’re close, and you move 30% faster. Your next arrow deals {d} more.', cast: 'self', cd: [15, -1], mp: [60, 5], wind: 0, quiet: 1, any: 1, n: { s: [2.6, 0.25], d: [90, 30] }, r: { d: { ad: 0.35 } },
      fire(S, u, lv) { add(S, u, u, 'camo', val(this, 's', lv)); add(S, u, u, 'ms', val(this, 's', lv), 30); add(S, u, u, 'fadehit', val(this, 's', lv) + 1.5, power(u, this, 'd', lv)); fx(S, 'puff', { x: u.x, y: u.y, c: 'dark' }); } },
    { key: 'long', name: 'Long Shot', text: 'Plant your feet, then loose one arrow a very long way. It flies through creeps and hits the first hero for {d} damage plus {m}% of their missing HP. The kick throws you back.', cast: 'dir', range: 22, ind: ['line', 0.5], cd: [34, 28, 22], mp: [100, 10], wind: 0.95, tail: 0.25, n: { d: [420, 180], m: [14, 4] }, r: { d: { ad: 1.25 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'long', dx: c.dx, dy: c.dy, sp: 34, r: 0.5, left: 22, lv, z: 1, big: 1, pierce: 99 }); dash(S, u, -c.dx, -c.dy, 1.8, 13, { h: 'recoil' }); u.f = atan2(c.dy, c.dx); } },
  ],
  basic(S, u, t, o) {
    u.p.n = (u.p.n || 0) + 1;
    if (u.p.n >= 4) { u.p.n = 0; o.mul += 0.55; cc(S, u, t, 'slow', 1, 0.25); fx(S, 'broad', { x: t.x, y: t.y }); }
    if (dist(u, t) > 4.5) o.mul *= 1.1;
    const f = hasSt(u, 'fadehit');
    if (f) { o.x = f.v; drop(u, 'fadehit'); }
  },
});
PR.rico = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    const sk = SK(u, 1);
    hurt(S, u, t, power(u, sk, 'd', p.lv), 0, { skill: 1 });
    p.end = 1;
    let from = t;
    const got = [t.id];
    for (let i = 0; i < 2; i++) {
      const e = around(S, u, from.x, from.y, 4.6).find((a) => !got.includes(a.id));
      if (!e) break;
      got.push(e.id);
      shoot(S, u, { h: 'rico2', x: from.x, y: from.y, tg: e.id, sp: 17, dl: 3 + i * 7, lv: p.lv, z: 1 });
      from = e;
    }
  },
};
PR.rico2 = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv) * 0.7, 0, { skill: 1 }); } };
PR.long = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    const sk = SK(u, 3);
    const a = power(u, sk, 'd', p.lv);
    if (!H(t)) return void hurt(S, u, t, a * 0.6, 0, { skill: 1 });
    hurt(S, u, t, a + ((t.mhp - t.hp) * val(sk, 'm', p.lv)) / 100, 0, { skill: 1 });
    cc(S, u, t, 'slow', 1.5, 0.4);
    fx(S, 'longhit', { x: t.x, y: t.y, dx: p.dx, dy: p.dy });
    p.end = 1;
  },
};

// ===== 1 · Ken, the Trapper =====
hero(1, {
  key: 'ken', name: 'Ken', title: 'the Trapper', role: 'Marksman', kind: 'Ranged', weapon: 'Throwing hatchets', hard: 2, bars: [7, 4, 7, 4],
  base: { hp: 2240, mp: 420, ad: 120, ar: 19, mr: 15, as: 0.86, ms: 4.4, hpr: 7, mpr: 4, range: 5.2 },
  grow: { hp: 138, mp: 55, ad: 9.4, ar: 3.3, mr: 2, as: 2, hpr: 0.6, mpr: 0.4 },
  shot: 13, wind: 0.36,
  build: ['boots_as', 'kingbreaker', 'oath', 'storm', 'splitter', 'drink'], spell: 0,
  skills: [
    { key: 'p', name: 'Old Tracks', text: 'Hatchets deal {m}% more to anyone slowed, rooted or stunned, and you run 20% faster toward the hunt for 1.5 s.', n: { m: 25 } },
    { key: 'net', name: 'Snare Net', text: 'Throw a weighted net. The first enemy it catches takes {d} damage and can’t move for {s} s.', cast: 'dir', range: 8, ind: ['line', 0.6], cd: [11, -0.7], mp: [60, 6], wind: 0.24, n: { d: [170, 40], s: [1.1, 0.08] }, r: { d: { ad: 0.6 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'net', dx: c.dx, dy: c.dy, sp: 14, r: 0.6, left: 8, lv, z: 1 }); } },
    { key: 'toss', name: 'Big Throw', text: 'Heave a boulder onto a spot. It lands for {d} damage and slows by 45% for 1.5 s.', cast: 'point', range: 7, ind: ['circle', 1.9], cd: [9, -0.6], mp: [60, 6], wind: 0.32, n: { d: [230, 50] }, r: { d: { ad: 0.7 } },
      fire(S, u, lv, c) { fx(S, 'boulder', { x: u.x, y: u.y, x2: c.ax, y2: c.ay, T: sec(0.62) }); zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 1.9, secs: 0.62, lv }); later(S, u, 0.62, 'kenland', { x: c.ax, y: c.ay, lv }); } },
    { key: 'slide', name: 'Rockslide', text: 'Whistle down a rockslide along your aim. Three boulders roll one after another, each dealing {d} damage and throwing enemies up.', cast: 'dir', range: 14, ind: ['line', 1.7], cd: [42, 36, 30], mp: [110, 15], wind: 0.5, tail: 0.2, n: { d: [230, 90] }, r: { d: { ad: 0.65 } },
      fire(S, u, lv, c) { for (let i = 0; i < 3; i++) { const o = (i - 1) * 1.05; shoot(S, u, { h: 'slide', x: u.x - c.dx * 1.5 - c.dy * o, y: u.y - c.dy * 1.5 + c.dx * o, dx: c.dx, dy: c.dy, sp: 9.5, acc: 5, r: 1.05, left: 15.5, dl: 2 + i * 8, lv, pierce: 99, n: i, big: 1 }); } } },
  ],
  basic(S, u, t, o) {
    if (t.m && (t.m.slow || t.m.root || t.m.stun)) { o.mul += 0.25; add(S, u, u, 'ms', 1.5, 20); }
  },
});
PR.net = { hit(S, p, t) { const u = byId(S, p.src); const sk = SK(u, 1); hurt(S, u, t, power(u, sk, 'd', p.lv), 0, { skill: 1 }); if (cc(S, u, t, 'root', val(sk, 's', p.lv))) add(S, u, t, 'netted', val(sk, 's', p.lv)); add(S, u, t, 'ground', val(sk, 's', p.lv)); fx(S, 'nethit', { x: t.x, y: t.y }); } };
ZN.mark = { tick() {} };
TM.kenland = (S, u, a) => {
  const sk = SK(u, 2);
  fx(S, 'boulderhit', { x: a.x, y: a.y, r: 1.9 });
  for (const e of around(S, u, a.x, a.y, 1.9)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1.5, 0.45); }
};
PR.slide = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 3), 'd', p.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, t, 'air', 0.55); fx(S, 'slidehit', { x: t.x, y: t.y }); }, stop(S, p) { fx(S, 'boulderhit', { x: p.x, y: p.y, r: 1 }); } };

// ===== 2 · Emman, the Poacher =====
hero(2, {
  key: 'emman', name: 'Emman', title: 'the Poacher', role: 'Fighter', kind: 'Melee', weapon: 'Felling axe', hard: 2, bars: [7, 6, 6, 5],
  base: { hp: 2460, mp: 400, ad: 124, ar: 23, mr: 15, as: 0.84, ms: 4.55, hpr: 10, mpr: 4, range: 1.9 },
  grow: { hp: 159, mp: 50, ad: 9.6, ar: 3.7, mr: 2.4, as: 1.8, hpr: 0.9, mpr: 0.4 },
  wind: 0.38,
  build: ['boots_ar', 'drum', 'drink', 'sundown', 'dawn', 'splitter'], spell: 5,
  skills: [
    { key: 'p', name: 'Fresh Trail', text: 'Axe swings hit everyone in front and leave a bleed: {b} damage over 3 s, up to 5 deep. At 5 he smells blood: 30% attack speed and 14% lifesteal for 4 s.', n: { b: '9 + 5 a level' } },
    { key: 'trap', name: 'Bear Trap', text: 'Toss an iron trap. The first enemy to step in takes {d} damage and is held for {s} s. Two traps can wait for up to 30 s.', cast: 'point', range: 5.5, ind: ['circle', 0.9], cd: [10, -0.6], mp: [50, 5], wind: 0.2, n: { d: [180, 45], s: [1.0, 0.07] }, r: { d: { ad: 0.6 } },
      fire(S, u, lv, c) { const mine = S.zn.filter((z) => z.h === 'trap' && z.src === u.id); if (mine.length >= 2) mine[0].on = 0; fx(S, 'toss', { x: u.x, y: u.y, x2: c.ax, y2: c.ay, T: 9, w: 'trap' }); zone(S, u, { h: 'trap', x: c.ax, y: c.ay, r: 0.95, secs: 30, lv }); } },
    { key: 'drive', name: 'The Drive', text: 'Charge ahead with your shoulder. Hits everyone on the way for {d} damage and stuns the first hero for 0.7 s. Your next swing comes at once.', cast: 'dir', range: 5, ind: ['line', 0.8], cd: [11, -0.8], mp: [55, 5], wind: 0.08, moves: 1, n: { d: [190, 45] }, r: { d: { ad: 0.7 } },
      fire(S, u, lv, c) { dash(S, u, c.dx, c.dy, 5, 15, { h: 'drive', lv }); u.cast = null; } },
    { key: 'bear', name: 'Loose the Catch', text: 'Open the cage. A brown bear hunts the nearest enemy for {s} s: its pounce stuns for 0.8 s and each maul deals {d} damage.', cast: 'self', cd: [48, 42, 36], mp: [100, 10], wind: 0.45, n: { s: [10, 1.5], d: [120, 50] }, r: { d: { ad: 0.45 } },
      fire(S, u, lv) { const hp = 1300 + lv * 700 + u.mhp * 0.2; pet(S, u, { n: 'bear', x: u.x + cos(u.f) * 1.4, y: u.y + sin(u.f) * 1.4, hp, ar: 40, mr: 40, ms: 6.4, range: 1.5, r: 0.8, ad: 1, rate: 1.05, secs: val(this, 's', lv), lv }); fx(S, 'roar', { x: u.x, y: u.y }); } },
  ],
  attack(S, u, t) {
    const dx = cos(u.f), dy = sin(u.f);
    S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y });
    strike(S, u, t);
    for (const e of fan(S, u, 2.1, 1.1, dx, dy)) if (e !== t && e.id !== t.id) strike(S, u, e, 0.5, 1);
  },
  basic(S, u, t, o, splash) {
    if (B(t)) return;
    const b = hasSt(t, 'bleed');
    const n = Math.min(5, (b ? b.n || 1 : 0) + 1);
    const s = add(S, u, t, 'bleed', 3, (n * (9 + 5 * u.lv)) / 3);
    if (s) s.n = n;
    if (n >= 5 && H(t)) add(S, u, u, 'as', 4, 30), add(S, u, u, 'blood', 4);
    if (hasSt(u, 'blood')) heal(S, u, u.s.ad * 0.14, true);
  },
});
ZN.trap = { each(S, z) {
  if (z.age < 12) return;
  const u = src(S, z);
  const e = u && around(S, u, z.x, z.y, z.r - 0.15).find((a) => !B(a));
  if (!e) return;
  z.on = 0;
  const sk = SK(u, 1);
  hurt(S, u, e, power(u, sk, 'd', z.lv), 0, { skill: 1 });
  cc(S, u, e, 'root', val(sk, 's', z.lv));
  add(S, u, e, 'ground', 1);
  add(S, u, e, 'trapped', val(sk, 's', z.lv));
  add(S, u, e, 'reveal', 2);
  fx(S, 'trapsnap', { x: e.x, y: e.y });
} };
TM.drive = (S, u, d) => {
  for (const e of around(S, u, u.x + cos(u.f) * 0.5, u.y + sin(u.f) * 0.5, 0.9)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 2), 'd', d.lv), 0, { skill: 1, aoe: 1 });
    if (H(e)) { cc(S, u, e, 'stun', 0.7); fx(S, 'bash', { x: e.x, y: e.y }); u.dash = null; u.ac = 0; return; }
    cc(S, u, e, 'air', 0.4);
  }
};
TM.driveEnd = (S, u) => { u.ac = 0; };
TM.pet_bear = (S, p, u) => {
  let t = byId(S, p.tgt);
  if (!canHit(t) || !seen(t, p.t) || dist(t, p) > 11) {
    const l = around(S, p, p.x, p.y, 9).filter((e) => seen(e, p.t) && !(e.k === K.MON && !e.tgt));
    t = l.find(H) || l[0];
    p.tgt = t ? t.id : 0;
  } else if (!H(t) && S.tick % 20 === 0) {
    const h = foe(S, u);
    if (canHit(h) && seen(h, p.t) && dist(h, p) < 8) p.tgt = h.id;
  }
  if (!t) { if (dist(p, u) > 2.4) shove(p, u.x - p.x, u.y - p.y, p.s.ms / TICK); return; }
  if (p.dash) { p.x += p.dash.vx; p.y += p.dash.vy; p.mv = 1; if (--p.dash.t <= 0) { p.dash = null; if (dist(p, t) < 2.4) { hurt(S, p, t, power(u, SK(u, 3), 'd', p.lv) * 1.2, 0, { skill: 1 }); cc(S, u, t, 'stun', 0.8); fx(S, 'bash', { x: t.x, y: t.y }); } } return; }
  if (H(t) && !p.xt && dist(p, t) < 5 && dist(p, t) > 1.6 && !p.m.stun) { p.xt = 1; const T = 10; p.dash = { t: T, T, vx: (t.x - p.x) / T, vy: (t.y - p.y) / T, hop: 1 }; p.f = atan2(t.y - p.y, t.x - p.x); S.ev.push({ k: 'pounce', u: p.id }); return; }
  chase(S, p, t, (e) => { hurt(S, p, e, power(u, SK(u, 3), 'd', p.lv), 0, { skill: 1 }); S.ev.push({ k: 'hit', u: e.id, by: p.id, x: e.x, y: e.y }); });
};

// ===== 3 · Bourbon, the Titan =====
hero(3, {
  key: 'bourbon', name: 'Bourbon', title: 'the Titan', role: 'Tank', kind: 'Melee', weapon: 'Stone fists', hard: 1, bars: [4, 9, 9, 3],
  base: { hp: 2650, mp: 430, ad: 116, ar: 26, mr: 17, as: 0.78, ms: 4.3, hpr: 11, mpr: 4.5, range: 1.8 },
  grow: { hp: 185, mp: 55, ad: 7.8, ar: 4.2, mr: 2.8, as: 1.2, hpr: 1, mpr: 0.4 },
  wind: 0.42,
  build: ['boots_ar', 'ember', 'bramble', 'gravel', 'bulwark', 'heartwood'], spell: 4,
  skills: [
    { key: 'p', name: 'Moss and Stone', text: 'After {t} s without being hit, stone grows over him: a shield of {v}% max HP. His fists deal 3% of his max HP more while it holds.', n: { t: 7, v: 9 } },
    { key: 'lash', name: 'Root Lash', text: 'Roots tear up in a line for {d} damage and hold everyone they reach for {s} s.', cast: 'dir', range: 6.5, ind: ['line', 0.8], cd: [11, -0.7], mp: [60, 6], wind: 0.35, n: { d: [200, 45], s: [0.9, 0.07] }, r: { d: { hp: 0.04, ap: 0.5 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'lash', dx: c.dx, dy: c.dy, sp: 12, r: 0.8, left: 6.5, lv, pierce: 99, big: 1 }); } },
    { key: 'wall', name: 'Earth Wall', text: 'Raise a wall of rock for {s} s. It stops people and shots, and throws up anyone standing there for {d} damage.', cast: 'point', range: 5, ind: ['wall', 2.4], cd: [15, -0.9], mp: [70, 5], wind: 0.25, n: { d: [170, 40], s: [2.8, 0.2] }, r: { d: { hp: 0.03, ap: 0.5 } },
      fire(S, u, lv, c) {
        const w = 2.4, px = -c.dy, py = c.dx, s = val(this, 's', lv);
        S.wl.push({ id: S.next++, t: u.t, x1: c.ax - px * w, y1: c.ay - py * w, x2: c.ax + px * w, y2: c.ay + py * w, r: 0.5, left: sec(s), T: sec(s) });
        for (const e of along(S, u, c.ax - px * w, c.ay - py * w, c.ax + px * w, c.ay + py * w, 1)) { hurt(S, u, e, power(u, this, 'd', lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'air', 0.6); }
        fx(S, 'wallup', { x: c.ax, y: c.ay, dx: px, dy: py });
      } },
    { key: 'last', name: 'The Last Stone', text: 'Bourbon brings the floor down. For 2 s the ground around him breaks for {d} damage each half second and slows by 40%; then it bursts, stunning for {s} s. He takes 40% less while it lasts and three little stones get up to help.', cast: 'self', cd: [52, 46, 40], mp: [120, 10], wind: 0.35, tail: 2, solid: 1, ind: ['self', 4.6], n: { d: [90, 45], s: [1.1, 0.2] }, r: { d: { hp: 0.02, ap: 0.3 } },
      fire(S, u, lv) { add(S, u, u, 'dr', 2.1, 0.4); add(S, u, u, 'free', 2.05); zone(S, u, { h: 'last', x: u.x, y: u.y, r: 4.6, secs: 2, every: 0.5, lv }); } },
  ],
  tick(S, u) {
    if (S.tick % 5) return;
    if (u.ld > sec(7) && !hasSt(u, 'mossed')) { shield(S, u, u, u.mhp * 0.09, 60, 'moss'); add(S, u, u, 'mossed', 60); fx(S, 'moss', { x: u.x, y: u.y }); }
    if (hasSt(u, 'mossed') && !u.st.some((s) => s.k === 'shield' && s.x === 'moss')) drop(u, 'mossed');
  },
  basic(S, u, t, o) { if (hasSt(u, 'mossed')) { o.x = u.mhp * 0.03; o.xt = 1; } },
});
PR.lash = { hit(S, p, t) { const u = byId(S, p.src); const sk = SK(u, 1); hurt(S, u, t, power(u, sk, 'd', p.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, t, 'root', val(sk, 's', p.lv)); add(S, u, t, 'rooted', val(sk, 's', p.lv)); fx(S, 'lashhit', { x: t.x, y: t.y }); } };
ZN.last = {
  tick(S, z) { const u = src(S, z); if (!u) return; fx(S, 'quake', { x: z.x, y: z.y, r: z.r, n: z.age }); for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 0.7, 0.4); } },
  end(S, z) {
    const u = src(S, z);
    if (!u || u.dead) return;
    fx(S, 'lastburst', { x: z.x, y: z.y, r: z.r });
    for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv) * 1.4, 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'air', 0.4); cc(S, u, e, 'stun', val(SK(u, 3), 's', z.lv)); }
    for (let i = 0; i < 3; i++) { const a = u.f + (i - 1) * 1.1; pet(S, u, { n: 'little', x: u.x + cos(a) * 1.5, y: u.y + sin(a) * 1.5, hp: 380 + u.mhp * 0.12, ar: 30, mr: 30, ms: 4.8, range: 1.1, r: 0.36, ad: 20 + u.lv * 5 + u.mhp * 0.008, rate: 0.9, secs: 9, lv: z.lv }); }
  },
};
TM.pet_little = (S, p, u) => {
  let t = byId(S, p.tgt);
  if (!canHit(t) || !seen(t, p.t) || dist(t, p) > 7) { const l = around(S, p, p.x, p.y, 5.5, { build: 1 }).filter((e) => seen(e, p.t) && !(e.k === K.MON && !e.tgt) && !(B(e) && shut(S, e))); t = l.find(H) || l[0]; p.tgt = t ? t.id : 0; }
  if (!t) { if (dist(p, u) > 2) shove(p, u.x - p.x, u.y - p.y, p.s.ms / TICK); return; }
  chase(S, p, t, (e) => { hurt(S, p, e, p.s.ad, 1, { proc: 1 }); S.ev.push({ k: 'hit', u: e.id, by: p.id, x: e.x, y: e.y }); });
};

// ===== 4 · Harry, the Angler =====
hero(4, {
  key: 'harry', name: 'Harry', title: 'the Angler', role: 'Tank', kind: 'Melee', weapon: 'Rod and storm lantern', hard: 2, bars: [5, 8, 8, 4],
  base: { hp: 2580, mp: 440, ad: 114, ar: 24, mr: 17, as: 0.82, ms: 4.35, hpr: 10, mpr: 4.5, range: 2.7 },
  grow: { hp: 176, mp: 55, ad: 7.8, ar: 3.9, mr: 2.7, as: 1.4, hpr: 1, mpr: 0.4 },
  wind: 0.42, magic: 1, apb: 0.4,
  build: ['boots_mr', 'ember', 'bulwark', 'mantle', 'heartwood', 'seal'], spell: 0,
  skills: [
    { key: 'p', name: 'Lamplight', text: 'His lantern shows hidden enemies within 4 steps and scorches everyone there for {d} damage a second. A hook that lands makes it burn twice as hot for 3 s.', n: { d: '12 + 3 a level + 0.5% max HP' } },
    { key: 'reel', name: 'Reel In', text: 'Cast the hook a long way. It drags the first enemy back to you for {d} damage and stuns for {s} s.', cast: 'dir', range: 8.8, ind: ['line', 0.45], cd: [14, -0.8], mp: [70, 5], wind: 0.32, tail: 0.3, n: { d: [210, 45], s: [0.5, 0.05] }, r: { d: { hp: 0.03, ap: 0.6 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'reel', dx: c.dx, dy: c.dy, sp: 17, r: 0.45, left: 8.8, lv, wall: 1, z: 1 }); } },
    { key: 'gill', name: 'Gill Net', text: 'Cast a wide net. Everyone under it takes {d} damage, is slowed by 50% for {s} s and can’t dash.', cast: 'point', range: 5.5, ind: ['circle', 2.3], cd: [11, -0.6], mp: [60, 5], wind: 0.28, n: { d: [170, 40], s: [1.6, 0.12] }, r: { d: { hp: 0.025, ap: 0.6 } },
      fire(S, u, lv, c) { fx(S, 'toss', { x: u.x, y: u.y, x2: c.ax, y2: c.ay, T: 10, w: 'gill' }); zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2.3, secs: 0.34, lv }); later(S, u, 0.34, 'gill', { x: c.ax, y: c.ay, lv }); } },
    { key: 'flood', name: 'Flood Tide', text: 'The tide comes in around him for 3.5 s and moves with him: {d} damage each half second, a 35% slow and a steady pull. It ends in a wave that throws everyone up. He gains a shield of {v} + 12% max HP.', cast: 'self', cd: [48, 42, 36], mp: [110, 10], wind: 0.4, ind: ['self', 4.4], n: { d: [65, 30], v: [260, 170] }, r: { d: { hp: 0.01, ap: 0.3 } },
      fire(S, u, lv) { shield(S, u, u, val(this, 'v', lv) + u.mhp * 0.12, 4, 'tide'); zone(S, u, { h: 'flood', x: u.x, y: u.y, r: 4.4, secs: 3.5, every: 0.5, lv, fol: 1 }); } },
  ],
  tick(S, u) {
    if (S.tick % 10) return;
    const hot = hasSt(u, 'hot') ? 2 : 1;
    for (const e of around(S, u, u.x, u.y, 3.2)) { hurt(S, u, e, ((12 + 3 * u.lv + u.mhp * 0.005) / 3) * hot, 1, { dot: 1 }); if (H(e)) add(S, u, e, 'reveal', 0.5); }
  },
});
PR.reel = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    const sk = SK(u, 1);
    hurt(S, u, t, power(u, sk, 'd', p.lv), 1, { skill: 1 });
    add(S, u, u, 'hot', 3);
    fx(S, 'hooked', { x: t.x, y: t.y, u: t.id, by: u.id });
    if (!alive(t) || (t.k === K.MON && t.n === MON.BOSS) || (t.k === K.CREEP && t.n === 4)) return;
    if (t.m.free || t.m.ut) return;
    const d = dist(t, u) || 1;
    const far = Math.max(0, d - 1.3);
    t.dash = null;
    cc(S, u, t, 'stun', far / 16 + val(sk, 's', p.lv));
    if (H(t)) t.dash = { t: Math.max(1, Math.round((far / 16) * TICK)), T: 9, vx: 0, vy: 0, h: 'reeled', over: 1, solid: 1, stop: 0, hop: 0, lv: 1, hits: [], w: 1, n: u.id }, (t.dash.vx = ((u.x - t.x) / d) * (far / t.dash.t)), (t.dash.vy = ((u.y - t.y) / d) * (far / t.dash.t));
    else { t.x = u.x + ((t.x - u.x) / d) * 1.4; t.y = u.y + ((t.y - u.y) / d) * 1.4; if (t.k === K.MON) t.tgt = u.id; }
  },
};
TM.reeled = () => {};
TM.gill = (S, u, a) => {
  const sk = SK(u, 2);
  fx(S, 'gillhit', { x: a.x, y: a.y, r: 2.3 });
  for (const e of around(S, u, a.x, a.y, 2.3)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', val(sk, 's', a.lv), 0.5); add(S, u, e, 'ground', val(sk, 's', a.lv)); add(S, u, e, 'netted', val(sk, 's', a.lv)); }
};
ZN.flood = {
  each(S, z) { const u = src(S, z); if (!u) return; for (const e of around(S, u, z.x, z.y, z.r)) { if (e.m.free || (e.k === K.MON && e.n === MON.BOSS)) continue; const d = dist(e, u); if (d > 1.4) { e.x += ((u.x - e.x) / d) * 0.035; e.y += ((u.y - e.y) / d) * 0.035; } } },
  tick(S, z) { const u = src(S, z); if (!u) return; for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 0.7, 0.35); } },
  end(S, z) { const u = src(S, z); if (!u || u.dead) return; fx(S, 'floodend', { x: z.x, y: z.y, r: z.r }); for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv) * 1.6, 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'air', 0.8); } },
};

// ===== 5 · Shade, the Hush =====
hero(5, {
  key: 'shade', name: 'Shade', title: 'the Hush', role: 'Assassin', kind: 'Melee', weapon: 'Crow-feather sickles', hard: 3, bars: [9, 3, 4, 8],
  base: { hp: 2240, mp: 420, ad: 122, ar: 19, mr: 15, as: 0.92, ms: 4.65, hpr: 8, mpr: 4, range: 1.7 },
  grow: { hp: 142, mp: 50, ad: 10, ar: 3.2, mr: 2, as: 2, hpr: 0.7, mpr: 0.4 },
  wind: 0.3,
  build: ['boots_cd', 'shears', 'oath', 'sundown', 'splitter', 'drink'], spell: 6,
  skills: [
    { key: 'p', name: 'Hush', text: 'Cuts from behind deal {m}% more. Every creep or monster you finish gives back 3% of missing HP, a hero 12% of max HP.', n: { m: 30 } },
    { key: 'snuff', name: 'Snuff', text: 'Throw a black feather for {d} damage. It marks for 4 s; your next cut on the mark deals {b} more and gives back 45% of this cooldown.', cast: 'dir', range: 7, ind: ['line', 0.4], cd: [8, -0.5], mp: [45, 4], wind: 0.16, walk: 1, n: { d: [185, 46], b: [105, 32] }, r: { d: { ad: 0.7 }, b: { ad: 0.45 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'snuff', dx: c.dx, dy: c.dy, sp: 18, r: 0.4, left: 7, lv, z: 1 }); } },
    { key: 'behind', name: 'Behind You', text: 'Step out of the dark behind an enemy: {d} damage and a 35% slow for 1 s.', cast: 'unit', range: 5.4, cd: [12, -0.8], mp: [55, 4], wind: 0.05, moves: 1, n: { d: [210, 50] }, r: { d: { ad: 0.9 } },
      fire(S, u, lv, c) { const t = c.tgt; if (!canHit(t)) return; const fx1 = H(t) ? t.f : atan2(t.y - u.y, t.x - u.x); fx(S, 'feathers', { x: u.x, y: u.y }); blink(S, u, t.x - cos(fx1) * 1.15, t.y - sin(fx1) * 1.15); u.f = atan2(t.y - u.y, t.x - u.x); u.ac = 0; hurt(S, u, t, power(u, this, 'd', lv), 0, { skill: 1 }); cc(S, u, t, 'slow', 1, 0.35); fx(S, 'feathers', { x: u.x, y: u.y }); fx(S, 'cut', { x: t.x, y: t.y, a: u.f }); } },
    { key: 'vanish', name: 'Vanish', text: 'Gone in smoke for {s} s: nobody can see you and you move 40% faster. The first cut out of hiding deals {d} plus {m}% of missing HP and silences for 1 s.', cast: 'self', cd: [42, 36, 30], mp: [90, 10], wind: 0.1, quiet: 1, n: { s: [3.5, 0.5], d: [220, 110], m: [12, 3] }, r: { d: { ad: 0.8 } },
      fire(S, u, lv) { const s = val(this, 's', lv); fx(S, 'smoke', { x: u.x, y: u.y }); add(S, u, u, 'inv', s); add(S, u, u, 'ms', s, 40); add(S, u, u, 'hush', s + 1.5, lv); } },
  ],
  basic(S, u, t, o) {
    if (!B(t)) {
      const a = t.f, dx = u.x - t.x, dy = u.y - t.y;
      if (cos(a) * dx + sin(a) * dy < -0.25 * (len(dx, dy) || 1)) { o.mul += 0.3; fx(S, 'back', { x: t.x, y: t.y }); }
    }
    const k = hasSt(t, 'snuffed');
    if (k && k.src === u.id) { drop(t, 'snuffed'); o.x += power(u, SK(u, 1), 'b', Math.max(1, u.sk[0])); u.cd[0] = Math.max(0, u.cd[0] - Math.round(u.cdm[0] * 0.45)); }
    const h = hasSt(u, 'hush');
    if (h && !B(t)) { const sk = SK(u, 3); drop(u, 'hush'); drop(u, 'ms'); o.x += power(u, sk, 'd', h.v) + ((t.mhp - t.hp) * val(sk, 'm', h.v)) / 100; cc(S, u, t, 'sil', 1); fx(S, 'hushcut', { x: t.x, y: t.y, a: u.f }); }
  },
  kill(S, u) { heal(S, u, u.mhp * 0.12); },
  farm(S, u) { heal(S, u, (u.mhp - u.hp) * 0.03 + 8, true); },
});
PR.snuff = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 0, { skill: 1 }); add(S, u, t, 'snuffed', 4, 1); fx(S, 'snuffhit', { x: t.x, y: t.y }); } };

// ===== 6 · William, the Mechanic =====
hero(6, {
  key: 'william', name: 'William', title: 'the Mechanic', role: 'Fighter', kind: 'Melee', weapon: 'Great wrench and Greg', hard: 2, bars: [6, 7, 5, 4],
  base: { hp: 2440, mp: 450, ad: 119, ar: 22, mr: 16, as: 0.85, ms: 4.4, hpr: 9, mpr: 5, range: 1.9 },
  grow: { hp: 159, mp: 60, ad: 9, ar: 3.6, mr: 2.4, as: 1.6, hpr: 0.8, mpr: 0.5 },
  wind: 0.38,
  build: ['boots_cd', 'drum', 'oath', 'leash', 'dawn', 'sundown'], spell: 4,
  skills: [
    { key: 'p', name: 'Good Dog', text: 'Greg runs with William and bites whoever he’s fighting for {d} damage. Nobody can hurt Greg. He is a good dog.', n: { d: '14 + 5 a level + 22% attack' } },
    { key: 'coil', name: 'Coil Post', text: 'Hammer down a sparking coil for {s} s. It zaps the nearest enemy every second for {d} damage. Two can stand at once.', cast: 'point', range: 4, ind: ['circle', 4.6], cd: [11, -0.7], mp: [60, 5], wind: 0.3, n: { d: [70, 18], s: [9, 0.5] }, r: { d: { ad: 0.25, ap: 0.3 } },
      fire(S, u, lv, c) { const mine = S.u.filter((p) => p.k === K.PET && p.n === 'coil' && p.own === u.id && !p.dead); if (mine.length >= 2) mine[0].life = 1; pet(S, u, { n: 'coil', x: c.ax, y: c.ay, hp: 420 + 90 * lv + u.mhp * 0.1, ar: 30, mr: 30, ms: 0, range: 4.6, r: 0.42, ad: power(u, this, 'd', lv), rate: 1, secs: val(this, 's', lv), lv, hug: 1 }); fx(S, 'plant', { x: c.ax, y: c.ay }); } },
    { key: 'fetch', name: 'Fetch!', text: 'Send Greg charging down a line. He hits everyone for {d} damage, and the first hero he reaches is pinned for {s} s.', cast: 'dir', range: 7.5, ind: ['line', 0.7], cd: [12, -0.7], mp: [55, 5], wind: 0.18, walk: 1, n: { d: [190, 45], s: [0.8, 0.06] }, r: { d: { ad: 0.65 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'greg', dx: c.dx, dy: c.dy, sp: 13, r: 0.7, left: 7.5, lv, pierce: 99, big: 1 }); for (const p of S.u) if (p.n === 'greg' && p.own === u.id) p.away = sec(0.8); } },
    { key: 'mech', name: 'The Big Suit', text: 'William bolts himself into his walking suit for {s} s: slams down for {d} damage and a 0.8 s stun, gains a shield of {v} + 15% max HP, and every blow hits the ground around it for 60% more.', cast: 'self', cd: [55, 48, 41], mp: [110, 10], wind: 0.55, solid: 1, ind: ['self', 3.2], n: { s: [9, 1.5], d: [250, 120], v: [350, 250] }, r: { d: { ad: 0.8 } },
      fire(S, u, lv) { const s = val(this, 's', lv); add(S, u, u, 'mech', s); add(S, u, u, 'rng', s, 0.7); add(S, u, u, 'dr', s, 0.12); shield(S, u, u, val(this, 'v', lv) + u.mhp * 0.15, s, 'mech'); fx(S, 'mechslam', { x: u.x, y: u.y, r: 3.2 }); for (const e of around(S, u, u.x, u.y, 3.2)) { hurt(S, u, e, power(u, this, 'd', lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'stun', 0.8); } } },
  ],
  init(S, u) { u.p.greg = 0; },
  tick(S, u) { if (S.tick % 10 === 0 && !S.u.some((p) => p.k === K.PET && p.n === 'greg' && p.own === u.id && !p.dead)) pet(S, u, { n: 'greg', x: u.x - 0.9, y: u.y + 0.6, hp: 9999, ms: 6.6, range: 1.2, r: 0.36, ad: 1, rate: 0.8, secs: 99999, ghost: 1, hug: 1 }); },
  attack(S, u, t) {
    S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y });
    if (hasSt(u, 'mech')) { fx(S, 'mechhit', { x: t.x, y: t.y, r: 2 }); strike(S, u, t, 1.6); for (const e of around(S, u, t.x, t.y, 2)) if (e.id !== t.id) strike(S, u, e, 0.9, 1); } else strike(S, u, t);
    u.p.bite = t.id;
    u.p.bitet = S.tick + sec(3);
  },
});
TM.pet_coil = (S, p, u) => { chase(S, p, around(S, p, p.x, p.y, p.s.range).filter((e) => seen(e, p.t) && !(e.k === K.MON && !e.tgt)).sort((a, b) => H(b) - H(a))[0] || p, (e) => { if (e === p) return; fx(S, 'zap', { x: p.x, y: p.y, x2: e.x, y2: e.y }); hurt(S, p, e, p.s.ad, 1, { skill: 1, proc: 1 }); }); };
TM.pet_greg = (S, p, u) => {
  if (p.away > 0) { p.away--; p.x = u.x; p.y = u.y; return; }
  const t = byId(S, u.p.bitet > S.tick ? u.p.bite : 0);
  if (t && canHit(t) && dist(t, u) < 5 && seen(t, u.t)) { chase(S, p, t, (e) => { hurt(S, p, e, 14 + 5 * u.lv + u.s.ad * 0.22, 0, { proc: 1 }); S.ev.push({ k: 'bite', u: e.id, x: e.x, y: e.y }); }); return; }
  p.at = 0;
  const gx = u.x - cos(u.f) * 1.0 - sin(u.f) * 0.8, gy = u.y - sin(u.f) * 1.0 + cos(u.f) * 0.8;
  const d = len(gx - p.x, gy - p.y);
  if (d > 6) { p.x = gx; p.y = gy; } else if (d > 0.35) shove(p, gx - p.x, gy - p.y, Math.min(d, Math.min(p.s.ms, 2.4 + d * 3) / TICK));
  else p.f = u.f;
};
PR.greg = { hit(S, p, t) { const u = byId(S, p.src); const sk = SK(u, 2); hurt(S, u, t, power(u, sk, 'd', p.lv), 0, { skill: 1 }); fx(S, 'bitehit', { x: t.x, y: t.y }); if (H(t)) { cc(S, u, t, 'stun', val(sk, 's', p.lv)); p.end = 1; gregBack(S, u, p); u.p.bite = t.id; u.p.bitet = S.tick + sec(4); } }, stop(S, p) { const u = byId(S, p.src); if (u) gregBack(S, u, p); } };
const gregBack = (S, u, p) => { for (const g of S.u) if (g.n === 'greg' && g.own === u.id) { g.away = 0; g.x = p.x; g.y = p.y; } };

// ===== 7 · Mae, the Canopy =====
hero(7, {
  key: 'mae', name: 'Mae', title: 'the Canopy', role: 'Mage', kind: 'Ranged', weapon: 'Paper umbrella', hard: 3, bars: [8, 3, 6, 7],
  base: { hp: 2200, mp: 500, ad: 108, ar: 16, mr: 16, as: 0.86, ms: 4.5, hpr: 7, mpr: 6, range: 4.8 },
  grow: { hp: 133, mp: 85, ad: 6, ar: 3, mr: 2.2, as: 1.4, hpr: 0.6, mpr: 0.7 },
  shot: 14, wind: 0.32, magic: 1, apb: 0.45,
  build: ['boots_mp', 'thunder', 'lantern', 'needle', 'stillwater', 'cinder'], spell: 0,
  skills: [
    { key: 'p', name: 'Open and Shut', text: 'Each time the umbrella leaves her hand or comes back, she gains a shield of {v} for 2 s and her next petals deal {d} more and slow by 30%.', n: { v: '45 + 14 a level + 25% magic power', d: '40 + 12 a level + 35% magic power' } },
    { key: 'wind', name: 'Paper Wind', text: 'Send the umbrella spinning to a spot, {d} damage to all it passes. It stays open there; use it again to send it on.', cast: 'point', range: 7, ind: ['line', 0.9], cd: [6.5, -0.4], mp: [55, 6], wind: 0.16, walk: 1, n: { d: [225, 54] }, r: { d: { ap: 0.7 } },
      fire(S, u, lv, c) {
        const b = brolly(S, u);
        const x = b ? b.x : u.x, y = b ? b.y : u.y;
        const dx = c.ax - x, dy = c.ay - y, l = len(dx, dy) || 1;
        if (b) b.on = 0; else openShut(S, u);
        shoot(S, u, { h: 'wind', x, y, dx: dx / l, dy: dy / l, sp: 15, r: 0.9, left: Math.max(0.5, l), lv, pierce: 99, big: 1, tx: c.ax, ty: c.ay });
      } },
    { key: 'step', name: 'Canopy Step', text: 'Umbrella out: glide to it in a blink, shake off slows, and burst petals for {d} damage. Umbrella in hand: a short glide.', cast: 'dir', range: 4.2, ind: ['line', 0.5], cd: [12, -0.8], mp: [60, 5], wind: 0, moves: 1, n: { d: [210, 45] }, r: { d: { ap: 0.55 } },
      fire(S, u, lv, c) {
        const b = brolly(S, u);
        if (b && dist(b, u) < 13) {
          fx(S, 'petals', { x: u.x, y: u.y, r: 1 });
          blink(S, u, b.x, b.y);
          b.on = 0;
          openShut(S, u);
          drop(u, 'slow');
          fx(S, 'petals', { x: u.x, y: u.y, r: 2.4 });
          for (const e of around(S, u, u.x, u.y, 2.4)) { hurt(S, u, e, power(u, this, 'd', lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1.2, 0.35); }
        } else dash(S, u, c.dx, c.dy, 4.2, 14, { h: 'glide', lv, over: 1 });
        u.cast = null;
      } },
    { key: 'fall', name: 'Lantern Fall', text: 'Over the umbrella (or over Mae) paper lanterns come down for 1.8 s: {d} damage each time one lands, pulling everyone in. The last one stuns for {s} s.', cast: 'self', cd: [40, 35, 30], mp: [120, 15], wind: 0.3, ind: ['self', 3.6], n: { d: [140, 62], s: [0.9, 0.15] }, r: { d: { ap: 0.38 } },
      fire(S, u, lv) { const b = brolly(S, u); const o = b || u; zone(S, u, { h: 'fall', x: o.x, y: o.y, r: 3.6, secs: 1.8, every: 0.36, lv }); } },
  ],
  basic(S, u, t, o) { const h = hasSt(u, 'openshut'); if (h) { drop(u, 'openshut'); o.x = 40 + 12 * u.lv + 0.35 * u.s.ap; o.xt = 1; cc(S, u, t, 'slow', 1.2, 0.3); fx(S, 'petals', { x: t.x, y: t.y, r: 0.8 }); } },
});
const brolly = (S, u) => S.zn.find((z) => z.h === 'brolly' && z.src === u.id && z.on);
const openShut = (S, u) => { shield(S, u, u, 45 + 14 * u.lv + 0.25 * u.s.ap, 2, 'mae'); add(S, u, u, 'openshut', 5); add(S, u, u, 'ms', 1.2, 16); };
PR.wind = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 1, { skill: 1, aoe: 1 }); fx(S, 'windhit', { x: t.x, y: t.y }); }, stop(S, p) { const u = byId(S, p.src); if (u && !u.dead) zone(S, u, { h: 'brolly', x: p.x, y: p.y, r: 1.1, secs: 7, lv: p.lv }); } };
ZN.brolly = { each(S, z) { const u = src(S, z); if (!u || u.dead) z.on = 0; else if (z.age > 12 && dist(z, u) < 0.8) { z.on = 0; openShut(S, u); u.cd[0] = Math.max(0, u.cd[0] - sec(1.5)); fx(S, 'catch', { x: u.x, y: u.y }); } }, end(S, z) { const u = src(S, z); fx(S, 'fold', { x: z.x, y: z.y }); if (u && !u.dead) openShut(S, u); } };
TM.glide = () => {};
ZN.fall = {
  each(S, z) { const u = src(S, z); if (!u) return; for (const e of around(S, u, z.x, z.y, z.r)) { if (e.m.free || (e.k === K.MON && e.n === MON.BOSS)) continue; const d = dist(e, z); if (d > 0.7) { e.x += ((z.x - e.x) / d) * 0.03; e.y += ((z.y - e.y) / d) * 0.03; } } },
  tick(S, z) {
    const u = src(S, z);
    if (!u) return;
    z.n++;
    fx(S, 'lampfall', { x: z.x, y: z.y, r: z.r, n: z.n });
    for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv), 1, { skill: 1, aoe: 1 }); if (z.n >= 5) cc(S, u, e, 'stun', val(SK(u, 3), 's', z.lv)); else cc(S, u, e, 'slow', 0.5, 0.25); }
  },
};

// ===== 8 · Kalpe, the Ninja =====
hero(8, {
  key: 'kalpe', name: 'Kalpe', title: 'the Ninja', role: 'Assassin', kind: 'Melee', weapon: 'Katana', hard: 3, bars: [9, 4, 4, 9],
  base: { hp: 2270, mp: 410, ad: 123, ar: 20, mr: 15, as: 0.93, ms: 4.7, hpr: 8, mpr: 4.5, range: 1.8 },
  grow: { hp: 144, mp: 45, ad: 10, ar: 3.3, mr: 2, as: 2.2, hpr: 0.7, mpr: 0.4 },
  wind: 0.28,
  build: ['boots_cd', 'drum', 'sundown', 'shears', 'splitter', 'drink'], spell: 6,
  skills: [
    { key: 'p', name: 'One Breath', text: 'Every third cut is drawn from the sheath: {m}% more damage, and it heals him for 2% of max HP. After a skill the next cut reaches 2.4 steps further.', n: { m: 40 } },
    { key: 'star', name: 'Three Stars', text: 'Throw three great shuriken in a fan. Each deals {d} damage on the way out and half on the way back, and slows by 25%.', cast: 'dir', range: 6.5, ind: ['cone', 0.42], cd: [8.5, -0.5], mp: [50, 4], wind: 0.14, walk: 1, n: { d: [115, 28] }, r: { d: { ad: 0.42 } },
      fire(S, u, lv, c) { const a = atan2(c.dy, c.dx); for (let i = -1; i <= 1; i++) shoot(S, u, { h: 'star', dx: cos(a + i * 0.3), dy: sin(a + i * 0.3), sp: 16, r: 0.42, left: 6.5, lv, pierce: 99, z: 1, n: i }); } },
    { key: 'log', name: 'Smoke Step', text: 'Dash away and leave a log in the smoke. Within {s} s, use it again to swap back. Both ends burst for {d} damage.', cast: 'dir', range: 4.6, ind: ['line', 0.5], cd: [13, -1], mp: [55, 4], wind: 0, moves: 1, hold: 1, rcfree: 1, n: { d: [120, 32], s: [4, 0.2] }, r: { d: { ad: 0.45 } },
      fire(S, u, lv, c) { u.rx[1] = u.x; u.ry[1] = u.y; u.rc[1] = sec(val(this, 's', lv)); smokeCut(S, u, lv); zone(S, u, { h: 'log', x: u.x, y: u.y, r: 0.5, secs: val(this, 's', lv), lv, f: u.f }); dash(S, u, c.dx, c.dy, 4.6, 18, { h: 'smoke', lv, over: 1 }); u.cast = null; },
      re(S, u, lv) { if (u.m.root) return false; const x = u.rx[1], y = u.ry[1]; for (const z of S.zn) if (z.h === 'log' && z.src === u.id) { z.on = 0; } u.rc[1] = 0; u.cd[1] = u.cdm[1] = Math.round(sec(13 - (lv - 1)) * (1 - u.s.cdr / 100)); smokeCut(S, u, lv); blink(S, u, x, y); smokeCut(S, u, lv); add(S, u, u, 'reach', 4, 1); return true; } },
    { key: 'hawk', name: 'Falling Hawk', text: 'Leap out of sight, then fall on a spot blade first: {d} damage plus {m}% of missing HP. If a hero falls to it, it’s ready again in 4 s.', cast: 'point', range: 7, ind: ['circle', 2.4], cd: [40, 34, 28], mp: [90, 10], wind: 0.12, tail: 0.1, solid: 1, moves: 1, n: { d: [290, 130], m: [12, 3] }, r: { d: { ad: 0.95 } },
      fire(S, u, lv, c) { add(S, u, u, 'ut', 0.75); zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2.4, secs: 0.7, lv }); fx(S, 'leap', { x: u.x, y: u.y }); dash(S, u, c.dx, c.dy, Math.max(0.3, c.l), Math.max(0.3, c.l) / 0.7, { h: 'hawk', lv, over: 1, solid: 1, hop: 7 }); u.cast = null; } },
  ],
  used(S, u, i) { add(S, u, u, 'reach', 4, 1); if (i === 2) u.p.hawk = 0; },
  tick(S, u) { const r = hasSt(u, 'reach'); if (r && !hasSt(u, 'rng')) add(S, u, u, 'rng', r.t / TICK, 2.4); },
  attack(S, u, t) {
    if (hasSt(u, 'reach')) { drop(u, 'reach'); drop(u, 'rng'); const d = dist(u, t); if (d > 1.7 + t.r) { const a = u.f; fx(S, 'lunge', { x: u.x, y: u.y, a }); u.x += cos(a) * (d - 1.1 - t.r * 0.6); u.y += sin(a) * (d - 1.1 - t.r * 0.6); } }
    S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y });
    strike(S, u, t);
  },
  basic(S, u, t, o) { u.p.n = (u.p.n || 0) + 1; if (u.p.n >= 3) { u.p.n = 0; o.mul += 0.4; heal(S, u, u.mhp * 0.02); fx(S, 'iai', { x: t.x, y: t.y, a: u.f }); } },
});
const smokeCut = (S, u, lv) => { fx(S, 'smoke', { x: u.x, y: u.y }); for (const e of around(S, u, u.x, u.y, 1.9)) hurt(S, u, e, power(u, SK(u, 2), 'd', lv), 0, { skill: 1, aoe: 1 }); };
ZN.log = { tick() {} };
TM.smoke = () => {};
PR.star = {
  hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv) * (p.keep ? 0.5 : 1), 0, { skill: 1, aoe: 1 }); cc(S, u, t, 'slow', 1, 0.25); fx(S, 'starhit', { x: t.x, y: t.y }); },
  steer(S, p) { if (!p.keep && p.left < 0.7) { p.keep = 1; p.left = 14; p.hits = []; p.sp = 15; } if (p.keep) { const u = byId(S, p.src); if (!u || u.dead) { p.left = 0; return; } const d = dist(u, p); if (d < 0.8) p.left = 0; p.dx = (u.x - p.x) / (d || 1); p.dy = (u.y - p.y) / (d || 1); } },
};
TM.hawk = () => {};
TM.hawkEnd = (S, u, d) => {
  drop(u, 'ut');
  const sk = SK(u, 3);
  fx(S, 'hawkhit', { x: u.x, y: u.y, r: 2.4 });
  let got = 0;
  for (const e of around(S, u, u.x, u.y, 2.4)) { hurt(S, u, e, power(u, sk, 'd', d.lv) + (H(e) ? ((e.mhp - e.hp) * val(sk, 'm', d.lv)) / 100 : 0), 0, { skill: 1, aoe: 1 }); if (H(e) && e.dead) got = 1; cc(S, u, e, 'slow', 1, 0.4); }
  if (got) u.cd[2] = Math.min(u.cd[2], sec(4));
};

// ===== 9 · Calli, the Dusk =====
hero(9, {
  key: 'calli', name: 'Calli', title: 'the Dusk', role: 'Mage', kind: 'Ranged', weapon: 'Great ink brush', hard: 2, bars: [9, 2, 6, 5],
  base: { hp: 2140, mp: 520, ad: 106, ar: 15, mr: 16, as: 0.84, ms: 4.35, hpr: 6, mpr: 6.5, range: 5.3 },
  grow: { hp: 129, mp: 90, ad: 5.6, ar: 2.9, mr: 2.2, as: 1.2, hpr: 0.6, mpr: 0.8 },
  shot: 13, wind: 0.34, magic: 1, apb: 0.45,
  build: ['boots_mp', 'thunder', 'cinder', 'needle', 'lantern', 'ladle'], spell: 0,
  skills: [
    { key: 'p', name: 'Wet Ink', text: 'Skills and basic hits leave ink, up to 3 deep. At 3 it bursts for {d} damage and blinds for 1 s: a blinded hero sees only what’s next to them.', n: { d: '60 + 14 a level + 28% magic power' } },
    { key: 'stroke', name: 'Brush Stroke', text: 'One long stroke of ink for {d} damage. The wet line stays 2.5 s and slows whoever crosses it by 35%.', cast: 'dir', range: 7.5, ind: ['line', 0.9], cd: [7, -0.4], mp: [60, 7], wind: 0.3, n: { d: [240, 56] }, r: { d: { ap: 0.72 } },
      fire(S, u, lv, c) { const x2 = u.x + c.dx * 7.5, y2 = u.y + c.dy * 7.5; zone(S, u, { h: 'stroke', x: u.x + c.dx * 0.6, y: u.y + c.dy * 0.6, x2, y2, r: 0.9, secs: 2.5, every: 0.2, lv }); for (const e of along(S, u, u.x, u.y, x2, y2, 0.9)) { hurt(S, u, e, power(u, this, 'd', lv), 1, { skill: 1, aoe: 1 }); wet(S, u, e); } fx(S, 'stroke', { x: u.x, y: u.y, x2, y2 }); } },
    { key: 'blot', name: 'Ink Blot', text: 'Throw the ink pot. Half a second later it bursts for {d} damage and holds everyone in it for {s} s.', cast: 'point', range: 7, ind: ['circle', 2], cd: [11, -0.6], mp: [75, 7], wind: 0.22, n: { d: [190, 45], s: [0.85, 0.06] }, r: { d: { ap: 0.55 } },
      fire(S, u, lv, c) { fx(S, 'toss', { x: u.x, y: u.y, x2: c.ax, y2: c.ay, T: 15, w: 'pot' }); zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2, secs: 0.5, lv }); later(S, u, 0.5, 'blot', { x: c.ax, y: c.ay, lv }); } },
    { key: 'tide', name: 'Ink Tide', text: 'A black wave rolls out for {d} damage, slows by 60% and blinds for 2 s. If it catches a hero, Calli turns to shadow for 3 s: unseen and 45% faster.', cast: 'dir', range: 14, ind: ['line', 2.6], cd: [44, 38, 32], mp: [130, 15], wind: 0.45, n: { d: [360, 160] }, r: { d: { ap: 0.95 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'tide', x: u.x - c.dx, y: u.y - c.dy, dx: c.dx, dy: c.dy, sp: 11, r: 2.6, left: 15, lv, pierce: 99, big: 1 }); } },
  ],
  basic(S, u, t) { if (!B(t)) wet(S, u, t); },
});
function wet(S, u, t) {
  if (!alive(t)) return;
  const h = hasSt(t, 'ink');
  const n = (h ? h.v : 0) + 1;
  if (n >= 3) { drop(t, 'ink'); fx(S, 'inkburst', { x: t.x, y: t.y }); hurt(S, u, t, 60 + 14 * u.lv + 0.28 * u.s.ap, 1, { skill: 1, proc: 1 }); cc(S, u, t, 'blind', 1); } else add(S, u, t, 'ink', 5, n);
}
ZN.stroke = { tick(S, z) { const u = src(S, z); if (u) for (const e of along(S, u, z.x, z.y, z.x2, z.y2, z.r)) cc(S, u, e, 'slow', 0.4, 0.35); } };
TM.blot = (S, u, a) => { const sk = SK(u, 2); fx(S, 'blothit', { x: a.x, y: a.y, r: 2 }); for (const e of around(S, u, a.x, a.y, 2)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'root', val(sk, 's', a.lv)); wet(S, u, e); } };
PR.tide = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 3), 'd', p.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, t, 'slow', 2, 0.6); cc(S, u, t, 'blind', 2); wet(S, u, t); fx(S, 'tidehit', { x: t.x, y: t.y }); if (H(t) && !u.dead) { add(S, u, u, 'inv', 3); add(S, u, u, 'ms', 3, 45); add(S, u, u, 'shadow', 3); } } };

// ===== 10 · King Henry, the Cataract =====
hero(10, {
  key: 'henry', name: 'King Henry', title: 'the Cataract', role: 'Fighter', kind: 'Melee', weapon: 'The Keep, a war maul', hard: 1, bars: [7, 8, 6, 3],
  base: { hp: 2560, mp: 420, ad: 122, ar: 24, mr: 17, as: 0.76, ms: 4.35, hpr: 11, mpr: 4, range: 2.1 },
  grow: { hp: 176, mp: 50, ad: 9.4, ar: 3.9, mr: 2.6, as: 1.3, hpr: 1, mpr: 0.4 },
  wind: 0.44,
  build: ['boots_ar', 'drum', 'gravel', 'leash', 'dawn', 'sundown'], spell: 4,
  skills: [
    { key: 'p', name: 'High Water', text: 'Every blow and every hit he takes fills the keep. When it’s full, his next blow breaks the dam: {d} damage to all around it and he heals 6% of max HP.', n: { d: '70 + 14 a level + 60% attack + 3% of their max HP' } },
    { key: 'gate', name: 'Floodgate', text: 'Bring the maul down and send a surge ahead for {d} damage. It slows by 40% for {s} s.', cast: 'dir', range: 6.5, ind: ['line', 1.2], cd: [8.5, -0.5], mp: [55, 5], wind: 0.36, n: { d: [210, 50], s: [1.3, 0.1] }, r: { d: { ad: 0.8 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'surge', dx: c.dx, dy: c.dy, sp: 13, r: 1.2, left: 6.5, lv, pierce: 99, big: 1 }); fx(S, 'maul', { x: u.x + c.dx * 1.3, y: u.y + c.dy * 1.3 }); } },
    { key: 'moat', name: 'Royal Moat', text: 'A ring of water stands round him for {s} s: he takes 25% less, gains a shield of {v}, and it cuts whoever stays near for {d} damage a second.', cast: 'self', cd: [14, -0.8], mp: [65, 5], wind: 0.05, walk: 1, ind: ['self', 2.6], n: { s: [3, 0.15], v: [220, 70], d: [70, 20] }, r: { v: { hp: 0.05 }, d: { ad: 0.3 } },
      fire(S, u, lv) { const s = val(this, 's', lv); shield(S, u, u, power(u, this, 'v', lv), s, 'moat'); add(S, u, u, 'dr', s, 0.25); add(S, u, u, 'moat', s); zone(S, u, { h: 'moat', x: u.x, y: u.y, r: 2.6, secs: s, every: 0.5, lv, fol: 1 }); } },
    { key: 'fall', name: 'The Cataract', text: 'He lifts the keep and the great fall comes down on a spot: {d} damage and a stun of {s} s. The pool stays 4 s and heals him {h}% of max HP a second while he stands in it.', cast: 'point', range: 7, ind: ['circle', 3.2], cd: [46, 40, 34], mp: [110, 10], wind: 0.5, n: { d: [380, 160], s: [0.9, 0.2], h: [3, 1] }, r: { d: { ad: 1.0 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 3.2, secs: 0.6, lv }); fx(S, 'fallstart', { x: c.ax, y: c.ay, r: 3.2, T: sec(0.6) }); later(S, u, 0.6, 'cataract', { x: c.ax, y: c.ay, lv }); } },
  ],
  taken(S, u, by, a) { if (by && by.k === K.HERO) u.p.w = Math.min(100, (u.p.w || 0) + Math.min(14, (a / u.mhp) * 220)); return null; },
  basic(S, u, t, o, splash) {
    if (splash) return;
    if ((u.p.w || 0) >= 100) {
      u.p.w = 0;
      fx(S, 'dam', { x: t.x, y: t.y, r: 2.6 });
      const v = 70 + 14 * u.lv + u.s.ad * 0.6;
      for (const e of around(S, u, t.x, t.y, 2.6, { build: 1 })) hurt(S, u, e, v + (e.k === K.HERO ? e.mhp * 0.03 : 0), 0, { skill: 1, proc: 1 });
      heal(S, u, u.mhp * 0.06);
    } else u.p.w = Math.min(100, (u.p.w || 0) + (H(t) ? 24 : 17));
  },
});
PR.surge = { hit(S, p, t) { const u = byId(S, p.src); const sk = SK(u, 1); hurt(S, u, t, power(u, sk, 'd', p.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, t, 'slow', val(sk, 's', p.lv), 0.4); } };
ZN.moat = { tick(S, z) { const u = src(S, z); if (!u) return; for (const e of around(S, u, u.x, u.y, 2.6)) hurt(S, u, e, power(u, SK(u, 2), 'd', z.lv) * 0.5, 0, { skill: 1, aoe: 1, proc: 1 }); } };
TM.cataract = (S, u, a) => {
  const sk = SK(u, 3);
  fx(S, 'cataract', { x: a.x, y: a.y, r: 3.2 });
  for (const e of around(S, u, a.x, a.y, 3.2)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'stun', val(sk, 's', a.lv)); }
  zone(S, u, { h: 'pool', x: a.x, y: a.y, r: 3.2, secs: 4, every: 0.5, lv: a.lv });
};
ZN.pool = { tick(S, z) { const u = src(S, z); if (!u) return; if (!u.dead && dist(u, z) < z.r) heal(S, u, (u.mhp * val(SK(u, 3), 'h', z.lv)) / 200); for (const e of around(S, u, z.x, z.y, z.r)) cc(S, u, e, 'slow', 0.6, 0.25); } };
