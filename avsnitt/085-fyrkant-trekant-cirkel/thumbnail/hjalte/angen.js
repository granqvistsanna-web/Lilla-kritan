// 085 Fyrkant, trekant, cirkel: Kritans musik (format/kritans-musik.md), sorten "saken växer". Ängen är 084:s, kameran rör sig.
// Kritan ritar en blå fyrkant, en röd trekant och en gul cirkel. De blir vägg, tak och sol. Grisen bygger, och i huset bor musen.
// s = sångens tid, t = filmens tid = s + FORE. Allt ligger på orden och slagen i storyboard/takt.mjs.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, kritan, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG, KOR, SKUTT } from '../../storyboard/takt.mjs';   // den nya tagningen 2026-12-15
import { djur } from '/avsnitt/078-raven-och-paraplyet-i-boken/storyboard/djur.js';   // musen på fyra ben (?kulle)

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE, PI = Math.PI;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(PI * (slag(s) / n + f)), vikt = x => Math.sin(PI / 2 * Math.cos(PI * x));
const damp = (u, f, d) => u < 0 ? 0 : Math.sin(2 * PI * f * u) * Math.exp(-d * u), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2, inom = (s, a, b) => s >= a && s < b;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };
const byt = (m, map) => { m.material.map = m.material.emissiveMap = m.customDepthMaterial.map = map; };

// ---- lekrummet: som ett dockskåp, en vägg med vit papperskant och himlen ovanför. Bara golv, list och matta ----
const LEK3 = !/[?&](lek2?|gammal)\b/.test(location.search), // ljusgul (dämpad) vägg och vitt golv är standard (Sanna 2026-12-15: "Ljusgul vägg", "a bit more muted"); ?gammal ger förra lekrummet
      LEK2 = LEK3 || /[?&]lek2\b/.test(location.search), LEK = !/[?&]gammal\b/.test(location.search) && (LEK2 || /[?&]lek\b/.test(location.search));   // ?lek2: orange vägg och vitt golv (Sanna 2026-12-15: "or maybe white floor and orange wall")
   // ?lek: nya lekrummet i starka färger (Sanna 2026-12-15: "lets try new playroom with more bold colors"): turkos vägg, orange golv, lila matta med gul kant
function lekrummet() {
  const platta = (w, h, f, x, y, z, n) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex(krit(Math.min(4096, Math.round(w * 450)), Math.round(h * 450), f, n)) })); m.position.set(x, y, z); scen.add(m); return m; };
  const q = krit(2700, 1840, LEK2 ? ['#F6F1E8', '#FFFDF7', '#ECE4D6'] : LEK ? ['#E98A2E', '#F29B45', '#DC7B22'] : ['#E9BF85', '#F2CF9B', '#DDAF72'], 0.6), x = q.getContext('2d'); x.strokeStyle = LEK2 ? 'rgba(160,140,110,.22)' : LEK ? 'rgba(140,62,10,.35)' : 'rgba(150,98,46,.28)'; x.lineWidth = 4;
  for (let i = 1; i < 12; i++) { const y = i * 1840 / 12; x.beginPath(); x.moveTo(0, y); x.lineTo(2700, y); x.stroke(); for (let k = 0; k < 3; k++) { const u = (k * 900 + (i * 397) % 900); x.beginPath(); x.moveTo(u, y); x.lineTo(u, y + 1840 / 12); x.stroke(); } }
  const g = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshLambertMaterial({ map: tex(q) })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.84); scen.add(g);
  platta(6, 0.022, ['#FFFDF6', '#FFFDF6', '#F6F0E2'], 0, SIDA + VAGGH + 0.011, VAGGZ, 0.2);
  const v = platta(6, VAGGH, LEK3 ? ['#F3E2AE', '#F7EAC0', '#EBD79C'] : LEK2 ? ['#F7931E', '#FBA43A', '#EE8410'] : LEK ? ['#0FA99A', '#1DBBAB', '#0A9688'] : ['#6CCFB4', '#82DBC2', '#5AC2A5'], 0, SIDA + VAGGH / 2, VAGGZ, 0.6), vc = v.material.map.image, vx = vc.getContext('2d'); vx.fillStyle = LEK ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.13)'; for (let u = 0; u < vc.width; u += LEK ? 260 : 180) vx.fillRect(u, 0, LEK ? 130 : 90, vc.height);   // svag randig tapet
  platta(6, 0.07, ['#FFFDF6', '#FFFDF6', '#F3ECDC'], 0, SIDA + 0.035, VAGGZ + 0.006, 0.3);
  const N = 1400, c = duk(N, N), k = c.getContext('2d'), ring = (f, R) => { const b = typeof f === 'string' ? f : k.createPattern(krit(N, N, f, 0.7), 'repeat'); k.fillStyle = b; k.beginPath(); k.arc(N / 2, N / 2, R, 0, 7); k.fill(); };
  ring('#FFFDF6', 699); if (LEK) { ring(['#FFC928', '#FFD54F', '#F2BA12'], 684); ring(['#7B4FD6', '#8A62E0', '#6C41C8'], 600); } else { ring(['#A88BE6', '#B89EF0', '#9877DA'], 684); ring(['#C9B5F5', '#D6C6FA', '#BBA3EE'], 560); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15), new THREE.MeshLambertMaterial({ map: tex(c), transparent: true })); m.rotation.x = -PI / 2; m.position.set(0, SIDA + 0.0008, 0.1); m.visible = !LEK; scen.add(m); }   // ?lek och ?lek2: ingen matta (Sanna 2026-12-15: "no purple more simple")// ?lek3: ljusgul vägg och vitt golv (Sanna 2026-12-15: "try white floor and light yellow wall")
