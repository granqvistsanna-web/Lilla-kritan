// 099 Dinon och ägget, grind 6: hela scenen i dinodalen (dalen.js, oförändrad), utan bok, som 100: titeln i himlen och kameran ner (rad 01–02),
// kritringen runt lila dinon sist (rad 33). Raderna, vyerna, läget (LAGE) och ljuset är storyboardens (../../storyboard/rader.mjs och scen.js).
// Lila dinon är v2-riggen (dinon-disa) på sitt kort (figurKort). Ägget, de nio andra äggen, skalen och de tio små dinosaurierna är egna kort
// (färgerna och äggets prickar som storyboardens kort.html). Allt är handtajmat och räknas ur t, så seek(t) ger samma bild var filmen än börjar.
// Inget går genom något: ägget rullar på marken och på bron (yta()), lila dinon går bara på gräset och på bron, de små hoppar över boets kant
// och över varandra (bågarna räknade så att foten är över kanten där de passerar), och ordningen ut ur och in i boet går bakifrån.
//   node avsnitt/099-dinon-och-agget-i-boken/scener/render.mjs avsnitt/099-dinon-och-agget-i-boken/scener/boken 30 56 70
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, kortmotor, figurKort, renaOgon, kritan,
  urklipp, djup, skugga, ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { dalen } from './dalen.js';
import { smadjur } from './smadjur.js';

const RM = await import('./rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, DURATION, ROSTMAPP } = RD, { MATTA, LAGE, ROST } = RM;
const MS = id => S(id) + RR[id].malin[0][1], ME = id => MS(id) + ROST[RR[id].malin[0][0] - 1][1];   // radens replik: början, slut
const PI = Math.PI, SC = scenen(), { scen, cam } = SC, R_ = '/assets/rekvisita/', Y0 = SIDA;
window.SCEN = scen; window.CAM = cam;   // fframes: produktion/fframes-bok/exportera-scen.mjs sparar scenen som GLB
const { BRO: BL, BO, DINO } = LAGE;
const ease = u => (u = k01(u), 0.6 * u + 0.4 * mjuk(u));   // jämn fart med mjuka ändar (gång, puttandet)

// ---- världen (dalen.js) och titeln i himlen ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['16,62,44', 0.42, 0.16], mjuk: true });
const DAL = await dalen(scen, kort); window.FF_BILDER = { 'långhalsen blund': DAL.LANG.blund };
const TITEL = await titeln(scen, 'Dinon och ägget', 0.5, '#7A4FB5', 3); TITEL.G.position.set(0, Y0 + 3.0, -3.0);

// ---- korten: plan(bild, höjd, dy) med origo i dy (h/2 = foten, 0 = mitten), en kontaktskugga som följer med ----
function plan(map, h, dy, namn) { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h); g.translate(0, dy, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(map))); m.customDepthMaterial = djup(map); m.name = namn; m.visible = false; scen.add(m); return m; }
const byt = (m, map) => { if (m.material.map !== map) { m.material.map = map; m.customDepthMaterial.map = map; } };
function fotskugga(w) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.35, Math.min(0.09, 0.035 + w * 0.22)), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; f.visible = false; scen.add(f); return f; }
const skuggaVid = (f, syns, x, z, h = 0) => { f.visible = syns && h < 0.05; if (f.visible) { f.position.set(x, Y0 + 0.0009, z + 0.004); f.scale.setScalar(1 - h * 8); } };
const mork = (h, k) => `rgb(${[1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k))).join(',')})`;   // siffran i den lillas färg, lite mörkare
const ljus = (h, k) => `rgb(${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).map(v => Math.round(v + (255 - v) * k)).join(',')})`;

// ---- bron (kritans teckning 2): kortet som storyboarden, däcket (bågens ovansida) som 100:s bana.mjs ----
const BROIMG = await bild(R_ + 'bro-tra/cut/bro-tra.png'), BROT = tex(trim(BROIMG));
const BH = BL.w * 751 / 1672, BROK = kort(BROT, BH, BL.x, BL.z); BROK.m.name = 'bron';
const DACK = (752 - 337) * BH / 751, BRO0 = BL.x - BROK.w / 2, BRO1 = BL.x + BROK.w / 2;
const dackPx = x => 753 - 415 * Math.sin(PI * (x - 1) / 1672) ** 0.7;
// fötterna på bron (z ≈ BL.z + 0,03): plankornas ovansida, 0,032 under bågens topp i mitten och 0 vid ändarna
const yta = x => { const px = (x - BRO0) / BROK.w * 1673; return px <= 1 || px >= 1673 ? 0 : Math.max(0, (753 - dackPx(px)) * BH / 751) * (1 - 0.032 / DACK); };

// ---- boet: bakre kortet och den främre kanten (storyboardens bo(): boet framför det som ligger i det) ----
// dinobo-4, jordboet (Sanna 2026-12-17: "i like this dinobo-4-scene-01-v1", "Yes, swap it in"; förut dinobo-2): hela bilden 0,62 bred i dalen (sovarna 0,175),
// gropens öppning ellipsen (BEX, BEY) rx BERX ry BERY i bilden. trim() flyttar bilden BM px (bilden går ut till kanten, så −1).
// BC, BYC, BRY: skålens mitt (från BO.x), höjd över marken och halva höjd i världen.
const BF = 190, BEX = 1160 + BF, BEY = 345, BERX = 690, BERY = 190;   // BF: duken är breddad åt båda håll för kullens fot
// boet står i marken (Sanna 2026-12-18: "placement of nest ... looks lifted from ground"): bilden är en jordkulle sedd snett uppifrån, och under dess
// sidor syntes gräset, så att den svävade som en skiva. Jorden fylls ut under sidorna ner till marken (en kulle med fot), den vita kanten följer
// kullens sidor men inte foten, och grästuvor står framför foten. Förut togs bara den vita kanten bort längs botten (utanVitBotten).
const iMarken = c0 => { const w = c0.width, H = c0.height, W = w + 2 * BF, YT = 470, h = H - YT, c = duk(W, H), x = c.getContext('2d');
  // bilden utan sin vita kant nedanför sidornas spetsar, där jorden tar vid: vitt intill bildens kant, och 2 px till (den ljusa randen)
  const b = duk(w, H), bx = b.getContext('2d'); bx.drawImage(c0, 0, 0); const d = bx.getImageData(0, YT, w, h), a = d.data, bort = new Uint8Array(w * h);
  const ute = (u, v) => u < 0 || u >= w || v >= h || a[(v * w + u) * 4 + 3] < 128;
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { const i = (v * w + u) * 4, mn = Math.min(a[i], a[i + 1], a[i + 2]), mx = Math.max(a[i], a[i + 1], a[i + 2]);
    if (mn > 195 && mx - mn < 45 && (ute(u, v + 40) || ute(u, v + 85) || ute(u - 40, v) || ute(u + 40, v) || ute(u - 28, v + 28) || ute(u + 28, v + 28))) bort[v * w + u] = 1; }
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { let r = 0; for (let q = -2; q <= 2 && !r; q++) for (let p = -2; p <= 2 && !r; p++) r = bort[Math.min(h - 1, Math.max(0, v + q)) * w + Math.min(w - 1, Math.max(0, u + p))]; if (r) a[(v * w + u) * 4 + 3] = 0; }
  bx.putImageData(d, 0, YT);
  // fotens färg är kullens egen (Sanna 2026-12-18: "match the nest's new foot to the painted mound so there is no tone step"): det bruna strax ovanför
  // bildens nedre kant, kolumn för kolumn och utjämnat åt sidorna. Bildens nedersta bit, med den mörka konturen, tonas ut över foten
  const D = bx.getImageData(0, 0, w, H), p = D.data, TON = 34, kol = [];
  for (let u = 0; u < w; u++) { let e = H - 1; while (e > YT && p[(e * w + u) * 4 + 3] < 128) e--; const f = Math.min(TON, 0.6 * (e - YT)), s = [0, 0, 0]; let n = 0;
    for (let v = Math.max(0, e - TON - 40); v < e - TON; v++) { const i = (v * w + u) * 4; if (p[i + 3] > 200 && p[i] > p[i + 1] + 18 && p[i + 1] > p[i + 2] + 8) { n++; for (let k = 0; k < 3; k++) s[k] += p[i + k]; } }
    kol[u] = n > 6 ? s.map(q => q / n) : null;
    if (f > 1) for (let v = Math.ceil(e - f); v < H; v++) { const k = Math.max(0, (e - v) / f); p[(v * w + u) * 4 + 3] *= k * k * (3 - 2 * k); } }
  bx.putImageData(D, 0, 0);
  for (let u = 1; u < w; u++) kol[u] ||= kol[u - 1]; for (let u = w - 2; u >= 0; u--) kol[u] ||= kol[u + 1];
  const jamn = u => { const s = [0, 0, 0]; let n = 0; for (let q = Math.max(0, u - 60); q <= Math.min(w - 1, u + 60); q += 4) { n++; for (let k = 0; k < 3; k++) s[k] += kol[q][k]; } return `rgb(${s.map(q => Math.round(q / n))})`; };
  // kullens fot: från sidornas spetsar ut och ner till marken
  const fot = ut => { x.beginPath(); x.moveTo(BF + 30, 470); x.bezierCurveTo(BF - 40 - ut, 500 - ut, BF - 118 - ut, 640, BF - 150 - ut, H); x.lineTo(W - BF + 162 + ut, H); x.bezierCurveTo(W - BF + 126 + ut, 650, W - BF + 44 + ut, 508 - ut, W - BF - 30, 470); x.closePath(); };
  x.fillStyle = '#FFFFFF'; fot(16); x.fill();
  x.save(); fot(0); x.clip(); for (let X = 0; X < W; X += 4) { x.fillStyle = jamn(Math.min(w - 1, Math.max(0, X - BF))); x.fillRect(X, 0, 5, H); }
  // målade drag och korn som i bilden, så att foten inte blir slät
  let r2 = 5; const s2 = () => (r2 = (r2 * 16807) % 2147483647) / 2147483647; x.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const u = s2() * W, v = YT + 20 + s2() * h, l = 70 + 170 * s2(); x.strokeStyle = i % 2 ? 'rgba(226,182,134,0.13)' : 'rgba(96,58,32,0.12)'; x.lineWidth = 8 + 16 * s2();
    x.beginPath(); x.moveTo(u - l / 2, v); x.quadraticCurveTo(u, v + 14 * (s2() - 0.5), u + l / 2, v + 10 * (s2() - 0.5)); x.stroke(); }
  const kn = duk(128, 128), kx = kn.getContext('2d'), kd = kx.createImageData(128, 128); for (let i = 0; i < kd.data.length; i += 4) { const n = s2(); kd.data[i] = kd.data[i + 1] = kd.data[i + 2] = n > 0.5 ? 255 : 0; kd.data[i + 3] = 44 * Math.abs(n - 0.5); }
  kx.putImageData(kd, 0, 0); x.save(); x.scale(4, 4); x.fillStyle = x.createPattern(kn, 'repeat'); x.fillRect(0, 0, W / 4, H / 4); x.restore();
  const g = x.createLinearGradient(0, 560, 0, H); g.addColorStop(0, 'rgba(92,56,30,0)'); g.addColorStop(1, 'rgba(92,56,30,0.16)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(120,76,46,0.5)'; x.lineWidth = 7; for (const [u, v, l] of [[60, 640, 46], [120, 730, 60], [36, 760, 40], [W - 70, 650, 50], [W - 150, 740, 64], [W - 40, 770, 40]]) { x.beginPath(); x.moveTo(u - l / 2, v); x.quadraticCurveTo(u, v + 9, u + l / 2, v - 3); x.stroke(); }
  x.restore();
  x.drawImage(b, BF, 0);
  // grästuvor framför foten, i markens gröna
  let r = 11; const sl = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 10; i++) { const u = BF - 130 + (w + 270) * (i + 0.2 + 0.6 * sl()) / 10, n = 3 + i % 3;
    for (let j = 0; j < n; j++) { const v = (j - (n - 1) / 2) * 0.3 + (sl() - 0.5) * 0.2, l = (i % 9 < 2 ? 95 : 60) + 60 * sl(); x.fillStyle = ['#62BE55', '#4FAC48', '#7FD06C', '#3F9440'][(i + j) % 4];
      x.save(); x.translate(u + j * 18 - n * 9, H + 4); x.rotate(v); x.beginPath(); x.moveTo(-15, 0); x.quadraticCurveTo(-5, -l * 0.6, 0, -l); x.quadraticCurveTo(8, -l * 0.6, 15, 0); x.closePath(); x.fill(); x.restore(); } }
  return c; };
