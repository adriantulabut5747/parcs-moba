// The strongest tier's last pass: light that spills, the place's own colour grade, a soft vignette. Weaker machines draw straight to the screen.
import * as THREE from 'three';

const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
const mat = (fs, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...o });
export class Post {
  constructor(R, o = {}) {
    this.R = R; this.bloom = o.bloom !== false; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.S = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.S.add(this.q); this.lv = [];
    this.down = mat(`uniform sampler2D t; uniform vec2 p; uniform float th; varying vec2 v;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*p).rgb,vec3(24.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); float k=max(0.,l-th); k=k*k/(k+.6); c*=k/max(l,1e-4); } return c; }
      void main(){ vec3 a=s(vec2(0.))*4.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); if(th>0.){ vec3 w=vec3(0.); float n=0.; vec2 o[5]; o[0]=vec2(0.);o[1]=vec2(1.,1.);o[2]=vec2(-1.,1.);o[3]=vec2(1.,-1.);o[4]=vec2(-1.,-1.); for(int i=0;i<5;i++){ vec3 c=s(o[i]); float k=(i==0?4.:1.)/(1.+max(c.r,max(c.g,c.b))); w+=c*k; n+=k; } gl_FragColor=vec4(w/n,1.); } else gl_FragColor=vec4(a/8.,1.); }`, { t: { value: null }, p: { value: new THREE.Vector2() }, th: { value: 0 } });
    this.up = mat(`uniform sampler2D t; uniform vec2 p; uniform float k; varying vec2 v; void main(){ vec3 a=vec3(0.); a+=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb; a+=2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+vec2(1.,1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,-1.)*p).rgb); gl_FragColor=vec4(a/12.*k,1.); }`, { t: { value: null }, p: { value: new THREE.Vector2() }, k: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.out = mat(`uniform sampler2D t,b; uniform vec3 tint,lift; uniform float sat,bk,keep,vig,tm,seed; uniform vec2 px; varying vec2 v;
      float pk(vec2 o){ vec3 c=texture2D(t,v+o*px).rgb; return max(c.r,max(c.g,c.b)); }
      void main(){ vec4 s=texture2D(t,v);
        // a sliver thinner than a dot of the screen lights up one dot and skips the next: a dot may not outshine its second brightest neighbour, so lines stay whole and specks go
        { float l=max(s.r,max(s.g,s.b)), a=0., m=0.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) if(x!=0||y!=0){ float c=pk(vec2(x,y)); m=max(m,min(a,c)); a=max(a,c); } if(l>m) s.rgb*=m/max(l,1e-4); }
        vec3 g=texture2D(b,v).rgb*bk; float a=mix(1.,clamp(s.a,0.,1.),keep); vec3 c=toneMapping(s.rgb+g); if(keep>0.) c=mix(clamp(s.rgb+toneMapping(g)*.8,0.,1.),c,a);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,sat))*tint+lift*(1.-l); vec2 q=v-.5; c*=1.-dot(q,q)*vig; gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+seed,vec2(.06711056,.00583715))))-.5)/255.; }`, { t: { value: null }, b: { value: null }, tint: { value: new THREE.Vector3(1, 1, 1) }, lift: { value: new THREE.Vector3() }, sat: { value: 1 }, bk: { value: 0.5 }, keep: { value: 0 }, vig: { value: 0.35 }, seed: { value: 0 }, px: { value: new THREE.Vector2() }, tm: { value: 0 } }, { toneMapped: true });
  }
  size(w, h) {
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.rt?.dispose(); for (const r of this.lv) r.dispose(); this.lv = [];
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }); if (!this.bloom) return; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); if (b < 6) break; this.lv.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false, format: THREE.RGBAFormat })); }
  }
  pass(m, t) { this.q.material = m; this.R.setRenderTarget(t); this.R.render(this.S, this.cam); }
  render(scene, cam, look, ov) {
    const R = this.R, ac = R.autoClear, el = R.domElement; this.size(el.width, el.height); R.setRenderTarget(this.rt); R.render(scene, cam); const calls = { ...R.info.render }; const sh = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; const O = this.out.uniforms;
    if (this.bloom && this.lv.length) {
      const D = this.down.uniforms, U = this.up.uniforms; let src = this.rt; this.lv.forEach((r, i) => { D.t.value = src.texture; D.p.value.set(1 / src.width, 1 / src.height); D.th.value = i ? 0 : look ? 1.05 : 0.95; this.pass(this.down, r); src = r; }); R.autoClear = false;
      for (let i = this.lv.length - 1; i > 0; i--) { U.t.value = this.lv[i].texture; U.p.value.set(1 / this.lv[i].width, 1 / this.lv[i].height); U.k.value = 0.9; this.pass(this.up, this.lv[i - 1]); } O.b.value = this.lv[0].texture; O.bk.value = 0.34; R.autoClear = ac;
    } else { O.bk.value = 0; O.b.value = this.rt.texture; }
    O.t.value = this.rt.texture; O.px.value.set(1 / this.w, 1 / this.h); O.keep.value = look ? 0 : 1; if (look) { O.tint.value.set(...look.tint); O.lift.value.set(...look.lift).multiplyScalar(0.55); O.sat.value = look.sat; O.vig.value = 0.42; } else { O.tint.value.set(1, 1, 1); O.lift.value.set(0, 0, 0); O.sat.value = 1.04; O.vig.value = 0; } O.seed.value = (O.seed.value + 5.588) % 97;
    this.pass(this.out, null); R.shadowMap.autoUpdate = sh; this.last = calls; ov?.draw(R);
  }
  dispose() { this.rt?.dispose(); for (const r of this.lv) r.dispose(); }
}
