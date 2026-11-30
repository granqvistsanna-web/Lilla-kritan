// 068: stillbilderna till storyboarden. window.rad(s) ställer boken i radens läge (s ur rader.mjs). Musen är platta kort med riggens
// poser (mus/*.png, fotade ur premium/uttryck.html); rörelserna kommer i scenen.
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, bild, lad, kontur, mat, stall, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, H, ZM, HAL, KROPP, morotbilder, MH, PASE_H, MULL_H, FRO_H, PASEPOS, PASEPOS2, MOLNPOS, MUSZ, byggUppslaget, jordlandet, saken, mullvadsbild, MULL_K } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), J = jordlandet(scen), VY = { ...BOKVYER, ...U.VY };
const s1 = (src, h) => lad(src).then(m => saken(scen, m, h));
const MOROT = (await morotbilder()).map(b => saken(scen, b.map, b.h));
const PASE = await s1(`${RQ}fropase-morot/cut/fropase-morot.png`, PASE_H), PASEO = await s1(`${RQ}fropase-morot/cut/fropase-morot-oppen.png`, PASE_H * 953 / 855), MOLN = await s1(P + 'moln-stor.png', 0.24);
async function teckning(src, json, h) { const i = await bild(src), d = await kontur(json), c = duk(i.width, i.height), q = c.getContext('2d'); q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 60; q.lineCap = q.lineJoin = 'round'; for (const x of d) q.stroke(new Path2D(x)); return saken(scen, tex(trim(c)), h); }
const PK = await teckning(`${RQ}fropase-morot/cut/fropase-morot.png`, `${RQ}fropase-morot/cut/fropase-morot-kontur.json`, PASE_H), MK = await teckning(P + 'moln-stor.png', '../grind2/moln-stor-kontur.json', 0.23);
const rita = await mullvadsbild(), MULL = { under: saken(scen, tex(rita()), MULL_H * MULL_K), knuff: saken(scen, tex(rita({ arm: [38, 38] })), MULL_H * MULL_K), vinkar: saken(scen, tex(rita({ arm: [-75, 20] })), MULL_H * MULL_K) };
const hogbild = (() => { const c = duk(400, 300), x = c.getContext('2d'); x.fillStyle = '#7A4F31'; x.beginPath(); x.moveTo(10, 300); x.bezierCurveTo(60, 60, 130, 12, 200, 12); x.bezierCurveTo(270, 12, 340, 60, 390, 300); x.fill(); return tex(c); })();
const HOG = saken(scen, hogbild, 0.1); HOG.material.emissiveIntensity = 0.45;
const fro = sov => { const c = duk(160, 200), x = c.getContext('2d'); for (const [f, a, b] of [['#fff', 72, 92], ['#D9B173', 64, 84]]) { x.fillStyle = f; x.beginPath(); x.ellipse(80, 100, a, b, 0, 0, 7); x.fill(); } x.fillStyle = x.strokeStyle = '#3A2414'; x.lineWidth = 8; x.lineCap = 'round';
  for (const o of [52, 108]) { x.beginPath(); if (sov) { x.arc(o, 92, 14, 0.2, Math.PI - 0.2); x.stroke(); } else { x.ellipse(o, 96, 10, 14, 0, 0, 7); x.fill(); } } x.beginPath(); x.arc(80, 122, 12, 0.3, Math.PI - 0.3); x.stroke(); return tex(c); };
