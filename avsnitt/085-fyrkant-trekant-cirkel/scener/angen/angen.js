// 085 Fyrkant, trekant, cirkel: Kritans musik (format/kritans-musik.md), sorten "saken växer". Ängen är 084:s, kameran rör sig.
// Kritan ritar en blå fyrkant, en röd trekant och en gul cirkel. De blir vägg, tak och sol. Grisen bygger, och i huset bor musen.
// s = sångens tid, t = filmens tid = s + FORE. Allt ligger på orden och slagen i storyboard/takt.mjs.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, lage, kritan, starta, VB, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG, KOR, SKUTT, narmast } from '../../storyboard/takt.mjs';   // den nya tagningen 2026-12-15
import { djur } from '/avsnitt/078-raven-och-paraplyet-i-boken/storyboard/djur.js';   // musen på fyra ben (?kulle)

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE, PI = Math.PI;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(PI * (slag(s) / n + f)), vikt = x => Math.sin(PI / 2 * Math.cos(PI * x));
const damp = (u, f, d) => u < 0 ? 0 : Math.sin(2 * PI * f * u) * Math.exp(-d * u), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2, inom = (s, a, b) => s >= a && s < b;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const del = (map, w, h, x, y, z, G = scen) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1, side: THREE.DoubleSide }); m.customDepthMaterial = djup(map); m.castShadow = m.receiveShadow = false; m.position.set(x, y, z); G.add(m); return m; };
const V2 = (x, y) => new THREE.Vector2(x, y);
const byt = (m, map) => { const M = m.material[0] ?? m.material; M.map = M.emissiveMap = map; if (m.customDepthMaterial) m.customDepthMaterial.map = map; };   // kloss: framsidans bild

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
const BRED = 9, RUM = /[?&]rum\b/.test(location.search), SAND = !RUM && !KULLE && !/[?&]ang\b/.test(location.search), VAGGZ = -0.86, VAGGH = 1.4, HIM = 0.25;
   // ute i sanden under blå himmel är standard (Sanna 2026-12-15: "maybe bg should be outside blue sky and sanded ground?"), ?rum ger lekrummet, ?ang ängen
// Sanden är en stor sandlåda (Sanna 2026-12-15: "can we make it look like pig is in a big sandbox"): träkanter bakom och på sidorna, gräs och gröna kullar utanför. Framkanten är utanför bild.
const LADA = { x0: -1.55, x1: 1.5, z: -0.62 };
// Sanden är en enda bild över hela marken (x −4,5…4,5, z −1,15…2,25), med en grusväg (Sanna 2026-12-15: "add a dirt road in ground for some variation and no flowers"):
// vägen går som ett band under det som händer (grisen, cirkeln, husets dörr) och svänger bort i djupet åt båda hållen.
function sanden() { const W = 4096, H = Math.round(W * 3.4 / BRED), c = krit(W, H, ['#F1C680', '#F9DBA2', '#E2B168'], 0.6), x = c.getContext('2d'), k = W / BRED; x.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const y = 30 + (i % 30) * 51 + 16 * Math.sin(i * 2.3), u = (i * 733) % (W / 3) + Math.floor(i / 30) * W / 3 - 100, l = 180 + (i * 197) % 260;   // mjuka vågor i sanden, ljusa och mörka om vartannat
    x.strokeStyle = i % 2 ? 'rgba(255,243,212,.55)' : 'rgba(190,128,58,.2)'; x.lineWidth = 9 + (i % 3) * 4; x.beginPath(); x.moveTo(u, y); x.bezierCurveTo(u + l / 3, y - 15, u + 2 * l / 3, y + 15, u + l, y); x.stroke(); }
  const P = new THREE.SplineCurve([[-4.6, -0.75], [-2.6, -0.55], [-1.6, -0.1], [-1.0, 0.12], [0.0, 0.14], [0.8, 0.12], [1.5, 0.35], [2.3, 1.0], [3.2, 2.4]].map(([a, b]) => V2((a + 4.5) * k, (b + 1.15) * k))).getSpacedPoints(300),
    nor = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = b.clone().sub(a).normalize(); return V2(-d.y, d.x); },
    sida = (e, d) => P.map((p, i) => p.clone().addScaledVector(nor(i), e * (0.2 * k + d * (6 * Math.sin(i * 0.9) + 4 * Math.sin(i * 2.7 + 1)))));   // ojämn kant
  const m = duk(W, H), q = m.getContext('2d'), linje = (e, b, f) => { q.strokeStyle = f; q.lineWidth = b; q.lineCap = 'butt'; q.setLineDash([0.011 * k, 0.009 * k]); q.beginPath(); sida(e, 0).forEach(p => q.lineTo(p.x, p.y)); q.stroke(); q.setLineDash([]); };
  q.filter = 'blur(5px)'; q.fillStyle = '#000'; q.beginPath(); [...sida(1, 1), ...sida(-1, 1).reverse()].forEach(p => q.lineTo(p.x, p.y)); q.fill(); q.filter = 'none';   // mjuk kant, ingen vit kant: vägen ligger platt
  q.globalCompositeOperation = 'source-atop'; q.drawImage(krit(W, H, ['#DBA868', '#E6B87C', '#CC9656'], 0.8), 0, 0); q.lineCap = 'round';
  for (const e of [-0.45, 0.45]) linje(e, 0.04 * k, 'rgba(158,100,48,.38)');   // lastbilens hjulspår, med däckmönster
  for (let i = 0; i < 70; i++) { const p = P[(i * 37) % P.length], n = nor((i * 37) % P.length), r = 3 + (i % 3) * 2; q.fillStyle = i % 2 ? 'rgba(150,98,52,.55)' : 'rgba(246,222,182,.7)'; q.beginPath(); q.arc(p.x + n.x * ((i * 53) % 150 - 75), p.y + n.y * ((i * 53) % 150 - 75), r, 0, 7); q.fill(); }   // små stenar
  x.drawImage(m, 0, 0);
  const [a, o, v] = [(LADA.x0 + 4.5) * k, (LADA.x1 + 4.5) * k, (LADA.z + 1.15) * k];   // mjuk skugga i sanden innanför kanten, sedan gräset utanför
  x.save(); x.beginPath(); x.rect(a, v, o - a, H); x.clip(); x.filter = 'blur(14px)'; x.strokeStyle = 'rgba(120,70,24,.5)'; x.lineWidth = 0.09 * k; x.beginPath(); x.moveTo(a, H + 50); x.lineTo(a, v); x.lineTo(o, v); x.lineTo(o, H + 50); x.stroke(); x.restore();
  x.beginPath(); x.rect(0, 0, W, H); x.rect(a, v, o - a, H); x.clip('evenodd'); x.drawImage(krit(W, H, ['#86CB58', '#A0DA74', '#6FBA44'], 0.7), 0, 0); return c; }
