// Parcadia's match rules. Both phones run this same code on the same inputs, 30 steps a second, so it must stay exact:
// only maths.js for angles, no Date, no Math.random, and nothing kept outside the state S (S is copied and rolled back online).
import { TICK, DT, TAU, sec, clamp, len, dist, sin, cos, atan2, wrap, rand } from './math.js';
import { ITEM, byN, SLOTS } from './items.js';
import { getMap, unstick, room, brushAt, landing, BASE_X, HOME_X, TOWERS, W, H as MH } from './map.js';
import { HERO, PR, ZN, TM } from './registry.js';

// Kinds of thing
export const K = { HERO: 0, CREEP: 1, TOWER: 2, CORE: 3, MON: 4, PET: 5 };
export const CREEP = ['melee', 'ranged', 'siege', 'super', 'boss'];
export const MON = { TIDE: 1, EMBER: 2, PACK: 3, LURK: 4, BOSS: 5 };
export const SPELLS = [
  { key: 'skip', name: 'Skip', cd: 100, range: 4, cast: 'dir', text: 'Skip 4 steps at once, even through a wall.' },
  { key: 'gust', name: 'Gust', cd: 80, cast: 'self', text: 'Run 45% faster for 5 s. Slows can’t catch you.' },
  { key: 'mend', name: 'Mend', cd: 85, cast: 'self', text: 'Heal 14% of max HP and clear burns.' },
  { key: 'shake', name: 'Shake Off', cd: 85, cast: 'self', text: 'Break free of any stun, root or slow and shrug off new ones for 1.2 s.' },
  { key: 'ward', name: 'Ward', cd: 75, cast: 'self', text: 'A shield of 420 + 65 per level for 4 s.' },
  { key: 'spite', name: 'Spite', cd: 75, cast: 'self', text: 'For 3 s take 35% less and send back 25% of it.' },
  { key: 'reap', name: 'Reap', cd: 85, range: 5, cast: 'unit', text: 'True damage to one enemy hero: 120 + 25 per level and 13% of their missing HP.' },
  { key: 'cull', name: 'Cull', cd: 40, range: 4, cast: 'unit', text: 'Heavy true damage to a monster or creep: 520 + 80 per level. Heals you if it falls.' },
];
export const MAXLV = 15;
export const START_GOLD = 300;
export const RECALL = sec(5);
export const SIGHT = 9.5;
const ANG = 128;
const DX = [];
const DY = [];
for (let i = 0; i < ANG; i++) {
  DX.push(cos((i / ANG) * TAU));
  DY.push(sin((i / ANG) * TAU));
}
export const dirIndex = (x, y) => {
  const a = Math.atan2(y, x);
  return (Math.round((a / TAU) * ANG) + ANG) % ANG;
};
export const xpNeed = (lv) => 105 + 52 * (lv - 1);

// ---------- Making a match ----------
export function newMatch({ seed = 1, map = 0, heroes }) {
  const S = {
    tick: 0, rng: seed | 0, map, next: 1, u: [], pr: [], zn: [], tm: [], wl: [], ev: [],
    over: 0, win: -1, kills: [0, 0], tk: [0, 0], first: 0, wave: 0, camp: [], boss: [0, 0],
  };
  heroes.forEach((h, i) => {
    const D = HERO[h.h];
    const u = {
      id: S.next++, k: K.HERO, t: i, h: h.h, x: i ? HOME_X : -HOME_X, y: 0, r: 0.5, f: i ? Math.fround(3.140625) : 0,
      hp: 1, mhp: 1, mp: 1, mmp: 1, lv: 1, xp: 0, gold: START_GOLD, made: 0, inv: [0, 0, 0, 0, 0, 0], sk: [0, 0, 0],
      cd: [0, 0, 0, 0, 0], cdm: [1, 1, 1, 1, 1], rc: [0, 0, 0], rx: [0, 0, 0], ry: [0, 0, 0], sp: h.spell ?? 0, st: [], s: null, m: null, d: 1,
      at: 0, att: 0, atw: 0, atid: 0, atn: 0, ac: 0, cast: null, dash: null, buf: null, rec: 0, dead: 0, ld: 9999, lf: 9999,
      kk: 0, kd: 0, ka: 0, lh: 0, dmg: 0, tdm: 0, tak: 0, str: 0, src: 0, srt: 0, p: {}, ip: {}, vis: 3, br: 0, mv: 0, hgt: 0, ag: 0, ko: 0, z: 0,
    };
    mods(u);
    D.init?.(S, u);
    S.u.push(u);
    refresh(S, u);
    u.hp = u.mhp;
    u.mp = u.mmp;
  });
  for (let t = 0; t < 2; t++) {
    const sx = t ? 1 : -1;
    TOWERS.forEach(([x, y], n) => S.u.push(building(S, K.TOWER, t, -x * sx, y, n)));
    S.u.push(building(S, K.CORE, t, sx * BASE_X, 0, 2));
  }
  const m = getMap(map);
  for (const c of m.camps) S.camp.push({ x: c[0], y: c[1], k: c[2], at: sec(c[2] === MON.PACK ? 35 : 30), up: 0 });
  for (const c of m.pits) S.camp.push({ x: c[0], y: c[1], k: c[2], at: sec(c[2] === MON.BOSS ? 180 : 45), up: 0 });
  return S;
}
function building(S, k, t, x, y, n) {
  const hp = [2000, 2200, 3000][n];
  return {
    id: S.next++, k, t, n, x, y, r: n === 2 ? 1.5 : 1.0, f: 0, hp, mhp: hp, sh: n === 0 ? 700 : 0, s: { ar: 40, mr: 40 }, m: { dr: 0, da: 0 }, st: [],
    tgt: 0, tt: 0, hot: 0, ac: 0, vis: 3, ld: 9999, dead: 0, z: 0, br: 0,
  };
}

// ---------- Lookups ----------
export const byId = (S, id) => {
  if (!id) return null;
  for (const u of S.u) if (u.id === id) return u;
  return null;
};
export const heroOf = (S, t) => S.u[t];
export const foe = (S, u) => S.u[u.t ? 0 : 1];
export const alive = (u) => u && !u.dead && u.hp > 0;
const isHero = (u) => u.k === K.HERO;
const isBuild = (u) => u.k === K.TOWER || u.k === K.CORE;
export const hostile = (a, b) => a.t !== b.t;
export const seen = (b, team) => team > 1 || b.t === team || (b.vis >> team) & 1;
export const canHit = (b) => alive(b) && !(b.m && b.m.ut);
export const shut = (S, b) => b.k === K.CORE && S.u.some((o) => o.k === K.TOWER && o.t === b.t && !o.dead) ? true : b.k === K.TOWER && b.n === 1 && S.u.some((o) => o.k === K.TOWER && o.t === b.t && o.n === 0 && !o.dead);

// ---------- Numbers ----------
const pas = (u, key) => {
  if (!u.inv) return 0;
  for (const n of u.inv) if (n && byN(n).p === key) return 1;
  return 0;
};
export const hasPas = pas;
export function refresh(S, u) {
  const D = HERO[u.h];
  const b = D.base;
  const g = D.grow;
  const l = u.lv - 1;
  const s = {
    hp: b.hp + g.hp * l, mp: b.mp + (g.mp || 0) * l, ad: b.ad + g.ad * l, ap: 0, ar: b.ar + g.ar * l, mr: b.mr + g.mr * l, as: 0, cc: 0, cd: 80, ls: 0, sv: 0,
    pen: 0, apen: 0, mpen: 0, ampen: 0, cdr: 0, ms: b.ms, msp: 0, hpr: b.hpr + (g.hpr || 0) * l, mpr: b.mpr + (g.mpr || 0) * l, bas: b.as, bad: 0, range: b.range,
  };
  s.bad = s.ad;
  s.as = g.as * l;
  let boot = 0;
  for (const n of u.inv) {
    if (!n) continue;
    const it = byN(n);
    if (it.boot) {
      if (boot) continue;
      boot = 1;
    }
    for (const k in it.stats) s[k] = (s[k] || 0) + it.stats[k];
  }
  if (pas(u, 'clock')) {
    const c = Math.min(8, u.ip.clock || 0);
    s.ap += 4 * c;
    s.hp += 25 * c;
  }
  D.stats?.(S, u, s);
  if (pas(u, 'sundown')) s.ad *= 1.14;
  if (pas(u, 'lantern')) s.ap *= 1.2;
  if (hasSt(u, 'tide')) {
    s.cdr += 10;
    s.mpr += 6 + u.lv;
  }
  s.cdr = Math.min(40, s.cdr);
  s.cc = Math.min(100, s.cc);
  s.pmul = (u.p.adp || 0) / 100 + 1;
  s.ad *= s.pmul;
  const frac = u.mhp > 1 ? u.hp / u.mhp : 1;
  const old = u.mhp;
  u.mhp = Math.round(s.hp);
  if (u.s) {
    if (u.mhp > old) u.hp += u.mhp - old;
    else u.hp = Math.min(u.hp, u.mhp);
  } else u.hp = u.mhp * frac;
  u.mmp = Math.round(s.mp);
  u.mp = Math.min(u.mp, u.mmp);
  u.s = s;
  u.d = 0;
}
export const speedOf = (u) => u.s.ms * (1 + (u.s.msp + u.m.ms) / 100) * (1 - u.m.slow);
export const attackRate = (u) => clamp(u.s.bas * (1 + (u.s.as + u.m.as) / 100) * (1 - u.m.chill), 0.35, 3);
export const attackRange = (u) => u.s.range + (u.m.rng || 0);

