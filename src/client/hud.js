// What you hold and read during a match: stick, attack, skills, map, score, gold. Each piece is painted only when it changes.
import { P, clamp } from './ui.js';
import { HERO } from '../sim/registry.js';
import { K, MON, SPELLS, dirIndex, canUp, blocked, cooldown, manaCost, skillOf, hasActive, attackRange, seen, canHit, canBuy, plan, RECALL } from '../sim/sim.js';
import { TICK } from '../sim/math.js';
import { byN, ITEM } from '../sim/items.js';
import { path as findPath, W as MW, H as MH } from '../sim/map.js';

const TAU = Math.PI * 2; export const mmss = (t) => { const s = Math.max(0, Math.ceil(t)); return ((s / 60) | 0) + ':' + String(s % 60).padStart(2, '0'); };
const hyp = Math.hypot;
export const ST_ICON = { tide: ['shield', '#58c8ff'], emberb: ['flash', '#ff8a4a'], ember: ['flash', '#ff8a4a'], crown: ['crown', '#ffd36a'], ms2: ['turn', '#a6f0ff'], free: ['shield', '#fff1cb'], spite: ['skull', '#ff8a7a'], ward: ['shield', '#fff1cb'] };
export const PHRASES = ['Good luck', 'Well played', 'Oops', 'Come closer'];
const KEYS = { 0: 'Q', 1: 'E', 2: 'R', 3: 'F', 4: 'G' };

// What a hero should buy next: the first thing on their list they don't own yet, or the biggest part of it they can pay for.
export function nextBuy(u) {
  const H = HERO[u.h], own = (k) => u.inv.includes(ITEM[k].n);
  for (const k of H.build) {
    if (own(k)) continue; const it = ITEM[k]; if (canBuy(u, it) === '') return { it, ok: true, goal: it };
    let best = null; const walk = (x) => { for (const f of x.from) { const q = ITEM[f]; if (!u.inv.includes(q.n) || x.from.filter((z) => z === f).length > u.inv.filter((n) => n === q.n).length) { if (canBuy(u, q) === '' && (!best || q.cost > best.cost)) best = q; walk(q); } } }; walk(it);
    if (best) return { it: best, ok: true, goal: it };
    const c = plan(u, it).cost; if (it.from.length) { let lo = null; const w2 = (x) => { for (const f of x.from) { const q = ITEM[f]; if (!u.inv.includes(q.n)) { if (!lo || q.cost < lo.cost) lo = q; w2(q); } } }; w2(it); if (lo && lo.cost < c) return { it: lo, ok: false, goal: it }; } return { it, ok: false, goal: it };
  }
  return null;
}

export class Hud {
  constructor(ui, G) { this.ui = ui; this.G = G; this.keys = new Set(); this.q = []; this.w = []; this.sig = new Map(); this.news = []; this.ptr = null; this.att = null; this.sk = null; this.stick = null; this.goal = null; this.mouse = [0, 0]; this.tapA = 0; this.flash = [0, 0, 0, 0, 0]; this.was = []; this.pulse = 0; this.lock = 0; }
  get S() { return this.G.S; } get u() { return this.G.S.u[this.G.me]; } get e() { return this.G.S.u[1 - this.G.me]; }

