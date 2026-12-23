// Vit klistermärkeskant runt 3D-saker, så att de hör ihop med träden, bron och figurerna (Sanna 2026-12-17 om 100: "white rims to 3d objects to
// be more consistent"). Samma regel som skillen vita-kanter: 3 px + 1 % av sakens höjd i bild, räknad varje bildruta ur kamerans avstånd.
// Skalet flyttas ut i bildens plan i vertex-shadern (Sanna 2026-12-17 om 0:26: "polish white rim of rutschkana"): lika bred i pixlar runt hela
// konturen oavsett hur ytan vänder sig mot kameran, så att den inte blir tjock vid stegen och tunn längs rännans kant som när skalet flyttades i 3D.
// Varje sak (en grupp) får ett skal i vitt utanför formen. Stencilen gör att skalet bara syns utanför sakens egna pixlar, så delar som
// sitter ihop (stegens pinnar, stolpen och armen) får en gemensam kant, medan en annan sak bakom eller framför får sin egen.
//   const KANT = kant3d(DOF); KANT.lagg(grupp, { min }); … KANT.satt(cam) varje bildruta före rendreringen
import * as THREE from 'three';

const KRAM = '#FFFDF6', BAS = 3, ANDEL = 0.01;

// hörnens riktning ut: varje yta flyttas lika långt, även runt skarpa hörn (lådor)
function riktning(g) {
  const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, hur = new Map(), nyckel = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e4)).join();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) { const id = [0, 1, 2].map(j => ix ? ix.getX(i + j) : i + j);
    a.fromBufferAttribute(p, id[0]); b.fromBufferAttribute(p, id[1]); c.fromBufferAttribute(p, id[2]); const f = b.clone().sub(a).cross(c.clone().sub(a)); if (f.lengthSq() < 1e-16) continue; f.normalize();
    for (const j of id) { const k = nyckel(j), l = hur.get(k) ?? hur.set(k, []).get(k); if (!l.some(q => q.dot(f) > 0.995)) l.push(f); } }
  const ut = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const l = hur.get(nyckel(i)); if (!l) continue; const m = new THREE.Vector3(); for (let k = 0; k < 40; k++) for (const q of l) m.addScaledVector(q, 1 - m.dot(q));
    m.clampLength(0, 2).toArray(ut, 3 * i); }
  return ut;
}

export function kant3d(dof, k = 1) {   // k: kantens bredd gånger regeln (100 har 0,5 mot den neutrala botten, Sanna 2026-12-23: "less white outline")
  for (const rt of [dof.komp.renderTarget1, dof.komp.renderTarget2]) rt.stencilBuffer = true;
  const saker = [];
  // skalets hörn flyttas w px ut i bild, längs hörnets riktning ut (ut) projicerad i bilden; djupet blir konturens eget
  const ut = (M, w) => { M.onBeforeCompile = sh => { sh.uniforms.kantPx = w; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ut; uniform float kantPx;')
    .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 c2 = projectionMatrix * modelViewMatrix * vec4(transformed + ut * 0.002, 1.0); float a = projectionMatrix[1][1] / projectionMatrix[0][0];
        vec2 d = (c2.xy / c2.w - gl_Position.xy / gl_Position.w) * vec2(a, 1.0);
        if (dot(d, d) > 1e-14) gl_Position.xy += normalize(d) * vec2(1.0 / a, 1.0) * kantPx * min(length(ut), 1.6) * 2.0 / 1080.0 * gl_Position.w; }`); }; return M; };
  function lagg(grupp, { min = 0, utom = [], med = saker.length + 1 } = {}) {   // utom: grupper inuti som får en egen kant; med: samma id som en annan sak → gemensam kant, ingen emellan
    const id = med, meshar = [], w = { value: 0 };
    const ga = o => { if (utom.includes(o)) return; if (o.isMesh) meshar.push(o); o.children.forEach(ga); }; ga(grupp);
    const M = ut(new THREE.MeshBasicMaterial({ color: KRAM, side: THREE.BackSide, stencilWrite: true, stencilRef: id, stencilFunc: THREE.NotEqualStencilFunc }), w);
    const D = ut(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, blending: THREE.NoBlending, side: THREE.BackSide }), w);   // djupskärpan (uppslag.js) ser kanten där den syns
    const egna = new Map(), stamp = m => { if (!egna.has(m)) { const q = m.clone(); Object.assign(q, { stencilWrite: true, stencilRef: id, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }); egna.set(m, q); } return egna.get(m); };
    grupp.updateMatrixWorld(true); const ruta = new THREE.Box3(); meshar.forEach(m => ruta.expandByObject(m)); const hojd = ruta.max.y - ruta.min.y;
    for (const m of meshar) { m.material = Array.isArray(m.material) ? m.material.map(stamp) : stamp(m.material);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', m.geometry.attributes.position); g.setAttribute('ut', new THREE.BufferAttribute(riktning(m.geometry), 3)); if (m.geometry.index) g.setIndex(m.geometry.index);
      const s = new THREE.Mesh(g, M); s.name = 'kant'; s.renderOrder = 1; s.frustumCulled = false; s.customDepthMaterial = D; m.add(s); }
    saker.push({ grupp, hojd, min, w }); return id;
  }
  const v = new THREE.Vector3();
  function satt(cam) {   // 3 px + 1 % av sakens höjd i bild (i en 1080-bild), räknat ur kamerans avstånd
    for (const s of saker) { const d = cam.position.distanceTo(s.grupp.getWorldPosition(v)), pxEnhet = 1080 / (2 * d * Math.tan(cam.fov * Math.PI / 360));
      s.w.value = Math.max(s.min * pxEnhet, k * (BAS + ANDEL * s.hojd * pxEnhet)); }
  }
  return { lagg, satt };
}