// ---- ängen (?ang): marken, kullarna, himlen (084). Ingen sol: den kommer ur cirkeln ----
const KULLE = /[?&]kulle\b/.test(location.search);   // ?kulle: ute, en enda kulle, inga träd, blommor eller moln (Sanna 2026-12-15: "try outside but just 1 hill and no tress or assets")
const BRED = 9, RUM = !KULLE && !/[?&]ang\b/.test(location.search), VAGGZ = -0.86, VAGGH = 1.4, HIM = 0.25;   // lekrummet är standard (Sanna 2026-12-14: "lets try a more simple scene like playroom"), ?ang ger ängen
if (RUM) lekrummet(); else { const t = tex(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040'])); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / 3.2; const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); scen.add(g); }
for (const [farg, z, hojd, rutaB, a, b, dx, en] of RUM ? [] : KULLE ? [[['#79BE5C', '#8ECC72', '#68AE4C'], -1.1, 0.5, BRED, 0, 0, 0, true]] : [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 0.95, 3.4, 0.17, 0.05, 0.3], [['#79BE5C', '#8ECC72', '#68AE4C'], -1.4, 0.72, 2.6, -0.12, 0.06, 0], [['#58AD3C', '#6FC052', '#479A2E'], -1.02, 0.42, 2.1, 0.07, -0.04, 0.6]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = en ? i => (0.03 + 0.3 * (1 - Math.sin(PI * i / W) ** 1.4)) * px : i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5)), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true });
const markskugga = (w, d) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; scen.add(f); return f; };
const [T1, T2, T3, MOLN1, MOLN2] = await Promise.all(['trad-var-1', 'trad-var-2', 'trad-var-3', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
const BLOM = await Promise.all(['hog-rod', 'lag-gul', 'hog-bla', 'lag-lila', 'hog-rosa', 'lag-blandad', 'flack-vit', 'flack-rosa'].map(n => lad(`${RQ}blomgrupper/cut/${n}.png`))), TUVA = await Promise.all(['bred', 'klover', 'hog'].map(n => lad(`${RQ}grastuvor/cut/tuva-${n}.png`)));
const HX = LEK ? 0.32 : 0.42, HZ = -0.1, GX = LEK ? -0.3 : -0.42, GZ = 0.1, MX = 0.03, HOJD = LEK ? 0.52 : 0.42;   // ?lek: större gris (Sanna 2026-12-15: "bigger pig smaller house")
   // husets mitt, grisens och musens platser
const LANDET = RUM || KULLE ? [] : [[T2, 0.8, -1.62, -0.74], [T1, 0.6, -0.9, -0.86], [T3, 0.7, 2.0, -0.8], [T2, 0.74, 2.75, -0.86], [T1, 0.66, -2.5, -0.8], [T3, 0.72, 3.0, -0.8]];
if (!RUM && !KULLE) LANDET.push([BLOM[1], 0.13, 1.0, -0.5], [BLOM[4], 0.13, -1.25, -0.5]);   // två blomgrupper räcker (Sanna 2026-12-14: "less assets and flowers")
const VAXER = new Set([...BLOM, ...TUVA]), SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), vajar: VAXER.has(m) ? 0.035 : 0.012 })); for (const k of SAKER) k.m.castShadow = false;
const MOLNEN = (KULLE ? [] : [[MOLN1, 0.24, -1.2, RUM ? 1.75 : 1.12], [MOLN2, 0.17, 0.0, RUM ? 1.62 : 1.5], [MOLN1, 0.22, 2.75, 1.0], [MOLN1, 0.3, -1.45, 2.8], [MOLN2, 0.2, 1.5, 1.95]]).map(([m, h, x, y], i) => ({ o: del(m, h * m.image.width / m.image.height, h, x, y, -2.28 - 0.004 * i), x }));

// ---- formerna: rena papperskort i kod. Fyrkanten är en kvadrat, trekanten liksidig, cirkeln rund. Samma kort blir vägg, tak och sol ----
const KRAM = '#FFFDF6', FARG = { fyrkant: ['#2F7FD6', '#4A94E2', '#226BBC'], trekant: ['#EE4B3B', '#F76A58', '#D93A2C'], cirkel: ['#FFC928', '#FFD84F', '#F7B80F'] };
const HORN = 34, VITT = 13;   // hörnens radie och den vita kanten, px
function bana(x, sort, W, H, e) {   // e: hur långt innanför bildens kant
  x.beginPath(); if (sort === 'cirkel') { x.arc(W / 2, H / 2, W / 2 - e, 0, 7); return; }
  if (sort === 'fyrkant') x.rect(e, e, W - 2 * e, H - 2 * e); else { const r = H / 3, k = (r - e) / r, cy = H - r; for (const [a, b] of [[0, H], [W / 2, 0], [W, H]]) x.lineTo(W / 2 + (a - W / 2) * k, cy + (b - cy) * k); } x.closePath(); }
function formBild(sort, W, H = W) { const c = duk(W, H), x = c.getContext('2d'), rita = (q, r, f) => { bana(q, sort, W, H, HORN); q.lineJoin = 'round'; q.lineWidth = 2 * r; q.strokeStyle = q.fillStyle = f; q.fill(); q.stroke(); };
  rita(x, HORN - 1, KRAM); const m = duk(W, H), q = m.getContext('2d'); rita(q, HORN - VITT, '#000'); q.globalCompositeOperation = 'source-in'; q.drawImage(krit(W, H, FARG[sort], 0.75), 0, 0); x.drawImage(m, 0, 0); return c; }
const MATT = { fyrkant: [800, 800], trekant: [900, 779], cirkel: [700, 700] }, BILD = Object.fromEntries(Object.entries(MATT).map(([n, [W, H]]) => [n, formBild(n, W, H)])), KARTA = Object.fromEntries(Object.entries(BILD).map(([n, c]) => [n, tex(c)]));
const formen = (sort, b, G = scen) => { const [W, H] = MATT[sort], m = del(KARTA[sort], b, b * H / W, 0, 0, 0, G); m.name = sort; m.b = b; m.h = b * H / W; return m; };
// strecken kritan ritar, i bildens px. En sida per "rita rakt" och "rita snett", ett halvt varv per "runt igen"
const D0 = HORN - VITT / 2, TP = (() => { const [W, H] = MATT.trekant, r = H / 3, k = (r - D0) / r, cy = H - r; return [[0, H], [W / 2, 0], [W, H]].map(([a, b]) => `${W / 2 + (a - W / 2) * k} ${cy + (b - cy) * k}`); })(), [FA, FB] = [D0, 800 - D0], CR = 350 - D0;
const DRAG = { fyrkant: [`M${FA} ${FA}L${FB} ${FA}`, `M${FB} ${FA}L${FB} ${FB}`, `M${FB} ${FB}L${FA} ${FB}`, `M${FA} ${FB}L${FA} ${FA}`], trekant: [`M${TP[0]}L${TP[1]}`, `M${TP[1]}L${TP[2]}`, `M${TP[2]}L${TP[0]}`],
  cirkel: [`M350 ${350 - CR}A${CR} ${CR} 0 0 0 350 ${350 + CR}`, `M350 ${350 + CR}A${CR} ${CR} 0 0 0 350 ${350 - CR}`] };

