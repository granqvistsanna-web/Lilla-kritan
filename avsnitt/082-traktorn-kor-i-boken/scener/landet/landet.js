// 082 Traktorn kör: musikvideo i samma papperskort som Kritans bok, i neutralt dagsljus, men utan bok (Sanna 2026-12-13: "kritans bok style but no book").
// Landet fyller hela bilden och rullar åt vänster; traktorn står nästan still. s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, kortmotor, figurKort, renaOgon, ljuset, DAGSLJUS, djupskarpa, kamera, starta, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { FORE, SANG, ORD, SLAG } from '../../storyboard/takt.mjs';
import { svTid, enTid, EN_SV } from '../../storyboard/takt-en.mjs';
const EN = /[?&]en\b/.test(location.search);   // ?en (render.mjs --en): engelska sången, bilden räknas om med takt-en.mjs, den svenska filmen är orörd
// med ?en flyttas det som sjungs till de engelska orden (EN_SV, i svensk tid): kör-lutningar, puffar, morötter, backar, stopp, hurra och skutt
const E = EN ? EN_SV : null; if (EN) Object.assign(ORD, { kor: E.kor, brum: E.brum, titta: E.titta, stopp: E.stopp });
const SK0 = EN ? E.SK : 84, SK1 = EN ? E.SK : 91.6;   // kritringen in i dansen och ut ur den (engelska: ingen dans och inga ringar, hästen äter hela mellanspelet)

const SC = scenen(), { scen, cam } = SC; SC.R.localClippingEnabled = true; const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9;   // 0,9 s efter sången, så att slutringen hinner sluta sig lugnt
// ---- takten: slag(s) = vilket slag vi är på (ur de uppmätta slagen), ner(s) = 1 på slaget ----
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));

// ---- vägen: FART [tid, enheter/s], vag(s) = hur långt traktorn kört ----
const FART = [[17.5, 0], [19.6, 0.46], [37.6, 0.46], [39, 0.28], [47.4, 0.28], [49, 0.62], [51.4, 0.62], [53.2, 0.46], [60.4, 0.46], [63, 0], [EN ? SK1 : 92.2, 0], [EN ? E.KOR3 : 94, 0.46], [EN ? E.SAKTA : 103.4, 0.46], [ORD.stopp + 0.1, 0], [SANG, 0]];   // pölen långsamt, "ganska raskt" fortare, stopp vid stallet och hemma
const STEG = 1 / 60, SUMMA = [0]; const fart = s => { const i = FART.findLastIndex(a => a[0] <= s); if (i < 0) return 0; const [a, f] = FART[i], [b, g] = FART[i + 1] ?? [a + 1, f]; return lerp(f, g, mjuk((s - a) / (b - a))); };
for (let i = 1; i <= (SANG + 2) / STEG; i++) SUMMA.push(SUMMA[i - 1] + fart((i - 0.5) * STEG) * STEG);
const vag = s => { const i = Math.max(0, Math.min(SUMMA.length - 2, s / STEG)), j = Math.floor(i); return lerp(SUMMA[j], SUMMA[j + 1], i - j); };

const TX = 0.2, PX = 0.5 / 735;   // traktorns plats och skala
// två backar (Upp och ner, upp och ner): krönen under traktorn mitt emellan "upp" och "ner"
const [KR1, KR2] = EN ? E.KRON : [34.35, 36.75], BH = EN ? 0.036 : 0.045, BL_ = (vag(KR2) - vag(KR1)), B0 = TX + vag(KR1) - BL_ / 2, backe = x => x < B0 || x > B0 + 2 * BL_ ? 0 : BH * (1 - Math.cos(2 * Math.PI * (x - B0) / BL_)), djupet = z => mjuk((z + 1) / 0.6);
// Mark, kullar och himmel tar inte emot solens skugga: kontaktskuggan under varje sak räcker (Sanna 2026-12-13: "shadows are a bit double, both under object and cast to the side")
// ---- landet: remsor som rullar. Bilden speglas i varje skarv (MirroredRepeat), så att ingen skarv syns ----
const BRED = 14, remsor = [], MARK = [];
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB, ...(o.kort ? [1, 1] : [280, 24])), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m, transparent: !!o.genom })); scen.add(p); return p; };
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
{ const g = remsa(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040']), 3.2, 2.5); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA, 0.1); MARK.push(g); }
const VZ = 0.03, VB_ = 0.4;   // vägens mitt och bredd
{ const W = 2048, H = 300, c = duk(W, H), x = c.getContext('2d');
  const form = e => { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, 22 - e + 5 * Math.cos(Math.PI * i / W * 6)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, H - 22 + e + 5 * Math.cos(Math.PI * i / W * 8)); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, ['#D2A673', '#E2BC8C', '#BC8E5C']), 0, 0);
  x.fillStyle = 'rgba(150,104,60,.28)'; for (const y of [104, 206]) { x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, y - 15 + 3 * Math.cos(Math.PI * i / W * 10)); for (let i = W; i >= 0; i -= 16) x.lineTo(i, y + 15 + 3 * Math.cos(Math.PI * i / W * 12)); x.fill(); }   // hjulspår
  for (let i = 0; i < 26; i++) { const u = (i * 0.7549 + 0.07) % 1, w = (i * 0.5698 + 0.2) % 1, r = 5 + 6 * ((i * 0.381) % 1); x.fillStyle = '#FFF6E4'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5 + 2.5, r + 2.5, 0, 0, 7); x.fill(); x.fillStyle = i % 3 ? '#B9A48C' : '#A58F78'; x.beginPath(); x.ellipse(40 + u * (W - 80), 45 + w * (H - 90), r * 1.5, r, 0, 0, 7); x.fill(); }
  x.restore(); const g = remsa(c, 2.9, VB_, { genom: true }); g.rotation.x = -Math.PI / 2; g.position.set(0, SIDA + 0.0012, VZ); MARK.push(g); }
// kullarna: silhuetten är cosinus med lutning 0 i båda ändar, så att spegelskarven blir mjuk
for (const [farg, k, z, hojd, rutaB, a, b, fas] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], 0.12, -1.75, 0.95, 3.4, 0.17, 0.05, 1], [['#8FC07C', '#A3CF91', '#7DB16A'], 0.25, -1.4, 0.72, 2.6, -0.12, 0.06, 1], [['#6FB556', '#85C76C', '#5CA245'], 0.45, -1.02, 0.42, 2.1, 0.07, -0.04, 1]]) {
  const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(Math.PI * i / W) + b * Math.cos(3 * Math.PI * i / W)) * px;
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
  const m = remsa(q, rutaB, hojd, { k, kort: true }); m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.customDepthMaterial = djup(m.material.map); }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#3FB0DE', '#62C2E8', '#2C9FD0'], 0.5)), emissive: '#3FB0DE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }

// ---- kort: saker som står i landet. [bild, höjd, x längs vägen, z] ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['38,58,30', 0.34, 0.2], mjuk: true }); KSKUGGA.opacity = 1;   // mjuk och ljus, ingen svart kärna (Sanna 2026-12-14: "soften shadows")
const [T1, T2, T3, STAKET, BUSKE, LADA, HONA, VIT, HOBAL, MOLN1, MOLN2, SOL] = await Promise.all([...['trad-var-1', 'trad-var-2', 'trad-var-3', 'staket'].map(n => P + n + '.png'), RQ + 'blabarsbuske/cut/blabarsbuske.png', RQ + 'ladugard/cut/ladugard.png', RQ + 'hona-fyra/cut/hona-hel.png', '/assets/bakgrunder/vagen-saker/blomma-vit.png', P + 'halmbal.png', P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const LANDET = [[LADA, 0.82, 0.62, -0.72], [HOBAL, 0.2, 1.32, -0.5], [HONA, 0.17, 3.55, -0.3], [BUSKE, 0.2, 3.95, -0.46]];
const STALLET = vag(64) + 2.05, HEMMA = vag(110) + 1.0, fritt = x => (x < STALLET - 1.75 || x > STALLET + 0.75) && (x < HEMMA - 0.85 || x > HEMMA + 0.6), POLX = TX + (800.8 - 525) * PX + vag(ORD.plask);
LANDET.push([await lad(RQ + 'stall/cut/stall.png'), 0.76, STALLET, -0.55], [LADA, 0.82, HEMMA, -0.72], [HOBAL, 0.2, HEMMA + 0.78, -0.5], [HONA, 0.17, vag(50) + 1.1, -0.3], [BUSKE, 0.2, POLX + 0.75, -0.46], [HOBAL, 0.2, vag(57) + 0.9, -0.48]);
for (let i = 0; i < 28; i++) { const x = 1.9 + i * 1.15 + 0.2 * Math.sin(i * 2.3); if (fritt(x)) LANDET.push([[T2, T1, T3][i % 3], [0.78, 0.62, 0.7][i % 3], x, -0.66 - 0.08 * (i % 2)]); }
for (const [a, n] of [[4.9, 7], [B0 + 2 * BL_ + 0.4, 5], [vag(54), 8], [vag(98), 7]]) for (let i = 0; i < n; i++) if (i % 5 !== 3 && fritt(a + i * 0.42)) LANDET.push([STAKET, 0.2, a + i * 0.42, -0.36]);
for (let i = 0; i < 72; i++) LANDET.push([VIT, 0.07 + 0.03 * (i % 3) / 2, -0.9 + i * 0.47 + 0.12 * Math.sin(i * 5), i % 3 === 1 ? 0.36 + 0.03 * (i % 2) : -0.24 - 0.04 * (i % 2)]);
for (const x of [-1.0, -2.1]) LANDET.push([x < -2 ? T1 : T3, 0.68, x, -0.66]);
const SAKER = LANDET.map(([m, h, x, z], i) => ({ ...kort(m, h, x, z - 0.0017 * (i % 5)), x0: x, z0: z, vajar: m === VIT ? 0.06 : h > 0.5 && m !== LADA ? 0.012 : 0, hona: m === HONA }));
for (const { m, flik } of SAKER) { m.receiveShadow = false; flik?.scale.set(1.2, 1.7, 1); }   // traktorn och blommorna kastar inga hårda skuggor på träd och staket när de åker förbi
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m))); o.castShadow = false; o.customDepthMaterial = djup(m); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
const MOLNEN = [himlen(MOLN1, 0.24, -0.95, 1.1, -2.28, 0.03), himlen(MOLN2, 0.17, 0.3, 1.16, -2.29, 0.03), himlen(MOLN1, 0.2, 2.35, 1.1, -2.28, 0.03)], SOLEN = himlen(SOL, 0.36, 1.25, 1.08, -2.3).o;
// introt börjar uppe bland molnen (Sanna 2026-12-13: "zooming down from sky, maybe follow fia butterfly"). Närmare moln åker förbi fortare när kameran går ner
const INTROMOLN = [[MOLN1, 0.34, -1.05, 2.62, -1.9], [MOLN2, 0.3, 0.75, 2.75, -2.0], [MOLN1, 0.26, 0.62, 1.5, -1.2], [MOLN2, 0.2, -0.98, 1.56, -0.9], [MOLN1, 0.3, -0.1, 1.34, -1.5]].map(a => himlen(...a));

