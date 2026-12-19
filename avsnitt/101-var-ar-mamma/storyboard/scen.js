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
const FALT = new URLSearchParams(location.search).get('falt') || 'ormbunke';   // fältets riktning (prov 2026-12-19): ormbunke, gras, vippor, fraken
const ANG = await angen(scen, kort, { falt: FALT });
if (FALT === 'lager') {   // papperskornet som i referens 5: ett jämnt korn över hela bilden, inte per sak
  const c = document.createElement('canvas'); c.width = c.height = 384; const x = c.getContext('2d'), d = x.createImageData(384, 384);
  let q = 9; for (let i = 0; i < d.data.length; i += 4) { q = (q * 16807) % 2147483647; const v = 150 + (q % 106); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0); const k = document.createElement('div');
  k.style.cssText = `position:absolute;inset:0;pointer-events:none;background:url(${c.toDataURL()});mix-blend-mode:multiply;opacity:0.3`;
  document.getElementById('ram').appendChild(k); }
const TITEL = await titeln(scen, 'Var är mamma?', 0.5, '#4E9A4A', 3); TITEL.G.position.set(0, Y0 + 3.0, -3.0);

// ---- figurerna: [bild, höjd]. spegel: mamma och syskonen tittar åt vänster i bilden ----
const BILD = { dinon: [K_ + 'dinon-tuta/premium/cut/tuta-rosa-hel.png', 0.24], mamma: [K_ + 'mamma-tuta/cut/mamma-hel.png', 0.44], syskon: [R_ + 'dino-syskon/cut/syskon-hel.png', 0.13],
  tri: [K_ + 'triceratopsen/cut/triceratops-hel.png', 0.3], liten: [R_ + 'stenar-dino/cut/sten-liten.png', 0.045], stor: [R_ + 'stenar-dino/cut/sten-stor.png', 0.11] };
// dinon ur riggen (DA-1, dino-docka.js och framvyn dino-fram.js): en stillbild per pose, beskuren till figuren. Höjden följer posen
// (sittande blir lägre), framvyn lika hög som profilen. s.k: dino({ pose: 'sta' | 'vanster' | 'sitta' | 'fram' }), sta tittar åt höger.
const RIGG = '/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/';
const [DOCKA, FRAMVY] = await Promise.all([DinoDocka.ladda(RIGG), DinoFram.ladda(RIGG + 'framvy/')]);
const beskur = c => { const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3] > 8) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const u = duk(x1 - x0 + 1, y1 - y0 + 1); u.getContext('2d').drawImage(c, -x0, -y0); return u; };
const dinoBild = (pose, spegel) => { const c = duk(1400, 1200), x = c.getContext('2d'); x.translate(spegel ? 1372 : 28, 400); if (spegel) x.scale(-1, 1);
  pose === 'fram' ? FRAMVY.rita(x, 0.3, { ga: 0, markskugga: false }) : DOCKA.rita(x, { ...DinoDocka.pose(pose === 'vanster' ? 'sta' : pose, pose === 'sitta' ? 3 : 0.3) }, { markskugga: false });
  return beskur(c); };
const DINO = { sta: dinoBild('sta', true), vanster: dinoBild('sta', false), sitta: dinoBild('sitta', true), fram: dinoBild('fram', false) };
delete BILD.dinon;
const KORT = {};
for (const [n, c] of Object.entries(DINO)) { const h = 0.22 * (n === 'fram' ? 1 : c.height / DINO.sta.height), t = tex(c);
  KORT['dinon-' + n] = [0, 1].map(() => { const k = kort(t, h, 0, -20); k.m.visible = false; if (k.flik) k.flik.visible = false; return k; }); }
for (const [n, [f, h]] of Object.entries(BILD)) { const t = await lad(f); KORT[n] = [0, 1, 2].map(() => { const k = kort(t, h, 0, -20); k.m.visible = false; if (k.flik) k.flik.visible = false; return k; }); }
// trollsländan: kroppen och två vingar på ett kort
const TROLL = await (async () => { const [kr, vi] = await Promise.all(['trollslanda-kropp', 'trollslanda-vinge'].map(n => new THREE.ImageLoader().loadAsync(R_ + 'trollslanda/cut/' + n + '.png')));
  const c = duk(1200, 760), x = c.getContext('2d');
  for (const a of [-62, -32]) { x.save(); x.translate(470, 420); x.rotate(a * Math.PI / 180); x.globalAlpha = 0.92; x.drawImage(vi, -30, -176, 560, 240); x.restore(); }
  x.drawImage(kr, 0, 330); return kort(tex(c), 0.09, 0, -20, { flik: false }); })();
