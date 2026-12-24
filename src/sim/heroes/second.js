// The other eleven, from the front of Parcademy's list. Same rule as the first: their own Parcade skills, a weapon of their own, no guns.
import { HERO, PR, ZN, TM } from '../registry.js';
import { TICK, sec, len, dist, atan2, sin, cos, clamp } from '../math.js';
import {
  K, MON, around, along, fan, hurt, cc, add, drop, shield, heal, shoot, zone, later, dash, blink, pet, chase, shove, power, val, byId, canHit, seen, strike, hasSt, alive,
} from '../sim.js';

const hero = (n, d) => (HERO[n] = { id: n, ...d });
const H = (u) => u.k === K.HERO;
const B = (u) => u.k === K.TOWER || u.k === K.CORE;
const SK = (u, i) => HERO[u.h].skills[i];
const fx = (S, k, o) => S.ev.push({ k: 'fx', f: k, ...o });
const src = (S, z) => byId(S, z.src);
const big = (t) => t.m.free || t.m.ut || (t.k === K.MON && t.n === MON.BOSS) || (t.k === K.CREEP && t.n === 4);

// ===== 11 · Allam, the Sprinter =====
hero(11, {
  key: 'allam', name: 'Allam', title: 'the Sprinter', role: 'Assassin', kind: 'Melee', weapon: 'Storm gauntlets', hard: 2, bars: [8, 4, 4, 10],
  base: { hp: 2260, mp: 420, ad: 119, ar: 19, mr: 15, as: 0.95, ms: 4.8, hpr: 8, mpr: 4, range: 1.6 },
  grow: { hp: 143, mp: 48, ad: 9.6, ar: 3.2, mr: 2, as: 2.4, hpr: 0.7, mpr: 0.4 },
  wind: 0.26,
  build: ['boots_cd', 'storm', 'sundown', 'shears', 'splitter', 'drink'], spell: 6,
  skills: [
    { key: 'p', name: 'Static', text: 'Running fills his gauntlets. When they’re full, his next blow jumps to three enemies for {d} magic damage and he runs 25% faster for 1.5 s.', n: { d: '60 + 15 a level + 45% attack' } },
    { key: 'bolt', name: 'Bolt Dash', text: 'Turn into lightning and pass through everyone in the way for {d} damage. Passing through a hero gives back 40% of the cooldown.', cast: 'dir', range: 5.4, ind: ['line', 0.8], cd: [10, -0.6], mp: [45, 4], wind: 0, moves: 1, n: { d: [185, 46] }, r: { d: { ad: 0.7 } },
      fire(S, u, lv, c) { fx(S, 'boltgo', { x: u.x, y: u.y }); dash(S, u, c.dx, c.dy, 5.4, 26, { h: 'bolt', lv, over: 1 }); u.p.st = Math.min(100, (u.p.st || 0) + 30); u.cast = null; } },
    { key: 'arc', name: 'Arc', text: 'Lightning leaps from his hand to an enemy and on to two more for {d} damage and a 30% slow. With full gauntlets it stuns the first for {s} s.', cast: 'unit', range: 5, cd: [9.5, -0.6], mp: [55, 5], wind: 0.12, walk: 1, n: { d: [180, 44], s: [0.75, 0.05] }, r: { d: { ad: 0.65 } },
      fire(S, u, lv, c) {
        let t = c.tgt;
        if (!canHit(t)) return;
        const full = (u.p.st || 0) >= 100, got = [];
        if (full) u.p.st = 0;
        let x = u.x, y = u.y;
        for (let i = 0; i < 3 && t; i++) {
          got.push(t.id);
          fx(S, 'zap', { x, y, x2: t.x, y2: t.y, big: 1 });
          hurt(S, u, t, power(u, this, 'd', lv) * (i ? 0.7 : 1), 1, { skill: 1 });
          cc(S, u, t, 'slow', 1.2, 0.3);
          if (full && !i) cc(S, u, t, 'stun', val(this, 's', lv));
          x = t.x; y = t.y;
          t = around(S, u, x, y, 3.6).find((e) => !got.includes(e.id) && seen(e, u.t));
        }
      } },
    { key: 'over', name: 'Overdrive', text: 'For {s} s nothing slows him, he runs 35% faster, hits 45% faster, and every blow throws a spark for {d} more damage.', cast: 'self', cd: [44, 38, 32], mp: [90, 10], wind: 0.12, quiet: 1, n: { s: [5, 1], d: [45, 25] }, r: { d: { ad: 0.2 } },
      fire(S, u, lv) { const s = val(this, 's', lv); add(S, u, u, 'over', s, lv); add(S, u, u, 'ms', s, 35); add(S, u, u, 'as', s, 45); drop(u, 'slow'); u.p.st = 100; fx(S, 'overgo', { x: u.x, y: u.y, r: 2.4 }); } },
  ],
  init(S, u) { u.p.st = 0; u.p.lx = u.x; u.p.ly = u.y; },
  tick(S, u) {
    const d = len(u.x - (u.p.lx ?? u.x), u.y - (u.p.ly ?? u.y));
    u.p.lx = u.x; u.p.ly = u.y;
    if (d < 3) u.p.st = Math.min(100, (u.p.st || 0) + d * 5.4);
    if (hasSt(u, 'over') && u.m.slow) drop(u, 'slow');
  },
  basic(S, u, t, o, splash) {
    if (splash) return;
    const v = hasSt(u, 'over');
    if (v) { hurt(S, u, t, power(u, SK(u, 3), 'd', v.v), 1, { skill: 1, proc: 1 }); fx(S, 'spark', { x: t.x, y: t.y }); }
    if ((u.p.st || 0) >= 100) {
      u.p.st = 0;
      const a = 60 + 15 * u.lv + u.s.ad * 0.45;
      let from = u;
      for (const e of [t, ...around(S, u, t.x, t.y, 3.4).filter((e) => e.id !== t.id)].slice(0, 3)) { fx(S, 'zap', { x: from.x, y: from.y, x2: e.x, y2: e.y }); hurt(S, u, e, B(e) ? a * 0.5 : a, 1, { skill: 1, proc: 1 }); from = e; }
      add(S, u, u, 'ms2', 1.5, 25);
    }
  },
});
TM.bolt = (S, u, d) => {
  for (const e of around(S, u, u.x, u.y, 0.75)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 1), 'd', d.lv), 1, { skill: 1, aoe: 1 });
    fx(S, 'spark', { x: e.x, y: e.y });
    if (H(e) && !d.n) { d.n = 1; u.cd[0] = Math.max(0, u.cd[0] - Math.round(u.cdm[0] * 0.4)); }
  }
};
TM.boltEnd = (S, u) => fx(S, 'boltend', { x: u.x, y: u.y });

