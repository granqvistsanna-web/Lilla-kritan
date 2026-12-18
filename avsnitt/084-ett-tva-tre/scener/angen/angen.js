// 084 Ett, två, tre: Kritans musik (format/kritans-musik.md), sorten "saken växer". Ett hönshus inifrån, öppet som ett dockskåp (Sanna 2026-12-14: 'setting in hen house', 'frog blends in with green'): blå plank, halm på golvet. Kameran rör sig.
// Grodan smyger fram till hönans bo, tre ägg spricker och blir tre kycklingar. Landet, titeln och dansen kommer ur 083, äggen som kläcks och hönans rigg ur 075, Fia ur 082.
// s = sångens tid, t = filmens tid = s + FORE. Allt ligger på orden och slagen i storyboard/takt.mjs.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, kritan, starta, VB, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
if (SHORT) $('ov').setAttribute('viewBox', '0 0 1080 1920');   // stående short: siffrorna i samma mått som bilden
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG, REFR } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.4, PI = Math.PI;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(PI * (slag(s) / n + f)), efter = s => SLAG.find(a => a > s + 0.3);   // nästa slag, dit ett skutt landar
const damp = (u, f, d) => u < 0 ? 0 : Math.sin(2 * PI * f * u) * Math.exp(-d * u);
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1 }); m.customDepthMaterial = djup(map); m.castShadow = false; m.position.set(x, y, z); G.add(m); return m; };

// ---- utanför: kullarna och himlen (083), syns genom fönstren och hönsdörren; golvet av halm ----
const BRED = 9;
{ const gc = krit(2048, 1600, ['#F2E4C3', '#FBF2DC', '#E0C990']), gx = gc.getContext('2d'), r = i => { const a = Math.sin(i * 12.9898) * 43758.5; return a - Math.floor(a); }; gx.lineCap = 'round';   // lös halm på golvet
  for (let i = 0; i < 1500; i++) { const x = r(i) * 2048, y = i < 560 ? 225 + 265 * r(i + 0.37) ** 1.4 : i < 1250 ? 740 + 430 * r(i + 0.37) : 480 + r(i + 0.37) * 900, v = r(i + 0.71) * PI, l = 22 + 34 * r(i + 0.13); gx.strokeStyle = ['#DDAF4C', '#EBC870', '#C9973A'][i % 3]; gx.lineWidth = 4.5; gx.globalAlpha = y > 480 && y < 820 ? 0.6 : 0.9; gx.beginPath(); gx.moveTo(x, y); gx.quadraticCurveTo(x + l * 0.5 * Math.cos(v) + 6, y + l * 0.3 * Math.sin(v) - 5, x + l * Math.cos(v), y + l * 0.55 * Math.sin(v)); gx.stroke(); } gx.globalAlpha = 1;
  const t = tex(gc); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / 3.2; const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); scen.add(g); }
for (const [farg, z, hojd, rutaB, a, b, dx] of [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 0.95, 3.4, 0.17, 0.05, 0.3], [['#79BE5C', '#8ECC72', '#68AE4C'], -1.4, 0.72, 2.6, -0.12, 0.06, 0], [['#58AD3C', '#6FC052', '#479A2E'], -1.02, 0.42, 2.1, 0.07, -0.04, 0.6]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.2, z); scen.add(m); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5)), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['92,58,20', 0.36, 0.22], mjuk: true });
const markskugga = (w, d) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; scen.add(f); return f; };
// tjock vit kant runt höet (Sanna 2026-12-15 om 1:02: 'white outlines of hay so they are more visible'): andel av bildens höjd, kortet blir så mycket större
const kanta = (t, f) => { const i = t.image, r = Math.round(f * i.height), c = duk(i.width + 2 * r, i.height + 2 * r), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, r + r * Math.cos(k * PI / 12), r + r * Math.sin(k * PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'source-over'; x.drawImage(i, r, r); const u = tex(c); u.userData.sk = c.height / i.height; return u; };
const [HALMBAL0, MOLN1, MOLN2, SOL] = await Promise.all([P + 'halmbal.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad)), HALMBAL = kanta(HALMBAL0, 0.03);
const NX = 0.42, NZ = 0.02;   // redets mitt
// tre redskap lutar mot väggen och räknas i refräng 2 (Sanna 2026-12-15 om 1:02: 'maybe have 3 tools like 1 kratta, 1 spade and 1 hösticka', Flow-bilder i assets/rekvisita/redskap). Balstapeln som räknades förut är borta
const RH = [0.54, 0.52, 0.56], RX = [-1.06, -0.82, -0.58], RZ = -0.43, RLUT = [0.07, -0.05, 0.06];
const REDSKAP = await Promise.all(['kratta', 'spade', 'hogaffel'].map(async (n, i) => { const t = await lad(`/assets/rekvisita/redskap/cut/${n}.png`), h = RH[i], w = h * t.image.width / t.image.height, m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(t)));
  Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: t, emissiveIntensity: 0.1 }); m.customDepthMaterial = djup(t); m.castShadow = false; m.geometry.translate(0, h / 2, 0); m.position.set(RX[i], SIDA, RZ - 0.002 * i); m.rotation.z = RLUT[i]; m.name = n; scen.add(m);
  const f = markskugga(w * 1.3, 0.06); f.position.set(RX[i], SIDA + 0.0012, RZ + 0.01); return m; }));
for (const [h, x, z] of [[0.27, 1.75, -0.36]]) { kort(HALMBAL, h * HALMBAL.userData.sk, x, z).m.castShadow = false; const f = markskugga(h * 1.2, 0.1); f.position.set(x, SIDA + 0.0012, z + 0.01); }