// ---- traktorn och släpet: platta delar i var sin grupp, foten (marken) i origo. px = traktorns bildpunkter ----
const TZ = VZ, hjulC = (i, r) => {   // hjulet i egen duk med klackar och bultar (014 v2), så att snurret syns
  const n = Math.ceil(r * 2), c = duk(i.width, i.height), x = c.getContext('2d'), m = i.width / 2; x.drawImage(i, 0, 0); x.translate(m, i.height / 2);
  x.fillStyle = 'rgba(61,59,58,.75)'; for (let j = 0; j < 16; j++) { const v = j * Math.PI / 8; x.beginPath(); for (const [q, d] of [[0.8, -0.09], [0.955, -0.04], [0.955, 0.14], [0.8, 0.09]]) x.lineTo(q * r * Math.cos(v + d), q * r * Math.sin(v + d)); x.fill(); }
  const nav = r * 0.4; x.fillStyle = '#8E8E8A'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(0.58 * nav * Math.cos(v), 0.58 * nav * Math.sin(v), nav * 0.12, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, nav * 0.24, 0, 7); x.fill(); return c; };
const del = (G, map, w, h, x, y, z) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const TRAK = new THREE.Group(), SLAP = new THREE.Group(); scen.add(TRAK, SLAP); TRAK.name = 'traktorn'; SLAP.name = 'släpet';
const TR = RQ + 'traktor-gron-v2/cut/', BOTT = 877, MITT = 525, tx = x => (x - MITT) * PX, ty = y => (BOTT - y) * PX;
// taket (framsidans px över y 300) ligger bakom kaninen, så att öronen inte går genom det när kaninen hoppar upp och ner
const delY = (i, a, b) => { const c = duk(1024, 1024); c.getContext('2d').drawImage(i, 0, a, 1024, b - a, 0, a, 1024, b - a); return tex(c); }, FRAM = await bild(TR + 'traktor-fram.png');
for (const [t, z] of [[tex(await bild(TR + 'traktor-bak.png')), 0], [delY(FRAM, 0, 300), 0.003], [delY(FRAM, 300, 1024), 0.012]]) del(TRAK, t, 1024 * PX, 1024 * PX, tx(512), ty(512), z);
const klippR = (i, cx, cy, r) => { const c = duk(2 * r + 4, 2 * r + 4), x = c.getContext('2d'); x.drawImage(i, r + 2 - cx, r + 2 - cy); return c; };
const HJUL = [];
for (const [n, cx, cy, r] of [['hjul-bak', 290.9, 690.5, 186.5], ['hjul-fram', 800.8, 753.9, 119.1]]) { const c = hjulC(klippR(await bild(TR + n + '.png'), cx, cy, r + 14), r); HJUL.push({ m: del(TRAK, tex(c), c.width * PX, c.height * PX, tx(cx), ty(cy), 0.017), r: r * PX }); }
// släpet (slap-rott): skalan ur skissen, flaket framför morötterna
const SRIGG = await (await fetch(RQ + 'slap-rott/slap-rott-rigg.json')).json(), [SW, SH] = SRIGG.storlek, SP = 720 * PX / SW, sx = x => (x - SW / 2) * SP, sy = y => (SH - 9 - y) * SP, SLAPX = tx(165) - SW * SP / 2;
del(SLAP, tex(await bild(RQ + 'slap-rott/cut/slap.png')), SW * SP, SH * SP, 0, sy(SH / 2), 0.012);
for (const [cx, cy, r] of SRIGG.hjul) { const c = hjulC(await bild(RQ + 'slap-rott/cut/slap-hjul.png'), r); HJUL.push({ m: del(SLAP, tex(c), c.width * SP, c.height * SP, sx(cx), sy(cy), 0.02), r: r * SP }); }
const MOROT = await lad(RQ + 'morot/cut/morot-staende-2.png'), KANTEN = sy(60);
// LAST: när moroten landar i släpet (en på varje "lasta på", den stora på "stora", den minsta på "små"); TAR: när hästen äter den
const LAST = EN ? E.LAST : [1.5, 5.2, 3.75, 7.4, 9.6, 8.4], TAG = [76.29, 78.14, 80.03, 81.92], GRUPP = [[5, 4], [3], [2, 1], [0]];
// TAG: hästen tar i på slaget, från höger till vänster i släpet: två små, den stora, två till, den sista (GRUPP, index i MOROTTER). Sedan tre tuggor (TUGG, s efter TAG) och blasten sist
const TUGG = [0.62, 0.93, 1.24], GRUPPAV = i => GRUPP.findIndex(g => g.includes(i)), steget = (e, a) => mjuk((e - a) / 0.1);
const MOROTTER = [[255, 12, 0], [295, -9, -1], [235, 7, 1], [350, -5, -1], [265, 10, 0], [180, -11, 1]].map(([h, v, l], i) => { const H = h * PX, m = del(scen, MOROT, H * MOROT.image.width / MOROT.image.height, H, 0, 0, 0); const pl = new THREE.Plane(v3(0, -1, 0), 9); m.material.clippingPlanes = [pl]; return { m, pl, v: v * Math.PI / 180, x: sx(250 + i * 208), y: KANTEN + 0.06 * H, H, z: 0.004 - 0.003 * (1 - l) - 0.0004 * i, i }; });
const skuggor = [[TRAK, 0, 0.62], [SLAP, -0.02, 0.5]].map(([G, dx, w]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.3, 0.2), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return { f, G, dx }; });
// vattenpölen på vägen och dropparna som stänker när hjulen kör i den
const plan2 = (c, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex(c), transparent: true })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scen.add(m); return m; };
const klump = (w, h, farg, e = 12) => { const c = duk(w, h), x = c.getContext('2d'), form = q => { x.beginPath(); for (let i = 0; i <= 80; i++) { const v = i / 80 * 2 * Math.PI, k = 1 + 0.05 * Math.sin(3 * v + 1) + 0.035 * Math.sin(5 * v); x.lineTo(w / 2 + (w * 0.44 - q) * k * Math.cos(v), h / 2 + (h * 0.42 - q) * k * Math.sin(v)); } x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(e); x.clip(); x.drawImage(krit(w, h, farg), 0, 0); x.restore(); return [c, x]; };
const [PC, px] = klump(900, 420, ['#4DB7E6', '#7BCFF0', '#36A3D6']); px.strokeStyle = 'rgba(255,255,255,.65)'; px.lineWidth = 9; px.lineCap = 'round'; for (const [a, b, w] of [[300, 150, 130], [560, 235, 170], [330, 300, 90]]) { px.beginPath(); px.moveTo(a - w / 2, b); px.quadraticCurveTo(a, b - 18, a + w / 2, b); px.stroke(); }
const POL = plan2(PC, 0.62, 0.27); POL.position.y = SIDA + 0.0022;
const DROPPE = (() => { const c = duk(120, 160), x = c.getContext('2d'), d = e => { x.beginPath(); x.moveTo(60, 8 - e); x.bezierCurveTo(70, 50, 108 + e, 70, 106 + e, 104); x.arc(60, 104, 46 + e, 0, Math.PI); x.bezierCurveTo(12 - e, 70, 50, 50, 60, 8 - e); x.fill(); }; x.fillStyle = '#FFFDF6'; d(6); x.fillStyle = '#5BC0EA'; x.save(); x.translate(60, 92); x.scale(0.84, 0.84); x.translate(-60, -92); d(0); x.restore(); return tex(c); })();
const DROPPAR = []; for (const [hx, w] of [[tx(800.8), 1], [tx(290.9), 1], [SLAPX + sx(1158.5), 0.6], [SLAPX + sx(409.5), 0.6]]) for (let i = 0; i < 9; i++) { const m = del(scen, DROPPE, 0.036, 0.048, 0, 0, 0); m.castShadow = false; const u = (i - 4) / 4, d = TX + hx; DROPPAR.push({ m, t0: 0, d, vx: 0.75 * u + 0.05, vy: w * (1.15 - 0.35 * u * u + 0.3 * Math.sin(i * 7.3)), z: 0.05 + 0.035 * (i % 3), k: 1.1 + 0.7 * ((i * 0.618) % 1) }); }
const nar = X => { let i = SUMMA.findIndex(v => v >= X); return i * STEG; };   // sångens tid när vägen är X lång
for (const d of DROPPAR) d.t0 = nar(POLX - d.d);
// moroten i tassen: spetsen mot hästen, en tugga på varje "mums"
// runda tuggmärken i kanten; moroten sitter i kaninens tass (HAND) och följer den, se iTassen()
const BITEN = [0, 1, 2].map(n => { const i = MOROT.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'destination-out'; if (n) { const y = i.height * (1 - 0.23 * n); x.fillRect(0, y + i.width * 0.1, i.width, i.height); for (const [q, r, d] of [[0.3, 0.17, 0.07], [0.53, 0.2, 0.02], [0.76, 0.17, 0.08]]) { x.beginPath(); x.arc(i.width * q, y + i.width * (d + 0.08), i.width * r, 0, 7); x.fill(); } } return tex(c); });
const HALL = 0.215, GREPP = 0.13 * HALL, HALLEN = BITEN.map(t => del(scen, t, HALL * MOROT.image.width / MOROT.image.height, HALL, 0, 0, 0)), HKLIPP = new THREE.Plane(v3(-1, 0, 0), 9); for (const m of HALLEN) m.material.clippingPlanes = [HKLIPP];
const HAND = v3(), [BET1, BET2] = ORD.mums, SLURP = [69.95, 70.5];   // tassen i världen (ur riggen varje bildruta); sista biten och blasten sugs in på "gott"
const HV = Math.PI / 2 + 0.2;   // morotens vinkel när den räcks fram, spetsen lite uppåt
const langs = n => GREPP + HALL / 2 - 0.23 * n * HALL;   // från tassen till morotens ände efter n tuggor
// smulorna: tre små morotsbitar per tugga, faller ner i släpet
const SMULA = (() => { const c = duk(64, 64), x = c.getContext('2d'), f = e => { x.beginPath(); for (let i = 0; i < 24; i++) { const v = i / 12 * Math.PI, q = (20 + e) * (1 + 0.14 * Math.sin(3 * v + 1)); x.lineTo(32 + q * Math.cos(v), 32 + q * 0.8 * Math.sin(v)); } x.fill(); }; x.fillStyle = '#FFFDF6'; f(8); x.fillStyle = '#F58A2C'; f(0); return tex(c); })();
const SMULOR = Array.from({ length: 9 }, (_, i) => { const m = del(scen, SMULA, 0.02, 0.02, 0, 0, 0); m.castShadow = false; return { m, b: Math.floor(i / 3), j: i % 3 }; });
const nyckel = (s, K) => { const i = Math.max(0, K.findLastIndex(a => a[0] <= s)), [a, p] = K[i], [b, q] = K[i + 1] ?? [a + 1, p]; return lerp(p, q, mjuk((s - a) / (b - a))); };
const KORGB = await bild(RQ + 'korg/cut/korg-v3-tunn.png'), MB = MOROT.image, KORGT = [0, 1, 2].map(n => { const c = duk(1024, 1160), x = c.getContext('2d'); x.drawImage(KORGB, 0, 136);   // morötterna ligger i korgen: bakom den främre kanten
  for (const [cx, v] of [[415, -0.2], [610, 0.18]].slice(0, n)) { x.save(); x.translate(cx, 640); x.rotate(v); x.drawImage(MB, -150, -400, 300, 300 * MB.height / MB.width); x.restore(); }
  x.beginPath(); x.moveTo(0, 636); x.lineTo(150, 636); x.quadraticCurveTo(512, 776, 874, 636); x.lineTo(1024, 636); x.lineTo(1024, 1160); x.lineTo(0, 1160); x.closePath(); x.clip(); x.drawImage(KORGB, 0, 136); return tex(c); });
const KORG = KORGT.map(t => { const m = del(scen, t, 0.24, 0.24 * 1160 / 1024, 0, 0, 0); return m; }), KORGY = SIDA + 0.24 * (1160 / 2 - 110 - 8) / 1024;
const KORGSK = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.12), KSKUGGA); KORGSK.rotation.x = -Math.PI / 2; KORGSK.renderOrder = 1; scen.add(KORGSK);
// avgaspuffarna, en på varje "brum"
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#DDE1E6', '#EEF1F4', '#CBD1D9']), 0, 0); x.restore(); return tex(c); })();   // egen rund puff, så att röken inte ser ut som ett moln
const PUFF = Array.from({ length: 2 }, () => del(scen, ROK, 0.12 / 0.9, 0.12, 0, 0, 0)); for (const m of PUFF) m.castShadow = false;

