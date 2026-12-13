// 082 Traktorn kör: musikvideo i samma papperskort, ljus och skuggor som Kritans bok, men utan bok (Sanna 2026-12-13: "kritans bok style but no book").
// Landet fyller hela bilden och rullar åt vänster; traktorn står nästan still. s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE;
// ---- takten: slag(s) = vilket slag vi är på (ur de uppmätta slagen), ner(s) = 1 på slaget ----
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));

// ---- vägen: FART [tid, enheter/s], vag(s) = hur långt traktorn kört ----
const FART = [[17.5, 0], [19.6, 0.46], [37.6, 0.46], [39, 0.28], [47.4, 0.28], [49, 0.62], [51.4, 0.62], [53.2, 0.46], [60.4, 0.46], [63, 0], [92.2, 0], [94, 0.46], [103.4, 0.46], [ORD.stopp + 0.1, 0], [SANG, 0]];   // pölen långsamt, "ganska raskt" fortare, stopp vid stallet och hemma
const STEG = 1 / 60, SUMMA = [0]; const fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= SANG / STEG + 2; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };

const TX = 0.2, PX = 0.5 / 735;   // traktorns plats och skala
// två backar (Upp och ner, upp och ner): krönen under traktorn mitt emellan "upp" och "ner"
const BL_ = (vag(36.75) - vag(34.35)), B0 = TX + vag(34.35) - BL_ / 2, backe = x => x < B0 || x > B0 + 2 * BL_ ? 0 : 0.045 * (1 - Math.cos(2 * Math.PI * (x - B0) / BL_)), djupet = z => mjuk((z + 1) / 0.6);
// ---- landet: remsor som rullar. Bilden speglas i varje skarv (MirroredRepeat), så att ingen skarv syns ----
const BRED = 14, remsor = [], MARK = [];
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB, ...(o.kort ? [1, 1] : [280, 24])), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m, transparent: !!o.genom })); scen.add(p); return p; };
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 2.5); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, 0.1); g.receiveShadow = true; MARK.push(g); }
const VZ = 0.03, VB_ = 0.4;   // vägens mitt och bredd
{ const W = 2048, H = 300, c = duk(W, H), x = c.getContext('2d');
  const form = e => { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, 22 - e + 5 * Math.cos(Math.PI * i / W * 6)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, H - 22 + e + 5 * Math.cos(Math.PI * i / W * 8)); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, ['#D2A673', '#E2BC8C', '#BC8E5C']), 0, 0);
  x.fillStyle = 'rgba(150,104,60,.28)'; for (const y of [104, 206]) { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, y - 15 + 3 * Math.cos(Math.PI * i / W * 10)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, y + 15 + 3 * Math.cos(Math.PI * i / W * 12)); x.fill(); }   // hjulspår
  for (let i = 0; i < 26; i++) { const u = (i * 0.7549 + 0.07) % 1, w = (i * 0.5698 + 0.2) % 1, r = 5 + 6 * ((i * 0.381) % 1); x.fillStyle = '#FFF6E4'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5 + 2.5, r + 2.5, 0, 0, 7); x.fill(); x.fillStyle = i % 3 ? '#B9A48C' : '#A58F78'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5, r, 0, 0, 7); x.fill(); }
  x.restore(); const g = remsa(c, 2.9, VB_, { genom: true }); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA + 0.0012, VZ); g.receiveShadow = true; MARK.push(g); }
// kullarna: silhuetten är cosinus med lutning 0 i båda ändar, så att spegelskarven blir mjuk
for (const [farg, k, z, hojd, rutaB, a, b, fas] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -1.75, 0.95, 3.4, 0.17, 0.05, 1], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -1.4, 0.72, 2.6, -0.12, 0.06, 1], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -1.02, 0.42, 2.1, 0.07, -0.04, 1]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.visible = k > 0.4; m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = djup(m.material.map); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#3FB0DE', '#62C2E8', '#2C9FD0'], 0.5)), emissive: '#3FB0DE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); h.receiveShadow = true; scen.add(h); }