  // ---------- where things sit
  layout() {
    const U = this.ui, w = U.w, h = U.h, sl = U.sl || 0, sr = U.sr || 0, R = w - sr, L = sl, T = this.touch = this.G.touch(); this.lw = w; this.lh = h; this.w = []; this.b = {}; const b = this.b, add = (id, o) => this.w.push({ id, ...o });
    const sc = clamp(this.G.set.btn ?? 1, 0.8, 1.25), at = (dx, dy, r) => ({ x: R - dx * sc, y: h - dy * sc, r: r * sc });
    const cx = w / 2; add('score', { r: [cx - 126, 4, 252, 44], sig: () => this.sScore(), draw: (r) => this.dScore(r) });
    if (T) {
      const W = this.G.view?.L?.wild, mh = W ? 128 : 74.3; b.map = [L + 8, 8, W ? mh : 168, mh]; b.gold = [L + 8, mh + 13.7, 74, 26]; b.rec = [L + 86, mh + 12.7, 90, 28]; b.top = mh + 42;
      b.atk = at(66, 64, 38); b.s = [at(146, 48, 27), at(128, 116, 27), at(66, 156, 30), at(207, 38, 19.5), at(207, 84, 17)]; b.cr = at(21, 108, 14.5); b.tw = at(21, 24, 14.5); b.home = at(256, 26, 15); b.no = { x: R - 60, y: 116, r: 25 };
      b.plus = b.s.slice(0, 3).map((q, i) => ({ x: q.x - (i === 2 ? 33 : 31) * sc, y: q.y - (i === 2 ? 31 : 31) * sc, r: 12.5 * sc }));
      b.stick = { x: L + 98, y: h - 100, r: 54 }; b.gear = { x: R - 22, y: 22, r: 14 }; b.board = { x: R - 57, y: 22, r: 14 }; b.talk = { x: R - 92, y: 22, r: 14 }; b.info = [R - 152, 14, 40, 16]; b.st = [cx - 90, h - 26, 180, 22];
      add('atk', { c: b.atk, sig: () => 'a' + (this.att ? this.att.m : 0) + (this.u.dead ? 'd' : ''), draw: () => this.dAtk() });
      for (let i = 0; i < 5; i++) add('s' + i, { c: b.s[i], pad: 3, sig: () => this.sSkill(i), draw: () => this.dSkill(i, b.s[i]) });
      for (let i = 0; i < 3; i++) add('p' + i, { c: b.plus[i], pad: 2.5, sig: () => (canUp(this.u, i) ? 'y' + Math.round(4 * Math.sin(this.time * 4)) : ''), draw: () => canUp(this.u, i) && this.dPlus(b.plus[i]) });
      for (const [id, q, ic, m] of [['cr', b.cr, 'creep', 2], ['tw', b.tw, 'tower', 3]]) add(id, { c: q, sig: () => (this.att?.m === m ? 'o' : 'f'), draw: () => this.dSmall(q, ic, this.att?.m === m) });
      add('home', { c: b.home, sig: () => (this.u.rec > 0 ? 'r' + ((this.u.rec / 5) | 0) : this.u.dead ? 'd' : 'n'), draw: () => this.dSmall(b.home, 'home', this.u.rec > 0, this.u.rec > 0 ? 1 - this.u.rec / RECALL : 0) });
      add('stick', { r: [L, h - 210, Math.max(200, w * 0.4 - L), 210], sig: () => { const s = this.stick; return s ? `${s.bx | 0},${s.by | 0},${s.x | 0},${s.y | 0}` : 'i'; }, draw: () => this.dStick() });
      add('no', { c: b.no, pad: 3, sig: () => (this.sk && this.sk.far ? 'c' + this.sk.off : ''), draw: () => this.sk?.far && this.dNo() });
    } else {
      const bw = 520, bx = Math.max(L + 8, Math.min(cx - bw / 2, R - bw - 236)), by = h - 76; b.bar = [bx, by, bw, 70]; const W = this.G.view?.L?.wild; b.map = W ? [R - 208, h - 206, 198, 198] : [R - 226, h - 108, 218, 96.4]; b.gold = [bx + 438, by + 40, 74, 24]; b.rec = W ? [R - 208, h - 244, 104, 32] : [R - 226, h - 146, 104, 32]; b.gear = { x: R - 24, y: 24, r: 15 }; b.board = { x: R - 62, y: 24, r: 15 }; b.talk = { x: R - 100, y: 24, r: 15 }; b.info = [R - 170, 16, 46, 16]; b.st = [bx + 66, by - 26, 220, 22];
      b.s = [0, 1, 2, 3, 4].map((i) => ({ x: bx + 236 + [0, 47, 94, 139, 175][i] + (i > 2 ? 17 : 21), y: by + (i > 2 ? 30 : 32), r: i > 2 ? 16 : 21, sq: 1 })); b.plus = b.s.slice(0, 3).map((q) => ({ x: q.x, y: by - 13, r: 11 }));
      add('bar', { r: [bx - 2, by - 2, 238, 74], sig: () => { const u = this.u; return `${u.hp | 0},${u.mhp | 0},${u.mp | 0},${u.mmp | 0},${u.lv},${u.xp | 0},${u.dead ? 1 : 0},${this.shOf(u) | 0}`; }, draw: () => this.dBar() });
      for (let i = 0; i < 5; i++) add('s' + i, { r: [b.s[i].x - b.s[i].r - 2.5, b.s[i].y - b.s[i].r - 3, b.s[i].r * 2 + 5, b.s[i].r * 2 + 16], sig: () => this.sSkill(i), draw: () => this.dSkill(i, b.s[i]) });
      for (let i = 0; i < 3; i++) add('p' + i, { c: b.plus[i], pad: 2.5, sig: () => (canUp(this.u, i) ? 'y' + Math.round(4 * Math.sin(this.time * 4)) : ''), draw: () => canUp(this.u, i) && this.dPlus(b.plus[i]) });
      add('inv', { r: [bx + 434, by - 1, 84, 40], sig: () => this.u.inv.join(), draw: () => this.dInv(bx + 438, by + 4) });
      b.home = { x: bx + 418, y: by + 52, r: 11 }; add('home', { c: b.home, sig: () => (this.u.rec > 0 ? 'r' + ((this.u.rec / 5) | 0) : 'n'), draw: () => this.dSmall(b.home, 'home', this.u.rec > 0, this.u.rec > 0 ? 1 - this.u.rec / RECALL : 0) });
    }
    add('map', { r: [b.map[0] - 2, b.map[1] - 2, b.map[2] + 4, b.map[3] + 4], sig: () => 'm' + ((this.time * 12) | 0), draw: () => this.dMap(b.map) });
    add('gold', { r: b.gold, sig: () => `${this.u.gold | 0}`, draw: () => this.dGold(b.gold) });
    add('rec', { r: [b.rec[0] - 2, b.rec[1] - 2, b.rec[2] + 4, b.rec[3] + 4], sig: () => { const n = this.nb = nextBuy(this.u); return n ? `${n.it.n},${n.ok ? 'y' + Math.round(3 * Math.sin(this.time * 5)) : 'n' + ((this.u.gold / Math.max(1, plan(this.u, n.it).cost)) * 40 | 0)}` : ''; }, draw: () => this.dRec(b.rec) });
    for (const [id, ic] of [['gear', 'gear'], ['board', 'board'], ['talk', 'horn']]) add(id, { c: b[id], sig: () => '1', draw: () => this.dSmall(b[id], ic) });
    add('info', { r: b.info, sig: () => `${this.G.fps | 0},${this.G.ping | 0}`, draw: (r) => { const p = this.G.ping; if (this.G.online) U.text(p + ' ms', r[0] + r[2], r[1] + 8, 10.5, { f: 'num', w: 600, al: 'right', c: p < 90 ? P.green : p < 180 ? P.gold : P.red }); else if (this.G.set.fps) U.text((this.G.fps | 0) + ' fps', r[0] + r[2], r[1] + 8, 10.5, { f: 'num', w: 600, al: 'right', c: P.dim }); } });
    add('st', { r: [b.st[0], b.st[1] - 2, b.st[2], b.st[3] + 4], sig: () => this.sSt(), draw: (r) => this.dSt(b.st) });
    add('news', { r: [cx - 190, 50, 380, 54], sig: () => (this.news.length ? 'n' + (this.time * 30 | 0) : ''), draw: () => this.dNews(cx, 74) });
    add('mid', { r: [cx - 130, h * 0.62, 260, 62], sig: () => this.sMid(), draw: (r) => this.dMid(cx, r[1]) });
    { const X = Math.min(b.talk.x - 66, R - 142), Y = b.talk.y + b.talk.r + 6; b.say = [X, Y, 134, PHRASES.length * 28 + 8]; add('say', { r: [X - 2, Y - 2, 138, b.say[3] + 4], sig: () => (this.talk ? 'o' : ''), draw: () => this.talk && this.dTalk(b.say) }); }
    if (this.G.set.tips) add('tip', { r: [cx - 170, this.touch ? h - 84 : h - 164, 340, 46], sig: () => this.tip || '', draw: (r) => this.tip && this.dTip(r) });
    this.redo();
  }
  redo() { this.sig.clear(); this.all = true; }
  shOf(u) { let s = 0; for (const q of u.st) if (q.k === 'shield') s += q.v; return s; }