const BOIMG = await bild(R_ + 'dinobo/cut/dinobo-4.png'), BOTC = iMarken(trim(BOIMG)), BOT = tex(BOTC), BOPX = 0.62 / BOIMG.width, BOH = BOTC.height * BOPX, BM = -1;
const BC = (BEX - BM - BOTC.width / 2) * BOPX, BYC = (BOTC.height - (BEY - BM)) * BOPX, BRY = BERY * BOPX;
const BOK = kort(BOT, BOH, BO.x, BO.z); BOK.m.name = 'boet';
// jordfläcken runt boet (Sanna 2026-12-17: "add some brown ground around the nest"): brun krita i mjuka fläckar med ojämn kant, platt på marken,
// under kontaktskuggorna (renderOrder 0, y 0,0005), lite längre fram än bak så att den syns framför boet
const JORD = (() => { const W = 1024, H = 420, c = duk(W, H), x = c.getContext('2d'); let r = 7; const slump = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 140; i++) { const v = slump() * 2 * PI, k = Math.sqrt(slump()), u = W / 2 + Math.cos(v) * k * W * 0.4, w = H / 2 + Math.sin(v) * k * H * 0.36, s = 30 + 60 * slump() * (1.2 - k);
    x.fillStyle = ['rgba(150,104,66,0.30)', 'rgba(176,128,84,0.28)', 'rgba(128,88,56,0.26)', 'rgba(190,146,98,0.24)'][i % 4]; x.beginPath(); x.ellipse(u, w, s * 1.6, s * 0.9, slump() * 0.6 - 0.3, 0, 7); x.fill(); }
  const g = x.getImageData(0, 0, W, H), a = g.data; for (let i = 0; i < a.length; i += 4) { const n = slump(); a[i + 3] *= 0.8 + 0.25 * n; if (n > 0.93) a[i + 3] *= 0.4; } x.putImageData(g, 0, 0);
  x.globalCompositeOperation = 'destination-in'; const e = x.createRadialGradient(0, 0, 0, 0, 0, W / 2); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.7, 'rgba(0,0,0,0.9)'); e.addColorStop(1, 'rgba(0,0,0,0)');
  x.save(); x.translate(W / 2, H / 2); x.scale(1, H / W); x.fillStyle = e; x.fillRect(-W / 2, -W / 2, W, W); x.restore();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.39), new THREE.MeshLambertMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.rotation.x = -PI / 2; m.position.set(BO.x, Y0 + 0.0005, BO.z + 0.06); m.receiveShadow = true; m.renderOrder = 0; m.name = 'jorden runt boet'; scen.add(m); return m; })();
const BOFRAM = (() => { const c = duk(BOTC.width, BOTC.height), x = c.getContext('2d'); x.drawImage(BOTC, 0, 0); x.globalCompositeOperation = 'destination-out';   // kanten: boet utanför skålen, under dess mittlinje
  x.fillRect(0, 0, c.width, BEY - BM); x.beginPath(); x.ellipse(BEX - BM, BEY - BM, BERX, BERY, 0, 0, 7); x.fill(); return tex(c); })();
const BOF = kort(BOFRAM, BOH, BO.x, BO.z + 0.05, { flik: false }); BOF.m.name = 'boets kant'; BOF.m.castShadow = false;
// framkanten ligger 0,05 framför boet (det som ligger i skålen hamnar emellan). Den skalas runt kameran varje bildruta, så att den täcker exakt
// boets egna bildpunkter: annars förskjuts den när kameran tittar ner, och kvistarna syns dubbelt i ett hack vid skålens mittlinje.
const kantPaBoet = () => { const C = cam.position, s = (C.z - BOF.z) / (C.z - BO.z); BOF.m.position.copy(BOK.m.position).sub(C).multiplyScalar(s).add(C); BOF.m.scale.setScalar(s); };
// ---- hur många små: ANTAL styr äggen i boet, raderna, ledet, sovplatserna och räkningen (Sanna 2026-12-17: "maybe we should do 5 max").
// SH: de smås höjd (huvudsessionen 2026-12-17: ca 0,11, förut 0,085). Avstånden räknas ur SH.
const ANTAL = 5, SH = 0.135, SMHOJD = SH;
// platserna i boet [dx, äggets botten]. 10: kort.html IBO (bakre raden 0–4, främre 5–9); 5: tre bak, två fram. z: varje plats sitt eget djup
const IBO = ANTAL === 10 ? [[-0.173, 0.173], [-0.087, 0.18], [0.0, 0.183], [0.087, 0.18], [0.173, 0.173], [-0.135, 0.128], [-0.045, 0.132], [0.045, 0.132], [0.135, 0.128], [0.0, 0.105]]
  : [[BC - 0.123, BYC - 0.5 * BRY], [BC - 0.041, BYC - 0.38 * BRY], [BC + 0.041, BYC - 0.38 * BRY], [BC + 0.123, BYC - 0.5 * BRY], [BC, BYC - 1.27 * BRY]];   // fem i dinobo-2: rosa, gul, orange, blå bak; turkos (det burna) fram, nedre delen bakom kanten
const BAK = ANTAL === 10 ? 5 : 4;   // platserna 0 … BAK − 1 är bakre raden
const zs = s => BO.z + 0.004 + 0.0022 * s;
const CS = ANTAL === 10 ? 5 : 4, TVA = ANTAL === 10 ? 2 : 1;   // det burna ägget (främre raden, närmast lila dinon) och det som kläcks som nummer två
// färgerna (kort.html): det burna ägget är turkost (0), nummer två gult (1), de andra i tur och ordning
const FARG = (ANTAL === 10 ? ['#2FB5A8', '#F2CB4E', '#F28DB2', '#F29A4A', '#A98BE0', '#6CC04A', '#4F8FE0', '#E8584B', '#C49A6C', '#8ED9C0'] : ['#2FB5A8', '#F2CB4E', '#F28DB2', '#F29A4A', '#4F8FE0']);
const FARGI = ANTAL === 5 ? [2, 1, 3, 4, 0] : (() => { const f = Array(ANTAL), r = [...Array(ANTAL).keys()].slice(2); f[CS] = 0; f[TVA] = 1; for (let s = 0; s < ANTAL; s++) if (f[s] == null) f[s] = r.shift(); return f; })();

// ---- äggen: agg-abc med en svag ton av dinon inuti och prickar i dess färg (kort.html), spricka och skalhalvor i kod ----
const AGGI = await bild(R_ + 'agg-abc/cut/agg-abc.png'), AH = 0.12, BAH = ANTAL === 10 ? 0.084 : 0.108, AK = BAH / AH;   // fem: det burna 0,12, de i boet 0,108, så att en liten får plats i ett (storyboarden 17/12)
const PRICKAR = [[230, 260, 34], [400, 210, 26], [330, 420, 40], [180, 520, 28], [450, 540, 32], [300, 650, 26], [470, 360, 22]];
const ZZ = [[0, 470], [40, 470], [120, 420], [190, 480], [270, 410], [350, 480], [430, 415], [510, 475], [585, 430], [620, 430]];
function aggDuk(c, spricka) { const d = duk(620, 834), x = d.getContext('2d'); x.drawImage(AGGI, 0, 0);
  x.save(); x.beginPath(); x.ellipse(310, 440, 292, 392, 0, 0, 7); x.clip(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.95; x.fillStyle = ljus(FARG[c], 0.18);   // Sanna 2026-12-17: "better contrast with egg and dinos" (förut 0,85 / 0,4)
  x.fillRect(0, 0, 620, 834); x.restore();
  x.fillStyle = mork(FARG[c], 0.28); x.globalAlpha = 0.95; for (const [u, v, r] of PRICKAR) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); } x.globalAlpha = 1;
  if (spricka) { x.strokeStyle = '#3a2a20'; x.lineWidth = 16; x.lineJoin = 'round'; x.beginPath(); ZZ.slice(1, -1).forEach(([u, v]) => x.lineTo(u, v)); x.stroke(); }
  x.globalCompositeOperation = 'destination-in'; x.drawImage(AGGI, 0, 0); return d; }
