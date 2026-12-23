// 100 Kulan rullar i boken, grind 6: hela scenen, sedan 2026-12-17 kväll utan bok (Sanna: "not have a book here, just like a scene like kritans musik"):
// världen i landet.js, titeln i himlen och kameran ner (rad 01), kritringen runt kulan sist (rad 34). Avslutet: hinken (Sculta) står på
// klockstolpens röda knapp (Sculta), bollen landar i hinken, knappen trycks ner och den stora klockan svänger och ringer (Sanna: "maybe ball
// press a button which trigger clock"). Raderna i rader.mjs (storyboardens med de ändringarna). Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget och sakerna som
// storyboardens scen.js (grind 5) och rörelsen som det godkända provet kedja-prov/kedja.js: allt handtajmat, ingen fysikmotor, seek(t) ger
// samma bild var filmen än börjar, och kontakten räknas varje bildruta (brickornas hörn mot nästa bricka och plankan, kulans mitt RK
// ovanför banan i bana.mjs), så att inget går genom något. Scenens t = 0 är rad 01. Raderna i ../../storyboard/rader.mjs.
// Kritan ritar kulan (rad 03) och bron (rad 10) med kritan-ritar.js. Nollställningen på rad 24 är en kritövergång (skillen kritovergang)
// som läggs på i film/satt-ihop.sh: bilden är helt täckt i NOLL (= rad 24 + 0,4 s), och där står allt på sin plats igen.
//   node avsnitt/100-kulan-rullar-i-boken/scener/render.mjs avsnitt/100-kulan-rullar-i-boken/scener/boken 30 56 70
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { duk, tex, ton, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kortmotor, kritan,
  skugga, ljuset, DAGSLJUS, djupskarpa, kamera, starta, mat, kontur } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { kant3d } from '/produktion/three-rum/popupbok/kant3d.js';
import { landet, krit } from './landet.js';
import { RK, RX0, RX1, RXE, RH, RY1, rutschY, XB, BROB, dack, rullning } from './bana.mjs';

const RM = await import('./rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, S, DURATION, ROSTMAPP } = RD, L_ = RM.L, { MATTA, TAL, FARG } = RM;
const PI = Math.PI, SC = scenen(), { scen, cam } = SC;
const R_ = '/assets/rekvisita/';
const Y0 = SIDA, ZC = 0.15;
const NOLL = S('24') + 0.4;   // kritövergångens mitt (helt täckt): allt nollställs här. Samma 0,4 i film/satt-ihop.sh

const BROIMG = await bild(R_ + 'bro-tra/cut/bro-tra.png'), BRO = tex(trim(BROIMG));
// sakerna är målat trä, som träleksakerna i sandlådan (sandladan.js tra/adra, godkänt 2026-12-18): färgen i krita med svag ådring, i stället för
// de randiga kritstrecken (Sanna 2026-12-23: "polish textures of items"). adra är sandlådans, uv läggs från sidan (traUv) så att ådringen går längs saken
function adra(q, W, H, a = 0.15) { q.save(); q.globalCompositeOperation = 'source-atop'; let r = 7 + W % 11; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let y = -20; y < H + 20; y += 9 + 14 * R()) { q.beginPath(); const f = 0.004 + 0.004 * R(), A = 3 + 7 * R(), p = 6 * R(); for (let u = 0; u <= W; u += 12) q.lineTo(u, y + A * Math.sin(f * u + p) + 2 * Math.sin(0.03 * u + p));
    q.lineWidth = 1.5 + 3 * R(); q.strokeStyle = R() < 0.5 ? `rgba(110,70,30,${a * (0.5 + R())})` : `rgba(255,250,235,${a * (0.6 + R())})`; q.stroke(); }
  for (let k = 0; k < 2; k++) { const cx = W * (0.2 + 0.6 * R()), cy = H * (0.25 + 0.5 * R()); for (let j = 1; j < 4; j++) { q.beginPath(); q.ellipse(cx, cy, 10 * j, 4 * j, 0, 0, 7); q.lineWidth = 2; q.strokeStyle = `rgba(110,70,30,${a * 0.8})`; q.stroke(); } }
  q.restore(); }
const ADRA = 0.07, TRAM = 0.45;   // ådringens styrka (sandlådans svaga) och hur många meter en bild täcker
function traDuk(farg, W = 1024, H = 1024) { const c = new THREE.Color(farg), h = k => '#' + k.getHexString();
  const d = krit(W, H, [h(c), h(c.clone().offsetHSL(0, -0.03, 0.06)), h(c.clone().offsetHSL(0, 0.02, -0.07))], 0.45); adra(d.getContext('2d'), W, H, ADRA); return d; }
