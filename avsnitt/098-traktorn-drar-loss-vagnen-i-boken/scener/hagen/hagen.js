// 098 Traktorn drar loss vagnen, grind 6: den godkända animatiken (Sanna 2026-12-17: "Godkänd, bygg scenen") med levande riggar.
// Samma värld (../../storyboard/varlden.js), radtider (rader.mjs), platser (platser.mjs), kameravyer, Fia-bana, titel och kritring som
// animatiken (storyboard/scen.js); korten är utbytta mot riktiga delar som rör sig:
//   vagnen   släpet (slap-rott) i delar: hjulen rullar lika långt som vagnen flyttar sig, bakhjulet sjunker i leran (vagnen lutar runt framhjulet),
//            lervallen växer, tre drag med repet, plopp, stänk och en lerklick som landar på kaninens nos
//   hästen   hast-fyra (hasten.js, kopia av 090:s med bukgjord): skritt med hovar som inte glider, drar med hovarna som glider lite i selen,
//            lyssnar, kliver ur selen (klippet på rad 12 är kvar), pekar med mulen, fångar äpplet och knaprar, travar hem
//   traktorn traktor-gron-v2 i delar (082): backar in, hjulen rullar, gungar när den stannar, tutar, avgaspuffar bakom och över taket
//   kaninen  v2-riggen (figurKort): vinkar, hoppar ner, bär repet och knyter det, hoppar upp, drar, får lera på nosen, pekar, skuttar
// Rösten: assets/ljud/roster/traktorn-drar-loss-vagnen-i-boken/ (ROSTMAPP), ljuden ur rader.mjs med nivåerna i nivaer.json (nivaer.mjs).
//   node avsnitt/098-traktorn-drar-loss-vagnen-i-boken/scener/render.mjs avsnitt/098-traktorn-drar-loss-vagnen-i-boken/scener/hagen [--snabb] [tider …]
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { engelska } from '/verktyg/en-tid.mjs';
import { $, k01, lerp, mjuk, bump, v3, rader, scenen, bild, urklipp, djup, figurKort, renaOgon, djupskarpa, starta, VB, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggVarlden } from '../../storyboard/varlden.js';
import * as RM from '../../storyboard/rader.mjs';
import { VAGN, HAST as HASTP, HASTSIDA, TRAK, TRAKIN, PUFF } from '../../storyboard/platser.mjs';
import { hastRigg } from './hasten.js';

const SPR = ['en', 'de', 'pl'].find(l => new URLSearchParams(location.search).has(l));   // ?en, ?de, ?pl
const EN_L = SPR && await (await fetch(new URL(`../../${SPR}/langder.json`, import.meta.url))).json();   // det språkets längder (verktyg/en-tid.mjs)
const NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RADER, L, ROSTMAPP, MATTA, FIA } = RM, DURATION = RD.DURATION, RR = Object.fromEntries(RADER.map(r => [r.id, r])), S = id => RR[id].t;
const SC = scenen(), { scen, cam } = SC, O = await byggVarlden(SC), DOF = djupskarpa(SC), PI = Math.PI, GR = PI / 180;
const RQ = '/assets/rekvisita/', PX = 0.35 / 735, KPX = 1 / 1500, TSKALA = 1.15, PXT = PX * TSKALA;   // PX: bildpunkt i världen (082 × 0,7), PXT: traktorns (1,3 × större, Sanna 2026-12-17: "make tractor larger"; 1,15 ×, 2026-12-18: "make tractor a bit smaller and match bunny fit"), KPX: kortens px (kort.html)
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const V = VAGN[0], VZ = VAGN[1], HZ = HASTP[1] + 0.01, T = TRAK[0], TZ = TRAK[1], SX = HASTSIDA[0], SZ = HASTSIDA[1];
const TL = S('17') + 0.6 + L('17') - 0.4;   // "loss!": vagnen lossnar (animatikens byt på rad 17)
const nyckel = (K, t) => { const i = K.findLastIndex(a => a[0] <= t); if (i < 0) return K[0][1]; const [a, p] = K[i], [b, q] = K[i + 1] ?? [a + 1, p]; return lerp(p, q, mjuk((t - a) / (b - a))); };
const platå = u => { const a = 0.22, b = 0.3, v = 1 / (1 - a / 2 - b / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (a / 2 + u - a) : 1 - v * (1 - u) ** 2 / (2 * b); };
const LERA = '#7A5232', LERA2 = '#9A6E46';

// ---- var sakerna är: samma resor som animatiken (scen.js), [x, z] eller null när saken inte är med i raden ----
const SLAG = n => n.startsWith('vagn') ? 'vagn' : n.startsWith('h-') ? 'hast' : n.startsWith('tr-') ? 'trak' : n;
const resa = u => { const a = 0.18, b = 0.35, v = 1 / (1 - (a + b) / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (u - a / 2) : 1 - v * (1 - u) ** 2 / (2 * b); };
function plats(c, t) {
  const i = Math.max(0, RADER.findLastIndex(r => r.t <= t + 1e-6)), r = RADER[i], o = t - r.t, innan = RADER[i - 1], hitta = l => l?.find(k => SLAG(k[0]) === c);
  const egen = !(r.byt && o >= r.byt[0]), lista = egen ? r.s.k || [] : r.byt[1], k = hitta(lista); if (!k) return null;
  const f = egen ? r.s.fran?.[c] ?? hitta(innan?.byt?.[1] ?? innan?.s.k)?.slice(1) ?? k.slice(1, 3) : hitta(r.s.k)?.slice(1) ?? k.slice(1, 3);
  const u = resa(k01((egen ? o : o - r.byt[0]) / (egen ? r.flytt ?? 1.3 : 0.5))); return [lerp(f[0], k[1], u), lerp(f[1], k[2], u)];
}

// ---- delarna: platta kort i grupper, foten i origo (082) ----
const del = (G, map, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map)); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const fri = (map, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map, transparent: true, depthWrite: false, emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 })); m.renderOrder = 2; scen.add(m); return m; };   // puffar, stänk: utan djup
const hjulC = (i, r) => {   // hjulet med klackar och bultar (082), så att snurret syns
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.translate(i.width / 2, i.height / 2);
  x.fillStyle = 'rgba(61,59,58,.75)'; for (let j = 0; j < 16; j++) { const v = j * PI / 8; x.beginPath(); for (const [q, d] of [[0.8, -0.09], [0.955, -0.04], [0.955, 0.14], [0.8, 0.09]]) x.lineTo(q * r * Math.cos(v + d), q * r * Math.sin(v + d)); x.fill(); }
  const nav = r * 0.4; x.fillStyle = '#8E8E8A'; for (let j = 0; j < 5; j++) { const v = j * 2 * PI / 5; x.beginPath(); x.arc(0.58 * nav * Math.cos(v), 0.58 * nav * Math.sin(v), nav * 0.12, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, nav * 0.24, 0, 7); x.fill(); return c; };
const klippR = (i, cx, cy, r) => { const c = duk(2 * r + 4, 2 * r + 4); c.getContext('2d').drawImage(i, r + 2 - cx, r + 2 - cy); return c; };
const KSK = w => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.25, 0.15), O.KSKUGGA); m.rotation.x = -PI / 2; m.renderOrder = 2; scen.add(m); return m; };   // en mjuk kontaktskugga per sak (animatikens)

// ---- traktorn (traktor-gron-v2): baksidan med kroken, taket bakom kaninen, framsidan, hjulen ----
const TR = RQ + 'traktor-gron-v2/cut/', tx = x => (x - 525) * PXT, ty = y => (877 - y) * PXT, KROK = [62, 700];
const TRAKG = new THREE.Group(); TRAKG.name = 'traktorn'; scen.add(TRAKG);
const [TBAK, TFRAM] = await Promise.all(['traktor-bak', 'traktor-fram'].map(n => bild(TR + n + '.png')));
{ const c = duk(1024, 1024), x = c.getContext('2d'); x.lineCap = 'round'; for (const [w, f] of [[40, '#FFFDF6'], [26, '#5A5855']]) { x.strokeStyle = f; x.lineWidth = w; x.beginPath(); x.moveTo(KROK[0] + 6, KROK[1]); x.lineTo(300, KROK[1]); x.stroke(); }
  x.drawImage(TBAK, 0, 0); del(TRAKG, tex(c), 1024 * PXT, 1024 * PXT, tx(512), ty(512), 0); }
