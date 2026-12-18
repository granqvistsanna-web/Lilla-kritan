// glTF-lagningarna för fframes, gemensamma för bokexporten (export.js) och scenexporten (../exportera-scen.mjs):
// baksidorna vänds (glTF har ingen BackSide), skuggkroppar under urklipp (fframes kastar ingen skugga genom alfa i alla fall),
// texturens upprepning och förskjutning bakas in i uv, emissiveIntensity bakas in i färgen. Ger listan över uv-bakade.
import * as THREE from 'three';
export function forbered(scen) {
  // glTF har ingen BackSide: baksidorna vänds till riktiga framsidor åt andra hållet
  scen.traverse(o => { if (o.isMesh && o.material.side === THREE.BackSide) {
    const g = o.geometry.clone(), ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]];
    const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    o.geometry = g; o.material = o.material.clone(); o.material.side = THREE.FrontSide; o.userData.bak = true; } });
  // skuggkroppar: urklippets form som ogenomskinliga rutor strax bakom kortet (fframes kastar ingen skugga genom alfa).
  // Formen läses genom texturens upprepning och förskjutning (072:s kullar visar en del av bilden), annars syns kroppen där kortet är genomskinligt
  const kastare = []; scen.traverse(o => { if (o.isMesh && o.castShadow && o.material?.map?.image && (o.material.alphaTest > 0 || o.material.transparent) && !o.userData.bak) kastare.push(o); });
  for (const o of kastare) {
    const im = o.material.map.image, W = im.width, H = im.height, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
    x.drawImage(im, 0, 0); const a = x.getImageData(0, 0, W, H).data, fy = o.material.map.flipY !== false, R = o.material.map.repeat, O = o.material.map.offset;
    const alfa = (u, v) => { u = u * R.x + O.x; v = v * R.y + O.y; u -= Math.floor(u); v -= Math.floor(v);   // texturens upprepning och förskjutning (kullarna visar en del av bilden)
      return a[(Math.min(H - 1, Math.floor((fy ? 1 - v : v) * H)) * W + Math.min(W - 1, Math.floor(u * W))) * 4 + 3] > 128; };
    o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox, NX = 64, NY = Math.max(8, Math.round(NX * (b.max.y - b.min.y) / (b.max.x - b.min.x))), pos = [];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const [u0, u1, v0, v1] = [i / NX, (i + 1) / NX, j / NY, (j + 1) / NY];
      if (![[u0, v0], [u1, v0], [u0, v1], [u1, v1], [(u0 + u1) / 2, (v0 + v1) / 2]].every(([u, v]) => alfa(Math.min(u, 0.9999), Math.min(v, 0.9999)))) continue;
      const X = u => b.min.x + (b.max.x - b.min.x) * u, Y = v => b.min.y + (b.max.y - b.min.y) * v;
      pos.push(X(u0), Y(v0), 0, X(u1), Y(v0), 0, X(u1), Y(v1), 0, X(u0), Y(v0), 0, X(u1), Y(v1), 0, X(u0), Y(v1), 0);
    }
    if (!pos.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    const k = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#F4ECDD' })); k.name = 'skuggkropp'; k.position.z = -0.003; k.castShadow = true; k.receiveShadow = false;
    o.add(k);
  }
  // fframes läser inte KHR_texture_transform: upprepning och förskjutning bakas in i uv (en gång per geometri; flera material, som isens kant)
  const bakade = new Set(), omatt = [];
  scen.traverse(o => { if (!o.isMesh || bakade.has(o.geometry)) return;
    const ms = [].concat(o.material), m = ms.find(m => m.map && (m.map.repeat.x !== 1 || m.map.repeat.y !== 1 || m.map.offset.x !== 0 || m.map.offset.y !== 0)); if (!m) return;
    const { repeat: r, offset: of } = m.map, uv = o.geometry.attributes.uv; bakade.add(o.geometry);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r.x + of.x, uv.getY(i) * r.y + of.y);
    for (const mm of ms) if (mm.map) { mm.map = mm.map.clone(); mm.map.repeat.set(1, 1); mm.map.offset.set(0, 0); mm.map.needsUpdate = true; }
    omatt.push(o.name || o.geometry.type); });
  // emissiveIntensity bakas in i färgen (glTF har ingen)
  scen.traverse(o => { for (const m of [].concat(o.material ?? [])) if (o.isMesh && m.emissive && m.emissiveIntensity !== 1) { m.emissive.multiplyScalar(m.emissiveIntensity); m.emissiveIntensity = 1; } });
  return omatt;
}