// ---- hönshuset: väggen med hål för fönster och hönsens dörr, hyllan med tre reden, takbjälken och det röda taket ----
let LAMPAN;
const REDX = 0.515, REDY = 0.57, REDB = 0.8;   // värpredena: mitt, golv och bredd. Tre hönor sover i dem
const VZ = -0.62, VB0 = 5.2, VH = 1.16, HUSLJUS = 0.16;
const strax = (x, cx, cy, w, n, seed = 0) => { x.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = Math.sin(i * 12.9 + seed) * 43758.5, r = a - Math.floor(a), c = Math.sin(i * 7.7 + seed) * 9871.3, q = c - Math.floor(c), px = cx + (i / (n - 1) - 0.5) * w, l = 26 + 34 * r; x.strokeStyle = ['#E9B84A', '#F4D277', '#C98F2C'][i % 3]; x.lineWidth = 6; x.beginPath(); x.moveTo(px, cy + 10 * q); x.quadraticCurveTo(px + (q - 0.5) * 20, cy - l * 0.5, px + (q - 0.5) * 60, cy - l * (0.5 + 0.5 * r)); x.stroke(); } };
{ const px = 700, W = Math.round(VB0 * px), H = Math.round(VH * px), c = krit(W, H, ['#5FAEE0', '#7CC0EA', '#4C9BD0'], 0.8), x = c.getContext('2d'), X = a => (a + VB0 / 2) * px, Y = a => H - a * px;
  x.lineCap = 'round'; for (let i = 0; i * 0.165 < VB0; i++) { const a = i * 0.165 * px; x.strokeStyle = '#3B86B9'; x.lineWidth = 7; x.globalAlpha = 0.8; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + 3, H); x.stroke(); x.strokeStyle = '#A6D8F4'; x.lineWidth = 4; x.globalAlpha = 0.55; x.beginPath(); x.moveTo(a + 8, 0); x.lineTo(a + 10, H); x.stroke(); } x.globalAlpha = 1;
  x.fillStyle = '#C98A4B'; x.fillRect(0, H - 0.05 * px, W, 0.05 * px); x.fillStyle = '#FFFDF6'; x.fillRect(0, H - 0.056 * px, W, 5);   // golvlisten
  const ram = (form, w, f) => { x.lineJoin = 'round'; x.lineWidth = w + 12; x.strokeStyle = '#FFFDF6'; form(); x.stroke(); x.lineWidth = w; x.strokeStyle = f; form(); x.stroke(); }, hal = form => { x.globalCompositeOperation = 'destination-out'; form(); x.fill(); x.globalCompositeOperation = 'source-over'; };
  const TRA = '#B87940', stolpe = (x0, y0, x1, y1, w) => { x.lineCap = 'butt'; for (const [f, e] of [['#FFFDF6', w + 12], ['#8F5A2B', w], [TRA, w - 9]]) { x.strokeStyle = f; x.lineWidth = e; x.beginPath(); x.moveTo(X(x0), Y(y0)); x.lineTo(X(x1), Y(y1)); x.stroke(); } x.lineCap = 'round'; x.strokeStyle = '#A0662F'; x.lineWidth = 4; for (const d of [-0.2, 0.16]) { const L = Math.hypot(X(x1) - X(x0), Y(y1) - Y(y0)), nx = (Y(y1) - Y(y0)) / L * w * d, ny = -(X(x1) - X(x0)) / L * w * d; x.beginPath(); x.moveTo(X(x0) + nx, Y(y0) + ny); x.lineTo(X(x1) + nx, Y(y1) + ny); x.stroke(); } };
  { const fx = -0.2, fy = 0.655, w = 0.42 * px, h = 0.4 * px, form = () => { x.beginPath(); x.roundRect(X(fx) - w / 2, Y(fy) - h / 2, w, h, 14); }; hal(form);   // ett enda, stort fönster med hönsnät (Sanna 2026-12-14: 'just one window bigger')
    x.save(); form(); x.clip(); x.strokeStyle = '#EFE6D2'; x.lineWidth = 4; const r = 25, dx = r * Math.sqrt(3); for (let j = -1; j < 10; j++) for (let i = -1; i < 10; i++) { const a = X(fx) - w / 2 + i * dx + (j % 2 ? dx / 2 : 0), q = Y(fy) - h / 2 + j * r * 1.5; x.beginPath(); for (let k = 0; k < 4; k++) { const v = PI / 6 + k * PI / 3; x[k ? 'lineTo' : 'moveTo'](a + r * Math.cos(v), q + r * Math.sin(v)); } x.stroke(); } x.restore(); ram(form, 32, TRA); }
  for (const a of [-2.3, -0.5, 0.94, 1.78]) { stolpe(a - 0.02, 0.84, a - 0.2, VH, 34); stolpe(a + 0.02, 0.84, a + 0.2, VH, 34); stolpe(a, 0.03, a, VH, 50); }   // stolparna med snedsträvor
  for (const [a, e, h] of [[0.98, 1.76, 0.5], [0.98, 1.76, 0.74]]) { x.strokeStyle = 'rgba(30,70,110,.28)'; x.lineWidth = 22; x.beginPath(); x.moveTo(X(a), Y(h - 0.035)); x.lineTo(X(e), Y(h - 0.035)); x.stroke(); stolpe(a, h, e, h, 32); strax(x, X((a + e) / 2 + (h > 0.6 ? 0.2 : -0.12)), Y(h) - 6, 90, 9, h * 9); }   // sittpinnarna
  { const dx = X(-1.72), w = 0.17 * px, h = 0.4 * px, form = () => { x.beginPath(); x.moveTo(dx - w, H + 30); x.lineTo(dx - w, H - h + w); x.arc(dx, H - h + w, w, PI, 0); x.lineTo(dx + w, H + 30); }; hal(form); ram(form, 30, '#D9573F'); }   // hönsens dörr, i hönshusets röda
  { const hx = X(REDX), hy = Y(REDY), w = REDB * px, h = 0.3 * px, q = w / 3;   // värpredena: tre fack med litet rött tak och halm som hänger ut
    x.fillStyle = '#FFFDF6'; x.beginPath(); x.roundRect(hx - w / 2 - 8, hy - h - 8, w + 16, h + 16, 12); x.fill(); x.fillStyle = TRA; x.beginPath(); x.roundRect(hx - w / 2, hy - h, w, h, 8); x.fill();
    for (let i = 0; i < 3; i++) { const a = hx - w / 2 + i * q + 11, cx = a + q / 2 - 11; x.fillStyle = '#7A4A22'; x.beginPath(); x.roundRect(a, hy - h + 14, q - 22, h - 34, [60, 60, 6, 6]); x.fill(); x.fillStyle = '#E9B84A'; x.beginPath(); x.ellipse(cx, hy - 20, q / 2 - 12, 46, 0, PI, 0); x.fill(); }
    x.beginPath(); x.moveTo(hx - w / 2 - 26, hy - h + 12); x.lineTo(hx - w / 2 + 8, hy - h - 50); x.lineTo(hx + w / 2 - 8, hy - h - 50); x.lineTo(hx + w / 2 + 26, hy - h + 12); x.closePath(); x.lineWidth = 14; x.lineJoin = 'round'; x.strokeStyle = '#FFFDF6'; x.stroke(); x.fillStyle = '#D9573F'; x.fill(); }
  const v = del(tex(c), VB0, VH, 0, SIDA + VH / 2 - 0.004, VZ); v.name = 'väggen'; v.material.emissiveIntensity = HUSLJUS;
  const bj = krit(W, 64, ['#C98A4B', '#DDA467', '#AD7037']), bx = bj.getContext('2d'); bx.fillStyle = '#FFFDF6'; bx.fillRect(0, 0, W, 6); bx.fillRect(0, 58, W, 6); del(tex(bj), VB0, 0.085, 0, SIDA + VH, VZ + 0.02).name = 'takbjälken';
  // höet: bilder ur Flow (Sanna 2026-12-14: 'generate some hay images assets and add'), assets/rekvisita/ho: vallen längs väggen, två höhögar, höet i värpredena och strån på golvet
  const HO = Object.fromEntries(await Promise.all(['vall-1', 'vall-2', 'hog-1', 'hog-2', 'rede', 'rede-fram', 'stra-1', 'stra-2', 'stra-3'].map(async n => [n, await lad(`/assets/rekvisita/ho/cut/ho-${n}.png`)])));
  HO['hog-1'] = kanta(HO['hog-1'], 0.03); HO['hog-2'] = kanta(HO['hog-2'], 0.025); HO['vall-1'] = kanta(HO['vall-1'], 0.03); HO['vall-2'] = kanta(HO['vall-2'], 0.03);
  const st = (n, b0, x, y, z, flip = 1, h) => { const t = HO[n], b = b0 * (t.userData.sk ?? 1), m = del(t, b, h ?? b * t.image.height / t.image.width, x, 0, z); m.position.y = y + m.geometry.parameters.height / 2; m.scale.x = flip; m.name = 'hö ' + n; return m; };
  [-2.1, -1.2, -0.3, 0.6, 1.5, 2.4].forEach((x, i) => st('vall-' + (1 + i % 2), 1.15, x, SIDA, VZ + 0.04 + 0.02 * (i % 2), i % 4 > 1 ? -1 : 1));
  st('hog-1', 0.74, -1.24, SIDA - 0.008, -0.45); st('hog-2', 0.8, 1.44, SIDA - 0.008, -0.45);
  for (let i = 0; i < 3; i++) for (const [n, z] of [['rede', 0.02], ['rede-fram', 0.045]]) st(n, REDB / 3 - 0.02, REDX + (i - 1) * REDB / 3, SIDA + REDY - 0.05, VZ + z, i === 1 ? -1 : 1);   // hönan sitter mellan bakre och främre delen
  for (const [n, b, x, z, r] of [[1, 0.3, -1.45, 0.0, 0.1], [2, 0.26, -0.62, 0.34, -0.15], [3, 0.28, 0.02, -0.28, 0.2], [2, 0.3, 0.86, 0.32, 0.1], [1, 0.26, 1.32, 0.12, -0.2], [3, 0.3, 1.75, 0.3, 0], [3, 0.24, -1.0, 0.42, 0.3]]) { const t = HO['stra-' + n], m = new THREE.Mesh(new THREE.PlaneGeometry(b, b * 2 * t.image.height / t.image.width), urklipp(t)); m.rotation.set(-PI / 2, 0, r); m.position.set(x, SIDA + 0.0007, z); m.name = 'strån'; scen.add(m); }
  { const lc = duk(260, 560), l = lc.getContext('2d'); l.lineCap = 'round'; const kupa = () => { l.beginPath(); l.moveTo(104, 372); l.quadraticCurveTo(100, 330, 130, 330); l.quadraticCurveTo(160, 330, 156, 372); l.quadraticCurveTo(232, 396, 238, 462); l.lineTo(22, 462); l.quadraticCurveTo(28, 396, 104, 372); l.closePath(); };
    l.strokeStyle = '#FFFDF6'; l.lineWidth = 20; l.beginPath(); l.moveTo(130, 0); l.lineTo(130, 330); l.stroke(); l.strokeStyle = '#5B4636'; l.lineWidth = 8; l.stroke(); l.fillStyle = '#FFE9A0'; l.strokeStyle = '#FFFDF6'; l.lineWidth = 16; l.beginPath(); l.arc(130, 462, 42, 0, PI); l.closePath(); l.stroke(); l.fill(); l.lineWidth = 20; l.lineJoin = 'round'; kupa(); l.stroke(); l.fillStyle = '#E2503A'; l.fill(); l.strokeStyle = '#F58A74'; l.lineWidth = 9; l.beginPath(); l.moveTo(58, 436); l.quadraticCurveTo(72, 404, 112, 392); l.stroke();
    LAMPAN = del(tex(lc), 0.24, 0.517, -1.32, SIDA + VH, -0.5); LAMPAN.geometry.translate(0, -0.2585, 0); LAMPAN.name = 'lampan'; }
  // taket: röda takpannor i rader, sett utifrån när kameran åker ner från himlen
  const tw = 2600, th = 230, tk = krit(tw, th, ['#D9573F', '#E8705A', '#BE4430']), t = tk.getContext('2d'); t.strokeStyle = '#A93A28'; t.lineWidth = 6; for (let r = 0; r < 4; r++) for (let i = -1; i < 46; i++) { t.beginPath(); t.arc(i * 58 + (r % 2) * 29, r * 58 - 4, 29, 0, PI); t.stroke(); } t.fillStyle = '#FFFDF6'; t.fillRect(0, 0, tw, 7);
  del(tex(tk), VB0, VB0 * th / tw, 0, SIDA + VH + 0.04 + VB0 * th / tw / 2, VZ + 0.01).name = 'taket'; }
