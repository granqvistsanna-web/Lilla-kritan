// Exporten av ett avsnitts bok till fframes: window.exportera() ger { glb (base64), uppslag, rader } till ../exportera.mjs.
// Samma lösningar för glTF som provet (produktion/fframes-prov/bok/three/scen.js). Avsnittet väljs med ?avsnitt=avsnitt/NNN-namn.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { stall, rader, scenen, ljuset, PARM, SLUTET } from '/produktion/three-rum/popupbok/uppslag.js';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';

const AV = new URLSearchParams(location.search).get('avsnitt');
const { byggUppslaget } = await import(`/${AV}/storyboard/uppslaget.js`);
const { scen } = scenen();
const U = await byggUppslaget(scen);
const { hemi, ljus } = ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });   // som boken.js (ändrar de bortre kullarnas material)
const lista = a => a.map((k, i) => [k, i]);
// kort med namn: [namn, kort]. Nya avsnitt ger listan själva (U.KORT i storyboard/uppslaget.js); utan den 072:s kort
const KORT = U.KORT ?? [...lista(U.BAK).map(([k, i]) => [`bak-${i}`, k]), ...lista(U.GRANAR).map(([k, i]) => [`gran-${i}`, k]), ...lista(U.SAKER).map(([k, i]) => [`sak-${i}`, k]),
  ['trad', U.TRAD], ['ek', U.EK], ['sten', U.STEN], ['driva-liten', U.DRIVA_LITEN], ['driva-bak', U.DRIVA_BAK], ['driva-fram', U.DRIVA_FRAM],
  ['skrkort', U.SKRKORT], ['ankskrkort', U.ANKSKRKORT]];

window.exportera = async () => {
  const parmen = scen.getObjectByName('parmen');
  if (!parmen) throw new Error('ingen parmen');
  // slutet: medaljongens mitt C och pärmens djup DJ med pärmen stängd (uppslag.js kamera().slutet)
  const slutet = (() => { const parm = U.insida.parent, fram = parm.children[0], DJ = 2 * fram.position.z, r = parm.rotation.x;
    parm.rotation.x = 0; parm.updateMatrixWorld(true); const C = fram.localToWorld(new THREE.Vector3(0, 0.02, SLUTET.medaljong * DJ)).toArray(); parm.rotation.x = r; parm.updateMatrixWorld(true); return { C, DJ }; })();
  U.satt(PARM[1]);   // boken helt öppen
  for (const [n, k] of KORT) { k.m.name = n; if (k.flik) k.flik.name = n + '-flik'; stall(k, 1); }
  if (U.ISEN) U.ISEN.name = 'isen'; if (U.SOLEN) U.SOLEN.name = 'solen'; U.MOLNEN.forEach(k => k.m.name = `moln-${k.i}`);
  let kant = null; scen.traverse(o => { if (o.isMesh && o.geometry.type === 'ExtrudeGeometry' && Array.isArray(o.material) && o.parent === scen) { o.name = 'iskant'; kant = o; } });
  // glTF har ingen BackSide: baksidorna vänds till riktiga framsidor åt andra hållet
  scen.traverse(o => { if (o.isMesh && o.material.side === THREE.BackSide) {
    const g = o.geometry.clone(), ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]];
    const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    o.geometry = g; o.material = o.material.clone(); o.material.side = THREE.FrontSide; o.userData.bak = true; } });
  // himlen och marken: ogenomskinliga, med papperet i hörnen, så att de ritas först
  const botten = (o, farg) => { const i = o.material.map.image, c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), x = c.getContext('2d');
    x.fillStyle = farg; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = o.material.map.flipY;
    o.material = new THREE.MeshLambertMaterial({ map: t }); };
  let stor = null; parmen.traverse(o => { if (o.isMesh && o.geometry.parameters?.height > 1.5 && (!stor || o.geometry.parameters.height > stor.geometry.parameters.height)) stor = o; });
  botten(stor, '#FBF6EA'); stor.name = 'himlen';
  let mark = U.MARK ?? null; if (!mark) scen.traverse(o => { const p = o.isMesh && o.geometry.parameters; if (p && o.geometry.type === 'PlaneGeometry' && Math.abs(p.width - 3.9) < 0.01 && Math.abs(p.height - 2.26) < 0.01) mark = o; });
  botten(mark, '#FBF6EA'); mark.name = 'marken';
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
  scen.remove(hemi, ljus);
  const glb = await new GLTFExporter().parseAsync(scen, { binary: true, onlyVisible: false });
  const b = new Uint8Array(glb); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  const v = a => a.map(x => x.isVector3 ? x.toArray() : x), r4 = x => +x.toFixed(5);
  const uppslag = { parm: PARM, sida: SIDA, slutet,
    kort: KORT.map(([namn, k]) => ({ namn, flik: k.flik ? namn + '-flik' : null, x: k.x, y: k.y, z: k.z, h: k.h, w: k.w, hog: k.hog, skugga: k.m.receiveShadow !== false })),   // skugga: glTF har ingen receiveShadow (072:s kullar, granar, buskar tar ingen)
    moln: U.MOLNEN.map(k => ({ namn: `moln-${k.i}`, x: k.x, i: k.i })),
    vyer: Object.fromEntries((U.KORT ? Object.keys(U.VY) : ['in', 'damm', 'uppslag', 'drivan', 'is', 'anka', 'ring', 'ankhej', 'skr'])
      .flatMap(n => { try { return [[n, v(U.VY[n]()).map(x => Array.isArray(x) ? x.map(r4) : x)]]; } catch { return []; } })) };   // vyer som behöver figurens plats (g) räknas i Rust
  const RD = rader(await import(`/${AV}/storyboard/rader.mjs`));
  const rj = JSON.parse(JSON.stringify({ RAD: RD.RAD, ROST: RD.ROST, ORD: RD.ORD, ROSTMAPP: RD.ROSTMAPP, MATTA: RD.MATTA, DURATION: RD.DURATION }));
  return { glb: btoa(s), uppslag: JSON.stringify(uppslag, null, 1), rader: JSON.stringify(rj, null, 1), omatt };
};
window.ready = Promise.resolve(true);
