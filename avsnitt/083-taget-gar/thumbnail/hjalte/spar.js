// 083 Tåget går: Kritans musik (format/kritans-musik.md), sorten "vi åker". Landet rullar åt vänster och tåget står nästan still, som i 082 (landet.js är förlagan).
// Två figurer: musen i loket och lammet, som hämtas på stationen och åker i vagnen. Nytt mot 082: rälsen, stationen, en högre backe och scenen med bara tåg.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG, REFR } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9;   // 0,9 s efter sången, så att slutringen hinner sluta sig
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));
const SL = (s, n) => SLAG[SLAG.findIndex(a => Math.abs(a - s) < 0.02) + n];   // n slag efter slaget s

// ---- vägen: FART [tid, enheter/s], vag(s) = hur långt tåget kört ----
const FART = [[17.03, 0], [19.17, 0.46], [28.65, 0.46], [33.24, 0], [55.26, 0], [57.28, 0.46], [66.37, 0.46], [67.91, 0.3], [69.67, 0.27], [70.6, 0.03], [70.97, 0.03], [72.38, 0.72], [74.08, 0.72], [76.6, 0.46], [86.79, 0.46], [89.17, 0], [SANG + 2, 0]];   // sakta in, backen: långsamt upp, nästan stilla på krönet, ner i fart
const STEG = 1 / 60, SUMMA = [0], fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= (SANG + 2) / STEG; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };

// ---- backen: lång mjuk uppförsbacke, krönet under loket på "tupp", längre nerför. Bara marken nära spåret buktar (djupet) ----
const TX = 0.34, KRON = TX + vag(70.79), UPPF = 1.75, NERF = 2.3, TOPPH = 0.27, djupet = z => mjuk((z + 1) / 0.6);
const backe = x => { const u = (x - KRON) / (x < KRON ? UPPF : NERF); return Math.abs(u) >= 1 ? 0 : TOPPH * (1 + Math.cos(Math.PI * u)) / 2; };
// ---- landet: remsor som rullar. De tar inte emot solens skugga: en skugga per sak, kontaktskuggan (kritans-musik.md). Bilden speglas i varje skarv (MirroredRepeat) ----
const BRED = 14, remsor = [], MARK = [], TZ = 0.03;
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB, ...(o.kort ? [1, 1] : [280, 24])), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m, transparent: !!o.genom })); scen.add(p); return p; };
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 3.4); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, 0.55); MARK.push(g); }
// rälsen: grusbädd, 20 sliprar per ruta (halva avståndet i varje kant, så att speglingen ger jämna mellanrum) och två skenor. Hjulen står på den främre
const SPARV = 0.2, BADD = 0.36; let RALS;
{ const W = 2048, H = 264, c = duk(W, H), x = c.getContext('2d'), py = H / BADD, N = 20, dx = W / N, rund = (a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  const form = e => { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, 18 - e + 5 * Math.cos(Math.PI * i / W * 8)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, H - 18 + e + 5 * Math.cos(Math.PI * i / W * 10)); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, ['#CDBFA9', '#DDD1BD', '#B8A88F']), 0, 0); x.restore();
  const tra = krit(W, H, ['#96683F', '#AD7C50', '#7E5430']);
  for (let i = 0; i < N; i++) { const a = (i + 0.5) * dx - 20, v = 3 * Math.sin(i * 2.4); rund(a - 5, 25 + v, 50, H - 50, 12, '#FFFDF6'); x.save(); x.beginPath(); x.roundRect(a, 30 + v, 40, H - 60, 9); x.clip(); x.drawImage(tra, 0, 0); x.restore(); }
  for (const z of [-SPARV / 2, SPARV / 2]) { const y = H / 2 + z * py; x.fillStyle = '#FFFDF6'; x.fillRect(0, y - 14, W, 28); x.fillStyle = '#7C8187'; x.fillRect(0, y - 10, W, 20); x.fillStyle = '#A9AEB4'; x.fillRect(0, y - 8, W, 6); }
  RALS = tex(c); const g = remsa(c, 2.1, BADD, { genom: true }); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA + 0.0012, TZ + 0.02 - SPARV / 2); MARK.push(g); }
// kullarna ur 082: silhuetten är cosinus med lutning 0 i båda ändar, så att spegelskarven blir mjuk
for (const [farg, k, z, hojd, rutaB, a, b] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -1.75, 0.95, 3.4, 0.17, 0.05], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -1.4, 0.72, 2.6, -0.12, 0.06], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -1.02, 0.42, 2.1, 0.07, -0.04]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.visible = k > 0.4; }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#4DB2EE', '#68C3F5', '#38A0E2'], 0.5)), emissive: '#4DB2EE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }   // klarblå (Sanna 2026-12-14: "sky blue is looking a bit pale"), fortfarande ljusare än tåget