  // ---------- each picture
  frame(dt) {
    const U = this.ui, g = U.g; this.time = (this.time || 0) + dt; if (this.hide) return; if (U.w !== this.lw || U.h !== this.lh || this.touch !== this.G.touch()) this.layout();
    const u = this.u; for (let i = 0; i < 5; i++) { const b = blocked(this.S, u, i); if (this.was[i] === 'cooling' && b === '') { this.flash[i] = 0.5; } this.was[i] = b; if (this.flash[i] > 0) this.flash[i] -= dt; }
    for (const n of this.news) n.t += dt; this.news = this.news.filter((n) => n.t < n.T); if (this.err) { this.err.t -= dt; if (this.err.t <= 0) this.err = null; }
    this.tips(dt); this.aimView();
    g.setTransform(U.k, 0, 0, U.k, 0, 0); if (this.all) { g.clearRect(0, 0, U.w, U.h); this.all = false; }
    for (const q of this.w) {
      const s = q.sig(); if (this.sig.get(q.id) === s) continue; this.sig.set(q.id, s);
      if (q.c) { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(q.c.x, q.c.y, q.c.r + (q.pad ?? 1.5), 0, TAU); g.fillStyle = '#000'; g.fill(); g.globalCompositeOperation = 'source-over'; } else g.clearRect(...q.r); if (s === '') continue;
      g.save(); g.beginPath(); if (q.c) g.arc(q.c.x, q.c.y, q.c.r + (q.pad ?? 1.5), 0, TAU); else g.rect(...q.r); g.clip(); q.draw(q.r); g.restore();
    }
  }
  disc(x, y, r, on, dim) { const g = this.ui.g, l = g.createRadialGradient(x, y - r * 0.5, r * 0.1, x, y, r); l.addColorStop(0, on ? 'rgba(120,90,42,.86)' : 'rgba(46,40,46,.72)'); l.addColorStop(1, on ? 'rgba(48,32,12,.9)' : 'rgba(10,9,12,.78)'); g.beginPath(); g.arc(x, y, r - 0.6, 0, TAU); g.fillStyle = l; g.fill(); g.lineWidth = 1.1; g.strokeStyle = on ? P.goldL : dim ? 'rgba(232,195,108,.22)' : 'rgba(232,195,108,.55)'; g.stroke(); }
  ringG(x, y, r, w) { const g = this.ui.g; g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = w; g.strokeStyle = this.ui.gold(y - r, r * 2); g.stroke(); }
  dAtk() { const b = this.b.atk, g = this.ui.g, on = this.att?.m === 1, k = on ? 0.94 : 1, r = b.r * k; const l = g.createRadialGradient(b.x, b.y - r * 0.4, r * 0.1, b.x, b.y, r); l.addColorStop(0, on ? 'rgba(168,124,48,.92)' : 'rgba(92,70,34,.82)'); l.addColorStop(0.72, on ? 'rgba(84,56,18,.94)' : 'rgba(30,23,15,.84)'); l.addColorStop(1, 'rgba(10,8,8,.9)'); g.beginPath(); g.arc(b.x, b.y, r - 1, 0, TAU); g.fillStyle = l; g.fill(); this.ringG(b.x, b.y, r - 1.4, 2.4); g.beginPath(); g.arc(b.x, b.y, r - 5.2, 0, TAU); g.lineWidth = 0.7; g.strokeStyle = 'rgba(232,195,108,.4)'; g.stroke(); const ic = 'at_' + HERO[this.u.h].key; if (this.ui.pic.ic?.map[ic]) { const q = r - 5.4; g.save(); g.beginPath(); g.arc(b.x, b.y, q, 0, TAU); g.clip(); this.ui.icon('ic', ic, b.x - q * 1.04, b.y - q * 1.04, q * 2.08, q * 2.08, { a: this.u.dead ? 0.4 : 1 }); const v = g.createRadialGradient(b.x, b.y - q * 0.2, q * 0.5, b.x, b.y, q); v.addColorStop(0, 'rgba(8,6,10,0)'); v.addColorStop(1, 'rgba(8,6,10,.62)'); g.fillStyle = v; g.fillRect(b.x - q, b.y - q, q * 2, q * 2); g.restore(); } else this.ui.glyph('sword', b.x, b.y, r * 0.95, this.u.dead ? 'rgba(245,236,220,.3)' : '#ffe9b4'); }
  dSmall(b, ic, on, part) { this.disc(b.x, b.y, b.r, on); this.ui.glyph(ic, b.x, b.y, b.r * 1.02, on ? P.goldL : '#dccfb6'); if (part) { const g = this.ui.g; g.beginPath(); g.arc(b.x, b.y, b.r - 1, -Math.PI / 2, -Math.PI / 2 + TAU * part); g.lineWidth = 2.2; g.strokeStyle = P.goldL; g.stroke(); } }
  dPlus(b) { const g = this.ui.g, a = 0.5 + 0.5 * Math.sin(this.time * 4); g.beginPath(); g.arc(b.x, b.y, b.r + 2 * a, 0, TAU); g.fillStyle = `rgba(255,214,120,${0.16 + a * 0.16})`; g.fill(); g.beginPath(); g.arc(b.x, b.y, b.r - 1, 0, TAU); const l = g.createLinearGradient(0, b.y - b.r, 0, b.y + b.r); l.addColorStop(0, '#ffeab0'); l.addColorStop(1, '#b57f2e'); g.fillStyle = l; g.fill(); g.lineWidth = 1; g.strokeStyle = '#fff4d4'; g.stroke(); this.ui.glyph('plus', b.x, b.y, b.r * 1.05, '#3a2206'); }
  iconOf(i) { const u = this.u; if (i < 3) return ['ic', HERO[u.h].key + '_' + skillOf(u, i).key]; if (i === 3) return ['ic', 'sp_' + SPELLS[u.sp].key]; const n = hasActive(u); return n ? ['ic', 'it_' + byN(n).id] : null; }
  sSkill(i) {
    const u = this.u; if (i === 4 && !hasActive(u)) return ''; const b = this.was[i], held = this.sk?.i === i ? 'h' : ''; const cd = u.cd[i], m = u.cdm[i] || 1, lv = i < 3 ? u.sk[i] : 1, rc = i < 3 && u.rc[i] > 0;
    return `${b},${held},${b === 'cooling' ? (cd > 150 ? 's' + Math.ceil(cd / 30) : 't' + Math.ceil(cd / 3)) + ',' + ((cd / m) * 48 | 0) : ''},${lv},${rc ? 'r' + (u.rc[i] / 3 | 0) : ''},${this.flash[i] > 0 ? 'f' + (this.flash[i] * 30 | 0) : ''},${i === 4 ? hasActive(u) : ''}`;
  }
  dSkill(i, b) {
    const u = this.u, U = this.ui, g = U.g, ic = this.iconOf(i); if (!ic) return; const st = this.was[i], rc = i < 3 && u.rc[i] > 0, held = this.sk?.i === i, r = b.r * (held ? 0.95 : 1), x = b.x, y = b.y, dim = st && st !== 'held';
    const shape = (q) => { if (b.sq) U.shape(x - q, y - q, q * 2, q * 2, q * 0.34); else { g.beginPath(); g.arc(x, y, q, 0, TAU); } };
    g.save(); shape(r - 1.5); g.clip(); g.fillStyle = '#151116'; g.fillRect(x - r, y - r, r * 2, r * 2); U.icon(ic[0], ic[1], x - r, y - r, r * 2, r * 2, { a: st === 'locked' ? 0.28 : 1 });
    if (st === 'cooling' || st === 'dead') { g.fillStyle = 'rgba(8,7,12,.5)'; g.fillRect(x - r, y - r, r * 2, r * 2); const k = u.cd[i] / (u.cdm[i] || 1); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * 1.5, -Math.PI / 2 - TAU * k, -Math.PI / 2); g.closePath(); g.fillStyle = 'rgba(6,5,10,.58)'; g.fill(); }
    else if (st === 'mana') { g.fillStyle = 'rgba(20,50,130,.62)'; g.fillRect(x - r, y - r, r * 2, r * 2); } else if (st === 'held') { g.fillStyle = 'rgba(60,10,10,.42)'; g.fillRect(x - r, y - r, r * 2, r * 2); }
    if (this.flash[i] > 0) { g.fillStyle = `rgba(255,240,200,${this.flash[i] * 1.3})`; g.fillRect(x - r, y - r, r * 2, r * 2); }
    g.restore(); shape(r - 1.2); g.lineWidth = i === 2 ? 2.4 : 1.7; g.strokeStyle = dim ? 'rgba(170,150,112,.5)' : U.gold(y - r, r * 2); g.stroke();
    if (rc) { g.beginPath(); g.arc(x, y, r - 1.2, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(u.rc[i] / 150)); g.lineWidth = 3; g.strokeStyle = '#fff3c8'; g.stroke(); }
    if (st === 'cooling') { const s = u.cd[i] / 30; U.text(s < 5 ? s.toFixed(1) : Math.ceil(s), x, y + 0.5, r * 0.86, { f: 'num', al: 'center', ol: 3 }); }
    if (st === 'locked') U.glyph('lock', x, y, r * 0.72, 'rgba(245,236,220,.6)');
    if (i < 3) { const n = i < 2 ? 6 : 3, lv = u.sk[i]; for (let k = 0; k < n; k++) { if (b.sq) { g.fillStyle = k < lv ? P.gold : 'rgba(245,236,220,.2)'; g.fillRect(x - r + 1 + (k * (r * 2 - 2)) / n, y + r + 1.4, (r * 2 - 2) / n - 1.2, 2.2); } else { const a = Math.PI / 2 + (n / 2 - k - 0.5) * 0.26; const px = x + Math.cos(a) * (r + 0.6), py = y + Math.sin(a) * (r + 0.6); g.save(); g.translate(px, py); g.rotate(a + Math.PI / 4); g.fillStyle = '#0b090b'; g.fillRect(-2.7, -2.7, 5.4, 5.4); g.fillStyle = k < lv ? '#ffdf92' : '#5b5144'; g.fillRect(-1.8, -1.8, 3.6, 3.6); g.restore(); } } }
    if (b.sq) { U.text(KEYS[i], x - r + 2.5, y - r + 7, 10.5, { f: 'num', ol: 2.6, c: P.goldL }); if (i < 3 && u.sk[i]) U.text(Math.round(manaCost(u, i, u.sk[i])), x + r - 2, y - r + 7, 9, { f: 'num', al: 'right', ol: 2.6, c: '#8cc4ff' }); }
  }
  dStick() {
    const s = this.stick, b = this.b.stick, g = this.ui.g, bx = s ? s.bx : b.x, by = s ? s.by : b.y, R = b.r; let x = s ? s.x - bx : 0, y = s ? s.y - by : 0; const l = hyp(x, y); if (l > R * 0.72) { x *= (R * 0.72) / l; y *= (R * 0.72) / l; } g.globalAlpha = s ? 1 : 0.62;
    const q = g.createRadialGradient(bx, by, R * 0.2, bx, by, R); q.addColorStop(0, 'rgba(10,9,12,.22)'); q.addColorStop(0.86, 'rgba(10,9,12,.42)'); q.addColorStop(1, 'rgba(10,9,12,.62)'); g.beginPath(); g.arc(bx, by, R, 0, TAU); g.fillStyle = q; g.fill(); g.lineWidth = 1.2; g.strokeStyle = 'rgba(232,195,108,.55)'; g.stroke();
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; g.save(); g.translate(bx + Math.cos(a) * (R - 8), by + Math.sin(a) * (R - 8)); g.rotate(a); g.beginPath(); g.moveTo(4, 0); g.lineTo(-2, -3.6); g.lineTo(-2, 3.6); g.closePath(); g.fillStyle = 'rgba(232,195,108,.6)'; g.fill(); g.restore(); }
    if (s && l > 8) { const a = Math.atan2(y, x); g.beginPath(); g.arc(bx, by, R - 0.5, a - 0.42, a + 0.42); g.lineWidth = 3; g.strokeStyle = '#ffe7a8'; g.stroke(); }
    const t = g.createRadialGradient(bx + x, by + y - 8, 2, bx + x, by + y, 23); t.addColorStop(0, 'rgba(255,240,205,.92)'); t.addColorStop(0.5, 'rgba(206,164,86,.9)'); t.addColorStop(1, 'rgba(108,74,28,.9)'); g.beginPath(); g.arc(bx + x, by + y, 22, 0, TAU); g.fillStyle = t; g.fill(); g.lineWidth = 1; g.strokeStyle = 'rgba(255,246,220,.8)'; g.stroke(); g.globalAlpha = 1;
  }
  dTalk([x, y, w, h]) { const U = this.ui; U.panel(x, y, w, h, { cut: 8, trim: 0 }); PHRASES.forEach((p, i) => { U.text(p, x + w / 2, y + 18 + i * 28, 12, { al: 'center' }); if (i) U.rule(x + 6, y + 4 + i * 28, w - 12, 0.6); }); }
  dNo() { const b = this.b.no, g = this.ui.g, on = this.sk.off; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fillStyle = on ? 'rgba(180,34,24,.88)' : 'rgba(60,14,12,.7)'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = on ? '#ffd0c4' : 'rgba(255,120,100,.7)'; g.stroke(); this.ui.glyph('x', b.x, b.y, b.r * 0.9, '#ffe4dc'); }
  // ---- score
  sScore() { const S = this.S, d = (u) => (u.dead ? Math.ceil(u.dead / 30) : 0); return `${S.kills},${S.tick / 30 | 0},${S.tk},${this.b2()},${d(S.u[0])},${d(S.u[1])}`; }
  b2() { let s = ''; for (const u of this.S.u) if (u.k === K.TOWER || u.k === K.CORE) s += u.dead ? 0 : u.hp < u.mhp * 0.35 ? 1 : 2; return s; }
  dScore([x, y, w]) {
    const U = this.ui, g = U.g, S = this.S, me = this.G.me, cx = x + w / 2; U.panel(cx - 86, y + 1, 172, 27, { cut: 8, trim: 0, top: 'rgba(24,20,25,.84)', bot: 'rgba(9,8,10,.88)' });
    U.text(mmss(Math.floor(S.tick / 30)), cx, y + 15, 14, { f: 'num', w: 600, al: 'center', c: P.text });
    [me, 1 - me].forEach((t, i) => {
      const s = i ? 1 : -1, c = i ? P.red : P.blue, u = S.u[t], px = cx + s * 104, H = HERO[u.h]; U.text(S.kills[t], cx + s * 48, y + 15, 21, { f: 'num', al: 'center', c: i ? '#ff8f80' : '#8cc6ff' });
      g.beginPath(); g.arc(px, y + 19, 17.5, 0, TAU); g.fillStyle = '#0b090c'; g.fill(); g.save(); g.beginPath(); g.arc(px, y + 19, 16, 0, TAU); g.clip(); U.icon('pt', H.key, px - 17, y + 2, 34, 34, { a: u.dead ? 0.35 : 1 }); g.restore(); g.beginPath(); g.arc(px, y + 19, 16.6, 0, TAU); g.lineWidth = 1.8; g.strokeStyle = c; g.stroke(); if (u.dead) U.text(Math.ceil(u.dead / 30), px, y + 19.5, 17, { f: 'num', al: 'center', ol: 3, c: '#ffd9d0' });
      // towers still standing, outer first
      const b = S.u.filter((q) => (q.k === K.TOWER || q.k === K.CORE) && q.t === t); for (let k = 0; k < 3; k++) { const q = b.find((z) => (k < 2 ? z.k === K.TOWER && z.n === k : z.k === K.CORE)), up = q && !q.dead, X = cx + s * (22 + k * 18); if (!k) { g.fillStyle = 'rgba(9,8,10,.6)'; g.fillRect(cx + (s < 0 ? -70 : 11), y + 28.5, 59, 15); } U.glyph(k < 2 ? 'tower' : 'crown', X, y + 36, 14, up ? (q.hp < q.mhp * 0.35 ? '#ffcf6a' : c) : 'rgba(160,150,140,.4)'); }
    });
  }
  dGold([x, y, w, h]) { const U = this.ui; U.shape(x + 0.5, y + 0.5, w - 1, h - 1, 6); U.g.fillStyle = 'rgba(14,12,15,.8)'; U.g.fill(); U.g.lineWidth = 0.9; U.g.strokeStyle = 'rgba(232,195,108,.6)'; U.g.stroke(); U.glyph('coin', x + 13, y + h / 2, 15, '#ffd36a'); U.text(this.u.gold | 0, x + 25, y + h / 2 + 0.5, 15.5, { f: 'num', w: 600, c: '#ffe9b4', max: w - 30 }); }
  dRec([x, y, w, h]) {
    const n = this.nb, U = this.ui, g = U.g; if (!n) return; const p = plan(this.u, n.it).cost, a = 0.5 + 0.5 * Math.sin(this.time * 5); U.shape(x, y, w, h, 6); g.fillStyle = n.ok ? `rgba(${70 + a * 30},${50 + a * 22},18,.9)` : 'rgba(14,12,15,.74)'; g.fill(); g.lineWidth = n.ok ? 1.6 : 0.8; g.strokeStyle = n.ok ? `rgba(255,226,150,${0.7 + a * 0.3})` : P.line; g.stroke();
    if (!n.ok) { g.fillStyle = 'rgba(232,195,108,.55)'; g.fillRect(x + h, y + h - 3, (w - h - 4) * clamp(this.u.gold / p), 1.6); } U.tile('ic', 'it_' + n.it.id, x + 3, y + 3, h - 6, { dim: !n.ok, c: 'rgba(232,195,108,.5)' }); U.text(n.ok ? 'Buy' : n.it.name, x + h + 3, y + h * 0.3, n.ok ? 10 : 11.5, { c: n.ok ? P.goldL : P.dim, max: w - h - 8, ...(n.ok ? 0 : { f: 'num', w: 600 }) }); U.text(p, x + h + 3, y + h * 0.7, 13, { f: 'num', w: 600, c: n.ok ? '#ffe9b4' : '#b9a883' });
  }
  dInv(x, y) { const u = this.u; for (let i = 0; i < 6; i++) this.ui.tile('ic', u.inv[i] ? 'it_' + byN(u.inv[i]).id : null, x + (i % 3) * 25.5, y + ((i / 3) | 0) * 17.5, 16.4); }
  dBar() {
    const U = this.ui, g = U.g, [x, y] = this.b.bar, u = this.u, H = HERO[u.h]; U.panel(x, y, 526, 70, { cut: 10 }); g.save(); U.shape(x + 6, y + 6, 56, 58, 9); g.clip(); U.icon('pt', H.key, x + 5, y + 6, 58, 58, { a: u.dead ? 0.4 : 1 }); g.restore(); U.shape(x + 6, y + 6, 56, 58, 9); g.lineWidth = 1; g.strokeStyle = P.gold; g.stroke();
    const bar = (yy, h, f, c, c2, s, sh) => { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x + 70, yy, 156, h); const l = g.createLinearGradient(0, yy, 0, yy + h); l.addColorStop(0, c); l.addColorStop(1, c2); g.fillStyle = l; const o = Math.max(1, f + (sh || 0)); g.fillRect(x + 71, yy + 1, (154 * f) / o, h - 2); if (sh) { g.fillStyle = '#e9eeff'; g.fillRect(x + 71 + (154 * f) / o, yy + 1, (154 * sh) / o, h - 2); } U.text(s, x + 148, yy + h / 2 + 0.5, 11, { f: 'num', w: 600, al: 'center', ol: 2.4 }); };
    U.text(H.name, x + 70, y + 13, 12.5); U.text('Level ' + u.lv, x + 226, y + 13, 12, { f: 'num', w: 600, al: 'right', c: P.goldL }); bar(y + 22, 15, clamp(u.hp / u.mhp), '#8df08f', '#2f9a43', `${Math.ceil(u.hp)} / ${Math.round(u.mhp)}`, this.shOf(u) / u.mhp); bar(y + 40, 12, clamp(u.mp / Math.max(1, u.mmp)), '#7cc4ff', '#2463c4', `${u.mp | 0} / ${u.mmp | 0}`);
    g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x + 70, y + 56, 156, 4); g.fillStyle = P.gold; g.fillRect(x + 70, y + 56, 156 * (u.lv >= 15 ? 1 : clamp(u.xp / this.G.xpNeed(u.lv))), 4);
  }
  // ---- things that last on me
  sSt() { let s = ''; for (const q of this.u.st) if (ST_ICON[q.k]) s += q.k + ((q.t / q.T) * 20 | 0) + ' '; return s; }
  dSt([x, y, w, h]) { const L = this.u.st.filter((q) => ST_ICON[q.k]), n = L.length, g = this.ui.g; L.forEach((q, i) => { const [ic, c] = ST_ICON[q.k], X = this.touch ? x + w / 2 + (i - (n - 1) / 2) * 25 : x + 12 + i * 25, Y = y + h / 2; g.beginPath(); g.arc(X, Y, 9.6, 0, TAU); g.fillStyle = 'rgba(10,9,12,.78)'; g.fill(); this.ui.glyph(ic, X, Y, 11, c); g.beginPath(); g.arc(X, Y, 9.6, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(q.t / q.T)); g.lineWidth = 1.7; g.strokeStyle = c; g.stroke(); }); }
  // ---- the map. In the wild places it is turned the way the camera looks, so left is left and up is up.
  onMap(a, c) { const [x, y, w, h] = this.b.map, V = this.G.view; if (!V.L.wild) return [x + (a + MW / 2) * (w / MW), y + (c + MH / 2) * (w / MW)]; const k = w / 74; return [x + w / 2 + (a * V.rt[0] + c * V.rt[1]) * k, y + h / 2 + (a * V.dn[0] + c * V.dn[1]) * k]; }
  offMap(px, py) { const [x, y, w, h] = this.b.map, V = this.G.view; if (!V.L.wild) return [((px - x) / w) * MW - MW / 2, ((py - y) / h) * MH - MH / 2]; const k = 74 / w, a = (clamp(px, x, x + w) - x - w / 2) * k, b = (clamp(py, y, y + h) - y - h / 2) * k; return [a * V.rt[0] + b * V.dn[0], a * V.rt[1] + b * V.dn[1]]; }
  dMap([x, y, w, h]) {
    const U = this.ui, g = U.g, S = this.S, me = this.G.me, V = this.G.view, k = V.L.wild ? w / 74 : w / MW, at = (u) => this.onMap(u.x, u.y); U.shape(x, y, w, h, 7); g.save(); g.clip(); g.globalAlpha = 0.94; if (this.G.mapPic) g.drawImage(this.G.mapPic, x, y, w, h); else { g.fillStyle = '#1b1a1e'; g.fillRect(x, y, w, h); } g.globalAlpha = 1;
    const col = (t) => (t === 2 ? '#e8c36c' : t === me ? '#58aaff' : '#ff5a48');
    for (const c of S.camp) if (c.up || c.at) { const up = c.up; const big = c.k === MON.TIDE || c.k === MON.BOSS; if (up) { g.save(); g.translate(...at(c)); g.rotate(Math.PI / 4); const r = big ? 3 : 1.9; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(-r - 0.8, -r - 0.8, r * 2 + 1.6, r * 2 + 1.6); g.fillStyle = c.k === MON.BOSS ? '#ff9a5a' : c.k === MON.TIDE ? '#6fd0ff' : '#ffd36a'; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); } else if (big) { const s = Math.ceil((c.at - S.tick) / 30); if (s > 0 && s < 60) U.text(s, ...at(c), 8.5, { f: 'num', al: 'center', ol: 2.2, c: P.goldL }); } }
    for (const u of S.u) { if (u.dead) continue; if (u.k === K.TOWER || u.k === K.CORE) { const r = u.k === K.CORE ? 4 : 3, [a, c] = at(u); g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(a - r - 0.8, c - r - 0.8, r * 2 + 1.6, r * 2 + 1.6); g.fillStyle = col(u.t); g.fillRect(a - r, c - r, r * 2, r * 2); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(a - r, c - r, r * 2, r * 2 * (1 - u.hp / u.mhp)); } else if (u.k === K.CREEP) { if (!seen(u, me)) continue; g.beginPath(); g.arc(...at(u), u.n > 1 ? 1.9 : 1.4, 0, TAU); g.fillStyle = col(u.t); g.fill(); } }
    for (const t of [1 - me, me]) { const u = S.u[t]; if (u.dead || !seen(u, me)) continue; const [a, b] = at(u), r = 7; g.beginPath(); g.arc(a, b, r + 1.3, 0, TAU); g.fillStyle = col(t); g.fill(); g.save(); g.beginPath(); g.arc(a, b, r, 0, TAU); g.clip(); U.icon('pt', HERO[u.h].key, a - r, b - r, r * 2, r * 2); g.restore(); }
    // what the camera shows
    if (V.cull) { g.lineWidth = 0.8; g.strokeStyle = 'rgba(255,255,255,.5)'; const hw = V.cull[2] - 3, [a, c] = this.onMap(V.cull[0], V.cull[1]); if (V.L.wild) { g.beginPath(); g.moveTo(a - hw * 0.8 * k, c + 7 * k); g.lineTo(a + hw * 0.8 * k, c + 7 * k); g.lineTo(a + hw * 1.24 * k, c - 11 * k); g.lineTo(a - hw * 1.24 * k, c - 11 * k); g.closePath(); g.stroke(); } else g.strokeRect(a - hw * k, c - 8 * k, hw * 2 * k, 15 * k); }
    for (const p of this.pings || []) { const a = this.time - p.t; if (a < 2.4) { g.beginPath(); g.arc(...at(p), 2 + ((a * 9) % 9), 0, TAU); g.lineWidth = 1.2; g.strokeStyle = p.c; g.stroke(); } }
    g.restore(); U.shape(x, y, w, h, 7); g.lineWidth = 1; g.strokeStyle = 'rgba(232,195,108,.6)'; g.stroke();
  }
  // ---- news in the upper middle
  say(s, o = {}) { if (this.news.length && this.news.at(-1).s === s) return; this.news.push({ s, t: 0, T: o.T || 2.6, ...o }); if (this.news.length > 3) this.news.shift(); }
  dNews(cx, cy) {
    const n = this.news[0], U = this.ui, g = U.g; if (this.news.length > 1 && n.t < n.T - 0.3 && n.t > 1.1) n.t = n.T - 0.3; const i = clamp(n.t / 0.22), o = clamp((n.T - n.t) / 0.3), a = Math.min(i, o), e = 1 - (1 - i) ** 3, W = (n.big ? 180 : 140) * e; g.globalAlpha = a; const c = n.c || P.gold, l = g.createLinearGradient(cx - W, 0, cx + W, 0); l.addColorStop(0, 'rgba(8,7,10,0)'); l.addColorStop(0.25, 'rgba(8,7,10,.8)'); l.addColorStop(0.75, 'rgba(8,7,10,.8)'); l.addColorStop(1, 'rgba(8,7,10,0)'); g.fillStyle = l; g.fillRect(cx - W, cy - 17, W * 2, 34); const l2 = g.createLinearGradient(cx - W, 0, cx + W, 0); l2.addColorStop(0, 'rgba(232,195,108,0)'); l2.addColorStop(0.5, c); l2.addColorStop(1, 'rgba(232,195,108,0)'); g.fillStyle = l2; g.fillRect(cx - W, cy - 17.4, W * 2, 1); g.fillRect(cx - W, cy + 16.4, W * 2, 1);
    let x = 0; if (n.a) { const w = U.width(n.s, n.big ? 17 : 14, 'ui', 800) / 2 + 24; for (const [h, s, col] of [[n.a, -1, n.ac], [n.b, 1, n.bc]]) { if (!h) continue; const px = cx + s * w * e; g.save(); g.beginPath(); g.arc(px, cy, 14, 0, TAU); g.clip(); U.icon('pt', h, px - 15, cy - 15, 30, 30, { a: a }); g.restore(); g.globalAlpha = a; g.beginPath(); g.arc(px, cy, 14, 0, TAU); g.lineWidth = 1.8; g.strokeStyle = col; g.stroke(); } }
    g.globalAlpha = a; U.text(n.s, cx + x, cy + 0.5 - (n.sub ? 6 : 0), n.big ? 17 : 14, { al: 'center', c: n.tc || '#fff3d6', w: 800, ls: n.big ? 0.6 : 0.2, max: 330, a }); if (n.sub) U.text(n.sub, cx, cy + 9.5, 10.5, { al: 'center', c: P.dim, a }); g.globalAlpha = 1;
  }
  // ---- the middle: waiting to come back, going home, why a button won't work
  sMid() { const u = this.u, w = this.G.net?.wait; if (w) return w + this.G.net.left60; if (u.dead) return 'd' + (u.dead / 3 | 0); if (u.rec > 0) return 'r' + (u.rec / 3 | 0); return this.err ? this.err.s : ''; }
  dMid(cx, y) {
    const u = this.u, U = this.ui, g = U.g, N = this.G.net, w = N?.wait; if (w) { U.panel(cx - 118, y + 4, 236, 44, { cut: 9 }); U.text(w, cx, y + 19, 12.5, { al: 'center', w: 800, max: 220 }); U.text(N.lost > 0 ? `The match is yours in ${N.left60} s` : 'Hold on', cx, y + 36, 10.5, { al: 'center', c: P.dim }); return; } if (u.dead) { U.panel(cx - 110, y + 4, 220, 52, { cut: 9 }); U.text('Back in', cx - 94, y + 21, 12, { c: P.dim }); U.text((u.dead / 30).toFixed(1) + ' s', cx + 94, y + 21, 18, { f: 'num', al: 'right', c: P.goldL }); this.dead0 = Math.max(this.dead0 || 0, u.dead); g.fillStyle = 'rgba(245,236,220,.15)'; g.fillRect(cx - 94, y + 34, 188, 3); g.fillStyle = P.gold; g.fillRect(cx - 94, y + 34, 188 * (1 - u.dead / this.dead0), 3); U.text(this.by || 'Spend your gold while you wait', cx, y + 46, 10, { al: 'center', c: P.dim, max: 200 }); return; }
    this.dead0 = 0; if (u.rec > 0) { const k = 1 - u.rec / RECALL; U.panel(cx - 90, y + 8, 180, 34, { cut: 8, trim: 0 }); U.text('Going home', cx - 78, y + 20, 11.5); U.text((u.rec / 30).toFixed(1), cx + 78, y + 20, 14, { f: 'num', al: 'right', c: P.goldL }); g.fillStyle = 'rgba(245,236,220,.15)'; g.fillRect(cx - 78, y + 31, 156, 3); g.fillStyle = '#9fd4ff'; g.fillRect(cx - 78, y + 31, 156 * k, 3); return; }
    if (this.err) U.text(this.err.s, cx, y + 24, 13, { al: 'center', ol: 3, c: '#ffb3a6' });
  }
  no(s) { this.err = { s, t: 1.1 }; this.G.snd('no'); }
  // ---- first steps, said once
  tips(dt) {
    if (!this.G.set.tips) return; const S = this.S, u = this.u, t = this.touch, st = this.tipN ?? 0; const T = [
      [t ? 'Drag on the left side to walk' : 'Walk with W A S D or the right mouse button', () => (this.moved = (this.moved || 0) + (u.mv ? dt : 0)) > 1.2],
      ['Tap the + to learn your first skill', () => u.sk[0] + u.sk[1] + u.sk[2] > 0], [t ? 'Tap the glowing item to buy it' : 'Press P for the shop, or click the glowing item', () => u.inv.some((n) => n)],
      [t ? 'Hold the gold button to attack. The last hit on a creep gives the gold' : 'Hold the left mouse button to attack. The last hit on a creep gives the gold', () => u.lh > 2],
      [t ? 'Drag a skill to aim it, let go to use it' : 'Hold a skill key to aim with the mouse, let go to use it', () => this.used > 1], ['Let your creeps walk under the tower first: it shoots them before you', () => S.tick > 30 * 100]];
    if (st >= T.length) { this.tip = ''; if (!this.tipEnd) { this.tipEnd = 1; this.G.saveSet({ tips: false }); } return; } this.tip = u.dead || u.rec > 0 || this.G.net?.wait || this.err ? '' : T[st][0]; this.tipT = (this.tipT || 0) + (this.tip ? dt : 0); if (T[st][1]() || this.tipT > (st ? 22 : 9) || (!st && S.tick > 30 * 45)) { this.tipN = st + 1; this.tipT = 0; }
  }
  dTip([x, y, w, h]) { const U = this.ui, L = U.lines(this.tip, w - 36, 12, 'ui', 600), hh = 14 + L.length * 15, W = Math.min(w - 8, Math.max(...L.map((l) => U.width(l, 12, 'ui', 600))) + 34); U.panel(x + (w - W) / 2, y + h - hh - 2, W, hh, { cut: 8, top: 'rgba(34,27,18,.9)' }); L.forEach((l, i) => U.text(l, x + w / 2, y + h - hh - 2 + 14 + i * 15, 12, { al: 'center', c: P.goldL })); }

  // ---------- fingers, mouse, keys
  in(b, x, y, p = 4) { return b && hyp(x - b.x, y - b.y) <= b.r + p; }
  down(id, px, py, btn = 0, mouse) {
    const U = this.ui, x = px / U.css, y = py / U.css, b = this.b, box = (r) => r && x >= r[0] && y >= r[1] && x <= r[0] + r[2] && y <= r[1] + r[3]; if (this.hide || !b) return; if (mouse) this.mouse = [px, py];
    if (this.in(b.gear, x, y, 6)) return this.G.open('settings'); if (this.in(b.board, x, y, 6)) return this.G.open('board'); if (this.talk) { this.talk = 0; if (box(b.say)) { this.q.push([15, clamp(((y - b.say[1] - 4) / 28) | 0, 0, PHRASES.length - 1)]); return; } if (this.in(b.talk, x, y, 6)) return; } else if (this.in(b.talk, x, y, 6)) { this.talk = 1; return; } if (box(b.gold)) return this.G.open('shop');
    if (box(b.rec) && this.nb) { if (this.nb.ok) { this.q.push([10, this.nb.it.n]); } else this.G.open('shop'); return; }
    for (let i = 0; i < 3; i++) if (canUp(this.u, i) && this.in(b.plus[i], x, y, 7)) { this.q.push([12, i]); this.G.snd('up'); return; }
    if (box(b.map)) { this.G.peek?.(...this.offMap(x, y), 1); this.peekId = id; return; }
    if (this.in(b.home, x, y, 5)) { this.recall(); return; }
    if (!this.touch) { for (let i = 0; i < 5; i++) if (Math.abs(x - b.s[i].x) < b.s[i].r && Math.abs(y - b.s[i].y) < b.s[i].r) { this.cast(i, this.auto(i)); return; } if (btn === 2) { this.walkTo(px, py); this.rmb = id; } else if (btn === 0) { this.att = { id, m: 1, mouse: 1 }; } return; }
    for (const [q, m] of [[b.atk, 1], [b.cr, 2], [b.tw, 3]]) if (this.in(q, x, y, 5)) { this.att = { id, m }; this.tapA = 8; return; }
    for (let i = 0; i < 5; i++) if (this.in(b.s[i], x, y, 5)) { if (i === 4 && !hasActive(this.u)) break; const st = blocked(this.S, this.u, i); if (st) { this.why(i, st); return; } this.sk = { id, i, x0: x, y0: y, x, y, far: false, off: 0 }; return; }
    if (x < U.w * 0.46 && y > (b.top ?? 116) && !this.stick) { const s = b.stick, bx = clamp(x, (U.sl || 0) + s.r * 0.75, U.w * 0.4), by = clamp(y, (b.top ?? 112) + 38, U.h - s.r * 0.75); this.stick = { id, bx, by, x, y }; }
  }
  move(id, px, py, mouse) {
    const U = this.ui, x = px / U.css, y = py / U.css; if (mouse) { this.mouse = [px, py]; if (this.rmb === id && this.rmbT !== (this.time * 8 | 0)) { this.rmbT = this.time * 8 | 0; this.walkTo(px, py); } }
    if (this.stick?.id === id) { const s = this.stick; s.x = x; s.y = y; const l = hyp(x - s.bx, y - s.by), R = this.b.stick.r * 1.35; if (l > R) { s.bx += ((x - s.bx) * (l - R)) / l * 0.9; s.by += ((y - s.by) * (l - R)) / l * 0.9; } }
    if (this.sk?.id === id) { const s = this.sk; s.x = x; s.y = y; if (hyp(x - s.x0, y - s.y0) > 9) s.far = true; s.off = this.touch && this.in(this.b.no, x, y, 10) ? 1 : 0; }
    if (this.peekId === id) { this.G.peek?.(...this.offMap(x, y), 1); }
  }
  up(id) {
    if (this.stick?.id === id) this.stick = null; if (this.att?.id === id) this.att = null; if (this.rmb === id) this.rmb = null; if (this.peekId === id) { this.peekId = null; this.G.peek?.(0, 0, 0); }
    if (this.sk?.id === id) { const s = this.sk; this.sk = null; if (!s.off) this.cast(s.i, s.far ? this.byDrag(s) : this.auto(s.i)); }
  }
  drop() { this.stick = this.att = this.sk = this.rmb = this.goal = this.peekId = null; this.keys.clear(); this.G.peek?.(0, 0, 0); }
  key(code, on) {
    if (!on) { this.keys.delete(code); if (this.sk?.key === code) { const s = this.sk; this.sk = null; this.cast(s.i, this.byMouse(s.i)); } return; } if (this.keys.has(code)) return; this.keys.add(code);
    const i = { KeyQ: 0, KeyE: 1, KeyR: 2, KeyF: 3, KeyG: 4 }[code]; if (i != null) { if ((this.keys.has('ControlLeft') || this.keys.has('ShiftLeft')) && i < 3) { if (canUp(this.u, i)) this.q.push([12, i]); return; } const st = blocked(this.S, this.u, i); if (st) { if (!(i === 4 && !hasActive(this.u))) this.why(i, st); return; } if (this.G.set.quick) this.cast(i, this.byMouse(i)); else this.sk = { key: code, i, far: true, off: 0, mouse: 1 }; return; }
    if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3') { const j = +code[5] - 1; if (canUp(this.u, j)) this.q.push([12, j]); } if (code === 'KeyB') this.recall(); if (code === 'Escape' && this.sk) this.sk = null;
  }
  recall() { if (this.u.dead) return; if (this.u.rec > 0) return; this.goal = null; this.q.push([13]); }
  why(i, st) { if (st === 'cooling') return this.G.snd('no'); this.no({ locked: i < 2 ? 'Learn this skill first' : 'Opens at level 4', mana: 'Not enough mana', held: 'You can’t use skills right now', dead: '' }[st] || ''); }
  world(px, py) { const U = this.ui; return this.G.view.ground(px / (U.w * U.css), py / (U.h * U.css)); }
  walkTo(px, py) { const [x, y] = this.world(px, py), u = this.u, t = this.under(x, y); if (t) { this.lock = t.id; this.hunt = 1; this.goal = null; return; } this.hunt = 0; const p = findPath(this.G.M, u.x, u.y, x, y); this.goal = p && p.length ? p : null; this.G.view.vfx?.tapMark?.(x, y); }
  under(x, y) { let b = null, d0 = 1.3; for (const e of this.S.u) if (e.t !== this.G.me && canHit(e) && seen(e, this.G.me)) { const d = hyp(e.x - x, e.y - y) - e.r; if (d < d0) { d0 = d; b = e; } } return b; }
  // aim given by dragging: way and how far, against the skill's reach
  byDrag(s) { const u = this.u, r = this.reach(s.i); const l = hyp(s.x - s.x0, s.y - s.y0) || 1, k = clamp(l / 62) * r, [dx, dy] = this.G.view.onto(s.x - s.x0, s.y - s.y0); return [u.x + (dx / l) * k, u.y + (dy / l) * k, 0]; }
  byMouse(i) { const [x, y] = this.world(...this.mouse), t = this.under(x, y); return [x, y, t ? t.id : 0]; }
  reach(i) { return i < 3 ? skillOf(this.u, i).range || 3 : SPELLS[this.u.sp].range || 3; }
  castOf(i) { return i < 3 ? skillOf(this.u, i).cast : i === 3 ? SPELLS[this.u.sp].cast : 'self'; }
  // a tap picks for you: the hero first, then what stands closest, else straight ahead
  auto(i) {
    const S = this.S, u = this.u, me = this.G.me, c = this.castOf(i), sk = i < 3 ? skillOf(u, i) : SPELLS[u.sp], r = this.reach(i); if (c === 'self') return [u.x, u.y, 0];
    const v = this.way(); if (v && (sk.moves || sk.key === 'skip') && c === 'dir') return [u.x + v[0] * r, u.y + v[1] * r, 0];
    let b = null, bd = 1e9; for (const e of S.u) { if (e.t === me || !canHit(e) || !seen(e, me) || e.k === K.TOWER || e.k === K.CORE) continue; const d = hyp(e.x - u.x, e.y - u.y); if (d > r + 1.2 + e.r) continue; if (i === 3 && sk.key === 'reap' && e.k !== K.HERO) continue; if (i === 3 && sk.key === 'cull' && e.k === K.HERO) continue; let s = d - (e.k === K.HERO ? 100 : 0) + (e.k === K.MON && !e.tgt ? 5 : 0); if (i === 3 && sk.key === 'cull') s = -e.mhp; if (s < bd) { bd = s; b = e; } }
    if (b) { let x = b.x, y = b.y; if (b.mv && b.k === K.HERO && c !== 'unit') { const w = (sk.wind ?? 0.2) + hyp(x - u.x, y - u.y) * 0.03, e = this.G.view.ents.get(b.id); if (e) { x += (e.x - e.px) * 30 * w * 0.7; y += (e.y - e.py) * 30 * w * 0.7; } } return [x, y, b.id]; }
    const f = v || [Math.cos(u.f), Math.sin(u.f)]; return [u.x + f[0] * r * 0.9, u.y + f[1] * r * 0.9, 0];
  }
  cast(i, a) { const st = blocked(this.S, this.u, i); if (st) return this.why(i, st); if (this.castOf(i) === 'unit' && !a[2]) { const t = this.auto(i); if (!t[2]) return this.no('No one in reach'); a = t; } this.used = (this.used || 0) + (i < 3 ? 1 : 0); this.goal = null; this.hunt = 0; this.q.push([i + 1, a[0], a[1], a[2] || 0]); }
  way() {
    const s = this.stick; if (s) { const x = s.x - s.bx, y = s.y - s.by, l = hyp(x, y); if (l > 7) return this.G.view.onto(x / l, y / l); return null; }
    const k = this.keys, x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0), y = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0); if (x || y) { const l = hyp(x, y); this.goal = null; this.hunt = 0; return this.G.view.onto(x / l, y / l); } return null;
  }
  // the orders for the next step
  cmd() {
    const u = this.u, S = this.S; let m = -1, a = 0, t = 0; const v = this.way(); if (v) m = dirIndex(v[0], v[1]);
    else if (this.goal) { while (this.goal.length && hyp(this.goal[0][0] - u.x, this.goal[0][1] - u.y) < 0.35) this.goal.shift(); if (this.goal.length) m = dirIndex(this.goal[0][0] - u.x, this.goal[0][1] - u.y); else this.goal = null; }
    if (this.att) { a = this.att.m; if (this.att.mouse) { const q = this.under(...this.world(...this.mouse)); if (q) this.lock = q.id; t = this.lock; } } else if (this.keys.has('Space')) a = 1; else if (this.tapA > 0) a = 1; if (this.tapA > 0) this.tapA--;
    if (!a && this.hunt) { const q = S.u.find((e) => e.id === this.lock); if (q && canHit(q) && seen(q, this.G.me)) { a = 1; t = q.id; if (m < 0 && hyp(q.x - u.x, q.y - u.y) > attackRange(u) + q.r + 2.5) m = dirIndex(q.x - u.x, q.y - u.y); } else this.hunt = 0; }
    if (u.dead) { this.goal = null; this.hunt = 0; m = -1; a = 0; } const x = this.q.length ? this.q.shift() : null; return { m, a, t, x };
  }
  aimView() {
    const V = this.G.view, s = this.sk, u = this.u; if (u.dead && s) this.sk = null; if (!this.sk) { V.aim = null; V.lead = null; } else { const i = s.i, c = this.castOf(i), a = s.mouse ? this.byMouse(i) : s.far ? this.byDrag(s) : this.auto(i), r = this.reach(i); let dx = a[0] - u.x, dy = a[1] - u.y; const l = hyp(dx, dy) || 1; dx /= l; dy /= l; const sk = i < 3 ? skillOf(u, i) : SPELLS[u.sp]; V.aim = { dx, dy, l: Math.min(l, r), range: c === 'self' ? sk.ind?.[1] || 0 : r, ind: sk.ind, cast: c, off: s.off, tg: a[2] }; V.lead = r > 9 && c !== 'self' ? [dx * Math.min(5, r * 0.35), dy * Math.min(3.5, r * 0.25)] : null; }
    const at = S_target(this.S, u); V.lock = at || 0;
  }
}
const S_target = (S, u) => { const id = u.at > 0 || u.atid ? u.atid : 0; if (!id) return 0; const e = S.u.find((q) => q.id === id); return e && !e.dead && hyp(e.x - u.x, e.y - u.y) < 14 ? id : 0; };