// ---- kaninen i sätet: kort mellan traktorns baksida och framsida, benen och svansen gömda i karet ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER, TOPP = 31, MH = 505 * PX, G = L.figur(512, FOT, 1, $('figurer'));
VB.h = 1500; const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, kontakt: false }), { m: kanin, BL } = FIG; kanin.name = 'kaninen';
L.rita(G, L.NEUTRAL, L.POSE0); 
const iRefr = s => ORD.kor.findIndex(([a], i) => s >= a - 0.4 && s < ORD.brum[i][1] + 1.9);
// lutar sig: vänster på första "kör", höger på andra, rak på "traktorn kör" (ingen ratt, Sanna 2026-12-13)
const sving = s => { let r = 0; ORD.kor.forEach(([a, b]) => { r += -bump(a - 0.15, b - 0.05, s, 0.3) + bump(b - 0.15, b + 0.85, s, 0.3); }); return r; };
const brum = s => Math.max(0, ...ORD.brum.flat().map(a => bump(a - 0.05, a + 0.45, s, 0.14)));
// var kaninen är: [från s, plats]. 'sate' = i sätet, annars [x, z] på marken. Hoppen (HOPP) går mellan sätet och marken framför traktorn
const LASTAR = [-0.74, TZ + 0.03], FRAMFOR = [TX - 0.02, TZ + 0.17], HOSHAST = [0.74, TZ + 0.06], BREDVID = [0.24, TZ + 0.17];
const HOPP3 = EN ? E.HOPP3 : [112.1, 112.95];   // hoppet ur traktorn hemma (engelska: landar på första "hop")
const PLATS = [[-9, LASTAR], [10.85, FRAMFOR], [12.0, 'sate'], [65.45, HOSHAST], [75.04, BREDVID], ...(EN ? [[E.UPP, 'sate']] : [[SK0, HOSHAST], [SK1, 'sate']]), [HOPP3[0], FRAMFOR], [114.5, HOSHAST]];
const HOPP = [[12.0, 12.85, FRAMFOR, 1], [65.45, 66.35, HOSHAST, 0], ...(EN ? [[E.UPP, E.UPP + 0.85, BREDVID, 1]] : []), [...HOPP3, FRAMFOR, 0]];   // [start, slut, marken, 1 = upp i sätet]
const iSatet = s => PLATS.findLast(a => s >= a[0])[1] === 'sate', SITS = () => TRAK.localToWorld(v3(tx(488), ty(740), 0.006));
const SKUTT = [73.76, 75.04], skutt2 = s => s > SKUTT[0] && s < SKUTT[1] ? Math.abs(Math.sin(Math.PI * (slag(s) - slag(SKUTT[0])))) : 0;   // två skutt i takt från hästen till släpet
const HURRA = EN ? E.HURRA : [109.6, 111.8], JUBEL = EN ? E.JUBEL : [113.28, 114.53], jubel = s => s > JUBEL[0] && s < JUBEL[1] ? Math.abs(Math.sin(Math.PI * (slag(s) - slag(JUBEL[0])))) : 0;   // hurra i sätet på "nu är vi hemma", sedan två glada skutt på marken
function kaninPlats(s) {   // [plats, i luften 0–1, u = 0 i sätet … 1 på marken]
  const h = HOPP.find(([a, b]) => s >= a && s < b), sits = SITS(), mk = SIDA + 0.004;
  if (s > SKUTT[0] && s < SKUTT[1]) { const u = (s - SKUTT[0]) / (SKUTT[1] - SKUTT[0]); return [v3(lerp(HOSHAST[0], BREDVID[0], u), mk + 0.055 * skutt2(s), lerp(HOSHAST[1], BREDVID[1], mjuk(u))), 0, 1]; }
  if (!h) { const q = PLATS.findLast(a => s >= a[0])[1]; return q === 'sate' ? [sits, 0, 0] : [v3(q[0], mk, q[1]), 0, 1]; }
  const [a, b, g, upp] = h, v = (s - a) / (b - a), u = upp ? 1 - v : v, topp = SIDA + 0.27;   // högt rakt upp, ut framför, sedan ner: fötterna går aldrig genom huven
  const y = u < 0.42 ? lerp(sits.y, topp, Math.sin(u / 0.42 * Math.PI / 2)) : lerp(topp, mk, ((u - 0.42) / 0.58) ** 2);
  return [v3(lerp(sits.x, g[0], mjuk((u - 0.3) / 0.7)), y, lerp(sits.z, g[1], mjuk((u - 0.3) / 0.22))), Math.sin(Math.PI * u), u];
}
const VINKAR = [[63.3, 65.25], [120.4, 128]], sats = s => Math.max(0, ...HOPP.map(([a, b]) => Math.max(bump(a - 0.4, a + 0.06, s, 0.2), bump(b - 0.05, b + 0.35, s, 0.14))));
// dansen (lk-figur 3c): tyngden landar på slaget, åt sidan och ner, öronen lite efter. Fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt.
const DANSER = [...(EN ? [] : [[84.1, SK1, 0]]), [114.5, 120.6, 1]], dans = s => Math.max(...DANSER.map(([a, b]) => bump(a, b, s, 0.45))), vikt = x => Math.sin(Math.PI / 2 * Math.cos(Math.PI * x));
function dansen(s) {
  const k = dans(s), D = DANSER.find(d => s < d[1] + 0.1) ?? DANSER.at(-1), x = slag(s), n = x - Math.ceil(slag(D[0])), S = vikt(x), E = vikt(x - 0.22), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const upp = mjuk(0.5 - 2.5 * Math.sin(Math.PI * n / 4));   // 0 = turas om, 1 = båda uppe, byts var fjärde slag
  const skutt = upp * Math.abs(Math.sin(Math.PI * n / 2)) ** 1.3;   // ett skutt på två slag, landar på slaget
  return { k, S, E, ner: ner * (1 - skutt), upp, skutt, dx: k * (0.016 * S - 0.045 * (1 - Math.cos(Math.PI * n / 4)) / 2 * (D[2] ? 0 : 1)), dy: k * (0.010 * (1 - ner) + 0.03 * skutt) };
}
function kaninen(s) {
  const r = sving(s), b = brum(s), kor = k01(fart(s) / 0.4), g = gunga(s), sits = iSatet(s) && !HOPP.some(([a, c]) => s >= a && s < c) ? 1 : 0, D = dansen(s), dn = D.k;
  const stor = bump(ORD.titta + 0.2, 42.4, s, 0.15), mums = bump(66.1, 71, s, 0.2), hopp = kaninPlats(s)[1], hur = Math.max(bump(...HURRA, s, 0.28), bump(JUBEL[0] - 0.15, JUBEL[1] + 0.05, s, 0.2));
  let f = { ...L.blanda('glad', stor > 0.5 ? 'forvanad' : 'ivrig', (b > 0.5 || stor > 0.5 || hopp > 0.2 || dn > 0.5 || hur > 0.4) ? 1 : 0), armar: [0, 0] }, p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  f.titt = [13 * lerp(0.3, 1, Math.max(kor, stor)) + 4 * r, 0];
  if (s < 10.85) f.titt = [12, 4]; if (s < 1.1) { const d = fiaPlats(s), k = mjuk((s - 0.5) / 0.5); f.titt = [lerp(60 * Math.max(-0.2, Math.min(0.2, d.x - LASTAR[0])), 12, k), lerp(-11, 4, k)]; }   // följer fjärilen med blicken
  if (s > 63 && s < 73.6) f.titt = [13, -3]; if (s >= 73.6 && s < SK0) f.titt = [-13, 0]; if (s > SK0 && s < SK1 || s > 114.5) f.titt = [6 + 4 * g, 0];
  [f, p] = L.vila(f, p, s + FORE);
  if (sits) Object.assign(p, { fram: [1, 1], armar: [-100 + 8 * r, -100 - 8 * r], klapp: 70, armY: 45 });
  Object.assign(p, { luta: 1.6 * g * kor * (1 - dn) + 3.5 * D.S * dn + 8 * r, boj: 2.2 * gunga(s, 2, -0.08) * kor * (1 - dn) + 3 * D.S * dn, strack: -0.02 * ner(s) ** 2 * kor * (1 - dn) - 0.034 * D.ner * dn + 0.03 * D.skutt * dn + 0.03 * b - 0.06 * sats(s) + 0.05 * hopp, rikt: 0.25 * kor + 0.35 * r });
  if (s < 10.85 && s > 0.6) { const k = Math.max(...LAST.map(a => bump(a - 0.75, a - 0.05, s, 0.22))); p.armar = [12, 20 + 75 * k]; p.rikt = 0.4; p.luta += 4 * k; }   // kastar upp moroten i släpet
  if (hopp > 0) p.armar = [70 * hopp, 70 * hopp];
  if (dn > 0) { const a = (1 + D.S) / 2, b = 1 - a; p.armar = [dn * lerp(lerp(14, 92, a), 96 + 9 * D.E, D.upp), dn * lerp(lerp(14, 92, b), 96 - 9 * D.E, D.upp)];
    p.bred = 0.02 * D.ner * dn; p.benY = [-26 * Math.max(0, D.S) * dn * (1 - D.upp), -26 * Math.max(0, -D.S) * dn * (1 - D.upp)]; p.ben = [6 * Math.max(0, D.S) * dn * (1 - D.upp), 6 * Math.max(0, -D.S) * dn * (1 - D.upp)]; p.rikt = 0.14 * D.E * dn; }
  if (mums > 0) {   // moroten: först intill kroppen, sträcks fram på "morot", ger efter lite för varje tugga, tassen ner när den är slut
    const fram = mjuk((s - ORD.morot + 0.35) / 0.5), ryck = bump(BET1 - 0.06, BET1 + 0.3, s, 0.12) + bump(BET2 - 0.06, BET2 + 0.3, s, 0.12), klar = mjuk((s - SLURP[1]) / 0.35);
    p.armar = [lerp(8, 60, klar), lerp(lerp(46, 84, fram) - 5 * ryck, 60, klar)]; p.rikt = 0.4 * (1 - klar); p.luta += 4 * fram * (1 - klar) + 1.5 * ryck; p.strack += 0.03 * klar * ner(s);
    f.titt = [13, lerp(3, -4, fram)]; }
  { const u = bump(ORD.mycket - 0.3, 73.9, s, 0.4); if (u > 0) { p.armar = [u * (82 + 10 * gunga(s)), 8 + 14 * u]; p.luta -= u * (4 + 2 * gunga(s)); p.rikt = -0.4 * u; f.titt = [lerp(13, -13, u), -1]; } }   // visar hästen alla morötterna i släpet
  { const k = skutt2(s); if (k > 0) { p.armar = [20 + 50 * k, 20 + 50 * k]; p.strack = 0.035 * k - 0.012; p.luta = -4; p.oron = [-8 * k, 8 * k]; p.rikt = -0.35; f.titt = [-13, 0]; } }
  if (s >= 75.04 && s < (EN ? E.UPP : SK0)) {   // hejar på hästen: gungar i takt, en arm upp för varje morot, båda för den sista
    const S = vikt(slag(s)), n = (1 + Math.cos(2 * Math.PI * slag(s))) / 2, hej = TAG.map((a, i) => EN && i > 2 ? 0 : bump(a + 0.2, a + 1.15, s, 0.25)), v = Math.max(hej[0], hej[2], hej[3]), h = Math.max(hej[1], hej[3]), q = EN ? mjuk((E.UPP - s) / 0.3) : 1;   // q: engelska, över i hoppet upp i sätet
    p.armar = [q * lerp(14, 96, v), q * lerp(14, 96, h)]; p.luta = 2.2 * S * q; p.boj = 1.8 * S * q; p.strack = q < 1 ? lerp(p.strack, -0.022 * n, q) : -0.022 * n + 0.03 * Math.max(v, h); p.rikt = -0.3; p.oron = [0, 0];
    f = { ...f, ...L.blanda('glad', 'ivrig', Math.max(v, h) > 0.5 ? 1 : 0), armar: [0, 0], titt: f.titt }; }
  if (hur > 0) {   // hurra: båda armarna högt bakom kroppen, viftar i takt
    const v = 97 + 12 * Math.cos(2 * Math.PI * slag(s));
    if (sits) { p.fram = [1 - hur, 1 - hur]; p.klapp = 70 * (1 - hur); p.armY = lerp(45, -55, hur); p.armar = [lerp(-100, v, hur), lerp(-100, v, hur)]; } else p.armar = [v * hur, v * hur];
    p.strack += 0.03 * hur * (1 - ner(s)); p.luta += 2.5 * hur * gunga(s, 1); }
  for (const [a, c] of VINKAR) if (s >= a && s < c) { const u = bump(a, c, s, 0.4), v = 100 + 18 * Math.sin(2 * Math.PI * 1.3 * (s - a));   // i sätet med höger arm (vänster göms av hjulhuset), på marken med vänster
    if (sits) { p.fram = [1, 1 - u]; p.klapp = 70 * (1 - u); p.armY = lerp(45, -55, u); p.armar = [-100, lerp(-100, v, u)]; } else { p.fram = [0, 0]; p.armar = [v * u, p.armar[1]]; } p.luta += (sits ? -5 : 2) * u; }
  const o = 5 * gunga(s, 2, -0.25) * Math.max(kor, s > 75.1 && s < SK0 ? 0.8 : 0) + 6 * r + 5 * hur * gunga(s, 1, 0.2); p.oron = [-o + 4 * kor, o + 4 * kor]; if (dn > 0) p.oron = [-7 * D.E * dn, 7 * D.E * dn];
  p.gom = p.armar.map((v, i) => p.fram[i] > 0.01 ? 0 : 0.16 * mjuk((v - 20) / 60));   // lyfta armar skjuts in lite, så att roten sitter bakom kroppen utan glipa (som 081)
  return [renaOgon(BL, f, s + FORE), p];
}

