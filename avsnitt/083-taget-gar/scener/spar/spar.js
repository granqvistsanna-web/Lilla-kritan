// 083 Tåget går: Kritans musik (format/kritans-musik.md), sorten "vi åker". Landet rullar åt vänster och tåget står nästan still, som i 082 (landet.js är förlagan).
// KÖRPROVET: bara körningen och refräng 1 (sångtid 8,7–21). Stationen, lammet, backen, introt och slutet byggs när körprovet är godkänt.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG, REFR } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE;
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));
const SL = (s, n) => SLAG[SLAG.findIndex(a => Math.abs(a - s) < 0.02) + n];   // n slag efter slaget s

// ---- vägen: FART [tid, enheter/s], vag(s) = hur långt tåget kört ----
const FART = [[8.2, 0], [10.4, 0.46], [SANG, 0.46]];
const STEG = 1 / 60, SUMMA = [0], fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= (SANG + 2) / STEG; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };

// ---- landet: remsor som rullar. Bilden speglas i varje skarv (MirroredRepeat) ----
const BRED = 14, remsor = [], TZ = 0.03;
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m, transparent: !!o.genom })); scen.add(p); return p; };
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 2.5); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, 0.1); g.receiveShadow = true; }
// rälsen: grusbädd, 20 sliprar per ruta (halva avståndet i varje kant, så att speglingen ger jämna mellanrum) och två skenor. Hjulen står på den främre
const SPARV = 0.2, BADD = 0.36;
{ const W = 2048, H = 264, c = duk(W, H), x = c.getContext('2d'), py = H / BADD, N = 20, dx = W / N, rund = (a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  const form = e => { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, 18 - e + 5 * Math.cos(Math.PI * i / W * 8)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, H - 18 + e + 5 * Math.cos(Math.PI * i / W * 10)); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, ['#CDBFA9', '#DDD1BD', '#B8A88F']), 0, 0); x.restore();
  const tra = krit(W, H, ['#96683F', '#AD7C50', '#7E5430']);
  for (let i = 0; i < N; i++) { const a = (i + 0.5) * dx - 20, v = 3 * Math.sin(i * 2.4); rund(a - 5, 25 + v, 50, H - 50, 12, '#FFFDF6'); x.save(); x.beginPath(); x.roundRect(a, 30 + v, 40, H - 60, 9); x.clip(); x.drawImage(tra, 0, 0); x.restore(); }
  for (const z of [-SPARV / 2, SPARV / 2]) { const y = H / 2 + z * py; x.fillStyle = '#FFFDF6'; x.fillRect(0, y - 14, W, 28); x.fillStyle = '#7C8187'; x.fillRect(0, y - 10, W, 20); x.fillStyle = '#A9AEB4'; x.fillRect(0, y - 8, W, 6); }
  const g = remsa(c, 2.1, BADD, { genom: true }); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA + 0.0012, TZ + 0.02 - SPARV / 2); g.receiveShadow = true; }
// kullarna ur 082: silhuetten är cosinus med lutning 0 i båda ändar, så att spegelskarven blir mjuk
for (const [farg, k, z, hojd, rutaB, a, b] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -1.75, 0.95, 3.4, 0.17, 0.05], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -1.4, 0.72, 2.6, -0.12, 0.06], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -1.02, 0.42, 2.1, 0.07, -0.04]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = djup(m.material.map); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#7CCDEB', '#97DAF1', '#63BEE0'], 0.5)), emissive: '#7CCDEB', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); h.receiveShadow = true; scen.add(h); }   // ljusare himmel än 082, så att det blåa tåget syns

