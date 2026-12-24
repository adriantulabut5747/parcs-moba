// The wild places. Floor, rocks, land and roots were stood up in the workshop and painted from the very angle the game looks from;
// here the paint goes back onto rough shapes, plants stand as leaves of their own, and everything that moves is worked out live:
// wind, water, drifting cloud, the shadows of whoever walks by, mist, light between the leaves.
import * as THREE from 'three';
import { parse } from './figure.js';
import { LOOK, MAXL, sharedUniforms, COMMON, TAIL, SHV, SHF, mat, noiseTexture, waveTexture, skyScene } from './world.js';

const V3 = THREE.Vector3, V2 = THREE.Vector2, V4 = THREE.Vector4, S5 = Math.SQRT1_2, P48 = (48 * Math.PI) / 180, T48 = Math.tan(P48), S48 = Math.sin(P48), C48 = Math.cos(P48);
const f = (n) => { const s = n.toFixed(6); return s; }, m3 = (m) => { const e = m.elements; return `mat3(${[...e].map(f).join(',')})`; };
// What the screen's film curve will do, undone beforehand, so painted colours arrive as painted.
const aIn = new THREE.Matrix3().set(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777).invert(), aOut = new THREE.Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602).invert();
const PAINT = /* glsl */`
  uniform float uExp,uVig; uniform vec3 uDark,uAir; uniform vec2 uRes;
  vec3 untone(vec3 c){ vec3 y=min(${m3(aOut)}*min(c,vec3(.93)),vec3(.985)); vec3 A=1.-.983729*y, B=.0245786-.4329510*y, C=.000090537+.238081*y; vec3 v=(-B+sqrt(B*B+4.*A*C))/(2.*A); return max(${m3(aIn)}*v,0.)*.6/uExp; }
  float drift(vec3 P){ float a=texture2D(uNoise,P.xz*.013+vec2(uTime*.0052,uTime*.0026)).r, b=texture2D(uNoise,P.xz*.034-vec2(uTime*.0040,uTime*.0085)).g; return smoothstep(.30,.56,a*.72+b*.28); }
  uniform vec4 uLook; uniform vec3 uTone;
  vec3 look(vec3 c){ float l=dot(c,vec3(.25,.62,.13)); c=mix(vec3(l),c,uLook.x)*uLook.y; c*=mix(vec3(1.),uTone,exp(-l*uLook.z)); return c; }
  vec3 toe(vec3 c){ return c+vec3(.0030,.0064,.0066)*exp(-dot(c,vec3(.3,.59,.11))*34.); }
  vec3 lamps(vec3 c,vec3 P){ vec3 o=vec3(0.); for(int i=0;i<${MAXL};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float k=saturate(1.-l2/(r*r)); if(k>0.) o+=uLC[i]*k*k; } return o*(c*.85+.012); }
  vec4 done(vec3 c,vec3 P,float far){
    float dd=length(cameraPosition-P); c=mix(c,uAir*(1.+.0*dd),smoothstep(26.,50.,dd)*.42+far);
    c=mix(c*vec3(.40,.47,.56),c,fow(P));
    #ifdef TONE_MAPPING
      vec2 q=gl_FragCoord.xy/uRes-.5; c*=1.-dot(q,q)*uVig;
    #else
      c=untone(c);
    #endif
    return vec4(max(c,0.),1.); }
`;
// Up to what height rock and leaves keep the sun off a spot, and how much sky it sees.
const SHADE = /* glsl */`
  uniform sampler2D tH; uniform float uTurn; uniform vec4 uGP[4];
  // whatever stands between the eye and a hero thins out around them
  void veil(vec3 P){ float v=0.; vec3 e=P-cameraPosition; for(int i=0;i<2;i++){ vec3 d=vec3(uGP[i].x,uGP[i].y+.75,uGP[i].z)-cameraPosition; float t=dot(e,d)/dot(d,d); if(t<.972) v=max(v,smoothstep(1.75,.95,length(e/max(t,.1)-d))); } if(v>0.&&v*.80>fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))) discard; }
  vec4 heights(vec2 o){ vec4 h=texture2D(tH,(o+vec2(66.,34.))/vec2(132.,68.)); return vec4(h.r*10.2,h.g*14.1667,h.b,0.); }
  // slow drift of colour over the whole place, from cool to sunburnt, so no two corners look alike
  vec3 hues(vec3 c,vec2 o){ float a=texture2D(uNoise,o*.017+.37).r, b=texture2D(uNoise,o*.052+.11).g; float k=smoothstep(.30,.66,a*.65+b*.35); return c*mix(vec3(.80,.96,1.10),vec3(1.16,1.03,.80),k); }
  float edgeOf(vec2 o,float fr){ return max(smoothstep(-3.4,-6.5,fr),max(smoothstep(50.,60.,abs(o.x)),max(smoothstep(-20.,-27.,o.y),smoothstep(20.,25.,o.y)))); }
  float flecks(vec2 o){ float a=texture2D(uNoise,o*.115+vec2(sin(uTime*.23),cos(uTime*.19))*.010).g, b=texture2D(uNoise,o*.29+vec2(cos(uTime*.61),sin(uTime*.47))*.012).b; return smoothstep(.50,.66,a*.6+b*.4); }
  float lit(vec4 h,vec3 L,vec3 n){ float y=L.y+.18; float r=1.-smoothstep(-.10,.42,h.x-y); float lf=smoothstep(-.6,.9,h.y-y); return r*(1.-lf*(1.-.75*flecks(L.xz+L.y*vec2(.72,.42)))); }
  vec3 pools(vec3 c,vec2 o,float y,float cl){ vec4 h=heights(o); float lf=smoothstep(-.4,1.0,h.y-y)*(1.-smoothstep(-.1,.4,h.x-y)); return c*(1.+vec3(1.55,1.32,.78)*flecks(o)*lf*cl); }
  float mist(vec3 P,float edge){ float n=texture2D(uNoise,P.xz*.022+vec2(uTime*.007,uTime*.003)).r; return saturate(edge*.50+smoothstep(.40,.74,n+.14*(1.-P.y*.35))*(.05+.24*edge)); }
`;
const END = `
  #include <colorspace_fragment>`;