// ===== 12 · Shifter, the Jelly =====
hero(12, {
  key: 'shifter', name: 'Shifter', title: 'the Jelly', role: 'Fighter', kind: 'Melee', weapon: 'Fists and a snail shell', hard: 2, bars: [6, 7, 6, 6],
  base: { hp: 2520, mp: 420, ad: 119, ar: 22, mr: 18, as: 0.86, ms: 4.45, hpr: 10, mpr: 4, range: 1.8 },
  grow: { hp: 168, mp: 50, ad: 9.1, ar: 3.5, mr: 2.6, as: 1.7, hpr: 0.9, mpr: 0.4 },
  wind: 0.36,
  build: ['boots_ar', 'drum', 'heartwood', 'leash', 'dawn', 'sundown'], spell: 4,
  skills: [
    { key: 'p', name: 'Wobble', text: 'Trading blows shakes drops of him loose, one a second at most. Pick a drop up within 5 s to heal {h}% of max HP.', n: { h: 4 } },
    { key: 'roll', name: 'Shell Roll', text: 'Tuck into the shell and roll. Bowls everyone over for {d} damage and stops on the first hero, throwing them up.', cast: 'dir', range: 6.4, ind: ['line', 0.85], cd: [11, -0.7], mp: [55, 5], wind: 0.14, moves: 1, n: { d: [195, 46] }, r: { d: { ad: 0.7 } },
      fire(S, u, lv, c) { add(S, u, u, 'rolling', 0.6); dash(S, u, c.dx, c.dy, 6.4, 13, { h: 'roll', lv }); u.cast = null; } },
    { key: 'shrink', name: 'Shrink', text: 'Squeeze down small for {s} s: he takes 35% less damage, runs 35% faster and nothing slows him. Then he pops back to size for {d} damage and a 40% slow around him.', cast: 'self', cd: [14, -0.8], mp: [60, 5], wind: 0.05, ind: ['self', 2.6], n: { s: [1.8, 0.08], d: [190, 48] }, r: { d: { ad: 0.6, hp: 0.02 } },
      fire(S, u, lv) { const s = val(this, 's', lv); drop(u, 'slow'); add(S, u, u, 'small', s); add(S, u, u, 'dr', s, 0.35); add(S, u, u, 'ms', s, 35); fx(S, 'shrink', { x: u.x, y: u.y }); later(S, u, s, 'popback', { lv }); } },
    { key: 'splash', name: 'Big Splash', text: 'Swell up, jump, and land as one great drop: {d} damage and a {s} s stun. The puddle stays 4 s, slows by 35% and heals him {h}% of max HP a second.', cast: 'point', range: 7, ind: ['circle', 2.9], cd: [44, 38, 32], mp: [100, 10], wind: 0.22, tail: 0.15, solid: 1, moves: 1, n: { d: [320, 140], s: [0.8, 0.15], h: [2.5, 0.5] }, r: { d: { ad: 0.85, hp: 0.02 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2.9, secs: 0.66, lv }); add(S, u, u, 'swell', 1.1); dash(S, u, c.dx, c.dy, Math.max(0.3, c.l), Math.max(0.3, c.l) / 0.66, { h: 'splash', lv, over: 1, solid: 1, hop: 4.6 }); u.cast = null; } },
  ],
  tick(S, u) { if (hasSt(u, 'small') && u.m.slow) drop(u, 'slow'); },
  taken(S, u, by) { if (by && H(by)) blob(S, u); return null; },
  basic(S, u, t) { if (!B(t)) blob(S, u); },
});
function blob(S, u) {
  if ((u.p.bl || 0) > S.tick) return;
  u.p.bl = S.tick + sec(1);
  const a = ((S.tick * 137) % 360) * 0.0174533, r = 1.5 + ((S.tick * 53) % 10) * 0.09;
  zone(S, u, { h: 'blob', x: u.x + cos(a) * r, y: u.y + sin(a) * r, r: 0.4, secs: 5 });
}
ZN.blob = { each(S, z) { const u = src(S, z); if (u && !u.dead && z.age > 14 && dist(u, z) < 0.95) { z.on = 0; heal(S, u, (u.mhp * SK(u, 0).n.h) / 100); fx(S, 'blobup', { x: z.x, y: z.y }); } } };
TM.roll = (S, u, d) => {
  for (const e of around(S, u, u.x, u.y, 0.85)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 1), 'd', d.lv), 0, { skill: 1, aoe: 1 });
    fx(S, 'bonk', { x: e.x, y: e.y });
    if (H(e)) { cc(S, u, e, 'air', 0.75); u.dash = null; drop(u, 'rolling'); u.ac = 0; return; }
  }
};
TM.rollEnd = (S, u) => drop(u, 'rolling');
TM.popback = (S, u, a) => { if (u.dead) return; drop(u, 'small'); fx(S, 'popback', { x: u.x, y: u.y, r: 2.6 }); for (const e of around(S, u, u.x, u.y, 2.6)) { hurt(S, u, e, power(u, SK(u, 2), 'd', a.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1.4, 0.4); } };
TM.splash = () => {};
TM.splashEnd = (S, u, d) => {
  const sk = SK(u, 3);
  fx(S, 'bigsplash', { x: u.x, y: u.y, r: 2.9 });
  for (const e of around(S, u, u.x, u.y, 2.9)) { hurt(S, u, e, power(u, sk, 'd', d.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'stun', val(sk, 's', d.lv)); }
  zone(S, u, { h: 'puddle', x: u.x, y: u.y, r: 2.9, secs: 4, every: 0.5, lv: d.lv });
};
ZN.puddle = { tick(S, z) { const u = src(S, z); if (!u) return; if (!u.dead && dist(u, z) < z.r) heal(S, u, (u.mhp * val(SK(u, 3), 'h', z.lv)) / 200); for (const e of around(S, u, z.x, z.y, z.r)) cc(S, u, e, 'slow', 0.6, 0.35); } };

// ===== 13 · Santa, the Giver =====
hero(13, {
  key: 'santa', name: 'Santa', title: 'the Giver', role: 'Mage', kind: 'Ranged', weapon: 'Candy cane and a full sack', hard: 1, bars: [8, 4, 6, 3],
  base: { hp: 2240, mp: 520, ad: 107, ar: 16, mr: 16, as: 0.82, ms: 4.3, hpr: 7, mpr: 6.5, range: 5 },
  grow: { hp: 138, mp: 88, ad: 5.8, ar: 3, mr: 2.2, as: 1.2, hpr: 0.7, mpr: 0.8 },
  shot: 12.5, wind: 0.36, magic: 1, apb: 0.45,
  build: ['boots_mp', 'thunder', 'cinder', 'needle', 'lantern', 'chime'], spell: 0,
  skills: [
    { key: 'p', name: 'The Naughty List', text: 'A hero hit by his skills goes on the list for 6 s, up to 3 lines deep. His skills deal 8% more a line, and at 3 his next throw is a lump of coal: {d} damage and a 40% slow.', n: { d: '80 + 18 a level + 40% magic power' } },
    { key: 'gift', name: 'Gift Bomb', text: 'Toss a wrapped present. It ticks, then bursts for {d} damage and throws up whoever stood on it.', cast: 'point', range: 7, ind: ['circle', 1.9], cd: [8.5, -0.5], mp: [65, 7], wind: 0.22, n: { d: [240, 56] }, r: { d: { ap: 0.72 } },
      fire(S, u, lv, c) { fx(S, 'toss', { x: u.x, y: u.y, x2: c.ax, y2: c.ay, T: 12, w: 'gift' }); zone(S, u, { h: 'giftbox', x: c.ax, y: c.ay, r: 1.9, secs: 0.85, lv }); } },
    { key: 'cane', name: 'Candy Cane', text: 'Throw the great cane. It deals {d} damage on the way out, then its hook drags the first hero it caught {s} steps back toward him.', cast: 'dir', range: 7, ind: ['line', 0.6], cd: [11, -0.6], mp: [60, 6], wind: 0.24, n: { d: [180, 42], s: [2.6, 0.12] }, r: { d: { ap: 0.55 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'cane', dx: c.dx, dy: c.dy, sp: 15, r: 0.6, left: 7, lv, pierce: 99, big: 1 }); } },
    { key: 'sleigh', name: 'Sleigh Run', text: 'The sleigh comes over the roofs along his aim and drops seven presents, each {d} damage and a 30% slow.', cast: 'dir', range: 15, ind: ['line', 1.8], cd: [44, 38, 32], mp: [130, 15], wind: 0.5, tail: 0.2, n: { d: [170, 75] }, r: { d: { ap: 0.42 } },
      fire(S, u, lv, c) { fx(S, 'sleigh', { x: u.x, y: u.y, dx: c.dx, dy: c.dy }); for (let i = 0; i < 7; i++) later(S, u, 0.35 + i * 0.17, 'present', { x: u.x + c.dx * (2 + i * 2) - c.dy * (i % 2 ? 0.55 : -0.55), y: u.y + c.dy * (2 + i * 2) + c.dx * (i % 2 ? 0.55 : -0.55), lv }); } },
  ],
  basic(S, u, t, o) { const l = hasSt(t, 'naughty'); if (l && l.v >= 3) { drop(t, 'naughty'); o.x = 80 + 18 * u.lv + 0.4 * u.s.ap; o.xt = 1; cc(S, u, t, 'slow', 1.4, 0.4); fx(S, 'coal', { x: t.x, y: t.y }); } },
});
const listed = (S, u, t) => { const l = hasSt(t, 'naughty'); const k = 1 + 0.08 * (l ? l.v : 0); if (H(t) && alive(t)) { add(S, u, t, 'naughty', 6, Math.min(3, (l ? l.v : 0) + 1)); fx(S, 'listed', { x: t.x, y: t.y, r: 1, n: (l ? l.v : 0) + 1 }); } return k; };
ZN.giftbox = { end(S, z) { const u = src(S, z); if (!u) return; fx(S, 'giftpop', { x: z.x, y: z.y, r: z.r }); for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 1), 'd', z.lv) * listed(S, u, e), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'air', 0.6); } } };
PR.cane = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    if (p.keep) return;
    hurt(S, u, t, power(u, SK(u, 2), 'd', p.lv) * listed(S, u, t), 1, { skill: 1, aoe: 1 });
    fx(S, 'canehit', { x: t.x, y: t.y });
    if (H(t) && alive(t) && !big(t)) {
      const d = dist(t, u) || 1, far = Math.min(val(SK(u, 2), 's', p.lv), Math.max(0, d - 1.4));
      cc(S, u, t, 'stun', far / 11 + 0.25);
      t.dash = { t: Math.max(1, Math.round((far / 11) * TICK)), T: 9, vx: 0, vy: 0, h: 'reeled', over: 1, solid: 1, stop: 0, hop: 0, lv: 1, hits: [], w: 1, n: u.id };
      t.dash.vx = ((u.x - t.x) / d) * (far / t.dash.t); t.dash.vy = ((u.y - t.y) / d) * (far / t.dash.t);
      p.keep = 1; p.left = 14; p.sp = 11;
    }
  },
  steer(S, p) { if (!p.keep && p.left < 0.6) { p.keep = 1; p.left = 14; } if (p.keep) { const u = byId(S, p.src); if (!u || u.dead) return void (p.left = 0); const d = dist(u, p); if (d < 0.8) p.left = 0; p.dx = (u.x - p.x) / (d || 1); p.dy = (u.y - p.y) / (d || 1); } },
};
TM.present = (S, u, a) => { fx(S, 'giftpop', { x: a.x, y: a.y, r: 1.9, up: 1 }); for (const e of around(S, u, a.x, a.y, 1.9)) { hurt(S, u, e, power(u, SK(u, 3), 'd', a.lv) * listed(S, u, e), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1, 0.3); } };