const TRA = {}, kritMat = farg => TRA[farg] ??= (() => { const t = tex(traDuk(farg)); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; return new THREE.MeshLambertMaterial({ map: t }); })();
const traUv = rot => { rot.updateMatrixWorld(true); const inv = rot.matrixWorld.clone().invert(), v = new THREE.Vector3();
  rot.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position, uv = new Float32Array(p.count * 2), M = inv.clone().multiply(m.matrixWorld);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); uv[2 * i] = v.x / TRAM + 0.5; uv[2 * i + 1] = (v.y + 0.4 * v.z) / TRAM + 0.15; }
    m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }); };

// ---- världen utan bok (landet.js, samma som kedjeprovet) och titeln i himlen ----
const { kort } = kortmotor(scen, null, { kskugga: ['70,52,30', 0.34, 0.12], mjuk: true });
const LAND_ = await landet(scen, kort, { back: true, neutral: true });   // neutral botten och horisont, inget grönt (Sanna 2026-12-23)   // bäcken slingrar sig från kameran under bron (XB) till horisonten
const TX = -0.12, TY = Y0 + 2.25, TZ = -3.0;
const TITEL = await titeln(scen, RM.ENG ? 'The Rolling Ball' : 'Kulan rullar', 0.44, '#E5302A', 3); TITEL.G.position.set(TX, TY, TZ);

// ---- 3D-sakerna ----
// rutschkanan (gul, en färg, ingen vit kant): stege, plattform, en ränna som böjer ner till en kort fot. Kulan rullar i rännan (z = KZ)
const RBR = 0.1, RZ = ZC + 0.02, KZ = RZ;
const RUTSCH = (() => { const GUL = kritMat('#F6C531'), MORK = kritMat(ton('#F6C531', -0.12)), g = new THREE.Group(); g.name = 'rutschkanan';
  const profil = (over, under, x0 = -1.37, x1 = RXE) => { const sh = new THREE.Shape(), n = 80, X = i => x0 + (x1 - x0) * i / n;
    const ov = x => over * Math.min(1, (x1 - x) / 0.045) ** 0.5;   // sidokanterna rundas av ner mot foten, så att kanten inte får trappsteg där (Sanna om 0:26)
    sh.moveTo(X(0), rutschY(X(0)) + ov(X(0))); for (let i = 1; i <= n; i++) sh.lineTo(X(i), rutschY(X(i)) + ov(X(i)));
    for (let i = n; i >= 0; i--) sh.lineTo(X(i), rutschY(X(i)) - under); return sh; };
  const ex = (sh, d) => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 1 });
  const bad = skugga(new THREE.Mesh(ex(profil(0, 0.012), RBR), GUL)); bad.position.z = -RBR / 2; g.add(bad);
  for (const sz of [-1, 1]) { const v = skugga(new THREE.Mesh(ex(profil(0.03, 0), 0.01), GUL)); v.position.z = sz * (RBR / 2) - (sz < 0 ? 0.01 : 0); g.add(v); }
  const SB = [-1.44, 0], ST = [-1.37, RH];
  const sken = (a, b, r, m) => { const d = v3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), c = skugga(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), m));
    c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); g.add(c); };
  for (const sz of [-1, 1]) { sken([SB[0], 0, sz * 0.055], [ST[0], RH + 0.07, sz * 0.055], 0.007, MORK); sken([RXE - 0.25, 0, sz * 0.055], [RXE - 0.25, rutschY(RXE - 0.25), sz * 0.055], 0.006, MORK); }
  for (let i = 1; i <= 5; i++) { const f = i / 6, y = RH * f, x = SB[0] + (ST[0] - SB[0]) * y / (RH + 0.07); sken([x, y, -0.055], [x, y, 0.055], 0.0055, MORK); }
  const plat = skugga(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, RBR + 0.012), GUL)); plat.position.set(-1.34, RH - 0.006, 0); g.add(plat);
  g.position.set(0, Y0, RZ); scen.add(g); traUv(g); return g; })();
// bron: kortet 0,045 bakom kulans väg (kulan går aldrig in i kortet); däcket i bana.mjs. Kritan ritar den
const BH = BROB * 751 / 1672, BROZ = KZ - RK - 0.007;
const BROK = kort(BRO, BH, XB, BROZ); BROK.m.name = 'bron';
// hinken och klockstolpen (Sculta, produktion/sculta/hink och klockstolpe): origo i knappens mitt på marken, knappen till höger om gungbrädan.
// Delarna bakas (GLB-dedup, skillen sculta) och får kritfärg. Klockan och kolven svänger runt kroken (rigg.json: (0.28, 0.48, 0) i three.js).
const HX = 0.88, ZK = ZC + 0.1, KNTOPP = 0.068, HBOTTEN = 0.006, TRYCK = 0.012, HANG = v3(0.28, 0.48, 0);
const FARGE = { platta: '#3F8FD2', stolpe: '#3F8FD2', arm: '#3F8FD2', hus: '#F7EFE0', knapp: '#E8483B', krok: '#8C6B4C', kolv: '#7A5A3E', klocka: '#F5B82E', ogla: '#F5B82E',
  hink: '#F08BB0', kant: '#F7B5CA', handtag: '#D96A93' };
