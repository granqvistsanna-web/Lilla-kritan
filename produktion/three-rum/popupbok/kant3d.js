// Vit klistermärkeskant runt 3D-saker, så att de hör ihop med träden, bron och figurerna (Sanna 2026-12-17 om 100: "white rims to 3d objects to
// be more consistent"). Samma regel som skillen vita-kanter: 3 px + 1 % av sakens höjd i bild, räknad varje bildruta ur kamerans avstånd.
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

export function kant3d(dof) {
  for (const rt of [dof.komp.renderTarget1, dof.komp.renderTarget2]) rt.stencilBuffer = true;
  const saker = [];
  function lagg(grupp, { min = 0, utom = [] } = {}) {   // utom: grupper inuti som får en egen kant
    const id = saker.length + 1, skal = [], meshar = [];
    const ga = o => { if (utom.includes(o)) return; if (o.isMesh) meshar.push(o); o.children.forEach(ga); }; ga(grupp);
    const M = new THREE.MeshBasicMaterial({ color: KRAM, side: THREE.BackSide, stencilWrite: true, stencilRef: id, stencilFunc: THREE.NotEqualStencilFunc });
    const egna = new Map(), stamp = m => { if (!egna.has(m)) { const q = m.clone(); Object.assign(q, { stencilWrite: true, stencilRef: id, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }); egna.set(m, q); } return egna.get(m); };
    grupp.updateMatrixWorld(true); const ruta = new THREE.Box3(); meshar.forEach(m => ruta.expandByObject(m)); const hojd = ruta.max.y - ruta.min.y;
    for (const m of meshar) { m.material = Array.isArray(m.material) ? m.material.map(stamp) : stamp(m.material);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', m.geometry.attributes.position.clone()); if (m.geometry.index) g.setIndex(m.geometry.index);
      const s = new THREE.Mesh(g, M); s.name = 'kant'; s.renderOrder = 1; s.frustumCulled = false; m.add(s); skal.push({ g, p0: m.geometry.attributes.position.array, ut: riktning(m.geometry) }); }
    saker.push({ grupp, skal, hojd, min, w: -1 });
  }
  const v = new THREE.Vector3();
  function satt(cam) {
    for (const s of saker) { const d = cam.position.distanceTo(s.grupp.getWorldPosition(v)), pxEnhet = 1080 / (2 * d * Math.tan(cam.fov * Math.PI / 360)), w = Math.max(s.min, BAS / pxEnhet + ANDEL * s.hojd);
      if (Math.abs(w - s.w) < 0.01 * w) continue; s.w = w;
      for (const { g, p0, ut } of s.skal) { const a = g.attributes.position; for (let i = 0; i < p0.length; i++) a.array[i] = p0[i] + w * ut[i]; a.needsUpdate = true; } }
  }
  return { lagg, satt };
}
