// 097: stillbilderna till storyboarden (grind 5) i three.js-boken. Uppslaget (091:s färdiga lekplats, rosa pärm) i uppslaget.js.
// window.rad(s) ställer boken i radens läge (s ur rader.mjs). Figurerna och glassen är tablåer på kort ur kort/ (kort.html),
// 1350 px per världsenhet, foten i (960, 1008). s.k = [[kort, x, z, y], …]. s.sol: 0 ingen sol, 'k' kritans kontur, 1 solen
// (då blir ljuset varmare). s.kritan: [x, y, z] på sidan, eller 'sol' vid solen. Ingen line boil (som 076–096).
import * as THREE from 'three';
import { tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, scenen, mat, urklipp, djup, skugga, ljuset, djupskarpa, BOKVYER, stall, v3 } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggLekplatsen } from './uppslaget.js';
import { KORTEN } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, O = await byggLekplatsen(SC);
const solpos = () => { scen.updateMatrixWorld(true); return (O.SOL.visible ? O.SOL : O.SOLK).getWorldPosition(v3()); };
const VY = { ...BOKVYER, ...O.VY, himmel: () => { const s = solpos(); return [v3(s.x - 0.1, s.y - 0.1, s.z + 1.3), s, 30]; } };
const PX = 1350, KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), g = new THREE.PlaneGeometry(1920 / PX, 1080 / PX); g.translate(0, (1008 - 540) / PX, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.visible = false; scen.add(m); KORT[n] = m; }
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.028, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.074; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
const LJ = ljuset(scen), DOF = djupskarpa(SC);
const ljus = [LJ?.ljus, LJ?.hemi].filter(Boolean), bas = ljus.map(l => l.color.clone()), VARM = new THREE.Color('#FFD9A8');
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };

window.rad = s => {
  const oppen = !!s.parm, e = s.kort ? 1 : 0, u = oppen && e;
  O.satt(oppen ? 2 : 0);
  for (const k of O.BAK) stall(k, e);
  for (const k of [...O.GARD, O.SAND, O.RUTSCH]) { syns(k, oppen); stall(k, e); }
  O.SOL.visible = s.sol === 1; O.SOLK.visible = s.sol === 'k';
  ljus.forEach((l, i) => l.color.copy(bas[i]).lerp(VARM, s.sol === 1 && u ? 0.12 : 0));   // Sanna 17/12 (0:31 "a bit too yellow tint"): 0,35 → 0,12
  for (const m of Object.values(KORT)) m.visible = false;
  if (u) for (const [n, x, z, y = 0] of s.k || []) { const m = KORT[n]; m.visible = true; m.position.set(x, SIDA + y, z); }
  kritan.visible = u && !!s.kritan;
  if (kritan.visible) s.kritan === 'sol' ? kritan.position.copy(solpos()).add(v3(0.16, -0.12, 0.08)) : kritan.position.set(s.kritan[0], SIDA + s.kritan[1], s.kritan[2]);
  const [pos, mal, fov] = VY[s.vy](s.g ?? 0); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