if (RUM) lekrummet(); else { const t = tex(SAND ? sanden() : krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040'])); if (!SAND) { t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / 3.2; } const g = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 3.4), new THREE.MeshLambertMaterial({ map: t })); g.rotation.x = -PI / 2; g.position.set(0, SIDA, 0.55); g.receiveShadow = SAND; scen.add(g); }   // klossarnas skuggor faller på sanden
for (const [farg, z, hojd, rutaB, a, b, dx, en] of RUM ? [] : SAND ? [[['#A8DB92', '#B9E5A5', '#98CF80'], -1.75, 0.74, 3.4, 0.17, 0.05, 0.3], [['#8CCF6C', '#A0DB83', '#7BC15B'], -1.12, 0.6, 2.6, -0.1, 0.05, 0.1]] : KULLE ? [[['#79BE5C', '#8ECC72', '#68AE4C'], -1.1, 0.5, BRED, 0, 0, 0, true]] : [[['#93CB7E', '#A6D892', '#80BC6B'], -1.75, 0.95, 3.4, 0.17, 0.05, 0.3], [['#79BE5C', '#8ECC72', '#68AE4C'], -1.4, 0.72, 2.6, -0.12, 0.06, 0], [['#58AD3C', '#6FC052', '#479A2E'], -1.02, 0.42, 2.1, 0.07, -0.04, 0.6]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = en ? i => (0.03 + 0.3 * (1 - Math.sin(PI * i / W) ** 1.4)) * px : i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const t = tex(q); t.wrapS = THREE.MirroredRepeatWrapping; t.repeat.x = BRED / rutaB; t.offset.x = dx; const m = new THREE.Mesh(new THREE.PlaneGeometry(BRED, hojd), urklipp(t)); m.position.set(0, SIDA + hojd / 2 - 0.02, z); scen.add(m); }
{ const c = krit(2048, 878, ['#2FA3EC', '#4BB5F4', '#1E90DE'], 0.5); if (SAND) { const x = c.getContext('2d'), g = x.createLinearGradient(0, 878 * (5.4 - 2.3) / 6, 0, 878 * (5.4 - 0.3) / 6); g.addColorStop(0, 'rgba(190,232,255,0)'); g.addColorStop(1, 'rgba(190,232,255,.62)'); x.fillStyle = g; x.fillRect(0, 0, 2048, 878); }   // ljusare ner mot sanden, djup blå högst upp
  const h = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshLambertMaterial({ map: tex(c), emissive: '#2FA3EC', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: [SAND ? '104,62,22' : '38,58,30', 0.34, 0.2], mjuk: true });
const markskugga = (w, d) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; scen.add(f); return f; };
const [T1, T2, T3, MOLN1, MOLN2] = await Promise.all(['trad-var-1', 'trad-var-2', 'trad-var-3', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
const BLOM = await Promise.all(['hog-rod', 'lag-gul', 'hog-bla', 'lag-lila', 'hog-rosa', 'lag-blandad', 'flack-vit', 'flack-rosa'].map(n => lad(`${RQ}blomgrupper/cut/${n}.png`))), TUVA = await Promise.all(['bred', 'klover', 'hog'].map(n => lad(`${RQ}grastuvor/cut/tuva-${n}.png`)));
const HX = LEK ? 0.32 : 0.42, HZ = -0.13, GX = LEK ? -0.3 : -0.42, GZ = 0.15, MX = 0.03, HOJD = LEK ? 0.52 : 0.42;   // ?lek: större gris (Sanna 2026-12-15: "bigger pig smaller house")
   // husets mitt, grisens och musens platser
const LANDET = RUM || KULLE || SAND ? [] : [[T2, 0.8, -1.62, -0.74], [T1, 0.6, -0.9, -0.86], [T3, 0.7, 2.0, -0.8], [T2, 0.74, 2.75, -0.86], [T1, 0.66, -2.5, -0.8], [T3, 0.72, 3.0, -0.8]];
if (!RUM && !KULLE && !SAND) LANDET.push([BLOM[1], 0.13, 1.0, -0.5], [BLOM[4], 0.13, -1.25, -0.5]);   // två blomgrupper räcker (Sanna 2026-12-14: "less assets and flowers")
const VAXER = new Set([...BLOM, ...TUVA]), SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), vajar: VAXER.has(m) ? 0.035 : 0.012 })); for (const k of SAKER) k.m.castShadow = false;
const MOLNEN = (KULLE ? [] : [[MOLN1, 0.24, -1.2, RUM ? 1.75 : 1.12], [MOLN2, 0.17, 0.0, RUM ? 1.62 : 1.5], [MOLN1, 0.22, 2.75, 1.0], [MOLN1, 0.3, -1.45, 2.8], [MOLN2, 0.2, 1.5, 1.95]]).map(([m, h, x, y], i) => ({ o: del(m, h * m.image.width / m.image.height, h, x, y, -2.28 - 0.004 * i), x }));

// ---- formerna: rena papperskort i kod. Fyrkanten är en kvadrat, trekanten liksidig, cirkeln rund. Samma kort blir vägg, tak och sol ----
const STARK = /[?&]stark\b/.test(location.search);   // ?stark: förra omgångens starka färger
const KRAM = '#FFFDF6', FARG = STARK ? { fyrkant: ['#2F7FD6', '#4A94E2', '#226BBC'], trekant: ['#EE4B3B', '#F76A58', '#D93A2C'], cirkel: ['#FFC928', '#FFD84F', '#F7B80F'] }
  : { fyrkant: ['#86BCEA', '#9CC9F0', '#74AEE0'], trekant: ['#F39486', '#F7A99C', '#EA8273'], cirkel: ['#FFD666', '#FFE08A', '#F7C94C'] };   // träklossar i ljusa pastelltoner (Sanna 2026-12-15: "more wooden blocks in light pastel shades")
const HORN = 34, VITT = 1;   // hörnens radie och den vita kanten, px. Ingen vit kant: färgen går ut till kanten som på en målad träkloss (Sanna 2026-12-15: "can the shapes be a bit more like klossar")
function bana(x, sort, W, H, e) {   // e: hur långt innanför bildens kant
  x.beginPath(); if (sort === 'cirkel') { x.arc(W / 2, H / 2, W / 2 - e, 0, 7); return; }
  if (sort === 'fyrkant') x.rect(e, e, W - 2 * e, H - 2 * e); else { const r = H / 3, k = (r - e) / r, cy = H - r; for (const [a, b] of [[0, H], [W / 2, 0], [W, H]]) x.lineTo(W / 2 + (a - W / 2) * k, cy + (b - cy) * k); } x.closePath(); }
// träets ådring: långa vågiga ränder och några kvistar, svagt (Sanna 2026-12-15: "a bit more texture to the blocks")
function adra(q, W, H, a = 0.15) { q.save(); q.globalCompositeOperation = 'source-atop'; let r = 7 + W % 11; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let y = -20; y < H + 20; y += 9 + 14 * R()) { q.beginPath(); const f = 0.004 + 0.004 * R(), A = 3 + 7 * R(), p = 6 * R(); for (let u = 0; u <= W; u += 12) q.lineTo(u, y + A * Math.sin(f * u + p) + 2 * Math.sin(0.03 * u + p));
    q.lineWidth = 1.5 + 3 * R(); q.strokeStyle = R() < 0.5 ? `rgba(110,70,30,${a * (0.5 + R())})` : `rgba(255,250,235,${a * (0.6 + R())})`; q.stroke(); }
  for (let k = 0; k < 2; k++) { const cx = W * (0.2 + 0.6 * R()), cy = H * (0.25 + 0.5 * R()); for (let j = 1; j < 4; j++) { q.beginPath(); q.ellipse(cx, cy, 10 * j, 4 * j, 0, 0, 7); q.lineWidth = 2; q.strokeStyle = `rgba(110,70,30,${a * 0.8})`; q.stroke(); } }
  q.restore(); }
function formBild(sort, W, H = W) { const c = duk(W, H), x = c.getContext('2d'), rita = (q, r, f) => { bana(q, sort, W, H, HORN); q.lineJoin = 'round'; q.lineWidth = 2 * r; q.strokeStyle = q.fillStyle = f; q.fill(); q.stroke(); };
  rita(x, HORN - 1, KRAM); const m = duk(W, H), q = m.getContext('2d'); rita(q, HORN - VITT, '#000'); q.globalCompositeOperation = 'source-in'; q.drawImage(krit(W, H, FARG[sort], 0.75), 0, 0); adra(q, W, H); x.drawImage(m, 0, 0); return c; }
const MATT = { fyrkant: [800, 800], trekant: [900, 779], cirkel: [700, 700] }, BILD = Object.fromEntries(Object.entries(MATT).map(([n, [W, H]]) => [n, formBild(n, W, H)])), KARTA = Object.fromEntries(Object.entries(BILD).map(([n, c]) => [n, tex(c)]));
const formen = (sort, b, G = scen) => { const [W, H] = MATT[sort], m = del(KARTA[sort], b, b * H / W, 0, 0, 0, G); m.name = sort; m.b = b; m.h = b * H / W; return m; };   // platt kort: ytan kritan ritar på
// Klossarna (Sanna 2026-12-15: "more 3d overall"): samma bild på framsidan, men formen har tjocklek, sidor i en mörkare ton och en riktig skugga.
// Framsidan ligger i z = 0 och klossen går TJ bakåt, så allt som står bakom den ska stå minst TJ bakom.
const TJ = 0.14, FAS = 0.014, SIDOR = { ...FARG, dorr: ['#A9662C', '#BC7A3C', '#955521'], planka: ['#C08A55', '#D09D68', '#AD7742'] };   // som byggklossar i trä: tjocka, slipade kanter, samma färg runt om (ljuset skuggar sidorna)
function rundad(pts, r) { const S = new THREE.Shape(), n = pts.length;   // en månghörning (moturs) med runda hörn, som bildens kant. absarc drar själv linjen fram till bågen och ExtrudeGeometry sluter formen: en egen lineTo eller closePath gav dubbla punkter, och då en svart tagg i trekantens topp
  pts.forEach((p, i) => { const d1 = pts[(i + n - 1) % n].clone().sub(p).normalize(), d2 = pts[(i + 1) % n].clone().sub(p).normalize(), th = Math.acos(d1.dot(d2)) / 2, t = r / Math.tan(th),
    c = p.clone().addScaledVector(d1.clone().add(d2).normalize(), r / Math.sin(th)), t1 = p.clone().addScaledVector(d1, t), t2 = p.clone().addScaledVector(d2, t);
    if (!i) S.moveTo(t1.x, t1.y); S.absarc(c.x, c.y, r, Math.atan2(t1.y - c.y, t1.x - c.x), Math.atan2(t2.y - c.y, t2.x - c.x), false); }); return S; }
function kontur(sort, b) { const [W, H] = MATT[sort], q = b / W, h = b * H / W, r = (HORN - 1) * q, e = q;   // e: bilden slutar 1 px innanför rutan
  if (sort === 'cirkel') { const S = new THREE.Shape(); S.absarc(0, 0, b / 2 - e, 0, 2 * PI * 55 / 56, false); return S; }   // inte hela varvet: en dubbel slutpunkt gav ett hack i kanten
  if (sort === 'fyrkant') return rundad([V2(-b / 2 + e, -h / 2 + e), V2(b / 2 - e, -h / 2 + e), V2(b / 2 - e, h / 2 - e), V2(-b / 2 + e, h / 2 - e)], r);
  const ri = H / 3, k = (ri - 1) / ri, cy = H - ri; return rundad([[0, H], [W, H], [W / 2, 0]].map(([u, v]) => V2((W / 2 + (u - W / 2) * k - W / 2) * q, (H / 2 - (cy + (v - cy) * k)) * q)), r); }
