// 087 Flygplanet: Kritans musik (format/kritans-musik.md), sorten "vi åker", i luften. Omgjord 2026-12-15 efter Sannas feedback ("I dont like the
// background and scenes … more 3d movement, more zoom and crops, more motion from bird", "fly in a loop and having a parachute or plane catching dog,
// drawing something in the air with plane smoke"). Planet håller sig kring origo, världen (storyboard/varlden.js) rullar under det och kameran åker runt.
// Händelserna: röken ritar ett hjärta (mellanspel 1), fågeln flyger genom det, lågt över sjön, tittut i molnet, looping med rökring, hunden i
// fallskärm medan fågeln flyger planet, fångsten på slaget, genom regnbågen, landningen hemma.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, kortmotor, figurKort, renaOgon, DAGSLJUS, djupskarpa, kamera, starta, VB, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG, REFR, narmast } from '../../storyboard/takt.mjs';
import { VARV as RUNT, R, punkt, himmel, jorden, saker, kullar, moln, molnhav, molnbank, rok, fallskarm, regnbage } from '../../storyboard/varlden.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';

const SC = scenen(), { scen, cam, SNABB } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9, G2 = Math.PI / 180;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f));
const tabell = (T, s) => { const i = T.findLastIndex(a => a[0] <= s); if (i < 0) return T[0][1]; const [a, f] = T[i], [b, g] = T[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
const summa = (f, steg = 1 / 60) => { const A = [0]; for (let i = 1; i <= (SANG + 2) / steg; i++) A.push(A[i - 1] + f((i - 0.5) * steg) * steg); return s => { const i = Math.max(0, Math.min(A.length - 2, s / steg)), j = Math.floor(i); return lerp(A[j], A[j + 1], i - j); }; };

// ---- farten och höjden: står på ängen, rullar på "rulla", lyfter på "lyfter", lågt över sjön, upp i molnet, hjulen i gräset på "landar" ----
const FART = [[13.9, 0], [16.7, 1.0], [56, 1.0], [88.4, 1.0], [91.9, 0.6], [93.2, 0]], flugit = summa(s => tabell(FART, s)), HEM = flugit(SANG);
const vag = s => s < 73 ? flugit(s) : flugit(s) - HEM;   // hemma igen på samma äng: bytet sker ovanför molnen
const varv = summa(s => tabell([[11.7, 0], [13.2, 1.3], [13.9, 2.6], [93.0, 2.6], [95.6, 0]], s));
const PY = SIDA + 0.3, ALT0 = 0.305;
const ALT = s => tabell([[16.95, ALT0], [20.4, 1.05], [28.4, 1.25], [33, 1.3], [42.6, 1.2], [45.4, 0.72], [49.6, 0.78], [53.6, 1.5], [60, 2.2], [89.6, 1.9], [ORD.landar, ALT0]], s);
const UT = 56.4, IN = 90.0, OVAN = s => s >= UT && s < IN;   // ovanför molnen: bytet görs medan molnbanken täcker hela bilden

// ---- ljuset, himlarna och världarna ----
scen.add(new THREE.HemisphereLight('#FFFFFF', '#BFD3E6', 2.0)); { const l = new THREE.DirectionalLight('#FFF9F0', 1.9); l.position.set(-2.4, 4.2, 3.4); scen.add(l); }
const HIMMEL = himmel(scen, [[0, '#1583D8'], [0.36, '#2BA3EA'], [0.52, '#6CCBF7'], [0.6, '#A5E2FB'], [1, '#A5E2FB']]);
const HIMMEL2 = himmel(scen, [[0, '#2C93E4'], [0.34, '#55B8F2'], [0.44, '#86CFF8'], [0.5, '#B5E0FA'], [0.56, '#DDE9FA'], [0.62, '#F4E6F2'], [1, '#F4E6F2']]);
const { KSKUGGA } = kortmotor(scen, null, { kskugga: ['30,70,30', 0.34, 0.2], mjuk: true });
const JORD = jorden(scen, SNABB); kullar(JORD); const HAV = molnhav(scen);

// ---- sakerna på jorden: [bild, höjd, X, Z, o] ----
async function koBild() {
  const rig = await fetch(`${RQ}ko-fyra/ko-rigg.json`).then(r => r.json());
  const lager = await Promise.all(rig.lager.map(d => bild(`${RQ}ko-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)));
  const c = duk(rig.storlek, rig.storlek), q = c.getContext('2d'); for (const i of lager) q.drawImage(i, 0, 0);
  q.fillStyle = rig.kind_farg; q.globalAlpha = 0.55; for (const [x, y, r] of rig.kinder) { q.beginPath(); q.ellipse(x, y, r, r * 0.7, 0, 0, 7); q.fill(); } q.globalAlpha = 1;
  for (const [x, y, r] of rig.oga) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); q.fill(); }
  const [x, y, w] = rig.mun; q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round';
  q.beginPath(); q.moveTo(x - w / 2, y); q.quadraticCurveTo(x, y + w * 0.35, x + w / 2, y); q.stroke();
  return tex(trim(c));
}
const BH = RQ + 'byhus/cut/', BG = RQ + 'blomgrupper/cut/', NY = RQ + 'himlen-saker/cut/';
const [[T1, T2, T3, EK, LADA, HONA, HOSTACK, HALM, HONSHUS, STAKET, KYRKA, H1, H2, H3, H4, H5, H6, B1, B2, B3, B4, TUVA, TUVA2, BAT, BALLONG, ANKOR, SOLB], KO] = await Promise.all([Promise.all([P + 'trad-var-1.png', P + 'trad-var-2.png', P + 'trad-var-3.png', P + 'ek-gron.png', RQ + 'ladugard/cut/ladugard.png', RQ + 'hona-brun/cut/hona-brun.png', P + 'hostack.png', P + 'halmbal.png', P + 'honshus.png', P + 'staket.png',
  BH + 'kyrka.png', BH + 'byhus-1-gul.png', BH + 'byhus-3-bla.png', BH + 'byhus-1-rod.png', BH + 'byhus-3-rosa.png', BH + 'byhus-1-bla.png', BH + 'byhus-3-gul.png', BG + 'flack-rosa.png', BG + 'flack-blandad.png', BG + 'flack-bla.png', BG + 'lag-gul.png', RQ + 'grastuvor/cut/tuva-bred.png', RQ + 'grastuvor/cut/tuva-hog.png',
  NY + 'segelbat.png', NY + 'luftballong.png', NY + 'ankor.png', P + 'sol-bok.png'].map(lad)), koBild()]);
const TR = [T1, T2, T3, EK], skog = (L, h = 0.62) => L.map(([X, Z, q = 1], i) => [TR[(i * 3 + Math.round(X) + 88) % 4], h * q, X, Z]);
// få saker och mycket tomt gräs (Sanna 2026-12-15: "i worry the images are too cluttered … a bit more one color or simple")
const LISTA = [
  // ängen hemma
  [LADA, 0.95, 2.5, -2.3], [KO, 0.4, -0.1, -1.5, { gunga: 0.02, till: 101.2 }], ...skog([[-2.6, -2.0, 1.25], [-4.4, -2.6, 1.25], [4.5, -2.6, 1.2]]), [B4, 0.13, -1.6, 0.85], [B4, 0.13, 1.5, 0.9], [B4, 0.13, 3.9, 0.85], [B4, 0.13, -4.0, 0.9],
  // byn: kyrkan och fyra hus
  [KYRKA, 0.98, 9.0, -2.2], [H1, 0.52, 6.6, -1.7], [H2, 0.52, 7.7, -2.2], [H5, 0.52, 10.4, -1.8], [H1, 0.5, 11.9, -2.1], ...skog([[5.6, -2.5], [9.8, -2.9, 1.1], [13.0, -2.4]]),
  // åkrarna
  [LADA, 0.62, 19.4, -2.6], [KO, 0.32, 16.2, -1.7, { gunga: 0.02 }], [KO, 0.3, 22.4, -1.6, { gunga: 0.02 }], ...skog([[14.8, -2.7], [18.0, -2.9], [23.8, -2.6]]),
  // sjön
  [BAT, 0.66, 28.7, -1.5, { vatten: 1, gunga: 0.05, fart: 0.03 }], [ANKOR, 0.24, 30.1, 0.5, { vatten: 1, gunga: 0.04, fart: 0.04 }], [T2, 0.5, 33.6, -2.7],
  ...skog([[38.6, -2.6], [40.0, -2.0], [41.6, -2.7]], 0.68),
];
const RITA_SAKER = saker(JORD, KSKUGGA, LISTA);

// ---- det som svävar: små moln och två luftballonger på olika djup. Inget moln och ingen sol i introt (Sanna: "remove sun and clouds") ----
const SVAV = [[1, 1.2, -2.6, 1.3, -3.6, 0.5], [4, 1.5, 6.2, 1.8, -5.0, 0.42], [7, 0.55, 3.6, -0.5, 1.15, 1.7]].map(([n, st, x, y, z, k]) => { const o = moln(n, st * 0.55); scen.add(o); return { o, x, y: PY + y, z, k }; });
const svavkort = (map, h) => { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h), m = new THREE.Mesh(g, urklipp(map)); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.16 }); m.customDepthMaterial = djup(map); scen.add(m); return m; };
// ballongen får orange ränder längs våderna (Sanna 1:22: "orange strips pattern"): det gula tonas om till orange i varannan våd, kritkornet kvar
const RANDIG = (() => { const i = BALLONG.image, W = i.width, H = i.height, c = duk(W, H), q = c.getContext('2d'); q.drawImage(i, 0, 0); const d = q.getImageData(0, 0, W, H), D = d.data, gul = j => D[j] > 190 && D[j + 1] > 140 && D[j + 2] < 130 && D[j + 1] < D[j];
  for (let y = 0; y < 0.7 * H; y++) { let a = W, b = -1; for (let x = 0; x < W; x++) if (gul((y * W + x) * 4)) { a = Math.min(a, x); b = x; } if (b - a < 8) continue; const cx = (a + b) / 2, hw = (b - a) / 2 + 6;
    for (let x = a; x <= b; x++) { const j = (y * W + x) * 4; if (!gul(j)) continue; const th = Math.asin(Math.max(-1, Math.min(1, (x - cx) / hw))); if (Math.floor((th + Math.PI / 2) / (Math.PI / 7)) % 2) { D[j] *= 0.98; D[j + 1] *= 0.64; D[j + 2] *= 0.72; } } }
  q.putImageData(d, 0, 0); return tex(c); })();
const BALL = [[31.2, 0.75, -2.9, 1.0], [55.4, 0.8, -2.8, 1.0], [84.4, 0.7, -3.2, 1.05]].map(([s, y, z, h]) => { const m = svavkort(RANDIG, h); m.name = 'ballongen'; return { m, s, y: PY + y, z }; });
// solen ovanför molnen: samma sol som i bondgårdsböckerna (sol-bok.png, Sanna 1:01), går upp bakom molnhavet på "ut igen" och växer lite på "ler".
// Ansiktet som 062 (Sanna 2026-12-16 1:02: "face on sun"): ritat i den gamla solens mått och skalat 1,37 till skivan i (512, 512)
// Blinkar och ler stort på "ler" (Sanna 2026-12-16 1:01: "sun blinks and smiles, dance a bit"): tre ansikten, ett kort syns åt gången
const SOLF = ogon => { const i = SOLB.image, c = duk(i.width, i.height), x = c.getContext('2d'), cx = 433, cy = 434; x.drawImage(i, 0, 0); x.translate(i.width / 2, i.height / 2); x.scale(1.37, 1.37); x.translate(-cx, -cy);
  x.fillStyle = 'rgba(244,120,110,0.45)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50, 42, 28, 0, 0, 7); x.fill(); }
  x.fillStyle = x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.lineCap = 'round';
  if (ogon === 'oppna') { for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 78, cy - 30, 24, 32, 0, 0, 7); x.fill(); } x.fillStyle = '#FFF'; for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 78 + 8, cy - 42, 9, 0, 7); x.fill(); } }
  else for (const s of [-1, 1]) { x.beginPath(); ogon === 'blink' ? x.arc(cx + s * 78, cy - 40, 26, 0.15 * Math.PI, 0.85 * Math.PI) : x.arc(cx + s * 78, cy - 22, 26, 1.15 * Math.PI, 1.85 * Math.PI); x.stroke(); }   // blink: stängda nedåt, glad: bågar uppåt
  x.beginPath(); if (ogon === 'glad') { x.arc(cx, cy + 14, 72, 0.1 * Math.PI, 0.9 * Math.PI); x.closePath(); x.fill(); x.fillStyle = '#E8656A'; x.beginPath(); x.ellipse(cx, cy + 70, 30, 14, 0, 0, 7); x.fill(); }   // stort leende, öppen mun
  else { x.arc(cx, cy + 22, 62, 0.22 * Math.PI, 0.78 * Math.PI); x.stroke(); } return tex(c); };
const SOL = new THREE.Group(); scen.add(SOL); SOL.name = 'solen'; const SOLA = ['oppna', 'blink', 'glad'].map(o => { const m = svavkort(SOLF(o), 2.55); SOL.add(m); return m; });
const SOLBLINK = [61.25, 63.75], solAnsikte = s => SOLBLINK.some(t => s > t && s < t + 0.16) ? 1 : s > ORD.ler - 0.05 && s < ORD.ler + 1.2 ? 2 : 0;
const BAGE = [ORD.refr3.hopp].map(s => ({ G: regnbage(scen), s }));   // planet flyger genom den på "hopp"
const BANK = molnbank(scen);

// ---- planet: Sannas egen bild (flygplan-oppet) som en tjock leksak: kroppen i lager med hunden mellan dem, vingen för sig så att den sticker ut mot oss (verktyg/dela_flygplan.py) ----
const PLAN = new THREE.Group(); PLAN.name = 'planet'; scen.add(PLAN);
const PW = 2272, PH = 1817, PS = 1.25 / 2088, pxX = x => (x - PW / 2) * PS, pxY = y => (PH / 2 - y) * PS, TJOCK = 0.05;   // tunt: planet är ett platt klistermärke (Sanna 2026-12-16: "can we do no 3d effect for plane")
const del = (map, x0, y0, z, farg = '#ffffff', lys = 0.26) => { const g = new THREE.PlaneGeometry(PW * PS, PH * PS); g.translate(-pxX(x0), -pxY(y0), 0); const m = new THREE.Mesh(g, urklipp(map)); Object.assign(m.material, { color: new THREE.Color(farg), emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: lys, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.position.set(pxX(x0), pxY(y0), z); PLAN.add(m); return m; };
const KANT = 16, LIN = '#8D9298';
const ritaDel = rita => { const c = duk(PW, PH), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round'; for (const steg of ['kant', 'fyll']) rita(q, steg); return tex(c); };
const blad = (q, y0, y1, w) => { q.beginPath(); q.ellipse(2045, (y0 + y1) / 2, w, Math.abs(y1 - y0) / 2, 0, 0, 7); };
const PROPK = ritaDel((q, steg) => { for (const [y0, y1] of [[560, 935], [915, 1290]]) {
  blad(q, y0, y1, 42); if (steg === 'kant') { q.strokeStyle = '#FFFDF6'; q.lineWidth = 2 * KANT + 10; q.stroke(); q.fillStyle = '#FFFDF6'; q.fill(); }
  else { q.fillStyle = '#BEC2C7'; q.fill(); q.strokeStyle = LIN; q.lineWidth = 9; q.stroke();
    q.fillStyle = 'rgba(255,255,255,0.35)'; blad(q, y0 + 40, y1 - 40, 12); q.fill(); } } });
const HJUL = [[1530, 1190, 1345, 84]];   // [x, benets topp (inne i kroppen), hjulets mitt, radie]: bara huvudhjulet framför vingen (Sanna 2026-12-15: "only keep 1 wheel")
const HJULK = ritaDel((q, steg) => { for (const [x, y0, y1, r] of HJUL) {
  if (steg === 'kant') { q.strokeStyle = q.fillStyle = '#FFFDF6'; q.lineWidth = 22 + 2 * KANT; q.beginPath(); q.moveTo(x, y0); q.lineTo(x, y1); q.stroke();
    q.beginPath(); q.arc(x, y1, r + KANT, 0, 7); q.fill(); continue; }
  q.strokeStyle = '#2B2523'; q.lineWidth = 22; q.beginPath(); q.moveTo(x, y0); q.lineTo(x, y1); q.stroke();
  q.fillStyle = '#2B2523'; q.beginPath(); q.arc(x, y1, r, 0, 7); q.fill();
  q.fillStyle = '#B9BEC4'; q.beginPath(); q.arc(x, y1, r * 0.42, 0, 7); q.fill(); } });
const NAVK = ritaDel((q, steg) => { q.beginPath(); q.ellipse(2050, 925, 62, 68, 0, 0, 7);   // navet framför bladen, trycks inte ihop när de snurrar
  if (steg === 'kant') { q.fillStyle = '#FFFDF6'; q.lineWidth = 2 * KANT; q.strokeStyle = '#FFFDF6'; q.stroke(); return; }
  q.fillStyle = '#A9AEB4'; q.fill(); q.strokeStyle = LIN; q.lineWidth = 9; q.stroke();
  q.fillStyle = 'rgba(255,255,255,0.5)'; q.beginPath(); q.ellipse(2040, 900, 24, 13, -0.3, 0, 7); q.fill(); });
const PO = RQ + 'flygplan-oppet/cut/flygplan-oppet', [KROPPT, VINGT] = await Promise.all([PO + '-kropp.png', PO + '-vinge.png'].map(async f => tex(await bild(f))));
const KARNA = (() => { const c = duk(PW, PH), q = c.getContext('2d'); q.drawImage(KROPPT.image, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#D93A22'; q.fillRect(0, 0, PW, PH); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#EFE3CC'; q.fillRect(1866, 0, PW, PH); q.globalCompositeOperation = 'destination-out'; q.fillRect(1985, 0, PW, PH); return tex(c); })();
del(KARNA, PW / 2, PH / 2, -TJOCK, '#ffffff', 0.12);   // baksidan i en mörkare ton, syns bara i sittbrunnen bakom hunden
del(KROPPT, PW / 2, PH / 2, 0);
del(VINGT, 1260, 1010, 0.012);   // vingen platt framför kroppen
const HJULM = del(HJULK, PW / 2, PH / 2, -0.02);   // fälls upp in bakom kroppen efter lyftet och ner igen före landningen (Sanna 0:21: "the little wheel should lift and tuck in")
const infallt = s => mjuk((s - 17.9) / 1.0) * (1 - mjuk((s - 89.4) / 1.0));
const PROP = [-1, 1].map(i => del(PROPK, 2045, 925, -TJOCK / 2 + 0.006 * i)), NAV = [-0.02, 0, 0.02, 0.04].map(z => del(NAVK, 2045, 925, -TJOCK / 2 + z));

// ---- planets väg: [x, y, z, rz, rx, ry] ----
const lutn = s => max(({ o }) => bump(o.upp - 0.3, o.upp + 0.75, s, 0.3)) - max(({ o }) => bump(o.ner - 0.3, o.ner + 0.75, s, 0.3));
const REFRANGER = [0, 1, 2].map(i => ({ i, o: ORD['refr' + (i + 1)] })), max = f => Math.max(0, ...REFRANGER.map(f)), rad = (i, k) => REFR[i][k];
const HJ = [29.25, 33.05], HJM = v3(0, PY + 1.62, -3.4);   // hjärtat ritas i himlen bakom, sett i en egen bild
const hjarta = u => { const a = Math.PI - 2 * Math.PI * u, q = 2.15 / 30; return v3(16 * Math.sin(a) ** 3 * q, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * q, 0).add(HJM); };
// banan: in från vänster, runt hjärtat moturs från spetsen, ut till höger. Lika fart hela vägen
const BANA = (() => { const spets = hjarta(0), L = []; for (let i = 0; i <= 30; i++) { const k = i / 30; L.push(v3(lerp(-3.1, spets.x, k), spets.y + 0.35 * (1 - k) ** 2, HJM.z)); } for (let i = 1; i <= 240; i++) L.push(hjarta(i / 240)); for (let i = 1; i <= 30; i++) { const k = i / 30; L.push(v3(lerp(spets.x, 4.4, k), spets.y - 0.25 * Math.sin(Math.PI * k) + 0.5 * k * k, HJM.z)); }
  const D = [0]; for (let i = 1; i < L.length; i++) D.push(D[i - 1] + L[i].distanceTo(L[i - 1])); const T = D.at(-1), av = d => { const i = Math.max(0, Math.min(L.length - 2, D.findLastIndex(x => x <= d))); return L[i].clone().lerp(L[i + 1], k01((d - D[i]) / (D[i + 1] - D[i]))); };
  const V = []; let f = 0; for (let i = 0; i <= 400; i++) { const d = i / 400 * T, p = av(Math.max(0, d - 0.28)), q = av(Math.min(T, d + 0.28)); let a = Math.atan2(q.y - p.y, q.x - p.x); while (a - f > Math.PI) a -= 2 * Math.PI; while (a - f < -Math.PI) a += 2 * Math.PI; V.push(f = a); }
  return { T, D0: D[30], D1: D[270], av, vinkel: d => { const x = k01(d / T) * 400, i = Math.min(399, Math.floor(x)); return lerp(V[i], V[i + 1], x - i); } }; })();
const LOOP = [65.75, 69.11], LR = 0.98;   // loopingen: toppen på slaget 67,43
const FALL = 67.43, SKARM = 68.01, FANGST = narmast(75.2);
const plan = s => {
  if (s > HJ[0] && s < HJ[1]) { const d = (s - HJ[0]) / (HJ[1] - HJ[0]) * BANA.T, p = BANA.av(d); return [p.x, p.y, p.z, BANA.vinkel(d), 0.12 * Math.sin(3 * s), 0]; }
  const luft = mjuk((s - 17) / 3) * (1 - mjuk((s - 90.6) / 1.3)), lut = lutn(s), h = (ALT(s + 0.2) - ALT(s - 0.2)) / 0.4, gupp = Math.max(0, ...ORD.fort.map(a => bump(a - 0.05, a + 0.3, s, 0.12))) + 0.6 * bump(ORD.landar, ORD.landar + 0.45, s, 0.15), hp = hopp(s);
  let x = (0.06 * Math.sin(0.45 * s) + 0.025 * Math.sin(0.8 * s + 1)) * luft, y = PY + (0.015 * gunga(s, 4, 0.1) + 0.012 * Math.sin(0.7 * s) + 0.02 * hp) * luft + 0.01 * gupp, z = 0.06 * Math.sin(0.4 * s) * luft;   // lugnare (Sanna 2026-12-16: "a bit calmer motion overall")
  let rz = (0.015 * gunga(s, 4) + 0.16 * lut + 0.22 * h * (s < 60 || s > 88 ? 1 : 0)) * luft + 0.16 * bump(16.95, 20.2, s, 1.0), rx = (0.1 * Math.sin(0.7 * s) - 0.5 * lut) * luft, ry = (0.16 * Math.sin(0.43 * s + 0.6)) * luft;
  const a = 2 * Math.PI * mjuk((s - LOOP[0]) / (LOOP[1] - LOOP[0])); if (s > LOOP[0] - 0.4 && s < LOOP[1] + 0.4) { const k = bump(LOOP[0] - 0.4, LOOP[1] + 0.4, s, 0.4); x = lerp(x, 0, k) + LR * Math.sin(a); y = lerp(y, PY, k) + LR * (1 - Math.cos(a)); rz = lerp(rz, 0, k) + a; rx *= 1 - k; ry *= 1 - k; z *= 1 - k; }
  if (s > 71.9 && s < FANGST + 0.6) { const k = 1 - (1 - k01((s - 73.75) / (FANGST - 73.75))) ** 2; x = lerp(-4.2, 0.02, k); z = 0; y = PY - 0.22 * (1 - k) - 0.09 * bump(FANGST - 0.03, FANGST + 0.5, s, 0.14); rz = 0.16 * (1 - k) * (1 - k) + 0.02 * k; rx = 0; ry = 0; }
  return [x, y, z, rz, rx, ry];
};
// planet är platt: ingen lutning in i bilden, bara rullning i bildens plan, och kortet vänds alltid rakt mot kameran (Sanna 2026-12-16)
let KAMKLAR = false, IKAM = false;
const vand = (x, y, z, s) => { if (!KAMKLAR || IKAM) return [0, 0]; IKAM = true; const c = kamLage(s)[1]; IKAM = false; const dx = c.x - x, dy = c.y - y, dz = c.z - z; return [Math.atan2(dx, dz), -Math.atan2(dy, Math.hypot(dx, dz))]; };
const EUL = new THREE.Euler(), LAGE = s => { const [x, y, z, rz] = plan(s), [ry, rx] = vand(x, y, z, s); return { p: v3(x, y, z), q: new THREE.Quaternion().setFromEuler(EUL.set(rx, ry, rz, 'YXZ')) }; };
const iPlan = (s, l) => { const { p, q } = LAGE(s); return l.clone().applyQuaternion(q).add(p); };

// ---- röken: ett rosa hjärta och en rosa ring, samma rosa hela filmen ----
const STJART = v3(pxX(250), pxY(1010), -TJOCK / 2), spar = (a, b, n, dz = -0.12) => Array.from({ length: n }, (_, i) => { const s = lerp(a, b, i / (n - 1)); return [iPlan(s, STJART).add(v3(0, 0, dz)), s]; });
const ds = d => HJ[0] + d / BANA.T * (HJ[1] - HJ[0]);
const HJARTA = rok(scen, { prickar: Array.from({ length: 380 }, (_, i) => { const d = lerp(BANA.D0, BANA.D1, i / 379); return [BANA.av(d).add(v3(0, 0, -0.5)), ds(d) + 0.1]; }), farg: '#FF86B5', skugga: '#F2609A', slut: 38.2, r: 0.088 });

// ---- hunden ----
VB.h = 1500;
const HUND = await (async () => { const L = await v2rigg('hunden-hugo'), G = L.figur(512, L.FOTTER, 1, $('figurer')); G.querySelector('.drag').insertAdjacentHTML('beforebegin', '<image class="glasogon" href="/assets/karaktarer/hunden-hugo/klader/hugo-glasogon-lager.png" width="1024" height="1024"/>');
  const FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp: 150, hojd: 0.36, blink: 23, kontakt: false }); L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); FIG.m.name = 'hunden'; return { L, G, FIG, m: FIG.m, BL: FIG.BL }; })();
const SITS = v3(pxX(1300), pxY(798) - 0.085, -TJOCK / 2), STAR = v3(-1.02, PY - ALT0 - 0.07, -0.2), KLIV = [ORD.kliv - 0.1, ORD.kliv + 1.15], kliv = s => k01((s - KLIV[0]) / (KLIV[1] - KLIV[0]));
const MITT = 0.18, SKARMEN = fallskarm(scen), LINA = 1.0;
const sving = s => 0.2 * mjuk((s - SKARM) / 1.2) * (1 - mjuk((s - FANGST + 1.1) / 1.0)) * Math.sin(Math.PI * (slag(s) - slag(SKARM)) / 2);
// fallet: ur sätet i loopingens topp, rätas upp, skärmen öppnas på slaget, svävar ner i gungningen och landar i sätet när planet kommer under
let FP; const fallpunkt = () => FP ??= (() => { const { p, q } = LAGE(FALL); return SITS.clone().add(v3(0, MITT, 0)).applyQuaternion(q).add(p); })();
function hunden(s) {   // { p: fötterna, q, sits }
  if (s < KLIV[1]) { const u = kliv(s), b = iPlan(s, SITS); return { p: v3(lerp(STAR.x, b.x, mjuk(u)), lerp(STAR.y, b.y, u) + 0.26 * Math.sin(Math.PI * u), lerp(STAR.z, b.z, u)), q: new THREE.Quaternion(), sits: u > 0.9 }; }
  if (s < FALL || s >= FANGST) { const { p, q } = LAGE(s); return { p: SITS.clone().applyQuaternion(q).add(p), q, sits: true }; }   // sitter alltid i planet, inget skutt ur sätet (Sanna 0:29: "avoid dog jumping and showing gap")
  const u = s - FALL, o = SKARM - FALL, n = k01((s - SKARM) / (FANGST - SKARM)), slut = iPlan(FANGST, SITS.clone().add(v3(0, MITT, 0)));
  const yo = fallpunkt().y - 0.5 * o * o * 1.5, y = u < o ? fallpunkt().y - 0.75 * u * u : lerp(yo + 0.1 * Math.sin(Math.PI * k01((s - SKARM) / 0.7)), slut.y, lerp(n, mjuk(n), 0.5));
  const th = sving(s), x = lerp(fallpunkt().x, slut.x, mjuk(n)) + LINA * Math.sin(th), z = lerp(fallpunkt().z, 0.42, mjuk(u / 0.5)) + (slut.z - 0.42) * mjuk((s - FANGST + 1.15) / 0.9);
  const rz = Math.PI * (1 - mjuk(u / 0.75)) + th, q = new THREE.Quaternion().setFromAxisAngle(v3(0, 0, 1), rz);
  return { p: v3(x, y + LINA * (1 - Math.cos(th)), z).add(v3(0, -MITT, 0).applyQuaternion(q)), q, th, sits: false };
}

// ---- fågeln: kropp, öga och två vingar. Rör sig i hela rummet: runt planet, nära kameran, sitter på stjärten, flyger planet ----
// två små orange ben med tre tår under magen, ritade före kanten så att de får samma vita kant (Sanna 2026-12-16 0:09: "add legs to bird")
const fagelBen = img => { const c = duk(1024, 1024), q = c.getContext('2d'); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#E07A1F';
  for (const x of [575, 650]) { q.lineWidth = 15; q.beginPath(); q.moveTo(x, 800); q.lineTo(x - 4, 905); q.stroke(); q.lineWidth = 11; for (const d of [-26, 0, 26]) { q.beginPath(); q.moveTo(x - 4, 905); q.lineTo(x - 4 + d + 12, 928); q.stroke(); } }
  q.drawImage(img, 0, 0); return c; };
const FAGEL = await (async () => { const D = RQ + 'fagel-gul/delar/', [kb, vb] = await Promise.all([bild(D + 'fagel-kropp.png'), bild(D + 'fagel-vinge.png')]), S = 0.29, G = new THREE.Group(), B = new THREE.Group(); G.name = 'fageln'; G.add(B); scen.add(G);   // lite mindre (Sanna 1:37: "bird can be a bit smaller"), var 0,34
  const yta = (map, px, py, z, farg = '#ffffff') => { const g = new THREE.PlaneGeometry(S, S); g.translate((512 - px) / 1024 * S, (py - 512) / 1024 * S, 0); const m = new THREE.Mesh(g, urklipp(map)); Object.assign(m.material, { color: new THREE.Color(farg), emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.12 }); m.customDepthMaterial = djup(map); m.position.set((px - 512) / 1024 * S, (512 - py) / 1024 * S, z); B.add(m); return m; };
  // vit klistermärkeskant som de andra urklippen (Sanna 2026-12-16: "white rim bird"); bakre vingens ton bakas in så att kanten blir vit
  const kantad = (img, ton) => { const c = duk(1024, 1024), q = c.getContext('2d'), R = 13; for (let a = 0; a < 24; a++) q.drawImage(img, R * Math.cos(a * Math.PI / 12), R * Math.sin(a * Math.PI / 12));
    q.globalCompositeOperation = 'source-in'; q.fillStyle = '#FFFDF6'; q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'source-over';
    const t = duk(1024, 1024), w = t.getContext('2d'); w.drawImage(img, 0, 0); if (ton) { w.globalCompositeOperation = 'multiply'; w.fillStyle = ton; w.fillRect(0, 0, 1024, 1024); w.globalCompositeOperation = 'destination-in'; w.drawImage(img, 0, 0); }
    q.drawImage(t, 0, 0); return tex(c); };
  const BAK = yta(kantad(vb, '#E8A04A'), 560, 470, -0.02), VINGE = yta(kantad(vb), 528, 512, 0.012); yta(kantad(fagelBen(kb)), 512, 512, 0);
  const e = duk(1024, 1024), q = e.getContext('2d'); q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(717, 370, 23, 27, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(709, 359, 8, 0, 7); q.fill();
  return { G, B, VINGE, BAK, OGA: yta(tex(e), 717, 370, 0.004) }; })();
const blinka = s => { const t = (s + 0.7) % 2.7; return t < 0.14 ? Math.max(0.08, Math.abs(1 - t / 0.07)) : 1; };
const runt = (s, t0, T, rx = 0.95, rz = 0.75) => { const a = 2 * Math.PI * (s - t0) / T; return v3(rx * Math.cos(a) - 0.05, PY + 0.2 - 0.46 * Math.sin(a) + 0.05 * Math.sin(2.3 * s), rz * Math.sin(a)); };   // fram under planet, bak över hunden
const lugnt = s => v3(-0.62 + 0.07 * Math.sin(0.45 * s), PY + 0.4 + 0.035 * Math.sin(0.8 * s), 0.14 + 0.05 * Math.sin(0.35 * s));   // refräng 2 och 3: glider lugnt bredvid (Sanna 2026-12-16 0:45, 1:21: "less flying around with bird, more calm")
const bredvid = s => v3(-0.52 + 0.1 * Math.sin(0.9 * s), PY + 0.54 + 0.07 * Math.sin(1.7 * s), 0.12 + 0.12 * Math.sin(0.7 * s));
const STJARTF = v3(pxX(300), pxY(440) + 0.105, -TJOCK / 2 + 0.02), FSITS = v3(pxX(1270), pxY(798) + 0.11, -TJOCK / 2), skuttar = s => 0.02 * Math.abs(Math.sin(Math.PI * slag(s)));   // lugnare (Sanna 2026-12-16: "a bit calmer motion")
const paStjarten = s => iPlan(s, STJARTF).add(v3(-0.2 * bump(9.25, 10.8, s, 0.55), skuttar(s) + 0.3 * bump(9.25, 10.8, s, 0.55), 0));   // flyger upp när hunden skuttar förbi
// [från, tid att glida dit, läge(s), sitter]
const FVAG = [[0, 0, s => { const u = k01((s - 0.7) / 3.4); return v3(lerp(-1.5, 0.75, u), TY + 0.31 + 0.025 * Math.sin(9 * u), lerp(-0.6, 0.12, u)); }],
  [4.0, 2.3, paStjarten, 1], [14.5, 0.8, s => v3(-0.4 + 0.5 * (s - 14.5), PY + 0.75 + 0.75 * (s - 14.5), -0.2)],
  [31.3, 0, s => { const u = mjuk(k01((s - 31.3) / 1.75)); return v3(lerp(3.3, 0.1, u), HJM.y + 0.15 + 0.75 * (1 - u) ** 2 + 0.03 * Math.sin(3 * s), lerp(-3.6, -5.2, u)); }],   // flyger in från höger genom hjärtat (Sanna 0:33: "better appear transition for bird")
  [33.05, 0, s => { const u = k01((s - 33.05) / 1.5); return v3(lerp(0.1, -0.02, u) + 0.14 * Math.sin(5 * u) * (1 - u), lerp(HJM.y + 0.15, PY + 0.95, mjuk(u)) + 0.03 * Math.sin(3 * s), lerp(-5.2, 1.3, u ** 0.8)); }],
  [35.1, 1.45, bredvid], [38.1, 0.4, s => v3(-0.42 + 0.14 * Math.sin(2.6 * s), PY + 0.62 + 0.15 * Math.sin(2 * Math.PI * (s - 38.1) / 0.86), 0.25)], [40.0, 0.9, s => v3(0.62 + 0.12 * Math.sin(1.3 * s), PY + 0.5 + 0.07 * Math.sin(2.1 * s), 0.18)],
  [42.9, 1.6, lugnt], [54.7, 1.3, s => v3(0.34 * Math.sin(2.1 * (s - 56.6)), PY + 0.2 + 0.1 * Math.sin(3.1 * s), 1.32)], [58.6, 0.6, s => bredvid(s).add(v3(-0.1, 0.1, 0))],
  [61.2, 1.4, s => runt(s, 59.7, 4.4)], [65.3, 0.8, s => v3(-1.8, PY + 1.0 + 0.12 * Math.sin(2 * s), 0.3)], [68.5, 0.8, s => iPlan(s, FSITS).add(v3(0, 0.4 * skuttar(s), 0)), 1], [FANGST - 0.75, 0.7, s => v3(-0.5, PY + 0.85 + 0.06 * Math.sin(3 * s), 0.25)],
  [76.5, 1.6, lugnt], [88.2, 1.4, bredvid], [93.0, 0.5, s => v3(0.5 + 0.05 * Math.sin(3 * s), PY + 0.5 + 0.05 * Math.sin(5 * s), 0.16)], [95.5, 0.9, s => runt(s, 95.5, 3.1, 0.95, 0.6)], [100.6, 1.0, paStjarten, 1]];
const fplats = s => { const i = Math.max(0, FVAG.findLastIndex(a => a[0] <= s)), [t, d, f] = FVAG[i], k = d ? mjuk((s - t) / d) : 1; return k < 1 ? FVAG[i - 1][2](s).lerp(f(s), k) : f(s); };
// fågeln vänder sig åt det håll den flyger: speglas lugnt på 0,45 s, aldrig vriden i 3D (Sanna 1:42: "bird can turn sometimes?").
// Vändningarna räknas en gång ur banan (med marginal så att den inte vänder fram och tillbaka), sitter den på planet tittar den framåt,
// står den nästan still tittar den åt planets håll igen. I dansen på stjärten vänder den sig inte (Sanna 2026-12-16 1:46: "less turning")
let VAND;
const vander = s => { VAND ??= (() => { const L = []; let d = 1; for (let t = 0; t < SANG; t += 0.1) { const i = Math.max(0, FVAG.findLastIndex(a => a[0] <= t)), sitter = FVAG[i][3], vx = (fplats(t + 0.6).x - fplats(t - 0.6).x) / 1.2;
    const n = sitter ? 1 : t - (L.at(-1)?.[0] ?? -9) < 1.8 ? d : vx < -0.45 ? -1 : vx > -0.15 ? 1 : d; if (n !== d) { L.push([t - 0.22, n]); d = n; } } return L; })();
  let f = 1; for (const [t, d] of VAND) f = lerp(f, d, mjuk((s - t) / 0.45)); return Math.abs(f) < 0.04 ? 0.04 * Math.sign(f || 1) : f; };
function fageln(s) {
  const p = fplats(s), q = fplats(s + 0.06), i = Math.max(0, FVAG.findLastIndex(a => a[0] <= s)), [t, d, , sitter] = FVAG[i], sitt = sitter ? mjuk((s - t - d * 0.75) / (0.3 + d * 0.25)) : 0, vy = (q.y - p.y) / 0.06, vx = (q.x - p.x) / 0.06;
  const LUGN = [[42.6, 52.6], [76.2, 88.4]], fl = Math.sin(2 * Math.PI * 2.6 * s) * (1 - 0.45 * iN(LUGN, s, 0.6)), v = lerp(0.62 + 0.42 * fl, 0.42 + 0.3 * Math.abs(Math.sin(Math.PI * slag(s))) * (DANS.some(([a, b]) => s > a && s < b) ? 1 : 0.2), sitt), syns = s < 16.4 && s > 0.7 || s > 31.3;
  FAGEL.G.visible = syns; if (!syns) return; FAGEL.G.position.copy(p).add(v3(0, -0.018 * fl * (1 - sitt), 0));
  const mot = Math.atan2(cam.position.x - p.x, cam.position.z - p.z); const paPlan = s > 68.9 && s < FANGST - 0.7; FAGEL.G.rotation.set(0, 0.75 * Math.max(-1, Math.min(1, mot)) * (paPlan ? 0 : 1), Math.max(-0.42, Math.min(0.42, 0.45 * vy)) * (1 - sitt) + 0.07 * gunga(s, 2) * sitt + 0.16 * Math.sin(2.2 * s) * bump(34.3, 35.3, s, 0.3));
  if (paPlan) FAGEL.G.quaternion.premultiply(LAGE(s).q);   // planet är redan vänt mot kameran
  const st = 1 + 0.05 * Math.cos(2 * Math.PI * slag(s)) * sitt - 0.02 * fl * (1 - sitt); FAGEL.B.scale.set((2 - st) * vander(s), st, 1); FAGEL.VINGE.scale.y = v; FAGEL.VINGE.rotation.z = -0.25 * fl * (1 - sitt); FAGEL.BAK.scale.y = v * 0.95; FAGEL.BAK.rotation.z = -0.3 * fl * (1 - sitt) - 0.15; FAGEL.OGA.scale.y = blinka(s);
}

// ---- titeln i himlen, en färg och mitt i bild, inget annat än fågeln bredvid ----
const TY = PY + 1.95, TITEL = await titeln(scen, 'Flygplanet', 0.13, '#EE4B3B', 20), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(0, TY, 0);
function ritaTitel(s) { TITEL.G.visible = s < 6.0; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((s + FORE - 0.25 - 0.07 * i) / 0.4) * (1 - mjuk((s - 3.55 - 0.035 * i) / 0.22)); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(Math.PI * (1.63 * s - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(Math.PI * (0.82 * s - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }

// ---- refrängens koreografi (manus.md) och hundens reaktioner ----
const vingar = s => max(({ i }) => bump(rad(i, 0) - 0.25, rad(i, 2) + 2.3, s, 0.35)), pekaUpp = s => max(({ o }) => bump(o.skyn - 0.3, o.skyn + 0.55, s, 0.22));
const titta = s => { for (const { o } of REFRANGER) { if (s > o.stan - 0.25 && s < o.byn - 0.3) return [-1, bump(o.stan - 0.25, o.byn - 0.3, s, 0.2)]; if (s > o.byn - 0.3 && s < o.byn + 0.9) return [1, bump(o.byn - 0.3, o.byn + 0.9, s, 0.2)]; } return [0, 0]; };
const iN = (L, s, k = 0.25) => Math.max(0, ...L.map(([a, b]) => bump(a, b, s, k)));
const VINK = [[7.0, 9.0], [37.2, 38.3], [71.9, 73.6], [93.3, 94.4], [95.7, 97.8]], GLAD = [[6.8, 9.2], [17.5, 19.4], [29.2, 33], [36.4, 38.4], [59.3, 64.8], [65.6, 67.3], [68.3, 78.5], [91.9, 98.2], [101.3, 111.2]], DANS = [[101.5, 110.2]];
const vinka = s => Math.max(iN(VINK, s), max(({ o }) => bump(o.hej[0] - 0.3, o.hej[1] + 0.55, s, 0.25))), glad = s => Math.max(iN(GLAD, s, 0.3), max(({ o }) => bump(o.hopp - 0.4, o.hopp + 1.3, s, 0.3)));
function hopp(s) { return max(({ o }) => bump(o.hopp - 0.15, o.hopp + 0.5, s, 0.2)); }
function spela(s) {
  const { L, BL } = HUND, g = gunga(s), w = vingar(s), pu = pekaUpp(s), [tr, tk] = titta(s), vi = vinka(s), gl = glad(s), lut = lutn(s), oj = bump(FALL - 0.2, SKARM + 0.25, s, 0.15), undrar = bump(57.0, 59.1, s, 0.2);
  const dans = iN(DANS, s, 0.5), hoger = bump(11.6, 13.9, s, 0.3), vanster = bump(34.9, 37.0, s, 0.3), nerT = bump(62.6, 64.7, s, 0.3), peka = bump(41.1, 42.7, s, 0.25), armUpp = Math.max(bump(17.5, 19.2, s, 0.25), bump(FANGST + 0.05, FANGST + 1.1, s, 0.15), bump(65.8, 67.3, s, 0.3)), klivA = bump(KLIV[0] - 0.1, KLIV[1] + 0.2, s, 0.2), oss = s < KLIV[0] ? 1 : 0, hang = bump(FALL, FANGST, s, 0.3), uppT = bump(33.0, 34.9, s, 0.3);
  let f = { ...L.blanda('glad', oj > 0.4 || undrar > 0.4 ? 'forvanad' : gl > 0.3 ? 'skrattar' : 'ivrig', Math.max(oj, undrar, gl, 0.6 * Math.max(w, vi))), armar: [0, 0], oron: [0, 0], titt: [(8 * (1 - Math.max(w, vi, pu, dans, hang)) + 6 * tr * tk + 11 * hoger - 11 * vanster) * (1 - oss), 9 * tk + 9 * nerT - 6 * uppT] };
  let p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, s + FORE);
  const A = L.ARMROR, TOPP = A.vinkTal('r').reduce((h, sv) => h + sv), hoppA = hopp(s), a = 0.5 + 0.5 * Math.sin(Math.PI * slag(s));
  [f, p] = A.satt(f, p, 0, 16 - 18 * lut, w); [f, p] = A.satt(f, p, 1, 16 + 18 * lut, w);
  [f, p] = A.satt(f, p, 1, TOPP, pu); [f, p] = A.satt(f, p, 1, 14, peka);
  [f, p] = A.satt(f, p, 0, lerp(18, TOPP, a), dans); [f, p] = A.satt(f, p, 1, lerp(18, TOPP, 1 - a), dans);
  [f, p] = A.satt(f, p, 0, 40, klivA); [f, p] = A.satt(f, p, 1, 40, klivA);
  [f, p] = A.satt(f, p, 0, TOPP, hang); [f, p] = A.satt(f, p, 1, TOPP, hang);   // håller i linorna
  [f, p] = A.vinka(f, p, s, vi);
  for (const k of [hoppA, armUpp]) { [f, p] = A.satt(f, p, 0, TOPP, k); [f, p] = A.satt(f, p, 1, TOPP, k); }
  p.luta = (p.luta || 0) + 0.7 * g * (1 + dans) - 3 * lut; p.boj = 0.7 * gunga(s, 2, -0.08) - 1.5 * lut; p.strack = -0.01 * tk + 0.03 * oj;
  p.oron = [-4 * g - 6 * hoppA - 12 * oj, 4 * g + 6 * hoppA + 12 * oj];
  return [renaOgon(BL, f, s + FORE, true), p];
}

// ---- kameran: SK = [tid, glidning dit (0 = klipp), s → [mål, varv°, höjd°, avstånd], oskärpa]. Kameran rör sig alltid lite, och följer den som bilden handlar om ----
const mal = (x, y, z = 0) => v3(x, PY + y, z), HM = s => { const h = hunden(s); return h.p.clone().add(v3(0, MITT, 0).applyQuaternion(h.q)); }, PM = s => LAGE(s).p, FM = s => fplats(s);
const u = (s, a, b) => k01((s - a) / (b - a)), g01 = (s, a, b) => mjuk(u(s, a, b)), FOR = s => iPlan(s, v3(SITS.x, 0.17, -TJOCK / 2));
const refr = (i, A, B, C, D, E, g0 = 0) => [[rad(i, 0) - 0.25, g0, A], [rad(i, 1) - 0.25, 0, B], [rad(i, 2) - 0.25, 0, C, 0.004], [rad(i, 3) - 0.25, 0, D], [ORD['refr' + (i + 1)].hopp - 0.25, 0.9, E]];
const SK = [
  [0, 0, s => [v3(0, TY + 0.05, 0), 0, -1.5, lerp(1.62, 1.45, u(s, 0, 4))]],
  [3.65, 1.0, s => [FM(s).add(v3(0.12, -0.04, 0)), lerp(-6, -14, u(s, 4, 6)), 3, 1.35]],   // kameran följer fågeln ner till planet
  [5.5, 1.1, s => [mal(-0.3, 0.06), lerp(-14, -8, u(s, 5, 8)), 5, 2.1]],
  [7.0, 1.3, s => [v3(STAR.x, STAR.y + 0.19, STAR.z), lerp(-10, 4, u(s, 7, 9.4)), 3, lerp(1.0, 0.86, u(s, 7, 9.4))], 0.004],   // närmare hunden (Sanna 0:09: "more zoom in at dog")
  [9.25, 0.9, s => [HM(s), lerp(4, 10, u(s, 9.2, 10.8)), 6, 1.35], 0.004],
  [10.5, 0.9, s => [FOR(s), lerp(14, 20, u(s, 10.5, 11.6)), 12, 1.15], 0.004],
  [11.6, 0, s => [iPlan(s, v3(0.45, 0.03, 0)), lerp(48, 30, u(s, 11.6, 14)), 3, lerp(1.25, 1.0, u(s, 11.6, 14))], 0.004],
  [14.0, 0, s => [mal(0.05, -0.12), lerp(34, 24, u(s, 14, 15.4)), 2.5, lerp(1.75, 1.6, u(s, 14, 15.4))]],
  [15.3, 0, s => [FOR(s), -24, 8, 1.6 - 0.16 * ORD.fort.filter(a => s > a - 0.05).reduce((q, a) => q + mjuk((s - a + 0.05) / 0.25), 0)], 0.004],
  [16.65, 0, s => [mal(0.1, 0.0), lerp(-38, -20, u(s, 16.6, 18.8)), lerp(1, 4, u(s, 16.6, 18.8)), lerp(2.0, 2.7, g01(s, 16.6, 18.8))]],
  ...refr(0, s => [mal(0.05, -0.25), lerp(-22, 10, u(s, 18.6, 21)), lerp(14, 20, u(s, 18.6, 21)), lerp(4.6, 3.6, u(s, 18.6, 21))],
    s => [mal(0, -0.3), lerp(14, -8, u(s, 21, 23.4)), 30, lerp(3.3, 3.0, u(s, 21, 23.4))],
    s => [FOR(s), lerp(-20, 14, u(s, 23.4, 25.8)), 7, 1.3],
    s => [mal(0.05, 0.02), lerp(28, 20, u(s, 25.8, 28)), 6, lerp(2.0, 1.75, u(s, 25.8, 28))],
    s => [mal(0.0, 0.05), 8, 12, 2.6], 1.4),   // glider ut i stället för klipp (Sanna 2026-12-16 0:18: "a bit odd cut, make smoother")
  [HJ[0], 0, s => [v3(0, HJM.y - 0.22 + 0.06 * Math.sin(s), HJM.z), lerp(-5, 5, u(s, 29, 33)), -2, lerp(5.7, 5.3, u(s, 29, 33))]],
  [33.05, 0, s => [v3(0, PY + 0.98, 0), lerp(4, -3, u(s, 33, 35)), -6, lerp(2.75, 2.5, u(s, 33, 35))]],
  [35.0, 1.2, s => [mal(-0.12, 0.3), lerp(-12, 6, u(s, 35, 38)), 7, lerp(1.95, 1.7, u(s, 35, 38))]],
  [38.0, 0, s => [FM(s).lerp(mal(-0.4, 0.55, 0.2), 0.6), lerp(-16, 8, u(s, 38, 40.4)), 2, lerp(1.05, 0.95, u(s, 38, 40))], 0.004],
  [40.0, 1.1, s => [mal(0.35, 0.2), lerp(-30, -42, u(s, 40, 42.8)), 10, lerp(2.5, 2.8, u(s, 40, 42.8))]],
  ...refr(1, s => [mal(0.05, -0.1), lerp(26, -6, u(s, 42.6, 45)), lerp(16, 9, u(s, 42.6, 45)), lerp(3.8, 2.9, u(s, 42.6, 45))],
    s => [mal(0.1, -0.2), lerp(-12, 14, u(s, 45, 47.4)), 24, 3.0],
    s => [FOR(s), lerp(22, -14, u(s, 47.4, 49.8)), 8, 1.3],
    s => [mal(0.0, 0.0), lerp(-30, -14, u(s, 49.8, 52)), 4, lerp(2.0, 2.3, u(s, 49.8, 52))],
    s => [mal(0.1, 0.05), 10, 8, 2.9]),
  [54.6, 1.5, s => [mal(0, 0.12), 0, 2, 2.9]],
  [56.9, 0.8, s => [v3(0.6 * FM(s).x, PY + 0.2, 0.9), lerp(-4, 4, u(s, 57, 59)), 0, lerp(1.75, 1.55, u(s, 57, 59))]],
  [58.8, 0.35, s => [mal(0.1, 0.2), 0, 2, 2.1]],
  [59.95, 1.5, s => [mal(0.1, 0.1), lerp(-14, 4, u(s, 60, 62)), 10, 4.3]],
  [61.5, 1.0, s => [v3(0.75, PY + 0.66, -1), lerp(2, -4, u(s, 61.5, 63)), 2, 3.6]],
  [62.8, 1.4, s => [mal(0, -0.25), lerp(-10, 12, u(s, 62.8, 65.4)), 36, 3.5]],
  [64.9, 1.2, s => [mal(0, 1.02), lerp(-10, 6, u(s, 65.2, 68)), 1, 5.3]],
  [67.45, 0.8, s => [HM(s).add(v3(0, 0.42, 0)), 0, 2, 3.1]],
  [69.5, 0, s => [iPlan(s, v3(SITS.x, 0.16, -TJOCK / 2)), lerp(24, 8, u(s, 69.5, 72)), 8, lerp(1.25, 1.05, u(s, 69.5, 72))], 0.004],   // fågeln flyger planet
  [71.95, 0, s => [HM(s).add(v3(0, 0.4, 0)), lerp(-14, 10, u(s, 72, 74)), -4, lerp(2.6, 2.35, u(s, 72, 74))]],
  [73.75, 0.8, s => [mal(-0.05, 0.55), 4, 2, 3.7]],
  [FANGST - 0.1, 0.9, s => [FOR(s), lerp(6, -8, u(s, 75, 77)), 6, 1.5], 0.004],
  ...refr(2, s => [mal(0.1, 0.1), lerp(-30, 12, u(s, 76.2, 78.6)), 12, lerp(3.4, 3.9, u(s, 76.2, 78.6))],
    s => [mal(0.05, 0.05), lerp(34, 24, u(s, 78.6, 81)), 10, 3.5],
    s => [FOR(s), lerp(-18, 18, u(s, 81, 83.4)), 6, 1.3],
    s => [mal(0.15, 0.15), lerp(20, 30, u(s, 83.4, 86)), 8, lerp(2.7, 3.2, u(s, 83.4, 86))],
    s => [mal(0.0, 0.2), lerp(36, 28, u(s, 86.4, 88)), 10, 3.7]),
  [88.35, 0, s => [mal(0, 0.1), lerp(16, 4, u(s, 88.4, 90.4)), 4, 2.6]],
  [90.3, 0, s => [mal(0.1, -0.1), lerp(30, 18, u(s, 90.3, 92.6)), lerp(10, 3, u(s, 90.3, 92)), lerp(2.6, 1.9, u(s, 90.3, 92))]],
  [92.6, 0.9, s => [mal(0.1, 0.25), lerp(-6, 4, u(s, 92.6, 95.5)), 5, 1.6]],
  [95.4, 1.0, s => [mal(0, 0.12), lerp(-24, 12, u(s, 95.4, 101)), 8, lerp(2.5, 2.2, u(s, 95.4, 101))]],
  [101.2, 0, s => [FOR(s), lerp(-16, 12, u(s, 101.2, 103.8)), 6, lerp(1.25, 1.12, u(s, 101.2, 103.8))], 0.004],
  [103.6, 1.0, s => [iPlan(s, STJARTF).lerp(mal(-0.1, 0.2), 0.35), lerp(-26, -12, u(s, 103.6, 106)), 5, 1.2], 0.004],   // fågeln dansar på stjärten
  [106.0, 1.6, s => [mal(0, 0.1), lerp(-10, -2, u(s, 106, 111)), 8, lerp(2.6, 2.2, u(s, 106, 111))]],
];
const vyn = (i, s) => { const [m, a, e, d] = SK[i][2](s); return [m.x, m.y, m.z, a, e, Math.log(d), SK[i][3] ?? 0.0018]; };
function kamLage(s) {
  const i = SK.findLastIndex(a => a[0] <= s + 1e-6), d = SK[i][1], k = d ? mjuk((s - SK[i][0]) / d) : 1, B = vyn(i, s), A = k < 1 ? vyn(i - 1, s) : B;
  let [x, y, z, a, e, ld, blur] = B.map((b, j) => lerp(A[j], b, k)); let r = Math.exp(ld); const ar = a * G2, er = e * G2;
  if (SHORT) { const w = 1 - g01(s, 7.7, 8.7), n = s >= rad(0, 1) - 0.25 && s < rad(0, 2) - 0.25 ? 0.75 : 1; x = lerp(x, HM(s).x, 0.85 * w); r *= n; }   // stående short: hunden i bild i starten, närmare på "skyn/stan"
  return [v3(x, y, z), v3(x + r * Math.sin(ar) * Math.cos(er), y + r * Math.sin(er), z + r * Math.cos(ar) * Math.cos(er)), blur];
}
KAMKLAR = true;
const LM = v3(0, PY + LR, -0.5), RING = rok(scen, { prickar: [...spar(LOOP[0] + 0.5, LOOP[1] - 0.1, 260, -0.42)], farg: '#FF86B5', skugga: '#F2609A', slut: 72.9, r: 0.08 });
function kameran(s) {
  const [M, P, blur] = kamLage(s);
  cam.fov = 30; cam.position.copy(P);
  const golv = PY - ALT(s) + 0.07 - (Math.hypot(cam.position.x, cam.position.z) ** 2) / (2 * R); if (!OVAN(s) && cam.position.y < golv) cam.position.y = golv;   // aldrig ner i marken
  cam.lookAt(M); cam.rotation.z += 0.005 * Math.sin(0.45 * s); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return { mal: M, blur, ap: blur > 0.003 ? 0.011 : 0.002 };
}

// ---- bildrutan ----
const LJUSA = PLAN.children.filter(m => m.material.emissiveIntensity > 0).map(m => [m.material, m.material.emissiveIntensity]);
const DOF = djupskarpa(SC), PSKUGGA = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.26), KSKUGGA.clone()); PSKUGGA.rotation.x = -Math.PI / 2; PSKUGGA.renderOrder = 1; scen.add(PSKUGGA);
const hav = s => PY - 1.02 + 0.2 * (1 - mjuk((s - 59.25) / 1.5)) * (s > 56 ? 1 : 0) + 1.1 * mjuk((s - 88.5) / 1.5);   // molnhavet: stiger planet ur och sjunker ner i
function banken(s) {   // molnbankens läge: in från höger på "stora molnet", sjunker på "titt" (hundens huvud), bort på "tut". I landningen åker den förbi uppåt
  if (s > 53.2 && s < 60.2) return [lerp(6.4, 0, mjuk((s - 53.2) / 2.7)), -0.0 - 2.22 * mjuk((s - 58.95) / 0.3) - 2.6 * mjuk((s - ORD.tut - 0.08) / 0.6), 0];
  if (s > 88.6 && s < 91.4) return [0.1, lerp(-4.4, 4.4, u(s, 88.6, 91.4)), 0.1]; return null;
}
async function bildruta(t) {
  const s = t - FORE, h = hunden(s), o = vag(s), ovan = OVAN(s), alt = ALT(s), { p, q } = LAGE(s); PLAN.position.copy(p); PLAN.quaternion.copy(q); PLAN.visible = !(s > 33.05 && s < 33.06); { const k = infallt(s); HJULM.position.y = 260 * PS * k; HJULM.visible = k < 0.995; }
  const FOK = kameran(s); HIMMEL.visible = !ovan; HIMMEL2.visible = ovan; HIMMEL.position.copy(cam.position); HIMMEL2.position.copy(cam.position);
  JORD.visible = !ovan; HAV.visible = ovan; JORD.position.y = PY - alt - R; JORD.rotation.z = o / R; HAV.position.y = hav(s) - R; HAV.rotation.z = o / R; JORD.updateMatrixWorld(true);
  RITA_SAKER(cam, s, slag(s), !ovan);
  SVAV.forEach(m => { m.o.visible = !ovan && s > 20 && s < 57 && !(s > 29 && s < 43) && !(m.z > 0 && (s < 34 || cam.position.distanceTo(PLAN.position) < 2.4)); const x = m.x - o * m.k; m.o.position.set(((x % 13) + 19.5) % 13 - 6.5, m.y + 0.03 * Math.sin(0.6 * s + m.x), m.z); });
  BALL.forEach(b => { const x = (b.s - s) * 0.62; b.m.visible = (OVAN(b.s) === ovan) && Math.abs(x) < 4.6 && !(s > 28 && (s < 35.2 || b.s < 35));   // gömd från 28 s till efter hjärtat: tittade in i högra kanten före klippet till hjärtat (Sanna 2026-12-16 0:28)
    b.m.position.set(x, b.y + 0.07 * Math.sin(0.8 * s + b.s), b.z); b.m.rotation.z = 0.05 * gunga(s, 4, b.s); });
  SOL.visible = ovan && s > 59 && s < 66.2; if (SOL.visible) { SOL.position.set(2.3, PY + lerp(-1.6, 0.98, mjuk((s - 59.9) / 1.9) * (1 - mjuk((s - 64.0) / 1.6))) + 0.04 * gunga(s, 4), -5.6); const dans = mjuk((s - 60.9) / 0.6) * (1 - mjuk((s - 63.9) / 0.6)), v = Math.abs(Math.sin(Math.PI * slag(s)));   // dansar lugnt: tyngden ner på slaget, lutar åt var sin sida vartannat slag
    SOL.position.y += 0.06 * v * dans; SOL.rotation.z = 0.05 * gunga(s, 4) * (1 - dans) + 0.1 * gunga(s, 2) * dans; SOL.scale.set(1, 1 - 0.025 * (1 - v) * dans, 1).multiplyScalar(1 + 0.1 * bump(ORD.ler - 0.15, ORD.ler + 0.9, s, 0.25) + 0.015 * gunga(s));
    const f = solAnsikte(s); SOLA.forEach((m, i) => m.visible = i === f); }
  BAGE.forEach(b => { const x = (b.s - s) * 1.15; b.G.visible = ovan && s > 75.9 && x < 6 && x > -5; b.G.position.set(x, PY - 0.5, -0.1); b.G.rotation.y = 64 * G2; });
  const B = banken(s); BANK.visible = !!B; if (B) BANK.position.set(...B).add(v3(0, PY + 0.1, 0));
  { const ned = 0.9 * Math.max(0, -v3(0, 0, 1).applyQuaternion(q).y); LJUSA.forEach(([m, e]) => { m.emissiveIntensity = e + ned; }); HUND.m.material.emissive.setScalar(0.3 + (h.sits ? ned : 0)); }   // lika ljust när planet lutar sig undan ljuset
  HJARTA(s); RING(s); ritaTitel(s); PROP.forEach((m, i) => { m.rotation.z = 2 * Math.PI * varv(s) * 0 ; m.scale.y = 0.15 + 0.85 * Math.abs(Math.cos(2 * Math.PI * varv(s) + i * 0.35)); });
  { const k = 1 - k01((alt - ALT0) / 1.6), x = p.x + 0.05; PSKUGGA.visible = !ovan && s < 29 || s > IN; PSKUGGA.material.opacity = 0.35 + 1.2 * k; PSKUGGA.position.set(x, PY - alt + 0.008 - x * x / (2 * R), 0.0); PSKUGGA.scale.setScalar(0.72 + 0.28 * k); }
  fageln(s);
  const [f, po] = spela(s); HUND.m.position.copy(h.p); HUND.m.quaternion.copy(h.q);
  { const k = s < FANGST ? mjuk((s - SKARM + 0.08) / 0.32) : 1 - mjuk((s - FANGST - 0.1) / 1.1); const m = s < FANGST ? HM(s) : iPlan(FANGST, SITS.clone().add(v3(0, MITT, 0))), bort = Math.max(0, s - FANGST), st = k > 0 && s < FANGST ? 1 + 0.16 * Math.sin(Math.PI * k01((s - SKARM) / 0.5)) * 0.6 : 1;
    SKARMEN.oppna(s > SKARM - 0.1 && s < FANGST + 1.3 ? Math.max(k * st, 0) : 0, s); SKARMEN.G.position.copy(m).add(v3(-0.9 * bort, 0.9 * bort + 0.2 * mjuk(bort / 0.3), s < FANGST ? -0.03 : -0.2 - 0.5 * bort)); SKARMEN.G.rotation.z = s < FANGST ? (h.th ?? 0) : 0.5 * bort; }
  $('figurer').append(HUND.G); HUND.L.rita(HUND.G, f, po); HUND.G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => h.sits ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  scen.updateMatrixWorld(true); await HUND.FIG.textur(t); HUND.G.remove();
  DOF.fokus(FOK); DOF.komp.render();
}

const KAM = kamera(cam, { x: () => [v3(0, 1, 3), v3(0, 1, 0), 30] }, { blur: () => 0.002 }); KAM.vy(0, 'x');   // bara för kritringen i slutet; kameran sätts i kameran()
KAM.irisVid(SANG - 1.5 + FORE, v3(SITS.x, PY + SITS.y + 0.2, -0.07), 300, { iris: [0, 1.1, 1.45, 2.2], len: true });
const PLANEN = KAM.plan(DURATION);
const LJUD = [['propeller/propeller-1', 11.7, 0.22], ['rull/rull-1', 14.2, 0.15], ['flygplan/flygplan-1', 16.8, 0.18], ['swoosh/swoosh-1', 29.3, 0.16], ['swoosh/swoosh-2', 31.2, 0.13], ['fladder/fladder-1', 33.2, 0.2], ['fagel-pip/fagel-pip-2', 34.6, 0.24], ['fagel-pip/fagel-pip-5', 37.4, 0.2], ['vagor/vagor-1', 44.2, 0.12],
  ['moln-puff/moln-puff-2', 55.4, 0.14], ['fagel-pip/fagel-pip-4', 57.9, 0.22], ['moln-puff/moln-puff-1', ORD.titt - 0.1, 0.28], ['swoosh/swoosh-3', 66.0, 0.22], ['prassel-tyg/prassel-tyg-1', SKARM - 0.05, 0.3], ['fagel-pip/fagel-pip-5', 70.3, 0.24], ['flagg-fladder/flagg-fladder-1', 72.2, 0.14], ['landa-mjuk/landa-mjuk-2', FANGST, 0.35], ['jippi/jippi-4', FANGST + 0.15, 0.3],
  ['moln-puff/moln-puff-3', 89.5, 0.22], ['landa-mjuk/landa-mjuk-2', ORD.landar, 0.3], ['vingflax/vingflax-2', 95.6, 0.18]];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLANEN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.03], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/087-flygplanet/sang.m4a', vol: 2.35 },   // sången ligger redan i scenfilmens ljud: lägg ALDRIG på sang.m4a en gång till (kamfilter, Sanna 2026-12-15: "song sounds odd")
  ...LJUD.map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