// ---- saker som står i landet ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });   // mjuk och ljus som 082 (Sanna 2026-12-14: "soften shadows")
const [T1, T2, T3, STAKET, BUSKE, HOBAL, VIT, SOLROS, MOLN1, MOLN2, SOL] = await Promise.all([...['trad-var-1', 'trad-var-2', 'trad-var-3', 'staket'].map(n => P + n + '.png'), RQ + 'blabarsbuske/cut/blabarsbuske.png', P + 'halmbal.png', '/assets/bakgrunder/vagen-saker/blomma-vit.png', P + 'solrosor.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const LANDET = [[HOBAL, 0.2, 1.9, -0.5], [BUSKE, 0.2, 3.3, -0.46], [HOBAL, 0.2, 5.9, -0.5]];
for (let i = -2; i < 19; i++) LANDET.push([[T2, T1, T3][(i + 3) % 3], [0.78, 0.62, 0.7][(i + 3) % 3], 0.75 + i * 1.15 + 0.2 * Math.sin(i * 2.3), -0.7 - 0.08 * (i & 1)]);
for (const [a, n] of [[2.3, 6], [5.0, 5], [8.7, 6], [17.2, 5]]) for (let i = 0; i < n; i++) if (i % 5 !== 3) LANDET.push([STAKET, 0.2, a + i * 0.42, -0.4]);
// blommorna och tuvorna (Flow 2026-12-14): grupper bakom spåret, låga blomfläckar och gräs längst fram. Inget längst fram där kameran går ner till hjulen
const BLOM = await Promise.all(['hog-rod', 'lag-gul', 'hog-bla', 'lag-lila', 'hog-rosa', 'lag-blandad', 'flack-vit', 'flack-rosa', 'flack-bla', 'flack-blandad'].map(n => lad(`${RQ}blomgrupper/cut/${n}.png`))), TUVA = await Promise.all(['bred', 'klover', 'hog'].map(n => lad(`${RQ}grastuvor/cut/tuva-${n}.png`)));
const NARA = [[17.2, 20.3], [22, 24.8], [80.4, 83.2]].map(a => a.map(vag)), VAXER = new Set([VIT, ...BLOM, ...TUVA]);
for (let i = 0; i < 46; i++) { const m = i % 2 ? BLOM[(i >> 1) % 6] : i % 4 ? TUVA[(i >> 2) % 2] : VIT; LANDET.push([m, m === VIT ? 0.09 : TUVA.includes(m) ? 0.06 : 0.115 + 0.012 * (i % 3), -1.6 + i * 0.47 + 0.12 * Math.sin(i * 5), -0.3 - 0.04 * (i % 2)]); }
for (let i = 0; i < 33; i++) { const x = -1.3 + i * 0.65 + 0.14 * Math.sin(i * 3.7), m = i % 2 ? TUVA[(i >> 1) % 3] : BLOM[6 + (i >> 1) % 4]; if (!NARA.some(([a, b]) => x > a - 0.5 && x < b + 1.1)) LANDET.push([m, i % 2 ? [0.06, 0.07, 0.085][(i >> 1) % 3] : 0.095, x, 0.44 + 0.03 * (i % 3)]); }
// solrosorna: det nya i sista refrängen ("vad vi ser")
for (let i = 0; i < 16; i++) LANDET.push([SOLROS, 0.3 + 0.03 * (i % 2), TX + vag(74.65) + 0.75 + i * 0.42, -0.36 - 0.05 * (i % 3)]);
// stationen ligger på två ställen: där lammet väntar och hemma. Inget annat står på perrongen, träden flyttas bakom den
const STOPP = [vag(37.83), vag(SANG)], vidSt = x => STOPP.some(a => x - a > -0.75 && x - a < 2.25);
for (let i = LANDET.length - 1; i >= 0; i--) if (vidSt(LANDET[i][2]) && LANDET[i][3] < 0) { if (LANDET[i][1] > 0.5) LANDET[i][3] = -0.93; else LANDET.splice(i, 1); }
for (let i = LANDET.length - 1; i >= 0; i--) if (LANDET[i][0] === STAKET && backe(LANDET[i][2] - 0.2) + backe(LANDET[i][2] + 0.2) > 0.004) LANDET.splice(i, 1);   // inget staket i backen, det raka kortet skär ner i marken
const SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), x0: x, z0: z, vaxt: VAXER.has(m), vajar: m === SOLROS ? 0.025 : VAXER.has(m) ? (m === VIT ? 0.06 : 0.035) : h > 0.5 ? 0.012 : 0 }));
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m))); o.castShadow = false; o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
const MOLNEN = [himlen(MOLN1, 0.24, -0.95, 1.1, -2.28, 0.03), himlen(MOLN2, 0.17, 0.2, 1.16, -2.29, 0.03), himlen(MOLN1, 0.2, 2.35, 1.1, -2.28, 0.03), himlen(MOLN1, 0.3, -1.25, 2.85, -2.28)], SOLEN = himlen(SOL, 0.36, 1.05, 1.1, -2.3).o;

// ---- stationen: en låg perrong bakom spåret och ett litet hus med bara vägg, tak, dörr och klocka (Sanna 2026-12-13: "a bit more minimal"), ingen text. Ritad i kod, i landets krita ----
const STN = new THREE.Group(), PERR = 0.07, HUSX = 1.15; STN.name = 'stationen'; scen.add(STN);
const ruta = (x, w, h, farg, form, kant = 14) => { x.fillStyle = x.strokeStyle = '#FFFDF6'; x.lineJoin = 'round'; x.lineWidth = 2 * kant; form(x); x.fill(); if (kant) x.stroke(); x.save(); form(x); x.clip(); x.drawImage(krit(w, h, farg), 0, 0); x.restore(); };
{ const B = 2.6, D = 0.5, W = 2048, H = Math.round(W * D / B), c = krit(W, H, ['#E6D3AE', '#F1E2C4', '#D6C096']), x = c.getContext('2d'); x.strokeStyle = 'rgba(150,118,74,.45)'; x.lineWidth = 5; for (let i = 1; i < 16; i++) { x.beginPath(); x.moveTo(i * W / 16, 0); x.lineTo(i * W / 16 + 3, H); x.stroke(); }
  x.fillStyle = '#FFFDF6'; x.fillRect(0, H - 14, W, 14);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(B, D), new THREE.MeshLambertMaterial({ map: tex(c) })); g.rotation.x = -Math.PI / 2; g.position.set(0.72, SIDA + PERR, -0.23 - D / 2); STN.add(g);
  const f = krit(W, 64, ['#B98F63', '#CDA478', '#A1784E']), q = f.getContext('2d'); q.fillStyle = 'rgba(110,74,40,.4)'; for (let i = 1; i < 32; i++) q.fillRect(i * W / 32, 0, 5, 64);
  for (const [w, px, pz, ry] of [[B, 0.72, -0.23, 0], [D, 0.72 + B / 2, -0.23 - D / 2, Math.PI / 2], [D, 0.72 - B / 2, -0.23 - D / 2, -Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, PERR), new THREE.MeshLambertMaterial({ map: tex(f) })); m.position.set(px, SIDA + PERR / 2, pz); m.rotation.y = ry; STN.add(m); } }