const himlen = (m, h, x, y, z) => del(m, h * m.image.width / m.image.height, h, x, y, z), MOLNEN = [[MOLN1, 0.24, -1.1, 1.0], [MOLN2, 0.17, 0.1, 1.07], [MOLN1, 0.22, 1.75, 1.0], [MOLN1, 0.3, -1.45, 2.8], [MOLN2, 0.2, 1.4, 1.75]].map(([m, h, x, y], i) => ({ o: himlen(m, h, x, y, -2.28 - 0.004 * i), x })), SOLEN = himlen(SOL, 0.36, 0.85, 0.99, -2.3);

// ---- redet: hötråget ur Kritans bok (tragho). Ett lågt lager hö bakom äggen, lådan med höets framkant framför ----
const BO = 0.6 / 969, BOY = 0.74, boFram = await (async () => { const i = await bild(P + 'tragho.png'), W = i.width, H = i.height;
  const fram = duk(W, H), x = fram.getContext('2d'); x.beginPath(); x.moveTo(0, 312); x.lineTo(70, 306); for (let k = 2; k <= 22; k++) x.lineTo(k * W / 24, 268 + 7 * Math.sin(k * 2.1)); x.lineTo(W - 70, 306); x.lineTo(W, 312); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.save(); x.clip(); x.drawImage(i, 0, 0); x.restore(); strax(x, W / 2, 296, W * 0.82, 76, 3);
  const bak = duk(W, H), y = bak.getContext('2d'); y.drawImage(i, 0, 0, W, 300, 0, 140, W, 190);
  const lagg = (c, z) => { const m = del(tex(c), W * BO, H * BO * BOY, NX, SIDA + (H / 2 - 15) * BO * BOY, z); m.receiveShadow = false; return m; };
  lagg(bak, NZ - 0.05).name = 'redet bak'; const f = lagg(fram, NZ + 0.05); f.name = 'redet'; return f; })();
{ const f = markskugga(0.64, 0.1); f.position.set(NX, SIDA + 0.0012, NZ + 0.02); }

// ---- äggen: Flow-ägget (agg-abc). Sprickan ritas i kod och växer, skalet delas i topp och botten längs samma sicksack (075) ----
const EH = 0.142, EW = EH * 620 / 834, EX = [-0.118, 0, 0.118].map(x => NX + x), EY = SIDA + 0.118, ZIGY = 380;
const AGG = await bild(RQ + 'agg-abc/cut/agg-abc.png'), ZIG = Array.from({ length: 13 }, (_, i) => [i * 620 / 12, ZIGY + (i % 2 ? -34 : 26) + 10 * Math.sin(i * 2.3)]);
const aggBild = (hur, n = 0) => { const c = duk(620, 834), x = c.getContext('2d'); if (hur === 'hel') { x.drawImage(AGG, 0, 0);
    if (n) { x.lineJoin = x.lineCap = 'round'; const Z = ZIG.slice(6 - n, 7 + n), drag = () => { x.beginPath(); Z.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }; x.strokeStyle = '#8A6A48'; x.lineWidth = 15; drag(); } return tex(c); }
  const ned = hur === 'botten', bana = () => { x.beginPath(); ZIG.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); }; x.save(); bana(); x.lineTo(640, ned ? 860 : -20); x.lineTo(-20, ned ? 860 : -20); x.closePath(); x.clip(); x.drawImage(AGG, 0, 0); x.restore();
  x.globalCompositeOperation = 'source-atop'; x.strokeStyle = '#FFFDF6'; x.lineWidth = 34; x.lineJoin = 'round'; bana(); x.stroke(); return tex(c); };
const HELT = [0, 1, 2, 3, 4, 5].map(n => aggBild('hel', n)), BOTTEN = aggBild('botten'), TOPP = aggBild('topp');
const fotkort = (map, w, h, z, G = scen) => { const m = del(map, w, h, 0, 0, z, G); m.geometry.translate(0, h / 2, 0); return m; };   // vrids kring foten
const AGGEN = EX.map((x, i) => ({ m: fotkort(HELT[0], EW, EH, NZ + 0.004 * (i % 2 ? 2 : 1)), hatt: fotkort(TOPP, EW, EH, NZ + 0.02), x })); AGGEN.forEach(({ m }, i) => { m.name = 'ägg ' + (i + 1); });

// ---- kycklingarna: Flow-bilden med ögonen i kod (075) ----
const kycklingBild = async blunda => { const i = await bild(RQ + 'kyckling-tre/cut/kyckling-tre.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  for (const [x, y] of [[116, 200], [200, 194]]) { q.fillStyle = q.strokeStyle = '#2a1d1a'; q.lineCap = 'round'; if (blunda) { q.lineWidth = 7; q.beginPath(); q.arc(x, y + 8, 14, 1.12 * PI, 1.88 * PI); q.stroke(); continue; } q.beginPath(); q.ellipse(x, y, 15, 18, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 5, y - 7, 5, 0, 7); q.fill(); }
  return tex(trim(c)); };
const KB = await kycklingBild(false), KGLAD = await kycklingBild(true), KH = 0.108, KW = KH * KB.image.width / KB.image.height;
const KYCK = EX.map((x, i) => { const m = fotkort(KB, KW, KH, NZ); m.name = 'kyckling ' + (i + 1); return { m, sk: markskugga(KW * 1.1, 0.045), ut: [NX - 0.2 + 0.2 * i, 0.27 + 0.012 * (i % 2)] }; });
const UPP = [ORD.utEtt, ORD.utTva, ORD.utTre + 0.5], UTHOPP = [92.95, 93.35, 93.75], HEM = [113.96, 114.9, 115.96];   // upp ur skalet, ner i gräset på "alla dansar", hem till boet "en och en"

// ---- hönan: dockans delar på en duk (075:s djurRigg, bara det som behövs här) ----
// farg: fjädrarna i en annan färg (kammen och näbben rörs inte), upplost: dukens skala (de sovande hönorna är små)
const fjadrar = (bild, [r, g, b]) => { const c = duk(bild.width, bild.height), x = c.getContext('2d'); x.drawImage(bild, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const R = a[i], G = a[i + 1], B = a[i + 2], M = Math.max(R, G, B), D = M - Math.min(R, G, B); if (a[i + 3] < 8 || D < 0.2 * M || M !== R) continue; const hy = 60 * (G - B) / D; if (hy < 9 || hy > 26) continue; const k = Math.min(1.12, 0.45 + 0.55 * M / 179); a[i] = Math.min(255, r * k); a[i + 1] = Math.min(255, g * k); a[i + 2] = Math.min(255, b * k); }
  x.putImageData(d, 0, 0); return c; };
const honaRigg = async (namn, h = 0.3, upplost = 1, farg) => { const rig = await (await fetch(RQ + 'hona-fyra/hona-rigg.json')).json(), D = rig.delar, IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(`${RQ}hona-fyra/${d === 'body' ? rig.kropp : D[d].fil}`)])));
  if (farg) for (const d of rig.lager) if (!d.startsWith('ben')) IM[d] = fjadrar(IM[d], farg[d === 'vinge' ? 1 : 0]);
  const VKANT = duk(1024, 1024); { const v = VKANT.getContext('2d'); for (let i = 0; i < 16; i++) v.drawImage(IM.vinge, 6 * Math.cos(i * PI / 8), 6 * Math.sin(i * PI / 8)); v.globalCompositeOperation = 'source-in'; v.fillStyle = '#FFFDF6'; v.fillRect(0, 0, 1024, 1024); }   // vit kant runt vingen när den är utfälld, så att den syns mot kroppen
  const N = 1424, U = upplost, NU2 = N * U, C = duk(NU2, NU2), q = C.getContext('2d'), K = duk(NU2, NU2), kq = K.getContext('2d'), T = tex(K), FOT = 951, e = h / 800, m = del(T, N * e, N * e, 0, 0, 0); m.geometry.translate(0, (N / 2 - (N - FOT - 200)) * e, 0); m.name = namn;
  const vrid = ([x, y], g) => { q.translate(x, y); q.rotate(g * PI / 180); q.translate(-x, -y); };
  return { m, rita({ sover = false, flax = 0, hg = 0, ned = 0, vinge = 0, svans = 0, ben = [0, 0], luta = 0, sq = 0, glad = 0, blink = 0, utanBen = false }) {
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, NU2, NU2); q.scale(U, U); q.translate(200, 200); q.translate(511, FOT); q.rotate(luta * PI / 180); q.scale(1 - 0.6 * sq, 1 + sq); q.translate(-511, -FOT);
    // flax 0–1: vingen fälls ut (axeln upp, vingen längre) och den bortre vingen syns bakom kroppen
    const vingen = (dx, dy, v) => { const [px, py] = D.vinge.vridpunkt; q.translate(px + dx, py - 75 * flax + dy); q.rotate(v * PI / 180); q.scale(1 + 0.75 * flax, 1 + 0.35 * flax); q.translate(-px, -py); };
    for (const d of rig.lager) { if (utanBen && d.startsWith('ben')) continue;
      if (d === 'body' && flax > 0.02) { q.save(); vingen(-120 * flax, -25, vinge * 0.9 - 16); q.filter = 'brightness(0.84)'; q.drawImage(IM.vinge, 0, 0); q.restore(); } q.save(); if (d.startsWith('ben')) q.translate(0, -26 * ben[+d.slice(4) - 1]); else if (d === 'svans') vrid(D.svans.vridpunkt, svans); else if (d === 'vinge') { vingen(30 * flax, 0, vinge); if (flax > 0.02) { q.globalAlpha = Math.min(1, flax * 1.6); q.drawImage(VKANT, 0, 0); q.globalAlpha = 1; } } else if (d === 'huvud') { q.translate(0, ned); vrid(D.huvud.vridpunkt, hg); } q.drawImage(IM[d], 0, 0);
      if (d === 'huvud') for (const [x, y, r0] of rig.oga) { const r = r0 * 1.15; if (sover) { q.strokeStyle = '#2B2523'; q.lineWidth = r * 0.55; q.lineCap = 'round'; q.beginPath(); q.arc(x, y - r * 0.5, r * 1.15, PI * 0.13, PI * 0.87); q.stroke(); } else if (glad > 0.5 || blink) { q.strokeStyle = '#2B2523'; q.lineWidth = r * 0.6; q.lineCap = 'round'; q.beginPath(); q.arc(x, y + r * 0.55, r * 1.1, PI * 1.12, PI * 1.88); q.stroke(); } else { q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.33, 0, 7); q.fill(); } }
      q.restore(); }
    kq.globalCompositeOperation = 'source-over'; kq.clearRect(0, 0, NU2, NU2); for (let i = 0; i < 16; i++) kq.drawImage(C, 10 * U * Math.cos(i * PI / 8), 10 * U * Math.sin(i * PI / 8)); kq.globalCompositeOperation = 'source-in'; kq.fillStyle = '#FFFDF6'; kq.fillRect(0, 0, NU2, NU2); kq.globalCompositeOperation = 'source-over'; kq.drawImage(C, 0, 0); T.needsUpdate = true; } }; };
