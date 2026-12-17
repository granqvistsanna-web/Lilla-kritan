// 099: stillbilderna (grind 5 och 6a). Sedan 2026-12-17 utan bok (Sanna: "make more dino scene and not book", "more visally stunning",
// "more dino themed"): världen i ../scener/boken/dalen.js, samma som filmen får. Figurerna är tablåkorten ur kort.html. window.rad(s)
// ställer allt i radens läge (s ur rader.mjs). Titeln i himlen (titeln() ur 081), kritringen sist.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, lad, bild, kortmotor, urklipp, djup, skugga, ljuset, djupskarpa } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { dalen } from '../scener/boken/dalen.js';
import { KORTEN, LAGE } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, R_ = '/assets/rekvisita/', Y0 = SIDA;
const { BRO: BL, BO, DINO } = LAGE;
const BRO = await lad(R_ + 'bro-tra/cut/bro-tra.png');
const { kort } = kortmotor(scen, null, { kskugga: ['16,62,44', 0.42, 0.16], mjuk: true });
const DAL = await dalen(scen, kort);
const TITEL = await titeln(scen, 'Dinon och ägget', 0.5, '#7A4FB5', 3); TITEL.G.position.set(0, Y0 + 3.0, -3.0);
// ringar på vattnet där lila dinon doppar tån (rad 10)
const RINGAR = [0.025, 0.05].map(r => { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.005, 40), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.85 }));
  m.rotation.x = -Math.PI / 2; m.position.set(0.13, Y0 + 0.003, DINO.z + 0.03); scen.add(m); return m; });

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

ljuset(scen, { himmel: ['#FFF9F0', '#A9CDB8', 2.0], sol: ['#FFEFD2', 2.5], moln: 0.22 });
const DOF = djupskarpa(SC);

// ---- vyerna: vy(x, y, avstånd, målets x, målets y, z) ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = 0.2, blur = 0.006) => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30, blur];
const VY = {
  himmel: [v3(0, Y0 + 2.2, 3.4), v3(0, Y0 + 3.0, -3), 30, 0.001],
  hel: [v3(0.1, Y0 + 0.62, 3.0), v3(0.1, Y0 + 0.5, -0.6), 34, 0.002],
  ut: [v3(0.1, Y0 + 0.75, 3.35), v3(0.1, Y0 + 0.55, -0.6), 34, 0.002],
  agg: vy(DINO.x + 0.16, 0.17, 0.66, DINO.x + 0.16, 0.085, DINO.z),
  dino: vy(DINO.x + 0.1, 0.24, 1.0, DINO.x + 0.1, 0.16, DINO.z),
  glid: vy(0.35, 0.42, 2.0, 0.35, 0.28, 0.1, 0.003),
  bo: vy(BO.x - 0.14, 0.32, 1.3, BO.x - 0.14, 0.17, BO.z + 0.2, 0.003),
  bonara: vy(BO.x - 0.1, 0.36, 0.95, BO.x - 0.1, 0.155, BO.z),
  vatten: vy(0.05, 0.3, 1.05, 0.05, 0.14, DINO.z),
  bron: vy(BL.x, 0.36, 1.45, BL.x, 0.18, BL.z),
  rader: vy(BO.x - 0.14, 0.62, 1.15, BO.x - 0.14, 0.1, BO.z + 0.27, 0.0015),
  tag: vy(1.42, 0.34, 1.55, 1.42, 0.2, 0.6),
  saker: vy(0.72, 0.4, 1.75, 0.72, 0.2, 0.05),
  slut: vy(BO.x - 0.42, 0.24, 1.05, BO.x - 0.42, 0.15, BO.z + 0.32),
};
const plats = { agg: () => v3(DINO.x + 0.2, Y0 + 0.06, DINO.z + 0.03), bo: () => v3(BO.x, Y0 + 0.17, BO.z + 0.02), bro: () => v3(BL.x, Y0 + BRODACK * 0.6, BL.z + 0.02) };
let nr = 0;
window.rad = (s, t = 1.7 * nr++) => {   // t: tiden i dalen (prov av rörelsen i bakgrunden)
  DAL.lev(t); TITEL.G.visible = !!s.titel;
  BROK.m.visible = s.bro === 1; if (BROK.flik) BROK.flik.visible = s.bro === 1; BROKONTUR.visible = s.bro === 'kontur';
  RINGAR.forEach(r => r.visible = !!s.ringar);
  for (const m of Object.values(KORT)) m.visible = false;
  for (const [n, x, z, y = 0] of s.k || []) { const m = KORT[n]; if (!m) { console.error('kort saknas: ' + n); continue; } m.visible = true; m.position.set(x, Y0 + 0.004 + y, z); }
  const gl = s.glimt || [];
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(plats[gl[i]]()); const r = gl[i] === 'agg' ? 0.3 : 0.34; g.scale.set(r, r, 1); g.material.depthTest = gl[i] !== 'agg'; g.material.opacity = 0.4; } });
  const [pos, mal, fov, blur] = VY[s.vy]; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur }); DOF.komp.render();
  // kritan: den vanliga kritan ur verktyg/kritan-ritar.js, 125° när den ritar
  const KP = { agg: [DINO.x + 0.25, Y0 + 0.07, DINO.z + 0.03], bro: [BL.x + 0.2, Y0 + 0.14, BL.z + 0.02] }[s.kritan];
  let ov = '';
  if (KP) { const q = v3(...KP).project(cam); ov = kritaBild((q.x + 1) * 960, (1 - q.y) * 540, { s: KRITAN.SKALA_SCEN * 1.25, v: 125 }); }
  if (s.ring) ov = '<path fill="#1b1420" fill-rule="evenodd" d="M0 0H1920V1080H0Z M960 110 a400 400 0 1 0 0.1 0Z"/>';
  document.getElementById('ov').innerHTML = ov;
};
window.klar = true;
