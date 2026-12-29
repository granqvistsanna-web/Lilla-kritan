// 068 Musen och moroten i boken, grind 6: hela scenen. Uppslaget, jordlandet och vyerna ur storyboard/uppslaget.js (samma som storyboarden),
// raderna ur storyboard/rader.mjs. Motorn är popupbok/uppslag.js. t = 0 är rad 01.
// Greppet: musen står bakom hålet. Det som syns ovanför jorden av moroten ritas i riggen mellan magen och tassarna (famnen), det som är
// under jorden är kortet i lådan, klippt vid jordytan. När moroten är uppe ligger hela i riggen.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, kontur, dataUrl, mat, djup, vik, stall, PARM, fallning, figurKort, vink,
  renaOgon, kritan, ljuset, djupskarpa, SLUTET, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, H, ZM, HAL, KROPP, MH, PASE_H, MULL_H, FRO_H, PASEPOS, PASEPOS2, MOLNPOS, MUSZ, MARK, byggUppslaget, jordlandet, saken, morotbilder, mullvadsbild, MULLD, MULL_K, bitar, DELAD } from '../../storyboard/uppslaget.js';

const RD = rader(await import('../../storyboard/rader.mjs')), { RAD, RR, S, LN, MAL, DURATION, rad, EN: ENG, ORD } = RD;   // ORD: orden inne i replikerna (sv/en), rader.mjs
const M = id => MAL(id, RR[id].malin[0][0]), E = id => M(id) + LN(RR[id].malin[0][0]), SV = id => E(id) + 0.2;
const SC = scenen(), { scen, cam, R } = SC, U = await byggUppslaget(scen), J = jordlandet(scen), { insida, satt, BAK, SOLEN, SKOG, KSKUGGA, VY } = U;
R.localClippingEnabled = true;
// jorden framför hålen, ritad en gång till ovanpå musen när den drar: moroten går ner i hålet, kanten runt den hamnar inte på jorden
const LIP = J.om.clone(); LIP.material = J.om.material.clone(); LIP.material.clippingPlanes = [new THREE.Plane(v3(0, 0, 1), -ZM)]; LIP.renderOrder = 6; LIP.castShadow = false; LIP.visible = false; J.G.add(LIP);
const s1 = (src, h) => lad(src).then(m => saken(scen, m, h)), YTA = MARK + H;

// ---- sakerna ----
const MB = await morotbilder(), MOROT = MB.map(b => saken(scen, b.map, b.h)), KLIPP = new THREE.Plane(v3(0, -1, 0), YTA + 0.001);
MOROT.forEach((m, i) => { if (m.userData.w * 0.5 > 2 * HAL[i][1]) throw Error('moroten bredare än hålet ' + i); });
const PB = `${RQ}fropase-morot/cut/fropase-morot`, PASE = await s1(PB + '.png', PASE_H), MOLN = await s1(P + 'moln-stor.png', 0.24), PASEO = await s1(PB + '-oppen.png', PASE_H * 953 / 855), SOV = await s1('/assets/karaktarer/musen-mille/premium/cut/mille-sover.png', 0.2);
const ritaMull = await mullvadsbild(), MC = ritaMull(), MULL = saken(scen, tex(MC), MULL_H * MULL_K), [HALV, SPETS] = bitar(MB[2]), BITH = MB[2].h * SPETS.height / MB[2].c.height, BIT = saken(scen, tex(SPETS), BITH), HALVT = tex(HALV);
const SPH = 0.2, SPADE = await s1(RQ + 'spade/cut/spade.png', SPH), SPB = await bild(RQ + 'spade/cut/spade.png'), SP0 = [0.1, -0.16], SP1 = [0.705, -0.18], SPN = 0.035;   // spaden: står i jorden här före och efter grävandet, SPN djupt
const jordhog = (() => { const c = duk(400, 300), x = c.getContext('2d'); x.fillStyle = '#5E3B23'; x.beginPath(); x.moveTo(10, 300); x.bezierCurveTo(60, 60, 130, 12, 200, 12); x.bezierCurveTo(270, 12, 340, 60, 390, 300); x.fill(); return tex(c); })();
const HOG = saken(scen, jordhog, 0.1); HOG.material.emissiveIntensity = 0.45;
// fröet: oppen 0–1 (ögonen), le 0–1
const fro = (c, oppen = 0, le = 0) => { const x = c.getContext('2d'); x.clearRect(0, 0, 160, 200); for (const [f, a, b] of [['#fff', 72, 92], ['#D9B173', 64, 84]]) { x.fillStyle = f; x.beginPath(); x.ellipse(80, 100, a, b, 0, 0, 7); x.fill(); } x.fillStyle = x.strokeStyle = '#3A2414'; x.lineWidth = 8; x.lineCap = 'round';
  for (const o of [52, 108]) { x.beginPath(); if (oppen < 0.12) { x.arc(o, 92, 14, 0.2, Math.PI - 0.2); x.stroke(); } else { x.ellipse(o, 96, 11, 15 * oppen, 0, 0, 7); x.fill(); if (oppen > 0.6) { x.save(); x.fillStyle = '#fff'; x.beginPath(); x.arc(o + 4, 90, 3.6, 0, 7); x.fill(); x.restore(); } } } x.beginPath(); x.arc(80, 120 - 2 * le, 12 + 5 * le, 0.3, Math.PI - 0.3); x.stroke(); return c; };
const FROD = HAL.map(() => fro(duk(160, 200))), FRO = FROD.map(c => saken(scen, tex(c), FRO_H)), FALLFRO = saken(scen, tex(fro(duk(160, 200))), 0.022);
// roten: en pålrot som smalnar av och fyra sidorötter, ritade till u (0–1). Duken 240 × 300, toppen i (120, 6)
const ROT_H = 0.078, RT = k => { const c = [[120, 6], [100, 100], [142, 190], [118, 290]], m = 1 - k; return [0, 1].map(i => m ** 3 * c[0][i] + 3 * m * m * k * c[1][i] + 3 * m * k * k * c[2][i] + k ** 3 * c[3][i]); };
const SIDOR = [[0.28, -1, 74], [0.42, 1, 82], [0.58, -1, 62], [0.72, 1, 50]];
function rot(c, u, svaj) { const x = c.getContext('2d'); x.clearRect(0, 0, 240, 300); x.lineCap = 'round'; x.lineJoin = 'round'; if (u <= 0) return;
  const pal = []; for (let i = 0; i <= 40; i++) { const k = u * i / 40, [a, b] = RT(k); pal.push([a + svaj * k * k, b, (4 + 17 * Math.min(1, 1.4 * u) * (1 - i / 40) ** 0.75)]); }
  const grenar = SIDOR.map(([k, d, l]) => { const v = mjuk((u - k - 0.06) / 0.4), [a, b] = RT(k), ax = a + svaj * k * k; return v <= 0 ? [] : Array.from({ length: 17 }, (_, i) => { const q = v * i / 16; return [ax + d * l * (q - 0.15 * q * q), b + l * (0.18 * q + 0.4 * q * q), 3.2 + 7 * v * (1 - i / 16)]; }); });
  for (const [f, e] of [['#fff', 11], ['#F3E3C0', 0]]) { x.strokeStyle = f; for (const g of [...grenar, pal]) for (let i = 1; i < g.length; i++) { x.lineWidth = g[i][2] + e; x.beginPath(); x.moveTo(...g[i - 1].slice(0, 2)); x.lineTo(...g[i].slice(0, 2)); x.stroke(); } }
  x.strokeStyle = 'rgba(176,138,84,.5)'; x.lineWidth = 2.5; for (let i = 5; i < pal.length - 6; i += 6) { const [a, b, w] = pal[i], d = i % 12 < 6 ? 1 : -1; x.beginPath(); x.moveTo(a + d * w * 0.42, b); x.quadraticCurveTo(a + d * w * 0.2, b + 4, a, b + 2); x.stroke(); } }
const ROTD = HAL.map(() => duk(240, 300)), ROT = ROTD.map(c => saken(scen, tex(c), ROT_H));
const VATTEN = mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.4 }), droppe = (r, sy) => { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), VATTEN); d.scale.y = sy; scen.add(d); return d; };
const slump = i => { const a = Math.sin(i * 127.1 + 3.7) * 43758.5; return a - Math.floor(a); };
const REGN = Array.from({ length: 26 }, (_, i) => ({ d: droppe(0.006, 2), x: 0.03 + 0.4 * slump(i), z: -0.1 + 0.18 * slump(i + 222), fas: slump(i + 99) })), DROPPE = droppe(0.009, 1.4), PUFF = Array.from({ length: 6 }, (_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.005 + 0.002 * (i % 3), 10, 8), mat(null, { color: '#70472B' })); d.castShadow = true; scen.add(d); return d; }), STANK = [droppe(0.004, 1), droppe(0.004, 1)], FRODROPPE = droppe(0.007, 1.4);
const FLACK = HAL.map(([x], i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(HAL[i][1] + 0.03, 32), new THREE.MeshBasicMaterial({ color: '#5E3B23', transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, YTA + 0.002, ZM); scen.add(m); return m; });
const SKIM = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: (() => { const c = duk(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,240,160,.85)'); g.addColorStop(1, 'rgba(255,240,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(c); })() })); SKIM.position.set(HAL[2][0], YTA + 0.06, ZM - 0.03); scen.add(SKIM);
const SAKER = [...MOROT, PASE, PASEO, MOLN, SOV, MULL, HOG, BIT, SPADE, ...FRO, FALLFRO, ...ROT];

