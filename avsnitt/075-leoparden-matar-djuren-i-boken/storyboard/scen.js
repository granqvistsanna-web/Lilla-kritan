// 075: stillbilderna till storyboarden (grind 5), i samma bok som scenen (uppslaget.js). window.rad(s) ställer boken i radens läge
// (s ur rader.mjs) och ritar en bild. Leoparden är ett platt kort här (riggen med kläderna kommer i scenen), djuren är riggarnas vila.
import * as THREE from 'three';
import { duk, tex, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, mat, mark, stall, vik, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { DJUR, DJURPOS, LEOPOS, KARRPOS, LEO1, KARR1, LEO6, KARR6, LAD, ALLA, MW, MD, VAND_Z, KARRH, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC;
const U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const { satt, kort, platt, BAK, UPP, LADUGARD, LADKONTUR, DJUREN, ALLADJUR, LEO, KARRA, KARRKONTUR, ILADAN, MAT, KYCKLINGAR, KYCK6 } = U;

// maten i tassen: mellan leoparden och djuret, i höjd med djurets mun
const IHAND = Object.fromEntries(Object.entries(MAT).map(([n, m]) => [n, kort(m, n === 'ho' ? 0.08 : 0.06, 0, 0, { flik: false })]));
// kornen: gula prickar på ett ark framför hönan; ägget: ett vitt ägg med vit kant
const KORN = (() => { const c = duk(512, 256), q = c.getContext('2d'); let f = 7;
  const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) { const a = r() * 7, d = Math.sqrt(r()); q.fillStyle = r() < 0.5 ? '#F2C23A' : '#E0A92A';
    q.beginPath(); q.ellipse(256 + Math.cos(a) * d * 230, 128 + Math.sin(a) * d * 100, 7, 5, a, 0, 7); q.fill(); }
  const m = platt(tex(c), 0.34, DJURPOS[0] - 0.22, DJURPOS[1] + 0.08, 0.17, SIDA + 0.0015); m.material.transparent = true; return m; })();
const AGG = (() => { const c = duk(160, 200), q = c.getContext('2d'); q.fillStyle = '#fff'; q.beginPath(); q.ellipse(80, 104, 62, 82, 0, 0, 7); q.fill();
  q.save(); q.beginPath(); q.ellipse(80, 104, 52, 72, 0, 0, 7); q.clip(); kritYta(q, 160, 200, '#F6EEDD', '#FFFAF0', '#E4D6BC', 0.6); q.restore();
  return kort(tex(c), 0.06, DJURPOS[0] + 0.02, DJURPOS[1] + 0.1); })();
function siffra(n) {   // siffrorna i krita (mörk linje, vit kant)
  const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c);
}
const SIFFROR = Object.keys(DJUR).map((n, i) => kort(siffra(String(i + 1)), 0.09, ALLA[n][0] + 0.05, ALLA[n][1] + 0.02, { y: SIDA + DJUR[n].h + 0.05, flik: false }));
// sidvändningen: bladet (gräs uppåt, papper under) lyft kring sidans bakkant; scenen vrider det, här står det halvvägs
const BLAD = new THREE.Group(); BLAD.position.set(0, SIDA + 0.003, VAND_Z); scen.add(BLAD);
{ const g = new THREE.PlaneGeometry(MW, MD); g.rotateX(-Math.PI / 2); g.translate(0, 0, MD / 2);
  const gras = new THREE.Mesh(g, mat(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), { side: THREE.FrontSide }));
  const papper = new THREE.Mesh(g, mat(tex(mark('#F3EAD6', '#FBF5E8', '#E2D6BC')), { side: THREE.BackSide }));
  gras.castShadow = papper.castShadow = true; BLAD.add(gras, papper); }
// kritan: en liten krita utan ansikte, bara som markering i stillbilden
const kritan = new THREE.Group();
{ const kropp = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' }));
  const spets = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); spets.position.y = -0.0975; spets.rotation.x = Math.PI;
  kritan.add(kropp, spets); kritan.rotation.set(0.3, 0, -0.6); kritan.traverse(o => o.castShadow = true); scen.add(kritan); }
