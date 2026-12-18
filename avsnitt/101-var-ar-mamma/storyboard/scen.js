// 101: stillbilderna till animatiken (grind 5). Ormbunksängen i ./angen.js, figurerna är platta urklipp (dinon ur tuta-vald, mamma, syskonen och
// triceratopsen ur sina cut/*-hel.png). window.rad(s) ställer allt i radens läge (s ur rader.mjs). Kartan är Sannas papper (karta-dino) som
// ett lager över bilden, med kritans prickade väg. Titeln i himlen (titeln() ur 081), kritringen sist. Kopia av 099:s scen.js.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, scenen, lad, kortmotor, ljuset, djupskarpa } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { angen, BERG } from './angen.js';
import { LAGE } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, Y0 = SIDA, K_ = '/assets/karaktarer/', R_ = '/assets/rekvisita/';
const { D, T, S } = LAGE;
const { kort } = kortmotor(scen, null, { kskugga: ['16,62,44', 0.42, 0.16], mjuk: true });
const ANG = await angen(scen, kort);
const TITEL = await titeln(scen, 'Var är mamma?', 0.5, '#4E9A4A', 3); TITEL.G.position.set(0, Y0 + 3.0, -3.0);

// ---- figurerna: [bild, höjd]. spegel: mamma och syskonen tittar åt vänster i bilden ----
const BILD = { dinon: [K_ + 'dinon-tuta/premium/cut/tuta-rosa-hel.png', 0.24], mamma: [K_ + 'mamma-tuta/cut/mamma-hel.png', 0.44], syskon: [R_ + 'dino-syskon/cut/syskon-hel.png', 0.13],
  tri: [K_ + 'triceratopsen/cut/triceratops-hel.png', 0.3], liten: [R_ + 'stenar-dino/cut/sten-liten.png', 0.045], stor: [R_ + 'stenar-dino/cut/sten-stor.png', 0.11] };
const KORT = {};
for (const [n, [f, h]] of Object.entries(BILD)) { const t = await lad(f); KORT[n] = [0, 1, 2].map(() => { const k = kort(t, h, 0, -20); k.m.visible = false; if (k.flik) k.flik.visible = false; return k; }); }
// trollsländan: kroppen och två vingar på ett kort
const TROLL = await (async () => { const [kr, vi] = await Promise.all(['trollslanda-kropp', 'trollslanda-vinge'].map(n => new THREE.ImageLoader().loadAsync(R_ + 'trollslanda/cut/' + n + '.png')));
  const c = duk(1200, 760), x = c.getContext('2d');
  for (const a of [-62, -32]) { x.save(); x.translate(470, 420); x.rotate(a * Math.PI / 180); x.globalAlpha = 0.92; x.drawImage(vi, -30, -176, 560, 240); x.restore(); }
  x.drawImage(kr, 0, 330); return kort(tex(c), 0.09, 0, -20, { flik: false }); })();
TROLL.m.visible = false;
// stenarnas konturer (kritan ritar dem)
const KONTUR = {};
for (const n of ['liten', 'stor']) { const j = await (await fetch(R_ + `stenar-dino/cut/sten-${n}-kontur.json`)).json(), i = KORT[n][0].m.geometry.parameters, im = await new THREE.ImageLoader().loadAsync(BILD[n][0]);
  const c = duk(im.width, im.height), x = c.getContext('2d'); x.strokeStyle = '#3a3330'; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(j.d));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(i.width * im.width / (im.width - 30), i.height * im.height / (im.height - 30)), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.geometry.translate(0, m.geometry.parameters.height / 2 - 0.004, 0); m.visible = false; scen.add(m); KONTUR[n] = m; }

// ---- glimt ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMTAR = Array.from({ length: 4 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); scen.add(s); return s; });

ljuset(scen, { himmel: ['#FFF9F0', '#A9CDB8', 2.0], sol: ['#FFEFD2', 2.5], moln: 0.22 });
const DOF = djupskarpa(SC);

