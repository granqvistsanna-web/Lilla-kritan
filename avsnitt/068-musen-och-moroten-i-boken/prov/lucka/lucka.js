// 068: klossmodell av jordlandet (manus.md, Luckan i jorden). Stillbilder, ingen animation: window.seek(bild).
import * as THREE from 'three';
import { duk, kritYta, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, bild, lad, mat, urklipp, djup, skugga, ljuset, djupskarpa } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggUppslaget } from '/avsnitt/065-varen-i-boken/storyboard/uppslaget.js';

const PROV = new URLSearchParams(location.search).get('lucka') || 'a', AV = '/assets/rekvisita/';
const X0 = -0.62, X1 = 0.78, ZF = 0.12, ZB = -0.24, H = 0.19, ZM = 0.05;            // lådan; ZM: planet där fröna och morötterna står
const L0 = -0.06, L1 = 0.72, LY0 = 0.014, LY1 = 0.172;                              // luckan
const HAL = [[0.06, 0.03], [0.33, 0.038], [0.6, 0.052]], KROPP = [0.04, 0.065, 0.1], KFR = [0.63, 0.607, 0.607], BILD = [1, 3, 2], MH = 0.28;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
U.satt(2);
const dolj = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
for (const T of Object.values(U.TULPAN)) [T.knopp, T.uppe, T.hanger].forEach(dolj);
U.kort(await lad('/produktion/three-rum/popupbok/bilder/trad-var-2.png'), 0.7, -0.78, -0.4);   // 065:s träd med boet stod där lådan är: samma plats, bakom lådan, utan bo
[U.LOVTRAD, U.ROSA_K, U.GULA_K, U.KANNA_K, U.BOET].forEach(dolj);
U.MOLNEN[0].m.visible = false;   // stora molnet är kritans teckning

// ---- jordytor ----
const jord = (w, h, f = ['#8A5A38', '#A06C45', '#70472B']) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, 0.8); return c; };
const ytM = (c, o = {}) => { const t = tex(c); return new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0.12, ...o }); };
const JM = ytM(jord(1400, 190)), TM = ytM(jord(1400, 360, ['#96643F', '#AE7A50', '#7A4F31'])), VIT = new THREE.MeshLambertMaterial({ color: '#FFFDF6', side: THREE.DoubleSide });
function underjord() {
  const c = jord(1400, 190, ['#6E4529', '#835535', '#573520']), x = c.getContext('2d'); x.fillStyle = 'rgba(60,34,18,.45)'; x.beginPath(); x.moveTo(0, 190); x.lineTo(0, 118);
  for (let i = 0; i <= 14; i++) x.lineTo(i * 100, 112 + 9 * Math.sin(i * 1.7)); x.lineTo(1400, 190); x.fill();
  for (const [a, b, r] of [[600, 150, 13], [860, 60, 9], [1050, 130, 11], [1290, 90, 12], [730, 95, 8]]) { x.fillStyle = '#B7A48E'; x.beginPath(); x.ellipse(a, b, r * 1.4, r, 0.2, 0, 7); x.fill(); }
  return c;
}
const uv = (g, x0, w, y0, h) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - x0) / w, (p.getY(i) - y0) / h); return g; };
const form = (x0, y0, x1, y1, r, rb = r) => { const s = new THREE.Shape(); s.moveTo(x0 + rb, y0); s.lineTo(x1 - rb, y0); s.quadraticCurveTo(x1, y0, x1, y0 + rb); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + rb); s.quadraticCurveTo(x0, y0, x0 + rb, y0); return s; };
const yta = (g, m) => skugga(new THREE.Mesh(g, m));

