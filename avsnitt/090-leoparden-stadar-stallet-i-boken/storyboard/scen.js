// 090: stillbilderna till storyboarden (grind 5) i three.js-boken. Uppslaget är 076:s hage med stallet (uppslaget.js, kopia med röd pärm),
// byggt som stillbilderna i grind 2 (../grind2/boken.js): stallet 0,17 åt höger med de övre halvdörrarna öppna, hästen och åsnan i dörrhålen,
// det gamla höet framför, traktorn och släpet. window.rad(s) ställer boken i radens läge (s ur rader.mjs). Leoparden är kort ur kort/ (kort.html).
// Ingen line boil (som 076–080).
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, mat, stall, urklipp, djup, skugga, ljuset, djupskarpa, BOKVYER, BONDGARD } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, teckning } from './uppslaget.js';
import { byggStallet } from './stallet.js';
import { KORTEN } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, ST = await byggStallet(scen);
const { U, K, HAGEN, STALLET, SZ, HAST, ASNA, HASTUTE, ASNAUTE, djuren, HOG, TRAGET, BAJSX, BAJSZ, BAJS, TIPPHO, TX, TZ, tY, tXp, SLAP, LASS, FORDON, BX, BZ, HOBAL } = ST;

// ---- kritans två teckningar som platta konturer (scenen ritar dem med kritan) ----
const GAFFELK = K(await teckning(RQ + 'hogaffel/cut/hogaffel'), 0.3, 0.0, 0.14, { flik: false, sank: 0 });
const HOBALK = K(await teckning(P + 'halmbal'), 0.17, BX, BZ, { flik: false, sank: 0 });

// ---- siffrorna över lassen ----
function siffra(n) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = [1, 2, 3].map(i => K(siffra(String(i)), 0.05, SLAP.x - 0.09 + 0.07 * (i - 1), SLAP.z + 0.02, { flik: false, y: SIDA + 0.25 }));

// ---- leoparden: kort ur kort/ ----
const KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), s = 2700, g = new THREE.PlaneGeometry(1920 / s, 1080 / s); g.translate(0, (1008 - 540) / s, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.visible = false; scen.add(m); KORT[n] = m; }

const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.028, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.074; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
ljuset(scen, BONDGARD); const DOF = djupskarpa(SC);

const VY = { ...BOKVYER, ...ST.VY };

const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
window.rad = s => {
  const oppen = !!s.parm, e = s.kort ? 1 : 0, u = oppen && e;
  U.satt(oppen ? 2 : 0);
  for (const k of U.BAK) stall(k, e);
  for (const k of [...HAGEN, ...STALLET]) { syns(k, oppen); stall(k, e); }
  syns(HAST, u); syns(ASNA, u); djuren(s); HASTUTE.m.visible &&= !!u; ASNAUTE.m.visible &&= !!u;
  syns(HOG, u && s.hog > 0); HOG.m.scale.set(0.6 + 0.4 * s.hog, 0.5 + 0.5 * s.hog, 1);
  syns(TRAGET.tom, u && s.trag === 'tom'); syns(TRAGET.full, u && s.trag === 'full'); syns(BAJS, u && s.bajs);
  for (const k of FORDON) syns(k, u && s.traktor); LASS.forEach((k, i) => syns(k, u && s.traktor && s.lass === i + 1)); syns(TIPPHO, u && s.tipp);
  SIFFROR.forEach((k, i) => syns(k, u && i < (s.siffror || 0)));
  syns(GAFFELK, u && s.gaffel === 'kontur'); syns(HOBAL, u && s.hobal === 'ja'); syns(HOBALK, u && s.hobal === 'kontur');
  for (const m of Object.values(KORT)) { m.visible = false; m.scale.set(1, 1, 1); }
  let lx = 0;
  if (u && s.leo === 'tr') { const m = KORT.hej; m.visible = true; m.scale.set(0.78, 0.78, 1); m.position.set(tXp(545), tY(790) - SIDA + SIDA, TZ + 0.003); lx = TX; }
  else if (u && s.leo) { const [n, x, z] = s.leo, m = KORT[n]; m.visible = true; m.position.set(x, SIDA, z); lx = x; }
  kritan.visible = !!s.kritan;
  if (s.kritan === 'gaffel') kritan.position.set(0.08, SIDA + 0.33, 0.2); if (s.kritan === 'hobal') kritan.position.set(BX + 0.1, SIDA + 0.22, BZ + 0.06);
  const [pos, mal, fov] = VY[s.vy](lx); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