// ---- musen ----
window.HAND = { l: [172, 624], r: [851, 623], kant: 8, mun: [511, 460] };   // som 065
const FOT = 924, L = await v2rigg('musen-mille'), G = L.figur(512, FOT, 1, $('figurer')), KR0 = G.querySelector('.figuren');
// famnen (moroten) mellan magen och de främre armarna; påsen mellan den undre och den övre armen bakom kroppen
const EN = MH / (FOT - 103), forst = k => KR0.querySelector(`.arm-l[href*="${k}"]`);
$('defs').insertAdjacentHTML('beforeend', '<clipPath id="jordklipp" clipPathUnits="userSpaceOnUse"><rect id="jordrekt" x="-3000" y="-3000" width="6000" height="3000"/><ellipse id="jordhal"/></clipPath><mask id="bett" maskUnits="userSpaceOnUse" x="0" y="0" width="3000" height="3000"><rect width="3000" height="3000" fill="#fff"/></mask>');
forst('-fram').insertAdjacentHTML('beforebegin', `<g class="famn"><g class="famnklipp">${MB.map((b, i) => `<image class="morot m${i}" href="${b.c.toDataURL()}" width="${b.c.width}" height="${b.c.height}" display="none"/>`).join('')}</g></g>`);
KR0.querySelector('.arm-r:not([href*="fram"])').insertAdjacentHTML('beforebegin', `<image class="spade" href="${RQ}spade/cut/spade.png" width="${SPB.width}" height="${SPB.height}" visibility="hidden"/><image class="bit" href="${SPETS.toDataURL()}" width="${SPETS.width}" height="${SPETS.height}" visibility="hidden"/>`);
G.querySelector('.famnklipp').insertAdjacentHTML('beforeend', `<image class="morot mbit" href="${SPETS.toDataURL()}" y="${DELAD(MB[2])}" width="${SPETS.width}" height="${SPETS.height}" display="none"/>`);
const PO = await bild(PB + '-oppen.png'), PSK = PASE_H / EN / 855;
KR0.querySelector('.arm-l:not([href*="fram"])').insertAdjacentHTML('beforebegin', `<image class="pasehand" href="${PB}-oppen.png" width="${PO.width}" height="${PO.height}" visibility="hidden"/>`);
VB.h = 1500;   // högre duk nedåt (index.html #kort), annars klipps moroten av under fötterna när musen hoppar till
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 103, hojd: MH, blink: 31, hog: 0.008, kontakt: false }), { m: mus, BL, nick } = FIG, KROPPG = KR0;
L.rita(G, L.NEUTRAL, L.POSE0);
const FLIK = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.05), KSKUGGA); FLIK.rotation.x = -Math.PI / 2; FLIK.renderOrder = 1; scen.add(FLIK);
const PFLIK = FLIK.clone(); PFLIK.scale.set(0.7, 0.7, 1); scen.add(PFLIK);

// ---- ljuset ----
const { hemi, ljus } = ljuset(scen), HEMI = hemi.intensity, LJUS = ljus.intensity, DOF = djupskarpa(SC);
const GRY = new THREE.Color('#FFD08A'), DAG = [hemi.color.clone(), ljus.color.clone()], NATT = [new THREE.Color('#8FA8E8'), new THREE.Color('#A9BCF5')];
const OPPNA = S('02'), STANG = S('47'), FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...BAK, ...SKOG]); FALL.ner([...ORDNING, FIG]); FIG.upp = -10; for (const k of SKOG) if (k.h < 0.2) k.hog = 0.0012;   // gräset och stenarna vid odlingslådans fot ligger under den när den fälls
const ladE = t => reser((t - OPPNA - 0.95) / 0.5) * (1 - mjuk((t - STANG - SLUTET.ner[0] - 0.1) / 0.4));

// ---- kritan ----
const KR = kritan(cam);
const DP = { rit: [S('04') + 0.5, S('04') + 4.4], fyll: [S('05') + 0.05, S('05') + 0.65] }, DM = { rit: [S('15') + 0.7, S('15') + 3.6], fyll: [S('16') + 0.05, S('16') + 0.65] };
const teckna = async (namn, src, json, mesh, D, vanta) => { const i = await bild(src); KR.teckning(namn, await dataUrl(src), await kontur(json), ruta(i), mesh, { in: [D.rit[0] - 0.4, D.rit[0]], rit: D.rit, vanta: [D.rit[1] + 0.1, D.fyll[0]], ut: [D.fyll[1] + 0.05, D.fyll[1] + 0.75] }, D.fyll, vanta); };
await teckna('pase', PB + '.png', PB + '-kontur.json', PASE, DP, [190, -60]); await teckna('moln', P + 'moln-stor.png', '../../grind2/moln-stor-kontur.json', MOLN, DM, [230, -190]);

// ---- var musen är: [tid, längd, x, z, antal skutt] (0 skutt = klipp). FOTZ: precis bakom hålen ----
// ett hål, ett frö: [gräver (hålet syns), tippar, fröet släpper, landar på "plopp"]
const SADD = ['10', '11', '12'].map(id => ({ tipp: M(id), slapp: E(id) - 0.75, plopp: E(id) - 0.3 })), TAG = ['g1', 'g2', 'g3'].map(id => [M(id) + 0.05, M(id) + 0.62]);   // TAG: spadtagen, två per hål
const SP_TA = S('g1') + 1.2, SP_NER = E('g3') + 0.8, KNACK = M('38b') + 0.1, GIV = E('39') - 0.35;
const FOTZ = ZM - 0.044, RESER = S('43'), HX = 0.16;
const HOPP = [[S('06') + 2.0, 0.42, -0.3, MUSZ, 1], [S('08') + 0.35, 0.7, PASEPOS[0] + 0.145, MUSZ + 0.015, 2], [S('g1') + 0.1, 0.95, HAL[0][0] - 0.165, FOTZ, 3], [S('g2') + 0.15, 0.5, HAL[1][0] - 0.165, FOTZ, 1], [S('g3') + 0.15, 0.5, HAL[2][0] - 0.165, FOTZ, 1], [S('g4') + 0.1, 1.4, PASEPOS[0] + 0.145, MUSZ + 0.015, 4],   // gräver till vänster om hålet, sår till höger om det
  [S('10') + 0.15, 1.1, HAL[0][0] + HX, FOTZ, 3], [S('11') + 0.2, 0.5, HAL[1][0] + HX, FOTZ, 1], [S('12') + 0.2, 0.5, HAL[2][0] + HX - 0.04, FOTZ, 1],
  [S('13'), 0, HAL[1][0], FOTZ, 0], [S('15') + 1.6, 0, -0.1, MUSZ, 0], [S('19') + 0.1, 0.6, -0.16, MUSZ, 1], [S('22') + 0.9, 0.9, -0.3, MUSZ, 2], [S('24'), 0, -0.14, MUSZ, 0],
  [S('28') + 0.1, 0.55, HAL[0][0], FOTZ, 1], [S('30') + 0.6, 0.75, HAL[1][0], FOTZ, 2], [S('32') + 0.6, 0.75, HAL[2][0], FOTZ, 2], [S('33') + 0.3, 0.3, 0.48, -0.1, 0.4], [S('36') + 0.1, 0.45, HAL[2][0], FOTZ, 1],
  [E('37') - 0.3, 0.5, HAL[2][0], -0.11, 1], [S('38'), 0, 0.5, -0.11, 0], [S('39'), 0, 0.41, -0.05, 0], [S('40'), 0, 0.39, -0.05, 0], [S('43'), 0, 0.3, MUSZ, 0]];