// ===== 14 · Aquilles, the Unbroken =====
hero(14, {
  key: 'aquilles', name: 'Aquilles', title: 'the Unbroken', role: 'Tank', kind: 'Melee', weapon: 'Ash spear and bronze shield', hard: 2, bars: [6, 9, 7, 4],
  base: { hp: 2640, mp: 400, ad: 117, ar: 27, mr: 17, as: 0.8, ms: 4.4, hpr: 11, mpr: 4, range: 2.3 },
  grow: { hp: 182, mp: 46, ad: 8.6, ar: 4.2, mr: 2.7, as: 1.4, hpr: 1, mpr: 0.4 },
  wind: 0.4,
  build: ['boots_ar', 'drum', 'bramble', 'gravel', 'heartwood', 'leash'], spell: 5,
  skills: [
    { key: 'p', name: 'The Heel', text: 'Hits from the front deal 14% less to him. Hits from behind deal 10% more. His thrusts run on through the target into whoever stands behind it for half.', n: {} },
    { key: 'spear', name: 'Spear Throw', text: 'Throw the spear. It runs through creeps, deals {d} damage to the first hero and stuns for {s} s. Use it again within 4 s to leap to where it stands.', cast: 'dir', range: 8, ind: ['line', 0.45], cd: [12, -0.7], mp: [60, 5], wind: 0.3, hold: 1, n: { d: [190, 45], s: [0.5, 0.05] }, r: { d: { ad: 0.75 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'spear', dx: c.dx, dy: c.dy, sp: 19, r: 0.45, left: 8, lv, pierce: 99, big: 1 }); u.rc[0] = sec(4.6); u.p.sp = 0; add(S, u, u, 'nospear', 4.6); },
      re(S, u) {
        const z = S.zn.find((k) => k.h === 'spearup' && k.src === u.id);
        if (!z || u.m.root || u.m.ground) return false;
        const d = dist(z, u) || 0.1;
        z.on = 0; u.rc[0] = 0; drop(u, 'nospear');
        u.cd[0] = u.cdm[0] = Math.round(sec(12 - 0.7 * (u.sk[0] - 1)) * (1 - u.s.cdr / 100));
        dash(S, u, (z.x - u.x) / d, (z.y - u.y) / d, Math.max(0.2, d - 0.7), 17, { h: 'tospear', lv: u.sk[0], over: 1, hop: 2 });
        return true;
      },
      lapse(S, u) { drop(u, 'nospear'); for (const z of S.zn) if (z.h === 'spearup' && z.src === u.id) z.on = 0; } },
    { key: 'guard', name: 'Bronze Guard', text: 'Shield up for 2 s: he takes 40% less and keeps what it stopped. Then he strikes with the shield: {d} damage plus half of what was kept, and a 45% slow.', cast: 'self', cd: [13, -0.8], mp: [55, 5], wind: 0.05, walk: 1, n: { d: [170, 42] }, r: { d: { ad: 0.5, hp: 0.02 } },
      fire(S, u, lv) { add(S, u, u, 'dr', 2, 0.4); add(S, u, u, 'guard', 2.1); u.p.kept = 0; fx(S, 'guardup', { x: u.x, y: u.y }); later(S, u, 2, 'bash', { lv }); } },
    { key: 'chariot', name: 'Chariot', text: 'The bronze chariot takes him. He rides down his aim, can’t be stopped, deals {d} damage to all he runs over and throws them up for {s} s.', cast: 'dir', range: 11, ind: ['line', 1.4], cd: [46, 40, 34], mp: [100, 10], wind: 0.35, solid: 1, moves: 1, n: { d: [300, 130], s: [0.85, 0.12] }, r: { d: { ad: 0.8, hp: 0.02 } },
      fire(S, u, lv, c) { add(S, u, u, 'chariot', 1.05); add(S, u, u, 'free', 1.1); dash(S, u, c.dx, c.dy, 11, 11.5, { h: 'chariot', lv, over: 1, solid: 1 }); u.cast = null; } },
  ],
  basic(S, u, t, o, splash) {
    if (B(t) || splash) return;
    const l = dist(t, u) || 1, x = (t.x - u.x) / l, y = (t.y - u.y) / l;
    for (const e of along(S, u, t.x, t.y, t.x + x * 2.2, t.y + y * 2.2, 0.55)) if (e.id !== t.id && !B(e)) hurt(S, u, e, u.s.ad * 0.5, 0, { proc: 1 });
  },
  taken(S, u, by, a) {
    if (!by || by.x == null || a < 1) return null;
    const dx = by.x - u.x, dy = by.y - u.y, l = len(dx, dy) || 1, f = (cos(u.f) * dx + sin(u.f) * dy) / l;
    const v = a * (f > 0.15 ? 0.86 : f < -0.3 ? 1.1 : 1);
    if (hasSt(u, 'guard')) { u.p.kept = Math.min(u.mhp * 0.3, (u.p.kept || 0) + v * 0.66); if (S.tick - (u.p.cl || 0) > 5) { u.p.cl = S.tick; fx(S, 'clang', { x: u.x, y: u.y, a: atan2(dy, dx) }); } }
    return v;
  },
});
PR.spear = {
  hit(S, p, t) { const u = byId(S, p.src); const sk = SK(u, 1); hurt(S, u, t, power(u, sk, 'd', p.lv) * (H(t) ? 1 : 0.7), 0, { skill: 1 }); if (H(t)) { cc(S, u, t, 'stun', val(sk, 's', p.lv)); p.end = 1; fx(S, 'spearhit', { x: t.x, y: t.y }); zone(S, u, { h: 'spearup', x: t.x, y: t.y, r: 0.4, secs: 4, f: atan2(p.dy, p.dx) }); } },
  stop(S, p) { const u = byId(S, p.src); if (u) { fx(S, 'spearhit', { x: p.x, y: p.y }); zone(S, u, { h: 'spearup', x: p.x, y: p.y, r: 0.4, secs: 4, f: atan2(p.dy, p.dx) }); } },
};
ZN.spearup = { tick() {} };
TM.tospear = () => {};
TM.tospearEnd = (S, u, d) => { fx(S, 'land', { x: u.x, y: u.y, r: 1.8 }); u.ac = 0; for (const e of around(S, u, u.x, u.y, 1.8)) { hurt(S, u, e, power(u, SK(u, 1), 'd', d.lv) * 0.5, 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1, 0.3); } };
TM.bash = (S, u, a) => {
  if (u.dead) return;
  const v = power(u, SK(u, 2), 'd', a.lv) + (u.p.kept || 0) * 0.5;
  u.p.kept = 0; drop(u, 'guard');
  fx(S, 'bash', { x: u.x, y: u.y, a: u.f, r: 3 });
  for (const e of fan(S, u, 3, 1.05, cos(u.f), sin(u.f))) { hurt(S, u, e, v, 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1.5, 0.45); }
};
TM.chariot = (S, u, d) => {
  for (const e of around(S, u, u.x + cos(u.f) * 0.8, u.y + sin(u.f) * 0.8, 1.35)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 3), 'd', d.lv), 0, { skill: 1, aoe: 1 });
    cc(S, u, e, 'air', val(SK(u, 3), 's', d.lv));
    fx(S, 'trample', { x: e.x, y: e.y });
  }
};
TM.chariotEnd = (S, u) => { drop(u, 'chariot'); fx(S, 'chariotend', { x: u.x, y: u.y }); };

