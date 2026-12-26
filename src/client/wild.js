// The wild places. Floor, rocks, land and roots were stood up in the workshop and painted from the very angle the game looks from;
// here the paint goes back onto rough shapes, plants stand as leaves of their own, and everything that moves is worked out live:
// wind, water, drifting cloud, the shadows of whoever walks by, mist, light between the leaves.
import * as THREE from 'three';
import { parse } from './figure.js';
import { Life } from './life.js';
import { LOOK, MAXL, sharedUniforms, COMMON, TAIL, SHV, SHF, mat, noiseTexture, waveTexture, skyScene } from './world.js';

const V3 = THREE.Vector3, V2 = THREE.Vector2, V4 = THREE.Vector4, S5 = Math.SQRT1_2, P48 = (48 * Math.PI) / 180, T48 = Math.tan(P48), S48 = Math.sin(P48), C48 = Math.cos(P48);
const f = (n) => { const s = n.toFixed(6); return s; }, m3 = (m) => { const e = m.elements; return `mat3(${[...e].map(f).join(',')})`; };
// What the screen's film curve will do, undone beforehand, so painted colours arrive as painted.
const aIn = new THREE.Matrix3().set(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777).invert(), aOut = new THREE.Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602).invert();
export const PAINT = /* glsl */`
  uniform float uExp,uVig; uniform vec3 uDark,uAir; uniform vec2 uRes;
  vec3 untone(vec3 c){ vec3 y=min(${m3(aOut)}*min(c,vec3(.93)),vec3(.985)); vec3 A=1.-.983729*y, B=.0245786-.4329510*y, C=.000090537+.238081*y; vec3 v=(-B+sqrt(B*B+4.*A*C))/(2.*A); return max(${m3(aIn)}*v,0.)*.6/uExp; }
  float drift(vec3 P){ float a=texture2D(uNoise,P.xz*.013+vec2(uTime*.0052,uTime*.0026)).r, b=texture2D(uNoise,P.xz*.034-vec2(uTime*.0040,uTime*.0085)).g; return smoothstep(.30,.56,a*.72+b*.28); }
  uniform vec4 uLook; uniform vec3 uTone;
  // what each place is made of: its stone, bark and moss, the depth of its water, how hard its light falls
  uniform vec3 uStone,uMoss,uBark,uWat,uKey,uFill,uSheen;
  vec3 look(vec3 c){ float l=dot(c,vec3(.25,.62,.13)); c=mix(vec3(l),c,uLook.x)*uLook.y; c*=mix(vec3(1.),uTone,exp(-l*uLook.z)); return c; }
  vec3 toe(vec3 c){ return c+vec3(.0030,.0064,.0066)*exp(-dot(c,vec3(.3,.59,.11))*34.); }
  vec3 lamps(vec3 c,vec3 P){ vec3 o=vec3(0.); for(int i=0;i<${MAXL};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float k=saturate(1.-l2/(r*r)); if(k>0.) o+=uLC[i]*k*k; } return o*(c*.85+.012); }
  // light that plants give off themselves, on whatever stands near them
  #ifdef GLOW
    uniform sampler2D tL; uniform float uGl; vec3 shine(vec2 o){ vec3 g=texture2D(tL,(o+vec2(52.,23.))/vec2(104.,46.)).rgb; return g*g*uGl; }
  #endif
  vec4 done(vec3 c,vec3 P,float far){
    float dd=length(cameraPosition-P); c=mix(c,uAir*(1.+.0*dd),smoothstep(26.,50.,dd)*.42+far);
    { float l=dot(c,vec3(.25,.62,.13)); c=max(mix(vec3(l),c,1.10),0.)*clamp(pow(max(l,1e-4)/.115,.24),.42,1.50); }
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
    shadow: true, defines: { HIGH: q.high ? 1 : 0, RN: q.high ? 8 : 5 }, u: { ...U, tG: { value: t.g }, tM: { value: t.m }, tB: { value: t.b }, uWave: { value: t.w }, uReg: { value: reg } },
    v: `${SHV}
      varying vec3 vP; varying vec2 vO;
      void main(){ vO=position.xz; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,
    f: `${SHF}
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tG,tM,tB,uWave; uniform vec4 uReg; varying vec3 vP; varying vec2 vO;
      uniform vec4 uRip[8];
      void main(){
        vec2 o=vO; vec3 M=texture2D(tM,(o+vec2(54.,20.))/vec2(108.,40.)).rgb; if(M.b<.47) discard; float w=(M.r-.5)*4., gr=M.g;
        float wind=texture2D(uNoise,o*.026+vec2(uTime*.034,uTime*.014)).r; vec2 off=gr*((wind-.5)*vec2(.07,.03)+.012*vec2(sin(uTime*2.3+o.x*3.1+o.y*1.7),cos(uTime*1.9+o.y*2.7)));
        float wet=smoothstep(-.22,.12,w), rf=0.; vec3 a=vec3(0.),b=vec3(0.); vec2 g=vec2(0.);
        if(wet>0.){ a=texture2D(uWave,o*vec2(.15,.105)+vec2(.006,.050)*uTime).rgb-.5; b=texture2D(uWave,mat2(.86,.5,-.5,.86)*o*.27+vec2(-.018,.072)*uTime).rgb-.5; g=a.xy+b.xy*.8;
          // rings running out from whoever wades here
          for(int i=0;i<RN;i++){ vec4 r=uRip[i]; if(r.z<1.6){ vec2 d=vP.xz-r.xy; float l=length(d)+1e-3, R=.12+r.z*1.35, e=(l-R)*4.6, k=exp(-e*e)*r.w*(1.-r.z/1.6); g+=uTurn*d/l*sin((l-R)*21.)*k*1.05; rf+=k*smoothstep(.2,.9,cos((l-R)*21.))*(1.-r.z*.5); } }
          off+=g*(.05+.20*saturate(w))*wet; }
        // where people walk and fight the floor is quieter than the wild around it: softer grain, calmer green, a touch lighter
        vec2 gu=(o+off-uReg.xy)*uReg.zw; float calm=smoothstep(.1,2.2,(M.b-.5)*10.)*(1.-wet); vec3 t0=mix(texture2D(tG,gu).rgb,texture2D(tG,gu,2.2).rgb,calm*mix(.08,.36,gr));
        vec3 c=hues(look(t0),o); c=mix(vec3(dot(c,vec3(.34,.52,.14))),c,1.-.17*calm*gr)*(1.+.07*calm)*mix(vec3(1.),vec3(1.05,.985,1.03),calm*gr);
        #if HIGH
          float dt=texture2D(uNoise,o*1.55).b*.6+texture2D(uNoise,o*3.7+.3).b*.4; c*=1.+(dt-.5)*.34*(1.-wet);
        #endif
        c*=1.+gr*(wind-.48)*.55;
        float B=texture2D(tB,(o+vec2(52.,23.))/vec2(104.,46.)).r, sh=getShadowMask(), cl=drift(vP); float lit=B*sh*cl;
        c*=mix(vec3(1.),uDark,B*(1.-sh*mix(.38,1.,cl))); c=pools(c,o,0.,cl*sh);
        if(wet>0.){
          float d=smoothstep(-.05,1.45,w); vec3 V=normalize(cameraPosition-vP), N=normalize(vec3(-g.x*.62,1.,-g.y*.62)); float ndv=saturate(dot(N,V));
          float n1=texture2D(uNoise,o*.30+vec2(uTime*.010,uTime*.045)).b, n2=texture2D(uNoise,o*.085+vec2(uTime*.004,uTime*.012)).r;
          // clear at the edge, green and deep in the middle: the water drinks the red first
          vec3 s=c*exp(-vec3(2.7,.62,.86)*(d*1.55+.12))+uWat*d*(.55+.85*lit);
          // light bent by the waves plays on the bed in a moving net
          float web=1.-abs(a.z*1.2+b.z*.9+(n1-.5)*.35)*3.1; web=pow(saturate(web),5.)*(1.-d*.55); s+=c*vec3(1.05,1.55,1.30)*web*(.08+.80*lit);
          // crowns and gaps of sky, mirrored and stirred
          vec2 rp=vP.xz*.052+N.xz*.34+vec2(uTime*.0015,0.); float sk=texture2D(uNoise,rp).g*.65+texture2D(uNoise,rp*2.7+.4).r*.35; vec3 sky=mix(vec3(.004,.026,.020),vec3(.30,.52,.50)*uSheen,smoothstep(.47,.64,sk)); s=mix(s,sky,(.10+.55*pow(1.-ndv,2.2))*smoothstep(-.1,.5,w));
          // broad soft crests that ride with the stream, and a few true glints where the sun gets in
          vec2 q=texture2D(uWave,o*.62+vec2(.020,.13)*uTime).rg-.5; float cr=dot(g*.9+q*.45,vec2(.62,-.78)); s+=vec3(.20,.42,.38)*uSheen*smoothstep(.10,.30,cr)*smoothstep(.46,.60,n1)*(.18+.60*lit)*.55;
          vec3 H=normalize(uSun+V); float gl=pow(saturate(dot(normalize(vec3(-g.x*.42-q.x*.55,1.,-g.y*.42-q.y*.55)),H)),420.); s+=vec3(1.,.93,.76)*uSheen*gl*lit*1.5*smoothstep(.40,.58,n2+.08);
          // a thin lapping line at the bank, torn, with a second fainter one behind it; threads of foam drawn down the middle
          float lap=w+a.z*.16+(n1-.5)*.30+sin(uTime*.8+o.x*1.1+o.y*.8)*.035; float tr=texture2D(uNoise,o*.62+vec2(0.,uTime*.03)).g; float fo=smoothstep(.10,.0,abs(lap-.12))*smoothstep(.38,.58,tr)*.62+smoothstep(.09,.0,abs(lap-.34))*smoothstep(.48,.64,tr)*.26;
          float th=texture2D(uNoise,vec2(o.x*.42+g.x*.30,o.y*.050-uTime*.062)).b; fo+=smoothstep(.62,.80,th)*smoothstep(.2,.8,w)*.22*smoothstep(.42,.60,n2)+rf*.62;
          #ifdef GLOW
            { float pl=texture2D(uNoise,o*.21+g*.05-vec2(0.,uTime*.030)).r; s+=vec3(.03,.40,.92)*(web*1.05+rf*1.6+fo*.70+smoothstep(.10,.34,cr)*.42)*(.10+.90*smoothstep(.44,.66,pl))*smoothstep(-.05,.4,w);   // small things in the water that light up blue where it is stirred
              vec3 q1=shine(o+N.xz*2.2), q2=shine(o+vec2(-.9,.9)+N.xz*4.5); s+=(q1*.10+q2*.16*(.5+a.z*2.2))*(.5+.5*ndv); }
          #endif
          s=mix(s,vec3(.62,.78,.74)*uSheen*(.26+.74*lit),saturate(fo)); c=mix(c*mix(1.,.55,wet),s,smoothstep(.0,.85,wet)); }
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
        float fr=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; float edge=edgeOf(vO,fr); c*=(1.-.45*edge)*mix(vec3(1.),vec3(.80,.93,1.02),smoothstep(-.2,-2.6,fr));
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
        vec3 c=a.rgb; float dk=smoothstep(.085,.012,dot(c,vec3(.33))); c=mix(c,vec3(.088,.090,.070),dk*.78); a.a=mix(a.a,1.,dk*.35); float g0=c.g-max(c.r,c.b); c*=mix(uStone,uMoss,smoothstep(.015,.055,g0)); float n1=texture2D(uNoise,vL.xz*.11+vL.y*.07).r, n2=texture2D(uNoise,vec2(vL.x+vL.z,vL.y*1.7)*.23+.3).g, up=vL.y-vH.y;
        c*=1.+vH.x*vec3(.075,.050,.030); c*=mix(vec3(.86,.98,1.10),vec3(1.16,1.03,.84),smoothstep(.35,.62,n1));
        // layers laid down one on another: sand, iron and blue clay, bent a little; paler and warmer toward the crown
        float ht=saturate(vQ.w/max(vR.y,.1)), be=vL.y*1.55+n1*2.6+n2*.55+vH.x*1.7, bd=texture2D(uNoise,vec2(be*.115,.37+vH.x*.13)).r, bf=texture2D(uNoise,vec2(be*.52,.81)).g; c*=mix(vec3(.70,.80,.90),vec3(1.34,1.17,.92),smoothstep(.36,.62,bd))*(.86+.30*smoothstep(.36,.60,bf)); c*=mix(vec3(.72,.82,.92),vec3(1.20,1.14,1.02),ht*ht);
        // moss on what looks up, wet dark and earth where it meets the ground
        float mo=smoothstep(.46,.86,n.y+(n2-.5)*1.1+(n1-.5)*.7)*smoothstep(.36,.54,n1*.6+n2*.4); vec3 f1=texture2D(tF,vL.xz*.27+vL.y*vec2(.11,.07)).rgb, f2=texture2D(tF,vec2(vL.x*.8+vL.z*.6,vL.y*.95+vL.z*.18)*.24).rgb; float leafy=f1.r*f1.r*3.4+.12, had=smoothstep(.015,.055,g0); c*=mix(.56+f2.g*.88,1.,had); c=mix(c,vec3(.36,.38,.30)*(.6+f2.g*.7),f2.b*.34*(1.-had)*smoothstep(-.2,.5,n.y)); float m0=mo+(f1.r-.5)*.62+(f2.g-.5)*.40; mo=max(smoothstep(.36,.72,m0),had*.9); c*=1.-.46*smoothstep(.12,.44,m0)*(1.-mo); vec3 ms=mix(vec3(.050,.128,.042),vec3(.205,.318,.070),smoothstep(.30,.66,n2*.7+n1*.3))*(.75+.5*a.a)*leafy*uMoss; c=mix(c,ms,mo*.92);
        float foot=smoothstep(.75+n2*.5,-.05,up); c=mix(c,mix(vec3(.050,.062,.040),vec3(.060,.085,.026),n1*1.2-.1),foot*.62);
        float wh=1.-smoothstep(.0,.55,up); float ao=a.a*a.a*mix(1.,.42,wh*wh);
        vec4 h=heights(vL.xz+n.xz*.55); float cl=drift(vP), v=lit(h,vL,n); float nl=saturate(dot(N,uSun)); vec3 V=normalize(cameraPosition-vP);
        vec3 E=mix(mix(vec3(.14,.20,.09),vec3(.46,.58,.52),smoothstep(-.7,.25,N.y)),vec3(.44,.63,.72),smoothstep(.2,.95,N.y))*.9;
        // sunlight thrown back by the ground warms the lower faces
        E+=vec3(.34,.30,.13)*saturate(.55-N.y*.75)*exp(-max(up,0.)*.55)*(.35+.65*cl)*h.z;
        vec3 L=vec3(1.,.83,.55)*2.55*nl*v*mix(.30,1.,cl)*uKey; E*=uFill;
                vec3 r=c*(L+E*vec3(1.16,1.26,1.38)*1.32*ao*mix(.60,1.,h.z));
        float fr=pow(1.-saturate(dot(N,V)),3.); r+=vec3(.16,.26,.27)*fr*ao*h.z*(.35+.65*smoothstep(-.2,.6,N.y));
        #if HIGH
          vec3 H=normalize(uSun+V); r+=vec3(1.,.90,.70)*pow(saturate(dot(N,H)),26.)*.10*v*cl*(1.-mo);
        #endif
        r=look(toe(r));
        #ifdef GLOW
          r+=c*shine(vL.xz+n.xz*.7)*(.30+.70*saturate(.6-n.y*.4))*exp(-max(up,0.)*.42)*ao*2.2;
        #endif
        vec2 vO=vL.xz; float rim=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.;
        r+=lamps(r,vP); vec4 o=done(r,vP,mist(vP,edgeOf(vO,rim))); gl_FragColor=vec4(o.rgb,1.); ${END} }`,
  });
}