function musPos(t) {
  let p = [-0.3, -0.31], y = 0, u = 1, hop = 0;
  for (const [a, d, x, z, n] of HOPP) { if (t < a) break; const w = d ? k01((t - a) / d) : 1; let k = n ? (Math.min(n, 1) * 0 + (Math.floor(w * Math.max(1, n)) + mjuk(w * Math.max(1, n) % 1)) / Math.max(1, n)) : 1; if (w >= 1) k = 1;
    y = n && w < 1 ? 0.055 * Math.min(1, n) * Math.sin(Math.PI * (w * Math.max(1, n) % 1)) : 0; hop = w < 1 ? 1 : 0; p = [lerp(p[0], x, k), lerp(p[1], z, k)]; u = w; }
  if (t < HOPP[0][0] + 0.42) { const tl = t - S('06'), kik = -0.235 + 0.07 * mjuk((tl - 0.3) / 0.3) + 0.085 * mjuk((tl - 1.15) / 0.35); y = t < HOPP[0][0] ? kik : lerp(kik, 0, mjuk((t - HOPP[0][0]) / 0.42)) + 0.06 * Math.sin(Math.PI * k01((t - HOPP[0][0]) / 0.42)); }
  for (const [i, a, upp] of GREPP) if (upp) y += 0.035 * bump(upp, upp + 0.45, t, 0.2);
  for (const a of SMASKUTT) for (const q of [0, 0.42]) y += 0.03 * Math.max(0, Math.sin(Math.PI * k01((t - a - q) / 0.36)));
  for (const [a, d, h] of [[S('22') + 4.6, 0.3, 0.035], [E('23') + 0.52, 0.46, 0.022]]) y += h * Math.sin(Math.PI * k01((t - a) / d));
  return { x: p[0], z: p[1], y, hop };
}
const SMASKUTT = [SV('07') + 0.6];
// greppen: [morot, från, upp (null = sitter fast), till, sätt]. sätt: 'drar' ur hålet, 'bar' hålls redan, 'famn' stora moroten i famnen, 'ater'
const GREPP = [[0, M('28') - 0.6, E('28') - 0.45, S('30') + 0.05, 'drar'], [1, M('30') - 0.6, E('30') - 0.45, S('32') + 0.05, 'drar'], [2, M('32') - 0.6, null, S('33') + 0.3, 'drar'], [2, S('36') + 0.6, E('37') - 0.45, S('39'), 'drar'],
  [2, S('40'), null, RESER, 'ater']];
const greppet = t => GREPP.find(g => t >= g[1] && t < g[3]);
const TUGGA = ORD.tugga.map(o => M('40') + o), MUMS = M('40') + ORD.mums;
const SOVER = [S('22') + 4.75, E('23') + 0.75], sover = t => t >= SOVER[0] && t < SOVER[1];
const PASE_TA = S('08') + 1.75, PASETID = [[PASE_TA, S('g0') + 0.15, S('g0') + 0.8, PASEPOS], [S('g4') + 1.8, E('12') + 1.05, S('13'), PASEPOS2]], paseHand = t => PASETID.find(p => t >= p[0] && t < p[2]);   // [tar, ställer ner, står, var]
const TACKT = [M('13') + ORD.klapp[0], M('13') + ORD.klapp[1] + 0.1], LUCKA = [[S('20') + 0.5, S('22') + 0.1, 0.8], [S('35') + 0.6, E('43') + 0.5, 0.8]];
const lucka = t => { for (const [a, b, d] of LUCKA) if (t >= a - 0.3 && t < b + d + 0.3) { const u = (t - a) / 0.75; return t < a ? 0.05 * Math.max(0, Math.sin(Math.PI * (t - a + 0.3) / 0.3)) : t < b ? (u < 1 ? u * u : 1 - 0.06 * Math.sin(Math.PI * k01((u - 1) / 0.35))) : 1 - mjuk((t - b) / d); } return 0.03 * Math.abs(Math.sin((t - S('34')) * 9)) * bump(S('34') + 0.5, S('34') + 1.6, t, 0.2); };
const natt = t => mjuk((t - S('22') - 0.6) / 3.4) * (1 - mjuk((t - S('23') - 0.9) / 4));
const VAXER = [0.4, 0.8, 1.2].map(o => S('24') + o);

// ---- musens ansikte och pose ----
const BU = n => L.blanda('neutral', n, 1), OPPEN = { ...L.param('jatteglad'), glad: [0, 0] };
const UTTR = { '06': 'glad', '07': 'kawaii', '08': 'glad', '09': 'kawaii', g0: 'glad', g1: 'nyfiken', g2: 'glad', g3: 'glad', g4: 'glad', '38b': 'forvanad', '10': 'nyfiken', '11': 'glad', '12': 'tanker', '13': 'glad', '14': 'ledsen', '15': 'nyfiken', '16': 'forvanad', '17': 'kawaii', '18': 'forvanad', '19': 'nyfiken', '20': 'forvanad', '21': 'nyfiken', '22': 'somnig', '23': 'kawaii',
  '24': 'forvanad', '25': 'glad', '26': 'kawaii', '27': 'glad', '28': 'nyfiken', '29': 'kawaii', '30': 'nyfiken', '31': 'stolt', '32': 'tanker', '33': 'forvanad', '34': 'nyfiken', '35': 'forvanad', '36': 'tanker', '37': 'nyfiken', '38': 'kawaii', '39': 'glad', '40': 'glad', '40b': 'kawaii', '41': 'glad', '42': 'glad', '43': 'glad', '44': 'kawaii', '45': 'glad', '46': 'kawaii' };