const delY = (i, a, b) => { const c = duk(1024, 1024); c.getContext('2d').drawImage(i, 0, a, 1024, b - a, 0, a, 1024, b - a); return tex(c); };
del(TRAKG, delY(TFRAM, 0, 300), 1024 * PXT, 1024 * PXT, tx(512), ty(512), 0.003); del(TRAKG, delY(TFRAM, 300, 1024), 1024 * PXT, 1024 * PXT, tx(512), ty(512), 0.012);
const HLERA = {   // lera på däcken (Sanna 2026-12-18: "a bit less splatter on tractor, mainly back part"): bakhjulet fyra små klickar, framhjulet fem
  'hjul-bak': [[0.4, 0.84, 0.1], [2.1, 0.85, 0.085], [3.9, 0.83, 0.095], [5.6, 0.86, 0.075]],
  'hjul-fram': [[0.4, 0.82, 0.13], [1.3, 0.78, 0.15], [3.0, 0.8, 0.14], [4.8, 0.82, 0.13], [2.6, 0.6, 0.08]] };
const THJUL = []; for (const [n, cx, cy, r] of [['hjul-bak', 290.9, 690.5, 186.5], ['hjul-fram', 800.8, 753.9, 119.1]]) { const c = hjulC(klippR(await bild(TR + n + '.png'), cx, cy, r + 14), r);
  const d = duk(c.width, c.height), q = d.getContext('2d'); q.translate(c.width / 2, c.height / 2);   // lera på däcket efter "loss!", roterar med hjulet
  for (const [a, k, rr] of HLERA[n]) { for (const [f, e] of [['#B08458', 1], [LERA2, 0.62]]) { q.fillStyle = f; q.beginPath(); for (let j = 0; j <= 24; j++) { const v = j / 12 * PI, w = e * rr * r * (1 + 0.22 * Math.sin(3 * v + 5 * a) + 0.1 * Math.sin(5 * v + a)); q.lineTo(k * r * Math.cos(a) + w * Math.cos(v), k * r * Math.sin(a) + 0.85 * w * Math.sin(v)); } q.fill(); } }   // ljus lera, syns mot det mörka däcket; k + rr ≤ 0,96: leran stannar innanför däcket (inget genom marken)
  THJUL.push({ m: del(TRAKG, tex(c), c.width * PXT, c.height * PXT, tx(cx), ty(cy), 0.017), lera: del(TRAKG, tex(d), c.width * PXT, c.height * PXT, tx(cx), ty(cy), 0.0185), r: r * PXT }); }
// tutet (Sanna 2026-12-18: "polish sound animation and make it a bit in style lilla kritan"): tre handritade krit-bågar ur tutan, gula med
// krit-korn och vit klistermärkeskant (vita-kanter), en i taget utåt på vart och ett av leksakstutens två tut; poppar ut med en liten studs och tonar bort
const TUTMITT = [875, 525], TUTB = (() => { const gul = krit(256, 256, ['#F2C94C', '#F8DA78', '#E0A92E'], 0.8);
  return [0, 1, 2].map(i => { const R = 70 + 72 * i, A = 0.5 - 0.07 * i, c = duk(2 * R + 90, 2 * R + 90), x = c.getContext('2d'), m0 = c.width / 2;
    const bage = (e, d) => { x.beginPath(); for (let j = 0; j <= 24; j++) { const v = -A + 2 * A * j / 24, q = R + d * Math.sin(5 * v + 2 * i) + 1.5 * Math.sin(11 * v + i); x.lineTo(m0 + q * Math.cos(v), m0 + q * Math.sin(v)); } x.lineWidth = e; x.stroke(); };
    x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#FFFDF6'; bage(44, 2.4); x.strokeStyle = x.createPattern(gul, 'repeat'); bage(27, 2); x.globalAlpha = 0.4; x.strokeStyle = '#FFF4C8'; x.lineWidth = 7;
    x.beginPath(); for (let j = 3; j <= 12; j++) { const v = -A + 2 * A * j / 24; x.lineTo(m0 + (R - 5) * Math.cos(v), m0 + (R - 5) * Math.sin(v)); } x.stroke();   // ljust krit-drag i bågen
    const m = del(TRAKG, tex(c), c.width * PXT, c.height * PXT, tx(TUTMITT[0]), ty(TUTMITT[1]), 0.02 + 0.001 * i); m.material.transparent = true; m.rotation.z = (8 - 3 * i) * GR; m.name = 'tutet'; return m; }); })();
const tutBage = (t, i) => {   // [synlig 0–1, skala] för båge i: vart tut i leksakstuten (0 s och 0,26 s) skickar ut bågarna en i taget
  let o = 0, sk = 1; for (const a of TUTAR) for (const p of [a, a + 0.26]) { const u = (t - p - 0.055 * i) / 0.4; if (u <= 0 || u >= 1) continue;
    const k = 1 - mjuk(k01((u - 0.45) / 0.55)); if (k > o) { o = k; const v = k01(u / 0.28); sk = (0.55 + 0.45 * v + 0.16 * Math.sin(PI * v)) * (1 + 0.08 * u); } }
  return [o, sk]; };
const TSK = KSK(0.6 * TSKALA);

// ---- vagnen (slap-rott): VLUT lutar runt framhjulets kontaktpunkt (NAV), äpplena bakom framkanten, hjulen framför ----
const SR = await (await fetch(RQ + 'slap-rott/slap-rott-rigg.json')).json(), [SW, SH] = SR.storlek, SP = 720 * PX / SW, sx = x => (x - SW / 2) * SP, sy = y => (SH - 9 - y) * SP;
const NAV = [1158.5, 795], DRAG = [1745, 440];
const VAGNG = new THREE.Group(), VLUT = new THREE.Group(), VIN = new THREE.Group(); VAGNG.name = 'vagnen'; VAGNG.add(VLUT); VLUT.add(VIN); scen.add(VAGNG);
VLUT.position.set(sx(NAV[0]), sy(NAV[1]), 0); VIN.position.set(-sx(NAV[0]), -sy(NAV[1]), 0);
const APT = tex(await bild(RQ + 'applet-rott/cut/applet-rott-v3-tunn.png'));
const AP = [[600, -58, -12], [800, -82, 8], [1000, -70, -6], [1180, -52, 14], [430, -18, 6], [610, -8, -9], [790, -22, 12], [980, -10, -4], [1160, -16, 9], [1330, -6, -12]];   // bakre raden, främre raden (kort.html)
const APPLEN = AP.map(([x, y, v], i) => { const m = del(VIN, APT, 190 * SP, 218 * SP, sx(x), sy(y), i < 4 ? -0.006 : -0.003); m.rotation.z = -v * GR; return m; });
del(VIN, tex(await bild(RQ + 'slap-rott/cut/slap.png')), SW * SP, SH * SP, 0, sy(SH / 2), 0);
const SHB = await bild(RQ + 'slap-rott/cut/slap-hjul.png');
const VHJUL = SR.hjul.map(([cx, cy, r], i) => { const c = hjulC(SHB, r), m = del(VIN, tex(c), c.width * SP, c.height * SP, sx(cx), sy(cy), 0.006);
  let lerig = null; if (i === 0) { const d = duk(c.width, c.height), q = d.getContext('2d'); q.drawImage(c, 0, 0); q.translate(c.width / 2, c.height / 2);   // lerstänk på däcket, roterar med hjulet
    for (const [a, k, rr] of [[1.2, 0.86, 30], [1.75, 0.9, 36], [2.3, 0.84, 26], [0.75, 0.9, 20], [2.8, 0.9, 16], [1.5, 0.66, 14], [4.4, 0.88, 22], [5.3, 0.86, 18]]) { q.fillStyle = k < 0.85 ? LERA2 : LERA; q.beginPath(); q.arc(k * r * Math.cos(a), k * r * Math.sin(a), rr, 0, 7); q.fill(); }
    lerig = del(VIN, tex(d), c.width * SP, c.height * SP, sx(cx), sy(cy), 0.0065); }
  return { m, lerig, r: r * SP }; });
const VALL = (() => { const w = 300, h = 120, c = duk(w, h), x = c.getContext('2d'), form = e => { x.beginPath(); x.moveTo(6 - e, h - 18); x.bezierCurveTo(20, 50, 70, -4 + e, 110, 20 + e); x.bezierCurveTo(140, -2 + e, 210, 8 + e, 240, 40 + e); x.bezierCurveTo(268, 60, 290, 90, 294 + e, h - 18); x.bezierCurveTo(240, h - 1, 60, h - 1, 6 - e, h - 18); x.closePath(); };   // rundad underkant mot pölen
  x.fillStyle = '#FFFDF6'; form(-8); x.fill(); x.fillStyle = LERA; form(0); x.fill(); x.strokeStyle = '#B58C62'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(80, 44); x.quadraticCurveTo(110, 26, 140, 40); x.stroke();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.04).translate(0, 0.02, 0), urklipp(tex(c))); m.name = 'lervallen'; scen.add(m); return m; })();