// ---- saker som står i landet ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['28,52,18', 0.55, 0.26], mjuk: true });
const [T1, T2, T3, STAKET, BUSKE, HOBAL, VIT, MOLN1, MOLN2, SOL] = await Promise.all([...['trad-var-1', 'trad-var-2', 'trad-var-3', 'staket'].map(n => P + n + '.png'), RQ + 'blabarsbuske/cut/blabarsbuske.png', P + 'halmbal.png', '/assets/bakgrunder/vagen-saker/blomma-vit.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const LANDET = [[HOBAL, 0.2, 1.9, -0.5], [BUSKE, 0.2, 3.3, -0.46], [HOBAL, 0.2, 5.9, -0.5]];
for (let i = -2; i < 9; i++) LANDET.push([[T2, T1, T3][(i + 3) % 3], [0.78, 0.62, 0.7][(i + 3) % 3], 0.75 + i * 1.15 + 0.2 * Math.sin(i * 2.3), -0.7 - 0.08 * (i & 1)]);
for (const [a, n] of [[2.3, 6], [5.0, 5]]) for (let i = 0; i < n; i++) if (i % 5 !== 3) LANDET.push([STAKET, 0.2, a + i * 0.42, -0.4]);
for (let i = 0; i < 24; i++) if (i % 3 !== 1 || i > 9) LANDET.push([VIT, 0.07 + 0.03 * (i % 3) / 2, -1.6 + i * 0.47 + 0.12 * Math.sin(i * 5), i % 3 === 1 ? 0.44 + 0.03 * (i % 2) : -0.3 - 0.04 * (i % 2)]);
const SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), x0: x, vajar: m === VIT ? 0.06 : h > 0.5 ? 0.012 : 0 }));
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m))); o.castShadow = false; o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
const MOLNEN = [himlen(MOLN1, 0.24, -0.95, 1.1, -2.28, 0.03), himlen(MOLN2, 0.17, 0.2, 1.16, -2.29, 0.03), himlen(MOLN1, 0.2, 2.35, 1.1, -2.28, 0.03)], SOLEN = himlen(SOL, 0.36, 1.05, 1.1, -2.3).o;

// ---- tåget (taget-blatt ur 012): platta delar, foten på rälsen i origo. Riggens mått är i 1024-rutan, bilderna är 2048 ----
const RIGG = await (await fetch(RQ + 'taget-blatt/taget-blatt-rigg.json')).json(), TA = RQ + 'taget-blatt/cut/', PX = 0.5 / 735, BOTT = 843, TX = 0.34;
const tx = x => (x - 512) * PX, ty = y => (BOTT - y) * PX;
const del = (G, map, w, h, x, y, z) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const LOK = new THREE.Group(), VAGN = new THREE.Group(); scen.add(LOK, VAGN); LOK.name = 'loket'; VAGN.name = 'vagnen';
const HJUL = [];
for (const [G, n] of [[LOK, 'lok'], [VAGN, 'vagn']]) {
  for (const [d, z] of [['bak', 0], ['fram', 0.012]]) del(G, tex(await bild(`${TA}${n}-${d}.png`)), 1024 * PX, 1024 * PX, 0, ty(512), z);
  for (const [i, [cx, cy, r]] of RIGG[n].hjul.entries()) {   // hjulet skuret ur sin bild, med fem bultar så att snurret syns
    const R = Math.ceil(r * 2) + 3, c = duk(2 * R, 2 * R), x = c.getContext('2d'); x.drawImage(await bild(`${TA}${n}-hjul-${i}.png`), R - cx * 2, R - cy * 2);
    x.translate(R, R); x.fillStyle = '#84888C'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(R * 0.64 * Math.cos(v), R * 0.64 * Math.sin(v), R * 0.075, 0, 7); x.fill(); }
    HJUL.push({ m: del(G, tex(c), c.width / 2 * PX, c.height / 2 * PX, tx(cx), ty(cy), 0.017), r: r * PX }); } }