// ---------- Statuses ----------
// k: stun root slow sil(ence) air(borne) ms as shield dr(damage taken -%) da(damage dealt +%) inv(isible) camo ut(ouchable) burn bleed
//    free(can't be slowed or held) reveal chill(attack slower) cut(healing) tide ember ground(no dashes) blind and each hero's own
export const hasSt = (u, k) => {
  for (const s of u.st) if (s.k === k) return s;
  return null;
};
export function add(S, src, u, k, secs, v = 0, x = null) {
  if (!alive(u)) return null;
  const t = Math.round(secs * TICK);
  let e = null;
  for (const s of u.st) if (s.k === k && (k !== 'shield' || s.x === x)) e = s;
  if (e) {
    e.t = Math.max(e.t, t);
    e.T = Math.max(e.T, t);
    e.v = k === 'shield' ? Math.max(e.v, v) : Math.max(e.v, v);
    e.src = src ? src.id : 0;
  } else {
    e = { k, t, T: t, v, src: src ? src.id : 0, x };
    u.st.push(e);
  }
  mods(u);
  return e;
}
export const drop = (u, k) => {
  u.st = u.st.filter((s) => s.k !== k);
  mods(u);
};
const HOLD = { stun: 1, root: 1, sil: 1, air: 1, slow: 1, blind: 1 };
// Control: shorter on someone who shrugs it off, nothing on towers and the great beast.
export function cc(S, src, u, k, secs, v = 0) {
  if (!alive(u) || isBuild(u) || (u.k === K.MON && u.n === MON.BOSS) || (u.k === K.CREEP && u.n === 4)) return false;
  if (u.m.free && HOLD[k]) return false;
  if (u.m.ut) return false;
  add(S, src, u, k, secs, v);
  if (k === 'stun' || k === 'air') {
    if (u.cast && !u.cast.solid) stopCast(S, u);
    if (u.dash && !u.dash.solid) u.dash = null;
    u.at = 0;
  }
  if (k !== 'slow') u.rec = 0;
  if (isHero(u) && src && isHero(src)) {
    credit(S, src, u);
    if (k !== 'slow') S.ev.push({ k: 'cc', u: u.id, v: k, s: secs });
  }
  return true;
}
function stopCast(S, u) {
  u.cast = null;
  S.ev.push({ k: 'halt', u: u.id });
}
export const NOMOD = { stun: 0, root: 0, sil: 0, slow: 0, ms: 0, as: 0, dr: 0, da: 0, inv: 0, camo: 0, ut: 0, free: 0, chill: 0, cut: 0, ground: 0, blind: 0, rng: 0, sh: 0 };
export function mods(u) {
  const m = { ...NOMOD };
  for (const s of u.st) {
    switch (s.k) {
      case 'stun': case 'air': m.stun = 1; break;
      case 'root': m.root = 1; break;
      case 'sil': m.sil = 1; break;
      case 'slow': m.slow = Math.max(m.slow, s.v); break;
      case 'ms': case 'ms2': m.ms += s.v; break;
      case 'as': case 'cuts': case 'as2': m.as += s.v; break;
      case 'dr': case 'dr2': m.dr = 1 - (1 - m.dr) * (1 - s.v); break;
      case 'da': case 'drum': m.da += s.v; break;
      case 'inv': m.inv = 1; break;
      case 'camo': m.camo = 1; break;
      case 'ut': m.ut = 1; break;
      case 'free': m.free = 1; break;
      case 'chill': m.chill = Math.max(m.chill, s.v); break;
      case 'cut': m.cut = Math.max(m.cut, s.v); break;
      case 'ground': m.ground = 1; break;
      case 'blind': m.blind = 1; break;
      case 'rng': m.rng += s.v; break;
      case 'shield': m.sh += s.v; break;
    }
  }
  if (m.free) {
    m.stun = m.root = m.sil = m.slow = m.chill = 0;
  }
  u.m = m;
}
export function shield(S, src, u, amount, secs, tag = 'a') {
  add(S, src, u, 'shield', secs, amount, tag);
  S.ev.push({ k: 'shield', u: u.id, v: amount });
}
export function heal(S, u, amount, quiet) {
  if (S.over || !alive(u) || amount <= 0) return 0;
  const v = Math.min(u.mhp - u.hp, amount * (1 - (u.m ? u.m.cut : 0)));
  u.hp += v;
  if (!quiet && v >= 1) S.ev.push({ k: 'heal', u: u.id, v });
  return v;
}

// ---------- Damage ----------
function credit(S, src, u) {
  u.src = src.id;
  u.srt = S.tick;
}
// type 0 physical, 1 magic, 2 true. f: { basic, skill, dot, crit, proc, aoe }
export function hurt(S, src, u, amount, type = 0, f = {}) {
  if (S.over || !alive(u) || amount <= 0) return 0;
  if (u.m && u.m.ut) return 0;
  if (isBuild(u) && shut(S, u)) return 0;
  const owner = src && src.k === K.PET ? byId(S, src.own) || src : src;
  const ss = src && src.s;
  let a = amount;
  if (type < 2 && u.s) {
    let res = type ? u.s.mr : u.s.ar;
    if (owner && owner.s && owner.k === K.HERO) res = type ? Math.max(0, res - owner.s.mpen) * (1 - owner.s.ampen / 100) : Math.max(0, res - owner.s.pen) * (1 - owner.s.apen / 100);
    if (src && src.pierce) res *= 1 - src.pierce;
    a *= 120 / (120 + res);
  }
  if (owner && owner.m && owner.m.da) a *= 1 + owner.m.da / 100;
  if (u.m && u.m.dr) a *= 1 - u.m.dr;
  if (u.k === K.MON && owner && isHero(owner) && pas(owner, 'forage')) a *= 1.45;
  if (isBuild(u) && owner) {
    // No creeps with you: the tower shrugs most of it off.
    if (owner.k === K.HERO || owner.k === K.PET) {
      let near = 0;
      for (const o of S.u) if (o.k === K.CREEP && o.t === owner.t && !o.dead && dist(o, u) < 8.5) near = 1;
      a *= near ? 1.2 : 0.3;
    }
    if (type === 1) a *= 0.7;
  }
  if (type === 1 && isHero(u) && pas(u, 'mantle')) {
    const n = Math.min(5, u.ip.mant || 0);
    a *= 1 - 0.06 * n;
    u.ip.mant = Math.min(5, n + 1);
    u.ip.mantt = S.tick;
  }
  if (isHero(u)) {
    const q = HERO[u.h].taken?.(S, u, owner, a, type, f);
    if (q != null) a = q;
  }
  if (a < 0.5) return 0;
  const full = a;
  u.ld = 0;
  // Shields first
  if (u.sh > 0) {
    const v = Math.min(u.sh, a);
    u.sh -= v;
    a -= v;
    if (u.sh <= 0 && v) {
      S.ev.push({ k: 'plate', u: u.id, x: u.x, y: u.y });
      if (owner && isHero(owner)) pay(S, owner, 120);
    }
  }
  if (u.m && u.m.sh > 0) {
    for (const s of u.st) {
      if (s.k !== 'shield' || a <= 0) continue;
      const v = Math.min(s.v, a);
      s.v -= v;
      a -= v;
      if (s.v <= 0) s.t = 0;
    }
    u.st = u.st.filter((s) => s.k !== 'shield' || s.v > 0);
    mods(u);
  }
  u.hp -= a;
  if (owner && isHero(owner)) {
    if (isHero(u)) owner.dmg += full;
    if (isBuild(u)) owner.tdm += full;
    if (!f.dot) owner.lf = 0;
    if (isHero(u) && u.t !== owner.t) {
      credit(S, owner, u);
      owner.ag = sec(2.2); // towers and creeps turn on whoever hits a hero under them
      owner.agt = u.id;
    }
    // Lifesteal
    let ls = f.basic ? owner.s.ls : f.skill ? owner.s.sv + owner.s.ls * 0.3 : 0;
    if (f.basic && pas(owner, 'drink') && owner.hp < owner.mhp * 0.4) ls *= 2;
    if (u.k === K.TOWER || u.k === K.CORE) ls = 0;
    if (ls) heal(S, owner, (full * ls * (f.aoe ? 0.5 : 1)) / 100, true);
    if (f.skill && !f.proc) skillProcs(S, owner, u, f);
  }
  if (isHero(u)) {
    u.tak += full;
    u.rec = 0;
    if (f.basic && owner && owner.k !== K.TOWER && owner.k !== K.CORE) {
      if (pas(u, 'bramble')) hurt(S, u, owner, 24 + full * 0.28, 1, { proc: 1, dot: 1 });
    }
    const sp = hasSt(u, 'spite');
    if (sp && owner && !f.proc && !isBuild(owner)) hurt(S, u, owner, full * 0.25, 1, { proc: 1, dot: 1 });
    if (pas(u, 'gravel') && u.hp < u.mhp * 0.4 && u.hp > 0 && !(u.ip.grav > S.tick)) {
      u.ip.grav = S.tick + sec(60);
      shield(S, u, u, u.mhp * 0.22, 4, 'gravel');
    }
  }
  if (src) S.ev.push({ k: 'dmg', u: u.id, by: owner ? owner.id : 0, v: full, ty: type, c: f.crit ? 1 : 0, b: f.basic ? 1 : 0, d: f.dot ? 1 : 0, x: u.x, y: u.y });
  if (u.k === K.MON && owner && !u.back) {
    u.tgt = owner.id;
    u.idle = 0;
    for (const o of S.u) if (o.k === K.MON && o.cmp === u.cmp && !o.tgt && !o.back) o.tgt = owner.id;
  }
  if (u.hp <= 0) fall(S, u, owner);
  return full;
}
function skillProcs(S, u, t, f) {
  if (t.k === K.TOWER || t.k === K.CORE) return;
  if (pas(u, 'chime')) cc(S, u, t, 'slow', 1.5, 0.16);
  if (pas(u, 'cinder') && !f.dot) add(S, u, t, 'cinder', 3, 1);
  if (pas(u, 'thunder') && !(u.ip.thun > S.tick)) {
    u.ip.thun = S.tick + sec(6);
    S.ev.push({ k: 'bolt', x: t.x, y: t.y });
    hurt(S, u, t, 110 + u.s.ap * 0.3, 1, { skill: 1, proc: 1 });
  }
}
// A hero's basic attack landing.
function basic(S, u, t, mul = 1, splash = 0) {
  if (!canHit(t)) return;
  const s = u.s;
  const D = HERO[u.h];
  const o = { a: s.ad * (D.apb ? 1 : 1) + (D.apb || 0) * s.ap, mul, type: D.magic ? 1 : 0, crit: rand(S) * 100 < s.cc, x: 0, xt: 0 };
  D.basic?.(S, u, t, o, splash);
  let a = o.a * o.mul;
  if (o.crit) a *= 1 + s.cd / 100;
  if (u.ip.oath && !splash) {
    a += s.ad * 0.65;
    u.ip.oath = 0;
    u.ip.oatht = S.tick + sec(1.5);
  }
  if (!splash && pas(u, 'shears') && isHero(t) && u.ip.shr >= sec(5)) {
    a += 110 + s.ad * 0.3;
    S.ev.push({ k: 'snip', x: t.x, y: t.y });
  }
  if (isHero(t)) u.ip.shr = 0;
  const f = { basic: 1, crit: o.crit ? 1 : 0, aoe: splash };
  hurt(S, u, t, a, o.type, f);
  if (o.x) hurt(S, u, t, o.x, o.xt, { skill: 1, proc: 1 });
  if (splash || !alive(u)) return;
  if (pas(u, 'kingbreaker') && !isBuild(t) && alive(t)) hurt(S, u, t, Math.min(t.k === K.HERO ? 9999 : 60, t.hp * 0.07), 0, { basic: 1, proc: 1, dot: 1 });
  if (pas(u, 'cuts')) {
    const c = hasSt(u, 'cuts');
    add(S, u, u, 'cuts', 3, Math.min(36, (c ? c.v : 0) + 6));
  }
  if (pas(u, 'storm')) {
    u.ip.storm = (u.ip.storm || 0) + 1;
    if (u.ip.storm >= 3) {
      u.ip.storm = 0;
      let n = 0;
      for (const e of around(S, u, t.x, t.y, 4)) {
        if (n++ >= 3) break;
        S.ev.push({ k: 'arc', x: n === 1 ? u.x : t.x, y: n === 1 ? u.y : t.y, x2: e.x, y2: e.y });
        hurt(S, u, e, 90 + s.ad * 0.25, 1, { proc: 1, skill: 1 });
      }
    }
  }
  if (pas(u, 'drum') && isHero(t)) {
    const c = hasSt(u, 'drum');
    add(S, u, u, 'drum', 4, Math.min(15, (c ? c.v : 0) + 3));
  }
  if (pas(u, 'leash') && !isBuild(t)) {
    cc(S, u, t, 'slow', 1, 0.18);
    add(S, u, t, 'cut', 3, 0.4);
  }
  if (hasSt(u, 'ember') && !isBuild(t)) {
    add(S, u, t, 'burn', 2, 10 + u.lv * 3);
    cc(S, u, t, 'slow', 1, D.base.range > 3 ? 0.12 : 0.24);
  }
}
export const strike = basic;