const HONA = { ...await honaRigg('hönan'), sk: markskugga(0.26, 0.08) };
// tre hönor bor i värpredena (Sanna 2026-12-14: 'three hens sit sleeping like in hen house'): vit, gyllene och grå, så att hönan vid boet är ensam om att vara röd
const HONS = await Promise.all([[[248, 238, 218], [226, 206, 170]], [[240, 178, 84], [214, 142, 50]], [[150, 142, 150], [118, 108, 120]]].map(async (farg, i) => ({ ...await honaRigg('värphöna ' + (i + 1), 0.225, 0.5, farg), x: REDX + (i - 1) * REDB / 3 - 0.004 })));

// ---- Fia fjäril leder blicken från himlen ner till grodan (082) ----
const FIAD = '/assets/karaktarer/fjarilen-fia/premium/cut-slat/', FIADEL = await Promise.all(['fia-wing-l', 'fia-wing-r', 'fia-body-ljus'].map(n => bild(FIAD + n + '.png')));
const rand = i => { const c = duk(1024, 1024), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, 2 * Math.cos(k * PI / 12), 2 * Math.sin(k * PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 1024, 1024); x.globalCompositeOperation = 'source-over'; x.drawImage(i, 0, 0); return c; };
const [FV, FH, FK] = FIADEL.map(rand), FIAC = duk(1024, 1024), fq = FIAC.getContext('2d'), FT = tex(FIAC);
{ const x = FK.getContext('2d'); x.lineCap = 'round'; for (const sx of [-1, 1]) { x.fillStyle = 'rgba(240,130,150,.75)'; x.beginPath(); x.ellipse(512 + sx * 76, 452, 24, 17, 0, 0, 7); x.fill(); x.fillStyle = '#1B1413'; x.beginPath(); x.ellipse(512 + sx * 46, 407, 21, 26, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(512 + sx * 46 - 6, 397, 7, 0, 7); x.fill(); }   // svarta ögon (Sanna 2026-12-14: 'black eyes')
  x.strokeStyle = '#FFE9DC'; x.lineWidth = 8; x.beginPath(); x.moveTo(488, 455); x.quadraticCurveTo(512, 482, 536, 455); x.stroke(); }
const GX0 = -1.15, fia = del(FT, 0.2, 0.2, 0, 0, 0.3); fia.name = 'fjärilen';
// var 1,0 s: över och runt titeln, ner till grodan, en sväng framför den och ut åt höger, mot boet
const FLYKT = [[-0.9, 2.2], [-0.62, 2.23], [-0.3, 2.25], [0.05, 2.24], [0.36, 2.22], [0.5, 2.08], [0.3, 1.7], [-0.25, 1.15], [-0.72, 0.72], [-0.88, 0.56], [-0.84, 0.52], [-0.7, 0.58], [-0.4, 0.66], [0.1, 0.8], [0.8, 1.0], [1.6, 1.3], [2.4, 1.5]];
const FIAKURVA = new THREE.CatmullRomCurve3(FLYKT.map(([x, y]) => v3(x, y, 0))), fiaPlats = s => FIAKURVA.getPoint(k01(s / (FLYKT.length - 1)));
// i vers 2 kommer hon tillbaka och sätter sig på grodans huvud medan grodan sitter still (Sanna 2026-12-14 om 0:46: 'need a bit more visual interest'). Borta igen innan äggen räknas
const FIASITT = [41.9, 44.2, 46.5, 48.3], grodHuvud = () => { const v = -GR.userData.luta * PI / 180, r = GR.userData.topp; return v3(GR.position.x - r * Math.sin(v), GR.position.y + r * Math.cos(v), GZ + 0.03); };
function ritaFia(s) { const [a, b, c, d] = FIASITT, vers = s > a && s < d; fia.visible = s < 15.4 || vers; if (!fia.visible) return;
  let x, y, z = 0.3, rot, v = Math.sin(2 * PI * 3.1 * s), w = 0.66 + 0.34 * v;
  if (vers) { const h = grodHuvud(), in_ = mjuk((s - a) / (b - a)), ut = mjuk((s - c) / (d - c)), luft = Math.max(1 - in_, ut), sitter = 1 - k01(luft * 8);
    x = h.x + 1.15 * (1 - in_) + 0.07 * Math.sin(2 * PI * in_) - 1.1 * ut; y = h.y + 0.34 * (1 - in_) ** 1.3 + 0.07 * Math.sin(PI * in_) * in_ + 0.45 * ut + 0.012 * v * (1 - sitter); z = h.z;
    w = lerp(w, 0.62 + 0.3 * Math.sin(2 * PI * 0.55 * (s - b) + 1), sitter); rot = (1 - sitter) * (ut > 0 ? 0.25 : 0.28 * (1 - in_)) + sitter * -GR.userData.luta * PI / 180; }
  else { const p = fiaPlats(s), q = fiaPlats(s + 0.1); x = p.x; y = p.y - 0.012 * v; rot = -Math.max(-0.4, Math.min(0.4, (q.x - p.x) * 4)); }
  fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, 1024, 1024);
  for (const [b, vx] of [[FV, 440], [FH, 584]]) { fq.save(); fq.translate(vx, 0); fq.scale(w, 1); fq.translate(-vx, 0); fq.drawImage(b, 0, 0); fq.restore(); } fq.drawImage(FK, 0, 0); FT.needsUpdate = true; fia.position.set(x, y, z); fia.rotation.z = rot; }