// ===== 15 · Euan, the Illusionist =====
hero(15, {
  key: 'euan', name: 'Euan', title: 'the Illusionist', role: 'Marksman', kind: 'Ranged', weapon: 'Razor cards', hard: 3, bars: [8, 3, 6, 6],
  base: { hp: 2160, mp: 440, ad: 115, ar: 17, mr: 15, as: 0.9, ms: 4.45, hpr: 7, mpr: 4.5, range: 5.4 },
  grow: { hp: 131, mp: 58, ad: 9.2, ar: 3.1, mr: 2, as: 2.6, hpr: 0.6, mpr: 0.4 },
  shot: 16, wind: 0.3,
  build: ['boots_as', 'storm', 'cuts', 'grin', 'splitter', 'drink'], spell: 0,
  skills: [
    { key: 'p', name: 'Four Suits', text: 'His cards come in order. Spade: 35% more damage. Heart: heals him {h}. Club: cuts everyone beside the target too. Diamond: 6 gold and a 25% slow.', n: { h: '20 + 5 a level + 12% attack' } },
    { key: 'deck', name: 'Cut the Deck', text: 'Throw five cards in a fan, {d} damage each. More than one can cut the same enemy, the later ones for half.', cast: 'dir', range: 6.6, ind: ['cone', 0.36], cd: [8.5, -0.5], mp: [55, 5], wind: 0.18, walk: 1, n: { d: [130, 31] }, r: { d: { ad: 0.48 } },
      fire(S, u, lv, c) { const a = atan2(c.dy, c.dx), g = S.next; for (let i = -2; i <= 2; i++) shoot(S, u, { h: 'card', dx: cos(a + i * 0.15), dy: sin(a + i * 0.15), sp: 18, r: 0.34, left: 6.6, lv, pierce: 1, z: 1, n: i + 2, v: g }); } },
    { key: 'double', name: 'Double Trouble', text: 'Swap places with a mirror: he slips away unseen for 1 s while a double stands there {s} s, throwing cards for 45% damage.', cast: 'dir', range: 4.2, ind: ['line', 0.5], cd: [15, -0.9], mp: [65, 5], wind: 0, moves: 1, quiet: 1, n: { s: [3.5, 0.3] },
      fire(S, u, lv, c) { fx(S, 'mirror', { x: u.x, y: u.y }); pet(S, u, { n: 'double', x: u.x, y: u.y, hp: u.mhp * 0.35, ar: 20, mr: 20, ms: 0, range: u.s.range + 0.4, r: 0.5, ad: 1, rate: 1.1, secs: val(this, 's', lv), lv }); dash(S, u, c.dx, c.dy, 4.2, 15, { h: 'glide', lv, over: 1 }); add(S, u, u, 'camo', 1); add(S, u, u, 'ms', 1.6, 20); u.cast = null; } },
    { key: 'trick', name: 'Final Trick', text: 'A great card falls over a spot. Whoever it covers is gone for 1 s, then dealt back out for {d} damage plus {m}% of missing HP, and silenced for 1 s.', cast: 'point', range: 7.5, ind: ['circle', 2.3], cd: [42, 36, 30], mp: [100, 10], wind: 0.3, n: { d: [290, 125], m: [10, 3] }, r: { d: { ad: 0.8 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2.3, secs: 0.6, lv }); fx(S, 'bigcard', { x: c.ax, y: c.ay, r: 2.3, T: sec(0.6) }); later(S, u, 0.6, 'cover', { x: c.ax, y: c.ay, lv }); } },
  ],
  basic(S, u, t, o) {
    const n = (u.p.suit || 0) % 4;
    u.p.suit = n + 1;
    if (n === 0) o.mul += 0.35;
    else if (n === 1) heal(S, u, 20 + 5 * u.lv + 0.12 * u.s.ad);
    else if (n === 2) { for (const e of around(S, u, t.x, t.y, 2).filter((e) => e.id !== t.id).slice(0, 4)) hurt(S, u, e, u.s.ad * 0.5, 0, { proc: 1 }); }
    else { u.gold += 6; u.made += 6; cc(S, u, t, 'slow', 1, 0.25); }
    fx(S, 'suit', { x: t.x, y: t.y, n });
  },
});
PR.card = { hit(S, p, t) { const u = byId(S, p.src); const c = hasSt(t, 'cardcut'); const again = c && c.v === p.v; hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv) * (again ? 0.5 : 1), 0, { skill: 1, aoe: 1 }); if (!again) { drop(t, 'cardcut'); add(S, u, t, 'cardcut', 0.6, p.v); } fx(S, 'cardhit', { x: t.x, y: t.y }); } };
PR.dcard = { hit(S, p, t) { const u = byId(S, p.src); if (u) hurt(S, u, t, u.s.ad * 0.45, 0, { skill: 1, proc: 1 }); S.ev.push({ k: 'hit', u: t.id, by: p.src, x: t.x, y: t.y, p: 1 }); } };
TM.pet_double = (S, p, u) => { chase(S, p, around(S, p, p.x, p.y, p.s.range).filter((e) => seen(e, p.t) && !(e.k === K.MON && !e.tgt)).sort((a, b) => H(b) - H(a))[0] || p, (e) => { if (e !== p) shoot(S, u, { h: 'dcard', x: p.x, y: p.y, tg: e.id, sp: 16, r: 0.2, z: 1 }); }); };
TM.cover = (S, u, a) => {
  const got = [];
  for (const e of around(S, u, a.x, a.y, 2.3)) { if (big(e)) { hurt(S, u, e, power(u, SK(u, 3), 'd', a.lv), 0, { skill: 1, aoe: 1 }); continue; } cc(S, u, e, 'stun', 1.05); add(S, u, e, 'ut', 1); add(S, u, e, 'gone', 1); got.push(e.id); }
  fx(S, 'cover', { x: a.x, y: a.y, r: 2.3 });
  later(S, u, 1.05, 'dealt', { x: a.x, y: a.y, lv: a.lv, got });
};
TM.dealt = (S, u, a) => {
  const sk = SK(u, 3);
  fx(S, 'dealt', { x: a.x, y: a.y, r: 2.3 });
  for (const id of a.got) { const e = byId(S, id); if (!alive(e)) continue; hurt(S, u, e, power(u, sk, 'd', a.lv) + (H(e) ? ((e.mhp - e.hp) * val(sk, 'm', a.lv)) / 100 : 0), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'sil', 1); }
};

