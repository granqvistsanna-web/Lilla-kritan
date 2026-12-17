// 100: stillbilderna till storyboarden (grind 5) i three.js-boken. Uppslaget och sakerna ur provet (kedja-prov/kedja.js, godkänt 2026-12-17),
// banan förlängd: rutschkanan (rutschkana-gul), bäcken (kod), träbron från 099 (bro-tra), fem brickor, gungbrädan, bollen, hinken (hink-gul)
// och ringklockan. window.rad(s) ställer boken i radens läge (s ur rader.mjs). Rörelserna kommer i grind 6; bilderna visar var allt är.
import * as THREE from 'three';
import { duk, tex, ton, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, lad, bredare, mark, kortmotor, PARM, urklipp, baksida, djup, skugga, ljuset, djupskarpa, mat, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';

const SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', R_ = '/assets/rekvisita/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, Y0 = SIDA, ZC = 0.15;

const [HIMMEL, KB, KF, MOLN1, MOLN2, SOL, TRAD1, TRAD2, BRO, HINK, KLOCKA] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'sol-bok', 'trad-var-1', 'trad-var-2'].map(n => P + n + '.png'),
  ...['bro-tra/cut/bro-tra', 'hink-gul/cut/hink-gul', 'ringklocka/cut/ringklocka'].map(n => R_ + n + '.png')].map(lad));
// krityta för 3D-sakerna (Kritans musik: en färg per sak, krita, inga vita kanter; Sanna 2026-12-17)
function kritTex(farg) { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 256); x.lineCap = 'round';
  for (let i = 0; i < 900; i++) { const u = (i * 97.3) % 256, v = (i * 61.7 + (i % 7) * 13) % 256, l = 6 + (i % 5) * 4;
    x.strokeStyle = ton(farg, i % 2 ? 0.07 : -0.06); x.globalAlpha = 0.35; x.lineWidth = 1.5 + (i % 3); x.beginPath(); x.moveTo(u, v); x.lineTo(u + l, v - l * 0.35); x.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; }
const kritMat = farg => new THREE.MeshLambertMaterial({ map: kritTex(farg) });

// ---- boken (röd pärm, kulan i siluett) ----
const SILUETT = (() => { const c = duk(512, 512), x = c.getContext('2d'); x.fillStyle = '#000'; x.beginPath(); x.arc(256, 256, 200, 0, 7); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.lineWidth = 46; x.beginPath(); x.arc(256, 256, 120, -1.2, 1.2); x.stroke(); return c; })();
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#E8483B', figur: SILUETT, oppna: PARM, storlek: BOK });
const FORE = new Set(scen.children), FOREI = new Set(insida.children);
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true, mjuk: true });
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
pa(SOL, 0.5, 0.6, 1.05);
pa(MOLN1, 0.22, -0.7, 0.92, 0.016); pa(MOLN2, 0.16, 0.05, 1.12, 0.022);
platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), BR, 0, 0, DJ);
kort(bredare(KB, 5.2 * BOK), 2.15 / 5.2, 0, -0.6); kort(bredare(KF, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47);
kort(TRAD1, 0.62, -1.1, -0.32); kort(TRAD2, 0.56, 1.08, -0.3);

// ---- bäcken i dammens stil (062): kritkorn, några långa ljusa streck, en låg krämvit kant på båda sidor (Sanna 2026-12-17) ----
const XB = -0.72, BB = 0.2;
{ const c = duk(256, 1024), x = c.getContext('2d'); x.fillStyle = '#66A9DC'; x.fillRect(0, 0, 256, 1024);
  for (let i = 0; i < 9000; i++) { const u = (i * 37.17) % 256, v = (i * 91.31) % 1024; x.fillStyle = i % 3 ? 'rgba(90,160,215,0.5)' : 'rgba(120,185,232,0.55)'; x.fillRect(u, v, 2, 2); }
  x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineCap = 'round';
  for (const [u, v, l, b] of [[70, 90, 220, 0.25], [170, 330, 180, -0.2], [90, 560, 240, 0.3], [180, 800, 170, -0.25]]) {
    for (let j = 0; j < 40; j++) { x.lineWidth = 2 + (j % 3); x.globalAlpha = 0.25; const o = (j % 8) - 4, w = (j * 7) % 14 - 7;
      x.beginPath(); x.moveTo(u + o, v + w); x.quadraticCurveTo(u + o + b * l, v + l / 2 + w, u + o, v + l + w); x.stroke(); } }
  x.globalAlpha = 1;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(BB, DJ * 0.96), mat(tex(c))); m.rotation.x = -Math.PI / 2; m.position.set(XB, Y0 + 0.0012, 0); m.receiveShadow = true; scen.add(m);
  const KANT = 0.022, KH = 0.007, topp = new THREE.MeshLambertMaterial({ color: '#FBF7EE' }), sida = new THREE.MeshLambertMaterial({ color: '#CFC4AA' });
  for (const sx of [-1, 1]) { const k = skugga(new THREE.Mesh(new THREE.BoxGeometry(KANT, KH, DJ * 0.96), [sida, sida, topp, sida, sida, sida]));
    k.position.set(XB + sx * (BB / 2 + KANT / 2 - 0.004), Y0 + KH / 2, 0); scen.add(k); } }