// huset är Flow-bilden i trä (Sanna 2026-12-14: "build house 3"), urtavlan är tom och får prickar och visare i kod
const URET = {};
{ const c = await bild(RQ + 'stationshus/cut/stationshus.png'), W = c.width, H = c.height, UX = 870, UY = 485, UR = 150;
  const h = 0.62, m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(h * W / H, h), urklipp(tex(c)))); m.customDepthMaterial = djup(m.material.map); m.position.set(HUSX, SIDA + PERR + h / 2 - 0.008, -0.56); m.name = 'stationshuset'; m.castShadow = false; STN.add(m);
  const e = h / H, ur = (b, l, rita) => { const d = duk(b, l), o = new THREE.Mesh(new THREE.PlaneGeometry(b * e, l * e), urklipp(tex(d))); rita(d.getContext('2d')); o.position.set((UX - W / 2) * e, (H / 2 - UY) * e, 0.001); m.add(o); return o; };
  ur(2 * UR, 2 * UR, x => { x.fillStyle = '#C8955A'; for (let i = 0; i < 12; i++) { const v = i * Math.PI / 6; x.beginPath(); x.arc(UR + 122 * Math.sin(v), UR - 122 * Math.cos(v), i % 3 ? 6 : 11, 0, 7); x.fill(); } });
  const visare = (l, b, z) => { const o = ur(240, 240, x => { x.strokeStyle = x.fillStyle = '#5A3B2A'; x.lineCap = 'round'; x.lineWidth = b; x.beginPath(); x.moveTo(120, 120 + 14); x.lineTo(120, 120 - l); x.stroke(); x.beginPath(); x.arc(120, 120, 15, 0, 7); x.fill(); }); o.position.z = z; return o; };
  URET.tim = visare(62, 19, 0.002); URET.min = visare(98, 14, 0.003);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.09), KSKUGGA); f.rotation.x = -Math.PI / 2; f.position.set(HUSX, SIDA + PERR + 0.001, -0.55); f.renderOrder = 1; STN.add(f); }
// ---- tuppen på krönet (Sannas val, tupp 2): vit kant och öga i kod ----
const rand = (i, r) => { const w = i.width + 2 * r, h = i.height + 2 * r, c = duk(w, h), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, r + r * Math.cos(k * Math.PI / 12), r + r * Math.sin(k * Math.PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; x.drawImage(i, r, r); return c; };
const TUPP = await (async () => { const c = rand(await bild(RQ + 'tupp/cut/tupp.png'), 16), x = c.getContext('2d');
  x.fillStyle = 'rgba(240,120,90,.55)'; x.beginPath(); x.ellipse(232, 345, 30, 21, 0, 0, 7); x.fill(); x.fillStyle = '#2B2523'; x.beginPath(); x.ellipse(206, 268, 19, 25, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(200, 259, 7, 0, 7); x.fill();
  return { ...kort(tex(c), 0.26, 0, -0.27), x0: KRON + 0.53 }; })(); TUPP.m.name = 'tuppen';

// ---- tåget (taget-blatt ur 012): platta delar, foten på rälsen i origo. Riggens mått är i 1024-rutan, bilderna är 2048 ----
const RIGG = await (await fetch(RQ + 'taget-blatt/taget-blatt-rigg.json')).json(), TA = RQ + 'taget-blatt/cut/', PX = 0.5 / 735, BOTT = 853;
const tx = x => (x - 512) * PX, ty = y => (BOTT - y) * PX;
const del = (G, map, w, h, x, y, z) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const LOK = new THREE.Group(), VAGN = new THREE.Group(); scen.add(LOK, VAGN); LOK.name = 'loket'; VAGN.name = 'vagnen';
const HJUL = [];
for (const [G, n] of [[LOK, 'lok'], [VAGN, 'vagn']]) {
  for (const [d, z] of [['bak', 0], ['fram', 0.012]]) del(G, tex(await bild(`${TA}${n}-${d}.png`)), 1024 * PX, 1024 * PX, 0, ty(512), z);
  for (const [i, [cx, cy, r]] of RIGG[n].hjul.entries()) {   // hjulet skuret ur sin bild, med fem bultar så att snurret syns
    const R = Math.ceil(r * 2) + 3, c = duk(2 * R, 2 * R), x = c.getContext('2d'); x.drawImage(await bild(`${TA}${n}-hjul-${i}.png`), R - cx * 2, R - cy * 2);
    x.translate(R, R); x.fillStyle = '#84888C'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(R * 0.64 * Math.cos(v), R * 0.64 * Math.sin(v), R * 0.075, 0, 7); x.fill(); }
    HJUL.push({ m: del(G, tex(c), c.width / 2 * PX, c.height / 2 * PX, tx(cx), ty(cy), 0.017), r: r * PX }); } }
// kopplingsstången mellan lokets hjul: går runt med dem men ligger alltid rak, det är den som gör tåget till ett ånglok
const VEV = 0.5 * RIGG.lok.hjul[0][2], [HA, HB] = [RIGG.lok.hjul[0], RIGG.lok.hjul[2]], STANG = (() => { const b = HB[0] - HA[0] + 50, h = 44, c = duk(2 * b, 2 * h), x = c.getContext('2d'); x.scale(2, 2);
  for (const [e, f] of [[2, '#FFFDF6'], [7, '#F2B632']]) { x.fillStyle = f; x.beginPath(); x.roundRect(e, e + 3, b - 2 * e, h - 2 * e - 6, 20); x.fill(); } x.fillStyle = '#B97F16'; for (const X of [25, b / 2, b - 25]) { x.beginPath(); x.arc(X, h / 2, 7, 0, 7); x.fill(); }
  return del(LOK, tex(c), b * PX, h * PX, 0, 0, 0.022); })();
const VAGNX = (103.5 + 22 - 933.5) * PX;   // krokarna går i varandra
const skuggor = [[LOK, 0.56], [VAGN, 0.54]].map(([G, w]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { f, G }; });
// rökpuffarna (082): en på varje handling i refrängen, två per rad
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#E6E9ED', '#F5F7F9', '#D3D9E0']), 0, 0); x.restore(); return tex(c); })();
// refrängens handlingar: rad 1–3 tuff på slag 1 och 2, rad 4 tut på samma slag
const TUFF = REFR.flatMap(r => r.slice(0, 3).map(a => [a, SL(a, 1)])), TUT = REFR.map(r => [r[3], SL(r[3], 1)]), PUFFAR = [...TUFF, ...TUT, [14.14, 14.72], [66.8, 67.37], [68.55, 69.13], [87.75, 88.33]].flat().sort((a, b) => a - b);   // även "nu ska tåget gå", varje "upp" och avslutningens tut
const PUFF = Array.from({ length: 4 }, () => { const m = del(scen, ROK, 0.18 / 0.9, 0.18, 0, 0, 0); m.castShadow = false; return m; });

const pelare = Array.from({ length: 8 }, () => { const m = del(scen, ROK, 0.2 / 0.9, 0.2, 0, 0, 0); m.castShadow = false; return m; });   // introts rökpelare, från skorstenen upp bredvid titeln
// ---- titeln i himlen, en färg och mitt i bild ----
const TITEL = await titeln(scen, 'Tåget går', 0.13, '#EE4B3B'), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(0, 2.06, 0);
function ritaTitel(s) { TITEL.G.visible = s < 6.6; if (TITEL.G.visible) for (const { o, x, i } of TITEL.lista) { const e = studs((s + FORE - 0.25 - 0.07 * i) / 0.4); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(Math.PI * (1.63 * s - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(Math.PI * (0.82 * s - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }
// ---- scenen med bara saken: två små tåg dansar refrängens koreografi på gul botten (långt under landet) ----
const GUL = -20, TAGEN = [99.39, 104.03], SMA = []; { const b = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 1228, ['#FFCB3D', '#FFD866', '#F5BA22'], 0.5)), emissive: '#FFCB3D', emissiveIntensity: 0.15 })); b.position.set(0, GUL, -0.5); scen.add(b);
  // Riktiga små tåg, lok och vagn på räls (Sanna 2026-12-13: "look more like trains"): kopior av filmens tåg, så hjul, stång och koppling följer med
  for (const y of [0.1, -0.4]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.1), urklipp(RALS)); m.position.set(0, GUL + y - 0.018, -0.02); scen.add(m); }
  for (const [a, b] of [[0.1, 0.1], [-0.1, -0.4]]) { const G = new THREE.Group(), lok = LOK.clone(), vagn = VAGN.clone(), sist = VAGN.clone(), p = del(scen, ROK, 0.13, 0.12, 0, 0, 0); G.name = 'litet tåg'; lok.position.set(-VAGNX, 0, 0); vagn.position.set(0, 0, -0.002); sist.position.set(VAGNX, 0, -0.004); G.add(lok, vagn, sist); G.scale.setScalar(0.82); G.traverse(m => m.castShadow = false); p.castShadow = false; scen.add(G); SMA.push({ G, lok, vagn, sist, p, x: a, y: GUL + b }); } }