async function glb(url) { const rot = (await new GLTFLoader().loadAsync(url)).scene, ut = {}; rot.updateMatrixWorld(true);
  rot.traverse(o => { if (o.isMesh) ut[o.name] = o.geometry.clone().applyMatrix4(o.matrixWorld); }); return ut; }
const delMesh = (g, n) => { g.computeVertexNormals(); return skugga(new THREE.Mesh(g, kritMat(FARGE[n]))); };
const [HG, KG] = await Promise.all(['hink/hink', 'klockstolpe/klockstolpe'].map(n => glb(`/produktion/sculta/${n}.glb`)));
const STOLPE = new THREE.Group(); STOLPE.name = 'klockstolpen'; STOLPE.position.set(HX, Y0, ZK); scen.add(STOLPE);
const KNAPP = delMesh(KG.knapp, 'knapp'); KNAPP.name = 'knappen';
const KLOCKA = new THREE.Group(), KOLV = new THREE.Group(); KLOCKA.name = 'klockan'; KOLV.name = 'kolven'; KLOCKA.position.copy(HANG); KOLV.position.copy(HANG);
for (const [n, g] of Object.entries(KG)) { if (n === 'knapp') continue; const m = delMesh(g, n);
  if (n === 'klocka' || n === 'ogla' || n === 'kolv') { m.geometry.translate(-HANG.x, -HANG.y, -HANG.z); (n === 'kolv' ? KOLV : KLOCKA).add(m); } else STOLPE.add(m); }
STOLPE.add(KNAPP, KLOCKA, KOLV); traUv(STOLPE);
const HINK = new THREE.Group(); HINK.name = 'hinken'; for (const [n, g] of Object.entries(HG)) HINK.add(delMesh(g, n)); scen.add(HINK); traUv(HINK);

// ---- kulan och bollen (provet) ----
function kulTex(farg, rand) { const c = duk(256, 128), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 128);
  x.fillStyle = rand; for (const u of [40, 168]) x.fillRect(u, 0, 26, 128); x.fillStyle = ton(farg, -0.06); x.fillRect(0, 118, 256, 10); return tex(c); }
function klot(r, farg, rand, namn) { const g = new THREE.Group(), m = skugga(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshLambertMaterial({ map: kulTex(farg, rand) })));
  g.add(m); g.name = namn; scen.add(g); return { g, m, r }; }
// kulan helt röd, utan gul rand (Sanna 2026-12-17 om 0:26: "remove yellow from ball"); randen bara lite mörkare röd, så att man ser att den rullar
const KULA = klot(0.035, '#E5302A', ton('#E5302A', -0.1), 'kulan'), BOLL = klot(0.042, '#2F6FD6', '#FFFFFF', 'bollen');

// ---- brickorna och gungbrädan (provet, 0,2 åt höger) ----
const SH = 0.2, H = 0.22, TH = 0.032, W = 0.11, AVST = 0.14, FARGER = ['#E8483B', '#F28C28', '#F6C531', '#4BB35E', '#3B7FD9'];
const langs = d => { const c = duk(d.height, d.width), x = c.getContext('2d'); x.translate(d.height, 0); x.rotate(PI / 2); x.drawImage(d, 0, 0); return c; };   // ådringen på höjden
function bricktex(farg) { const c = duk(256, 512), x = c.getContext('2d'); x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, 256, 512);
  x.save(); x.beginPath(); x.roundRect(5, 5, 246, 502, 22); x.clip(); x.drawImage(langs(traDuk(farg, 512, 256)), 0, 0); x.restore();   // ådringen längs brickan
  x.lineWidth = 11; x.strokeStyle = ton(farg, -0.09); x.globalAlpha = 0.55; x.beginPath(); x.roundRect(10, 10, 236, 492, 19); x.stroke(); return tex(c); }
const BRICKOR = FARGER.map((f, i) => { const g = new THREE.BoxGeometry(TH, H, W); g.translate(-TH / 2, H / 2, 0);
  const yta = new THREE.MeshLambertMaterial({ map: bricktex(f) }), kt = tex(langs(traDuk(ton(f, -0.05)))), kant = new THREE.MeshLambertMaterial({ map: kt }); kt.repeat.set(TH / TRAM, H / TRAM);   // kanten i samma skala som framsidan
  const m = skugga(new THREE.Mesh(g, [yta, yta, kant, kant, kant, kant])); m.name = `bricka ${i + 1}`; const e = -0.55 + SH + i * AVST + TH / 2; m.position.set(e, Y0, ZC); scen.add(m);
  return { m, e }; });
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
  PLG.position.set(0, Y0, ZC); scen.add(PLG); traUv(PLG); }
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
const RB = BOLL.r, RKB = RB * 1.05, DB = 173;
const bollPaPlanka = tl => { const [x, y] = iPlanka(tl, [DB, VTOPP]); return [x + RKB * Math.sin(tl), y + RKB * Math.cos(tl)]; };