function klossgeo(S, b, h, tj = TJ, fas = FAS) { const g = new THREE.ExtrudeGeometry(S, { depth: tj - 2 * fas, bevelEnabled: true, bevelThickness: fas, bevelSize: fas, bevelOffset: -fas, bevelSegments: 4, curveSegments: 28 }); g.translate(0, 0, fas - tj);
  const p = g.attributes.position, uv = g.attributes.uv, { start, count } = g.groups[0]; for (let i = start; i < start + count; i++) uv.setXY(i, p.getX(i) / b + 0.5, p.getY(i) / h + 0.5); return g; }   // fram- och baksidan får bilden, sidorna sin krita
const sidan = n => { const c = krit(256, 256, SIDOR[n], 0.8); adra(c.getContext('2d'), 256, 256, 0.14); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); return new THREE.MeshLambertMaterial({ map: t }); };
function klossen(geo, map, sort, G = scen) { const m = new THREE.Mesh(geo, [new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.1 }), sidan(sort)]); m.castShadow = true; G.add(m); return m; }
const kloss = (sort, b, G = scen) => { const [W, H] = MATT[sort], h = b * H / W, m = klossen(klossgeo(kontur(sort, b), b, h), KARTA[sort], sort, G); m.name = sort; m.b = b; m.h = h; return m; };
const tjock = (s, t0) => 0.05 + 0.95 * studs((s - t0) / 0.5);   // kortet blir en kloss när det är fyllt: tjockleken växer fram
// sandlådans kanter: två plankor på varandra, rundade och ådrade som klossarna, och tre leksaker (Sanna 2026-12-15: "maybe some toys like spade in there. a little truck").
// Leksakerna står där inget ritas: spaden mellan grisen och huset, lastbilen och hinken till höger om huset. Till vänster är det tomt, där ritas cirkeln
if (SAND) { const PH = 0.068, planka = (l, x, z, ry) => [0, 1].forEach(i => { const c = krit(2048, 64, SIDOR.planka, 0.8); adra(c.getContext('2d'), 2048, 64, 0.2); const h = PH - 0.003, g = klossgeo(rundad([V2(-l / 2, -h / 2), V2(l / 2, -h / 2), V2(l / 2, h / 2), V2(-l / 2, h / 2)], 0.016), l, h, 0.07, 0.01), m = klossen(g, tex(c), 'planka'); m.position.set(x, SIDA + PH * (i + 0.5), z); m.rotation.y = ry; m.name = 'sandlådan'; });
  const { x0, x1, z } = LADA, L = 2.9; planka(x1 - x0 + 0.14, (x0 + x1) / 2, z, 0); planka(L, x0, z + L / 2, PI / 2); planka(L, x1, z + L / 2, -PI / 2);
  const [BIL, SPADE, HINK] = await Promise.all(['lastbil-brun/cut/lastbil-brun-v5', 'spade-rod/cut/spade-rod-tunn', 'hink-gul/cut/hink-gul-tunn'].map(n => lad(`${RQ}${n}.png`)));
  { const i = BIL.image, c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0); const d = q.getImageData(0, 0, c.width, c.height), a = d.data;   // lastbilen grön, så att den syns mot trä och sand. Hjulen och den vita kanten är grå och behåller sin färg
    for (let j = 0; j < a.length; j += 4) { const [r, g, b] = [a[j], a[j + 1], a[j + 2]], k = k01((r - b - 25) / 45) * (r - g > 18 ? 1 : 0); a[j] = lerp(r, r * 0.54, k); a[j + 1] = lerp(g, r * 1.02, k); a[j + 2] = lerp(b, b * 1.15, k); } q.putImageData(d, 0, 0); BIL.image = c; BIL.needsUpdate = true; }
  const HOG = (() => { const c = duk(600, 200), x = c.getContext('2d'), form = e => { x.beginPath(); x.moveTo(e, 200); x.bezierCurveTo(90 + e, 190, 150, 20 + e, 300, 20 + e); x.bezierCurveTo(450, 20 + e, 510 - e, 190, 600 - e, 200); x.closePath(); }; form(0); x.clip(); x.drawImage(krit(600, 200, ['#F1C680', '#F9DBA2', '#E2B168'], 0.7), 0, 0); return tex(c); })();
  for (const [map, h, x, z, o] of [[BIL, 0.2, 0.84, -0.36], [HINK, 0.18, 1.24, -0.42], [SPADE, 0.27, 0.03, -0.43, { y: SIDA - 0.03, flik: false }], [HOG, 0.034, 0.03, -0.425], [HOG, 0.03, 1.1, -0.38]]) kort(map, h, x, z, o).m.castShadow = false; }
// strecken kritan ritar, i bildens px, D0 in från kanten så att kritlinjen ligger precis innanför formens kant. En sida per "rita rakt" och "rita snett", ett halvt varv per "runt igen"
const D0 = 15, TP = (() => { const [W, H] = MATT.trekant, r = H / 3, k = (r - D0) / r, cy = H - r; return [[0, H], [W / 2, 0], [W, H]].map(([a, b]) => `${W / 2 + (a - W / 2) * k} ${cy + (b - cy) * k}`); })(), [FA, FB] = [D0, 800 - D0], CR = 350 - D0;
const DRAG = { fyrkant: [`M${FA} ${FA}L${FB} ${FA}`, `M${FB} ${FA}L${FB} ${FB}`, `M${FB} ${FB}L${FA} ${FB}`, `M${FA} ${FB}L${FA} ${FA}`], trekant: [`M${TP[0]}L${TP[1]}`, `M${TP[1]}L${TP[2]}`, `M${TP[2]}L${TP[0]}`],
  cirkel: [`M350 ${350 - CR}A${CR} ${CR} 0 0 0 350 ${350 + CR}`, `M350 ${350 + CR}A${CR} ${CR} 0 0 0 350 ${350 - CR}`] };

// ---- huset: väggen är fyrkanten, taket trekanten. Dörren ritar kritan i de fyra slagen efter refräng 2 ----
const HS = LEK ? 0.6 : KULLE ? 0.75 : 1, VB0 = 0.52 * HS, TB = 0.6 * HS, VAGG = kloss('fyrkant', VB0), TAK = kloss('trekant', TB), DW = 0.3 * HS, DH = 0.42 * HS,   // ?kulle: mindre hus (Sanna 2026-12-15: "maybe a smaller house")
  VY0 = SIDA + VB0 / 2, TY0 = SIDA + VB0 + TAK.h / 2 - 0.004;
VAGG.name = 'väggen'; TAK.name = 'taket';
const dorrform = (x, W, H, e) => { x.beginPath(); x.moveTo(e, H + 40); x.lineTo(e, 170); x.bezierCurveTo(e, 60, 90, e, W / 2, e); x.bezierCurveTo(W - 90, e, W - e, 60, W - e, 170); x.lineTo(W - e, H + 40); x.closePath(); };
const DP = [440, 620], DORRBILD = (() => { const [W, H] = DP, c = duk(W, H), x = c.getContext('2d'); x.fillStyle = KRAM; dorrform(x, W, H, 2); x.fill(); x.save(); dorrform(x, W, H, 15); x.clip(); x.drawImage(krit(W, H, ['#C98242', '#DB9858', '#B36E33'], 0.8), 0, 0);
  x.strokeStyle = 'rgba(120,66,26,.5)'; x.lineWidth = 6; x.lineCap = 'round'; for (const u of [W / 3, 2 * W / 3]) { x.beginPath(); x.moveTo(u, 40); x.lineTo(u + 3, H - 20); x.stroke(); } x.restore();
  x.fillStyle = KRAM; x.beginPath(); x.arc(84, 350, 29, 0, 7); x.fill(); x.fillStyle = '#FFE08A'; x.beginPath(); x.arc(84, 350, 20, 0, 7); x.fill(); return c; })();
// dörren är en tunn kloss på gångjärn, och dörrhålet går rakt genom väggklossen, så att man ser in i huset från sidan
const DTJ = 0.014, dux = u => -DW / 2 + u * DW / DP[0], duy = v => DH / 2 - v * DH / DP[1], dbage = (S, e, fx, fy) => { const [W] = DP; S.bezierCurveTo(fx(e), fy(60), fx(90), fy(e), fx(W / 2), fy(e)); S.bezierCurveTo(fx(W - 90), fy(e), fx(W - e), fy(60), fx(W - e), fy(170)); };
const DORRG = new THREE.Group(), DORR = (() => { const S = new THREE.Shape(), [W, H] = DP; S.moveTo(dux(2), duy(H)); S.lineTo(dux(2), duy(170)); dbage(S, 2, dux, duy); S.lineTo(dux(W - 2), duy(H)); S.closePath();
  const m = klossen(klossgeo(S, DW, DH, DTJ, 0.003), tex(DORRBILD), 'dorr', DORRG); m.position.set(-DW / 2, DH / 2, DTJ); return m; })(); DORR.name = 'dörren'; DORRG.position.set(HX + DW / 2, SIDA + 0.002, HZ + 0.001); scen.add(DORRG);   // gångjärnen till höger, öppnas utåt
