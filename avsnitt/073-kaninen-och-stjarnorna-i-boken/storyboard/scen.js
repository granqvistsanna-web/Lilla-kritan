// 073: stillbilderna till storyboarden (grind 5), i samma uppslag som scenen (uppslaget.js).
// window.rad(s) ställer boken i radens läge (s ur rader.mjs) och ritar en bild. Kaninen är ett platt kort här, riggen kommer i scenen.
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, bild, lad, kontur, mat, vik, stall, ljuset, djupskarpa, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { MANE, STJARNA, TACKE, KANTACKE, KANLIGG, TACKEH, STJ, STJH, FALLBANA, TACKPOS, TACKH, FH, PLATS, FAGEL, EKORRE, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC;
const U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const { satt, kort, pa, BAK, MANEN, STJARNOR, FALLSTJ, MARK, MARKEN, SPAREN, TRADET, STENEN, STUBBEN, FAGELN, EKORREN, TACKET } = U;

// ---- det som bara finns i storyboarden ----
const FIGKORT = kort(await lad('/produktion/three-rum/popupbok/bilder/kanel.png'), FH, ...PLATS.bakom, { flik: false });
// liggande (Sanna 2026-12-04 "sleeping position looks odd … custom flow image with bunny + duvet"): riggens sovbild i snön (rad 29)
// och Flow-bilden med kaninen under täcket (tagning 1, från rad 29c), samma läge före och efter täcket. Inget vridet stående kort.
const SOVER = kort(await lad(KANLIGG), TACKEH, ...PLATS.ligg);
const UNDER = kort(await lad(KANTACKE), TACKEH, ...PLATS.ligg);
// kritans teckning: konturen och detaljstrecken ur kontur.json, i bildens egna mått
async function teckning(sak, farg = '#3a2a20') {
  const drag = await kontur(sak + '-kontur.json'), i = await bild(sak + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = farg; q.lineWidth = i.height / 70; q.lineCap = q.lineJoin = 'round';
  for (const d of drag) q.stroke(new Path2D(d));
  return tex(trim(c));
}
// konturerna står där saken kommer: på himlen (månen, stjärnan, ljusa linjer mot den mörka himlen) och stående bredvid kaninen (täcket)
const kopia = (m, T) => { const k = new THREE.Mesh(m.geometry, mat(T, { alphaTest: 0.5 })); k.position.copy(m.position); k.rotation.copy(m.rotation); m.parent.add(k); return k; };
const MANKONTUR = kopia(MANEN, await teckning(MANE, '#F4E7C0')), STJKONTUR = kopia(STJARNOR[0], await teckning(STJARNA, '#F4E7C0'));
const TACKKONTUR = kort(await teckning(TACKE), TACKH, ...TACKPOS, { flik: false });
// stjärnfallets svans: en ljus strimma längs banan
const SVANS = (() => { const c = duk(512, 64), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, 'rgba(255,240,190,0)'); g.addColorStop(1, 'rgba(255,240,190,0.9)'); q.fillStyle = g; q.beginPath(); q.moveTo(0, 32); q.lineTo(512, 20); q.lineTo(512, 44); q.fill();
  const [[x0, y0], [x1, y1]] = FALLBANA, w = 0.55, m = pa(tex(c), 0.04, x0 + 0.42 * (x1 - x0) - w / 2 * 0.62, y0 + 0.42 * (y1 - y0) + w / 2 * 0.78, 0.017, w);
  m.rotation.y = Math.atan2(y0 - y1, x1 - x0); return m; })();
// kritan: en liten krita utan ansikte, bara som markering i stillbilden
const kritan = new THREE.Group();
{ const kropp = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' }));
  const spets = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); spets.position.y = -0.0975; spets.rotation.x = Math.PI;
  kritan.add(kropp, spets); kritan.rotation.set(0.3, 0, -0.6); kritan.traverse(o => o.castShadow = true); scen.add(kritan); }