// The floor, with the stream lying in it.
function floorMaterial(U, t, reg, q) {
  return mat({
    shadow: true, defines: { HIGH: q.high ? 1 : 0 }, u: { ...U, tG: { value: t.g }, tM: { value: t.m }, tB: { value: t.b }, uWave: { value: t.w }, uReg: { value: reg } },
    v: `${SHV}
      varying vec3 vP; varying vec2 vO;
      void main(){ vO=position.xz; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,
    f: `${SHF}
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tG,tM,tB,uWave; uniform vec4 uReg; varying vec3 vP; varying vec2 vO;
      void main(){
        vec2 o=vO; vec3 M=texture2D(tM,(o+vec2(54.,20.))/vec2(108.,40.)).rgb; if(M.b<.47) discard; float w=(M.r-.5)*4., gr=M.g;
        float wind=texture2D(uNoise,o*.026+vec2(uTime*.034,uTime*.014)).r; vec2 off=gr*((wind-.5)*vec2(.07,.03)+.012*vec2(sin(uTime*2.3+o.x*3.1+o.y*1.7),cos(uTime*1.9+o.y*2.7)));
        float wet=smoothstep(-.22,.12,w); vec3 a=vec3(0.),b=vec3(0.); vec2 g=vec2(0.);
        if(wet>0.){ a=texture2D(uWave,o*vec2(.15,.105)+vec2(.006,.050)*uTime).rgb-.5; b=texture2D(uWave,mat2(.86,.5,-.5,.86)*o*.27+vec2(-.018,.072)*uTime).rgb-.5; g=a.xy+b.xy*.8; off+=g*(.05+.20*saturate(w))*wet; }
        vec3 c=hues(look(texture2D(tG,(o+off-uReg.xy)*uReg.zw).rgb),o);
        #if HIGH
          float dt=texture2D(uNoise,o*1.55).b*.6+texture2D(uNoise,o*3.7+.3).b*.4; c*=1.+(dt-.5)*.34*(1.-wet);
        #endif
        c*=1.+gr*(wind-.48)*.55;
        float B=texture2D(tB,(o+vec2(52.,23.))/vec2(104.,46.)).r, sh=getShadowMask(), cl=drift(vP); float lit=B*sh*cl;
        c*=mix(vec3(1.),uDark,B*(1.-sh*mix(.38,1.,cl))); c=pools(c,o,0.,cl*sh);
        if(wet>0.){
          float d=smoothstep(-.02,1.25,w); vec3 V=normalize(cameraPosition-vP), N=normalize(vec3(-g.x*.42,1.,-g.y*.42)); float ndv=saturate(dot(N,V));
          float n1=texture2D(uNoise,o*.30+vec2(uTime*.010,uTime*.045)).b, n2=texture2D(uNoise,o*.085+vec2(uTime*.004,uTime*.012)).r;
          // light bent by the waves plays on the bed, less the deeper it lies
          float ca=pow(saturate(1.-abs(a.z+b.z)*2.1),6.);
          vec3 s=c*mix(vec3(.62,.80,.86),vec3(.16,.44,.62),d)+mix(vec3(.002,.008,.012),vec3(.006,.034,.062),d); s+=c*vec3(1.1,1.5,1.4)*ca*(.12+.55*lit)*(1.-d*.72);
          // the sky between the crowns, broken into long soft bands
          vec3 R=reflect(-V,normalize(vec3(N.x*1.7,1.,N.z*1.7))); float sk=texture2D(uNoise,R.xz*.42+vP.xz*.040+uTime*.003).g; vec3 sky=mix(vec3(.006,.030,.034),vec3(.17,.33,.42),smoothstep(.44,.72,sk));
          s=mix(s,sky,.07+.62*pow(1.-ndv,2.4));
          vec3 H=normalize(uSun+V); vec2 q=texture2D(uWave,o*.95+vec2(.03,.16)*uTime).rg-.5; float gl=pow(saturate(dot(normalize(vec3(-g.x*.5+q.x*.40,1.,-g.y*.5+q.y*.40)),H)),300.); s+=vec3(1.,.92,.74)*gl*(.10+.90*lit)*.9; vec2 sl=g*.55+q*.75; float tw=pow(saturate(dot(sl,vec2(.80,-.60))*3.1-.18),4.); s+=vec3(1.,.95,.80)*min(tw,1.4)*(.06+.94*lit)*.85*smoothstep(.0,.5,w); s+=vec3(.05,.12,.15)*smoothstep(.05,.30,dot(sl,vec2(-.4,.9)))*(.35+.65*lit);
          // no white rim: only a wet lip of light that breaks up, and a few threads drawn down the middle
          float lap=w+a.z*.22+(n1-.5)*.42+sin(uTime*.9+o.x*1.3+o.y*.9)*.03; float fo=smoothstep(.085,.0,abs(lap-.10))*smoothstep(.44,.62,n1)*.34;
          float th=texture2D(uNoise,vec2(o.x*.46+a.x*.4,o.y*.052-uTime*.070)).b; fo+=smoothstep(.63,.84,th)*smoothstep(.15,.7,w)*.16*smoothstep(.40,.60,n2);
          s=mix(s,vec3(.36,.50,.52)*(.30+.55*max(lit,.2)),saturate(fo)); c=mix(c*mix(1.,.62,wet),s,smoothstep(.0,.9,wet)); }
        c+=lamps(c,vP);
        gl_FragColor=done(c,vP,mist(vP,edgeOf(o,(M.b-.5)*10.))*.8); ${END} }`,
  });
}

// The land beside the way: the same picture laid back on it along the line of sight.
function landMaterial(U, t, reg) {
  return mat({
    u: { ...U, tG: { value: t.g }, tM: { value: t.m }, uReg: { value: reg } },
    v: `varying vec3 vP; varying vec2 vG,vO; void main(){ vO=position.xz; vG=position.xz+vec2(${f(S5)},${f(-S5)})*position.y/${f(T48)}; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    f: `#include <common>
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tG,tM; uniform vec4 uReg; varying vec3 vP; varying vec2 vG,vO;
      void main(){ vec3 c=texture2D(tG,(vG-uReg.xy)*uReg.zw).rgb; float cl=drift(vP), l=dot(c,vec3(.3,.55,.15)); c=hues(look(c),vO); c*=mix(vec3(1.),uDark,smoothstep(.03,.18,l)*(1.-cl)*.72); c=pools(c,vO,vP.y,cl);
        float fr=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; float edge=edgeOf(vO,fr); c*=1.-.45*edge;
        c+=lamps(c,vP); vec4 o=done(c,vP,mist(vP,edge)); gl_FragColor=vec4(o.rgb,1.); ${END} }`,
  });
}

// The big stones: a dozen carved ones, set in many places, sizes and turns, each lit where it stands.
function rockMaterial(U, t, q) {
  return mat({
    u: { ...U, tC: { value: t.rc }, tN: { value: t.rn }, tM: { value: t.m }, tF: { value: t.fine } }, defines: { HIGH: q.high ? 1 : 0 },
    v: `attribute vec4 iP,iR; attribute vec2 iH; varying vec3 vP,vL; varying vec2 vT,vH; varying vec4 vQ; varying vec3 vR;
      void main(){ vec3 p=position*iR.xyz; p.x-=iR.w*p.y; float c=cos(iP.w), s=-sin(iP.w); vec3 l=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+iP.xyz; vL=l; vT=uv; vH=iH; vR=iR.xyz; vec2 k=vec2(modelMatrix[0].x,0.); vQ=vec4(c,s,k.x,p.y);
        vec4 w=modelMatrix*vec4(l,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    f: `#include <common>
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tC,tN,tM,tF; varying vec3 vP,vL,vR; varying vec2 vT,vH; varying vec4 vQ;
      void main(){ veil(vP);
        vec4 a=texture2D(tC,vT); vec3 n=texture2D(tN,vT).xyz*2.-1.; n=n/vR; n=normalize(vec3(vQ.x*n.x+vQ.y*n.z,n.y,-vQ.y*n.x+vQ.x*n.z)); vec3 N=vec3(n.x*vQ.z,n.y,n.z*vQ.z);
        vec3 c=a.rgb; float g0=c.g-max(c.r,c.b), n1=texture2D(uNoise,vL.xz*.11+vL.y*.07).r, n2=texture2D(uNoise,vec2(vL.x+vL.z,vL.y*1.7)*.23+.3).g, up=vL.y-vH.y;
        c*=1.+vH.x*vec3(.075,.050,.030); c*=mix(vec3(.88,.98,1.10),vec3(1.10,1.02,.90),smoothstep(.35,.62,n1));
        // moss on what looks up, wet dark and earth where it meets the ground
        float mo=smoothstep(.46,.86,n.y+(n2-.5)*1.1+(n1-.5)*.7)*smoothstep(.36,.54,n1*.6+n2*.4); vec3 f1=texture2D(tF,vL.xz*.27+vL.y*vec2(.11,.07)).rgb, f2=texture2D(tF,vec2(vL.x*.8+vL.z*.6,vL.y*.95+vL.z*.18)*.24).rgb; float leafy=f1.r*f1.r*3.4+.12, had=smoothstep(.015,.055,g0); c*=mix(.56+f2.g*.88,1.,had); c=mix(c,vec3(.36,.38,.30)*(.6+f2.g*.7),f2.b*.34*(1.-had)*smoothstep(-.2,.5,n.y)); mo=max(smoothstep(.40,.60,mo+(f1.r-.5)*.55),had*.9); vec3 ms=mix(vec3(.062,.150,.040),vec3(.290,.355,.068),smoothstep(.30,.66,n2*.7+n1*.3))*(.75+.5*a.a)*leafy; c=mix(c,ms,mo*.92);
        float foot=smoothstep(.75+n2*.5,-.05,up); c=mix(c,mix(vec3(.050,.062,.040),vec3(.060,.085,.026),n1*1.2-.1),foot*.62);
        float wh=1.-smoothstep(.0,.55,up); float ao=a.a*a.a*mix(1.,.42,wh*wh);
        vec4 h=heights(vL.xz+n.xz*.55); float cl=drift(vP), v=lit(h,vL,n); float nl=saturate(dot(N,uSun)); vec3 V=normalize(cameraPosition-vP);
        vec3 E=mix(mix(vec3(.10,.15,.075),vec3(.44,.56,.50),smoothstep(-.7,.25,N.y)),vec3(.44,.63,.72),smoothstep(.2,.95,N.y))*.9;
        vec3 L=vec3(1.,.85,.60)*2.05*nl*v*mix(.34,1.,cl);
                vec3 r=c*(L+E*vec3(1.02,1.18,1.40)*ao*mix(.36,.92,h.z));
        float fr=pow(1.-saturate(dot(N,V)),3.); r+=vec3(.16,.26,.27)*fr*ao*h.z*(.35+.65*smoothstep(-.2,.6,N.y));
        #if HIGH
          vec3 H=normalize(uSun+V); r+=vec3(1.,.90,.70)*pow(saturate(dot(N,H)),26.)*.10*v*cl*(1.-mo);
        #endif
        r=look(toe(r));
        vec2 vO=vL.xz; float rim=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.;
        r+=lamps(r,vP); vec4 o=done(r,vP,mist(vP,edgeOf(vO,rim))); gl_FragColor=vec4(o.rgb,1.); ${END} }`,
  });
}

// Trunks and roots, wound in bark.
function woodMaterial(U, t) {
  return mat({
    u: { ...U, tC: { value: t.wood }, tM: { value: t.m }, tF: { value: t.fine } },
    v: `varying vec3 vP,vL,vN; varying vec2 vT; void main(){ vL=position; vT=uv; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    f: `#include <common>
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tC,tM,tF; varying vec3 vP,vL,vN; varying vec2 vT;
      void main(){ veil(vP);
        vec4 a=texture2D(tC,vT); vec3 n=normalize(vN); vec3 dx=dFdx(vL), dy=dFdy(vL); float hx=dFdx(a.a), hy=dFdy(a.a); vec3 r1=cross(dy,n), r2=cross(n,dx); float dt=dot(dx,r1); n=normalize(abs(dt)*n-sign(dt)*(hx*r1+hy*r2)*.07); vec3 N=mat3(modelMatrixInv)*n;
        float n1=texture2D(uNoise,vL.xz*.16+vL.y*.09).r, n2=texture2D(uNoise,vec2(vL.x+vL.z,vL.y)*.31).g; vec3 c=a.rgb; float mo=smoothstep(.10,.75,n.y+(n2-.45)*1.3-vL.y*.05)*smoothstep(.34,.50,n1*.5+n2*.5); float fm=texture2D(tF,vL.xz*.3+vL.y*.2).r; mo=smoothstep(.18,.85,mo)*.72; c=mix(vec3(dot(c,vec3(.4,.45,.15)))*vec3(1.12,.98,.78),c,.55); c*=vec3(.74,.78,.82); c=mix(c,mix(vec3(.050,.112,.030),vec3(.170,.215,.050),n2)*(.62+fm*.62),mo);
        float ao=mix(.35,1.,a.a)*mix(.5,1.,smoothstep(-.1,.9,vL.y)); vec4 h=heights(vL.xz+n.xz*.5); float cl=drift(vP), v=lit(h,vL,n), nl=saturate(dot(N,uSun)); vec3 V=normalize(cameraPosition-vP);
        vec3 E=mix(mix(vec3(.10,.15,.075),vec3(.44,.56,.50),smoothstep(-.7,.25,N.y)),vec3(.44,.63,.72),smoothstep(.2,.95,N.y))*.9;
        c*=1.35; vec3 r=c*(vec3(1.,.85,.60)*2.05*nl*v*mix(.34,1.,cl)+E*vec3(.86,.96,1.12)*1.25*ao*mix(.45,.95,h.z)); r+=vec3(.12,.21,.20)*pow(1.-saturate(dot(N,V)),3.)*ao*h.z;
        r=look(toe(r)); vec2 vO=vL.xz; float fr=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; r+=lamps(r,vP); vec4 o=done(r,vP,mist(vP,edgeOf(vO,fr))); gl_FragColor=vec4(o.rgb,1.); ${END} }`.replace('mat3(modelMatrixInv)*n', 'vec3(n.x*uTurn,n.y,n.z*uTurn)'),
  });
}

// Every bush, fern, crown and reed: one flat leaf-picture each, turned to the eye, rooted where it grows, moving in the wind.
function cardMaterial(U, t, q, aa) {
  const m = mat({
    side: THREE.DoubleSide, u: { ...U, tC: { value: t.c } }, defines: { AA: aa ? 1 : 0 },
    v: `attribute vec4 iP,iT,iB,iV; attribute vec3 iK; varying vec2 vT; varying vec4 vC; varying vec3 vP; varying vec2 vF; varying vec2 vO; uniform float uTime; uniform vec4 uGP[4]; uniform sampler2D uNoise;
      void main(){ float s=iP.w, flag=iK.x; vec2 q=position.xy; vec2 b=vec2(mix(iB.x,iB.y,q.x),mix(iB.z,iB.w,q.y))*s; float ph=iK.z*6.2832;
        vec3 right=vec3(${f(S5)},0.,${f(S5)}), up=vec3(${f(S48 * S5)},${f(C48)},${f(-S48 * S5)}) , eye=vec3(${f(-C48 * S5)},${f(S48)},${f(C48 * S5)});
        vec3 R=iP.xyz; vec3 W0=(modelMatrix*vec4(R,1.)).xyz; float hang=step(2.5,flag), hh=max(0.,b.y), tall=step(1.5,flag)*(1.-hang), tree=step(.5,flag)*(1.-step(1.5,flag));
        float gust=texture2D(uNoise,W0.xz*.026+vec2(uTime*.034,uTime*.014)).r-.42; float sw=gust*.30+sin(uTime*(1.7+iK.z)+ph)*.030+sin(uTime*3.7+ph*2.3)*.012;
        b.x+=sw*mix(hh*mix(.50,.95,tall)+max(0.,-b.y)*.42*hang,.34+.12*b.y,tree); b.y-=abs(sw)*hh*.22*(1.-tree)+tree*sw*.10*b.x;
        // reeds part for whoever walks through them
        float press=0.; if(tall>.5) for(int i=0;i<4;i++){ vec2 d=W0.xz-uGP[i].xz; float l=length(d)+1e-3, k=smoothstep(uGP[i].w*1.45,uGP[i].w*.35,l)*step(uGP[i].y,9.); vec2 rw=(modelMatrix*vec4(right,0.)).xz; b.x+=sign(dot(d,rw)+.01)*k*hh*.75; press=max(press,k); } b.y*=1.-press*.35;
        float t=b.y<0.?(.02-b.y*${f(C48)})/${f(S48)}:b.y*mix(.42,1.11,tall); t=mix(mix(t,0.,tree),b.y*1.11+.40,hang);
        vec3 p=R+right*b.x+up*b.y; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; vec4 z=projectionMatrix*viewMatrix*modelMatrix*vec4(p+eye*t,1.); gl_Position.z=z.z/z.w*gl_Position.w;
        vT=vec2(mix(iT.x,iT.z,q.x),mix(iT.w,iT.y,q.y)); float sun=mix(mix(iV.x,iV.y,q.x),mix(iV.z,iV.w,q.x),q.y); vC=vec4(iK.y,sun,ph,q.y); vF=vec2(flag,q.x); vO=R.xz; }`,
    f: `#include <common>
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tC; varying vec2 vT; varying vec4 vC; varying vec3 vP; varying vec2 vF; varying vec2 vO;
      void main(){ if(vF.x<1.5||vF.x>2.5) veil(vP); vec2 e=(texture2D(uNoise,vT*vec2(5.,7.)+vec2(vC.z*.3,uTime*.045)).gb-.5)*.0032*vC.w; vec4 s=texture2D(tC,vT+e);
        #if AA
          float al=saturate((s.a-.42)/max(fwidth(s.a),1e-3)+.5); if(al<.03) discard;
        #else
          float al=1.; if(s.a<.42) discard;
        #endif
        float hue=floor(vC.x)/128.-1., dk=fract(vC.x)*1.02; float cl=drift(vP); float sun=vC.y*mix(.30,1.,cl);
        vec3 c=hues(look(s.rgb),vO)*(1.+hue*vec3(.34,.05,-.20))*dk; c*=mix(uDark*vec3(1.05,1.12,1.10),vec3(1.),smoothstep(.0,.9,sun));
        c*=mix(.62,1.,smoothstep(.0,.32,vC.w+step(.5,vF.x)*.3));
        // a crown is a ball of leaves: bright where the sun strikes it, deep and cool on the far side
        float tr=step(.5,vF.x)*(1.-step(1.5,vF.x)); vec2 e2=vec2(vF.y,vC.w)*2.-1.; float ball=dot(e2,vec2(-.52,.62)); c*=mix(vec3(1.),mix(vec3(.34,.46,.52),vec3(1.32,1.22,.98),smoothstep(-.62,.60,ball+(texture2D(uNoise,vT*9.).g-.5)*.8)),tr);
        float edge=edgeOf(vO,0.);
        c+=lamps(c,vP); vec4 o=done(c,vP,mist(vP,edge)*.8); gl_FragColor=vec4(o.rgb,al); ${END} }`,
  });
  m.alphaToCoverage = aa; return m;
}

// Soft things in the air: mist lying in the hollows, shafts of light between the crowns, seeds, fireflies and a leaf now and then.
function airMaterial(U, kind) {
  const K = {
    mist: [`vec2 q=position.xy*2.; vec3 c=iA.xyz; c.x+=sin(uTime*.05+iB.y)*2.2; vec3 p=c+vec3(${f(S5)},0.,${f(S5)})*q.x*iA.w+vec3(${f(S5)},0.,${f(-S5)})*q.y*iA.w*iB.x; vA=iB.z; vT=q;`,
      `float r=dot(vT,vT); if(r>1.) discard; float n=texture2D(uNoise,vP.xz*.035+vec2(uTime*.010,-uTime*.006)).r*.6+texture2D(uNoise,vP.xz*.09-vec2(uTime*.013,0.)).g*.4; float a=(1.-r)*(1.-r)*smoothstep(.26,.66,n)*min(vA*1.45,.9); vec3 c=uAir*2.7;`],
    ray: [`vec2 q=position.xy; vec3 d=normalize(vec3(-.85,1.18,-.50)); vec3 r=vec3(${f(S5)},0.,${f(S5)}); vec3 p=iA.xyz+d*(q.y+.5)*iB.x+r*q.x*iA.w*(1.+.5*(.5-q.y)); vA=iB.z*(.70+.30*sin(uTime*.35+iB.y)); vS=iB.y; vT=q*2.;`,
      `float s=1.-vT.x*vT.x; float n=texture2D(uNoise,vec2(vT.x*.17+vS,uTime*.008+vS)).b, m=texture2D(uNoise,vec2(vT.x*.52+vS*1.7,uTime*.013)).g; float a=s*s*(.30+.75*smoothstep(.32,.68,n*.55+m*.45))*smoothstep(-1.,.35,vT.y)*smoothstep(1.,.25,vT.y)*vA*2.1*(.35+.65*drift(vP)); vec3 c=vec3(.98,.90,.58);`],
  }[kind];
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: kind === 'ray' ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: Object.assign({}, U),
    vertexShader: `attribute vec4 iA; attribute vec3 iB; uniform float uTime; varying vec2 vT; varying vec3 vP; varying float vA,vS; void main(){ vS=0.; ${K[0]} vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT; varying vec3 vP; varying float vA,vS; void main(){ ${K[1]} vec4 o=done(c,vP,0.);
${kind === 'ray' ? '#ifndef TONE_MAPPING\n o.rgb=c*c*.62;\n#endif\n' : ''} gl_FragColor=vec4(o.rgb,a*fow(vP)); ${END} }`,
  });
}
function moteMaterial(U) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: Object.assign({ uC: { value: new V3() } }, U),
    vertexShader: `attribute vec4 iA; uniform vec3 uC; uniform float uTime; varying vec2 vT; varying vec3 vP; varying vec2 vK; varying float vS;
      void main(){ float k=iA.w, leaf=step(.72,k), fly=step(.45,k)*(1.-leaf); vec3 v=mix(vec3(.35,-.10,.18),vec3(.9,-.75,.4),leaf)*(1.-fly); vec3 L=vec3(34.,mix(4.2,7.5,leaf),30.); vec3 q=iA.xyz*L+v*uTime*(.7+.6*fract(k*37.)); q.x+=sin(uTime*.9+k*90.)*.5; q.z+=cos(uTime*.7+k*70.)*.4; q=mod(q-uC*vec3(1.,0.,1.),L); vec3 c=q+uC*vec3(1.,0.,1.)-vec3(L.x*.5,0.,L.z*.5); c.y=max(.15,c.y);
        float sz=mix(mix(.035,.055,fly),.105,leaf); float a=uTime*(1.2+k*2.)+k*50.; vec2 e=position.xy; vec2 r=mix(e,vec2(e.x*cos(a)-e.y*sin(a)*.6,(e.x*sin(a)+e.y*cos(a)*.6)*cos(a*.7)),leaf); vec4 mv=viewMatrix*vec4(c,1.); mv.xy+=r*sz*2.; vP=c; vT=e*2.; vK=vec2(leaf,fly); float bl=pow(.5+.5*sin(uTime*(1.1+fract(k*13.))+k*60.),3.); vS=mix(mix(.55,bl,fly),1.,leaf)*smoothstep(0.,.8,q.y)*smoothstep(0.,2.5,min(min(q.x,L.x-q.x),min(q.z,L.z-q.z))); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT,vK; varying vec3 vP; varying float vS;
      void main(){ float r=length(vT); if(vK.x>.5){ float s=smoothstep(1.,.8,length(vT*vec2(1.,2.1))+abs(vT.x)*.25); if(s<.05) discard; vec3 c=mix(vec3(.16,.22,.035),vec3(.34,.20,.04),fract(vP.x*.0+vS*7.)); vec4 o=done(c*(1.-.35*abs(vT.y)),vP,0.); gl_FragColor=vec4(o.rgb*s*vS,s*vS); }
        else { float g=smoothstep(1.,0.,r); g*=g; vec3 c=mix(vec3(.62,.60,.40),vec3(.75,1.,.28),vK.y)*g*vS*mix(.30,1.,vK.y); vec4 o=done(c,vP,0.); gl_FragColor=vec4(o.rgb,0.); } ${END} }`,
  });
}

