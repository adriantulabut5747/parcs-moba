// Starts everything in a browser.
import * as THREE from 'three';
import { App } from './app.js';
import { Assets } from './assets.js';
import { Sound } from './audio.js';

const $ = (id) => document.getElementById(id), say = (s) => { $('note').textContent = s; };
const touch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && !matchMedia('(pointer: fine)').matches);
const store = (() => { try { localStorage.setItem('_p', '1'); localStorage.removeItem('_p'); return localStorage; } catch { return null; } })();
async function boot() {
  const gl = $('gl'), cv = $('ui'), bar = $('bar'), A = new Assets('assets/'); A.on = (k) => { bar.style.transform = `scaleX(${0.08 + 0.92 * k})`; };
  const aa = touch; let R; try { R = new THREE.WebGLRenderer({ canvas: gl, antialias: aa, alpha: false, powerPreference: 'high-performance', stencil: false }); } catch { say('This browser can’t draw 3D. Try the newest Chrome, Edge, Firefox or Safari.'); return; }
  const probe = $('safe'), app = new App({ R, cv, A, audio: new Sound(A), touch, aa, store, el: document.documentElement, insets: () => { const s = getComputedStyle(probe); return [parseFloat(s.paddingLeft) || 0, parseFloat(s.paddingRight) || 0]; } }); window.parcadia = app; app.standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  const size = () => app.size(innerWidth, innerHeight, devicePixelRatio || 1); size(); let rt; const later = () => { size(); clearTimeout(rt); rt = setTimeout(size, 260); }; addEventListener('resize', later); addEventListener('orientationchange', later); document.addEventListener('fullscreenchange', later);
  await Promise.all(['800 20px Sora', '600 20px Sora', '400 20px Sora', '600 20px "Barlow Condensed"', '700 20px "Barlow Condensed"', '900 20px Cinzel'].map((f) => document.fonts.load(f, 'Aa09'))).catch(() => {});
  const sheet = async (n, f) => { if (A.has(`ui/${f}.webp`)) try { const [im, m] = await Promise.all([A.img(`ui/${f}.webp`), A.json(`ui/${f}.json`)]); app.ui.sheet(n, im, m); } catch (e) { console.warn(e); } };
  await Promise.all([sheet('ic', 'icons'), sheet('pt', 'faces'), sheet('fr', 'frames'), sheet('maps', 'maps'), (A.has('ui/logo.webp') ? A.img('ui/logo.webp') : Promise.reject(0)).then((im) => { app.ui.pic.logo = { img: im, r: im.height / im.width }; }).catch(() => {}), app.show.place('crownfall'), app.show.show(app.set.pick.me)]); sheet('cards', 'cards'); sheet('cards2', 'cards2');
  app.menu.go('home'); app.state = 'menu'; $('boot').classList.add('gone'); setTimeout(() => $('boot').remove(), 700);
  // fingers
  const rc = (e) => [e.clientX, e.clientY]; cv.addEventListener('pointerdown', (e) => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {} app.down(e.pointerId, ...rc(e), e.button, e.pointerType === 'mouse'); }); cv.addEventListener('pointermove', (e) => { const m = e.pointerType === 'mouse'; app.move(e.pointerId, ...rc(e), m); }); const up = (e) => app.up(e.pointerId); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); addEventListener('contextmenu', (e) => e.preventDefault()); cv.addEventListener('wheel', (e) => { e.preventDefault(); app.wheel(...rc(e), e.deltaY); }, { passive: false }); for (const n of ['touchstart', 'touchmove', 'gesturestart', 'dblclick']) document.addEventListener(n, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('keydown', (e) => { if (e.metaKey || e.altKey) return; if (app.key(e.code, true) || (e.ctrlKey && /^Key[QER]$/.test(e.code)) || e.code === 'Tab' || e.code === 'Space') e.preventDefault(); }); addEventListener('keyup', (e) => app.key(e.code, false)); addEventListener('blur', () => app.match?.hud?.drop());
  document.addEventListener('visibilitychange', () => app.away(document.hidden)); gl.addEventListener('webglcontextlost', (e) => { e.preventDefault(); say('The picture was lost. Loading again.'); setTimeout(() => location.reload(), 600); });
  // friends load only when wanted
  app.netReady = async () => { if (!app.net) { const { Net } = await import('./net.js'); app.net = new Net(app, await (await fetch('net-config.json')).json()); } }; const room = new URLSearchParams(location.search).get('room'); if (/^\d{5}$/.test(room || '')) { app.menu.go('online'); app.menu.pad = room; app.joinRoom(room); history.replaceState(null, '', location.pathname); } else app.backIn();
  const q = new URLSearchParams(location.search); if (q.has('demo')) { const [a, b, m] = q.get('demo').split(',').map(Number); app.set.pick = { ...app.set.pick, me: a || 0, foe: b ?? 7, map: m || 0 }; app.play({ demo: 1 }); }
  let t0 = performance.now(); const port = matchMedia('(orientation: portrait)'); const loop = (t) => { requestAnimationFrame(loop); const dt = Math.max(0.0005, (t - t0) / 1000); t0 = t; if (touch && port.matches && innerHeight > innerWidth * 1.05) { app.match && !app.match.online && app.match.hud?.drop(); return; } try { app.frame(dt); } catch (e) { if (!loop.said) { loop.said = 1; console.error(e); } } }; requestAnimationFrame(loop);
}
boot().catch((e) => { console.error(e); say('Something went wrong while loading. Pull down to try again.'); });