const VAGGGEO = [VAGG.geometry, (() => { const hh = VB0 / 2 - VB0 / 800, r = (HORN - 1) * VB0 / 800, fy = v => -VB0 / 2 + DH - v * DH / DP[1], [W, H] = DP, S = new THREE.Shape();   // [hel, med dörrhål]: hålet är ett jack i underkanten
  S.moveTo(dux(W - 16), -hh); S.lineTo(hh - r, -hh); S.absarc(hh - r, -hh + r, r, -PI / 2, 0, false); S.lineTo(hh, hh - r); S.absarc(hh - r, hh - r, r, 0, PI / 2, false); S.lineTo(-hh + r, hh); S.absarc(-hh + r, hh - r, r, PI / 2, PI, false); S.lineTo(-hh, -hh + r); S.absarc(-hh + r, -hh + r, r, PI, 1.5 * PI, false);
  S.lineTo(dux(16), -hh); S.lineTo(dux(16), fy(170)); dbage(S, 16, dux, fy); S.lineTo(dux(W - 16), -hh); return klossgeo(S, VB0, VB0); })()];
const INNE = del(tex(krit(400, 400, ['#174E8C', '#1E5C9E', '#123F74'], 0.5))   // mörkare blå inne i huset (Sanna 2026-12-15: "when door open its darker blue inside"), precis bakom väggklossen så att kortet inte går in i den
 , DW + 0.05, DH + 0.02, HX, SIDA + (DH + 0.02) / 2, HZ - TJ - 0.004), HSK = markskugga(0.64, 0.1); HSK.position.set(HX, SIDA + 0.0012, HZ + 0.015);

// ---- cirkeln som blir sol: strålarna är ett eget kort bakom, ansiktet målas på cirkeln ----
const CB = 0.38, LYFT = 0.2, CIRK = kloss('cirkel', CB), SOLP = RUM ? v3(0.8, 0.74, VAGGZ + 0.03 + TJ) : SAND ? v3(1.15, 0.99, -2.0) : v3(1.62, 1.24, -2.2), SOLS = RUM ? 1 : SAND ? 1.2 : 1.45, CZ = 0.09;   // CZ: cirkeln rullar mellan grisen och dörren
const STRALAR = (() => { const N = 1200, c = duk(N, N), x = c.getContext('2d'), m = duk(N, N), q = m.getContext('2d'), alla = (y, e) => { y.save(); y.translate(N / 2, N / 2); for (let i = 0; i < 12; i++) { y.rotate(PI / 6); y.beginPath(); y.moveTo(-38, -385); y.lineTo(0, -(i % 2 ? 520 : 555)); y.lineTo(38, -385); y.closePath(); y.lineJoin = 'round'; y.lineWidth = 34 + 2 * e; y.stroke(); y.fill(); } y.restore(); };
  x.strokeStyle = x.fillStyle = KRAM; alla(x, 14); alla(q, 0); q.globalCompositeOperation = 'source-in'; q.drawImage(krit(N, N, ['#FFB81F', '#FFC940', '#F5A60C'], 0.7), 0, 0); x.drawImage(m, 0, 0); return del(tex(c), CB * N / 700, CB * N / 700, 0, 0, 0); })();
// ansiktet: solens, och formernas när de dansar (Sanna 2026-12-15: "maybe faces on shapes when they dance"). [mitt x, mitt y, storlek, ögon och mun, kinder]
const ANS = { fyrkant: [400, 415, 1.12, '#14234A', 'rgba(255,158,186,.62)'], trekant: [450, 548, 0.9, '#4A1512', 'rgba(255,190,150,.6)'], cirkel: [350, 350, 1, '#3A2414', 'rgba(240,110,80,.5)'] };
const ansikte = (sort, blunda) => { const [cx, cy, k, f, kind] = ANS[sort], c = duk(...MATT[sort]), x = c.getContext('2d'); x.drawImage(BILD[sort], 0, 0); x.translate(cx, cy); x.scale(k, k); x.lineCap = 'round'; x.fillStyle = kind; for (const d of [-1, 1]) { x.beginPath(); x.ellipse(d * 165, 45, 48, 32, 0, 0, 7); x.fill(); }
  for (const d of [-1, 1]) { const u = d * 100; x.fillStyle = x.strokeStyle = f; if (blunda) { x.lineWidth = 18; x.beginPath(); x.arc(u, -15, 34, 1.12 * PI, 1.88 * PI); x.stroke(); continue; } x.beginPath(); x.ellipse(u, -35, 29, 37, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(u + 9, -49, 11, 0, 7); x.fill(); }
  x.strokeStyle = f; x.lineWidth = 18; x.beginPath(); x.arc(0, 25, 80, 0.17 * PI, 0.83 * PI); x.stroke(); return tex(c); };
const MIN = Object.fromEntries(Object.keys(MATT).map(n => [n, [ansikte(n, false), ansikte(n, true)]]));
const [SOLGLAD, SOLBLINK] = MIN.cirkel, CSK = markskugga(0.3, 0.08);

// ---- refrängen: det som är byggt skuttar på sitt ord (former), det som saknas poppar upp löst runt grisen ----
const RF = [];   // nya tagningen: varje refräng handlar om sin egen form, så inga lösa former RF.forEach(({ m }) => { m.name = 'refrängens ' + m.name; });
function refrform(s) { RF.forEach(({ m, i, x, y, rader }) => { let e = 0, h = 0; for (const r of rader) if (inom(s, r[i] - 0.1, r[0] + 2.9)) { e = studs((s - r[i] + 0.06) / 0.38) * (1 - mjuk((s - r[0] - 2.45) / 0.3)); h = skutt1(s, r[i], 0.5); }
  m.visible = e > 0.02; m.scale.setScalar(Math.max(0.01, e)); m.position.set(x, y + 0.035 * h + 0.006 * gunga(s, 1), GZ + 0.05); }); }

// ---- formernas väg: ritas i luften, landar, bärs, rullar och flyger. Kritan ritar på korten (kritan-ritar.js) ----
// i det nya lekrummet står grisen och huset närmare varandra, och trekanten (TZ) bärs framför grisen
const KR = kritan(cam), TLUFT = SIDA + (LEK ? 0.56 : 0.46), TPA = SIDA + (LEK ? 0.45 : 0.2), CX0 = LEK ? -0.95 : -0.98, TZ = GZ + 0.03 + TJ;   // trekantens kloss är helt framför grisen
const FYLL = { fyrkant: [15.82, 16.5], trekant: [40.9, 41.5], dorr: [34.6, 35.1], cirkel: [65.78, 66.45] };   // titta här, det går så lätt, i musiken efter fyrkantens refräng, måla gult
const skutt1 = (s, a, d = 0.55) => Math.sin(PI * k01((s - a + 0.04) / d));   // ett skutt på ordet
let HDX = 0;   // hur långt himlens saker följer kameran i sidled
function former(s) {
  const hopp = i => Math.max(0, ...SKUTT[['fyrkant', 'trekant', 'cirkel'][i]].map(a => skutt1(s, a)));   // det som är byggt skuttar på sitt ord
  { const f = k01((s - 16.9) / (ORD.titta1[1] - 16.9)), land = 0.06 * Math.max(0, damp(s - ORD.titta1[1], 1.8, 6)) + 0.05 * Math.max(0, damp(s - ORD.tak, 1.8, 6)); VAGG.visible = s >= FYLL.fyrkant[1]; VAGG.geometry = VAGGGEO[+(s >= FYLL.dorr[1])];
    const h = 0.04 * hopp(0); VAGG.position.set(HX, VY0 + 0.12 * (1 - f * f) + h - land * VB0 / 2, HZ); VAGG.scale.set(1 + 0.5 * land, 1 - land, tjock(s, FYLL.fyrkant[1]));
    HSK.visible = !SAND && s > 16.9; HSK.scale.setScalar(0.6 + 0.4 * f - 3 * h); INNE.visible = s >= FYLL.dorr[1]; INNE.position.y = SIDA + (DH + 0.02) / 2 + h; DORRG.visible = s >= FYLL.dorr[1]; DORRG.position.y = SIDA + 0.002 + h;
    const knack = ORD.knacka.reduce((a, q) => a + damp(s - q - 0.1, 5, 8), 0); DORRG.rotation.y = 1.1 * bump(ORD.huset - 0.2, 90.4, s, 0.5) + 0.02 * knack + 2.75 * studs((s - ORD.mus + 0.1) / 0.5) * (s < 94 ? 1 : 0) + (s >= 94 ? 2.75 : 0);
    const u = k01((s - 44.3) / (ORD.tak - 44.3)), e = mjuk(u), ly = 0.035 * studs((s - ORD.lyft[0]) / 0.35) + 0.07 * studs((s - ORD.lyft[1]) / 0.35), ned = mjuk((s - 41.45) / 0.35), y0 = lerp(TLUFT, TPA, ned) + ly + TB * 779 / 1800;
    TAK.visible = s >= FYLL.trekant[1]; TAK.position.set(lerp(GX, HX, mjuk((u - 0.15) / 0.65)), u < 1 ? (u < 0.75 ? lerp(y0, TY0 + 0.09, mjuk(u / 0.75)) : lerp(TY0 + 0.09, TY0, ((u - 0.75) / 0.25) ** 2)) : TY0 + 0.07 * hopp(1) + h * 1.2 - land * VB0, lerp(TZ, HZ + 0.004, e)); TAK.rotation.z = s < 44.3 ? 0.025 * gunga(s) * ned : 0; TAK.scale.z = tjock(s, FYLL.trekant[1]); }
  { const u = k01((s - ORD.rulla[0]) / (ORD.rulla[1] - ORD.rulla[0])), v = k01((s - 82.6) / (84.4 - 82.6)), ux = lerp(u, mjuk(u), 0.6), x = lerp(CX0, 0.72, ux), hop = 0.06 * skutt1(s, ORD.titta3, 0.5) + 0.05 * (v > 0 ? 0 : hopp(2)), sol = s >= ORD.sol, uppe = v >= 1;
    CIRK.visible = s >= FYLL.cirkel[1]; const ner = mjuk((s - ORD.rulla[0] + 0.5) / 0.4), sv = studs((s - ORD.sol) / 0.5) * (1 - ner);   // solen svävar, så att strålarna inte går ner i sanden (Sanna 2026-12-15: "more high up circle so beams from sun dont overlay ground"), och landar innan den rullar
    const y = lerp(SIDA + CB / 2 + 0.06, SIDA + CB / 2 + 0.004, mjuk((s - 66.6) / 0.35)) + hop + sv * (LYFT + 0.006 * Math.sin(2 * PI * (s - ORD.sol) / 2.6)); CIRK.position.set(lerp(x, SOLP.x + HDX, mjuk(v)), lerp(y, SOLP.y, mjuk(v)), lerp(lerp(GZ, CZ, mjuk(u * 4)), SOLP.z, mjuk((v - 0.25) / 0.75)));
    const sk = 0.12 * hopp(2) + 0.05 * Math.sin(PI * k01((s - ORD.sol) / 0.5)); CIRK.scale.setScalar(lerp(1, SOLS, mjuk(v)) * (1 + sk)); CIRK.scale.z *= tjock(s, FYLL.cirkel[1]); const rull = -(x - CX0) / (CB / 2); CIRK.rotation.z = u > 0 && u < 1 ? rull % (2 * PI) : 0.04 * gunga(s); if (uppe) CIRK.position.y += 0.09 * hopp(2);
    const blink = inom(s, ORD.solSlut, ORD.solSlut + 0.7) || (uppe && hopp(2) > 0.3) || (s + 1) % 4.3 < 0.14; byt(CIRK, sol ? (blink ? SOLBLINK : SOLGLAD) : KARTA.cirkel);
    const st = studs((s - ORD.sol - 0.1) / 0.45) * (1 - 0.6 * Math.max(mjuk(u * 3), ner) * (1 - mjuk(v))); STRALAR.visible = st > 0.01; STRALAR.position.copy(CIRK.position); STRALAR.position.z -= TJ * CIRK.scale.z + 0.01; STRALAR.scale.setScalar(Math.max(0.01, st) * SOLS * (1 + sk + 0.02 * Math.abs(Math.cos(PI * slag(s))))); STRALAR.rotation.z = 0.12 * gunga(s, 4);   // strålarna drar sig in när den landar och rullar
    CSK.visible = !SAND && inom(s, 66.5, 82.9); CSK.position.set(x, SIDA + 0.0016, CIRK.position.z + 0.004); } }
// ytorna som kritan ritar på: osynliga kort där formen ska komma
const yta = (sort, b, x, y, z) => { const m = formen(sort, b); m.position.set(x, y, z); m.visible = false; return m; }, hela = (W, H) => ({ ox: 0, oy: 0, w: W, h: H, W, H });
const RY = { fyrkant: yta('fyrkant', VB0, HX, VY0 + 0.12, HZ), trekant: yta('trekant', TB, GX, TLUFT + TB * 779 / 1800, TZ), cirkel: yta('cirkel', CB, CX0, SIDA + CB / 2 + 0.06, GZ) }; const DY = del(DORR.material[0].map, DW, DH, HX, SIDA + 0.002 + DH / 2, HZ + DTJ + 0.002); DY.visible = false;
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
// Botten är en ateljé i en färg: golv som rundar av upp i en vägg, så att klossarna står på något och kastar skugga (Sanna 2026-12-15: "more 3d overall")
const BOTTEN = [['#FFFFFF', '#F6F6F6', '#ECECEC']]   // en botten i vit krita; färgen sätts i materialet och går i formens egen ton (Sanna 2026-12-15: "always have tonal backgrounds for the klossar")
 .map(f => { const g = new THREE.PlaneGeometry(8, 7.2, 1, 96), p = g.attributes.position, R = 0.5, Z0 = -0.45, L0 = 2.9, B = R * PI / 2;   // längs kortet: golvet (L0), bågen (B), väggen
    for (let i = 0; i < p.count; i++) { const l = 3.6 + p.getY(i), a = (l - L0) / R; if (l < L0) p.setXYZ(i, p.getX(i), 0, Z0 + L0 - l); else if (l < L0 + B) p.setXYZ(i, p.getX(i), R - R * Math.cos(a), Z0 - R * Math.sin(a)); else p.setXYZ(i, p.getX(i), R + l - L0 - B, Z0 - R); }
    g.computeVertexNormals(); const b = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(krit(2400, 2160, f, 0.6)) })); b.receiveShadow = true; DANSG.add(b); return b; });