export class Wild {
  static async load(n, R, A, q) {
    const L = LOOK[n], k = 'maps/' + L.key, sfx = q.tile || ''; const c = 'clamp';
    const [buf, g0, g1, g2, rc, rn, wood, fine, cards, b, m, mini] = await Promise.all([A.bin(k + '.bin'), ...[0, 1, 2].map((i) => A.tex(`${k}_land${i}${sfx}.webp`, true, c)), A.tex(`${k}_rock_c${sfx}.webp`, true, c), A.tex(`${k}_rock_n${sfx}.webp`, false, c), A.tex(`${k}_bark.webp`, true), A.tex(`${k}_fine.webp`, false), A.tex(`${k}_cards${sfx}.webp`, true, c), A.tex(k + '_b.webp', false, c), A.tex(k + '_mask.webp', false, c), A.img(k + '_mini.webp')]);
    for (const t of [g0, g1, g2, rc]) t.anisotropy = q.high ? 8 : 2;
    const w = new Wild(); w.mini = mini; w.build(n, R, parse(buf), { g: [g0, g1, g2], rc, rn, wood, c: cards, b, m }, q); return w;
  }
  build(n, R, { meta, A }, t, q) {
    const L = this.look = LOOK[n], U = this.U = sharedUniforms(); this.meta = meta; this.n = n; this.q = q; this.wild = true; this.R = R; const aa = q.aa !== false;
    this.sun0 = new V3(...meta.sun).normalize(); U.uSun.value.copy(this.sun0); U.uSunC.value.set(...L.sun).multiplyScalar(L.sunK); U.uIk.value = L.ind; U.uEnvK.value = L.env; U.uFogC.value.set(...L.fog); U.uFogY.value.set(-20, -30); U.uCl.value = 1;
    U.uNoise.value = noiseTexture(); U.uNoise.value.anisotropy = 1; Object.assign(U, { uExp: { value: L.exposure }, uVig: { value: L.vig ?? 0.6 }, uDark: { value: new V3(...(L.dark || meta.tint)) }, uAir: { value: new V3(...L.fog) }, uRes: { value: new V2(1, 1) }, uTurn: { value: 1 }, uLook: { value: new V4(...(L.grade || [1, 1, 9, 0])) }, uTone: { value: new V3(...(L.shadeTone || [1, 1, 1])) } });
    { const w = meta.shw, h = A.sh.n / w, d = new Uint8Array(A.sh.a.buffer.slice(A.sh.a.byteOffset, A.sh.a.byteOffset + A.sh.a.byteLength)), x = new THREE.DataTexture(d, w, h); x.magFilter = x.minFilter = THREE.LinearFilter; x.needsUpdate = true; U.tH = { value: x }; }
    const S = this.scene = new THREE.Scene(), G = this.G = new THREE.Group(); S.add(G); const wave = waveTexture(); this.mats = []; const put = (g, m, o, name) => { const e = new THREE.Mesh(g, m); e.renderOrder = o; e.name = name; e.frustumCulled = false; G.add(e); if (!this.mats.includes(m)) this.mats.push(m); return e; };
    const reg = (i) => { const [x0, x1, z0, z1] = meta.piece[i]; return new V4(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0)); };
    // the land beside the way, each corner with the piece of the picture it falls on
    { const s = meta.scale / 32767, a = A.pos.a, N = A.pos.n, P = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) P[i] = a[i] * s; const pa = new THREE.BufferAttribute(P, 3), I = A.idx.a, part = [[], [], []]; for (let i = 0; i < I.length; i += 3) { let m = 0; for (let k = 0; k < 3; k++) { const j = I[i + k] * 3; m += P[j] + (S5 * P[j + 1]) / T48; } m /= 3; part[m < -20.5 ? 0 : m > 20.5 ? 2 : 1].push(I[i], I[i + 1], I[i + 2]); }
      part.forEach((ix, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setIndex(ix); put(g, landMaterial(U, { g: t.g[i], m: t.m }, reg(i)), 0.5, 'land' + i); }); }
    [[-62, -20.5], [-20.5, 20.5], [20.5, 62]].forEach(([a, b], i) => { const g = new THREE.PlaneGeometry(b - a, 62).rotateX(-Math.PI / 2).translate((a + b) / 2, 0, 0); const e = put(g, floorMaterial(U, { g: t.g[i], m: t.m, b: t.b, w: wave }, reg(i), q), 2, 'ground' + i); e.receiveShadow = true; });
    this.rocks(U, t, A, meta, q, put);
    { const g = new THREE.BufferGeometry(), n = A.wp.n, P = new Float32Array(n * 3), T = new Float32Array(n * 2); for (let i = 0; i < n * 3; i++) P[i] = A.wp.a[i] / 400; for (let i = 0; i < n * 2; i++) T[i] = A.wu.a[i] / 1024; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); const Q = new THREE.InterleavedBuffer(A.wn.a, 4); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(Q, 3, 0, true)); g.setIndex(new THREE.BufferAttribute(A.wi.a, 1)); put(g, woodMaterial(U, t), 0, 'wood'); }
    this.cards(U, t, A, meta, q, aa, put); this.air(U, meta, q, put);
    const d = this.sun = new THREE.DirectionalLight(new THREE.Color(...L.sun), L.sunK * Math.PI * 0.92); d.castShadow = q.shadow > 0;
    if (q.shadow) { d.shadow.mapSize.set(q.shadow, q.shadow); const c = d.shadow.camera; c.left = -21; c.right = 21; c.top = 17; c.bottom = -17; c.near = 1; c.far = 70; d.shadow.bias = -0.0006; d.shadow.normalBias = 0.025; d.shadow.radius = 2; }
    S.add(d, d.target); S.background = new THREE.Color(0.004, 0.010, 0.010); S.environmentIntensity = L.env; this.face(false);
  }
  // The stones, kind by kind; only those near the eye are handed on, nearest first.
  rocks(U, t, A, meta, q, put) {
    const m = rockMaterial(U, t, q), n = A.rp.n, P = new Float32Array(n * 3), T = new Float32Array(n * 2); for (let i = 0; i < n * 3; i++) P[i] = A.rp.a[i] / 4000; for (let i = 0; i < n * 2; i++) T[i] = A.ru.a[i] / 65535; const W = A.rm.w || 10, D = A.rm.a; this.stones = [];
    for (const [v0, vn, i0, ni, m0, mn] of meta.stone) {
      if (!mn) continue; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P.subarray(v0 * 3, (v0 + vn) * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(T.subarray(v0 * 2, (v0 + vn) * 2), 2)); g.setIndex(new THREE.BufferAttribute(A.ri.a.slice(i0, i0 + ni), 1));
      const b = new THREE.InstancedInterleavedBuffer(new Float32Array(mn * 10), 10); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('iR', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.setAttribute('iH', new THREE.InterleavedBufferAttribute(b, 2, 8));
      const L = []; for (let i = 0; i < mn; i++) L.push(D.subarray((m0 + i) * W, (m0 + i + 1) * W)); L.sort((a, c) => a[0] - a[2] - c[0] + c[2]); this.stones.push({ L, b, g, e: put(g, m, 0, 'stone') });
    }
  }
  cull(x, z) {
    const s = this.back ? -1 : 1; x *= s; z *= s; if (this.cx !== undefined && this.cs === s && Math.abs(x - this.cx) + Math.abs(z - this.cz) < 1.5) return; this.cx = x; this.cz = z; this.cs = s; const R = this.reach || 27;
    // along the look there is more to see behind than before
    for (const o of this.stones) { let k = 0; const a = o.b.array, N = o.L.length; for (let i = 0; i < N; i++) { const q = o.L[s > 0 ? i : N - 1 - i], dx = q[0] - x, dz = q[2] - z, u = (dx + dz) * S5, w = (dx - dz) * S5 * s; if (Math.abs(u) > R || w < -12 || w > R) continue; a.set(q, k * 10); k++; } o.g.instanceCount = k; o.e.visible = k > 0; o.b.needsUpdate = true; }
  }
  cards(U, t, A, meta, q, aa, put) {
    const n = A.cp.n, p = A.cp.a, k = A.ck.a, v = A.cv.a, sp = q.tile ? meta.spm : meta.sp, iP = new Float32Array(n * 4), iT = new Float32Array(n * 4), iB = new Float32Array(n * 4), iK = new Float32Array(n * 3), iV = new Uint8Array(v);
    for (let i = 0; i < n; i++) { const j = k[i * 4], u = sp[j], m = meta.sp[j]; for (let c = 0; c < 3; c++) iP[i * 4 + c] = p[i * 4 + c] / 400; iP[i * 4 + 3] = p[i * 4 + 3] / 8000; for (let c = 0; c < 4; c++) { iT[i * 4 + c] = u[c]; iB[i * 4 + c] = m[4 + c]; } iK[i * 3] = m[8]; iK[i * 3 + 1] = k[i * 4 + 1] + Math.min(0.98, k[i * 4 + 2] / 255 / 1.02); iK[i * 3 + 2] = k[i * 4 + 3] / 255; }
    const seg = 4, P = [], I = []; for (let j = 0; j <= seg; j++) for (let i = 0; i < 2; i++) P.push(i, j / seg, 0); for (let j = 0; j < seg; j++) { const a = j * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.InstancedBufferGeometry(); g.instanceCount = n; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('iP', new THREE.InstancedBufferAttribute(iP, 4)); g.setAttribute('iT', new THREE.InstancedBufferAttribute(iT, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(iB, 4)); g.setAttribute('iK', new THREE.InstancedBufferAttribute(iK, 3)); g.setAttribute('iV', new THREE.InstancedBufferAttribute(iV, 4, true));
    put(g, cardMaterial(U, t, q, aa), 1, 'cards');
  }
  air(U, meta, q, put) {
    let s = 77; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
    const quad = (rows, dy) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = rows.length; g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(0, 4))), 4)); if (dy) g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(4, 7))), 3)); return g; };
    const mist = [], rays = [];
    for (const [x, z, y, r, a] of meta.mist || []) mist.push([x, y, z, r, 0.55, rnd() * 6, a]);
    for (const [x, z, w, h, a] of meta.rays || []) rays.push([x, 0, z, w, h, rnd() * 6, a]);
    if (mist.length) put(quad(mist, 1), airMaterial(U, 'mist'), 8, 'mist'); if (rays.length) put(quad(rays, 1), airMaterial(U, 'ray'), 14, 'rays');
    const N = q.high ? 150 : 70, L = []; for (let i = 0; i < N; i++) L.push([rnd(), rnd(), rnd(), rnd()]); const m = moteMaterial(U); this.mote = m; const e = put(quad(L, 0), m, 15, 'motes'); this.G.remove(e); this.scene.add(e);
  }
  // Each side sees its own seat in the lower left: for the second the whole place is turned half round, which it is built to bear.
  face(back) {
    if (this.back === back) return; this.back = back; const { R, U, look: L, scene: S } = this, s = back ? -1 : 1; this.G.rotation.y = back ? Math.PI : 0; this.G.updateMatrixWorld(true); U.uSun.value.set(this.sun0.x * s, this.sun0.y, this.sun0.z * s); U.uTurn.value = s;
    const sk = skyScene(L, U.uSun.value), cr = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(0.1, 100, cr), tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; cc.update(R, sk); U.uEnv.value?.dispose?.(); U.uEnv.value = cr.texture;
    const pm = new THREE.PMREMGenerator(R); S.environment?.dispose?.(); S.environment = pm.fromScene(sk, 0.02).texture; pm.dispose(); R.toneMapping = tm;
  }
  aim(x, z) {
    this.cull(x, z);
    const d = this.sun, s = this.U.uSun.value, tx = 42 / (this.q.shadow || 1024), r = new V3(0, 1, 0).cross(s).normalize(), u = s.clone().cross(r), c = new V3(x, 0, z), a = Math.round(c.dot(r) / tx) * tx, b = Math.round(c.dot(u) / tx) * tx, e = c.dot(s);
    c.copy(r).multiplyScalar(a).addScaledVector(u, b).addScaledVector(s, e); d.target.position.copy(c); d.position.copy(c).addScaledVector(s, 34); this.mote.uniforms.uC.value.set(x, 0, z); this.R.getDrawingBufferSize(this.U.uRes.value);
  }
}