// ===== 16 · Rime, the Whiteout =====
hero(16, {
  key: 'rime', name: 'Rime', title: 'the Whiteout', role: 'Mage', kind: 'Ranged', weapon: 'Staff of old ice', hard: 2, bars: [7, 4, 9, 3],
  base: { hp: 2220, mp: 520, ad: 106, ar: 16, mr: 17, as: 0.82, ms: 4.3, hpr: 7, mpr: 6.5, range: 5 },
  grow: { hp: 137, mp: 88, ad: 5.6, ar: 3, mr: 2.3, as: 1.2, hpr: 0.6, mpr: 0.8 },
  shot: 13, wind: 0.34, magic: 1, apb: 0.45,
  build: ['boots_mp', 'chime', 'thunder', 'lantern', 'needle', 'stillwater'], spell: 0,
  skills: [
    { key: 'p', name: 'Cold Snap', text: 'Hits leave frost, up to 4 deep. At 4 they freeze solid for {s} s and take {d} damage. The same enemy can’t freeze again for 5 s.', n: { s: 0.8, d: '50 + 13 a level + 25% magic power' } },
    { key: 'spikes', name: 'Ice Spikes', text: 'Ice breaks out of the ground in a line: {d} damage, a 30% slow and two layers of frost.', cast: 'dir', range: 7.6, ind: ['line', 0.9], cd: [7.5, -0.4], mp: [60, 7], wind: 0.24, n: { d: [230, 54] }, r: { d: { ap: 0.7 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'spikes', dx: c.dx, dy: c.dy, sp: 17, r: 0.9, left: 7.6, lv, pierce: 99, big: 1 }); } },
    { key: 'ring', name: 'Frost Ring', text: 'A ring of ice closes on a spot: {d} damage and nobody inside can walk for {s} s.', cast: 'point', range: 6.8, ind: ['circle', 2.1], cd: [11.5, -0.6], mp: [75, 7], wind: 0.22, n: { d: [180, 44], s: [0.95, 0.06] }, r: { d: { ap: 0.55 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 2.1, secs: 0.55, lv }); fx(S, 'ringstart', { x: c.ax, y: c.ay, r: 2.1 }); later(S, u, 0.55, 'ring', { x: c.ax, y: c.ay, lv }); } },
    { key: 'white', name: 'Whiteout', text: 'A snowstorm settles on a wide spot for 4 s: {d} damage each half second, a slow that grows to 60%, frost on every hit, and nobody inside sees far.', cast: 'point', range: 6.5, ind: ['circle', 3.8], cd: [46, 40, 34], mp: [130, 15], wind: 0.45, n: { d: [85, 38] }, r: { d: { ap: 0.24 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'white', x: c.ax, y: c.ay, r: 3.8, secs: 4, every: 0.5, lv }); } },
  ],
  basic(S, u, t) { if (!B(t)) frost(S, u, t, 1); },
});
function frost(S, u, t, k) {
  if (!alive(t) || hasSt(t, 'thaw')) return;
  const h = hasSt(t, 'frost');
  const n = (h ? h.v : 0) + k;
  if (n >= 4) { drop(t, 'frost'); add(S, u, t, 'thaw', 5); if (cc(S, u, t, 'stun', 0.8)) add(S, u, t, 'iced', 0.8); fx(S, 'freeze', { x: t.x, y: t.y }); hurt(S, u, t, 50 + 13 * u.lv + 0.25 * u.s.ap, 1, { skill: 1, proc: 1 }); } else add(S, u, t, 'frost', 5, n);
}
PR.spikes = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, t, 'slow', 1.2, 0.3); frost(S, u, t, 2); fx(S, 'spikehit', { x: t.x, y: t.y }); } };
TM.ring = (S, u, a) => { const sk = SK(u, 2); fx(S, 'ringclose', { x: a.x, y: a.y, r: 2.1 }); for (const e of around(S, u, a.x, a.y, 2.1)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 1, { skill: 1, aoe: 1 }); if (cc(S, u, e, 'root', val(sk, 's', a.lv))) add(S, u, e, 'iceboots', val(sk, 's', a.lv)); frost(S, u, e, 1); } };
ZN.white = { tick(S, z) { const u = src(S, z); if (!u) return; z.n++; for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 3), 'd', z.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 0.7, Math.min(0.6, 0.25 + z.n * 0.05)); cc(S, u, e, 'blind', 0.7); if (z.n % 2) frost(S, u, e, 1); } } };

// ===== 17 · Tether, the Climber =====
hero(17, {
  key: 'tether', name: 'Tether', title: 'the Climber', role: 'Assassin', kind: 'Melee', weapon: 'Climbing picks on a line', hard: 3, bars: [8, 4, 6, 9],
  base: { hp: 2260, mp: 420, ad: 121, ar: 20, mr: 15, as: 0.9, ms: 4.6, hpr: 8, mpr: 4, range: 1.8 },
  grow: { hp: 145, mp: 48, ad: 9.8, ar: 3.3, mr: 2, as: 2, hpr: 0.7, mpr: 0.4 },
  wind: 0.3,
  build: ['boots_cd', 'shears', 'sundown', 'oath', 'splitter', 'drink'], spell: 6,
  skills: [
    { key: 'p', name: 'Eight Eyes', text: 'He sees a hero he has hit for 3 s, wherever they go, and deals up to {m}% more the less HP they have. His second pick also cuts one enemy beside the target for half.', n: { m: 24 } },
    { key: 'line', name: 'Line Shot', text: 'Shoot a line for {d} damage and a 35% slow. If it sticks, use it again within 3 s to haul himself in, picks first, for {b} more.', cast: 'dir', range: 7.6, ind: ['line', 0.4], cd: [10.5, -0.6], mp: [50, 5], wind: 0.18, n: { d: [160, 40], b: [130, 34] }, r: { d: { ad: 0.6 }, b: { ad: 0.6 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'line', dx: c.dx, dy: c.dy, sp: 20, r: 0.4, left: 7.6, lv, z: 1 }); u.p.on = 0; },
      re(S, u, lv) {
        const t = byId(S, u.p.on);
        if (!canHit(t) || u.m.root || u.m.ground) return false;
        const d = dist(t, u) || 0.1;
        u.rc[0] = 0;
        dash(S, u, (t.x - u.x) / d, (t.y - u.y) / d, Math.max(0.1, d - 0.9), 20, { h: 'haul', lv, over: 1, n: t.id });
        return true;
      } },
    { key: 'zip', name: 'Zip Line', text: 'Fire a line at a spot, fly along it, over walls, and land picks first: {d} damage to everyone there. His next blow within 3 s comes at once and deals {d} more.', cast: 'point', range: 6.5, ind: ['circle', 0.7], cd: [14, -0.9], mp: [55, 5], wind: 0.08, moves: 1, n: { d: [125, 36] }, r: { d: { ad: 0.45 } },
      fire(S, u, lv, c) { fx(S, 'zipline', { x: u.x, y: u.y, x2: c.ax, y2: c.ay }); dash(S, u, c.dx, c.dy, Math.max(0.4, c.l), 17, { h: 'zip', lv, over: 1, hop: 2.4 }); add(S, u, u, 'zipped', 3.5, power(u, this, 'd', lv)); u.cast = null; } },
    { key: 'cocoon', name: 'Cocoon', text: 'Wrap a hero from head to foot: {d} damage and a stun of {s} s. When it tears, it takes {m}% of their missing HP with it.', cast: 'unit', range: 3.6, heroes: 1, cd: [44, 38, 32], mp: [95, 10], wind: 0.16, n: { d: [220, 100], s: [1.1, 0.2], m: [14, 4] }, r: { d: { ad: 0.8 } },
      fire(S, u, lv, c) { const t = c.tgt; if (!canHit(t)) return; const s = val(this, 's', lv); fx(S, 'wrap', { x: t.x, y: t.y }); hurt(S, u, t, power(u, this, 'd', lv), 0, { skill: 1 }); if (cc(S, u, t, 'stun', s)) add(S, u, t, 'cocoon', s); later(S, u, s, 'tear', { id: t.id, lv }); } },
  ],
  basic(S, u, t, o, splash) {
    if (B(t) || splash) return;
    const by = around(S, u, t.x, t.y, 2).find((e) => e.id !== t.id && !B(e) && seen(e, u.t));
    if (by) { hurt(S, u, by, u.s.ad * 0.5, 0, { proc: 1 }); fx(S, 'cut', { x: by.x, y: by.y, a: u.f }); }
    if (H(t)) add(S, u, t, 'reveal', 3);
    o.mul *= 1 + 0.24 * (1 - t.hp / t.mhp);
    const z = hasSt(u, 'zipped');
    if (z) { drop(u, 'zipped'); o.x += z.v; fx(S, 'cut', { x: t.x, y: t.y, a: u.f }); }
  },
});
PR.line = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 0, { skill: 1 }); cc(S, u, t, 'slow', 1.5, 0.35); fx(S, 'linehit', { x: t.x, y: t.y }); if (alive(t)) { u.p.on = t.id; u.rc[0] = sec(3); add(S, u, t, 'lined', 3); if (H(t)) add(S, u, t, 'reveal', 3); } } };
TM.haul = (S, u, d) => { const t = byId(S, d.n); if (!canHit(t)) return; const l = dist(t, u) || 1; if (l > 1) { const sp = len(d.vx, d.vy); d.vx = ((t.x - u.x) / l) * sp; d.vy = ((t.y - u.y) / l) * sp; u.f = atan2(d.vy, d.vx); } };
TM.haulEnd = (S, u, d) => { const t = byId(S, d.n); u.ac = 0; if (!canHit(t) || dist(t, u) > 2.6) return; drop(t, 'lined'); hurt(S, u, t, power(u, SK(u, 1), 'b', d.lv), 0, { skill: 1 }); cc(S, u, t, 'stun', 0.35); fx(S, 'pickhit', { x: t.x, y: t.y, a: u.f }); };
TM.zip = () => {};
TM.zipEnd = (S, u, d) => { u.ac = 0; for (const e of around(S, u, u.x, u.y, 1.8)) { hurt(S, u, e, power(u, SK(u, 2), 'd', d.lv), 0, { skill: 1, aoe: 1 }); fx(S, 'cut', { x: e.x, y: e.y, a: u.f }); } };
TM.tear = (S, u, a) => { const t = byId(S, a.id); if (!canHit(t)) return; drop(t, 'cocoon'); fx(S, 'tear', { x: t.x, y: t.y }); hurt(S, u, t, ((t.mhp - t.hp) * val(SK(u, 3), 'm', a.lv)) / 100, 0, { skill: 1 }); };

