// One match: the rules at 30 steps a second, the picture as often as the screen allows, and the words and sounds in between.
import * as THREE from 'three';
import { View } from './view.js';
import { LOOK } from './world.js';
import { Overlay, letterSheet } from './ov.js';
import { Hud, PHRASES } from './hud.js';
import { Panels } from './panels.js';
import { P } from './ui.js';
import { newMatch, step, K, MON, xpNeed } from '../sim/sim.js';
import { DT } from '../sim/math.js';
import { HERO } from '../sim/registry.js';
import { getMap, W as MW, H as MH } from '../sim/map.js';
import { makeBot, botStep, LEVELS } from '../sim/bot.js';

const NAMES = { [MON.TIDE]: 'Tide', [MON.EMBER]: 'Ember' };

export class Match {
  // o: { map, me, heroes: [{h, spell}, …], seed, level } and, online, net
  constructor(app, o) {
    this.app = app; this.o = o; this.me = o.me ?? 0; this.net = o.net || null; this.online = !!o.net; this.set = app.set; this.fps = 60; this.ping = 0; this.acc = 0; this.t = 0; this.speed = 1; this.paused = false; this.bub = {}; this.endT = 0; this.lowT = 0;
    this.names = this.online ? ['You', o.net.rival || 'Rival'] : ['You', `${LEVELS[o.level].name} bot`];
    this.S = newMatch({ seed: o.seed, map: o.map, heroes: o.heroes }); this.M = getMap(o.map); this.bots = o.demo ? [makeBot(o.level, o.seed + 1), makeBot(o.level, o.seed + 2)] : this.online ? [] : this.me ? [makeBot(o.level, o.seed + 7), null] : [null, makeBot(o.level, o.seed + 7)];
  }
  get u() { return this.S.u[this.me]; }
  get e() { return this.S.u[1 - this.me]; }
  get over() { return this.net ? this.net.over : !!this.S.over; } // online, only once both sides agree
  xpNeed(lv) { return xpNeed(lv); }
  touch() { return this.app.touch; }
  saveSet(s, k) { this.app.saveSet(s, k); if (s.btn != null || s.tips != null) this.hud.lw = 0; if (s.cam != null) this.view.zoom = s.cam; }
  snd(n, v) { this.app.audio.play(n, v); }
  fullscreen() { this.app.full(); }