// ---------- Gold, levels, falling ----------
export function pay(S, u, g) {
  u.gold += g;
  u.made += g;
}
export function gain(S, u, xp) {
  if (u.lv >= MAXLV) return;
  u.xp += xp;
  while (u.lv < MAXLV && u.xp >= xpNeed(u.lv)) {
    u.xp -= xpNeed(u.lv);
    u.lv++;
    u.d = 1;
    S.ev.push({ k: 'level', u: u.id, v: u.lv });
  }
  if (u.lv >= MAXLV) u.xp = 0;
}
export const points = (u) => u.lv - u.sk[0] - u.sk[1] - u.sk[2];
export const canUp = (u, i) => points(u) > 0 && (i < 2 ? u.sk[i] < 6 && u.sk[i] < Math.ceil(u.lv / 2) : u.sk[2] < 3 && u.lv >= 4 + u.sk[2] * 4);
export const mins = (S) => S.tick / (60 * TICK);

function fall(S, u, by) {
  if (isHero(u)) {
    if (pas(u, 'dawn') && !(u.ip.dawn > S.tick)) {
      u.ip.dawn = S.tick + sec(180);
      u.hp = 1;
      u.st = [];
      u.cast = null;
      u.dash = null;
      add(S, u, u, 'ut', 2.5);
      add(S, u, u, 'stun', 2.5);
      add(S, u, u, 'dawn', 2.5);
      S.ev.push({ k: 'dawn', u: u.id });
      return;
    }
    u.hp = 0;
    if (HERO[u.h].fall?.(S, u, by)) return;
    let killer = by && isHero(by) ? by : null;
    if (!killer && u.src && S.tick - u.srt < sec(10)) killer = byId(S, u.src);
    u.dead = Math.round(sec(Math.min(34, 5 + u.lv * 1.25 + mins(S) * 0.7)));
    u.kd++;
    u.st = [];
    mods(u);
    u.cast = null;
    u.dash = null;
    u.buf = null;
    u.at = 0;
    u.rec = 0;
    u.rc = [0, 0, 0];
    let bounty = 200;
    if (killer) {
      if (u.str > 1) bounty += Math.min(300, (u.str - 1) * 70);
      if (killer.str < -1) bounty += 0;
      if (u.str < -1) bounty = Math.max(90, 200 + (u.str + 1) * 35);
      if (!S.first) {
        S.first = 1;
        bounty += 100;
        S.ev.push({ k: 'first', u: killer.id });
      }
      killer.kk++;
      killer.str = killer.str > 0 ? killer.str + 1 : 1;
      S.kills[killer.t]++;
      pay(S, killer, bounty);
      gain(S, killer, 90 + u.lv * 24 + Math.max(0, u.lv - killer.lv) * 30);
      HERO[killer.h].kill?.(S, killer, u);
      if (S.tick - (killer.ko || -9999) < sec(10)) S.ev.push({ k: 'multi', u: killer.id });
      killer.ko = S.tick;
      if (hasSt(u, 'tide')) add(S, killer, killer, 'tide', 60);
      if (hasSt(u, 'ember')) add(S, killer, killer, 'ember', 60);
      killer.d = 1;
    } else S.kills[1 - u.t]++;
    u.str = u.str < 0 ? u.str - 1 : -1;
    S.ev.push({ k: 'kill', u: u.id, by: killer ? killer.id : by ? by.id : 0, v: killer ? bounty : 0, x: u.x, y: u.y, s: killer ? killer.str : 0 });
    return;
  }
  u.hp = 0;
  u.dead = 1;
  if (u.k === K.CREEP) {
    for (const h of [S.u[0], S.u[1]]) {
      if (h.t === u.t || h.dead) continue;
      const last = by && by.id === h.id;
      const near = dist(h, u) < 11;
      if (last || near) {
        gain(S, h, u.xp);
        const g = last ? u.gold : u.gold * 0.4;
        pay(S, h, g);
        if (last) h.lh++;
        S.ev.push({ k: 'gold', u: h.id, v: g, x: u.x, y: u.y, l: last ? 1 : 0 });
        if (last) HERO[h.h].farm?.(S, h, u);
      }
    }
    S.ev.push({ k: 'die', u: u.id, n: u.n, x: u.x, y: u.y, kk: u.k });
  } else if (u.k === K.MON) {
    const c = S.camp[u.cmp];
    c.up--;
    if (c.up <= 0) {
      c.at = S.tick + sec([0, 75, 75, 60, 80, 120][u.n]);
      if (u.n === MON.BOSS) S.boss[0]++;
    }
    const h = by && isHero(by) ? by : null;
    S.ev.push({ k: 'die', u: u.id, n: u.n, x: u.x, y: u.y, kk: u.k });
    if (h) {
      const g = u.gold * (pas(h, 'forage') ? 1.25 : 1);
      pay(S, h, g);
      gain(S, h, u.xp);
      h.lh++;
      S.ev.push({ k: 'gold', u: h.id, v: g, x: u.x, y: u.y, l: 1 });
      HERO[h.h].farm?.(S, h, u);
      if (u.n === MON.TIDE) add(S, h, h, 'tide', 75);
      if (u.n === MON.EMBER) add(S, h, h, 'ember', 75);
      if (u.n === MON.LURK) {
        heal(S, h, h.mhp * 0.16);
        h.mp = Math.min(h.mmp, h.mp + h.mmp * 0.16);
        add(S, h, h, 'ms', 4, 25);
      }
      if (u.n === MON.TIDE || u.n === MON.EMBER) {
        S.ev.push({ k: 'buff', u: h.id, v: u.n });
        h.d = 1;
      }
      if (u.n === MON.BOSS) {
        // The great beast gets up again on your side and walks the lane.
        S.ev.push({ k: 'bossdown', u: h.id });
        shield(S, h, h, h.mhp * 0.2, 45, 'boss');
        const e = creep(S, h.t, 4);
        S.u.push(e);
      }
    }
  } else if (isBuild(u)) {
    S.tk[1 - u.t]++;
    S.ev.push({ k: 'tower', u: u.id, t: u.t, n: u.n, x: u.x, y: u.y });
    const h = S.u[1 - u.t];
    pay(S, h, [250, 300, 0][u.n]);
    gain(S, h, 90);
    if (u.k === K.CORE && !S.over) {
      S.over = S.tick;
      S.win = 1 - u.t;
      S.ev.push({ k: 'win', t: S.win });
    }
  } else if (u.k === K.PET) {
    S.ev.push({ k: 'die', u: u.id, n: u.n, x: u.x, y: u.y, kk: u.k });
  }
}

// ---------- Finding things ----------
// Enemies of u in a circle, nearest first. Towers only if asked.
export function around(S, u, x, y, r, o = {}) {
  const out = [];
  for (const e of S.u) {
    if (e.t === u.t || !canHit(e)) continue;
    if (isBuild(e) && !o.build) continue;
    if (o.hero && !isHero(e)) continue;
    const d = len(e.x - x, e.y - y);
    if (d <= r + e.r) out.push([d, e]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1].id - b[1].id);
  return out.map((a) => a[1]);
}
// Enemies touching a thick line.
export function along(S, u, x1, y1, x2, y2, w, o = {}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l = dx * dx + dy * dy || 1;
  const out = [];
  for (const e of S.u) {
    if (e.t === u.t || !canHit(e) || (isBuild(e) && !o.build)) continue;
    const t = clamp(((e.x - x1) * dx + (e.y - y1) * dy) / l, 0, 1);
    if (len(e.x - x1 - dx * t, e.y - y1 - dy * t) <= w + e.r) out.push(e);
  }
  return out;
}
// Enemies in a fan in front.
export function fan(S, u, r, half, dx, dy, o = {}) {
  const a = atan2(dy, dx);
  return around(S, u, u.x, u.y, r, o).filter((e) => dist(e, u) < 0.8 || Math.abs(wrap(atan2(e.y - u.y, e.x - u.x) - a)) <= half);
}

