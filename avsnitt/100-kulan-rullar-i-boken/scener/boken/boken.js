// 100 Kulan rullar i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget och sakerna som
// storyboardens scen.js (grind 5) och rörelsen som det godkända provet kedja-prov/kedja.js: allt handtajmat, ingen fysikmotor, seek(t) ger
// samma bild var filmen än börjar, och kontakten räknas varje bildruta (brickornas hörn mot nästa bricka och plankan, kulans mitt RK
// ovanför banan i bana.mjs), så att inget går genom något. Scenens t = 0 är rad 01. Raderna i ../../storyboard/rader.mjs.
// Kritan ritar kulan (rad 03) och bron (rad 10) med kritan-ritar.js. Nollställningen på rad 24 är en kritövergång (skillen kritovergang)
// som läggs på i film/satt-ihop.sh: bilden är helt täckt i NOLL (= rad 24 + 0,4 s), och där står allt på sin plats igen.
//   node avsnitt/100-kulan-rullar-i-boken/scener/render.mjs avsnitt/100-kulan-rullar-i-boken/scener/boken 30 56 70
import * as THREE from 'three';
import { duk, tex, ton, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, rader, scenen, bild, lad, ruta, bredare, mark, kortmotor, PARM, vik, SLUTET, fallning, kritan,
  skugga, ljuset, djupskarpa, kamera, starta, mat, kontur, fotbredd } from '/produktion/three-rum/popupbok/uppslag.js';
import { RK, RX0, RX1, RXE, RH, RY1, rutschY, XB, BROB, dack, rullning } from './bana.mjs';

const RM = await import('../../storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, S, DURATION, ROSTMAPP } = RD, L_ = RM.L, { MATTA, TAL, FARG } = RM;
const PI = Math.PI, SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', R_ = '/assets/rekvisita/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, Y0 = SIDA, ZC = 0.15;
const NOLL = S('24') + 0.4;   // kritövergångens mitt (helt täckt): allt nollställs här. Samma 0,4 i film/satt-ihop.sh

const [HIMMEL, KB, KF, MOLN1, MOLN2, SOL, TRAD1, TRAD2, HINK, KLOCKA] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'sol-bok', 'trad-var-1', 'trad-var-2'].map(n => P + n + '.png'),
  ...['hink-gul/cut/hink-gul', 'ringklocka/cut/ringklocka'].map(n => R_ + n + '.png')].map(lad));
const BROIMG = await bild(R_ + 'bro-tra/cut/bro-tra.png'), BRO = tex(trim(BROIMG));
function kritTex(farg) { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 256); x.lineCap = 'round';
  for (let i = 0; i < 900; i++) { const u = (i * 97.3) % 256, v = (i * 61.7 + (i % 7) * 13) % 256, l = 6 + (i % 5) * 4;
    x.strokeStyle = ton(farg, i % 2 ? 0.07 : -0.06); x.globalAlpha = 0.35; x.lineWidth = 1.5 + (i % 3); x.beginPath(); x.moveTo(u, v); x.lineTo(u + l, v - l * 0.35); x.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; }
const kritMat = farg => new THREE.MeshLambertMaterial({ map: kritTex(farg) });

// ---- boken (röd pärm, kulan i siluett) och uppslaget ----
const SILUETT = (() => { const c = duk(512, 512), x = c.getContext('2d'); x.fillStyle = '#000'; x.beginPath(); x.arc(256, 256, 200, 0, 7); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.lineWidth = 46; x.beginPath(); x.arc(256, 256, 120, -1.2, 1.2); x.stroke(); return c; })();
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#E8483B', figur: SILUETT, oppna: PARM, storlek: BOK });
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true, mjuk: true });
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
pa(SOL, 0.5, 0.6, 1.05);
pa(MOLN1, 0.22, -0.7, 0.92, 0.016); pa(MOLN2, 0.16, 0.05, 1.12, 0.022);
platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), BR, 0, 0, DJ);
const KORT = [kort(bredare(KB, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KF, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47), kort(TRAD1, 0.62, -1.1, -0.32), kort(TRAD2, 0.56, 1.08, -0.3)];

// ---- bäcken i dammens stil (062), vattnet flyter sakta ----
const BB = 0.2;
const VATTEN = (() => { const c = duk(256, 1024), x = c.getContext('2d'); x.fillStyle = '#66A9DC'; x.fillRect(0, 0, 256, 1024);
  for (let i = 0; i < 9000; i++) { const u = (i * 37.17) % 256, v = (i * 91.31) % 1024; x.fillStyle = i % 3 ? 'rgba(90,160,215,0.5)' : 'rgba(120,185,232,0.55)'; x.fillRect(u, v, 2, 2); }
  x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineCap = 'round';
  for (const [u, v, l, b] of [[70, 90, 220, 0.25], [170, 330, 180, -0.2], [90, 560, 240, 0.3], [180, 800, 170, -0.25]]) {
    for (let j = 0; j < 40; j++) { x.lineWidth = 2 + (j % 3); x.globalAlpha = 0.25; const o = (j % 8) - 4, w = (j * 7) % 14 - 7;
      x.beginPath(); x.moveTo(u + o, v + w); x.quadraticCurveTo(u + o + b * l, v + l / 2 + w, u + o, v + l + w); x.stroke(); } }
  x.globalAlpha = 1; const t = tex(c); t.wrapT = THREE.RepeatWrapping;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(BB, DJ * 0.96), mat(t)); m.rotation.x = -PI / 2; m.position.set(XB, Y0 + 0.0012, 0); m.receiveShadow = true; scen.add(m);
  const KANT = 0.022, KH = 0.007, topp = new THREE.MeshLambertMaterial({ color: '#FBF7EE' }), sida = new THREE.MeshLambertMaterial({ color: '#CFC4AA' });
  for (const sx of [-1, 1]) { const k = skugga(new THREE.Mesh(new THREE.BoxGeometry(KANT, KH, DJ * 0.96), [sida, sida, topp, sida, sida, sida]));
    k.position.set(XB + sx * (BB / 2 + KANT / 2 - 0.004), Y0 + KH / 2, 0); scen.add(k); }
  return t; })();

