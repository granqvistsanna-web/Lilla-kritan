// 076: stillbilderna till storyboarden (grind 5), i samma bok som scenen ska använda (uppslaget.js). window.rad(s) ställer boken i
// radens läge (s ur rader.mjs) och ritar en bild. Leoparden och djuren är platta kort här (riggarna kommer i scenen, grind 6).
// Ingen line boil (Sanna 2026-12-08).
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { scenen, mat, mark, stall, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { MW, MD, VAND_Z, STALL1, LEO1, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC;
const U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const { satt, BAK, UPP, STALL_1, STALLKONT, LUCKOR, STALL_4, STALLOPPEN, DORR, ASNAHUVUD, FIG, PINNKONTUR, PINNE, STANK } = U;

function siffra(n) {   // siffrorna i krita (mörk linje, vit kant), som 075
  const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c);
}
const SIFFROR = [1, 2, 3].map(i => U.kort(siffra(String(i)), 0.07, 0, 0, { flik: false }));
// sidvändningen: bladet lyft kring sidans bakkant, halvvägs (som 075)
const BLAD = new THREE.Group(); BLAD.position.set(0, SIDA + 0.003, VAND_Z); scen.add(BLAD);
{ const g = new THREE.PlaneGeometry(MW, MD); g.rotateX(-Math.PI / 2); g.translate(0, 0, MD / 2);
  const gras = new THREE.Mesh(g, mat(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), { side: THREE.FrontSide }));
  const papper = new THREE.Mesh(g, mat(tex(mark('#F3EAD6', '#FBF5E8', '#E2D6BC')), { side: THREE.BackSide }));
  gras.castShadow = papper.castShadow = true; BLAD.add(gras, papper); }
// kritan: liten, utan ansikte, bara som markering i stillbilden
const kritan = new THREE.Group();
{ const kropp = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 20), mat(null, { color: '#F2C23A' }));
  const spets = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.028, 20), mat(null, { color: '#3a2a20' })); spets.position.y = -0.074; spets.rotation.x = Math.PI;
  kritan.add(kropp, spets); kritan.rotation.set(0.3, 0, -0.6); kritan.traverse(o => o.castShadow = true); scen.add(kritan); }
ljuset(scen);
const DOF = djupskarpa(SC);

const flytta = (k, [x, z], y = SIDA) => { k.m.position.set(x, y, z); if (k.flik) k.flik.position.set(x + (k.flik.position.x - k.x), SIDA + 0.0009, z + 0.004); k.x = x; k.z = z; };
const visa = (k, syns, e = 1) => { k.m.visible = syns; stall(k, e); if (k.flik) k.flik.visible = syns && e > 0.6; };
const Y0 = new Map([...Object.values(FIG), PINNE, PINNKONTUR, STANK, ...SIFFROR].map(k => [k, k.m.position.y]));

window.rad = s => {
  satt(s.parm ? 2 : 0);
  const n = s.upp, upp = s.kort ? 1 : 0, uppe = !!s.parm;
  for (const k of BAK) stall(k, upp);
  for (const [u, ks] of Object.entries(UPP)) { for (const k of ks) visa(k, +u === n && uppe, upp); for (const m of ks.plattor || []) m.visible = +u === n && uppe; }
  BLAD.visible = !!s.vand; BLAD.rotation.x = -1.2;
  // uppslag 1: stallet ritas
  visa(STALL_1, n === 1 && uppe && s.stall === 'ja', upp);
  for (const [l, k] of Object.entries(STALLKONT)) visa(k, n === 1 && uppe && s.stall === l, 1);
  // uppslag 2: kattluckan
  visa(LUCKOR.stangd, n === 2 && uppe && s.lucka !== 'oppen', upp); visa(LUCKOR.ram, n === 2 && uppe && s.lucka === 'oppen', 1); visa(LUCKOR.lock, n === 2 && uppe && s.lucka === 'oppen', 1);
  // uppslag 4: stallets dörrar (0 stängd, 1 öppen: dörrbladet syns förkortat vid gångjärnet) och åsnans huvud i hålet
  const dorr = s.dorr || {}, oppet = n === 4 && uppe && Object.values(dorr).some(v => v > 0);
  visa(STALL_4, n === 4 && uppe && !oppet, upp); visa(STALLOPPEN, oppet, 1);
  for (const [d, k] of Object.entries(DORR)) { const o = dorr[d] || 0, sx = 1 - 0.75 * o; visa(k, oppet, 1); k.m.scale.x = sx;
    k.m.position.x = k.gang + (k.x - k.gang) * sx; }
  visa(ASNAHUVUD, oppet && !!s.asna && s.asna !== 'nej', 1);
  if (s.asna === 'ut') ASNAHUVUD.m.position.y = STALLOPPEN.m.position.y + 0.192 - 0.035;   // nedre dörrens överkant 0,192 över foten
  if (s.asna === 'oron') ASNAHUVUD.m.position.y = STALLOPPEN.m.position.y + 0.192 - 0.11;   // bara öronen ovanför dörren
  // figurerna: fig = { namn: [x, z, { lyft, ligg }] }
  for (const [namn, k] of Object.entries(FIG)) {
    const f = uppe && s.fig?.[namn]; visa(k, !!f, upp); if (!f) continue;
    const [x, z, o = {}] = f; flytta(k, [x, z], Y0.get(k) + (o.lyft || 0));
    k.m.rotation.z = o.ligg ? Math.PI / 2 : 0;   // leoparden ligger på sidan i höet
    if (o.ligg) { k.m.position.y += k.w / 2 - 0.035; if (k.flik) k.flik.visible = false; }
  }
  // pinnen: 'kontur' (kritan ritar) eller [x, y, z, vridning]
  visa(PINNKONTUR, uppe && s.pinne === 'kontur', 1); visa(PINNE, uppe && Array.isArray(s.pinne), 1);
  if (s.pinne === 'kontur') flytta(PINNKONTUR, [LEO1[0] - 0.02, 0.24], SIDA + 0.005);
  if (Array.isArray(s.pinne)) { const [x, y, z, r = 0] = s.pinne; flytta(PINNE, [x, z], SIDA + y); PINNE.m.rotation.z = r; }
  visa(STANK, n === 3 && uppe && !!s.stank, 1);
  SIFFROR.forEach((k, i) => { const ku = s.fig?.['ku' + (i + 1)]; visa(k, uppe && i < (s.siffror || 0) && !!ku, 1); if (ku) flytta(k, [ku[0], ku[1] + 0.01], SIDA + 0.125); });
  scen.updateMatrixWorld(true);
  kritan.visible = !!s.kritan;
  if (s.kritan === 'stall') kritan.position.set(STALL1[0] + 0.3, SIDA + STALL1[2] * 0.75, STALL1[1] + 0.08);
  if (s.kritan === 'pinne') kritan.position.set(PINNKONTUR.x + 0.14, SIDA + 0.1, PINNKONTUR.z + 0.05);
  const [pos, mal, fov] = VY[s.vy]();
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