// ---- kort: saker som står i landet. [bild, höjd, x längs vägen, z] ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['28,52,18', 0.55, 0.26], mjuk: true });
const [T1, T2, T3, STAKET, BUSKE, LADA, HONA, VIT, HOBAL, MOLN1, MOLN2, SOL] = await Promise.all([...['trad-var-1', 'trad-var-2', 'trad-var-3', 'staket'].map(n => P + n + '.png'), RQ + 'blabarsbuske/cut/blabarsbuske.png', RQ + 'ladugard/cut/ladugard.png', RQ + 'hona-fyra/cut/hona-hel.png', '/assets/bakgrunder/vagen-saker/blomma-vit.png', P + 'halmbal.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const LANDET = [[LADA, 0.82, 0.62, -0.72], [HOBAL, 0.2, 1.32, -0.5], [HONA, 0.17, 3.55, -0.3], [BUSKE, 0.2, 3.95, -0.46]];
const STALLET = vag(64) + 2.05, HEMMA = vag(110) + 1.0, fritt = x => (x < STALLET - 1.75 || x > STALLET + 0.75) && (x < HEMMA - 0.85 || x > HEMMA + 0.6), POLX = TX + (800.8 - 525) * PX + vag(ORD.plask);
LANDET.push([await lad(RQ + 'stall/cut/stall.png'), 0.76, STALLET, -0.55], [LADA, 0.82, HEMMA, -0.72], [HOBAL, 0.2, HEMMA + 0.78, -0.5], [HONA, 0.17, vag(50) + 1.1, -0.3], [BUSKE, 0.2, POLX + 0.75, -0.46], [HOBAL, 0.2, vag(57) + 0.9, -0.48]);
for (let i = 0; i < 28; i++) { const x = 1.9 + i * 1.15 + 0.2 * Math.sin(i * 2.3); if (fritt(x)) LANDET.push([[T2, T1, T3][i % 3], [0.78, 0.62, 0.7][i % 3], x, -0.66 - 0.08 * (i % 2)]); }
for (const [a, n] of [[4.9, 7], [B0 + 2 * BL_ + 0.4, 5], [vag(54), 8], [vag(98), 7]]) for (let i = 0; i < n; i++) if (i % 5 !== 3 && fritt(a + i * 0.42)) LANDET.push([STAKET, 0.2, a + i * 0.42, -0.36]);
for (let i = 0; i < 72; i++) LANDET.push([VIT, 0.07 + 0.03 * (i % 3) / 2, -0.9 + i * 0.47 + 0.12 * Math.sin(i * 5), i % 3 === 1 ? 0.36 + 0.03 * (i % 2) : -0.24 - 0.04 * (i % 2)]);
for (const x of [-1.0, -2.1]) LANDET.push([x < -2 ? T1 : T3, 0.68, x, -0.66]);
const SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), x0: x, z0: z, vajar: m === VIT ? 0.06 : h > 0.5 && m !== LADA ? 0.012 : 0, hona: m === HONA }));
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m))); o.castShadow = false; o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
const MOLNEN = [himlen(MOLN1, 0.24, -0.95, 1.1, -2.28, 0.03), himlen(MOLN2, 0.17, 0.3, 1.16, -2.29, 0.03), himlen(MOLN1, 0.2, 2.35, 1.1, -2.28, 0.03)], SOLEN = himlen(SOL, 0.36, 1.25, 1.08, -2.3).o;

// ---- traktorn och släpet: platta delar i var sin grupp, foten (marken) i origo. px = traktorns bildpunkter ----
const TZ = VZ, hjulC = (i, r) => {   // hjulet i egen duk med klackar och bultar (014 v2), så att snurret syns
  const n = Math.ceil(r * 2), c = duk(i.width, i.height), x = c.getContext('2d'), m = i.width / 2; x.drawImage(i, 0, 0); x.translate(m, i.height / 2);
  x.fillStyle = 'rgba(61,59,58,.75)'; for (let j = 0; j < 16; j++) { const v = j * Math.PI / 8; x.beginPath(); for (const [q, d] of [[0.8, -0.09], [0.955, -0.04], [0.955, 0.14], [0.8, 0.09]]) x.lineTo(q * r * Math.cos(v + d), q * r * Math.sin(v + d)); x.fill(); }
  const nav = r * 0.4; x.fillStyle = '#8E8E8A'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(0.58 * nav * Math.cos(v), 0.58 * nav * Math.sin(v), nav * 0.12, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, nav * 0.24, 0, 7); x.fill(); return c; };