// ---- 3D-sakerna fälls upp som korten: en grupp med origo i foten, vik() vrider den runt fotlinjen ----
const fallbar = (m, x, z) => ({ m, x, y: m.position.y, z, hog: 0, d3: true });
// rutschkanan (gul, en färg, ingen vit kant): stege, plattform, en ränna som böjer ner till en kort fot. Kulan rullar i rännan (z = KZ)
const RBR = 0.1, RZ = ZC + 0.02, KZ = RZ;
const RUTSCH = (() => { const GUL = kritMat('#F6C531'), MORK = kritMat(ton('#F6C531', -0.12)), g = new THREE.Group(); g.name = 'rutschkanan';
  const profil = (over, under, x0 = -1.37, x1 = RXE) => { const sh = new THREE.Shape(), n = 40, X = i => x0 + (x1 - x0) * i / n;
    sh.moveTo(X(0), rutschY(X(0)) + over); for (let i = 1; i <= n; i++) sh.lineTo(X(i), rutschY(X(i)) + over);
    for (let i = n; i >= 0; i--) sh.lineTo(X(i), rutschY(X(i)) - under); return sh; };
  const ex = (sh, d) => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 1 });
  const bad = skugga(new THREE.Mesh(ex(profil(0, 0.012), RBR), GUL)); bad.position.z = -RBR / 2; g.add(bad);
  for (const sz of [-1, 1]) { const v = skugga(new THREE.Mesh(ex(profil(0.03, 0), 0.01), GUL)); v.position.z = sz * (RBR / 2) - (sz < 0 ? 0.01 : 0); g.add(v); }
  const SB = [-1.44, 0], ST = [-1.37, RH];
  const sken = (a, b, r, m) => { const d = v3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), c = skugga(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), m));
    c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); g.add(c); };
  for (const sz of [-1, 1]) { sken([SB[0], 0, sz * 0.055], [ST[0], RH + 0.07, sz * 0.055], 0.007, MORK); sken([RXE - 0.25, 0, sz * 0.055], [RXE - 0.25, rutschY(RXE - 0.25), sz * 0.055], 0.006, MORK); }
  for (let i = 1; i <= 5; i++) { const f = i / 6, x = SB[0] + (ST[0] - SB[0]) * f, y = RH * f; sken([x, y, -0.055], [x, y, 0.055], 0.0055, MORK); }
  const plat = skugga(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, RBR + 0.012), GUL)); plat.position.set(-1.34, RH - 0.006, 0); g.add(plat);
  g.position.set(0, Y0, RZ); scen.add(g); return fallbar(g, -1.2, RZ); })();
// bron: kortet 0,045 bakom kulans väg (kulan går aldrig in i kortet); däcket i bana.mjs. Fälls inte upp: kritan ritar den
const BH = BROB * 751 / 1672, BROZ = KZ - RK - 0.007;
const BROK = kort(BRO, BH, XB, BROZ); BROK.m.name = 'bron';
// hinken (kanten på rad 590 av 1814) och klockan, till höger om gungbrädan. De vickar runt fotens hörn (aldrig ner i sidan)
const HH = 0.16, HX = 0.88, HZ = ZC + 0.24, KH = 0.15, KX = 1.01;
const HINKK = kort(HINK, HH, HX, HZ + 0.04), KLOCKK = kort(KLOCKA, KH, KX, HZ); HINKK.m.name = 'hinken'; KLOCKK.m.name = 'klockan';
for (const k of [HINKK, KLOCKK]) { const [f0, f1] = fotbredd(k.m.material.map.image); k.fot = [k.x + (f0 - 0.5) * k.w, k.x + (f1 - 0.5) * k.w]; }
KORT.push(HINKK, KLOCKK);
function vrid(k, a) {   // a < 0 lutar åt höger runt högra fotens hörn, a > 0 åt vänster runt vänstra
  if (!a) { k.m.rotation.z = 0; k.m.position.x = k.x; return; }
  const px = a < 0 ? k.fot[1] : k.fot[0], dx = k.x - px; k.m.rotation.z = a; k.m.position.x = px + dx * Math.cos(a); k.m.position.y += dx * Math.sin(a);
}
const iHink = (k, a, [x, y]) => { if (!a) return [x, y]; const px = a < 0 ? k.fot[1] : k.fot[0], dx = x - px, dy = y; return [px + dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; };

// ---- kulan och bollen (provet) ----
function kulTex(farg, rand) { const c = duk(256, 128), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 128);
  x.fillStyle = rand; for (const u of [40, 168]) x.fillRect(u, 0, 26, 128); x.fillStyle = ton(farg, -0.06); x.fillRect(0, 118, 256, 10); return tex(c); }