// ---- korten på banan. px: bildens egna mått (lad beskär till bbox); k = meter per px ----
const papper = new THREE.MeshLambertMaterial({ color: '#F4ECDD' });
// rutschkanan i 3D (gul, ingen vit kant): stege, plattform, en ränna som böjer ner till en kort fot. Kulan rullar i rännan (z = KZ)
const RX0 = -1.31, RX1 = -1.05, RXE = -0.99, RH = 0.3, RY1 = 0.016, RBR = 0.1, RZ = ZC + 0.02;
const rutschY = x => x <= RX0 ? RH : x >= RX1 ? RY1 : RY1 + (RH - RY1) * (1 + Math.cos(Math.PI * (x - RX0) / (RX1 - RX0))) / 2;
const rutschN = x => { const d = (rutschY(x + 0.002) - rutschY(x - 0.002)) / 0.004, l = Math.hypot(1, d); return [-d / l, 1 / l]; };
{ const GUL = kritMat('#F6C531'), MORK = kritMat(ton('#F6C531', -0.12)), g = new THREE.Group();
  const profil = (over, under, x0 = -1.37, x1 = RXE) => { const sh = new THREE.Shape(), n = 40, X = i => x0 + (x1 - x0) * i / n;
    sh.moveTo(X(0), rutschY(X(0)) + over); for (let i = 1; i <= n; i++) sh.lineTo(X(i), rutschY(X(i)) + over);
    for (let i = n; i >= 0; i--) sh.lineTo(X(i), rutschY(X(i)) - under); return sh; };
  const ex = (sh, d) => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 1 });
  const bad = skugga(new THREE.Mesh(ex(profil(0, 0.012), RBR), GUL)); bad.position.z = -RBR / 2; g.add(bad);
  for (const sz of [-1, 1]) { const v = skugga(new THREE.Mesh(ex(profil(0.03, 0), 0.01), GUL)); v.position.z = sz * (RBR / 2) - (sz < 0 ? 0.01 : 0); g.add(v); }
  // stegen: två skenor och pinnar, lutar lite bakåt
  const SB = [-1.44, 0], ST = [-1.37, RH];
  const sken = (a, b, r, m) => { const d = v3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), c = skugga(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), m));
    c.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); c.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); g.add(c); };
  for (const sz of [-1, 1]) { sken([SB[0], 0, sz * 0.055], [ST[0], RH + 0.07, sz * 0.055], 0.007, MORK); sken([RXE - 0.25, 0, sz * 0.055], [RXE - 0.25, rutschY(RXE - 0.25), sz * 0.055], 0.006, MORK); }
  for (let i = 1; i <= 5; i++) { const f = i / 6, x = SB[0] + (ST[0] - SB[0]) * f, y = RH * f; sken([x, y, -0.055], [x, y, 0.055], 0.0055, MORK); }
  const plat = skugga(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, RBR + 0.012), GUL)); plat.position.set(-1.34, RH - 0.006, 0); g.add(plat);
  g.position.set(0, Y0, RZ); scen.add(g); }