// ---- vyerna: vy(x, y, avstånd, målets x, målets y, z) ----
const vy = (x, y, avst, mx = x, my = y - 0.2, z = 0.2, blur = 0.006) => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30, blur];
const VY = {
  himmel: [v3(0, Y0 + 2.2, 3.4), v3(0, Y0 + 3.0, -3), 30, 0.001],
  hel: [v3(0.15, Y0 + 0.55, 2.6), v3(0.3, Y0 + 0.35, -1.2), 34, 0.002],
  familj: vy(0.0, 0.3, 1.25, 0.0, 0.16, 0.45, 0.004),
  mamma: vy(-0.5, 0.36, 0.85, -0.5, 0.3, 0.42),
  dinofam: vy(0.45, 0.2, 0.75, 0.45, 0.13, 0.46),
  dino: vy(D.x, 0.2, 0.72, D.x, 0.13, D.z),
  nara: vy(D.x, 0.3, 0.45, D.x, 0.17, D.z),
  troll: vy(D.x + 0.06, 0.24, 0.75, D.x + 0.06, 0.18, D.z),
  borta: vy(0.9, 0.38, 1.1, 0.9, 0.3, -0.2, 0.003),
  runt: vy(D.x, 0.3, 0.95, D.x, 0.15, D.z, 0.004),
  utsikt: [v3(D.x - 0.05, Y0 + 0.5, D.z + 0.55), v3(BERG.x, Y0 + 0.55, BERG.z), 30, 0.001],
  ljud: vy(0.35, 0.26, 1.0, 0.45, 0.2, 0.15, 0.004),
  tri: vy((D.x + T.x) / 2, 0.24, 0.95, (D.x + T.x) / 2, 0.16, T.z),
  trinara: vy(T.x - 0.06, 0.24, 0.42, T.x - 0.06, 0.2, T.z),
  sten: vy((D.x + S.x) / 2, 0.34, 0.75, (D.x + S.x) / 2, 0.1, S.z),
  stenupp: vy(S.x, 0.42, 0.85, S.x, 0.3, S.z, 0.003),
  stig: [v3(S.x + 0.05, Y0 + 1.0, S.z + 0.35), v3(0.8, Y0, -1.2), 36, 0.001],
  bort: vy(0.6, 0.3, 1.2, 0.6, 0.18, 0.1, 0.003),
  kant: vy(1.05, 0.24, 0.9, 1.05, 0.16, 0.4),
  slut: vy(1.15, 0.22, 0.6, 1.15, 0.16, 0.5),
};
const POS = { dinon: () => v3(D.x, Y0 + 0.2, D.z), sten: () => v3(S.x, Y0 + 0.06, S.z + 0.02), horn: () => v3(T.x - 0.06, Y0 + 0.26, T.z + 0.02), spar: () => v3(0.55, Y0 + 0.01, -0.75), berg: () => v3(BERG.x, Y0 + 0.9, BERG.z) };
// kartan: Sannas papper (1376 × 768) som hela bilden; ängen, kullarna och berget i dess px gånger 1920/1376
const KS = 1920 / 1376, ANGP = [360, 795], BERGP = [1596, 200];
const vag = (n = 1) => { const p = [[ANGP[0] + 120, ANGP[1] - 120], [830, 640], [1180, 520], [1420, 360], [BERGP[0] - 20, BERGP[1] + 120]];
  const k = new THREE.CatmullRomCurve3(p.map(([x, y]) => v3(x, y, 0))), d = k.getPoints(90).slice(0, Math.round(90 * n) + 1);
  return `<path d="M${d.map(q => `${q.x.toFixed(0)} ${q.y.toFixed(0)}`).join(' L')}" fill="none" stroke="#C0631F" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 30"/>`; };
const karta = s => `<image href="${R_}karta-dino/original/karta-original.jpg" width="1920" height="1080" preserveAspectRatio="none"/>` + vag(s.karta.vag ?? 1)
  + `<circle cx="${ANGP[0]}" cy="${ANGP[1]}" r="34" fill="#F5C5C1" stroke="#fff" stroke-width="8"/>`
  + (s.karta.mamma ? `<path d="M${BERGP[0] - 30} ${BERGP[1] + 150} q-6 -70 50 -78 q40 -4 44 30 q-24 -20 -50 0 q-14 18 -6 48z" fill="#F29A3A" stroke="#fff" stroke-width="7"/>` : '')
  + (s.karta.spar ? `<image href="${R_}fotspar-dino/cut/fotspar-dino.png" x="${ANGP[0] + 70}" y="${ANGP[1] - 260}" width="120" height="135" ${s.karta.spar === 'stor' ? `transform="translate(${ANGP[0] + 130} ${ANGP[1] - 190}) scale(2.2) translate(${-(ANGP[0] + 130)} ${-(ANGP[1] - 190)})"` : ''}/>` : '');
