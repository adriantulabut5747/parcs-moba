// Things opened over a match: the shop, the scoreboard, settings.
import { P, clamp } from './ui.js';
import { statLine, skillText, ROLE, HERO, ITEMS, ITEM, byN, skillOf, SPELLS, SPELL_KEY } from './words.js';
import { canBuy, plan, worth, K } from '../sim/sim.js';
import { nextBuy } from './hud.js';
import { mmss } from './hud.js';
export { mmss as mmss2 };

const TABS = [['you', 'For you', 'star'], ['atk', 'Attack', 'sword'], ['mag', 'Magic', 'book'], ['def', 'Defense', 'shield'], ['boot', 'Boots', 'turn'], ['jng', 'Jungle', 'skull']];
const QUAL = [['auto', 'Auto'], ['low', 'Low'], ['mid', 'Medium'], ['high', 'High']];

export class Panels {
  constructor(ui, G) { this.ui = ui; this.G = G; this.name = null; this.tab = 'you'; this.sel = null; }
  open(n) { if (this.name === n) return this.close(); this.name = n; this.t0 = 0; this.ui.an.pop = 0; if (n === 'shop') { const b = nextBuy(this.G.u); this.sel = b ? b.goal.n : this.sel || ITEMS[0].n; this.tab = 'you'; } this.ui.press = null; this.ui.dirty = true; this.G.snd('open'); }
  close() { if (!this.name) return; this.name = null; this.G.snd('close'); this.G.closed(); }
  // redraw when touched, and a few times a second for the numbers
  frame(dt) { this.t0 += dt; const beat = (this.t0 * 4) | 0; if (!this.ui.dirty && beat === this.beat) return; this.beat = beat; const U = this.ui; U.begin(); const a = U.ease('pop', 1, 18, 0); U.g.fillStyle = `rgba(5,4,7,${0.62 * a})`; U.g.fillRect(0, 0, U.w, U.h); U.zone('dimmer', 0, 0, U.w, U.h, () => this.close()); U.g.save(); U.g.translate(0, (1 - a) * 14); this[this.name](); U.g.restore(); U.end(); }
  head(x, y, w, title, extra) { const U = this.ui; U.text(title, x + 18, y + 22, 17, { w: 800 }); extra?.(x + 18 + U.width(title, 17, 'ui', 800) + 16, y + 22); U.round('px', x + w - 22, y + 21, 14, 'x', () => this.close()); U.rule(x + 8, y + 41, w - 16, 1); }
  frameBox(mw, mh) { const U = this.ui, l = (U.sl || 0) + 10, r = (U.sr || 0) + 10, w = Math.min(mw, U.w - l - r), h = Math.min(mh, U.h - 16), x = l + (U.w - l - r - w) / 2, y = (U.h - h) / 2; U.panel(x, y, w, h, { cut: 14, top: 'rgba(30,25,29,.97)', bot: 'rgba(12,10,13,.98)' }); U.zone('box', x, y, w, h, null); return [x, y, w, h]; }