// ---- huset: väggen är fyrkanten, taket trekanten. Dörren ritar kritan i de fyra slagen efter refräng 2 ----
const HS = LEK ? 0.6 : KULLE ? 0.75 : 1, VB0 = 0.52 * HS, TB = 0.6 * HS, VAGG = formen('fyrkant', VB0), TAK = formen('trekant', TB), DW = 0.3 * HS, DH = 0.42 * HS,   // ?kulle: mindre hus (Sanna 2026-12-15: "maybe a smaller house")
  VY0 = SIDA + VB0 / 2, TY0 = SIDA + VB0 + TAK.h / 2 - 0.004;
VAGG.name = 'väggen'; TAK.name = 'taket';
const dorrform = (x, W, H, e) => { x.beginPath(); x.moveTo(e, H + 40); x.lineTo(e, 170); x.bezierCurveTo(e, 60, 90, e, W / 2, e); x.bezierCurveTo(W - 90, e, W - e, 60, W - e, 170); x.lineTo(W - e, H + 40); x.closePath(); };
const DP = [440, 620], DORRBILD = (() => { const [W, H] = DP, c = duk(W, H), x = c.getContext('2d'); x.fillStyle = KRAM; dorrform(x, W, H, 2); x.fill(); x.save(); dorrform(x, W, H, 15); x.clip(); x.drawImage(krit(W, H, ['#C98242', '#DB9858', '#B36E33'], 0.8), 0, 0);
  x.strokeStyle = 'rgba(120,66,26,.5)'; x.lineWidth = 6; x.lineCap = 'round'; for (const u of [W / 3, 2 * W / 3]) { x.beginPath(); x.moveTo(u, 40); x.lineTo(u + 3, H - 20); x.stroke(); } x.restore();
  x.fillStyle = KRAM; x.beginPath(); x.arc(84, 350, 29, 0, 7); x.fill(); x.fillStyle = '#FFE08A'; x.beginPath(); x.arc(84, 350, 20, 0, 7); x.fill(); return c; })();
const DORRG = new THREE.Group(), DORR = del(tex(DORRBILD), DW, DH, -DW / 2, DH / 2, 0, DORRG); DORR.name = 'dörren'; DORRG.position.set(HX + DW / 2, SIDA + 0.002, HZ + 0.008); scen.add(DORRG);   // gångjärnen till höger, öppnas utåt
const HALKARTA = (() => { const c = duk(800, 800), x = c.getContext('2d'), k = 800 / VB0; x.drawImage(BILD.fyrkant, 0, 0); x.globalCompositeOperation = 'destination-out'; x.translate(400 - DW * k / 2, 800 - DH * k); x.scale(DW * k / DP[0], DH * k / DP[1]); dorrform(x, ...DP, 16); x.fill(); return tex(c); })();
const INNE = del(tex(krit(400, 400, ['#174E8C', '#1E5C9E', '#123F74'], 0.5))   // mörkare blå inne i huset (Sanna 2026-12-15: "when door open its darker blue inside")
 , DW + 0.12, DH + 0.06, HX, SIDA + (DH + 0.06) / 2, HZ - 0.05), HSK = markskugga(0.64, 0.1); HSK.position.set(HX, SIDA + 0.0012, HZ + 0.015);

// ---- cirkeln som blir sol: strålarna är ett eget kort bakom, ansiktet målas på cirkeln ----
const CB = 0.38, CIRK = formen('cirkel', CB), SOLP = RUM ? v3(0.78, 0.86, VAGGZ + 0.03) : v3(1.62, 1.24, -2.2), SOLS = RUM ? 1 : 1.45;
const STRALAR = (() => { const N = 1200, c = duk(N, N), x = c.getContext('2d'), m = duk(N, N), q = m.getContext('2d'), alla = (y, e) => { y.save(); y.translate(N / 2, N / 2); for (let i = 0; i < 12; i++) { y.rotate(PI / 6); y.beginPath(); y.moveTo(-38, -385); y.lineTo(0, -(i % 2 ? 520 : 555)); y.lineTo(38, -385); y.closePath(); y.lineJoin = 'round'; y.lineWidth = 34 + 2 * e; y.stroke(); y.fill(); } y.restore(); };
  x.strokeStyle = x.fillStyle = KRAM; alla(x, 14); alla(q, 0); q.globalCompositeOperation = 'source-in'; q.drawImage(krit(N, N, ['#FFB81F', '#FFC940', '#F5A60C'], 0.7), 0, 0); x.drawImage(m, 0, 0); return del(tex(c), CB * N / 700, CB * N / 700, 0, 0, 0); })();