// kopplingsstången mellan lokets hjul: går runt med dem men ligger alltid rak, det är den som gör tåget till ett ånglok
const VEV = 0.5 * RIGG.lok.hjul[0][2], [HA, HB] = [RIGG.lok.hjul[0], RIGG.lok.hjul[2]], STANG = (() => { const b = HB[0] - HA[0] + 50, h = 44, c = duk(2 * b, 2 * h), x = c.getContext('2d'); x.scale(2, 2);
  for (const [e, f] of [[2, '#FFFDF6'], [7, '#F2B632']]) { x.fillStyle = f; x.beginPath(); x.roundRect(e, e + 3, b - 2 * e, h - 2 * e - 6, 20); x.fill(); } x.fillStyle = '#B97F16'; for (const X of [25, b / 2, b - 25]) { x.beginPath(); x.arc(X, h / 2, 7, 0, 7); x.fill(); }
  return del(LOK, tex(c), b * PX, h * PX, 0, 0, 0.022); })();
const VAGNX = (103.5 + 22 - 933.5) * PX;   // krokarna går i varandra
const skuggor = [[LOK, 0.56], [VAGN, 0.54]].map(([G, w]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { f, G }; });
// rökpuffarna (082): en på varje handling i refrängen, två per rad
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#E6E9ED', '#F5F7F9', '#D3D9E0']), 0, 0); x.restore(); return tex(c); })();
// refrängens handlingar: rad 1–3 tuff på slag 1 och 2, rad 4 tut på samma slag
const TUFF = REFR.flatMap(r => r.slice(0, 3).map(a => [a, SL(a, 1)])), TUT = REFR.map(r => [r[3], SL(r[3], 1)]), PUFFAR = [...TUFF, ...TUT].flat().sort((a, b) => a - b);
const PUFF = Array.from({ length: 4 }, () => { const m = del(scen, ROK, 0.18 / 0.9, 0.18, 0, 0, 0); m.castShadow = false; return m; });

// ---- musen i loket: kort mellan lokets baksida och framsida, benen och svansen gömda i karet ----
const L = await v2rigg('musen-mille'), FOT = 924, MH = 0.36, G = L.figur(512, FOT, 1, $('figurer'));
VB.h = 1500; const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 103, hojd: MH, blink: 31, kontakt: false }), { m: mus, BL } = FIG; mus.name = 'musen';
L.rita(G, L.NEUTRAL, L.POSE0);
const arm = (s, i) => Math.max(0, ...TUFF.map(r => bump(r[i] - 0.28, r[i] + 0.5, s, 0.26))), tut = s => Math.max(0, ...TUT.flat().map(a => bump(a - 0.2, a + 0.42, s, 0.18)));
const sving = s => Math.max(0, ...TUFF.map(r => bump(SL(r[0], 2) - 0.2, SL(r[0], 2) + 0.6, s, 0.3))) - Math.max(0, ...TUFF.map(r => bump(SL(r[0], 3) - 0.2, SL(r[0], 3) + 0.6, s, 0.3)));   // "tåget" åt ena sidan, "går" åt andra
function musen(s) {
  const kor = k01(fart(s) / 0.4), g = gunga(s), a = arm(s, 0), b = arm(s, 1), v = sving(s), u = Math.max(0, ...TUT.map(r => bump(r[0] - 0.45, r[1] + 0.75, s, 0.3))), d = tut(s), glad = Math.max(a, b, u) > 0.5;
  let f = { ...L.blanda('glad', 'ivrig', glad ? 1 : 0), armar: [0, 0], titt: [8 * kor + 5 * v, u > 0.3 ? -8 : 0] }, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, s + FORE);
  Object.assign(p, { armar: [lerp(16, 116, a), lerp(16, lerp(116, 134 - 26 * d, u), Math.max(b, u))],   // armarna bakom kroppen, högt. Tut: högerarmen uppe och drar ner visslan på varje tut
    armY: -135 * Math.max(a, b, u), luta: 1.4 * g * kor + 6 * v - 3 * a + 3 * b - 3 * u, boj: 1.8 * gunga(s, 2, -0.08) * kor, strack: -0.018 * ner(s) ** 2 * kor + 0.02 * Math.max(a, b) - 0.035 * d, rikt: 0.2 * kor + 0.2 * v });
  const o = 4 * gunga(s, 2, -0.25) * kor + 5 * v; p.oron = [-o, o];
  return [renaOgon(BL, f, s + FORE, true), p];
}