  // ---------------------------------------------------------------- shop
  shop() {
    const U = this.ui, G = this.G, u = G.u, g = U.g, [x, y, w, h] = this.frameBox(900, 560), H = HERO[u.h];
    this.head(x, y, w, 'Shop', (X, Y) => { U.glyph('coin', X + 8, Y, 17, '#ffd36a'); U.text(u.gold | 0, X + 21, Y + 0.5, 18, { f: 'num', c: '#ffe9b4' }); });
    const tw = 96, rw = Math.min(262, w * 0.33), top = y + 48, bh = h - 58;
    TABS.forEach(([k, n, ic], i) => { const th = Math.min(44, (bh - 5 * 5) / 6); U.btn('tab' + k, x + 10, top + i * (th + 5), tw, th, n, () => { this.tab = k; if (U.sc.shop) U.sc.shop.v = 0; }, { icon: ic, on: this.tab === k, size: 12, is: 14 }); });
    const gx = x + tw + 22, gw = w - tw - rw - 46; if (this.tab === 'you') this.plan(gx, top, gw, bh, u, H); else this.goods(gx, top, gw, bh, u);
    this.detail(x + w - rw - 12, top, rw, bh, u);
  }
  plan(x, y, w, h, u, H) {
    const U = this.ui, nb = nextBuy(u), rows = H.build.map((k) => ITEM[k]); const full = 24 + rows.length * 62;
    U.scroll('shop', x, y, w, h, full, (y0) => {
      U.text(`A good build for ${H.name}, in order`, x + 2, y0 + 10, 11.5, { c: P.dim, w: 600 });
      rows.forEach((it, i) => {
        const Y = y0 + 24 + i * 62, own = u.inv.includes(it.n), on = this.sel === it.n, p = own ? 0 : plan(u, it).cost; U.zone('pl' + i, x, Y, w - 6, 57, () => { this.sel = it.n; }); U.shape(x, Y, w - 6, 57, 8); U.g.fillStyle = on ? 'rgba(120,88,38,.42)' : 'rgba(255,240,210,.045)'; U.g.fill(); U.g.lineWidth = on ? 1.3 : 0.7; U.g.strokeStyle = on ? P.gold : P.faint; U.g.stroke();
        U.tile('ic', 'it_' + it.id, x + 7, Y + 6.5, 44, { on: nb?.goal === it }); U.text(it.name, x + 60, Y + 17, 13, { max: w - 150, c: own ? P.goldL : P.text }); let X = x + 60; for (const f of it.from) { const q = ITEM[f]; U.tile('ic', 'it_' + f, X, Y + 28, 22, { dim: !own && !u.inv.includes(q.n), on: this.sel === q.n }); U.zone('pf' + i + f + X, X, Y + 28, 22, 22, () => { this.sel = q.n; }, { pad: 3 }); X += 27; }
        if (own) { U.glyph('check', x + w - 26, Y + 28, 16, '#9be7a4'); } else { U.text(p, x + w - 18, Y + 28, 17, { f: 'num', al: 'right', c: u.gold >= p ? '#ffe9b4' : '#a4977c' }); }
      });
    });
  }
  goods(x, y, w, h, u) {
    const U = this.ui, L = ITEMS.filter((i) => i.cat === this.tab && !i.hid), T = [[1, 'First pieces'], [2, 'Middle pieces'], [3, 'Finished']].map(([t, n]) => [n, L.filter((i) => (this.tab === 'boot' ? (i.tier === 1) === (t === 1) && t < 3 : i.tier === t))]).filter((q) => q[1].length); const n = Math.max(3, Math.floor((w - 6) / 74)), cw = (w - 6) / n, ch = 76; const full = T.reduce((s, q) => s + 24 + Math.ceil(q[1].length / n) * ch, 0);
    U.scroll('shop', x, y, w, h, full, (y0) => { let Y = y0; for (const [name, L2] of T) { U.text(name, x + 2, Y + 11, 11.5, { c: P.dim }); Y += 22; L2.forEach((it, i) => { const X = x + (i % n) * cw, YY = Y + ((i / n) | 0) * ch, own = u.inv.includes(it.n), on = this.sel === it.n, p = plan(u, it).cost, can = u.gold >= p; U.zone('g' + it.n, X, YY, cw, ch - 2, () => { this.sel = it.n; }); const s = 46; U.tile('ic', 'it_' + it.id, X + (cw - s) / 2, YY + 2, s, { on, dim: !can && !own && !on }); if (own) { U.glyph('check', X + cw / 2 + s / 2 - 5, YY + 7, 12, '#9be7a4'); } U.text(p, X + cw / 2, YY + 60, 14, { f: 'num', al: 'center', c: can ? '#ffe9b4' : '#a4977c' }); }); Y += Math.ceil(L2.length / n) * ch + 2; } });
  }
  detail(x, y, w, h, u) {
    const U = this.ui, g = U.g, it = this.sel ? byN(this.sel) : null; U.panel(x, y, w, h, { cut: 9, trim: 0, top: 'rgba(40,33,34,.6)', bot: 'rgba(18,15,18,.7)' }); const ih = 66, bh = 38; if (it) {
      U.tile('ic', 'it_' + it.id, x + 11, y + 11, 50, { on: 1 }); U.text(it.name, x + 70, y + 24, 14.5, { w: 800, max: w - 80 }); U.text(`${it.cost} gold`, x + 70, y + 43, 14, { f: 'num', w: 600, c: P.gold });
      const by = y + h - ih - bh - 12, roomH = by - (y + 68) - 4, S = Object.entries(it.stats); const tl = it.text ? U.lines(it.text, w - 26, 11.5) : [], fullH = S.length * 17 + (tl.length ? 6 + tl.length * 16.5 : 0) + (it.from.length ? 40 : 0);
      U.scroll('det', x + 4, y + 66, w - 8, roomH, fullH, (y0) => { let Y = y0 + 9; for (const [k, v] of S) { const [a, b] = statLine(k, v); U.text(a, x + 13, Y, 12, { c: P.dim, w: 600 }); U.text(b, x + w - 16, Y, 15, { f: 'num', w: 600, al: 'right' }); Y += 17; } if (tl.length) { Y += 4; for (const l of tl) { U.text(l, x + 13, Y, 11.5, { w: 400, c: '#e8dcc2', sh: 0 }); Y += 16.5; } } if (it.from.length) { Y += 12; U.text('Made from', x + 13, Y, 11, { c: P.dim }); let X = x + 84; it.from.forEach((f, i) => { U.tile('ic', 'it_' + f, X, Y - 14, 28, { dim: !u.inv.includes(ITEM[f].n) }); U.zone('mf' + i, X, Y - 14, 28, 28, () => { this.sel = ITEM[f].n; }); X += 34; }); } });
      const own = u.inv.indexOf(it.n), why = canBuy(u, it), p = plan(u, it).cost; const owned = own >= 0 && this.slot != null && u.inv[this.slot] === it.n;
      if (owned) U.btn('sell', x + 10, by, w - 20, bh, `Sell for ${worth(it.n)}`, () => { this.G.order([11, this.slot]); this.slot = null; }, { size: 14 });
      else U.btn('buy', x + 10, by, w - 20, bh, why === '' ? `Buy for ${p}` : why === 'gold' ? `${Math.ceil(p - u.gold)} more gold` : why === 'have' ? 'You own this' : why === 'boot' ? 'One pair of boots is enough' : 'Your bag is full', () => this.G.order([10, it.n]), { kind: 'gold', dis: why !== '', size: 14.5, snd: 'buy' });
    }
    // what you carry
    const s = Math.min(34, (w - 20 - 25) / 6), iy = y + h - 56; U.text('Your bag', x + 12, iy, 10.5, { c: P.dim }); for (let i = 0; i < 6; i++) { const n = u.inv[i], X = x + 10 + i * (s + (w - 20 - s * 6) / 5); U.tile('ic', n ? 'it_' + byN(n).id : null, X, iy + 11, s, { on: this.slot === i && n }); if (n) U.zone('bag' + i, X, iy + 11, s, s, () => { this.sel = n; this.slot = this.slot === i ? null : i; }); }
    if (this.slot != null && !u.inv[this.slot]) this.slot = null;
  }