const TON = (STARK ? ['#BCD8F4', '#F8C7BE', '#FBE39A'] : ['#AFD3F3', '#F8C3B8', '#FCE29A']).map(c => new THREE.Color(c)), TONB = BOTTEN[0].material;
// vems ton: den som senast skuttade på sitt ord; i fri dans byts tonen varannan takt. Mjuk övergång 0,35 s
const TONER = [[0, 0], ...[0, 2, 4, 6].map((k, j) => [SLAG[PAUS + k], j % 3]), [105, 0], [106.44, 1], [107.58, 2], [115.8, 0], [117.24, 1], [117.94, 2], ...[3, 5].map((k, j) => [SLAG[SLAG.findIndex(a => a > 118.1) + k - 1], j])];
function ton(s, o) { if (o) return TONB.color.copy(TON[o.i]); const i = TONER.findLastIndex(([t]) => t <= s), [t, a] = TONER[Math.max(0, i)], b = i > 0 ? TONER[i - 1][1] : a; TONB.color.copy(TON[b]).lerp(TON[a], mjuk((s - t) / 0.35)); }
const DF = [['fyrkant', 0.36, -0.46], ['trekant', 0.43, 0], ['cirkel', 0.38, 0.46]].map(([n, b, x], i) => { const m = kloss(n, b, DANSG); m.geometry.translate(0, m.h / 2, 0); return { m, n, x, i }; });
const min = (m, n, s, glad) => byt(m, MIN[n][+(glad || (s + 1.3 * n.length) % 3.9 < 0.13)]);   // blinkar ibland, blundar glatt i skutten
// I slutrefrängens två första rader kommer formerna en i taget på sitt ord och dansar sedan, på grön botten (Sanna 2026-12-14: "have a shaped on one colored bg scene too")
// Fyrkantens och trekantens refräng (rad 1–3): bara formen, stor mitt i bild på färgad botten (Sanna 2026-12-15: "maybe here a colored bg and just shape to be more clear").
// Den skuttar på sitt ord och hörnen räknas med siffror som klistermärken (som 084), på *fyra hörn att räkna på* och *ett, två, tre*.
const SOLO = [{ i: 0, fran: 19.9, till: 29.3, bg: 2, hopp: SKUTT.fyrkant.slice(0, 4), tal: [23.94, 24.59, 25.26, 25.91], slut: 28.4 }, { i: 1, fran: 45.9, till: 55.2, bg: 3, hopp: SKUTT.trekant.slice(0, 4), tal: [ORD.ettTvaTre[0], ORD.ettTvaTre[1], ORD.ettTvaTre[2] + 0.06], slut: 54.3 }], SOLOS = 1.25, MARKE_D = 128;
const soloNu = s => SOLO.find(o => inom(s, o.fran, o.till));
const HORNEN = { fyrkant: [[-0.5, 1], [0.5, 1], [0.5, 0], [-0.5, 0]], trekant: [[-0.5, 0], [0, 1], [0.5, 0]] }, MITTEN = { fyrkant: 0.5, trekant: 1 / 3 };   // hörnen i ritordning, andel av bredd/höjd
function soloForm(s, o) { ton(s, o); for (const { m, n, i } of DF) { m.visible = i === o.i; if (!m.visible) continue;
  const hopp = Math.max(...o.hopp.map(a => skutt1(s, a, 0.5))), land = Math.max(...o.hopp.map(a => Math.max(0, damp(s - a - 0.5, 2, 7)))), S = vikt(slag(s));
  m.position.set(0.015 * S, 0.06 * hopp, 0); m.rotation.set(0, 0.13 * Math.sin(PI * (slag(s) - slag(o.fran)) / 8), -0.035 * S * (1 - hopp)); m.scale.set(SOLOS * (1 + 0.05 * land), SOLOS * (1 - 0.06 * land + 0.03 * hopp), SOLOS); min(m, n, s, hopp > 0.35); } }
