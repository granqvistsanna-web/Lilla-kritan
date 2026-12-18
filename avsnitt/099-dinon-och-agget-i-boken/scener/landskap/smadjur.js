// De små dinosaurierna på fyra ben (Sanna 2026-12-17: "dinos on all fours like mouse on all fours", som mus-fyra i 078 och 085).
// 078:s storyboard/djur.js (verktyg/djur_rund.py-riggen ritad på en duk), plus det 099 behöver: färgen byts med nyansen (en bild i fem färger),
// ingen nos om riggen inte har någon, en liggande sovpose i kod (benen in under kroppen, huvudet ner) och var hatten sitter.
// Riggen läses ur assets/rekvisita/<n>-fyra/<n>-rigg.json, så den nya konsten (dino-fyra) byts genom att byta n.
//   const D = await smadjur(scen, 'dino', 0.11, KSKUGGA, { farg: '#F2CB4E', bas: '#2FB5A8' });  D.satt([x, z, y], { hoger, oga, mun, hg, ned, ben: [a, b], svans, oron, ligg })
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, urklipp, djup, skugga } from '/produktion/three-rum/popupbok/uppslag.js';
const GR = Math.PI / 180, M = '#2B2523', MUN = '#2B1D1D';   // munnen mörk och tydlig som i prov-dalen.jpg (huvudsessionen 17/12)

const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0;
  if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, s, l]; };
const rgb = (h, s, l) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// byter nyansen på de mättade pixlarna nära basfärgen (kort.html farga); grå, ljusa och mörka delar (magen, kanten, ögonen) behåller sin färg. Kinderna ritas i kod
export function farga(img, farg, bas) {
  const c = duk(img.width, img.height), q = c.getContext('2d'); q.drawImage(img, 0, 0); if (!farg || farg === bas) return c;
  const b = hsl(...hex(bas)), m = hsl(...hex(farg)), d = q.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 10) continue; const [h, s, l] = hsl(a[i], a[i + 1], a[i + 2]); if (s < 0.18 || l < 0.3 || Math.abs(((h - b[0] + 540) % 360) - 180) > 48) continue;
    const [r, g, bb] = rgb(m[0], Math.min(1, s * m[1] / b[1]), Math.max(0, Math.min(0.97, l + (m[2] - b[2])))); a[i] = r; a[i + 1] = g; a[i + 2] = bb; }
  q.putImageData(d, 0, 0); return c;
}
// vit kant runt allt som är ritat på duken c (Sanna 2026-12-17: "add white outline to babies"): silhuetten 16 gånger runt i r px, vit, under bilden
const KANT = '#FFFDF6', kantDukar = new Map();
function vitKant(c, r) { const k = `${c.width}x${c.height}`; if (!kantDukar.has(k)) kantDukar.set(k, [duk(c.width, c.height), duk(c.width, c.height)]);
  const [A, V] = kantDukar.get(k), a = A.getContext('2d'), v = V.getContext('2d'), q = c.getContext('2d');
  a.clearRect(0, 0, c.width, c.height); a.drawImage(c, 0, 0); v.clearRect(0, 0, c.width, c.height);
  for (let i = 0; i < 16; i++) v.drawImage(A, r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8));
  v.globalCompositeOperation = 'source-in'; v.fillStyle = KANT; v.fillRect(0, 0, c.width, c.height); v.globalCompositeOperation = 'source-over';
  q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.drawImage(V, 0, 0); q.drawImage(A, 0, 0); q.restore(); return c; }