const TITT = { g0: [13, 4], g1: [13, 13], g2: [13, 13], g3: [13, 13], g4: [-13, 6], '40': [10, 8], '40b': [13, 8], '07': [-12, 4], '08': [-12, 8], '10': [-14, 14], '11': [-14, 14], '12': [-12, 6], '13': [0, 15], '14': [0, 14], '15': [10, -14], '16': [10, -14], '17': [10, -12], '19': [4, 15], '20': [4, 15], '21': [4, 15], '24': [12, 8], '25': [12, 4], '26': [13, 4], '27': [12, 12], '28': [0, 13], '30': [0, 13], '29': [0, 13], '32': [0, 13], '34': [0, 14], '35': [0, 15], '36': [0, 13], '37': [0, 12], '39': [13, 10], '44': [12, -10] };
const uttryck = id => { const f = UTTR[id] ? { ...(UTTR[id] === 'jatteglad' ? OPPEN : BU(UTTR[id])) } : { ...BU('glad') }; if (TITT[id]) f.titt = TITT[id]; return f; };
const VINKAR = [[S('06') + 2.9, 2.6, 0], [M('45') + 0.1, 2.4, 1], [M('46') + 0.1, 2.6, 1]];
function musen(t) {
  const r = rad(t), id = r.id, tl = t - r.s, i = RAD.indexOf(r), k0 = i ? mjuk(tl / 0.3) : 1;
  let f = L.blanda(uttryck(i ? RAD[i - 1].id : id), uttryck(id), k0), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0], strack: (p.strack || 0) + 0.006 * Math.sin(t * 2.4) };
  const lag = (q, k) => { if (k > 0) p = { ...p, ...L.blandaPose(p, { ...L.POSE0, ...q }, k) }; };
  // påsen i vänster hand: båda armarna åt vänster (riktningsposen); gräver med den undre tassen, tippar påsen
  for (const [a, ner, b] of PASETID) { if (t < b) lag(L.POSER.haller, bump(a - 0.45, b, t, 0.35)); p.strack -= 0.07 * bump(ner, ner + 0.75, t, 0.25); }
  // spaden: båda tassarna åt höger, lyfter och trycker; räcker fram biten på samma sätt
  lag({ ...L.POSER.haller, rikt: 1, armar: [0, 4 + 26 * spadLyft(t)], upp: -0.4 }, bump(SP_TA - 0.45, SP_NER + 0.7, t, 0.35)); for (const q of TAG.flat()) p.strack -= 0.05 * bump(q - 0.04, q + 0.28, t, 0.12);
  if (t >= S('39')) lag({ ...L.POSER.haller, rikt: 1, armar: [0, 2 + 12 * bump(GIV - 0.6, GIV + 0.6, t, 0.4)], upp: -0.4 }, 1 - mjuk((t - GIV - 0.3) / 0.4));
  if (id === '12') { const a = mjuk((tl - 1.0) / 0.3) * (1 - mjuk((tl - 2.4) / 0.3)); f.titt = [lerp(-14, -15, a), lerp(14, -2, a)]; }
  if (['07', 'g0', '27', '44'].includes(id)) [f, p] = nick(f, p, t - SV(id)); if (id === '09') [f, p] = nick(f, p, tl - 0.5); if (id === '19') [f, p] = nick(f, p, t - SV('19')); if (id === '39') [f, p] = nick(f, p, t - SV('39') - 0.6);
  // klapp, klapp: tassarna framför magen ner mot jorden
  if (id === '13') { const k = bump(M('13') - 0.45, M('13') + 1.35, t, 0.3), ned = Math.max(...TACKT.map(a => bump(a - 0.22, a + 0.2, t, 0.18))); lag({ ...L.POSER.huka, fram: [1, 1], armar: [-100, -100], klapp: 110, armY: 60 + 70 * ned, strack: -0.1 - 0.07 * ned, upp: -0.6 }, k); }
  if (id === '14') { lag(L.POSER.huka, bump(S('14') + 0.2, S('14') + 2.2, t, 0.4)); p.oron = [14, 14]; if (t > M('14') + 0.2) [f, p] = L.skakaHuvud(f, p, t - M('14') - 0.2); }
  if (['15', '17'].includes(id)) lag(L.POSER.upp, 0.8 * k0);
  if (id === '16') { const k = mjuk((tl - 0.3) / 0.4); lag({ ...L.POSER.upp, armar: [0, 58] }, k); }
  if (id === '18') { const nos = DT[1], a = mjuk((t - nos) / 0.15); lag(L.POSER.upp, 1 - a); f.titt = [0, lerp(-15, 14, a)]; f = L.blanda(f, 'fnissig', 0.9 * mjuk((t - SV('18') + 0.1) / 0.3)); if (f.glad[0] > 0.5) f.titt = [0, 0]; p.strack -= 0.05 * bump(nos, nos + 0.35, t, 0.12); }
  if (['19', '20', '21'].includes(id)) lag({ ...L.POSER.ner, luta: 3, boj: 4 }, id === '19' ? mjuk((tl - 0.9) / 0.5) : 1);
  if (id === '22') { const g = bump(S('22') + 2.9, S('22') + 4.4, t, 0.35); f = { ...f, mun: [10 + 12 * g, 13 + 12 * g, 0, 461], lock: [0.66 + 0.3 * g, 0.66 + 0.3 * g] }; p.strack += 0.03 * g; }
  // vaknar långsamt: hukar och blundar, kisar, blinkar, gäspar och sträcker på sig, glad
  if (id === '23') { const w = t - SOVER[1], lock = w < 0.5 ? 1 : w < 1.5 ? lerp(1, 0.5, mjuk((w - 0.5) / 0.7)) + 0.4 * bump(1.0, 1.5, w, 0.2) : lerp(0.5, 0, mjuk((w - 1.5) / 0.9)), g = bump(2.3, 3.7, w, 0.4), v = mjuk((w - 3.6) / 0.5);
    f = L.blanda(f, 'somnig', 1 - v); f.lock = [lock, lock].map(a => Math.max(a, 0.9 * g)); if (g > 0) f.mun = [10 + 12 * g, 13 + 12 * g, 0, 461]; lag(L.POSER.huka, 0.9 * (1 - mjuk((w - 0.7) / 1.4))); lag(L.POSER.strack, bump(2.3, 4.3, w, 0.6)); p.strack += 0.03 * g; }
  // greppet
  const g = greppet(t);
  if (g) { const [m, a, upp, b, satt] = g, k = satt === 'drar' ? mjuk((t - a) / 0.35) : 1, u = upp ? mjuk((t - upp) / 0.4) : 0, hall = satt === 'drar' ? u : 1;
    const gung = satt === 'drar' && !upp ? 0.5 - 0.5 * Math.cos(2 * Math.PI * k01((t - M('32')) / LN(32)) * 3) : satt === 'drar' ? (0.5 - 0.5 * Math.cos(2 * Math.PI * k01((t - DRAG(m, a, upp)) / (upp - DRAG(m, a, upp))) * 2)) * (1 - u) : 0;
    const stor = m === 2, famn = stor && hall;
    lag({ ...L.POSE0, fram: [1, 1], armar: [-112, -112], klapp: lerp(148, stor ? 92 : 146, hall), strack: lerp(-0.13 + 0.07 * gung, 0, hall), bred: 0.04 * (1 - hall), sank: lerp(26, 0, hall), upp: lerp(-0.9, 0, hall) }, k);
    if (famn > 0) p = { ...p, ben: [40 * famn, 40 * famn], benY: [-40 * famn, -40 * famn], sank: 48 * famn, bred: 0.03 * famn };
    if (satt === 'ater') { const tu = Math.max(...TUGGA.map(x => bump(x - 0.15, x + 0.25, t, 0.15))), mu = mjuk((t - MUMS) / 0.25) * (1 - mjuk((t - S('40b')) / 0.3)); f = mu > 0 ? L.blanda(f, 'mums', mu) : { ...f, mun: [10 + 8 * tu, 6 + 9 * tu, 0, 455], streck: 1 - tu }; p.luta = (p.luta || 0) - 2 * tu; } }
  // dimper ner på rumpan
  { const k = t >= S('33') + 0.3 && t < S('36') + 0.1 ? mjuk((t - S('33') - 0.35) / 0.25) * (1 - mjuk((t - S('36') + 0.35) / 0.4)) : 0; lag(L.POSER.sitter, k); if (id === '33') p.strack -= 0.07 * bump(S('33') + 0.58, S('33') + 0.95, t, 0.15); }
  if (['34', '35'].includes(id)) { p.upp = -0.8 * k0; p.oron = [8 * k0, -4 * k0]; }
  for (const [a, d, stor] of VINKAR) [f, p] = vink(f, p, t - a, d, !!stor);
  for (const [a, d, , , n] of HOPP) if (n) lag(L.POSER.huka, 0.45 * bump(a - 0.18, a + 0.03, t, 0.1) + 0.3 * bump(a + d - 0.02, a + d + 0.2, t, 0.08));
  return [renaOgon(BL, f, t, true), p];
}
const PUFFT = [...TAG.flatMap((a, i) => a.map(q => [q + 0.05, HAL[i][0]])), [S('34') + 0.6, HAL[2][0]], [S('34') + 1.15, HAL[2][0]]];
const spadLyft = t => Math.max(...TAG.flatMap(([a, b]) => [bump(a - 0.5, a, t, 0.2), bump(a + 0.1, b, t, 0.18), bump(b + 0.2, b + 1.0, t, 0.2)]), ...HOPP.slice(2, 5).map(([a, d]) => 0.6 * bump(a - 0.1, a + d + 0.1, t, 0.15)));
const DRAG = (m, a, upp) => m === 2 ? M('36') : upp - LN(m ? 30 : 28) + 0.45;
const DT = [S('18') + 0.35, S('18') + 1.2];   // droppen på nosen: börjar, landar

// ---- kontakt i riggen (066): allt i .figuren:s koordinater ----
const CTM = el => DOMMatrix.fromMatrix(el.getCTM()), iK = el => CTM(KROPPG).inverse().multiply(CTM(el));
const synligArm = n => [...KROPPG.querySelectorAll(':scope > .arm-' + n)].find(g => g.getAttribute('opacity') !== '0');
const tassK = n => { const a = synligArm(n) || synligArm(n === 'l' ? 'r' : 'l'), q = iK(a).transformPoint(new DOMPoint(...window.HAND[n])); return [q.x, q.y]; };
function iBild(W) { mus.updateMatrixWorld(true); const z = mus.position.z, c = cam.position, u = (z - c.z) / (W.z - c.z), l = mus.worldToLocal(c.clone().add(W.clone().sub(c).multiplyScalar(u)));
  const q = CTM(KROPPG).inverse().multiply(CTM(G)).transformPoint(new DOMPoint(512 + l.x / EN, FOT - l.y / EN)); return [q.x, q.y]; }
const varld = q => { const p = CTM(G).inverse().multiply(CTM(KROPPG)).transformPoint(new DOMPoint(...q)); mus.updateMatrixWorld(true); return mus.localToWorld(v3((p.x - 512) * EN, (FOT - p.y) * EN, 0.006)); };
const matris = (x, y, v, sk, px, py) => `translate(${x} ${y}) rotate(${v}) scale(${sk}) translate(${-px} ${-py})`;