const solbild = blunda => { const c = duk(700, 700), x = c.getContext('2d'); x.drawImage(BILD.cirkel, 0, 0); x.lineCap = 'round'; x.fillStyle = 'rgba(240,110,80,.5)'; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(350 + d * 165, 395, 48, 32, 0, 0, 7); x.fill(); }
  for (const d of [-1, 1]) { const u = 350 + d * 100; x.fillStyle = x.strokeStyle = '#3A2414'; if (blunda) { x.lineWidth = 18; x.beginPath(); x.arc(u, 335, 34, 1.12 * PI, 1.88 * PI); x.stroke(); continue; } x.beginPath(); x.ellipse(u, 315, 29, 37, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(u + 9, 301, 11, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2414'; x.lineWidth = 18; x.beginPath(); x.arc(350, 375, 80, 0.17 * PI, 0.83 * PI); x.stroke(); return tex(c); };
const SOLGLAD = solbild(false), SOLBLINK = solbild(true), CSK = markskugga(0.3, 0.08);

// ---- refrängen: det som är byggt skuttar på sitt ord (former), det som saknas poppar upp löst runt grisen ----
const RF = [];   // nya tagningen: varje refräng handlar om sin egen form, så inga lösa former RF.forEach(({ m }) => { m.name = 'refrängens ' + m.name; });
function refrform(s) { RF.forEach(({ m, i, x, y, rader }) => { let e = 0, h = 0; for (const r of rader) if (inom(s, r[i] - 0.1, r[0] + 2.9)) { e = studs((s - r[i] + 0.06) / 0.38) * (1 - mjuk((s - r[0] - 2.45) / 0.3)); h = skutt1(s, r[i], 0.5); }
  m.visible = e > 0.02; m.scale.setScalar(Math.max(0.01, e)); m.position.set(x, y + 0.035 * h + 0.006 * gunga(s, 1), GZ + 0.05); }); }

// ---- formernas väg: ritas i luften, landar, bärs, rullar och flyger. Kritan ritar på korten (kritan-ritar.js) ----
// i det nya lekrummet står grisen och huset närmare varandra, och trekanten (TZ) bärs framför grisen
const KR = kritan(cam), TLUFT = SIDA + (LEK ? 0.56 : 0.46), TPA = SIDA + (LEK ? 0.45 : 0.2), CX0 = LEK ? -0.95 : -0.98, TZ = GZ + 0.03;
const FYLL = { fyrkant: [15.82, 16.5], trekant: [40.9, 41.5], dorr: [34.6, 35.1], cirkel: [65.78, 66.45] };   // titta här, det går så lätt, i musiken efter fyrkantens refräng, måla gult
const skutt1 = (s, a, d = 0.55) => Math.sin(PI * k01((s - a + 0.04) / d));   // ett skutt på ordet
function former(s) {
  const hopp = i => Math.max(0, ...SKUTT[['fyrkant', 'trekant', 'cirkel'][i]].map(a => skutt1(s, a)));   // det som är byggt skuttar på sitt ord
  { const f = k01((s - 16.9) / (ORD.titta1[1] - 16.9)), land = 0.06 * Math.max(0, damp(s - ORD.titta1[1], 1.8, 6)) + 0.05 * Math.max(0, damp(s - ORD.tak, 1.8, 6)); VAGG.visible = s >= FYLL.fyrkant[1]; byt(VAGG, s >= FYLL.dorr[1] ? HALKARTA : KARTA.fyrkant);
    const h = 0.04 * hopp(0); VAGG.position.set(HX, VY0 + 0.12 * (1 - f * f) + h - land * VB0 / 2, HZ); VAGG.scale.set(1 + 0.5 * land, 1 - land, 1);
    HSK.visible = s > 16.9; HSK.scale.setScalar(0.6 + 0.4 * f - 3 * h); INNE.visible = s >= FYLL.dorr[1]; INNE.position.y = SIDA + (DH + 0.06) / 2 + h; DORRG.visible = s >= FYLL.dorr[1]; DORRG.position.y = SIDA + 0.002 + h;
    const knack = ORD.knacka.reduce((a, q) => a + damp(s - q - 0.1, 5, 8), 0); DORRG.rotation.y = 1.1 * bump(ORD.huset - 0.2, 90.4, s, 0.5) + 0.02 * knack + 2.75 * studs((s - ORD.mus + 0.1) / 0.5) * (s < 94 ? 1 : 0) + (s >= 94 ? 2.75 : 0);
    const u = k01((s - 44.3) / (ORD.tak - 44.3)), e = mjuk(u), ly = 0.035 * studs((s - ORD.lyft[0]) / 0.35) + 0.07 * studs((s - ORD.lyft[1]) / 0.35), ned = mjuk((s - 41.45) / 0.35), y0 = lerp(TLUFT, TPA, ned) + ly + TB * 779 / 1800;
    TAK.visible = s >= FYLL.trekant[1]; TAK.position.set(lerp(GX, HX, mjuk((u - 0.15) / 0.65)), u < 1 ? (u < 0.75 ? lerp(y0, TY0 + 0.09, mjuk(u / 0.75)) : lerp(TY0 + 0.09, TY0, ((u - 0.75) / 0.25) ** 2)) : TY0 + 0.07 * hopp(1) + h * 1.2 - land * VB0, lerp(TZ, HZ + 0.004, e)); TAK.rotation.z = s < 44.3 ? 0.025 * gunga(s) * ned : 0; }
  { const u = k01((s - ORD.rulla[0]) / (ORD.rulla[1] - ORD.rulla[0])), v = k01((s - 82.6) / (84.4 - 82.6)), ux = lerp(u, mjuk(u), 0.6), x = lerp(CX0, 0.72, ux), hop = 0.06 * skutt1(s, ORD.titta3, 0.5) + 0.05 * (v > 0 ? 0 : hopp(2)), sol = s >= ORD.sol, uppe = v >= 1;
    CIRK.visible = s >= FYLL.cirkel[1]; const y = lerp(SIDA + CB / 2 + 0.06, SIDA + CB / 2 + 0.004, mjuk((s - 66.6) / 0.35)) + hop; CIRK.position.set(lerp(x, SOLP.x, mjuk(v)), lerp(y, SOLP.y, mjuk(v)), lerp(lerp(GZ, -0.055, mjuk(u * 4)), SOLP.z, mjuk((v - 0.25) / 0.75)));
    const sk = 0.12 * hopp(2) + 0.05 * Math.sin(PI * k01((s - ORD.sol) / 0.5)); CIRK.scale.setScalar(lerp(1, SOLS, mjuk(v)) * (1 + sk)); const rull = -(x - CX0) / (CB / 2); CIRK.rotation.z = u > 0 && u < 1 ? rull % (2 * PI) : 0.04 * gunga(s); if (uppe) CIRK.position.y += 0.09 * hopp(2); CIRK.position.x += -0.08; CIRK.position.y += 0.04;
    const blink = inom(s, ORD.solSlut, ORD.solSlut + 0.7) || (uppe && hopp(2) > 0.3) || (s + 1) % 4.3 < 0.14; byt(CIRK, sol ? (blink ? SOLBLINK : SOLGLAD) : KARTA.cirkel);
    const st = studs((s - ORD.sol - 0.1) / 0.45) * (1 - 0.6 * mjuk(u * 3) * (1 - mjuk(v))); STRALAR.visible = st > 0.01; STRALAR.position.copy(CIRK.position); STRALAR.position.z -= 0.01; STRALAR.scale.setScalar(Math.max(0.01, st) * SOLS * (1 + sk + 0.02 * Math.abs(Math.cos(PI * slag(s))))); STRALAR.rotation.z = 0.12 * gunga(s, 4);   // strålarna drar sig in medan den rullar
    CSK.visible = inom(s, 66.5, 82.9); CSK.position.set(x, SIDA + 0.0016, CIRK.position.z + 0.004); } }
// ytorna som kritan ritar på: osynliga kort där formen ska komma
const yta = (sort, b, x, y, z) => { const m = formen(sort, b); m.position.set(x, y, z); m.visible = false; return m; }, hela = (W, H) => ({ ox: 0, oy: 0, w: W, h: H, W, H });
const RY = { fyrkant: yta('fyrkant', VB0, HX, VY0 + 0.12, HZ), trekant: yta('trekant', TB, GX, TLUFT + TB * 779 / 1800, TZ), cirkel: yta('cirkel', CB, CX0, SIDA + CB / 2 + 0.06, GZ) }; const DY = del(DORR.material.map, DW, DH, HX, SIDA + 0.002 + DH / 2, HZ + 0.008); DY.visible = false;
const ritar = (namn, T, o) => KR.teckning(namn, BILD[namn].toDataURL(), DRAG[namn], hela(...MATT[namn]), RY[namn], T, FYLL[namn], o.vanta, { gnista: 0, ...o });
const FLYG = [[0.9, 2.5 + HIM], [0.74, 2.05 + HIM], [0.62, 1.6], [0.4, 1.12], [0.2, 0.66], [0.16, 0.48], [0.2, 0.47]].map(([x, y]) => v3(x, y, 0)), KURVA = new THREE.CatmullRomCurve3(FLYG), flyger = s => { const p = KURVA.getPoint(mjuk((s - 2.6) / 6)); p.y += 0.012 * Math.sin(1.7 * s); return KR.skarm(p); };   // kritan flyger förbi titeln och leder kameran ner (Sanna: en sak leder blicken)
ritar('fyrkant', { in: [9.75, 10.25], rit: [10.32, 14.4], vanta: [14.45, 16.45], ut: [16.6, 17.3] }, { vanta: [420, -330], fran: () => flyger(9.75) });
ritar('trekant', { in: [35.5, 36.5], rit: [36.6, 40.6], vanta: [40.7, 41.5], ut: [41.6, 42.3] }, { vanta: [460, -120] });
KR.teckning('dorr', DORRBILD.toDataURL(), ['M28 606L28 180C28 70 100 28 220 28C340 28 412 70 412 180L412 606Z', 'M64 350A20 20 0 1 0 104 350A20 20 0 1 0 64 350'], hela(...DP), DY, { in: [31.8, 32.4], rit: [32.46, 34.5], vanta: [34.55, 35.1], ut: [35.15, 35.16] }, FYLL.dorr, [150, -150], { gnista: 0 });
ritar('cirkel', { in: [59.2, 60.05], rit: [60.12, 63.2], vanta: [63.3, 66.45], ut: [66.6, 67.3] }, { vanta: [300, -260], fran: () => KR.RIT[2].slutpunkt ?? [1500, 300] });
// fyllningen växer i formens egen form (Sanna 2026-12-14): en fyrkant i fyrkanten, en trekant i trekanten. Cirkeln fylls redan runt av den delade koden
const FYLLFORM = { fyrkant: [400, 400, 'M0 0H800V800H0Z'], trekant: [450, 779 * 2 / 3, 'M0 779L450 0L900 779Z'], dorr: [DP[0] / 2, DP[1] / 2, `M0 ${DP[1]}V170C0 60 90 0 220 0C350 0 440 60 440 170V${DP[1]}Z`] };
const ritaKritan = s => KR.rita(s).replace(/(<clipPath id="fy(fyrkant|trekant|dorr)">)<circle[^>]*>/g, (_, a, n) => { const [cx, cy, d] = FYLLFORM[n], k = mjuk((s - FYLL[n][0]) / (FYLL[n][1] - FYLL[n][0])).toFixed(4); return `${a}<path d="${d}" transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})"/>`; });

// ---- titeln i himlen: ett ord per rad och slag, en färg, mitt i bild ----
const TITLAR = await Promise.all([['Fyrkant,', 2.17], ['trekant,', 2.0], ['cirkel', 1.83]].map(async ([o, y]) => { const T = await titeln(scen, o, 0.115, '#EE4B3B', 12); T.G.position.set(0, y + HIM, 0); return T; }));
function ritaTitel(s) { TITLAR.forEach((T, j) => { T.G.visible = s < 7.5; if (T.G.visible) for (const { o, i } of T.lista) { const e = studs((s - SLAG[j] + 0.1 - 0.05 * i) / 0.4); o.visible = e > 0.01; o.position.y = 0.007 * Math.sin(PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.03 * Math.sin(PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }); }

// ---- mellanspelet: formerna dansar på turkos botten i 8 slag, fyra slag efter *mus* så att musens hej hinner synas ----
const PAUS = SLAG.indexOf(96.57), BYTE = SLAG[PAUS] + 1, DGY = 5, DANSG = new THREE.Group(); DANSG.position.y = DGY; scen.add(DANSG);
const BOTTEN = [['#B98A5E', '#C79A6E', '#A97A50'], ['#6FBF73', '#82CC85', '#5DAE62']]   // brun i mellanspelet, grön i slutrefrängen (Sanna 2026-12-15: "change pink and purple bg to brown and green")
 .map(f => { const b = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), new THREE.MeshBasicMaterial({ map: tex(krit(2400, 1440, f, 0.6)) })); b.position.set(0, 0.4, -0.6); DANSG.add(b); return b; });
const DF = [['fyrkant', 0.36, -0.46], ['trekant', 0.43, 0], ['cirkel', 0.38, 0.46]].map(([n, b, x], i) => { const m = formen(n, b, DANSG); m.geometry.translate(0, m.h / 2, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.06), new THREE.MeshBasicMaterial({ map: KSKUGGA.map, color: '#5A2A5E', transparent: true, depthWrite: false })); DANSG.add(f); return { m, f, x, i }; });
// I sista refrängens första rad kommer formerna en i taget på sitt ord, på lila botten (Sanna 2026-12-14: "have a shaped on one colored bg scene too")
function dansForm(s) { const x = slag(s), R3 = s > 105, W = ORD.slut1, n = R3 ? 4 : x - PAUS; BOTTEN.forEach((b, i) => { b.visible = i === +R3; }); for (const { m, f, x: x0, i } of DF) { const fas = n < 4 ? i / 3 : 0, u = (n - fas + 30) % 1, h = Math.sin(PI * u) ** 1.2 * (n < 4 ? 0.07 : 0.1), land = Math.max(0, Math.cos(2 * PI * u)) ** 4, S = vikt(x - fas);
  m.position.set(x0 + 0.02 * S, 0.1 + h, 0.01 * i); m.rotation.z = -0.1 * S; m.scale.set(1 + 0.02 * land, 1 - 0.03 * land, 1); f.position.set(x0 + 0.02 * S, 0.1, -0.02); f.scale.setScalar(1 - 3 * h);
  if (R3) { const e = Math.max(0.01, studs((s - W[i] + 0.06) / 0.38)), hopp = Math.max(skutt1(s, W[i], 0.5), i === 2 ? skutt1(s, W[3], 0.5) : 0); m.position.set(x0, 0.1 + 0.08 * hopp, 0.01 * i); m.rotation.z = -0.04 * S; m.scale.setScalar(e); f.position.x = x0; f.scale.setScalar(e * (1 - 2 * 0.08 * hopp)); } } }

// ---- grisen och musen: två v2-riggar, var sitt kort. Grisen sist, så att skärpan följer grisen ----
VB.h = 1500; const figuren = async (mapp, topp, hojd, blink, namn) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink, kontakt: false }); F.m.name = namn; return { L, G, F, m: F.m, sk: markskugga(0.64 * hojd, 0.21 * hojd), hojd }; };
const MUS4 = KULLE || LEK ? await djur(scen, 'mus', 0.2, KSKUGGA) : null;   // ?kulle: den mindre musen på fyra ben (Sanna 2026-12-15: "the smaller mouse on all fours")
const MUS = await figuren('musen-mille', 103, 0.95 * HOJD, 31, 'musen'), GRIS = await figuren('grisen-greta', 112, HOJD, 37, 'grisen');
const HOPP = [ORD.dar1, ORD.dar2, ORD.stor].map(a => [a + 0.05, a + 0.7]), SIST = [150.23, 150.88], DANSER = [[SLAG[PAUS + 8], 105.5], [ORD.utklang, 150.0]];
const STAMP = [], GANG = [[82.7, 83.2], [83.2, 83.7], [83.7, 84.2]], DORRX = LEK ? HX - 0.38 : 0.045;   // grisen står bredvid dörren, inte framför den
const dans = s => { const k = Math.max(...DANSER.map(([a, b]) => bump(a, b, s, 0.4))), x = slag(s); return { k, S: vikt(x), E: vikt(x - 0.34), ner: (1 + Math.cos(2 * PI * x)) / 2 }; };
// refrängens koreografi, samma för båda: fyrkant = armarna rakt ut, trekant = upp som ett tak, cirkel rund = en liten ring med kroppen, hoppa = ett skutt
function koreografi(s) { const K = { ut: 0, upp: 0, ring: 0, rx: 0, ry: 0, hopp: 0, sats: 0 };
  for (const [a, typ] of KOR) { if (typ === 'ut') K.ut = Math.max(K.ut, bump(a - 0.12, a + 0.72, s, 0.18)); else if (typ === 'upp') K.upp = Math.max(K.upp, bump(a - 0.12, a + 0.72, s, 0.18)); else { const b = k01((s - a) / 0.85), k = bump(a - 0.05, a + 0.9, s, 0.18); if (k > K.ring) { K.ring = k; K.rx = Math.sin(2 * PI * b) * k; K.ry = (1 - Math.cos(2 * PI * b)) / 2 * k; } } }
  for (const [a, b] of [...HOPP, SIST]) { K.hopp = Math.max(K.hopp, Math.sin(PI * k01((s - a) / (b - a)))); K.sats = Math.max(K.sats, bump(a - 0.26, a + 0.04, s, 0.13), bump(b - 0.03, b + 0.25, s, 0.11)); K.upp = Math.max(K.upp, bump(a - 0.05, b + 0.3, s, 0.2)); } return K; }