function halva(src, upp) { const d = duk(620, 834), x = d.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'destination-in';
  x.beginPath(); ZZ.forEach(([u, v]) => x.lineTo(u, v)); if (upp) { x.lineTo(620, 0); x.lineTo(0, 0); } else { x.lineTo(620, 834); x.lineTo(0, 834); } x.fill();
  x.globalCompositeOperation = 'source-atop'; x.strokeStyle = '#FFFDF6'; x.lineWidth = 24; x.lineJoin = 'round'; x.beginPath(); ZZ.slice(1, -1).forEach(([u, v]) => x.lineTo(u, v)); x.stroke(); return d; }
const AGGT = FARG.map((_, c) => { const d = aggDuk(c); return { duk: d, hel: tex(d), spr: tex(aggDuk(c, true)), topp: tex(halva(d, true)), botten: tex(halva(d, false)) }; });
const AGG = IBO.map((_, s) => { const c = AGGT[FARGI[s]]; return { egg: plan(c.hel, AH, 0, 'ägg ' + s), topp: plan(c.topp, AH, 0, 'skal ' + s), botten: plan(c.botten, AH, 0, 'skalbotten ' + s) }; });
const EA = AH / 2 * 620 / 834, EB = AH / 2;   // äggets halva bredd och höjd i världen
const stod = (th, k = 1) => k * Math.hypot(EA * Math.sin(th), EB * Math.cos(th));   // ellipsens mitt över marken när den ligger vriden th
const AGGSKUGGA = fotskugga(2 * EA); AGGSKUGGA.name = 'äggets skugga';
// fframes: äggens spruckna bilder följer med exporten (FF_BILDER)
AGGT.forEach((a, c) => { window.FF_BILDER['ägg spricka ' + c] = a.spr; }); window.FF_BILDER['ägg hel 0'] = AGGT[0].hel;

// ---- de små: på fyra ben (smadjur.js, mus-fyra-riggen ur verktyg/djur_rund.py), en bild i ANTAL färger. Riggen: dino-fyra när huvudsessionens
// konst finns (assets/rekvisita/dino-fyra/dino-rigg.json), annars mus-fyra som platshållare. Vända åt vänster, mot lila dinon; speglas aldrig
const SMN = (await fetch('/assets/rekvisita/dino-fyra/dino-rigg.json', { method: 'HEAD' })).ok ? 'dino' : 'mus';
// Sanna 2026-12-18 (1:57): "a bit paler colors": ungarna 30 % mot vitt (äggen och siffrorna behåller FARG)
const blek = (h, k = 0.3) => '#' + [1, 3, 5].map(j => Math.round(parseInt(h.slice(j, j + 2), 16) * (1 - k) + 255 * k).toString(16).padStart(2, '0')).join('');
const SMA = await Promise.all(FARG.map(farg => smadjur(scen, SMN, SH, KSKUGGA, { farg: blek(farg), kind: farg === '#F28DB2' ? '#E0607A' : undefined })));
SMA.forEach((D, i) => { D.m.name = 'lilla dinon ' + (i + 1); D.sk.name = 'skugga lilla dinon ' + (i + 1); if (D.zz) D.zz.name = 'sover ' + (i + 1); });
const SB = Math.max(...SMA.map(D => D.bredd));   // de smås bredd: raden och ledet räknas ur den (de är bredare än höga)
const slotAv = i => FARGI.indexOf(i);   // den lilla dinon i (färg i) kläcks på platsen slotAv(i)

// ---- lila dinon: v2-riggen på sitt kort (090) ----
const L = await v2rigg('dinon-disa'), FOT = L.FOTTER, G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 161, hojd: 0.26, kant: 1.5 }), { m: DISA, BL: BLINK, nick } = FIG; DISA.name = 'lila dinon';
if (scen.children.at(-1) !== DISA) scen.children.at(-1).name = 'lila dinons skugga';   // figurKort:s kontaktskugga (fframes hittar den på namnet)
// vinkar som storyboardens d-hej (armar [80, 8]) och 033:s lila: armen bakom kroppen men högt, 80° ± 10° plus uttryckets 16–20° ≈ 95–100° i bild,
// 1 sväng/s. Högre gömmer den korta armen bakom taggarna (033: "flying"), engine-vink() (100 ± 14) gav bara en stump
const vinka = (f, p, tl, d, stor = false) => { if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.45, (d - tl) / 0.45)), s = Math.sin(2 * PI * Math.max(0, tl - 0.35));
  return [f, { ...p, armar: [p.armar[0] + upp * ((stor ? 86 : 80) + 10 * s), p.armar[1]], luta: (p.luta || 0) + upp * (1.2 + 0.8 * s) }]; };

// ================= tiderna =================
const XE0 = DINO.x + 0.2, ZE = DINO.z + 0.01;          // ägget ritas här (rad 03)
const RULL = [S('07') + 0.6, S('07') + 1.75], RULLS = 0.205, RULLR = RULLS / (1.5 * PI);   // rullar 3/4 varv och lägger sig på sidan
const XL = XE0 + RULLS;                                // där ägget ligger efter rullningen
const XT = XL - 0.015;                                 // där lila dinon tar upp det (rad 08)
const TA = [S('08') + 1.0, S('08') + 1.5];             // hon tar upp ägget
const NED = [S('09') + 2.0, S('09') + 2.5], XN = -0.32; // hon ställer ner det på stranden (utanför bild, kameran är vid boet)
const XST = -0.14;                                     // stranden (storyboardens STRAND): tån i vattnet (rad 10), hon står där medan bron ritas, fri från brons vänstra ände
const PUTT = [S('14') + 0.5, S('15') + 1.0], XP0 = XN - 0.17, XP1 = 0.74, GRIPP = 0.17;
const LYFT = [S('15') + 1.25, S('15') + 2.15];          // hon lyfter ägget över boets kant och lägger det på plats CS
const DV = [BO.x - 0.42, BO.z + 0.32];   // lila dinon vid de små (rad 22–33, storyboardens DV)
// matscenen (rad 26a–26d): hon plockar ett palmblad vid boets ormbunke (FERN, framför boet, bakom den turkosa), visar det (HALL), går fram framför
// raden (FRAM) och lägger det platt på marken framför de små (BLADP), som äter det i fyra tuggor (BITAR, samma tider som mums-ljuden i rad 26c)
const FERN = [0.8, 0.07], HALL = [0.74, 0.3], FRAM = [0.9, 0.47], BLADP = [1.22, 0.27];
const MB = () => S('26b'), MC = () => S('26c'), PLOCK = S('26b') + 1.35, LAGG = [S('26c') + 0.95, S('26c') + 1.6], BITAR = [2.0, 2.8, 3.6, 4.4].map(o => S('26c') + o), ATIT = [S('26c') + 1.8, S('26c') + 5.1];
const zPutt = x => x < XP0 ? ZE - 0.01 : x < -0.2 ? lerp(DINO.z, 0.18, mjuk((x - XP0) / (-0.2 - XP0))) : x < 0.7 ? 0.18 : lerp(0.18, 0, mjuk((x - 0.7) / (XP1 - 0.7)));
const xPutt = t => lerp(XP0, XP1, ease((t - PUTT[0]) / (PUTT[1] - PUTT[0])));
// kläckningen: [sprickan, skalet av] per plats. 19: det burna, 20: nummer två, 21b: de andra i en våg från vänster, 0,3 s mellan
const KLACK = Array(ANTAL), VAG = [...Array(ANTAL).keys()].filter(s => s !== CS && s !== TVA).sort((a, b) => IBO[a][0] - IBO[b][0]);
KLACK[CS] = [S('19'), S('19') + 0.6]; KLACK[TVA] = [S('20'), S('20') + 0.4];
VAG.forEach((s, j) => { const h = S('21b') + 0.5 + j * (ANTAL === 10 ? 0.3 : 0.75); KLACK[s] = [h, h + 0.2]; });   // 0,75 s mellan äggen i en våg (förut 0,55): lila dinon hinner reagera på varje
const PIP = [S('19') + 0.9, S('20') + 0.6, ...VAG.map(s => KLACK[s][1] + 0.25)];
// räkningen: orden i 24-fem-sma.m4a (ordens början mätt i ljudets energi, 2026-12-17; pausen 2,90–3,37, sedan "Fem små dinosaurier" 3,37–4,59), s in i repliken
// med fem: de fem första orden (tills Malin har en ny tagning som slutar på fem)
const TAL = [0.06, 0.57, 1.17, 1.88, 2.54].slice(0, ANTAL).map(o => MS('24a') + o);
// de små framför boet: tio i två rader (kort.html RADER2, 1–5 bak, 6–10 fram), fem i en rad. Avståndet ur SH
// fem: en rad framför boet bredvid lila dinon (storyboarden 17/12: x = BO.x + 0,02 + (i − 2) · 0,142 + 0,06, z = BO.z + 0,26)
const RANG = i => i;   // raden och räkningen i färgordning från vänster: turkos, gul, rosa, orange, blå (Sanna 17/12)
// Sanna 2026-12-18 (1:57): "positioned a bit more like offset": inte en rak rad, var och en lite fram eller bak och åt sidan
const RADX = [0.0, 0.012, -0.008, 0.014, 0.0], RADZ = [0.03, -0.035, 0.012, -0.02, 0.035];
const RAD2 = i => ANTAL === 10 ? [BO.x + 0.02 + (i % 5 - 2) * SB * 1.1 + (i < 5 ? -0.03 : 0.03), i < 5 ? BO.z + 0.2 : BO.z + 0.46] : [BO.x + 0.08 + (RANG(i) - 2) * RADAV + RADX[i], BO.z + 0.26 + RADZ[i]];
const UT = i => S('22') + 0.05 + i * (ANTAL === 10 ? 0.13 : 0.22);   // hoppar ur boet (rad 22)
// promenaden (rad 25–26): banan börjar längs raden, så att alla fem står i ledet bakom lila dinon från första steget (den turkosa närmast henne).
// Hon går fram mot kameran, åt höger framför raden, runt och tillbaka bakom den till DV, där de små kliver av på sina platser.
// Slingan håller sig innanför den breda bilden i rad 26 (x ≤ 1,7).
const LED = [...Array(ANTAL).keys()];   // ledets ordning = raden från vänster
const RADAV = 0.142, LUCKA = RADAV;   // avståndet i raden och i ledet
const BANA = new THREE.CatmullRomCurve3([[RAD2(ANTAL - 1)[0] + 0.14, RAD2(0)[1]], ...LED.slice().reverse().map(RAD2), DV, [0.92, 0.44], [1.35, 0.5], [1.62, 0.43], [1.7, 0.3], [1.55, 0.21], [1.2, 0.205], [DV[0] + 0.03, DV[1] - 0.03], DV].map(([x, z]) => v3(x, 0, z)));
const BL_ = BANA.getLength(), BANT = [S('25') + 0.2, S('26') + 3.0];
const bana = s => BANA.getPointAt(k01(s / BL_)), tang = s => BANA.getTangentAt(k01(s / BL_));
const narmast = ([x, z], s0, s1) => { let best = s0, bd = 9; for (let s = s0; s < s1; s += 0.002) { const p = bana(s), d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; best = s; } } return best; };
const S0 = narmast(DV, 0, BL_ * 0.5);   // där lila dinon börjar (DV första gången)
const sL = t => S0 + (BL_ - S0) * ease((t - BANT[0]) / (BANT[1] - BANT[0]));
const BAK_ = LED.map(i => S0 - narmast(RAD2(i), 0, S0));   // hur långt efter henne var och en går: där den står i raden
const sJ = (j, t) => sL(t) - BAK_[j];
// in i boet och sova (rad 28): de som står längst bak hoppar först, så att ingen hoppar genom någon
// sovplatserna i boet (storyboarden 17/12) [x, sovbildens lägsta punkt, z]: turkos, gul, rosa bak, orange och blå fram. Högre än boets främre kant,
// så att den aldrig skär ett ansikte. Bakre raden hoppar först (i färgordning), sedan den främre
const SOVP = [[BC - 0.095, BYC - 0.42 * BRY], [BC + 0.004, BYC - 0.34 * BRY], [BC + 0.102, BYC - 0.42 * BRY], [BC - 0.052, BYC - 1.08 * BRY], [BC + 0.059, BYC - 1.08 * BRY]];   // stillbilden dinobo-2-prov.jpg (Sanna 17/12)
const SOVPL = i => [BO.x + SOVP[i][0], SOVP[i][1], BO.z + (i < 3 ? 0.026 : 0.038) + 0.0008 * i];
const SOV = i => S('28') + 0.05 + i * 0.3;

