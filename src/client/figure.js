// Reads the workshop's figures (tools/art) and dresses them: one mesh, one skeleton, one material each.
import * as THREE from 'three';

const TYPES = { int8: Int8Array, uint8: Uint8Array, int16: Int16Array, uint16: Uint16Array, uint32: Uint32Array, float32: Float32Array };

export function parse(buf) {
  const n = new DataView(buf).getUint32(0, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  const at = 4 + n, A = {};
  for (const [k, [t, w, o, c]] of Object.entries(meta.arrays)) A[k] = { a: new TYPES[t](buf, at + o, c * w), w, n: c };
  return { meta, A };
}

export function geometry({ meta, A }) {
  const g = new THREE.BufferGeometry();
  const n = A.pos.n, p = A.pos.a, s = meta.scale / 32767;
  const pos = new Float32Array(n * 3), team = new Uint8Array(n);
  let any = 0;
  for (let i = 0; i < n; i++) {
    pos[i * 3] = p[i * 4] * s; pos[i * 3 + 1] = p[i * 4 + 1] * s; pos[i * 3 + 2] = p[i * 4 + 2] * s;
    team[i] = p[i * 4 + 3] >> 7; any |= team[i];
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(A.nor.a, 4), 3, 0, true));
  g.setAttribute('uv', new THREE.BufferAttribute(A.uv.a, 2, true));
  g.setAttribute('team', new THREE.BufferAttribute(team, 1, true));
  if (A.uv2) g.setAttribute('uv1', new THREE.BufferAttribute(A.uv2.a, 2, true));
  if (A.ex) g.setAttribute('ex', new THREE.BufferAttribute(A.ex.a, 4, true)); // people: how shut in, skin, hair, cloth
  if (A.ji) {
    g.setAttribute('skinIndex', new THREE.BufferAttribute(A.ji.a, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(A.jw.a, 4, true));
  }
  g.setIndex(new THREE.BufferAttribute(A.idx.a, 1));
  g.boundingBox = new THREE.Box3(new THREE.Vector3(...meta.lo), new THREE.Vector3(...meta.hi));
  g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
  g.boundingSphere.radius *= 1.6;
  g.userData.team = any > 0;
  return g;
}

// Shared by everything that lives: the side's colour, a cool rim so shapes read from above, a flash when struck,
// ghosting, and burning away on death.
export function figureMaterial(tex, o = {}) {
  const m = new THREE.MeshStandardMaterial({
    map: tex.c, normalMap: tex.n || null, roughnessMap: tex.r, metalnessMap: tex.r, roughness: 1, metalness: 1,
    envMapIntensity: o.env ?? 1,
  });
  if (o.human) { m.alphaTest = 0.5; m.side = THREE.DoubleSide; } else m.normalScale.set(1, -1);
  const u = m.userData.u = {
    uTeam: { value: new THREE.Color(o.team || '#ffffff') }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) },
    uRim: { value: new THREE.Vector4(0.55, 0.72, 1.0, o.rim ?? 0.38) }, uGone: { value: 0 }, uGlow: { value: o.glow ?? 2.2 }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) }, uLeaf: { value: new THREE.Vector4(...(o.leaf || [1, 1, 1, 0])) }, uHewn: { value: new THREE.Vector3(...(o.hewn || [1, 1, 1])) },
    uVis: { value: 1 }, uAmb: { value: new THREE.Vector3(1, 1, 1) }, uCut: { value: 99 }, uFade: { value: 1 }, uCarve: { value: o.carve ?? 0 },
  };
  const W = o.U; if (W) { u.uLP = W.uLP; u.uLC = W.uLC; } else { u.uLP = { value: [0, 0, 0, 0].map(() => new THREE.Vector4(0, -99, 0, 1)) }; u.uLC = { value: [0, 0, 0, 0].map(() => new THREE.Vector3()) }; }
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float team; varying float vTeam; varying vec3 vObj, vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTeam = team; vObj = position;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vTeam; varying vec3 vObj, vWp;
      uniform vec3 uTeam, uAmb, uHewn; uniform vec4 uFlash, uRim, uTint, uLeaf; uniform float uGone, uGlow, uVis, uCut, uFade, uCarve; uniform vec4 uLP[4]; uniform vec3 uLC[4];
      float hash3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noi3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
        return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float gEdge, gGem;`)
      .replace('#include <map_fragment>', `
        gEdge = 0.;
        if (uFade < .995) { vec2 fc = floor(gl_FragCoord.xy); float bn = fract(52.9829189 * fract(dot(fc, vec2(.06711056, .00583715)))); if (bn >= uFade) discard; }
        if (uCut < 90.) { float ct = uCut + (noi3(vObj * 2.6) - .5) * 1.1 + (noi3(vObj * 9.) - .5) * .25; if (vObj.y > ct) discard; gEdge = -smoothstep(.22, .0, ct - vObj.y) * .5; }
        if (uGone > 0.) { float q = noi3(vObj * 9.) * .7 + noi3(vObj * 23.) * .3; float k = q - uGone * 1.12 + .06; if (k < 0.) discard; gEdge = smoothstep(.09, .0, k); }
        #include <map_fragment>
        float lumT = dot(diffuseColor.rgb, vec3(.3, .59, .11));
        if (uCarve > .5) { float gr = smoothstep(.012, .075, diffuseColor.g - max(diffuseColor.r, diffuseColor.b)); diffuseColor.rgb = mix(diffuseColor.rgb * mix(uHewn, vec3(1.), gr), uLeaf.rgb * (lumT * 1.5 + .01), gr * uLeaf.a); }   // each wood grows its own leaves over the same stones
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (lumT * 1.9 + .02), vTeam);
        diffuseColor.rgb = mix(diffuseColor.rgb, uTint.rgb * (lumT * .8 + .25), uTint.a);`)
      .replace('#include <emissivemap_fragment>', `
        float glowM = texture2D(roughnessMap, vRoughnessMapUv).r; glowM = mix(glowM, max(0., glowM - .10) * 1.2, uCarve * (1. - vTeam));
        gGem = smoothstep(.5, .9, vTeam) * smoothstep(.10, .24, glowM);
        totalEmissiveRadiance += mix(texture2D(map, vMapUv).rgb, uTeam, max(vTeam, uCarve)) * glowM * uGlow * (1. - gGem);`)
      .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uVis;').replace('getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity,', (x) => (o.human ? 'getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity * (1. - .6 * vEx.y * smoothstep(1.55, 1.60, vObj.y)),' : x)))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= uAmb; reflectedLight.indirectSpecular *= .35 + .65 * uAmb;
        vec3 lsum = vec3(0.); for (int i = 0; i < 4; i++) { vec3 d = uLP[i].xyz - vWp; float l2 = dot(d, d), r = uLP[i].w, q = saturate(1. - l2 / (r * r)); if (q > 0.) { vec3 l = (viewMatrix * vec4(d * inversesqrt(l2 + .01), 0.)).xyz; lsum += uLC[i] * q * q * (.2 + .8 * saturate(dot(normal, l))); } } lsum /= 1. + max(lsum.r, max(lsum.g, lsum.b)) * .42; reflectedLight.directDiffuse += lsum * material.diffuseColor;`)
      .replace('#include <opaque_fragment>', `
        // cut stones with a light shut up inside: each face its own shade, a deep body, bright threads that shift as you pass, a glint
        if (gGem > .01) { vec3 v = normalize(cameraPosition - vWp), n = normalize(cross(dFdx(vWp), dFdy(vWp))); n *= dot(n, v) < 0. ? -1. : 1.; vec3 r = refract(-v, n, .66); float nv = saturate(dot(n, v));
          float d1 = noi3(vObj * 2.3 + r * 1.3), d2 = noi3(vObj * 5.6 + r * 3.1 + 4.), th = pow(1. - abs(noi3(vObj * 3.4 + r * 2.2 + 9.) * 2. - 1.), 7.); float li = .52 + .62 * saturate(dot(n, vec3(-.55, .76, -.33))) + .18 * nv;
          float tl = max(uTeam.r, max(uTeam.g, uTeam.b)); vec3 t = uTeam / max(tl, .01); vec3 deep = t * t * t * .16, hot = mix(t, vec3(1.), .72); float k = uGlow * .45;
          vec3 c = mix(deep, t * .86, smoothstep(.22, .74, d1 * .75 + nv * .30)) * li; c += t * smoothstep(.55, .95, d2) * .55 * k; c += hot * (th * .62 + pow(nv, 5.) * smoothstep(.45, .8, d1) * .55) * k; c += mix(vec3(.55, .80, .85), t, .4) * pow(1. - nv, 2.6) * .62;
          vec3 h = reflect(-v, n); c += vec3(1., .96, .86) * (pow(saturate(dot(h, vec3(-.55, .76, -.33))), 22.) * 1.15 + pow(saturate(dot(h, vec3(.50, .80, .33))), 60.) * .5); outgoingLight = mix(outgoingLight, c, gGem); }
        { float f = pow(1. - saturate(dot(normal, geometryViewDir)), 3.2) * (1. - gGem);
          vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
          float k = f * (.35 + .65 * saturate(dot(normal, up) * .6 + .5));
          outgoingLight += uRim.rgb * k * uRim.a;
          outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a * (.2 + .7 * f));
          outgoingLight = gEdge < 0. ? outgoingLight * (1. + gEdge) : outgoingLight + vec3(3.2, 1.25, .3) * gEdge; }
        ${o.human ? '{ float mx = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), li = 1.15 + .35 * step(.05, dot(totalEmissiveRadiance, vec3(1.))); if (mx > li) outgoingLight *= (li + (mx - li) * .12) / mx; }' : ''}
        #include <opaque_fragment>`);
    if (o.toon > 1) drawn(s); else if (o.toon) toon(s); else if (o.human) human(s, o.fine);
  };
  m.customProgramCacheKey = () => (o.toon ? (o.toon > 1 ? 'drawn15' : 'toon7') : o.human ? 'fig17m' + (o.fine ? 'f' : '') : 'fig8');
  return m;
}