// ===== 18 · Seedea, the Tidekeeper =====
hero(18, {
  key: 'seedea', name: 'Seedea', title: 'the Tidekeeper', role: 'Mage', kind: 'Ranged', weapon: 'Coral harpoon and conch', hard: 2, bars: [7, 5, 8, 5],
  base: { hp: 2260, mp: 530, ad: 106, ar: 16, mr: 17, as: 0.83, ms: 4.35, hpr: 7, mpr: 7, range: 5 },
  grow: { hp: 140, mp: 90, ad: 5.6, ar: 3, mr: 2.4, as: 1.2, hpr: 0.7, mpr: 0.8 },
  shot: 13, wind: 0.34, magic: 1, apb: 0.45,
  build: ['boots_mp', 'thunder', 'stillwater', 'lantern', 'needle', 'ladle'], spell: 0,
  skills: [
    { key: 'p', name: 'Tide Pools', text: 'Her skills leave shallow pools for 5 s. In one she runs 20% faster and heals {h} a second; enemies in one are slowed by 20%.', n: { h: '14 + 4 a level + 8% magic power' } },
    { key: 'blow', name: 'Blowhole', text: 'The ground rumbles, then a spout breaks through: {d} damage and everyone on it goes up for {s} s.', cast: 'point', range: 7.2, ind: ['circle', 1.8], cd: [9.5, -0.5], mp: [65, 7], wind: 0.22, n: { d: [230, 54], s: [0.7, 0.04] }, r: { d: { ap: 0.68 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'mark', x: c.ax, y: c.ay, r: 1.8, secs: 0.6, lv }); fx(S, 'rumble', { x: c.ax, y: c.ay, r: 1.8 }); later(S, u, 0.6, 'spout', { x: c.ax, y: c.ay, lv }); } },
    { key: 'lift', name: 'Bubble Lift', text: 'Ride a bubble {r} steps, over walls. It’s a shield of {v} for 3 s; when it goes, it bursts for {d} damage and a 35% slow.', cast: 'dir', range: 4.6, ind: ['line', 0.6], cd: [14, -0.8], mp: [65, 6], wind: 0.05, moves: 1, n: { r: 4.6, v: [200, 60], d: [170, 42] }, r: { v: { ap: 0.5 }, d: { ap: 0.5 } },
      fire(S, u, lv, c) { shield(S, u, u, power(u, this, 'v', lv), 3, 'bubble'); add(S, u, u, 'bubble', 3); dash(S, u, c.dx, c.dy, 4.6, 9, { h: 'lift', lv, over: 1, hop: 1.6 }); pool(S, u, u.x, u.y); later(S, u, 3, 'bubblepop', { lv }); u.cast = null; } },
    { key: 'tidecall', name: 'Tidecaller', text: 'She blows the conch and three waves roll out, one after another: {d} damage each, a 45% slow, and the last one stuns for {s} s.', cast: 'dir', range: 12, ind: ['line', 2.4], cd: [46, 40, 34], mp: [130, 15], wind: 0.55, n: { d: [170, 75], s: [0.9, 0.15] }, r: { d: { ap: 0.42 } },
      fire(S, u, lv, c) { for (let i = 0; i < 3; i++) shoot(S, u, { h: 'wave3', x: u.x - c.dx, y: u.y - c.dy, dx: c.dx, dy: c.dy, sp: 11, r: 2.4, left: 13, lv, pierce: 99, big: 1, dl: 1 + i * 11, n: i }); } },
  ],
  tick(S, u) { if (S.tick % 15) return; for (const z of S.zn) if (z.h === 'pools' && z.src === u.id && dist(z, u) < z.r) { add(S, u, u, 'ms2', 0.7, 20); heal(S, u, (14 + 4 * u.lv + 0.08 * u.s.ap) * 0.5, true); break; } },
});
const pool = (S, u, x, y) => { const m = S.zn.filter((z) => z.h === 'pools' && z.src === u.id); if (m.length >= 4) m[0].on = 0; zone(S, u, { h: 'pools', x, y, r: 1.7, secs: 5, every: 0.4 }); };
ZN.pools = { tick(S, z) { const u = src(S, z); if (u) for (const e of around(S, u, z.x, z.y, z.r)) cc(S, u, e, 'slow', 0.5, 0.2); } };
TM.spout = (S, u, a) => { const sk = SK(u, 1); fx(S, 'spout', { x: a.x, y: a.y, r: 1.8 }); for (const e of around(S, u, a.x, a.y, 1.8)) { hurt(S, u, e, power(u, sk, 'd', a.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'air', val(sk, 's', a.lv)); } pool(S, u, a.x, a.y); };
TM.lift = () => {};
TM.bubblepop = (S, u, a) => { if (u.dead) return; drop(u, 'bubble'); fx(S, 'bubblepop', { x: u.x, y: u.y, r: 2.3 }); for (const e of around(S, u, u.x, u.y, 2.3)) { hurt(S, u, e, power(u, SK(u, 2), 'd', a.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 1.2, 0.35); } pool(S, u, u.x, u.y); };
PR.wave3 = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 3), 'd', p.lv), 1, { skill: 1, aoe: 1 }); cc(S, u, t, 'slow', 1.2, 0.45); if (p.n === 2) cc(S, u, t, 'stun', val(SK(u, 3), 's', p.lv)); fx(S, 'wavehit', { x: t.x, y: t.y }); }, stop(S, p) { if (p.n === 2) { const u = byId(S, p.src); if (u) pool(S, u, p.x, p.y); } } };