function klot(r, farg, rand, namn) { const g = new THREE.Group(), m = skugga(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshLambertMaterial({ map: kulTex(farg, rand) })));
  const kant = new THREE.Mesh(new THREE.SphereGeometry(r * 1.09, 40, 24), new THREE.MeshBasicMaterial({ color: '#FFFFFF', side: THREE.BackSide })); g.add(m, kant); g.name = namn; scen.add(g); return { g, m, r }; }
const KULA = klot(0.035, '#E5302A', '#F6C531', 'kulan'), BOLL = klot(0.042, '#2F6FD6', '#FFFFFF', 'bollen');

// ---- brickorna och gungbrädan (provet, 0,2 åt höger) ----
const SH = 0.2, H = 0.22, TH = 0.032, W = 0.11, AVST = 0.14, FARGER = ['#E8483B', '#F28C28', '#F6C531', '#4BB35E', '#3B7FD9'];
function bricktex(farg) { const c = duk(160, 320), x = c.getContext('2d'); x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, 160, 320);
  x.beginPath(); x.roundRect(10, 10, 140, 300, 14); x.fillStyle = farg; x.fill();
  x.lineWidth = 7; x.strokeStyle = ton(farg, -0.09); x.globalAlpha = 0.55; x.beginPath(); x.roundRect(13, 13, 134, 294, 12); x.stroke(); return tex(c); }
const BRICKOR = FARGER.map((f, i) => { const g = new THREE.BoxGeometry(TH, H, W); g.translate(-TH / 2, H / 2, 0);
  const yta = new THREE.MeshLambertMaterial({ map: bricktex(f) }), kant = new THREE.MeshLambertMaterial({ color: ton(f, -0.05) });
  const m = skugga(new THREE.Mesh(g, [yta, yta, kant, kant, kant, kant])); m.name = `bricka ${i + 1}`; const e = -0.55 + SH + i * AVST + TH / 2; m.position.set(e, Y0, ZC); scen.add(m);
  return { m, e, k: fallbar(m, e, ZC) }; });
const L = 0.2, k = 2 * L / 938, HT = (681 - 505) * k, A = Math.asin(HT / L), PX = 0.3316 + SH;
const PLG = new THREE.Group(), PL = new THREE.Group(); PLG.name = 'gungbrädan'; {
  const ROD = kritMat('#E0503F'), MORK = kritMat(ton('#E0503F', -0.12)), D = 0.065;
  const pl = skugga(new THREE.Mesh(new THREE.BoxGeometry(940 * k, 32 * k, D), ROD)); pl.position.y = 56 * k; PL.add(pl);
  for (const su of [-1, 1]) { const st = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 78 * k, 10), MORK)); st.position.set(su * 367 * k, 111 * k, 0); PL.add(st);
    const gr = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.05, 10), MORK)); gr.rotation.x = PI / 2; gr.position.set(su * 367 * k, 150 * k, 0); PL.add(gr); }
  PL.position.set(PX, HT, 0); PLG.add(PL);
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0.045, -HT); tri.lineTo(-0.045, -HT); tri.closePath();
  const fot = skugga(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 }), MORK));
  fot.position.set(PX, HT, -0.02); PLG.add(fot);
  const nav = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 16), MORK)); nav.rotation.x = PI / 2; nav.position.set(PX, HT + 0.01, 0); PLG.add(nav);
  PLG.position.set(0, Y0, ZC); scen.add(PLG); }