// ================= lila dinon =================
// segmenten: [start, slut, från [x, z], till [x, z], typ]. ga = går (riktningsposen), hopp = skutt (antal), putt = puttar ägget
const SEG = [
  [S('05') - 0.3, S('05') + 0.12, [-0.86, DINO.z], [-0.64, DINO.z], 'hopp'], [S('05') + 0.2, S('05') + 0.62, [-0.64, DINO.z], [DINO.x, DINO.z], 'hopp'],
  [RULL[0] + 0.3, RULL[1], [DINO.x, DINO.z], [XL - 0.21, DINO.z], 'ga'],
  [RULL[1] + 1.1, RULL[1] + 1.6, [XL - 0.21, DINO.z], [XL - 0.18, DINO.z], 'ga'],   // ett litet steg fram mot ägget
  [S('08') + 0.15, TA[0] - 0.05, [XL - 0.18, DINO.z], [XT, DINO.z], 'ga'],
  [S('09') + 1.4, NED[0] - 0.05, [XT, DINO.z], [XN, DINO.z], 'ga'], [NED[1] + 0.2, NED[1] + 1.2, [XN, DINO.z], [XST, DINO.z], 'ga'],
  [S('13'), S('13') + 0.4, [XST, DINO.z], [XST, DINO.z], 'hopp'], [S('13') + 0.45, S('13') + 0.85, [XST, DINO.z], [XST, DINO.z], 'hopp'],
  [S('13') + 1.15, S('13') + 2.2, [XST, DINO.z], [XN, 0.14], 'ga'], [S('13') + 2.2, PUTT[0] - 0.1, [XN, 0.14], [XP0, DINO.z], 'ga'],   // bakom ägget, aldrig genom det
  [PUTT[0], PUTT[1], [XP0, DINO.z], [XP1, 0], 'putt'],
  [S('21b') + 3.0, S('21b') + 3.4, [XP1, 0], [XP1, 0], 'hopp'],   // ett hopp av glädje när alla har kläckts (Sanna 17/12: "more anticipation and reactions")
  [S('21b') + 3.6, S('22') + 0.4, [XP1, 0], DV, 'ga'],
  [BANT[0], BANT[1], DV, DV, 'bana'],
  [MB() + 0.1, MB() + 1.0, DV, FERN, 'ga'], [MB() + 1.75, MB() + 2.6, FERN, HALL, 'ga'],   // till ormbunken och tillbaka med bladet
  [MC(), MC() + 0.9, HALL, FRAM, 'ga'], [MC() + 1.75, MC() + 2.7, FRAM, DV, 'ga'],     // fram framför raden, lägger bladet, tillbaka
  [S('26d') + 0.9, S('26d') + 1.3, DV, DV, 'hopp'],
  [S('33') + 0.35, S('33') + 0.8, DV, DV, 'hopp'],
];
const HOPPLAND = SEG.filter(s => s[4] === 'hopp').map(s => s[1]);
// [x, y över marken, z, gång { k, rikt, fas } | null]
function disaPlats(t) {
  if (t < SEG[0][0]) return [-0.86, 0, DINO.z, null];
  let i = SEG.findLastIndex(s => s[0] <= t); const [a, b, f, g, typ] = SEG[i], u = k01((t - a) / (b - a));
  if (t > b) return [g[0], typ === 'putt' ? 0 : 0, g[1], null];
  if (typ === 'hopp') { const x = lerp(f[0], g[0], u), z = lerp(f[1], g[1], u); return [x, 0.05 * Math.sin(PI * u), z, null]; }
  if (typ === 'putt') { const x = xPutt(t), z = zPutt(x); return [x, 0, z, { k: bump(a, b, t, 0.3), rikt: 1, fas: (x - XP0) / 0.15 }]; }
  if (typ === 'bana') { const s = sL(t), p = bana(s), q = bana(s + 0.01), d = Math.hypot(q.x - p.x, q.z - p.z) || 1;
    return [p.x, 0, p.z, { k: bump(a, b, t, 0.35), rikt: (q.x - p.x) / d, fas: s / 0.17 }]; }
  const e = ease(u), d = Math.hypot(g[0] - f[0], g[1] - f[1]);
  return [lerp(f[0], g[0], e), 0, lerp(f[1], g[1], e), { k: bump(a, b, t, 0.18), rikt: Math.abs(g[0] - f[0]) > 0.02 ? Math.sign(g[0] - f[0]) : 0, fas: d * e / 0.17 }];
}
// uttrycket och posen
function disaFP(t, r, gang) {
  const id = r.id, tl = t - r.s;
  let f = L.blanda('neutral', 'glad', 0.6), p = { ...L.POSE0 };
  [f, p] = L.vila(f, p, t);
  p = { ...p, armar: [...(p.armar || [0, 0])], strack: (p.strack || 0) + 0.006 * Math.sin(2 * PI * t / 3.2) };
  const min = (n, k) => { if (k > 0.001) f = L.blanda(f, n, /jatteglad|sover/.test(n) ? mjuk(k * 2 - 0.5) : k); };
  const titt = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const posen = (n, k, mer = {}) => { const q = { ...L.POSER[n], ...mer }; for (const [nyck, v] of Object.entries(q)) { if (nyck === 'namn') continue;
    p[nyck] = Array.isArray(v) ? v.map((w, j) => lerp(p[nyck]?.[j] || 0, w, k)) : lerp(p[nyck] || 0, v, k); } };
  const i = (a, b, r_ = 0.25) => bump(a, b, t, r_);
  // ---- per rad ----
  if (t < S('06')) { min('jatteglad', i(S('05') + 0.5, S('05') + 3.6)); [f, p] = vinka(f, p, t - S('05') - 0.65, 2.6); }
  else if (id === '06') { const nos = i(S('06') + 0.1, S('06') + 0.95, 0.2); posen('nar', nos, { armar: [0, 40] }); min('nyfiken', 1); titt(14, 8, nos);
    const svar = ME('06') + 0.2; min('jatteglad', i(svar, svar + 1.3, 0.2)); [f, p] = nick(f, p, t - svar); }
  else if (id === '07') { min('forvanad', mjuk((tl - 0.55) / 0.2)); titt(12, 4, mjuk((tl - 0.6) / 0.3)); posen('nar', i(RULL[1] - 0.25, r.s + r.d + 0.6, 0.25), { armar: [0, 40] }); }
  else if (id === '08') { posen('ner', i(TA[0] - 0.15, TA[0] + 0.45, 0.15)); posen('magen', mjuk((t - TA[0] - 0.3) / 0.25), { upp: 0.4 }); min('nyfiken', 1);
    const o = mjuk((t - MS('08') - 0.5) / 0.4); titt(12 * Math.sin((t - MS('08')) * 1.3), -6, o); p.rikt += 0.35 * o * Math.sin((t - MS('08')) * 1.3); }
  else if (id === '09') { if (t < NED[1] + 0.1) posen('magen', 1 - mjuk((t - NED[0] - 0.2) / 0.3), { upp: 0.4 }); posen('ner', i(NED[0], NED[1] + 0.1, 0.15)); }
  else if (id === '10') { const tan = i(S('10') + 0.1, S('10') + 0.95, 0.2); posen('hoger', tan, { ben: [0, -30], luta: -1.5 }); min('forvanad', i(S('10') + 0.35, S('10') + 1.4, 0.2));
    min('nyfiken', mjuk((tl - 1.2) / 0.4)); titt(12, 6, tan); p.luta += 3 * mjuk((tl - 1.2) / 0.4); }
  else if (id === '11') { min('nyfiken', 1); titt(14, -6, i(S('11') + 0.3, S('11') + 3.7)); }
  else if (id === '12') { min('jatteglad', mjuk((tl - 0.1) / 0.3)); titt(12, -4, 0.6); }
  else if (id === '13') { min('jatteglad', 1); posen('hurra', i(S('13'), S('13') + 0.9, 0.15)); }
  else if (id === '14' || (id === '15' && t < PUTT[1] + 0.1)) { min('glad', 1); titt(12, 8, 0.8); posen('nar', i(PUTT[0] - 0.2, PUTT[1] + 0.1, 0.3), { armar: [0, 34], upp: -0.3 }); }
  else if (id === '15') { posen('nar', i(LYFT[0] - 0.15, LYFT[1] + 0.2, 0.25), { armar: [0, 92] }); titt(14, -4, 1); min('jatteglad', mjuk((t - LYFT[1]) / 0.3)); }
  else if (id === '16') { min('jatteglad', 1); titt(14, 0, 1); }
  else if (id === '17') { min('nyfiken', 1); titt(14, 2, 1); }
  else if (id === '18') { min('nyfiken', 1); titt(14, 4, 1); posen('lyssnar', mjuk((tl - 0.4) / 0.6), { luta: 2.5 }); }
  else if (id === '19' || id === '20') { min('jatteglad', mjuk((t - KLACK[id === '19' ? CS : TVA][1] - 0.2) / 0.3)); titt(14, 2, 1); if (id === '19') posen('lyssnar', 1 - mjuk(tl / 0.6), { luta: 2.5 }); }
  // 21–21b (Sanna 17/12: "more anticipation and reactions from lila dino"): hon lutar sig fram och lyssnar, hukar och väntar före vågen,
  // studsar till vid varje ägg som kläcks (blicken följer vågen), och sist hurra och ett hopp
  else if (id === '21') { min('forvanad', mjuk((tl - 0.1) / 0.2)); titt(14, 0, 1); posen('lyssnar', mjuk((tl - 0.3) / 0.5), { luta: 2 }); posen('huka', 0.6 * mjuk((tl - r.d + 0.7) / 0.5)); }
  else if (id === '21b') { const v = VAG.map(s => KLACK[s][1]); let glad = 0;
    min('forvanad', 1 - mjuk((t - v[0]) / 0.25)); posen('huka', 0.6 * (1 - mjuk((t - v[0] + 0.15) / 0.3)));
    v.forEach((h, j) => { glad = Math.max(glad, mjuk((t - h) / 0.25) * (0.55 + 0.25 * j)); posen('strack', 0.6 * bump(h, h + 0.45, t, 0.15)); });
    min('jatteglad', Math.min(1, glad)); titt(9 + 7 * mjuk((t - v[0]) / (v.at(-1) - v[0] + 0.01)), 2, 1); posen('hurra', i(r.s + 2.9, r.s + 3.75, 0.15)); }
  else if (id === '22') { min('jatteglad', mjuk((tl - 0.4) / 0.3)); titt(10, 10, mjuk((tl - 0.5) / 0.4)); }
  else if (id === '23' || id === '24a' || id === '24b') { min('glad', 1); min('jatteglad', i(TAL.at(-1) + 0.2, S('25'))); titt(12, 10, 1); }
  else if (id === '25' || id === '26') { min('jatteglad', 0.8); }
  else if (id === '26a') { min('glad', 1); titt(12, 6, 1); const svar = ME('26a') + 0.2; min('jatteglad', i(svar, svar + 1.4, 0.2)); [f, p] = nick(f, p, t - svar); }
  else if (id === '26b' || (id === '26c' && t < LAGG[1])) { min('glad', 1); posen('nar', i(MB() + 0.95, MB() + 1.7, 0.2), { armar: [0, 70] }); titt(14, -6, i(MB() + 0.95, MB() + 1.7));
    posen('stolt', 0.6 * mjuk((t - PLOCK - 0.15) / 0.3) * (1 - mjuk((t - LAGG[0]) / 0.3)), { armar: [30, 30] }); min('jatteglad', i(MB() + 2.6, LAGG[0], 0.3));
    posen('ner', i(LAGG[0] - 0.05, LAGG[1] + 0.1, 0.2)); posen('huka', 0.5 * i(LAGG[0] - 0.05, LAGG[1] + 0.1, 0.2)); }
  else if (id === '26c') { min('glad', 1); min('jatteglad', mjuk((t - ATIT[0] - 0.2) / 0.4)); titt(12, 10, 1); }
  else if (id === '26d') { min('jatteglad', 1); titt(12, 6, 1); posen('magen', i(S('26d') + 0.2, r.s + r.d + 0.3, 0.25)); }
  else if (id === '27') { min('glad', 1); titt(12, 6, 1); const svar = ME('27') + 0.2; min('jatteglad', i(svar, svar + 1.4, 0.2)); [f, p] = nick(f, p, t - svar); }
  else if (id === '28' || id === '29' || id === '30' || id === '31') { min('glad', 1); titt(12, 4, 1); }
  else if (id === '32') { min('jatteglad', i(S('32') + 0.2, S('32') + 5.0)); [f, p] = vinka(f, p, t - S('32') - 0.3, 4.3, true); }
  else if (id === '33') { min('jatteglad', 1); [f, p] = vinka(f, p, t - S('33') - 1.0, 3.4, true); }
  // gången: riktningsposen och stegen (steg i verktyg/rigg-motor.js), aldrig speglad
  if (gang && gang.k > 0.01) { const [, ps] = L.steg(gang.fas, 1.0 * gang.k, gang.rikt * gang.k); p = { ...p, ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: (p.rikt || 0) + 0.35 * gang.rikt * gang.k }; }
  if (Math.max(...p.armar) > 25) p.vink = 1;   // den lyfta armen sitter kvar i kroppen (033, kort.html)
  return [renaOgon(BLINK, f, t), p];
}