// ---- titeln i himlen: en färg, mitt i bild, ett ord på varje slag ----
const TITEL = await titeln(scen, 'Ett, två, tre', 0.13, '#FFC928', 12), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(0, 2.0, 0);
const TITT = i => i < 4 ? SLAG[0] - 0.1 + 0.07 * i : i < 8 ? SLAG[1] - 0.1 + 0.07 * (i - 4) : SLAG[2] - 0.1 + 0.07 * (i - 8);
function ritaTitel(s) { TITEL.G.visible = s < 8; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((s - TITT(i)) / 0.4); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- mellanspelet: tre ägg dansar på blå botten ----
const DY = 5, DANSG = new THREE.Group(); DANSG.position.y = DY; scen.add(DANSG);
{ const b = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), new THREE.MeshBasicMaterial({ map: tex(krit(2400, 1440, ['#3FA9F0', '#5BB9F5', '#2E98E2'], 0.6)) })); b.position.set(0, 0.4, -0.6); DANSG.add(b); }
const DAGG = [-0.3, 0, 0.3].map((x, i) => { const m = fotkort(HELT[5], 0.3 * 620 / 834, 0.3, 0.01 * i, DANSG); const f = markskugga(0.24, 0.05); DANSG.add(f); f.material = new THREE.MeshBasicMaterial({ map: KSKUGGA.map, color: '#0E4C86', transparent: true, opacity: 0.9, depthWrite: false }); f.rotation.x = 0; return { m, f, x }; });
const vikt = x => Math.sin(PI / 2 * Math.cos(PI * x));
function dansAgg(s) { const x = slag(s); DAGG.forEach(({ m, f, x: x0 }, i) => { const n = x - 79, fas = n < 8 ? i / 3 : 0, u = ((n < 8 ? n / 1 : n) - fas + 30) % 1, h = Math.sin(PI * u) ** 1.2 * (n < 8 ? 0.07 : 0.09), land = Math.max(0, Math.cos(2 * PI * u)) ** 4, S = vikt(x - fas);
  m.position.set(x0 + 0.02 * S, 0.1 + h, 0.01 * i); m.rotation.z = -0.13 * S; m.scale.set(1 + 0.07 * land - 0.03 * h / 0.09, 1 - 0.08 * land + 0.04 * h / 0.09, 1); f.position.set(x0 + 0.02 * S, 0.1, -0.02); f.scale.setScalar(1 - 3.5 * h); }); }

// ---- grodan ----
const GH = 0.42;   // Sanna 2026-12-14: 'make frog bigger' (förut 0.34)
VB.h = 1500; const L = await v2rigg('grodan-gurra'), G = L.figur(512, L.FOTTER, 1, $('figurer')), FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 150, hojd: GH, blink: 37, kontakt: false }), GR = FIG.m, GSK = markskugga(0.27, 0.085); GR.name = 'grodan';
const KR = kritan(cam), GX = -0.24, GZ = 0.1, RADER = REFR.flat(), DANSER = [[SLAG[87], 83.0], [ORD.utklang, 130.6]];
const STEG = [[14.4, 15.0], [15.36, 15.95], [16.1, 16.7], [17.1, 17.7], [18.0, 18.6], [19.16, 19.75]];   // smyger på tå, ett steg i taget
const gang = s => STEG.reduce((a, [p, q]) => a + mjuk((s - p) / (q - p)), 0) / STEG.length, stegLyft = s => STEG.reduce((a, [p, q], i) => { const u = k01((s - p) / (q - p)); a[i % 2] += Math.sin(PI * u); return a; }, [0, 0]);
const GLADHOPP = [SLAG[14] - 0.04, SLAG[15]];   // Sanna 2026-12-15 om 0:14: 'more expressions and happy jump': ett jätteglatt skutt med armarna upp, landar på slaget före 'Tyst på tå'
const SITT = [41.4, 54.2], SKUTT = [GLADHOPP, ...RADER.map(r => [r[2] - 0.06, efter(r[2])]), [ORD.fest - 0.1, efter(ORD.fest)], [ORD.dansar - 0.05, efter(ORD.dansar)], [ORD.slutTva[2], efter(ORD.slutTva[2])], [129.53, 130.44]];
const skutt = s => Math.max(0, ...SKUTT.map(([a, b]) => Math.sin(PI * k01((s - a) / (b - a))))), sats = s => Math.max(0, ...SKUTT.map(([a, b]) => Math.max(bump(a - 0.26, a + 0.04, s, 0.13), bump(b - 0.03, b + 0.25, s, 0.11))));
const armUpp = (s, i) => Math.max(0, ...[...RADER, ORD.slutEtt, ORD.slutTva].map(r => bump(r[i] - 0.2, r[2] + 0.95, s, 0.22)));
const VINK = [[10.9, 12.55], [ORD.hejPaDig - 0.2, 86.2], [ORD.vinka - 0.2, 89.5], [ORD.vinkaNu - 0.1, 124.2], [126.6, 129.3]], HURRA = [92.0, 96.2], GLADARMAR = [GLADHOPP[0] - 0.3, GLADHOPP[1] + 0.35];
const dans = s => { const k = Math.max(...DANSER.map(([a, b]) => bump(a, b, s, 0.4))), x = slag(s); return { k, S: vikt(x), E: vikt(x - 0.34), ner: (1 + Math.cos(2 * PI * x)) / 2 }; };
function grodan(s) {
  const D = dans(s), a = armUpp(s, 0), b = armUpp(s, 1), h = skutt(s), st = sats(s), g = gunga(s), sitt = bump(...SITT, s, 0.45), hur = Math.max(bump(...HURRA, s, 0.3), bump(...GLADARMAR, s, 0.2)), gar = s > 14.3 && s < 19.8, [lv, lh] = stegLyft(s), smyg = bump(14.1, 20.2, s, 0.5);
  const refr = REFR.some(r => s > r[0][0] - 0.2 && s < r[3][2] + 1.6), tal = [33.6, 61.3, 102.8].some(x => s > x - 0.2 && s < x + 0.8);   // "le"
  const skratt = tal || hur > 0.5 || h > 0.3 || D.k > 0.5 && Math.floor(slag(s) / 4) % 2 === 1, undrar = s > 47.4 && s < 54 || s > 20.4 && s < 26.9, oj = [[44.15, 45.0], [53.9, 55.0], [83.3, 84.5], [86.6, 87.7], [89.9, 91.4]].some(([p, q]) => s > p && s < q);
    // smygandet får skiftande uttryck: jätteglad i hoppet, fnissar åt oss på första 'tyst på tå', nyfiken mot boet på andra, förväntansfull på 'fram till boet'
  const SMYGF = [[12.3, 14.0, 'jatteglad'], [14.3, 15.75, 'fnissig'], [15.75, 16.95, 'nyfiken'], [16.95, 18.6, 'kawaii']], smf = SMYGF.find(([p, q]) => s >= p && s < q);
  let f = { ...(smf ? L.blanda('glad', smf[2], 1) : oj ? L.blanda('glad', 'forvanad', 1) : skratt ? L.blanda('glad', 'skrattar', 1) : undrar || smyg > 0.5 ? L.blanda('glad', 'nyfiken', 0.8) : L.blanda('glad', 'glad', 1)), armar: [0, 0], oron: [0, 0], luta: 0 };
  // blicken: Fia i introt, boet i verserna, oss i refrängen
  const tillBo = s > 14 && s < 27 || s > 41.3 && s < 54.9 || s > 83 && s < 92.5 || s > 113.6 && s < 117; f.titt = s > 14.4 && s < 15.6 ? [0, 0] : s < 10.6 ? (() => { const p = fiaPlats(s); return [Math.max(-12, Math.min(13, 40 * (p.x - GX0))), Math.max(-12, Math.min(2, -22 * (p.y - 0.4)))]; })() : s > 42.6 && s < 47.2 ? [s < 43.9 ? 9 : s > 46.7 ? -9 : 0, -11] : tillBo ? [13, s > 20 ? 5 : 1] : [0, 0];
  let p = { ...L.POSE0, fram: [0, 0] }; [f, p] = L.vila(f, p, s + FORE); p.fram = [0, 0];
  const AU = 108, hang = 16 - 14 * a * (1 - b), lugn = 1 - Math.max(D.k, gar ? 1 : 0);
  p.armY = -60 * Math.max(a, b, hur);   // 108° och axeln lite högre: armen sticker ut mot den blå väggen i stället för att ligga längs kroppen (130°)
   p.armar = [lerp(hang, AU, Math.max(a, hur)), lerp(hang, AU, Math.max(b, hur))]; if (hur) { const v = 9 * Math.sin(2 * PI * 1.7 * s); p.armar = [p.armar[0] + v * hur, p.armar[1] - v * hur]; }
  p.luta = 1.8 * g * lugn + 4 * a * (1 - b) + 2 * b * (1 - h) * 0.4; p.boj = 2.4 * gunga(s, 2, -0.08) * lugn; p.strack = 0.03 * Math.max(a, b) + 0.05 * h - 0.075 * st; p.bred = 0.04 * st;
  if (refr) { const sv = gunga(s, 2); p.luta += 2 * sv * (1 - Math.max(a, b)); }
  if (smyg > 0) { p.benY = [-46 * lv, -46 * lh]; p.ben = [4 * lv, 4 * lh]; p.strack += 0.03 * smyg * Math.max(lv, lh) - 0.02 * smyg; p.luta += 3.5 * smyg; p.armar = p.armar.map((z, i) => lerp(z, 42 + 12 * (i ? lv : lh), smyg)); p.rikt = 0.45 * smyg; }
  if (sitt > 0) { p.ben = [40 * sitt, 40 * sitt]; p.benY = [-40 * sitt, -40 * sitt]; p.sank = 48 * sitt; p.bred = 0.03 * sitt; p.rikt = 0.35 * sitt; p.luta += (2 + 3 * mjuk((s - 46.7) / 0.6)) * sitt; }
  if (s > 20 && s < 27.2 || s > 83 && s < 92) p.rikt = 0.4;
  if (h > 0) { p.ben = [16 * h, 16 * h]; p.benS = [0.08 * h, 0.08 * h]; }
  if (D.k > 0) { const upp = mjuk(0.5 - 2.5 * Math.sin(PI * (slag(s) - 87) / 4)), q = (1 + D.E) / 2; p.armar = [lerp(p.armar[0], lerp(lerp(hang, 104, q), 112 + 8 * D.E, upp), D.k), lerp(p.armar[1], lerp(lerp(hang, 104, 1 - q), 112 - 8 * D.E, upp), D.k)]; p.luta = lerp(p.luta, 4 * D.S, D.k); p.boj = lerp(p.boj, 3 * D.S, D.k); p.strack += (-0.034 * D.ner + 0.02) * D.k; p.benY = [-28 * Math.max(0, D.S) * D.k, -28 * Math.max(0, -D.S) * D.k]; p.rikt = 0.14 * D.E * D.k; }
  for (const [x, y] of VINK) if (s >= x && s < y) { const k = bump(x, y, s, 0.35); p.armar[0] = lerp(p.armar[0], 108 + 16 * Math.sin(2 * PI * 1.35 * (s - x)), k); p.luta += 2 * k; }
  const GAX = lerp(GX0, GX, gang(s)); GR.position.set(GAX + D.k * 0.018 * D.S, SIDA + 0.004 + 0.08 * h + D.k * 0.012 * (1 - D.ner), GZ);
  GR.visible = !(s > 69.6 && s < 74.8); GSK.visible = GR.visible; GSK.position.set(GR.position.x, SIDA + 0.0016, GZ + 0.004); GSK.scale.setScalar((1 - 0.45 * h) * (1 + 0.15 * sitt));
  GR.userData.luta = p.luta + p.boj * 0.5; GR.userData.topp = (L.FOTTER - 150 - (p.sank || 0)) * FIG.ENHET + 0.02;
  L.rita(G, renaOgon(FIG.BL, f, s + FORE, true), p);
}

