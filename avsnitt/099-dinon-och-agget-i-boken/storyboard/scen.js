// 099: stillbilderna till storyboarden (grind 5) i three.js-boken. Bygger på 100:s scen.js (boken, himlen, kullarna, bäcken i 062:s
// dammstil, träbron bro-tra med kritans kontur) och 096:s tablåkort (kort.html). Dalen med stora blad: sjön går från bakkanten
// och fram mitt på uppslaget, lila dinon och ägget på vänstra stranden, boet på den högra, bron över sjön. Palmbladen (palmblad-abc)
// står ut mot kanterna. window.rad(s) ställer boken i radens läge (s ur rader.mjs). Rörelserna kommer i grind 6.
import * as THREE from 'three';
import { duk, tex, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, lad, bild, bredare, mark, kortmotor, PARM, urklipp, djup, skugga, ljuset, djupskarpa, mat, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { KORTEN, LAGE } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC;
const P = '/produktion/three-rum/popupbok/bilder/', R_ = '/assets/rekvisita/';
const BOK = 1.3, BR = 2.26 * BOK, DJ = 1.5 * BOK, Y0 = SIDA;
const { SJO, BRO: BL, BO, DINO } = LAGE;

const [HIMMEL, KB, KF, MOLN1, MOLN2, SOL, BRO, PALM] = await Promise.all([
  ...['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'sol-bok'].map(n => P + n + '.png'),
  ...['bro-tra/cut/bro-tra', 'palmblad-abc/cut/palmblad-abc'].map(n => R_ + n + '.png')].map(lad));

// ---- boken (grön pärm, det prickiga ägget i siluett) ----
const SILUETT = (() => { const c = duk(512, 512), x = c.getContext('2d'); x.fillStyle = '#000'; x.beginPath(); x.ellipse(256, 270, 150, 205, 0, 0, 7); x.fill();
  x.globalCompositeOperation = 'destination-out'; for (const [u, v, r] of [[200, 200, 26], [300, 170, 20], [260, 300, 30], [180, 360, 20], [330, 370, 24]]) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); } return c; })();
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const { insida, satt } = await skapaBok(scen, { farg: '#5FA05A', figur: SILUETT, oppna: PARM, storlek: BOK });
const FORE = new Set(scen.children), FOREI = new Set(insida.children);
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.42, 0.16], paSkuggsida: true, mjuk: true });
pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
pa(SOL, 0.5, 0.6, 1.05);
pa(MOLN1, 0.22, -0.7, 0.92, 0.016); pa(MOLN2, 0.16, 0.05, 1.12, 0.022);
platt(tex(mark('#6CC04A', '#8ED46A', '#56A83A')), BR, 0, 0, DJ);
kort(bredare(KB, 5.2 * BOK), 2.15 / 5.2, 0, -0.6); kort(bredare(KF, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47);
// stora blad ut mot kanterna, olika storlek, några speglade (inget bakom boet eller sjön)
const spegla = t => { const i = t.image, c = duk(i.width, i.height), q = c.getContext('2d'); q.translate(i.width, 0); q.scale(-1, 1); q.drawImage(i, 0, 0); return tex(c); };
const PALMS = spegla(PALM);
for (const [h, x, z, s] of [[0.5, -1.25, -0.36, 0], [0.34, -0.98, -0.22, 1], [0.26, -1.36, 0.1, 1], [0.46, 1.3, -0.34, 1], [0.3, 1.12, -0.36, 0]]) kort(s ? PALMS : PALM, h, x, z);

// ---- sjön i dammens stil (062): kritkorn, långa ljusa streck, en låg krämvit kant runt om ----
{ const W = SJO.rx * 2, D = SJO.rz * 2, c = duk(512, 1024), x = c.getContext('2d'); x.fillStyle = '#66A9DC'; x.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 14000; i++) { const u = (i * 37.17) % 512, v = (i * 91.31) % 1024; x.fillStyle = i % 3 ? 'rgba(90,160,215,0.5)' : 'rgba(120,185,232,0.55)'; x.fillRect(u, v, 2, 2); }
  x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineCap = 'round';
  for (const [u, v, l, b] of [[150, 120, 220, 0.25], [330, 360, 180, -0.2], [180, 600, 240, 0.3], [360, 820, 170, -0.25]]) {
    for (let j = 0; j < 40; j++) { x.lineWidth = 2 + (j % 3); x.globalAlpha = 0.25; const o = (j % 8) - 4, w = (j * 7) % 14 - 7;
      x.beginPath(); x.moveTo(u + o, v + w); x.quadraticCurveTo(u + o + b * l, v + l / 2 + w, u + o, v + l + w); x.stroke(); } }
  x.globalAlpha = 1;
  const yta = new THREE.Mesh(new THREE.CircleGeometry(0.5, 64), mat(tex(c))); yta.scale.set(W, D, 1); yta.rotation.x = -Math.PI / 2; yta.position.set(SJO.x, Y0 + 0.0012, SJO.z); yta.receiveShadow = true; scen.add(yta);
  const ring = new THREE.Shape(); ring.absellipse(0, 0, SJO.rx + 0.022, SJO.rz + 0.022, 0, Math.PI * 2);
  const hal = new THREE.Path(); hal.absellipse(0, 0, SJO.rx, SJO.rz, 0, Math.PI * 2, true); ring.holes.push(hal);
  const kant = skugga(new THREE.Mesh(new THREE.ExtrudeGeometry(ring, { depth: 0.007, bevelEnabled: false, curveSegments: 64 }), [new THREE.MeshLambertMaterial({ color: '#FBF7EE' }), new THREE.MeshLambertMaterial({ color: '#CFC4AA' })]));
  kant.rotation.x = -Math.PI / 2; kant.position.set(SJO.x, Y0, SJO.z); scen.add(kant); }