// ---- hästen (hast-fyra från 076): delarna på en duk, varje bildruta. Riggen tittar åt vänster; flip −1 = åt höger, byts bara vid klipp ----
const HH = 0.46, HR = await (await fetch(RQ + 'hast-fyra/hast-rigg.json')).json(), HI = Object.fromEntries(await Promise.all(HR.lager.map(async d => [d, await bild(RQ + 'hast-fyra/' + (d === 'body' ? HR.kropp : HR.delar[d].fil))])));
const HPX = HH / 870, HC = duk(1224, 1124), hq = HC.getContext('2d'), HT = tex(HC), HFOT = 930, HMITT = 512, [MX, MY, MW] = HR.mun, GR = Math.PI / 180;
const hast = new THREE.Mesh(new THREE.PlaneGeometry(1224 * HPX, 1124 * HPX).translate(0, (HFOT - 462) * HPX, 0), urklipp(HT)); skugga(hast); Object.assign(hast.material, { emissive: new THREE.Color('#fff'), emissiveMap: HT, emissiveIntensity: 0.2 }); hast.customDepthMaterial = djup(HT); hast.name = 'hästen'; scen.add(hast);
const hvrid = ([x, y], g) => { hq.translate(x, y); hq.rotate(g * GR); hq.translate(-x, -y); };
// benen ritas i kod (Sanna 2026-12-14: "polish horse legs"): ett mjukt böjt ben som smalnar av mot hoven, med kroppens bruna kontur. Hoven har en plats på marken
// och knät räknas ut därifrån (två leder), så att hoven står stilla på vägen medan den bär. Framknät böjs framåt, bakbenets has bakåt.
// Den vita kanten ritas bakom alla fyra benen på en gång, så att den aldrig skär tvärs över ett ben.
const HOFTEN = 648, KMITT = [520, 600], VRIST = 896, LAR = 138, SKEN = 114, HOVN = ['ben-1', 'ben-3', 'ben-2', 'ben-4'], fram4 = d => d === 'ben-3' || d === 'ben-4', nara = d => d === 'ben-2' || d === 'ben-4';
const BENFARG = [['#AC6A3C', '#B87546', '#9C5E34'], ['#C67F4C', '#D38D59', '#B8723F']].map(f => hq.createPattern(krit(512, 512, f, 0.5), 'repeat'));
function benlinje(d, { x: dx, lyft, vrid }, dy, lut) {   // skivor längs benet: [x, y, radie], och hovens plats
  const hx = HR.delar[d].vridpunkt[0], HOFT = HOFTEN + (hx - KMITT[0]) * Math.tan(lut * GR), fx = hx + dx, fy = VRIST - lyft + dy, a = fx - hx, b = fy - HOFT, L0 = Math.hypot(a, b), l = Math.min(L0, LAR + SKEN - 0.5), ux = a / L0, uy = b / L0;
  const u = (LAR * LAR - SKEN * SKEN + l * l) / (2 * l), h = Math.sqrt(Math.max(0, LAR * LAR - u * u)) * (fram4(d) ? 1 : -1), K = [hx + ux * u - uy * h, HOFT + uy * u + ux * h], F = [hx + ux * l, HOFT + uy * l];
  const mot = (p, q, n) => { const m = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / m * n, p[1] + (q[1] - p[1]) / m * n]; }, A = mot(K, [hx, HOFT], 46), B = mot(K, F, 46), S = [];
  const rad = v => v < 0.5 ? lerp(46, 33, mjuk(v * 2)) : lerp(33, 28, mjuk(v * 2 - 1));
  for (let i = 0; i <= 14; i++) S.push([lerp(hx, A[0], i / 14), lerp(HOFT, A[1], i / 14), rad(0.36 * i / 14)]);
  for (let i = 1; i <= 14; i++) { const t = i / 14, q = 1 - t; S.push([q * q * A[0] + 2 * q * t * K[0] + t * t * B[0], q * q * A[1] + 2 * q * t * K[1] + t * t * B[1], rad(lerp(0.36, 0.68, t))]); }
  for (let i = 1; i <= 10; i++) S.push([lerp(B[0], F[0], i / 10), lerp(B[1], F[1], i / 10), rad(lerp(0.68, 1, i / 10))]);
  return { S, F, v: vrid, nara: nara(d) };
}
const skivor = (S, e) => { hq.beginPath(); for (const [x, y, r] of S) { hq.moveTo(x + r + e, y); hq.arc(x, y, r + e, 0, 7); } hq.fill(); };
const hoven = ({ F, v }, e, f) => { hq.save(); hq.translate(...F); hq.rotate(v * GR); hq.beginPath(); hq.moveTo(-27, -4); hq.lineTo(27, -4); hq.lineTo(34, 29); hq.lineTo(-34, 29); hq.closePath(); hq.fillStyle = hq.strokeStyle = f; hq.lineJoin = 'round'; hq.lineWidth = 2 * e; hq.fill(); hq.stroke(); hq.restore(); };
function benen(hovar, dy, lut) {
  const B = HOVN.map(d => benlinje(d, hovar(d), dy, lut));
  for (const b of B) { hq.fillStyle = '#FFFDF8'; skivor(b.S, 15); hoven(b, 17, '#FFFDF8'); }
  for (const b of B) { hq.fillStyle = '#7E4A29'; skivor(b.S, 4); hoven(b, 5, '#3A261D'); hq.fillStyle = BENFARG[+b.nara]; hq.save(); hq.translate(b.F[0], b.F[1]); skivor(b.S.map(([x, y, r]) => [x - b.F[0], y - b.F[1], r]), 0); hq.restore(); hoven(b, 1.5, b.nara ? '#5E4032' : '#4E3428'); }
}
// trav: benen i diagonala par. Hoven följer marken bakåt när den bär (BAR av steget), lyfts och svingas fram i en båge; kroppen svävar lite mellan stegen.
// FAS = stegcyklerna, räknade ur hästens egen fart över marken (hfart), så att hovarna inte glider
const ikapp = s => { if (!EN) return 0; const u = k01((s - E.REFR3) / 2.6); return 1.3 * 6 * u * (1 - u) / 2.6; };   // engelska: hästen springer från släpet (1,3 bort) till sin plats före traktorn i början av refräng 3
const hfart = s => s > 64.9 && s < 66.5 ? 0.3 : s > GAR[0] && s < GAR[1] ? 0.9 * bump(...GAR, s, 0.7) : s > 92 && s < 104 ? fart(s) + 1.55 * k01((s - 101.5) / 2.2) + ikapp(s) : s > 114.3 && s < 116.3 ? 1.2 * (1 - k01((s - 114.3) / 1.9)) ** 1.5 : 0, GAR = [73.5, 75.75];
const TRAV = [0]; for (let i = 1; i <= (SANG + 2) / STEG; i++) TRAV.push(TRAV[i - 1] + STEG * Math.max(0.8, Math.min(2.5, hfart(i * STEG) / 0.3)));
// GALOPP när hästen springer (Sannas förlaga 2026-12-14, "horse running structure"): bortre bakbenet landar först, sedan det närmaste, bortre frambenet och sist det närmaste,
// och så svävar hon. Frambenen viks högt, bakbenen skjuter ifrån långt bakåt, kroppen gungar som en gunghäst. De korta kliven (till moroten, vid släpet) är i diagonala par.
const LANDAR = { 'ben-1': 0, 'ben-2': 0.14, 'ben-3': 0.25, 'ben-4': 0.42 }, galopp = s => s > GAR[0] && s < GAR[1] || s > 92 && s < 104 || s > 114.3 && s < 116.4;
function travet(s, gar) { const i = Math.max(0, s / STEG), j = Math.min(TRAV.length - 2, Math.floor(i)), c = lerp(TRAV[j], TRAV[j + 1], i - j), v = 2 * Math.PI * c, G = galopp(s), BAR = G ? 0.36 : 0.42;
  const takt = Math.max(0.8, Math.min(2.5, hfart(s) / 0.3)), A = Math.min(G ? 112 : 122, BAR / 2 * hfart(s) / takt / HPX) * gar;   // A: hoven går lika långt bakåt som vägen
  const dy = gar * (G ? -4 - 14 * Math.cos(v - 2 * Math.PI * 0.38) : -16 - 11 * Math.cos(2 * v - 2 * Math.PI * BAR)), lut = G ? 4 * gar * Math.cos(v - 2 * Math.PI * 0.17) : 0;
  return { v, dy, lut, G, hov: d => { const f = ((c - (G ? LANDAR[d] : d === 'ben-1' || d === 'ben-4' ? 0 : 0.5)) % 1 + 1) % 1, fr = fram4(d); if (f < BAR) return { x: A * (2 * f / BAR - 1), lyft: 0, vrid: 0 };
    const u = (f - BAR) / (1 - BAR), b = Math.sin(Math.PI * u ** 0.8); return { x: A * Math.cos(Math.PI * u) + (G ? 46 * gar * Math.sin(2 * Math.PI * u) : 0), lyft: (G ? fr ? 96 : 62 : fr ? 62 : 46) * b * gar, vrid: (fr ? G ? -70 : -42 : G ? -40 : -26) * Math.sin(Math.PI * Math.min(1, u * 1.15) ** 0.7) * gar }; } }; }