function ritaMus(t) {
  const q = musPos(t); mus.position.set(q.x, YTA + q.y, q.z); FIG.y = YTA + q.y;
  let [f, p] = musen(t); L.rita(G, f, p);
  G.querySelectorAll('.morot').forEach(e => e.setAttribute('display', 'none')); G.querySelector('.famnklipp').removeAttribute('clip-path');
  const g = greppet(t); window.INFO = { t, q };
  mus.material.depthTest = !(g && g[4] === 'drar'); mus.renderOrder = mus.material.depthTest ? 0 : 5;   // klumparna och jorden bakom hålet får inte ligga över moroten i riggen
  MOROT.forEach(m => m.material.clippingPlanes = null); LIP.visible = false;
  if (g) { const [m, a, upp, b, satt] = g, B = MB[m], u = satt === 'drar' ? (upp ? mjuk((t - upp) / 0.4) : 0) : 1, k = satt === 'drar' ? mjuk((t - a) / 0.35) : 1, hx = HAL[m][0];
    const sk = B.h / B.c.height / EN, gp = [B.c.width / 2, B.c.height * (1 - B.kropp) * 0.55];   // greppet: mitt på blasten
    const lyft = LYFT(m, t, g), bot = v3(hx, MARK + H - KROPP[m] + lyft, ZM), top = bot.clone().setY(bot.y + B.h), gW = bot.clone().lerp(top, 1 - gp[1] / B.c.height);
    const im = G.querySelector('.m' + m); im.setAttribute('display', 'inline');
    if (u < 1) { const mal = iBild(gW), h = (tassK('l')[1] + tassK('r')[1]) / 2; p = { ...p, armY: (p.armY || 0) + Math.max(-40, Math.min(190, mal[1] - h)) * k * (1 - u) }; L.rita(G, f, p); }
    const A = iBild(bot), T = iBild(top), gA = iBild(gW), l = tassK('l'), r = tassK('r'), mitt = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2];
    const skA = Math.hypot(T[0] - A[0], T[1] - A[1]) / B.c.height, vA = Math.atan2(T[0] - A[0], A[1] - T[1]) * 180 / Math.PI;
    // målet i handen: små: blasten mellan tassarna, kroppen hänger; stora: kroppen i famnen, snett; äter: spetsen vid munnen
    const C = B.c.width / 2, kh = B.c.height, sp = DELAD(MB[2]), ned = mjuk((t - S('40b') - 0.1) / 0.6), hP = satt === 'ater' ? { p: [C, sp * 0.985], at: [mitt[0] + 4 - 52 * ned, 478 + 96 * ned], v: 138 - 34 * ned } : m === 2 ? { p: [C, kh * (1 - B.kropp * 0.55)], at: [mitt[0] - 4, mitt[1] + 24], v: 80 } : { p: gp, at: mitt, v: 6 };
    const at = [lerp(gA[0], hP.at[0], u), lerp(gA[1], hP.at[1], u)], pv = [lerp(gp[0], hP.p[0], u), lerp(gp[1], hP.p[1], u)];
    im.setAttribute('transform', matris(at[0], at[1], lerp(vA, hP.v, u), lerp(skA, sk, u), pv[0], pv[1]));
    if (m === 2) { im.setAttribute('href', t >= KNACK ? HALVURL : HELURL); if (t >= KNACK && satt !== 'ater') { const k = reser((t - KNACK) / 0.35), b = G.querySelector('.mbit'); b.setAttribute('display', 'inline'); b.setAttribute('transform', matris(at[0] - 34 * k, at[1] + 4 * k, hP.v + 13 * k, sk, pv[0], pv[1])); } }
    if (u < 0.5) { LIP.visible = satt === 'drar'; const c = iBild(v3(hx, YTA, ZM)), h = iBild(v3(hx + HAL[m][1], YTA, ZM)), n = iBild(v3(hx, YTA, ZM + 0.026)); $('jordrekt').setAttribute('height', 3000 + n[1]);
      for (const [k, v] of Object.entries({ cx: c[0], cy: c[1], rx: Math.abs(h[0] - c[0]), ry: n[1] - c[1] })) $('jordhal').setAttribute(k, v); G.querySelector('.famnklipp').setAttribute('clip-path', 'url(#jordklipp)'); MOROT[m].material.clippingPlanes = [KLIPP]; }
    if (satt === 'ater') { const n = TUGGA.filter(x => t >= x + 0.1).length; $('bett').innerHTML = '<rect width="3000" height="3000" fill="#fff"/>' + [[C - 24, sp, 0.07], [C + 26, sp * 0.97, 0.07]].slice(0, n).map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr * kh}" fill="#000"/>`).join(''); im.setAttribute('mask', 'url(#bett)'); } else im.removeAttribute('mask');
    window.INFO = { ...window.INFO, morot: m, tass: [l, r].map(x => x.map(Math.round)), mal: gA.map(Math.round), armY: p.armY, u }; }
  // påsen i handen: tassen i påsens nedre vänstra del; tippas ner mot hålet, skakas på rad 12
  const ph = G.querySelector('.pasehand'), pt = paseHand(t); ph.setAttribute('visibility', pt && t < pt[1] ? 'visible' : 'hidden');
  if (pt) { const h = tassK('l'), s = SADD.find(x => t < x.plopp + 0.6) || SADD[2], tp = bump(s.tipp - 0.1, s.plopp + 0.4, t, 0.45), sk = t > S('12') + 1.2 && t < S('12') + 2.5 ? 6 * Math.sin((t - S('12')) * 14) : 0;
    ph.setAttribute('transform', matris(h[0] + 6, h[1], -100 * tp + sk - 4, PSK, PO.width * 0.52, PO.height * 0.62)); }
}
const HELURL = G.querySelector('.m2').getAttribute('href'), HALVURL = HALV.toDataURL();
// spaden och biten i höger tass: från marken till tassen, och ner igen
// mullvadens rörelser: gräver, blinkar mot ljuset, vinkar hej, knuffar, tar emot biten, äter, vinkar hej då
function mullen(t, kn) {
  const A = S('35'), r = { arm: [-75, -75], nos: [0, 0], tryck: 0.012 * Math.sin(t * 2.6) }, mot = (arm, k) => r.arm = r.arm.map((a, i) => lerp(a, arm[i], k)), ser = (x, y, k) => { r.nos = [lerp(r.nos[0], x * 1.3, k), lerp(r.nos[1], y * 1.2, k)]; };
  mot([-50 + 45 * Math.sin(t * 9), -50 - 45 * Math.sin(t * 9)], 1 - mjuk((t - A - 1.5) / 0.4));
  ser(-9, -9, mjuk((t - A - 1.9) / 0.4) * (1 - mjuk((t - S('38')) / 0.3))); ser(-10, 0, bump(S('39') + 1.0, GIV + 0.9, t, 0.4)); ser(-9, -3, bump(M('43') + ORD.mull, E('43'), t, 0.4));
  r.nos = [r.nos[0] + 5 * Math.sin(t * 15) * Math.max(bump(A + 2.3, A + 3.2, t, 0.2), bump(S('39') + 1.0, S('39') + 1.6, t, 0.2), bump(GIV + 0.5, GIV + 1.3, t, 0.2)), r.nos[1]];
  mot([r.arm[0], 22 + 17 * Math.sin(t * 8)], bump(E('35') - 0.9, E('35') + 1.1, t, 0.3)); mot([r.arm[0], 22 + 17 * Math.sin(t * 8)], bump(M('43') + ORD.mull + 0.2, E('43') + 0.1, t, 0.3));
  mot([38, 38], kn); r.tryck += 0.06 * bump(M('36') + ORD.knuff, M('36') + ORD.knuff + 0.5, t, 0.15) - 0.03 * kn;
  mot([-8, -60], bump(GIV - 0.7, GIV + 0.35, t, 0.35)); const hall = mjuk((t - GIV - 0.2) / 0.45) * (1 - mjuk((t - MUMS - 1.2) / 0.5)); mot([-166, -166], hall);
  if (t >= GIV + 0.45 && t < MUMS + 0.9) { r.bit = SPETS; r.bitH = BITH; r.tuggor = TUGGA.filter(x => t >= x + 0.1).length; } if (t >= MUMS + 0.9) r.bit = null;
  const tu = Math.max(...TUGGA.map(x => bump(x - 0.18, x + 0.22, t, 0.14))); r.mun = Math.max(tu, 0.5 * bump(GIV - 0.1, GIV + 0.5, t, 0.2), 0.7 * bump(A + 1.6, A + 2.2, t, 0.2)); if (t > MUMS && t < MUMS + 0.9) { r.mun = 0.12 + 0.1 * Math.sin(t * 14); }
  return r;
}
// biten på väg från musens tass till mullvadens
function ritaBit(t) { const u = mjuk((t - GIV) / 0.45); if (t < GIV || u >= 1) return; const h = varld(tassK('r')); BIT.satt(lerp(h.x + BITH * 0.8, HAL[2][0], u), lerp(h.y - MARK - BITH * 0.3, 0.178 + MULL_H * (897 - 352) / 881 - BITH, u), lerp(0.02, ZM, u), 1.26 * (1 - u)); }
function ritaTass(t) {
  const sp = G.querySelector('.spade'), bi = G.querySelector('.bit'), iH = t >= SP_TA && t < SP_NER; sp.setAttribute('visibility', iH ? 'visible' : 'hidden'); bi.setAttribute('visibility', t >= S('39') && t < GIV ? 'visible' : 'hidden'); const h = tassK('r');
  if (iH) { const k = mjuk((t - SP_TA) / 0.35), [x, z] = SP0, g = iBild(v3(x, YTA - SPN + SPH * 0.62, z)); sp.setAttribute('transform', matris(lerp(g[0], h[0], k), lerp(g[1], h[1], k), (-34 - 20 * spadLyft(t)) * k, SPH / EN / SPB.height, SPB.width / 2, SPB.height * 0.38)); }
  if (t >= SP_NER && t < SP_NER + 0.6) { const r = matris(h[0], h[1], -34, SPH / EN / SPB.height, SPB.width / 2, SPB.height * 0.38); sp.setAttribute('transform', r); const w = varld((a => [a.x, a.y])(iK(sp).transformPoint(new DOMPoint(SPB.width / 2, SPB.height * 0.985)))), u = mjuk((t - SP_NER) / 0.55); SPADE.satt(lerp(w.x, SP1[0], u), lerp(w.y - MARK, H - SPN, u) + 0.05 * Math.sin(Math.PI * u), lerp(w.z, SP1[1], u), 34 * Math.PI / 180 * (1 - u)); }
  if (t >= S('39') && t < GIV) bi.setAttribute('transform', matris(h[0] + 4, h[1] - 4, -72, BITH / EN / SPETS.height, SPETS.width / 2, SPETS.height * 0.16));
}
const LYFT = (m, t, [, a, upp, , satt]) => { if (satt !== 'drar') return 0; let y = 0; if (upp == null) return 0.002 * Math.sin((t - M('32')) * 8) * bump(M('32'), E('32'), t, 0.2);
  if (m === 2) { y = 0.02 * (mjuk((t - M('36') - ORD.knuff - 0.5) / 0.3) + mjuk((t - M('37')) / 0.3)); } else y = 0.005 * (1 - Math.cos(2 * Math.PI * 2 * k01((t - DRAG(m, a, upp)) / (upp - DRAG(m, a, upp))))); return y + (KROPP[m] + 0.02) * mjuk((t - upp) / 0.28); };