// The great old things: giant trees, stumps, fallen trunks, the stones a stream falls over. Their bark and moss are painted on.
function greatMaterial(U, t, q) {
  return mat({
    u: { ...U, tC: { value: t.xc }, tN: { value: t.xn }, tM: { value: t.m }, tF: { value: t.fine } }, defines: { HIGH: q.high ? 1 : 0 },
    v: `attribute vec4 iP,iR; attribute vec2 iH; varying vec3 vP,vL; varying vec2 vT; varying vec4 vQ;
      void main(){ vec3 p=position*iR.xyz; float c=cos(iP.w), s=-sin(iP.w); vec3 l=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+iP.xyz; vL=l; vT=uv; vQ=vec4(c,s,modelMatrix[0].x,iH.x);
        vec4 w=modelMatrix*vec4(l,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    f: `#include <common>
      ${COMMON} ${PAINT} ${SHADE}
      uniform sampler2D tC,tN,tM,tF; varying vec3 vP,vL; varying vec2 vT; varying vec4 vQ;
      void main(){ veil(vP);
        vec4 a=texture2D(tC,vT), b=texture2D(tN,vT); vec3 n=normalize(b.xyz*2.-1.); n=vec3(vQ.x*n.x+vQ.y*n.z,n.y,-vQ.y*n.x+vQ.x*n.z);
        // where the painted sheet is stretched thin, bark is grown on the spot: long furrows up the trunk, cracked across, from two sides
        vec3 dx=dFdx(vL), dy=dFdy(vL); float dn=sqrt((dot(dFdx(vT),dFdx(vT))+dot(dFdy(vT),dFdy(vT)))/max(dot(dx,dx)+dot(dy,dy),1e-9)), need=1.-smoothstep(.018,.050,dn); vec2 wb=vec2(abs(n.z),abs(n.x))+.02; wb*=wb; wb/=wb.x+wb.y; float wv=texture2D(uNoise,vL.xz*.10+vL.y*.13).r*.34, yy=vL.y*.13;
        float bk=(texture2D(uNoise,vec2(vL.x*.95+wv,yy)).g*wb.x+texture2D(uNoise,vec2(vL.z*.95+wv+.4,yy)).g*wb.y)*.62+(texture2D(uNoise,vec2(vL.x*2.5+wv*2.,yy*3.1)).b*wb.x+texture2D(uNoise,vec2(vL.z*2.5+wv*2.,yy*3.1)).b*wb.y)*.38; bk=smoothstep(.36,.62,bk);
        { float hx=dFdx(bk), hy=dFdy(bk); vec3 r1=cross(dy,n), r2=cross(n,dx); float dt=dot(dx,r1); vec3 m=normalize(abs(dt)*n-sign(dt)*(hx*r1+hy*r2)*.055); n=normalize(mix(n,m,need)); }
        vec3 N=vec3(n.x*vQ.z,n.y,n.z*vQ.z);
        vec3 c=a.rgb; c*=mix(1.,.50+bk*1.15,need); float n1=texture2D(uNoise,vL.xz*.12+vL.y*.06).r, n2=texture2D(uNoise,vec2(vL.x+vL.z,vL.y*1.3)*.21+.3).g; vec3 f1=texture2D(tF,vL.xz*.31+vL.y*vec2(.17,.11)).rgb;
        float g0=c.g-max(c.r,c.b), had=smoothstep(.004,.030,g0); c*=mix(uBark,uMoss,had); c*=mix(.72+f1.g*.62,.38+f1.r*1.35,had); c*=mix(vec3(.84,.97,1.08),vec3(1.18,1.04,.82),smoothstep(.35,.62,n1)); c*=1.+vQ.w*vec3(.05,.03,.01);
        c=mix(c,c*vec3(.50,.58,.46),smoothstep(.55+n2*.4,-.05,vL.y)*.8);
        float ao=smoothstep(.06,.82,a.a)*mix(.62,1.,smoothstep(-.1,.8,vL.y)); vec4 h=heights(vL.xz+n.xz*.6+uSun.xz*uTurn*.95); h.z=max(h.z,heights(vL.xz+n.xz*1.5).z); float cl=drift(vP), v=lit(h,vL,n), nl=saturate(dot(N,uSun)*1.08); vec3 V=normalize(cameraPosition-vP);
        vec3 E=mix(mix(vec3(.13,.19,.09),vec3(.46,.58,.52),smoothstep(-.7,.25,N.y)),vec3(.44,.63,.72),smoothstep(.2,.95,N.y))*.95; E+=vec3(.36,.31,.13)*saturate(.6-N.y*.75)*exp(-max(vL.y,0.)*.40)*(.35+.65*cl)*h.z;
        vec3 r=c*1.22*(vec3(1.,.84,.57)*2.6*nl*v*mix(.32,1.,cl)*uKey+E*uFill*vec3(.98,1.12,1.32)*ao*mix(.62,1.05,h.z));
        float fr=pow(1.-saturate(dot(N,V)),3.); r+=mix(vec3(.13,.22,.22),vec3(.17,.24,.08),had)*fr*ao*h.z*(.35+.65*smoothstep(-.2,.6,N.y));
        r=look(toe(r));
        #ifdef GLOW
          r+=c*shine(vL.xz+n.xz*.8)*exp(-max(vL.y,0.)*.34)*ao*2.4;
        #endif
        r+=vec3(.95,.62,.20)*(1.-b.a)*(.34+.10*sin(uTime*1.1+vL.x*3.+vL.z));
        float rim=(texture2D(tM,(vL.xz+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; r+=lamps(r,vP); vec4 o=done(r,vP,mist(vP,edgeOf(vL.xz,rim))*.75); gl_FragColor=vec4(o.rgb,1.); ${END} }`,
  });
}

// Water in the air: threads that tear apart on the way down, white where they strike stone. kind 0 the sheet, 1 foam and rings where it lands, 2 spray.
function fallMaterial(U, kind) {
  const K = [
    [`vec3 p=position*iP.w; vT=uv; vK=k;`, `
        float s=vT.y*vS, x=vT.x*vS, t=uTime; vec2 w1=vec2(x*1.05+vA*.37,s*.115-t*.52), w2=vec2(x*2.7+vA*.71,s*.21-t*.78); float n1=texture2D(uNoise,w1).g, n2=texture2D(uNoise,w2).b, n3=texture2D(uNoise,vec2(x*.55+vA,s*.05-t*.24)).r;
        float th=n1*.55+n2*.45, wh=saturate(vK.x); float str=smoothstep(.47,.66,th), rib=smoothstep(.40,.60,n3);
        float edge=smoothstep(.0,.16+.12*n2,vT.x)*smoothstep(1.,.84-.12*n2,vT.x), head=smoothstep(.0,.9,vT.y);
        float lit=B*drift(vP); vec3 deep=mix(vec3(.018,.095,.115),vec3(.060,.235,.255),rib)*uSheen, foam=mix(vec3(.30,.44,.48),vec3(1.10,1.06,.94),.22+.78*lit)*uSheen;
        float f0=saturate(str*(.30+wh*1.0)+wh*wh*.30+smoothstep(.62,.72,n2)*.35); vec3 c=mix(deep*(.55+.9*lit),foam,f0); c+=vec3(1.,.93,.74)*pow(saturate(th*1.5-.10),7.)*lit*.55;
        float a=edge*head*mix(.80,.97,max(str,wh*.6))*(1.-smoothstep(.55,.0,vK.y)*smoothstep(.62,.40,n2)*.8); a*=mix(1.,smoothstep(.30,.42,th),smoothstep(.55,.95,wh)*.55);`],
    [`vec2 q=position.xy*2.; vT=q; vK=vec2(0.); vec3 p=vec3(uFoot.x+q.x*2.7,0.,uFoot.y+q.y*2.1+.75)*iP.w; p.y=.05;`, `
        float r=length(vT), t=uTime; vec2 d=vT/max(r,.01); float n1=texture2D(uNoise,vT*.42*vS*.6+d*(-t*.10)+vA).g, n2=texture2D(uNoise,vT*.95*vS*.6-d*t*.17+vA*2.).b, n=n1*.55+n2*.45;
        float ring=smoothstep(.80,1.,sin(r*13.-t*4.2+n1*5.))*smoothstep(1.,.45,r)*smoothstep(.15,.5,r); float core=smoothstep(.95,.05,r+(n-.5)*1.1);
        float f0=saturate(core*core*1.25*smoothstep(.36,.56,n)+smoothstep(.55,.64,n)*smoothstep(1.,.35,r)*.55+ring*.28); float lit=B*drift(vP); vec3 c=mix(vec3(.26,.40,.44),vec3(1.08,1.04,.92),.20+.80*lit)*uSheen; float a=f0*smoothstep(1.,.72,r)*.92;`],
    [`vec2 q=position.xy*2.; vT=q; float ph=fract(uTime*(.16+.07*iB.x)+iB.x*7.3); vK=vec2(ph,iB.x); vec3 p=vec3(uFoot.x+iB.y*1.5,.12+ph*(1.7+iB.z*.7),uFoot.y+.15+iB.z*.35+ph*.5)*iP.w; float sz=iP.w*(.45+ph*1.35);`, `
        float r=dot(vT,vT); if(r>1.) discard; float n=texture2D(uNoise,vT*.22+vK.y*3.7+uTime*.02).r*.6+texture2D(uNoise,vT*.55-vK.y*2.1-uTime*.05).g*.4; float lit=B*drift(vP); vec3 c=mix(vec3(.24,.37,.40),vec3(.98,.95,.82),.18+.82*lit); c*=uSheen; float a=(1.-r)*(1.-r)*smoothstep(.30,.66,n)*smoothstep(0.,.18,vK.x)*smoothstep(1.,.45,vK.x)*.60;`],
  ][kind];
  const bill = kind === 2 ? 'vec4 mv=viewMatrix*modelMatrix*vec4(l,1.); vP=(modelMatrix*vec4(l,1.)).xyz; mv.xy+=q*sz; gl_Position=projectionMatrix*mv;' : 'vec4 w=modelMatrix*vec4(l,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;';
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U,
    vertexShader: `attribute vec4 iP; attribute vec2 iY; ${kind === 2 ? 'attribute vec3 iB;' : ''} ${kind ? '' : 'attribute vec2 k;'} uniform float uTime; uniform vec2 uFoot; varying vec3 vP; varying vec2 vT,vK,vO; varying float vA,vS;
      void main(){ ${K[0]} float c=cos(iY.x), s=-sin(iY.x); vec3 l=vec3(c*p.x+s*p.z,p.y+iP.y*${kind ? '0.' : '1.'},-s*p.x+c*p.z)+vec3(iP.x,0.,iP.z); vO=l.xz; vS=iP.w; vA=iP.x*.31+iP.z*.17; ${bill} }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} uniform sampler2D tB; varying vec3 vP; varying vec2 vT,vK,vO; varying float vA,vS;
      void main(){ float B=mix(.25,1.,texture2D(tB,(clamp(vO,vec2(-51.,-22.),vec2(51.,22.))+vec2(52.,23.))/vec2(104.,46.)).r); ${K[1]}
        c+=lamps(c,vP); vec4 o=done(c,vP,0.); gl_FragColor=vec4(o.rgb,saturate(a)); ${END} }`,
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
        float n1=texture2D(uNoise,vL.xz*.16+vL.y*.09).r, n2=texture2D(uNoise,vec2(vL.x+vL.z,vL.y)*.31).g; vec3 c=a.rgb; float mo=smoothstep(.10,.75,n.y+(n2-.45)*1.3-vL.y*.05)*smoothstep(.34,.50,n1*.5+n2*.5); float fm=texture2D(tF,vL.xz*.3+vL.y*.2).r; mo=smoothstep(.18,.85,mo)*.72; c=mix(vec3(dot(c,vec3(.4,.45,.15)))*vec3(1.12,.98,.78),c,.55); c*=vec3(.74,.78,.82)*uBark; float gv=texture2D(uNoise,vec2(vT.x*1.9+n1*.35,vT.y*.17)).g*.55+texture2D(uNoise,vec2(vT.x*4.3,vT.y*.42)).b*.45; c*=mix(.52,1.62,smoothstep(.36,.64,gv)); c=mix(c,mix(vec3(.050,.112,.030),vec3(.170,.215,.050),n2)*uMoss*(.62+fm*.62)*mix(.62,1.42,smoothstep(.36,.64,gv)),mo);
        float ao=mix(.35,1.,a.a)*mix(.5,1.,smoothstep(-.1,.9,vL.y)); vec4 h=heights(vL.xz+n.xz*.5); float cl=drift(vP), v=lit(h,vL,n), nl=saturate(dot(N,uSun)); vec3 V=normalize(cameraPosition-vP);
        vec3 E=mix(mix(vec3(.10,.15,.075),vec3(.44,.56,.50),smoothstep(-.7,.25,N.y)),vec3(.44,.63,.72),smoothstep(.2,.95,N.y))*.9;
        c*=1.35; vec3 r=c*(vec3(1.,.85,.60)*2.05*nl*v*mix(.34,1.,cl)*uKey+E*uFill*vec3(.86,.96,1.12)*1.25*ao*mix(.58,.95,h.z)); r+=vec3(.12,.21,.20)*pow(1.-saturate(dot(N,V)),2.6)*ao*(.35+.65*h.z);
        r=look(toe(r)); vec2 vO=vL.xz;
        #ifdef GLOW
          r+=c*shine(vO+n.xz*.6)*exp(-max(vL.y,0.)*.4)*ao*2.2;
        #endif
        float fr=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; r+=lamps(r,vP); vec4 o=done(r,vP,mist(vP,edgeOf(vO,fr))); gl_FragColor=vec4(o.rgb,1.); ${END} }`.replace('mat3(modelMatrixInv)*n', 'vec3(n.x*uTurn,n.y,n.z*uTurn)'),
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
        float press=0.; if(flag<.5||tall>.5) for(int i=0;i<4;i++){ vec2 d=W0.xz-uGP[i].xz; float l=length(d)+1e-3, k=smoothstep(uGP[i].w*1.45,uGP[i].w*.35,l)*step(uGP[i].y,9.); vec2 rw=(modelMatrix*vec4(right,0.)).xz; b.x+=sign(dot(d,rw)+.01)*k*hh*mix(.55,.75,tall); press=max(press,k); } b.y*=1.-press*.35;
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
        #ifdef GLOW
          c+=s.rgb*shine(vO)*1.1*(1.-.5*tr); c=mix(c,s.rgb*(1.08+.16*sin(uTime*1.25+vC.z)),step(.15,fract(vF.x+.05))*smoothstep(.26,.60,max(s.r,max(s.g,s.b))));
        #endif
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
    halo: [`vec2 q=position.xy*2.; vT=q; vec2 e=iB.xy+q*iA.w*(1.+.10*sin(uTime*1.25+iB.z*6.28)); vec3 p=iA.xyz+vec3(${f(S5)},0.,${f(S5)})*e.x+vec3(${f(S48 * S5)},${f(C48)},${f(-S48 * S5)})*e.y+vec3(${f(-C48 * S5)},${f(S48)},${f(C48 * S5)})*.5; vA=fract(iB.z*7.31); vS=iB.z;`,
      `float g=max(0.,1.-length(vT)); vec3 c=vG*g*g*(.55+.45*g); float a=1.;`],
  }[kind];
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: kind !== 'mist' ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: Object.assign({}, U),
    vertexShader: `attribute vec4 iA; attribute vec3 iB; ${kind === 'halo' ? 'attribute vec3 iC; varying vec3 vG;' : ''} uniform float uTime; varying vec2 vT; varying vec3 vP; varying float vA,vS; void main(){ vS=0.; ${kind === 'halo' ? 'vG=iC;' : ''} ${K[0]} vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT; varying vec3 vP; varying float vA,vS; ${kind === 'halo' ? 'varying vec3 vG;' : ''} void main(){ ${K[1]} vec4 o=${kind === 'halo' ? 'vec4(c,1.)' : 'done(c,vP,0.)'};
${kind === 'ray' ? '#ifndef TONE_MAPPING\n o.rgb=c*c*.62;\n#endif\n' : ''} gl_FragColor=vec4(o.rgb,a*fow(vP)); ${END} }`,
  });
}
function moteMaterial(U, L) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: Object.assign({ uC: { value: new V3() }, uMt: { value: new V4(...(L.mote || [0.72, 0.45, 1, 1])) }, uLf: { value: (L.leaf || [[0.16, 0.22, 0.035], [0.34, 0.20, 0.04]]).map((c) => new V3(...c)) }, uFly: { value: new V3(...(L.fly || [0.75, 1, 0.28])) } }, U),
    vertexShader: `attribute vec4 iA; uniform vec3 uC; uniform vec4 uMt; uniform float uTime; varying vec2 vT; varying vec3 vP; varying vec3 vK; varying float vS;
      void main(){ float k=iA.w, leaf=step(uMt.x,k), fly=step(uMt.y,k)*(1.-leaf); vec3 v=mix(vec3(.35,-.10,.18),vec3(.9,-.75,.4),leaf)*(1.-fly); vec3 L=vec3(34.,mix(4.2,7.5,leaf),30.); vec3 q=iA.xyz*L+v*uTime*(.7+.6*fract(k*37.)); q.x+=sin(uTime*.9+k*90.)*.5; q.z+=cos(uTime*.7+k*70.)*.4; q=mod(q-uC*vec3(1.,0.,1.),L); vec3 c=q+uC*vec3(1.,0.,1.)-vec3(L.x*.5,0.,L.z*.5); c.y=max(.15,c.y);
        float sz=mix(mix(.035,.055,fly),.105*uMt.z*(.75+.5*fract(k*53.)),leaf); float a=uTime*(1.2+k*2.)+k*50.; vec2 e=position.xy; vec2 r=mix(e,vec2(e.x*cos(a)-e.y*sin(a)*.6,(e.x*sin(a)+e.y*cos(a)*.6)*cos(a*.7)),leaf); vec4 mv=viewMatrix*vec4(c,1.); mv.xy+=r*sz*2.; vP=c; vT=e*2.; vK=vec3(leaf,fly,fract(k*29.)); float bl=pow(.5+.5*sin(uTime*(1.1+fract(k*13.))+k*60.),3.); vS=mix(mix(.55,bl,fly),1.,leaf)*smoothstep(0.,.8,q.y)*smoothstep(0.,2.5,min(min(q.x,L.x-q.x),min(q.z,L.z-q.z))); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT; varying vec3 vP,vK; uniform vec3 uLf[2],uFly; varying float vS;
      void main(){ float r=length(vT); if(vK.x>.5){ float s=smoothstep(1.,.8,length(vT*vec2(1.,2.1))+abs(vT.x)*.25); if(s<.05) discard; vec3 c=mix(uLf[0],uLf[1],vK.z); vec4 o=done(c*(1.-.35*abs(vT.y)),vP,0.); gl_FragColor=vec4(o.rgb*s*vS,s*vS); }
        else { float g=smoothstep(1.,0.,r); g*=g; vec3 c=mix(vec3(.62,.60,.40),uFly,vK.y)*g*vS*mix(.30,1.,vK.y); vec4 o=done(c,vP,0.); gl_FragColor=vec4(o.rgb,0.); } ${END} }`,
  });
}