  // ---------------------------------------------------------------- scoreboard, and what your skills do
  board() {
    const U = this.ui, G = this.G, S = G.S, me = G.me, [x, y, w, h] = this.frameBox(800, 380); this.head(x, y, w, 'Score', (X, Y) => U.text(mmss(S.tick / 30), X, Y + 0.5, 17, { f: 'num', w: 600, c: P.dim }));
    const cols = [['K / D', 0.36], ['Creeps', 0.45], ['Gold', 0.54], ['Damage', 0.635], ['Towers', 0.725]]; for (const [n, k] of cols) U.text(n, x + w * k, y + 54, 10.5, { al: 'center', c: P.dim }); U.text('Items', x + w * 0.885, y + 54, 10.5, { al: 'center', c: P.dim });
    [me, 1 - me].forEach((t, i) => {
      const u = S.u[t], H = HERO[u.h], Y = y + 64 + i * 62, c = i ? P.red : P.blue; U.shape(x + 10, Y, w - 20, 56, 8); U.g.fillStyle = i ? 'rgba(110,30,22,.24)' : 'rgba(26,60,120,.26)'; U.g.fill(); U.g.fillStyle = c; U.g.fillRect(x + 10, Y + 8, 2, 48); U.g.save(); U.shape(x + 20, Y + 5, 46, 46, 8); U.g.clip(); U.icon('pt', H.key, x + 20, Y + 5, 46, 46, { a: u.dead ? 0.4 : 1 }); U.g.restore(); U.text(i ? G.names[1] : G.names[0], x + 76, Y + 19, 13, { w: 800, max: w * 0.2 }); U.text(`${H.name}, level ${u.lv}`, x + 76, Y + 38, 11, { c: P.dim, max: w * 0.22 });
      const v = [`${u.kk} / ${u.kd}`, u.lh, u.made | 0, u.dmg | 0, u.tdm | 0]; cols.forEach(([, k], j) => U.text(v[j], x + w * k, Y + 28, 17, { f: 'num', w: 600, al: 'center' })); for (let j = 0; j < 6; j++) U.tile('ic', u.inv[j] ? 'it_' + byN(u.inv[j]).id : null, x + w * 0.785 + j * 27, Y + 16, 24);
    });
    const u = S.u[me], H = HERO[u.h]; const Y = y + 196; this.sk = this.sk ?? 0; U.rule(x + 8, Y - 4, w - 16, 0.8);
    for (let i = 0; i < 5; i++) { const s = 44, X = x + 18 + i * 52, k = i === 0 ? H.key + '_' + H.skills[0].key : i < 4 ? H.key + '_' + skillOf(u, i - 1).key : SPELL_KEY(u.sp); U.tile('ic', k, X, Y + 10, s, { on: this.sk === i }); U.zone('sk' + i, X, Y + 10, s, s, () => { this.sk = i; }); }
    const i = this.sk, sk = i === 0 ? H.skills[0] : i < 4 ? skillOf(u, i - 1) : SPELLS[u.sp], lv = i > 0 && i < 4 ? Math.max(1, u.sk[i - 1]) : 1; U.text(sk.name, x + 18, Y + 72, 14, { w: 800 }); U.text(i === 0 ? 'Always on' : i === 4 ? 'Battle spell' : u.sk[i - 1] ? 'Level ' + lv : 'Not learned yet', x + 26 + U.width(sk.name, 14, 'ui', 800), Y + 72.5, 11, { c: P.dim }); U.wrap(i === 4 ? sk.text : skillText(sk, lv, u), x + 18, Y + 82, w * 0.62, 12, { c: '#e2d6be' });
    // who you are right now
    const sx = x + w * 0.70, sw = w * 0.27, s = u.s, A = [['Attack', s.ad | 0], ['Magic', s.ap | 0], ['Armor', s.ar | 0], ['Magic armor', s.mr | 0], ['Attack speed', (s.bas * (1 + s.as / 100)).toFixed(2)], ['Crit chance', (s.cc | 0) + '%'], ['Lifesteal', (s.ls | 0) + '%'], ['Faster skills', (s.cdr | 0) + '%'], ['Speed', Math.round(s.ms * (1 + s.msp / 100) * 20)]]; A.forEach(([a, b], j) => { const yy = Y + 14 + j * 17.4; U.text(a, sx, yy, 11, { c: P.dim }); U.text(b, sx + sw, yy, 14, { f: 'num', w: 600, al: 'right' }); });
  }

