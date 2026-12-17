// 091: stillbilderna till storyboarden (grind 5) i three.js-boken. Uppslaget och fordonen i uppslaget.js. window.rad(s) ställer boken i radens
// läge (s ur rader.mjs). Leoparden är kort ur kort/ (kort.html). Ingen line boil (som 076–090).
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, scenen, mat, stall, urklipp, djup, skugga, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggLekplatsen, STAKETPLATS, RK, RV, PX } from './uppslaget.js';
import { KORTEN } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, O = await byggLekplatsen(SC), VY = { ...BOKVYER, ...O.VY };
const KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), s = 2700, g = new THREE.PlaneGeometry(1920 / s, 1080 / s); g.translate(0, (1008 - 540) / s, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; scen.add(m); KORT[n] = m; }
const satt = ([n, x, z, y = 0, flip = 1]) => { const m = KORT[n]; m.visible = true; m.position.set(x, SIDA + y, z); m.scale.x = flip; };
function siffra(n) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = [1, 2, 3].map(i => O.kort(siffra(String(i)), 0.1, 0, 0, { flik: false }));
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.028, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.074; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
ljuset(scen); const DOF = djupskarpa(SC);
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
const NAMN = ['gravskopa', 'tippbil', 'kran'];

window.rad = s => {
  const oppen = !!s.parm, e = s.kort ? 1 : 0, u = oppen && e;
  O.satt(oppen ? 2 : 0);
  for (const k of O.BAK) stall(k, e);
  for (const k of O.GARD) { syns(k, oppen); stall(k, e); }
  // fordonen: 'staket' = sin plats vid staketet, annars { x, z, pose, kant } eller för kranen { mal: krokens x, ... }
  for (const n of NAMN) { const F = O.FORDON[n], f = s[n];
    if (!u || !f) { F.satt(null); continue; }
    if (f === 'staket') { const [x, z] = STAKETPLATS[n]; F.satt({ x, z }); continue; }
    const pose = { ...(f.pose || {}) }; let x = f.x;
    if (pose.ned === 'ner') pose.ned = (F.krok(0, { bom: 0, ...pose, ned: 0 })[1] - SIDA - RK[2]) / PX;   // kroken ner till rutschkanans topp
    if (f.mal !== undefined) x = f.mal - F.krok(0, { bom: 0, ned: 0, ...pose })[0];
    F.satt({ ...f, x, pose }); f.nu = pose; }
  // rutschkanan: på ritningen ('ja'), på gräset ('mark') eller i kroken ('krok')
  syns(O.RUTSCH, u && s.rutsch === 'ja');
  O.LYFT.m.visible = u && (s.rutsch === 'mark' || s.rutsch === 'krok');
  if (s.rutsch === 'mark') O.LYFT.m.position.set(RV[0], SIDA, RV[1]);
  if (s.rutsch === 'krok') { const F = O.FORDON.kran, f = s.kran, x = F.k.x, [hx, hy] = F.krok(x, { bom: 0, ned: 0, ...f.nu }); O.LYFT.m.position.set(hx - 0.11, Math.max(SIDA, hy - RK[2]), RV[1]); }   // kroken håller i stegens topp (höger ände)
  syns(O.SAND, u && s.sand === 'ja'); syns(O.SANDK, u && s.sand === 'kontur'); syns(O.RUTSCHK, u && s.ritning);
  O.GROP.forEach((m, i) => { m.visible = u && s.grop === i + 1 && s.sand !== 'ja'; }); O.HOG.forEach((k, i) => syns(k, u && s.hog === i + 1));
  SIFFROR.forEach((k, i) => { syns(k, u && i < (s.siffror || 0)); const [x, z] = STAKETPLATS[NAMN[i]]; k.m.position.set(x + (i === 0 ? 0.12 : 0), SIDA + 0.42, z + 0.12); });
  for (const m of Object.values(KORT)) m.visible = false;
  if (u && s.leo) satt(s.leo);
  O.KLUMP.m.visible = u && !!s.klump; if (s.klump && s.leo) O.KLUMP.m.position.set(s.leo[1] + 0.01, SIDA + 0.335, s.leo[2] + 0.004);
  kritan.visible = !!s.kritan; if (s.kritan) kritan.position.set(RK[0] + 0.2, SIDA + 0.36, RK[1] + 0.06);
  const [pos, mal, fov] = VY[s.vy](s.leo?.[1] ?? 0); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