// bron: bbox 1–1673 × 1–752, bredd 0,36 över bäcken. Däcket (bågens ovansida) mätt ur alfan: px 837 → y 337
const BH = 0.36 * 751 / 1672, BK = BH / 751;
const BROK = kort(BRO, BH, XB, ZC - 0.012);
const BROKONTUR = await (async () => {   // kritans kontur av bron (bro-tra-kontur.json, bildens px)
  const j = await (await fetch(R_ + 'bro-tra/cut/bro-tra-kontur.json')).json(), c = duk(1675, 754), x = c.getContext('2d');
  x.strokeStyle = '#3a2a20'; x.lineWidth = 12; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(j.d));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1675 * BK, 754 * BK), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.position.set(XB, Y0 + 754 * BK / 2, ZC - 0.011); scen.add(m); return m; })();
// hinken (bbox 2–1455 × 2–1814, kanten på rad 590) och klockan, till höger om gungbrädan
// flyttade fram från hörnet vid trädet (Sanna 2026-12-17: "other place for watch", den hamnade alltid i bildens hörn)
const HH = 0.16, HX = 0.88, HZ = ZC + 0.24, HKANT = Y0 + (1814 - 590) * HH / 1812, KH = 0.15, KX = 1.01;
const HINKK = kort(HINK, HH, HX, HZ + 0.04), KLOCKK = kort(KLOCKA, KH, KX, HZ);

// ---- kulan och bollen (provet) ----
function kulTex(farg, rand) { const c = duk(256, 128), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 128);
  x.fillStyle = rand; for (const u of [40, 168]) x.fillRect(u, 0, 26, 128); x.fillStyle = ton(farg, -0.06); x.fillRect(0, 118, 256, 10); return tex(c); }
function klot(r, farg, rand) { const g = new THREE.Group(), m = skugga(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshLambertMaterial({ map: kulTex(farg, rand) })));
  const kant = new THREE.Mesh(new THREE.SphereGeometry(r * 1.09, 40, 24), new THREE.MeshBasicMaterial({ color: '#FFFFFF', side: THREE.BackSide })); g.add(m, kant); scen.add(g); return { g, m, r }; }
const KULA = klot(0.035, '#E5302A', '#F6C531'), BOLL = klot(0.042, '#2F6FD6', '#FFFFFF'), R = KULA.r, RK = R * 1.09, KZ = ZC + 0.02;
const KULKONTUR = new THREE.Mesh(new THREE.TorusGeometry(R, 0.0025, 8, 48), new THREE.MeshBasicMaterial({ color: '#3a2a20' })); scen.add(KULKONTUR);

// ---- brickorna och gungbrädan (provet, 0,2 åt höger) ----
const SH = 0.2, H = 0.22, TH = 0.032, W = 0.11, AVST = 0.14, FARGER = ['#E8483B', '#F28C28', '#F6C531', '#4BB35E', '#3B7FD9'];
function bricktex(farg) { const c = duk(160, 320), x = c.getContext('2d'); x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, 160, 320);
  x.beginPath(); x.roundRect(10, 10, 140, 300, 14); x.fillStyle = farg; x.fill();
  x.lineWidth = 7; x.strokeStyle = ton(farg, -0.09); x.globalAlpha = 0.55; x.beginPath(); x.roundRect(13, 13, 134, 294, 12); x.stroke(); return tex(c); }
const BRICKOR = FARGER.map((f, i) => { const g = new THREE.BoxGeometry(TH, H, W); g.translate(-TH / 2, H / 2, 0);
  const yta = new THREE.MeshLambertMaterial({ map: bricktex(f) }), kant = new THREE.MeshLambertMaterial({ color: ton(f, -0.05) });
  const m = skugga(new THREE.Mesh(g, [yta, yta, kant, kant, kant, kant])); const e = -0.55 + SH + i * AVST + TH / 2; m.position.set(e, Y0, ZC); scen.add(m); return { m, e }; });
