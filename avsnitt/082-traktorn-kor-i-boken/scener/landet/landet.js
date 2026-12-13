// 082 Traktorn kör: musikvideo i samma papperskort, ljus och skuggor som Kritans bok, men utan bok (Sanna 2026-12-13: "kritans bok style but no book").
// Landet fyller hela bilden och rullar åt vänster; traktorn står nästan still. s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { FORE, SANG, ORD, SLAG } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE;
// ---- takten: slag(s) = vilket slag vi är på (ur de uppmätta slagen), ner(s) = 1 på slaget ----
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));

// ---- vägen: FART [tid, enheter/s], vag(s) = hur långt traktorn kört ----
const FART = [[17.5, 0], [19.6, 0.46], [SANG, 0.46]];
const STEG = 1 / 60, SUMMA = [0]; const fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= SANG / STEG + 2; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };

// ---- landet: remsor som rullar. Bilden speglas i varje skarv (MirroredRepeat), så att ingen skarv syns ----
const BRED = 14, remsor = [];
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m, transparent: !!o.genom })); scen.add(p); return p; };
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 2.5); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, 0.1); g.receiveShadow = true; }
const VZ = 0.03, VB_ = 0.4;   // vägens mitt och bredd
{ const W = 2048, H = 300, c = duk(W, H), x = c.getContext('2d');
  const form = e => { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, 22 - e + 5 * Math.cos(Math.PI * i / W * 6)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, H - 22 + e + 5 * Math.cos(Math.PI * i / W * 8)); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, ['#D2A673', '#E2BC8C', '#BC8E5C']), 0, 0);
  x.fillStyle = 'rgba(150,104,60,.28)'; for (const y of [104, 206]) { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, y - 15 + 3 * Math.cos(Math.PI * i / W * 10)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, y + 15 + 3 * Math.cos(Math.PI * i / W * 12)); x.fill(); }   // hjulspår
  for (let i = 0; i < 26; i++) { const u = (i * 0.7549 + 0.07) % 1, w = (i * 0.5698 + 0.2) % 1, r = 5 + 6 * ((i * 0.381) % 1); x.fillStyle = '#FFF6E4'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5 + 2.5, r + 2.5, 0, 0, 7); x.fill(); x.fillStyle = i % 3 ? '#B9A48C' : '#A58F78'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5, r, 0, 0, 7); x.fill(); }
  x.restore(); const g = remsa(c, 2.9, VB_, { genom: true }); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA + 0.0012, VZ); g.receiveShadow = true; }
// kullarna: silhuetten är cosinus med lutning 0 i båda ändar, så att spegelskarven blir mjuk
for (const [farg, k, z, hojd, rutaB, a, b, fas] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -1.75, 0.95, 3.4, 0.17, 0.05, 1], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -1.4, 0.72, 2.6, -0.12, 0.06, 1], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -1.02, 0.42, 2.1, 0.07, -0.04, 1]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = djup(m.material.map); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#3FB0DE', '#62C2E8', '#2C9FD0'], 0.5)), emissive: '#3FB0DE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); h.receiveShadow = true; scen.add(h); }