const GUNG = fallbar(PLG, PX, ZC);
const iPlanka = (t, [u, v]) => [PX + u * k * Math.cos(t) + v * k * Math.sin(t), HT - u * k * Math.sin(t) + v * k * Math.cos(t)];
const VTOPP = 505 - 433;
// geometrin ur provet: punkten q i brickans eget läge (vridpunkt e, vinkel th)
const lokal = ([qx, qy], e, th) => { const x = qx - e; return [x * Math.cos(th) - qy * Math.sin(th), x * Math.sin(th) + qy * Math.cos(th)]; };
const bakom = (q, e, th) => { const [u, v] = lokal(q, e, th); return u < 0 && v > 0 && v < H; };
const forbi = (q, e, th) => { const [u, v] = lokal(q, e, th); return u > -TH && v < H; };
const topp = (e, th) => [e + H * Math.sin(th), H * Math.cos(th)];
function storsta(krock) { if (!krock(PI / 2)) return PI / 2; let a = 0, b = PI / 2; for (let n = 0; n < 30; n++) { const m = (a + b) / 2; krock(m) ? b = m : a = m; } return a; }
const motBricka = (e, n) => th => forbi(topp(e, th), n.e, n.th);
const motPlanka = (e, tilt) => th => { const p = topp(e, th), hand = iPlanka(tilt, [145 - 512, 505 - 352]), spets = iPlanka(tilt, [42 - 512, VTOPP]);
  if (bakom(hand, e, th) || bakom(spets, e, th)) return true; const fot = iPlanka(tilt, [145 - 512, VTOPP]);
  if (p[0] > spets[0] && p[0] < fot[0]) return p[1] < spets[1] + (p[0] - spets[0]) * (fot[1] - spets[1]) / (fot[0] - spets[0]); return false; };
const RB = BOLL.r, RKB = RB * 1.1, DB = 173;
const bollPaPlanka = tl => { const [x, y] = iPlanka(tl, [DB, VTOPP]); return [x + RKB * Math.sin(tl), y + RKB * Math.cos(tl)]; };

// ---- tiderna: kulans tre rullningar (bana.mjs) ----
const TOPP = -1.32, STOPP = XB - BB / 2 - 0.08 - RK, TRAFF = BRICKOR[0].e - TH - RK;
const PUTT = [S('06') + 0.55, S('13') + 0.55];   // kritans nudd; kulan rullar 0,05 s efter, "Putt!" på 0,8
const R1 = rullning(TOPP, STOPP, PUTT[0] + 0.05, S('08') + 0.6, { v0: 0.25, broms: RX1 });
const R2 = rullning(STOPP, TRAFF, PUTT[1] + 0.05, S('16a'), { bro: true, v0: 0.8, ankare: [XB, S('14') + 1.6] });
const HIT2 = S('27a') + FARG[0] - 0.05;   // röda brickan välter på "röd"
const R3 = rullning(TOPP, TRAFF, S('25') + 0.05, HIT2, { bro: true, v0: 0.3, ankare: [RXE + 0.03, S('26') + 0.25] });
const HIT1 = R2.T1, STUDS = 0.025;
const vick = (t, t0, t1, a = 0.004) => a * Math.sin(2 * PI * 1.7 * (t - t0)) * bump(t0, t1, t, 0.25);
const VICK = [[S('05'), S('05') + 1.6], [PUTT[0] - 0.7, PUTT[0] - 0.1], [S('08') + 0.6, S('08') + 1.5], [PUTT[1] - 0.7, PUTT[1] - 0.1], [S('33') + 0.2, S('33') + 1.1]];
// [x, y över sidan, båglängd]
function kulan(t) {
  let x, y = RK, s = 0, v = VICK.reduce((a, [t0, t1]) => a + vick(t, t0, t1), 0);
  if (t < NOLL) {
    if (t < R1.T0) ({ x, y, s } = R1.vid(t));
    else if (t < R1.T1) ({ x, y, s } = R1.vid(t));
    else if (t < R2.T0) { x = STOPP; s = R1.S1; }
    else if (t < HIT1) { const p = R2.vid(t); x = p.x; y = p.y; s = R1.S1 + p.s; }
    else { const b = STUDS * mjuk((t - HIT1) / 0.45); x = TRAFF - b; s = R1.S1 + R2.S1 - b; }
  } else if (t < HIT2) ({ x, y, s } = R3.vid(t));
  else { const b = STUDS * mjuk((t - HIT2) / 0.6); x = TRAFF - b; s = R3.S1 - b; }
  return [x + v, y, s + v];
}

// brickorna: faller som tyngden (vinkeln växer med t²), stannar där de når nästa sak (provet). K: tidsskala (omtagningen i halv fart)
const ALFA = 6, W0 = [1.0, 0.6, 0.6, 0.6, 0.6];
const fritt = (tau, w0, K) => tau <= 0 ? 0 : Math.min(PI / 2, w0 * tau / K + ALFA * (tau / K) ** 2 / 2);
function kedja(T0, K) {
  const START = [T0];
  for (let i = 0; i < 4; i++) { const thc = storsta(motBricka(BRICKOR[i].e, { e: BRICKOR[i + 1].e, th: 0 })); let tau = 0; while (fritt(tau, W0[i], K) < thc) tau += 0.001; START.push(START[i] + tau); }
  const thP = storsta(motPlanka(BRICKOR[4].e, A)); let tauP = 0; while (fritt(tauP, W0[4], K) < thP) tauP += 0.001;
  return { START, VILAR: START[4] + tauP, K };
}
const K1 = kedja(HIT1, 1), MELLAN = (K1.START[4] - K1.START[0]) / 4, K2 = (FARG[4] - FARG[0]) / 4 / MELLAN;
const KED2 = kedja(HIT2, K2);
// gungbrädan: ett: den blå brickan vilar mot den uppfällda änden medan vi räknar och trycker ner den på rad 20 (storyboardens avsteg).
// två: slår ner direkt när den blå brickan når den, i omtagningens fart
const SNAPP = 0.2, SLAG = [S('20') + 0.15, KED2.VILAR], NERE = [SLAG[0] + SNAPP, SLAG[1] + SNAPP * K2];
const tiltVid = (t, i) => { const K = i ? K2 : 1; return t < SLAG[i] ? A : t < NERE[i] ? lerp(A, -A, k01((t - SLAG[i]) / (SNAPP * K)) ** 2) : -A + 0.06 * Math.sin(PI * k01((t - NERE[i]) / (0.28 * K))); };
const tilt = t => t < NOLL ? tiltVid(t, 0) : tiltVid(t, 1);
function brickvinklar(t) {
  const th = [], tl = tilt(t), { START, K } = t < NOLL ? K1 : KED2;
  th[4] = Math.min(fritt(t - START[4], W0[4], K), storsta(motPlanka(BRICKOR[4].e, tl)));
  for (let i = 3; i >= 0; i--) th[i] = Math.min(fritt(t - START[i], W0[i], K), storsta(motBricka(BRICKOR[i].e, { e: BRICKOR[i + 1].e, th: th[i + 1] })));
  return th;
}