const KRITPOS = { karta: () => [BERGP[0] - 120, BERGP[1] + 230], sten: () => [S.x + 0.06, Y0 + 0.04, S.z + 0.03], spar: () => [ANGP[0] + 200, ANGP[1] - 200] };

let nr = 0;
window.rad = (s, t = 1.7 * nr++) => {
  ANG.lev(t); TITEL.G.visible = !!s.titel;
  for (const l of Object.values(KORT)) for (const k of l) { k.m.visible = false; if (k.flik) k.flik.visible = false; }
  TROLL.m.visible = false; for (const m of Object.values(KONTUR)) m.visible = false;
  // s.k = [[namn, x, z, { y, spegel, vrid, sank }]]: sank sänker kortet (dinon sitter, hornen över ormbunkarna)
  const anv = {};
  for (const [n, x, z, o = {}] of s.k || []) {
    if (n === 'troll') { Object.assign(TROLL.m.position, { x, y: Y0 + (o.y ?? 0.22), z }); TROLL.m.scale.x = o.spegel ? -1 : 1; TROLL.m.visible = true; continue; }
    if (n.startsWith('kontur-')) { const m = KONTUR[n.slice(7)]; m.position.set(x, Y0 + 0.002, z + 0.004); m.visible = true; continue; }
    const k = KORT[n][anv[n] = (anv[n] ?? -1) + 1]; k.m.visible = true; k.m.position.set(x, Y0 + 0.002 + (o.y ?? 0) - (o.sank ?? 0), z);
    k.m.scale.set(o.spegel ? -1 : 1, 1, 1); k.m.rotation.z = (o.vrid ?? 0) * Math.PI / 180;
    if (k.flik) { k.flik.visible = !o.y && !o.sank; k.flik.position.set(x, Y0 + 0.0009, z + 0.004); }
  }
  const gl = s.glimt || [];
  GLIMTAR.forEach((g, i) => { g.visible = i < gl.length; if (g.visible) { g.position.copy(POS[gl[i]]()); const r = gl[i] === 'berg' ? 0.8 : 0.26; g.scale.set(r, r, 1); g.material.opacity = 0.45; } });
  const [pos, mal, fov, blur] = VY[s.vy]; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal);
  scen.updateMatrixWorld(true); DOF.fokus({ mal, blur }); DOF.komp.render();
  let ov = '';
  if (s.karta) ov = karta(s);
  if (s.raknare) ov += `<g font-family="Fredoka" font-weight="700" font-size="150" text-anchor="middle"><circle cx="190" cy="180" r="110" fill="#FFFDF6" opacity="0.92"/><text x="190" y="232" fill="#E2558C">${s.raknare}</text></g>`;
  // kritan: den vanliga kritan ur verktyg/kritan-ritar.js, 125° när den ritar, 140° när den väntar
  if (s.kritan) { const p = KRITPOS[s.kritan === 'vanta' ? 'sten' : s.kritan]?.(); let xy;
    if (s.kritan === 'vanta') xy = [1600, 300];
    else if (p.length === 2) xy = p; else { const q = v3(...p).project(cam); xy = [(q.x + 1) * 960, (1 - q.y) * 540]; }
    ov += kritaBild(xy[0], xy[1], { s: KRITAN.SKALA_SCEN * 1.25, v: s.kritan === 'vanta' ? 140 : 125 }); }
  if (s.ring) ov = '<path fill="#1b1420" fill-rule="evenodd" d="M0 0H1920V1080H0Z M960 110 a400 400 0 1 0 0.1 0Z"/>';
  document.getElementById('ov').innerHTML = ov;
};
window.klar = true;
