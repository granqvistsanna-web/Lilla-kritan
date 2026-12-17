// 100: stillbilderna till storyboarden (grind 5) i three.js-boken. Uppslaget och sakerna ur provet (kedja-prov/kedja.js, godkänt 2026-12-17),
// banan förlängd: rutschkanan (rutschkana-gul), bäcken (kod), träbron från 099 (bro-tra), fem brickor, gungbrädan, bollen, hinken (hink-gul)
// och ringklockan. window.rad(s) ställer boken i radens läge (s ur rader.mjs). Rörelserna kommer i grind 6; bilderna visar var allt är.
import * as THREE from 'three';
import { duk, tex, ton, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, lad, bredare, mark, kortmotor, PARM, urklipp, baksida, djup, skugga, ljuset, djupskarpa, mat, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';

const SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', R_ = '/assets/rekvisita/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, Y0 = SIDA, ZC = 0.15;

const [HIMMEL, KB, KF, MOLN1, MOLN2, SOL, TRAD1, TRAD2, PLANKA, TRIANGEL, RUTSCH, BRO, HINK, KLOCKA] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'sol-bok', 'trad-var-1', 'trad-var-2'].map(n => P + n + '.png'),
  ...['gungbrada/cut/gungbrada-sving', 'gungbrada/cut/gungbrada', 'rutschkana-gul/cut/rutschkana-gul', 'bro-tra/cut/bro-tra', 'hink-gul/cut/hink-gul', 'ringklocka/cut/ringklocka'].map(n => R_ + n + '.png')].map(lad));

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

// ---- bäcken: en blå remsa tvärs över uppslaget ----
const XB = -0.72, BB = 0.2;
{ const c = duk(256, 1024), x = c.getContext('2d'); x.fillStyle = '#5BB4E8'; x.fillRect(0, 0, 256, 1024);
  x.fillStyle = '#3E97D6'; x.fillRect(0, 0, 14, 1024); x.fillRect(242, 0, 14, 1024);
  x.strokeStyle = 'rgba(255,255,255,0.7)'; x.lineWidth = 7; x.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const y = 20 + i * 39, u = 50 + (i * 67) % 140; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + 18, y - 8, u + 36, y); x.stroke(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(BB, DJ * 0.96), mat(tex(c))); m.rotation.x = -Math.PI / 2; m.position.set(XB, Y0 + 0.0015, 0); m.receiveShadow = true; scen.add(m); }

// ---- korten på banan. px: bildens egna mått (lad beskär till bbox); k = meter per px ----
const papper = new THREE.MeshLambertMaterial({ color: '#F4ECDD' });
// rutschkanan: bbox 46–976 × 132–892, höjd 0,32
const RS = { h: 0.32, x0: -1.4, px0: 46, py1: 892 }; RS.k = RS.h / 760;
const rsx = px => RS.x0 + (px - RS.px0) * RS.k, rsy = py => Y0 + (RS.py1 - py) * RS.k;
const RUTSCHK = kort(RUTSCH, RS.h, RS.x0 + 930 * RS.k / 2, ZC - 0.012);
// bron: bbox 1–1673 × 1–752, bredd 0,36 över bäcken. Däcket (bågens ovansida) mätt ur alfan: px 837 → y 337
const BH = 0.36 * 751 / 1672, BK = BH / 751;
const BROK = kort(BRO, BH, XB, ZC - 0.012);
const BROKONTUR = await (async () => {   // kritans kontur av bron (bro-tra-kontur.json, bildens px)
  const j = await (await fetch(R_ + 'bro-tra/cut/bro-tra-kontur.json')).json(), c = duk(1675, 754), x = c.getContext('2d');
  x.strokeStyle = '#3a2a20'; x.lineWidth = 12; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(j.d));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1675 * BK, 754 * BK), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.position.set(XB, Y0 + 754 * BK / 2, ZC - 0.011); scen.add(m); return m; })();
