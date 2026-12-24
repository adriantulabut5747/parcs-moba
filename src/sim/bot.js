// The computer's player. It sees only what its own side can see, and gives the same orders a person can (walk, attack, one act at a time).
// Levels: 0 easy, 1 normal, 2 hard, 3 legend. Harder means quicker eyes, a steadier hand and better choices, never extra gold or damage.
import { TICK, TAU, sec, clamp, len, dist, atan2 } from './math.js';
import { K, MON, SPELLS, byId, seen, canHit, shut, attackRange, attackRate, blocked, canUp, canBuy, plan, skillOf, power, dirIndex, hasSt, speedOf, hasActive, foe, mins } from './sim.js';
import { ITEM, byN } from './items.js';
import { getMap, path, room, landing, BASE_X, HOME_X, brushAt } from './map.js';
import { HERO } from './registry.js';

export const LEVELS = [
  { name: 'Easy', line: 'Slow hands. Good for learning a hero.', lag: 24, aim: 1.6, skill: 0.3, last: 0.35, dodge: 0, brave: 0.72, jungle: 0, combo: 0.3 },
  { name: 'Normal', line: 'Plays the lane and picks its fights.', lag: 13, aim: 0.8, skill: 0.62, last: 0.68, dodge: 0.2, brave: 1.02, jungle: 0.6, combo: 0.7 },
  { name: 'Hard', line: 'Farms well, trades well, comes for you when you’re low.', lag: 7, aim: 0.35, skill: 0.9, last: 0.92, dodge: 0.55, brave: 1.16, jungle: 1, combo: 1 },
  { name: 'Legend', line: 'Quick, patient and rude about your mistakes.', lag: 3, aim: 0.12, skill: 1, last: 1, dodge: 0.85, brave: 1.22, jungle: 1, combo: 1 },
];
// How each skill wants to be used. w: poke (whenever in range), hold (control), in (to close the gap), self (when they're this near),
// kill (only when it could finish or they're low), out (saves you). d: how near. hp: only when theirs is under this.
const USE = {
  onyx: [{ w: 'poke' }, { w: 'buff', d: 7.5, out: 1 }, { w: 'kill', hp: 0.55, d: 15, min: 3 }],
  ken: [{ w: 'hold' }, { w: 'poke' }, { w: 'kill', hp: 0.7, d: 7, held: 1 }],
  emman: [{ w: 'feet' }, { w: 'in', d: 5.2, out: 1 }, { w: 'self', d: 7, hp: 0.8 }],
  bourbon: [{ w: 'hold' }, { w: 'feet', out: 1 }, { w: 'self', d: 3, hp: 0.85 }],
  harry: [{ w: 'hold', min: 2.4 }, { w: 'poke' }, { w: 'self', d: 3.2, hp: 0.85 }],
  shade: [{ w: 'poke' }, { w: 'in', d: 5.2 }, { w: 'buff', d: 6, hp: 0.65, out: 1 }],
  william: [{ w: 'feet' }, { w: 'hold' }, { w: 'self', d: 2.6, hp: 0.85 }],
  mae: [{ w: 'poke' }, { w: 'canopy', out: 1 }, { w: 'canopyult', hp: 0.8 }],
  kalpe: [{ w: 'poke' }, { w: 'in', d: 6, out: 1 }, { w: 'kill', hp: 0.62, d: 7 }],
  calli: [{ w: 'poke' }, { w: 'hold' }, { w: 'kill', hp: 0.72, d: 9 }],
  henry: [{ w: 'poke' }, { w: 'self', d: 2.6 }, { w: 'kill', hp: 0.75, d: 7 }],
  allam: [{ w: 'in', d: 5.4, out: 1, farm: 1 }, { w: 'poke' }, { w: 'self', d: 5, hp: 0.85 }],
  shifter: [{ w: 'in', d: 6, out: 1 }, { w: 'self', d: 2.7, out: 1, farm: 1 }, { w: 'kill', hp: 0.85, d: 7 }],
  santa: [{ w: 'poke' }, { w: 'hold' }, { w: 'kill', hp: 0.8, d: 10 }],
  aquilles: [{ w: 'hold', re: (S, u, h, d, fight) => fight && d > 2.4 }, { w: 'self', d: 3, farm: 1 }, { w: 'kill', hp: 0.85, d: 8 }],
  euan: [{ w: 'poke' }, { w: 'aside', d: 4, out: 1 }, { w: 'kill', hp: 0.65, d: 7.5 }],
  rime: [{ w: 'poke' }, { w: 'hold' }, { w: 'kill', hp: 0.85, d: 6.5 }],
  tether: [{ w: 'poke', re: (S, u, h, d, fight) => fight && d > 2 }, { w: 'in', d: 6.5, out: 1, farm: 1 }, { w: 'kill', hp: 0.7, d: 3.6 }],
  seedea: [{ w: 'poke' }, { w: 'aside', d: 3.4, out: 1 }, { w: 'kill', hp: 0.8, d: 9 }],
  cassio: [{ w: 'self', d: 3.2, farm: 1 }, { w: 'in', d: 5.6, out: 1 }, { w: 'kill', hp: 0.85, d: 6, re: (S, u, h, d) => d < 3.6 && u.rc[2] < 75 }],
  dextar: [{ w: 'poke', re: (S, u, h, d, fight) => fight }, { w: 'in', d: 4.4, out: 1, farm: 1, re: (S, u, h, d, fight) => fight && d < 4.6 }, { w: 'kill', hp: 0.65, d: 2.8 }],
  vi: [{ w: 'poke' }, { w: 'hold' }, { w: 'kill', hp: 0.8, d: 6.8 }],
};
export const setUse = (k, v) => (USE[k] = v);
const isB = (e) => e.k === K.TOWER || e.k === K.CORE;

