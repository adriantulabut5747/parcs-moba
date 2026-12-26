// Health bars, names and the numbers that fly off when something is hit. One draw for all of it, on top of the 3D.
import * as THREE from 'three';
import { K, MON } from '../sim/sim.js';
import { HERO } from '../sim/registry.js';
import { HS } from './view.js';

const MAX = 1400, CH = 34, AT = 1024;
// letters painted once onto a sheet: white inside, black around, tinted when used
export function letterSheet(make) {
  const c = make(AT, 256), g = c.getContext('2d'), m = {}; const fz = 40; g.clearRect(0, 0, AT, 256); g.font = `700 ${fz}px "Barlow Condensed", sans-serif`; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; let x = 3, y = 0;
  const put = (k, w, fn) => { if (x + w + 12 > AT) { x = 3; y += 50; } fn(x + 5, y + 38); m[k] = [x, y, w + 10, 50, w]; x += w + 13; };
  for (let i = 33; i < 127; i++) { const s = String.fromCharCode(i), w = g.measureText(s).width; put(s, w, (a, b) => { g.lineWidth = 8; g.strokeStyle = '#000'; g.strokeText(s, a, b); g.fillStyle = '#fff'; g.fillText(s, a, b); }); }
  put('coin', 34, (a, b) => { g.beginPath(); g.arc(a + 17, b - 14, 16, 0, 7); g.fillStyle = '#000'; g.fill(); g.beginPath(); g.arc(a + 17, b - 14, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(a + 17, b - 14, 8.5, 0, 7); g.lineWidth = 3; g.strokeStyle = '#555'; g.stroke(); });
  put('dot', 30, (a, b) => { const l = g.createRadialGradient(a + 15, b - 14, 0, a + 15, b - 14, 15); l.addColorStop(0, '#fff'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(a, b - 29, 30, 30); });
  const d = g.getImageData(0, 0, AT, 256), t = new THREE.DataTexture(new Uint8Array(d.data.buffer.slice(0)), AT, 256); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; m[' '] = [0, 0, 0, 0, 10]; return { t, m };
}
const rgb = (h, a = 1) => { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, a]; };
const COL = { me: rgb('#62d96b'), ally: rgb('#49a6ff'), foe: rgb('#ff4a3a'), mon: rgb('#f0b648'), phys: rgb('#ffe3b0'), mag: rgb('#7fe3ff'), true: rgb('#ffffff'), crit: rgb('#ffb21e'), hurt: rgb('#ff5648'), heal: rgb('#78f08a'), gold: rgb('#ffd35c'), text: rgb('#fff6e4'), dim: rgb('#cfc4b0') };

export class Overlay {
  constructor(sheet) {
    this.m = sheet.m; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
    this.d = new Float32Array(MAX * 16); this.b = new THREE.InstancedInterleavedBuffer(this.d, 16); this.b.setUsage(THREE.DynamicDrawUsage); ['iR', 'iU', 'iC', 'iE'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(this.b, 4, i * 4)));
    const m = new THREE.ShaderMaterial({ uniforms: { t: { value: sheet.t }, uS: { value: new THREE.Vector2(800, 400) } }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 iR,iU,iC,iE; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; uniform vec2 uS; varying float vM; void main(){ vQ=position.xy; vC=iC; vE=iE; vZ=iR.zw; vM=iU.w<0.?1.:0.; vU=vM>.5?iU.xy:mix(iU.xy,iU.zw,position.xy)/vec2(1024.,256.); if(vM>.5) vU=iU.xy; vec2 p=(iR.xy+position.xy*iR.zw)/uS*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }',
      fragmentShader: `uniform sampler2D t; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; varying float vM;
        void main(){ if(vM<.5){ vec4 k=texture2D(t,vU,-.6); float a=min(1.,k.a*1.25)*vC.a, w=smoothstep(.10,.62,k.r); vec3 tc=mix(min(vC.rgb*1.06+.10,vec3(1.)),vC.rgb*vec3(.98,.86,.78),smoothstep(.28,.78,vQ.y)); gl_FragColor=vec4(w*tc*a,a); return; }
          // a bar: vE = part, lost part, shield part, how many marks; vU.x = frame px, vU.y = style
          if(vU.y>1.5){ // the level, on a round boss with a bronze rim
            float R=vZ.x*.5; vec2 k=(vQ-.5)*2.; float r=length(k), aa=1./R, up=dot(k,vec2(-.45,-.89)); float a=smoothstep(1.,1.-aa*1.5,r)*vC.a; vec3 rim=mix(vec3(.26,.15,.06),vec3(1.,.82,.46),smoothstep(-.7,.9,up/max(r,.3))); rim*=1.-.55*smoothstep(.10,.0,abs(r-.70)); vec3 mid=mix(vC.rgb*.42,vC.rgb*.13,clamp(vQ.y*1.2,0.,1.))+vec3(.03);
            mid+=vC.rgb*.30*smoothstep(.45,.66,r)*(1.-vQ.y); vec3 c=mix(mid,rim,smoothstep(.68,.68+aa*1.5,r)); c=mix(c,vec3(.03,.02,.015),smoothstep(.90,.90+aa*1.5,r)); gl_FragColor=vec4(c*a,a); return; }
          if(vU.y>.5){ // a hero's bar: a dark seat, a bronze line round it, slanted ends, glass over the colour
            vec2 p=vQ*vZ; float H=vZ.y, u=vU.x, sl=.42; float dx=min(p.x+u*2.,(vZ.x-p.x-(p.y)*sl)*.92), dy=min(p.y,H-p.y), d=min(dx,dy); float a=clamp(d+.5,0.,1.)*vC.a; vec3 c=vec3(.03,.022,.018);
            float ln=smoothstep(.0,.6,d-u*.75)*smoothstep(.0,.6,u*1.75-d); c=mix(c,mix(vec3(.98,.80,.46),vec3(.42,.25,.10),clamp(vQ.y*1.15,0.,1.)),ln); float b=u*2.3; float ins=clamp(d-b+.5,0.,1.);
            if(ins>0.){ float w=vZ.x-b-H*sl*.5-b*.6; float y=(p.y-b)/(H-2.*b), x=(p.x-b+(p.y-H*.5)*sl)/w; vec3 k=vec3(.075,.06,.065)*(1.6-y*.9); float tot=vE.x+vE.z, over=max(1.,tot), hp=vE.x/over, sh=tot/over, lg=vE.y/over; float px=1./w;
              vec3 f=vC.rgb*mix(1.12,.62,smoothstep(.05,1.,y)); f=mix(f,min(vC.rgb*1.35+.22,vec3(1.)),smoothstep(.52,.10,y)*.62); f+=vC.rgb*.35*smoothstep(.72,1.,y); f+=vec3(1.,.96,.86)*.35*smoothstep(px*3.5,0.,abs(x-hp+px*2.));
              vec3 sc=mix(vec3(1.),vec3(.66,.76,.92),y); vec3 lc=mix(vec3(1.,.96,.80),vec3(1.,.70,.32),y);
              if(x<lg) k=mix(k,lc,.95); if(x<sh) k=sc; k=mix(k,f,clamp((hp-x)/px+.5,0.,1.));
              if(vE.w>1.&&x<sh){ float n=vE.w/over, s=x*n, wd=n*px, g=fract(s), m=mod(floor(s)+1.,4.); bool big=m<.5; if(g>1.-wd*(big?u*1.0:u*.55)&&s<vE.w*tot/over-.02&&(big||y<.5)) k*=big?.16:.52; }
              c=mix(c,k,ins); } gl_FragColor=vec4(c*a,a); return; }
          vec2 p=vQ*vZ; float b=vU.x; vec2 q=min(p,vZ-p); if(q.x<b||q.y<b){ gl_FragColor=vec4(vec3(.02,.015,.02)*vC.a*.92,vC.a*.92); return; }
          vec2 z=vZ-2.*b; float x=(p.x-b)/z.x, y=(p.y-b)/z.y; vec3 c=vec3(.10,.085,.095); float tot=vE.x+vE.z, over=max(1.,tot); float hp=vE.x/over, sh=tot/over, lg=vE.y/over;
          if(x<hp){ c=vC.rgb*(y<.5?mix(1.28,1.02,y*2.):mix(.84,.66,(y-.5)*2.)); c+=vec3(1.,.95,.85)*.16*smoothstep(.30,.0,y); } else if(x<sh) c=vec3(.93,.95,1.)*(y<.5?1.:.78); else if(x<lg) c=vec3(1.,.93,.72);
          if(vE.w>1.&&x<sh){ float n=vE.w/over; float s=x*n; float w=n/z.x; float f=fract(s); float k=floor(s); float big=mod(k+1.,4.)<.5?1.:0.; if(f>1.-w*(big>.5?1.7:1.)&&s<vE.w*tot/over-.02&&(big>.5||y<.55)) c*=big>.5?.18:.45; }
          gl_FragColor=vec4(c*vC.a,vC.a); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.cam = new THREE.Camera(); this.n = 0; this.nums = []; this.lag = new Map(); this.s = 1;
  }
  size(w, h, s) { this.w = w; this.h = h; this.s = s; this.mesh.material.uniforms.uS.value.set(w, h); }
  raw(x, y, w, h, u0, v0, u1, v1, c, a, e0 = 0, e1 = 0, e2 = 0, e3 = 0) { if (this.n >= MAX) return; const d = this.d; let i = this.n++ * 16; d[i++] = x; d[i++] = y; d[i++] = w; d[i++] = h; d[i++] = u0; d[i++] = v0; d[i++] = u1; d[i++] = v1; d[i++] = c[0]; d[i++] = c[1]; d[i++] = c[2]; d[i++] = c[3] * a; d[i++] = e0; d[i++] = e1; d[i++] = e2; d[i] = e3; }
  bar(x, y, w, h, c, f, lag, sh, marks, a = 1, fr = 1, kind = 0) { this.raw(x, y, w, h, fr, kind, 0, -1, c, a, f, lag, sh, marks); }
  width(s, z) { let w = 0; for (const c of s) w += (this.m[c]?.[4] ?? 16); return (w * z) / 40; }
  text(s, x, y, z, c, a = 1, al = 0.5) { const k = z / 40; let X = x - this.width(s, z) * al; for (const ch of s) { const m = this.m[ch]; if (!m) continue; if (m[2]) this.raw(X - 5 * k, y - 27 * k, m[2] * k, m[3] * k, m[0], m[1], m[0] + m[2], m[1] + m[3], c, a); X += m[4] * k; } }
  pic(n, x, y, z, c, a = 1) { const m = this.m[n]; this.raw(x - z / 2, y - z / 2, z, z, m[0] + 5, m[1] + 6, m[0] + m[2] - 5, m[1] + 6 + m[4], c, a); }

  // ---- numbers
  // Each target has a short ladder of places for its numbers, so they never lie on top of each other; hits that land together are added up.
  pop(o) { if (this.nums.length > 40) this.nums.shift(); let row = 0; if (o.u != null) { const busy = new Set(); for (const q of this.nums) if (q.u === o.u && q.side === o.side && q.t < 0.5) busy.add(q.row); while (busy.has(row) && row < 4) row++; } this.nums.push({ t: 0, a: 1, ...o, row }); }
  num(v, e, n) {
    const my = v.my, mine = e.by === my, me = e.u === my; if (e.k === 'gold') { if (e.l) this.pop({ x: e.x, y: 1.5, z: e.y, s: '+' + Math.round(e.v), c: COL.gold, z0: 14, life: 1.0, up: 1.2, coin: 1 }); return; }
    if (e.k === 'heal') { if (n && n.k === K.HERO && (e.u === my || v.me < 0)) this.pop({ x: n.sx, y: 1.7, z: n.sy, s: '+' + Math.round(e.v), c: COL.heal, z0: 13, life: 0.8, up: 1.4, dx: -0.5 }); return; }
    if (!(mine || me || v.me < 0) || e.v < 1) return; const big = n && (n.k === K.HERO || n.k === K.TOWER || n.k === K.CORE);
    // a burning or bleeding target shows one growing number, not a cloud of small ones
    const hero = n && n.k === K.HERO, side = !hero ? 0 : me ? -1 : 1, key = e.u + ':' + (e.d ? 'd' : '') + e.ty; { const o = this.nums.find((q) => q.key === key && !e.c === !q.crit && q.t < (e.d ? 0.5 : 0.22)); if (o) { o.v += e.v; o.s = String(Math.round(o.v)) + (o.crit ? '!' : ''); o.t = Math.min(o.t, 0.1); return; } }
    const c = me ? COL.hurt : e.c ? COL.crit : e.ty === 1 ? COL.mag : e.ty === 2 ? COL.true : COL.phys, z = e.c ? 19 : e.d ? 11 : me ? 12.5 : big ? 15 : 12;
    this.pop({ key, u: e.u, side, v: e.v, x: hero ? n.sx : e.x, y: hero ? 1.75 * HS : big ? 2.4 : 1.35, z: hero ? n.sy : e.y, s: String(Math.round(e.v)) + (e.c ? '!' : ''), c, z0: z, life: e.c ? 0.9 : 0.7, up: 0.35, crit: e.c });
  }
  // ---- each picture
  frame(v, dt, opt = {}) {
    if (opt.off) { this.n = 0; return; }
    this.n = 0; const S = v.S, s = this.s, w = this.w, h = this.h, my = v.my, out = {};
    for (const e of v.ents.values()) {
      const u = e.un; if (!u || !e.on || e.fade < 0.2 || e.dead || u.dead) continue; const hero = e.k === K.HERO, build = e.k === K.TOWER || e.k === K.CORE; if (e.k === K.PET && e.n === 'greg') continue;
      const ty = hero ? (e.rig === 'human' ? 2.72 : 2.18) * HS : build ? (e.k === K.CORE ? 4.1 : v.L.tip ? v.L.tip[0] + 0.85 : 5.0) : e.k === K.MON ? (e.n === MON.BOSS ? 3.0 : 1.7) : e.k === K.PET ? 1.5 : u.n > 1 ? 1.75 : 1.72; const p = v.spot(e.sx, ty + (e.gh || 0), e.sy, out); if (p.z > 1 || p.x < -0.1 || p.x > 1.1 || p.y < -0.12 || p.y > 1.1) continue; let x = p.x * w, y = p.y * h;
      const f = Math.max(0, u.hp / u.mhp); let L = this.lag.get(e.id); if (!L) this.lag.set(e.id, (L = { v: f, w: 0 })); if (f >= L.v) { L.v = f; L.w = 0.25; } else { L.w -= dt; if (L.w < 0) L.v = Math.max(f, L.v - dt * 0.9); } let sh = u.sh > 0 && build ? u.sh / u.mhp : 0; for (const q of u.st) if (q.k === 'shield') sh += q.v / u.mhp; const mine = v.me < 0 ? u.t === 0 : u.t === v.me, a = Math.min(1, e.ff ?? 1);
      if (hero) {
        const W = 74 * s, H = 10.6 * s, X = x - W / 2 + 7 * s, U = s / 0.93, Y = Math.max(Math.abs(x - w / 2) < 172 * U ? 50 * U + 15 * s : 16 * s, y - 14 * s), c = e.id === my && v.me >= 0 ? COL.me : mine ? COL.ally : COL.foe; const mp = u.mmp ? u.mp / u.mmp : 0; this.bar(X, Y + H - 1.7 * s, W - 7.5 * s, 3.9 * s, COL.manaC || (COL.manaC = rgb('#4f9dff')), mp, 0, 0, 0, a, Math.max(0.8, 0.85 * s)); this.bar(X, Y, W, H, c, f, L.v, sh, u.mhp / 250, a, Math.max(0.8, 0.86 * s), 1);
        this.bar(X - 14.5 * s, Y - 3.6 * s, 18.5 * s, 18.5 * s, c, 1, 0, 0, 0, a, 1, 2); this.text(String(u.lv), X - 5.3 * s, Y + 7.6 * s, 10.5 * s, COL.lvl || (COL.lvl = rgb('#fff1c8')), a); this.text(e.id === my && v.me >= 0 ? opt.me || 'You' : opt.names?.[u.t === Math.max(0, v.me) ? 0 : 1] || HERO[u.h].name, X + W / 2 - 4 * s, Y - 4.5 * s, 10.5 * s, COL.text, a * .94);
        // what holds them, in a word and how long
        const m = u.m || {}; let t = '', T = 0; for (const q of u.st) { const n = WORD[q.k]; if (n && q.t > T) { T = q.t; t = n; } } if (t) this.text(t, x, Y - 18 * s, 11 * s, COL.crit, a);
        const by = opt.say?.[e.id]; if (by) { const a2 = a * Math.min(1, by.t * 4, (2.6 - by.t) * 8), W2 = this.width(by.s, 13 * s) + 18 * s; this.bar(x - W2 / 2, Y - 44 * s, W2, 20 * s, DARK, 1, 0, 0, 0, a2, Math.max(1, s)); this.text(by.s, x, Y - 32 * s, 13 * s, COL.text, a2); }
        if (u.rec > 0) this.bar(x - 26 * s, Y - 14 * s, 52 * s, 4.5 * s, COL.gold, 1 - u.rec / 150, 0, 0, 0, 1, 1);
      } else if (build) {
        const W = 78 * s, H = 10 * s; this.bar(x - W / 2, y - 9 * s, W, H, mine ? COL.ally : COL.foe, f, L.v, sh, u.mhp / 500, a, Math.max(0.8, 0.86 * s), 1); if (f < 0.995) this.text(String(Math.ceil(u.hp + (u.sh || 0))), x, y - 11 * s, 9.5 * s, COL.text, 0.85);
      } else if (e.k === K.MON) { const W = (e.n === MON.BOSS ? 110 : 50) * s; if (f < 1 || e.n === MON.BOSS || e.n === MON.TIDE) this.bar(x - W / 2, y - 6 * s, W, (e.n === MON.BOSS ? 11 : 7.6) * s, COL.mon, f, L.v, sh, e.n === MON.BOSS ? 10 : 0, a, Math.max(0.7, (e.n === MON.BOSS ? 0.86 : 0.62) * s), 1); }
      else if (f < 0.995 || sh) { const W = (u.n > 1 ? 40 : 30) * s; this.bar(x - W / 2, y - 5 * s, W, 4 * s, mine ? COL.ally : COL.foe, f, L.v, sh, 0, a, Math.max(0.8, 0.9 * s)); }
    }
    if (this.lag.size > 120) for (const k of this.lag.keys()) if (!v.ents.has(k)) this.lag.delete(k);
    this.nums = this.nums.filter((o) => {
      o.t += dt; const t = o.t / o.life; if (t >= 1) return false; const q = v.spot(o.x + (o.dx || 0) * t, o.y + o.up * (1 - (1 - t) ** 2.4), o.z, out); const pk = o.crit ? 1.45 : 1.18, k = o.t < 0.07 ? 0.6 + (o.t / 0.07) * (pk - 0.6) : o.t < 0.18 ? pk - ((o.t - 0.07) / 0.11) * (pk - 1) : 1; const a = t > 0.65 ? (1 - t) / 0.35 : 1, z = o.z0 * k * s, X = q.x * w + (o.side || 0) * (34 + 8 * t) * s, Y = q.y * h - (o.row || 0) * o.z0 * 0.86 * s; if (o.coin) { this.pic('coin', X - this.width(o.s, z) / 2 - 7 * s, Y - z * 0.1, 12 * s, COL.gold, a); } this.text(o.s, X, Y, z, o.c, a, o.side ? (o.side > 0 ? 0 : 1) : 0.5); return true;
    });
    this.g.instanceCount = this.n; this.b.clearUpdateRanges?.(); this.b.addUpdateRange?.(0, this.n * 16); this.b.needsUpdate = true;
  }
  draw(R) { if (!this.n) return; const a = R.autoClear; R.autoClear = false; R.render(this.scene, this.cam); R.autoClear = a; }
  reset() { this.nums = []; this.lag.clear(); }
}
const DARK = rgb('#2a2320');
const WORD = { stun: 'Stunned', air: 'Airborne', root: 'Rooted', sil: 'Silenced', blind: 'Blinded', netted: 'Netted', still: 'Still' };