// Real people: skin that lets light sink in and come back red, hair that shines in two bands along the strands,
// cloth with a soft bloom at its edges, and folds that stay dark inside.
const CEN = n => THREE.ShaderChunk[n].replace(/varying/g, 'centroid varying'); // thin locks and cloth edges: never read past the edge of a triangle
function human(s, fine) {
  for (const k of ['vertexShader', 'fragmentShader']) { const e = k[0] === 'v' ? 'vertex' : 'fragment'; for (const n of ['uv_pars_', 'normal_pars_']) s[k] = s[k].replace(`#include <${n}${e}>`, () => CEN(n + e)); }
  s.vertexShader = s.vertexShader.replace('attribute float team;', 'attribute float team; attribute vec4 ex; centroid varying vec4 vEx; centroid varying vec3 vDome; varying float vLin;').replace('vTeam = team;', 'vLin = step(.25, team) * step(team, .75); vTeam = team * (1. - vLin); vEx = ex;') // vLin: cloth with a lining, each side shows its own face only

    .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n#ifdef USE_SKINNING\n vDome = normalMatrix * (skinMatrix * vec4(normalize(position - vec3(0., 1.60, -.01)), 0.)).xyz;\n#else\n vDome = normalMatrix * normal;\n#endif');
  s.fragmentShader = s.fragmentShader.replace('float gEdge, gGem;', 'float gEdge, gGem, gFar, gAo; centroid varying vec4 vEx; centroid varying vec3 vDome; varying float vLin;').replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
    vec3 gStr, gFlat; float gShift, gPore;
    void RE_Direct_Human(const in IncidentLight L, const in vec3 P, const in vec3 N, const in vec3 V, const in vec3 CN, const in PhysicalMaterial M, inout ReflectedLight R) {
      float sk = vEx.y, hr = smoothstep(.2, .6, vEx.z), nl = dot(N, L.direction), nv = saturate(dot(N, V)); vec3 H = normalize(L.direction + V); float nh = saturate(dot(N, H)), vh = saturate(dot(V, H));
      vec3 w = mix(vec3(.10 * vEx.w), vec3(.42, .17, .10), sk); float nd = mix(nl, dot(gFlat, L.direction), .45 * sk);
      vec3 soft = clamp((nd + w) / ((1. + w) * (1. + w)), 0., 1.); soft = mix(soft, vec3(saturate(nl * .55 + .38) * .92), hr);
      vec3 li = L.color * mix(1., mix(.22, 1., smoothstep(-.35, .15, dot(L.direction, V))), sk); R.directDiffuse += soft * li * BRDF_Lambert(M.diffuseContribution) * mix(1., gAo, .45) * smoothstep(.0, .22, gAo);
      vec3 irr = saturate(nl) * li;
      if (hr < .99) { vec3 sp = BRDF_GGX(L.direction, V, N, M); if (sk > .01) { float a = M.roughness; float d1 = D_GGX(max(.2, a * .9) * max(.2, a * .9), nh), d2 = D_GGX(a * a * 2.2, nh); float f = .028 + .972 * pow(1. - vh, 5.); sp = mix(sp, vec3((d1 * .45 + d2 * .55) * f * .25 / max(.18, mix(nv, 1., .3))), sk); } R.directSpecular += irr * sp * mix(1., gAo, .6) * (1. - hr); }
      if (vEx.w > .01) R.directDiffuse += irr * M.diffuseContribution * pow(1. - nv, 3.) * .55 * vEx.w;
      if (hr > .01) { vec3 t1 = normalize(gStr + N * (gShift * 1.15 - .12)), t2 = normalize(gStr + N * (gShift * 1.35 + .16)); float a1 = dot(t1, H), a2 = dot(t2, H); float s1 = pow(max(0., 1. - a1 * a1), 90.), s2 = pow(max(0., 1. - a2 * a2), 16.); float g = (1. - .6 * gFar) * smoothstep(-.35, .55, nl) * smoothstep(.02, .42, abs(dot(gFlat, V))) * hr * gAo * (gl_FrontFacing ? 1. : mix(.12, 1., gFar));
        vec3 hs = li * g * (vec3(.046, .052, .062) * s1 + (M.diffuseContribution * .9 + .008) * s2 * .36); R.directSpecular += hs / (1. + 24. * max(hs.r, max(hs.g, hs.b))); }
    }
    #undef RE_Direct
    #define RE_Direct RE_Direct_Human`)
    .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n gFlat = normal;')
    .replace('outgoingLight += uRim.rgb * k * uRim.a;', 'outgoingLight += uRim.rgb * k * uRim.a * (1. - .55 * vEx.y) * (1. - .42 * smoothstep(.75, 1., vEx.w));')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n gStr = normalize(tbn[0]); gFlat = normalize(mix(gFlat, normalize(vDome), gFar * .9)); normal = normalize(mix(normal, gFlat, gFar * .92));')
    // from the play camera a lock of hair is a pixel or two: fill it in and calm its shine, or it sparkles
    .replace('#include <map_fragment>', 'if (vLin > .5 && !gl_FrontFacing) discard;\n#include <map_fragment>\n { float px = min(length(dFdx(vWp)), length(dFdy(vWp))); float fr = smoothstep(.0035, .0075, px); gFar = fr * smoothstep(.2, .6, vEx.z); gAo = mix(vEx.x, .82, gFar); diffuseColor.rgb *= mix(vec3(1.), vec3(1.20, 1.02, .90), vEx.y * fr); { float l = dot(diffuseColor.rgb, vec3(.3, .6, .1)); vec3 up = max(vec3(0.), mix(vec3(l), diffuseColor.rgb, mix(.62, 1.36, smoothstep(.012, .075, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b)))))) * pow(max(l, .006), -.36) * .86 * mix(.62, 1., smoothstep(.25, .85, vEx.x)) + vec3(.004, .008, .018); diffuseColor.rgb = mix(diffuseColor.rgb, up, fr * (1. - vEx.y)); } vec4 sf = texture2D(map, vMapUv, 2.); diffuseColor.rgb = mix(diffuseColor.rgb, sf.rgb * 1.15, gFar); diffuseColor.a = mix(diffuseColor.a, smoothstep(.04, .5, sf.a), gFar); }')
    .replace('float lumT = dot(diffuseColor.rgb, vec3(.3, .59, .11));', 'float lumT = dot(diffuseColor.rgb, vec3(.3, .59, .11)); gShift = lumT * 5. - .5;')
    .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n { float q = 1. - .78 * vEx.w * (1. - metalnessFactor); material.specularColor *= q; material.specularColorBlended *= q; material.specularF90 *= q * .38; }')
    .replace('pow(1. - saturate(dot(normal, geometryViewDir)), 3.2) * (1. - gGem)', 'pow(1. - min(1., abs(dot(normalize(mix(normal, gFlat, .8)), geometryViewDir))), 4.4) * (1. - .7 * smoothstep(.2, .6, vEx.z)) * (.4 + .6 * gAo)')
    .replace('reflectedLight.indirectDiffuse *= uAmb;', 'reflectedLight.indirectDiffuse *= 1.28 * gAo * mix(vec3(1.), vec3(1.08, .99, .95), vEx.y); reflectedLight.indirectSpecular *= (.25 + .75 * gAo) * (1. - .72 * smoothstep(.2, .6, vEx.z)) * (1. - .7 * gFar); reflectedLight.indirectDiffuse *= uAmb;');
  if (fine) weave(s);
}