// bollen: ligger mot högra handtaget, flyger när plankan slagit ner, landar i hinken bakom dess framkant (z bakom hinkens kort)
const HZB = HZ + 0.04 - RKB - 0.006, BVILA = [HX - 0.005, (1814 - 590) * HH / 1812 - 0.014];   // i hinken: mitten strax under kanten
const TF = [1.25, 1.8], TOPPH = [0.4, 0.36];
const FLYG = [0, 1].map(i => { const B0 = bollPaPlanka(-A), a = TF[i] ** 2 / 2, b = Math.sqrt(2 * (TOPPH[i] - B0[1])) * TF[i], c = B0[1] - BVILA[1];
  const s = (b + Math.sqrt(b * b + 4 * a * c)) / (2 * a), g = s * s; return { B0, g, vy: Math.sqrt(2 * g * (TOPPH[i] - B0[1])), T0: NERE[i], T1: NERE[i] + TF[i] }; });
const LAND = FLYG.map(f => f.T1);
// [x, y över sidan, z, ihoptryck, i hinken]
function bollen(t) {
  const i = t < NOLL ? 0 : 1, f = FLYG[i];
  if (t < f.T0) return [...bollPaPlanka(tilt(t)), ZC, 0, false];
  if (t < f.T1) { const u = t - f.T0; return [lerp(f.B0[0], BVILA[0], u / TF[i]), f.B0[1] + f.vy * u - f.g * u * u / 2, lerp(ZC, HZB, mjuk(u / TF[i] / 0.6)), 0, false]; }
  return [...BVILA, HZB, bump(f.T1 - 0.02, f.T1 + 0.1, t, 0.05), true];
}
// hinken vickar till och stöter i klockan; klockan skakar och ringer
const HINKSTOT = [S('22'), S('29') - 0.2], RING = [[S('22') + 0.2, 1.5], [S('23'), 1.5], [S('29'), 0.8]];
const hinkVinkel = t => -0.105 * HINKSTOT.reduce((a, s) => a + mjuk((t - s) / 0.22) * (1 - mjuk((t - s - 0.32) / 0.6)), 0)
  - LAND.reduce((a, l) => a + 0.025 * Math.sin(PI * k01((t - l) / 0.35)), 0);
const klockVinkel = t => RING.reduce((a, [r, d]) => a + 0.07 * Math.sin(2 * PI * 8 * (t - r)) * mjuk((t - r) / 0.1) * mjuk((r + d - t) / 0.3) * (t > r && t < r + d), 0);

// ---- kritan ritar kulan och bron (kritan-ritar.js), och puttar kulan två gånger ----
const KR = kritan(cam), { skarm } = KR, KS = KRITAN.SKALA_SCEN * 1.25;
const KULBILD = (() => { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = '#FFF'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
  x.save(); x.beginPath(); x.arc(128, 128, 114, 0, 7); x.clip(); x.fillStyle = '#E5302A'; x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#F6C531'; x.beginPath(); for (let i = 0; i <= 40; i++) { const th = PI * i / 40; x.lineTo(128 - 0.56 * 114 * Math.sin(th), 128 - 114 * Math.cos(th)); }
  for (let i = 40; i >= 0; i--) { const th = PI * i / 40; x.lineTo(128 + 0.035 * 114 * Math.sin(th), 128 - 114 * Math.cos(th)); } x.fill(); x.restore(); return c.toDataURL(); })();