// ---- tiderna: kulans tre rullningar (bana.mjs) ----
const BB = 0.2;   // bäckens bredd under bron (landet.js BACK)
const TOPP = -1.32, STOPP = XB - BB / 2 - 0.08 - RK, TRAFF = BRICKOR[0].e - TH - RK;
const PUTT = [S('06') + 0.55, S('13') + 0.55];   // kritans nudd; kulan rullar 0,05 s efter, "Putt!" på 0,8
const R1 = rullning(TOPP, STOPP, PUTT[0] + 0.05, S('08') + 0.6, { v0: 0.25, broms: RX1 });
const R2 = rullning(STOPP, TRAFF, PUTT[1] + 0.05, S('16a'), { bro: true, v0: 0.8, ankare: [XB, S('14') + 1.6] });
const HIT2 = S('27a') + FARG[0] - 0.05;   // röda brickan välter på "röd"
const R3 = rullning(TOPP, TRAFF, S('25') + 0.05, HIT2, { bro: true, v0: 0.3, ankare: [RXE + 0.03, S('26') + 0.25] });
const HIT1 = R2.T1, STUDS = 0.025;
// kritan ritar kulan en bit ovanför rutschkanan; när den fyllts faller den ner (som tyngden) och studsar en gång (Sanna om 0:13: "draw it a bit higher and then it drops down")
const FALL = { h: 0.065, t0: S('04') + 0.35, d: 0.36, studs: 0.016, sd: 0.26 }; FALL.t1 = FALL.t0 + FALL.d;
const fall = t => t < FALL.t0 ? FALL.h : t < FALL.t1 ? FALL.h * (1 - ((t - FALL.t0) / FALL.d) ** 2) : FALL.studs * Math.sin(PI * k01((t - FALL.t1) / FALL.sd));
const vick = (t, t0, t1, a = 0.004) => a * Math.sin(2 * PI * 1.7 * (t - t0)) * bump(t0, t1, t, 0.25);
const VICK = [[S('05'), S('05') + 1.6], [PUTT[0] - 0.7, PUTT[0] - 0.1], [S('08') + 0.6, S('08') + 1.5], [PUTT[1] - 0.7, PUTT[1] - 0.1], [S('33') + 0.2, S('33') + 1.1]];
// [x, y över sidan, båglängd]
function kulan(t) {
  let x, y = RK, s = 0, v = VICK.reduce((a, [t0, t1]) => a + vick(t, t0, t1), 0);
  if (t < NOLL) {
    if (t < R1.T0) { ({ x, y, s } = R1.vid(t)); y += fall(t); }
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

// bollen: ligger mot högra handtaget, flyger när plankan slagit ner och landar på hinkens botten. Den går i sidled och djupled med en mjuk
// inbromsning (kubisk), så att den faller rakt ner genom öppningen och aldrig genom kanten (kontrolleras nedan)
const BVILA = KNTOPP + HBOTTEN + RKB, HKANT = KNTOPP + 0.1, HINRE = 0.069;   // bollens mitt på botten, hinkens kant, innerradien vid kanten
const TF = [1.7, 2.1], TOPPH = [0.42, 0.38], ut3 = u => 1 - (1 - u) ** 3;
const FLYG = [0, 1].map(i => { const B0 = bollPaPlanka(-A), a = TF[i] ** 2 / 2, b = Math.sqrt(2 * (TOPPH[i] - B0[1])) * TF[i], c = B0[1] - BVILA;
  const s = (b + Math.sqrt(b * b + 4 * a * c)) / (2 * a), g = s * s; return { B0, g, vy: Math.sqrt(2 * g * (TOPPH[i] - B0[1])), T0: NERE[i], T1: NERE[i] + TF[i] }; });
const LAND = FLYG.map(f => f.T1);
for (const [i, f] of FLYG.entries()) for (let u = 0; u <= 1; u += 0.002) {   // genom öppningen: under kanten + radien ska bollen vara inom innerradien − radien
  const tau = u * TF[i], y = f.B0[1] + f.vy * tau - f.g * tau * tau / 2, dx = Math.hypot((1 - ut3(u)) * (HX - f.B0[0]), (1 - ut3(u)) * (ZK - ZC));
  if (y < HKANT + RKB && dx > HINRE - RKB && dx < 0.082 + RKB) throw new Error(`bollen ${i} går genom hinkens kant vid u=${u.toFixed(3)}`); }
// knappen: trycks ner när bollen landar, uppe igen i kritövergången
const tryck = t => TRYCK * (t < NOLL ? mjuk((t - LAND[0] - 0.03) / 0.12) : mjuk((t - LAND[1] - 0.03) / 0.12));
// [x, y över sidan, z, ihoptryck, i hinken]
function bollen(t) {
  const i = t < NOLL ? 0 : 1, f = FLYG[i];
  if (t < f.T0) return [...bollPaPlanka(tilt(t)), ZC, 0, false];
  if (t < f.T1) { const u = (t - f.T0) / TF[i], tau = t - f.T0; return [lerp(f.B0[0], HX, ut3(u)), f.B0[1] + f.vy * tau - f.g * tau * tau / 2, lerp(ZC, ZK, ut3(u)), 0, false]; }
  return [HX, BVILA - tryck(t), ZK, bump(f.T1 - 0.02, f.T1 + 0.1, t, 0.05), true];
}
// klockan: varje ringning är en knuff som klingar av; den svänger 1,1 gånger/s och högst ±0,17 (klar av stolpen). Kolven följer 0,1 s efter
// och slår i klockans kant i varje vändläge, där ett ding läggs (ljudet)
const RING = [[LAND[0] + 0.1, 1, 3.6], [S('22') + 0.15, 0.8, 2.6], [LAND[1] + 0.1, 0.75, 3.2]], HZS = 1.1, AMP = 0.17;
const klockVinkel = t => Math.max(-AMP, Math.min(AMP, RING.reduce((a, [r, k, d]) => t < r ? a : a + AMP * k * Math.sin(2 * PI * HZS * (t - r)) * mjuk((t - r) / 0.15) * Math.exp(-(t - r) / (d * 0.45)) * (1 - mjuk((t - r - d) / 0.6)), 0)));
const DING = RING.flatMap(([r, k, d]) => Array.from({ length: Math.floor(d * HZS * 2) }, (_, n) => { const t = r + (0.25 + n / 2) / HZS + 0.1; return [t, k * Math.exp(-(t - r) / (d * 0.45))]; })).filter(([, v]) => v > 0.12);
// hinken gungar till när bollen landar (runt botten)
const hinkVinkel = t => LAND.reduce((a, l) => a + 0.03 * Math.sin(PI * k01((t - l) / 0.35)), 0);

// ---- kritan ritar kulan och bron (kritan-ritar.js), och puttar kulan två gånger ----
const KR = kritan(cam), { skarm } = KR, KS = KRITAN.SKALA_SCEN * 1.25;
const KULBILD = (() => { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = '#FFF'; x.beginPath(); x.arc(128, 128, 124, 0, 7); x.fill();
  x.save(); x.beginPath(); x.arc(128, 128, 120, 0, 7); x.clip(); x.fillStyle = '#E5302A'; x.fillRect(0, 0, 256, 256);
  x.fillStyle = ton('#E5302A', -0.1); x.beginPath(); for (let i = 0; i <= 40; i++) { const th = PI * i / 40; x.lineTo(128 - 0.56 * 120 * Math.sin(th), 128 - 120 * Math.cos(th)); }
  for (let i = 40; i >= 0; i--) { const th = PI * i / 40; x.lineTo(128 + 0.035 * 120 * Math.sin(th), 128 - 120 * Math.cos(th)); } x.fill(); x.restore(); return c.toDataURL(); })();
const KULIMG = await bild(KULBILD), KULDRAG = ['M128 9 A119 119 0 1 1 127.9 9'];   // bara ringen, inget mönster (Sanna 2026-12-17 om 0:13)
const KULYTA = new THREE.Mesh(new THREE.PlaneGeometry(2 * RK, 2 * RK), new THREE.MeshBasicMaterial({ map: tex(KULIMG), transparent: true })); KULYTA.visible = false; scen.add(KULYTA);
{ const [x, y] = kulan(0); KULYTA.position.set(x, Y0 + y, KZ + RK); }
const KULFYLL = [S('04') - 0.4, S('04') + 0.1];   // fylls i luften, faller i FALL
KR.teckning('kula', KULBILD, KULDRAG, ruta(KULIMG), KULYTA, { in: [S('03') + 0.1, S('03') + 0.5], rit: [S('03') + 0.55, S('03') + 2.4], vanta: [S('03') + 2.5, KULFYLL[0] - 0.05], ut: [S('04') + 0.3, S('04') + 1.1] },
  KULFYLL, [150, -130], { gnista: 30 });
// bron: brons delar (bro-drag.json, bildens px)
// sedan 2026-12-17 kväll brons linjer mätta på den bruna bron, inte på klistermärkets vita kant (Sanna om 0:40: "better drawing of bro", två gånger):
// ytterkonturen, öppningarna under räcket, däckets framkant och de främre stolparnas innersidor (bro-drag.py)
const BRODRAG = await (await fetch(new URL('./bro-drag.json', import.meta.url))).json();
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
const B5 = ['b0', 'b1', 'b2', 'b3', 'b4'], LYS = FARGER.map(f => new THREE.Color(f));   // brickan lyser i sin egen färg (vitt gjorde den röda rosa)
// inget gult sken på rutschkanan när kulan rullar ut på bron (Sanna 2026-12-17 om 1:27: "remove gula kanan to över bron")
const GLIMT = [['kula', S('04') + 0.1, false], ['bro', S('11') + 0.1, false], ...B5.map((b, i) => [b, S('18a') + TAL[i]]), ...B5.map(b => [b, S('19') + 0.05]),
  ['kula', S('25') + 0.7], ...B5.map((b, i) => [b, S('27a') + FARG[i]]), ['boll', S('28') + 0.85],
  ...B5.map(b => [b, S('31') + 0.25]), ['boll', S('32') + 0.25], ['kula', S('33') + 0.25]];
const arBricka = n => n[0] === 'b' && n !== 'boll';
const SKEN = Object.fromEntries([...new Set(GLIMT.map(g => g[0]))].filter(n => !arBricka(n)).map(n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  const r = n === 'bro' ? 0.26 : 0.13; s.scale.set(r, r, 1); scen.add(s); return [n, s]; }));

ljuset(scen, DAGSLJUS);
const DOF = djupskarpa(SC);
// vit kant runt alla 3D-saker (kant3d.js, 3 px + 1 % av höjden i bild). Klockan, knappen och plankan får egna, så att de syns mot stolpen och foten
const KANTK = 0.5, KANT = kant3d(DOF, KANTK);   // halva kanten (Sanna 2026-12-23: "less white outline")
KANT.lagg(RUTSCH); KANT.lagg(STOLPE, { utom: [KNAPP, KLOCKA, KOLV] }); for (const g of [KNAPP, KLOCKA, KOLV, HINK]) KANT.lagg(g);
KANT.lagg(PLG, { utom: [PL] }); KANT.lagg(PL); { const id = KANT.lagg(BRICKOR[0].m); for (const b of BRICKOR.slice(1)) KANT.lagg(b.m, { med: id }); }   // brickorna en gemensam: mellan dem räcker bildens egen kant
// kulan och bollen: en vit skiva i klotets mitt, vänd mot kameran, så att kanten är en jämn ring runt klotet. Det som står framför
// (rännans kant, hinken) döljer den som klotet, och den drar aldrig ut längs rännan som skalet gjorde
const RINGAR = [KULA, BOLL].map(k => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: '#FFFDF6' })); m.name = 'kant ' + k.g.name; scen.add(m); return [k, m]; });
function ringar() { for (const [k, m] of RINGAR) { m.visible = k.g.visible; if (!m.visible) continue; k.g.getWorldPosition(m.position); m.quaternion.copy(cam.quaternion);
  const d = cam.position.distanceTo(m.position), px = 1080 / (2 * d * Math.tan(cam.fov * PI / 360)); m.scale.setScalar(k.r * Math.max(k.g.scale.x, k.g.scale.y) + KANTK * (3 / px + 0.02 * k.r)); } }