const VSK = KSK(0.46);
const vagnPunkt = (x, y) => VIN.localToWorld(v3(sx(x), sy(y), 0));

// ---- hästen (hasten.js): riggen tittar åt vänster, här alltid åt höger (flip −1) ----
const HAST = await hastRigg(scen, 0.32); HAST.mesh.scale.x = -1;
// äpplet som trillar av (rad 19b–19e): vagnen skumpar (B19), äpplet studsar ut (TRILL0), landar (LAND) och rullar till blommorna (APP, STOPP);
// hästen backar dit, tar det med mulen nere i gräset (GRIP), går fram bakom vagnen och lägger ner det (SLAPP)
const B19 = S('19b'), C19 = S('19c'), D19 = S('19d'), E19 = S('19e'), APP = RM.APP, TRILL0 = B19 + 0.3, LAND = B19 + 0.75, STOPP = B19 + 1.9, GRIP = E19 + 1.8, SLAPP = E19 + 4.5;
const HG_MARK = -28, NED_MARK = 78, AT = HASTSIDA[0] + 0.3;   // mulen nere i gräset; AT = hästens plats bakom vagnen (rader.mjs)
const MUNDX = HAST.punkt(HAST.HR.mun, { trav: { dy: 0, lut: 0 }, hg: HG_MARK, ned: NED_MARK }, true)[0] - HAST.mesh.position.x, GP = [APP[0] - MUNDX, 0.32];   // hästen stannar bakom hela blomgruppen (z 0,38–0,45), annars hoppar blommorna fram och bak om benen (Sanna 2026-12-18: "a bit flashy by horse and flower overlap")
const fart = (f, t) => { const a = f(t - 0.01), b = f(t + 0.01), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return d > 0.02 ? 0 : d / 0.02; };   // ett klipp (rad 12) är ingen fart
// rad 12 (Sanna 2026-12-17: "better animation showing horse loose itself from cart"): hästen rycker i selen, draglinan lossnar (LOSS) och faller,
// hästen backar ut (benen baklänges, figuren vänds aldrig), först in bakom vagnen och sedan till gräset, och pekar med mulen
const R12 = S('12'), LOSS = R12 + 0.55, BACK = [R12 + 0.75, R12 + 3.05], RYCK = [R12 + 0.05, LOSS + 0.1];
function hastPos(t) { const p = plats('hast', t) ?? [SX, SZ], o = t - R12;
  if (o >= 0 && t < S('13')) { const u = k01((t - BACK[0]) / (BACK[1] - BACK[0])); p[0] = lerp(HASTP[0], SX, platå(k01((u - 0.12) / 0.88))); p[1] = lerp(HZ, SZ, mjuk(k01(u / 0.4))); }
  if (t >= E19 && t < S('22')) { if (t < E19 + 2.3) { const u = k01((t - E19 - 0.1) / 1.3); return [lerp(SX, GP[0], platå(u)), lerp(SZ, GP[1], mjuk(u))]; }   // backar till blommorna
    const u = k01((t - E19 - 2.3) / 1.7); return [lerp(GP[0], AT, platå(u)), lerp(GP[1], SZ, mjuk(k01(u / 0.4)))]; }   // går fram bakom vagnen, bakom vägen innan den når vagnen
  return p; }
const bakat = t => (t > BACK[0] - 0.05 && t < BACK[1] + 0.05) || (t > E19 + 0.05 && t < E19 + 1.45) || (t > S('22') - 0.05 && t < S('22') + 1.35) ? -1 : 1;   // rad 22: backar ett steg från vagnen efter äpplet
const FASDT = 1 / 60, FAS = [0]; for (let i = 1; i * FASDT < DURATION + 1; i++) { const t = i * FASDT, f = fart(hastPos, t); FAS.push(FAS[i - 1] + FASDT * HAST.takt(f) * bakat(t)); }
const hastFas = t => { const i = Math.max(0, Math.min(FAS.length - 2, t / FASDT)), j = Math.floor(i); return lerp(FAS[j], FAS[j + 1], i - j); };
const nick = (t, a, n = 2, A = 1) => A * Math.sin(2 * PI * (t - a) / 0.5) * bump(a, a + 0.5 * n, t, 0.12);   // n nickar på 0,5 s
const blink = (t, f = 0) => ((t + f) % 3.7) < 0.13 || ((t + f) % 9.1) > 8.97;
// huvudets grundläge (riggens hg: + = mulen upp, ned px nedåt), blicken (riggens titt: + = bakåt), glad mun, stora ögon
const D12 = S('12') + 1.6 + L('12');   // rad 20–21 (hästen tar ett äpple och äter) strukna (Sanna 2026-12-18: "skip this scene of horse eating")
const HG_AT = 12, NED_AT = 34;   // så långt ner mulen går i vagnen
const HK = {   // rad 08–09: mulen upp och ner medan den lyssnar mot kullen; 19c: ner i gräset två gånger medan den letar efter äpplet
  hg: [[0, -4], [S('05') + 0.9, -2], [S('06') + 0.1, -2], [S('06') + 0.5, -14], [S('07'), -14], [S('07') + 0.4, 4], [S('08') + 0.2, 4], [S('08') + 0.6, 12], [S('08') + 2.2, 12], [S('08') + 2.7, 3], [S('09') + 0.4, 3], [S('09') + 0.8, 13], [S('09') + 2.4, 13], [S('09') + 2.9, 3], [S('09') + 4.2, 3], [S('09') + 4.6, 12], [R12, 8], [R12 + 0.3, 2], [LOSS + 0.1, 2], [LOSS + 0.4, 6], [BACK[1] - 0.2, 6], [BACK[1] + 0.25, -20], [D12 + 0.1, -20], [D12 + 0.6, 0], [C19 + 0.1, 0], [C19 + 0.5, 6], [C19 + 1.2, 6], [C19 + 1.7, -8], [C19 + 2.6, -8], [C19 + 3.0, 6], [C19 + 3.6, 6], [C19 + 4.1, -8], [D19, -8], [D19 + 0.3, -2], [E19 + 1.35, -2], [E19 + 1.75, HG_MARK], [GRIP + 0.1, HG_MARK], [GRIP + 0.5, -4], [SLAPP - 0.45, -4], [SLAPP - 0.05, -HG_AT], [SLAPP + 0.1, -HG_AT], [SLAPP + 0.5, -3], [S('22'), -3]],
  ned: [[0, 0], [S('06') + 0.1, 0], [S('06') + 0.5, 30], [S('07'), 30], [S('07') + 0.4, 0], [BACK[1] - 0.2, 0], [BACK[1] + 0.25, 20], [D12 + 0.1, 20], [D12 + 0.6, 0], [C19 + 1.2, 0], [C19 + 1.7, 16], [C19 + 2.6, 16], [C19 + 3.0, 0], [C19 + 3.6, 0], [C19 + 4.1, 16], [D19, 16], [D19 + 0.3, 0], [E19 + 1.35, 0], [E19 + 1.75, NED_MARK], [GRIP + 0.1, NED_MARK], [GRIP + 0.5, 6], [SLAPP - 0.45, 6], [SLAPP - 0.05, NED_AT], [SLAPP + 0.1, NED_AT], [SLAPP + 0.5, 0], [S('22'), 0]],
  titt: [[0, 0], [S('07'), 0], [S('07') + 0.35, 1], [S('08'), 1], [S('08') + 0.4, -1], [LOSS + 0.2, -1], [LOSS + 0.5, 1], [BACK[1] - 0.3, 1], [BACK[1], -1], [TRILL0, -1], [TRILL0 + 0.3, 0.6], [STOPP, 0.6], [C19, -1], [C19 + 1.2, -1], [C19 + 1.6, 0.6], [C19 + 2.6, 0.6], [C19 + 3.0, -1], [D19, -1], [D19 + 0.3, 1], [GRIP, 1], [GRIP + 0.4, 0], [SLAPP + 0.6, 0], [SLAPP + 0.9, -1], [S('22'), -1], [S('23'), 0]],
  gl: [[0, 1], [S('05') + 0.9, 1], [S('05') + 1.2, 0.2], [S('07'), 0.2], [S('07') + 0.3, -0.3], [S('08'), -0.3], [S('08') + 0.4, 0.5], [S('10') + 1.4, 1]],
};
const stora = t => Math.max(bump(LOSS - 0.05, LOSS + 0.6, t, 0.12), bump(S('05') + 0.85, S('06') + 0.2, t, 0.2), bump(S('08') + 0.15, S('10') + 2.4, t, 0.25), bump(TL - 0.05, TL + 1.2, t, 0.15), bump(TRILL0, LAND + 0.5, t, 0.12), bump(D19, D19 + 0.8, t, 0.12));
const dra = t => bump(S('06') + 0.2, S('07') + 0.2, t, 0.45);
const sele = () => true;   // bukgjorden sitter kvar; draglinan hänger från ringen när den har lossnat
function hastLage(t) {   // { x, z, pose till rita() }
  const [x, z] = hastPos(t), f = fart(hastPos, t), gar = mjuk(k01(f / 0.06)), e = dra(t);
  let tr = HAST.travet(hastFas(t), f, gar, false);
  if (e > 0.01 && gar < 0.05) {   // drar i selen: lutar fram, bakbenen tar spjärn, hovarna glider lite bakåt och sätts om
    const pu = 0.8 + 0.2 * Math.sin(2 * PI * t / 1.1);
    tr = { v: 0, G: false, dy: -5 * e, lut: -5 * e * pu, hov: d => { const fr = d === 'ben-3' || d === 'ben-4', i = ['ben-1', 'ben-3', 'ben-2', 'ben-4'].indexOf(d), ph = ((t - S('06')) / 1.3 + i * 0.27) % 1, om = bump(0.82, 1, ph, 0.06);
      return { x: e * ((fr ? 8 : 34) + 18 * ph * (1 - om)), lyft: 22 * om * e, vrid: -10 * om * e }; } };
  }
  { const k = bump(...RYCK, t, 0.12); if (k > 0.01) tr = { ...tr, lut: tr.lut - 4 * k + 3 * k * Math.sin(2 * PI * 4.5 * (t - RYCK[0])), dy: tr.dy - 4 * k }; }   // rycker i selen
  const hej = S('03') + 0.35, mhm = [E19 + 5.0, C19 + 0.2, S('07') + 0.6 + L('07') + 0.2, S('12') + 0.1, S('22') + 0.6 + 1.1, S('28') + 0.3 + L('28') - 0.3];
  const tugg = 0, tu = 0;
  let hg = nyckel(HK.hg, t) + 7 * bump(...RYCK, t, 0.12) * Math.sin(2 * PI * 4.5 * (t - RYCK[0])) + 1.2 * Math.sin(2 * PI * t / 2.6) * (1 - gar) * (1 - e) + 3 * gar * Math.sin(2 * tr.v - 0.9) + 6 * e * (Math.sin(2 * PI * t / 1.1) - 0.5);
  let ned = nyckel(HK.ned, t) + 7 * gar * Math.cos(2 * tr.v - 0.7) + 4 * tugg * tu;
  for (const a of [hej, SLAPP + 0.5, S('22') + 0.6 + 0.9, S('24') + 0.6, S('28') + 0.3 + L('28') - 0.5]) { const n = nick(t, a); hg -= 7 * n; ned += 6 * Math.max(0, n); }
  const glad = bump(S('22'), S('23'), t, 0.3) + bump(S('24'), DURATION, t, 0.4);
  const mu = Math.max(0.3 * e, ...mhm.map(a => 0.45 * bump(a, a + 0.7, t, 0.12)), tugg * (0.15 + 0.4 * tu));
  const svans = (1 - gar) * (6 * Math.sin(2 * PI * t / 2.6) + 10 * (bump(TL, TL + 1.0, t, 0.2) + bump(...RYCK, t, 0.1)) * Math.sin(2 * PI * 2.2 * t)) + gar * (-16 + 9 * Math.sin(tr.v - 0.6));
  const bl = blink(t) ? 0.08 : 1;
  return { x, z, pose: { trav: tr, hg, ned, mu, gl: nyckel(HK.gl, t) + 0.3 * glad, bl, titt: nyckel(HK.titt, t), stora: stora(t), svans, sele: sele(t) } };
}