const del = (G, map, w, h, x, y, z) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const TRAK = new THREE.Group(), SLAP = new THREE.Group(); scen.add(TRAK, SLAP); TRAK.name = 'traktorn'; SLAP.name = 'släpet';
const TR = RQ + 'traktor-gron-v2/cut/', BOTT = 877, MITT = 525, tx = x => (x - MITT) * PX, ty = y => (BOTT - y) * PX;
// taket (framsidans px över y 300) ligger bakom kaninen, så att öronen inte går genom det när kaninen hoppar upp och ner
const delY = (i, a, b) => { const c = duk(1024, 1024); c.getContext('2d').drawImage(i, 0, a, 1024, b - a, 0, a, 1024, b - a); return tex(c); }, FRAM = await bild(TR + 'traktor-fram.png');
for (const [t, z] of [[tex(await bild(TR + 'traktor-bak.png')), 0], [delY(FRAM, 0, 300), 0.003], [delY(FRAM, 300, 1024), 0.012]]) del(TRAK, t, 1024 * PX, 1024 * PX, tx(512), ty(512), z);
const klippR = (i, cx, cy, r) => { const c = duk(2 * r + 4, 2 * r + 4), x = c.getContext('2d'); x.drawImage(i, r + 2 - cx, r + 2 - cy); return c; };
const HJUL = [];
for (const [n, cx, cy, r] of [['hjul-bak', 290.9, 690.5, 186.5], ['hjul-fram', 800.8, 753.9, 119.1]]) { const c = hjulC(klippR(await bild(TR + n + '.png'), cx, cy, r + 14), r); HJUL.push({ m: del(TRAK, tex(c), c.width * PX, c.height * PX, tx(cx), ty(cy), 0.017), r: r * PX }); }
// släpet (slap-rott): skalan ur skissen, flaket framför morötterna
const SRIGG = await (await fetch(RQ + 'slap-rott/slap-rott-rigg.json')).json(), [SW, SH] = SRIGG.storlek, SP = 720 * PX / SW, sx = x => (x - SW / 2) * SP, sy = y => (SH - 9 - y) * SP, SLAPX = tx(165) - SW * SP / 2;
del(SLAP, tex(await bild(RQ + 'slap-rott/cut/slap.png')), SW * SP, SH * SP, 0, sy(SH / 2), 0.012);
for (const [cx, cy, r] of SRIGG.hjul) { const c = hjulC(await bild(RQ + 'slap-rott/cut/slap-hjul.png'), r); HJUL.push({ m: del(SLAP, tex(c), c.width * SP, c.height * SP, sx(cx), sy(cy), 0.02), r: r * SP }); }
const MOROT = await lad(RQ + 'morot/cut/morot-staende-2.png'), KANTEN = sy(60);
// LAST: när moroten landar i släpet (en på varje "lasta på", den stora på "stora", den minsta på "små"); TAR: när hästen äter den
const LAST = [1.5, 5.2, 3.75, 7.4, 9.6, 8.4], TAR = [76.2, 77.7, 79.2, 80.7, 82.2, 83.6];
const MOROTTER = [[255, 12, 0], [295, -9, -1], [235, 7, 1], [350, -5, -1], [265, 10, 0], [180, -11, 1]].map(([h, v, l], i) => { const H = h * PX, m = del(scen, MOROT, H * MOROT.image.width / MOROT.image.height, H, 0, 0, 0); return { m, v: v * Math.PI / 180, x: sx(250 + i * 208), y: KANTEN + 0.06 * H, z: 0.004 - 0.003 * (1 - l) - 0.0004 * i, i }; });
const skuggor = [[TRAK, 0, 0.62], [SLAP, -0.02, 0.5]].map(([G, dx, w]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { f, G, dx }; });
// vattenpölen på vägen och dropparna som stänker när hjulen kör i den
const plan2 = (c, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex(c), transparent: true })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.renderOrder = 1; scen.add(m); return m; };
const klump = (w, h, farg, e = 12) => { const c = duk(w, h), x = c.getContext('2d'), form = q => { x.beginPath(); for (let i = 0; i <= 80; i++) { const v = i / 80 * 2 * Math.PI, k = 1 + 0.05 * Math.sin(3 * v + 1) + 0.035 * Math.sin(5 * v); x.lineTo(w / 2 + (w * 0.44 - q) * k * Math.cos(v), h / 2 + (h * 0.42 - q) * k * Math.sin(v)); } x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(e); x.clip(); x.drawImage(krit(w, h, farg), 0, 0); x.restore(); return [c, x]; };
const [PC, px] = klump(900, 420, ['#4DB7E6', '#7BCFF0', '#36A3D6']); px.strokeStyle = 'rgba(255,255,255,.65)'; px.lineWidth = 9; px.lineCap = 'round'; for (const [a, b, w] of [[300, 150, 130], [560, 235, 170], [330, 300, 90]]) { px.beginPath(); px.moveTo(a - w / 2, b); px.quadraticCurveTo(a, b - 18, a + w / 2, b); px.stroke(); }
const POL = plan2(PC, 0.62, 0.27); POL.position.y = SIDA + 0.0022;
const DROPPE = (() => { const c = duk(120, 160), x = c.getContext('2d'), d = e => { x.beginPath(); x.moveTo(60, 8 - e); x.bezierCurveTo(70, 50, 108 + e, 70, 106 + e, 104); x.arc(60, 104, 46 + e, 0, Math.PI); x.bezierCurveTo(12 - e, 70, 50, 50, 60, 8 - e); x.fill(); }; x.fillStyle = '#FFFDF6'; d(6); x.fillStyle = '#5BC0EA'; x.save(); x.translate(60, 92); x.scale(0.84, 0.84); x.translate(-60, -92); d(0); x.restore(); return tex(c); })();
const DROPPAR = []; for (const [hx, w] of [[tx(800.8), 1], [tx(290.9), 1], [SLAPX + sx(1158.5), 0.6], [SLAPX + sx(409.5), 0.6]]) for (let i = 0; i < 9; i++) { const m = del(scen, DROPPE, 0.036, 0.048, 0, 0, 0); m.castShadow = false; const u = (i - 4) / 4, d = TX + hx; DROPPAR.push({ m, t0: 0, d, vx: 0.75 * u + 0.05, vy: w * (1.15 - 0.35 * u * u + 0.3 * Math.sin(i * 7.3)), z: 0.05 + 0.035 * (i % 3), k: 1.1 + 0.7 * ((i * 0.618) % 1) }); }
const nar = X => { let i = SUMMA.findIndex(v => v >= X); return i * STEG; };   // sångens tid när vägen är X lång
for (const d of DROPPAR) d.t0 = nar(POLX - d.d);
// moroten i tassen: spetsen mot hästen, en tugga på varje "mums"
const BITEN = [0, 1, 2].map(n => { const i = MOROT.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'destination-out'; if (n) { const y = i.height * (1 - 0.27 * n); x.fillRect(0, y, i.width, i.height); for (const q of [0.3, 0.5, 0.7]) { x.beginPath(); x.arc(i.width * q, y, i.width * 0.12, 0, 7); x.fill(); } } return tex(c); });
const HALL = 0.19, HALLEN = BITEN.map(t => { const m = del(scen, t, HALL * MOROT.image.width / MOROT.image.height, HALL, 0, 0, 0); m.rotation.z = Math.PI / 2; return m; });
const KORGB = await bild(RQ + 'korg/cut/korg-v3-tunn.png'), MB = MOROT.image, KORGT = [0, 1, 2].map(n => { const c = duk(1024, 1160), x = c.getContext('2d'); x.drawImage(KORGB, 0, 136);   // morötterna ligger i korgen: bakom den främre kanten
  for (const [cx, v] of [[415, -0.2], [610, 0.18]].slice(0, n)) { x.save(); x.translate(cx, 640); x.rotate(v); x.drawImage(MB, -150, -400, 300, 300 * MB.height / MB.width); x.restore(); }
  x.beginPath(); x.moveTo(0, 636); x.lineTo(150, 636); x.quadraticCurveTo(512, 776, 874, 636); x.lineTo(1024, 636); x.lineTo(1024, 1160); x.lineTo(0, 1160); x.closePath(); x.clip(); x.drawImage(KORGB, 0, 136); return tex(c); });
const KORG = KORGT.map(t => { const m = del(scen, t, 0.24, 0.24 * 1160 / 1024, 0, 0, 0); return m; }), KORGY = SIDA + 0.24 * (1160 / 2 - 110 - 8) / 1024;
// avgaspuffarna, en på varje "brum"
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#DDE1E6', '#EEF1F4', '#CBD1D9']), 0, 0); x.restore(); return tex(c); })();   // egen rund puff, så att röken inte ser ut som ett moln
const PUFF = Array.from({ length: 2 }, () => del(scen, ROK, 0.12 / 0.9, 0.12, 0, 0, 0)); for (const m of PUFF) m.castShadow = false;

// ---- kaninen i sätet: kort mellan traktorns baksida och framsida, benen och svansen gömda i karet ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER, TOPP = 31, MH = 505 * PX, G = L.figur(512, FOT, 1, $('figurer'));
VB.h = 1500; const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, kontakt: false }), { m: kanin, BL } = FIG; kanin.name = 'kaninen';
L.rita(G, L.NEUTRAL, L.POSE0); 
const iRefr = s => ORD.kor.findIndex(([a], i) => s >= a - 0.4 && s < ORD.brum[i][1] + 1.9);
// lutar sig: vänster på första "kör", höger på andra, rak på "traktorn kör" (ingen ratt, Sanna 2026-12-13)
const sving = s => { let r = 0; ORD.kor.forEach(([a, b]) => { r += -bump(a - 0.15, b - 0.05, s, 0.3) + bump(b - 0.15, b + 0.85, s, 0.3); }); return r; };
const brum = s => Math.max(0, ...ORD.brum.flat().map(a => bump(a - 0.05, a + 0.45, s, 0.14)));
// var kaninen är: [från s, plats]. 'sate' = i sätet, annars [x, z] på marken. Hoppen (HOPP) går mellan sätet och marken framför traktorn
const LASTAR = [-0.74, TZ + 0.03], FRAMFOR = [TX - 0.02, TZ + 0.17], HOSHAST = [0.74, TZ + 0.06], BREDVID = [-0.01, TZ + 0.17];
const PLATS = [[-9, LASTAR], [10.85, FRAMFOR], [12.0, 'sate'], [65.45, HOSHAST], [74.9, BREDVID], [84, HOSHAST], [91.6, 'sate'], [112.1, FRAMFOR], [114.5, HOSHAST]];
const HOPP = [[12.0, 12.85, FRAMFOR, 1], [65.45, 66.35, HOSHAST, 0], [112.1, 112.95, FRAMFOR, 0]];   // [start, slut, marken, 1 = upp i sätet]
const iSatet = s => PLATS.findLast(a => s >= a[0])[1] === 'sate', SITS = () => TRAK.localToWorld(v3(tx(488), ty(740), 0.006));
function kaninPlats(s) {   // [plats, i luften 0–1, u = 0 i sätet … 1 på marken]
  const h = HOPP.find(([a, b]) => s >= a && s < b), sits = SITS(), mk = SIDA + 0.004;
  if (!h) { const q = PLATS.findLast(a => s >= a[0])[1]; return q === 'sate' ? [sits, 0, 0] : [v3(q[0], mk, q[1]), 0, 1]; }
  const [a, b, g, upp] = h, v = (s - a) / (b - a), u = upp ? 1 - v : v, topp = SIDA + 0.27;   // högt rakt upp, ut framför, sedan ner: fötterna går aldrig genom huven
  const y = u < 0.42 ? lerp(sits.y, topp, Math.sin(u / 0.42 * Math.PI / 2)) : lerp(topp, mk, ((u - 0.42) / 0.58) ** 2);
  return [v3(lerp(sits.x, g[0], mjuk((u - 0.3) / 0.7)), y, lerp(sits.z, g[1], mjuk((u - 0.3) / 0.22))), Math.sin(Math.PI * u), u];
}
const VINKAR = [[63.3, 65.25], [116.5, 124.5]], sats = s => Math.max(0, ...HOPP.map(([a, b]) => Math.max(bump(a - 0.4, a + 0.06, s, 0.2), bump(b - 0.05, b + 0.35, s, 0.14))));
const dans = s => Math.max(bump(84.2, 91.5, s, 0.6), bump(113.2, 116.4, s, 0.4));
function kaninen(s) {
  const r = sving(s), b = brum(s), kor = k01(fart(s) / 0.4), g = gunga(s), sits = iSatet(s) && !HOPP.some(([a, c]) => s >= a && s < c) ? 1 : 0, dn = dans(s);
  const stor = bump(ORD.titta + 0.2, 42.4, s, 0.15), mums = bump(66.1, 71, s, 0.2), hopp = kaninPlats(s)[1];
  let f = { ...L.blanda('glad', stor > 0.5 ? 'forvanad' : 'ivrig', (b > 0.5 || stor > 0.5 || hopp > 0.2 || dn > 0.5) ? 1 : 0), armar: [0, 0] }, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  f.titt = [13 * lerp(0.3, 1, Math.max(kor, stor)) + 4 * r, 0];
  if (s < 10.85) f.titt = [12, 4]; if (s > 63 && s < 74.9) f.titt = [13, -3]; if (s > 74.9 && s < 84) f.titt = [-13, 0]; if (s > 84 && s < 91.6 || s > 114.5) f.titt = [6 + 4 * g, 0];
  [f, p] = L.vila(f, p, s + FORE);
  if (sits) Object.assign(p, { fram: [1, 1], armar: [-100 + 8 * r, -100 - 8 * r], klapp: 70, armY: 45 });
  Object.assign(p, { luta: 1.6 * g * Math.max(kor, 2.6 * dn) + 8 * r, boj: 2.2 * gunga(s, 2, -0.08) * Math.max(kor, 1.6 * dn), strack: -0.02 * ner(s) ** 2 * Math.max(kor, 1.5 * dn) + 0.03 * b - 0.06 * sats(s) + 0.05 * hopp, rikt: 0.25 * kor + 0.35 * r });
  if (s < 10.85) { const k = Math.max(...LAST.map(a => bump(a - 0.75, a - 0.05, s, 0.22))); p.armar = [12, 20 + 75 * k]; p.rikt = 0.4; p.luta += 4 * k; }   // kastar upp moroten i släpet
  if (hopp > 0) p.armar = [70 * hopp, 70 * hopp];
  if (dn > 0) p.armar = [dn * (62 + 22 * g), dn * (62 - 22 * g)];
  if (mums > 0) { p.armar = [8, 72 * mums]; p.rikt = 0.4 * mums; }   // räcker fram moroten
  { const u = bump(ORD.mycket - 0.3, 74.9, s, 0.4); if (u > 0) { p.armar = [u * (82 + 10 * gunga(s)), 8 + 14 * u]; p.luta -= u * (4 + 2 * gunga(s)); p.rikt = -0.4 * u; f.titt = [lerp(13, -13, u), -1]; } }   // visar hästen alla morötterna i släpet
  if (s > 74.9 && s < 84) p.armar = [30 + 18 * ner(s), 30 + 18 * ner(s)];
  for (const [a, c] of VINKAR) if (s >= a && s < c) { const u = bump(a, c, s, 0.4), v = 100 + (sits ? 18 : 14) * Math.sin(2 * Math.PI * 1.3 * (s - a));   // i sätet med höger arm (vänster göms av hjulhuset), på marken med vänster
    if (sits) { p.fram = [1, 1 - u]; p.klapp = 70 * (1 - u); p.armY = lerp(45, -55, u); p.armar = [-100, lerp(-100, v, u)]; } else { p.fram = [0, 0]; p.armar = [v * u, p.armar[1]]; } p.luta += (sits ? -5 : 2) * u; }
  const o = 5 * gunga(s, 2, -0.25) * Math.max(kor, dn) + 6 * r; p.oron = [-o + 4 * kor, o + 4 * kor];
  f = { ...f, ...L.blanda('glad', 'jatteglad', 1), titt: [0, 0] }; return [renaOgon(BL, f, s + FORE), p];
}

