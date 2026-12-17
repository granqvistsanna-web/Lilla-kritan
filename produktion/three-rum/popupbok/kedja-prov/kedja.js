// Prov (Sanna 2026-12-17, variant A "Kulan rullar i boken"): kulan rullar ner för en ramp, välter fem brickor, den sista slår ner
// gungbrädan och den blå bollen flyger. Allt handtajmat, ingen fysikmotor: seek(t) ger samma bild var filmen än börjar.
// Brickorna faller som tyngden (vinkeln växer med t²) och stannar där de når nästa sak. Kontakten räknas varje bildruta
// (största vinkel där brickans hörn inte är inne i nästa bricka, plankan eller handtaget), så inget går genom något.
//   node produktion/three-rum/render.mjs produktion/three-rum/popupbok/kedja-prov 1 3 5 6.2 7 9.5 12 14.5   (stillbilder)
//   node produktion/three-rum/render.mjs produktion/three-rum/popupbok/kedja-prov --kontroll
//   node produktion/three-rum/render.mjs produktion/three-rum/popupbok/kedja-prov --snabb
import * as THREE from 'three';
import { duk, tex, ton, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bredare, mark, kortmotor, PARM, urklipp, baksida, djup, skugga,
  ljuset, djupskarpa, kamera } from '/produktion/three-rum/popupbok/uppslag.js';

const SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', R_ = '/assets/rekvisita/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, Y0 = SIDA, ZC = 0.15, DURATION = 15;

const [HIMMEL, KB, KF, MOLN1, MOLN2, SOL, TRAD1, TRAD2, PLANKA, TRIANGEL] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'sol-bok', 'trad-var-1', 'trad-var-2'].map(n => P + n + '.png'),
  R_ + 'gungbrada/cut/gungbrada-sving.png', R_ + 'gungbrada/cut/gungbrada.png'].map(lad));

// ---- boken, öppen ----
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#E8483B', oppna: PARM, storlek: BOK });
satt(PARM[1]);
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true, mjuk: true });
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
pa(SOL, 0.5, 0.6, 1.05);
pa(MOLN1, 0.22, -0.7, 0.92, 0.016); pa(MOLN2, 0.16, 0.05, 1.12, 0.022);
platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), BR, 0, 0, DJ);
kort(bredare(KB, 5.2 * BOK), 2.15 / 5.2, 0, -0.6); kort(bredare(KF, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47);
kort(TRAD1, 0.62, -1.1, -0.32); kort(TRAD2, 0.56, 1.08, -0.3);
ljuset(scen);
const DOF = djupskarpa(SC);

// ---- sakerna ----
const papper = new THREE.MeshLambertMaterial({ color: '#F4ECDD' });
function kulTex(farg, rand) {   // en klotyta med två breda ränder längs meridianerna, så att det syns att den rullar
  const c = duk(256, 128), x = c.getContext('2d'); x.fillStyle = farg; x.fillRect(0, 0, 256, 128);
  x.fillStyle = rand; for (const u of [40, 168]) x.fillRect(u, 0, 26, 128);
  x.fillStyle = ton(farg, -0.06); x.fillRect(0, 118, 256, 10); return tex(c);
}
function klot(r, farg, rand) {   // klot med vit klistermärkeskant (en vit, bakvänd kopia runt om)
  const g = new THREE.Group(), m = skugga(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), new THREE.MeshLambertMaterial({ map: kulTex(farg, rand) })));
  const kant = new THREE.Mesh(new THREE.SphereGeometry(r * 1.09, 40, 24), new THREE.MeshBasicMaterial({ color: '#FFFFFF', side: THREE.BackSide }));
  g.add(m, kant); scen.add(g); return { g, m, r };
}
const KULA = klot(0.035, '#E5302A', '#F6C531'), BOLL = klot(0.042, '#2F6FD6', '#FFFFFF');