async function bildruta(t) {
  TITEL.G.visible = t < S('02') + 2.6;
  if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = reser((t - 0.3 - i * 0.07) / 0.4); o.visible = e > 0.01; o.scale.setScalar(Math.max(0.01, e)); }
  BROK.m.visible = BROK.flik.visible = t >= BROFYLL[1];
  LAND_.lev(t);
  // brickorna och gungbrädan
  const th = brickvinklar(t), tl = tilt(t);
  BRICKOR.forEach((b, i) => b.m.rotation.z = -th[i]); PL.rotation.z = -tl;
  // kulan
  const [kx, ky, ks] = kulan(t);
  KULA.g.visible = t >= KULFYLL[1]; KULA.g.position.set(kx, Y0 + ky, KZ); KULA.m.rotation.z = -ks / RK;
  // knappen, hinken på den och klockan
  const p = tryck(t), [bx, by, bz, tr, iHinken] = bollen(t);
  KNAPP.position.y = -p; HINK.position.set(HX, Y0 + KNTOPP - p, ZK); HINK.rotation.z = -hinkVinkel(t);
  const kv = klockVinkel(t); KLOCKA.rotation.z = kv; KOLV.rotation.z = klockVinkel(t - 0.1) * 1.15;
  HINK.updateMatrixWorld();
  if (iHinken) BOLL.g.position.copy(HINK.localToWorld(v3(0, BVILA - KNTOPP, 0))); else BOLL.g.position.set(bx, Y0 + by, bz);
  BOLL.g.scale.set(1 + 0.1 * tr, 1 - 0.15 * tr, 1 + 0.1 * tr);
  BOLL.m.rotation.z = -(bx - FLYG[0].B0[0]) / RB;
  // glimtarna
  const plats = { kula: () => KULA.g.position, boll: () => BOLL.g.position, bro: () => v3(XB, Y0 + 0.08, BROZ + 0.03), rutsch: () => v3((RX0 + RX1) / 2, Y0 + rutschY((RX0 + RX1) / 2) + 0.03, RZ),
    ...Object.fromEntries(BRICKOR.map((b, i) => ['b' + i, () => { const [x, y] = topp(b.e, th[i]); return v3((b.e + x) / 2, Y0 + y * 0.55, ZC + 0.06); }])) };
  for (const [n, s] of Object.entries(SKEN)) { const op = Math.max(0, ...GLIMT.filter(g => g[0] === n).map(([, t0]) => bump(t0, t0 + 0.9, t, 0.25))); s.visible = op > 0.01; if (s.visible) { s.position.copy(plats[n]()); s.material.opacity = 0.75 * op; } }
  BRICKOR.forEach((b, i) => { const op = Math.max(0, ...GLIMT.filter(g => g[0] === 'b' + i).map(([, t0]) => bump(t0, t0 + 0.9, t, 0.25)));
    for (const m of new Set([].concat(b.m.material))) m.emissive.copy(LYS[i]).multiplyScalar(0.3 * op); });
  scen.updateMatrixWorld(true);
  // overlay: kritan, gnistorna och siffrorna (klistermärken, rad 18–19)
  KULYTA.position.set(kx, Y0 + ky, KZ + RK); KULYTA.updateMatrixWorld();
  let ov = KR.rita(t) + putt(t, PUTT[0]) + putt(t, PUTT[1]);
  for (const [n, t0, gn] of GLIMT) if (gn !== false) ov += KR.glimt(t, t0, plats[n](), n[0] === 'b' && n !== 'boll' ? 60 : 50, 4, 26);
  if (t > S('18a') - 0.2 && t < S('20')) BRICKOR.forEach((b, i) => { const [x, y] = topp(b.e, th[i]), [sx, sy] = skarm(v3((b.e + x) / 2, Y0 + y + 0.055, ZC + 0.06));
    ov += klistermarke(t, { x: sx, y: sy, d: 96, t0: S('18a') + TAL[i], t1: S('19') + L_('18') + 0.5, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4][i] }); });
  $('ov').innerHTML = ov;
  ringar(); KANT.satt(cam); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, lugna glidningar mellan stoppen; klipp bara i kritövergången (NOLL) ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = ZC) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const KX = TRAFF - STUDS;   // där kulan vilar sist