// ---- lådan: hela gruppen skjuvas när boken stängs (parallellogrammen), så att ovansidan alltid är vågrät ----
const LADA = new THREE.Group(); LADA.matrixAutoUpdate = false; scen.add(LADA);
const fall = e => { const a = Math.PI / 2 * e, s = Math.max(0.004, Math.sin(a)), c = Math.cos(a); LADA.matrix.set(1, 0, 0, 0, 0, s, 0, SIDA + 0.002, 0, c, 1, 0, 0, 0, 0, 1); LADA.matrixWorldNeedsUpdate = true; };
let LUCKA;
if (PROV !== 'c') {
  const hal = new THREE.Path().setFromPoints(form(L0, LY0, L1, LY1, 0.015).getPoints(8));
  const fram = form(X0, 0, X1, H, 0.03, 0); fram.holes.push(hal); const fm = yta(uv(new THREE.ShapeGeometry(fram, 12), X0, X1 - X0, 0, H), JM); fm.position.z = ZF; LADA.add(fm);
  const kant = form(X0 - 0.007, 0, X1 + 0.007, H + 0.007, 0.035, 0); kant.holes.push(hal); const km = yta(new THREE.ShapeGeometry(kant, 12), VIT); km.position.z = ZF - 0.001; LADA.add(km);
  for (const [z, m] of [[0, ytM(underjord(), { emissiveIntensity: 0.4 })], [ZB, JM]]) { const b = yta(uv(new THREE.ShapeGeometry(form(X0, 0, X1, H, 0.03, 0)), X0, X1 - X0, 0, H), m); b.position.z = z; LADA.add(b); }
  const ov = form(X0, -ZF, X1, -ZB, 0.04); for (const [x, r] of HAL) { const p = new THREE.Path(); p.absellipse(x, -ZM, r, 0.026, 0, Math.PI * 2); ov.holes.push(p); }
  const om = yta(uv(new THREE.ShapeGeometry(ov, 24), X0, X1 - X0, -ZF, ZF - ZB), TM); om.rotation.x = -Math.PI / 2; om.position.y = H; LADA.add(om);
  for (const x of [X0 + 0.004, X1 - 0.004]) { const s = yta(new THREE.PlaneGeometry(ZF - ZB, H), JM); s.rotation.y = Math.PI / 2; s.position.set(x, H / 2, (ZF + ZB) / 2); LADA.add(s); }
  const golv = yta(new THREE.PlaneGeometry(X1 - X0, ZF), ytM(jord(1400, 120, ['#5E3B23', '#6E4529', '#4A2D1A']))); golv.rotation.x = -Math.PI / 2; golv.position.set((X0 + X1) / 2, 0.003, ZF / 2); LADA.add(golv);
  // jordklumparna runt hålen, aldrig i dem
  for (const [x, r] of HAL) for (let i = 0; i < 8; i++) { const a = Math.PI * (0.92 + 1.16 * i / 7),  k = yta(new THREE.SphereGeometry(0.009 + 0.004 * (i % 3) / 2, 12, 8), new THREE.MeshLambertMaterial({ color: i % 2 ? '#8A5A38' : '#70472B' }));
    k.scale.y = 0.6; k.position.set(x + (r + 0.013) * Math.cos(a), H + 0.003, ZM + 0.04 * Math.sin(a)); LADA.add(k); }
  LUCKA = new THREE.Group(); const g = form(L0, 0, L1, LY1 - LY0, 0.015), y0 = PROV === 'a' ? 0 : LY0 - LY1;
  const lm = yta(uv(new THREE.ShapeGeometry(g), L0, L1 - L0, 0, LY1 - LY0), ytM(jord(1000, 200, ['#9A6A44', '#B07F58', '#7E5232']))); lm.position.y = y0;
  const ram = form(L0 - 0.006, -0.006, L1 + 0.006, LY1 - LY0 + 0.006, 0.02); ram.holes.push(new THREE.Path().setFromPoints(g.getPoints(8))); const lk = yta(new THREE.ShapeGeometry(ram), VIT); lk.position.set(0, y0, -0.0015); LUCKA.add(lm, lk);
  LUCKA.position.set(0, PROV === 'a' ? LY0 : LY1, ZF + 0.004); LADA.add(LUCKA);
} else {
  U.platt(tex(jord(1400, 520)), X1 - X0, (X0 + X1) / 2, -0.02, 0.52, SIDA + 0.002);
  U.platt(tex(jord(1000, 260, ['#5E3B23', '#6E4529', '#4A2D1A'])), L1 - L0, (L0 + L1) / 2, 0.08, 0.2, SIDA + 0.003);
  LUCKA = new THREE.Group(); const g = new THREE.PlaneGeometry(L1 - L0, 0.2); g.translate((L0 + L1) / 2, 0.1, 0);
  LUCKA.add(yta(g, ytM(underjord(), { side: THREE.FrontSide, emissiveIntensity: 0.4 })), yta(g, ytM(jord(1000, 260, ['#9A6A44', '#B07F58', '#7E5232']), { side: THREE.BackSide })));
  LUCKA.position.set(0, SIDA + 0.006, -0.02); scen.add(LUCKA);
}
const oppna = v => LUCKA.rotation.x = PROV === 'a' ? Math.PI / 2 * v : PROV === 'b' ? -Math.PI * 0.56 * v : Math.PI / 2 * (1 - v);

