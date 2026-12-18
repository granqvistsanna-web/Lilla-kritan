// fframes-provet: mallens bok öppnas och kaninen fälls upp och vinkar (10,5 s). Samma rörelser som rust-versionen i ../src/lib.rs, så att de kan jämföras bild för bild.
// window.exportera() ger bok.glb (scenen utan ljus) och kort.json (korten i uppfällningsordning) till exportera.mjs.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { $, stall, vik, reser, PARM, fallning, ljuset, scenen, figurKort, vink, k01, mjuk, v3, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { byggUppslaget, FH, PLATS } from '/avsnitt/_mall-kritans-bok/storyboard/uppslaget.js';

const DURATION = 10.5, OPPNA = 1.0, GLID = [1.6, 4.6], GLID2 = [5.4, 7.4], VINK = [7.6, 2.4];
const SC = scenen(), { R, scen, cam } = SC;
const U = await byggUppslaget(scen);
const FALL = fallning(U.satt, OPPNA, 99);
const ORDNING = FALL.upp([...U.BAK, ...U.SKOG, ...U.BLOMMOR]);
const { hemi, ljus } = ljuset(scen);
U.SOLEN.visible = false; U.SAKKORT.m.visible = false; U.SAKKORT.flik.visible = false;   // ritas senare i avsnittet

// ---- kaninen: v2-riggen på sitt kort, som i mallens boken.js (glad, blinkar, vinkar) ----
const fore = new Set(scen.children);
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, TOPP = 31, G = L.figur(512, FOT, 1, $('figurer'));
const FIGKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: figur, BL } = FIGKORT;
const FIGDELAR = scen.children.filter(o => !fore.has(o));   // kortet och kontaktskuggan: rust-versionen gör egna
FIGKORT.upp = 4.4; FIGKORT.z = PLATS.mitt[1];
const FIGPOS = v3(PLATS.mitt[0], FIGKORT.y, PLATS.mitt[1]);
function figuren(t) {
  let f = L.blanda('neutral', 'glad', 1), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = vink(f, p, t - VINK[0], VINK[1]);
  return [BL(f, t), p];
}