// kvällsljuset: kallt och svagt före månen, varmare månsken efter
const { hemi, ljus } = ljuset(scen, { himmel: ['#B8C8F0', '#3A4670', 1.5], sol: ['#F2EEDC', 1.2] });
const DOF = djupskarpa(SC);

// de nedfällda korten ligger i en hög, det bakersta underst
const STAR = [...BAK, TRADET, STENEN, STUBBEN].sort((a, b) => a.z - b.z);
STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i));

window.rad = s => {
  satt(s.parm ? 2 : 0);
  for (const k of STAR) stall(k, s.kort ? 1 : 0);
  MANEN.visible = s.mane === 'ja'; MANKONTUR.visible = s.mane === 'kontur';
  STJARNOR.forEach((m, i) => m.visible = i < s.stjarnor); STJKONTUR.visible = s.stj === 'kontur';
  FALLSTJ.visible = SVANS.visible = s.fall;
  if (s.fall) { const [[x0, y0], [x1, y1]] = FALLBANA; FALLSTJ.position.set(x0 + 0.42 * (x1 - x0), -0.016, y0 + 0.42 * (y1 - y0)); }
  // månskenet: ljusare snö och starkare ljus
  MARKEN.material.map = MARK[s.ljus ? 1 : 0]; MARKEN.material.needsUpdate = true;
  hemi.intensity = s.ljus ? 1.6 : 0.9; ljus.intensity = s.ljus ? 1.3 : 0.35;
  for (const [n, m] of Object.entries(SPAREN)) { m.visible = !!s.kort; m.material.opacity = s.spar ? (s.glimt && s.glimt !== n ? 0.55 : 1) : 0.5; m.material.color.set(s.glimt === n ? '#FFF6D8' : '#FFFFFF'); }
  // statisterna: gömda bakom stenen och stammen tills de kikar fram
  const fp = FAGEL[s.fagel], ep = EKORRE[s.ekorre];
  FAGELN.m.position.set(fp[0], SIDA, fp[1]); FAGELN.m.visible = EKORREN.m.visible = !!s.kort; stall(FAGELN, s.kort ? 1 : 0); EKORREN.m.position.set(ep[0], SIDA, ep[1]); stall(EKORREN, s.kort ? 1 : 0);
  // kaninen: öronen bakom stubben (kortet sänkt under sidan), uppe, eller liggande på sidan (kortet vridet ett kvarts varv)
  const [fx, fz] = PLATS[s.plats], syns = !!s.kort && !!s.parm;
  FIGKORT.m.position.set(fx, SIDA, fz); vik(FIGKORT, s.kort && s.kanin !== 'nere' ? 1 : 0);
  if (s.kanin === 'oron') FIGKORT.m.position.y = SIDA - 0.14;   // bara öronspetsarna ovanför stubben (vik() sätter y)
  FIGKORT.m.visible = syns && ['oron', 'uppe'].includes(s.kanin);
  SOVER.m.visible = syns && s.kanin === 'ligger'; UNDER.m.visible = syns && s.kanin === 'tacke';
  for (const k of [SOVER, UNDER]) { stall(k, 1); if (k.flik) k.flik.visible = k.m.visible; }
  TACKET.m.visible = false; TACKKONTUR.m.visible = s.tacke === 'kontur'; stall(TACKKONTUR, 1);
  scen.updateMatrixWorld(true);
  kritan.visible = s.kritan;
  if (s.mane === 'kontur') kritan.position.copy(MANEN.getWorldPosition(v3())).add(v3(0.2, 0.1, 0.08));
  if (s.stj === 'kontur') kritan.position.copy(STJARNOR[0].getWorldPosition(v3())).add(v3(0.09, 0.04, 0.06));
  if (s.tacke === 'kontur') kritan.position.set(TACKPOS[0] + 0.12, SIDA + 0.12, TACKPOS[1] + 0.02);
  // kameran: vyns plats, utan rörelse
  const [pos, mal, fov] = VY[s.vy](v3(fx, SIDA, fz));
  cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