// Drawn people, the way animation colours them: one lit tone and one warm shade with a clean edge between, a ring of
// shine around the hair, a rim of sky, and an ink line outside.
function toon(s) {
  for (const k of ['vertexShader', 'fragmentShader']) { const e = k[0] === 'v' ? 'vertex' : 'fragment'; for (const n of ['uv_pars_', 'normal_pars_']) s[k] = s[k].replace(`#include <${n}${e}>`, () => CEN(n + e)); }
  s.vertexShader = s.vertexShader.replace('attribute float team;', 'attribute float team; attribute vec4 ex; centroid varying vec4 vEx; centroid varying vec3 vDome;').replace('vTeam = team;', 'vTeam = team; vEx = ex;')
    .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n#ifdef USE_SKINNING\n vDome = normalMatrix * (skinMatrix * vec4(normalize((position - vec3(0., 1.70, -.02)) * vec3(1., .75, 1.)), 0.)).xyz;\n#else\n vDome = normalMatrix * normal;\n#endif');
  s.fragmentShader = s.fragmentShader.replace('float gEdge, gGem;', 'float gEdge, gGem; centroid varying vec4 vEx; centroid varying vec3 vDome;').replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
    float gHead;
    void RE_Direct_Toon(const in IncidentLight L, const in vec3 P, const in vec3 N, const in vec3 V, const in vec3 CN, const in PhysicalMaterial M, inout ReflectedLight R) {
      float eye = step(vEx.x, .6), nl = dot(normalize(mix(N, normalize(vDome), gHead)), L.direction), w = max(.035, fwidth(nl) * 1.2), t = max(smoothstep(-w, w, nl + .06), eye);
      vec3 sh = vEx.y > .5 ? vec3(.80, .47, .47) : vEx.z > .5 ? vec3(.50, .42, .54) : vec3(.44, .47, .66);
      vec3 lc = L.color; lc *= min(1., 2.05 / max(lc.r, max(lc.g, lc.b))); R.directDiffuse += lc * RECIPROCAL_PI * M.diffuseContribution * mix(sh, vec3(1.), t);
      if (vEx.z > .5) { vec3 o = normalize((vObj - vec3(0., 1.70, -.02)) * vec3(1., 1.05, 1.)); float q = atan(o.x, o.z), z = .022 * (.5 + .5 * sin(q * 17.)) + .012 * (.5 + .5 * sin(q * 41. + 1.)), a = o.y - .60 + z, k = smoothstep(.0, .022, a) * (1. - smoothstep(.040, .075, a + z * 1.2)) * smoothstep(.15, .55, dot(normalize(vDome), V)) * smoothstep(1.56, 1.62, vObj.y); R.directSpecular += lc * (M.diffuseContribution * .42 + .014) * k; }
    }
    #undef RE_Direct
    #define RE_Direct RE_Direct_Toon`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n gHead = smoothstep(1.52, 1.58, vObj.y) * vEx.y * .55; diffuseColor.rgb *= mix(vec3(1.), vec3(1., .90, .85), vEx.y);')
    .replace('reflectedLight.indirectSpecular *= .35 + .65 * uAmb;', 'reflectedLight.indirectSpecular *= .04; reflectedLight.indirectDiffuse *= .42;')
    .replace('pow(1. - saturate(dot(normal, geometryViewDir)), 3.2) * (1. - gGem)', 'smoothstep(.62, .70, 1. - abs(dot(normal, geometryViewDir))) * step(.6, vEx.x) * .30');
}
// Painted people, the way the big arena games light them: a soft two-tone turn from light to a warm shade, colour in the
// shadows, satin on cloth, a long shine down the hair, gold that mirrors a sky of its own, and a bright rim from behind.
// ex: how open the spot is, then what it is made of (1 0 0 skin, 0 1 0 hair, 0 0 1 cloth, 1 1 0 eyes, 1 1 1 lashes, 0 0 0 hard things).
function drawn(s) {
  for (const k of ['vertexShader', 'fragmentShader']) { const e = k[0] === 'v' ? 'vertex' : 'fragment'; for (const n of ['uv_pars_', 'normal_pars_']) s[k] = s[k].replace(`#include <${n}${e}>`, () => CEN(n + e)); }
  s.vertexShader = s.vertexShader.replace('attribute float team;', 'attribute float team; attribute vec4 ex; centroid varying vec4 vEx;').replace('vTeam = team;', 'vTeam = team; vEx = ex;');
  s.fragmentShader = s.fragmentShader.replace('float gEdge, gGem;', 'float gEdge, gGem; centroid varying vec4 vEx;').replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
    vec3 gBase, gStr, gFlat; float gMet, gRuf, gSk, gHr, gCl, gEye, gFar;
    vec3 sky2(vec3 r) { vec3 up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz; float h = dot(r, up), x = r.x; vec3 c = mix(vec3(.16, .10, .07), vec3(.46, .36, .28), smoothstep(-.9, -.1, h)); c = mix(c, vec3(1.30, 1.22, 1.06), smoothstep(-.06, .20, h)); c = mix(c, vec3(.62, .74, .86), smoothstep(.30, .75, h)); c += vec3(1.5, 1.35, 1.05) * smoothstep(.10, .0, abs(h - .34 + x * .25)) * .8; return c; }
    void RE_Direct_Drawn(const in IncidentLight L, const in vec3 P, const in vec3 N, const in vec3 V, const in vec3 CN, const in PhysicalMaterial M, inout ReflectedLight R) {
      vec3 lc = L.color; float mx = max(lc.r, max(lc.g, lc.b)); lc *= min(1., 1.95 / max(mx, .001)); float nl = dot(N, L.direction), nv = saturate(dot(N, V)); vec3 H = normalize(L.direction + V); float nh = saturate(dot(N, H));
      float t = mix(smoothstep(-.16, .16, nl + .04), smoothstep(-.30, .42, nl), gSk); t = mix(t, .85, gEye); float ao = mix(vEx.x, 1., gEye);
      vec3 k = vec3(t) + vec3(.36, .055, .020) * gSk * (1. - gEye) * smoothstep(0., .35, t) * smoothstep(1., .5, t); k *= mix(.35, 1., smoothstep(.10, .80, ao)) * mix(1., .80, gSk * (1. - gEye));
      R.directDiffuse += lc * RECIPROCAL_PI * k * gBase * (1. - gMet * .92);
      float sp = 0.; vec3 sc = vec3(1.);
      if (gHr > .5 && gEye < .5) { vec3 T = normalize(gStr - N * dot(gStr, N)); float a = dot(T, H), sf = (dot(gBase, vec3(.3, .6, .1)) - .22) * .55; vec3 T1 = normalize(T + N * (sf * .5 - .06)), T2 = normalize(T + N * (sf * .7 + .14)); float a1 = dot(T1, H), a2 = dot(T2, H); float g = smoothstep(-.25, .5, nl) * (1. - .55 * gFar) * smoothstep(.15, .8, ao);
        vec3 hs = (vec3(1., .93, .88) * pow(max(0., 1. - a1 * a1), 90.) * .34 + (gBase * 1.7 + .04) * pow(max(0., 1. - a2 * a2), 14.) * .85) * g; R.directSpecular += lc * .95 * hs; }
      else if (gEye < .5) { float gl = 1. - gRuf; sp = pow(nh, mix(10., 90., gl)) * mix(.05, .55, gl * gl) * smoothstep(-.05, .3, nl) * (1. - gMet); R.directSpecular += lc * sp * mix(vec3(1.), gBase + .25, gCl * .6) * smoothstep(.2, .8, ao);
        R.directSpecular += lc * gSk * (vec3(1., .90, .84) * (pow(nh, 14.) * .010 + pow(nh, 70.) * .55 * gl * gl) + vec3(1., .46, .34) * pow(1. - nv, 2.4) * .075 * (.3 + .7 * t)) * smoothstep(-.1, .35, nl) * smoothstep(.2, .8, ao);
        R.directSpecular += lc * gCl * gBase * pow(1. - nv, 2.6) * .30 * (.35 + .65 * t) * ao; }
      if (gMet > .02) { vec3 r = reflect(-V, N), e = sky2(r); vec3 g = gBase * e * (.55 + .45 * t) * .95 + gBase * pow(nh, 60.) * 2.2 * smoothstep(0., .2, nl) + vec3(1., .92, .75) * pow(nh, 260.) * 1.2; R.directSpecular += lc * .42 * g * gMet * mix(.45, 1., smoothstep(.15, .8, ao)); }
    }
    #undef RE_Direct
    #define RE_Direct RE_Direct_Drawn`)
    .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n gFlat = normal;')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n gEye = step(.5, vEx.y) * step(.5, vEx.z); gSk = step(.5, vEx.y) * (1. - gEye); gHr = step(.5, vEx.z) * (1. - gEye); gCl = step(.75, vEx.w) * (1. - gEye) * (1. - gSk); gStr = normalize(tbn[1]); gBase = diffuseColor.rgb; { float px = min(length(dFdx(vWp)), length(dFdy(vWp))); gFar = smoothstep(.0035, .0075, px); float mb = max(max(gBase.r, max(gBase.g, gBase.b)), .006); gBase *= mix(1., pow(mb, -.27) * 1.02, gFar * (1. - gSk)); } normal = normalize(mix(normal, gFlat, gFar * .7));')
    .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n gMet = metalnessFactor; gRuf = roughnessFactor;')
    .replace('reflectedLight.indirectSpecular *= .35 + .65 * uAmb;', 'reflectedLight.indirectSpecular *= .10 * (1. - gEye); { vec3 sh = mix(vec3(.36, .385, .49), vec3(.55, .335, .315), gSk); sh = mix(sh, vec3(.40, .33, .42), gHr); sh = mix(sh, vec3(.40), gEye); vec3 oc = mix(mix(vec3(.40, .41, .50), vec3(.62, .34, .33), gSk), vec3(1.), smoothstep(.10, .85, vEx.x)); float up = .82 + .18 * dot(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz); { vec3 dd = reflectedLight.directDiffuse / max(gBase, vec3(.03)); float dm = max(dd.r, max(dd.g, dd.b)), kn = mix(.46, .36, gSk), kr = mix(.20, .17, gSk); if (dm > kn && gEye < .5) reflectedLight.directDiffuse *= (kn + kr * (1. - exp(-(dm - kn) / kr))) / dm; } reflectedLight.indirectDiffuse = gBase * sh * mix(oc * up, vec3(1.), gEye) * (1. - gMet * .8) * (1. + gFar * mix(.75, .22, gSk)); }')
    .replace('outgoingLight += uRim.rgb * k * uRim.a;', '{ vec3 rd = normalize((viewMatrix * vec4(-.35, .75, -.55, 0.)).xyz); float e = 1. - saturate(dot(normalize(mix(gFlat, normal, .4)), geometryViewDir)), q = smoothstep(.50, .86, e) * smoothstep(-.25, .55, dot(normal, rd) + .15) * smoothstep(.25, .8, vEx.x) * (1. - gEye); outgoingLight += mix(vec3(.62, .82, .92), gBase * 1.4 + vec3(.30, .28, .26), .42) * mix(vec3(1.), vec3(1.08, .86, .80), gSk) * q * mix(.62, .24, gSk) * mix(1., 1.25, gFar); }');
}
function inkLine(m) {
  const l = new THREE.MeshBasicMaterial({ map: m.map, side: THREE.BackSide }), u = m.userData.u; l.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uGone: u.uGone, uFade: u.uFade, uCut: u.uCut });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ex; varying float vOff;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>').replace('#include <project_vertex>', `
      vec3 ln = normal;
      #ifdef USE_SKINNING
        ln = (skinMatrix * vec4(normal, 0.)).xyz;
      #endif
      vOff = step(ex.x, .6); vec4 mvP = modelViewMatrix * vec4(transformed, 1.); vec3 vn = normalize(normalMatrix * ln); mvP.xyz += vn * clamp(-mvP.z * .00085, .0010, .012) * (1. - vOff); mvP.z -= .004 * vEx0();
      vec4 mvPosition = mvP; gl_Position = projectionMatrix * mvPosition;`).replace('mvP.z -= .004 * vEx0();', '');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOff; uniform float uGone, uFade, uCut;').replace('#include <map_fragment>', 'if (vOff > .5 || uGone > .02 || uFade < .9 || uCut < 90.) discard;\n#include <map_fragment>\n diffuseColor.rgb *= diffuseColor.rgb * .30 + .06;'); };
  l.customProgramCacheKey = () => 'ink2'; return l;
}

// Close up, a painted sheet runs out of dots. Straw, cloth and steel get their threads and scratches drawn here instead,
// each line as wide as a dot of the screen, and gone again before it could sparkle.
function weave(s) {
  s.fragmentShader = s.fragmentShader.replace('void main() {', `
    float ln(float x, float w) { float f = fwidth(x); return (1. - smoothstep(w - f, w + f, abs(fract(x) - .5))) * smoothstep(.75, .30, f); }
    void main() {`)
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      { float w = vEx.w, straw = step(abs(w - .3), .06), cl = smoothstep(.9, 1., w), me = step(w, .05) * step(vEx.z, .1) * step(vEx.y, .1); vec3 q = vObj - vec3(0., 1.752, .020);
        if (straw > .5) { vec3 n = vec3(0., .98769, -.15643), e = vec3(1., 0., 0.), f = cross(n, e); float x = dot(q, e), y = dot(q, f), r = length(vec2(x, y)), a = atan(y, x) / 6.2831853;
          float lv = floor(log2(max(r, .012) / .012)), nn = 28. * exp2(lv), id = floor(a * nn), u = fract(a * nn) - .5, fw = fwidth(a * nn); fw = min(fw, 1.); float on = smoothstep(.62, .22, fw);
          float h1 = fract(sin(id * 12.9898 + lv * 78.233) * 43758.5453), sh = 1. - 3.2 * u * u; float k = fract(r / .0098), hop = ln(r / .0098 + .5 + .06 * sin(a * nn * 3.1416), .10);
          float side = mod(id + floor(r / .0098), 2.); diffuseColor.rgb *= mix(1., (.74 + .36 * sh) * (.84 + .32 * h1) * (.90 + .16 * side), on); diffuseColor.rgb *= 1. - .42 * hop * on; roughnessFactor = mix(roughnessFactor, .52 + .3 * h1, .5 * on); }
        else if (cl > .01) { vec2 u = vMapUv * 760.; float a = ln(u.x + u.y, .30), b = ln((u.x - u.y) * .5, .16); diffuseColor.rgb *= 1. + cl * (.13 * a - .07 - .06 * b); }
        else if (me > .5) { vec2 u = vMapUv * vec2(60., 1400.); float a = noi3(vec3(u, 1.)) - .5, f = max(fwidth(u.y), fwidth(u.x)); roughnessFactor = clamp(roughnessFactor + .16 * a * smoothstep(1.2, .4, f), .12, 1.); diffuseColor.rgb *= 1. + .10 * a * smoothstep(1.2, .4, f); }
      }`);
}