// rampen: en gul pappersskiva på en blå kloss, kulan börjar högst upp
const RAMP = { x0: -1.2, y0: 0.15, x1: -0.82 }, RL = Math.hypot(RAMP.x1 - RAMP.x0, RAMP.y0), FI = Math.atan2(RAMP.y0, RAMP.x1 - RAMP.x0);
{ const gul = new THREE.MeshLambertMaterial({ color: '#F2C23A' }), T = 0.012;
  const s = skugga(new THREE.Mesh(new THREE.BoxGeometry(RL + 0.02, T, 0.13), [papper, papper, gul, papper, papper, papper]));
  s.rotation.z = -FI; s.position.set((RAMP.x0 + RAMP.x1) / 2 - Math.sin(FI) * T / 2, Y0 + RAMP.y0 / 2 - Math.cos(FI) * T / 2, ZC); scen.add(s);
  for (const dz of [-0.066, 0.066]) { const k = skugga(new THREE.Mesh(new THREE.BoxGeometry(RL, 0.02, 0.008), gul));
    k.rotation.z = -FI; k.position.set((RAMP.x0 + RAMP.x1) / 2 + Math.sin(FI) * 0.01, Y0 + RAMP.y0 / 2 + Math.cos(FI) * 0.01, ZC + dz); scen.add(k); }
  const b = skugga(new THREE.Mesh(new THREE.BoxGeometry(0.09, RAMP.y0 - 0.006, 0.13), new THREE.MeshLambertMaterial({ color: '#3F8FD2' })));
  b.position.set(RAMP.x0 + 0.02, Y0 + (RAMP.y0 - 0.006) / 2, ZC); scen.add(b); }

// brickorna: tjocka papperskort, vridpunkten i nedre högra kanten (de faller åt höger)
const H = 0.22, TH = 0.032, W = 0.11, AVST = 0.14, FARGER = ['#E8483B', '#F28C28', '#F6C531', '#4BB35E', '#3B7FD9'];
function bricktex(farg) {
  const c = duk(160, 320), x = c.getContext('2d'); x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, 160, 320);
  x.beginPath(); x.roundRect(10, 10, 140, 300, 14); x.fillStyle = farg; x.fill();
  x.lineWidth = 7; x.strokeStyle = ton(farg, -0.09); x.globalAlpha = 0.55; x.beginPath(); x.roundRect(13, 13, 134, 294, 12); x.stroke(); return tex(c);
}
const BRICKOR = FARGER.map((f, i) => {
  const g = new THREE.BoxGeometry(TH, H, W); g.translate(-TH / 2, H / 2, 0);
  const yta = new THREE.MeshLambertMaterial({ map: bricktex(f) }), kant = new THREE.MeshLambertMaterial({ color: ton(f, -0.05) });
  const m = skugga(new THREE.Mesh(g, [yta, yta, kant, kant, kant, kant])); m.name = `bricka ${i + 1}`;
  const e = -0.55 + i * AVST + TH / 2; m.position.set(e, Y0, ZC); scen.add(m); return { m, e };
});

// gungbrädan: plankan och triangeln ur Gissa teckningens urklipp. Mått i originalbildens px (1024²), k = meter per px.
// Plankans mitt underst (512, 505) är vridpunkten, triangelns fot ligger på rad 681. Handtagens yttre hörn (145, 352) och (879, 352).
const L = 0.2, k = 2 * L / 938, HT = (681 - 505) * k, PT = (505 - 433) * k, A = Math.asin(HT / L), PX = 0.3316;
const kortMesh = (map, w, h) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); m.customDepthMaterial = djup(map); m.add(new THREE.Mesh(m.geometry, baksida(map))); return m; };
const PL = (() => { const i = PLANKA.image, m = kortMesh(PLANKA, i.width * k, i.height * k), cx = 39 + i.width / 2, cy = 339 + i.height / 2;
  m.geometry.translate(-(512 - cx) * k, (505 - cy) * k, 0); m.position.set(PX, Y0 + HT, ZC); m.name = 'gungbrädan'; scen.add(m); return m; })();
{ const i = TRIANGEL.image, m = kortMesh(TRIANGEL, i.width * k, i.height * k);
  m.position.set(PX + (381 + i.width / 2 - 512) * k, Y0 + (681 - (502 + i.height / 2)) * k, ZC - 0.004); m.name = 'gungbrädans fot'; scen.add(m); }