// ---- band: repet och draglinan, en remsa i bildens plan längs en kurva ----
function band(rita, w, per) {
  const c = duk(128, 32), x = c.getContext('2d'); rita(x); const t = tex(c); t.wrapS = THREE.RepeatWrapping;
  const N = 24, g = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * 6), uv = new Float32Array((N + 1) * 4), idx = [];
  for (let i = 0; i < N; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  // en fast normal: utan den räknar shadern 0/0, som är svart i molnets renderare men inte på datorn. Tvärs mot solen och vågrät ger den samma färg
  // som provbilderna från datorn (bara himmelsljuset), lika på remsans båda sidor
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((N + 1) * 6).map((_, i) => [0.8064, 0, 0.5914][i % 3]), 3));
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, emissive: new THREE.Color('#fff'), emissiveMap: t, emissiveIntensity: 0.15 })); m.frustumCulled = false; scen.add(m);
  m.satt = (A, B, sag, z) => {   // A, B = [x, y]; sag = hur långt mitten hänger ner
    let s = 0, f = null; for (let i = 0; i <= N; i++) { const u = i / N, p = [lerp(A[0], B[0], u), lerp(A[1], B[1], u) - sag * 4 * u * (1 - u)], q = [B[0] - A[0], B[1] - A[1] + sag * 4 * (2 * u - 1)], l = Math.hypot(...q), n = [-q[1] / l * w / 2, q[0] / l * w / 2];
      if (f) s += Math.hypot(p[0] - f[0], p[1] - f[1]); f = p; pos.set([p[0] + n[0], p[1] + n[1], z, p[0] - n[0], p[1] - n[1], z], i * 6); uv.set([s / per, 1, s / per, 0], i * 4); }
    g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; g.computeBoundingSphere(); };
  return m;
}
const REPET = band(x => { x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#C9974A'; x.fillRect(0, 7, 128, 18); x.strokeStyle = '#E4BC78'; x.lineWidth = 6; for (let i = -1; i < 5; i++) { x.beginPath(); x.moveTo(i * 32, 25); x.lineTo(i * 32 + 18, 7); x.stroke(); } }, 0.0125, 0.022);
REPET.name = 'repet';
const REM = band(x => { x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#B4472F'; x.fillRect(0, 7, 128, 18); }, 0.0085, 0.05); REM.name = 'draglinan';
const knut = (() => { const c = duk(64, 72), x = c.getContext('2d'); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(32, 36, 28, 32, 0, 0, 7); x.fill(); x.fillStyle = '#C9974A'; x.beginPath(); x.ellipse(32, 36, 21, 25, 0, 0, 7); x.fill();
  x.strokeStyle = '#E4BC78'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(18, 26); x.lineTo(46, 38); x.moveTo(18, 40); x.lineTo(44, 52); x.stroke(); return tex(c); })();
const KNUTAR = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.019, 0.021), urklipp(knut)); m.name = 'knuten'; scen.add(m); return m; });
const RING = (() => { const c = duk(48, 48), x = c.getContext('2d'); x.fillStyle = '#FFFDF6'; x.beginPath(); x.arc(24, 24, 22, 0, 7); x.fill(); x.fillStyle = '#E8B84A'; x.beginPath(); x.arc(24, 24, 15, 0, 7); x.fill(); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.012), urklipp(tex(c))); m.name = 'ringen'; scen.add(m); return m; })();

// ---- kaninen: v2-riggen i #kort, ett kort mellan traktorns baksida och framsida när den sitter ----
const K = await v2rigg('kaninen-kanel'), FOT = K.FOTTER, G = K.figur(512, FOT, 1, $('figurer'));
{ const NS = 'http://www.w3.org/2000/svg', el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };   // lerklicken på nosen (kort.html): ovanför munnen
  const n = G.querySelector('.nos').closest('.drag') || G, g = el('g', { class: 'lera', display: 'none' }, n);
  el('path', { d: 'M474 412C470 392 492 380 510 386C524 374 552 380 554 398C568 404 562 428 546 430C536 442 516 436 508 432C494 440 474 430 474 412Z', fill: LERA, stroke: '#FFFDF6', 'stroke-width': 5 }, g);
  el('path', { d: 'M492 402Q506 392 522 398', fill: 'none', stroke: '#B58C62', 'stroke-width': 6, 'stroke-linecap': 'round' }, g); for (const [x, y, r] of [[578, 392, 8], [456, 394, 6]]) el('circle', { cx: x, cy: y, r, fill: LERA }, g); }