// ---- hästen (hast-fyra från 076): delarna på en duk, varje bildruta. Riggen tittar åt vänster; flip −1 = åt höger, byts bara vid klipp ----
const HH = 0.46, HR = await (await fetch(RQ + 'hast-fyra/hast-rigg.json')).json(), HI = Object.fromEntries(await Promise.all(HR.lager.map(async d => [d, await bild(RQ + 'hast-fyra/' + (d === 'body' ? HR.kropp : HR.delar[d].fil))])));
const HPX = HH / 870, HC = duk(1224, 1124), hq = HC.getContext('2d'), HT = tex(HC), HFOT = 930, HMITT = 512, [MX, MY, MW] = HR.mun, GR = Math.PI / 180;
const hast = new THREE.Mesh(new THREE.PlaneGeometry(1224 * HPX, 1124 * HPX).translate(0, (HFOT - 462) * HPX, 0), urklipp(HT)); skugga(hast); Object.assign(hast.material, { emissive: new THREE.Color('#fff'), emissiveMap: HT, emissiveIntensity: 0.2 }); hast.customDepthMaterial = djup(HT); hast.name = 'hästen'; scen.add(hast);
const hvrid = ([x, y], g) => { hq.translate(x, y); hq.rotate(g * GR); hq.translate(-x, -y); };
function ritaHast({ ben = [0, 0], svans = 0, hg = 0, ned = 0, mu = 0, gl = 1, stora = 0, bl = 1, titt = 0 }) {
  hq.setTransform(1, 0, 0, 1, 0, 0); hq.clearRect(0, 0, 1224, 1124); hq.setTransform(1, 0, 0, 1, 100, 100);
  for (const d of HR.lager) { hq.save();
    if (d.startsWith('ben')) hq.translate(0, -30 * ben[d === 'ben-1' || d === 'ben-4' ? 0 : 1]);
    else if (d === 'svans') { hq.translate(-45, 8); hvrid(HR.delar.svans.vridpunkt, svans); }
    else if (d === 'huvud') { hq.translate(0, ned); hvrid(HR.delar.huvud.vridpunkt, hg); }
    hq.drawImage(HI[d], 0, 0);
    if (d === 'huvud') {
      for (const [x, y, r] of HR.kinder) { const g = hq.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, HR.kind_farg + 'AA'); g.addColorStop(0.6, HR.kind_farg + '66'); g.addColorStop(1, HR.kind_farg + '00'); hq.fillStyle = g; hq.beginPath(); hq.ellipse(x, y, r, r * 0.78, 0, 0, 7); hq.fill(); }
      for (const [x0, y, r0] of HR.oga) { const r = r0 * (1 + 0.25 * stora), x = x0 + 6 * titt; hq.fillStyle = '#2B2523'; hq.beginPath(); hq.ellipse(x, y, r, Math.max(2, r * 1.12 * bl), 0, 0, 7); hq.fill(); if (bl > 0.5) { hq.fillStyle = 'rgba(255,255,255,.85)'; hq.beginPath(); hq.arc(x - r * 0.35, y - r * 0.4, r * 0.32, 0, 7); hq.fill(); } }
      hq.strokeStyle = hq.fillStyle = '#5A2E14'; hq.lineWidth = 5; hq.lineCap = hq.lineJoin = 'round'; hq.beginPath(); const w = MW * (1 + 0.25 * mu);
      if (mu > 0.05) { hq.moveTo(MX - w / 2, MY); hq.quadraticCurveTo(MX, MY + 42 * mu, MX + w / 2, MY); hq.closePath(); hq.fill(); } else { hq.moveTo(MX - w / 2, MY - 3); hq.quadraticCurveTo(MX, MY + 6 + 10 * gl, MX + w / 2, MY - 3); } hq.stroke(); }
    hq.restore(); }
  HT.needsUpdate = true;
}
// hästens plats: kikar fram bakom stallet, kliver ut åt vänster och fram till vägen; bakom släpet; dans; travar före traktorn; hemma
const VID = [1.2, TZ - 0.02], HVAG = [[61.4, [1.62, -0.66]], [62.9, [1.46, -0.66]], [64.9, [1.46, -0.66]], [65.7, [1.1, -0.66]], [66.5, VID], [ORD.mums[0] - 0.35, VID], [ORD.mums[0] + 0.1, [1.11, VID[1]]], [ORD.mums[1] - 0.15, [1.11, VID[1]]], [ORD.mums[1] + 0.1, [1.05, VID[1]]], [70.3, [1.05, VID[1]]], [70.8, VID]];   // ett litet kliv närmare för varje tugga
function hastPlats(s) {   // [x, z, flip, går]
  if (s < 74.9) { const dx = vag(63) - vag(s); if (s < 61.4) return [1.62 + dx, -0.66, 1, 0]; const i = HVAG.findLastIndex(a => a[0] <= s), [a, p] = HVAG[i], [b, q] = HVAG[i + 1] ?? [a + 1, p], u = mjuk((s - a) / (b - a)); return [lerp(p[0], q[0], u) + dx, lerp(p[1], q[1], u), 1, p !== q && i > 1 && i < 5 ? 1 : 0]; }
  if (s < 84) return [-0.67, TZ + 0.06, -1, 0]; if (s < 91.6) return [VID[0], VID[1], 1, 0];
  if (s < 114.5) return [0.94 + 0.02 * gunga(s, 4), TZ - 0.12, -1, k01(fart(s) / 0.3)]; return [VID[0], VID[1], 1, 0];
}
const ater = s => Math.max(0, ...TAR.map(a => bump(a - 0.55, a + 0.1, s, 0.3))), tugg = s => [...ORD.mums, ...TAR.map(a => a + 0.1)].reduce((m, a) => Math.max(m, bump(a, a + 0.85, s, 0.08)), 0);
function hasten(s) {
  const [x, z, flip, gar] = hastPlats(s), dn = dans(s), steg = (slag(s) % 2) * Math.PI, e = ater(s), mum = s > 74.9 ? 0 : bump(ORD.mums[0] - 0.5, 70.6, s, 0.3), bl = 1 - bump((Math.floor(s / 3.7) * 3.7) + 1.1, (Math.floor(s / 3.7) * 3.7) + 1.27, s, 0.07);
  hast.position.set(x, SIDA + 0.012 * gar * Math.abs(Math.sin(steg)) + 0.016 * dn * (1 - ner(s)) ** 1.5, z); hast.scale.x = flip; hast.visible = false && s > 55 && Math.abs(x) < 4;
  ritaHast({ ben: [Math.max(0, Math.sin(steg)) * Math.max(gar, 0.5 * dn), Math.max(0, -Math.sin(steg)) * Math.max(gar, 0.5 * dn)], svans: 7 * gunga(s, 2) * Math.max(0.4, gar, dn), hg: 2.5 * gunga(s, 2, 0.2) * Math.max(0.4, dn, gar) - 5 * e - 6 * mum, ned: 18 * e + 95 * mum,
    mu: tugg(s) * (0.35 + 0.35 * Math.abs(Math.sin(s * 11))) + 0.7 * bump(64.5, 65.4, s, 0.12), stora: bump(ORD.mycket - 0.2, 74.8, s, 0.15), titt: s > 70.9 && s < 74.9 ? -1 : 0, bl });
}