// ---- kort: saker som står i landet. [bild, höjd, x längs vägen, z] ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['28,52,18', 0.55, 0.26], mjuk: true });
const [T1, T2, T3, STAKET, BUSKE, LADA, HONA, VIT, HOBAL, MOLN1, MOLN2, SOL] = await Promise.all([...['trad-var-1', 'trad-var-2', 'trad-var-3', 'staket'].map(n => P + n + '.png'), RQ + 'blabarsbuske/cut/blabarsbuske.png', RQ + 'ladugard/cut/ladugard.png', RQ + 'hona-fyra/cut/hona-hel.png', '/assets/bakgrunder/vagen-saker/blomma-vit.png', P + 'halmbal.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const LANDET = [[LADA, 0.82, 0.62, -0.72], [HOBAL, 0.2, 1.32, -0.5], [HONA, 0.17, 3.55, -0.3], [BUSKE, 0.2, 3.95, -0.46]];
for (let i = 0; i < 12; i++) { const x = 1.9 + i * 1.15; LANDET.push([[T2, T1, T3][i % 3], [0.78, 0.62, 0.7][i % 3], x + 0.2 * Math.sin(i * 2.3), -0.66 - 0.08 * (i % 2)]); }
for (let i = 0; i < 14; i++) if (i % 5 !== 3) LANDET.push([STAKET, 0.2, 4.9 + i * 0.42, -0.36]);
for (let i = 0; i < 26; i++) LANDET.push([VIT, 0.07 + 0.03 * (i % 3) / 2, -0.9 + i * 0.47 + 0.12 * Math.sin(i * 5), i % 3 === 1 ? 0.36 + 0.03 * (i % 2) : -0.24 - 0.04 * (i % 2)]);
for (const x of [-1.0, -2.1]) LANDET.push([x < -2 ? T1 : T3, 0.68, x, -0.66]);
const SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), x0: x, vajar: m === VIT ? 0.06 : h > 0.5 && m !== LADA ? 0.012 : 0, hona: m === HONA }));
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m))); o.castShadow = false; o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
const MOLNEN = [himlen(MOLN1, 0.24, -0.95, 1.1, -2.28, 0.03), himlen(MOLN2, 0.17, 0.3, 1.16, -2.29, 0.03), himlen(MOLN1, 0.2, 2.1, 1.1, -2.28, 0.03)], SOLEN = himlen(SOL, 0.36, 1.25, 1.08, -2.3).o;

// ---- traktorn och släpet: platta delar i var sin grupp, foten (marken) i origo. px = traktorns bildpunkter ----
const PX = 0.5 / 735, TX = 0.2, TZ = VZ, hjulC = (i, r) => {   // hjulet i egen duk med klackar och bultar (014 v2), så att snurret syns
  const n = Math.ceil(r * 2), c = duk(i.width, i.height), x = c.getContext('2d'), m = i.width / 2; x.drawImage(i, 0, 0); x.translate(m, i.height / 2);
  x.fillStyle = 'rgba(61,59,58,.75)'; for (let j = 0; j < 16; j++) { const v = j * Math.PI / 8; x.beginPath(); for (const [q, d] of [[0.8, -0.09], [0.955, -0.04], [0.955, 0.14], [0.8, 0.09]]) x.lineTo(q * r * Math.cos(v + d), q * r * Math.sin(v + d)); x.fill(); }
  const nav = r * 0.4; x.fillStyle = '#8E8E8A'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(0.58 * nav * Math.cos(v), 0.58 * nav * Math.sin(v), nav * 0.12, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, nav * 0.24, 0, 7); x.fill(); return c; };