// ---- hönan: ligger på äggen, kliver ut på "Titta här", står sedan till höger om boet ----
const HX = NX + 0.62, HZ = -0.02, HUT = [21.05, 22.75];
// Sanna 2026-12-14: 'flying a bit flap wings', 'more motion to the hen'. Flykten: hukar, flaxar upp i en båge med båda vingarna, benen dinglar, landar mjukt och skakar till.
// I refrängen: vingen ut på "ett", åt andra hållet på "två", ett flaxande skutt på "tre", sedan trampar hon och nickar med huvudet på slagen
function honan(s) { const u = k01((s - HUT[0]) / (HUT[1] - HUT[0])), e = mjuk(u), D = dans(s), g = gunga(s), i = u < 0.25, klack = UPP.some(a => s > a && s < a + 1.3), tittar = s > 24 && s < 27 || s > 43 && s < 55 || s > 83 && s < 92 || s > 113.5 && s < 117.5;
  const flyg = bump(HUT[0] - 0.12, HUT[1] + 0.12, s, 0.2), slagv = Math.sin(2 * PI * 4.2 * (s - HUT[0])), luft = Math.sin(PI * u), burr = bump(19.3, 20.3, s, 0.2), RR = [...RADER, ORD.slutEtt, ORD.slutTva], ute = u >= 1 ? 1 : 0;
  const ett = ute * Math.max(0, ...RR.map(r => bump(r[0] - 0.15, r[1] + 0.02, s, 0.18))), tva = ute * Math.max(0, ...RR.map(r => bump(r[1] - 0.15, r[2] - 0.02, s, 0.18))), h = ute * Math.max(0, ...RR.map(r => Math.sin(PI * k01((s - r[2] - 0.02) / 0.62)))), land = ute * Math.max(0, ...RR.map(r => bump(r[2] + 0.6, r[2] + 0.9, s, 0.12)), bump(HUT[1] - 0.04, HUT[1] + 0.3, s, 0.12));
  const refr = ute * Math.max(0, ...REFR.map(r => bump(r[0][0] - 0.3, r[3][2] + 1.9, s, 0.35))), tramp = Math.max(0, refr * (1 - Math.max(ett, tva, h))), x = slag(s), S = vikt(x), nick = (0.5 + 0.5 * Math.cos(2 * PI * x)) ** 2, vink = bump(ORD.vinkaNu - 0.1, 124.2, s, 0.3), hurra = bump(92.3, 96, s, 0.3);
  const flax = Math.max(flyg, 0.35 * burr, 0.75 * ett, 0.75 * tva, h, 0.8 * vink, 0.8 * hurra, 0.6 * D.k * Math.abs(D.E));
  let vinge = -6 - 5 * Math.max(0, g) * (1 - refr); vinge = lerp(vinge, -14 + 12 * Math.sin(2 * PI * 5 * s), burr); vinge = lerp(vinge, -70, ett); vinge = lerp(vinge, -46, tva); vinge = lerp(vinge, -30 + 46 * Math.sin(2 * PI * 4.2 * s), Math.max(h, hurra)); vinge = lerp(vinge, -62 + 24 * Math.sin(2 * PI * 1.5 * s), vink); vinge = lerp(vinge, -40 * Math.abs(D.E) - 8, D.k); vinge = lerp(vinge, -28 + 52 * slagv, flyg);
  HONA.m.position.set(lerp(NX + 0.03, HX, e) + 0.004 * burr * Math.sin(2 * PI * 6 * s) + 0.016 * S * (tramp + D.k) + 0.02 * (tva - ett), SIDA + lerp(0.065, 0.002, mjuk((u - 0.45) / 0.55)) + 0.16 * luft ** 0.85 - 0.012 * slagv * flyg * luft + 0.07 * h + D.k * 0.02 * (1 - D.ner), lerp(NZ + 0.03, HZ, mjuk((u - 0.45) / 0.3))); HONA.m.visible = !(s > 69.6 && s < 74.8);
  HONA.sk.visible = HONA.m.visible && u > 0.6; HONA.sk.position.set(HONA.m.position.x + 0.01, SIDA + 0.0016, HZ + 0.004); HONA.sk.scale.setScalar(1 - 0.5 * Math.max(h, luft));
  const par = (a, b) => [Math.max(0, a), Math.max(0, b)];
  HONA.rita({ flax, hg: 2 * g * (1 - refr) + (tittar ? -7 : 0) + 5 * D.E * D.k + 7 * tva - 7 * ett + 5 * S * tramp - 6 * luft, ned: (tittar ? 16 : 0) + 18 * nick * Math.max(tramp, D.k) - 8 * h, vinge, svans: 3 * gunga(s, 2, 0.2) + 9 * S * (tramp + D.k) + 8 * Math.sin(2 * PI * 4.2 * s) * Math.max(h, flyg, burr), luta: 1.4 * g * (1 - refr) + 3.5 * S * (tramp + D.k) + 5 * (tva - ett) + 7 * luft,
    sq: -0.05 * land - 0.05 * bump(HUT[0] - 0.35, HUT[0] + 0.05, s, 0.12) - 0.03 * D.ner * D.k - 0.022 * nick * tramp + 0.03 * h, glad: klack || hurra > 0.5 || h > 0.15 || D.k > 0.5 && Math.floor(x / 4) % 2 === 1 || refr && s > 60 && Math.floor(x / 4) % 2 === 0 ? 1 : 0, blink: s % 3.7 < 0.13, utanBen: i,
    ben: u < 1 ? Array(2).fill(lerp(3, -0.25, mjuk((u - 0.25) / 0.3)) * (1 - mjuk((u - 0.85) / 0.15))).map((b, k) => b + 0.25 * luft * Math.sin(2 * PI * 2.1 * s + 2 * k)) : par(0.8 * ett + (tramp + D.k) * S * 0.9, 0.8 * tva - (tramp + D.k) * S * 0.9) }); }