const HANG = 14, UT = 86, UPP = 122;
function kroppen(L, s, o) {   // det figurerna delar: takten, koreografin, dansen. o: { f, rikt, armar, … } scenens eget
  const K = o.med ? koreografi(s) : { ut: 0, upp: 0, ring: 0, rx: 0, ry: 0, hopp: 0, sats: 0 }, D = o.med ? dans(s) : { k: 0, S: 0, E: 0, ner: 0 }, g = gunga(s), lugn = (1 - D.k) * (1 - K.ring) * (o.still ? 0.3 : 1);
  let f = { ...o.f, armar: [0, 0], luta: 0 }, p = { ...L.POSE0, fram: [0, 0] }; [f, p] = L.vila(f, p, s + o.fas); p.fram = [0, 0];
  p.armar = [0, 1].map(i => lerp(lerp(HANG, UT, K.ut), UPP, K.upp)); p.luta = 1.6 * g * lugn + 5 * K.rx; p.boj = 2.2 * gunga(s, 2, -0.08) * lugn + 6 * K.rx; p.strack = 0.03 * K.upp + 0.04 * K.hopp - 0.07 * K.sats - 0.05 * K.ry; p.bred = 0.04 * K.sats + 0.03 * K.ry; p.svans = 8 * gunga(s, 1);
  p.armY = -90 * K.upp;   // armarna högre upp på kroppen när de sträcks (Sanna 2026-12-14: "raise pig arms")
  if (K.hopp) { p.ben = [14 * K.hopp, 14 * K.hopp]; p.benS = [0.06 * K.hopp, 0.06 * K.hopp]; }
  if (D.k > 0) { const upp = mjuk(0.5 - 2.5 * Math.sin(PI * (slag(s) - PAUS) / 4)), w = 9 * D.E; p.armar = p.armar.map((a, i) => lerp(a, lerp(i === (D.E > 0 ? 0 : 1) ? 96 : HANG, UPP - 6 + w * (i ? -1 : 1), upp), D.k)); p.luta += 4 * D.S * D.k; p.boj += 3 * D.S * D.k; p.strack += (0.02 - 0.034 * D.ner) * D.k; p.benY = [-28 * Math.max(0, D.S) * D.k, -28 * Math.max(0, -D.S) * D.k]; p.rikt = 0.14 * D.E * D.k; }
  return { f, p, K, D, dx: 0.03 * K.rx + 0.018 * D.S * D.k, dy: 0.1 * K.hopp + 0.012 * (1 - D.ner) * D.k }; }