  // ---------------------------------------------------------------- settings
  settings() {
    const U = this.ui, G = this.G, s = G.set, m = !!G.S, [x, y, w, h] = this.frameBox(620, 384); this.head(x, y, w, m && G.paused ? 'Paused' : 'Settings'); const cx = x + w * 0.5, L = x + 20, R = cx + 14, cw = w * 0.5 - 34; let Y = y + 60; const lab = (t, X, yy) => U.text(t, X, yy, 12.5, {});
    lab('Music', L, Y); U.slider('mus', L + 92, Y, cw - 96, s.music, (v, k) => G.saveSet({ music: v }, k)); lab('Sounds', L, Y + 36); U.slider('sfx', L + 92, Y + 36, cw - 96, s.sfx, (v, k) => { G.saveSet({ sfx: v }, k); if (k === 2) G.snd('gold'); });
    lab('Buttons', L, Y + 72); U.slider('btn', L + 92, Y + 72, cw - 96, (s.btn - 0.8) / 0.45, (v, k) => G.saveSet({ btn: Math.round((0.8 + v * 0.45) * 100) / 100 }, k)); lab('Camera', L, Y + 108); U.slider('cam', L + 92, Y + 108, cw - 96, (s.cam - 0.85) / 0.4, (v, k) => G.saveSet({ cam: Math.round((0.85 + v * 0.4) * 100) / 100 }, k));
    U.text('near', L + 92, Y + 126, 9.5, { c: P.dim }); U.text('far', L + cw - 4, Y + 126, 9.5, { c: P.dim, al: 'right' });
    const row = (i, t, k, sub) => { const yy = Y + i * 36; lab(t, R, yy - (sub ? 6 : 0)); if (sub) U.text(sub, R, yy + 9, 9.5, { c: P.dim, w: 400, sh: 0 }); U.toggle('t' + k, R + cw - 42, yy, s[k], (v) => G.saveSet({ [k]: v }, 2)); };
    row(0, 'Tips', 'tips'); row(1, 'Shake', 'shake', 'The camera kicks on big hits'); row(2, 'Quick cast', 'quick', 'Keys fire at once, no aiming'); row(3, 'Frame count', 'fps');
    Y += 152; lab('Picture', L, Y); QUAL.forEach(([k, n], i) => U.btn('q' + k, L + 92 + i * 92, Y - 14, 86, 28, n, () => G.saveSet({ quality: k }, 2), { on: s.quality === k, size: 12 })); U.text(m ? 'Picture changes start with the next match.' : 'Auto measures your device and settles by itself.', L + 92, Y + 26, 10, { c: P.dim, w: 400, sh: 0 });
    const by = y + h - 52; if (m) { if (this.sure) { U.text('Give up and lose this match?', L, by + 19, 13, { c: '#ffb3a6' }); U.btn('gu2', x + w - 236, by, 104, 38, 'Give up', () => { this.sure = 0; this.close(); G.order([14]); }, { size: 13.5, c: '#ff9b8c' }); U.btn('gu3', x + w - 124, by, 104, 38, 'Keep going', () => { this.sure = 0; }, { kind: 'gold', size: 13.5 }); } else { U.btn('gu', L, by, 120, 38, 'Give up', () => { this.sure = 1; }, { size: 13.5 }); U.btn('res', x + w - 180, by, 160, 38, G.paused ? 'Resume' : 'Back to the match', () => this.close(), { kind: 'gold', size: 13.5 }); } }
    else { if (document.fullscreenEnabled !== false && G.fullscreen) U.btn('fs', L, by, 150, 38, 'Full screen', () => G.fullscreen(), { icon: 'full', size: 13 }); U.btn('ok', x + w - 140, by, 120, 38, 'Done', () => this.close(), { kind: 'gold', size: 14 }); }
  }
}