  async load() {
    const { R, A, q, ui } = this.app; this.view = new View(R, A, q); await this.view.load(this.o.map, this.o.heroes.map((h) => h.h)); this.view.zoom = this.set.cam;
    this.ov = new Overlay(this.app.letters || (this.app.letters = letterSheet((w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; })));
    this.hud = new Hud(ui, this); this.panels = new Panels(ui, this); this.view.snd = (e, x, y) => this.heard(e, x, y); this.view.num = (e, n) => this.ov.num(this.view, e, n);
    R.toneMappingExposure = LOOK[this.o.map].exposure; this.view.start(this.S, this.me); this.mapPic = this.photo(); this.size();
    // every shader is made now, so nothing stutters when it first shows
    this.warm(); return this;
  }
  // draws everything once, small and unseen
  warm() {
    const { R } = this.app, v = this.view, rt = new THREE.WebGLRenderTarget(64, 32); v.frame(0.016, 1); for (const o of v.w.scene.children) o.userData.fc = o.frustumCulled, (o.frustumCulled = false);
    R.setRenderTarget(rt); R.render(v.scene, v.cam); R.setRenderTarget(null); for (const o of v.w.scene.children) if ('fc' in o.userData) o.frustumCulled = o.userData.fc; rt.dispose();
    R.compile(v.scene, v.cam);
  }
  // the small map is a real picture of the place, taken from straight above
  photo() {
    if (this.view.w.mini) return this.view.w.mini;
    const { R } = this.app, w = 520, h = 230, c = new THREE.OrthographicCamera(-MW / 2, MW / 2, MH / 2, -MH / 2, 1, 80), rt = new THREE.WebGLRenderTarget(w, h, { colorSpace: THREE.SRGBColorSpace }); c.position.set(0, 50, 0); c.up.set(0, 0, -1); c.lookAt(0, 0, 0); c.updateMatrixWorld();
    const v = this.view, U = v.U, k = U.uFowK.value, hide = []; U.uFowK.value = 0; for (const e of v.ents.values()) { hide.push(e.o); e.o.visible = false; } v.w.aim(0, 0); const sh = v.w.sun.castShadow; v.w.sun.castShadow = false; R.setRenderTarget(rt); R.render(v.scene, c); const px = new Uint8Array(w * h * 4); R.readRenderTargetPixels(rt, 0, 0, w, h, px); R.setRenderTarget(null); rt.dispose(); v.w.sun.castShadow = sh; U.uFowK.value = k; for (const o of hide) o.visible = true;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), id = g.createImageData(w, h), ex = LOOK[this.o.map].exposure * 0.72;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((h - 1 - y) * w + x) * 4, j = (y * w + x) * 4, free = this.walk(x / w, y / h), wz = (y / h - 0.5) * MH, wx = (x / w - 0.5) * MW, lane = free && Math.abs(wz) < 5.2 ? 1.22 : 1, k2 = (free ? 1.12 : 0.3) * lane, my = (wx < 0) === !this.me, tn = free ? (lane > 1 ? 0.16 : 0.07) * Math.min(1, Math.abs(wx) / 14) : 0, tc = my ? [70, 140, 255] : [255, 86, 66];
      const v3 = [0, 1, 2].map((c3) => 255 * Math.min(1, (px[i + c3] / 255) * ex) ** 0.74), mean = (v3[0] + v3[1] + v3[2]) / 3; for (let c3 = 0; c3 < 3; c3++) id.data[j + c3] = Math.max(0, Math.min(255, ((mean + (v3[c3] - mean) * 1.5 - 128) * 1.14 + 128) * k2)) * (1 - tn) + tc[c3] * tn; id.data[j + 3] = 255; }
    g.putImageData(id, 0, 0); return cv;
  }
  walk(px, py) { const f = this.M.free, w = MW * 2 + 1, i = Math.min(w - 1, Math.round(px * (w - 1))), j = Math.min(MH * 2, Math.round(py * MH * 2)); return f[j * w + i] > -0.15; }
  size() { const { ui, R } = this.app, w = this.app.w, h = this.app.h; this.view.size(w, h); const px = R.domElement.height || h; this.ov.size(R.domElement.width || w, px, px / ui.h * 0.93); this.hud.lw = 0; }

  // ---------------------------------------------------------------- panels
  open(n) { this.hud.drop(); this.hud.hide = true; this.panels.open(n); this.paused = !this.online && !this.over && n === 'settings'; }
  closed() { this.paused = false; this.hud.hide = false; const U = this.app.ui; U.z = []; U.g.setTransform(U.k, 0, 0, U.k, 0, 0); U.g.clearRect(0, 0, U.w, U.h); this.hud.redo(); }
  order(x) { this.hud.q.push(x); this.app.ui.dirty = true; }
  peek(x, y, on) { this.view.look = on ? [x, y] : null; }

  // ---------------------------------------------------------------- one picture
  frame(dt) {
    this.t += dt; const end = this.over; if (end) this.endT += dt;
    const slow = end && this.endT < 1.3 ? 0.35 : 1;
    if (!this.paused) {
      this.acc += Math.min(dt, 0.25) * slow; let n = 0;
      if (this.net) { this.net.pump(this, dt); n = this.net.steps; if (this.net.steps) this.acc = this.net.frac; this.al = this.net.frac; }
      else { while (this.acc >= DT && n < 6) { this.acc -= DT; n++; this.once(); } if (n === 6) this.acc = 0; this.al = this.acc / DT; }
    }
    this.view.frame(this.paused ? 0 : dt * slow, Math.min(1, this.al)); this.ov.frame(this.view, dt, { names: this.names, me: 'You', say: this.bub, off: this.done });
    for (const k in this.bub) if ((this.bub[k].t -= dt) <= 0) delete this.bub[k];
    if (this.panels.name) this.panels.frame(dt); else this.hud.frame(dt);
    if (end && this.endT > 3.1 && !this.done) { this.done = 1; if (this.panels.name) this.panels.close(); this.app.ended(this); }
    this.app.audio.listen(this.view.cx, this.view.cz); this.music(dt);
  }
  // one step of the rules, against the computer
  once() {
    const S = this.S, c = [0, 1].map((t) => (this.bots[t] ? botStep(S, S.u[t], this.bots[t]) : this.hud.cmd())); step(S, c); this.view.tick(S); this.tell(S.ev);
  }
  // how tense it is decides which layers of the music play
  music(dt) {
    this.lowT -= dt; if (this.lowT > 0) return; this.lowT = 0.4; const S = this.S, u = this.u, e = this.e; let k = 0.25; const d = Math.hypot(u.x - e.x, u.y - e.y); if (!u.dead && !e.dead && d < 11) k = 0.62; if (!u.dead && !e.dead && d < 11 && Math.min(u.hp / u.mhp, e.hp / e.mhp) < 0.5) k = 0.9; const core = S.u.filter((q) => q.k === K.CORE); if (core.some((q) => q.hp < q.mhp * 0.6)) k = 1; if (u.dead) k = 0.12; this.app.audio.mood(k); const low = !u.dead && u.hp < u.mhp * 0.25; this.app.audio.pulse(low);
  }

  // ---------------------------------------------------------------- what is said
  heard(e, x, y) { this.app.audio.event(e, x, y, this); }
  tell(ev) {
    const H = this.hud, S = this.S, me = this.me, mu = S.u[me], fo = S.u[1 - me], mk = HERO[mu.h].key, fk = HERO[fo.h].key, bl = P.blue, rd = P.red, mine = (id) => id === mu.id, name = HERO[fo.h].name;
    for (const e of ev) switch (e.k) {
      case 'kill': {
        const v = S.u.find((q) => q.id === e.u); if (!v || v.k !== K.HERO) break;
        if (mine(e.by)) { H.say(e.s > 2 ? `${e.s} in a row` : `You took ${name} down`, { a: mk, b: fk, ac: bl, bc: rd, big: 1, c: P.gold, sub: e.v ? `+${Math.round(e.v)} gold` : '' }); this.snd('win1'); }
        else if (mine(e.u)) { const by = e.by === fo.id; H.say(by ? `${name} took you down` : 'You fell', { a: by ? fk : null, b: by ? mk : null, ac: rd, bc: bl, big: 1, c: rd, tc: '#ffd0c4' }); H.by = by ? `Beaten by ${name}. Spend your gold` : 'Spend your gold while you wait'; }
        else H.say(`${name} fell`, { c: P.gold }); break;
      }
      case 'first': H.say(mine(e.u) ? 'First blow is yours' : `First blow to ${name}`, { c: mine(e.u) ? P.gold : rd }); break;
      case 'tower': { const my = e.t === me; H.say(my ? 'Your tower has fallen' : 'Their tower has fallen', { big: 1, c: my ? rd : P.gold, tc: my ? '#ffd0c4' : null, sub: my ? 'Fall back and hold the next one' : 'Push on to the next one' }); (H.pings ||= []).push({ t: H.time, x: e.x, y: e.y, c: my ? rd : P.gold }); break; }
      case 'bossup': H.say('The great beast has woken', { big: 1, sub: 'Whoever fells it gets it on their side' }); break;
      case 'bossdown': { const b = S.u.find((q) => q.id === e.u); const my = b ? b.t === me : e.u === mu.id; H.say(my ? 'The great beast walks with you' : 'The great beast walks with them', { big: 1, c: my ? P.gold : rd, tc: my ? null : '#ffd0c4' }); break; }
      case 'buff': if (mine(e.u) && NAMES[e.v]) H.say(e.v === MON.TIDE ? 'Tide: more mana, quicker skills' : 'Ember: your hits burn and slow', { c: e.v === MON.TIDE ? '#6fd0ff' : '#ff9a5a' }); else if (e.u === fo.id && NAMES[e.v]) H.say(`${name} has ${NAMES[e.v]}`, { c: rd }); break;
      case 'wave': if (S.wave === 1 || S.tick < 30 * 14) H.say('Creeps are on their way'); break;
      case 'level': if (mine(e.u) && e.v === 4) H.say('Your great skill is open'); break;
      case 'emote': this.bub[e.u] = { s: PHRASES[e.v] || '', t: 2.6 }; break;
      case 'win': { const my = e.t === me; H.drop(); this.app.audio.mood(-1); this.snd(my ? 'victory' : 'defeat'); if (this.panels.name) this.panels.close(); break; }
      case 'halt': break;
    }
    if (this.over && !this.saidEnd) { this.saidEnd = 1; const c = S.u.find((q) => q.k === K.CORE && q.t !== S.win); if (c) this.view.look = [c.x, c.y]; H.drop(); H.hide = true; const U = this.app.ui; U.g.setTransform(U.k, 0, 0, U.k, 0, 0); U.g.clearRect(0, 0, U.w, U.h); }
  }
  draw() {
    const { R, post } = this.app; const v = this.view; if (post) post.render(v.scene, v.cam, LOOK[this.o.map], this.ov, v); else { R.render(v.scene, v.cam); this.ov.draw(R); }
  }
  dispose() { this.view?.end?.(); this.dead = 1; this.app.audio.pulse(false); }
}
