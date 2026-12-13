// 080: stillbilderna till storyboarden (grind 5), i samma bok som scenen ska använda (uppslaget.js). window.rad(s) ställer boken i radens
// läge (s ur rader.mjs) och ritar en bild. Leoparden och fågeln är kort ur kort/ (kort.html). Ingen line boil (som 076 och 077).
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, scenen, mat, stall, urklipp, djup, skugga, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { X0, SZ, GREN, PASPOS, byggOdlingen } from './uppslaget.js';
import { KORTEN } from './rader.mjs';
const SC = scenen(), { scen, cam } = SC, O = await byggOdlingen(SC), VY = { ...BOKVYER, ...O.VY };
const KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), s = n.startsWith('fagel') ? 5600 : 2700, g = new THREE.PlaneGeometry(1920 / s, 1080 / s); g.translate(0, (1008 - 540) / s, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; scen.add(m); KORT[n] = m; }
const satt = ([n, x, z, y = 0, flip = 1]) => { const m = KORT[n]; m.visible = true; m.position.set(x, SIDA + y, z); m.scale.x = flip; };
function siffra(n) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = [1, 2, 3, 4, 5].map(i => O.kort(siffra(String(i)), 0.05, 0, 0, { flik: false }));
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.028, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.074; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
const { hemi, ljus } = ljuset(scen), DOF = djupskarpa(SC), DAG = { h: hemi.color.clone(), g: hemi.groundColor.clone(), hi: hemi.intensity, l: ljus.color.clone(), li: ljus.intensity };
const LJUS = { kvall: ['#F6CBD0', '#B58A98', 1.7, '#FFC6A8', 2.0], natt: ['#A9BCF2', '#4A5A94', 1.6, '#C6D3FF', 1.1] };
const syns = (k, v, e = 1) => { k.m.visible = !!v; stall(k, e); if (k.flik) k.flik.visible = !!v && e > 0.6; };
const SOLZ = O.SOLEN.position.z;
window.rad = s => {
  const oppen = !!s.parm, e = s.kort ? 1 : 0, u = oppen && e;
  O.satt(oppen ? 2 : 0);
  for (const k of O.BAK) stall(k, e);
  for (const k of [...O.ODL, O.TRAD, O.SKYLT, O.KARRA]) syns(k, oppen, e);
  for (const [j, ms] of Object.entries(O.BED)) for (const m of ms) m.visible = u && j === s.jord;
  O.SMA.forEach((k, i) => { syns(k, u && !s.stora); O.nafsad(i, s.nafs && i >= 1 && i <= 3); k.m.scale.y = s.rest ? 1.12 : 1; });
  O.STORA.forEach((k, i) => syns(k, u && s.stora && i >= (s.skordade || 0)));
  O.karran(s.karra); O.SAKER.forEach((k, i) => { k.m.visible = u && i < s.verktyg; }); O.LASS.forEach((k, i) => { k.m.visible = u && i < (s.lass || 0); });
  syns(O.SKR, u && s.skr === 'ja'); syns(O.SKRK, u && s.skr === 'kontur'); syns(O.PASE, u && s.pase === 'ja'); syns(O.PASEK, u && s.pase === 'kontur');
  SIFFROR.forEach((k, i) => { syns(k, u && i < (s.siffror || 0)); const l = O.LASS[i].m.position; k.m.position.set(l.x + (i - 2) * 0.018, SIDA + 0.245, l.z + 0.02); });
  for (const m of Object.values(KORT)) m.visible = false;
  if (u && s.leo) satt(s.leo); if (u && s.fagel) satt(s.fagel);
  const l = LJUS[s.ljus]; if (l) { hemi.color.set(l[0]); hemi.groundColor.set(l[1]); hemi.intensity = l[2]; ljus.color.set(l[3]); ljus.intensity = l[4]; } else { hemi.color.copy(DAG.h); hemi.groundColor.copy(DAG.g); hemi.intensity = DAG.hi; ljus.color.copy(DAG.l); ljus.intensity = DAG.li; }
  O.SOLEN.visible = s.ljus !== 'natt'; O.SOLEN.position.z = SOLZ - (s.ljus === 'kvall' ? 0.42 : 0); O.MANEN.visible = s.ljus === 'natt';
  kritan.visible = !!s.kritan; if (s.kritan === 'skr') kritan.position.set(X0 + 0.15, SIDA + 0.4, SZ + 0.06); if (s.kritan === 'pase') kritan.position.set(PASPOS[0] + 0.08, SIDA + PASPOS[2] + 0.07, PASPOS[1] + 0.05);
  const [pos, mal, fov] = VY[s.vy](s.leo?.[1] ?? 0); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