const L = 0.2, k = 2 * L / 938, HT = (681 - 505) * k, A = Math.asin(HT / L), PX = 0.3316 + SH;
// gungbrädan i 3D (röd, ingen vit kant), i samma mått som kortet den ersätter: plankans ovansida 72 px över vridpunkten, handtagen vid ±367 px upp till 153 px
const PL = new THREE.Group(); {
  const ROD = kritMat('#E0503F'), MORK = kritMat(ton('#E0503F', -0.12)), D = 0.065;
  const pl = skugga(new THREE.Mesh(new THREE.BoxGeometry(940 * k, 32 * k, D), ROD)); pl.position.y = 56 * k; PL.add(pl);
  for (const su of [-1, 1]) { const st = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 78 * k, 10), MORK)); st.position.set(su * 367 * k, 111 * k, 0); PL.add(st);
    const gr = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.05, 10), MORK)); gr.rotation.x = Math.PI / 2; gr.position.set(su * 367 * k, 150 * k, 0); PL.add(gr); }
  PL.position.set(PX, Y0 + HT, ZC); scen.add(PL);
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0.045, -HT); tri.lineTo(-0.045, -HT); tri.closePath();
  const fot = skugga(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 }), MORK));
  fot.position.set(PX, Y0 + HT, ZC - 0.02); scen.add(fot);
  const nav = skugga(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 16), MORK)); nav.rotation.x = Math.PI / 2; nav.position.set(PX, Y0 + HT + 0.01, ZC); scen.add(nav); }
const iPlanka = (t, [u, v]) => [PX + u * k * Math.cos(t) + v * k * Math.sin(t), HT - u * k * Math.sin(t) + v * k * Math.cos(t)];
const VTOPP = 505 - 433;
const lokal = ([qx, qy], e, th) => { const x = qx - e; return [x * Math.cos(th) - qy * Math.sin(th), x * Math.sin(th) + qy * Math.cos(th)]; };
const bakom = (q, e, th) => { const [u, v] = lokal(q, e, th); return u < 0 && v > 0 && v < H; };
const forbi = (q, e, th) => { const [u, v] = lokal(q, e, th); return u > -TH && v < H; };
const topp = (e, th) => [e + H * Math.sin(th), H * Math.cos(th)];
function storsta(krock) { if (!krock(Math.PI / 2)) return Math.PI / 2; let a = 0, b = Math.PI / 2; for (let n = 0; n < 30; n++) { const m = (a + b) / 2; krock(m) ? b = m : a = m; } return a; }
const motBricka = (e, n) => th => forbi(topp(e, th), n.e, n.th);
const motPlanka = (e, tilt) => th => { const p = topp(e, th), hand = iPlanka(tilt, [145 - 512, 505 - 352]), spets = iPlanka(tilt, [42 - 512, VTOPP]);
  if (bakom(hand, e, th) || bakom(spets, e, th)) return true; const fot = iPlanka(tilt, [145 - 512, VTOPP]);
  if (p[0] > spets[0] && p[0] < fot[0]) return p[1] < spets[1] + (p[0] - spets[0]) * (fot[1] - spets[1]) / (fot[0] - spets[0]); return false; };
function vinklar(lage, tilt) {   // star: alla uppe; halv: de tre första lutar, 4 och 5 står; nere: alla lutar, den blå mot plankan
  const th = [0, 0, 0, 0, 0]; if (lage === 'star') return th;
  let fran = 2; if (lage === 'nere') { th[4] = storsta(motPlanka(BRICKOR[4].e, tilt)); fran = 3; }
  for (let i = fran; i >= 0; i--) th[i] = storsta(motBricka(BRICKOR[i].e, { e: BRICKOR[i + 1].e, th: th[i + 1] })); return th; }
const RB = BOLL.r, RKB = RB * 1.1, DB = 173;
const bollPaPlanka = tl => { const [x, y] = iPlanka(tl, [DB, VTOPP]); return [x + RKB * Math.sin(tl), y + RKB * Math.cos(tl)]; };