function smatag(s) { const pa = s > TAGEN[0] - 1 && s < TAGEN[1] + 1; SMA.forEach(({ G, lok, vagn, sist, p, x, y }, i) => { G.visible = pa; p.visible = false; if (!pa) return; const k = slag(s) - slag(TAGEN[0]) - 0.12 * (1 - i), t4 = ((k % 4) + 4) % 4;
    const hopp = a => { const u = k01((t4 - a) / 0.8); return 0.035 * Math.sin(Math.PI * u); }, kor = 0.07 * (bump(1.7, 2.75, t4, 0.4) - bump(2.7, 3.75, t4, 0.4));   // tuff, tuff, tuff: loket, vagnen och den sista vagnen skuttar i tur och ordning, sedan rullar tåget fram och tillbaka
    G.position.set(x + kor, y, 0.03 * i); lok.position.y = hopp(0); vagn.position.y = hopp(0.75); sist.position.y = hopp(1.25); lok.rotation.z = 0.6 * hopp(0); vagn.rotation.z = 0.6 * hopp(0.75); sist.rotation.z = 0.6 * hopp(1.25);
    const v = -kor / 0.82 / HJUL[0].r; for (const [g, n] of [[lok, 3], [vagn, 2], [sist, 2]]) for (let j = 2; j < 2 + n; j++) g.children[j].rotation.z = v;
    lok.children[5].position.set((tx(HA[0]) + tx(HB[0])) / 2 + VEV * PX * Math.cos(v), ty(HA[1]) + VEV * PX * Math.sin(v), 0.022);
    const u = t4 < 1 ? t4 : t4 < 2.6 ? (t4 - 1) / 1.6 : 1; if (u > 0.04 && u < 0.86) { p.visible = true; p.position.set(G.position.x + 0.82 * (tx(751) - VAGNX), y + 0.82 * (ty(200) + lok.position.y) + 0.02 + 0.05 * u, 0.03 * i - 0.01); p.scale.setScalar((0.5 + 0.6 * u) * (1 - mjuk((u - 0.7) / 0.3)) + 0.01); } }); }

// ---- figurerna: kort mellan fordonets baksida och framsida, benen och svansen gömda i karet. Var sin textur ur samma #kort: den andra lyfts ur medan den ena ritas ----
VB.h = 1500;
const ny = async (mapp, topp, hojd, blink) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink, kontakt: false });
  L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.07), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { L, G, FIG, m: FIG.m, BL: FIG.BL, sk: f }; };
const LAMM = await ny('lammet-ludde', 168, 0.335, 47), MUS = await ny('musen-mille', 103, 0.36, 31); MUS.m.name = 'musen'; LAMM.m.name = 'lammet';   // musen sist: skärpan följer den
// platserna: 'tag' = i sitt fordon, annars [x, z, höjd] där tåget står. Hoppen: [start, slut, vart]
const pl = (x, z) => [x, z, PERR], SCENM = pl(0.86, -0.29), SCENL = pl(1.27, -0.31), BAK = pl(-0.2, -0.42);
const TAVLA = { MUS: { start: [0.9, -0.3, 0], hopp: [[11.56, 12.38, 'tag'], [38.73, 39.62, SCENM], [47.81, 48.66, 'tag'], [90.97, 91.83, SCENM]] },
  LAMM: { start: pl(1.12, -0.67), hopp: [[35.86, 36.39, pl(1.74, -0.44)], [36.93, 37.56, pl(1.5, -0.36)], [37.66, 38.14, SCENL], [45.75, 46.34, pl(0.85, -0.43)], [46.34, 46.93, pl(0.38, -0.43)], [46.93, 47.51, BAK], [48.68, 49.54, 'tag'], [89.36, 90.08, BAK], [90.08, 90.66, pl(0.36, -0.43)], [90.66, 91.25, pl(0.82, -0.43)], [91.25, 91.83, SCENL]] } };