const vinkar = (p, s, lista, i = 0, amp = 16) => { for (const [a, b] of lista) if (inom(s, a, b)) { const k = bump(a, b, s, 0.3); p.armar[i] = lerp(p.armar[i], 108 + amp * Math.sin(2 * PI * 1.35 * (s - a)), k); p.luta += 2 * k * (i ? -1 : 1); } };
const stall = (X, x, y, z, hopp = 0) => { X.m.position.set(x, SIDA + 0.004 + y, z); X.sk.visible = X.m.visible && y < 0.2 && !X.inne; X.sk.position.set(x, SIDA + 0.0016, z + 0.004); X.sk.scale.setScalar(1 - 4 * y); };

const GVINK = [[7.9, 9.7], [ORD.hejDaGris, 134.0], [ORD.vinka[0] - 0.1, 140.4], [150.9, SANG]], GLADA = [[23.9, 25.9], [49.6, 51.8], [ORD.gris - 0.8, ORD.gris + 0.6], [121.4, 127.2]];
function grisen(s) { const { L, G, F, m } = GRIS, gar = GANG.map(([a, b]) => k01((s - a) / (b - a))), steg = gar.reduce((a, u) => a + mjuk(u), 0) / 3, lyft = gar.reduce((a, u) => a + Math.sin(PI * u), 0);
  const bar = bump(41.5, 44.4, s, 0.25), knack = Math.max(0, ...ORD.knacka.map(q => bump(q - 0.12, q + 0.12, s, 0.1))), knackar = bump(84.7, 87.7, s, 0.3), lyss = bump(87.8, 90.3, s, 0.35), stolt = bump(18.2, 20.8, s, 0.3), st = [0, 0], duns = 0, hurra = Math.max(bump(ORD.tak, ORD.tak + 0.8, s, 0.2), bump(ORD.sol - 0.05, ORD.sol + 1.0, s, 0.25));
  const refr = KOR.some(([a]) => inom(s, a - 0.2, a + 0.9)), R = k => L.blanda('glad', k, 1), oj = inom(s, ORD.huset, 90.2) || inom(s, ORD.mus, ORD.mus + 1.0), skratt = hurra > 0.5 || HOPP.some(([a, b]) => inom(s, a, b + 0.9)) || inom(s, ...SIST) || dans(s).k > 0.5 && Math.floor(slag(s) / 4) % 2 === 1 || [...GLADA].some(([a, b]) => inom(s, a, b));
  const f0 = 1 ? R('jatteglad') : oj ? R('forvanad') : skratt ? R('skrattar') : stolt > 0.5 ? R('jatteglad') : lyss > 0.5 || inom(s, 10.2, 15.8) || inom(s, 32.2, 41.3) || inom(s, 59.8, 65.7) ? L.blanda('glad', 'nyfiken', 0.8) : R('glad');
  const o = kroppen(L, s, { f: f0, fas: 0, med: true, still: s > 18.5 && s < 20.6 || bar > 0.5 }), { p } = o; let { f } = o;
  // blicken: kritan och formen i verserna, oss i refrängen
  const titt = s < 7.8 ? [8, -12] : inom(s, 10, 18.2) ? [13, s < 16.6 ? -5 : 0] : inom(s, 31.8, 35.3) ? [13, 0] : inom(s, 36.4, 41.5) ? [3, -13] : bar > 0.3 ? [0, -12] : inom(s, 44.3, 46.4) ? [12, -11] : inom(s, 59.6, 71.8) ? [-13, -2] : inom(s, ORD.rulla[0], ORD.rulla[1] + 0.3) ? [13, 2] : inom(s, 80.1, 82.6) ? [13, 3] : inom(s, 82.6, 84.6) ? [12, -13] : inom(s, 84.6, 92.4) ? [13, 1] : [0, 0]; f.titt = titt;
  p.rikt += 0.4 * (bump(10, 18.2, s, 0.4) + bump(44.3, 46.4, s, 0.3) + bump(31.8, 35.3, s, 0.3) - bump(59.6, 71.6, s, 0.4) + bump(ORD.rulla[0], 84.6, s, 0.3)); p.upp = 0.7 * bump(36.4, 41.3, s, 0.4) + 0.6 * bump(82.6, 84.6, s, 0.3) + 0.4 * stolt;
  { const k = bump(ORD.ingaHorn[0], ORD.ingaHorn[1] - 0.1, s, 0.25); p.armar[1] = lerp(p.armar[1], 88 + 8 * Math.sin(2 * PI * 1.5 * (s - ORD.ingaHorn[0])), k); }   // klappar den runda kanten: *inte några hörn finns där*
  if (bar) { p.armar = p.armar.map(a => lerp(a, 138, bar)); p.armY = -175 * bar; p.klapp = 25 * bar; p.strack += bar * (-0.05 + 0.03 * studs((s - ORD.lyft[0]) / 0.3) + 0.06 * studs((s - ORD.lyft[1]) / 0.3)); }
  if (hurra) p.armar = p.armar.map(a => lerp(a, UPP, hurra)); p.benY = [0, 1].map(i => (p.benY?.[i] || 0) - 46 * st[i]); p.luta += 4 * (st[1] - st[0]); p.strack -= 0.05 * duns;
  if (knackar || lyss) { const k = Math.max(knackar, lyss); p.rikt = lerp(p.rikt, 0.7, k); p.bada = 0; p.armar = [lerp(p.armar[0], HANG, k), lerp(p.armar[1], lerp(88 + 10 * knack, HANG, lyss), k)]; p.luta += (2 + 2 * knack) * knackar + 3 * lyss; p.boj += 5 * lyss; p.oron = [-4 * lyss, 12 * lyss]; }
  vinkar(p, s, GVINK);
  const x = s > BYTE ? 0.71 : lerp(GX, DORRX, steg) - (LEK ? 0 : 0.185) * bump(59.6, 71.6, s, 0.4), z = s > BYTE ? GZ : lerp(GZ, -0.02, steg); m.visible = !DANSG.visible; stall(GRIS, x + o.dx, o.dy + 0.07 * lyft, z); p.strack += 0.03 * lyft; L.rita(G, renaOgon(F.BL, f, s, false), p); }