// siffrorna sitter utanför hörnen, så att hela formen syns (Sanna 2026-12-15: "number stickers should be outside corners")
function soloSiffror(s) { const o = soloNu(s); if (!o || !DANSG.visible) return ''; const { m, n } = DF[o.i], [mx, my] = KR.skarm(m.localToWorld(new THREE.Vector3(0, MITTEN[n] * m.h, 0))); let h = '';
  o.tal.forEach((t0, i) => { if (s < t0 - 0.3 || s > o.slut) return; const [u, v] = HORNEN[n][i], [hx, hy] = KR.skarm(m.localToWorld(new THREE.Vector3(u * m.b, v * m.h, 0))), l = Math.hypot(hx - mx, hy - my), k = 1 + (MARKE_D / 2 + 4) / l;
    h += klistermarke(s, { x: mx + (hx - mx) * k, y: my + (hy - my) * k, d: MARKE_D, t0, t1: o.slut, siffra: String(i + 1), tilt: [-5, 4, -3, 5][i], ritFran: -0.1, gnistor: false }); }); return h; }
function dansForm(s) { const o = soloNu(s); if (o) return soloForm(s, o); const x = slag(s), R3 = s > 105, W = ORD.slut1, n = x - PAUS, dk = R3 ? mjuk((s - W[3] - 0.45) / 0.7) : 1; ton(s);
  for (const { m, n: namn, x: x0, i } of DF) { m.visible = true; const tur = !R3 && n < 4 || inom(s, 118.9, 121.3), fas = tur ? i / 3 : 0, u = (n - fas + 30) % 1, h = Math.sin(PI * u) ** 1.2 * (tur ? 0.07 : 0.1) * dk, land = Math.max(0, Math.cos(2 * PI * u)) ** 4 * dk, S = vikt(x - fas) * dk;
    const e = R3 ? Math.max(0.01, studs((s - W[i] + 0.06) / 0.38)) : 1, W2 = [116.64, 117.3, 118.0, 118.5], hopp = R3 ? Math.max(skutt1(s, W[i], 0.5), i === 2 ? skutt1(s, W[3], 0.5) : 0, skutt1(s, W2[i], 0.5), i === 2 ? skutt1(s, W2[3], 0.5) : 0) : 0;   // slutrefrängen: en i taget på sitt ord
    m.position.set(x0 + 0.02 * S, h + 0.08 * hopp, 0); m.rotation.set(0, 0.1 * Math.sin(PI * (x / 4 - i / 3)), -0.1 * S); m.scale.set(e * (1 + 0.02 * land), e * (1 - 0.03 * land), e); min(m, namn, s, hopp > 0.35 || !tur && h > 0.06); } }

// ---- grisen och musen: två v2-riggar, var sitt kort. Grisen sist, så att skärpan följer grisen ----
VB.h = 1500; const figuren = async (mapp, topp, hojd, blink, namn) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink, kontakt: false }); F.m.name = namn; return { L, G, F, m: F.m, sk: markskugga(0.64 * hojd, 0.21 * hojd), hojd }; };
const MUS4 = KULLE || LEK ? await djur(scen, 'mus', 0.2, KSKUGGA) : null;   // ?kulle: den mindre musen på fyra ben (Sanna 2026-12-15: "the smaller mouse on all fours")
const MUS = await figuren('musen-mille', 103, 0.95 * HOJD, 31, 'musen'), GRIS = await figuren('grisen-greta', 112, HOJD, 37, 'grisen'); GRIS.m.receiveShadow = false;   // klossen grisen bär ska inte skugga pannan
const HOPP = [ORD.dar1, ORD.dar2, ORD.stor].map(a => [a + 0.05, a + 0.7]), SIST = [150.23, 150.88], DANSER = [[SLAG[PAUS + 8], 105.5], [ORD.utklang, 150.0]];
const STAMP = [], GANG = [[82.7, 83.2], [83.2, 83.7], [83.7, 84.2]], DORRX = LEK ? HX - 0.38 : 0.045;   // grisen står bredvid dörren, inte framför den
const dans = s => { const k = Math.max(...DANSER.map(([a, b]) => bump(a, b, s, 0.4))), x = slag(s); return { k, S: vikt(x), E: vikt(x - 0.34), ner: (1 + Math.cos(2 * PI * x)) / 2 }; };
// refrängens koreografi, samma för båda: fyrkant = armarna rakt ut, trekant = upp som ett tak, cirkel rund = en liten ring med kroppen, hoppa = ett skutt
// ring: två *cirkel* efter varandra är en rörelse i två varv utan stopp. Höften går runt, huvudet och armarna ligger 0,12 varv efter, öronen 0,24 (Sanna 2026-12-15: "polish pig dance, more fluid")
const KORD = KOR.flatMap(([a, typ], i) => { if (typ !== 'ring') return [[a, typ]]; const f = KOR[i - 1], q = KOR[i + 1], ihop = r => r?.[1] === 'ring' && Math.abs(r[0] - a) < 1.2; return ihop(f) ? [] : [[a, typ, ihop(q) ? q[0] - a : 0.95, ihop(q) ? 2 : 1]]; });
function koreografi(s) { const K = { ut: 0, upp: 0, ring: 0, rx: 0, ry: 0, rl: 0, re: 0, hopp: 0, sats: 0 };
  for (const [a, typ, per, n] of KORD) { if (typ === 'ut') K.ut = Math.max(K.ut, bump(a - 0.12, a + 0.72, s, 0.18)); else if (typ === 'upp') K.upp = Math.max(K.upp, bump(a - 0.12, a + 0.72, s, 0.18)); else { const k = bump(a - 0.35, a + n * per + 0.35, s, 0.6), b = (s - a) / per; if (k > K.ring) Object.assign(K, { ring: k, rx: Math.sin(2 * PI * b) * k, ry: (1 - Math.cos(2 * PI * b)) / 2 * k, rl: Math.sin(2 * PI * (b - 0.12)) * k, re: Math.sin(2 * PI * (b - 0.24)) * k }); } }   // en mjuk ring, huvud, armar och öron följer efter (Sanna 2026-12-15 1:12: "polish pig dance, more fluid")
  for (const [a, b] of [...HOPP, SIST]) { K.hopp = Math.max(K.hopp, Math.sin(PI * k01((s - a) / (b - a)))); K.sats = Math.max(K.sats, bump(a - 0.26, a + 0.04, s, 0.13), bump(b - 0.03, b + 0.25, s, 0.11)); K.upp = Math.max(K.upp, bump(a - 0.05, b + 0.3, s, 0.2)); } return K; }
const HANG = 14, UT = 86, UPP = 122;
function kroppen(L, s, o) {   // det figurerna delar: takten, koreografin, dansen. o: { f, rikt, armar, … } scenens eget
  const K = o.med ? koreografi(s) : { ut: 0, upp: 0, ring: 0, rx: 0, ry: 0, rl: 0, re: 0, hopp: 0, sats: 0 }, D = o.med ? dans(s) : { k: 0, S: 0, E: 0, ner: 0 }, g = gunga(s), lugn = (1 - D.k) * (1 - K.ring) * (o.still ? 0.3 : 1);
  let f = { ...o.f, armar: [0, 0], luta: 0 }, p = { ...L.POSE0, fram: [0, 0] }; [f, p] = L.vila(f, p, s + o.fas); p.fram = [0, 0];
  p.armar = [0, 1].map(i => lerp(lerp(HANG, UT, K.ut), UPP, K.upp)); p.luta = 1.6 * g * lugn + 7 * K.rl; p.boj = 2.2 * gunga(s, 2, -0.08) * lugn + 7 * K.rx; p.strack = 0.03 * K.upp + 0.04 * K.hopp - 0.07 * K.sats - 0.05 * K.ry; p.bred = 0.04 * K.sats + 0.03 * K.ry; p.svans = 8 * gunga(s, 1);
  p.armY = -90 * K.upp; if (K.ring) { p.armar = p.armar.map((a, i) => lerp(a, 100 + 13 * K.rl * (i ? 1 : -1), K.ring)); p.oron = [9 * K.re, -9 * K.re]; p.rikt = 0.16 * K.rl; p.svans += 10 * K.re; }   // ring: armarna ut och lite upp (under ca 80° göms de bakom kroppen). Armarna högre upp på kroppen när de sträcks (Sanna 2026-12-14: "raise pig arms")
  if (K.hopp) { p.ben = [14 * K.hopp, 14 * K.hopp]; p.benS = [0.06 * K.hopp, 0.06 * K.hopp]; }
  if (D.k > 0) { const upp = mjuk(0.5 - 2.5 * Math.sin(PI * (slag(s) - PAUS) / 4)), w = 9 * D.E; p.armar = p.armar.map((a, i) => lerp(a, lerp(i === (D.E > 0 ? 0 : 1) ? 96 : HANG, UPP - 6 + w * (i ? -1 : 1), upp), D.k)); p.luta += 4 * D.S * D.k; p.boj += 3 * D.S * D.k; p.strack += (0.02 - 0.034 * D.ner) * D.k; p.benY = [-28 * Math.max(0, D.S) * D.k, -28 * Math.max(0, -D.S) * D.k]; p.rikt = 0.14 * D.E * D.k; }
  return { f, p, K, D, dx: 0.045 * K.rx + 0.018 * D.S * D.k, dy: 0.1 * K.hopp + 0.022 * K.ry + 0.012 * (1 - D.ner) * D.k }; }