const VY = { titel: () => [v3(TX, Y0 + 1.75, 2.4), v3(TX, TY + 0.05, TZ), 32],   // titeln i himlen; kameran åker ner till hel på rad 02
  hel: () => [v3(0.0, Y0 + 1.12, ZC + 3.3), v3(0.0, Y0 + 0.42, ZC - 0.1), 30], hel2: () => [v3(0.05, Y0 + 0.95, ZC + 3.35), v3(0.0, Y0 + 0.4, ZC - 0.1), 30],   // lite uppåt, så att dalen och solen syns
  kulan: vy(KX - 0.02, 0.24, 0.7, KX - 0.02, 0.06, KZ),
  topp: vy(-1.18, 0.5, 0.9, -1.27, 0.26), rutsch: vy(-1.05, 0.45, 1.3, -1.15, 0.15), backen: vy(-0.8, 0.42, 1.15, -0.84, 0.08),
  nara: vy(-0.88, 0.2, 0.55, -0.9, 0.04), bron: vy(-0.68, 0.4, 1.1, -0.72, 0.08), brickor: vy(-0.1, 0.5, 1.35, -0.1, 0.12),
  rakna: vy(-0.3, 0.42, 1.2, -0.1, 0.16), farg: vy(-0.5, 0.22, 0.95, -0.05, 0.1), flyg: vy(0.8, 0.55, 1.5, 0.82, 0.22, ZC + 0.1),
  hink: vy(HX, 0.42, 0.8, HX, 0.12, ZK), klocka: vy(HX + 0.15, 0.42, 1.0, HX + 0.15, 0.24, ZK), klocka2: vy(HX + 0.22, 0.48, 0.85, HX + 0.22, 0.33, ZK) };