export function skeleton(meta) {
  const bones = meta.bones.map(([n]) => { const b = new THREE.Bone(); b.name = n; return b; });
  meta.bones.forEach(([, p, x, y, z], i) => {
    if (p < 0) bones[i].position.set(x, y, z);
    else { const q = meta.bones[p]; bones[i].position.set(x - q[2], y - q[3], z - q[4]); bones[p].add(bones[i]); }
  });
  bones[0].updateMatrixWorld(true);
  return new THREE.Skeleton(bones);
}

export function figure(data, mat, geo) {
  const g = geo || geometry(data);
  const sk = skeleton(data.meta);
  const mesh = new THREE.SkinnedMesh(g, mat);
  mesh.add(sk.bones[0]);
  mesh.bind(sk, new THREE.Matrix4());
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  if (data.meta.toon === 1 && mat.userData.u) { const l = new THREE.SkinnedMesh(g, (mat.userData.line ||= inkLine(mat))); l.bind(sk, new THREE.Matrix4()); l.frustumCulled = false; l.renderOrder = -1; mesh.add(l); mesh.userData.line = l; }
  const B = {};
  for (const b of sk.bones) B[b.name] = b;
  const restPos = {}; for (const [n, , x, y, z] of data.meta.bones) restPos[n] = [x, y, z];
  return { mesh, B, sk, meta: data.meta, mat, restPos };
}