// stenar vid sjökanten (kod): låga grå klot utanför kanten
const STEN = new THREE.MeshLambertMaterial({ color: '#A9A39A' });
for (const [x, z, r] of [[SJO.x - SJO.rx - 0.06, -0.42, 0.026], [SJO.x - SJO.rx - 0.04, -0.34, 0.017], [SJO.x + SJO.rx + 0.05, -0.5, 0.022], [SJO.x + SJO.rx + 0.06, 0.48, 0.024], [SJO.x - SJO.rx - 0.05, 0.5, 0.02]]) {
  const s = skugga(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 12), STEN)); s.scale.y = 0.55; s.position.set(x, Y0 + r * 0.3, z); scen.add(s); }
// ringar på vattnet där lila dinon doppar tån (rad 10)
const RINGAR = [0.02, 0.04].map(r => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.004, 40), new THREE.MeshBasicMaterial({ color: '#EAF6FD', transparent: true, opacity: 0.85 }));
  m.rotation.x = -Math.PI / 2; m.position.set(SJO.x - SJO.rx + 0.06, Y0 + 0.003, DINO.z + 0.02); scen.add(m); return m; });

// ---- bron: bbox 1–1673 × 1–752, däcket (bågens ovansida) mätt i 100: px 837 → y 337 ----
const BH = BL.w * 751 / 1672, BK = BH / 751;
export const BRODACK = (752 - 337) * BK;
const BROK = kort(BRO, BH, BL.x, BL.z);
const BROKONTUR = await (async () => {
  const j = await (await fetch(R_ + 'bro-tra/cut/bro-tra-kontur.json')).json(), c = duk(1675, 754), x = c.getContext('2d');
  x.strokeStyle = '#3a2a20'; x.lineWidth = 12; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(j.d));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1675 * BK, 754 * BK), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.position.set(BL.x, Y0 + 754 * BK / 2, BL.z + 0.001); scen.add(m); return m; })();

// ---- tablåkorten ur kort.html (1350 px per världsenhet, foten i (960, 1008)) ----
const PX = 1350, KORT = {};
for (const n of KORTEN) {
  const t = tex(await bild(`kort/${n}.png`)), g = new THREE.PlaneGeometry(1920 / PX, 1080 / PX); g.translate(0, (1008 - 540) / PX, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(t))); m.customDepthMaterial = djup(t); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.visible = false; scen.add(m); KORT[n] = m; }

