// 077: stillbilderna till storyboarden (grind 5), i samma bok som scenen ska använda (uppslaget.js). window.rad(s) ställer boken i
// radens läge (s ur rader.mjs) och ritar en bild. Leoparden och djuren är platta kort här (riggarna kommer i scenen, grind 6).
// Byggd ur 076:s scen.js. Ingen line boil (som 076).
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { scenen, mat, mark, stall, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { MW, MD, VAND_Z, HINK1, SKAL_S, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC;
const U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const { satt, BAK, UPP, LUCKOR, SKALAR_L, HINKAR, HINKKONT, SKALAR_S, SKALKONT, PALL, HOTUSS, STRALE, BAGE, FIG } = U;

function siffra(n) {   // siffrorna i krita (mörk linje, vit kant), som 075/076
  const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c);
}
const SIFFROR = [1, 2, 3, 4].map(i => U.kort(siffra(String(i)), 0.07, 0, 0, { flik: false }));
const RAKNA = ['ku3', 'ku2', 'katt', 'ku1'];   // rad 38: katterna går fram en i taget, två till den stora skålen och två till den lilla
// sidvändningen: bladet lyft kring sidans bakkant, halvvägs (som 076)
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
const RORLIGA = [...Object.values(FIG), ...HINKAR, PALL, HOTUSS, STRALE, BAGE, ...SIFFROR];
const Y0 = new Map(RORLIGA.map(k => [k, k.m.position.y]));
const SX = new Map(RORLIGA.map(k => [k, k.m.scale.x]));

window.rad = s => {
  satt(s.parm ? 2 : 0);
  const n = s.upp, upp = s.kort ? 1 : 0, uppe = !!s.parm, lada = (n === 1 || n === 3) && uppe;
  for (const k of BAK) stall(k, upp);
  for (const [u, ks] of Object.entries(UPP)) for (const k of ks) visa(k, +u === n && uppe, upp);
  BLAD.visible = !!s.vand; BLAD.rotation.x = -1.2;
  // ladan: kattluckan och kattens lilla skål
  visa(LUCKOR.stangd, lada && s.lucka !== 'oppen', upp); visa(LUCKOR.ram, lada && s.lucka === 'oppen', 1); visa(LUCKOR.lock, lada && s.lucka === 'oppen', 1);
  for (const [l, k] of Object.entries(SKALAR_L)) visa(k, lada && (s.skalL || 'tom') === l, upp);
  // hinken: 'kontur' | 'detalj' (kritan ritar) | { niva: 0–3, p: [x, z], lyft, vrid }
  for (const [l, k] of Object.entries(HINKKONT)) visa(k, uppe && s.hink === l, 1);
  const h = typeof s.hink === 'object' && s.hink;
  HINKAR.forEach((k, i) => { visa(k, uppe && !!h && i === (h.niva || 0), 1); if (h && i === (h.niva || 0)) { flytta(k, h.p || HINK1, Y0.get(k) + (h.lyft || 0)); k.m.rotation.z = h.vrid || 0; } });
  // den stora skålen: 'kontur' | 'detalj' | 'tom' | 'mjolk'
  for (const [l, k] of Object.entries(SKALKONT)) visa(k, lada && s.skalS === l, 1);
  for (const [l, k] of Object.entries(SKALAR_S)) visa(k, lada && s.skalS === l, 1);
  // pallen, hötussen och strålen: [x, z] (pallen) och [x, y, z] (hötussen, strålen, bågen)
  visa(PALL, uppe && !!s.pall, 1); if (s.pall) flytta(PALL, s.pall, Y0.get(PALL));
  visa(HOTUSS, uppe && !!s.hotuss, 1); if (s.hotuss) flytta(HOTUSS, [s.hotuss[0], s.hotuss[2]], SIDA + s.hotuss[1]);
  for (const [k, v] of [[STRALE, s.strale], [BAGE, s.bage]]) { visa(k, uppe && !!v, 1); if (v) flytta(k, [v[0], v[2]], SIDA + v[1]); }
  // figurerna: fig = { namn: [x, z, { lyft, spegel }] }
  for (const [namn, k] of Object.entries(FIG)) {
    const f = uppe && s.fig?.[namn]; visa(k, !!f, upp); if (!f) continue;
    const [x, z, o = {}] = f; flytta(k, [x, z], Y0.get(k) + (o.lyft || 0)); k.m.scale.x = SX.get(k) * (o.spegel ? -1 : 1);
  }
  SIFFROR.forEach((k, i) => { const f = s.fig?.[RAKNA[i]]; visa(k, uppe && i < (s.siffror || 0) && !!f, 1);
    if (f) flytta(k, [f[0], f[1] + 0.01], SIDA + (RAKNA[i] === 'katt' ? 0.2 : 0.125)); });
  scen.updateMatrixWorld(true);
  kritan.visible = !!s.kritan;
  if (s.kritan === 'hink') kritan.position.set(HINK1[0] + 0.07, SIDA + 0.1, HINK1[1] + 0.04);
  if (s.kritan === 'skal') kritan.position.set(SKAL_S[0] + 0.1, SIDA + 0.08, SKAL_S[1] + 0.04);
  const [pos, mal, fov] = VY[s.vy]();
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