const KULIMG = await bild(KULBILD), KULDRAG = ['M128 9 A119 119 0 1 1 127.9 9', 'M128 14 A64 114 0 0 0 128 242', 'M132 14 Q133 128 132 242'];
const KULYTA = new THREE.Mesh(new THREE.PlaneGeometry(2 * RK, 2 * RK), new THREE.MeshBasicMaterial({ map: tex(KULIMG), transparent: true })); KULYTA.visible = false; scen.add(KULYTA);
{ const [x, y] = kulan(0); KULYTA.position.set(x, Y0 + y, KZ + RK); }
const KULFYLL = [S('04') - 0.4, S('04') + 0.1];
KR.teckning('kula', KULBILD, KULDRAG, ruta(KULIMG), KULYTA, { in: [S('03') + 0.1, S('03') + 0.5], rit: [S('03') + 0.55, S('03') + 2.4], vanta: [S('03') + 2.5, KULFYLL[0] - 0.05], ut: [S('04') + 0.3, S('04') + 1.1] },
  KULFYLL, [150, -130], { gnista: 30 });
// bron: konturen ur bro-tra-kontur.json, plus däckets bakkant mellan stolparna och två plankskarvar (bildens px)
const dackPx = x => 753 - 415 * Math.sin(PI * (x - 1) / 1672) ** 0.7;
const BRODRAG = [...await kontur(R_ + 'bro-tra/cut/bro-tra-kontur.json'),
  'M' + Array.from({ length: 23 }, (_, i) => { const x = 560 + i * 25; return `${x} ${dackPx(x).toFixed(0)}`; }).join(' L'),
  ...[700, 980].map(x => `M${x} ${(dackPx(x) + 8).toFixed(0)} L${x - (x - 837) * 0.08} ${(dackPx(x) + 140).toFixed(0)}`)];
const BROFYLL = [S('11') - 0.6, S('11') + 0.1];
KR.teckning('bro', R_ + 'bro-tra/cut/bro-tra.png', BRODRAG, ruta(BROIMG), BROK.m, { in: [S('10') + 0.3, S('10') + 0.7], rit: [S('10') + 0.75, S('10') + 3.3], vanta: [S('10') + 3.4, BROFYLL[0] - 0.05], ut: [S('12') + 1.5, S('12') + 2.3] },
  BROFYLL, [230, -200]);
// putten: kritan kommer in uppe till höger, svajar vid kulan, nuddar den (0,3 s) och flyger ut
function putt(t, n0) {
  const T = { in: [n0 - 0.95, n0 - 0.4], rit: [n0 - 0.4, n0 - 0.4], vanta: [n0 - 0.4, n0 - 0.39], ut: [n0 + 0.55, n0 + 1.3] };
  if (t < T.in[0] || t > T.ut[1]) return '';
  const [x, y] = kulan(Math.min(t, n0)), c = v3(x, Y0 + y, KZ), ror = skarm(c.clone().add(v3(-RK * 0.75, RK * 0.66, 0))), klar = [ror[0] - 26, ror[1] - 22];
  const kr = kritaFas(t, T, { start: klar, spets: klar, slut: klar, vanta: klar, s: KS }); if (!kr) return '';
  const n = bump(n0 - 0.15, n0 + 0.15, t, 0.15);
  if (n > 0) { kr.x = lerp(kr.x, ror[0], n); kr.y = lerp(kr.y, ror[1], n); kr.v = lerp(kr.v, KRITAN.VINKEL_RITAR, Math.min(1, n * 2)); }
  return kritaBild(kr.x, kr.y, kr);
}

// ---- glimt: ett mjukt sken och krit-gnistor på ordet ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const B5 = ['b0', 'b1', 'b2', 'b3', 'b4'];
const GLIMT = [['kula', S('04') + 0.1, false], ['bro', S('11') + 0.1, false], ...B5.map((b, i) => [b, S('18a') + TAL[i]]), ...B5.map(b => [b, S('19') + 0.05]),
  ['kula', S('25') + 0.7], ['rutsch', R3.nar(RXE) + 0.05], ...B5.map((b, i) => [b, S('27a') + FARG[i]]), ['boll', S('28') + 0.85],
  ...B5.map(b => [b, S('31') + 0.25]), ['boll', S('32') + 0.25], ['kula', S('33') + 0.25]];
const SKEN = Object.fromEntries([...new Set(GLIMT.map(g => g[0]))].map(n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  const r = n === 'bro' || n === 'rutsch' ? 0.42 : n[0] === 'b' && n !== 'boll' ? 0.2 : 0.16; s.scale.set(r, r, 1); scen.add(s); return [n, s]; }));

// ---- boken: korten fälls upp när pärmen slås upp och ner när den stängs ----
const OPPNA = S('02'), STANG = S('34'), FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const UPP = [...KORT, RUTSCH, ...BRICKOR.map(b => b.k), GUNG];
FALL.upp(UPP); FALL.ner([...UPP, BROK]);
ljuset(scen);
const DOF = djupskarpa(SC);