VB.h = 1500; const FIG = await figurKort(scen, cam, K, G, { fot: FOT, topp: 31, hojd: 565 * PX,   /* 1,12 × (Sanna 2026-12-18: "make bunny a bit larger") */ blink: 31, kontakt: false }), KAN = FIG.m, { BL } = FIG; KAN.name = 'kaninen';
const KSKK = KSK(0.2);
const ans = (n = 'glad', k = 0.6, titt) => { const f = K.blanda('neutral', K.UTTRYCK[n] ? n : 'glad', k); return titt ? { ...f, titt } : f; };
const SITS = () => TRAKG.localToWorld(v3(tx(488), ty(740), 0.0015));   // bakom takets kant (0,003): öronen går in under taket, inte framför det
const G1 = [T - 0.19, TZ + 0.14], KN = [V + 0.25, VZ + 0.06], K13 = S('13'), K14 = S('14');   // landar framför kroken, knyter framför dragstången
const SKUTT = [[K13 + 1.35, K13 + 2.3, G1, KN], [K13 + 3.15, K14, KN, G1]], KNYT = [K13 + 2.35, K13 + 3.1], TAG = K13 + 1.15;   // TAG: tar repet vid kroken
const mark = ([x, z], y = 0) => v3(x, SIDA + 0.004 + y, z);
function hopp(u, sits, m) { const topp = sits.y + 0.1, y = u < 0.4 ? lerp(sits.y, topp, mjuk(u / 0.4)) : lerp(topp, m.y, ((u - 0.4) / 0.6) ** 2);   // lågt upp ur sätet under taket, ut framför traktorn (u 0,23, benen syns) innan öronen når över taket, ner
  return v3(lerp(sits.x, m.x, mjuk((u - 0.2) / 0.8)), y, u < 0.23 ? sits.z : lerp(sits.z + 0.02, m.z, mjuk((u - 0.23) / 0.3))); }
function kaninPlats(t) {   // [plats, i luften 0–1, 0 i sätet … 1 på marken, åt vilket håll den skuttar]
  const sits = SITS();
  if (t < K13 + 0.1 || t >= K14 + 0.85) return [sits, 0, 0, 0];
  if (t < K13 + 0.9) { const u = (t - K13 - 0.1) / 0.8; return [hopp(u, sits, mark(G1)), Math.sin(PI * u), u, -1]; }
  if (t >= K14) { const u = 1 - (t - K14) / 0.85; return [hopp(u, sits, mark(G1)), Math.sin(PI * u), u, 1]; }
  for (const [a, b, f, g] of SKUTT) if (t >= a && t < b) { const u = (t - a) / (b - a), h = Math.abs(Math.sin(2 * PI * u)); return [mark([lerp(f[0], g[0], platå(u)), lerp(f[1], g[1], platå(u))], 0.035 * h), h, 1, Math.sign(g[0] - f[0])]; }
  return [mark(t < SKUTT[0][0] ? G1 : t < SKUTT[1][0] ? KN : G1), 0, 1, 0];
}
// uttrycken per stund: [från, uttryck, styrka, blick]
const ANS = [[0, 'glad', 0.6, [-12, 2]], [S('10') + 1.3, 'glad', 1, [0, 2]], [S('11'), 'jatteglad', 1, [4, 0]], [S('12'), 'glad', 0.6, [-10, 2]], [K13, 'nyfiken', 1, [-12, 6]], [K14 + 0.9, 'glad', 1, [6, 0]],
  [S('15'), 'nyfiken', 1, [-12, 2]], [S('16'), 'glad', 1, [6, 0]], [TL, 'jatteglad', 1, [4, 0]], [S('18') + 0.28, 'forvanad', 1, [0, 6]], [S('18') + 2.0 + L('18') + 0.2, 'fnissig', 1, [0, 2]], [S('19'), 'glad', 1, [2, 0]], [B19 + 0.35, 'forvanad', 1, [-12, 4]], [C19, 'nyfiken', 1, [-12, 2]], [SLAPP + 0.2, 'jatteglad', 1, [-12, 0]],
  [S('22'), 'jatteglad', 1, [-8, 0]], [S('23'), 'glad', 1, [8, 0]], [S('25'), 'glad', 1, [0, 4]], [S('25') + 0.6 + L('25') + 0.2, 'jatteglad', 1, [0, 0]], [S('27'), 'glad', 1, [0, 0]],
  [S('28') + 1.2, 'glad', 1, [-10, 0]], [S('29'), 'jatteglad', 1, [0, 0]]];
const VINK = [[S('11') + 0.15, S('12') - 0.15, false], [S('22') + 1.5, S('23') + 0.4, false], [S('29') + 0.4, DURATION, true]];   // vinkar i sätet (HEJ, armen bakom kroppen men högt)
const SKUTTSATE = [S('26') + 0.2, S('26') + 0.75];
const drar = t => Math.max(bump(K14 + 1.4, S('15') + 0.25, t, 0.35), bump(S('16') + 0.45, S('17') - 0.1, t, 0.35), bump(S('17') + 0.45, TL + 0.15, t, 0.3));
function kaninen(t) {
  const [pos, luft, u, rikt] = kaninPlats(t), a = ANS.findLast(s => t >= s[0]), sats = u < 0.23;
  let f = ans(a[1], a[2], a[3]), p = { ...K.POSE0, ...(K.POSER.neutral || {}), rikt: 0.3 };
  { const b = ANS[ANS.indexOf(a) - 1], k = mjuk((t - a[0]) / 0.18); if (b && k < 1) { const g = ans(b[1], b[2]);   // huvudet, öronen och armarna glider till nästa uttryck på 0,18 s, ögonen och munnen byter direkt (inga halva ögon)
    for (const n of ['luta', 'strack']) f[n] = lerp(g[n], f[n], k); for (const n of ['oron', 'armar']) f[n] = f[n].map((v, i) => lerp(g[n][i], v, k)); } }
  [f, p] = K.vila(f, p, t); f.titt = a[3];
  if (!sats) { p.rikt = rikt ? 0.4 * rikt : t < KNYT[1] + 0.05 && t > K13 + 0.9 ? -0.3 : 0.3; p.armar = [70 * luft, 70 * luft]; }
  if (t > TAG && t < KNYT[0]) p.armar = [40, 40 + 25 * luft];   // bär repet
  if (t >= KNYT[0] && t < KNYT[1]) { const k = bump(...KNYT, t, 0.15), s = Math.sin(2 * PI * 3 * t); p.armar = [45 + 12 * s * k, 45 - 12 * s * k]; p.luta = -4 * k; }
  if (sats) { p.luta = 6 * drar(t) + 3 * bump(TL - 0.05, TL + 0.8, t, 0.2); }
  for (const [a0, b0, stor] of VINK) if (t >= a0 && t < b0) { const k = bump(a0, b0, t, 0.35), v = (stor ? 92 : 88) + (stor ? 14 : 10) * Math.sin(2 * PI * (stor ? 1.5 : 1.3) * (t - a0));
    p.armar = [lerp(p.armar?.[0] ?? 0, v, k), lerp(p.armar?.[1] ?? 0, -30, k)]; p.armY = lerp(p.armY ?? 0, -185, k); p.gom = [0.15 * k, 0.7 * k]; p.rikt = lerp(p.rikt, 0, k); p.luta = (p.luta || 0) + (stor ? 1.5 : 1) * k * Math.sin(2 * PI * 1.3 * (t - a0)); }
  if (t >= SKUTTSATE[0] && t < SKUTTSATE[1] + 0.5) p.armar = [60, 60];
  { const a = S('18') + 2.4, k = bump(a, a + 1.5, t, 0.3); if (k) p.luta = (p.luta || 0) + 3.5 * k * Math.sin(2 * PI * 2.2 * (t - a)); }   // skakar lite på huvudet åt leran medan Malin pratar
  for (const b of [D12 + 0.1, S('25') + 0.6 + L('25') + 0.35]) [f, p] = t >= b && t < b + 2 ? K.nicka(f, p, t - b) : [f, p];
  if (!p.gom) p.gom = (p.armar || [0, 0]).map(v => 0.16 * mjuk((v - 20) / 60));
  return { pos, luft, sats, f: renaOgon(BL, f, t), p };
}
const SKUTTY = t => 0.04 * Math.max(0, ...[0, 1].map(i => { const a = SKUTTSATE[0] + i * 0.55, u = (t - a) / 0.45; return u > 0 && u < 1 ? Math.sin(PI * u) : 0; }));