// ---------- Things heroes use ----------
export function shoot(S, u, o) {
  const p = {
    id: S.next++, h: o.h, t: u.t, src: u.id, x: o.x ?? u.x, y: o.y ?? u.y, dx: o.dx ?? 0, dy: o.dy ?? 0, sp: o.sp, r: o.r ?? 0.35, left: o.left ?? 99, tg: o.tg ?? 0,
    n: o.n ?? 0, v: o.v ?? 0, lv: o.lv ?? 1, hits: [], pierce: o.pierce ?? 0, wall: o.wall ? 1 : 0, big: o.big ? 1 : 0, age: 0, acc: o.acc ?? 0, z: o.z ?? 0, dl: o.dl ?? 0, tx: o.tx ?? 0, ty: o.ty ?? 0, keep: o.keep ?? 0,
  };
  S.pr.push(p);
  return p;
}
export function zone(S, u, o) {
  const z = { id: S.next++, h: o.h, t: u.t, src: u.id, x: o.x, y: o.y, x2: o.x2 ?? o.x, y2: o.y2 ?? o.y, r: o.r, age: 0, T: Math.round(o.secs * TICK), every: o.every ? Math.round(o.every * TICK) : 0, lv: o.lv ?? 1, n: 0, v: o.v ?? 0, on: 1, f: o.f ?? 0, fol: o.fol ?? 0, hits: [] };
  S.zn.push(z);
  return z;
}
export function later(S, u, secs, h, a = {}) {
  S.tm.push({ t: Math.max(1, Math.round(secs * TICK)), h, u: u.id, a });
}
// A dash along (dx, dy). o: { h: handler, over: true to pass walls, solid: can't be stopped, ut, stop: stop at the first hero, carry }
export function dash(S, u, dx, dy, far, speed, o = {}) {
  let ex = u.x + dx * far;
  let ey = u.y + dy * far;
  if (o.over) {
    const e = landing(getMap(S.map), ex, ey, u.r + 0.05);
    ex = e.x;
    ey = e.y;
  }
  const l = len(ex - u.x, ey - u.y);
  const t = Math.max(1, Math.round((l / speed) * TICK));
  u.dash = { t, T: t, vx: (ex - u.x) / t, vy: (ey - u.y) / t, h: o.h ?? '', over: o.over ? 1 : 0, solid: o.solid ? 1 : 0, stop: o.stop ? 1 : 0, hop: o.hop ?? 0, lv: o.lv ?? 1, hits: [], w: o.w ?? 0.9, n: o.n ?? 0 };
  u.at = 0;
  if (l > 0.01) u.f = atan2(dy, dx);
}
export function blink(S, u, x, y) {
  const e = landing(getMap(S.map), x, y, u.r + 0.05);
  S.ev.push({ k: 'blink', u: u.id, x: u.x, y: u.y, x2: e.x, y2: e.y });
  u.x = e.x;
  u.y = e.y;
  u.dash = null;
}
export function pet(S, u, o) {
  const p = {
    id: S.next++, k: K.PET, t: u.t, own: u.id, n: o.n, x: o.x, y: o.y, r: o.r ?? 0.45, f: u.f, hp: o.hp, mhp: o.hp, s: { ar: o.ar ?? 20, mr: o.mr ?? 20, ms: o.ms ?? 5, range: o.range ?? 1.4, ad: o.ad }, m: null, st: [],
    life: Math.round(o.secs * TICK), age: 0, tgt: 0, ac: 0, at: 0, att: 0, atw: 0, atn: 0, vis: 0, ld: 9999, dead: 0, rate: o.rate ?? 1, hug: o.hug ?? 0, lv: o.lv ?? 1, z: 0, br: 0, mv: 0, ghost: o.ghost ?? 0, xt: 0,
  };
  mods(p);
  if (o.ghost) p.m.ut = 1;
  S.u.push(p);
  return p;
}
export const val = (sk, key, lv) => {
  const v = sk.n[key];
  return Array.isArray(v) ? (v.length > 2 ? v[Math.min(v.length, lv) - 1] : v[0] + v[1] * (lv - 1)) : v;
};
// A skill's damage: its own number at this level plus its share of attack and magic power.
export const power = (u, sk, key, lv) => {
  const r = sk.r && sk.r[key];
  return val(sk, key, lv) + (r ? (r.ad || 0) * u.s.ad + (r.ap || 0) * u.s.ap + (r.hp || 0) * u.mhp : 0);
};

// ---------- Creeps ----------
function creep(S, t, n) {
  const m = mins(S);
  const g = 1 + m * 0.11 + Math.max(0, m - 3.5) * 0.24;
  const B = [
    { hp: 640, ad: 28, as: 0.8, range: 1.1, ar: 8, gold: 42, xp: 34, r: 0.42, ms: 3.3 },
    { hp: 410, ad: 46, as: 0.8, range: 4.6, ar: 2, gold: 36, xp: 30, r: 0.4, ms: 3.3 },
    { hp: 900, ad: 78, as: 0.6, range: 5.6, ar: 16, gold: 70, xp: 46, r: 0.55, ms: 3.3 },
    { hp: 1900, ad: 120, as: 0.8, range: 1.4, ar: 28, gold: 60, xp: 50, r: 0.62, ms: 3.5 },
    { hp: 4600, ad: 210, as: 0.6, range: 1.9, ar: 45, gold: 120, xp: 90, r: 0.95, ms: 3.2 },
  ][n];
  const sx = t ? 1 : -1;
  const u = {
    id: S.next++, k: K.CREEP, n, t, x: sx * (BASE_X - 2.4), y: 0, r: B.r, f: t ? Math.fround(3.140625) : 0, hp: B.hp * g, mhp: B.hp * g, s: { ar: B.ar + m * 1.2, mr: B.ar, ms: B.ms * (1 + Math.min(0.35, Math.max(0, m - 7) * 0.06)), range: B.range, ad: B.ad * g },
    m: null, st: [], as: B.as, tgt: 0, ac: 0, at: 0, att: 0, atw: 0, atn: 0, vis: 0, gold: Math.round(B.gold * (1 + m * 0.02)), xp: B.xp, ld: 9999, dead: 0, sw: 0, z: 0, br: 0, mv: 0, lane: 0,
  };
  mods(u);
  return u;
}
function waves(S) {
  const every = sec(25);
  const start = sec(10);
  if (S.tick < start) return;
  const t = (S.tick - start) % every;
  const w = Math.floor((S.tick - start) / every);
  if (t === 0) {
    S.wave = w + 1;
    if (w === 0) S.ev.push({ k: 'wave' });
  }
  // melee, melee, ranged, ranged, (siege every third wave)
  const step = sec(0.75);
  if (t % step) return;
  const i = t / step;
  const lost = [0, 0];
  for (const b of S.u) if (b.k === K.TOWER && b.dead) lost[b.t] |= 1 << b.n;
  for (let team = 0; team < 2; team++) {
    const up = lost[1 - team] === 3;
    const list = [up ? 3 : 0, 0, 1, 1];
    if (w % 3 === 2 || lost[1 - team]) list.splice(2, 0, 2); // the ram comes with every wave once a tower has fallen
    if (mins(S) > 5.5) list.push(3);
    if (i < list.length) {
      const c = creep(S, team, list[i]);
      c.lane = (i % 2 ? 1 : -1) * (0.7 + (i % 3) * 0.35) * (team ? -1 : 1);
      c.y = c.lane;
      S.u.push(c);
    }
  }
}
const MB = [
  null,
  { hp: 1500, ad: 74, as: 0.7, range: 1.5, ar: 20, gold: 70, xp: 85, r: 0.75 },
  { hp: 1500, ad: 80, as: 0.7, range: 1.5, ar: 20, gold: 70, xp: 85, r: 0.75 },
  { hp: 720, ad: 40, as: 0.9, range: 1.2, ar: 8, gold: 38, xp: 42, r: 0.5 },
  { hp: 1100, ad: 0, as: 0.5, range: 1.2, ar: 16, gold: 60, xp: 60, r: 0.6 },
  { hp: 5000, ad: 160, as: 0.55, range: 2.6, ar: 34, gold: 180, xp: 230, r: 1.35 },
];
function camps(S) {
  S.camp.forEach((c, i) => {
    if (c.up > 0 || S.tick < c.at) return;
    if (c.k === MON.BOSS && S.tick < sec(180)) return;
    const B = MB[c.k];
    const m = mins(S);
    const g = 1 + m * 0.11;
    const n = c.k === MON.PACK ? 2 : 1;
    for (let j = 0; j < n; j++) {
      const ox = n > 1 ? (j ? 0.95 : -0.95) : 0;
      const u = {
        id: S.next++, k: K.MON, n: c.k, t: 2, x: c.x + ox, y: c.y + (j ? 0.35 : 0), hx: c.x + ox, hy: c.y + (j ? 0.35 : 0), r: B.r, f: c.y > 0 ? -1.5 : 1.5, hp: B.hp * g, mhp: B.hp * g, s: { ar: B.ar + m, mr: B.ar + m, ms: 4.2, range: B.range, ad: B.ad * g },
        m: null, st: [], as: B.as, tgt: 0, ac: 0, at: 0, att: 0, atw: 0, atn: 0, vis: 0, gold: Math.round(B.gold * (1 + m * 0.03)), xp: Math.round(B.xp * (1 + m * 0.05)), ld: 9999, dead: 0, cmp: i, back: 0, idle: 0, z: 0, br: 0, mv: 0, sl: 0,
      };
      mods(u);
      S.u.push(u);
    }
    c.up = n;
    if (c.k === MON.BOSS) S.ev.push({ k: 'bossup' });
  });
}

// ---------- One attack, shared by everything that has one ----------
// at: 0 ready, 1 winding up, 2 swinging back
function startAttack(S, u, t, rate, wind) {
  const T = TICK / rate;
  u.at = 1;
  u.atw = Math.max(2, Math.round(T * wind));
  u.att = u.atw;
  u.ac = Math.round(T);
  u.atid = t.id;
  u.atn = (u.atn + 1) % 60;
  u.f = atan2(t.y - u.y, t.x - u.x);
  S.ev.push({ k: 'atk', u: u.id, n: u.atn, T: u.ac, w: u.atw, tg: t.id });
}
const inReach = (u, t, r) => dist(u, t) <= r + t.r;

// Who an attack button picks: 1 anyone (heroes first), 2 creeps and monsters, 3 towers.
export function pick(S, u, mode, reach) {
  let best = null;
  let bs = 1e9;
  for (const e of S.u) {
    if (e.t === u.t || !canHit(e) || !seen(e, u.t)) continue;
    const b = isBuild(e);
    if (b && shut(S, e)) continue;
    if (mode === 2 && (b || isHero(e))) continue;
    if (mode === 3 && !b) continue;
    const d = dist(e, u) - e.r;
    if (d > reach) continue;
    let s = d;
    if (isHero(e)) s -= 100 - (e.hp / e.mhp) * 0.5;
    else if (b) s += 4;
    else if (e.k === K.MON && !e.tgt) s += 6;
    else if (e.hp < u.s.ad * 0.95) s -= 3; // the one you can finish
    if (mode === 2 && e.k !== K.MON) s += (e.hp / e.mhp) * 2;
    if (s < bs) {
      bs = s;
      best = e;
    }
  }
  return best;
}