// hinken (bbox 2–1455 × 2–1814, kanten på rad 590) och klockan, till höger om gungbrädan
const HH = 0.16, HX = 0.93, HKANT = Y0 + (1814 - 590) * HH / 1812, KH = 0.15, KX = 1.07;
const HINKK = kort(HINK, HH, HX, ZC + 0.06), KLOCKK = kort(KLOCKA, KH, KX, ZC + 0.02);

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
const kortMesh = (map, w, h) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); m.customDepthMaterial = djup(map); m.add(new THREE.Mesh(m.geometry, baksida(map))); return m; };
const PL = (() => { const i = PLANKA.image, m = kortMesh(PLANKA, i.width * k, i.height * k), cx = 39 + i.width / 2, cy = 339 + i.height / 2;
  m.geometry.translate(-(512 - cx) * k, (505 - cy) * k, 0); m.position.set(PX, Y0 + HT, ZC); scen.add(m); return m; })();
{ const i = TRIANGEL.image, m = kortMesh(TRIANGEL, i.width * k, i.height * k); m.position.set(PX + (381 + i.width / 2 - 512) * k, Y0 + (681 - (502 + i.height / 2)) * k, ZC - 0.004); scen.add(m); }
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
const pRutsch = (px, py, nx, ny) => [rsx(px) + RK * nx, rsy(py) + RK * ny];
const KULPLATS = {
  topp: pRutsch(300, 203, 0, 1), mitt: pRutsch(576, 456, 0.85, 0.53), fot: pRutsch(930, 793, 0, 1),
  backen: [XB - BB / 2 - 0.08 - RK, Y0 + RK], bron: [XB, Y0 + (752 - 337) * BK + RK], fore: [-0.52, Y0 + RK],
  vid: [BRICKOR[0].e - TH - RK - 0.004, Y0 + RK] };

// ---- glimt, siffror, kritan, kritsvepet ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMTAR = Array.from({ length: 6 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); scen.add(s); return s; });
function siffra(n, farg) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = ton(farg, -0.12); x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = FARGER.map((f, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.095), new THREE.MeshBasicMaterial({ map: siffra(String(i + 1), f), transparent: true, depthWrite: false })); scen.add(m); return m; });
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.0975; sp.rotation.x = Math.PI; kr.add(sp); kritan.add(kr); scen.add(kritan); }
const SVEP = (() => { const c = duk(1024, 576), x = c.getContext('2d'); x.lineCap = 'round';
  [['#E8483B', 150], ['#F6C531', 290], ['#3B7FD9', 430]].forEach(([f, y], i) => { x.strokeStyle = f; x.globalAlpha = 0.85; x.lineWidth = 120; x.beginPath(); x.moveTo(-40, y + 40);
    for (let u = 0; u <= 1100; u += 110) x.lineTo(u, y + (i % 2 ? -1 : 1) * 30 * Math.sin(u / 160)); x.stroke(); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5625), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false })); m.renderOrder = 9; scen.add(m); return m; })();

const NYA = [...scen.children.filter(o => !FORE.has(o)), ...insida.children.filter(o => !FOREI.has(o))];   // före ljuset: lamporna ska lysa även när boken är stängd
ljuset(scen);
const DOF = djupskarpa(SC);