function ritaHast({ ben = [0, 0], trav = null, svans = 0, hg = 0, ned = 0, mu = 0, gl = 1, stora = 0, bl = 1, titt = 0 }) {
  hq.setTransform(1, 0, 0, 1, 0, 0); hq.clearRect(0, 0, 1224, 1124); hq.setTransform(1, 0, 0, 1, 100, 100 - (trav?.dy ?? 0));
  for (const d of HR.lager) { if (d.startsWith('ben')) { if (d === 'ben-1') benen(d => { const b = ben[d === 'ben-1' || d === 'ben-4' ? 0 : 1], fr = fram4(d), h = trav.hov(d); return { x: h.x - (fr ? 22 : 4) * b, lyft: h.lyft + (fr ? 58 : 44) * b, vrid: h.vrid + (fr ? -24 : -14) * b }; }, trav.dy, trav.lut); continue; }
    hq.save(); hvrid(KMITT, trav.lut);
    if (d === 'svans') { hq.translate(-45, 8); hvrid(HR.delar.svans.vridpunkt, svans); }
    else if (d === 'huvud') { hq.translate(0, ned); hvrid(HR.delar.huvud.vridpunkt, hg); }
    hq.drawImage(HI[d], 0, 0);
    if (d === 'huvud') {
      for (const [x, y, r] of HR.kinder) { const g = hq.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, HR.kind_farg + 'AA'); g.addColorStop(0.6, HR.kind_farg + '66'); g.addColorStop(1, HR.kind_farg + '00'); hq.fillStyle = g; hq.beginPath(); hq.ellipse(x, y, r, r * 0.78, 0, 0, 7); hq.fill(); }
      for (const [x0, y, r0] of HR.oga) { const r = r0 * (1 + 0.25 * stora), x = x0 + 6 * titt; hq.fillStyle = '#2B2523'; hq.beginPath(); hq.ellipse(x, y, r, Math.max(2, r * 1.12 * bl), 0, 0, 7); hq.fill(); if (bl > 0.5) { hq.fillStyle = 'rgba(255,255,255,.85)'; hq.beginPath(); hq.arc(x - r * 0.35, y - r * 0.4, r * 0.32, 0, 7); hq.fill(); } }
      hq.strokeStyle = hq.fillStyle = '#5A2E14'; hq.lineWidth = 5; hq.lineCap = hq.lineJoin = 'round'; hq.beginPath(); const w = MW * (1 + 0.25 * mu);
      if (mu > 0.05) { hq.moveTo(MX - w / 2, MY); hq.quadraticCurveTo(MX, MY + 42 * mu, MX + w / 2, MY); hq.closePath(); hq.fill(); } else { hq.moveTo(MX - w / 2, MY - 3); hq.quadraticCurveTo(MX, MY + 6 + 10 * gl, MX + w / 2, MY - 3); } hq.stroke(); }
    hq.restore(); }
  HT.needsUpdate = true;
}
// hästens plats: kikar fram bakom stallet, kliver ut åt vänster och fram till vägen och tuggar av moroten; äter ur släpet (bakom det, så att mulen går ner i flaket);
// dans; travar före traktorn och springer i förväg hem före "Sakta ner" (Sanna 2026-12-13: "no horse here"); kommer travande till dansen hemma
const VID = [1.2, TZ - 0.02], HVAG = [[61.4, [1.62, -0.66]], [62.9, [1.46, -0.66]], [64.9, [1.46, -0.66]], [65.7, [1.1, -0.66]], [66.5, VID]];
const MX0 = (MX - HMITT) * HPX, MY0 = (HFOT - MY) * HPX;   // munnen från hästens fot, huvudet i vila
// munnens plats i världen med huvudet sänkt (ned px) och vridet (hg grader)
const munnen = (x, y, flip, ned, hg) => { const [a, b] = HR.delar.huvud.vridpunkt, c = Math.cos(hg * GR), d = Math.sin(hg * GR), px = a + (MX - a) * c - (MY - b) * d, py = b + (MX - a) * d + (MY - b) * c + ned; return [x + flip * (px - HMITT) * HPX, y + (HFOT - py) * HPX]; };
// mums: avståndet från tassen till mulen. Ett kliv fram på varje tugga, tuggar, och sist blasten
const MULD = [[BET1 - 0.5, 0.25], [BET1 + 0.04, langs(1) - 0.004], [BET1 + 0.3, langs(1) + 0.03], [BET2 - 0.1, langs(1) + 0.02], [BET2 + 0.06, langs(2) - 0.004], [BET2 + 0.35, langs(2) + 0.025], [SLURP[0], 0.035], [SLURP[1], 0.03], [71.0, 0.07]];
// ur släpet: hästen kommer från höger bakom traktorn, huvudet över flaket. Mulen nere på TAG, moroten lyfts, tre tuggor, ett litet kliv till nästa
const SLX = g => TRAK.position.x + SLAPX + GRUPP[g].reduce((m, i) => m + MOROTTER[i].x, 0) / GRUPP[g].length, ataX = s => { let x = SLX(0); for (let g = 1; g < 4; g++) x = lerp(x, SLX(g), mjuk((s - TAG[g] + 0.55) / 0.4)); return x - MX0; };
const atKliv = s => Math.max(...TAG.slice(1).map(g => bump(g - 0.6, g - 0.1, s, 0.15)));
function hastPlats(s) {   // [x, z, flip, går]
  if (s > BET1 - 0.5 && s < 71.05) { const x = HAND.x + nyckel(s, MULD) - MX0; return [lerp(VID[0], x, mjuk((s - BET1 + 0.5) / 0.3)), VID[1], 1, 0.5 * (bump(BET1 - 0.45, BET1, s, 0.15) + bump(BET2 - 0.1, BET2 + 0.1, s, 0.08))]; }
  if (s > GAR[0] && s < SK0) { const u = (s - GAR[0]) / (GAR[1] - GAR[0]); return [lerp(VID[0], ataX(s), mjuk(u)), lerp(lerp(VID[1], TZ - 0.1, mjuk(u / 0.25)), TZ - 0.012, mjuk((u - 0.8) / 0.2)), 1, u < 1 ? bump(...GAR, s, 0.3) : 0.6 * atKliv(s)]; }   // travar bakom traktorn bort till släpet
  if (s < 74.9) { const dx = vag(63) - vag(s); if (s < 61.4) return [1.62 + dx, -0.66, 1, 0]; const i = HVAG.findLastIndex(a => a[0] <= s), [a, p] = HVAG[i], [b, q] = HVAG[i + 1] ?? [a + 1, p], u = mjuk((s - a) / (b - a)); return [lerp(p[0], q[0], u) + dx, lerp(p[1], q[1], u), 1, p !== q && i > 1 ? 1 : 0]; }
  if (s < SK1) return [VID[0] + 0.012 * dansen(s).S, VID[1], 1, 0];
  if (EN && s < E.REFR3 + 2.6) { const u = mjuk((s - E.REFR3) / 2.6); return [lerp(ataX(90), 0.94 + 0.02 * gunga(s, 4), u), TZ - 0.12, -1, k01(hfart(s) / 0.3)]; }   // engelska: från släpet, bakom traktorn och fram till sin plats före den
  if (s < 114.5) return [0.94 + 0.02 * gunga(s, 4) + 1.7 * k01((s - 101.5) / 2.2) ** 2, TZ - 0.12, -1, k01(hfart(s) / 0.3)]; return [lerp(VID[0] + 0.75, VID[0], 1 - (1 - k01((s - 114.3) / 1.9)) ** 2) + 0.012 * dansen(s).S * dans(s), VID[1], 1, k01(hfart(s) / 0.25)];
}
const nere = s => Math.max(...TAG.map(g => bump(g - 0.36, g + 0.34, s, 0.3))), tugg = s => [...ORD.mums, SLURP[0] + 0.1, ...TAG.map(a => a + 0.6)].reduce((m, a) => Math.max(m, bump(a, a + 0.85, s, 0.08)), 0), bett = s => Math.max(...TAG.flatMap(g => TUGG.map(b => bump(g + b - 0.1, g + b + 0.16, s, 0.1))));
const MUL = { x: 0, y: 0 };   // munnen i världen den här bildrutan
function hasten(s) {
  const [x, z, flip, gar] = hastPlats(s), D = dansen(s), dn = D.k, tr = travet(s, gar), ata = s >= GAR[1] && s < SK0, mum = s > 74.9 ? 0 : bump(BET1 - 0.5, 71.9, s, 0.35), bl = 1 - bump((Math.floor(s / 3.7) * 3.7) + 1.1, (Math.floor(s / 3.7) * 3.7) + 1.27, s, 0.07);
  const tu = tugg(s), tv = Math.abs(Math.sin(s * 9)), hy = SIDA + dn * (0.008 * (1 - D.ner) + 0.012 * D.skutt);
  let ned = 0, hg = 2.5 * gunga(s, 2, 0.2) * 0.5 * (1 - dn) * (1 - gar) + 3 * gar * Math.sin((tr.G ? 1 : 2) * tr.v - 0.9) + 4 * D.E * dn; ned += 7 * gar * Math.cos((tr.G ? 1 : 2) * tr.v - 0.7);
  if (mum) { ned = s > 71.05 ? 0 : mum * (Math.min(88, (MY0 + SIDA - HAND.y + Math.cos(HV) * nyckel(s, MULD)) / HPX) - 14 * mjuk((s - SLURP[1]) / 0.3) + 5 * tu * tv); hg = lerp(hg, 0, mum); }
  if (ata) { const g = Math.max(0, TAG.findLastIndex(g => s >= g - 0.6)), M = GRUPP[g].map(i => MOROTTER[i]), djup_ = (MY0 - M.reduce((m, q) => m + q.y + 0.2 * q.H, 0) / M.length) / HPX, upp = Math.max(...TAG.map(g => bump(g + 0.05, g + 1.6, s, 0.34)));
    ned = lerp(6 * D.ner, djup_, nere(s)) - 42 * upp * (1 - nere(s)) + 11 * bett(s); hg = lerp(2 * gunga(s, 2, 0.2), 5, upp) * (1 - nere(s)) - 4 * bett(s); }
  hast.position.set(x, hy, z); hast.scale.x = flip; hast.visible = s > 55 && Math.abs(x) < 4 && !(s > 103.9 && s < 114.5); [MUL.x, MUL.y] = munnen(x, hy + tr.dy * HPX, flip, ned, hg);
  const b = dn > 0 ? [Math.max(0, D.S) * 0.8 * dn, Math.max(0, -D.S) * 0.8 * dn] : [0, 0];
  ritaHast({ ben: b, trav: tr, svans: 7 * gunga(s, 2) * 0.5 * (1 - dn) * (1 - gar) + gar * (-16 + 9 * Math.sin(tr.v - 0.6)) + 9 * D.E * dn + (ata ? 5 * tu * Math.sin(s * 5) : 0), hg, ned,
    mu: Math.max(tu * (0.25 + 0.45 * tv), (ata ? Math.max(...TAG.map(g => Math.max(0.8 * bump(g - 0.3, g + 0.1, s, 0.12), 0.45 * bump(g, g + 1.6, s, 0.1)))) : 0), 0.8 * bump(BET1 - 0.25, BET1 + 0.04, s, 0.12)) + 0.7 * bump(64.5, 65.4, s, 0.12) + 0.45 * dn * D.upp * D.skutt, stora: bump(ORD.mycket - 0.2, 73.9, s, 0.15), titt: s > 71 && s < GAR[1] ? -1 : 0, bl });
}