const iPlanka = (t, [u, v]) => [PX + u * k * Math.cos(t) + v * k * Math.sin(t), HT - u * k * Math.sin(t) + v * k * Math.cos(t)];   // plankans px (från vridpunkten, v uppåt) → världen, tilt t > 0 = vänster ände uppe
const VTOPP = 505 - 433;   // plankans ovansida i px över vridpunkten

// ---- geometrin: punkten q i brickans eget läge (vridpunkt e, vinkel th): u åt höger från framsidan (brickan är -TH < u < 0), v uppåt ----
const lokal = ([qx, qy], e, th) => { const x = qx - e; return [x * Math.cos(th) - qy * Math.sin(th), x * Math.sin(th) + qy * Math.cos(th)]; };
const bakom = (q, e, th) => { const [u, v] = lokal(q, e, th); return u < 0 && v > 0 && v < H; };   // brickan har svept över punkten (u minskar när th växer)
const forbi = (q, e, th) => { const [u, v] = lokal(q, e, th); return u > -TH && v < H; };        // punkten (förra brickans hörn) har nått in förbi brickans baksida
const topp = (e, th) => [e + H * Math.sin(th), H * Math.cos(th)];   // brickans översta hörn åt fallriktningen
function storsta(krock) {   // största vinkel 0–90° utan krock (krocken växer med vinkeln)
  if (!krock(Math.PI / 2)) return Math.PI / 2;
  let a = 0, b = Math.PI / 2; for (let n = 0; n < 30; n++) { const m = (a + b) / 2; krock(m) ? b = m : a = m; } return a;
}
const motBricka = (e, n) => th => forbi(topp(e, th), n.e, n.th);
const motPlanka = (e, tilt) => th => {
  const p = topp(e, th), hand = iPlanka(tilt, [145 - 512, 505 - 352]), spets = iPlanka(tilt, [42 - 512, VTOPP]);
  if (bakom(hand, e, th) || bakom(spets, e, th)) return true;
  const fot = iPlanka(tilt, [145 - 512, VTOPP]);   // ovansidan mellan spetsen och handtaget
  if (p[0] > spets[0] && p[0] < fot[0]) return p[1] < spets[1] + (p[0] - spets[0]) * (fot[1] - spets[1]) / (fot[0] - spets[0]);
  return false;
};

// ---- tiderna (allt räknas ur rörelsen) ----
const R = KULA.r, VICK = [1.5, 2.35], RULL = 2.5, TR = 1.3, S0 = 0.03;
const ACC = 2 * (RL - S0) / TR ** 2, VB = ACC * TR, PLAN = (BRICKOR[0].e - TH) - R - (RAMP.x1 + R * Math.sin(FI)), TP = PLAN / (0.85 * VB), TRAFF = RULL + TR + TP;
const ALFA = 6, fritt = (tau, w0) => tau <= 0 ? 0 : Math.min(Math.PI / 2, w0 * tau + ALFA * tau * tau / 2);
const START = [TRAFF], W0 = [1.0, 0.6, 0.6, 0.6, 0.6];
for (let i = 0; i < 4; i++) {   // nästa bricka börjar när den här når den (stående)
  const thc = storsta(motBricka(BRICKOR[i].e, { e: BRICKOR[i + 1].e, th: 0 })); let tau = 0;
  while (fritt(tau, W0[i]) < thc) tau += 0.001; START.push(START[i] + tau);
}
const thP = storsta(motPlanka(BRICKOR[4].e, A)); let tauP = 0; while (fritt(tauP, W0[4]) < thP) tauP += 0.001;
const SLAG = START[4] + tauP, SNAPP = 0.2, NERE = SLAG + SNAPP;
const tilt = t => t < SLAG ? A : t < NERE ? lerp(A, -A, k01((t - SLAG) / SNAPP) ** 2) : -A + 0.06 * Math.sin(Math.PI * k01((t - NERE) / 0.28));