const ruta = img => { const c = duk(1024, 1024), x = c.getContext('2d'); x.drawImage(img, 0, 0); const a = x.getImageData(0, 0, 1024, 1024).data; let x0 = 1024, x1 = 0, y0 = 1024, y1 = 0;
  for (let y = 0; y < 1024; y++) for (let u = 0; u < 1024; u++) if (a[(y * 1024 + u) * 4 + 3] > 128) { x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { x0, x1, y0, y1 }; };

export async function smadjur(scen, n, h, KSKUGGA, { farg, bas = '#5CD3D0', kind, sovBredd = 0.175 } = {}) {
  const map = `/assets/rekvisita/${n}-fyra/`, rig = await (await fetch(`${map}${n}-rigg.json`)).json(), P = rig.delar;
  if (kind) rig.kind_farg = kind;   // den rosa får mörkare kinder, annars syns de inte mot kroppen
  const RA = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(map + (d === 'body' ? rig.kropp : P[d].fil))])));
  const IM = Object.fromEntries(Object.entries(RA).map(([d, i]) => [d, farga(i, farg, rig.bas ?? bas)]));
  const C = duk(1200, 1100), q = C.getContext('2d'), T = tex(C), OX = 88, OY = 110;   // fötterna på y = 960 i riggen, luft för öronen och svansen
  const R = Object.fromEntries(Object.entries(RA).map(([d, i]) => [d, ruta(i)])), topp = Math.min(...Object.values(R).map(r => r.y0));
  const x0 = Math.min(...Object.values(R).map(r => r.x0)), x1 = Math.max(...Object.values(R).map(r => r.x1)), mitt = (x0 + x1) / 2;
  const s = h / (960 - topp), bredd = (x1 - x0) * s, g = new THREE.PlaneGeometry(1200 * s, 1100 * s); g.translate((600 - OX - mitt) * s, (960 + OY - 550) * s, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(T))); m.customDepthMaterial = djup(T); m.visible = false; scen.add(m);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(bredd * 1.05, h * 0.32), KSKUGGA); sk.rotation.x = -Math.PI / 2; sk.position.y = 0.0012; sk.renderOrder = 1; m.add(sk);
  const HV = R.huvud, hatt = [((HV.x0 + HV.x1) / 2 - mitt) * s, (960 - HV.y0) * s];   // huvudets topp (världen, från fotens mitt, vänd åt vänster)
  const benH = Math.max(...rig.lager.filter(d => d.startsWith('ben')).map(d => R[d].y1 - R[d].y0)) * s;   // benens längd: så mycket sjunker den när den ligger
  // inget genom marken (kontrollen 2026-12-18: magen gick 141 px ner i gräset när den låg): kortet sjunker bara tills det lägsta som inte är ben
  // (magen, svansen, huvudet, med den vita kanten 16 px) vilar på marken. Benen dras ändå upp som förut, bakom kroppen
  const sjunk = Math.min(benH * 0.9, Math.max(0, 960 - (Math.max(...rig.lager.filter(d => !d.startsWith('ben')).map(d => R[d].y1)) + 16)) * s);
  const ell = (x, y, a, b, f) => { q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); }, vrid = (p, v) => { q.translate(...p); q.rotate(v * GR); q.translate(-p[0], -p[1]); };
  function huvud({ oga = 'oppen', mun = 'le', hg = 0, ned = 0, oron = [0, 0] }) {
    q.save(); q.translate(0, ned); vrid(P.huvud.vridpunkt, hg);
    for (const d of ['ora-1', 'ora-2'].filter(d => P[d])) { q.save(); vrid(P[d].vridpunkt, oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [x, y, r] of rig.kinder || []) { const G = q.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, rig.kind_farg + 'AA'); G.addColorStop(0.6, rig.kind_farg + '66'); G.addColorStop(1, rig.kind_farg + '00'); ell(x, y, r, r * 0.78, G); }
    q.lineCap = q.lineJoin = 'round'; q.strokeStyle = M;
    for (const [x, y, r] of rig.oga) {
      if (oga === 'glad' || oga === 'blund') { q.lineWidth = r * 0.5; q.beginPath(); if (oga === 'glad') q.arc(x, y + r * 0.5, r, 1.12 * Math.PI, 1.88 * Math.PI); else q.arc(x, y - r * 0.4, r, 0.12 * Math.PI, 0.88 * Math.PI); q.stroke(); continue; }
      const k = oga === 'stor' ? 1.2 : 1; ell(x, y, r * k, r * 1.12 * k, M); ell(x + (m.scale.x < 0 ? 1 : -1) * r * 0.35, y - r * 0.4, r * 0.32 * k, r * 0.32 * k, 'rgba(255,255,255,0.9)'); }
    if (rig.nos) { const [nx, ny, nr] = rig.nos; ell(nx, ny, nr, nr * 0.8, rig.nos_farg); q.strokeStyle = 'rgba(70,20,20,0.28)'; q.lineWidth = 4; q.stroke(); ell(nx - nr * 0.2, ny - nr * 0.32, nr * 0.25, nr * 0.17, 'rgba(255,255,255,0.45)'); }
    const [mx, my, w] = rig.mun; q.strokeStyle = MUN; q.lineWidth = w * 0.085; q.beginPath();
    if (mun === 'o' || mun === 'gap') ell(mx, my + 6, w * 0.22, w * 0.27, MUN);
    else { q.moveTo(mx - w / 2, my - 4); q.quadraticCurveTo(mx, my + 18, mx + w / 2, my - 4); q.stroke(); }
    q.restore();
  }
  let forra = '';
  // ligg 0–1: benen in under kroppen, kortet sjunker benens längd, huvudet lite ner (sover, rad 28–33)
  function satt(p, st = {}) {
    m.visible = !!p; if (!p) return; const [x, z, y = 0] = p, ligg = st.ligg || 0; m.position.set(x, SIDA + y - ligg * sjunk, z); m.scale.x = st.hoger ? -1 : 1;
    const nyckel = JSON.stringify([m.scale.x, st.oga, st.mun, st.hg, st.ned, st.ben, st.svans, st.oron, ligg]); if (nyckel === forra) return; forra = nyckel;   // samma bild: rita inte om
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 1200, 1100); q.setTransform(1, 0, 0, 1, OX, OY); const ben = st.ben || [0, 0]; let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud({ ...st, ned: (st.ned || 0) + ligg * 18 }); klar = true; } continue; }
      q.save(); if (d.startsWith('ben')) q.translate(0, -26 * (d === 'ben-1' || d === 'ben-4' ? ben[0] : ben[1]) - ligg * benH / s * 0.9); else if (d === 'svans') vrid(P.svans.vridpunkt, st.svans || 0);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    vitKant(C, 16);
    T.needsUpdate = true;
  }
  // sovbilden (cut/<n>-sover.png, Sanna 17/12): hoprullad på sidan, huvudet till vänster, ögonen stängda i bilden, egen basfärg #6AD6D2.
  // Hela bilden sovBredd bred; den lägsta punkten (y 959) och figurens mitt (x 511,5) i origo. Kinderna ritas om med kind (den rosa)
  let zz = null; const sf = `${map}cut/${n}-sover.png`;
  if ((await fetch(sf, { method: 'HEAD' })).ok) {
    const c = farga(await bild(sf), farg, '#6AD6D2'), x = c.getContext('2d');
    if (kind) for (const [u, v, a, b] of [[158, 843, 40, 32], [452, 737, 41, 34]]) { const G = x.createRadialGradient(u, v, 0, u, v, a); G.addColorStop(0, kind + 'AA'); G.addColorStop(0.6, kind + '66'); G.addColorStop(1, kind + '00');
      x.fillStyle = G; x.beginPath(); x.ellipse(u, v, a, b, 0, 0, 7); x.fill(); }
    vitKant(c, 14);
    const T2 = tex(c), k = sovBredd / 1024, g2 = new THREE.PlaneGeometry(sovBredd, sovBredd); g2.translate(0.5 * k, (959 - 512) * k, 0);
    zz = skugga(new THREE.Mesh(g2, urklipp(T2))); zz.customDepthMaterial = djup(T2); zz.visible = false; scen.add(zz);
  }
  // sover: [x, z, y (lägsta punkten), andning] eller null
  function sov(p) { if (!zz) return; zz.visible = !!p; if (!p) return; const [x, z, y, a = 1] = p; zz.position.set(x, SIDA + y, z); zz.scale.set(1 + (a - 1) * 0.4, a, 1); }
  return { m, satt, s, bredd, hatt, sk, sov, harSov: !!zz, zz };
}
