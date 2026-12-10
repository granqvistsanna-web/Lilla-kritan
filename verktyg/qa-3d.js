// Inget går genom något, räknat i 3D (idén från blender-shorts checks.py, 2026-12-10). Körs i sidan av
// `node produktion/three-rum/render.mjs <scenmapp> --kontroll [--steg 0.2]` efter varje seek(t). Sidan sätter window.QA3D = { scen, cam, THREE }
// (bokens scenen() gör det). Kort = platta urklipp (PlaneGeometry med alphaTest). Bara ogenomskinliga pixlar räknas, på båda sakerna.
//   genom:  ett kort skär genom ett annat kort, sidan, en låda … (kortets fot får stå på något: nedersta 6 % räknas inte)
//   kamera: något ligger närmare kameran än 1,5 × near, så linsen skär av det
//   stilla:  en levande figur (kortets bild har ändrats någon gång) syns i bild men har varken ändrats eller flyttat sig på 2 s.
//            Andning och blinkning räknas inte som rörelse (bilden i 24 × 24 ändras < 1 i snitt; mätt på 076: andning 0–0,2, rörelse 2–26)
const FOT = 0.06, STILLA = 2, RORT = 1, minne = new Map(), levande = new Set();

export function kolla({ scen, cam, THREE }, t) {
  scen.updateMatrixWorld(true); cam.updateMatrixWorld();
  const syns = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const pixlar = new Map();   // ny för varje kontroll: figurernas canvas ritas om varje bildruta
  const tat = (mat, uv) => {   // är pixeln i materialets bild ogenomskinlig?
    const im = mat.map?.image; if (!mat.alphaTest || !im || !uv) return true;
    let p = pixlar.get(im);
    if (!p) { const w = im.width, h = im.height, c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0); p = { w, h, d: x.getImageData(0, 0, w, h).data }; pixlar.set(im, p); }
    const u = mat.map.transformUv(uv.clone()), px = Math.min(p.w - 1, Math.floor(u.x * p.w)), py = Math.min(p.h - 1, Math.floor(u.y * p.h));
    return p.d[(py * p.w + px) * 4 + 3] / 255 > mat.alphaTest;
  };
  const namn = o => {
    for (let q = o; q; q = q.parent) if (q.name) return q.name;
    const src = o.material?.map?.image?.src; if (src) return decodeURIComponent(src.split('/').pop().split('?')[0]).replace(/\.\w+$/, '');
    const p = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    return `${o.geometry.type === 'PlaneGeometry' ? 'kort' : 'sak'} vid x ${p.x.toFixed(2)} z ${p.z.toFixed(2)}`;
  };

  const ytor = [];   // allt som kan ta i något: synliga meshar med riktigt material
  scen.traverse(o => { if (o.isMesh && syns(o) && !o.material.isShadowMaterial && !(o.material.transparent && !o.material.depthWrite)) ytor.push(o); });
  const kort = ytor.filter(o => { const g = o.geometry; if (g.type !== 'PlaneGeometry' || !o.material.alphaTest || o.material.side === THREE.BackSide) return false;
    g.boundingBox || g.computeBoundingBox(); return g.boundingBox.max.z - g.boundingBox.min.z < 1e-6
      && Math.abs(new THREE.Vector3(0, 0, 1).transformDirection(o.matrixWorld).y) < 0.7; });   // står upp (lutar högst ca 45°)

  // dubbelsidigt under kontrollen, så strålarna träffar baksidor också
  const sidor = new Map(); for (const o of ytor) if (!sidor.has(o.material)) { sidor.set(o.material, o.material.side); o.material.side = THREE.DoubleSide; }
  const ray = new THREE.Raycaster(); ray.camera = cam;
  const fel = [], par = new Set();
  try {
    const egna = k => { const s = new Set(); k.traverse(o => s.add(o)); for (let q = k.parent; q; q = q.parent) s.add(q); return s; };
    const traffar = (fran, till, bort) => {   // första riktiga träffen mellan två punkter
      const d = till.clone().sub(fran), L = d.length(); if (L < 1e-6) return null;
      ray.set(fran, d.divideScalar(L)); ray.near = 0; ray.far = L;
      return ray.intersectObjects(ytor, false).find(h => !bort.has(h.object) && tat(h.object.material, h.uv)) || null;
    };

    // kameran
    const C = cam.getWorldPosition(new THREE.Vector3()), na = cam.near * 1.5;
    for (const r of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
      const h = traffar(C, C.clone().addScaledVector(new THREE.Vector3(...r), na), new Set());
      if (h) { fel.push(`kamera: ${(h.distance * 100).toFixed(1)} cm från ${namn(h.object)}`); break; }
    }

    for (const k of kort) {
      const b = k.geometry.boundingBox, w = b.max.x - b.min.x, hh = b.max.y - b.min.y, y0 = b.min.y + FOT * hh;
      const P = (x, y) => new THREE.Vector3(x, y, 0).applyMatrix4(k.matrixWorld);
      const uvAv = (x, y) => new THREE.Vector2((x - b.min.x) / w, (y - b.min.y) / hh);
      const bort = egna(k), inv = k.matrixWorld.clone().invert();

      // genom: kortets kanter, diagonaler och mittlinjer
      const xs = [b.min.x, (b.min.x + b.max.x) / 2, b.max.x], ys = [y0, (y0 + b.max.y) / 2, b.max.y];
      const linjer = [[0, 0, 2, 0], [0, 1, 2, 1], [0, 2, 2, 2], [0, 0, 0, 2], [1, 0, 1, 2], [2, 0, 2, 2], [0, 0, 2, 2], [2, 0, 0, 2]];
      for (const [a, c, e, f] of linjer) {
        const A = P(xs[a], ys[c]), B = P(xs[e], ys[f]), d = B.clone().sub(A), L = d.length();
        ray.set(A, d.divideScalar(L)); ray.near = 0; ray.far = L;
        for (const h of ray.intersectObjects(ytor, false)) {
          const nyckel = [k.id, h.object.id].sort().join();
          if (bort.has(h.object) || par.has(nyckel) || !tat(h.object.material, h.uv)) continue;
          const l = h.point.clone().applyMatrix4(inv);
          if (l.y < y0 || !tat(k.material, uvAv(l.x, l.y))) continue;
          par.add(nyckel); fel.push(`genom: ${namn(k)} / ${namn(h.object)}`);
        }
      }

      // stilla
      const im = k.material.map?.image, mitt = P((b.min.x + b.max.x) / 2, (y0 + b.max.y) / 2), s = mitt.clone().project(cam);
      if (t == null || !(im instanceof HTMLCanvasElement) || Math.abs(s.x) > 0.9 || Math.abs(s.y) > 0.9 || s.z > 1) { minne.delete(k.id); continue; }
      const c = kolla.duk ??= Object.assign(document.createElement('canvas'), { width: 24, height: 24 }), x = c.getContext('2d', { willReadFrequently: true });
      x.clearRect(0, 0, 24, 24); x.drawImage(im, 0, 0, 24, 24); const sig = x.getImageData(0, 0, 24, 24).data, m = minne.get(k.id);
      let d = 0; if (m) for (let i = 0; i < sig.length; i++) d += Math.abs(sig[i] - m.sig[i]);
      if (m && d / sig.length > RORT) levande.add(k.id);
      if (!m || d / sig.length > RORT || mitt.distanceTo(m.mitt) > 0.01 * hh) minne.set(k.id, { sig, mitt, t0: t });
      else if (levande.has(k.id) && t - m.t0 >= STILLA) fel.push(`stilla sedan ${Math.floor(m.t0 / 60)}:${(m.t0 % 60).toFixed(1).padStart(4, '0')}: ${namn(k)}`);
    }
  } finally { for (const [m, s] of sidor) m.side = s; }
  return fel;
}
