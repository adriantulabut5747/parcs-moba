// The game as a whole: which screen is up, how hard the machine may work, and what each finger and key means.
import * as THREE from 'three';
import { UI } from './ui.js';
import { Menu } from './menu.js';
import { Match } from './game.js';
import { Showroom } from './showroom.js';
import { Post } from './post.js';
import { LOOK } from './world.js';
import { HERO, ROSTER } from '../sim/heroes/index.js';
import { MAP_INFO } from '../sim/map.js';

export const TIERS = {
  low: { name: 'low', high: false, low: true, tex: '_m', shadow: 0, parts: 450, dens: 0.45, cap: 0.75e6 },
  mid: { name: 'mid', high: false, low: true, tex: '_m', shadow: 1024, parts: 800, dens: 0.7, cap: 1.25e6 },
  high: { name: 'high', high: true, low: false, tex: '', shadow: 2048, parts: 1500, dens: 1, cap: 2.8e6 },
};
const DEF = { music: 0.55, sfx: 0.85, btn: 1, cam: 1, tips: true, shake: true, quick: false, fps: false, quality: 'auto', auto: null, pick: { me: 8, foe: -1, spell: 6, map: 2, level: 1 } };
// the maps on offer: the other two come back once they are rebuilt on the same diagonal lane
export const OPEN = [2, 0, 1];
const KEY = 'parcadia';
export class App {
  // env: { R, cv (the 2D canvas over it), A, audio, touch, aa, store, el }
  constructor(env) {
    Object.assign(this, { R: env.R, A: env.A, audio: env.audio, touch: env.touch, aa: env.aa, el: env.el || null, store: env.store || null, insets: env.insets || (() => [0, 0]), net: env.net || null }); this.set = structuredClone(DEF); try { const s = JSON.parse(this.store?.getItem(KEY) || '{}'); Object.assign(this.set, s, { pick: { ...DEF.pick, ...s.pick } }); } catch {} const p = this.set.pick; if (!ROSTER.includes(p.me)) p.me = DEF.pick.me; if (p.foe >= 0 && !ROSTER.includes(p.foe)) p.foe = -1; if (!OPEN.includes(p.map)) p.map = OPEN[0];
    this.ui = new UI(env.cv); this.ui.tap = (z) => this.audio.play(z.snd || 'tap'); this.match = null; this.state = 'boot'; this.w = 640; this.h = 360; this.scale = 1; this.fps = 60; this.slowN = 0; this.fr = []; this.tier();
    const R = this.R; R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.enabled = this.q.shadow > 0; R.info.autoReset = true;
    this.show = new Showroom(R, this.A, { ...this.q, shadow: 1024 }); this.menu = new Menu(this); this.audio.vol?.(this.set);
  }
  tier() { const s = this.set, n = s.quality === 'auto' ? s.auto || (this.touch ? 'mid' : 'high') : s.quality; this.q = { ...TIERS[n] || TIERS.mid }; this.scale = 1; this.settled = 0; const want = this.q.high || !this.aa; if (want && (!this.post || this.post.bloom !== this.q.high)) { this.post?.dispose(); this.post = new Post(this.R, { bloom: this.q.high }); } else if (!want) { this.post?.dispose(); this.post = null; } }
  saveSet(s, k) { Object.assign(this.set, s); if (s.music != null || s.sfx != null) this.audio.vol?.(this.set); if (k !== 1) try { this.store?.setItem(KEY, JSON.stringify(this.set)); } catch {} this.ui.dirty = true; }