const FRO = HAL.map(() => saken(scen, fro(true), FRO_H)), VAKEN = saken(scen, fro(false), FRO_H);
const ROT = saken(scen, (() => { const c = duk(120, 300), x = c.getContext('2d'); for (const [w, f] of [[34, '#fff'], [20, '#F3E3C0']]) { x.strokeStyle = f; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(60, 14); x.bezierCurveTo(40, 110, 84, 170, 60, 282); x.stroke(); } return tex(c); })(), 0.055);
const POSER = ['glad', 'ner', 'upp', 'hurra', 'haller', 'nar', 'stolt', 'somnig', 'sitter-oj', 'sitter', 'mums', 'pekar', 'lyssnar', 'fniss', 'ledsen', 'huka', 'nick'], MUS = {};
for (const n of POSER) { const m = await lad(`mus/${n}.png`); MUS[n] = saken(scen, m, MH * m.image.height / 506); }
MUS.sover = await s1('/assets/karaktarer/musen-mille/premium/cut/mille-sover.png', 0.2);
const slump = i => { const a = Math.sin(i * 127.1 + 3.7) * 43758.5; return a - Math.floor(a); };
const REGN = new THREE.Group(); for (let i = 0; i < 46; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.4 })); d.scale.y = 2; d.position.set(-0.02 + 0.44 * slump(i), H + SIDA + 0.03 + 0.53 * slump(i + 99), -0.06 + 0.12 * slump(i + 222)); REGN.add(d); } scen.add(REGN);
const DROPPE = new THREE.Mesh(new THREE.SphereGeometry(0.009, 16, 12), mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.4 })); DROPPE.scale.y = 1.4; scen.add(DROPPE);
const FLACK = HAL.map(([x], i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.06 + 0.015 * i, 32), new THREE.MeshBasicMaterial({ color: '#5E3B23', transparent: true, opacity: 0.5, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.scale.y = 0.6; m.position.set(x, SIDA + 0.002 + H + 0.002, ZM); scen.add(m); return m; });
// kritan: markör i stillbilden, scenen ritar med verktyg/kritan-ritar.js
const KRITAN = new THREE.Group(); { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#E2563F' })), s = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#E2563F' })); s.position.y = -0.0975; s.rotation.x = Math.PI; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.0185, 0.0185, 0.09, 20), mat(null, { color: '#F6E7C8' })); KRITAN.add(k, s, p); scen.add(KRITAN); }
const skimbild = () => { const c = duk(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,240,160,.85)'); g.addColorStop(1, 'rgba(255,240,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(c); };
const SKIM = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ map: skimbild(), transparent: true, depthWrite: false })); SKIM.position.set(HAL[2][0], SIDA + H + 0.05, ZM - 0.03); scen.add(SKIM);
ljuset(scen); const DOF = djupskarpa(SC), SOL0 = U.SOLEN.position.z, SAKER = [...MOROT, PASE, PASEO, MOLN, PK, MK, ...Object.values(MULL), HOG, ...FRO, VAKEN, ROT, ...Object.values(MUS), REGN, DROPPE, ...FLACK, KRITAN, SKIM];
const STAR = [...U.BAK, ...U.SKOG].sort((a, b) => a.z - b.z); STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i)); for (const k of U.SKOG) if (k.h < 0.2) k.hog = 0.0012;
// moroten är smalare än sitt hål
MOROT.forEach((m, i) => { if (m.userData.w * 0.5 > 2 * HAL[i][1]) throw Error('moroten bredare än hålet ' + i); });

