// 098: stillbilderna till storyboarden (grind 5) i three.js-boken, byggd ur 097:s scen.js. Uppslaget (vägen vid hagen) i uppslaget.js.
// window.rad(s) ställer boken i radens läge (s ur rader.mjs). Vagnen, hästen, traktorn med kaninen och puffarna är tablåer på kort ur
// kort/ (kort.html), 1350 px per världsenhet, foten i (960, 1008). s.k = [[kort, x, z, y], …]. Ingen line boil (som 076–097).
import * as THREE from 'three';
import { tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, scenen, urklipp, djup, skugga, ljuset, djupskarpa, BOKVYER, stall } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggVagen } from './uppslaget.js';
import { KORTEN } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, O = await byggVagen(SC);
const VY = { ...BOKVYER, ...O.VY };
const PX = 1350, KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), g = new THREE.PlaneGeometry(1920 / PX, 1080 / PX); g.translate(0, (1008 - 540) / PX, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.visible = false; scen.add(m); KORT[n] = m; }
ljuset(scen); const DOF = djupskarpa(SC);
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };

window.rad = s => {
  const oppen = !!s.parm, e = s.kort ? 1 : 0, u = oppen && e;
  O.satt(oppen ? 2 : 0);
  for (const k of O.BAK) stall(k, e);
  for (const k of O.GARD) { syns(k, oppen); stall(k, e); }
  O.POLEN.visible = u;
  for (const m of Object.values(KORT)) m.visible = false;
  // korten står i z-ordning: det som står längre fram ritas framför
  if (u) for (const [n, x, z, y = 0] of s.k || []) { const m = KORT[n]; m.visible = true; m.position.set(x, SIDA + y, z); }
  const [pos, mal, fov] = VY[s.vy](s.g ?? 0); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
