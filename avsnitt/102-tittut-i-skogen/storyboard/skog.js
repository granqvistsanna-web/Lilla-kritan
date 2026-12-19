// 102 Tittut i skogen: skogen ur skogsprovet (produktion/three-rum/skogen-prov/skogen.js, Sanna 2026-12-18: "love this"), samma färger,
// träd och mark, som en modul så att storyboarden (scen.js) och scenen (grind 6) bygger samma skog. Ändra färgerna i provet och här samtidigt.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lad, djup, bild, urklipp } from '/produktion/three-rum/popupbok/uppslag.js';
const PI = Math.PI, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/';
const PAPPER = '#FAF8F2', KANT = '#FFFDF6', HIMMEL = '#CDE7F4';   // himlen ljusblå (Sanna 19/12: "make sky light blue")
export const HIMMEL_GRAD = [[0, '#B3D8EF'], [0.55, HIMMEL], [1, '#E2F1F7']];   // svag övergång uppifrån i bild: lite djupare blå överst, ljusare mot marken (Sanna 19/12: "add bit of gradient to sky"); fframes ritar samma i video.rs
const ton = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0'); }).join('');
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, f, ton(f, 0.1), ton(f, -0.1), n); return c; };   // en färg → krita med ljusa och mörka streck ton i ton

// ---- färgerna: allt på ett ställe, så att de går att prova om ----
const GRON = { nara: '#8AC63F', mitt: '#4DAE55', bak: '#2C9E82', stor: '#3FA65A' },   // nära gulgrönt, längre bort blågrönt
      BRUN = { nara: '#7B4A28', mitt: '#8A5A36', bak: '#8E6E58', stor: '#6E4022' },
      MARK = '#B7D985', DIS = ['#86C6B2', '#B9DDD0'];                                  // mossan, och de två raderna skog längst bort (ljusare ju längre bort)


// ---- ett klubbträd: tre runda klumpar på en stam, vit klistermärkeskant runt hela, den översta klumpen ljusast ----
function tradBild({ w = 720, h = 1320, stam = 0.27, sb = 0.15, gron, brun, kant = 13, fro = 1 }) {
  const c = duk(w, h), x = c.getContext('2d'); let r = fro * 7919; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const C = h * (1 - stam), mx = w / 2, b = sb * w, y0 = C * 0.88;
  const klump = [[0.79, 0.455], [0.5, 0.41], [0.215, 0.345]].map(([cy, rx]) => ({ cx: mx + (R() - 0.5) * 0.05 * w, cy: kant + cy * (C - kant), rx: rx * w - kant, ry: 0.215 * (C - kant) }));
  const delar = [q => { q.moveTo(mx - b / 2, y0); q.lineTo(mx + b / 2, y0); q.quadraticCurveTo(mx + b / 2, h * 0.93, mx + b * 0.72, h + 30); q.lineTo(mx - b * 0.72, h + 30); q.quadraticCurveTo(mx - b / 2, h * 0.93, mx - b / 2, y0); },
    ...klump.map(k => q => q.ellipse(k.cx, k.cy, k.rx, k.ry, 0, 0, 2 * PI))];
  x.fillStyle = x.strokeStyle = KANT; x.lineWidth = 2 * kant; x.lineJoin = 'round';
  for (const d of delar) { x.beginPath(); d(x); x.fill(); x.stroke(); }
  [brun, ton(gron, -0.1), gron, ton(gron, 0.1)].forEach((f, i) => { x.save(); x.beginPath(); delar[i](x); x.clip(); x.drawImage(krit(w, h, f), 0, 0); x.lineCap = 'round';
    if (!i) { x.strokeStyle = ton(brun, -0.25); x.globalAlpha = 0.45; x.lineWidth = w * 0.008;   // barken: några vågiga streck i en mörkare brun
      for (let k = 0; k < 4; k++) { const u = mx + (k - 1.5) * b * 0.24; x.beginPath(); for (let y = y0; y < h; y += 20) x.lineTo(u + 5 * Math.sin(y * 0.02 + k * 2), y); x.stroke(); } }
    else { const k = klump[i - 1]; x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = w * 0.011;   // lövstreck: en liten knippa ljusa streck uppe till vänster
      for (let j = 0; j < 6; j++) { const u = k.cx - k.rx * (0.6 - 0.09 * j), v = k.cy - k.ry * (0.1 + 0.25 * R()); x.beginPath(); x.moveTo(u, v); x.lineTo(u + w * 0.03, v - w * (0.05 + 0.03 * R())); x.stroke(); } }
    x.restore(); });
  return tex(c);
}
const TRAD = Object.fromEntries(['nara', 'mitt', 'bak'].map(n => [n, [1, 2].map(f => tradBild({ gron: GRON[n], brun: BRUN[n], fro: f, stam: 0.25 + 0.04 * f, kant: n === 'bak' ? 17 : 13 }))]));
TRAD.lag = [tradBild({ gron: GRON.mitt, brun: BRUN.mitt, fro: 3, stam: 0.16, w: 820, h: 1200 })];                       // lågt träd: kronan börjar i lammets höjd
TRAD.stor = [tradBild({ gron: GRON.stor, brun: BRUN.stor, fro: 4, stam: 0.6, sb: 0.34, w: 1340, h: 2700, kant: 11 })];   // det stora trädet: stammen är bredare än lammet, kronan bred nog att synas över skogen
// TRADPOS: var träden står ([sort, variant, höjd, x, z]); RAKNA = de tre träden i mitten som räknas (rad 09), i den ordning de räknas
export const TRADPOS = [['nara', 0, 1.75, -1.05, 4.7], ['nara', 1, 1.6, 1.2, 4.3], ['nara', 1, 1.85, -1.35, 3.5], ['nara', 0, 1.7, 1.05, 3.1], ['nara', 0, 1.6, -1.0, 2.4], ['nara', 1, 1.9, 1.45, 2.0],
  ['mitt', 0, 1.55, -0.95, 0.55], ['mitt', 1, 1.7, 1.6, 0.3], ['lag', 0, 1.1, -0.08, -0.42], ['mitt', 0, 1.45, 1.2, -0.5], ['mitt', 1, 1.5, -1.9, -0.2],
  ['bak', 0, 1.5, -1.25, -1.0], ['bak', 1, 1.6, 0.85, -1.15], ['bak', 1, 1.4, -0.45, -1.6], ['bak', 0, 1.55, 2.0, -1.5], ['bak', 0, 1.5, -2.5, -1.45], ['stor', 0, 3.0, 0.5, 0.07]];