// ================= ägget vi bär =================
// [x, mitten över marken, z, vinkel, skala]
function burna(t) {
  const w = (a, b, amp) => amp * Math.sin(2 * PI * 2.2 * (t - a)) * bump(a, b, t, 0.15);
  if (t < RULL[0]) { const th = w(S('07'), S('07') + 0.6, 0.17); return [XE0 - EB * Math.sin(th), EB * Math.cos(th), ZE, th, 1]; }   // gungar runt botten
  if (t < RULL[1]) { const s = RULLS * mjuk((t - RULL[0]) / (RULL[1] - RULL[0])), th = -s / RULLR; return [XE0 + s, stod(th) + 0.005, ZE, th, 1]; }   // + 5 mm: äggbilden är inte en exakt ellips
  if (t < TA[0]) return [XL, stod(-1.5 * PI), ZE, -1.5 * PI, 1];
  const [hx, , hz] = disaPlats(t), hy = disaPlats(t)[1];
  if (t < TA[1]) { const u = mjuk((t - TA[0]) / (TA[1] - TA[0])); return [lerp(XL, hx, u), lerp(stod(-1.5 * PI), hy + 0.1, u), lerp(ZE, hz + 0.012, u), lerp(-1.5 * PI, -2 * PI, u), 1]; }
  if (t < NED[0]) return [hx, hy + 0.1, hz + 0.012, -2 * PI, 1];
  if (t < NED[1]) { const u = mjuk((t - NED[0]) / (NED[1] - NED[0])); return [XN, lerp(0.1, EB, u), lerp(hz + 0.012, ZE, u), 0, 1]; }
  if (t < PUTT[0]) return [XN, EB, ZE, 0, 1];
  if (t < PUTT[1] + 0.2) { const xd = xPutt(Math.min(t, PUTT[1])), x = xd + GRIPP, z = zPutt(xd) + 0.01, th = -(x - XN) / ((EA + EB) / 2); return [x, (z < 0.2 ? yta(x) : 0) + stod(th) + 0.005, z, th, 1]; }
  const x1 = XP1 + GRIPP, th1 = -(x1 - XN) / ((EA + EB) / 2), th2 = Math.round(th1 / (2 * PI)) * 2 * PI, [sx, sy] = IBO[CS], mal = [BO.x + sx, sy + BAH / 2, zs(CS)];
  if (t < LYFT[0]) return [x1, stod(th1), 0.01, th1, 1];
  if (t < LYFT[1]) { const u = (t - LYFT[0]) / (LYFT[1] - LYFT[0]), e = mjuk(u);
    return [lerp(x1, mal[0], e), lerp(stod(th1), mal[1], e) + 0.1 * Math.sin(PI * Math.min(1, u * 1.15)), lerp(0.01, mal[2], mjuk((u - 0.3) / 0.35)), lerp(th1, th2, mjuk(u * 1.6)), lerp(1, AK, e)]; }
  return null;   // i boet: som de andra äggen
}

// ================= äggen i boet, kläckningen och de små =================
// äggets vinkel runt sin botten i boet: det burna vickar (17), knacket (18), alla vickar (21)
function vick(s, t) { const w = (a, b, amp, hz = 2.2) => amp * Math.sin(2 * PI * hz * (t - a)) * bump(a, b, t, 0.15);
  if (s === CS) return w(S('17') + 0.1, S('17') + 0.8, 0.16) + w(S('17') + 1.35, S('17') + 2.0, 0.14) + w(S('18') + 0.2, S('18') + 0.55, 0.08, 3) + w(KLACK[CS][0], KLACK[CS][0] + 0.4, 0.06, 3);
  return w(S('21') + 0.1, S('21') + 2.9, s % 2 ? 0.1 : -0.1, 1.8) + w(KLACK[s][0], KLACK[s][0] + 0.25, 0.05, 3); }
function boAgg(s, t) {   // sätter äggkortet, skalen. Ger den lilla dinons plats { x, y, z, rest } eller null
  const A = AGG[s], [dx, dy] = IBO[s], x = BO.x + dx, z = zs(s), [k0, k1] = KLACK[s];
  A.egg.visible = t < k1 && (s !== CS || t >= LYFT[1]); A.botten.visible = t >= k1; A.topp.visible = t >= k1;
  if (A.egg.visible) { const th = vick(s, t); byt(A.egg, t >= k0 ? AGGT[FARGI[s]].spr : AGGT[FARGI[s]].hel); A.egg.scale.setScalar(AK);
    A.egg.position.set(x - AK * EB * Math.sin(th), Y0 + dy + AK * EB * Math.cos(th), z); A.egg.rotation.z = th; }
  if (t < k1) return null;
  // skalen sjunker ner i halmen när den lilla har hoppat ur (storyboarden: boet är tomt i rad 22–27), bakom boets främre kant
  const sjunk = Math.min(0.13, dy - 0.012) * mjuk((t - UT(FARGI[s]) - 0.4) / 0.8);   // aldrig under marken
  A.botten.scale.setScalar(AK); A.botten.position.set(x, Y0 + dy + AK * EB - sjunk, z + 0.0008); A.topp.scale.setScalar(AK);
  const u = (t - k1) / 0.3, rest = mjuk((t - k1) / 0.3);
  // skalets överdel: upp och snett, sedan ner bakom
  { const ut = k01(u), ner = mjuk((t - k1 - 0.3) / 0.35);
    A.topp.position.set(x + (s % 2 ? 0.02 : -0.02) * ut, Y0 + dy + AK * EB + 0.045 * Math.sin(PI / 2 * ut) - 0.06 * ner - sjunk, z - 0.0014); A.topp.rotation.z = (s % 2 ? -1 : 1) * (0.5 * ut + 0.7 * ner); }
  return { x, y: dy + 0.028 - 0.05 * (1 - rest), z: z - 0.0007, stracka: bump(k1 + 0.1, k1 + 0.7, t, 0.2) };
}
// Sanna 2026-12-18 (1:57): "different positions? like sitting, laying down, sniffing ground, slight motion". När de står i raden har var och en sitt
// sätt: turkos nosar i marken, gul sitter och tittar runt, rosa ligger, orange nosar och tittar upp, blå sitter. ligg 0,45 = sitter, 1 = ligger
const VILA = [
  t => ({ ligg: 0, ned: 42 * (0.5 - 0.5 * Math.cos(2 * PI * 0.32 * t)), hg: 3 * Math.sin(2 * PI * 0.9 * t) }),
  t => ({ ligg: 0.45, ned: 0, hg: 9 * Math.sin(2 * PI * 0.22 * t) }),
  t => ({ ligg: 1, ned: 6 + 6 * Math.sin(2 * PI * 0.25 * t), hg: 2 * Math.sin(2 * PI * 0.3 * t) }),
  t => ({ ligg: 0, ned: 38 * Math.max(0, Math.sin(2 * PI * 0.27 * t + 1.5)), hg: -8 * Math.max(0, -Math.sin(2 * PI * 0.27 * t + 1.5)) }),
  t => ({ ligg: 0.4, ned: 0, hg: -6 + 5 * Math.sin(2 * PI * 0.18 * t + 2) })];
