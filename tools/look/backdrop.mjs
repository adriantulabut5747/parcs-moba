// node tools/look/backdrop.mjs map out.webp "x,y,z,lookx,looky,lookz,fov" [W H]: a low view of a place under a painted sky, for behind the menus.
import { THREE, renderer, shot, createCanvas } from './gl.mjs';
import { DiskAssets, LOOK } from './stage.mjs';
import { World } from '../../src/client/world.js';
import fs from 'fs';
const [map = 0, out = '/tmp/bg.webp', cam, W = 1920, H = 1080] = process.argv.slice(2);
const SKY = [
  { top: [0.022, 0.085, 0.20], mid: [0.20, 0.125, 0.165], low: [0.62, 0.23, 0.14], hor: [0.98, 0.46, 0.17], sun: [2.6, 1.25, 0.45], lit: [0.95, 0.44, 0.25], dark: [0.10, 0.058, 0.075], cover: 0.43, sd: [-0.50, 0.10, -0.86], stars: 0, scale: 1.25, dim: 0.66 },
  { top: [0.012, 0.03, 0.085], mid: [0.03, 0.085, 0.17], low: [0.07, 0.17, 0.25], hor: [0.12, 0.26, 0.33], sun: [1.6, 2.0, 2.5], lit: [0.22, 0.34, 0.46], dark: [0.02, 0.04, 0.08], cover: 0.5, sd: [-0.45, 0.42, -0.78], stars: 1, scale: 1.4, dim: 1 },
  { top: [0.010, 0.030, 0.024], mid: [0.035, 0.085, 0.055], low: [0.060, 0.125, 0.065], hor: [0.13, 0.22, 0.10], sun: [1.5, 1.7, 0.8], lit: [0.16, 0.26, 0.15], dark: [0.02, 0.05, 0.035], cover: 0.62, sd: [0.25, 0.42, -0.8], stars: 0, scale: 2.2, dim: 0.80, wood: 1 },
][map];
const g = renderer(+W, +H), R = g.r; R.shadowMap.enabled = true; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = LOOK[map].exposure * SKY.dim;
const w = await World.load(+map, R, new DiskAssets(), { high: true, shadow: 2048, tile: '' }), v = (a) => ({ value: new THREE.Vector3(...a) });
const sky = new THREE.Mesh(new THREE.SphereGeometry(140, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: v(SKY.top), mid: v(SKY.mid), low: v(SKY.low), hor: v(SKY.hor), sun: v(SKY.sun), lit: v(SKY.lit), dark: v(SKY.dark), sd: { value: new THREE.Vector3(...SKY.sd).normalize() }, cover: { value: SKY.cover }, wood: { value: SKY.wood || 0 }, stars: { value: SKY.stars }, sc: { value: SKY.scale } }, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `
  varying vec3 p; uniform vec3 top,mid,low,hor,sun,lit,dark,sd; uniform float cover,stars,sc,wood;
  float h(vec3 q){ q=fract(q*.3183099+.1); q*=17.; return fract(q.x*q.y*q.z*(q.x+q.y+q.z)); }
  float n(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fb(vec3 x){ float a=.5,s=0.; for(int i=0;i<7;i++){ s+=a*n(x); x=x*2.03+vec3(3.1,1.7,5.3); a*=.5; } return s; }
  float den(vec3 d,float o){ vec3 q=vec3(d.x,d.y*2.3,d.z)*sc*2.2; q+=.7*vec3(fb(q*.9+3.),fb(q*.9+9.),0.); float b=fb(q+o); return smoothstep(cover,cover+.30,b+.10*(1.-abs(d.y-.16)*4.)); }
  void main(){ vec3 d=normalize(p); float y=max(0.,d.y); vec3 c=mix(low,mid,smoothstep(0.,.26,y)); c=mix(c,top,smoothstep(.12,.62,y)); c=mix(hor,c,smoothstep(-.02,.10,y)); float s=max(0.,dot(d,sd)); c+=sun*(pow(s,6.)*.16+pow(s,60.)*.35+smoothstep(.99965,.9998,s)*6.);
    if(stars>0.){ vec3 q=d*150.; vec3 i=floor(q); float r=h(i); if(r>.986){ float a=length(fract(q)-.5); c+=vec3(.7,.85,1.)*smoothstep(.32,.0,a)*(r-.986)*70.*smoothstep(.05,.3,y); } }
    float k=den(d,0.)*smoothstep(-.02,.06,d.y); if(k>.001){ float k2=den(normalize(d+sd*.05),0.),k3=den(normalize(d+sd*.11),0.); float sh=exp(-(k2*1.1+k3*1.3)); vec3 cc=mix(dark,lit,clamp(sh*1.35,0.,1.)); cc+=sun*pow(s,8.)*.35*(1.-k*.6); cc=mix(cc,hor,.55*(1.-smoothstep(0.,.16,y))); c=mix(c,cc,k*(.96-.2*smoothstep(.3,.7,y))); }
    if(wood>.5){ float a=atan(d.x,-d.z); vec3 mist=c; for(int L=0;L<4;L++){ float fl=float(L), f=mix(22.,5.,fl/3.), q=a*f+fl*3.7, id=floor(q), u=fract(q)-.5, w=mix(.10,.24,h(vec3(id,fl,2.)))*(1.+.9*smoothstep(.10,.0,y)+.25*smoothstep(.3,.6,y)); float off=(h(vec3(id,fl,7.))-.5)*.4+.05*sin(y*9.+id); float on=step(.35,h(vec3(id,fl,5.))); float bark=.75+.5*n(vec3(u*30.,y*6.,id)); float e=on*smoothstep(w,w-.03,abs(u-off)); vec3 tc=mix(mist,vec3(.012,.022,.014)*bark,mix(.30,.93,fl/3.)*smoothstep(-.03,.10+.05*fl,y)); c=mix(c,tc,e); }
      float shaft=pow(n(vec3(a*13.+y*5.,2.,1.)),3.)*smoothstep(.0,.15,y)*smoothstep(.75,.25,y); c+=vec3(.55,.62,.30)*shaft*.30; float can=smoothstep(.22,.55,y+.16*(fb(vec3(a*7.,y*9.,1.))-.5)*2.); c=mix(c,vec3(.006,.014,.010)*(.5+n(vec3(a*60.,y*50.,3.))),can); }
    gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`.replace('gl_FragColor=vec4(c,1.); #include', 'gl_FragColor=vec4(c,1.);\n #include') })); w.scene.background = null; sky.renderOrder = -5; w.scene.add(sky);
const pics = []; for (const [i, q] of cam.split(';').entries()) { const [x, y, z, a, b, c, f] = q.split(',').map(Number), cm = new THREE.PerspectiveCamera(f || 30, W / H, 0.1, 400); cm.position.set(x, y, z); cm.lookAt(a, b, c); cm.updateMatrixWorld(); sky.position.copy(cm.position); w.U.uTime.value = 3; R.render(w.scene, cm); const s = shot(g), o = cam.includes(';') ? out.replace('.', i + '.') : out; fs.writeFileSync(o, o.endsWith('webp') ? s.toBuffer('image/webp', 86) : s.toBuffer('image/jpeg', 88)); } process.exit(0);