// One group of a many-things file, as its own geometry (the arrays are shared).
export function slices(data) {
  const g = geometry(data), o = {}, p = g.attributes.position, ix = g.index.array;
  for (const [i, start, count] of data.meta.parts) {
    const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]);
    q.setIndex(g.index); q.setDrawRange(start, count);
    const b = new THREE.Box3(), v = new THREE.Vector3(); for (let j = start; j < start + count; j++) b.expandByPoint(v.fromBufferAttribute(p, ix[j]));
    q.boundingBox = b; q.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); q.userData.team = g.userData.team; o[data.meta.groups[i]] = q;
  }
  return o;
}
// What someone carries, cut loose from the hand: the triangles of the bones `re` names, standing on their long axis, the grip `at` 0 and the tip up.
export function loose(data, geo, re, size = 1, at = 0, side = 'R') {
  const own = data.meta.bones.map((b) => re.test(b[0])), { c, k } = data.meta.weap[side], a = geo.attributes, ji = a.skinIndex, jw = a.skinWeight, ix = geo.index.array, map = new Map(), idx = [];
  const mine = (v) => { let s = 0; for (let j = 0; j < 4; j++) if (own[ji.getComponent(v, j)]) s += jw.getComponent(v, j); return s > 0.5; };
  for (let i = 0; i < ix.length; i += 3) if (mine(ix[i]) && mine(ix[i + 1]) && mine(ix[i + 2])) for (let j = 0; j < 3; j++) { const v = ix[i + j]; if (!map.has(v)) map.set(v, map.size); idx.push(map.get(v)); }
  const g = new THREE.BufferGeometry(), n = map.size, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...k).normalize(), new THREE.Vector3(0, 1, 0)), v = new THREE.Vector3();
  for (const [name, w] of [['position', 3], ['normal', 3], ['uv', 2], ['team', 1], ['ex', 4]]) {
    if (!a[name]) continue; const o = new Float32Array(n * w);
    for (const [from, to] of map) {
      if (w === 3) { v.fromBufferAttribute(a[name], from); if (name === 'position') v.set(v.x - c[0], v.y - c[1], v.z - c[2]).multiplyScalar(size); v.applyQuaternion(q); if (name === 'position') v.y -= at; o[to * 3] = v.x; o[to * 3 + 1] = v.y; o[to * 3 + 2] = v.z; }
      else for (let j = 0; j < w; j++) o[to * w + j] = a[name].getComponent(from, j);
    }
    g.setAttribute(name, new THREE.BufferAttribute(o, w));
  }
  g.setIndex(idx); g.computeBoundingBox(); g.computeBoundingSphere(); g.userData.team = geo.userData.team; return g;
}
// Where a weapon ends, seen from the bone that carries it.
export function tipOf(data, geo, name) {
  const i = data.meta.bones.findIndex((b) => b[0] === name); if (i < 0) return null;
  const [, , bx, by, bz] = data.meta.bones[i], p = geo.attributes.position, ji = geo.attributes.skinIndex, jw = geo.attributes.skinWeight; let far = 0, t = null;
  for (let k = 0; k < p.count; k++) { if (ji.getX(k) !== i || jw.getX(k) < 0.9) continue; const x = p.getX(k) - bx, y = p.getY(k) - by, z = p.getZ(k) - bz, d = x * x + y * y + z * z; if (d > far) { far = d; t = [x, y, z]; } }
  return t;
}