const BLUR = { titel: 0.002, kulan: 0.006, hel: 0.003, hel2: 0.003, brickor: 0.004, flyg: 0.004, rakna: 0.005, rutsch: 0.005, backen: 0.005, bron: 0.005, farg: 0.006, topp: 0.006, hink: 0.006, klocka: 0.006, nara: 0.007, klocka2: 0.007 };
scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => BLUR[n] ?? 0.003 }), { glid } = KAM;
const GLIDER = { '02': [0.1, 2.6], '33': [-0.2, 1.6], '03': [-1.0, 1.4], '07': [0.2, 2.2], '08': [0, 1.6], '09': [0, 1.3], '10': [-0.8, 1.1], '14': [0.3, 2.2], '15': [0.3, 2.2], '17': [0, 1.5],
  '20': [-0.9, 1.0], '22': [-1.4, 2.4], '25': [0, 2.4], '27a': [-1.6, 2.0], '28': [-0.6, 1.2], '29': [0.4, 1.8], '30': [0, 2.2] };
let forra = 'titel';
for (const r of RAD) {
  if (r.id === '01') { KAM.vy(0, 'titel'); continue; }
  if (r.id === '34') { const [x, y] = kulan(r.s); KAM.irisVid(r.s, v3(x, Y0 + y, KZ), 230, { iris: [0, 1.1, 1.45, 2.2], len: true }); continue; }
  if (r.id === '24') { KAM.vy(NOLL, 'hel'); forra = 'hel'; continue; }
  if (r.id === '21') continue;   // ingen egen vy: kameran glider i ett svep från flyget till klockan (rad 22), Sanna om 1:13: "a bit jagged cuts here"
  const namn = r.st.vy; if (!namn || namn === forra || namn === 'bord') continue; forra = namn;
  const [o, d] = GLIDER[r.id] || [0, 1.5]; glid(r.s + o, d, namn);
}