// påsen ställs ner (slutet av rad 12): från handen rakt ner på jorden, lite bakåt
function paseNer(t) { const P = paseHand(t); if (!P || t < P[1]) return; const im = G.querySelector('.pasehand'), w = varld((a => [a.x, a.y])(iK(im).transformPoint(new DOMPoint(PO.width / 2, PO.height * 0.985)))), u = mjuk((t - P[1]) / 0.5), mal = P[3]; PASEO.satt(lerp(w.x, mal[0], u), lerp(w.y - MARK, H, u), lerp(w.z - 0.03, mal[1], u), 0.07 * (1 - u)); }
// ---- var morötterna ligger när de inte är i handen: [x, y, z, lut] från tiden ----
const LAGD = [[[S('30') + 0.05, [0, H + 0.016, 0.085, 1.4], [HAL[0][0], H + 0.02, 0.016, 0.1]]], [[S('32') + 0.05, [0.26, H + 0.02, 0.085, 1.4], [HAL[1][0], H + 0.012, 0.016, 0.1]]], [[S('39'), [0.17, H + 0.026, -0.15, 1.42]], [RESER, [0.17, H + 0.026, -0.15, 1.42]]]];

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t); for (const k of ORDNING) stall(k, FALL.e(k, t));
  for (const k of SAKER) k.visible = false; const e = ladE(t), oppet = e > 0.9;
  J.fall(e); J.lucka(lucka(t));
  HAL.forEach((h, i) => { const k = Math.max((0.5 * mjuk((t - TAG[i][0]) / 0.15) + 0.5 * mjuk((t - TAG[i][1]) / 0.15)) * (1 - mjuk((t - TACKT[i === 1 ? 0 : 1] + 0.05) / 0.25)), mjuk((t - VAXER[i]) / 0.2)), u = 1 - k; J.klumpar[i].visible = k > 0.02; J.klumpar[i].scale.y = k; J.klumpar[i].position.y = (H + 0.003) * (1 - k); J.lock[i].visible = u > 0.02; J.lock[i].scale.set((h[1] + 0.006) * u, 0.031 * u, 1); });
  // jorden rör sig (rad 34)
  J.klumpar[2].position.y += 0.005 * Math.abs(Math.sin(t * 13)) * bump(S('34') + 0.3, S('34') + 1.8, t, 0.2);
  { const pf = PUFFT.find(([a]) => t > a && t < a + 0.55); PUFF.forEach((d, i) => { d.visible = !!pf; if (!pf) return; const w = (t - pf[0]) / 0.55, s = i % 2 ? 1 : -1; d.position.set(pf[1] + s * (0.03 + 0.05 * w) * (0.7 + 0.1 * i), YTA + 0.07 * Math.sin(Math.PI * w), ZM + 0.02 - 0.01 * i); }); }
  // ljuset: natt och morgon
  const n = natt(t); hemi.intensity = lerp(HEMI, 1.35, n); ljus.intensity = lerp(LJUS, 0.9, n); hemi.color.copy(DAG[0]).lerp(NATT[0], n); ljus.color.copy(DAG[1]).lerp(NATT[1], n).lerp(GRY, 0.55 * bump(S('23') + 1.2, S('23') + 7, t, 2)); SOLEN.position.z = SOL0 - 1.1 * mjuk(n);
  ritaSol(t); U.MOLNEN.forEach(o => o.m.position.x = o.x + 0.03 * Math.sin(t * 0.1 + o.i * 2));
  // påsen
  if (oppet && (t >= S('13') || t >= PASETID[0][2] && t < PASETID[1][0])) { const [x, z] = t >= S('13') && t < S('15') + 0.9 ? PASEPOS2 : PASEPOS; PASEO.satt(x, H, z); }
  if (oppet && (t < SP_TA || t >= SP_NER + 0.6)) { const [x, z] = t < SP_TA ? SP0 : SP1; SPADE.satt(x, H - SPN, z); }
  if (oppet && t < PASE_TA && t > DP.rit[0] - 0.5) { PASE.satt(PASEPOS[0], H, PASEPOS[1]); PASE.visible = t > DP.fyll[1] - 0.15; PASE.scale.setScalar(1); }
  // molnet
  if (t > DM.rit[0] - 0.5 && oppet) { const u = mjuk((t - S('19') - 0.4) / 3), fram = mjuk((t - S('17')) / 1.6) * (1 - mjuk((t - S('22')) / 1)), hd = bump(S('42') + 0.8, S('42') + 3, t, 0.4);
    MOLN.satt(lerp(MOLNPOS[0], 0.02, u), lerp(MOLNPOS[1] - 0.05, 0.84, u) + 0.006 * Math.sin(t * 1.3) + 0.02 * hd * Math.abs(Math.sin((t - S('42')) * 4)), lerp(MOLNPOS[2], -0.2, u)); MOLN.visible = t > DM.fyll[1] - 0.15; MOLN.material.color.setScalar(1 - 0.16 * bump(S('17'), S('19') + 1, t, 1)); }
  // regnet
  const rk = bump(S('17') + 0.9, S('19') + 0.3, t, 0.5), topp = MARK + MOLNPOS[1] - 0.02;
  for (const o of REGN) { const u = (t / 0.85 + o.fas) % 1; o.d.visible = rk > 0.5 + 0.49 * (o.fas - 0.5); o.d.position.set(o.x, lerp(topp, YTA + 0.006, u), o.z); }
  FLACK.forEach((f, i) => { const k = mjuk((t - S('17') - 1.4 - 0.5 * i) / 2.5) * (1 - mjuk((t - S('23') - 2) / 3)); f.visible = k > 0.01 && oppet; f.scale.set(0.3 + 0.7 * k, 0.6 * (0.3 + 0.7 * k), 1); f.material.opacity = 0.5 * k; });
  // fröna under jorden
  const sov = t >= S('19') && t < S('24'), vak = t - M('21'), RT0 = M('21') + ORD.rot;
  FRO.forEach((m, i) => { if (!sov) return; const mitt = i === 1, u = mitt ? mjuk((t - RT0) / 3.6) : 0.62 * mjuk((t - RT0 - [2.4, 0, 2.8][i]) / 2.2), ror = mitt ? bump(S('21') + 1.1, S('21') + 2.1, t, 0.25) : 0, v = mjuk((t - RT0) / 0.8) * (1 - mjuk((t - RT0 - 3.4) / 1.2));
    const oppen = mitt ? Math.max(0, 0.42 * bump(0.15, 1.05, vak, 0.35), mjuk((vak - 1.15) / 0.8) * (1 - bump(2.9, 3.1, vak, 0.08) - bump(5.0, 5.2, vak, 0.08))) : 0;
    if (mitt) { const le = mjuk((vak - 1.6) / 0.8), n = [oppen, le].map(a => a.toFixed(2)).join(); if (n !== FROD.n) { FROD.n = n; fro(FROD[1], oppen, le); m.material.map.needsUpdate = true; } }
    const sq = mitt ? 0.1 * bump(S('21') + 1.08, S('21') + 1.36, t, 0.12) : 0, stracker = mitt ? 0.06 * bump(1.3, 2.3, vak, 0.4) : 0;
    m.satt(HAL[i][0], 0.088, ZM, 0.07 * ror * Math.sin(t * 13) + (mitt ? 0.05 * v * Math.sin(t * 3.2) : 0)); m.scale.set(1 + 0.02 * Math.sin(t * 1.8 + i) + sq * 0.7 - stracker * 0.5, 1 + 0.03 * Math.sin(t * 1.8 + i) - sq + stracker, 1);
    if (u > 0.004) { rot(ROTD[i], u, 7 * Math.sin(t * 2.4 + i) * (0.35 + 0.65 * v)); ROT[i].material.map.needsUpdate = true; ROT[i].satt(HAL[i][0], 0.094 - ROT_H, ZM - 0.004); } });
  { const u = k01((t - S('21') - 0.3) / 0.8); FRODROPPE.visible = t > S('21') + 0.3 && u < 1; FRODROPPE.position.set(HAL[1][0], MARK + lerp(0.185, 0.134, u), ZM + 0.012); }
  // fröet ur påsen
  { const s = SADD.find(x => t >= x.slapp && t < x.plopp + 0.02); if (s) { const i = SADD.indexOf(s), u = (t - s.slapp) / (s.plopp - s.slapp), a = [HAL[i][0] - (i === 2 ? 0.05 : 0.02), H + 0.085, 0.03]; FALLFRO.satt(lerp(a[0], HAL[i][0], mjuk(u * 1.3)), lerp(a[1], -0.03, u * u), lerp(a[2], ZM, k01(u * 2)), 0); } }
  // mullvaden: under, knuffar, uppe
  { const i = 2, A = S('35'), UP = S('39') + 0.2, NER = E('43') - 0.2, hu = mjuk((t - UP) / 0.8) * (1 - mjuk((t - NER) / 0.9)), sy = t >= S('34') + 1.8 && t < S('44') + 0.5;
    if (sy && oppet) { const kn = Math.max(bump(M('36') + ORD.knuff + 0.4, E('36') + 0.3, t, 0.25), bump(M('37') - 0.2, E('37'), t, 0.3));
      const steg = 0.02 * (mjuk((t - M('36') - ORD.knuff - 0.5) / 0.3) + mjuk((t - M('37')) / 0.3)) * (t < S('38') ? 1 : 0);
      ritaMull(mullen(t, kn), MC); MULL.material.map.needsUpdate = true; HOG.satt(HAL[i][0], 0, ZM - 0.012); HOG.scale.y = Math.max(0.12, lerp(0.12 + steg * 10, 1.75, hu));
      MULL.satt(HAL[i][0], Math.max(0.004, lerp(0.004 + steg, 0.178, hu)), ZM - 0.006, 0.035 * Math.sin(t * 2.1) * bump(A + 1.6, NER, t, 0.5)); } }
  // morötterna
  const g = greppet(t);
  MOROT[2].material.map = MOROT[2].material.emissiveMap = t >= S('39') ? HALVT : MB[2].map;
  MOROT.forEach((m, i) => { m.scale.setScalar(1); if (t < VAXER[i] || !oppet) return; const hand = g && g[0] === i, uppe = hand && (g[4] !== 'drar' || (g[2] && t > g[2] + 0.06)); if (uppe) return; const l = LAGD[i].findLast(x => t >= x[0]);
    if (hand) { m.satt(HAL[i][0], H - KROPP[i] + LYFT(i, t, g), ZM); return; }
    if (l) { const w = l[2] ? mjuk((t - l[0]) / 0.45) : 1, [x, y, z, v] = l[1].map((b, j) => l[2] ? lerp(l[2][j], b, w) : b), st = i === 1 ? 0.03 * bump(M('43'), M('43') + 1.4, t, 0.2) * Math.abs(Math.sin((t - M('43')) * 6)) : 0; m.satt(x, y + st, z, v); return; }
    const v = reser((t - VAXER[i]) / 0.6), st = (ENG ? ORD.storlek : [1.15, 1.75, 2.35])[i] + M('26') - 0.1; m.satt(HAL[i][0], H - KROPP[i] - (MB[i].h - KROPP[i]) * (1 - v), ZM, i === 2 ? 0.06 * Math.exp(-2 * Math.max(0, t - S('33'))) * Math.sin((t - S('33')) * 12) * (t > S('33') ? 1 : 0) : 0); m.position.y += 0.012 * bump(st, st + 0.35, t, 0.15); });
  SKIM.visible = t > E('25') + 2.5 && t < S('27'); SKIM.material.opacity = (t < S('26') ? 0.45 : 1) * (0.75 + 0.25 * Math.sin(t * 4)) * bump(E('25') + 2.5, S('27'), t, 0.3);
  // musen
  ritaMus(t); ritaTass(t); if (oppet) paseNer(t); ritaBit(t); const me = FALL.e(FIG, t, 1); FIG.y = lerp(SIDA + 0.004, FIG.y, me); vik(FIG, me); mus.visible = t >= S('06') + 0.25 && !sover(t) && me > 0.01; if (sover(t)) { SOV.satt(musPos(t).x, H, MUSZ); const b = Math.max(bump(E('23') - 0.35, E('23') + 0.1, t, 0.18), bump(E('23') + 0.2, SOVER[1] + 0.2, t, 0.25)), a = 0.012 * Math.sin(t * 1.9); SOV.scale.set(1 + a + 0.02 * b, 1 + a - 0.06 * b, 1); }
  const q = musPos(t); FLIK.visible = (mus.visible || SOV.visible) && t > HOPP[0][0] + 0.3 && t < STANG; FLIK.position.set(q.x, YTA + 0.0016, q.z + 0.004); FLIK.scale.set(SOV.visible ? 1.5 : 1 - 4 * q.y, 1, 1);
  { const P = PASEO.visible ? PASEO : PASE; PFLIK.visible = P.visible && t < STANG && !PASETID.some(q => t >= q[1] && t < q[1] + 0.4); PFLIK.position.set(P.position.x, YTA + 0.0016, P.position.z + 0.004); }
  // droppen på nosen
  { const nos = varld(iK(G.querySelector('.drag')).transformPoint(new DOMPoint(512, 428)).toJSON ? (() => { const a = iK(G.querySelector('.drag')).transformPoint(new DOMPoint(512, 416)); return [a.x, a.y]; })() : [512, 428]), u = (t - DT[0]) / (DT[1] - DT[0]); DROPPE.visible = u > 0 && u < 1; DROPPE.position.set(nos.x, lerp(YTA + 0.46, nos.y, u * u), nos.z + 0.012);
    STANK.forEach((d, i) => { const w = (t - DT[1]) / 0.4; d.visible = w > 0 && w < 1; d.position.set(nos.x + (i ? 1 : -1) * 0.03 * w, nos.y + 0.02 * Math.sin(Math.PI * w) - 0.012 * w, nos.z + 0.012); d.scale.setScalar(1 - w * 0.6); }); }
  // boken stängs: sakerna fälls med lådan
  if (t >= STANG) for (const k of SAKER) if (k.visible) { const fe = 1 - mjuk((t - STANG - 0.3) / 0.4); k.rotation.x = Math.PI / 2 * (1 - fe); k.position.y = MARK + 0.004 + (k.position.y - MARK) * fe; if (k === MOLN) k.visible = fe > 0.02; if (fe < 0.02) k.visible = false; } else k.rotation.x = 0; else for (const k of SAKER) k.rotation.x = 0;
  await FIG.textur(t); DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = marken(t) + KR.rita(t); const G1 = (t0, p, r, k) => KR.glimt(t, t0, p, r, k);
  ov += G1(M('05') + ORD.morot, v3(PASEPOS[0], YTA + 0.06, PASEPOS[1]), 60, 4) + G1(M('26'), v3(HAL[2][0], YTA + 0.05, ZM), 70, 4) + zzz(t) + kritanHej(t);
  $('ov').innerHTML = ov; DOF.komp.render();
}
let solN = ''; function ritaSol(t) { const r = v => Math.round(v * 12) / 12, g = r(0.6 * Math.max(bump(M('16') - 0.3, E('16') + 1.2, t, 0.6), bump(M('42') + ORD.sol, E('42') + 0.8, t, 0.5))), v = r(bump(E('42') - 0.2, E('42') + 0.8, t, 0.25)), b = r(0.6 * bump(0, 0.26, t % 4.3, 0.11)), n = [g, v, b].join(); if (n === solN) return; solN = n;
  SOLEN.material.map.image = U.solMin({ glad: g, blink: [Math.max(b, 0.12 * v), Math.max(b, v)] }); SOLEN.material.map.needsUpdate = true; }