// ---- bildrutan ----
const { ljus } = ljuset(scen), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
async function bildruta(t) {
  const s = t - FORE, o = vag(s), kor = k01(fart(s) / 0.4), gupp = (d = 0) => 0.004 * (1 - ner(s - d)) ** 2 * kor;
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  SAKER.forEach((k, i) => { const x = k.x0 - o; k.m.visible = Math.abs(x) < 4.5; k.m.position.x = x; k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13); k.m.position.y = k.y + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) { k.flik.visible = k.m.visible; k.flik.position.x = x; } });
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = x - o * k * 0.33 - 0.003 * s); SOLEN.rotation.z = 0.05 * gunga(s);
  LOK.position.set(TX + 0.015 * Math.sin(s * 0.7) * kor, SIDA + 0.002 + gupp(), TZ); LOK.rotation.z = 0.004 * gunga(s, 1) * kor;
  VAGN.position.set(LOK.position.x + VAGNX, SIDA + 0.002 + gupp(0.09), TZ - 0.002); VAGN.rotation.z = 0.005 * gunga(s - 0.09, 1) * kor;
  for (const h of HJUL) h.m.rotation.z = -o / h.r;   // rullar lika långt som rälsen flyttas
  { const v = -o / HJUL[0].r; STANG.position.set((tx(HA[0]) + tx(HB[0])) / 2 + VEV * PX * Math.cos(v), ty(HA[1]) + VEV * PX * Math.sin(v), 0.022); }
  LOK.updateMatrixWorld(true); mus.position.copy(LOK.localToWorld(v3(tx(405), ty(675), 0.006))); mus.rotation.z = LOK.rotation.z;
  const [f, p] = musen(s); L.rita(G, f, p); G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => e.setAttribute('display', 'none'));
  { const topp = LOK.localToWorld(v3(tx(751), ty(200), 0)); PUFF.forEach((m, j) => { const a = PUFFAR.filter((_, i) => i % 4 === j).findLast(q => s >= q - 0.04 && s < q + 1.9), u = a == null ? -1 : (s - a + 0.04) / 1.94;   // upp ur skorstenen, växer och driver bakåt bakom loket
    const stl = u < 0 ? 0 : (0.45 + 0.75 * mjuk(u)) * k01(u * 10) * (1 - mjuk((u - 0.72) / 0.28)); m.visible = stl > 0.08; if (!m.visible) return;
    m.position.set(topp.x - 0.4 * u * u * kor, topp.y + 0.2 * (1 - (1 - u) ** 1.7), TZ - 0.014 - 0.004 * j); m.scale.setScalar(stl); m.rotation.z = 0.4 * u; }); }
  for (const { f: q, G: g } of skuggor) { q.position.set(g.position.x, SIDA + 0.0024, TZ + 0.02); }
  scen.updateMatrixWorld(true); await FIG.textur(t); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: klipp på radens början i körningen (tåget står kvar i bild), som 082 ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];
const VY = { hel: V(-0.06, 0.38, 2.1, { dy: 0.22 }), kor: V(0.0, 0.33, 1.75), hjul: V(0.3, 0.135, 0.62, { dy: 0.05 }), forare: V(0.33, 0.34, 1.05, { dy: 0.08 }) };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /forare|hjul/.test(n) ? 0.004 : 0.002 });
for (const [t, n, d] of [[-FORE, 'hel'], [ORD.hjulen - 0.3, 'hjul'], [REFR[0][0] - 0.3, 'kor'], [REFR[0][1] - 0.25, 'hjul'], [SL(REFR[0][1], 2) - 0.2, 'forare', 1.2], [REFR[0][3] - 0.25, 'hel']]) d ? KAM.glid(t + FORE, d, n) : KAM.vy(t + FORE, n);
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/083-taget-gar/sang.mp3', vol: 2.1 }] });   // 1,4 dB starkare inspelad än 082 (2,5)