const del = (G, map, w, h, x, y, z) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const TRAK = new THREE.Group(), SLAP = new THREE.Group(); scen.add(TRAK, SLAP); TRAK.name = 'traktorn'; SLAP.name = 'släpet';
const TR = RQ + 'traktor-gron-v2/cut/', BOTT = 877, MITT = 525, tx = x => (x - MITT) * PX, ty = y => (BOTT - y) * PX;
for (const [n, z] of [['traktor-bak', 0], ['traktor-fram', 0.012]]) del(TRAK, tex(await bild(TR + n + '.png')), 1024 * PX, 1024 * PX, tx(512), ty(512), z);
const klippR = (i, cx, cy, r) => { const c = duk(2 * r + 4, 2 * r + 4), x = c.getContext('2d'); x.drawImage(i, r + 2 - cx, r + 2 - cy); return c; };
const HJUL = [];
for (const [n, cx, cy, r] of [['hjul-bak', 290.9, 690.5, 186.5], ['hjul-fram', 800.8, 753.9, 119.1]]) { const c = hjulC(klippR(await bild(TR + n + '.png'), cx, cy, r + 14), r); HJUL.push({ m: del(TRAK, tex(c), c.width * PX, c.height * PX, tx(cx), ty(cy), 0.017), r: r * PX }); }
// släpet (slap-rott): skalan ur skissen, flaket framför morötterna
const SRIGG = await (await fetch(RQ + 'slap-rott/slap-rott-rigg.json')).json(), [SW, SH] = SRIGG.storlek, SP = 720 * PX / SW, sx = x => (x - SW / 2) * SP, sy = y => (SH - 9 - y) * SP, SLAPX = tx(165) - SW * SP / 2;
del(SLAP, tex(await bild(RQ + 'slap-rott/cut/slap.png')), SW * SP, SH * SP, 0, sy(SH / 2), 0.012);
for (const [cx, cy, r] of SRIGG.hjul) { const c = hjulC(await bild(RQ + 'slap-rott/cut/slap-hjul.png'), r); HJUL.push({ m: del(SLAP, tex(c), c.width * SP, c.height * SP, sx(cx), sy(cy), 0.02), r: r * SP }); }
const MOROT = await lad(RQ + 'morot/cut/morot-staende-2.png'), KANTEN = sy(60);
const MOROTTER = [[255, 12, 0], [315, -9, -1], [235, 7, 1], [325, -5, -1], [265, 10, 0], [225, -11, 1]].map(([h, v, l], i) => { const H = h * PX, m = del(SLAP, MOROT, H * MOROT.image.width / MOROT.image.height, H, sx(250 + i * 208), KANTEN + 0.06 * H, 0.004 - 0.003 * (1 - l) - 0.0004 * i); return { m, v: v * Math.PI / 180, y: m.position.y, i }; });
const skuggor = [[TRAK, 0, 0.62], [SLAP, -0.02, 0.5]].map(([G, dx, w]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { f, G, dx }; });
// avgaspuffarna, en på varje "brum"
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#DDE1E6', '#EEF1F4', '#CBD1D9']), 0, 0); x.restore(); return tex(c); })();   // egen rund puff, så att röken inte ser ut som ett moln
const PUFF = Array.from({ length: 2 }, () => del(scen, ROK, 0.12 / 0.9, 0.12, 0, 0, 0)); for (const m of PUFF) m.castShadow = false;

// ---- kaninen i sätet: kort mellan traktorns baksida och framsida, benen och svansen gömda i karet ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER, TOPP = 31, MH = 505 * PX, G = L.figur(512, FOT, 1, $('figurer'));
VB.h = 1500; const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, kontakt: false }), { m: kanin, BL } = FIG; kanin.name = 'kaninen';
L.rita(G, L.NEUTRAL, L.POSE0); TRAK.add(kanin);
const iRefr = s => ORD.kor.findIndex(([a], i) => s >= a - 0.4 && s < ORD.brum[i][1] + 1.9);
// lutar sig: vänster på första "kör", höger på andra, rak på "traktorn kör" (ingen ratt, Sanna 2026-12-13)
const sving = s => { let r = 0; ORD.kor.forEach(([a, b]) => { r += -bump(a - 0.15, b - 0.05, s, 0.3) + bump(b - 0.15, b + 0.85, s, 0.3); }); return r; };
const brum = s => Math.max(0, ...ORD.brum.flat().map(a => bump(a - 0.05, a + 0.45, s, 0.14)));
function kaninen(s) {
  const r = sving(s), b = brum(s), kor = k01(fart(s) / 0.4), i = iRefr(s), g = gunga(s);
  let f = { ...L.blanda('glad', 'ivrig', i >= 0 ? Math.max(b, 0.0) > 0.5 ? 1 : 0 : 0), titt: [13 * lerp(0.3, 1, kor) + 4 * r, 0], armar: [0, 0] }, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, s + FORE);
  Object.assign(p, { fram: [1, 1], armar: [-100 + 8 * r, -100 - 8 * r], klapp: 70, armY: 45, luta: 1.6 * g * kor + 8 * r, boj: 2.2 * gunga(s, 2, -0.08) * kor, strack: -0.02 * ner(s) ** 2 * kor + 0.03 * b, rikt: 0.25 * kor + 0.35 * r });
  const o = 5 * gunga(s, 2, -0.25) * kor + 6 * r; p.oron = [-o + 4 * kor, o + 4 * kor];
  return [renaOgon(BL, f, s + FORE), p];
}