const MVINK = [];   // musen på fyra ben vinkar inte, den skuttar
function musen(s) { const { L, G, F, m } = MUS; m.visible = s > ORD.huset - 0.3 && !DANSG.visible; if (!m.visible) { MUS.sk.visible = false; MUS4?.satt(null); return; }
  const ut = studs((s - ORD.mus) / 0.45), tittar = bump(ORD.huset, 90.4, s, 0.35), R = k => L.blanda('glad', k, 1), skratt = HOPP.some(([a, b]) => inom(s, a, b + 0.9)) || inom(s, ...SIST) || dans(s).k > 0.5 && Math.floor(slag(s) / 4) % 2 === 0;
  const o = kroppen(L, s, { f: s < 90.4 ? L.blanda('glad', 'nyfiken', 1) : skratt ? R('skrattar') : s < 94 ? R('kawaii') : R('glad'), fas: 1.7, med: s > BYTE }), { f, p } = o; if (s < 90.4) { f.titt = [-12, 0]; p.luta = -5 * tittar; }
  vinkar(p, s, MVINK, s < BYTE ? 0 : 1, 30); p.armar = p.armar.map(a => HANG + (a - HANG) * 0.6); MUS.inne = s < ORD.mus + 0.1;   // musens rigg saknar UT: lyfts armen över ca 80° göms den bakom kroppen
  if (s < BYTE) stall(MUS, HX - 0.05 * tittar + 0.1 * ut, 0.04 * Math.sin(PI * k01((s - ORD.mus) / 0.45)) + 0.05 * skutt1(s, ORD.musSlut, 0.45), lerp(HZ - 0.025, 0.06, ut)); else stall(MUS, 0.46 + o.dx, o.dy * 0.6 + 0.05 * skutt1(s, ORD.musSlut, 0.45), GZ - 0.02); L.rita(G, renaOgon(F.BL, f, s, true), p);
  if (MUS4) { const g = gunga(s, 1); MUS4.satt([m.position.x, m.position.z, m.position.y - SIDA - 0.004], { hoger: false, oga: skratt ? 'glad' : 'oppen', mun: skratt ? 'glad' : 'le', ben: [0.25 * Math.max(0, g), 0.25 * Math.max(0, -g)], svans: 14 * gunga(s, 2), oron: [6 * g, -6 * g], nos: 4 * Math.sin(PI * slag(s)) }); m.visible = false; MUS.sk.visible = false; } }

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // samma ljus som 083 och 084
async function bildruta(t) { const s = t - FORE;
  SAKER.forEach((k, i) => { k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13); }); MOLNEN.forEach(({ o, x }) => { o.position.x = x - 0.003 * s; });
  DANSG.visible = cam.position.y > 4; ritaTitel(s); former(s); refrform(s); if (DANSG.visible) dansForm(s); grisen(s); musen(s); scen.updateMatrixWorld(true);
  for (const [a, b] of [[GRIS, MUS], [MUS, GRIS]]) if (a.m.visible) { a.G.style.display = ''; b.G.style.display = 'none'; await a.F.textur(t); }   // en figur i taget ritas till sitt kort
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render(); let h = ritaKritan(s); if (inom(s, 2.6, 9.75)) { const [x, y] = flyger(s); h += kritaBild(x, y, { s: KRITAN.SKALA_SCEN * 1.25, v: KRITAN.VINKEL_RITAR }); } $('ov').innerHTML = h; }