// ---------- Heroes ----------
export function skillOf(u, i) {
  return HERO[u.h].skills[i + 1];
}
export const cooldown = (u, i, lv) => {
  const sk = skillOf(u, i);
  const c = sk.cd.length > 2 ? sk.cd[Math.min(sk.cd.length, lv) - 1] : sk.cd[0] + sk.cd[1] * (lv - 1);
  return Math.round(sec(c) * (1 - u.s.cdr / 100));
};
export const manaCost = (u, i, lv) => {
  const sk = skillOf(u, i);
  const c = sk.mp ? sk.mp[0] + (sk.mp[1] || 0) * (lv - 1) : 0;
  return hasSt(u, 'tide') ? c * 0.7 : c;
};
// Why a skill can't be used now ('' when it can).
export function blocked(S, u, i) {
  if (u.dead) return 'dead';
  if (i < 3) {
    if (!u.sk[i]) return 'locked';
    if (u.rc[i] > 0) return skillOf(u, i).rcfree || !(u.m.stun || u.m.sil) ? '' : 'held';
    if (u.cd[i] > 0) return 'cooling';
    if (u.mp < manaCost(u, i, u.sk[i])) return 'mana';
    if (u.m.stun || u.m.sil) return 'held';
    if (u.m.ground && skillOf(u, i).moves) return 'held';
    return '';
  }
  if (u.cd[i] > 0) return 'cooling';
  if (i === 3) return u.m.stun && SPELLS[u.sp].key !== 'shake' ? 'held' : '';
  if (i === 4) return u.m.stun || !hasActive(u) ? 'held' : '';
  return '';
}
export const hasActive = (u) => {
  for (const n of u.inv) if (n && byN(n).act) return n;
  return 0;
};
function useSpell(S, u, ax, ay, tg) {
  const sp = SPELLS[u.sp];
  let dx = ax - u.x;
  let dy = ay - u.y;
  const l = len(dx, dy);
  if (l > 0.01) {
    dx /= l;
    dy /= l;
  } else {
    dx = cos(u.f);
    dy = sin(u.f);
  }
  switch (sp.key) {
    case 'skip':
      if (u.m.ground || u.m.root) return false;
      blink(S, u, u.x + dx * Math.min(4, Math.max(1.5, l)), u.y + dy * Math.min(4, Math.max(1.5, l)));
      break;
    case 'gust':
      add(S, u, u, 'ms2', 5, 45);
      drop(u, 'slow');
      add(S, u, u, 'light', 5);
      break;
    case 'mend':
      u.st = u.st.filter((s) => s.k !== 'burn' && s.k !== 'cinder' && s.k !== 'bleed');
      heal(S, u, u.mhp * 0.14);
      break;
    case 'shake':
      u.st = u.st.filter((s) => !HOLD[s.k] && s.k !== 'chill' && s.k !== 'ground');
      add(S, u, u, 'free', 1.2);
      break;
    case 'ward':
      shield(S, u, u, 420 + 65 * u.lv, 4, 'ward');
      break;
    case 'spite':
      add(S, u, u, 'spite', 3);
      add(S, u, u, 'dr2', 3, 0.35);
      break;
    case 'reap': {
      let t = byId(S, tg);
      if (!t || !isHero(t) || t.t === u.t || !canHit(t) || dist(t, u) > 5.6) t = around(S, u, u.x, u.y, 5, { hero: 1 }).find((e) => seen(e, u.t));
      if (!t) return false;
      S.ev.push({ k: 'reap', x: t.x, y: t.y, u: t.id });
      hurt(S, u, t, 120 + 25 * u.lv + (t.mhp - t.hp) * 0.13, 2, { proc: 1 });
      break;
    }
    case 'cull': {
      let t = byId(S, tg);
      if (!t || isHero(t) || isBuild(t) || !canHit(t) || t.t === u.t || dist(t, u) > 5) t = around(S, u, u.x, u.y, 4).filter((e) => !isHero(e)).sort((a, b) => b.mhp - a.mhp || a.id - b.id)[0];
      if (!t) return false;
      S.ev.push({ k: 'cull', x: t.x, y: t.y });
      hurt(S, u, t, 520 + 80 * u.lv, 2, { proc: 1 });
      if (t.dead) heal(S, u, u.mhp * 0.08);
      break;
    }
  }
  u.cd[3] = u.cdm[3] = sec(sp.cd);
  S.ev.push({ k: 'spell', u: u.id, v: u.sp });
  return true;
}
function useItem(S, u) {
  const it = byN(hasActive(u));
  if (it.p === 'stillwater') {
    u.cast = null;
    u.dash = null;
    add(S, u, u, 'ut', 2);
    add(S, u, u, 'stun', 2);
    add(S, u, u, 'still', 2);
  }
  u.cd[4] = u.cdm[4] = sec(it.act);
  S.ev.push({ k: 'use', u: u.id, v: it.n });
}
function tryCast(S, u, a) {
  const i = a[0] - 1;
  if (i === 3) return useSpell(S, u, a[1], a[2], a[3]);
  if (i === 4) return useItem(S, u);
  const sk = skillOf(u, i);
  const lv = u.sk[i];
  let ax = a[1];
  let ay = a[2];
  let dx = ax - u.x;
  let dy = ay - u.y;
  let l = len(dx, dy);
  if (l < 0.05) {
    dx = cos(u.f);
    dy = sin(u.f);
    l = 0;
  } else {
    dx /= l;
    dy /= l;
  }
  const again = u.rc[i] > 0;
  if (again && sk.re) {
    const w = sk.rewind ?? 0;
    if (!sk.re(S, u, lv, { ax, ay, dx, dy, l, tg: a[3] })) return false;
    S.ev.push({ k: 'recast', u: u.id, s: i, x: u.x, y: u.y, w });
    return true;
  }
  let tg = null;
  if (sk.cast === 'unit') {
    tg = byId(S, a[3]);
    const R = sk.range + 0.9;
    if (!tg || tg.t === u.t || !canHit(tg) || !seen(tg, u.t) || dist(tg, u) > R + tg.r || (sk.heroes && !isHero(tg)) || isBuild(tg)) {
      const list = around(S, u, u.x, u.y, sk.range, { hero: sk.heroes }).filter((e) => seen(e, u.t));
      tg = list.find(isHero) || list[0];
    }
    if (!tg) return false;
    ax = tg.x;
    ay = tg.y;
    dx = ax - u.x;
    dy = ay - u.y;
    l = len(dx, dy) || 1;
    dx /= l;
    dy /= l;
  }
  if (sk.cast === 'point' && l > sk.range) {
    ax = u.x + dx * sk.range;
    ay = u.y + dy * sk.range;
    l = sk.range;
  }
  if (sk.check && !sk.check(S, u, { ax, ay, dx, dy, l, tg })) return false;
  u.mp -= manaCost(u, i, lv);
  if (!sk.hold) u.cd[i] = u.cdm[i] = Math.max(1, cooldown(u, i, lv));
  if (sk.cast !== 'self') u.f = atan2(dy, dx);
  const c = { s: i, t: 0, T: Math.max(0, sec(sk.wind ?? 0.2)), ax, ay, dx, dy, l, tg: tg ? tg.id : 0, lv, go: 0, mv: sk.walk ? 1 : 0, solid: sk.solid ? 1 : 0, E: Math.max(0, sec((sk.wind ?? 0.2) + (sk.tail ?? 0.12))) };
  u.at = 0;
  u.rec = 0;
  if (hasSt(u, 'inv') && !sk.quiet) drop(u, 'inv');
  if (hasSt(u, 'camo') && !sk.quiet) drop(u, 'camo');
  S.ev.push({ k: 'cast', u: u.id, s: i, x: u.x, y: u.y, ax, ay, T: c.T, E: c.E });
  if (pas(u, 'oath') && !(u.ip.oatht > S.tick)) u.ip.oath = 1;
  HERO[u.h].used?.(S, u, i);
  u.cast = c;
  if (c.T === 0) fire(S, u);
  return true;
}
function fire(S, u) {
  const c = u.cast;
  c.go = 1;
  const sk = skillOf(u, c.s);
  S.ev.push({ k: 'fire', u: u.id, s: c.s, x: u.x, y: u.y, ax: c.ax, ay: c.ay });
  sk.fire(S, u, c.lv, { ...c, tgt: byId(S, c.tg) });
}

// The shop: what buying costs now and which held parts it uses.
export function plan(u, it) {
  const inv = u.inv.slice();
  const use = [];
  const need = (x) => {
    let c = x.cost - x.sum;
    for (const f of x.from) {
      const n = ITEM[f].n;
      const at = inv.indexOf(n);
      if (at >= 0) {
        inv[at] = 0;
        use.push(at);
      } else c += need(ITEM[f]);
    }
    return c;
  };
  const cost = need(it);
  return { cost, use };
}
export function canBuy(u, it) {
  const p = plan(u, it);
  if (u.gold < p.cost) return 'gold';
  if (it.boot && u.inv.some((n, i) => n && byN(n).boot && !p.use.includes(i))) return 'boot';
  if (it.tier === 3 && u.inv.includes(it.n)) return 'have';
  if (!p.use.length && !u.inv.includes(0)) return 'full';
  return '';
}
function buy(S, u, n) {
  const it = byN(n);
  if (!it || canBuy(u, it)) return;
  const p = plan(u, it);
  u.gold -= p.cost;
  for (const i of p.use) u.inv[i] = 0;
  u.inv[p.use.length ? Math.min(...p.use) : u.inv.indexOf(0)] = n;
  u.d = 1;
  if (it.p === 'clock' && u.ip.clock == null) u.ip.clock = 0;
  S.ev.push({ k: 'buy', u: u.id, v: n });
}
export const worth = (n) => Math.floor(byN(n).cost * 0.6);