async function bildruta(t) {
  FALL.parm(t);
  for (const k of UPP) { const e = FALL.e(k, t); vik(k, e); k.m.visible = e > 0.02; if (k.flik) k.flik.visible = e > 0.6; }
  { const e = FALL.e(BROK, t, t >= BROFYLL[1] ? 1 : 0); vik(BROK, e); BROK.m.visible = e > 0.02; BROK.flik.visible = e > 0.6; }
  VATTEN.offset.y = t * 0.012;
  // brickorna och gungbrädan
  const th = brickvinklar(t), tl = tilt(t);
  BRICKOR.forEach((b, i) => b.m.rotation.z = -th[i]); PL.rotation.z = -tl;
  // kulan
  const [kx, ky, ks] = kulan(t), ke = t > STANG ? FALL.e(BRICKOR[0].k, t) : 1;
  KULA.g.visible = t >= KULFYLL[1] && ke > 0.02; KULA.g.position.set(kx, Y0 + ky * ke, KZ); KULA.g.scale.setScalar(Math.max(0.01, ke)); KULA.m.rotation.z = -ks / RK;
  // bollen: på plankan fälls den med gungbrädan, i hinken med hinken
  const [bx, by, bz, tr, iHinken] = bollen(t), ha = hinkVinkel(t);
  vik(HINKK, FALL.e(HINKK, t)); vrid(HINKK, ha); vrid(KLOCKK, klockVinkel(t));
  if (iHinken) { const [x, y] = iHink(HINKK, ha, [bx, by]), e = FALL.e(HINKK, t); BOLL.g.position.set(x, Y0 + y, bz); BOLL.g.scale.setScalar(Math.max(0.01, e)); BOLL.g.visible = e > 0.05; }
  else { const r = PLG.rotation.x, e = FALL.e(GUNG, t); BOLL.g.position.set(bx, Y0 + by * Math.cos(r), bz + by * Math.sin(r)); BOLL.g.visible = e > 0.02;
    BOLL.g.scale.set(1 + 0.1 * tr, 1 - 0.15 * tr, 1 + 0.1 * tr); }
  if (iHinken) BOLL.g.scale.multiply(v3(1 + 0.1 * tr, 1 - 0.15 * tr, 1 + 0.1 * tr));
  BOLL.m.rotation.z = -(bx - FLYG[0].B0[0]) / RB;
  // glimtarna
  const plats = { kula: () => KULA.g.position, boll: () => BOLL.g.position, bro: () => v3(XB, Y0 + 0.08, BROZ + 0.03), rutsch: () => v3((RX0 + RX1) / 2, Y0 + rutschY((RX0 + RX1) / 2) + 0.03, RZ),
    ...Object.fromEntries(BRICKOR.map((b, i) => ['b' + i, () => { const [x, y] = topp(b.e, th[i]); return v3((b.e + x) / 2, Y0 + y * 0.55, ZC + 0.06); }])) };
  for (const [n, s] of Object.entries(SKEN)) { const op = Math.max(0, ...GLIMT.filter(g => g[0] === n).map(([, t0]) => bump(t0, t0 + 0.9, t, 0.25))); s.visible = op > 0.01; if (s.visible) { s.position.copy(plats[n]()); s.material.opacity = op; } }
  scen.updateMatrixWorld(true);
  // overlay: kritan, gnistorna och siffrorna (klistermärken, rad 18–19)
  KULYTA.position.set(kx, Y0 + ky, KZ + RK); KULYTA.updateMatrixWorld();
  let ov = KR.rita(t) + putt(t, PUTT[0]) + putt(t, PUTT[1]);
  for (const [n, t0, gn] of GLIMT) if (gn !== false) ov += KR.glimt(t, t0, plats[n](), n[0] === 'b' && n !== 'boll' ? 60 : 50, 4, 26);
  if (t > S('18a') - 0.2 && t < S('20')) BRICKOR.forEach((b, i) => { const [x, y] = topp(b.e, th[i]), [sx, sy] = skarm(v3((b.e + x) / 2, Y0 + y + 0.055, ZC + 0.06));
    ov += klistermarke(t, { x: sx, y: sy, d: 96, t0: S('18a') + TAL[i], t1: S('19') + L_('18') + 0.5, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4][i] }); });
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, lugna glidningar mellan stoppen; klipp bara i kritövergången (NOLL) ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = ZC) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const VY = { hel: () => [v3(-0.12, Y0 + 1.05, ZC + 2.85), v3(-0.12, Y0 + 0.24, ZC - 0.1), 30], hel2: () => [v3(0.0, Y0 + 0.8, ZC + 2.95), v3(-0.1, Y0 + 0.22, ZC - 0.1), 30],   // målet högre: molnen och solen hela i bild
  topp: vy(-1.18, 0.5, 0.9, -1.27, 0.26), rutsch: vy(-1.05, 0.45, 1.3, -1.15, 0.15), backen: vy(-0.8, 0.42, 1.15, -0.84, 0.08),
  nara: vy(-0.88, 0.2, 0.55, -0.9, 0.04), bron: vy(-0.68, 0.4, 1.1, -0.72, 0.08), brickor: vy(-0.1, 0.5, 1.35, -0.1, 0.12),
  rakna: vy(-0.3, 0.42, 1.2, -0.1, 0.16), farg: vy(-0.5, 0.22, 0.95, -0.05, 0.1), flyg: vy(0.68, 0.5, 1.35, 0.7, 0.18, ZC + 0.1),
  hink: vy(0.9, 0.3, 0.8, 0.9, 0.08, HZ), klocka: vy(0.94, 0.3, 0.85, 0.94, 0.09, HZ), klocka2: vy(1.01, 0.22, 0.5, 1.01, 0.08, HZ) };