// ---- kulans platser ----
const pRutsch = x => { const [nx, ny] = rutschN(x); return [x + RK * nx, Y0 + rutschY(x) + RK * ny]; };
const KULPLATS = {
  topp: pRutsch(-1.32), mitt: pRutsch((RX0 + RX1) / 2), fot: pRutsch(RXE - 0.02),
  backen: [XB - BB / 2 - 0.08 - RK, Y0 + RK], bron: [XB, Y0 + (752 - 337) * BK + RK], fore: [-0.52, Y0 + RK],
  vid: [BRICKOR[0].e - TH - RK - 0.004, Y0 + RK] };

// ---- glimt, siffror, kritan, kritsvepet ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMTAR = Array.from({ length: 6 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); scen.add(s); return s; });
function siffra(n, farg) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = ton(farg, -0.12); x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = FARGER.map((f, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.095), new THREE.MeshBasicMaterial({ map: siffra(String(i + 1), f), transparent: true, depthWrite: false })); scen.add(m); return m; });
const SVEP = (() => { const c = duk(1024, 576), x = c.getContext('2d'); x.lineCap = 'round';
  [['#E8483B', 150], ['#F6C531', 290], ['#3B7FD9', 430]].forEach(([f, y], i) => { x.strokeStyle = f; x.globalAlpha = 0.85; x.lineWidth = 120; x.beginPath(); x.moveTo(-40, y + 40);
    for (let u = 0; u <= 1100; u += 110) x.lineTo(u, y + (i % 2 ? -1 : 1) * 30 * Math.sin(u / 160)); x.stroke(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5625), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false })); m.renderOrder = 9; scen.add(m); return m; })();

const NYA = [...scen.children.filter(o => !FORE.has(o)), ...insida.children.filter(o => !FOREI.has(o))];   // före ljuset: lamporna ska lysa även när boken är stängd
ljuset(scen);
const DOF = djupskarpa(SC);

// ---- vyerna ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = ZC) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const VY = { ...BOKVYER,
  hel: () => [v3(-0.12, Y0 + 1.0, ZC + 2.75), v3(-0.12, Y0 + 0.12, ZC - 0.1), 30],
  hel2: () => [v3(0.0, Y0 + 0.75, ZC + 2.85), v3(-0.1, Y0 + 0.1, ZC - 0.1), 30],
  topp: vy(-1.18, 0.5, 0.9, -1.27, 0.26), rutsch: vy(-1.05, 0.45, 1.3, -1.15, 0.15), backen: vy(-0.8, 0.42, 1.15, -0.84, 0.08),
  nara: vy(-0.88, 0.2, 0.55, -0.9, 0.04), bron: vy(-0.68, 0.4, 1.1, -0.72, 0.08), brickor: vy(-0.1, 0.5, 1.35, -0.1, 0.12),
  rakna: vy(-0.32, 0.4, 1.15, -0.14, 0.12), farg: vy(-0.5, 0.22, 0.95, -0.05, 0.1), flyg: vy(0.68, 0.5, 1.35, 0.7, 0.18, ZC + 0.1),
  hink: vy(0.9, 0.3, 0.8, 0.9, 0.08, HZ), klocka: vy(0.94, 0.3, 0.85, 0.94, 0.09, HZ), klocka2: vy(1.01, 0.22, 0.5, 1.01, 0.08, HZ),
};