window.rad = s => {
  U.satt(s.parm ? 2 : 0); for (const k of STAR) stall(k, s.kort); for (const k of SAKER) k.visible = false;
  J.fall(s.kort); J.lucka(s.lucka); J.klumpar.forEach((g, i) => g.visible = s.hal[i] === 'o'); J.lock.forEach((l, i) => l.visible = s.hal[i] !== 'o');
  U.SOLEN.position.z = SOL0 - (s.natt === 2 ? 0.75 : s.natt ? 0.7 : 0);
  document.getElementById('bild').style.filter = s.natt === 2 ? 'brightness(.74) saturate(.9)' : s.natt ? 'brightness(.82) saturate(.92)' : '';
  if (s.kort) {
    if (s.pase === 'kontur') PK.satt(PASEPOS[0], H, PASEPOS[1]);
    if (s.pase === 'sta') PASE.satt(PASEPOS[0], H, PASEPOS[1]); if (s.pase === 'sta2') PASE.satt(PASEPOS2[0], H, PASEPOS2[1]);
    if (s.mus) MUS[s.mus].satt(s.x, H + (s.mus === 'sover' ? 0 : 0.0), MUSZ);
    if (s.pase === 'hand') PASEO.satt(s.x - 0.14, H + 0.1, MUSZ + 0.012, 0.25);
    if (s.moln === 'kontur') MK.satt(MOLNPOS[0], MOLNPOS[1] - 0.05, MOLNPOS[2]);
    if (s.moln === 'fylld') MOLN.satt(MOLNPOS[0], MOLNPOS[1] - 0.05, MOLNPOS[2]);
    if (s.moln === 'vid') MOLN.satt(0.02, 0.84, -0.2);
    REGN.visible = s.regn > 0; FLACK.forEach(f => f.visible = s.regn > 0); if (s.regn === 2) { DROPPE.visible = true; DROPPE.position.set(s.x + 0.0, SIDA + H + 0.188, MUSZ + 0.02); REGN.visible = false; }
    if (s.lucka && s.fron) { [0, 2].forEach(i => FRO[i].satt(HAL[i][0], 0.088)); if (s.fron === 'sov') FRO[1].satt(HAL[1][0], 0.088); else { VAKEN.satt(HAL[1][0], 0.095); ROT.satt(HAL[1][0], 0.044, ZM - 0.004); } }
    if (s.blast) [0, 1, 2].forEach(i => { const las = s.las == null ? 0 : s.las; const upp = s.hand === i, lagd = i < Math.min(las, 2) || (i === 2 && las >= 3);
      if (upp) { if (s.hogt) MOROT[i].satt(s.x + 0.07, H + 0.0, MUSZ + 0.014, 0.75); else MOROT[i].satt(i === 2 ? s.x + 0.06 : s.x + 0.115, H + (i === 2 ? 0.03 : 0.085), i === 2 ? MUSZ + 0.014 : MUSZ + 0.012, i === 2 ? 0.7 : -0.1); return; }
      if (lagd) { if (i === 0 && las >= 3) { if (s.mull === 'topp') MOROT[0].satt(0.655, 0.2, ZM + 0.004, 0.75); } else if (i === 2) { if (s.mull === 'topp' || las === 4) MOROT[2].satt(0.31, H + 0.012, ZM - 0.02, 1.35); } else MOROT[i].satt([-0.16, 0.03][i], H + 0.014 + 0.006 * i, 0.095, 1.4); return; }
      MOROT[i].satt(HAL[i][0], H - KROPP[i] + (i === 2 && s.mull === 'upp' ? 0.06 : 0)); });
    if (s.mull) { HOG.satt(HAL[2][0], 0, ZM - 0.012); const topp = s.mull === 'topp' || s.mull === 'vinkar'; HOG.scale.y = topp ? 1.6 : s.mull === 'upp' ? 0.55 : 0.12;
      MULL[s.mull === 'vinkar' ? 'vinkar' : s.mull === 'under' || topp ? 'under' : 'knuff'].satt(HAL[2][0], topp ? 0.16 : s.mull === 'upp' ? 0.05 : 0.004, ZM - 0.006); }
    if (s.skimmer) SKIM.visible = true;
    if (s.kritan) { KRITAN.visible = true; const [x, y, z] = { pase: [PASEPOS[0] + 0.12, H + 0.13, PASEPOS[1] + 0.03], moln: [0.5, 1.0, 0], hej: [s.x + 0.3, H + 0.3, 0] }[s.kritan]; KRITAN.position.set(x, SIDA + y, z); KRITAN.rotation.set(0.2, 0, -0.6); KRITAN.scale.setScalar(s.kritan === 'pase' ? 0.7 : 1); }
  }
  scen.updateMatrixWorld(true); const [pos, mal, fov] = VY[s.vy](v3(s.x, SIDA + H, MUSZ));
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