// A side's orders for one step: { m: way to walk (0..127) or -1, a: attack held (0 no, 1 any, 2 creeps, 3 towers), t: who is locked, x: one act }
// x: [1..3 skill, 4 spell, 5 item, with aim x, y and target id] [10 buy n] [11 sell slot] [12 raise skill i] [13 recall] [14 give up] [15 emote n]
export const IDLE = { m: -1, a: 0, t: 0, x: null };
function orders(S, u, c) {
  const x = c.x;
  if (x) {
    if (x[0] === 10) buy(S, u, x[1]);
    else if (x[0] === 11) {
      const n = u.inv[x[1]];
      if (n) {
        u.inv[x[1]] = 0;
        u.gold += worth(n);
        u.d = 1;
        S.ev.push({ k: 'sell', u: u.id });
      }
    } else if (x[0] === 12) {
      if (canUp(u, x[1])) {
        u.sk[x[1]]++;
        u.d = 1;
        S.ev.push({ k: 'learn', u: u.id, s: x[1] });
      }
    } else if (x[0] === 13) {
      if (!u.dead && !u.m.stun && !u.rec && !u.cast && u.ld > 15) {
        u.rec = RECALL;
        S.ev.push({ k: 'recall', u: u.id });
      }
    } else if (x[0] === 14) {
      S.over = S.tick;
      S.win = 1 - u.t;
      S.ev.push({ k: 'win', t: S.win, q: 1 });
    } else if (x[0] === 15) S.ev.push({ k: 'emote', u: u.id, v: x[1] });
    else if (x[0] <= 5 && !u.dead) {
      u.buf = [x[0], x[1], x[2], x[3] || 0, 9];
      u.rec = 0;
    }
  }
}
const canAct = (u) => !u.dead && !u.m.stun;

function heroStep(S, u, c) {
  const M = getMap(S.map);
  const D = HERO[u.h];
  if (u.d) refresh(S, u);
  u.ld++;
  u.lf++;
  if (u.ip.shr == null) u.ip.shr = 0;
  u.ip.shr++;
  if (u.ag > 0) u.ag--;
  for (let i = 0; i < 5; i++) if (u.cd[i] > 0) u.cd[i]--;
  for (let i = 0; i < 3; i++)
    if (u.rc[i] > 0 && --u.rc[i] === 0) {
      skillOf(u, i).lapse?.(S, u);
      if (skillOf(u, i).hold) u.cd[i] = u.cdm[i] = cooldown(u, i, u.sk[i]);
    }
  orders(S, u, c);
  if (S.tick % 6 === 0 && S.tick > sec(10)) pay(S, u, 0.62);
  if (u.dead) {
    if (--u.dead === 0) {
      u.x = u.t ? HOME_X : -HOME_X;
      u.y = 0;
      u.f = u.t ? Math.fround(3.140625) : 0;
      u.hp = u.mhp;
      u.mp = u.mmp;
      u.st = [];
      mods(u);
      u.src = 0;
      u.p.back = 1;
      D.init?.(S, u, true);
      S.ev.push({ k: 'rise', u: u.id });
    }
    return;
  }
  // Mending
  const home = len(u.x - (u.t ? HOME_X : -HOME_X), u.y) < 5.2;
  if (S.tick % 15 === 0) {
    heal(S, u, u.s.hpr * 0.5 * (home ? 1 : 1), true);
    u.mp = Math.min(u.mmp, u.mp + u.s.mpr * 0.5);
    if (home) {
      heal(S, u, u.mhp * 0.09, true);
      u.mp = Math.min(u.mmp, u.mp + u.mmp * 0.09);
    }
    if (pas(u, 'heartwood') && u.ld > sec(6)) heal(S, u, u.mhp * 0.01, true);
    if (pas(u, 'ember')) for (const e of around(S, u, u.x, u.y, 2.6)) hurt(S, u, e, (28 + u.mhp * 0.013) * 0.5 * (e.k === K.HERO ? 1 : 1.3), 1, { dot: 1 });
    if (pas(u, 'bulwark')) for (const e of around(S, u, u.x, u.y, 5, { hero: 1 })) add(S, u, e, 'chill', 0.7, 0.25);
    if (pas(u, 'seal')) for (const e of around(S, u, u.x, u.y, 6, { hero: 1 })) add(S, u, e, 'cut', 0.7, 0.45);
  }
  if (S.tick % sec(60) === 0 && pas(u, 'clock') && u.ip.clock < 8) {
    u.ip.clock++;
    u.d = 1;
  }
  if (u.ip.mant && S.tick - u.ip.mantt > sec(5)) u.ip.mant = 0;
  D.tick?.(S, u, c);
  if (u.dead) return;
  // Recall
  if (u.rec > 0) {
    if (c.m >= 0 || c.a) u.rec = 0;
    else if (--u.rec === 0) {
      S.ev.push({ k: 'homed', u: u.id, x: u.x, y: u.y });
      u.x = u.t ? HOME_X : -HOME_X;
      u.y = 0;
      u.f = u.t ? Math.fround(3.140625) : 0;
    }
    if (u.rec === 0) S.ev.push({ k: 'halt', u: u.id });
  }
  // Skills
  if (u.buf) {
    const i = u.buf[0] - 1;
    const free = !u.cast || (u.cast.go && u.cast.s !== i) || skillOf2(u, i)?.any;
    if (!blocked(S, u, i) && free && !(u.dash && !skillOf2(u, i)?.any) && tryCast(S, u, u.buf)) u.buf = null;
    else if (--u.buf[4] <= 0) u.buf = null;
  }
  u.mv = 0;
  if (u.dash) {
    dashStep(S, u, M);
  }
  if (u.cast) {
    const k = u.cast;
    k.t++;
    if (!k.go && k.t >= k.T) fire(S, u);
    if (u.cast === k && k.t >= k.E) u.cast = null;
    if (u.cast && !(u.cast.mv || (u.cast.go && c.m >= 0))) {
      return;
    }
  }
  if (!canAct(u) || u.dash) {
    if (u.at === 1) u.at = 0;
    return;
  }
  if (u.ac > 0) u.ac--;
  // Attack
  const rng = attackRange(u);
  if (u.at === 1) {
    const t = byId(S, u.atid);
    if (!canHit(t) || !seen(t, u.t) || dist(u, t) > rng + t.r + 1.6) {
      u.at = 0;
      u.ac = 0;
    } else if (c.m >= 0 && !c.a && u.att > 2) {
      u.at = 0;
      u.ac = 0;
    } else {
      u.f = atan2(t.y - u.y, t.x - u.x);
      if (--u.att <= 0) {
        u.at = 0;
        u.lf = 0;
        if (hasSt(u, 'inv')) drop(u, 'inv');
        if (hasSt(u, 'camo')) drop(u, 'camo');
        if (D.attack) D.attack(S, u, t);
        else if (D.shot) shoot(S, u, { h: 'basic', tg: t.id, sp: D.shot, r: 0.2, n: u.atn, z: 1 });
        else {
          S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y });
          basic(S, u, t);
        }
      }
      return;
    }
  }
  let walk = c.m >= 0;
  let vx = walk ? DX[c.m] : 0;
  let vy = walk ? DY[c.m] : 0;
  if (c.a && !u.rec) {
    let t = byId(S, c.t);
    if (!t || t.t === u.t || !canHit(t) || !seen(t, u.t) || (isBuild(t) && shut(S, t))) t = pick(S, u, c.a, rng + (walk ? 0 : 3.2)) || (c.a > 1 ? pick(S, u, 1, rng) : null);
    if (t) {
      if (inReach(u, t, rng)) {
        if (u.ac <= 0) {
          startAttack(S, u, t, attackRate(u), D.wind ?? 0.32);
          return;
        }
        if (!walk) u.f = atan2(t.y - u.y, t.x - u.x);
      } else if (!walk) {
        const l = dist(u, t) || 1;
        vx = (t.x - u.x) / l;
        vy = (t.y - u.y) / l;
        walk = true;
      }
    }
  }
  if (walk && !u.m.root) {
    let sp = speedOf(u) * DT;
    if (hasSt(u, 'light')) sp = Math.max(sp, u.s.ms * (1 + (u.s.msp + u.m.ms) / 100) * DT);
    u.x += vx * sp;
    u.y += vy * sp;
    u.f = atan2(vy, vx);
    u.mv = 1;
    u.rec = 0;
  }
}
const skillOf2 = (u, i) => (i < 3 ? skillOf(u, i) : { any: 1 });
function dashStep(S, u, M) {
  const d = u.dash;
  u.x += d.vx;
  u.y += d.vy;
  if (!d.over && unstick(M, u, u.r) && len(d.vx, d.vy) > 0) {
    // sliding along a wall: keep going, it costs distance
  }
  d.t--;
  const H = TM[d.h];
  if (H) H(S, u, d);
  if (u.dash !== d) return;
  if (d.t <= 0) {
    u.dash = null;
    const e = TM[`${d.h}End`];
    if (e) e(S, u, d);
  }
}