// ---- bildrutan ----
const { ljus } = ljuset(scen), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
async function bildruta(t) {
  const s = t - FORE, o = vag(s), kor = k01(fart(s) / 0.4), gupp = (d = 0) => 0.0055 * (1 - ner(s - d)) ** 2 * kor;
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  SAKER.forEach((k, i) => { const x = k.x0 - o; k.m.visible = Math.abs(x) < 4.5; k.m.position.x = x; k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13) + (k.hona ? -0.08 * ner(s) ** 4 : 0); k.m.position.y = k.y + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) { k.flik.visible = k.m.visible; k.flik.position.x = x; } });
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = x - o * k - 0.01 * s); SOLEN.rotation.z = 0.05 * gunga(s);
  TRAK.position.set(TX + 0.02 * Math.sin(s * 0.7) * kor, SIDA + gupp(), TZ); TRAK.rotation.z = 0.008 * gunga(s, 1) * kor;
  SLAP.position.set(TRAK.position.x + SLAPX, SIDA + gupp(0.09), TZ - 0.002); SLAP.rotation.z = 0.01 * gunga(s - 0.09, 1) * kor;
  for (const h of HJUL) h.m.rotation.z = -o / h.r;   // rullar lika långt som vägen flyttas
  for (const { m, v, y, i } of MOROTTER) { m.rotation.z = v + 0.05 * gunga(s - 0.12, 1, i * 0.4) * kor; m.position.y = y + 0.006 * Math.max(0, gunga(s - 0.12, 1, i * 0.3)) * kor; }
  for (const { f, G: g, dx } of skuggor) f.position.set(g.position.x + dx, SIDA + 0.0024, TZ + 0.02);
  { const alla = ORD.brum.flat(), topp = TRAK.localToWorld(v3(tx(752), ty(318), 0)); PUFF.forEach((m, j) => { const a = alla.filter((_, i) => i % 2 === j).findLast(q => s >= q - 0.05 && s < q + 1.35); m.visible = a != null; if (a == null) return; const u = (s - a + 0.05) / 1.4; // rakt upp förbi taket som en liten puff, växer och driver bakåt först ovanför det; bakom hela traktorn, så att den aldrig hamnar mellan dess lager
      const upp = 1 - (1 - k01(u)) ** 1.7, fri = mjuk((u - 0.45) / 0.45), stl = (0.42 + 0.14 * k01(u * 4) + 0.3 * fri) * k01(u * 12) * (1 - mjuk((u - 0.8) / 0.2));
      m.visible = stl > 0.12; m.position.set(topp.x + 0.022 * mjuk(u / 0.3) - 0.03 * fri, topp.y + 0.01 + 0.155 * upp, TZ - 0.012 - 0.004 * j); m.scale.setScalar(stl + 0.001); m.rotation.z = 0.3 * u; }); }
  const [f, p] = kaninen(s); L.rita(G, f, p); G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => e.setAttribute('display', 'none'));
  kanin.position.set(tx(488), ty(740), 0.006); scen.updateMatrixWorld(true);
  await FIG.textur(t); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran ----
const VY = { hel: () => [v3(0.02, 0.62, 2.05), v3(-0.06, 0.4, 0), 30], kor: () => [v3(0.0, 0.5, 1.72), v3(-0.07, 0.35, 0), 30], forare: () => [v3(0.3, 0.46, 1.02), v3(0.23, 0.37, 0), 30], hjul: () => [v3(0.02, 0.42, 1.22), v3(0.08, 0.35, 0), 30] };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /forare|hjul/.test(n) ? 0.004 : 0.002 });
KAM.vy(0, 'hel');
const [k, b] = [ORD.kor, ORD.brum]; for (const i of [0, 2, 4]) { KAM.vy(k[i][0] - 0.2 + FORE, 'kor'); KAM.vy(b[i][0] - 0.15 + FORE, 'hjul'); KAM.vy(k[i + 1][0] - 0.1 + FORE, 'forare'); KAM.vy(b[i + 1][0] - 0.15 + FORE, 'hel'); }
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, KAM.plan(DURATION), bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/082-traktorn-kor-i-boken/sang.m4a', vol: 2.5 }] });