export const RAKNA = [6, 8, 9];   // det vänstra mitt-trädet, det låga, det högra mitt-trädet
export { PAPPER, GRON };

export async function skogen(scen, kort) {
  { const c = duk(4, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); for (const [o, f] of HIMMEL_GRAD) g.addColorStop(o, f);
    x.fillStyle = g; x.fillRect(0, 0, 4, 512); scen.background = tex(c); }   // himlen: ljusblå med en svag övergång i bild, ingen krita och inga moln
  { const c = krit(2048, 1536, MARK, 0.5);   // inga långa streck: i kamerans låga vinkel blev de tunna vita repor
    const t = tex(c); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(5, 5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 1.5); scen.add(g); }
  
  // ---- skogen längst bort: två rader trädtoppar i en lång linje, utan vit kant (rena linjer i bakgrunden, 089) ----
  DIS.forEach((f, i) => { const bredd = 15, hojd = [0.78, 1.08][i], z = [-2.1, -2.9][i], per = [0.62, 0.8][i], W = 4096, H = Math.round(W * hojd / bredd), px = W / bredd, c = duk(W, H), x = c.getContext('2d');
    x.beginPath(); x.moveTo(0, H); for (let u = 0; u <= W; u += 6) { const a = u / px / per + i * 0.37; x.lineTo(u, (0.02 + 0.15 * (1 - Math.abs(Math.sin(PI * a)) ** 0.6) + 0.09 * (1 + Math.sin(0.83 * a + i * 2))) * px); } x.lineTo(W, H); x.closePath(); x.clip(); x.drawImage(krit(W, H, f, 0.5), 0, 0);
    const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(bredd, hojd), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5 })); m.customDepthMaterial = djup(map); m.position.set(0, SIDA + hojd / 2 - 0.01, z); scen.add(m); });
  const SAKER = TRADPOS.map(([n, v, h, x, z], i) => { const k = kort(TRAD[n][v], h, x, z); k.m.castShadow = k.m.receiveShadow = false; k.m.name = n === 'stor' ? 'stora trädet' : 'träd'; return { ...k, vajar: n === 'stor' ? 0 : 0.008, fas: i * 1.3 }; });
  // svamparna: enstaka svampar i stället för klasen (Sanna 19/12: "use singular mushrooms"); fågeln landar på den stora
  for (const [fil, h, x, z] of [[P + 'svamp.png', 0.12, -0.47, 0.19], [P + 'svamp.png', 0.07, -0.395, 0.23], [P + 'svamp.png', 0.05, -0.55, 0.235], [P + 'svamp.png', 0.09, 0.93, 0.2], [RQ + 'grastuvor/cut/tuva-bred.png', 0.09, 0.42, 0.17], [RQ + 'grastuvor/cut/tuva-hog.png', 0.1, -0.78, 0.3]])
    kort(await lad(fil), h, x, z).m.castShadow = false;
  // lev(t): träden vajar svagt. vick = [trädets nr i TRADPOS, k 0–1]: ett träd vickar till (räkningen, pipet bakom det)
  return { SAKER, lev(t, vick = []) { SAKER.forEach((k, i) => { const v = vick.find(([n]) => n === i); k.m.rotation.z = k.vajar * Math.sin(2 * PI * t / 4.5 + k.fas) + (v ? 0.05 * v[1] : 0); }); } };
}