MUS.sits = () => LOK.localToWorld(v3(tx(405), ty(675), 0.006)); LAMM.sits = () => VAGN.localToWorld(v3(tx(597), ty(635), 0.006)); MUS.T = TAVLA.MUS; LAMM.T = TAVLA.LAMM;
const KIKAR = [[33.95, 34.9, 0.83], [35.13, 199, 1.6]];   // lammet kikar fram bakom huset, en gång på varje sida
function plats(F, s) {   // → { p, iTag, luft 0–1 }
  const n = F.T.hopp.findLastIndex(h => s >= h[0]), v = q => q === 'tag' ? F.sits() : v3(q[0], SIDA + q[2] + 0.004, q[1]), fran = n > 0 ? F.T.hopp[n - 1][2] : F.T.start;
  if (n < 0) { const p = v(F.T.start); if (F === LAMM) { const [a, b] = [bump(...KIKAR[0].slice(0, 2), s, 0.35), mjuk((s - KIKAR[1][0]) / 0.4)]; p.x = b > 0 ? lerp(1.15, KIKAR[1][2], b) : lerp(1.15, KIKAR[0][2], a); } return { p, iTag: false, luft: 0 }; }
  const [a, b, till] = F.T.hopp[n], u = (s - a) / (b - a); if (u >= 1) return { p: v(till), iTag: till === 'tag', luft: 0 };
  const A = n === 0 && F === LAMM ? v3(KIKAR[1][2], SIDA + PERR + 0.004, F.T.start[1]) : v(fran), B = v(till), luft = Math.sin(Math.PI * u);
  if (till !== 'tag' && fran !== 'tag') return { p: v3(lerp(A.x, B.x, u), lerp(A.y, B.y, u) + 0.1 * luft, lerp(A.z, B.z, mjuk(u))), iTag: false, luft };
  const ut = fran === 'tag', [T, Q, w] = ut ? [A, B, 1 - u] : [B, A, u], topp = SIDA + 0.37;   // upp över kanten, in ovanför karet och rakt ner mellan lagren (ut: samma väg baklänges)
  return { p: v3(lerp(Q.x, T.x, mjuk(w / 0.6)), w < 0.5 ? lerp(Q.y, topp, Math.sin(w * Math.PI)) : lerp(topp, T.y, ((w - 0.5) / 0.5) ** 1.8), lerp(Q.z, T.z, mjuk((w - 0.2) / 0.36))), iTag: w > 0.9, luft };
}
// dansen (082, lk-figur 3c): tyngden landar på slaget. Fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt
const DANSER = [[39.9, 45.62], [104.03, 106.92]], vikt = x => Math.sin(Math.PI / 2 * Math.cos(Math.PI * x));
function dansen(s) { const k = Math.max(...DANSER.map(([a, b]) => bump(a - 0.2, b, s, 0.4))), x = slag(s), n = x - Math.ceil(slag(s < 60 ? DANSER[0][0] : DANSER[1][0])), S = vikt(x), E = vikt(x - 0.22), nr = (1 + Math.cos(2 * Math.PI * x)) / 2, upp = mjuk(0.5 - 2.5 * Math.sin(Math.PI * n / 4)), skutt = upp * Math.abs(Math.sin(Math.PI * n / 2)) ** 1.3;
  return { k, S, E, ner: nr * (1 - skutt), upp, skutt, dx: k * 0.016 * S, dy: k * (0.01 * (1 - nr) + 0.03 * skutt) }; }