// ---- vyerna ----
const vy = (x, y, avst, mx = x, my = y - 0.2) => () => [v3(x, Y0 + y, ZC + avst), v3(mx, Y0 + my, ZC), 30];
const VY = { ...BOKVYER,
  hel: () => [v3(-0.12, Y0 + 1.0, ZC + 2.75), v3(-0.12, Y0 + 0.12, ZC - 0.1), 30],
  hel2: () => [v3(0.0, Y0 + 0.75, ZC + 2.85), v3(-0.1, Y0 + 0.1, ZC - 0.1), 30],
  topp: vy(-1.18, 0.5, 0.9, -1.27, 0.26), rutsch: vy(-1.05, 0.45, 1.3, -1.15, 0.15), backen: vy(-0.8, 0.42, 1.15, -0.84, 0.08),
  nara: vy(-0.88, 0.2, 0.55, -0.9, 0.04), bron: vy(-0.68, 0.4, 1.1, -0.72, 0.08), brickor: vy(-0.1, 0.5, 1.35, -0.1, 0.12),
  rakna: vy(-0.32, 0.4, 1.15, -0.14, 0.12), farg: vy(-0.5, 0.22, 0.95, -0.05, 0.1), flyg: vy(0.72, 0.5, 1.4, 0.72, 0.18),
  hink: vy(0.95, 0.3, 0.8, 0.95, 0.08), klocka: vy(1.0, 0.3, 0.85, 1.0, 0.09), klocka2: vy(1.08, 0.22, 0.5, 1.07, 0.08),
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
  else if (s.boll === 'luft') { const b0 = bollPaPlanka(-A); bp = [(b0[0] + HX) / 2 + 0.02, Y0 + 0.36]; }
  else bp = [HX, HKANT - 0.012];
  BOLL.g.position.set(bp[0], s.boll === 'luft' || s.boll === 'planka' ? (s.boll === 'planka' ? Y0 + bp[1] : bp[1]) : bp[1], s.boll === 'hink' ? ZC - 0.03 : ZC);   // i hinken: bakom hinkens kort (ZC + 0,06)
  // hinken vickar och stöter i klockan
  HINKK.m.rotation.z = s.vick ? -0.1 : 0; KLOCKK.m.rotation.z = s.vick ? 0.07 : 0;
  // glimt
  const plats = { kula: () => KULA.g.position, boll: () => BOLL.g.position, bro: () => v3(XB, Y0 + 0.08, ZC + 0.02), rutsch: () => v3(rsx(560), rsy(470), ZC),
    ...Object.fromEntries(BRICKOR.map((b, i) => ['b' + i, () => { const [x, y] = topp(b.e, th[i]); return v3((b.e + x) / 2, Y0 + y * 0.55, ZC + 0.06); }])) };
  const gl = oppen ? s.glimt || [] : [];
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(plats[gl[i]]()); const r = gl[i] === 'bro' || gl[i] === 'rutsch' ? 0.45 : gl[i][0] === 'b' && gl[i] !== 'boll' ? 0.2 : 0.16; g.scale.set(r, r, 1); } });
  // siffrorna
  SIFFROR.forEach((m, i) => { m.visible = oppen && i < (s.siffror || 0); const [x, y] = topp(BRICKOR[i].e, th[i]); m.position.set(x, Y0 + y + 0.08, ZC + 0.07); });
  // kritan
  const KP = { topp: [kp?.[0] + 0.05, kp?.[1] + 0.11, -0.6], putt: [kp?.[0] - RK - 0.045, kp?.[1] + 0.06, 0.7], putt2: [kp?.[0] - RK - 0.045, kp?.[1] + 0.06, 0.7],
    bro: [XB + 0.2, Y0 + 0.16, -0.6], ut: [XB + 0.34, Y0 + 0.34, -0.6] }[s.kritan];
  kritan.visible = oppen && !!KP; if (KP) { kritan.position.set(KP[0], KP[1], KZ + 0.05); kritan.rotation.set(0.3, 0, KP[2]); }
  // kameran
  const [pos, mal, fov] = VY[s.vy](); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  SVEP.visible = oppen && !!s.svep; if (s.svep) { const d = mal.clone().sub(pos).normalize(); SVEP.position.copy(pos).addScaledVector(d, 0.6); SVEP.quaternion.copy(cam.quaternion);
    const h = 2 * 0.6 * Math.tan(fov * Math.PI / 360); SVEP.scale.set(h * 1.78, h * 1.78, 1); }
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