// ===== 19 · Cassio, the Road King =====
hero(19, {
  key: 'cassio', name: 'Cassio', title: 'the Road King', role: 'Fighter', kind: 'Melee', weapon: 'Drive chain', hard: 1, bars: [7, 7, 5, 6],
  base: { hp: 2540, mp: 400, ad: 122, ar: 23, mr: 16, as: 0.82, ms: 4.45, hpr: 10, mpr: 4, range: 2.4 },
  grow: { hp: 170, mp: 48, ad: 9.5, ar: 3.7, mr: 2.4, as: 1.5, hpr: 0.9, mpr: 0.4 },
  wind: 0.4,
  build: ['boots_ar', 'drum', 'drink', 'leash', 'dawn', 'sundown'], spell: 4,
  skills: [
    { key: 'p', name: 'Open Road', text: 'The longer he keeps moving the faster he goes, up to 22%. At full speed his next blow hits like a crash: {d} more damage and a 35% slow.', n: { d: '45 + 13 a level + 40% attack' } },
    { key: 'chain', name: 'Chain Swing', text: 'Whip the chain all the way round, twice. {d} damage each time; the far end hits 40% harder and heals him for 3% of max HP.', cast: 'self', cd: [8.5, -0.5], mp: [50, 5], wind: 0.24, walk: 1, tail: 0.4, ind: ['self', 3.3], n: { d: [120, 30] }, r: { d: { ad: 0.48 } },
      fire(S, u, lv) { whirl(S, u, { lv }); later(S, u, 0.36, 'whirl', { lv }); } },
    { key: 'rev', name: 'Rev', text: 'Boots smoking, he charges ahead. The first hero takes {d} damage and is stunned for {s} s. He keeps 30% speed for 2 s.', cast: 'dir', range: 5.6, ind: ['line', 0.8], cd: [12, -0.8], mp: [55, 5], wind: 0.16, moves: 1, n: { d: [185, 46], s: [0.7, 0.05] }, r: { d: { ad: 0.7 } },
      fire(S, u, lv, c) { fx(S, 'burnout', { x: u.x, y: u.y, a: u.f }); dash(S, u, c.dx, c.dy, 5.6, 14, { h: 'rev', lv }); add(S, u, u, 'ms', 2.4, 30); u.p.go = 100; u.cast = null; } },
    { key: 'king', name: 'Road King', text: 'On the bike for {s} s: 45% faster, a shield of {v} and nothing slows him. Running someone down deals {d} damage. Use it again, or let it end, to send the bike crashing on ahead for {b} damage and a 1 s stun.', cast: 'dir', range: 6, ind: ['line', 1], cd: [50, 44, 38], mp: [100, 10], wind: 0.35, tail: 0.1, solid: 1, hold: 1, n: { s: [4, 0.5], v: [280, 170], d: [130, 55], b: [260, 120] }, r: { d: { ad: 0.4 }, b: { ad: 0.8 }, v: { hp: 0.06 } },
      fire(S, u, lv) { const s = val(this, 's', lv); add(S, u, u, 'bike', s, lv); add(S, u, u, 'ms', s, 45); drop(u, 'slow'); shield(S, u, u, power(u, this, 'v', lv), s, 'bike'); u.rc[2] = sec(s); u.p.run = {}; fx(S, 'bikeon', { x: u.x, y: u.y }); },
      re(S, u, lv, c) { u.f = atan2(c.dy, c.dx); crash(S, u, lv); return true; },
      lapse(S, u) { if (hasSt(u, 'bike') || !u.dead) crash(S, u, u.sk[2]); } },
  ],
  init(S, u) { u.p.go = 0; u.p.run = {}; },
  tick(S, u) {
    if (u.mv || u.dash) u.p.go = Math.min(100, (u.p.go || 0) + 1.1); else u.p.go = Math.max(0, (u.p.go || 0) - 2.5);
    if (S.tick % 6 === 0 && u.p.go > 8) add(S, u, u, 'ms2', 0.3, Math.round(u.p.go * 0.22));
    const b = hasSt(u, 'bike');
    if (!b) return;
    if (u.m.slow) drop(u, 'slow');
    for (const e of around(S, u, u.x, u.y, 1.15)) if (!((u.p.run ||= {})[e.id] > S.tick)) { u.p.run[e.id] = S.tick + sec(0.9); hurt(S, u, e, power(u, SK(u, 3), 'd', b.v), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'slow', 0.8, 0.3); fx(S, 'runover', { x: e.x, y: e.y }); }
  },
  attack(S, u, t) { S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y }); strike(S, u, t); },
  basic(S, u, t, o, splash) { if (!splash && (u.p.go || 0) >= 96) { u.p.go = 0; o.x += 45 + 13 * u.lv + 0.4 * u.s.ad; cc(S, u, t, 'slow', 1.2, 0.35); fx(S, 'crashhit', { x: t.x, y: t.y }); } },
});
const whirl = (S, u, a) => {
  if (u.dead) return;
  const sk = SK(u, 1);
  let far = 0;
  fx(S, 'whirl', { x: u.x, y: u.y, r: 3.3, u: u.id });
  for (const e of around(S, u, u.x, u.y, 3.3)) { const out = dist(e, u) > 1.9; if (out) far = 1; hurt(S, u, e, power(u, sk, 'd', a.lv) * (out ? 1.4 : 1), 0, { skill: 1, aoe: 1 }); }
  if (far) heal(S, u, u.mhp * 0.03);
};
TM.whirl = whirl;
TM.rev = (S, u, d) => {
  for (const e of around(S, u, u.x + cos(u.f) * 0.5, u.y + sin(u.f) * 0.5, 0.85)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 2), 'd', d.lv) * (H(e) ? 1 : 0.7), 0, { skill: 1, aoe: 1 });
    fx(S, 'crashhit', { x: e.x, y: e.y });
    if (H(e)) { cc(S, u, e, 'stun', val(SK(u, 2), 's', d.lv)); u.dash = null; u.ac = 0; return; }
  }
};
function crash(S, u, lv) {
  u.rc[2] = 0;
  u.cd[2] = u.cdm[2] = Math.round(sec([50, 44, 38][lv - 1]) * (1 - u.s.cdr / 100));
  if (!hasSt(u, 'bike')) return;
  drop(u, 'bike'); drop(u, 'ms');
  if (u.dead) return;
  shoot(S, u, { h: 'bike', dx: cos(u.f), dy: sin(u.f), sp: 15, r: 0.9, left: 6, lv, big: 1 });
  dash(S, u, -cos(u.f), -sin(u.f), 0.8, 6, { h: 'glide' });
  u.f = atan2(-u.dash.vy, -u.dash.vx);
}
const bikeBoom = (S, p) => { const u = byId(S, p.src); if (!u) return; fx(S, 'bikeboom', { x: p.x, y: p.y, r: 2.2 }); for (const e of around(S, u, p.x, p.y, 2.2)) { hurt(S, u, e, power(u, SK(u, 3), 'b', p.lv), 0, { skill: 1, aoe: 1 }); cc(S, u, e, 'stun', 1); } };
PR.bike = { only: (S, p, e) => H(e), hit(S, p) { p.end = 1; bikeBoom(S, p); }, stop: bikeBoom };

// ===== 20 · Dextar, the Duelist =====
hero(20, {
  key: 'dextar', name: 'Dextar', title: 'the Duelist', role: 'Assassin', kind: 'Melee', weapon: 'Rapier and a marked knife', hard: 3, bars: [9, 4, 5, 8],
  base: { hp: 2270, mp: 410, ad: 122, ar: 20, mr: 15, as: 0.96, ms: 4.6, hpr: 8, mpr: 4, range: 2 },
  grow: { hp: 146, mp: 46, ad: 9.9, ar: 3.3, mr: 2, as: 2.4, hpr: 0.7, mpr: 0.4 },
  wind: 0.26,
  build: ['boots_cd', 'drum', 'sundown', 'kingbreaker', 'splitter', 'drink'], spell: 6,
  skills: [
    { key: 'p', name: 'En Garde', text: 'Each hit in a row on the same hero deals {m}% more, up to 5 hits. At 5 he turns their next blow aside.', n: { m: 6 } },
    { key: 'blade', name: 'Marked Blade', text: 'Throw the knife for {d} damage. It stays in a hero for 3 s; use it again to appear behind them, take it back for {b} damage and stun for 0.6 s.', cast: 'dir', range: 7.4, ind: ['line', 0.4], cd: [12, -0.7], mp: [50, 5], wind: 0.16, walk: 1, n: { d: [150, 38], b: [140, 36] }, r: { d: { ad: 0.55 }, b: { ad: 0.6 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'blade', dx: c.dx, dy: c.dy, sp: 19, r: 0.4, left: 7.4, lv, z: 1 }); u.p.mk = 0; },
      re(S, u, lv) {
        const t = byId(S, u.p.mk);
        if (!canHit(t) || !hasSt(t, 'marked') || u.m.root || u.m.ground) return false;
        u.rc[0] = 0; drop(t, 'marked');
        fx(S, 'redstep', { x: u.x, y: u.y });
        blink(S, u, t.x - cos(t.f) * 1.2, t.y - sin(t.f) * 1.2);
        u.f = atan2(t.y - u.y, t.x - u.x); u.ac = 0;
        hurt(S, u, t, power(u, SK(u, 1), 'b', lv), 0, { skill: 1 });
        cc(S, u, t, 'stun', 0.6);
        fx(S, 'redcut', { x: t.x, y: t.y, a: u.f });
        return true;
      } },
    { key: 'red', name: 'Red Line', text: 'Lunge through everyone in a line for {d} damage. Hit a hero and he can lunge once more within 3 s.', cast: 'dir', range: 4.4, ind: ['line', 0.6], cd: [11, -0.7], mp: [50, 5], wind: 0.06, moves: 1, n: { d: [165, 42] }, r: { d: { ad: 0.65 } },
      fire(S, u, lv, c) { dash(S, u, c.dx, c.dy, 4.4, 22, { h: 'red', lv, over: 1 }); u.cast = null; },
      re(S, u, lv, c) { if (u.m.root || u.m.ground) return false; u.rc[1] = 0; dash(S, u, c.dx, c.dy, 4.4, 22, { h: 'red', lv, over: 1, n: 1 }); return true; } },
    { key: 'last', name: 'The Last Word', text: 'Five thrusts faster than the eye, {d} damage each, while blows slide off him (60% less damage). The fifth takes {m}% of missing HP. If they fall, it’s ready again in 5 s.', cast: 'unit', range: 2.8, heroes: 1, cd: [42, 36, 30], mp: [95, 10], wind: 0.12, solid: 1, tail: 0.95, n: { d: [70, 32], m: [16, 4] }, r: { d: { ad: 0.32 } },
      fire(S, u, lv, c) { const t = c.tgt; if (!canHit(t)) return; add(S, u, u, 'dr', 1.05, 0.6); add(S, u, u, 'lastword', 1.05); add(S, u, u, 'free', 1.05); cc(S, u, t, 'slow', 1.1, 0.6); for (let i = 0; i < 5; i++) later(S, u, 0.1 + i * 0.19, 'thrust', { id: t.id, i, lv }); } },
  ],
  taken(S, u, by, a, type, f) {
    if (f && f.basic && by && H(by)) { const g = hasSt(u, 'parry'); if (g) { drop(u, 'parry'); u.p.n = 0; fx(S, 'parry', { x: u.x, y: u.y, a: atan2(by.y - u.y, by.x - u.x) }); u.ac = 0; return 0; } }
    return null;
  },
  basic(S, u, t, o) {
    if (!H(t)) return;
    if (u.p.on !== t.id || S.tick - (u.p.at || 0) > sec(5)) u.p.n = 0;
    u.p.on = t.id; u.p.at = S.tick;
    o.mul += 0.06 * (u.p.n || 0);
    u.p.n = Math.min(5, (u.p.n || 0) + 1);
    if (u.p.n >= 5 && !hasSt(u, 'parry')) add(S, u, u, 'parry', 5);
  },
});
PR.blade = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 0, { skill: 1 }); fx(S, 'bladehit', { x: t.x, y: t.y }); if (alive(t) && !B(t)) { add(S, u, t, 'marked', 3); u.p.mk = t.id; u.rc[0] = sec(3); } } };
TM.red = (S, u, d) => {
  for (const e of around(S, u, u.x, u.y, 0.75)) {
    if (d.hits.includes(e.id)) continue;
    d.hits.push(e.id);
    hurt(S, u, e, power(u, SK(u, 2), 'd', d.lv), 0, { skill: 1, aoe: 1 });
    fx(S, 'redcut', { x: e.x, y: e.y, a: u.f });
    if (H(e) && !d.n) u.rc[1] = sec(3);
  }
};
TM.redEnd = (S, u) => { u.ac = 0; };
TM.thrust = (S, u, a) => {
  const t = byId(S, a.id);
  if (u.dead || !canHit(t) || dist(t, u) > 4.6) return;
  const sk = SK(u, 3);
  const d = dist(t, u);
  u.f = atan2(t.y - u.y, t.x - u.x);
  if (d > 1.6) shove(u, t.x - u.x, t.y - u.y, Math.min(1.2, d - 1.4));
  fx(S, 'thrust', { x: t.x, y: t.y, a: u.f, n: a.i });
  hurt(S, u, t, power(u, sk, 'd', a.lv) + (a.i === 4 ? ((t.mhp - t.hp) * val(sk, 'm', a.lv)) / 100 : 0), 0, { skill: 1 });
  if (t.dead || t.hp <= 0) u.cd[2] = Math.min(u.cd[2], sec(5));
};