// ---- kort med foten i (x, y, z) i lådans mått ----
function kort(map, h) { const w = h * map.image.width / map.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0); const m = skugga(new THREE.Mesh(g, urklipp(map))); m.customDepthMaterial = djup(map); m.material.side = THREE.DoubleSide; scen.add(m);
  m.material.emissive = new THREE.Color('#fff'); m.material.emissiveMap = map; m.material.emissiveIntensity = 0.15; m.userData = { w, h };
  return Object.assign(m, { satt(x, y, z = ZM, lut = 0) { m.visible = true; m.position.set(x, SIDA + 0.002 + y, z); m.rotation.z = lut; } }); }
const MOROT = await Promise.all(BILD.map(async (n, i) => kort(await lad(`${AV}morot/cut/morot-staende-${n}.png`), KROPP[i] / KFR[i])));
const [MK, ML, MR] = await Promise.all(['kropp', 'arm-l', 'arm-r'].map(n => bild(`${AV}mullvad/cut/mullvad-${n}.png`)));
function mullvad(v) {   // v: armarna i grader, + = uppåt
  const c = duk(1000, 1000), x = c.getContext('2d'); x.translate(79, 60);
  for (const [i, [px, py], s] of [[ML, [248, 458], 1], [MR, [593, 458], -1]]) { x.save(); x.translate(px, py); x.rotate(s * v * Math.PI / 180); x.drawImage(i, -px, -py); x.restore(); }
  x.drawImage(MK, 0, 0);
  for (const ox of [350, 492]) { x.fillStyle = '#241A14'; x.beginPath(); x.ellipse(ox, 205, 20, 26, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ox + 6, 195, 8, 0, 7); x.fill(); }
  x.strokeStyle = '#241A14'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.arc(421, 312, 30, 0.35, Math.PI - 0.35); x.stroke(); return tex(trim(c));
}
const MH_M = 0.085, VANTAR = kort(mullvad(0), MH_M), KNUFF = kort(mullvad(38), MH_M);
const hog = (() => { const c = duk(400, 300), x = c.getContext('2d'); const k = jord(400, 300, ['#7A4F31', '#8F6140', '#603C24']); x.beginPath(); x.moveTo(10, 300); x.bezierCurveTo(60, 60, 130, 12, 200, 12); x.bezierCurveTo(270, 12, 340, 60, 390, 300); x.closePath(); x.clip(); x.drawImage(k, 0, 0); return tex(c); })();
const HOG = kort(hog, 0.1); HOG.material.emissiveIntensity = 0.45;
const fro = sov => { const c = duk(160, 200), x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(80, 100, 72, 92, 0, 0, 7); x.fill(); x.fillStyle = '#D9B173'; x.beginPath(); x.ellipse(80, 100, 64, 84, 0, 0, 7); x.fill(); x.strokeStyle = x.fillStyle = '#3A2414'; x.lineWidth = 8; x.lineCap = 'round';
  for (const o of [52, 108]) { x.beginPath(); if (sov) { x.arc(o, 92, 14, 0.2, Math.PI - 0.2); x.stroke(); } else { x.ellipse(o, 96, 10, 14, 0, 0, 7); x.fill(); } } x.beginPath(); x.arc(80, 122, 12, 0.3, Math.PI - 0.3); x.stroke(); return tex(c); };
const FRO = HAL.map(() => kort(fro(true), 0.04)), VAKEN = kort(fro(false), 0.04);
const rot = (() => { const c = duk(120, 300), x = c.getContext('2d'); for (const [w, f] of [[34, '#fff'], [20, '#F3E3C0']]) { x.strokeStyle = f; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(60, 14); x.bezierCurveTo(40, 110, 84, 170, 60, 282); x.stroke(); } return tex(c); })();
const ROT = kort(rot, 0.055);
const MUS = kort(await lad('mus-v2.png'), MH), PASE = kort(await lad(`${AV}fropase-morot/cut/fropase-morot.png`), 0.13);
ljuset(scen); const DOF = djupskarpa(SC);

// kontroll: allt ryms i sina hål och i mellanrummet
MOROT.forEach((m, i) => { const bredd = m.userData.w * 0.5; if (bredd > 2 * HAL[i][1]) throw Error('moroten bredare än hålet ' + i); });
if (VANTAR.userData.w > 2 * HAL[2][1] + 0.001) console.error(`mullvaden ${VANTAR.userData.w.toFixed(3)} bredare än hål 3 ${(2 * HAL[2][1]).toFixed(3)}`);