// ---- fågeln: gula fågeln ur 087 (kropp, öga, främre och bakre vinge, två ben). Origo i fötterna. Delad med scener/skogen (grind 6), där delarna
// heter fågeln, vingen och vingen bak i GLB:n ----
export async function byggFagel(scen) { const D = RQ + 'fagel-gul/delar/', [kb, vb] = await Promise.all([bild(D + 'fagel-kropp.png'), bild(D + 'fagel-vinge.png')]), S = 0.17;
  const G = new THREE.Group(), B = new THREE.Group(); G.add(B); B.position.y = (928 - 512) / 1024 * S; scen.add(G);
  const ben = img => { const c = duk(1024, 1024), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#E07A1F';
    for (const x of [575, 650]) { q.lineWidth = 15; q.beginPath(); q.moveTo(x, 800); q.lineTo(x - 4, 905); q.stroke(); q.lineWidth = 11; for (const d of [-26, 0, 26]) { q.beginPath(); q.moveTo(x - 4, 905); q.lineTo(x - 4 + d + 12, 928); q.stroke(); } }
    q.drawImage(img, 0, 0); return c; };
  const kantad = (img, ton) => { const c = duk(1024, 1024), q = c.getContext('2d'), R = 13; for (let a = 0; a < 24; a++) q.drawImage(img, R * Math.cos(a * PI / 12), R * Math.sin(a * PI / 12));
    q.globalCompositeOperation = 'source-in'; q.fillStyle = '#FFFDF6'; q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'source-over';
    const t = duk(1024, 1024), w = t.getContext('2d'); w.drawImage(img, 0, 0); if (ton) { w.globalCompositeOperation = 'multiply'; w.fillStyle = ton; w.fillRect(0, 0, 1024, 1024); w.globalCompositeOperation = 'destination-in'; w.drawImage(img, 0, 0); }
    q.drawImage(t, 0, 0); return tex(c); };
  const yta = (map, px, py, z) => { const g = new THREE.PlaneGeometry(S, S); g.translate((512 - px) / 1024 * S, (py - 512) / 1024 * S, 0); const m = new THREE.Mesh(g, urklipp(map));
    Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.12 }); m.customDepthMaterial = djup(map); m.position.set((px - 512) / 1024 * S, (512 - py) / 1024 * S, z); B.add(m); return m; };
  const BAK = yta(kantad(vb, '#E8A04A'), 560, 470, -0.006), VINGE = yta(kantad(vb), 528, 512, 0.004); yta(kantad(ben(kb)), 512, 512, 0);
  const e = duk(1024, 1024), q = e.getContext('2d'); q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(717, 370, 23, 27, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(709, 359, 8, 0, 7); q.fill();
  yta(tex(e), 717, 370, 0.002);
  G.name = 'fågeln'; VINGE.name = 'vingen'; BAK.name = 'vingen bak';
  return { G, VINGE, BAK, S };
}