const vinkar = (p, s, lista, i = 0, amp = 16) => { for (const [a, b] of lista) if (inom(s, a, b)) { const k = bump(a, b, s, 0.3); p.armar[i] = lerp(p.armar[i], 108 + amp * Math.sin(2 * PI * 1.35 * (s - a)), k); p.luta += 2 * k * (i ? -1 : 1); } };
const stall = (X, x, y, z, hopp = 0) => { X.m.position.set(x, SIDA + 0.004 + y, z); X.sk.visible = X.m.visible && y < 0.2 && !X.inne; X.sk.position.set(x, SIDA + 0.0016, z + 0.004); X.sk.scale.setScalar(1 - 4 * y); };

const GVINK = [[7.9, 9.7], [ORD.hejDaGris, 134.0], [ORD.vinka[0] - 0.1, 140.4], [150.9, SANG]], GLADA = [[23.9, 25.9], [49.6, 51.8], [ORD.gris - 0.8, ORD.gris + 0.6], [121.4, 127.2], [71.9, 74.0], [77.3, 79.3]];   // glad i ringdansen
function grisen(s) { const { L, G, F, m } = GRIS, gar = GANG.map(([a, b]) => k01((s - a) / (b - a))), steg = gar.reduce((a, u) => a + mjuk(u), 0) / 3, lyft = gar.reduce((a, u) => a + Math.sin(PI * u), 0);
  const bar = bump(41.5, 44.4, s, 0.25), knack = Math.max(0, ...ORD.knacka.map(q => bump(q - 0.12, q + 0.12, s, 0.1))), knackar = bump(84.7, 87.7, s, 0.3), lyss = bump(87.8, 90.3, s, 0.35), stolt = bump(18.2, 20.8, s, 0.3), st = [0, 0], duns = 0, hurra = Math.max(bump(ORD.tak, ORD.tak + 0.8, s, 0.2), bump(ORD.sol - 0.05, ORD.sol + 1.0, s, 0.25));
  const refr = KOR.some(([a]) => inom(s, a - 0.2, a + 0.9)), R = k => L.blanda('glad', k, 1), oj = inom(s, ORD.huset, 90.2) || inom(s, ORD.mus, ORD.mus + 1.0), skratt = hurra > 0.5 || HOPP.some(([a, b]) => inom(s, a, b + 0.9)) || inom(s, ...SIST) || dans(s).k > 0.5 && Math.floor(slag(s) / 4) % 2 === 1 || [...GLADA].some(([a, b]) => inom(s, a, b));
  const f0 = oj ? R('forvanad') : skratt ? R('skrattar') : stolt > 0.5 ? R('jatteglad') : lyss > 0.5 || inom(s, 10.2, 15.8) || inom(s, 32.2, 41.3) || inom(s, 59.8, 65.7) ? L.blanda('glad', 'nyfiken', 0.8) : R('glad');
  const o = kroppen(L, s, { f: f0, fas: 0, med: true, still: s > 18.5 && s < 20.6 || bar > 0.5 }), { p } = o; let { f } = o;
  // blicken: kritan och formen i verserna, oss i refrängen
  const titt = s < 7.8 ? [8, -12] : inom(s, 10, 18.2) ? [13, s < 16.6 ? -5 : 0] : inom(s, 31.8, 35.3) ? [13, 0] : inom(s, 36.4, 41.5) ? [3, -13] : bar > 0.3 ? [0, -12] : inom(s, 44.3, 46.4) ? [12, -11] : inom(s, 59.6, 71.8) ? [-13, -2] : inom(s, ORD.rulla[0], ORD.rulla[1] + 0.3) ? [13, 2] : inom(s, 80.1, 82.6) ? [13, 3] : inom(s, 82.6, 84.6) ? [12, -13] : inom(s, 84.6, 92.4) ? [13, 1] : [0, 0]; f.titt = titt;
  p.rikt += 0.4 * (bump(10, 18.2, s, 0.4) + bump(44.3, 46.4, s, 0.3) + bump(31.8, 35.3, s, 0.3) - bump(59.6, 71.6, s, 0.4) + bump(ORD.rulla[0], 84.6, s, 0.3)); p.upp = 0.7 * bump(36.4, 41.3, s, 0.4) + 0.6 * bump(82.6, 84.6, s, 0.3) + 0.4 * stolt;
  { const k = bump(ORD.ingaHorn[0], ORD.ingaHorn[1] - 0.1, s, 0.25); p.armar[1] = lerp(p.armar[1], 88 + 8 * Math.sin(2 * PI * 1.5 * (s - ORD.ingaHorn[0])), k); }   // klappar den runda kanten: *inte några hörn finns där*
  if (bar) { p.armar = p.armar.map(a => lerp(a, 138, bar)); p.armY = -175 * bar; p.klapp = 25 * bar; p.strack += bar * (-0.05 + 0.03 * studs((s - ORD.lyft[0]) / 0.3) + 0.06 * studs((s - ORD.lyft[1]) / 0.3)); }
  if (hurra) p.armar = p.armar.map(a => lerp(a, UPP, hurra)); p.benY = [0, 1].map(i => (p.benY?.[i] || 0) - 46 * st[i]); p.luta += 4 * (st[1] - st[0]); p.strack -= 0.05 * duns;
  if (knackar || lyss) { const k = Math.max(knackar, lyss); p.rikt = lerp(p.rikt, 0.7, k); p.bada = 0; p.armar = [lerp(p.armar[0], HANG, k), lerp(p.armar[1], lerp(88 + 10 * knack, HANG, lyss), k)]; p.luta += (2 + 2 * knack) * knackar + 3 * lyss; p.boj += 5 * lyss; p.oron = [-4 * lyss, 12 * lyss]; }
  vinkar(p, s, GVINK);
  const x = s > BYTE ? GX : lerp(GX, DORRX, steg) - (LEK ? 0 : 0.185) * bump(59.6, 71.6, s, 0.4), z = s > BYTE ? GZ : lerp(GZ, -0.02, steg); m.visible = !DANSG.visible; stall(GRIS, x + o.dx, o.dy + 0.07 * lyft, z); p.strack += 0.03 * lyft; L.rita(G, renaOgon(F.BL, f, s, false), p); }

const MVINK = [];   // musen på fyra ben vinkar inte, den skuttar
function musen(s) { const { L, G, F, m } = MUS; m.visible = s > ORD.huset - 0.3 && !DANSG.visible; if (!m.visible) { MUS.sk.visible = false; MUS4?.satt(null); return; }
  const ut = studs((s - ORD.mus) / 0.45), tittar = bump(ORD.huset, 90.4, s, 0.35), R = k => L.blanda('glad', k, 1), skratt = HOPP.some(([a, b]) => inom(s, a, b + 0.9)) || inom(s, ...SIST) || dans(s).k > 0.5 && Math.floor(slag(s) / 4) % 2 === 0;
  const o = kroppen(L, s, { f: s < 90.4 ? L.blanda('glad', 'nyfiken', 1) : skratt ? R('skrattar') : s < 94 ? R('kawaii') : R('glad'), fas: 1.7, med: s > BYTE }), { f, p } = o; if (s < 90.4) { f.titt = [-12, 0]; p.luta = -5 * tittar; }
  vinkar(p, s, MVINK, s < BYTE ? 0 : 1, 30); p.armar = p.armar.map(a => HANG + (a - HANG) * 0.6); MUS.inne = s < ORD.mus + 0.1;   // musens rigg saknar UT: lyfts armen över ca 80° göms den bakom kroppen
  if (s < BYTE) stall(MUS, HX + 0.015 * tittar + 0.1 * ut, 0.04 * Math.sin(PI * k01((s - ORD.mus) / 0.45)) + 0.05 * skutt1(s, ORD.musSlut, 0.45), lerp(HZ - 0.06, 0.06, ut)); else stall(MUS, MX + 0.06 + o.dx, o.dy * 0.6 + 0.05 * skutt1(s, ORD.musSlut, 0.45), GZ - 0.02); L.rita(G, renaOgon(F.BL, f, s, true), p);
  if (MUS4) { const g = gunga(s, 1); MUS4.satt([m.position.x, m.position.z, m.position.y - SIDA - 0.004], { hoger: false, oga: skratt ? 'glad' : 'oppen', mun: skratt ? 'glad' : 'le', ben: [0.25 * Math.max(0, g), 0.25 * Math.max(0, -g)], svans: 14 * gunga(s, 2), oron: [6 * g, -6 * g], nos: 4 * Math.sin(PI * slag(s)) }); m.visible = false; MUS.sk.visible = false; } }