const [HSK, KSK] = [[0.5, 0.17], [0.27, 0.13]].map(([w, h]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), KSKUGGA); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f); return f; });
// ---- Fia fjäril i introt: kroppen med ansiktet ur riggen (en gång), vingarna fladdrar på duken. Alltid cut-slat (släta kanter) ----
const FIAD = '/assets/karaktarer/fjarilen-fia/premium/cut-slat/', [FV, FH, FK] = await Promise.all(['fia-wing-l', 'fia-wing-r', 'fia-body-ljus'].map(n => bild(FIAD + n + '.png')));
const FIAC = duk(1024, 1024), fq = FIAC.getContext('2d'), FT = tex(FIAC), FIAH = 0.17, FIAKLAR = 1.95;
const rand = i => { const c = duk(1024, 1024), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, 14 * Math.cos(k * Math.PI / 12), 14 * Math.sin(k * Math.PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 1024, 1024); x.globalCompositeOperation = 'source-over'; x.drawImage(i, 0, 0); return c; };
const FDEL = { v: rand(FV), h: rand(FH), k: rand(FK) };
{ const x = FDEL.k.getContext('2d'); x.lineCap = 'round';   // ansiktet: ögon, kinder och leende
  for (const sx of [-1, 1]) { x.fillStyle = 'rgba(240,130,150,.75)'; x.beginPath(); x.ellipse(512 + sx * 76, 452, 24, 17, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(512 + sx * 46, 405, 25, 29, 0, 0, 7); x.fill(); x.fillStyle = '#2B2523'; x.beginPath(); x.ellipse(512 + sx * 45, 409, 17, 21, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(512 + sx * 45 - 5, 400, 6, 0, 7); x.fill(); }
  x.strokeStyle = '#FFE9DC'; x.lineWidth = 8; x.beginPath(); x.moveTo(488, 455); x.quadraticCurveTo(512, 482, 536, 455); x.stroke(); }
const fia = del(scen, FT, FIAH * 1.6, FIAH * 1.6, 0, 0, 0.3); fia.name = 'fjärilen'; fia.castShadow = false;
// flykten: en mjuk kurva (Catmull-Rom) som kameran följer ner från himlen, förbi kaninen och ut till vänster
const FLYKT = [[-6.6, -1.35, 2.2], [-6, -0.86, 2.24], [-5.4, -0.6, 2.19], [-4.8, -0.34, 2.24], [-4.2, -0.08, 2.2], [-3.6, 0.13, 2.22], [-3, 0.21, 2.08], [-2.4, 0.22, 1.76], [-1.8, 0.06, 1.38], [-1.2, -0.4, 0.98], [-0.6, -0.56, 0.69], [0, -0.68, 0.56], [0.6, -0.95, 0.6], [1.2, -1.25, 0.76], [1.8, -1.7, 0.95], [2.4, -2.2, 1.1]];   // var 0,6 s; över titeln och ner till höger om den, aldrig framför bokstäverna
// titeln i himlen, bokstav för bokstav (081:s titeln(), Sanna 2026-12-13: "Ja, i alla")
const TITEL = await titeln(scen, EN ? 'Tractor Song' : 'Traktorn kör', 0.115, '#EE4B3B'), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(-0.22, 1.91, 0);   // kamerans mitt (VY himmel)
// introts takt: musiken (intro-musik.m4a) är mellanspelets fyra takter före refräng 3, lagda så att slagen går rakt in i sångens första. "Traktorn" kommer på slaget −5,67, "kör" på −4,42
const ORD1 = EN ? 7 : 8, TITT = i => i < ORD1 ? -5.82 + 0.07 * i : -4.6 + 0.1 * (i - ORD1), KORNER = -3.14;   // KORNER: kameran börjar åka ner på slaget
function ritaTitel(s) { TITEL.G.visible = s < -0.6; if (TITEL.G.visible) for (const { o, x, i } of TITEL.lista) { const e = studs((s - TITT(i)) / 0.4); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(Math.PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(Math.PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }
function fiaPlats(s) { if (s < FLYKT[1][0]) { const u = (s - FLYKT[0][0]) / (FLYKT[1][0] - FLYKT[0][0]); return { x: lerp(FLYKT[0][1], FLYKT[1][1], u), y: lerp(FLYKT[0][2], FLYKT[1][2], u) }; }   // engelska introt är längre: Fia flyger in från vänster
  const q = Math.max(0, Math.min(FLYKT.length - 3.001, (s - FLYKT[1][0]) / 0.6)), i = Math.floor(q) + 1, u = q - i + 1, P = n => FLYKT[Math.min(FLYKT.length - 1, i + n)], c = k => { const [a, b, d, e] = [-1, 0, 1, 2].map(n => P(n)[k]); return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u ** 3); }; return { x: c(1), y: c(2) }; }
function ritaFia(s) {
  fia.visible = s < FIAKLAR && s > FLYKT[0][0]; INTROMOLN.forEach(({ o, x }, i) => { o.visible = s < 1.5; o.position.x = x + (i % 2 ? -0.018 : 0.022) * (s + 3); }); if (!fia.visible) return;
  const p = fiaPlats(s), q = fiaPlats(s + 0.08), slagv = Math.sin(2 * Math.PI * 3.1 * s), w = 0.66 + 0.34 * slagv;   // vingslag: tre i sekunden, mjukt
  fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, 1024, 1024);
  for (const [b, vx] of [['v', 440], ['h', 584]]) { fq.save(); fq.translate(vx, 0); fq.scale(w, 1); fq.translate(-vx, 0); fq.drawImage(FDEL[b], 0, 0); fq.restore(); } fq.drawImage(FDEL.k, 0, 0); FT.needsUpdate = true;
  fia.position.set(p.x, p.y - 0.012 * slagv, 0.3); fia.rotation.z = -Math.max(-0.4, Math.min(0.4, (q.x - p.x) * 5));
}
// ---- bildrutan ----
const { ljus } = ljuset(scen, DAGSLJUS), DOF = djupskarpa(SC); scen.children.at(-1).visible = false; ljus.shadow.camera.far = 14; ljus.shadow.camera.updateProjectionMatrix();
let VARV = 0;   // kritirisen ritar två vyer för samma tid: den gamla vyn stannar före skarven och den nya börjar efter den
const SKARV = EN ? [] : [SK0, SK1];
async function bildruta(t) {
  let s = t - FORE; const sk = SKARV.find(a => Math.abs(s - a) < 0.45); if (sk) s = VARV === 1 ? Math.min(s, sk - 0.001) : Math.max(s, sk + 0.001);
  const o = vag(s), kor = k01(fart(s) / 0.4), gupp = (d = 0) => 0.0055 * (1 - ner(s - d)) ** 2 * kor;
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  const p0 = B0 - o, ihojd = (x, z) => backe(x + o) * djupet(z), bak_ = p0 < 4.6 && p0 + 2 * BL_ > -4.6;
  if (bak_ || MARK.bojd) { for (const g of MARK) { const P = g.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, bak_ ? ihojd(P.getX(i), g.position.z - P.getY(i)) : 0); P.needsUpdate = true; g.geometry.computeVertexNormals(); } MARK.bojd = bak_; }
  SAKER.forEach((k, i) => { const x = k.x0 - o, h = ihojd(x, k.z0); k.m.visible = Math.abs(x) < 4.5; k.m.position.x = x; k.m.rotation.z = k.vajar * gunga(s, 2, i * 0.13) + (k.hona ? -0.08 * ner(s) ** 4 : 0); k.m.position.y = k.y + h + Math.abs(Math.sin(k.m.rotation.z)) * k.w / 2; if (k.flik) { k.flik.visible = k.m.visible; k.flik.position.x = x; k.flik.position.y = (k.flikY ??= k.flik.position.y) + h; } });
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = x - o * k * 0.33 - 0.003 * s); SOLEN.rotation.z = 0.05 * gunga(s);
  const pa = (G, a, b) => { const ya = ihojd(G.position.x + a, TZ), yb = ihojd(G.position.x + b, TZ), v = Math.atan2(yb - ya, b - a); G.rotation.z += v; G.position.y += ya - a * Math.sin(v); };   // båda hjulen på marken i backen
  TRAK.position.set(TX + 0.02 * Math.sin(s * 0.7) * kor, SIDA + gupp(), TZ); TRAK.rotation.z = 0.008 * gunga(s, 1) * kor; pa(TRAK, tx(290.9), tx(800.8));
  SLAP.position.set(TRAK.position.x + SLAPX, SIDA + gupp(0.09), TZ - 0.002); SLAP.rotation.z = 0.01 * gunga(s - 0.09, 1) * kor; pa(SLAP, sx(409.5), sx(1158.5)); TRAK.updateMatrixWorld(true); SLAP.updateMatrixWorld(true);
  SLAP.position.x += TRAK.localToWorld(v3(tx(165), sy(590), 0)).x - SLAP.localToWorld(v3(sx(SW), sy(590), 0)).x;   // dragstången sitter kvar i traktorn i backen
  for (const h of HJUL) h.m.rotation.z = -o / h.r;   // rullar lika långt som vägen flyttas
  TRAK.updateMatrixWorld(true); SLAP.updateMatrixWorld(true); const sits = kaninPlats(s)[0];
  const [f, p] = kaninen(s); L.rita(G, f, p); G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => kaninPlats(s)[2] < 0.2 ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  const DN = dansen(s); kanin.position.copy(sits); kanin.position.x += DN.dx; if (iSatet(s)) kanin.position.y += 0.018 * bump(...VINKAR[0], s, 0.4) + bump(...HURRA, s, 0.28) * (0.022 + 0.014 * (1 - ner(s))); kanin.position.y += 0.07 * jubel(s);   // reser sig lite när den vinkar
  kanin.position.y += DN.dy; kanin.rotation.z = kaninPlats(s)[2] < 0.3 ? TRAK.rotation.z : 0;
  { const e = G.querySelector('.arm-r'), w = G.getScreenCTM().inverse().multiply(e.getScreenCTM()), q = new DOMPoint(880, 640).matrixTransform(w); HAND.copy(FIG.fig2varld([q.x, q.y])); }   // tassen
  hasten(s); ritaFia(s); ritaTitel(s);
  for (const M of MOROTTER) { const { m, v, x, y, z, i } = M, a = LAST[i] - 0.6, u = k01((s - a) / 0.6), gr = GRUPPAV(i), e = s - TAG[gr], mal = SLAP.localToWorld(v3(x, y + 0.006 * Math.max(0, gunga(s - 0.12, 1, i * 0.3)) * kor, z));
    m.visible = s >= a && e < 1.62 && s < SK0 + 0.45; if (!m.visible) continue;   // efter kritringen in i dansen är släpet tomt
    const h = v3(LASTAR[0] + 0.24, SIDA + 0.17, LASTAR[1] + 0.02), k = mjuk(u / 0.8), yb = u < 0.5 ? lerp(h.y, SIDA + 0.42, Math.sin(u * Math.PI)) : lerp(SIDA + 0.42, mal.y, ((u - 0.5) / 0.5) ** 1.8);   // upp i en båge och rakt ner i flaket, aldrig genom kanten
    m.position.set(lerp(h.x, mal.x, k), u < 1 ? yb : mal.y, lerp(h.z, mal.z, mjuk(u / 0.5))); m.rotation.z = SLAP.rotation.z + v + (1 - u) * 1.2 + 0.05 * gunga(s - 0.12, 1, i * 0.4) * kor; m.scale.setScalar(1);
    m.castShadow = e < 0; M.pl.constant = 9;
    if (e > 0) {   // hästen biter i spetsen och lyfter upp moroten på sned med blasten utåt, bort från de andra; varje tugga gör den kortare, det som är i munnen klipps bort
      const tva = GRUPP[gr].length > 1, lut = -(tva ? (GRUPP[gr][0] === i ? 1.32 : 0.78) : 1.05) + 0.05 * Math.sin(e * 5) - 0.07 * bett(s), hang = lerp(v, lut, mjuk(e / 0.42)), nx = -Math.sin(hang), ny = Math.cos(hang);
      const atit = 0.1 + TUGG.reduce((m, b) => m + 0.17 * steget(e, b - 0.02), 0) + 0.55 * mjuk((e - 1.34) / 0.24), d = (0.5 - atit) * M.H, k = mjuk(e / 0.3);
      m.rotation.z = hang; m.position.set(lerp(mal.x, MUL.x + nx * d, k), lerp(mal.y, MUL.y + ny * d, k), lerp(mal.z, TZ + 0.026, mjuk((e - 0.42) / 0.06))); M.pl.normal.set(nx, ny, 0); M.pl.constant = -(nx * MUL.x + ny * MUL.y) + 0.25 * (1 - mjuk((e - 0.12) / 0.3)); } }
  { const g = TAG.findLast(a => s >= a); for (const { m, b, j } of SMULOR) { const u = g == null ? -1 : s - g - TUGG[b]; m.visible = u > 0 && u < 0.55 && s < SK0 + 0.45; if (m.visible) m.position.set(MUL.x + 0.012 + (j - 0.6) * 0.07 * u + 0.01 * j, MUL.y - 0.01 + (0.12 + 0.06 * j) * u - 1.1 * u * u, TZ + 0.0075); if (m.visible && m.position.y < SIDA + KANTEN - 0.03) m.visible = false; m.rotation.z = 5 * u * (j - 1); m.scale.setScalar(0.75 + 0.25 * j); } }
  { const [X, Y] = [POLX - o, SIDA + 0.0022]; POL.visible = Math.abs(X) < 4.5; POL.position.set(X, Y, TZ + 0.02); }
  for (const { m, t0, d, vx, vy, z, k } of DROPPAR) { const u = s - t0, y = vy * u - 1.9 * u * u; m.visible = u > 0 && y > -0.01; if (m.visible) { m.position.set(d + vx * u - 0.1 * u, SIDA + 0.02 + y, TZ + z); m.rotation.z = Math.atan2(-(vx), Math.max(0.15, Math.abs(vy - 3.8 * u))) * 0.8; m.scale.setScalar(k); } }
  { const n = s < BET1 + 0.06 ? 0 : s < BET2 + 0.08 ? 1 : 2, syns = s > 66.4 && s < SLURP[1], fram = mjuk((s - ORD.morot + 0.4) / 0.55), v = lerp(2.75, HV, fram) + 0.05 * gunga(s) * (1 - mjuk((s - BET1 + 0.5) / 0.3)), in_ = mjuk((s - SLURP[0] - 0.12) / 0.4) * 0.1;   // moroten följer tassen: intill kroppen, sedan fram mot hästen
    HALLEN.forEach((m, i) => { m.visible = syns && i === n; m.scale.x = 1 - 5 * in_; m.rotation.z = v; m.position.set(HAND.x + Math.sin(v) * GREPP + in_, HAND.y - Math.cos(v) * GREPP, sits.z - 0.006); }); HKLIPP.constant = s > SLURP[0] ? MUL.x + 0.004 : 99; }
  { const X = -0.99 - o, n = Math.min(2, LAST.filter(a => s < a - 0.6).length); KORG.forEach((m, i) => { m.visible = X > -4.5 && i === n; m.position.set(X, KORGY, TZ + 0.02); }); KORGSK.visible = X > -4.5; KORGSK.position.set(X, SIDA + 0.0026, TZ + 0.03); }
  for (const [f, x, z] of [[HSK, hast.position.x, hast.position.z], [KSK, kanin.position.x, sits.z]]) f.position.set(x, SIDA + 0.0026, z + 0.01); HSK.visible = hast.visible; KSK.visible = kaninPlats(s)[2] > 0.5;
  for (const { f, G: g, dx } of skuggor) { f.position.set(g.position.x + dx, SIDA + 0.0024 + ihojd(g.position.x, TZ), TZ + 0.02); f.rotation.set(-Math.PI / 2, 0, g.rotation.z, 'ZYX'); }
  { const alla = ORD.brum.flat(), topp = TRAK.localToWorld(v3(tx(752), ty(318), 0)); PUFF.forEach((m, j) => { const a = alla.filter((_, i) => i % 2 === j).findLast(q => s >= q - 0.05 && s < q + 1.35); m.visible = a != null; if (a == null) return; const u = (s - a + 0.05) / 1.4; // rakt upp förbi taket som en liten puff, växer och driver bakåt först ovanför det; bakom hela traktorn, så att den aldrig hamnar mellan dess lager
      const upp = 1 - (1 - k01(u)) ** 1.7, fri = mjuk((u - 0.45) / 0.45), stl = (0.42 + 0.14 * k01(u * 4) + 0.3 * fri) * k01(u * 12) * (1 - mjuk((u - 0.8) / 0.2));
      m.visible = stl > 0.12; m.position.set(topp.x + 0.022 * mjuk(u / 0.3) - 0.03 * fri, topp.y + 0.01 + 0.155 * upp, TZ - 0.012 - 0.004 * j); m.scale.setScalar(stl + 0.001); m.rotation.z = 0.3 * u; }); }
  { const u = mjuk((s - SLUT - 0.1) / 1.0); RINGEN.x = HOSHAST[0] + 0.17 * (1 - u); RINGEN.y = SIDA + 0.21 + 0.02 * (1 - u); }   // glider från mitten mellan dem till kaninens ansikte
  scen.updateMatrixWorld(true); await FIG.textur(t); DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran ----
const V = (x, y, d, o = {}) => () => [v3(x + (o.dx ?? 0.04), y + (o.dy ?? 0.14), d), v3(x, y, 0), 30];   // mitt i bild (x, y), avstånd
const VY = { hel: V(-0.06, 0.4, 2.05, { dy: 0.22 }), kor: V(-0.07, 0.35, 1.72), forare: V(0.23, 0.37, 1.02, { dy: 0.09 }), hjul: V(0.08, 0.35, 1.22, { dy: 0.07 }),
  flak: V(-0.52, 0.27, 1.2), hoppa: V(0.18, 0.34, 1.35), backe: V(-0.02, 0.43, 2.0), ser: V(0.82, 0.38, 2.05), pol: V(0.26, 0.2, 1.0), vinken: V(0.2, 0.36, 0.7, { dy: 0.05 }), hej: V(0.75, 0.4, 1.95), ge: V(0.93, 0.27, 1.2), mums: V(1.0, 0.29, 0.85), mycket: V(0.4, 0.37, 1.95), ata: V(-0.2, 0.32, 1.35), mulen: V(-0.2, 0.35, 0.84, { dy: 0.06 }), sista: V(-0.1, 0.39, 1.62), heja: V(0.2, 0.31, 0.82, { dy: 0.06 }), ataN: V(-0.3, 0.34, 0.95), himmel: V(-0.22, 2.15, 1.35, { dy: -0.05 }), himmelN: V(-0.22, 2.13, 1.25, { dy: -0.05 }), dansN: V(0.92, 0.29, 1.12), slut: V(0.9, 0.28, 1.12), dans: V(0.96, 0.29, 1.35), hel3: V(0.3, 0.4, 1.95) };
const SLUT = SANG - 1.5, RINGEN = v3(0, 0, HOSHAST[1]);   // slutringens mitt: mellan kaninen och hästen, sedan mot kaninens ansikte när den sluter sig (bildruta)
const KAM = kamera(cam, VY, { fovGlid: true, kort: { flak: [-0.07, 1.35], hoppa: [0, 1], kor: [0.22, 1.1], hjul: [0.04, 1], forare: [-0.03, 1.1], hel: [0.22, 1] }, blur: n => /forare|hjul|mums|pol|vinken/.test(n) ? 0.004 : 0.002 });
const [k, b] = [ORD.kor, ORD.brum], refr = (i, vid) => [[k[i][0] - 0.2, vid || 'kor'], [b[i][0] - 0.15, 'hjul'], [k[i + 1][0] - 0.1, 'forare'], [b[i + 1][0] - 0.15, vid || 'hel']];
for (const [t, n, d] of [[-FORE, 'himmel'], [-5.9, 'himmelN', 2.6], [KORNER, 'hel', 2.5], [-0.3, 'flak', 1.5], [10.85, 'hoppa'], [16.1, 'kor'], ...refr(0), [32.9, 'backe'], [37.5, 'forare'], [40.1, 'ser'], [44.6, 'pol'], [48.3, 'hel'], ...refr(2), [62.3, 'hej'], [63.45, 'vinken'], [65.1, 'hej'],   // hästen kikar fram, närbild på vinken (Sanna 2026-12-13), hästen igen
   [66.5, 'ge'], [68.4, 'mums'], [71.05, 'mycket'], [73.4, 'ata', 2.3], ...(EN ? [[SLAG[122] - 0.02, 'mulen'], [SLAG[126] - 0.02, 'heja'], [SLAG[129] - 0.02, 'sista']] : [[77.5, 'ataN', 1.6], [81.0, 'ata', 1.6], [84, 'dans'], [87.3, 'dansN', 1.8]]), [SK1, 'hel3'],   // engelska: raka klipp på slaget, mulen tuggar (tag 1 och 2), kaninen tittar på och blir glad (tag 3), sista tuggan och hoppet upp i sätet
   ...refr(4, 'hel3'), [109.4, 'hoppa'], [114.5, 'dans'], [119.4, 'slut', 2.2]]) if (d) KAM.glid(t + FORE, d, n); else KAM.vy(t + FORE, n);   // d: kameran glider dit i stället för att klippa
KAM.irisVid(SLUT + FORE, RINGEN, 400, { iris: [0, 1.1, 1.45, 2.2], len: true });   // kritringen sluter sig runt den vinkande kaninen och hästen när sången tonat ut (som 081)
for (const v of KAM.VYER) { const i = SKARV.findIndex(a => Math.abs(v.t - a - FORE) < 1e-6); if (i >= 0) Object.assign(v, { in: 'iris', len: true, mitt: [[700, 600], [820, 520]][i] }); }   // kritringen in i dansen och ut ur den, i stället för hårda klipp där alla byter plats
const PLANEN = KAM.plan(DURATION), PLAN = { ...PLANEN, rita: (t, b) => { VARV = 0; return PLANEN.rita(t, () => { VARV++; return b(); }); } };
const LJUD = [{ t: FORE, fil: 'avsnitt/082-traktorn-kor-i-boken/sang.m4a', vol: 2.5 },
  // introt (Sanna 2026-12-14: "we need some music", "some sound effect and music fade in"): mellanspelet ur samma sång tonar in under fåglarna och går över i sången, som är orörd
  { t: 0.3, fil: 'avsnitt/082-traktorn-kor-i-boken/intro-musik.m4a', vol: 2.5 }, { t: 0, fil: 'assets/ljud/effekter/fagelkvitter/fagelkvitter-1-stark.m4a', vol: 0.6, langd: 6.5, fadeIn: 0.3, fade: 3 },
  ...[['fladder/fladder-1', -5.9, 0.5], ['swoosh/swoosh-1', KORNER - 0.1, 0.45], ['tindra/tindra-1', -4.42, 0.25], ...TITEL.lista.map(({ i }) => ['pop/pop-1', TITT(i) + 0.12, i < ORD1 ? 0.22 : 0.34])].map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol })),
  // svaga effekter under sången, inget motorljud (kören sjunger "brum")
  ...[['hopp-mjuk/hopp-mjuk-1', 12.0, 0.3], ['plask/plask-1', ORD.plask, 0.5], ['plask/plask-3', ORD.plask + 0.9, 0.35], ['gnagg-gullig/gnagg-gullig-1c', 64.9, 0.35], ['hopp-mjuk/hopp-mjuk-2', 65.45, 0.3], ['knaper-morot/knaper-morot-1', ORD.mums[0] + 0.1, 0.4], ['knaper-morot/knaper-morot-2', ORD.mums[1] + 0.1, 0.4], ...TAG.map((a, i) => [`knaper-morot/knaper-morot-${i % 3 + 1}`, a + 0.6, 0.35]), ['hopp-mjuk/hopp-mjuk-1', 73.8, 0.2], ...(EN ? [['hopp-mjuk/hopp-mjuk-1', E.UPP, 0.2]] : []), ['hopp-mjuk/hopp-mjuk-3', HOPP3[0], 0.3], ['jippi/jippi-4', JUBEL[0] - 0.08, 0.35], ['gnagg-gullig/gnagg-gullig-1c', 115.4, 0.3]].map(([f, t, vol]) => ({ t: t + FORE, fil: `assets/ljud/effekter/${f}.m4a`, vol }))];
// engelska: samma bild och ljud, flyttade till den engelska sångens tid; det som hoppas över får inget ljud
const tillEn = c => { const t = c.t <= 0 ? c.t : enTid(c.t); return t == null ? null : { ...c, t }; }, DUR_EN = enTid(DURATION);
const PLAN_EN = { ...PLAN, ljud: PLAN.ljud.map(tillEn).filter(Boolean), rita: (t, b) => PLAN.rita(svTid(t), b) };
const LJUD_EN = [{ t: 0, fil: 'avsnitt/082-traktorn-kor-i-boken/en/sang.m4a', vol: 2.5 }, ...LJUD.filter(c => !/sang\.m4a|intro-musik/.test(c.fil)).map(tillEn).filter(Boolean)];
starta({ RAD: [{ id: 'sang', s: 0, d: EN ? DUR_EN : DURATION }], ROST: [], DURATION: EN ? DUR_EN : DURATION }, EN ? PLAN_EN : PLAN, EN ? t => bildruta(svTid(t)) : bildruta, { rost: '', vol: () => 1, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.05], RIT: [], extra: EN ? LJUD_EN : LJUD });