export function makeBot(level, seed = 1) {
  let r = seed * 7919 + 13;
  return { L: LEVELS[level], lv: level, r: () => ((r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff), think: 0, mode: 'lane', path: null, pt: 0, px: 0, py: 0, seenAt: -999, sx: 0, sy: 0, fhp: 1, wait: 0, side: 1, sidet: 0, camp: -1, last: null, talk: 0, goal: [0, 0], cmd: null, tilt: 0 };
}

// What a hero could do to another in a few seconds of fighting.
function threat(S, a, b, secs) {
  const D = HERO[a.h];
  const s = a.s;
  const res = D.magic ? Math.max(0, b.s.mr - s.mpen) * (1 - s.ampen / 100) : Math.max(0, b.s.ar - s.pen) * (1 - s.apen / 100);
  const hit = (s.ad + (D.apb || 0) * s.ap) * (1 + (s.cc / 100) * (s.cd / 100)) * (120 / (120 + res));
  let d = hit * attackRate(a) * secs * (D.base.range > 3 ? 0.8 : 0.72);
  for (let i = 0; i < 3; i++) {
    if (!a.sk[i] || a.cd[i] > sec(secs * 0.4) || a.mp < 40) continue;
    const sk = skillOf(a, i);
    const n = sk.n || {};
    if (n.d) d += power(a, sk, 'd', a.sk[i]) * (i === 2 ? 1.25 : 0.8) * (120 / (120 + res));
  }
  if (hasSt(a, 'ember')) d *= 1.1;
  return d;
}
const effective = (u) => u.hp + (u.m ? u.m.sh : 0);

export function botStep(S, u, B) {
  const c = { m: -1, a: 0, t: 0, x: null };
  const L = B.L;
  // Buying and learning cost no attention.
  if (S.tick % 9 === u.t * 4) {
    const D = HERO[u.h];
    for (const i of D.order || [2, 0, 1]) if (canUp(u, i) && (i === 2 || u.sk[i] <= u.sk[1 - i] + (i === (D.main ?? 0) ? 2 : 0) || !canUp(u, 1 - i))) return { ...c, ...B.last, x: [12, i] };
    const n = shop(S, u, B);
    if (n) return { ...c, ...B.last, x: n };
  }
  if (u.dead) {
    B.path = null;
    B.mode = 'lane';
    B.last = null;
    return c;
  }
  const h = foe(S, u);
  if (canHit(h) && seen(h, u.t)) {
    B.seenAt = S.tick;
    B.sx = h.x;
    B.sy = h.y;
  }
  if (S.tick >= B.think) {
    B.think = S.tick + Math.max(2, Math.round(L.lag * (0.6 + B.r() * 0.8)));
    decide(S, u, B, h);
  }
  const o = act(S, u, B, h, c);
  B.last = { m: o.m, a: o.a, t: o.t };
  return o;
}

function shop(S, u, B) {
  const D = HERO[u.h];
  for (const id of D.build) {
    const it = ITEM[id];
    if (u.inv.includes(it.n)) continue;
    if (!canBuy(u, it)) return [10, it.n];
    // The dearest part we can pay for now
    const parts = [];
    const held = u.inv.slice();
    const walk = (x) => {
      for (const f of x.from) {
        const k = held.indexOf(ITEM[f].n);
        if (k >= 0) held[k] = 0;
        else {
          parts.push(ITEM[f]);
          walk(ITEM[f]);
        }
      }
    };
    walk(it);
    parts.sort((a, b) => b.cost - a.cost);
    const free = u.inv.filter((n) => !n).length;
    for (const p of parts) if (!canBuy(u, p) && (free > 1 || p.from.length)) return [10, p.n];
    if (it.boot && u.gold < it.cost && S.tick < sec(60)) continue;
    return null;
  }
  return null;
}

function danger(S, u, x, y) {
  // Enemy towers near a point: true if standing there means being shot.
  for (const b of S.u) {
    if (!isB(b) || b.t === u.t || b.dead) continue;
    const R = (b.k === K.CORE ? 7.4 : 7) + u.r + 0.5;
    if (len(b.x - x, b.y - y) > R) continue;
    let n = 0;
    for (const e of S.u) if (e.t === u.t && !e.dead && (e.k === K.CREEP || (e.k === K.PET && !e.ghost)) && dist(e, b) < 7.2) n += e.hp / e.mhp > 0.25 ? 1 : 0.4;
    if (n < 1.6 || b.tgt === u.id) return b;
  }
  return null;
}

function decide(S, u, B, h) {
  const L = B.L;
  const way = u.t ? -1 : 1;
  const hp = u.hp / u.mhp;
  const sees = canHit(h) && seen(h, u.t);
  const home = len(u.x - (u.t ? HOME_X : -HOME_X), u.y) < 5.4;
  const d = sees ? dist(u, h) : 99;
  B.side = B.r() < 0.5 ? 1 : -1;
  if (home && (hp < 0.94 || u.mp < u.mmp * 0.8)) return void (B.mode = 'heal');
  // How would a fight go?
  let edge = 1;
  if (!h.dead) {
    const secs = 4;
    const mine = threat(S, u, h, secs);
    const his = threat(S, h, u, secs);
    let cu = 0;
    let ch = 0;
    for (const e of S.u) {
      if (e.k !== K.CREEP || e.dead) continue;
      if (e.t === u.t && sees && dist(e, h) < 5) cu++;
      if (e.t !== u.t && e.t < 2 && dist(e, u) < 5) ch++;
    }
    const kill = effective(h) / (mine + cu * 45 + 1);
    const die = effective(u) / (his + ch * 45 + 1);
    edge = (die / kill) * L.brave * (B.tilt ? 1.1 : 1);
    B.kill = kill;
    B.die = die;
    const tb = danger(S, u, h.x, h.y);
    if (tb) {
      const m = mins(S);
      const cost = (235 + m * 11) * 2.4;
      edge *= effective(u) - cost > his * 0.7 && kill < 0.62 ? 0.95 : 0.35;
    }
    const mt = S.u.find((b) => isB(b) && b.t === u.t && !b.dead && dist(b, u) < 6.5 && dist(b, h) < 7);
    if (mt) edge *= 1.35;
  } else edge = 9;
  B.edge = edge;
  const low = hp < 0.2 || (hp < 0.34 && edge < 0.9);
  if (B.mode === 'flee' && hp < 0.6 && !(edge > 1.7 && sees)) return; // see it through
  if (low && !(sees && d < 7 && B.kill < 0.45 && edge > 1.05)) return void (B.mode = 'flee');
  if (sees && d < 9.5 && edge > 1.06 && (hp > 0.35 || edge > 1.6)) return void (B.mode = 'fight');
  if (sees && d < 6.5 && edge < 0.62) return void (B.mode = 'back');
  if (u.mp < u.mmp * 0.1 && hp < 0.5 && !sees) return void (B.mode = 'flee');
  // The lane, or the jungle when the lane can wait
  const lane = lanes(S, u);
  const m = getMap(S.map);
  if (L.jungle && u.lv >= 2 && hp > 0.5 && B.r() < L.jungle) {
    // A wave of ours at their tower is worth more than any camp: go and hit it.
    const next = S.u.find((b) => b.t !== u.t && isB(b) && !b.dead && !shut(S, b));
    const siege = next && lane.ours >= 2 && (next.x - lane.front) * way < 16 && (h.dead || !sees || edge > 0.7);
    if (siege) return void (B.mode = 'lane');
    const lull = h.dead > sec(6) || lane.front * way > 4 || (!lane.theirs && lane.front * way > -14);
    let best = -1;
    let bs = 99;
    S.camp.forEach((k, i) => {
      if (!k.up) return;
      if (k.k === MON.BOSS && !(u.lv >= 7 && hp > 0.68 && lane.push < 1 && (h.dead > sec(8) || (edge > 1.12 && S.tick - B.seenAt > sec(4))))) return;
      const mine = k.x * way < -1;
      if (!mine && k.k !== MON.BOSS && k.k !== MON.LURK && !(edge > 1.4)) return;
      const e = len(k.x - u.x, k.y - u.y) - (k.k === MON.TIDE || k.k === MON.EMBER ? 7 : 0) - (k.k === MON.BOSS ? 14 : 0);
      if (e < bs) {
        bs = e;
        best = i;
      }
    });
    if (best >= 0 && lull && (bs < 17 || h.dead) && lane.push < 2) {
      B.camp = best;
      return void (B.mode = 'jungle');
    }
    if (B.mode === 'jungle' && best === B.camp && best >= 0 && lane.push < 3) return;
  }
  B.mode = 'lane';
}

// Where the two waves are.
function lanes(S, u) {
  const way = u.t ? -1 : 1;
  let front = null;
  let ours = 0;
  let theirs = 0;
  let near = null;
  for (const e of S.u) {
    if (e.k !== K.CREEP || e.dead) continue;
    if (e.t === u.t) {
      ours++;
      if (front === null || e.x * way > front * way) front = e.x;
    } else {
      theirs++;
      if (near === null || e.x * way < near * way) near = e.x;
    }
  }
  let push = 0;
  for (const e of S.u) if (e.k === K.CREEP && !e.dead && e.t === 1 - u.t && e.x * way < -10) push++;
  return { front: front ?? -way * 26, ours, theirs, near, push };
}

function go(S, u, B, c, x, y, near = 0.6) {
  const m = getMap(S.map);
  const d = len(x - u.x, y - u.y);
  if (d < near) return c;
  let tx = x;
  let ty = y;
  // Straight there if nothing is in the way, else along the path.
  let clear = d < 9;
  if (clear) for (let s = 0.6; s < d; s += 0.6) if (room(m, u.x + ((x - u.x) * s) / d, u.y + ((y - u.y) * s) / d) < 0.5) clear = false;
  if (!clear) {
    if (!B.path || S.tick > B.pt || len(B.px - x, B.py - y) > 2.5) {
      B.path = path(m, u.x, u.y, x, y);
      B.pt = S.tick + 45;
      B.px = x;
      B.py = y;
    }
    while (B.path.length > 1 && len(B.path[0][0] - u.x, B.path[0][1] - u.y) < 1) B.path.shift();
    [tx, ty] = B.path[0];
  }
  let dx = tx - u.x;
  let dy = ty - u.y;
  // Round standing towers
  for (const b of S.u) {
    if (!isB(b) || b.dead) continue;
    const ex = b.x - u.x;
    const ey = b.y - u.y;
    const l = len(ex, ey);
    if (l < b.r + 1.6 && ex * dx + ey * dy > 0) {
      const s = ex * dy - ey * dx > 0 ? 1 : -1;
      dx = (-ey * s) / l;
      dy = (ex * s) / l;
    }
  }
  c.m = dirIndex(dx, dy);
  return c;
}
const away = (S, u, B, c) => {
  const hx = u.t ? HOME_X : -HOME_X;
  return go(S, u, B, c, hx, 0);
};

// Aim at where they'll be.
function lead(u, h, B, sp, wind) {
  const L = B.L;
  const d = dist(u, h);
  const t = (sp ? d / sp : 0) + wind;
  const v = h.mv && !h.m.stun && !h.m.root ? speedOf(h) : 0;
  const e = (B.r() - 0.5) * 2 * L.aim;
  const e2 = (B.r() - 0.5) * 2 * L.aim;
  const k = L.aim > 1 ? 0.35 : 0.85;
  return [h.x + Math.cos(h.f) * v * t * k + e, h.y + Math.sin(h.f) * v * t * k + e2];
}
const SPEED = { rico: 19, long: 34, net: 14, slide: 12, lash: 12, reel: 17, snuff: 18, fetch: 13, wind: 15, star: 16, tide: 11, gate: 13, deck: 18, cane: 15, spear: 19, line: 20, blade: 19, spikes: 17, lance: 22, tidecall: 11, roll: 13, rev: 14 };

function skills(S, u, B, h, d, mode) {
  if (S.tick < B.wait || u.cast || u.dash) return null;
  const D = HERO[u.h];
  const use = USE[D.key] || [];
  const L = B.L;
  const hh = h.hp / h.mhp;
  const uh = u.hp / u.mhp;
  const fight = mode === 'fight';
  const run = mode === 'flee' || mode === 'back';
  const way = u.t ? -1 : 1;
  const held = h.m.stun || h.m.root || h.m.slow > 0.3;
  const order = fight ? [2, 1, 0] : [0, 1, 2];
  for (const i of order) {
    const q = use[i];
    const sk = skillOf(u, i);
    if (!q || blocked(S, u, i)) continue;
    if (u.rc[i] > 0) {
      // A second press: Kalpe's way back
      if (D.key === 'kalpe' && (uh < 0.35 || run || (fight && u.rc[i] < 14 && dist({ x: u.rx[i], y: u.ry[i] }, h) < 2.4))) return [i + 1, u.x, u.y, 0];
      const re = q.re;
      if (re && re(S, u, h, d, fight, run)) return [i + 1, h.x, h.y, h.id];
      continue;
    }
    const R = sk.range || q.d || 3;
    if (q.out && run && d < 6.5) {
      if (q.w === 'canopy') {
        const z = S.zn.find((k) => k.h === 'brolly' && k.src === u.id);
        if (z && dist(z, h) < d + 0.5) continue;
        return [i + 1, u.x - way * 4, u.y, 0];
      }
      if (q.w === 'feet') {
        const l = Math.max(0.1, d);
        return [i + 1, u.x + ((h.x - u.x) / l) * Math.min(2.2, d * 0.6), u.y + ((h.y - u.y) / l) * Math.min(2.2, d * 0.6), h.id];
      }
      if (sk.cast === 'self') return [i + 1, u.x, u.y, 0];
      const x = u.x - way * 4;
      return [i + 1, x, u.y * 0.7, 0];
    }
    if (run && q.w !== 'hold' && q.w !== 'poke') continue;
    if (B.r() > L.skill) {
      B.wait = S.tick + 6;
      continue;
    }
    if (q.hp && hh > q.hp && !(fight && B.edge > 2.2)) continue;
    if (q.held && !held && hh > 0.4) continue;
    if (q.min && d < q.min) continue;
    if (!fight && !run && u.mp < u.mmp * 0.38) continue;
    const [ax, ay] = lead(u, h, B, SPEED[sk.key] || 0, sk.wind || 0.1);
    const ad = len(ax - u.x, ay - u.y);
    let ok = false;
    switch (q.w) {
      case 'poke': case 'hold': ok = ad < R + (sk.cast === 'point' ? 1 : -0.1); break;
      case 'feet': ok = (fight || run) && ad < R + 0.8; break;
      case 'in': ok = fight && d > 1.7 && d < q.d; break;
      case 'self': ok = fight && d < q.d; break;
      case 'buff': ok = fight && d < q.d; break;
      case 'kill': ok = (fight || hh < 0.3) && ad < q.d + 0.5 && !(q.min && d < q.min); break;
      case 'aside': if (fight && d < q.d) return [i + 1, u.x - way * 1.6, u.y + (u.y > 0 ? -4 : 4), 0]; break;
      case 'canopy': {
        const z = S.zn.find((k) => k.h === 'brolly' && k.src === u.id);
        ok = fight && z && dist(z, h) < 2.6 && (hh < 0.6 || d > 5.5);
        break;
      }
      case 'canopyult': {
        const z = S.zn.find((k) => k.h === 'brolly' && k.src === u.id) || u;
        ok = dist(z, h) < 2.9;
        break;
      }
      default: ok = q.ok ? q.ok(S, u, h, d, fight, run) : false;
    }
    if (!ok) continue;
    if (danger(S, u, ax, ay) && sk.moves && !(hh < 0.25)) continue;
    // Creeps in the way of a shot that stops
    if ((sk.key === 'net' || sk.key === 'reel' || sk.key === 'snuff' || sk.key === 'rico' || sk.key === 'line' || sk.key === 'blade') && blockedLine(S, u, ax, ay, sk.key === 'net' ? 0.6 : 0.45, d)) continue;
    B.wait = S.tick + Math.round((sk.wind || 0.1) * TICK) + 3 + Math.round((1 - L.combo) * 30);
    return [i + 1, ax, ay, h.id];
  }
  return null;
}
function blockedLine(S, u, x, y, w, d) {
  const l = len(x - u.x, y - u.y) || 1;
  const dx = (x - u.x) / l;
  const dy = (y - u.y) / l;
  for (const e of S.u) {
    if (e.t === u.t || e.k === K.HERO || isB(e) || !canHit(e)) continue;
    const t = (e.x - u.x) * dx + (e.y - u.y) * dy;
    if (t < 0 || t > d - 0.4) continue;
    if (Math.abs((e.x - u.x) * dy - (e.y - u.y) * dx) < w + e.r) return true;
  }
  return false;
}
function spells(S, u, B, h, d) {
  const k = SPELLS[u.sp].key;
  if (B.lv < 1 && B.r() < 0.97) return null;
  if (hasActive(u) && !blocked(S, u, 4) && u.hp < u.mhp * 0.28 && d < 6) return [5, u.x, u.y, 0];
  if (blocked(S, u, 3)) return null;
  const hp = u.hp / u.mhp;
  const way = u.t ? -1 : 1;
  switch (k) {
    case 'skip':
      if (B.mode === 'flee' && d < 4.5) return [4, u.x - way * 4, u.y * 0.6, 0];
      if (B.mode === 'fight' && B.kill < 0.3 && d > attackRange(u) + 1 && d < attackRange(u) + 4 && !danger(S, u, h.x, h.y)) return [4, h.x, h.y, 0];
      return null;
    case 'gust': return (B.mode === 'flee' || (B.mode === 'fight' && B.kill < 0.5)) && d < 7 ? [4, u.x, u.y, 0] : null;
    case 'mend': return hp < 0.38 && d < 9 ? [4, u.x, u.y, 0] : null;
    case 'shake': return (u.m.stun || u.m.root) && d < 6 && hp < 0.7 ? [4, u.x, u.y, 0] : null;
    case 'ward': return hp < 0.42 && d < 6.5 ? [4, u.x, u.y, 0] : null;
    case 'spite': return hp < 0.6 && d < 3 && B.mode === 'fight' ? [4, u.x, u.y, 0] : null;
    case 'reap': return d < 5 && effective(h) < 120 + 25 * u.lv + (h.mhp - h.hp) * 0.13 ? [4, h.x, h.y, h.id] : null;
    case 'cull': {
      const t = S.u.find((e) => (e.k === K.MON || (e.k === K.CREEP && e.n >= 2)) && e.t !== u.t && canHit(e) && dist(e, u) < 4 && e.hp < 520 + 80 * u.lv && e.hp > 400);
      return t ? [4, t.x, t.y, t.id] : null;
    }
  }
  return null;
}
// Skills on creeps and monsters: only the cheap wide ones.
function farmSkill(S, u, B, t, n) {
  if (u.cast || S.tick < B.wait || B.r() > B.L.skill * 0.5) return null;
  if (u.mp < u.mmp * (t.k === K.MON ? 0.35 : 0.55)) return null;
  for (const i of [0, 1]) {
    const sk = skillOf(u, i);
    if (blocked(S, u, i) || u.rc[i] > 0 || !sk.n.d) continue;
    const q = USE[HERO[u.h].key]?.[i];
    if (sk.moves && sk.key !== 'behind' && !(q?.farm && (S.u[1 - u.t].dead || dist(S.u[1 - u.t], u) > 9) && !danger(S, u, t.x, t.y))) continue;
    if (t.k !== K.MON && n < 3) continue;
    if (sk.cast === 'self') { if (!q?.farm || dist(t, u) > 2.2) continue; } else if (dist(t, u) > (sk.range || 3) - 0.3) continue;
    B.wait = S.tick + 20;
    return [i + 1, t.x, t.y, t.id];
  }
  return null;
}

function dodge(S, u, B, c) {
  if (!B.L.dodge || c.m < 0 && u.at) return false;
  for (const p of S.pr) {
    if (p.t === u.t || p.tg || p.dl > 12) continue;
    const rx = u.x - p.x;
    const ry = u.y - p.y;
    const t = rx * p.dx + ry * p.dy;
    if (t < 0 || t > Math.min(9, p.left)) continue;
    const side = rx * p.dy - ry * p.dx;
    if (Math.abs(side) > p.r + u.r + 0.25) continue;
    if (B.dp !== p.id) {
      B.dp = p.id;
      B.dy = B.r() < B.L.dodge;
    }
    if (!B.dy) continue;
    const s = side >= 0 ? 1 : -1;
    c.m = dirIndex(p.dy * s, -p.dx * s);
    c.a = 0;
    return true;
  }
  for (const z of S.zn) {
    if (z.t === u.t || (z.h !== 'mark' && z.h !== 'last' && z.h !== 'fall') || dist(z, u) > z.r + u.r) continue;
    if (B.dz !== z.id) {
      B.dz = z.id;
      B.dy = B.r() < B.L.dodge;
    }
    if (!B.dy) continue;
    const d = dist(z, u) || 0.1;
    c.m = dirIndex((u.x - z.x) / d, (u.y - z.y) / d);
    c.a = 0;
    return true;
  }
  return false;
}

function act(S, u, B, h, c) {
  const way = u.t ? -1 : 1;
  const sees = canHit(h) && seen(h, u.t);
  const d = sees ? dist(u, h) : 99;
  const rng = attackRange(u);
  const melee = rng < 3;
  if (sees && d < 10) {
    const x = spells(S, u, B, h, d) || (B.mode !== 'heal' ? skills(S, u, B, h, d, B.mode) : null);
    if (x) c.x = x;
  }
  switch (B.mode) {
    case 'heal':
      if (u.hp > u.mhp * 0.95 && u.mp > u.mmp * 0.85) B.mode = 'lane';
      return go(S, u, B, c, u.t ? HOME_X : -HOME_X, 0, 1.5);
    case 'flee': {
      const safe = u.x * way < -29 || (S.tick - B.seenAt > sec(3) && !(sees && d < 12));
      const near = S.u.some((e) => e.t !== u.t && e.t < 2 && !e.dead && !isB(e) && dist(e, u) < 8);
      if (safe && !near && !danger(S, u, u.x, u.y)) {
        if (u.rec) return c;
        if (u.ld > sec(1.2)) {
          if (!c.x) c.x = [13];
          return c;
        }
      }
      away(S, u, B, c);
      if (!u.rec) dodge(S, u, B, c);
      return c;
    }
    case 'back': {
      go(S, u, B, c, u.x - way * 5, u.y * 0.85);
      if (d < rng + h.r && u.ac <= 0 && !melee && B.r() < 0.4) c.a = 1;
      dodge(S, u, B, c);
      return c;
    }
    case 'fight': {
      if (!sees) {
        if (S.tick - B.seenAt < sec(2.5) && !danger(S, u, B.sx, B.sy)) return go(S, u, B, c, B.sx, B.sy);
        B.mode = 'lane';
        break;
      }
      const tb = danger(S, u, h.x, h.y);
      if (tb && B.edge < 1.06 && danger(S, u, u.x, u.y)) return go(S, u, B, c, u.x - way * 5, u.y);
      if (u.at !== 1 && dodge(S, u, B, c)) return c;
      c.t = h.id;
      if (d <= rng + h.r) {
        if (u.ac <= 1 || u.at) {
          c.a = 1;
          return c;
        }
        // Between hits: ranged step back, melee stick close.
        if (!melee && d < rng - 0.6 && !h.m.root) go(S, u, B, c, u.x - (h.x - u.x) - way * 0.8, u.y - (h.y - u.y) + B.side, 0.1);
        else if (melee && B.L.lag < 10 && d > 1.3) go(S, u, B, c, h.x, h.y, 0.9);
        else if (!melee && B.L.lag < 10) c.m = dirIndex(-(h.y - u.y) * B.side, (h.x - u.x) * B.side);
        return c;
      }
      if (danger(S, u, h.x, h.y) && B.edge < 1.4) {
        c.a = 1;
        return c;
      }
      return go(S, u, B, c, h.x, h.y, 0.4);
    }
    case 'jungle': {
      const k = S.camp[B.camp];
      if (!k || !k.up) {
        B.mode = 'lane';
        break;
      }
      let t = null;
      let bd = 99;
      for (const e of S.u) if (e.k === K.MON && e.cmp === B.camp && !e.dead) {
        const q = dist(e, u);
        if (q < bd) {
          bd = q;
          t = e;
        }
      }
      if (!t) return go(S, u, B, c, k.x, k.y);
      // The great beast is worth bleeding for, as long as it bleeds faster.
      if (u.hp < u.mhp * (t.n === MON.BOSS ? (t.hp < t.mhp * 0.3 ? 0.13 : 0.24) : 0.33)) {
        B.mode = 'flee';
        return away(S, u, B, c);
      }
      if (S.zn.length === 0 && t.sl > 0 && bd < 4.6) {
        c.m = dirIndex(u.x - t.x, u.y - t.y);
        return c;
      }
      if (bd <= rng + t.r) {
        c.a = 2;
        c.t = t.id;
        if (!c.x) c.x = farmSkill(S, u, B, t, 1);
        return c;
      }
      return go(S, u, B, c, t.x, t.y, 0.4);
    }
  }
  // ---- The lane
  const lane = lanes(S, u);
  // Someone to hit: the creep that's about to fall, then any, then the tower.
  let best = null;
  let bs = 1e9;
  let near = 0;
  const hit = u.s.ad + (HERO[u.h].apb || 0) * u.s.ap;
  for (const e of S.u) {
    if (e.t === u.t || e.t === 2 || e.k === K.HERO || !canHit(e) || !seen(e, u.t)) continue;
    const q = dist(e, u) - e.r;
    if (q > 9) continue;
    if (isB(e)) {
      if (shut(S, e) || danger(S, u, e.x - way * 2.4, e.y)) continue;
      const s = 30 + q;
      if (s < bs) {
        bs = s;
        best = e;
      }
      continue;
    }
    near++;
    let s = q + (e.hp / e.mhp) * 3;
    const soon = e.hp < hit * 1.05;
    if (soon) s -= 12;
    else if (e.hp < hit * 2.1 && B.L.last > 0.6 && !lane.front === false) s += 1.5;
    if (danger(S, u, e.x - way * Math.min(rng, 3), e.y)) s += 16;
    if (s < bs) {
      bs = s;
      best = e;
    }
  }
  if (sees && d < rng + h.r && u.ac <= 0 && !danger(S, u, u.x, u.y) && B.edge > 0.8 && B.r() < 0.3 + B.L.skill * 0.4 && !(best && best.hp < hit && best.k === K.CREEP)) {
    c.a = 1;
    c.t = h.id;
    return c;
  }
  const front = lane.front;
  const backX = front - way * (melee ? 0.4 : Math.min(rng * 0.72, 4));
  if (best && !(danger(S, u, u.x, u.y))) {
    const q = dist(best, u);
    if (q <= rng + best.r) {
      if (u.ac <= 1 || u.at) {
        c.a = isB(best) ? 3 : 2;
        c.t = best.id;
        if (!c.x) c.x = farmSkill(S, u, B, best, near);
        return c;
      }
      if (u.at !== 1 && dodge(S, u, B, c)) return c;
      if (!melee && sees && d < rng + 1.5) return go(S, u, B, c, u.x - way * 1.5, u.y + B.side * 1.2, 0.2);
      return c;
    }
    const tooFar = !danger(S, u, best.x - way * rng * 0.8, best.y) && (B.edge > 0.75 || !sees || d > 6 || best.hp < hit);
    if (tooFar && (best.x * way < front * way + (melee ? 2.6 : 1.5) || best.hp < hit * 1.1 || isB(best) || !lane.ours)) return go(S, u, B, c, best.x - way * (melee ? 0.6 : rng * 0.8), best.y + (melee ? 0 : B.side * 0.6), 0.3);
  }
  if (u.at !== 1 && dodge(S, u, B, c)) return c;
  // Nothing to hit: keep behind the wave, and out of tower range.
  let gx = backX;
  if (!lane.ours) gx = -way * 24;
  const p = danger(S, u, gx, 0);
  if (p) gx = p.x - way * 9.2;
  const gy = clamp(u.y * 0.6 + B.side * 1.4, -3.4, 3.4);
  if (Math.abs(gx - u.x) < 1.4 && Math.abs(u.y) < 4) {
    if (S.tick % 40 < 12) c.m = dirIndex(0.2 * B.side, B.side * (u.y * B.side > 2.4 ? -1 : 1));
    return c;
  }
  return go(S, u, B, c, gx, gy, 0.5);
}