const BLUR = { hel: 0.003, hel2: 0.003, brickor: 0.004, flyg: 0.004, rakna: 0.005, rutsch: 0.005, backen: 0.005, bron: 0.005, farg: 0.006, topp: 0.006, hink: 0.006, klocka: 0.006, nara: 0.007, klocka2: 0.007 };
satt(PARM[1]); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => BLUR[n] ?? 0.003 }), { glid } = KAM;
const GLIDER = { '03': [-1.0, 1.4], '07': [0.2, 2.2], '08': [0, 1.6], '09': [0, 1.3], '10': [-0.8, 1.1], '14': [0.3, 2.2], '15': [0.3, 2.2], '17': [0, 1.5],
  '20': [-0.9, 1.0], '21': [0.2, 1.4], '22': [-0.2, 1.0], '23': [0, 1.2], '25': [0, 2.4], '27a': [-1.6, 2.0], '28': [-0.6, 1.2], '29': [0.4, 1.8], '30': [0, 2.2] };
let forra = 'hel';
for (const r of RAD) {
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'hel'); continue; }
  if (r.id === '34') { KAM.slutet(r.s, insida); continue; }
  if (r.id === '24') { KAM.vy(NOLL, 'hel'); forra = 'hel'; continue; }
  const namn = r.st.vy; if (!namn || namn === forra || namn === 'bord') continue; forra = namn;
  const [o, d] = GLIDER[r.id] || [0, 1.5]; glid(r.s + o, d, namn);
}

// ---- ljudet: rörelsens ljud räknas ur rörelsen (som provet), radernas övriga ljud ligger kvar. Filerna jämnade (nivaer.json) ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const RORELSE = /^(rull|glid|knack|klonk|boing|plopp|tra-knarr|ringklocka|skrrrrt-kort)\//;
const e_ = (t, f, v, o = {}) => ({ t, fil: EF + f + '.m4a', vol: VOL(f) * v / 0.7, ...o });
const EXTRA = [
  ...PUTT.map(n => e_(n, 'knack/knack-1', 0.3)),
  e_(R1.T0, 'rull/rull-1', 0.5, { langd: R1.T1 - R1.T0, loop: true, fade: 0.6 }), e_(R1.nar(RX0 + 0.02), 'glid/glid-1', 0.45),
  e_(R2.T0, 'rull/rull-1', 0.45, { langd: R2.T1 - R2.T0 + 0.05, loop: true, fade: 0.1 }), e_(R2.nar(XB - BROB / 2 + 0.02), 'tra-knarr/tra-knarr-1', 0.2),
  e_(R3.T0, 'rull/rull-1', 0.3, { langd: R3.T1 - R3.T0 + 0.05, loop: true, fadeIn: 0.3, fade: 0.1 }), e_(R3.nar(RX0 + 0.02), 'glid/glid-1', 0.3), e_(R3.nar(XB - BROB / 2 + 0.02), 'tra-knarr/tra-knarr-1', 0.15),
  ...K1.START.map((s, i) => e_(s, `knack/knack-${i % 3 + 1}`, 0.5)), e_(K1.VILAR, 'knack/knack-2', 0.35),
  ...KED2.START.map((s, i) => e_(s, `knack/knack-${i % 3 + 1}`, 0.3)),
  e_(SLAG[0], 'klonk/klonk-1', 0.6), e_(NERE[0], 'boing/boing-1', 0.4), e_(LAND[0], 'plopp/plopp-1', 0.6),
  e_(SLAG[1], 'klonk/klonk-1', 0.4), e_(NERE[1], 'boing/boing-1', 0.35), e_(LAND[1], 'plopp/plopp-1', 0.5),
  ...RING.map(([r, d], i) => e_(r, 'ringklocka/ringklocka-1', [0.5, 0.4, 0.35][i], { langd: d, fade: Math.min(0.5, d / 2) })),
  // radljud med { langd, fade } (bäckens porl)
  ...RAD.flatMap(r => (r.ljud || []).filter(l => l[3] && !RORELSE.test(l[0])).map(([f, o, v, x]) => e_(r.s + o, f, v, x))),
  // mattan från rad 02, tonad in och ut
  e_(S('02'), MATTA[0], MATTA[1], { langd: DURATION - S('02'), loop: true, fadeIn: 2, fade: 2.5 }),
];
window.KEDJA = { NOLL, PUTT, R1: [R1.T0, R1.T1], R2: [R2.T0, R2.T1], R3: [R3.T0, R3.T1], START1: K1.START, VILAR1: K1.VILAR, START2: KED2.START, K2, SLAG, NERE, LAND, HINKSTOT, RING };
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3] && !RORELSE.test(l[0])) })) }, KAM.plan(DURATION), bildruta,
  { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0], 0], RIT: KR.RIT, extra: EXTRA });