// ---- glimt ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMTAR = Array.from({ length: 3 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); scen.add(s); return s; });

const NYA = [...scen.children.filter(o => !FORE.has(o)), ...insida.children.filter(o => !FOREI.has(o))];
ljuset(scen);
const DOF = djupskarpa(SC);

// ---- vyerna: vy(x, y, avstånd, målets x, målets y, z) ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = 0.2) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const VY = { ...BOKVYER,
  hel: () => [v3(0.05, Y0 + 0.8, 2.2), v3(0.05, Y0 + 0.12, -0.1), 30],
  ut: () => [v3(0.05, Y0 + 0.86, 2.32), v3(0.05, Y0 + 0.13, -0.1), 30],
  agg: vy(DINO.x + 0.12, 0.16, 0.5, DINO.x + 0.12, 0.05, DINO.z),
  dino: vy(DINO.x + 0.08, 0.3, 1.0, DINO.x + 0.08, 0.1, DINO.z),
  glid: vy(SJO.x, 0.6, 1.9, SJO.x, 0.1, 0.1),
  bo: vy(BO.x - 0.12, 0.38, 1.1, BO.x - 0.12, 0.1, BO.z + 0.1),
  bonara: vy(BO.x, 0.32, 0.62, BO.x, 0.09, BO.z),
  vatten: vy(SJO.x - SJO.rx + 0.02, 0.3, 0.95, SJO.x - SJO.rx + 0.02, 0.08, DINO.z),
  bron: vy(BL.x, 0.42, 1.25, BL.x, 0.1, BL.z),
  rader: vy(BO.x - 0.05, 0.3, 0.85, BO.x - 0.05, 0.07, BO.z + 0.2),
  tag: vy(-0.1, 0.42, 0.85, -0.1, 0.05, 0.52),
  saker: vy((BL.x + BO.x) / 2, 0.45, 1.45, (BL.x + BO.x) / 2, 0.1, 0.05),
};

const plats = { agg: () => v3(DINO.x + 0.16, Y0 + 0.04, DINO.z + 0.02), bo: () => v3(BO.x, Y0 + 0.12, BO.z + 0.02), bro: () => v3(BL.x, Y0 + BRODACK * 0.6, BL.z + 0.02) };
window.rad = s => {
  const oppen = !!s.parm; satt(oppen ? PARM[1] : PARM[0]);
  for (const o of NYA) o.visible = oppen;
  BROK.m.visible = oppen && s.bro === 1; BROKONTUR.visible = oppen && s.bro === 'kontur';
  RINGAR.forEach(r => r.visible = oppen && !!s.ringar);
  for (const m of Object.values(KORT)) m.visible = false;
  if (oppen) for (const [n, x, z, y = 0] of s.k || []) { const m = KORT[n]; if (!m) { console.error('kort saknas: ' + n); continue; } m.visible = true; m.position.set(x, Y0 + y, z); }
  const gl = oppen ? s.glimt || [] : [];
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(plats[gl[i]]()); const r = gl[i] === 'agg' ? 0.11 : 0.26; g.scale.set(r, r, 1); } });
  const [pos, mal, fov] = VY[s.vy](); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
  // kritan: den vanliga kritan ur verktyg/kritan-ritar.js, 125° när den ritar
  const KP = { agg: [DINO.x + 0.19, Y0 + 0.065, DINO.z + 0.03], bro: [BL.x + 0.2, Y0 + 0.12, BL.z + 0.02] }[s.kritan];
  let ov = '';
  if (oppen && KP) { const q = v3(...KP).project(cam); ov = kritaBild((q.x + 1) * 960, (1 - q.y) * 540, { s: KRITAN.SKALA_SCEN * 1.25, v: 125 }); }
  document.getElementById('ov').innerHTML = ov;
};
window.klar = true;