const arm = (s, i) => Math.max(0, ...TUFF.map(r => bump(r[i] - 0.28, r[i] + 0.5, s, 0.26))), TUTAR = [...TUT, [87.75, 88.33]], tut = s => Math.max(0, ...TUTAR.flat().map(a => bump(a - 0.2, a + 0.42, s, 0.18)));
const sving = s => Math.max(0, ...TUFF.map(r => bump(SL(r[0], 2) - 0.2, SL(r[0], 2) + 0.6, s, 0.3))) - Math.max(0, ...TUFF.map(r => bump(SL(r[0], 3) - 0.2, SL(r[0], 3) + 0.6, s, 0.3)));   // "tåget" åt ena sidan, "går" åt andra
const VINK = { MUS: [[6.9, 9.5], [14.71, 16.94], [52.21, 54.31], [69.77, 71.17], [76.1, 78.2], [94.6, 99.2], [107.0, 120]], LAMM: [[52.49, 54.4], [76.3, 78.2], [92.12, 99.2], [107.2, 120]] };   // 76: mot solrosorna i de fyra slagen efter "vad vi ser"
const NERFOR = [71.21, 75.23];   // armarna i luften hela vägen ner
function spela(F, s0) {
  const { L, BL } = F, m = F === MUS, P = plats(F, s0), s = s0 - (m ? 0 : 0.18), kor = P.iTag ? k01(fart(s) / 0.4) : 0, g = gunga(s), tg = P.iTag ? 1 : 0, D = dansen(s0), dn = D.k;
  const a = tg * arm(s, 0), b = tg * arm(s, 1), v = tg * sving(s), u = tg * Math.max(0, ...TUTAR.map(r => bump(r[0] - 0.45, r[1] + 0.75, s, 0.3))), d = tg * tut(s), ned = tg * bump(...NERFOR, s, 0.35), upp = tg * bump(66.48, 69.87, s, 0.5), ny = bump(69.67, 71.12, s0, 0.3);
  const skratt = ned > 0.5 || dn > 0.5 && D.upp > 0.5, ivrig = Math.max(a, b, u, P.luft, dn) > 0.4;
  let f = { ...L.blanda('glad', skratt ? 'skrattar' : 'ivrig', skratt || ivrig ? 1 : 0), armar: [0, 0], oron: [0, 0], titt: [8 * kor + 5 * v, u > 0.3 ? -8 : 0] }, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  if (!tg) f.titt = m ? (s0 < 12.57 ? [-10, 0] : s0 < 38.76 ? [12, 0] : s0 > 106.9 ? [0, 0] : s0 > 92.02 ? [6, 0] : [7 + 4 * g, 0]) : (s0 < 38.28 ? [s0 < 35.04 ? -11 : -9, 0] : s0 > 92.02 ? [0, 0] : [-8 + 4 * g, 0]);
  if (tg && m && s0 > 31.51 && s0 < 38.76) { f.titt = [12, 0]; if (Math.max(bump(34.38, 35.04, s0, 0.2), bump(35.61, 36.38, s0, 0.2)) > 0.5) f = { ...f, ...L.blanda('glad', 'forvanad', 1), armar: [0, 0], oron: [0, 0], titt: [13, 0] }; }   // får syn på lammet
  if (tg && s0 > 49.63 && s0 < 52.21) f.titt = [m ? -10 : 10, -1]; if (ny > 0.3) f.titt = [13, -1];
  [f, p] = L.vila(f, p, s + FORE);
  const hang = m ? 16 : -34, hog = Math.max(a, b, u, ned), vif = 8 * Math.sin(2 * Math.PI * 1.6 * s);
  Object.assign(p, { armar: [lerp(hang, 116 + (ned ? vif : 0), Math.max(a, ned)), lerp(hang, lerp(116 - (ned ? vif : 0), 134 - 26 * d, u), Math.max(b, u, ned))],   // armarna bakom kroppen, högt. Tut: högerarmen uppe och drar ner visslan på varje tut
    armY: -135 * hog, luta: 1.6 * g * (tg ? Math.max(0.9, kor) : 0) + 6 * v - 3 * a + 3 * b - 3 * u + upp * (6 + 2.5 * ner(s)) - 5 * ned, boj: 2 * gunga(s, 2, -0.08) * (tg ? Math.max(0.9, kor) : 0), strack: -0.018 * ner(s) ** 2 * kor + 0.02 * Math.max(a, b) - 0.035 * d + 0.025 * ned - 0.02 * upp, rikt: 0.2 * kor + 0.2 * v });
  if (P.luft > 0) { p.armar = [lerp(hang, 75, P.luft), lerp(hang, 75, P.luft)]; p.strack = 0.04 * P.luft; }
  for (const [x, y] of F.T.hopp) p.strack -= 0.06 * Math.max(bump(x - 0.32, x + 0.04, s0, 0.16), bump(y - 0.04, y + 0.28, s0, 0.12));   // tar sats och landar mjukt
  if (m && s0 < 11.54) { const k = bump(10.5, 11.26, s0, 0.3); p.armar = [70 * k, 70 * k]; }
  if (!tg && (s0 < 11.4 || s0 > 32.09 && s0 < 39.71 || s0 > 91.93 && s0 < 103.5)) { p.luta += 1.4 * g; p.boj = 1.4 * gunga(s, 2, -0.08); }
  if (dn > 0) { const q = (1 + D.S) / 2, w = 1 - q; p.armar = [lerp(hang, lerp(lerp(hang, 92, q), 96 + 9 * D.E, D.upp), dn), lerp(hang, lerp(lerp(hang, 92, w), 96 - 9 * D.E, D.upp), dn)]; p.luta = 3.5 * D.S * dn; p.boj = 3 * D.S * dn; p.strack = (-0.034 * D.ner + 0.03 * D.skutt) * dn;
    p.bred = 0.02 * D.ner * dn; p.benY = [-26 * Math.max(0, D.S) * dn * (1 - D.upp), -26 * Math.max(0, -D.S) * dn * (1 - D.upp)]; p.ben = [6 * Math.max(0, D.S) * dn * (1 - D.upp), 6 * Math.max(0, -D.S) * dn * (1 - D.upp)]; p.rikt = 0.14 * D.E * dn; }
  for (const [x, y] of VINK[m ? 'MUS' : 'LAMM']) if (s0 >= x && s0 < y) { const k = bump(x, y, s0, 0.4), w = (s0 > 87 ? 112 : 104) + 16 * Math.sin(2 * Math.PI * 1.35 * (s0 - x)), i = tg && (m ? s0 > 66 : true) ? 1 : 0; p.armar = p.armar.map((z, j) => j === i ? lerp(z, w, k) : z); if (tg || m) p.armY = lerp(p.armY ?? 0, -135, k); p.luta += (i ? -2.5 : 2.5) * k; }
  const o = 4 * gunga(s, 2, -0.25) * kor + 5 * v; p.oron = dn > 0 ? [-7 * D.E * dn, 7 * D.E * dn] : [-o - 9 * ned * (1 + Math.sin(9 * s)) / 2, o + 9 * ned * (1 + Math.sin(9 * s + 0.6)) / 2];
  f = { ...f, ...L.blanda('glad', 'jatteglad', 1), titt: [0, 0] }; return [renaOgon(BL, f, s0 + FORE, true), p];
}
async function figuren(F, s, t) {
  const P = plats(F, s), D = dansen(s); F.m.visible = F === MUS || s > 30.18; F.sk.visible = false; if (!F.m.visible || s > TAGEN[0] + 1 && s < TAGEN[1] - 1) return;
  F.m.position.copy(P.p); F.m.position.x += D.dx + (F === LAMM && s < 33.99 ? STN.position.x : 0); F.m.position.y += D.dy + (F === MUS ? 0.06 * Math.sin(Math.PI * k01((s - 10.6) / 0.58)) : 0); F.m.rotation.z = P.iTag ? (F === MUS ? LOK : VAGN).rotation.z : 0;
  if (!P.iTag && P.p.z < -0.2) { const golv = SIDA + (F === MUS && s < 20 ? 0 : PERR), h = F.m.position.y - golv, k = 1 - k01(h / 0.14); F.sk.visible = k > 0.1; F.sk.position.set(F.m.position.x, golv + 0.0016, F.m.position.z + 0.006); F.sk.scale.setScalar(0.5 + 0.5 * k); }
  const [f, p] = spela(F, s); $('figurer').append(F.G); F.L.rita(F.G, f, p); F.G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => P.iTag ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  scen.updateMatrixWorld(true); await F.FIG.textur(t); F.G.remove();
}

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // DAGSLJUS en aning varmare (Sanna 2026-12-13 om 083: "light looks a tiny bit cold") och lite mörkare (*"looks a bit too bright"*)
let VARV = 0; const SKARV = TAGEN;   // kritringen ritar två vyer för samma tid (082)
async function bildruta(t) {
  let s = t - FORE; const sk = SKARV.find(a => Math.abs(s - a) < 0.45); if (sk) s = VARV === 1 ? Math.min(s, sk - 0.001) : Math.max(s, sk + 0.001);
  const o = vag(s), kor = k01(fart(s) / 0.4), gupp = (d = 0) => 0.004 * (1 - ner(s - d)) ** 2 * kor;
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  const ihojd = (x, z) => backe(x + o) * djupet(z), bak_ = o > KRON - UPPF - 4.6 && o < KRON + NERF + 4.6;
  if (bak_ || MARK.bojd) { for (const g of MARK) { const P = g.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, bak_ ? ihojd(P.getX(i), g.position.z - P.getY(i)) : 0); P.needsUpdate = true; g.geometry.computeVertexNormals(); } MARK.bojd = bak_; }
  STN.scale.setScalar(1.18); STN.position.set(0.13 - HUSX * 1.18, SIDA * (1 - 1.18), 0); STN.visible = true; SOLEN.position.x = 1.32;
  { const k = slag(s) / 2, n = Math.floor(k), u = k - n, v = n + studs(u / 0.3); URET.min.rotation.z = -v * Math.PI / 6; URET.tim.rotation.z = -v * Math.PI / 72 - 0.9; }   // minutvisaren tar ett steg vartannat slag, timvisaren följer långsamt
  { const k = TUPP, x = k.x0 - o, h = ihojd(x, k.z), sk_ = Math.max(bump(70.02, 70.37, s, 0.17), bump(70.6, 70.97, s, 0.2)); k.m.visible = k.flik.visible = Math.abs(x) < 4; k.m.position.set(x, SIDA + h + 0.035 * sk_, k.z); k.m.rotation.z = 0.05 * gunga(s) + 0.1 * bump(70.55, 71.21, s, 0.2); k.flik.position.x = x; k.flik.position.y = SIDA + h + 0.0012; k.m.position.y += 0.012; }
  SAKER.forEach((k, i) => { const x = k.x0 - o, h = ihojd(x, k.z0); if (k.flik) k.flik.scale.setScalar(0.001); k.m.visible = false; k.m.position.x = x; const v = k.vajar * gunga(s, 2, i * 0.13), a = k.vaxt ? ihojd(x - k.w / 2, k.z0) : h, b = k.vaxt ? ihojd(x + k.w / 2, k.z0) : h, lut = Math.atan2(b - a, k.w);   // blommor och tuvor följer backens lutning
    k.m.rotation.z = v + lut; k.m.position.y = k.y + Math.max(h, (a + b) / 2) + (lut ? 0.004 : 0) + Math.abs(Math.sin(v)) * k.w / 2; if (k.flik) { k.flik.visible = k.m.visible; k.flik.position.x = x; k.flik.position.y = (k.flikY ??= k.flik.position.y) + h; } });
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = 99 + x - o * k * 0.33 - 0.003 * s); SOLEN.rotation.z = 0.05 * gunga(s);
  const pa = (G, a, b) => { const ya = ihojd(G.position.x + a, TZ), yb = ihojd(G.position.x + b, TZ), v = Math.atan2(yb - ya, b - a); G.rotation.z += v; G.position.y += ya - a * Math.sin(v) + 1.25 * Math.max(0, ihojd(G.position.x + (a + b) / 2, TZ) - (ya + yb) / 2); };   // båda hjulparen på rälsen i backen, på krönet bär det mellersta
  LOK.position.set(TX + 0.015 * Math.sin(s * 0.7) * kor, SIDA + 0.003 + gupp(), TZ); LOK.rotation.z = 0.004 * gunga(s, 1) * kor; pa(LOK, tx(286.9), tx(761.6));
  VAGN.position.set(LOK.position.x + VAGNX, SIDA + 0.003 + gupp(0.09), TZ - 0.002); VAGN.rotation.z = 0.005 * gunga(s - 0.09, 1) * kor; pa(VAGN, tx(286.9), tx(761.7)); LOK.updateMatrixWorld(true); VAGN.updateMatrixWorld(true);
  VAGN.position.x += LOK.localToWorld(v3(tx(114), ty(690), 0)).x - VAGN.localToWorld(v3(tx(922), ty(690), 0)).x;   // kroken sitter kvar i loket i backen
  for (const h of HJUL) h.m.rotation.z = -o / h.r;   // rullar lika långt som rälsen flyttas
  { const v = -o / HJUL[0].r; STANG.position.set((tx(HA[0]) + tx(HB[0])) / 2 + VEV * PX * Math.cos(v), ty(HA[1]) + VEV * PX * Math.sin(v), 0.022); }
  LOK.updateMatrixWorld(true); VAGN.updateMatrixWorld(true); ritaTitel(s); smatag(s);
  pelare.forEach((m, j) => { const u = (s + 3.6 - 1.05 * j) / 4.6; m.visible = u > 0.03 && u < 0.98; if (m.visible) { m.position.set(LOK.position.x + tx(751) + 0.05 * Math.sin(3 * u + j) + 0.13 * u, SIDA + 0.42 + 2.2 * u, TZ - 0.02 - 0.004 * j); m.scale.setScalar((0.4 + 0.6 * mjuk(u * 1.6)) * k01(u * 12) * (1 - mjuk((u - 0.85) / 0.13)) + 0.01); m.rotation.z = 0.5 * u * (j % 2 ? 1 : -1); } });
  { const topp = LOK.localToWorld(v3(tx(751), ty(200), 0)); PUFF.forEach((m, j) => { const a = PUFFAR.filter((_, i) => i % 4 === j).findLast(q => s >= q - 0.04 && s < q + 1.9), u = a == null ? -1 : (s - a + 0.04) / 1.94;   // upp ur skorstenen, växer och driver bakåt bakom loket
    const stl = u < 0 ? 0 : (0.45 + 0.75 * mjuk(u)) * k01(u * 10) * (1 - mjuk((u - 0.72) / 0.28)); m.visible = stl > 0.2; if (!m.visible) return;
    m.position.set(topp.x - 0.4 * u * u * kor, topp.y + 0.2 * (1 - (1 - u) ** 1.7), TZ - 0.014 - 0.004 * j); m.scale.setScalar(stl); m.rotation.z = 0.4 * u; }); }
  for (const { f: q, G: g } of skuggor) { q.position.set(g.position.x, SIDA + 0.0026 + ihojd(g.position.x, TZ), TZ + 0.02); q.rotation.set(-Math.PI / 2, 0, g.rotation.z, 'ZYX'); }
  { const u = mjuk((s - SLUT - 0.1) / 1.0); RINGEN.x = lerp(1.06, SCENM[0], u); RINGEN.y = SIDA + PERR + 0.22; }   // ringen glider från mitten mellan dem till musens ansikte
  await figuren(LAMM, s, t); await figuren(MUS, s, t);
  scen.updateMatrixWorld(true); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: klipp på radens början i körningen (tåget står kvar i bild), som 082 ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];