export class Wild {
  static async load(n, R, A, q) {
    const L = LOOK[n], k = 'maps/' + L.key, w0 = 'maps/' + (L.wood || L.key), sfx = q.tile || ''; const c = 'clamp';   // stone, bark and moss are one set, dyed for each place
    const [buf, g0, g1, g2, rc, rn, xc, xn, wood, fine, cards, b, m, mini, px, glow] = await Promise.all([A.bin(k + '.bin'), ...[0, 1, 2].map((i) => A.tex(`${k}_land${i}${sfx}.webp`, true, c)), A.tex(`${w0}_rock_c${sfx}.webp`, true, c), A.tex(`${w0}_rock_n${sfx}.webp`, false, c), A.tex(`${w0}_great_c${sfx}.webp`, true, c), A.tex(`${w0}_great_n${sfx}.webp`, false, c), A.tex(`${w0}_bark.webp`, true), A.tex(`${w0}_fine.webp`, false), A.tex(`${k}_cards${sfx}.webp`, true, c), A.tex(k + '_b.webp', false, c), A.tex(k + '_mask.webp', false, c), A.img(k + '_mini.webp'), A.pix(k + '_mask.webp', 540, 200), L.glow ? A.tex(k + '_g.webp', false, c) : null]);
    for (const t of [g0, g1, g2, rc, xc]) t.anisotropy = q.high ? 8 : 2;
    const w = new Wild(); w.mini = mini; w.px = px; w.paint = PAINT; w.build(n, R, parse(buf), { g: [g0, g1, g2], rc, rn, xc, xn, wood, c: cards, b, m, glow }, q); return w;
  }
  build(n, R, { meta, A }, t, q) {
    const L = this.look = LOOK[n], U = this.U = sharedUniforms(); this.meta = meta; this.n = n; this.q = q; this.wild = true; this.R = R; const aa = q.aa !== false;
    this.sun0 = new V3(...meta.sun).normalize(); U.uSun.value.copy(this.sun0); U.uSunC.value.set(...L.sun).multiplyScalar(L.sunK); U.uIk.value = L.ind; U.uEnvK.value = L.env; U.uFogC.value.set(...L.fog); U.uFogY.value.set(-20, -30); U.uCl.value = 1;
    U.uNoise.value = noiseTexture(); U.uNoise.value.anisotropy = 1; Object.assign(U, { uRip: { value: Array.from({ length: 8 }, () => new V4(0, 0, 9, 0)) }, uExp: { value: L.exposure }, uVig: { value: L.vig ?? 0.6 }, uDark: { value: new V3(...(L.dark || meta.tint)) }, uAir: { value: new V3(...L.fog) }, uRes: { value: new V2(1, 1) }, uTurn: { value: 1 }, uLook: { value: new V4(...(L.grade || [1, 1, 9, 0])) }, uTone: { value: new V3(...(L.shadeTone || [1, 1, 1])) } }); for (const [k, d] of [['uStone', [1, 1, 1]], ['uMoss', [1, 1, 1]], ['uBark', [1, 1, 1]], ['uWat', [0.002, 0.040, 0.044]], ['uKey', [1, 1, 1]], ['uFill', [1, 1, 1]], ['uSheen', [1, 1, 1]]]) U[k] = { value: new V3(...(L[k] || d)) };
    { const w = meta.shw, h = A.sh.n / w, d = new Uint8Array(A.sh.a.buffer.slice(A.sh.a.byteOffset, A.sh.a.byteOffset + A.sh.a.byteLength)), x = new THREE.DataTexture(d, w, h); x.magFilter = x.minFilter = THREE.LinearFilter; x.needsUpdate = true; U.tH = { value: x }; }
    const S = this.scene = new THREE.Scene(), G = this.G = new THREE.Group(); S.add(G); const wave = waveTexture(); this.mats = []; if (t.glow) { U.tL = { value: t.glow }; U.uGl = { value: L.glow }; }
    const put = (g, m, o, name) => { if (t.glow) m.defines = { ...m.defines, GLOW: 1 }; const e = new THREE.Mesh(g, m); e.renderOrder = o; e.name = name; e.frustumCulled = false; G.add(e); if (!this.mats.includes(m)) this.mats.push(m); return e; };
    const reg = (i) => { const [x0, x1, z0, z1] = meta.piece[i]; return new V4(x0, z0, 1 / (x1 - x0), 1 / (z1 - z0)); };
    // the land beside the way, each corner with the piece of the picture it falls on
    { const s = meta.scale / 32767, a = A.pos.a, N = A.pos.n, P = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) P[i] = a[i] * s; const pa = new THREE.BufferAttribute(P, 3), I = A.idx.a, part = [[], [], []]; for (let i = 0; i < I.length; i += 3) { let m = 0; for (let k = 0; k < 3; k++) { const j = I[i + k] * 3; m += P[j] + (S5 * P[j + 1]) / T48; } m /= 3; part[m < -20.5 ? 0 : m > 20.5 ? 2 : 1].push(I[i], I[i + 1], I[i + 2]); }
      part.forEach((ix, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setIndex(ix); put(g, landMaterial(U, { g: t.g[i], m: t.m }, reg(i)), 0.5, 'land' + i); }); }
    [[-62, -20.5], [-20.5, 20.5], [20.5, 62]].forEach(([a, b], i) => { const g = new THREE.PlaneGeometry(b - a, 62).rotateX(-Math.PI / 2).translate((a + b) / 2, 0, 0); const e = put(g, floorMaterial(U, { g: t.g[i], m: t.m, b: t.b, w: wave }, reg(i), q), 2, 'ground' + i); e.receiveShadow = true; });
    this.rocks(U, t, A, meta, q, put);
    { const g = new THREE.BufferGeometry(), n = A.wp.n, P = new Float32Array(n * 3), T = new Float32Array(n * 2); for (let i = 0; i < n * 3; i++) P[i] = A.wp.a[i] / 400; for (let i = 0; i < n * 2; i++) T[i] = A.wu.a[i] / 1024; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); const Q = new THREE.InterleavedBuffer(A.wn.a, 4); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(Q, 3, 0, true)); g.setIndex(new THREE.BufferAttribute(A.wi.a, 1)); put(g, woodMaterial(U, t), 0, 'wood'); }
    this.cards(U, t, A, meta, q, aa, put); this.air(U, A, meta, q, put);
    const d = this.sun = new THREE.DirectionalLight(new THREE.Color(...L.sun), L.sunK * Math.PI * 0.92); d.castShadow = q.shadow > 0;
    if (q.shadow) { d.shadow.mapSize.set(q.shadow, q.shadow); const c = d.shadow.camera; c.left = -21; c.right = 21; c.top = 17; c.bottom = -17; c.near = 1; c.far = 70; d.shadow.bias = -0.0006; d.shadow.normalBias = 0.025; d.shadow.radius = 2; }
    S.add(d, d.target); S.background = new THREE.Color(0.004, 0.010, 0.010); S.environmentIntensity = L.env; this.face(false);
  }
  // The stones and the great old things, kind by kind; only those near the eye are handed on, nearest first.
  rocks(U, t, A, meta, q, put) {
    this.stones = []; const lot = (m, p, u, ix, rm, list, div, name) => {
      const n = p.n, P = new Float32Array(n * 3), T = new Float32Array(n * 2); for (let i = 0; i < n * 3; i++) P[i] = p.a[i] / div; for (let i = 0; i < n * 2; i++) T[i] = u.a[i] / 65535; const W = rm.w || 10, D = rm.a;
      for (const [v0, vn, i0, ni, m0, mn] of list) {
        if (!mn) continue; const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P.subarray(v0 * 3, (v0 + vn) * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(T.subarray(v0 * 2, (v0 + vn) * 2), 2)); g.setIndex(new THREE.BufferAttribute(ix.a.slice(i0, i0 + ni), 1));
        const b = new THREE.InstancedInterleavedBuffer(new Float32Array(mn * 10), 10); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('iR', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.setAttribute('iH', new THREE.InterleavedBufferAttribute(b, 2, 8));
        const L = []; for (let i = 0; i < mn; i++) L.push(D.subarray((m0 + i) * W, (m0 + i + 1) * W)); L.sort((a, c) => a[0] - a[2] - c[0] + c[2]); this.stones.push({ L, b, g, e: put(g, m, 0, name) });
      }
    };
    { // the roundest of them, cut loose: what gets rolled and thrown here is a stone of this very place
      const k = meta.stone[6]; if (k) { const [v0, vn, i0, ni] = k, g = new THREE.BufferGeometry(), P = new Float32Array(vn * 3), T = new Float32Array(vn * 2); for (let i = 0; i < vn * 3; i++) P[i] = A.rp.a[v0 * 3 + i] / 4000; for (let i = 0; i < vn * 2; i++) T[i] = A.ru.a[v0 * 2 + i] / 65535;
        g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setAttribute('team', new THREE.BufferAttribute(new Float32Array(vn), 1)); g.setIndex(new THREE.BufferAttribute(A.ri.a.slice(i0, i0 + ni), 1)); g.center(); for (let i = 0; i < vn; i++) { const j = i * 3, l = Math.hypot(P[j], P[j + 1], P[j + 2]) || 1, k = 0.4 + 0.6 * 1.62 / l; P[j] *= k; P[j + 1] *= k; P[j + 2] *= k; } g.computeVertexNormals();
        // corners that share a spot share a slope, so no seam shows where the picture is cut
        { const N = g.attributes.normal, m = new Map(); for (let i = 0; i < vn; i++) { const q = `${P[i * 3].toFixed(2)},${P[i * 3 + 1].toFixed(2)},${P[i * 3 + 2].toFixed(2)}`, e = m.get(q) || m.set(q, [0, 0, 0, []]).get(q); e[0] += N.getX(i); e[1] += N.getY(i); e[2] += N.getZ(i); e[3].push(i); } for (const [x, y, z, l] of m.values()) { const k = 1 / (Math.hypot(x, y, z) || 1); for (const i of l) N.setXYZ(i, x * k, y * k, z * k); } }
        g.scale(0.58, 0.58, 0.58); const r = new THREE.DataTexture(new Uint8Array([0, 225, 0, 255]), 1, 1); r.needsUpdate = true; this.loose = { g, t: { c: t.rc, r } }; } }
    lot(rockMaterial(U, t, q), A.rp, A.ru, A.ri, A.rm, meta.stone, 4000, 'stone'); if (A.gp) { lot(greatMaterial(U, t, q), A.gp, A.gu, A.gi, A.gm, meta.great, 3000, 'great'); this.falls(U, t, A, meta, put); }
  }
  // Every fall is the same sheet of water, set over its own stone, with foam and spray where it lands.
  falls(U, t, A, meta, put) {
    const [, , , , m0, mn] = meta.great[5], W = A.gm.w || 10, L = []; for (let i = 0; i < mn; i++) { const r = A.gm.a.subarray((m0 + i) * W, (m0 + i + 1) * W); if (r[4] > 0.5) L.push([r[0], r[1], r[2], r[4], r[3], r[8]]); }   // the two small ones stand dry: mossy springs
    const V = Object.assign({ tB: { value: t.b }, uFoot: { value: new V2(...meta.foot) } }, U), inst = (g, list) => { const a = new Float32Array(list.length * 4), y = new Float32Array(list.length * 2); list.forEach((r, i) => { a.set([r[0], r[1], r[2], r[3]], i * 4); y.set([r[4], r[5]], i * 2); }); g.setAttribute('iP', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iY', new THREE.InstancedBufferAttribute(y, 2)); g.instanceCount = list.length; return g; };
    { const g = new THREE.InstancedBufferGeometry(), n = A.fp.n, P = new Float32Array(n * 3), T = new Float32Array(n * 2), K = new Float32Array(n * 2); for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) P[i * 3 + c] = A.fp.a[i * 3 + c] / 3000; T.set([A.fu.a[i * 4], A.fu.a[i * 4 + 1]], i * 2); K.set([A.fu.a[i * 4 + 2], A.fu.a[i * 4 + 3]], i * 2); }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setAttribute('k', new THREE.BufferAttribute(K, 2)); g.setIndex(new THREE.BufferAttribute(A.fi.a, 1)); put(inst(g, L), fallMaterial(V, 0), 7, 'fall'); }
    const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
    put(inst(quad(), L), fallMaterial(V, 1), 6, 'foam'); const S = [], B = [], h = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }; L.forEach((r, j) => { for (let i = 0; i < 7; i++) { S.push(r); B.push(h(j * 7 + i, 1), h(j * 7 + i, 2) * 2 - 1, h(j * 7 + i, 3) * 2 - 1); } });
    const g = inst(quad(), S); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(B), 3)); put(g, fallMaterial(V, 2), 9, 'spray');
  }
  cull(x, z) {
    const s = this.back ? -1 : 1; x *= s; z *= s; if (this.cx !== undefined && this.cs === s && Math.abs(x - this.cx) + Math.abs(z - this.cz) < 1.5) return; this.cx = x; this.cz = z; this.cs = s; const R = this.reach || 27;
    // along the look there is more to see behind than before
    for (const o of this.stones) { let k = 0; const a = o.b.array, N = o.L.length; for (let i = 0; i < N; i++) { const q = o.L[s > 0 ? i : N - 1 - i], dx = q[0] - x, dz = q[2] - z, u = (dx + dz) * S5, w = (dx - dz) * S5 * s; if (Math.abs(u) > R || w < -12 || w > R) continue; a.set(q, k * 10); k++; } o.g.instanceCount = k; o.e.visible = k > 0; o.b.needsUpdate = true; }
  }
  cards(U, t, A, meta, q, aa, put) {
    const n = A.cp.n, p = A.cp.a, k = A.ck.a, v = A.cv.a, sp = q.tile ? meta.spm : meta.sp, iP = new Float32Array(n * 4), iT = new Float32Array(n * 4), iB = new Float32Array(n * 4), iK = new Float32Array(n * 3), iV = new Uint8Array(v);
    for (let i = 0; i < n; i++) { const j = k[i * 4], u = sp[j], m = meta.sp[j]; for (let c = 0; c < 3; c++) iP[i * 4 + c] = p[i * 4 + c] / 400; iP[i * 4 + 3] = p[i * 4 + 3] / 8000; for (let c = 0; c < 4; c++) { iT[i * 4 + c] = u[c]; iB[i * 4 + c] = m[4 + c]; } iK[i * 3] = m[8] + (m[9] ? 0.25 : 0); iK[i * 3 + 1] = k[i * 4 + 1] + Math.min(0.98, k[i * 4 + 2] / 255 / 1.02); iK[i * 3 + 2] = k[i * 4 + 3] / 255; }
    const seg = 4, P = [], I = []; for (let j = 0; j <= seg; j++) for (let i = 0; i < 2; i++) P.push(i, j / seg, 0); for (let j = 0; j < seg; j++) { const a = j * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.InstancedBufferGeometry(); g.instanceCount = n; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('iP', new THREE.InstancedBufferAttribute(iP, 4)); g.setAttribute('iT', new THREE.InstancedBufferAttribute(iT, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(iB, 4)); g.setAttribute('iK', new THREE.InstancedBufferAttribute(iK, 3)); g.setAttribute('iV', new THREE.InstancedBufferAttribute(iV, 4, true));
    put(g, cardMaterial(U, t, q, aa), 1, 'cards');
  }
  air(U, A, meta, q, put) {
    let s = 77; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
    const quad = (rows, dy) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = rows.length; g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(0, 4))), 4)); if (dy) g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(4, 7))), 3)); return g; };
    const mist = [], rays = [];
    if (meta.glow) {   // a soft bloom round every plant that shines
      const H = [], C = [], p = A.cp.a, k = A.ck.a, n = A.cp.n; for (let i = 0; i < n; i++) { const g = meta.glow[k[i * 4]]; if (!g) continue; const s = p[i * 4 + 3] / 8000, w = g[6] * (this.look.halo ?? 0.3) * (0.75 + 0.5 * rnd()) / Math.max(1, s * 0.9); H.push([p[i * 4] / 400, p[i * 4 + 1] / 400, p[i * 4 + 2] / 400, (0.35 + g[5] * 1.9) * s, g[3] * s, g[4] * s, rnd()]); C.push(g[0] * w, g[1] * w, g[2] * w); }
      const g = quad(H, 1); g.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(C), 3)); put(g, airMaterial(U, 'halo'), 13, 'halo'); this.halos = H.length;
    }
    for (const [x, z, y, r, a] of meta.mist || []) mist.push([x, y, z, r, 0.55, rnd() * 6, a]);
    for (const [x, z, w, h, a] of meta.rays || []) rays.push([x, 0, z, w, h, rnd() * 6, a]);
    if (mist.length) put(quad(mist, 1), airMaterial(U, 'mist'), 8, 'mist'); if (rays.length) put(quad(rays, 1), airMaterial(U, 'ray'), 14, 'rays');
    const N = Math.round((q.high ? 150 : 70) * (this.look.mote?.[3] ?? 1)), L = []; for (let i = 0; i < N; i++) L.push([rnd(), rnd(), rnd(), rnd()]); this.life = new Life(this, U, this.px, q); this.scene.add(this.life.scene); const m = moteMaterial(U, this.look); this.mote = m; const e = put(quad(L, 0), m, 15, 'motes'); this.G.remove(e); this.scene.add(e);
  }
  // Each side sees its own seat in the lower left: for the second the whole place is turned half round, which it is built to bear.
  face(back) {
    if (this.back === back) return; this.back = back; this.life?.turn(back ? -1 : 1); const { R, U, look: L, scene: S } = this, s = back ? -1 : 1; this.G.rotation.y = back ? Math.PI : 0; this.G.updateMatrixWorld(true); U.uSun.value.set(this.sun0.x * s, this.sun0.y, this.sun0.z * s); U.uTurn.value = s;
    const sk = skyScene(L, U.uSun.value), cr = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(0.1, 100, cr), tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; cc.update(R, sk); U.uEnv.value?.dispose?.(); U.uEnv.value = cr.texture;
    const pm = new THREE.PMREMGenerator(R); S.environment?.dispose?.(); S.environment = pm.fromScene(sk, 0.02).texture; pm.dispose(); R.toneMapping = tm;
  }
  aim(x, z) {
    this.cull(x, z);
    const d = this.sun, s = this.U.uSun.value, tx = 42 / (this.q.shadow || 1024), r = new V3(0, 1, 0).cross(s).normalize(), u = s.clone().cross(r), c = new V3(x, 0, z), a = Math.round(c.dot(r) / tx) * tx, b = Math.round(c.dot(u) / tx) * tx, e = c.dot(s);
    c.copy(r).multiplyScalar(a).addScaledVector(u, b).addScaledVector(s, e); d.target.position.copy(c); d.position.copy(c).addScaledVector(s, 34); this.mote.uniforms.uC.value.set(x, 0, z); this.R.getDrawingBufferSize(this.U.uRes.value);
  }
}