function brickvinklar(t) {
  const th = []; const tl = tilt(t);
  th[4] = Math.min(fritt(t - START[4], W0[4]), storsta(motPlanka(BRICKOR[4].e, tl)));
  for (let i = 3; i >= 0; i--) th[i] = Math.min(fritt(t - START[i], W0[i]), storsta(motBricka(BRICKOR[i].e, { e: BRICKOR[i + 1].e, th: th[i + 1] })));
  return th;
}

// bollen: ligger mot högra handtaget, åker med plankan, flyger när plankan slagit ner, studsar två gånger och rullar ut
const RB = BOLL.r, RK = RB * 1.1, DB = 173;   // RK: med den vita kanten, som ligger an mot plankan och handtagets arm (785, 366)
const bollPaPlanka = tl => { const [x, y] = iPlanka(tl, [DB, VTOPP]); return [x + RK * Math.sin(tl), y + RK * Math.cos(tl)]; };
const B0 = bollPaPlanka(-A), XL = 0.78, TF = 0.9, TOPPH = 0.40;
const BG = (() => { const a = TF * TF / 2, b = Math.sqrt(2 * (TOPPH - B0[1])) * TF, c = B0[1] - RB, s = (b + Math.sqrt(b * b + 4 * a * c)) / (2 * a); return s * s; })();
const BVY = Math.sqrt(2 * BG * (TOPPH - B0[1])), LAND = NERE + TF;
const STUDS = [[0.07, 0.1], [0.025, 0.05]].map(([h, dx]) => ({ h, dx, d: 2 * Math.sqrt(2 * h / BG) }));
const S1 = LAND + STUDS[0].d, S2 = S1 + STUDS[1].d, RULLUT = [S2, S2 + 0.8, 0.06];
function bollen(t) {   // [x, y, ihoptryck]
  if (t < NERE) return [...bollPaPlanka(tilt(t)), 0];
  if (t < LAND) { const u = t - NERE; return [lerp(B0[0], XL, u / TF), B0[1] + BVY * u - BG * u * u / 2, 0]; }
  const tryck = Math.max(...[LAND, S1, S2].map(s => bump(s - 0.04, s + 0.04, t, 0.04)));
  let x = XL;
  for (const [s, { h, dx, d }] of [[LAND, STUDS[0]], [S1, STUDS[1]]]) { if (t < s + d) { const u = t - s, vy = Math.sqrt(2 * BG * h); return [x + dx * u / d, RB + Math.max(0, vy * u - BG * u * u / 2), tryck]; } x += dx; }
  const u = k01((t - RULLUT[0]) / (RULLUT[1] - RULLUT[0])); return [x + RULLUT[2] * (1 - (1 - u) ** 2), RB, tryck];
}

// kulan: väg längs rampen och sedan plant; vickar före, studsar tillbaka lite från första brickan
function kulvag(d) {
  if (d <= RL) return [RAMP.x0 + d * Math.cos(FI) + R * Math.sin(FI), RAMP.y0 - d * Math.sin(FI) + R * Math.cos(FI)];
  const x = RAMP.x1 + R * Math.sin(FI) + (d - RL); return [x, R + (R * Math.cos(FI) - R) * (1 - mjuk((d - RL) / 0.04))];
}
function kulsträcka(t) {
  const vick = 0.006 * Math.sin(2 * Math.PI * 1.7 * (t - VICK[0])) * bump(VICK[0], VICK[1], t, 0.25);
  if (t < RULL) return S0 + vick;
  if (t < RULL + TR) return S0 + ACC * (t - RULL) ** 2 / 2;
  if (t < TRAFF) { const u = t - RULL - TR, a = 2 * (PLAN - VB * TP) / TP ** 2; return RL + VB * u + a * u * u / 2; }
  return RL + PLAN - 0.025 * mjuk((t - TRAFF) / 0.45);
}