const vila = (o, i, t, w) => { if (w < 0.001) return o; const v = VILA[i % 5](t); return { ...o, ligg: Math.max(o.ligg || 0, w * v.ligg), ned: (o.ned || 0) + w * v.ned, hg: (o.hg || 0) + w * v.hg }; };
const blinkar = (i, t) => ((t * 0.37 + i * 0.61) % 3.1) < 0.13;
// den lilla dinon i vid t: { x, y (fötterna), z, oga, mun, str (sträcker på sig ur ägget), gar (i ledet), hoger, ligg (0–1), hopp, inne, sover } eller null
function lilla(i, t, inne) {
  const s = slotAv(i), [rx, rz] = RAD2(i), oga = blinkar(i, t) ? 'blund' : 'oppen', ut = UT(i), P = o => ({ oga: 'oppen', mun: 'le', str: 0, gar: false, ligg: 0, hopp: false, ...o });
  if (t < ut) return inne ? P({ x: inne.x, y: inne.y, z: inne.z, oga, str: inne.stracka, inne: true }) : null;
  // ut ur boet: upp, över kanten och fram till sin plats i raden (z börjar gå först när foten är över kanten)
  if (t < ut + 0.6) { const u = (t - ut) / 0.6, y0 = IBO[s][1] + 0.028; return P({ x: lerp(BO.x + IBO[s][0], rx, mjuk(u)), y: lerp(y0, 0, u) + 0.6 * u * (1 - u), z: lerp(zs(s), rz, mjuk((u - 0.2) / 0.8)), hopp: true }); }
  // räkningen: ett litet skutt på sitt ord
  const ord = TAL[RANG(i)], hopp = 0.035 * Math.max(0, Math.sin(PI * (t - ord + 0.12) / 0.42)) * (t > ord - 0.12 && t < ord + 0.3 ? 1 : 0);
  const j = LED.indexOf(i), hoger = s_ => tang(s_).x > 0;
  if (t < BANT[0]) { const w = mjuk((t - ut - 1.2) / 0.6) * (1 - mjuk((t - BANT[0] + 0.7) / 0.45)) * (1 - bump(ord - 0.5, ord + 0.45, t, 0.25));   // reser sig på sitt ord och före ledet
    return P(vila({ x: rx, y: hopp, z: rz, oga: hopp > 0.005 ? 'glad' : oga, hopp: hopp > 0.004 }, i, t, w)); }
  // i ledet från första steget: små lugna hopp, ett per LUCKA; vänder sig i svängarna
  if (t < BANT[1]) { const sn = sJ(j, t), p = bana(sn); return P({ x: p.x, y: 0.02 * Math.abs(Math.sin(PI * (sn - S0 + BAK_[j]) / LUCKA)), z: p.z, oga, gar: true, hoger: hoger(sn) }); }
  // tillbaka på sin plats i raden (ett litet skutt), gäspar i rad 27
  const sv = SOV(i), p1 = bana(sJ(j, BANT[1]));
  if (t < BANT[1] + 0.4) { const u = (t - BANT[1]) / 0.4; return P({ x: lerp(p1.x, rx, mjuk(u)), y: 0.03 * Math.sin(PI * u), z: lerp(p1.z, rz, mjuk(u)), hopp: true }); }
  if (t < sv) { const gap = t > S('27') + 0.1 + 0.2 * j && t < S('27') + 1.0 + 0.2 * j, A = S('26a') + 0.15 + 0.25 * i, D = S('26d') + 0.1 + 0.12 * i;
    // i raden mellan ledet och maten, och efter maten tills de går och lägger sig: sina egna poser
    const w = mjuk((t - BANT[1] - 0.7) / 0.6) * (1 - mjuk((t - S('26a') + 0.2) / 0.35)) + mjuk((t - S('26d') - 1.0) / 0.6) * (1 - mjuk((t - sv + 0.45) / 0.3));
    let o = { x: rx, y: 0, z: rz, oga, mun: 'le' };
    if (t > A && t < A + 0.6) o = { ...o, mun: 'o', oga: 'stor' };   // piper och gapar: hungriga (rad 26a)
    // Sanna 2026-12-18 (2:24): "improve eating animation and more motion". De tassar fram till bladet, pickar i det i egen takt (huvudet ner, napp,
    // upp och tuggar med glada ögon), svansen viftar, och tassar tillbaka efteråt
    const fram = mjuk((t - ATIT[0] + 0.35) / 0.5) * (1 - mjuk((t - ATIT[1] - 0.05) / 0.5));
    if (fram > 0.001) { const tx = lerp(rx, BLADP[0] + (rx - BLADP[0]) * 0.92, fram), tz = lerp(rz, BLADP[1] - 0.035 + 0.3 * (rz - BO.z - 0.26), fram);
      const gar = (t > ATIT[0] - 0.35 && t < ATIT[0] + 0.15) || (t > ATIT[1] + 0.05 && t < ATIT[1] + 0.55);
      o = { ...o, x: tx, z: tz, gar, svans: 1.8 };
      if (t > ATIT[0] + 0.1 && t < ATIT[1]) { const f = (t - ATIT[0]) * (1.25 + 0.12 * i) + i * 0.29, ph = f % 1;   // ett napp per varv, var och en i sin takt
        const ner = ph < 0.35 ? mjuk(ph / 0.35) : ph < 0.5 ? 1 : 1 - mjuk((ph - 0.5) / 0.3), slut = 1 - mjuk((t - ATIT[1] + 0.3) / 0.3);
        o = { ...o, ned: 62 * ner * slut, hg: (ph < 0.5 ? -4 : 3 * Math.sin(2 * PI * 4 * t)) * slut, mun: ph > 0.3 && ph < 0.45 ? 'o' : ph > 0.5 && Math.sin(2 * PI * 4.5 * t + i) > 0 ? 'o' : 'le', oga: ph > 0.5 ? 'glad' : oga,
          y: ph > 0.55 && ph < 0.8 ? 0.008 * Math.sin(PI * (ph - 0.55) / 0.25) : 0 }; } }
    if (t > D && t < D + 0.4) { const y = 0.035 * Math.sin(PI * (t - D) / 0.4); o = { ...o, y, oga: 'glad', hopp: y > 0.004 }; }   // mätta: ett skutt
    o = vila(o, i, t, w);
    return P({ ...o, oga: gap ? 'blund' : o.oga, mun: gap ? 'gap' : o.mun }); }
  // in i boet: en hög båge över kanten (z går nästan hela vägen före landningen), sedan sovbilden (cut/dino-sover.png)
  const [cx, cy, cz] = SOVPL(i);
  if (t < sv + 0.6) { const u = (t - sv) / 0.6; return P({ x: lerp(rx, cx, mjuk(u)), y: lerp(0, cy, u) + 0.45 * u * (1 - u), z: lerp(rz, cz, mjuk(u / 0.8)), hopp: true }); }
  if (t < sv + 0.8) return P({ x: cx, y: cy, z: cz, oga: 'blund', ligg: mjuk((t - sv - 0.6) / 0.2) });
  return P({ x: cx, y: cy, z: cz, sover: true });
}