TROLL.m.visible = false;
// gräs framför figurerna (s.gras = [[x, z, h, nr]]): egna blad närmare kameran än figuren, så att den står i gräset utan att något går igenom den
const FRAM = ANG.BLAD ? Array.from({ length: 14 }, (_, i) => { const k = kort(ANG.BLAD[i % ANG.BLAD.length], 0.2, 0, -20, { flik: false }); k.m.visible = false; return k; }) : [];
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
// kartan (2026-12-19): ritad i kod på papper, i kritfärger. Ängen nere till vänster, två rader kullar, Vattenfallsberget uppe till höger.
// Vägen är prickar under en mask som kritan ritar med ritBana (verktyg/kritan-ritar.js), så att den växer fram där kritans spets är.
const VAGEN = 'M430 860 C560 840 640 790 720 760 S880 690 980 680 S1180 640 1270 590 S1380 500 1440 478';
const DINOP = [430, 870], MAMMAP = [1440, 448], SPARP = [600, 800];
// kritfyllning: en lätt vågig kant och ljusa kritstrimmor, inga hål (kritKorn är för linjer)
const kritfyll = (id, w = 34) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="${w}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" result="d"/>`
  + `<feTurbulence type="fractalNoise" baseFrequency="0.05 0.32" numOctaves="2" seed="${w + 7}" result="s"/><feColorMatrix in="s" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.94  2.4 0 0 0 -1.35" result="w"/><feComposite in="w" in2="d" operator="in" result="w2"/><feMerge><feMergeNode in="d"/><feMergeNode in="w2"/></feMerge></filter>`;
const tuva = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-38, 0.9], [0, 1.15], [34, 0.85]].map(([a, l]) => `<path d="M-6 0 C-12 ${-30 * l} -6 ${-58 * l} 4 ${-70 * l} C10 ${-54 * l} 12 ${-28 * l} 6 0Z" transform="rotate(${a})"/>`).join('')}</g>`;
const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-58" width="18" height="60" rx="8" fill="#B98552"/>${[-150, -115, -90, -65, -30].map(a => `<ellipse cx="0" cy="-28" rx="34" ry="11" fill="#5FAE58" transform="translate(0 -58) rotate(${a}) translate(30 28)"/>`).join('')}</g>`;
const KARTA_BAS = (() => { let k = '';
  k += `<defs>${kritfyll('kk')}${kritfyll('kf', 20)}<radialGradient id="papp" cx="50%" cy="45%" r="75%"><stop offset="0.6" stop-color="#FBF4E3"/><stop offset="1" stop-color="#EFE2C4"/></radialGradient>
    <clipPath id="dinoc"><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66"/></clipPath><mask id="vagm" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">{MASK}</mask></defs>`;
  k += '<rect width="1920" height="1080" fill="url(#papp)"/>';
  k += `<g filter="url(#kk)">`
    + `<circle cx="210" cy="170" r="62" fill="#F6D570"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${210 + 82 * Math.cos(a)} ${170 + 82 * Math.sin(a)} L${210 + 108 * Math.cos(a)} ${170 + 108 * Math.sin(a)}" stroke="#F2C24E" stroke-width="12" stroke-linecap="round"/>`; }).join('')
    + `<path d="M0 470 C300 380 520 430 760 400 S1250 330 1500 380 S1800 420 1920 390 L1920 640 L0 650Z" fill="#CFE4A6"/>`
    + `<path d="M0 600 C260 540 520 600 800 560 S1300 520 1600 560 S1850 590 1920 570 L1920 1080 L0 1080Z" fill="#B7DA96"/>`
    + `<path d="M1370 482 C1440 380 1500 210 1560 150 C1590 118 1630 118 1660 150 C1720 210 1780 380 1850 482Z" fill="#B49CDC"/><path d="M1660 150 C1720 210 1780 380 1850 482 L1700 482 C1680 360 1660 230 1630 140Z" fill="#9C84CE"/>`
    + `<path d="M1560 492 C1470 525 1505 565 1420 592 C1340 618 1385 655 1295 690" fill="none" stroke="#97D6E8" stroke-width="18" stroke-linecap="round"/>`
    + `<ellipse cx="1600" cy="482" rx="78" ry="20" fill="#97D6E8"/>`
    + `<path d="M40 1080 C30 880 170 720 430 705 C720 690 990 730 1190 830 C1330 900 1330 1050 1290 1080Z" fill="#7DBF4E"/>`
    + `</g>`;
  k += `<path d="M1606 190 C1612 280 1598 380 1604 472" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"/>`;
  k += `<g filter="url(#kf)" fill="#3F8E3E">${[[150, 940], [250, 830], [330, 1010], [560, 960], [700, 880], [820, 1010], [930, 900], [1080, 980], [1150, 880], [480, 760], [640, 1040], [240, 1040]].map(([x, y], i) => tuva(x, y, 0.9 + (i % 3) * 0.15)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[300, 520, 1], [880, 470, 0.85], [1190, 520, 0.9], [1860, 640, 1.1], [90, 640, 0.9]].map(([x, y, s]) => palm(x, y, s)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[1020, 150], [1260, 210]].map(([x, y]) => `<path d="M${x} ${y} c-40 0 -44 -46 -6 -48 c6 -30 56 -30 64 -2 c34 -4 40 46 4 50z" fill="#FFFFFF" stroke="#A9CFE6" stroke-width="7"/>`).join('')}</g>`;
  return k; })();