  // ---------------------------------------------------------------- size
  size(w, h, dpr = 1) {
    this.w = Math.max(200, w); this.h = Math.max(160, h); this.dpr = dpr; const U = this.ui; [U.sl, U.sr] = this.insets(); U.size(this.w, this.h, Math.min(dpr, 2), this.touch); U.sl /= U.css; U.sr /= U.css; const px = Math.min(dpr, Math.sqrt(this.q.cap / (this.w * this.h)), 2) * this.scale; this.R.setPixelRatio(1); this.R.setSize(Math.round(this.w * px), Math.round(this.h * px), false); this.show.size(this.w, this.h); this.match?.size?.(); if (this.match && !this.menu.name) { this.match.hud?.redo?.(); }
  }
  resize() { this.size(this.w, this.h, this.dpr); }
  canFull() { const e = this.el; return !!(e && (e.requestFullscreen || e.webkitRequestFullscreen)) && !this.standalone; }
  async full(on) { const d = document, is = d.fullscreenElement || d.webkitFullscreenElement; try { if (is && on !== true) await (d.exitFullscreen || d.webkitExitFullscreen).call(d); else if (!is) { await (this.el.requestFullscreen || this.el.webkitRequestFullscreen).call(this.el, { navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape').catch(() => {}); } } catch {} }

  // ---------------------------------------------------------------- matches
  get friends() { return true; }
  maps() { return OPEN.filter((n) => this.A.has(`maps/${MAP_INFO[n].key}.bin`)); }
  async play(o = {}) {
    if (this.busy) return; this.busy = 1; if (this.touch && this.canFull()) this.full(true); const p = this.set.pick, L = this.last; let m; if (o.online) m = o.online; else if (o.again && L) m = { ...L, seed: (Math.random() * 1e9) | 0 }; else { const any = ROSTER.filter((h) => h !== p.me), foe = p.foe >= 0 ? p.foe : any[(Math.random() * any.length) | 0]; const ms = this.maps(); m = { map: ms.includes(p.map) ? p.map : ms[(Math.random() * ms.length) | 0], me: 0, heroes: [{ h: p.me, spell: p.spell }, { h: foe, spell: HERO[foe].spell }], seed: (Math.random() * 1e9) | 0, level: p.level }; } if (o.demo) m.demo = 1; this.last = m;
    this.leaveMatch(true); this.tier(); const A = this.A, g0 = A.got, w0 = A.want; let warm = 0; m.part = () => (A.want > w0 ? ((A.got - g0) / (A.want - w0)) * 0.85 : 0.1) + warm * 0.15; m.fail = null; this.state = 'load'; this.menu.bar = 0; this.menu.tip = null; this.menu.go('loading', m); if (m.heroes.some((h) => h.h > 10)) this.audio.more?.(); this.audio.scene?.('load'); const t0 = performance.now();
    for (let i = 0; ; i++) try { const M = new Match(this, m); this.R.shadowMap.enabled = this.q.shadow > 0; await M.load(); warm = 1; this.match = M; break; } catch (e) { console.error(e); if (i > 1) { m.fail = 'This could not load. Check your connection and try again.'; this.busy = 0; await new Promise((r) => setTimeout(r, 2600)); this.menu.go('select', { online: 0 }); this.state = 'menu'; return; } m.fail = 'Trying again'; await new Promise((r) => setTimeout(r, 1200)); m.fail = null; }
    if (m.net && (await m.net.begin(this.match)) === false) { this.busy = 0; const w = m.net.err; this.leaveMatch(); m.net.leave(); m.net.err = w || 'Your friend left.'; m.net.was = 'join'; this.menu.go('online'); return; } const left = 1500 - (performance.now() - t0); if (left > 0 && !o.fast) await new Promise((r) => setTimeout(r, left)); this.begin();
  }
  begin() { const U = this.ui; this.busy = 0; this.menu.name = ''; this.state = 'match'; this.show.f && (this.show.want = -1); this.size(this.w, this.h, this.dpr); U.z = []; U.press = null; U.g.setTransform(U.k, 0, 0, U.k, 0, 0); U.g.clearRect(0, 0, U.w, U.h + 40); this.match.hud.redo(); this.audio.scene?.('match', this.match.o.map); this.warmT = 2.5; this.fr.length = 0; this.R.toneMappingExposure = LOOK[this.match.o.map].exposure; }
  ended(m) { this.state = 'end'; this.menu.go('end', m); this.audio.scene?.('end', m.S.win === m.me); }
  leaveMatch(keep) { const m = this.match; if (m) { this.match = null; m.dispose(); this.R.renderLists?.dispose?.(); } this.R.toneMappingExposure = 1.05; if (!keep) { this.state = 'menu'; this.audio.scene?.('menu'); this.R.shadowMap.enabled = true; } }
  quit() { this.net?.leave(); this.leaveMatch(); this.menu.go('home'); }

  // ---------------------------------------------------------------- the loop
  frame(dt) {
    const U = this.ui; U.dt = Math.min(dt, 0.05); U.now = performance.now(); const d = Math.min(dt, 0.1); this.audio.tick?.(d);
    const m = this.match; if (m && this.state !== 'load') { m.fps = this.fps; m.frame(d); if (this.match !== m) return; if (this.menu.name) this.menu.frame(d); m.draw(); if (this.state === 'match') this.pace(dt); return; }
    this.show.frame(d); this.R.toneMappingExposure = 1.05; if (this.state === 'load') { this.half = !this.half; if (this.half) this.show.draw(this.post); } else this.show.draw(this.post); this.menu.frame(d);
  }
  // watches how long pictures take, and draws fewer dots when the machine can't keep up
  pace(dt) {
    if (dt > 0.4) return; this.fr.push(dt); if (this.warmT > 0) { this.warmT -= dt; if (this.warmT <= 0) this.fr.length = 0; if (this.fr.length > 40) this.fr.shift(); return; } let s = 0; for (const x of this.fr) s += x; if (s < 1.5) return; const avg = s / this.fr.length; this.fps = 1 / avg; this.fr.length = 0; if (this.settled || this.set.quality !== 'auto') return;
    if (this.try) { const t = this.try; this.try = 0; if (avg > t * 0.93 && avg > 0.031 && avg < 0.036) { this.scale = this.was; this.settled = 1; this.resize(); return; } }
    if (avg > 0.0235) { if (++this.slowN < 2 && avg < 0.04) return; this.slowN = 0; const st = [1, 0.85, 0.72, 0.6], i = st.findIndex((x) => x <= this.scale + 0.01); if (i < st.length - 1) { this.was = this.scale; this.try = avg; this.scale = st[i + 1]; this.resize(); this.warmT = 0.5; } else { this.settled = 1; const down = { high: 'mid', mid: 'low' }[this.q.name]; if (down) this.saveSet({ auto: down }); } } else this.slowN = 0;
  }

  // ---------------------------------------------------------------- fingers
  down(id, x, y, btn, mouse) {
    this.audio.unlock?.(); const m = this.match, U = this.ui; if (this.state === 'match' && m) { if (m.panels.name) U.down(id, x, y); else m.hud.down(id, x, y, btn, mouse); return; } if (btn) return; U.down(id, x, y); if (U.press?.z.turn) this.px = x;
  }
  move(id, x, y, mouse) {
    const m = this.match, U = this.ui; if (this.state === 'match' && m) { if (m.panels.name) U.move(id, x, y); else m.hud.move(id, x, y, mouse); return; } if (U.press?.p === id && U.press.z.turn && this.px != null) { this.menu.drag((x - this.px) / U.css); this.px = x; return; } U.move(id, x, y);
  }
  up(id) { this.px = null; this.show.hold = 0; const m = this.match; if (this.state === 'match' && m) { if (m.panels.name) this.ui.up(id); m.hud.up(id); return; } this.ui.up(id); }
  wheel(x, y, d) { if (this.ui.wheel(x, y, d)) return; if (this.state === 'match' && this.match && !this.match.panels.name) { const c = Math.max(0.85, Math.min(1.2, this.set.cam + Math.sign(d) * 0.03)); this.match.saveSet({ cam: c }); } }
  key(code, on) {
    const m = this.match, N = this.menu; if (on) this.audio.unlock?.(); if (this.state === 'match' && m) {
      if (code === 'Tab') { if (on && !m.panels.name) m.open('board'); else if (!on && m.panels.name === 'board') m.panels.close(); return true; } if (on && code === 'KeyP') { if (m.panels.name === 'shop') m.panels.close(); else if (!m.panels.name) m.open('shop'); return true; } if (on && code === 'Escape' && !m.hud.sk) { if (m.panels.name) m.panels.close(); else m.open('settings'); return true; } if (m.panels.name) return false; m.hud.key(code, on); return /^(Space|Arrow|Tab)/.test(code);
    }
    if (!on) return false; if (N.panels.name) { if (code === 'Escape') N.panels.close(); return true; } if (N.name === 'online') { if (/^(Digit|Numpad)\d$/.test(code)) N.type(code.at(-1)); else if (code === 'Backspace') N.type('<'); else if (code === 'Enter' && N.pad?.length === 5) this.joinRoom(N.pad); }
    if (code === 'Escape' && (N.name === 'select' || N.name === 'heroes' || N.name === 'how' || N.name === 'online')) { if (N.spells) { N.spells = 0; this.ui.dirty = true; } else { this.net?.leave(); N.go('home'); } } if (N.name === 'home' && (code === 'ArrowLeft' || code === 'ArrowRight')) N.turn(code === 'ArrowLeft' ? -1 : 1); return false;
  }
  away(hid) { this.audio.away?.(hid); const m = this.match; if (hid && this.state === 'match' && m && !m.online && !m.S.over) { m.hud.drop(); if (m.panels.name !== 'settings') m.open('settings'); } }

  // ---------------------------------------------------------------- friends
  async makeRoom() { await this.netReady?.(); this.net?.make(); this.ui.dirty = true; }
  // a match the page was closed on, still waiting on the other side
  async backIn() { if (!this.store || !(() => { try { return sessionStorage.getItem('parcadia.match'); } catch { return 0; } })()) return; await this.netReady?.(); if (this.net?.resume()) this.menu.go('online'); }
  async joinRoom(c) { await this.netReady?.(); this.net?.join(c); this.ui.dirty = true; }
  toRoom() { const n = this.net; this.leaveMatch(); if (n?.their) { n.again?.(); this.menu.go('select', { online: 1 }); } else this.menu.go('online'); }
  async share(c) { const url = `${location.origin}${location.pathname}?room=${c}`; try { if (navigator.share && this.touch) await navigator.share({ title: 'Parcadia', text: `Play me in Parcadia. Room ${c}`, url }); else await navigator.clipboard.writeText(url); } catch {} }
}