// ---- kameran ----
const VY = {
  hel: () => [v3(-0.85, Y0 + 0.95, ZC + 1.8), v3(-0.35, Y0 + 0.12, ZC - 0.1), 30],
  start: () => [v3(-1.42, Y0 + 0.4, ZC + 0.85), v3(-1.0, Y0 + 0.1, ZC), 30],
  kedja: () => [v3(-0.62, Y0 + 0.6, ZC + 1.5), v3(-0.12, Y0 + 0.12, ZC), 30],
  flyg: () => [v3(0.32, Y0 + 0.42, ZC + 1.6), v3(0.46, Y0 + 0.22, ZC), 30],
  boll: () => [v3(1.25, Y0 + 0.24, ZC + 0.72), v3(0.97, Y0 + 0.05, ZC), 30],
  hel2: () => [v3(0.15, Y0 + 0.72, ZC + 1.8), v3(-0.15, Y0 + 0.1, ZC - 0.05), 30],
};
const KAM = kamera(cam, VY, { blur: n => ({ hel: 0.003, hel2: 0.003, kedja: 0.004, flyg: 0.004, start: 0.006, boll: 0.007 })[n] });
KAM.vy(0, 'hel');
KAM.glid(0.9, 1.2, 'start');
KAM.glid(RULL + 0.25, 1.7, 'kedja');
KAM.glid(SLAG - 0.7, 0.9, 'flyg');
KAM.glid(S2 + 0.2, 1.1, 'boll');
KAM.glid(11.2, 2.6, 'hel2');
const plan = KAM.plan(DURATION);

// ---- en bildruta ----
async function bildruta(t) {
  const d = kulsträcka(t), [kx, ky] = kulvag(d);
  KULA.g.position.set(kx, Y0 + ky, ZC); KULA.m.rotation.z = -d / R;
  const th = brickvinklar(t); BRICKOR.forEach((b, i) => b.m.rotation.z = -th[i]);
  PL.rotation.z = -tilt(t);
  const [bx, by, tr] = bollen(t); BOLL.g.position.set(bx, Y0 + by - RB * 0.15 * tr, ZC); BOLL.g.scale.set(1 + 0.1 * tr, 1 - 0.15 * tr, 1 + 0.1 * tr);
  BOLL.m.rotation.z = -(bx - B0[0]) / RB;
  DOF.fokus(KAM.aktiv(t));
  scen.updateMatrixWorld(true);
  DOF.komp.render();
}

// ---- ljudet ----
const EF = 'assets/ljud/effekter/';
window.LJUD = [
  { t: 0, fil: EF + 'skog-lugn/skog-lugn-1.m4a', vol: 0.25, langd: DURATION, loop: true, fadeIn: 1, fade: 2 },
  { t: RULL, fil: EF + 'rull/rull-1.m4a', vol: 0.9, langd: TRAFF - RULL + 0.05, loop: true, fade: 0.1 },
  ...START.map((s, i) => ({ t: s, fil: EF + `knack/knack-${i % 3 + 1}.m4a`, vol: 0.9 })),
  { t: SLAG, fil: EF + 'klonk/klonk-1.m4a', vol: 1 },
  { t: NERE, fil: EF + 'boing/boing-1.m4a', vol: 0.6 },
  ...[LAND, S1, S2].map((s, i) => ({ t: s, fil: EF + `studs/studs-${i + 2}.m4a`, vol: 0.9 - 0.25 * i })),
  { t: RULLUT[0], fil: EF + 'rull/rull-2.m4a', vol: 0.35, langd: RULLUT[1] - RULLUT[0], fade: 0.4 },
].map(c => ({ ...c, vol: c.vol * 2.5 })).sort((a, b) => a.t - b.t);   // ingen röst i provet: effekterna upp, så att de hörs som i en bok med Malin
window.DURATION = DURATION;
window.TIDER = { RULL, TRAFF, START, SLAG, NERE, LAND, S1, S2 };
window.seek = t => plan.rita(t, () => bildruta(t));
window.ready = window.seek(0).then(() => true);