// ---- bildrutan ----
const { ljus } = ljuset(scen, { himmel: ['#FFFDF7', '#CFC6B8', 1.73], sol: ['#FFF1DD', 2.27] }), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();   // samma ljus som 083 och 084
async function bildruta(t) { const s = t - FORE;
  SAKER.forEach((k, i) => { k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13); }); 
  { const d = cam.getWorldDirection(v3()); HDX = cam.position.y > 4 ? 0 : 0.85 * (cam.position.x + d.x * (-2.28 - cam.position.z) / d.z); } MOLNEN.forEach(({ o, x }) => { o.position.x = x + HDX; });   // himlen är långt borta: molnen och solen följer kamerans båge, så att de nästan står still i bild (Sanna 2026-12-15: "have clouds move less in the sky")
  DANSG.visible = cam.position.y > 4; { const y = DANSG.visible ? DGY : 0; ljus.position.set(-2.2, 4 + y, 3); ljus.target.position.set(0, y, 0); ljus.target.updateMatrixWorld(); }   // ljuset och skuggorna följer med upp till ateljén
  ritaTitel(s); former(s); refrform(s); if (DANSG.visible) dansForm(s); grisen(s); musen(s); scen.updateMatrixWorld(true);
  for (const [a, b] of [[GRIS, MUS], [MUS, GRIS]]) if (a.m.visible) { a.G.style.display = ''; b.G.style.display = 'none'; await a.F.textur(t); }   // en figur i taget ritas till sitt kort
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render(); let h = ritaKritan(s) + soloSiffror(s); if (inom(s, 2.6, 9.75)) { const [x, y] = flyger(s); h += kritaBild(x, y, { s: KRITAN.SKALA_SCEN * 1.25, v: KRITAN.VINKEL_RITAR }); } $('ov').innerHTML = h; }

// ---- kameran: få, långa bilder med en lugn åkning i varje (Sanna 2026-12-15: "feels a bit choppy", "scenes could be longer", "more kamera åkningar and 3d feels") ----
// En vy är en plats: V(x, y, avstånd, { v: vinkeln runt målet i grader, dy: kamerans höjd över målet }). KAMERA: [sångtid, vy, glidtid eller 'klipp', åkningen i bilden].
// Åkningen: { v: grader runt målet, in: avståndet × in, x/y: målet flyttas } eller { till: 'vy' } = åker hela vägen till en annan vy. Glidningar landar på ett slag.
const V = (x, y, d, o = {}) => () => { const a = (o.v ?? 1.2) * PI / 180; return [v3(x + d * Math.sin(a), y + (o.dy ?? 0.1), d * Math.cos(a)), v3(x, y, 0), 30]; };
const VY = { himmel: V(0, 2.0 + HIM, 1.75, { v: 0, dy: -0.05 }), start: V(-0.22, 0.33, 1.35, { v: -3 }), rita1: V(0.09, 0.37, 1.66, { v: -5 }), hel: V(0.22, 0.48, 1.8, { v: -4 }), dorren: V(0.1, 0.34, 1.42, { v: 3 }),
  rita2: V(-0.08, 0.61, 2.3, { v: 5 }), topp: V(0.06, 0.5, 1.85, { v: -2 }), refr2: V(0.0, 0.4, 1.6, { v: -3 }), rita3: V(-0.7, 0.34, 1.5, { v: 5 }), rulla: V(-0.3, 0.44, 2.35, { v: -4 }), sol: V(0.5, 0.66, 2.3, { v: 2 }),
  knack: V(0.1, 0.31, 1.3, { v: -3 }), glipa: V(0.12, 0.3, 1.18, { v: 4 }), hus: V(0.15, 0.42, 1.6, { v: -2 }), solo: V(0, DGY + 0.3, 1.8, { v: -6, dy: 0.17 }), solo2: V(0, DGY + 0.3, 1.8, { v: 6, dy: 0.17 }),
  former: V(0, DGY + 0.25, 1.75, { v: -6, dy: 0.17 }), former2: V(0, DGY + 0.25, 1.75, { v: 6, dy: 0.17 }), par: V(-0.12, 0.33, 1.4, { v: 4 }), allt: V(0.3, 0.56, 2.25, { v: 5 }), tva: V(-0.1, 0.32, 1.3, { v: -4 }), grisN: V(GX + 0.05, 0.31, 1.1) };
// Stående short (01-formerna, 103.2–129.2): grisen hel i 'par', musen ovanför nedersta femtedelen i 'hel' och 'allt' (Sanna 2026-12-18)
// och alla tre formerna i bild i 'former' (Sanna 2026-12-18, 0:16: "this needs a bit work to fit")
const vid = f => () => { const v = f(); v[2] = 58; return v; };
if (SHORT) Object.assign(VY, { par: V(-0.33, 0.3, 1.95, { v: 4 }), hel: V(0.18, 0.36, 2.0, { v: -4 }), allt: V(0.22, 0.42, 2.4, { v: 5 }),
  former: vid(V(0, DGY + 0.25, 2.5, { v: -6, dy: 0.17 })), former2: vid(V(0, DGY + 0.25, 2.5, { v: 6, dy: 0.17 })) });   // vidare fov i stället för längre bort: bakom bottnens framkant syns kanten
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /glipa|grisN|knack/.test(n) ? 0.003 : 0.0015 });
// Raka klipp på slaget mellan sandlådan och tonbottnarna (Sanna 2026-12-15: "dont use circle transitions, just more simple cuts"). Bara slutet har kritringen
const KAMERA = [[0, 'himmel'], [4.4, 'start', 3.3, { v: 5, in: 0.95 }], [9.7, 'rita1', 1.3, { v: 10, in: 0.9 }], [20.67, 'solo', 'klipp', { v: 12, in: 0.9 }], [28.54, 'hel', 'klipp', { till: 'dorren' }],
  [35.4, 'rita2', 1.3, { v: -9, in: 0.985 }], [43.9, 'topp', 1.9, { v: 4, in: 0.96 }], [46.73, 'solo2', 'klipp', { v: -12, in: 0.9 }], [54.6, 'refr2', 'klipp', { v: 6, in: 0.95 }],
  [57.6, 'rita3', 1.8, { v: -10, in: 0.97 }], [71.4, 'rulla', 1.6, { v: 8, x: 0.45, in: 1 }], [82.3, 'sol', 1.6], [84.6, 'knack', 1.1, { till: 'glipa' }], [92.9, 'hus', 1.5, { v: 5 }],
  [SLAG[PAUS], 'former', 'klipp', { v: 12, in: 0.92 }], [SLAG[PAUS + 8], 'par', 'klipp', { till: 'hel' }], [105.72, 'former2', 'klipp', { v: -12, in: 0.92 }], [110.6, 'hel', 'klipp', { v: 9, in: 0.93 }], [116.3, 'former2', 'klipp', { v: 12, in: 0.9 }],
  [121.39, 'allt', 'klipp', { v: -9, in: 0.95 }], [131.85, 'tva', 1.1, { v: 8, in: 0.95 }], [140.4, 'hel', 1.8, { v: 9, in: 0.95 }], [147.9, 'grisN', 2.2]];
for (const [t, n, d, r] of KAMERA) { if (typeof d === 'number') KAM.glid(narmast(t + d) - d + FORE, d, n); else KAM.vy(t + FORE, n);
  if (r) { const h = KAM.VYER.at(-1), [v, a, hj, tx, ty] = h.fran, k = r.in ?? 0.965; h.till = r.till ? lage(...VY[r.till]().slice(0, 2), KAM.platser[h.mot]) : [v + (r.v ?? 1.2), a * k, ty + (r.y ?? 0) + (hj - ty) * k, tx + (r.x ?? 0), ty + (r.y ?? 0)]; } }
KAM.irisVid(150.8 + FORE, v3(GX, SIDA + 0.22, GZ), 440, { iris: [0, 1.0, 1.5, 2.5], len: true });
const PLAN = KAM.plan(DURATION);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/085-fyrkant-trekant-cirkel/sang.m4a', vol: 2.35 },
  // svaga effekter under sången, på samma tider som rörelserna
  ...KR.RIT.map(({ T }, i) => ({ t: T.rit[0] + FORE, fil: `assets/ljud/effekter/krita-ritar/krita-ritar-${i + 1}.m4a`, vol: 0.3, langd: T.rit[1] - T.rit[0], loop: true, fade: 0.3 })),
  ...[['duns/duns-1', ORD.titta1[1], 0.22], ...[...KOR.map(([a]) => a)].map((a, i) => [`pop/pop-${1 + i % 2}`, a, 0.14]), ...[...HOPP, SIST].map(([a], i) => [`hopp-mjuk/hopp-mjuk-${1 + i % 4}`, a, 0.22]),
    ['duns/duns-2', ORD.tak, 0.3], ['klapp/klapp-1', ORD.ingaHorn[0] + 0.2, 0.16], ['rull/rull-1', ORD.rulla[0], 0.18], ['studs/studs-1', 82.6, 0.2], ['tindra/tindra-1', ORD.sol, 0.22], ...ORD.knacka.map((a, i) => [`knack/knack-${1 + i % 3}`, a + 0.1, 0.35]), ['mus-nyfiken/mus-nyfiken-1', ORD.huset + 0.2, 0.16], ['hopp-mjuk/hopp-mjuk-4', ORD.mus, 0.2], ['mus-fniss-kort/mus-fniss-kort-1', ORD.mus + 1.0, 0.2]]
    .map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))] });