const VY = { hel: V(-0.06, 0.38, 2.1, { dy: 0.22 }), kor: V(0.0, 0.33, 1.75), hjul: V(0.3, 0.135, 0.62, { dy: 0.05 }), forare: V(0.33, 0.34, 1.05, { dy: 0.08 }),
  himmel: V(0, 2.12, 1.35, { dx: 0, dy: -0.05 }), start: V(0.5, 0.4, 1.85), vagn: V(-0.17, 0.35, 1.05, { dy: 0.08 }), bada: V(0.03, 0.36, 1.45), station: V(0.88, 0.36, 1.95), stationN: V(1.3, 0.33, 1.5), lammN: V(1.27, 0.31, 1.15, { dy: 0.06 }), musN: V(0.86, 0.32, 1.15, { dy: 0.06 }), dans: V(1.06, 0.32, 1.55), hela: V(0.42, 0.38, 2.15),
  backe: V(0.02, 0.47, 2.15), tupp: V(0.56, 0.6, 1.45), ner: V(0.12, 0.45, 2.15), solros: V(-0.253, 0.355, 1.7, { dx: 0, dy: 0.05 }), vidd: V(0.5, 0.5, 2.6, { dy: 0.3 }), tagen: V(0, GUL + 0.04, 2.15, { dx: 0, dy: 0 }) };