window.rad = s => {
  const oppen = !!s.parm; satt(oppen ? PARM[1] : PARM[0]);
  for (const o of NYA) o.visible = oppen;
  // kulan
  const kp = s.kula && KULPLATS[s.kula === 'kontur' ? 'topp' : s.kula];
  KULA.g.visible = oppen && !!s.kula && s.kula !== 'kontur'; KULKONTUR.visible = oppen && s.kula === 'kontur';
  if (kp) { KULA.g.position.set(kp[0], kp[1], KZ); KULKONTUR.position.set(kp[0], kp[1], KZ + RK); KULA.m.rotation.z = -kp[0] / R; }
  // bron
  BROK.m.visible = oppen && s.bro === 1; BROKONTUR.visible = oppen && s.bro === 'kontur';
  // brickorna, gungbrädan, bollen
  const tl = (s.tilt ?? 1) * A, th = vinklar(s.brickor || 'star', tl);
  BRICKOR.forEach((b, i) => b.m.rotation.z = -th[i]); PL.rotation.z = -tl;
  let bp; if (s.boll === 'planka') bp = bollPaPlanka(tl);
  else if (s.boll === 'luft') { const b0 = bollPaPlanka(-A); bp = [(b0[0] + HX) / 2 + 0.02, Y0 + 0.36]; }   // z halvvägs mot hinken (nedan)
  else bp = [HX, HKANT - 0.012];
  BOLL.g.position.set(bp[0], s.boll === 'luft' || s.boll === 'planka' ? (s.boll === 'planka' ? Y0 + bp[1] : bp[1]) : bp[1], s.boll === 'hink' ? HZ + 0.01 : s.boll === 'luft' ? (ZC + HZ) / 2 : ZC);   // i hinken: bakom hinkens kort (HZ + 0,04)
  // hinken vickar och stöter i klockan
  HINKK.m.rotation.z = s.vick ? -0.1 : 0; KLOCKK.m.rotation.z = s.vick ? 0.07 : 0;
  // glimt
  const plats = { kula: () => KULA.g.position, boll: () => BOLL.g.position, bro: () => v3(XB, Y0 + 0.08, ZC + 0.02), rutsch: () => v3((RX0 + RX1) / 2, Y0 + rutschY((RX0 + RX1) / 2) + 0.03, RZ),
    ...Object.fromEntries(BRICKOR.map((b, i) => ['b' + i, () => { const [x, y] = topp(b.e, th[i]); return v3((b.e + x) / 2, Y0 + y * 0.55, ZC + 0.06); }])) };
  const gl = oppen ? s.glimt || [] : [];
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(plats[gl[i]]()); const r = gl[i] === 'bro' || gl[i] === 'rutsch' ? 0.45 : gl[i][0] === 'b' && gl[i] !== 'boll' ? 0.2 : 0.16; g.scale.set(r, r, 1); } });
  // siffrorna
  SIFFROR.forEach((m, i) => { m.visible = oppen && i < (s.siffror || 0); const [x, y] = topp(BRICKOR[i].e, th[i]); m.position.set(x, Y0 + y + 0.08, ZC + 0.07); });
  // kritan: den vanliga röda kritan ur verktyg/kritan-ritar.js (kritaBild), ritad i #ov på spetsens plats; 125° när den ritar och puttar, 140° när den väntar
  const KP = { topp: [kp?.[0] + RK * 0.72, kp?.[1] + RK * 0.72, 125], putt: [kp?.[0] - RK * 0.72, kp?.[1] + RK * 0.72, 125], putt2: [kp?.[0] - RK * 0.72, kp?.[1] + RK * 0.72, 125],
    bro: [XB + 0.15, Y0 + 0.05, 125], ut: [XB + 0.34, Y0 + 0.34, 140] }[s.kritan];
  // kameran
  const [pos, mal, fov] = VY[s.vy](); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  SVEP.visible = oppen && !!s.svep; if (s.svep) { const d = mal.clone().sub(pos).normalize(); SVEP.position.copy(pos).addScaledVector(d, 0.6); SVEP.quaternion.copy(cam.quaternion);
    const h = 2 * 0.6 * Math.tan(fov * Math.PI / 360); SVEP.scale.set(h * 1.78, h * 1.78, 1); }
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
  let ov = '';
  if (oppen && KP) { const q = v3(KP[0], KP[1], KZ).project(cam); ov = kritaBild((q.x + 1) * 960, (1 - q.y) * 540, { s: KRITAN.SKALA_SCEN * 1.25, v: KP[2] }); }
  document.getElementById('ov').innerHTML = ov;
};
window.klar = true;