const VY = { hel: [v3(0.08, 0.95, 1.75), v3(0.08, 0.3, -0.1), 32], under: [v3(0.33, 0.72, 1.3), v3(0.33, 0.3, 0), 30], mull: [v3(0.48, 0.6, 1.02), v3(0.48, 0.29, 0), 30], fron: [v3(0.33, 0.36, 0.72), v3(0.33, 0.2, 0.05), 26], grav: [v3(0.58, 0.36, 0.62), v3(0.58, 0.22, 0.05), 26], snett: [v3(1.25, 0.7, 1.25), v3(0.3, 0.2, 0), 32] };
const G = PROV === 'c' ? 0 : H, vila = [G - KROPP[0], G - KROPP[1], G - KROPP[2]], ZT = PROV === 'c' ? -0.05 : ZM;
window.DURATION = 20; window.ready = Promise.resolve();
window.seek = async n => {
  n = Math.round(n); const nara = n > 16; if (nara) n = n === 17 ? 3 : 5; for (const k of [...MOROT, VANTAR, KNUFF, HOG, ...FRO, VAKEN, ROT, MUS, PASE]) k.visible = false;
  const tat = n > 8;   // 9–12 luckans väg, 13–16 lådan när boken stängs
  fall(n === 8 ? 0.5 : n > 12 ? [0.8, 0.5, 0.25, 0.05][n - 13] : 1); oppna(n > 12 ? 0 : tat ? [0.15, 0.4, 0.75, 1][n - 9] : [0, 0.5, 1, 1, 0, 1, 1, 1, 0][n]);
  if (n < 13 && n !== 8) PASE.satt(-0.53, G, -0.08);
  const blast = (i, dy = 0) => PROV === 'c' ? (MOROT[i].satt(HAL[i][0], vila[i], ZT)) : MOROT[i].satt(HAL[i][0], vila[i] + dy);
  if (n === 0 || (tat && n < 13)) MUS.satt(-0.28, G, -0.08);
  if (n === 1 || n === 2) { MUS.satt(0.16, G, -0.1); FRO.forEach((f, i) => f.satt(HAL[i][0], 0.075, PROV === 'c' ? -0.012 : ZM)); if (n === 1 && PROV === 'c') FRO.forEach(f => f.visible = false); }
  if (n === 3) { MUS.satt(0.16, G, -0.1); FRO[0].satt(HAL[0][0], 0.075); FRO[2].satt(HAL[2][0], 0.075); VAKEN.satt(HAL[1][0], 0.085); ROT.satt(HAL[1][0], 0.034, ZM - 0.004); if (PROV === 'c') [FRO[0], FRO[2], VAKEN, ROT].forEach(k => k.position.z = -0.012); }
  if (n === 4) { [0, 1, 2].forEach(i => blast(i)); MUS.satt(-0.28, G, -0.08); }
  if (n === 5) { blast(2); HOG.satt(HAL[2][0], 0, ZM - 0.012); HOG.scale.y = 0.12; KNUFF.satt(HAL[2][0] - 0, 0.004, ZM - 0.006); MUS.satt(0.6, G, -0.08); }
  if (n === 6) { blast(2, 0.06); HOG.satt(HAL[2][0], 0, ZM - 0.012); HOG.scale.y = 0.55; KNUFF.satt(HAL[2][0], 0.05, ZM - 0.006); MUS.satt(0.6, G, -0.08); }
  if (n === 7) { MUS.satt(0.34, G, -0.06); MOROT[2].satt(0.4, G + 0.01, -0.045, 0.75); HOG.satt(HAL[2][0], 0, ZM - 0.012); HOG.scale.y = 1.6; VANTAR.satt(HAL[2][0], 0.16, ZM - 0.006); MOROT[0].satt(0.66, 0.2, ZM + 0.004, 0.75); }
  if (PROV === 'c') { if (n === 5) { MOROT[2].position.z = -0.012; MOROT[2].position.y = SIDA + 0.07; KNUFF.position.z = -0.008; } }
  const [p, m, fov] = VY[nara ? n === 3 ? 'fron' : 'grav' : tat ? 'snett' : n === 0 || n === 4 || n === 8 ? 'hel' : n >= 5 ? 'mull' : 'under'];
  cam.position.copy(p); cam.fov = fov; cam.lookAt(m); cam.updateProjectionMatrix(); DOF.fokus({ mal: m, blur: 0.003 }); DOF.komp.render();
};