// ---- kameran: glid är normalläget, kritringen till och från de dansande formerna ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.03), y + (o.dy ?? 0.1), d), v3(x, y, 0), 30];
const VY = { himmel: V(0, 2.0 + HIM, 1.75, { dx: 0, dy: -0.05 }), start: V(-0.22, 0.33, 1.35), rita1: V(0.0, 0.36, 1.5), stampa: V(0.05, 0.33, 1.4), vagg: V(0.0, 0.33, 1.45), refr: V(0.0, 0.36, 1.55), refrN: V(0.0, 0.33, 1.35), rita2: V(-0.15, 0.48, 1.6), lyfta: V(-0.12, 0.5, 1.7), topp: V(0.0, 0.42, 1.6), refr2: V(0.0, 0.4, 1.6), dorren: V(0.1, 0.36, 1.45),
  rita3: V(-0.66, 0.32, 1.35), rulla: V(0.1, 0.38, 1.8), sol: V(0.3, 0.5, 1.8), knack: V(0.12, 0.31, 1.25), glipa: V(0.2, 0.28, 1.1), hus: V(0.15, 0.42, 1.6), mus: V(0.2, 0.3, 1.25), former: V(0, DGY + 0.29, 1.62, { dx: 0, dy: 0 }), hel: V(0.22, 0.48, 1.8), par: V(-0.12, 0.33, 1.4), tva: V(-0.1, 0.32, 1.3), grisN: V(GX + 0.05, 0.31, 1.1), avsked: V(-0.12, 0.32, 1.3), mini: V(0.28, 0.4, 1.9) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /glipa|mus|grisN|knack/.test(n) ? 0.003 : 0.0015 });
const KAMERA = [[0, 'himmel'], [4.4, 'start', 3.3], [9.7, 'rita1', 1.1], [16.6, 'vagg', 1.3], [20.4, 'refr', 0.9], [25.6, 'refrN', 1.0], [28.6, 'hel', 1.3], [31.8, 'dorren', 1.0], [35.4, 'rita2', 1.1], [41.5, 'lyfta', 0.9], [44.2, 'topp', 1.5], [46.6, 'refr2', 0.9],
  [57.6, 'rita3', 1.6], [71.6, 'rulla', 1.2], [82.4, 'sol', 1.2], [84.5, 'knack', 1.0], [88.8, 'glipa', 0.9], [90.2, 'knack', 0.8], [91.9, 'mus', 0.8], [93.2, 'hus', 1.2],
  [SLAG[PAUS], 'former', 'iris'], [SLAG[PAUS + 8], 'hel', 'iris'], [103.9, 'par', 1.2], [105.5, 'former', 'iris'], [108.7, 'hel', 'iris'], [116.3, 'par', 1.0], [121.3, 'hel', 1.2], [132.2, 'tva', 1.0], [134.7, 'avsked', 1.2], [140.6, 'hel', 1.3], [145.6, 'avsked', 1.2], [150.4, 'grisN', 1.0]];
KAM.vy(0, 'mini'); for (const [t, n, d] of []) if (typeof d === 'number') KAM.glid(t + FORE, d, n); else { KAM.vy(t + FORE, n); if (d === 'iris') KAM.VYER.at(-1).in = 'iris'; }
KAM.irisVid(150.8 + FORE, v3(GX, SIDA + 0.22, GZ), 440, { iris: [0, 1.0, 1.5, 2.5], len: true });
const PLAN = KAM.plan(DURATION);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/085-fyrkant-trekant-cirkel/sang.m4a', vol: 2.35 },
  // svaga effekter under sången, på samma tider som rörelserna
  ...KR.RIT.map(({ T }, i) => ({ t: T.rit[0] + FORE, fil: `assets/ljud/effekter/krita-ritar/krita-ritar-${i + 1}.m4a`, vol: 0.3, langd: T.rit[1] - T.rit[0], loop: true, fade: 0.3 })),
  ...[['duns/duns-1', ORD.titta1[1], 0.22], ...[...KOR.map(([a]) => a)].map((a, i) => [`pop/pop-${1 + i % 2}`, a, 0.14]), ...[...HOPP, SIST].map(([a], i) => [`hopp-mjuk/hopp-mjuk-${1 + i % 4}`, a, 0.22]),
    ['duns/duns-2', ORD.tak, 0.3], ['klapp/klapp-1', ORD.ingaHorn[0] + 0.2, 0.16], ['rull/rull-1', ORD.rulla[0], 0.18], ['studs/studs-1', 82.6, 0.2], ['tindra/tindra-1', ORD.sol, 0.22], ...ORD.knacka.map((a, i) => [`knack/knack-${1 + i % 3}`, a + 0.1, 0.35]), ['mus-nyfiken/mus-nyfiken-1', ORD.huset + 0.2, 0.16], ['hopp-mjuk/hopp-mjuk-4', ORD.mus, 0.2], ['mus-fniss-kort/mus-fniss-kort-1', ORD.mus + 1.0, 0.2]]
    .map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
