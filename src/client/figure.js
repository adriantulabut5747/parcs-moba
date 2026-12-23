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
  m.normalScale.set(1, -1);
  const u = m.userData.u = {
    uTeam: { value: new THREE.Color(o.team || '#ffffff') }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) },
    uRim: { value: new THREE.Vector4(0.55, 0.72, 1.0, o.rim ?? 0.38) }, uGone: { value: 0 }, uGlow: { value: o.glow ?? 2.2 }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) },
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float team; varying float vTeam; varying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTeam = team; vObj = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vTeam; varying vec3 vObj;
      uniform vec3 uTeam; uniform vec4 uFlash, uRim, uTint; uniform float uGone, uGlow;
      float hash3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noi3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
        return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float gEdge;`)
      .replace('#include <map_fragment>', `
        gEdge = 0.;
        if (uGone > 0.) { float q = noi3(vObj * 9.) * .7 + noi3(vObj * 23.) * .3; float k = q - uGone * 1.12 + .06; if (k < 0.) discard; gEdge = smoothstep(.09, .0, k); }
        #include <map_fragment>
        float lumT = dot(diffuseColor.rgb, vec3(.3, .59, .11));
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (lumT * 1.9 + .02), vTeam);
        diffuseColor.rgb = mix(diffuseColor.rgb, uTint.rgb * (lumT * .8 + .25), uTint.a);`)
      .replace('#include <emissivemap_fragment>', `
        float glowM = texture2D(roughnessMap, vRoughnessMapUv).r;
        totalEmissiveRadiance += mix(texture2D(map, vMapUv).rgb, uTeam, vTeam) * glowM * uGlow;`)
      .replace('#include <opaque_fragment>', `
        { float f = pow(1. - saturate(dot(normal, geometryViewDir)), 3.2);
          vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
          float k = f * (.35 + .65 * saturate(dot(normal, up) * .6 + .5));
          outgoingLight += uRim.rgb * k * uRim.a;
          outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a * (.35 + .65 * f));
          outgoingLight += vec3(3.2, 1.25, .3) * gEdge; }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'fig1';
  return m;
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
  const B = {};
  for (const b of sk.bones) B[b.name] = b;
  return { mesh, B, sk, meta: data.meta, mat };
}