// ---- lera: stänket när vagnen lossnar, klicken som flyger upp och landar på nosen ----
const klump = (w, h, s = 1) => { const c = duk(w, h), x = c.getContext('2d'), form = e => { x.beginPath(); for (let i = 0; i <= 40; i++) { const v = i / 20 * PI, k = 1 + 0.08 * Math.sin(3 * v + 1) * s; x.lineTo(w / 2 + (w * 0.44 - e) * k * Math.cos(v), h / 2 + (h * 0.44 - e) * k * Math.sin(v)); } x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.fillStyle = LERA; form(w * 0.08); x.fill(); x.fillStyle = '#B58C62'; x.beginPath(); x.ellipse(w * 0.4, h * 0.36, w * 0.1, h * 0.07, -0.4, 0, 7); x.fill(); return tex(c); };
const STANK = Array.from({ length: 6 }, (_, i) => ({ m: fri(klump(64, 48), 0.03 - 0.004 * (i % 3), 0.022 - 0.003 * (i % 3)), vx: -0.32 + 0.126 * i, vy: 0.5 + 0.18 * ((i * 0.618) % 1), z: 0.03 + 0.02 * (i % 2) }));
const KLICK = fri(klump(96, 80, 1.6), 0.03, 0.025), KLICK0 = TL + 0.08, KLICK1 = S('18') + 0.3;
const RUND = fri(APT, 190 * SP, 218 * SP), TAGET = 0, TRILL = fri(APT, 190 * SP, 218 * SP), TRILLN = 4, AR = 0.5 * 218 * SP, ASK = KSK(0.03);   // TRILL: äpplet som trillar av (APPLEN[4], främre raden längst bak)   // äpplet hästen tar ur vagnen (APPLEN[TAGET], bakre raden längst till vänster)
// lera på traktorn (Sanna 2026-12-17: "add more splatter of mud to the tractor"): klickar flyger från vagnens hjul och fastnar på traktorns bakdel och sida
const TLERA = [[300, 600, 0.03], [430, 545, 0.024], [650, 640, 0.034], [700, 515, 0.028], [830, 630, 0.03]]   // på den gröna karossen (px i traktor-gron-v2); hälften så många, baktill bara två små (Sanna 2026-12-18: "a bit less splatter on tractor, mainly back part")
  .map(([x, y, w], i) => { const m = del(TRAKG, klump(96, 80, 1.6), w * TSKALA, w * TSKALA * 0.83, tx(x), ty(y), 0.0125); m.rotation.z = i * 1.7; m.name = 'leran-traktorn'; return { m, x, y, t0: TL + 0.5 + 0.05 * i, f: fri(klump(96, 80, 1.6), 0.016, 0.013) }; });
// ---- avgaspuffarna (082:s runda puff): bakom traktorn, stiger över taket. Och de två bakom kullen (rad 09) ----
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(400, 360, ['#DDE1E6', '#EEF1F4', '#CBD1D9']), 0, 0); x.restore(); return tex(c); })();
const PUFFAR = Array.from({ length: 10 }, () => fri(ROK, 0.1, 0.09));
const FODD = [], TBACK = R12 + 3.0;   // FODD: när en puff kommer ur röret, TBACK: traktorn backar närmare vagnen
for (let a = S('10') + 0.7; a < S('10') + 1.7; a += 0.5) FODD.push(a);   // först när traktorn syns (Sanna 2026-12-17: "remove puffs before we see tractor")
for (let a = TBACK; a < TBACK + 1.3; a += 0.45) FODD.push(a);
for (const [a, b] of [[K14 + 1.3, S('15') + 0.2], [S('16') + 0.4, S('17') - 0.1], [S('17') + 0.4, TL + 0.3], [S('23') + 0.2, S('23') + 5.6]]) for (let s = a; s < b; s += 0.55) FODD.push(s);
FODD.push(B19, K14 + 0.4, S('16') + 0.4, S('19') + 0.15, S('28') + 0.95);
const PIPA = [842, 330], KULLPUFF = [];   // inga puffar bakom kullen: bara ljudet
const TUTAR = RADER.flatMap(r => (r.ljud || []).filter(l => l[0].startsWith('leksakstut')).map(l => r.t + l[1]));   // när tutan låter (rader.mjs)

// ---- kameran (som animatiken): glider mellan radernas vyer, en svag inglidning i varje bild ----
function vy(i, e) { const s = RADER[i].s, [p, m, f] = O.VY[s.vy](s.g ?? 0); return { p, m, f, d: 1 - 0.035 * e }; }
function kameran(i, o) {
  const r = RADER[i], till = vy(i, k01(o / r.d)); till.p.lerpVectors(till.m, till.p, till.d);
  if (i && !r.klipp) { const u = mjuk(o / (r.glid ?? 1.3)); if (u < 1) { const f = vy(i - 1, 1); f.p.lerpVectors(f.m, f.p, f.d); till.p.lerpVectors(f.p, till.p, u); till.m.lerpVectors(f.m, till.m, u); till.f = lerp(f.f, till.f, u); } }
  return till;
}
// shortsen i helskärm (bara ?short): [filmtid, x, bak, upp] som sikte i uppslag.js (scenen har egen kamera). x = andel av 16:9-bildens bredd som står mitt i bilden,
// bak × längre bort (bilden visar 0,316 × bak av bredden), upp = andel av höjden uppåt. Klippen: avsnitt/gor-shorts-ur-srt.py
const SIKTE = [[16.5,0.48,1.8,-0.06], [21.52,0.48,1.8,-0.06], [22.8,0.47,2.35,-0.1], [28.99,0.47,2.35,-0.1], [30.3,0.23,1.15,0], [38.9,0.23,1.15,0], [40.2,0.57,1.85,-0.08], [43.13,0.57,1.85,-0.08], [44.4,0.57,1.55,-0.02], [46.65,0.57,1.55,-0.02],
  [55.9,0.68,1.7,0], [57.2,0.62,1.55,0], [60.2,0.62,1.55,0], [61.4,0.32,1.5,0], [63.2,0.32,1.5,0], [64.4,0.62,1.55,0], [65.9,0.62,1.55,0], [67,0.33,1.6,0], [69.9,0.36,1.7,0], [71.0,0.58,2,-0.04], [72.0,0.5,1.35,0.02], [76.1,0.5,1.35,0.02], [77.4,0.44,2.5,-0.12], [79.16,0.44,2.5,-0.12],
  [79.17,0.68,2.2,-0.1], [79.8,0.68,2.2,-0.1], [81.1,0.42,2.05,-0.1], [83.92,0.42,2.05,-0.1], [85.2,0.46,2.2,-0.1], [89.2,0.465,2.2,-0.1], [90.3,0.355,1.0,0.22], [91.7,0.355,1.0,0.22], [93.2,0.33,1.65,-0.08], [94.2,0.33,1.65,-0.08], [96,0.76,1.65,-0.08], [99.07,0.76,1.65,-0.08]];
function sikta(t, k) {
  const i = Math.max(0, SIKTE.findLastIndex(r => r[0] <= t)), a = SIKTE[i], b = SIKTE[i + 1] ?? a, e = b[0] - a[0] < 0.02 ? 0 : mjuk((t - a[0]) / (b[0] - a[0])), [, x, bak, upp] = a.map((v, j) => lerp(v, b[j], e));
  const h = Math.tan(k.f * GR / 2), dir = cam.getWorldDirection(v3()), d = k.m.clone().sub(cam.position).dot(dir), ax = n => v3().setFromMatrixColumn(cam.matrixWorld, n);
  cam.position.addScaledVector(ax(0), (x - 0.5) * 2 * d * h * 16 / 9).addScaledVector(dir, d * (1 - bak)).addScaledVector(ax(1), -upp * 2 * d * bak * h);
}
const BANA = FIA.map(b => b.map(([id, o, ...p]) => [S(id) + o, ...p]));
function fiaVid(t) { for (const b of BANA) if (t >= b[0][0] && t < b.at(-1)[0]) { const i = b.findLastIndex(p => p[0] <= t), u = (t - b[i][0]) / (b[i + 1][0] - b[i][0]), q = n => b[Math.max(0, Math.min(b.length - 1, i + n))];
  return [1, 2, 3, 4, 5].map(k => { const [a, c, d, e] = [-1, 0, 1, 2].map(n => q(n)[k]); return k > 3 ? lerp(c, d, u) : 0.5 * (2 * c + (d - a) * u + (2 * a - 5 * c + 4 * d - e) * u * u + (3 * c - a - 3 * d + e) * u ** 3); }); } return null; }