ljuset(scen);
const DOF = djupskarpa(SC);

const flytta = (k, [x, z], y = SIDA) => { k.m.position.set(x, y, z); k.y = y; if (k.flik) k.flik.position.set(x + (k.flik.position.x - k.x), SIDA + 0.0009, z + 0.004); k.x = x; k.z = z; };
const visa = (k, syns, e = 1) => { k.m.visible = syns; stall(k, e); if (k.flik) k.flik.visible = syns && e > 0.6; };

window.rad = s => {
  satt(s.parm ? 2 : 0);
  const n = s.upp, upp = s.kort ? 1 : 0;   // korten fälls bara när boken öppnas och stängs, inte när sidan vänds
  for (const k of BAK) stall(k, s.kort ? 1 : 0);
  for (const [u, ks] of Object.entries(UPP)) { for (const k of ks) visa(k, +u === n && !!s.parm, upp); for (const m of ks.plattor || []) m.visible = +u === n && !!s.parm; }
  visa(LADUGARD, n === 1 && s.lad === 'ja', upp); visa(LADKONTUR, n === 1 && s.lad === 'kontur', 1);
  BLAD.visible = !!s.vand; BLAD.rotation.x = -1.2;
  // djuren: gömda ('gomd', syns inte) eller framme ('upp'); på uppslag 6 alla fyra
  for (const [d, k] of Object.entries(DJUREN)) visa(k, DJUR[d].upp === n && s.djur === 'upp', upp);   // 'gomd': bakom sin sak, syns inte
  for (const k of Object.values(ALLADJUR)) visa(k, n === 6 && !!s.parm, upp);
  for (const k of KYCKLINGAR) visa(k, n === 5 && s.djur === 'upp', upp); for (const k of KYCK6) visa(k, n === 6 && !!s.parm, upp);   // kycklingarna följer hönan
  // leoparden och kärran: platsen beror på uppslaget
  const [lp, kp] = n === 1 ? [LEO1, KARR1] : n === 6 ? [LEO6, KARR6] : [LEOPOS, KARRPOS];
  flytta(LEO, lp); visa(LEO, !!s.leo, upp);
  flytta(KARRA, kp); flytta(KARRKONTUR, kp); visa(KARRA, ['full', 'tom'].includes(s.karra), upp); visa(KARRKONTUR, s.karra === 'kontur', 1);
  ILADAN.forEach(({ k, dx, dy }, i) => { flytta(k, [kp[0] + dx, kp[1] - 0.006], SIDA + dy); visa(k, s.karra === 'full' && (s.lada ?? [0, 1, 2, 3]).includes(i) && !!upp, 1); });
  // maten i tassen
  for (const [m, k] of Object.entries(IHAND)) {
    const [x, z] = n === 6 ? [LEO6[0] - 0.08, LEO6[1] + 0.02] : [(LEOPOS[0] + DJURPOS[0]) / 2 - 0.04, DJURPOS[1] + 0.06];
    flytta(k, [x, z], SIDA + (n === 6 ? 0.2 : 0.11)); visa(k, s.mat === m, 1);
  }
  KORN.visible = n === 5 && !!s.korn; visa(AGG, n === 5 && !!s.agg, 1);
  SIFFROR.forEach((k, i) => visa(k, n === 6 && i < (s.siffror || 0), 1));
  scen.updateMatrixWorld(true);
  kritan.visible = !!s.kritan;
  if (s.lad === 'kontur') kritan.position.set(LAD[0] + 0.24, SIDA + LAD[2] * 0.7, LAD[1] + 0.08);
  if (s.karra === 'kontur') kritan.position.set(KARR1[0] + 0.14, SIDA + KARRH * 0.9, KARR1[1] + 0.06);
  const [pos, mal, fov] = VY[s.vy]();
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