// ---------- Lane creeps, monsters, pets ----------
function shove(u, dx, dy, sp) {
  const l = len(dx, dy);
  if (l < 1e-4) return;
  u.x += (dx / l) * sp;
  u.y += (dy / l) * sp;
  u.f = atan2(dy, dx);
  u.mv = 1;
}
function swing(S, u, t, rate) {
  if (u.at === 1) {
    if (!canHit(t)) {
      u.at = 0;
      return true;
    }
    u.f = atan2(t.y - u.y, t.x - u.x);
    if (--u.att <= 0) {
      u.at = 0;
      if (u.s.range > 3) shoot(S, u, { h: 'creep', tg: t.id, sp: u.n === 2 ? 9 : 11, r: 0.2, n: u.n, z: 1 });
      else {
        S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y });
        blow(S, u, t);
      }
    }
    return true;
  }
  if (inReach(u, t, u.s.range) && u.ac <= 0) {
    startAttack(S, u, t, rate, 0.4);
    return true;
  }
  return inReach(u, t, u.s.range);
}
function blow(S, u, t) {
  let a = u.s.ad;
  if (u.k === K.CREEP) {
    if (isHero(t)) a *= 0.75;
    if (isBuild(t)) a *= u.n === 2 ? 1.5 : u.n === 4 ? 1.6 : 0.8;
    if (t.k === K.CREEP && u.n < 4) a *= 1.1;
  }
  hurt(S, u, t, a, 0, { basic: 1 });
}
function creepStep(S, u) {
  u.ld++;
  u.mv = 0;
  if (u.ac > 0) u.ac--;
  if (u.m.stun) {
    u.at = 0;
    return;
  }
  let t = byId(S, u.tgt);
  if (t && (!canHit(t) || !seen(t, u.t) || dist(t, u) > 7 || (isBuild(t) && shut(S, t)))) {
    t = null;
    u.tgt = 0;
  }
  if (u.sw > 0 && --u.sw === 0 && t && isHero(t)) t = null; // an aggro on a hero wears off
  if (!t || S.tick % 8 === u.id % 8) {
    // A hero hitting your hero nearby comes first, then creeps, then towers, then a hero just standing there.
    const h = S.u[1 - u.t];
    if (h.ag > 0 && h.agt === S.u[u.t].id && canHit(h) && seen(h, u.t) && dist(h, u) < 4.6 && !u.at) {
      t = h;
      u.sw = sec(2.4);
    } else if (!t || (isHero(t) && !u.sw)) {
      let bs = 1e9;
      let b = null;
      for (const e of S.u) {
        if (e.t === u.t || e.t === 2 || !canHit(e) || !seen(e, u.t)) continue;
        if (isBuild(e) && shut(S, e)) continue;
        const d = dist(e, u) - e.r;
        if (d > 5.8) continue;
        const s = d + (isHero(e) ? 3.5 : isBuild(e) ? 1.6 : 0);
        if (s < bs) {
          bs = s;
          b = e;
        }
      }
      t = b;
    }
    u.tgt = t ? t.id : 0;
  }
  if (t) {
    if (swing(S, u, t, u.as * (1 - u.m.chill))) return;
    if (!u.m.root) shove(u, t.x - u.x, t.y - u.y, u.s.ms * DT * (1 - u.m.slow));
    return;
  }
  u.at = 0;
  if (u.m.root) return;
  const way = u.t ? -1 : 1;
  const gx = way * BASE_X - u.x;
  // Walk the lane, keeping to their own file, and round a standing tower.
  let ty = u.lane - u.y;
  for (const b of S.u) if (isBuild(b) && !b.dead && b.t === u.t && Math.abs(b.x - u.x) < 2.6 && (b.x - u.x) * way > -0.6) ty = (u.lane < 0 ? -2.1 : 2.1) - u.y;
  shove(u, Math.sign(gx) * 1, clamp(ty * 0.8, -0.9, 0.9), u.s.ms * DT * (1 - u.m.slow));
}
function monStep(S, u) {
  u.ld++;
  u.mv = 0;
  if (u.ac > 0) u.ac--;
  if (u.m.stun) {
    u.at = 0;
    return;
  }
  let t = byId(S, u.tgt);
  const far = len(u.x - u.hx, u.y - u.hy);
  const leash = u.n === MON.BOSS ? 5.5 : 6.5;
  if (u.back || (u.tgt && (!canHit(t) || far > leash || dist(t, u) > 9 || !seen(t, 2)))) {
    // Give up and walk home, mending on the way.
    u.back = 1;
    u.tgt = 0;
    u.at = 0;
    u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.2 * DT);
    if (far > 0.25) shove(u, u.hx - u.x, u.hy - u.y, 6 * DT);
    else if (u.hp >= u.mhp) u.back = 0;
    return;
  }
  if (u.n === MON.LURK) {
    // It only runs.
    if (u.tgt && t) {
      const a = S.tick * 0.02 + u.id;
      let dx = u.x - t.x + (u.hx - u.x) * 0.55 + cos(wrap(a)) * 0.6;
      let dy = u.y - t.y + (u.hy - u.y) * 0.55 + sin(wrap(a)) * 0.6;
      shove(u, dx, dy, 3.4 * DT * (1 - u.m.slow) * (u.m.root ? 0 : 1));
    } else {
      const a = S.tick * 0.006 + u.id;
      const gx = u.hx + cos(wrap(a)) * 2.2;
      const gy = u.hy + sin(wrap(a * 2)) * 1.1;
      if (len(gx - u.x, gy - u.y) > 0.2) shove(u, gx - u.x, gy - u.y, 1.3 * DT);
    }
    return;
  }
  if (!t) return;
  if (u.n === MON.BOSS) {
    // Every few blows it slams the ground: a circle to step out of.
    if (u.sl > 0) {
      if (--u.sl === 0) {
        S.ev.push({ k: 'slam', x: u.x, y: u.y, r: 3.6 });
        for (const e of S.u) if (e.t !== 2 && canHit(e) && !isBuild(e) && dist(e, u) < 3.6 + e.r) {
          hurt(S, u, e, u.s.ad * 1.5, 0, {});
          cc(S, u, e, 'air', 0.7);
        }
        u.ac = sec(0.9);
      }
      return;
    }
    if (u.ac <= 0 && !u.at && u.atn % 4 === 3 && dist(t, u) < 4.5) {
      u.sl = sec(1.05);
      u.atn++;
      S.ev.push({ k: 'slamup', x: u.x, y: u.y, r: 3.6, T: u.sl, u: u.id });
      return;
    }
  }
  if (swing(S, u, t, u.as * (1 - u.m.chill))) return;
  if (!u.m.root) shove(u, t.x - u.x, t.y - u.y, u.s.ms * DT * (1 - u.m.slow));
}
function towerStep(S, u) {
  u.ld++;
  if (u.hot > 0) u.hot--;
  if (u.ac > 0) u.ac--;
  if (u.dead) return;
  if (mins(S) > 13 && S.tick % 30 === 0) {
    u.hp -= u.mhp * 0.004 * (1 + (mins(S) - 13) * 0.5);
    if (u.hp <= 0 && !shut(S, u)) {
      fall(S, u, S.u[S.kills[0] === S.kills[1] ? 1 - u.t : S.kills[0] > S.kills[1] ? 0 : 1].t !== u.t ? S.u[1 - u.t] : null);
      return;
    }
    u.hp = Math.max(1, u.hp);
  }
  const R = u.k === K.CORE ? 7.4 : 7;
  let t = byId(S, u.tgt);
  const h = S.u[1 - u.t];
  if (t && (!canHit(t) || dist(t, u) > R + t.r || !seen(t, u.t))) t = null;
  // Hit a hero beside their tower and the tower turns on you.
  if (h.ag > 0 && h.agt === S.u[u.t].id && canHit(h) && seen(h, u.t) && dist(h, u) <= R + h.r) t = h;
  if (!t) {
    let bs = 1e9;
    for (const e of S.u) {
      if (e.t === u.t || e.t === 2 || isBuild(e) || !canHit(e) || !seen(e, u.t)) continue;
      const d = dist(e, u);
      if (d > R + e.r) continue;
      const s = d + (isHero(e) ? 100 : e.k === K.PET ? 0 : 0);
      if (s < bs) {
        bs = s;
        t = e;
      }
    }
  }
  const id = t ? t.id : 0;
  if (id !== u.tgt) {
    u.tgt = id;
    u.tt = 0;
    if (t && isHero(t)) {
      S.ev.push({ k: 'aim', u: u.id, tg: id });
      u.ac = Math.max(u.ac, sec(0.45));
    }
  }
  if (t && u.ac <= 0) {
    u.ac = sec(1.05);
    shoot(S, u, { h: 'tower', tg: t.id, sp: 15, r: 0.3, n: u.tt, z: u.k === K.CORE ? 5 : 4 });
    S.ev.push({ k: 'tshot', u: u.id, tg: t.id });
    u.tt = Math.min(6, u.tt + 1);
  }
}
function petStep(S, u) {
  const o = byId(S, u.own);
  u.age++;
  u.mv = 0;
  u.ld++;
  if (u.ac > 0) u.ac--;
  if (--u.life <= 0 || !o || (o.dead && u.hug !== 2)) {
    if (!u.dead) {
      u.dead = 1;
      S.ev.push({ k: 'petgone', u: u.id, n: u.n, x: u.x, y: u.y });
    }
    return;
  }
  const F = TM[`pet_${u.n}`];
  if (F) F(S, u, o);
}
// Pets share this: chase t and hit it on a beat.
export function chase(S, u, t, onHit) {
  if (u.m.stun) {
    u.at = 0;
    return;
  }
  if (u.at === 1) {
    if (!canHit(t)) {
      u.at = 0;
      return;
    }
    u.f = atan2(t.y - u.y, t.x - u.x);
    if (--u.att <= 0) {
      u.at = 0;
      onHit(t);
    }
    return;
  }
  if (inReach(u, t, u.s.range)) {
    if (u.ac <= 0) startAttack(S, u, t, u.rate, 0.35);
    return;
  }
  if (!u.m.root && u.s.ms) shove(u, t.x - u.x, t.y - u.y, u.s.ms * DT * (1 - u.m.slow));
}
export { shove };