const SLUT = SANG - 1.5, RINGEN = v3(0, 0, SCENM[1]);
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /forare|hjul|vagn/.test(n) ? 0.004 : 0.002 });
const rad = (i, k, d = 0.25) => REFR[i][k] - d;
for (const [t, n, d] of [[0, 'himmel'], [3.9, 'start', 2.8], [12.38, 'hel', 1.8], [ORD.vinka[0] - 0.15, 'forare'], [ORD.hjulen - 0.3, 'hjul'], [rad(0, 0, 0.3), 'kor'], [rad(0, 1), 'hjul'], [SL(REFR[0][1], 2) - 0.2, 'forare', 1.2], [rad(0, 3), 'hel'],
  [30.37, 'station', 2.2], [35.04, 'stationN', 1.2], [37.35, 'lammN', 0.9], [38.76, 'station', 1.2], [41.04, 'dans', 1.8], [44.57, 'hela', 1.3],
  [49.72, 'forare'], [ORD.tva[1] - 0.95, 'vagn'], [ORD.vinka2[0] - 0.15, 'bada'], [54.4, 'hel', 1.4],
  [rad(1, 0), 'kor'], [rad(1, 1), 'vagn'], [rad(1, 2), 'forare'], [rad(1, 3), 'hel'],
  [66.37, 'backe', 1.4], [69.2, 'tupp', 1.2], [71.17, 'ner'], [73.31, 'vidd', 1.6], [76.05, 'solros', 1.2],
  [rad(2, 0), 'hel'], [rad(2, 1), 'hjul'], [SL(REFR[2][1], 2) - 0.2, 'bada', 1.2], [rad(2, 3), 'hel'],
  [87.64, 'hela', 1.5], [90.88, 'station', 1.2], [92.6, 'lammN', 1.0], [94.6, 'musN', 1.0], [97.4, 'dans', 1.0], [TAGEN[0], 'tagen'], [TAGEN[1], 'dans']]) d ? KAM.glid(t + FORE, d, n) : KAM.vy(t + FORE, n);
KAM.irisVid(SLUT + FORE, RINGEN, 400, { iris: [0, 1.1, 1.45, 2.2], len: true });
for (const v of KAM.VYER) if (SKARV.some(a => Math.abs(v.t - a - FORE) < 1e-6)) Object.assign(v, { in: 'iris', len: true, mitt: [960, 560] });
const PLANEN = KAM.plan(DURATION), PLAN = { ...PLANEN, rita: (t, b) => { VARV = 0; return PLANEN.rita(t, () => { VARV++; return b(); }); } };
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/083-taget-gar/sang.m4a', vol: 2.35 },
  ...[...TAVLA.MUS.hopp.map((h, i) => [`hopp-mjuk/hopp-mjuk-${i % 3 + 1}`, h[0], 0.25]), ...TAVLA.LAMM.hopp.slice(0, 3).map((h, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, h[0], 0.2]), ['hopp-mjuk/hopp-mjuk-2', 48.68, 0.25], ['jippi/jippi-4', 71.4, 0.3]].map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });   // 1,4 dB starkare inspelad än 082 (2,5)
