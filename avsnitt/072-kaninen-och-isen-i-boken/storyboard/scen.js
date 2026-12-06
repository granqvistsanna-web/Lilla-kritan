// 072: stillbilderna till storyboarden (grind 5), i samma uppslag som scenen (uppslaget.js).
// window.rad(s) ställer boken i radens läge (s ur rader.mjs) och ritar en bild. Kaninen och ankungen är platta kort här, riggen kommer i scenen.
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, bild, lad, kontur, mat, vik, stall, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { SKRIDSKOR, SKRPOS, SKRH, ANKH, ANKSKRPOS, ANKSKRH, FH, PLATS, ANKPLATS, DAMM, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC;
const U = await byggUppslaget(scen), { satt, kort, BAK, TRAD, EK, STEN, DRIVA_BAK, DRIVA_FRAM, DRIVA_LITEN, SKRKORT, ANKSKRKORT } = U, VY = { ...BOKVYER, ...U.VY };

// ---- det som bara finns i storyboarden ----
const FIG = kort(await lad('/produktion/three-rum/popupbok/bilder/kanel.png'), FH, ...PLATS.start, { flik: false });
const ANKA = kort(await lad('/avsnitt/072-kaninen-och-isen-i-boken/prov/ankunge-platt.png'), ANKH, ...ANKPLATS.gomd, { flik: false });
// kritans teckning: konturen och detaljstrecken ur kontur.json, stående där saken kommer att stå (regel 3)
async function teckning(sak, delar = ['']) {
  const drag = (await Promise.all(delar.map(d => kontur(sak + d + '-kontur.json')))).flat(), i = await bild(sak + delar[0] + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = '#3a2a20'; q.lineWidth = Math.max(8, i.height / 40); q.lineCap = q.lineJoin = 'round';
  for (const d of drag) q.stroke(new Path2D(d));
  return tex(trim(c));
}
const SKRK = await teckning(SKRIDSKOR, ['l', 'r']);
const SKRKONTUR = kort(SKRK, SKRH, ...SKRPOS, { flik: false }), ANKSKRKONTUR = kort(SKRK, ANKSKRH, ...ANKSKRPOS, { flik: false });
// ringen i isen: kälkens och ankungens spår, ett vitt kritstreck
const RING = new THREE.Mesh(new THREE.RingGeometry(0.955, 1.0, 128), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.9 }));
RING.rotation.x = -Math.PI / 2; RING.scale.set(DAMM.rx * 0.78, DAMM.rz * 0.72, 1); RING.position.set(DAMM.x, SIDA + 0.0102, DAMM.z + 0.02); scen.add(RING);
// kritan: en liten krita utan ansikte, bara som markering i stillbilden (i scenen ritar verktyg/kritan-ritar.js)
const kritan = new THREE.Group();
{ const kropp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 20), mat(null, { color: '#F2C23A' }));
  const spets = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.024, 20), mat(null, { color: '#3a2a20' })); spets.position.y = -0.067; spets.rotation.x = Math.PI;
  kritan.add(kropp, spets); kritan.rotation.set(0.3, 0, -0.6); kritan.traverse(o => o.castShadow = true); scen.add(kritan); }
ljuset(scen);
const DOF = djupskarpa(SC);

// de nedfällda korten ligger i en hög, det bakersta underst (som scenens ordning)
const STAR = [...BAK, TRAD, EK, STEN, DRIVA_LITEN, DRIVA_BAK, DRIVA_FRAM].sort((a, b) => a.z - b.z);
STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i));
const visa = (k, ja) => { k.m.visible = ja; if (k.flik) k.flik.visible = ja; };

window.rad = s => {
  satt(s.parm ? 2 : 0);
  const upp = s.kort ? 1 : 0;
  for (const k of STAR) stall(k, upp);
  // kritans saker
  visa(SKRKORT, upp && s.skr === 'ja'); stall(SKRKORT, upp); SKRKORT.flik.visible = SKRKORT.m.visible; SKRKONTUR.m.visible = upp && s.skr === 'kontur';
  const [fx, fz] = PLATS[s.p];
  visa(ANKSKRKORT, upp && s.ankskr === 'ja'); ANKSKRKONTUR.m.visible = upp && s.ankskr === 'kontur';
  // kaninen: i drivan står den bakom drivans främre halva, lägre
  FIG.m.position.set(fx, SIDA + (s.dold ? FH * 0.80 : 0) - (s.sitt ? FH * 0.12 : 0), fz);
  vik(FIG, upp && s.fig === 'uppe' ? 1 : 0); FIG.m.visible = s.fig === 'uppe';
  // ankungen
  ANKA.m.visible = !!s.anka;
  if (s.anka) { const [ax, az] = ANKPLATS[s.anka]; ANKA.m.position.set(ax, SIDA + (s.anka === 'gomd' ? -0.11 : 0), az); vik(ANKA, 1); }
  RING.visible = !!s.ring;
  scen.updateMatrixWorld(true);
  kritan.visible = !!s.kritan;
  const vid = { skr: SKRPOS, ankskr: ANKSKRPOS }[s.kritan], hk = { skr: SKRH, ankskr: ANKSKRH }[s.kritan];
  if (vid) kritan.position.set(vid[0] + hk * 1.1, SIDA + hk * 0.9 + 0.06, vid[1] + 0.02);
  // kameran: vyns plats, utan rörelse
  const [pos, mal, fov] = (VY[s.vy] || VY.hel)(v3(fx, SIDA, fz));   // tvåbilderna (tva, tva2, tva3) finns bara i scenen: helbild här
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