const karta = s => { const v = ritBana([VAGEN], s.karta.vag ?? 1, { attr: 'fill="none" stroke="#fff" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"', t: 0 });
  KARTA_SPETS = s.karta.mamma ? [MAMMAP[0] + 58, MAMMAP[1] - 32] : v.spets;
  return KARTA_BAS.replace('{MASK}', v.html)
    + `<path d="${VAGEN}" fill="none" stroke="#C0631F" stroke-width="15" stroke-linecap="round" stroke-dasharray="0.1 30" mask="url(#vagm)" filter="url(#kf)"/>`
    + `<circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="74" fill="#FFFFFF"/><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66" fill="#F8D2CC"/>`
    + `<image href="${K_}dinon-tuta/premium/cut/tuta-rosa-hel.png" x="${DINOP[0] - 70}" y="${DINOP[1] - 66}" width="140" height="190" preserveAspectRatio="xMidYMin slice" clip-path="url(#dinoc)"/>`
    + (s.karta.mamma ? `<g transform="translate(${MAMMAP[0]} ${MAMMAP[1]})"><path d="M-30 18 C-34 -30 0 -62 44 -60 C70 -58 74 -36 58 -30 C28 -40 4 -20 4 18Z" fill="#F29A3A" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></g>` : '')
    + (s.karta.spar ? `<image href="${R_}fotspar-dino/cut/fotspar-dino.png" x="${SPARP[0] - 60}" y="${SPARP[1] - 68}" width="120" height="135" ${s.karta.spar === 'stor' ? `transform="translate(${SPARP[0]} ${SPARP[1]}) scale(1.6) translate(${-SPARP[0]} ${-SPARP[1]})"` : ''}/>` : ''); };
let KARTA_SPETS = MAMMAP;   // kritans spets: vägens ände, eller kammärkets högra spets när mamma är ritad
const KRITPOS = { karta: () => KARTA_SPETS, sten: () => [S.x + 0.06, Y0 + 0.04, S.z + 0.03], spar: () => [SPARP[0] + 70, SPARP[1] - 60] };

let nr = 0;
window.rad = (s, t = 1.7 * nr++) => {
  ANG.lev(t); TITEL.G.visible = !!s.titel;
  for (const l of Object.values(KORT)) for (const k of l) { k.m.visible = false; if (k.flik) k.flik.visible = false; }
  TROLL.m.visible = false; for (const m of Object.values(KONTUR)) m.visible = false;
  FRAM.forEach((k, i) => { const g = (s.gras || [])[i]; k.m.visible = !!g; if (g) { const [x, z, h] = g; k.m.position.set(x, Y0, z); k.m.scale.set(h / 0.2, h / 0.2, 1); } });
  // s.k = [[namn, x, z, { y, spegel, vrid, sank }]]: sank sänker kortet (dinon sitter, hornen över ormbunkarna)
  const anv = {};
  for (let [n, x, z, o = {}] of s.k || []) {
    if (n === 'troll') { Object.assign(TROLL.m.position, { x, y: Y0 + (o.y ?? 0.22), z }); TROLL.m.scale.x = o.spegel ? -1 : 1; TROLL.m.visible = true; continue; }
    if (n.startsWith('kontur-')) { const m = KONTUR[n.slice(7)]; m.position.set(x, Y0 + 0.002, z + 0.004); m.visible = true; continue; }
    if (n === 'dinon') { n = 'dinon-' + (o.pose || 'sta'); o = { ...o, spegel: 0 }; }   // riggens dino: riktningen ligger i posen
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