// ---- de tre hönorna i värpredena: sover, vaknar en i taget när de räknas, är vakna när det kläcks och somnar om på slutet ----
const VAKEN = i => [[REFR[0][2][i] - 0.06, 37.2 + 0.5 * i], [74, 125.6 + 0.9 * i]], HONSRAD = [REFR[0][2], REFR[2][2]];
function honsen(s) { HONS.forEach((H, i) => { const vak = VAKEN(i).find(([a, b]) => s >= a && s < b), raknas = Math.max(0, ...HONSRAD.map(r => Math.sin(PI * k01((s - r[i] + 0.04) / 0.55)))), hej = Math.max(0, ...HONSRAD.map(r => Math.sin(PI * k01((s - r[2] - 0.75) / 0.5)))), upp = Math.max(0, ...VAKEN(i).map(([a, b]) => bump(a - 0.05, b, s, 0.3))), x = slag(s), S = vikt(x + i), and = Math.sin(2 * PI * (s / 3.4 + i * 0.31)), m = H.m;
  m.visible = s > 4 && !(s > 69.6 && s < 74.8); if (!m.visible) return; const f = Math.max(raknas, hej);
  m.position.set(H.x, SIDA + REDY - 0.012 + 0.012 * upp + 0.03 * f, VZ + 0.03); m.rotation.z = 0.035 * S * upp; m.scale.set(1 - 0.015 * and * (1 - upp), 1 + 0.035 * and * (1 - upp) + 0.02 * upp, 1);
  H.rita({ utanBen: true, flax: 0.5 * f, vinge: -6 - 34 * f * (0.6 + 0.4 * Math.sin(2 * PI * 4 * s)), hg: lerp(9, 4 * S, upp), ned: lerp(46, 6, upp), svans: 4 * S * upp, sover: !vak, blink: (s + i * 1.1) % 3.9 < 0.13, glad: vak && (f > 0.25 || s > 92.2 && s < 96) ? 1 : 0 }); }); }
// ---- de tre redskapen räknas i refräng 2: hoppar upp på sitt ord och vickar när de landar, alla tre hoppar en gång till efter 'tre' ----
function redskapen(s) { const r = REFR[1][2], alla = Math.max(0, Math.sin(PI * k01((s - r[2] - 0.75) / 0.5)));
  REDSKAP.forEach((m, i) => { const h = Math.max(Math.sin(PI * k01((s - r[i] + 0.04) / 0.5)), 0.7 * alla), land = damp(s - r[i] - 0.46, 2.6, 4) + 0.6 * damp(s - r[2] - 1.21, 2.6, 4);
    m.position.y = SIDA + 0.07 * h; m.rotation.z = RLUT[i] * (1 - 0.6 * h) + 0.08 * land; m.scale.set(1 - 0.03 * h, 1 + 0.04 * h, 1); }); }

// ---- äggen och kycklingarna ----
const VICKA = ORD.vicka.map((a, i) => [a, i < 3 ? [i] : [0, 1, 2]]), SPR = [[ORD.spricka, 2], [REFR[1][1][0], 3], [REFR[1][2][0], 4], [REFR[1][3][0], 5]];
const skuttar = (s, i, rader) => Math.max(0, ...rader.map((r, k) => k === 0 ? Math.sin(PI * k01((s - r[i] + 0.05) / 0.5)) : Math.sin(PI * k01((s - r[2] - 0.1 - 0.04 * i) / 0.42)) * 0.7));
function aggen(s) { const n = SPR.findLast(q => s >= q[0])?.[1] ?? 0;
  AGGEN.forEach(({ m, hatt, x }, i) => { const ute = s >= UPP[i], h = ute ? 0 : skuttar(s, i, REFR[0]) + skuttar(s, i, REFR[1]), tr = ute ? 0 : Math.max(0, ...[...REFR[0], ...REFR[1]].map(r => bump(r[i] + 0.43, r[i] + 0.7, s, 0.1)));
    m.material.map = m.material.emissiveMap = m.customDepthMaterial.map = ute ? BOTTEN : HELT[n]; const sjunk = mjuk((s - 94.4 - 0.1 * i) / 0.6); m.visible = sjunk < 1;
    const vick = VICKA.reduce((a, [t, e]) => a + (e.includes(i) ? 0.2 * damp(s - t, 2.2, 3.4) : 0), 0) + (ute ? 0 : 0.16 * damp(s - UPP[i] + 0.75, 3.2, 1.6) * (i === 2 ? 1.5 : 1));
    m.position.set(x, EY + 0.035 * h - 0.085 * sjunk, m.position.z); m.rotation.z = [0.07, 0, -0.07][i] + vick + (ute ? 0 : 0.022 * gunga(s, 2, i * 0.25)); m.scale.set(1 + 0.05 * tr, 1 - 0.06 * tr, 1); if (!ute) hatt.visible = false; }); }
function kycklingar(s) { KYCK.forEach((k, i) => { const { m, sk, ut } = k, t0 = UPP[i]; m.visible = s >= t0 - 0.02; sk.visible = false; if (!m.visible) return;
  const r = k01((s - t0) / 0.42), ru = 1 - (1 - r) ** 3 + 0.12 * Math.sin(PI * r), inne = v3(EX[i], EY - 0.01 + 0.058 * ru, NZ + 0.001), uh = k01((s - UTHOPP[i]) / 0.62), hh = k01((s - HEM[i]) / 0.62), ute = v3(ut[0], SIDA + 0.002, ut[1]), hem = v3(EX[i], EY + 0.045, NZ + 0.001);
  const D = dans(s), trippar = bump(110.4, 113.6, s, 0.3), hopp = uh >= 1 && hh <= 0 ? skuttar(s, i, REFR[2]) : 0; let p = inne.clone(), luft = 0;
  if (uh > 0) { p = v3(lerp(inne.x, ute.x, uh), lerp(inne.y, ute.y, uh) + 0.13 * Math.sin(PI * uh), lerp(inne.z, ute.z, mjuk((uh - 0.25) / 0.5))); luft = Math.sin(PI * uh); }
  if (uh >= 1) { p.y += 0.05 * hopp + 0.02 * trippar * Math.abs(Math.sin(PI * 1.16 * (s - 110.4) * 2 + i)); p.x += 0.018 * trippar * Math.sin(PI * 1.16 * (s - 110.4) + i); luft = hopp; }
  if (hh > 0) { p = v3(lerp(ute.x, hem.x, hh), lerp(ute.y, hem.y, hh) + 0.13 * Math.sin(PI * hh), lerp(ute.z, hem.z, mjuk((hh - 0.25) / 0.5))); luft = Math.sin(PI * hh); }
  if (hh >= 1) p.y += 0.012 * Math.abs(Math.sin(PI * (slag(s) + i / 3)));
  m.position.copy(p); m.rotation.z = -0.07 * gunga(s, 2, i * 0.3) + 0.12 * damp(s - t0, 2.4, 3) + 0.1 * D.S * D.k; const tr = uh >= 1 && hh <= 0 ? Math.max(0, ...REFR[2].map(q => bump(q[i] + 0.43, q[i] + 0.7, s, 0.1))) : 0; const kv = lerp(0.6, 1, mjuk(r)); m.scale.set(kv * (1 + 0.06 * tr), kv * (1 - 0.07 * tr), 1);   // kv: liten inne i skalet, så att huvudet inte sticker ut ovanför hatten
  const glad = luft > 0.25 || s > t0 + 0.25 && s < t0 + 0.4 || (s + i * 1.3) % 3.3 < 0.13; m.material.map = m.material.emissiveMap = m.customDepthMaterial.map = glad ? KGLAD : KB;
  if (uh >= 1 && hh < 1) { sk.visible = true; sk.position.set(p.x, SIDA + 0.0016, p.z + 0.003); sk.scale.setScalar(1 - 0.6 * luft); }
  // hatten: skalets topp på huvudet. När kycklingen hoppar ur ramlar den ner i boet. Den tredje behåller sin
  const H = AGGEN[i].hatt, kvar = i === 2, av = kvar ? 0 : k01((s - UTHOPP[i]) / 0.7), st = lerp(1, 0.66, mjuk(r)), topp = EH * (1 - ZIGY / 834) * st; H.visible = av < 1;
  if (H.visible) { const hx = lerp(EX[i], p.x - 0.019, mjuk(r)), hy = lerp(EY, p.y + KH * kv - 0.024 - topp, mjuk(r)); H.position.set(lerp(hx, EX[i], av), lerp(hy, EY - 0.07, av * av) + 0.2 * Math.sin(PI * av), av > 0.3 ? NZ - 0.03 : p.z + 0.006); H.rotation.z = av ? 0.5 * av : 0.06 * r + m.rotation.z; H.scale.setScalar(st); } }); }