// ---- ljudet: rörelsens ljud räknas ur rörelsen (som provet), radernas övriga ljud ligger kvar. Filerna jämnade (nivaer.json) ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const RORELSE = /^(rull|glid|knack|klonk|boing|plopp|tra-knarr|ringklocka|klockstolpe|lampa-klick|skrrrrt-kort)\//;
const e_ = (t, f, v, o = {}) => ({ t, fil: EF + f + '.m4a', vol: VOL(f) * v / 0.7, ...o });
const EXTRA = [
  ...PUTT.map(n => e_(n, 'knack/knack-1', 0.3)), e_(FALL.t1, 'knack/knack-2', 0.4), e_(FALL.t1 + FALL.sd, 'knack/knack-3', 0.15),   // kulan landar och studsar
  e_(R1.T0, 'rull/rull-1', 0.5, { langd: R1.T1 - R1.T0, loop: true, fade: 0.6 }), e_(R1.nar(RX0 + 0.02), 'glid/glid-1', 0.45),
  e_(R2.T0, 'rull/rull-1', 0.45, { langd: R2.T1 - R2.T0 + 0.05, loop: true, fade: 0.1 }), e_(R2.nar(XB - BROB / 2 + 0.02), 'tra-knarr/tra-knarr-1', 0.2),
  e_(R3.T0, 'rull/rull-1', 0.3, { langd: R3.T1 - R3.T0 + 0.05, loop: true, fadeIn: 0.3, fade: 0.1 }), e_(R3.nar(RX0 + 0.02), 'glid/glid-1', 0.3), e_(R3.nar(XB - BROB / 2 + 0.02), 'tra-knarr/tra-knarr-1', 0.15),
  ...K1.START.map((s, i) => e_(s, `knack/knack-${i % 3 + 1}`, 0.5)), e_(K1.VILAR, 'knack/knack-2', 0.35),
  ...KED2.START.map((s, i) => e_(s, `knack/knack-${i % 3 + 1}`, 0.3)),
  e_(SLAG[0], 'klonk/klonk-1', 0.6), e_(NERE[0], 'boing/boing-1', 0.4), e_(LAND[0], 'plopp/plopp-1', 0.6),
  e_(SLAG[1], 'klonk/klonk-1', 0.4), e_(NERE[1], 'boing/boing-1', 0.35), e_(LAND[1], 'plopp/plopp-1', 0.5),
  ...LAND.map((l, i) => e_(l + 0.06, 'lampa-klick/lampa-klick-1', [0.6, 0.45][i])),   // knappen
  ...DING.map(([t, v], i) => e_(t, `klockstolpe/klockstolpe-${i % 2 ? 'ding' : 'dong'}`, 0.55 * v)),   // kolven slår i klockan: djupt dong, ljusare ding (ElevenLabs 2026-12-17)
  // radljud med { langd, fade } (bäckens porl)
  ...RAD.flatMap(r => (r.ljud || []).filter(l => l[3] && !RORELSE.test(l[0])).map(([f, o, v, x]) => e_(r.s + o, f, v, x))),
  // mattan från rad 02, tonad in och ut
  e_(S('02'), MATTA[0], MATTA[1], { langd: DURATION - S('02'), loop: true, fadeIn: 2, fade: 2.5 }),
];
window.KEDJA = { NOLL, PUTT, R1: [R1.T0, R1.T1], R2: [R2.T0, R2.T1], R3: [R3.T0, R3.T1], START1: K1.START, VILAR1: K1.VILAR, START2: KED2.START, K2, SLAG, NERE, LAND, RING, DING: DING.map(d => +d[0].toFixed(2)) };
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3] && !RORELSE.test(l[0])) })) }, KAM.plan(DURATION), bildruta,
  { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0], 0], RIT: KR.RIT, extra: EXTRA });