// ===== 21 · VI, the Gem Queen =====
hero(21, {
  key: 'vi', name: 'VI', title: 'the Gem Queen', role: 'Mage', kind: 'Ranged', weapon: 'Six amethysts', hard: 3, bars: [10, 3, 7, 4],
  base: { hp: 2150, mp: 540, ad: 105, ar: 15, mr: 17, as: 0.86, ms: 4.35, hpr: 6, mpr: 7, range: 5.2 },
  grow: { hp: 130, mp: 92, ad: 5.5, ar: 2.9, mr: 2.3, as: 1.3, hpr: 0.6, mpr: 0.8 },
  shot: 15, wind: 0.32, magic: 1, apb: 0.45,
  build: ['boots_mp', 'thunder', 'lantern', 'needle', 'cinder', 'ladle'], spell: 0,
  skills: [
    { key: 'p', name: 'Facets', text: 'Each skill that hits a hero wakes a gem, up to 6. Her next basic hit on a hero sends every waking gem after it, {d} damage each.', n: { d: '16 + 4 a level + 11% magic power' } },
    { key: 'lance', name: 'Amethyst Lance', text: 'A lance of gem for {d} damage to everyone in line. It shatters at the far end for 50% more.', cast: 'dir', range: 8.4, ind: ['line', 0.55], cd: [7, -0.4], mp: [60, 7], wind: 0.26, n: { d: [215, 52] }, r: { d: { ap: 0.68 } },
      fire(S, u, lv, c) { shoot(S, u, { h: 'lance', dx: c.dx, dy: c.dy, sp: 22, r: 0.55, left: 8.4, lv, pierce: 99, big: 1 }); } },
    { key: 'vortex', name: 'Mind Vortex', text: 'Bend a spot inward for 1.4 s: it drags everyone in and deals {d} damage four times, then silences for {s} s.', cast: 'point', range: 6.8, ind: ['circle', 2.5], cd: [12, -0.6], mp: [80, 8], wind: 0.26, n: { d: [62, 15], s: [0.8, 0.06] }, r: { d: { ap: 0.2 } },
      fire(S, u, lv, c) { zone(S, u, { h: 'vortex', x: c.ax, y: c.ay, r: 2.5, secs: 1.4, every: 0.35, lv }); } },
    { key: 'levitate', name: 'Levitate', text: 'Everyone on a wide spot loses the ground for {s} s, then she brings them down hard for {d} damage and wakes all six gems.', cast: 'point', range: 6.8, ind: ['circle', 2.8], cd: [46, 40, 34], mp: [130, 15], wind: 0.4, n: { d: [380, 170], s: [1.0, 0.15] }, r: { d: { ap: 0.95 } },
      fire(S, u, lv, c) { const s = val(this, 's', lv), got = []; fx(S, 'liftoff', { x: c.ax, y: c.ay, r: 2.8, T: sec(s) }); for (const e of around(S, u, c.ax, c.ay, 2.8)) if (cc(S, u, e, 'air', s)) { got.push(e.id); add(S, u, e, 'lifted', s); } add(S, u, u, 'queen', s + 0.4); later(S, u, s, 'bringdown', { x: c.ax, y: c.ay, lv, got }); } },
  ],
  init(S, u) { u.p.g = 0; },
  basic(S, u, t) {
    if (!H(t) || !(u.p.g > 0)) return;
    const n = u.p.g;
    u.p.g = 0;
    for (let i = 0; i < n; i++) shoot(S, u, { h: 'facet', tg: t.id, sp: 15, dl: i * 3, x: u.x + cos(i * 1.05) * 0.9, y: u.y + sin(i * 1.05) * 0.9, z: 1, n: i });
  },
});
const facet = (u, t, n = 1) => { if (H(t)) u.p.g = Math.min(6, (u.p.g || 0) + n); };
PR.facet = { hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, 16 + 4 * u.lv + 0.11 * u.s.ap, 1, { skill: 1, proc: 1 }); fx(S, 'gemhit', { x: t.x, y: t.y }); } };
PR.lance = {
  hit(S, p, t) { const u = byId(S, p.src); hurt(S, u, t, power(u, SK(u, 1), 'd', p.lv), 1, { skill: 1, aoe: 1 }); facet(u, t, 2); fx(S, 'gemhit', { x: t.x, y: t.y, big: 1 }); },
  stop(S, p) { const u = byId(S, p.src); fx(S, 'shatter', { x: p.x, y: p.y, r: 1.7 }); if (u) for (const e of around(S, u, p.x, p.y, 1.7)) { hurt(S, u, e, power(u, SK(u, 1), 'd', p.lv) * (p.hits.includes(e.id) ? 0.5 : 1), 1, { skill: 1, aoe: 1 }); facet(u, e); } },
};
ZN.vortex = {
  each(S, z) { const u = src(S, z); if (!u) return; for (const e of around(S, u, z.x, z.y, z.r)) { if (big(e)) continue; const d = dist(e, z); if (d > 0.5) { e.x += ((z.x - e.x) / d) * 0.045; e.y += ((z.y - e.y) / d) * 0.045; } } },
  tick(S, z) { const u = src(S, z); if (!u) return; z.n++; for (const e of around(S, u, z.x, z.y, z.r)) { hurt(S, u, e, power(u, SK(u, 2), 'd', z.lv), 1, { skill: 1, aoe: 1 }); if (z.n === 1 || z.n === 4) facet(u, e); if (z.n === 4) cc(S, u, e, 'sil', val(SK(u, 2), 's', z.lv)); } },
  end(S, z) { fx(S, 'vortexend', { x: z.x, y: z.y, r: z.r }); },
};
TM.bringdown = (S, u, a) => { const sk = SK(u, 3); fx(S, 'bringdown', { x: a.x, y: a.y, r: 2.8 }); for (const id of a.got) { const e = byId(S, id); if (!alive(e)) continue; hurt(S, u, e, power(u, sk, 'd', a.lv), 1, { skill: 1, aoe: 1 }); facet(u, e, 6); } };