// ================= kritan ritar ägget (03) och bron (11) =================
const KR = kritan(cam), { skarm } = KR;
const AGGFYLL = [S('04') - 0.65, S('04') - 0.05];   // klar 0,45 s före "Ett ägg!"
const ADRAG = [...await kontur(R_ + 'agg-abc/cut/agg-abc-kontur.json'), ...[[330, 420, 40], [230, 260, 34], [450, 540, 32], [180, 520, 28]].map(([x, y, r]) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y - 0.5}`)];
const BURNA = AGG[CS].egg; BURNA.position.set(XE0, Y0 + EB, ZE); BURNA.updateMatrixWorld();
KR.teckning('agg', AGGT[0].duk.toDataURL(), ADRAG, ruta(AGGT[0].duk), BURNA,
  { in: [S('03') + 0.1, S('03') + 0.5], rit: [S('03') + 0.55, S('03') + 3.5], vanta: [S('03') + 3.65, AGGFYLL[0] - 0.05], ut: [S('04') + 0.3, S('04') + 1.1] }, AGGFYLL, [190, -150], { gnista: 30 });
const BROFYLL = [S('12') - 0.65, S('12') - 0.05];
const dPx = x => 753 - 415 * Math.sin(PI * (x - 1) / 1672) ** 0.7;
// Sanna 2026-12-17: "improve drawing of bridge, more look like bridge". Bron ritas som en bro: bågen under, däckets framkant och bakkant, de två
// främre stolparna, de två bakre och räcket över (mätt i bro-tra.png, 1675 × 754). b(): en båge genom ändarna och mitten
const bage = (x0, y0, ym, x1 = 1676 - x0) => `M${x0} ${y0} Q${(x0 + x1) / 2} ${2 * ym - y0} ${x1} ${y0}`;
const BRODRAG = [bage(40, 690, 536), bage(230, 606, 488), bage(330, 498, 352), 'M182 690 L180 182', 'M1492 690 L1490 188', 'M596 352 L594 40', 'M1082 352 L1080 40', bage(56, 330, 96)];
KR.teckning('bro', R_ + 'bro-tra/cut/bro-tra.png', BRODRAG, ruta(BROIMG), BROK.m,
  { in: [S('11') + 0.1, S('11') + 0.5], rit: [S('11') + 0.55, S('11') + 3.6], vanta: [S('11') + 3.75, BROFYLL[0] - 0.05], ut: [S('12') + 0.3, S('12') + 1.1] }, BROFYLL, [230, -200]);

// 8, 9 och 10 finns inte i verktyg/klistermarke.js (1–7): egna kritdrag i samma 100 × 140-ruta, i 099 tills de är godkända
const SIFFROR = { 8: { drag: ['M52 68 C24 64 22 16 52 14 C82 16 80 64 52 68 C18 72 16 130 52 130 C88 130 86 72 52 68'], mitt: 52 },
  9: { drag: ['M82 48 C80 76 56 84 40 80 C18 74 16 36 34 22 C56 6 84 20 82 48 C80 90 70 118 36 128'], mitt: 52 },
  10: { drag: ['M10 34 L30 16 L30 128', 'M66 14 C44 14 38 50 38 72 C38 96 44 130 66 130 C88 130 94 96 94 72 C94 50 88 14 66 14'], mitt: 52 } };

// ---- glimtar: ett mjukt sken och krit-gnistor på ordet ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,210,0.8)'); g.addColorStop(0.4, 'rgba(255,236,170,0.28)'); g.addColorStop(0.85, 'rgba(255,230,150,0)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMT = [['agg', AGGFYLL[1] + 0.05], ['bo', S('09') + 0.1], ['bro', BROFYLL[1] + 0.05], ['bo', S('16') + 0.1], ['bro', S('30') + 0.3], ['bo', S('30') + 1.3]];
const SKEN = Object.fromEntries(['agg', 'bo', 'bro'].map(n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true }));   // depthTest av: marken klipper inte skenet (Sanna 17/12: "gets clipped at bottom")
  const r = n === 'agg' ? 0.26 : 0.36; s.scale.set(r, r, 1); s.renderOrder = 20; s.name = 'sken ' + n; scen.add(s); return [n, s]; }));
window.FF_BILDER['glöd'] = GLOD;
const GSTYRKA = { agg: 0.6, bo: 0.38, bro: 0.5 };   // Sanna 17/12: "a bit more subtle glow" (förut 0,8 på alla)
const GPLATS = { agg: () => v3(XE0, Y0 + EB, ZE + 0.02), bo: () => v3(BO.x, Y0 + 0.17, BO.z + 0.06), bro: () => v3(BL.x, Y0 + DACK * 0.6, BL.z + 0.02) };

// ---- bladet (matscenen): palmblad-abc i lila dinons tassar, sedan platt på marken, äts i fyra tuggor ----
// tre palmblad i en solfjäder (ett ensamt blad var för glest för att läsas som mat)
const BLADT = await (async () => { const i = await bild(R_ + 'palmblad-abc/cut/palmblad-abc.png'), c = duk(1400, 1225), x = c.getContext('2d');
  for (const v of [-0.45, 0.45, 0]) { x.save(); x.translate(700, 1180); x.rotate(v); x.drawImage(i, -520, -1180); x.restore(); } return tex(c); })(), BLADH = 0.16, BLADM = 0.46 / BLADH;   // 0,16 högt i tassarna, 0,46 långt på marken, tvärs framför raden
const BLAD = plan(BLADT, BLADH, 0, 'bladet');
function bladet(t, dx, dy, dz) {
  BLAD.visible = t >= PLOCK && t < ATIT[1] + 0.1; if (!BLAD.visible) return;
  const u = mjuk((t - LAGG[0]) / (LAGG[1] - LAGG[0])), v = mjuk(Math.min(1, u * 1.8));   // bladet läggs platt tidigt, framför henne, och sänks sedan ner platt
  // inget genom något (kontrollen 2026-12-18, 2:22): när bladet fälls platt flyttas det fram så att dess bakre halva inte går in i hennes kort,
  // och det växer till sin längd på marken först när det ligger platt, inte i luften framför de små
  const hand = [dx + 0.035, Y0 + dy + 0.1, dz + 0.05 + 0.5 * BLADH * v], mark = [BLADP[0], Y0 + 0.003, BLADP[1] + 0.05];   // 5 cm framför där de små äter: det landar framför den rosa, inte genom henne
  const tugg = BITAR.reduce((k, b) => k - 0.2 * mjuk((t - b) / 0.15), 1) * (1 - mjuk((t - ATIT[1] + 0.35) / 0.3));   // 1 → 0,2 i fyra tuggor, sedan borta
  BLAD.position.set(...hand.map((h, k) => lerp(h, mark[k], u))); BLAD.position.y += 0.2 * Math.sin(PI * u);   // högt nog att gå över de små, inte genom dem (förut 0,1) BLAD.position.z += 0.08 * Math.sin(PI * u);
  BLAD.rotation.set(-PI / 2 * v, 0, PI / 2 * v + 0.06 * Math.sin(2 * PI * 0.8 * t) * (1 - v));
  BLAD.scale.setScalar(lerp(mjuk((t - PLOCK) / 0.2), BLADM, mjuk((t - LAGG[1] + 0.05) / 0.25)) * (t > LAGG[1] ? Math.max(0.001, tugg) : 1)); BLAD.renderOrder = u > 0.99 ? 2 : 0;
}

// ---- ringar på vattnet där tån doppas (rad 10) ----
const RINGAR = [0, 0.35].map(d => { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1, 48), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false }));
  m.rotation.x = -PI / 2; m.position.set(0.1, Y0 + 0.0024, DINO.z + 0.04); m.renderOrder = 2; m.visible = false; m.name = 'vattenring ' + d; scen.add(m); return { m, d }; });
const PLASK = S('10') + 0.3;

ljuset(scen, { himmel: ['#FFF9F0', '#A9CDB8', 2.0], sol: ['#FFEFD2', 2.5], moln: 0.22 }); if (scen.children.at(-1).isMesh) scen.children.at(-1).name = 'molnskuggan';
const DOF = djupskarpa(SC);

// ================= en bildruta =================
async function bildruta(t) {
  const r = RD.rad(t);
  DAL.lev(t);
  TITEL.G.visible = t < S('02') + 2.6;
  if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = reser((t - 0.3 - i * 0.07) / 0.4); o.visible = e > 0.01; o.scale.setScalar(Math.max(0.01, e)); }
  // bron: syns när fyllningen är klar, gungar lite under lila dinons steg och på "Hej då, bron!"
  const [dx, dy, dz, gang] = disaPlats(t), paBron = dz < 0.2 && dx > BRO0 && dx < BRO1;
  BROK.m.visible = BROK.flik.visible = t >= BROFYLL[1];
  BROK.m.rotation.z = (paBron && gang ? 0.004 * Math.sin(PI * gang.fas * 2) * gang.k : 0) + 0.008 * Math.sin(2 * PI * 1.6 * (t - S('30') - 0.3)) * bump(S('30') + 0.3, S('30') + 1.6, t, 0.3);
  // ringarna
  for (const { m, d } of RINGAR) { const u = (t - PLASK - d) / 1.6; m.visible = u > 0 && u < 1; if (m.visible) { m.scale.setScalar(0.015 + 0.07 * u); m.material.opacity = 0.8 * (1 - u); } }
  // ägget vi bär
  const b = burna(t);
  if (b) { const [x, y, z, th, k] = b; BURNA.visible = t >= AGGFYLL[1]; byt(BURNA, AGGT[0].hel); BURNA.position.set(x, Y0 + y, z); BURNA.rotation.z = th; BURNA.scale.setScalar(k);
    const golv = z < 0.2 && x > BRO0 && x < BRO1 ? yta(x) : 0; skuggaVid(AGGSKUGGA, BURNA.visible && golv === 0, x, z, y - stod(th)); }
  else AGGSKUGGA.visible = false;
  // äggen i boet, skalen och de små
  const inne = IBO.map((_, s) => s === CS && b ? (AGG[CS].botten.visible = AGG[CS].topp.visible = false, null) : boAgg(s, t));
  if (!b) { /* det burna ägget sköts av boAgg när det ligger i boet */ }
  const SMPL = [];
  SMA.forEach((D, i) => { const st = lilla(i, t, inne[slotAv(i)]); if (!st || st.sover) D.satt(null); D.sov(st?.sover && D.harSov ? [st.x, st.z, st.y, 1 + 0.025 * Math.sin(2 * PI * (t / 3 + i * 0.37))] : null); if (!st || st.sover) return;
    const fi = i * 1.7, steg = st.gar ? Math.sin(2 * PI * 2.2 * t + fi) : 0;
    // benen i diagonala par (gång), in i hoppen, huvudet nickar högst 5°, svansen viftar (lugnt när den lägger sig)
    D.satt([st.x, st.z, st.y], { hoger: st.hoger, oga: st.oga, mun: st.mun, ned: st.ned || 0, ben: st.hopp ? [0.5, 0.5] : [0.7 * Math.max(0, steg), 0.7 * Math.max(0, -steg)],
      hg: (st.gar ? 4 * Math.sin(2 * PI * 2.2 * t + fi) : st.ligg > 0.7 ? 3 : 2 * Math.sin(2 * PI * 0.4 * t + fi) - 5 * st.str) + (st.hg || 0),
      svans: st.ligg > 0.7 ? 2 * Math.sin(2 * PI * 0.3 * t + fi) : 8 * (st.svans || 1) * Math.sin(2 * PI * 1.6 * (st.svans || 1) * t + fi), ligg: st.ligg });
    const andas = 1 + (st.ligg ? 0.025 : 0.012) * Math.sin(2 * PI * (t / (st.ligg ? 3 : 2.2) + i * 0.37)), vaxt = lerp(0.8, 1, mjuk((t - UT(i)) / 0.6));   // 0,8 i skalet (storyboarden), hel storlek när den hoppat ur
    D.m.scale.set((D.m.scale.x < 0 ? -1 : 1) * vaxt * (1 - 0.05 * st.str), vaxt * (andas + 0.1 * st.str), 1);
    D.sk.visible = !st.inne && st.z > 0.1 && st.y < 0.03; D.sk.position.y = 0.0012 - st.y; SMPL[i] = st; });
  // lila dinon
  const syns = t >= SEG[0][0];
  DISA.visible = syns;
  bladet(t, dx, dy, dz);
  if (syns) { DISA.position.set(dx, Y0 + 0.004 + (paBron ? yta(dx) : 0) + dy, dz); const [f, p] = disaFP(t, r, gang); L.rita(G, f, p); await FIG.textur(t); }
  // glimtarna
  for (const [n, s] of Object.entries(SKEN)) { const op = Math.max(0, ...GLIMT.filter(g => g[0] === n).map(([, t0]) => bump(t0, t0 + 0.9, t, 0.25))); s.visible = op > 0.01; if (s.visible) { s.position.copy(GPLATS[n]()); s.material.opacity = op * GSTYRKA[n]; } }
  scen.updateMatrixWorld(true);
  // överlägget: kritan, gnistorna och siffrorna (klistermärken på räkningens ord, rad 24)
  let ov = KR.rita(t);
  for (const [n, t0] of GLIMT) ov += KR.glimt(t, t0, GPLATS[n](), 70, 4, 30);
  for (const s of IBO.keys()) if (KLACK[s]) ov += KR.glimt(t, KLACK[s][1], v3(BO.x + IBO[s][0], Y0 + IBO[s][1] + 0.06, zs(s) + 0.05), 40, 3, 20);
  // siffrorna som i den godkända bilden (dino-fyra/prov-dalen.jpg): stora siffror i den lillas färg med vit kant, ingen platta, strax ovanför huvudet
  if (t > TAL[0] - 0.3 && t < S('25') + 0.2) SMA.forEach((_, i) => { const st = SMPL[i]; if (!st) return;
    const [sx, sy] = skarm(v3(st.x, Y0 + st.y + SMHOJD, st.z)), [, fy] = skarm(v3(st.x, Y0 + st.y, st.z)), hp = fy - sy;
    ov += siffra(t, sx, sy - 0.08 * hp, String(RANG(i) + 1), FARG[i], 0.95 * hp, TAL[RANG(i)], S('25') + 0.1, [-5, 4, -3, 5, -4][RANG(i) % 5]); });
  $('ov').innerHTML = ov;
  kantPaBoet(); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// en siffra som poppar upp på sitt ord (0,35 s, studsar lite) och tonas bort vid t1; y = siffrans fot
function siffra(t, x, y, n, farg, fs, t0, t1, tilt) {
  const u = (t - t0 + 0.05) / 0.35; if (u <= 0 || t > t1 + 0.3) return '';
  const k = u >= 1 ? 1 : mjuk(u) * (1 + 0.2 * Math.sin(PI * u)), op = 1 - k01((t - t1) / 0.3);
  const txt = (extra, fyll) => `<text x="0" y="0" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs.toFixed(1)}" ${extra} fill="${fyll}">${n}</text>`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt}) scale(${Math.max(0, k).toFixed(3)})" opacity="${op.toFixed(3)}">`
    + `<g transform="translate(${(fs * 0.03).toFixed(1)} ${(fs * 0.04).toFixed(1)})">${txt(`stroke="rgba(40,60,30,0.18)" stroke-width="${(fs * 0.2).toFixed(1)}" stroke-linejoin="round"`, 'rgba(40,60,30,0.18)')}</g>`
    + txt(`stroke="#FFFDF6" stroke-width="${(fs * 0.2).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"`, farg) + '</g>';
}

// ================= kameran: storyboardens vyer, lugna glidningar =================
const vy = (x, y, avst, mx = x, my = y - 0.2, z = 0.2) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const VY = {
  himmel: () => [v3(0, Y0 + 2.2, 3.4), v3(0, Y0 + 3.0, -3), 30],
  hel: () => [v3(0.1, Y0 + 0.62, 3.0), v3(0.1, Y0 + 0.5, -0.6), 34],
  hel26: () => [v3(0.45, Y0 + 0.62, 3.0), v3(0.45, Y0 + 0.5, -0.6), 34],   // rad 26: hela dalen, lite åt höger så att hela ledet syns
  ut: () => [v3(0.1, Y0 + 0.75, 3.35), v3(0.1, Y0 + 0.55, -0.6), 34],
  agg: vy(DINO.x + 0.16, 0.17, 0.66, DINO.x + 0.16, 0.085, DINO.z),
  dino: vy(DINO.x + 0.1, 0.24, 1.0, DINO.x + 0.1, 0.16, DINO.z),
  glid: vy(0.35, 0.42, 2.0, 0.35, 0.28, 0.1),
  bo: vy(BO.x - 0.1, 0.32, 1.3, BO.x - 0.1, 0.17, BO.z + 0.2),   // 0,04 åt höger: luft till höger om den blå i raden (rad 22, 27)
  bonara: vy(BO.x - 0.1, 0.36, 0.95, BO.x - 0.1, 0.155, BO.z),
  sovnara: vy(BO.x + BC + 0.05, 0.34, 0.85, BO.x + BC + 0.05, 0.155, BO.z),   // rad 31: de som sover, så nära att lila dinon (vid DV) är helt utanför bild; 0,05 till höger, jordboet är smalare än dinobo-2
  vatten: vy(0.05, 0.3, 1.05, 0.05, 0.14, DINO.z),
  bron: vy(BL.x, 0.36, 1.45, BL.x, 0.18, BL.z),
  rader: vy(BO.x - 0.14, 0.62, 1.15, BO.x - 0.14, 0.1, BO.z + 0.27),
  tag: vy(1.32, 0.38, 1.7, 1.32, 0.2, 0.45),
  saker: vy(0.72, 0.4, 1.75, 0.72, 0.2, 0.05),
  slut: vy(DV[0], 0.24, 1.05, DV[0], 0.15, DV[1]),
};
const BLUR = { himmel: 0.001, hel: 0.002, hel26: 0.002, ut: 0.002, glid: 0.003, bo: 0.003, rader: 0.0015, agg: 0.006, dino: 0.006, bonara: 0.006, sovnara: 0.006, vatten: 0.006, bron: 0.005, tag: 0.004, saker: 0.004, slut: 0.006 };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => BLUR[n] ?? 0.004 }), { glid } = KAM;
const GLIDER = { '02': [0.1, 3.2], '03': [-0.7, 1.4], '05': [-0.4, 1.4], '08': [0.9, 2.6], '09': [0, 1.4], '10': [-0.5, 1.4], '11': [-0.1, 1.4], '15': [-0.3, 1.7],
  '16': [0, 1.5], '21': [0.2, 1.6], '23': [0, 1.4], '25': [-0.1, 1.8], '26': [0.2, 1.8], '27': [-0.3, 1.8], '29': [0, 1.6], '30': [0, 1.5], '31': [0, 1.4], '32': [0, 1.5], '33': [0, 1.4] };
let forra = 'himmel';
for (const r of RAD) {
  if (r.id === '01') { KAM.vy(0, 'himmel'); continue; }
  // 31: sovnara (lila dinon skärs inte av)
  const namn = r.id === '31' ? 'sovnara' : r.id === '26' ? 'hel26' : r.st?.vy; if (!namn || namn === forra) continue; forra = namn;
  const [o, d] = GLIDER[r.id] || [0, 1.5]; glid(r.s + o, d, namn);
}
KAM.irisVid(S('33') + 1.0, v3(DV[0], Y0 + 0.13, DV[1]), 250, { iris: [0, 1.1, 2.1, 3.0], len: true });

// ================= ljudet =================
// Radernas ljud ligger kvar utom de som följer rörelsen här (hopp, rull, knarr, duns, pip i vågen, pop på räkningens ord)
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const e_ = (t, f, v, o = {}) => ({ t, fil: EF + f + '.m4a', vol: VOL(f) * v / 0.7, ...o });
const BORT = { '05': /^(hopp-mjuk|rar-hej)\//, '07': /^rull\//, '14': /^(rull|tra-knarr)\//, '15': /^duns\//, '21b': /^pip-dino\//, '24a': /^pop\//, '24b': /^pop\//, '33': /^hopp-mjuk\// };
const pa = (x0, t0, t1, f) => { for (let t = t0; t < t1; t += 0.01) if (f(t) >= x0) return t; return t1; };
const PABRO = pa(BRO0 + 0.04, PUTT[0], PUTT[1], t => xPutt(t) + GRIPP), MITTBRO = pa(BL.x, PUTT[0], PUTT[1], t => xPutt(t));
const EXTRA = [
  ...HOPPLAND.map((l, i) => e_(l, `hopp-mjuk/hopp-mjuk-${i % 3 + 1}`, 0.3)), e_(S('05') + 0.75, 'rar-hej/rar-hej-1', 0.55),
  e_(RULL[0], 'rull/rull-1', 0.45, { langd: RULL[1] - RULL[0] + 0.1, fade: 0.4 }),
  e_(PUTT[0], 'rull/rull-2', 0.3, { langd: PUTT[1] - PUTT[0], loop: true, fadeIn: 0.3, fade: 0.5 }), e_(PABRO, 'tra-knarr/tra-knarr-1', 0.3), e_(MITTBRO, 'tra-knarr/tra-knarr-2', 0.22),
  e_(LYFT[1] - 0.05, 'duns/duns-1', 0.3),
  ...PIP.slice(2).map((t, i) => e_(t, `pip-dino/pip-dino-${i % 3 + 1}`, 0.4)),
  ...TAL.map((t, i) => e_(t, `pop/pop-${i % 4 + 1}`, 0.3)),
  e_(S('02'), MATTA[0].replace(/\.m4a$/, ''), MATTA[1], { langd: DURATION - S('02'), loop: true, fadeIn: 2, fade: 2.5 }),
];
window.DINO099 = { ANTAL, SH, KLACK, TAL, PUTT, LYFT, RULL, BANT, SOV: [...Array(ANTAL).keys()].map(i => +SOV(i).toFixed(2)) };
// fframes: mätta tal som Rust inte räknar själv (bildernas mått efter trim, rutorna, de smås bredd, banans längd)
window.DINO099.FF = { BROW: BROK.w, BH, DACK, BOTC: [BOTC.width, BOTC.height], BOIMGW: BOIMG.width, BOH, BC, BYC, BRY, SB, SMB: SMA.map(D => D.bredd), SMS: SMA.map(D => D.s), HARSOV: SMA.map(D => D.harSov),
  AGGR: ruta(AGGT[0].duk), BROR: ruta(BROIMG), BL_, S0, BAK_, PABRO, MITTBRO, EA, EB, AK, HOPPLAND };
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !(BORT[r.id] && BORT[r.id].test(l[0]))) })) }, KAM.plan(DURATION), bildruta,
  { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0].replace(/\.m4a$/, ''), 0], RIT: KR.RIT, extra: EXTRA });
// den gamla tagningen räknar till tio: bara de fem första orden spelas, tills 24 spelas in igen (fem)