const SOL0 = SOLEN.position.z;
// räkna hålen: 1, 2, 3 på framsidan rakt under varje hål, på orden "ett", "två", "tre". Studsar till på rad när alla är grävda
const ORDT = ['g1', 'g2', 'g3'].map((id, i) => M(id) + ORD.hal[i]), RAKNAT = S('g4') + 1.7;
function marken(t) { if (t < ORDT[0] - 0.5 || t > S('10')) return ''; return HAL.map(([x], i) => { const hopp = 0.026 * Math.sin(Math.PI * k01((t - RAKNAT - 0.3 * i) / 0.36)), p = v3(x, MARK + 0.088 + hopp, 0.13), [X, Y] = KR.skarm(p), [, Y2] = KR.skarm(p.clone().add(v3(0, 0.1, 0)));
  return klistermarke(t, { x: X, y: Y, d: Math.abs(Y - Y2), t0: ORDT[i], t1: S('g4') + 3.3, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); }).join(''); }
function zzz(t) { if (t < SOVER[0] + 0.6 || t > E('23') - 0.3) return ''; const [x, y] = KR.skarm(v3(musPos(t).x + 0.07, YTA + 0.2, MUSZ)); return [0, 1, 2].map(i => { const u = ((t - SOVER[0]) / 3 + i / 3) % 1, s = 40 + 44 * u; return `<text x="${x + 90 * u + 14 * Math.sin(u * 6)}" y="${y - 190 * u}" font-family="Fredoka, sans-serif" font-weight="700" font-size="${s}" fill="#fff" stroke="#4a5a8c" stroke-width="3" paint-order="stroke" opacity="${(bump(0, 1, u, 0.25) * (1 - mjuk((t - E('23') + 1) / 0.7))).toFixed(2)}">z</text>`; }).join(''); }
// kritan kommer fram på hejdåt (066)
function kritanHej(t) { if (RD.PL) return ''; const a = S('44') + 0.1, b = S('45') - 0.5; if (t < a || t > b + 0.7) return ''; const [x, y] = KR.skarm(v3(musPos(t).x + 0.2, YTA + 0.24, 0)), k = Math.max(1 - mjuk((t - a) / 0.7), mjuk((t - b) / 0.7)), n = bump(a + 0.8, b, t, 0.3);
  return kritaBild(lerp(x, 2150, k) + 8 * Math.sin(t * 1.9), lerp(y, 40, k) - 70 * Math.sin(Math.PI * k) + 12 * n * Math.abs(Math.sin((t - a) * 4)), { s: KRITAN.SKALA_SCEN * 1.25, v: KRITAN.VINKEL_VANTAR + 10 * n * Math.sin((t - a) * 8) }); }

// ---- kameran ----
satt(PARM[1]); scen.updateMatrixWorld(true);
// bara ?short (stående, 2026-12-29): [filmtid, x, bak, upp], se sikte i uppslag.js
const SIKTE = [[102.3, 0.5, 2, 0.01], [103.9, 0.515, 2.1, 0.08], [110.3, 0.51, 2.1, 0.08], [110.9, 0.53, 1.65, 0.02], [119.5, 0.53, 1.65, 0.02], [121.5, 0.5, 1.55], [125.5, 0.5, 1.55],
  [126.5, 0.33, 1.7], [128.3, 0.18, 1.7], [130.5, 0.18, 1.7], [131.8, 0.5, 2.1, -0.03], [132.6, 0.5, 1.9], [133.8, 0.5, 0.85], [136, 0.5, 0.85], [137.8, 0.5, 1.2], [145, 0.5, 1.2],
  [212, 0.58, 1.6], [226, 0.58, 1.6], [227.2, 0.5, 1.2], [229.8, 0.5, 1.2], [231, 0.6, 1.6], [241.8, 0.6, 1.6], [243, 0.47, 1.6], [249, 0.47, 1.6]];
const KAM = kamera(cam, VY, { fovGlid: true, sikte: SIKTE, blur: n => /nara|pase|fron/.test(n) ? 0.005 : /mus|hal|mull|tre|under/.test(n) ? 0.0035 : 0.002 }), KLIPPS = new Set(['24', '30', '32', '39', '39b', '40', '43']);
KAM.oppning(0, OPPNA + 0.9, 'bred'); let forra = 'bred';
for (const r of RAD.slice(2)) { if (r.id === '47') { KAM.slutet(r.s, insida); continue; } const q = musPos(r.s + r.d * 0.6), g = v3(q.x, SIDA + H, q.z), key = r.st.vy + (/^(mus|nara)$/.test(r.st.vy) ? q.x.toFixed(2) : ''); if (key === forra) { if (r.id === '20') { KAM.glid(r.s + 1.5, 1.3, 'froer', g); forra = 'froer'; } continue; } forra = key;
  if (r.id === '35') { KAM.glid(r.s + 1.4, 1.2, 'mullzoom', g); KAM.glid(E('35') + 0.5, 1.2, 'mull', g); forra = 'mull'; continue; }
  if (r.id === '23') { KAM.glid(r.s + 0.05, 1.2, r.st.vy, g); KAM.glid(E('23') - 1.45, 1.4, 'mus', v3(musPos(E('23')).x, SIDA + H, MUSZ)); forra = ''; continue; }
  if (KLIPPS.has(r.id)) KAM.vy(r.s, r.st.vy, g); else KAM.glid(r.s + 0.05, 1.2, r.st.vy, g); }
// ljudnivåer: musens läten 3 dB under Malin (uppmätt LUFS per fil, som 065), det tysta i handlingen lyft, resten som 065
const MUS_LUFS = { 'mus-hej-1': -15.4, 'mus-hej-2': -13.7, 'mus-hej-3': -13.9, 'mus-fortjust-1': -20.4, 'mus-fortjust-2': -20.3, 'mus-fortjust-3': -20.4, 'mus-fortjust-4': -20.5, 'mus-pip-4': -18.5, 'mus-nyfiken-1': -20.9, 'mus-nyfiken-2': -12.3, 'mus-nyfiken-3': -20, 'mus-pratar-1': -20.2, 'mus-pratar-3': -20.4, 'mus-fniss-kort-1': -20.6, 'mus-fniss-kort-2': -20.6, 'mus-fniss-kort-3': -20.5, 'mus-suck-1': -11.3, 'mus-suck-2': -14.9, 'mus-hejda-1': -17.4, 'mus-hejda-3': -15, 'ohoh-2': -18.6, 'ooh-1': -13.8, 'gaspning-2': -21.4, 'mums-7': -13, 'snark-pip-2': -13 };
const NIVA = [[/glitter|glimt/, 0.85], [/prassel-tyg/, 0.9], [/fro-prassel/, 2], [/pop|hopp|landa/, 0.7], [/sand/, 4], [/plopp|plupp/, 1.5], [/tass-klapp/, 0.5], [/grav/, 5], [/duns/, 2.5], [/knaper/, 4], [/^knack/, 1.5], [/nos|fnys/, 1.6], [/regn/, 2], [/syrsor/, 0.6]];
const FAGEL = 'fagelkvitter/fagelkvitter-1-stark';   // fåglarna på dagen: tysta under regnet och natten
if (ENG && !RD.PL) Object.assign(MUS_LUFS, { 'mus-hej-1': -10.3, 'mus-hej-2': -10.6, 'mus-hej-3': -10.6, 'mus-hejda-1': -11.5, 'mus-hejda-3': -12.7 });
if (RD.DE) Object.assign(MUS_LUFS, { 'mus-hej-1': -9.9, 'mus-hejda-3': -10.9 });   // tyska tagningarna (mus-hej-de/, mus-hejda-de/), mätt i 065   // engelska tagningarna (mus-hej-en/, mus-hejda-en/)
const VOL = f => { const L = MUS_LUFS[f.split('/').pop()]; return L !== undefined ? 2.5 * 10 ** ((-18.4 - 3 - L) / 20) : NIVA.find(([r]) => r.test(f))?.[1] ?? 1; };
starta(RD, KAM.plan(DURATION), bildruta, { rost: 'musen-och-moroten-i-boken', vol: VOL, matta: [FAGEL, 0.06], extra: [[0, S('17') + 1], [S('19') + 0.5, S('22') + 1.5], [S('23') + 1, DURATION]].map(([a, b]) => ({ t: a, fil: `assets/ljud/effekter/${FAGEL}.m4a`, vol: 0.34, langd: b - a, loop: true, fadeIn: 1, fade: 1.5 })), RIT: KR.RIT });