const [HSK, KSK] = [[0.42, 0.1], [0.2, 0.07]].map(([w, h]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return f; });
// ---- bildrutan ----
const { ljus } = ljuset(scen), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
async function bildruta(t) {
  const s = t - FORE, o = vag(s), kor = k01(fart(s) / 0.4), gupp = (d = 0) => 0.0055 * (1 - ner(s - d)) ** 2 * kor;
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  const p0 = B0 - o, ihojd = (x, z) => backe(x + o) * djupet(z), bak_ = p0 < 4.6 && p0 + 2 * BL_ > -4.6;
  if (bak_ || MARK.bojd) { for (const g of MARK) { const P = g.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, bak_ ? ihojd(P.getX(i), g.position.z - P.getY(i)) : 0); P.needsUpdate = true; g.geometry.computeVertexNormals(); } MARK.bojd = bak_; }
  SAKER.forEach((k, i) => { const x = k.x0 - o, h = ihojd(x, k.z0); if (k.flik) k.flik.scale.setScalar(k.vajar === 0.06 ? 1 : 0.001); k.m.visible = k.vajar === 0.06 && Math.abs(x) < 4.5; k.m.position.x = x; k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13) + (k.hona ? -0.08 * ner(s) ** 4 : 0); k.m.position.y = k.y + h + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) { k.flik.visible = k.m.visible; k.flik.position.x = x; k.flik.position.y = (k.flikY ??= k.flik.position.y) + h; } });
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = x - o * k * 0.33 - 0.003 * s); SOLEN.rotation.z = 0.05 * gunga(s);
  const pa = (G, a, b) => { const ya = ihojd(G.position.x + a, TZ), yb = ihojd(G.position.x + b, TZ), v = Math.atan2(yb - ya, b - a); G.rotation.z += v; G.position.y += ya - a * Math.sin(v); };   // båda hjulen på marken i backen
  TRAK.position.set(TX + 0.02 * Math.sin(s * 0.7) * kor, SIDA + gupp(), TZ); TRAK.rotation.z = 0.008 * gunga(s, 1) * kor; pa(TRAK, tx(290.9), tx(800.8));
  SLAP.position.set(TRAK.position.x + SLAPX, SIDA + gupp(0.09), TZ - 0.002); SLAP.rotation.z = 0.01 * gunga(s - 0.09, 1) * kor; pa(SLAP, sx(409.5), sx(1158.5)); TRAK.updateMatrixWorld(true); SLAP.updateMatrixWorld(true);
  SLAP.position.x += TRAK.localToWorld(v3(tx(165), sy(590), 0)).x - SLAP.localToWorld(v3(sx(SW), sy(590), 0)).x;   // dragstången sitter kvar i traktorn i backen
  for (const h of HJUL) h.m.rotation.z = -o / h.r;   // rullar lika långt som vägen flyttas
  TRAK.updateMatrixWorld(true); SLAP.updateMatrixWorld(true); const sits = kaninPlats(s)[0];
  for (const { m, v, x, y, z, i } of MOROTTER) { const a = LAST[i] - 0.6, u = k01((s - a) / 0.6), e = s - (TAR[i] - 0.3), mal = SLAP.localToWorld(v3(x, y + 0.006 * Math.max(0, gunga(s - 0.12, 1, i * 0.3)) * kor, z));
    m.visible = s >= a && e < 0.5; if (!m.visible) continue;
    const h = v3(LASTAR[0] + 0.1, SIDA + 0.2, LASTAR[1] + 0.02), k = mjuk(u / 0.8), yb = u < 0.5 ? lerp(h.y, SIDA + 0.42, Math.sin(u * Math.PI)) : lerp(SIDA + 0.42, mal.y, ((u - 0.5) / 0.5) ** 1.8);   // upp i en båge och rakt ner i flaket, aldrig genom kanten
    m.position.set(lerp(h.x, mal.x, k), u < 1 ? yb : mal.y, lerp(h.z, mal.z, mjuk(u / 0.5))); m.rotation.z = SLAP.rotation.z + v + (1 - u) * 1.2 + 0.05 * gunga(s - 0.12, 1, i * 0.4) * kor; m.scale.setScalar(1);
    if (e > 0) { const q = k01(e / 0.5), hp = hastPlats(s); m.position.x = lerp(lerp(mal.x, Math.max(mal.x, -0.38), mjuk(q / 0.25)), hp[0] + hp[2] * (MX - HMITT) * HPX, mjuk((q - 0.25) / 0.75)); m.position.y = lerp(mal.y, SIDA + (HFOT - MY - 30) * HPX, q) + 0.14 * Math.sin(Math.PI * Math.sqrt(q)); m.position.z = lerp(mal.z, hp[1] + 0.03, mjuk((q - 0.3) / 0.2)); m.scale.setScalar(Math.max(0.05, 1 - mjuk((q - 0.55) / 0.45))); } }   // hästen tar den
  { const [X, Y] = [POLX - o, SIDA + 0.0022]; POL.visible = Math.abs(X) < 4.5; POL.position.set(X, Y, TZ + 0.02); }
  for (const { m, t0, d, vx, vy, z, k } of DROPPAR) { const u = s - t0, y = vy * u - 1.9 * u * u; m.visible = u > 0 && y > -0.01; if (m.visible) { m.position.set(d + vx * u - 0.1 * u, SIDA + 0.02 + y, TZ + z); m.rotation.z = Math.atan2(-(vx), Math.max(0.15, Math.abs(vy - 3.8 * u))) * 0.8; m.scale.setScalar(k); } }
  { const n = s < ORD.mums[0] + 0.1 ? 0 : s < ORD.mums[1] + 0.1 ? 1 : 2, syns = s > 66.35 && s < ORD.gott; HALLEN.forEach((m, i) => { m.visible = syns && i === n; m.position.set(sits.x + 0.185, SIDA + 0.172, sits.z - 0.006); }); }
  { const X = -0.99 - o, n = s < LAST[5] - 0.6 ? 2 : s < LAST[4] - 0.6 ? 1 : 0; KORG.forEach((m, i) => { m.visible = X > -4.5 && i === n; m.position.set(X, KORGY, TZ + 0.02); }); }
  hasten(s); for (const [f, x, z] of [[HSK, hast.position.x, hast.position.z], [KSK, sits.x, sits.z]]) f.position.set(x, SIDA + 0.0026, z + 0.01); HSK.visible = hast.visible; KSK.visible = kaninPlats(s)[2] > 0.5;
  for (const { f, G: g, dx } of skuggor) { f.position.set(g.position.x + dx, SIDA + 0.0024 + ihojd(g.position.x, TZ), TZ + 0.02); f.rotation.set(-Math.PI / 2, 0, g.rotation.z, 'ZYX'); }
  { const alla = ORD.brum.flat(), topp = TRAK.localToWorld(v3(tx(752), ty(318), 0)); PUFF.forEach((m, j) => { const a = alla.filter((_, i) => i % 2 === j).findLast(q => s >= q - 0.05 && s < q + 1.35); m.visible = a != null; if (a == null) return; const u = (s - a + 0.05) / 1.4; // rakt upp förbi taket som en liten puff, växer och driver bakåt först ovanför det; bakom hela traktorn, så att den aldrig hamnar mellan dess lager
      const upp = 1 - (1 - k01(u)) ** 1.7, fri = mjuk((u - 0.45) / 0.45), stl = (0.42 + 0.14 * k01(u * 4) + 0.3 * fri) * k01(u * 12) * (1 - mjuk((u - 0.8) / 0.2));
      m.visible = stl > 0.12; m.position.set(topp.x + 0.022 * mjuk(u / 0.3) - 0.03 * fri, topp.y + 0.01 + 0.155 * upp, TZ - 0.012 - 0.004 * j); m.scale.setScalar(stl + 0.001); m.rotation.z = 0.3 * u; }); }
  const [f, p] = kaninen(s); L.rita(G, f, p); G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => kaninPlats(s)[2] < 0.2 ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  kanin.position.copy(sits); if (iSatet(s)) kanin.position.y += 0.018 * bump(...VINKAR[0], s, 0.4);   // reser sig lite när den vinkar
  kanin.position.y += 0.014 * dans(s) * (1 - ner(s)) ** 1.5; kanin.rotation.z = kaninPlats(s)[2] < 0.3 ? TRAK.rotation.z : 0; scen.updateMatrixWorld(true);
  await FIG.textur(t); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];   // mitt i bild (x, y), avstånd