const BORD = BOKVYER.bord(), IN = U.VY.in(), HALV = U.VY.halv(FIGPOS);
function kamera(t) {   // bordet → in i boken → halvbild på kaninen
  const [A, B, g] = t < GLID2[0] ? [BORD, IN, GLID] : [IN, HALV, GLID2], k = mjuk((t - g[0]) / (g[1] - g[0]));
  cam.position.lerpVectors(A[0], B[0], k); cam.lookAt(v3().lerpVectors(A[1], B[1], k));
  cam.fov = A[2] + (B[2] - A[2]) * k; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
window.DURATION = DURATION; window.LJUD = [];
window.seek = async t => {
  FALL.parm(t);
  for (const k of ORDNING) stall(k, FALL.e(k, t));
  for (const k of U.MOLNEN) k.m.position.x = k.x + 0.012 * t * (k.i % 2 ? -1 : 1) * (1 + k.i * 0.3);
  kamera(t);
  figur.position.copy(FIGPOS); vik(FIGKORT, t < FIGKORT.upp ? 0 : reser((t - FIGKORT.upp) / 0.45)); figur.visible = t >= FIGKORT.upp;
  L.rita(G, ...figuren(t)); await FIGKORT.textur(t);
  R.render(scen, cam);
};

// ---- exporten ----
window.exportera = async () => {
  await window.seek(0);
  U.parmen = scen.getObjectByName('parmen');
  ORDNING.forEach((k, i) => { k.m.name = `kort-${i}`; if (k.flik) k.flik.name = `flik-${i}`; stall(k, 1); });
  U.MOLNEN.forEach(k => k.m.name = `moln-${k.i}`);
  U.SOLEN.name = 'solen'; U.SAKKORT.m.name = 'sakkort'; U.SAKKORT.flik.name = 'sakflik';   // dolda i provet (ritas senare i avsnittet)
  // glTF har ingen BackSide: kortens baksidor (vitt papper) vänds, så att de blir riktiga framsidor åt andra hållet
  scen.traverse(o => { if (o.isMesh && o.material.side === THREE.BackSide) {
    const g = o.geometry.clone(), ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]];
    const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    o.geometry = g; o.material = o.material.clone(); o.material.side = THREE.FrontSide; o.userData.bak = true; } });
  // fframes ritar urklipp med blandning (ingen alphaTest), ogenomskinligt först och sedan bakifrån och fram. Himlen och marken är
  // botten som allt annat står på: ogenomskinliga, med papperet i hörnen, så att de alltid ritas först
  const botten = (o, farg) => { const i = o.material.map.image, c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), x = c.getContext('2d');
    x.fillStyle = farg; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = o.material.map.flipY;
    o.material = new THREE.MeshLambertMaterial({ map: t }); };
  const himlen = U.parmen.getObjectByName('parmen') ?? U.parmen; let stor = null;
  himlen.traverse(o => { if (o.isMesh && o.geometry.parameters?.height > 1.5) stor = o; }); botten(stor, '#FBF6EA'); stor.name = 'himlen';
  scen.traverse(o => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 2.26 * 1.3) < 0.01) { botten(o, '#FBF6EA'); o.name = 'marken'; } });
  // fframes låter inget genomskinligt (urklippen) kasta skugga, och skuggan tar inte hänsyn till alfa. Varje kort som kastar skugga
  // får därför en skuggkropp: urklippets form som ogenomskinliga rutor (bara rutor helt inne i bilden), strax bakom kortet, så att
  // den syns som skugga men aldrig i bild. Mjuka skuggor (softness 8) döljer trappstegen.
  const fig = new Set(); FIGDELAR.forEach(o => o.traverse(c => fig.add(c)));
  const kastare = []; scen.traverse(o => { if (o.isMesh && o.castShadow && o.material?.map?.image && (o.material.alphaTest > 0 || o.material.transparent) && !o.userData.bak && !fig.has(o)) kastare.push(o); });
  for (const o of kastare) {
    const im = o.material.map.image, W = im.width, H = im.height, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
    x.drawImage(im, 0, 0); const a = x.getImageData(0, 0, W, H).data, alfa = (u, v) => a[(Math.min(H - 1, Math.floor((1 - v) * H)) * W + Math.min(W - 1, Math.floor(u * W))) * 4 + 3] > 128;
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
  scen.traverse(o => { if (o.isMesh && o.material?.map?.repeat && (o.material.map.repeat.x !== 1 || o.material.map.repeat.y !== 1)) {   // fframes läser inte KHR_texture_transform: upprepningen in i uv
    const r = o.material.map.repeat, uv = o.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r.x, uv.getY(i) * r.y);
    o.material.map = o.material.map.clone(); o.material.map.repeat.set(1, 1); o.material.map.needsUpdate = true; } });
  // glTF har ingen emissiveIntensity under 1: de bortre kullarnas dis (ljuset(): emissive × 0,1–0,2) bakas in i färgen
  scen.traverse(o => { const m = o.material; if (o.isMesh && m.emissive && m.emissiveIntensity !== 1) { m.emissive.multiplyScalar(m.emissiveIntensity); m.emissiveIntensity = 1; } });
  scen.remove(hemi, ljus, ...FIGDELAR);
  const kort = ORDNING.map((k, i) => ({ namn: `kort-${i}`, flik: k.flik ? `flik-${i}` : null, y: k.y, hog: k.hog, upp: k.upp }));
  const moln = U.MOLNEN.map(k => ({ namn: `moln-${k.i}`, x: k.x, i: k.i }));
  const glb = await new GLTFExporter().parseAsync(scen, { binary: true, onlyVisible: false });
  scen.add(hemi, ljus, ...FIGDELAR);
  const b = new Uint8Array(glb); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  const vy = V => V.map(v => v.isVector3 ? v.toArray() : v);
  return { glb: btoa(s), json: JSON.stringify({ langd: DURATION, oppna: OPPNA, glid: GLID, glid2: GLID2, vink: VINK, parm: PARM, kort, moln,
    figur: { pos: FIGPOS.toArray(), upp: FIGKORT.upp, hog: FIGKORT.hog, fot: FOT, topp: TOPP, hojd: FH },
    vyer: { bord: vy(BORD), in: vy(IN), halv: vy(HALV) } }, null, 1) };
};
window.ready = Promise.resolve(true);