// ---- en bildruta ----
const sjunkK = [[0, 0], [S('05') + 0.45, 0], [S('05') + 1.15, 90], [K14 + 1.5, 90], [K14 + 2.3, 66], [K14 + 3.1, 72], [S('15') + 0.1, 72], [S('15') + 0.75, 90], [S('16') + 0.6, 90], [S('16') + 1.9, 35], [S('17') + 0.6, 35], [S('17') + 1.4, 24], [TL - 0.1, 30], [TL + 0.3, 0]];
const lutaK = t => -2.2 * Math.abs(Math.sin(2 * PI * (t - B19 - 0.05) / 0.5)) * bump(B19, B19 + 0.55, t, 0.08) + 1.2 * drar(t) * Math.sin(2 * PI * 2.3 * t) + 2.5 * Math.sin(2 * PI * (t - S('15')) / 0.9) * bump(S('15'), S('15') + 1.3, t, 0.15) - 2 * Math.abs(Math.sin(2 * PI * (t - TL) / 1.4)) * bump(TL + 0.2, TL + 1.4, t, 0.15);   // rubbas, gungar tillbaka, studsar upp (bakänden lyfter bara, aldrig ner genom marken)
async function bildruta(t) {
  const i = Math.max(0, RADER.findLastIndex(r => r.t <= t + 1e-6)), r = RADER[i], o = t - r.t; O.liv(t);
  // vagnen
  const vp = plats('vagn', t), sj = nyckel(sjunkK, t); VAGNG.visible = VSK.visible = !!vp;
  if (vp) { VAGNG.position.set(vp[0], SIDA, vp[1]); VLUT.rotation.z = Math.asin(sj / 749) + lutaK(t) * GR;
    for (const h of VHJUL) { h.m.rotation.z = -vp[0] / h.r; if (h.lerig) { h.lerig.rotation.z = h.m.rotation.z; h.lerig.visible = t > S('05') + 0.8; } }
    APPLEN[TAGET].visible = true; APPLEN[TRILLN].visible = !(t >= TRILL0 && t < SLAPP + 0.15); VSK.position.set(vp[0], SIDA + 0.0015, vp[1] + 0.004);
    VALL.visible = sj > 4 && t < TL + 0.5; VALL.position.set(vp[0] + sx(380), SIDA - 0.004, vp[1] + 0.012); VALL.scale.set(1, (0.25 + sj / 70) * mjuk(sj / 30), 1); }
  // traktorn
  const tp = plats('trak', t); TRAKG.visible = TSK.visible = !!tp;
  if (tp && t >= R12 && t < S('13')) tp[0] = TRAK[0] + TRAKIN * (1 - platå(k01((t - TBACK) / 1.3)));
  if (tp) { const x = tp[0] + 0.012 * drar(t) + 0.01 * bump(B19 - 0.05, B19 + 0.35, t, 0.12), stopp = S('10') + 1.6, gung = 1.4 * Math.sin(2 * PI * (t - stopp) / 0.6) * Math.exp(-Math.max(0, t - stopp) * 3) * (t > stopp - 0.05 ? 1 : 0) - 0.8 * drar(t);
    const y = 0.0012 * Math.sin(2 * PI * 9 * t) * (t > S('10') ? 1 : 0) + 0.004 * Math.max(...TUTAR.flatMap(a => [a, a + 0.26].map(p => bump(p, p + 0.2, t, 0.07))));   // en liten studs på varje tut
    TRAKG.position.set(x, SIDA + Math.max(0, y), tp[1]); TRAKG.rotation.z = gung * GR; for (const h of THJUL) h.lera.rotation.z = h.m.rotation.z = -x / h.r;
    TUTB.forEach((m, i) => { const [o, sk] = tutBage(t, i); m.visible = o > 0.02; m.material.opacity = o; m.scale.setScalar(sk); }); TSK.position.set(x, SIDA + 0.0015, tp[1] + 0.004); }
  // hästen
  const hl = hastLage(t); HAST.mesh.position.set(hl.x, SIDA + 0.001, hl.z); HAST.SK.position.set(hl.x, SIDA + 0.0026, hl.z + 0.01); HAST.rita(hl.pose);
  REM.visible = RING.visible = hl.pose.sele && !!vp;
  if (REM.visible) { const a = HAST.punkt(HAST.SELE, hl.pose), z = hl.z + 0.012; let b, sag = 0.002;
    if (t < LOSS) { const d = vagnPunkt(...DRAG); b = [d.x, d.y]; }
    else {   // lossnar: ringen hoppar av kroken, faller till marken vid vagnen och ligger kvar tills hästen har backat förbi, sedan släpar den efter
      const d = vagnPunkt(...DRAG), u = k01((t - LOSS) / 0.4), mark = SIDA + 0.006;
      b = [Math.min(d.x, a[0] + 0.05), lerp(d.y + 0.012 * Math.sin(PI * Math.min(1, u * 2)), mark, u * u)]; sag = lerp(0.002, 0.012, u); }
    REM.satt(a, b, sag, z); RING.position.set(b[0], b[1], z + 0.001); }
  // kaninen
  const kn = kaninen(t); KAN.visible = !!tp; K.rita(G, kn.f, kn.p);
  G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => kn.sats ? e.setAttribute('display', 'none') : e.removeAttribute('display'));
  G.querySelector('.lera').setAttribute('display', t > KLICK1 ? 'inline' : 'none');
  KAN.position.copy(kn.pos); if (kn.sats) { KAN.position.y += SKUTTY(t); KAN.rotation.z = TRAKG.rotation.z; } else KAN.rotation.z = 0;
  KSKK.visible = KAN.visible && !kn.sats && kn.pos.y < SIDA + 0.2; KSKK.position.set(kn.pos.x, SIDA + 0.0016, kn.pos.z + 0.004); KSKK.scale.setScalar(1 - 0.5 * kn.luft);
  // repet: från kroken; kaninen bär änden till dragstången och knyter den
  const krok = tp && TRAKG.localToWorld(v3(tx(KROK[0] + 6), ty(KROK[1]), 0)), rz = 0.166;
  REPET.visible = !!tp && t > TAG; KNUTAR.forEach(k => { k.visible = REPET.visible; });
  if (REPET.visible) {
    // bärs i högra tassen (repet släpar bakåt mot traktorn), läggs runt dragstången från KNYT[0]; bakom kroppen syns det inte
    const d = vagnPunkt(...DRAG); let b = [d.x, d.y], sag;
    if (t < KNYT[0] + 0.5) { const e = G.querySelector('.arm-r'), q = new DOMPoint(...K.HAND.r).matrixTransform(G.getScreenCTM().inverse().multiply(e.getScreenCTM())), w = FIG.fig2varld([q.x, q.y]), k = mjuk((t - KNYT[0]) / 0.5); b = [lerp(w.x, d.x, k), lerp(w.y, d.y, k)]; sag = 0.03; }
    else { const sp = t < TL - 0.15 ? drar(t) : Math.max(1 - mjuk(k01((t - TL - 0.5) / 0.4)), 0.6 + 0.4 * bump(S('23'), S('24'), t, 0.5));   // spänt tills vagnen står (TL + 0,5)
      sag = lerp(0.045, 0.002, sp); }
    REPET.satt([krok.x, krok.y], b, sag, rz); KNUTAR[0].position.set(krok.x, krok.y, rz + 0.001); KNUTAR[1].position.set(b[0], b[1], rz + 0.001); KNUTAR[1].visible = t > KNYT[0] + 0.5; }
  // stänket och klicken
  for (const { m, vx, vy, z } of STANK) { const u = t - TL - 0.02, y = 0.02 + vy * u - 1.6 * u * u; m.visible = vp && u > 0 && y > 0 && u < 1; if (m.visible) { const h = vagnPunkt(409.5, 795); m.position.set(h.x + vx * u, SIDA + y, vp[1] + z); m.rotation.z = u * 6 * vx; } }
  KLICK.visible = t > KLICK0 && t < KLICK1; if (KLICK.visible) { const u = (t - KLICK0) / (KLICK1 - KLICK0), h = vagnPunkt(409.5, 795), n = FIG.fig2varld([512, 412]); KLICK.position.set(lerp(h.x, n.x, u), lerp(SIDA + 0.03, n.y, u) + 0.5 * 4 * u * (1 - u), lerp(vp[1] + 0.03, n.z + 0.004, u)); KLICK.rotation.z = 9 * u; KLICK.scale.setScalar(lerp(1.7, 1, u)); }   // stor i luften, lika stor som klicken på nosen när den landar
  for (const lk of TLERA) { const u = (t - lk.t0 + 0.42) / 0.42, mal = tp && TRAKG.localToWorld(v3(tx(lk.x), ty(lk.y), 0.03)), h = vp && vagnPunkt(409.5, 795);
    lk.f.visible = !!(tp && vp) && u > 0 && u < 1; if (lk.f.visible) { lk.f.position.set(lerp(h.x, mal.x, u), lerp(SIDA + 0.03, mal.y, u) + 0.22 * 4 * u * (1 - u), lerp(vp[1] + 0.03, mal.z, u)); lk.f.rotation.z = 8 * u; }
    const k = k01((t - lk.t0) / 0.12); lk.m.visible = !!tp && k > 0; lk.m.scale.set(1.25 - 0.25 * k, 0.7 + 0.3 * k, 1); }
  for (const h of THJUL) h.lera.visible = t > TL + 0.2;
  // äpplet: rullar över kanten bakåt och ner i mulen, knapras upp
  RUND.visible = false;   // rad 20–21 strukna: hästen äter inget äpple ur vagnen
  // äpplet som trillar av: studsar ur vagnen över kanten, landar på vägen, rullar till blommorna, gungar till (19d), i mulen, ner i vagnen
  TRILL.visible = !!vp && t >= TRILL0 && t < SLAPP + 0.15; ASK.visible = TRILL.visible && t >= LAND && t < GRIP; let arz = 0;
  if (TRILL.visible) { const A = vagnPunkt(430, -18), L1 = [A.x - 0.14, 0.24];
    if (t < LAND) { const u = (t - TRILL0) / (LAND - TRILL0); TRILL.position.set(lerp(A.x, L1[0], u), lerp(A.y, SIDA + AR, u) + 0.07 * 4 * u * (1 - u), lerp(A.z - 0.003, L1[1], k01((u - 0.5) / 0.5))); arz = 4 * u; }   // ovanför kanten först, sedan fram mot vägkanten
    else if (t < GRIP) { const e = 1 - (1 - k01((t - LAND) / (STOPP - LAND))) ** 2, x = lerp(L1[0], APP[0], e), w = bump(D19 + 0.05, D19 + 0.75, t, 0.1);
      TRILL.position.set(x, SIDA + AR + 0.01 * Math.abs(Math.sin(2 * PI * 2 * (t - D19))) * w + 0.012 * Math.max(0, Math.sin(PI * (t - LAND) / 0.25)) * (t < LAND + 0.25 ? 1 : 0), lerp(L1[1], APP[1], e));
      arz = 4 + (L1[0] - x) / AR + 0.3 * Math.sin(2 * PI * 3 * (t - D19)) * w; ASK.position.set(x, SIDA + 0.0016, TRILL.position.z + 0.004); }
    else { const m = HAST.punkt(HAST.HR.mun, hl.pose, true), u = mjuk(k01((t - SLAPP) / 0.15)), d = vagnPunkt(430, -18), g = mjuk(k01((t - GRIP) / 0.35)), gb = k01((t - GRIP) / 0.35);   // mulen når inte ner i gräset: hästen knuffar till, äpplet poppar upp i en liten båge till mulen (plopp)
      const mx = lerp(APP[0], m[0], g), my = lerp(SIDA + AR, m[1] + 0.004, g) + 0.035 * 4 * gb * (1 - gb), mz = lerp(APP[1], hl.z + 0.014, g);
      TRILL.position.set(lerp(mx, d.x, u), lerp(my, d.y, u), lerp(mz, d.z - 0.003, u)); arz = -12 * GR * g; }
    TRILL.scale.setScalar(1); }
  TRILL.userData.rz = arz;
  // puffarna
  let n = 0; for (const a of FODD) { const u = (t - a) / 1.5; if (u < 0 || u > 1 || !tp || n >= PUFFAR.length) continue; const m = PUFFAR[n++], x0 = plats('trak', a)?.[0] ?? tp[0];
    m.visible = true; m.position.set(x0 + tx(PIPA[0]) - 0.05 * u, SIDA + ty(PIPA[1]) + 0.24 * mjuk(u), tp[1] - 0.02); m.scale.setScalar(0.4 + 0.9 * u); m.material.opacity = Math.sin(PI * Math.min(1, u + 0.12)) ** 0.7; }
  for (const [a, dx] of KULLPUFF) { const u = (t - a) / 3.0; if (u < 0 || u > 1 || n >= PUFFAR.length) continue; const m = PUFFAR[n++]; m.visible = true; m.position.set(PUFF[0] + dx - 0.05 * u, SIDA + 0.5 + 0.4 * mjuk(u), PUFF[1]); m.scale.setScalar(1.2 + 1.6 * u); m.material.opacity = Math.sin(PI * Math.min(1, u + 0.1)) ** 0.6; }
  for (; n < PUFFAR.length; n++) PUFFAR[n].visible = false;
  // Fia, kameran, kaninens bild, skärpan, kritringen
  const fa = fiaVid(t), fb = fa && (fiaVid(t + 0.08) || fa); O.fia(t, fa && v3(...fa), fb && v3(...fb), fa?.[3], fa?.[4]);
  const k = kameran(i, o); cam.position.copy(k.p); cam.fov = k.f; cam.updateProjectionMatrix(); cam.lookAt(k.m); if (SHORT) { cam.updateMatrixWorld(true); sikta(t, k); } scen.updateMatrixWorld(true);
  for (const m of [...PUFFAR, ...STANK.map(s => s.m), ...TLERA.map(l => l.f), KLICK, RUND, TRILL]) m.quaternion.copy(cam.quaternion);
  TRILL.rotateZ(TRILL.userData.rz);
  if (KAN.visible) await FIG.textur(t);
  DOF.fokus({ mal: r.s.vy === 'titel' || (r.id === '02' && o < 1) ? k.m : v3(k.m.x, k.m.y, 0.13), blur: 0.0028 }); DOF.komp.render();
  const iris = $('iris'); let h = ''; if (r.iris) { const e = o - r.iris[0], w = e < 1.1 ? lerp(1300, 400, mjuk(e / 1.1)) : lerp(400, 0, mjuk((e - 1.5) / 0.7)), p = KAN.position.clone().add(v3(0, 0.12, 0)).project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540;
    if (e > 0) h = `<path d="M0 0H1920V1080H0Z${w > 1 ? `M${x - w} ${y}a${w} ${w} 0 1 0 ${2 * w} 0a${w} ${w} 0 1 0 ${-2 * w} 0Z` : ''}" fill="#101010" fill-rule="evenodd"/>${w > 1 ? `<circle cx="${x}" cy="${y}" r="${w}" fill="none" stroke="#FFF8E0" stroke-width="${Math.min(14, w / 4)}"/>` : ''}`; }
  iris.innerHTML = h;
}