const VY = { hel: V(-0.06, 0.4, 2.05, { dy: 0.22 }), kor: V(-0.07, 0.35, 1.72), forare: V(0.23, 0.37, 1.02, { dy: 0.09 }), hjul: V(0.08, 0.35, 1.22, { dy: 0.07 }),
  flak: V(-0.52, 0.27, 1.2), hoppa: V(0.18, 0.34, 1.35), backe: V(-0.02, 0.43, 2.0), ser: V(0.82, 0.38, 2.05), pol: V(0.26, 0.2, 1.0), vinken: V(0.055, 0.335, 0.95, { dx: 0, dy: 0.05 }), hej: V(0.75, 0.4, 1.95), ge: V(0.93, 0.27, 1.2), mums: V(1.0, 0.29, 0.85), mycket: V(0.4, 0.37, 1.95), ata: V(-0.37, 0.31, 1.35), dans: V(0.96, 0.29, 1.35), hel3: V(0.3, 0.4, 1.95) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /forare|hjul|mums|pol|vinken/.test(n) ? 0.004 : 0.002 });
const [k, b] = [ORD.kor, ORD.brum], refr = (i, vid) => [[k[i][0] - 0.2, vid || 'kor'], [b[i][0] - 0.15, 'hjul'], [k[i + 1][0] - 0.1, 'forare'], [b[i + 1][0] - 0.15, vid || 'hel']];
for (const [t, n] of [[-FORE, 'hel'], [0.9, 'flak'], [10.85, 'hoppa'], [16.1, 'kor'], ...refr(0), [32.9, 'backe'], [37.5, 'forare'], [40.1, 'ser'], [44.6, 'pol'], [48.3, 'hel'], ...refr(2), [62.3, 'hej'], [63.45, 'vinken'], [65.1, 'hej'],   // hästen kikar fram, närbild på vinken (Sanna 2026-12-13), hästen igen
   [66.5, 'ge'], [68.4, 'mums'], [70.95, 'mycket'], [74.9, 'ata'], [84, 'dans'], [91.6, 'hel3'], ...refr(4, 'hel3'), [109.4, 'hoppa'], [114.5, 'dans']]) KAM.vy(t + FORE, n);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/082-traktorn-kor-i-boken/sang.m4a', vol: 2.5 },
  // svaga effekter under sången, inget motorljud (kören sjunger "brum")
  ...[['hopp-mjuk/hopp-mjuk-1', 12.0, 0.3], ['plask/plask-1', ORD.plask, 0.5], ['plask/plask-3', ORD.plask + 0.9, 0.35], ['gnagg-gullig/gnagg-gullig-1', 64.9, 0.35], ['hopp-mjuk/hopp-mjuk-2', 65.45, 0.3], ['knaper-morot/knaper-morot-1', ORD.mums[0] + 0.1, 0.4], ['knaper-morot/knaper-morot-2', ORD.mums[1] + 0.1, 0.4], ...TAR.map((a, i) => [`knaper-morot/knaper-morot-${i % 3 + 1}`, a + 0.1, 0.35]), ['hopp-mjuk/hopp-mjuk-3', 112.1, 0.3]].map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