// ---------- Shots ----------
PR.basic = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    if (!u) return;
    S.ev.push({ k: 'hit', u: t.id, by: u.id, x: t.x, y: t.y, p: 1 });
    HERO[u.h].land ? HERO[u.h].land(S, u, t, p) : basic(S, u, t);
  },
};
PR.creep = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    if (u) blow(S, u, t);
    else hurt(S, null, t, 30, 0, {});
    S.ev.push({ k: 'hit', u: t.id, by: p.src, x: t.x, y: t.y });
  },
};
PR.tower = {
  hit(S, p, t) {
    const u = byId(S, p.src);
    if (!u) return;
    S.ev.push({ k: 'thit', u: t.id, x: t.x, y: t.y });
    const m = mins(S);
    if (isHero(t)) hurt(S, { ...u, pierce: 0.35 }, t, (235 + m * 11) * (1 + 0.32 * p.n), 0, {});
    else if (t.k === K.PET) hurt(S, u, t, 260 + t.mhp * 0.1, 2, {});
    else hurt(S, u, t, t.n === 2 ? 190 + t.mhp * 0.16 : t.n >= 3 ? 220 + m * 14 : 150 + t.mhp * 0.3, 2, {});
  },
};
function shots(S) {
  const M = getMap(S.map);
  const list = S.pr;
  for (const p of list) {
    if (p.end) continue;
    p.age++;
    const h = PR[p.h];
    if (p.dl > 0) {
      p.dl--;
      continue;
    }
    p.sp += p.acc * DT;
    const step = p.sp * DT;
    if (p.tg) {
      const t = byId(S, p.tg);
      if (!t || !alive(t)) {
        p.end = 1;
        h.miss?.(S, p);
        continue;
      }
      const dx = t.x - p.x;
      const dy = t.y - p.y;
      const l = len(dx, dy);
      if (l <= step + t.r * 0.6) {
        p.x = t.x;
        p.y = t.y;
        p.end = 1;
        if (canHit(t)) h.hit(S, p, t);
        continue;
      }
      p.dx = dx / l;
      p.dy = dy / l;
      p.x += p.dx * step;
      p.y += p.dy * step;
      if (p.t < 2 && blockedBy(S, p)) p.end = 1;
      continue;
    }
    if (h.steer) h.steer(S, p);
    const x0 = p.x;
    const y0 = p.y;
    p.x += p.dx * step;
    p.y += p.dy * step;
    p.left -= step;
    if (h.hit) {
      const src = byId(S, p.src) || { t: p.t, id: p.src };
      const hits = along(S, src, x0, y0, p.x, p.y, p.r).filter((e) => !p.hits.includes(e.id));
      hits.sort((a, b) => len(a.x - x0, a.y - y0) - len(b.x - x0, b.y - y0) || a.id - b.id);
      for (const e of hits) {
        if (h.only && !h.only(S, p, e)) continue;
        p.hits.push(e.id);
        h.hit(S, p, e);
        if (p.pierce <= 0) {
          p.end = 1;
          break;
        }
        if (p.pierce < 99) p.pierce--;
      }
    }
    if (p.end) continue;
    if ((!p.big && blockedBy(S, p)) || (p.wall && room(M, p.x, p.y) < 0)) {
      p.end = 1;
      S.ev.push({ k: 'clunk', x: p.x, y: p.y, h: p.h });
      h.stop?.(S, p);
      continue;
    }
    if (p.left <= 0) {
      p.end = 1;
      h.stop?.(S, p);
    }
  }
  S.pr = S.pr.filter((p) => !p.end);
}
// Raised walls stop the other side's shots.
function blockedBy(S, p) {
  for (const w of S.wl) {
    if (w.t === p.t) continue;
    if (wallDist(w, p.x, p.y) < w.r + 0.1) {
      S.ev.push({ k: 'clunk', x: p.x, y: p.y, h: p.h });
      return true;
    }
  }
  return false;
}
function wallDist(w, x, y) {
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const t = clamp(((x - w.x1) * dx + (y - w.y1) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return len(x - w.x1 - dx * t, y - w.y1 - dy * t);
}
function zones(S) {
  for (const z of S.zn) {
    z.age++;
    const h = ZN[z.h];
    if (z.fol) {
      const u = byId(S, z.src);
      if (u && !u.dead) {
        z.x = u.x;
        z.y = u.y;
      } else z.on = 0;
    }
    if (h.each) h.each(S, z);
    if (z.on && z.every && z.age % z.every === 0) h.tick(S, z);
    if (z.on && z.age >= z.T) {
      z.on = 0;
      h.end?.(S, z);
    }
  }
  S.zn = S.zn.filter((z) => z.on);
}

// ---------- Sight ----------
function sight(S) {
  const M = getMap(S.map);
  for (const u of S.u) if (!u.dead && !isBuild(u)) u.br = brushAt(M, u.x, u.y);
  for (const u of S.u) {
    if (isBuild(u)) continue;
    let v = u.t < 2 ? 1 << u.t : 0;
    for (let team = 0; team < 2; team++) {
      if (u.t === team || u.dead) continue;
      if (hasSt(u, 'reveal')) {
        v |= 1 << team;
        continue;
      }
      for (const o of S.u) {
        if (o.t !== team || o.dead) continue;
        const d = dist(o, u);
        const R = isBuild(o) ? 8.5 : o.k === K.HERO ? SIGHT : 7.5;
        if (d > R) continue;
        if (u.m.inv && !(isBuild(o) && d < 3.4)) continue;
        if (u.m.camo && d > 2.6) continue;
        if (u.br && o.br !== u.br && d > 1.6 && u.lf > 20) continue;
        v |= 1 << team;
        break;
      }
    }
    u.vis = v | 4;
  }
}

// ---------- One step ----------
export function step(S, cmds) {
  S.tick++;
  S.ev = [];
  if (S.over) {
    // the end plays out: nothing hurts any more, the last creeps walk on
    for (const u of S.u) {
      u.mv = 0;
      u.at = 0;
    }
    return S;
  }
  const M = getMap(S.map);
  waves(S);
  camps(S);
  // Timers
  if (S.tm.length) {
    const due = [];
    for (const t of S.tm) if (--t.t <= 0) due.push(t);
    S.tm = S.tm.filter((t) => t.t > 0);
    for (const t of due) {
      const u = byId(S, t.u);
      if (u) TM[t.h](S, u, t.a);
    }
  }
  // Statuses run down
  for (const u of S.u) {
    if (u.dead || !u.st.length) continue;
    let gone = false;
    for (const s of u.st) {
      s.t--;
      if ((s.k === 'burn' || s.k === 'bleed' || s.k === 'cinder') && s.t % 15 === 0 && !u.dead) {
        const src = byId(S, s.src);
        const a = s.k === 'cinder' ? Math.min(u.mhp * 0.004, u.k === K.HERO ? 999 : 30) : s.v * 0.5;
        hurt(S, src, u, a, s.k === 'bleed' ? 0 : s.k === 'burn' ? 2 : 1, { dot: 1 });
        if (u.dead || !u.st.length) break;
      }
      if (s.t <= 0) gone = true;
    }
    if (gone && !u.dead) {
      const ended = u.st.filter((s) => s.t <= 0);
      u.st = u.st.filter((s) => s.t > 0);
      for (const s of ended) {
        if (s.k === 'dawn') {
          u.hp = u.mhp * 0.35;
          S.ev.push({ k: 'dawned', u: u.id });
        }
        if (s.k === 'tide') u.d = 1;
        if (u.k === K.HERO) HERO[u.h].over?.(S, u, s);
      }
      mods(u);
    }
  }
  // Nobody gets to go first every time: the order is thrown fresh each step.
  const flip = rand(S) < 0.5 ? 1 : 0;
  for (let k = 0; k < 2; k++) {
    const i = k ^ flip;
    heroStep(S, S.u[i], cmds[i] || IDLE);
  }
  const all = S.u.slice();
  if (flip) all.reverse();
  for (const u of all) {
    if (u.dead && u.k !== K.TOWER) continue;
    if (u.k === K.CREEP) creepStep(S, u);
    else if (u.k === K.TOWER || u.k === K.CORE) towerStep(S, u);
    else if (u.k === K.MON) monStep(S, u);
    else if (u.k === K.PET) petStep(S, u);
  }
  shots(S);
  zones(S);
  if (S.wl.length) {
    for (const w of S.wl) w.left--;
    S.wl = S.wl.filter((w) => w.left > 0);
  }
  // Bodies keep apart; walls keep everyone in
  const us = S.u;
  for (let i = 2; i < us.length; i++) {
    const a = us[i];
    if (a.dead || isBuild(a) || a.m.ut) continue;
    for (let j = i + 1; j < us.length; j++) {
      const b = us[j];
      if (b.dead || isBuild(b) || (b.k === K.PET && b.ghost) || (a.k === K.PET && a.ghost)) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const rr = (a.r + b.r) * 0.92;
      const d2 = dx * dx + dy * dy;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 0.01;
      const push = (rr - d) * 0.28;
      const nx = d2 > 1e-6 ? dx / d : i & 1 ? 1 : -1;
      const ny = d2 > 1e-6 ? dy / d : 0.3;
      const wa = a.at ? 0.35 : 1;
      const wb = b.at ? 0.35 : 1;
      a.x -= nx * push * wa;
      a.y -= ny * push * wa;
      b.x += nx * push * wb;
      b.y += ny * push * wb;
    }
  }
  for (const u of us) {
    if (u.dead || isBuild(u)) continue;
    if (u.dash && u.dash.over) continue;
    if (u.k !== K.PET || !u.ghost) {
      for (const b of us) {
        if (!isBuild(b) || b.dead) continue;
        const dx = u.x - b.x;
        const dy = u.y - b.y;
        const rr = b.r + u.r * 0.8;
        const d2 = dx * dx + dy * dy;
        if (d2 < rr * rr) {
          const d = Math.sqrt(d2) || 0.01;
          u.x = b.x + (d2 > 1e-6 ? dx / d : 0) * rr;
          u.y = b.y + (d2 > 1e-6 ? dy / d : 1) * rr;
        }
      }
    }
    for (const w of S.wl) {
      const dx = w.x2 - w.x1;
      const dy = w.y2 - w.y1;
      const t = clamp(((u.x - w.x1) * dx + (u.y - w.y1) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      const ex = u.x - w.x1 - dx * t;
      const ey = u.y - w.y1 - dy * t;
      const d = len(ex, ey);
      const rr = w.r + u.r;
      if (d < rr && !(u.dash && u.dash.over)) {
        const nx = d > 1e-5 ? ex / d : -dy;
        const ny = d > 1e-5 ? ey / d : dx;
        u.x += nx * (rr - d);
        u.y += ny * (rr - d);
      }
    }
    unstick(M, u, Math.min(u.r, 0.7));
  }
  // The other side's home burns you.
  for (let i = 0; i < 2; i++) {
    const u = us[i];
    if (!u.dead && S.tick % 10 === 0 && len(u.x - (u.t ? -HOME_X : HOME_X), u.y) < 4.6) hurt(S, null, u, u.mhp * 0.12, 2, {});
  }
  if (S.tick % 3 === 0) sight(S);
  S.u = us.filter((u) => !u.dead || u.k === K.HERO || isBuild(u));
  return S;
}

// A number both phones can compare to be sure they agree.
export function hash(S) {
  let h = 2166136261;
  const mix = (v) => {
    h ^= v | 0;
    h = Math.imul(h, 16777619);
  };
  mix(S.tick);
  mix(S.rng);
  mix(S.next);
  for (const u of S.u) {
    mix(u.id);
    mix(u.x * 4096);
    mix(u.y * 4096);
    mix(u.hp * 16);
    if (u.k === K.HERO) {
      mix(u.gold * 16);
      mix(u.mp * 16);
      mix(u.xp * 16);
      for (const c of u.cd) mix(c);
      for (const c of u.inv) mix(c);
    }
  }
  for (const p of S.pr) {
    mix(p.x * 4096);
    mix(p.y * 4096);
  }
  mix(S.zn.length);
  return h >>> 0;
}