// ---- siffrorna: ett klistermärke per räkneord, bara på refrängens första rad ----
function siffror() { const s = NU; let h = ''; REFR.forEach((r, j) => r[0].forEach((t0, i) => { const t1 = r[0][2] + 1.15; if (s < t0 - 0.3 || s > t1) return; const k = j < 2 ? AGGEN[i].m : KYCK[i].m, hojd = j < 2 ? EH : KH, [x, y] = KR.skarm(v3(k.position.x + (j < 2 ? (i - 1) * 0.03 : 0), (j < 2 ? EY : SIDA) + hojd + (j < 2 ? 0.085 : 0.145), k.position.z)); h += klistermarke(s, { x, y, d: 168, t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i], ritFran: -0.1 }); }));
  // "kom och se" en gång till: något annat i hönshuset räknas (hönorna i redena, redskapen, hönorna igen)
  REFR.forEach((r, j) => r[2].forEach((t0, i) => { const t1 = r[2][2] + 1.15; if (s < t0 - 0.3 || s > t1) return; const [x, y] = KR.skarm(j === 1 ? v3(RX[i] - RLUT[i] * RH[i], SIDA + RH[i] + 0.075, RZ + 0.03) : v3(HONS[i].x, SIDA + REDY - 0.035, VZ + 0.06)); h += klistermarke(s, { x, y, d: 150, t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i], ritFran: -0.1 }); })); return h; }

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // samma ljus som 083
let NU = 0;
async function bildruta(t) { const s = NU = t - FORE;
  MOLNEN.forEach(({ o, x }) => { o.position.x = x - 0.003 * s; }); SOLEN.rotation.z = 0.05 * gunga(s);
  LAMPAN.rotation.z = 0.03 * gunga(s, 4); ritaTitel(s); DANSG.visible = s > 68 && s < 76.5; if (DANSG.visible) dansAgg(s);
  grodan(s); ritaFia(s); honan(s); honsen(s); redskapen(s); kycklingar(s); aggen(s); scen.updateMatrixWorld(true); if (GR.visible) await FIG.textur(t);
  const v = KAM.aktiv(t); DOF.fokus(cam.position.y > DY / 2 ? { mal: v3(0, DY + 0.25, 0.01), blur: 0 } : v.mal.y > DY / 2 ? { mal: v3(0.38, 0.3, 0), blur: 0.002 } : v);   // i kritringen ritas två vyer: skärpan efter den som ritas
  DOF.komp.render(); $('ov').innerHTML = siffror(); }

// ---- kameran: glid är normalläget, kritringen till och från de dansande äggen ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.03), y + (o.dy ?? 0.12), d), v3(x, y, 0), 30];
const VY = { himmel: V(0, 2.04, 1.65, { dx: 0, dy: -0.05 }), start: V(GX0 + 0.12, 0.31, 1.35), smyg: V(-0.64, 0.32, 1.55), boH: V(NX + 0.02, 0.28, 1.2), bo: V(NX + 0.26, 0.33, 1.5), agg: V(NX - 0.02, 0.28, 0.95, { dx: 0, dy: 0.07 }), refr: V(0.37, 0.36, 1.9), refrN: V(0.1, 0.34, 1.6), refrK: V(0.12, 0.33, 1.6), hel: V(0.38, 0.36, 2.05),
  sitt: V(0.15, 0.37, 1.65, { dx: 0 }), honor: V(REDX, 0.7, 0.92, { dx: 0, dy: 0.02 }), balar: V(-0.66, 0.37, 1.62), vicka: V(NX, 0.22, 0.72, { dy: 0.06 }), dansagg: V(0, DY + 0.27, 1.35, { dx: 0, dy: 0 }), klack: V(NX - 0.03, 0.25, 0.92, { dx: 0, dy: 0.07 }), klackV: V(NX - 0.05, 0.27, 0.86, { dx: -0.06, dy: 0.07 }), klack3: V(NX, 0.28, 0.8, { dx: 0.04, dy: 0.06 }), fest: V(0.38, 0.33, 1.95), kyckN: V(NX - 0.02, 0.205, 0.98, { dx: 0, dy: 0.08 }), hem: V(NX - 0.02, 0.22, 1.02, { dx: 0 }), grodN: V(-0.4, 0.35, 1.4, { dy: 0.06 }), slut: V(0.36, 0.38, 2.0), avsked: V(0.36, 0.42, 1.98), avskedN: V(-0.16, 0.34, 1.6) };
if (SHORT) VY.honor = V(REDX, 0.62, 2.5, { dx: 0, dy: 0.02 });   // stående short: alla tre hönorna i bild när de räknas
const KAM = kamera(cam, VY, { fovGlid: true, kort: { start: [-0.12, 1.15], smyg: [-0.1, 1.15], boH: [0, 1.15], bo: [-0.28, 1.15], agg: [0.03, 1.75], refr: [0.12, 1.4], refrN: [0.3, 1.35] }, blur: n => /agg|vicka|klack|kyckN/.test(n) ? 0.003 : 0.002 });
for (const [t, n, d] of [[0, 'himmel'], [5.4, 'start', 3.2], [14.0, 'smyg', 1.6], [17.3, 'boH', 1.9], [21.3, 'bo', 1.1], [23.9, 'agg', 1.2], [29.6, 'refr', 1.15], [33.2, 'honor', 1.05], [36.8, 'refrN', 1.2], [40.8, 'sitt', 1.3], [47.0, 'vicka', 1.1], [54.6, 'agg', 0.8], [57.2, 'refr', 1.15], [60.9, 'balar', 1.05], [64.4, 'refr', 1.1],
  [75.4, 'hel'], [79.2, 'fest', 1.6], [81.9, 'klack', 1.1], [85.7, 'klackV', 0.9], [88.9, 'klack3', 0.9], [91.9, 'fest', 1.1], [95.6, 'kyckN', 1.1], [99.0, 'refrK', 1.1], [102.3, 'honor', 1.05], [105.7, 'refr', 1.1], [109.5, 'kyckN', 1.0], [113.2, 'hem', 1.0], [117.0, 'grodN', 1.2], [120.6, 'slut', 1.6], [126.4, 'avsked', 1.6], [128.9, 'avskedN', 1.9]]) d ? KAM.glid(t + FORE, d, n) : KAM.vy(t + FORE, n);
KAM.vy(SLAG[79] + FORE, 'dansagg'); for (const v of KAM.VYER) if (v.t === SLAG[79] + FORE || v.t === 75.4 + FORE) Object.assign(v, { in: 'iris', len: true });
const RINGEN = v3(GX, SIDA + 0.27, GZ); KAM.irisVid(130.3 + FORE, RINGEN, 400, { iris: [0, 1.1, 1.6, 2.6], len: true });
const PLAN = KAM.plan(DURATION);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.25], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/084-ett-tva-tre/sang.m4a', vol: 2.35 },
  // svaga effekter under sången, 8–20 dB svagare än den (uppmätt 2026-12-14, filerna är olika starka): halm under tårna, hönans vingar, knäck och pip när äggen kläcks, mjuka hopp, jublet på "alla dansar"
  ...[...STEG.filter((_, i) => i % 2 === 0).map((a, i) => [`prassel-gras/prassel-gras-${i % 2 + 1}`, a[0], 1.5]), ['vingflax/vingflax-1', HUT[0] + 0.1, 1.6], ...[REFR[0][2], REFR[2][2]].flatMap(r => r.map((a, i) => [`kluck/kluck-${i + 2}`, a + 0.05, 0.5])), ...REFR[1][2].map((a, i) => ['klonk/klonk-1', a + 0.42, 0.5]), ['prassel-ho/prassel-ho-1', HUT[0], 3],
    ['knack/knack-1', ORD.spricka, 0.8], ...UPP.map((a, i) => [`knack/knack-${i + 1}`, a, 1.1]), ...UPP.map((a, i) => [`fagelunge-pip/fagelunge-pip-${i + 1}`, a + 0.5, 0.4]), ...[...UTHOPP, ...HEM].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i % 6 + 1}`, a, 1]), ['jippi/jippi-4', 94.3, 0.5], ['hopp-mjuk/hopp-mjuk-2', SLAG[15], 1]]
    .map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