// ---- ljudet: rösten, ljuden ur raderna (nivåerna som animatiken: vol × förstärkningen till −6 dBFS), gårdsljudet från 3 s ----
const VOL = f => 0.7 * (NIV[f.replace('-en/', '/')] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const EXTRA = RD.RAD.flatMap(r => (r.ljud || []).filter(l => l[3]).map(([f, o, v, x]) => ({ t: r.s + o, fil: `${EF}${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
EXTRA.push({ t: 3, fil: `${EF}${MATTA[0]}.mp3`, vol: VOL(MATTA[0]) * MATTA[1] / 0.7, langd: DURATION - 3, loop: true, fadeIn: 1, fade: 2 });
starta({ ...RD, RAD: RD.RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3]) })) }, { ljud: [], rita: (t, b) => b() }, bildruta, { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0], 0], RIT: [], extra: EXTRA });
window.LJUD = window.LJUD.filter(c => c.vol > 0);   // mattan är en mp3 och ligger i EXTRA; starta() lägger sin egen (m4a) med volym 0
// ?en: samma bild vid omräknade tider, så att hästen, traktorn och kaninen följer Shannys ord ("it's out!" när hjulet lossnar)
// ordet när vagnen lossnar (rad 17): "loss" 1,85 på svenska, "out", "raus" och "udało się" på de andra (whisper + silencedetect)
if (EN_L) { const ORD = { '17-dra-dra-loss': [[1.85, { en: 1.7, de: 1.82, pl: 2.11 }[SPR]]] };
  engelska(f => { const n = f.match(/roster\/.*\/(.+)\.m4a$/)?.[1]; return n && EN_L[n] && { sv: EN_L[n][0], en: EN_L[n][1], fil: f, ord: ORD[n] }; });
  // tyska och polska: hästens mhm (1,7 s) väntar tills repliken är slut, eller sänks om det inte finns plats före nästa replik (det dolde "Wagen" i 04e, 2026-12-29)
  if (SPR !== 'en') { const R = window.LJUD.map(c => ({ t: c.t, n: c.fil.match(/roster\/.*\/(.+)\.m4a$/)?.[1] })).filter(r => EN_L[r.n]).map(r => [r.t, r.t + EN_L[r.n][1]]);
    window.LJUD = window.LJUD.map(c => { const r = /hast-mhm/.test(c.fil) && R.find(([a, b]) => c.t >= a && c.t < b); if (!r) return c;
      return R.some(([a]) => a > c.t && a < r[1] + 1.8) ? { ...c, vol: c.vol * 0.4 } : { ...c, t: r[1] + 0.1 }; }); } }
