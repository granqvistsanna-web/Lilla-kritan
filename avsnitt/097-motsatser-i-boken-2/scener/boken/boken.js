// 097 Motsatser i boken 2, grind 6: hela avsnittet i three.js-boken. Uppslaget är storyboardens (../../storyboard/uppslaget.js: 091:s lekplats,
// rosa pärm med glassen, solen saknas i början), raderna och vyerna likaså (../../storyboard/rader.mjs, storyboardens VY).
// Elefanten och kycklingen är var sin v2-rigg på sitt kort (figurKort, som 086). Glassen i vingen ligger i kycklingens rigg bakom högra vingens
// framkopia (storyboardens kort.html, iVingen), och är ett eget kort när den står på gräset. Kritan ritar solen (rad 07) och glassen (rad 11).
// Allt räknas ur t, så seek(t) ger samma bild var filmen än börjar.
// Inget går genom något: kycklingen går bakom glassen när den hämtar den, klättrar på stegens framsida och åker på rännans ovansida (z framför
// kortet), sitter på elefantens hjässa och glider ner framför ansiktet och snabeln. Figurerna fälls ner först när boken stängs.
//   node avsnitt/097-motsatser-i-boken-2/scener/render.mjs avsnitt/097-motsatser-i-boken-2/scener/boken 30 56 70
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, kontur, figurKort, renaOgon, vink, kritan,
  urklipp, djup, skugga, stall, PARM, SLUTET, fallning, ljuset, BONDGARD, djupskarpa, kamera, starta, dataUrl, VB } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggLekplatsen, RK, SKUGGTRAD } from '../../storyboard/uppslaget.js';

const RM = await import('./rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, DURATION, ROSTMAPP } = RD, { ROST } = RM;
const MS = id => S(id) + RR[id].malin[0][1], ME = id => MS(id) + ROST[RR[id].malin[0][0] - 1][1];   // radens replik: början, slut
const PI = Math.PI, SC = scenen(), { scen, cam } = SC, R_ = '/assets/rekvisita/', P_ = '/produktion/three-rum/popupbok/bilder/', NS = 'http://www.w3.org/2000/svg';
const ease = u => (u = k01(u), 0.6 * u + 0.4 * mjuk(u));   // jämn fart med mjuka ändar

// ================= uppslaget (storyboardens, oförändrat) =================
const U = await byggLekplatsen(SC);
U.SOLK.visible = false;   // kritans kontur ritas av kritan-ritar.js i scenen
const KORTEN = [...U.BAK, ...U.GARD, U.SAND, U.RUTSCH];
const OPPNA = S('02'), STANG = S('39'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
FALL.upp(KORTEN); FALL.ner(KORTEN);

// ---- skuggor: mjuka runda fläckar på gräset (figurernas egen kontaktskugga kommer ur figurKort) ----
const MJUK = (() => { const c = duk(256, 128), q = c.getContext('2d'), g = q.createRadialGradient(128, 64, 0, 128, 64, 128);
  g.addColorStop(0, 'rgba(30,60,20,0.55)'); g.addColorStop(0.6, 'rgba(30,60,20,0.22)'); g.addColorStop(1, 'rgba(30,60,20,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 128); return tex(c); })();
function flack(w, d, op) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: MJUK, transparent: true, opacity: op, depthWrite: false }));
  m.rotation.x = -PI / 2; m.renderOrder = 1; m.visible = false; scen.add(m); return m; }
const TRADSKUGGA = flack(1.0, 0.5, 1.0); TRADSKUGGA.position.set(SKUGGTRAD[0] + 0.02, SIDA + 0.003, 0.13);   // mitt under dem och tydligare (Sanna 17/12 2:46)   // skuggträdets skugga, där de vilar (rad 34–38)

// ================= glassen: kortet på gräset =================
const GLASI = await bild(R_ + 'glass-rosa/cut/glass-rosa.png'), GLAST = tex(trim(GLASI)), GH0 = 0.075;   // teckningens höjd (≥ 15 % av bilden i rita-vyn)
const GLAS = (() => { const g = new THREE.PlaneGeometry(GH0 * GLAST.image.width / GLAST.image.height, GH0); g.translate(0, GH0 / 2, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(GLAST))); m.customDepthMaterial = djup(GLAST); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.name = 'glassen'; m.visible = false; scen.add(m); return m; })();
const GLASSKUGGA = flack(0.07, 0.03, 0.8);

// ================= figurerna: två v2-riggar, var sitt kort (086) =================
VB.h = 1500;   // #kort är 1500 hög (index.html), som 086: elefantens öron
const ny = async (mapp, topp, hojd, blink, namn, fore) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')); if (fore) await fore(L, G);
  const F = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink }); F.m.name = namn; L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); return { L, G, F, m: F.m, BL: F.BL, E: F.ENHET, hojd }; };
const EH = 0.36, CH = 0.12, KRONA = 176, SNABEL = [612, 628];   // elefanten 3 gånger kycklingen (storyboarden); riggens px: hjässan, snabelns spets
// glassen i vingen (kort.html iVingen, Sanna 17/12 0:56): struten bakom högra vingens framkopia, greppet = strutens punkt (126, 300) i glass-rosa.png
let GI = null;
const KYC = await ny('kycklingen-pip', 72, CH, 29, 'kycklingen', async (L, G) => {
  const arm = [...G.querySelectorAll('.arm-r')].find(e => (e.getAttribute('href') || '').includes('arm-r-fram'));
  GI = document.createElementNS(NS, 'g'); GI.setAttribute('class', 'glass-i'); GI.style.display = 'none';
  GI.innerHTML = `<defs><clipPath id="bett097"><path/></clipPath></defs><image href="${await dataUrl(R_ + 'glass-rosa/cut/glass-rosa.png')}" width="252" height="427" clip-path="url(#bett097)"/>`;
  arm.parentNode.insertBefore(GI, arm); });
// den stora glassen i elefantens tass (Sanna 18/12 1:39 "can elephant hold icecream"): som kycklingens, struten under högra armens framkopia
// (elsa-arm-r-fram.png), och den följer armen: varje bildruta får den armens transform + tassens mitt (831, 646) i armbilden
let GE = null, GEARM = null;
const ELE = await ny('elefanten-elsa', 125, EH, 41, 'elefanten', async (L, G) => {
  const arm = GEARM = [...G.querySelectorAll('.arm-r')].find(e => (e.getAttribute('href') || '').includes('arm-r-fram'));
  GE = document.createElementNS(NS, 'g'); GE.setAttribute('class', 'glass-e'); GE.style.display = 'none';
  GE.innerHTML = `<defs><clipPath id="bett097e"><path/></clipPath></defs><image href="${await dataUrl(R_ + 'glass-rosa/cut/glass-rosa.png')}" width="252" height="427" clip-path="url(#bett097e)"/>`;
  arm.parentNode.insertBefore(GE, arm); });
const GREPP = { rikt: 0.3, bada: 0, armar: [10, -85], fram: [0, 1], klapp: 40 }, GAT = [760, 560], GS = 0.9;   // kort.html: haller(), GAT, GS
const GVIS = (414 - 14) * GS * KYC.E;   // glassens höjd i vingen i världen (ca 0,049)

// ================= tiderna =================
const EZ = 0.22, CZ = 0.25, E0 = 0.48, C0 = 0.23, GX = 0.11, GZ = 0.26;   // platserna
const EBR = E0 - 0.06;                                   // elefanten efter att ha smakat (rad 18)
const EVR = 0.18;                                        // elefanten vid rutschkanan (rad 25–33)
const CVR = -0.05, CHO = EVR + 0.18;                      // kycklingen bredvid elefanten (rad 28) och till höger om den efter snabeln (rad 30–33)
const SKE = [0.12, 0.14], SKC = [0.32, 0.14];             // i skuggan (rad 34–38)
const GRAB = [S('12') + 3.45, S('12') + 3.9];
// kycklingen äter upp glassen (Sanna 17/12 1:24): tre tuggor (mums-6, -7, -8 i raderna), glassen är borta efter den sista
const BETT = [S('19') + 0.3, S('19') + 3.0, ME('20') + 0.15], BNIV = [130, 260, 440], GONE = BETT[2] + 0.15;
// den stora glassen (manus v3, Sanna 17/12 "Big and small ice cream"): kritan ritar den framför elefanten i rad 18b, fylld 0,45 s före "Stor!" (18c),
// elefanten äter den med snabeln i tre tuggor (19–20), samtidigt med kycklingens sista. Studsar på "stor" (18d) och "kall" (20), den lilla på "liten" och "kall"
const F2 = [MS('18c') - 1.05, MS('18c') - 0.45], EBETT = [S('19') + 1.0, S('19') + 2.2, ME('20') + 0.15], GONE2 = EBETT[2] + 0.15;
const studs = (t, t0) => 1 + 0.14 * Math.sin(PI * k01((t - t0) / 0.4));
const STUDS_STOR = [MS('18d') + 0.13, MS('20') + 1.88], STUDS_LITEN = [MS('18d') + 1.1, MS('20') + 1.88];
const ST = t => STUDS_STOR.reduce((a, b) => a * studs(t, b), 1), LT = t => STUDS_LITEN.reduce((a, b) => a * studs(t, b), 1);
const SOLF = [MS('08') - 1.05, MS('08') - 0.45], GLF = [MS('12') - 1.05, MS('12') - 0.45];   // fyllningarna klara 0,45 s före namnet
// elefanten tar den stora glassen (Sanna 18/12 1:39): två kliv fram till den i "…till den stora elefanten", tassen tar den (glassen glider upp i
// tassen, som kycklingens i rad 12), trutar tack på sitt ljud (18c + 4,24) och håller den tills den är uppäten. EHX: där den står med glassen
const EHX = EBR + 0.05, EGRAB = [ME('18c') - 1.15, ME('18c') - 0.65], EGS = 0.155;   // EGS: glassens höjd i tassen (den lilla i vingen 0,049)

// ---- rutschkanan: rännans ovansida i bildens px (rutschkana-rod-v2.png 1863 × 1158), stegen och plattformen ----
const RKS = RK[2] / 1158, rx = u => RK[0] + (u - 931.5) * RKS, ry = v => (1158 - v) * RKS;
const RANNA = new THREE.CatmullRomCurve3([[1300, 150], [1150, 185], [1030, 260], [930, 380], [830, 530], [720, 700], [600, 830], [450, 905], [250, 950], [60, 975]]
  .map(([u, v]) => v3(rx(u), ry(v), 0)));
const STEGE = [rx(1580), ry(250)], TOPP = [rx(1320), ry(150)], RZ = RK[1] + 0.025;   // stegens mitt och plattformens höjd, rännans topp, z framför kortet
const aket = AK => ({ KLATT: [AK, AK + 0.55], SATT: [AK + 0.55, AK + 0.8], ACK: [AK + 0.8, AK + 1.9], AV: [AK + 1.9, AK + 2.2] });   // klättra, sätta sig, åka, hoppa av
// andra åket (Sanna 17/12 1:43, manus v3 24b) är långsamt: tre ryck, ett på varje "långsamt" (orden 2,21, 3,32 och 4,77 s in i repliken)
const RYCK = [2.21, 3.32, 4.77].map(o => MS('24b') + o);
const AK2 = S('24b') + 1.3, LANGSAMT = { KLATT: [AK2, AK2 + 0.55], SATT: [AK2 + 0.55, AK2 + 0.8], ACK: [RYCK[0], RYCK[2] + 1.0], AV: [RYCK[2] + 1.0, RYCK[2] + 1.3], ryck: RYCK };
const AKEN = [aket(S('22b')), LANGSAMT], { KLATT, ACK, AV } = AKEN[0];
const SANDP = [-0.30, 0.18];   // i gräset vid rännans slut, en bit från badbollen
// elefantens hjässa och snabelns spets i världen
const hjassa = () => ELE.m.localToWorld(v3(0, (ELE.L.FOTTER - KRONA) * ELE.E, 0));
const snabelv = () => ELE.m.localToWorld(v3((SNABEL[0] - 512) * ELE.E, (ELE.L.FOTTER - SNABEL[1]) * ELE.E, 0));
const HUVUD = [S('29') + 0.15, S('29') + 0.85], NERSN = [S('30') + 0.15, S('30') + 1.05], NERAV = [S('30') + 1.05, S('30') + 1.45];
const SITTE = [S('34') + 1.0, S('34') + 1.4];

// ================= vägarna: [start, slut, från [x, z], till [x, z], typ] =================
const ESEG = [
  [S('03') - 0.3, S('03') + 1.0, [1.1, EZ], [E0, EZ], 'ga'],
  [S('18') + 0.1, S('18') + 0.9, [E0, EZ], [EBR, EZ], 'ga'],
  [EGRAB[0] - 1.0, EGRAB[0] - 0.1, [EBR, EZ], [EHX, EZ], 'ga'],   // fram till den stora glassen
  [S('25') + 0.1, S('25') + 6.5, [EHX, EZ], [EVR, EZ], 'kliv'],   // fyra stora långsamma kliv, ett per steg-ljud (rad 25: 0,2, 1,8, 3,4, 5,0)
  [S('34') + 0.1, SITTE[0], [EVR, EZ], SKE, 'ga'],
];
const CSEG = [
  [S('04') - 0.2, S('04') + 1.1, [-0.25, CZ], [C0, CZ], 'tripp'],
  [S('12') + 2.45, GRAB[0] - 0.05, [C0, CZ], [GX - (GAT[0] - 512) * KYC.E, 0.225], 'tripp'],   // till glassen, bakom den (z 0,225 < 0,26)
  [S('13') + 1.3, S('13') + 2.3, [GX - (GAT[0] - 512) * KYC.E, 0.225], [C0, CZ], 'tripp'],
  [S('21') + 2.3, S('22b') - 0.05, [C0, CZ], [STEGE[0], RZ + 0.01], 'tripp'],   // tultar till stegen i slutet av rad 21, springet borta (Sanna 17/12 1:33)
  [S('24b') + 0.25, AKEN[1].KLATT[0] - 0.05, SANDP, [STEGE[0], RZ + 0.01], 'tripp'],   // tillbaka till stegen, framför rutschkanans kort
  [S('27') + 0.3, S('27') + 1.6, SANDP, [CVR, CZ], 'tripp'],
  [S('34') + 0.1, SITTE[0], [CHO, CZ], SKC, 'tripp'],
];
const STEGL = { ga: 0.17 * EH / 0.26, kliv: 0.06, tripp: 0.075, spring: 0.09 };
function vag(SEG, t, start, hojd) {   // → [x, y, z, gång { k, rikt, fas, typ } | null]
  if (t < SEG[0][0]) return [start[0], 0, start[1], null];
  const i = SEG.findLastIndex(s => s[0] <= t), [a, b, f, g, typ] = SEG[i];
  if (t > b) return [g[0], 0, g[1], null];
  const u = (t - a) / (b - a), d = Math.hypot(g[0] - f[0], g[1] - f[1]), rikt = Math.abs(g[0] - f[0]) > 0.02 ? Math.sign(g[0] - f[0]) : 0;
  if (typ === 'kliv') { const n = 4, q = u * n, j = Math.min(n - 1, Math.floor(q)), w = mjuk(q - j), e = (j + w) / n;
    return [lerp(f[0], g[0], e), 0.006 * Math.sin(PI * w), lerp(f[1], g[1], e), { k: bump(a, b, t, 0.3), rikt, fas: (j + w) * 0.4167, typ, amp: 1.2 }]; }
  const e = typ === 'spring' ? u : ease(u), y = typ === 'spring' ? 0.012 * Math.abs(Math.sin(PI * d * e / STEGL.spring)) : 0;
  return [lerp(f[0], g[0], e), y, lerp(f[1], g[1], e), { k: bump(a, b, t, typ === 'spring' ? 0.12 : 0.2), rikt, fas: d * e / STEGL[typ] * 0.4167 * 2, typ, amp: typ === 'spring' ? 1.3 : 1 }];
}

// ================= ljuden som figurerna svarar med: munnen öppnas på varje trut och pip =================
const LJUDT = n => RAD.flatMap(r => (r.ljud || []).filter(l => l[0].startsWith(n)).map(l => r.s + l[1]));
const TRUT = LJUDT('elefant-trut'), PIP = LJUDT('fagelunge-pip');
const munVid = (lista, t) => Math.max(0, ...lista.map(a => bump(a - 0.05, a + 0.45, t, 0.1)));

// ================= uttryck och poser (099:s hjälpare) =================
// andningen (Sanna 18/12 "subtle breathing"): som motorns liv(), kroppen lite högre och bredare och öronen spetsas lite i varje andetag;
// elefanten andas långsamt (4,2 s), kycklingen fortare (3,0 s)
function hjalp(L, t, andetag = 3.6) {
  let f = L.blanda('neutral', 'glad', 0.6), p = { ...L.POSE0 };
  const a = (1 - Math.cos(2 * PI * t / andetag)) / 2;
  [f, p] = L.vila(f, p, t); p = { ...p, armar: [...(p.armar || [0, 0])], fram: [...(p.fram || [0, 0])], strack: (p.strack || 0) + 0.012 * a, bred: (p.bred || 0) + 0.006 * a,
    oron: (p.oron || [0, 0]).map(o => o - 2 * a) };
  const H = {
    get f() { return f; }, get p() { return p; }, set f(v) { f = v; }, set p(v) { p = v; },
    min(n, k) { if (k > 0.001) f = L.blanda(f, n, /jatteglad|sover/.test(n) ? mjuk(k * 2 - 0.5) : k); },
    titt(x, y, k = 1) { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; },
    posen(n, k, mer = {}) { if (k < 0.001) return; const q = { ...L.POSER[n], ...mer }; for (const [nyck, v] of Object.entries(q)) { if (nyck === 'namn') continue;
      p[nyck] = Array.isArray(v) ? v.map((w, j) => lerp(p[nyck]?.[j] || 0, w, k)) : lerp(p[nyck] || 0, v, k); } },
    gang(g) { if (!g || g.k < 0.01) return; const [, ps] = L.steg(g.fas, g.amp * g.k, g.rikt * g.k); p = { ...p, ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: (p.rikt || 0) + 0.35 * g.rikt * g.k }; },
  };
  return H;
}
const i_ = (a, b, t, r = 0.25) => bump(a, b, t, r);

// ---- reaktionerna (Sanna 18/12 "more expressions from animals and reactions overall"): korta slag ovanpå radens uttryck och pose ----
// [t0, typ, sida]: studs (glad, sträcker på sig), hopp (kycklingen, litet skutt), tilt (nyfiken, lutar huvudet mot sida −1/1), oj (förvånad),
// oron (elefanten viftar med öronen), skratt, nick, rys (huttrar). Små och lugna, ett i taget.
const RT = { studs: 0.55, hopp: 0.5, tilt: 1.6, oj: 1.0, oron: 1.0, skratt: 1.2, nick: 1.6, rys: 0.9 };
function reagera(H, t, lista, FIG) {
  for (const [t0, typ, s = 1] of lista) { const u = (t - t0) / RT[typ]; if (u <= 0 || u >= 1) continue;
    const k = Math.sin(PI * u), m = bump(0, 1, u, 0.25);   // k: upp och ner, m: in, håll, ut
    if (typ === 'studs') { H.p.strack += 0.03 * k; H.p.bred -= 0.012 * k; H.min('jatteglad', m); }
    else if (typ === 'hopp') { H.p.lyft = (H.p.lyft || 0) - 45 * k; H.p.armar = H.p.armar.map(a => a + 30 * k); H.min('jatteglad', m); }
    else if (typ === 'tilt') { H.p.luta = (H.p.luta || 0) + 3 * s * m; H.p.boj = (H.p.boj || 0) + 4 * s * m; H.min('nyfiken', 0.8 * m); }
    else if (typ === 'oj') { H.min('forvanad', m); H.p.strack += 0.015 * m; }
    else if (typ === 'oron') { const v = 16 * Math.sin(2 * PI * 2 * u) * k; H.p.oron = H.p.oron.map(o => o + v); H.min('jatteglad', m); }
    else if (typ === 'skratt') { H.min('skrattar', m); H.p.strack += 0.012 * Math.sin(2 * PI * 5 * u) * m; }
    else if (typ === 'nick') [H.f, H.p] = FIG.nick(H.f, H.p, t - t0);
    else if (typ === 'rys') { H.p.luta = (H.p.luta || 0) + 2 * Math.sin(2 * PI * 9 * t) * m; H.min('forvanad', 0.6 * m); }
  }
}

// ---- elefanten ----
function elefanten(t, r, g, FIG) {
  const L = ELE.L, H = hjalp(L, t, 4.2), id = r.id, tl = t - r.s;
  if (t < S('04')) { H.min('jatteglad', i_(S('03') + 0.9, S('04'), t)); H.titt(-4, 0, 1); [H.f, H.p] = vink(H.f, H.p, t - S('03') - 1.15, 2.6); }
  else if (id === '04') { H.titt(-14, 4, mjuk(tl / 0.4)); H.min('glad', 1); }
  else if (id === '05') { H.titt(0, 0, 1); const svar = TRUT.find(a => a > r.s); [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '06') { H.min('jatteglad', 1); [H.f, H.p] = vink(H.f, H.p, tl - 0.15, r.d - 0.3, true); }
  else if (id === '07' || id === '08') { H.posen('upp', mjuk(tl / 0.5) * (id === '07' ? 1 : 1)); H.titt(-2, -14, 1); H.min('nyfiken', 0.7); if (id === '08') H.min('jatteglad', mjuk((t - SOLF[1]) / 0.3)); }
  else if (id === '09' || id === '10') { H.min('glad', 1); const k = id === '09' ? i_(r.s - 0.1, r.e + 0.5, t, 0.3) : i_(r.s - 0.5, r.s + 0.8, t, 0.3), v = Math.sin(2 * PI * 2.0 * t);
    H.p.oron = [lerp(H.p.oron?.[0] || 0, 26 + 22 * v, k), lerp(H.p.oron?.[1] || 0, 26 + 22 * Math.sin(2 * PI * 2.0 * t + 0.6), k)]; H.titt(-10, 2, id === '10' ? 1 : 0); }
  else if (id === '11' || id === '12') { H.min('nyfiken', 1); H.titt(-14, 8, 1); if (id === '12') H.min('jatteglad', mjuk((t - GLF[1]) / 0.3)); }
  else if (id === '13') { H.min('glad', 1); H.titt(-12, 6, 1); }
  else if (id === '14' || id === '15' || id === '16' || id === '17') { H.min(id === '15' ? 'forvanad' : 'nyfiken', 0.7); H.titt(-12, 4, 1); }
  else if (id === '18') { H.min('nyfiken', 1); H.titt(-14, 6, 1); const svar = TRUT.find(a => a > r.s); [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '18b') { H.min('nyfiken', 1); H.titt(12, 8, 1); }
  else if (id === '18c') { H.min('jatteglad', 1); H.titt(12, lerp(8, 2, mjuk((t - EGRAB[1]) / 0.4)), 1); H.posen('upp', i_(r.s, EGRAB[0], t) * 0.5); }   // ser på teckningen, sedan på glassen i tassen
  else if (id === '18d') { H.min('glad', 1); H.titt(lerp(10, -14, mjuk((t - MS('18d') - 0.9) / 0.3)), lerp(2, 8, mjuk((t - MS('18d') - 0.9) / 0.3)), 1); }
  else if (id === '19' || id === '20') { const b = ebettK(t); H.titt(10, 0, 1); H.min('glad', 1); H.min('mums', b); H.p.rikt = (H.p.rikt || 0) + 0.6 * b; H.p.luta = (H.p.luta || 0) + 2 * b; H.p.boj = (H.p.boj || 0) + 5 * b; if (id === '20') H.min('jatteglad', mjuk((t - GONE2 - 0.1) / 0.3)); }   // lutar huvudet mot glassen i tassen vid varje tugga
  else if (id === '21') { H.min('glad', 1); H.titt(-12, 2, 1); }
  else if (id === '22' || id === '22b' || id === '23' || id === '24' || id === '24b') { H.min(id === '24' ? 'jatteglad' : 'glad', 1); H.titt(-14, -2, 1); }
  else if (id === '25') { H.min('glad', 0.8); H.titt(-10, 2, 1); }
  else if (id === '26') { H.posen('upp', mjuk(tl / 0.5) * 0.8); H.titt(-10, -12, 1); H.min('nyfiken', 1); const svar = TRUT.find(a => a > r.s); [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '27') { H.min('forvanad', mjuk((tl - 0.3) / 0.3)); H.titt(-10, lerp(-10, 6, mjuk((tl - 2.2) / 0.5)), 1); H.posen('upp', 1 - mjuk((tl - 2.2) / 0.5)); }
  else if (id === '28') { H.min('jatteglad', mjuk(tl / 0.3)); H.posen('pekar', i_(r.s + 0.1, r.e - 0.2, t), { armar: [0, 70] }); H.titt(-10, -4, 1); }
  else if (id === '29') { H.min('glad', 1); H.titt(0, -12, 1); H.posen('upp', 0.4); }
  else if (id === '30') { H.min('skrattar', i_(NERSN[0] + 0.3, r.e, t)); H.titt(4, 6, 1); }
  else if (id === '31') { H.min('jatteglad', 1); [H.f, H.p] = vink(H.f, H.p, tl - 0.3, r.d - 0.6); H.titt(10, 2, 1); }
  else if (id === '32') { H.min('glad', 1); const v = Math.sin(2 * PI * 1.6 * t); H.p.oron = [22 + 14 * v, 22 + 14 * Math.sin(2 * PI * 1.6 * t + 0.6)]; }
  else if (id === '33') { H.min('nyfiken', 1); H.titt(12, 2, 1); H.titt(-6, -4, mjuk((tl - 1.0) / 0.4)); }
  else if (id === '34' || id === '35' || id === '36' || id === '37') { H.min('glad', 1); H.posen('sitter', id === '34' ? mjuk((t - SITTE[0]) / (SITTE[1] - SITTE[0])) : 1); if (id === '37') H.titt(10, 4, 1); }
  else if (id === '38' || id === '39') { H.posen('sitter', 1); H.min('jatteglad', 1); [H.f, H.p] = vink(H.f, H.p, t - S('38') - 0.3, r.id === '38' ? r.d - 0.4 : 0, true); }
  // den stora glassen i tassen: högra armen fram och upp (framkopian, så att tassen ligger på struten), lite in mot kroppen; varje tugga lyfter den mot munnen
  { const k = ehall(t); if (k > 0.001) { H.p.fram[1] = lerp(H.p.fram[1], 1, k); H.p.armar[1] = lerp(H.p.armar[1], EARM[0] + EARM[1] * ebettK(t), k); H.p.klapp = lerp(H.p.klapp || 0, EARM[2] + EARM[3] * ebettK(t), k); } }
  reagera(H, t, ER, ELE.F);
  if (munVid(TRUT, t) > 0.01) H.min('jatteglad', munVid(TRUT, t));
  H.gang(g);
  return [renaOgon(ELE.BL, H.f, t), H.p];
}

// ---- kycklingen: platsen (vägarna, stegen, rännan, huvudet, snabeln) ----
function kycklingPlats(t) {   // → { x, y, z, g, sitt, rot }
  for (const { KLATT, SATT, ACK, AV, ryck } of AKEN) if (t >= KLATT[0] && t < AV[1]) {
    if (t < KLATT[1]) { const u = (t - KLATT[0]) / (KLATT[1] - KLATT[0]); return { x: STEGE[0], y: STEGE[1] * mjuk(u) + 0.008 * Math.abs(Math.sin(4 * PI * u)), z: RZ + 0.01, klatt: u }; }
    if (t < SATT[1]) { const u = mjuk((t - SATT[0]) / (SATT[1] - SATT[0])); return { x: lerp(STEGE[0], TOPP[0], u), y: lerp(STEGE[1], TOPP[1], u) + 0.01 * Math.sin(PI * u), z: RZ, sitt: u }; }
    if (t < ACK[1]) { const u = ryck ? ryck.reduce((a, r) => a + mjuk((t - r) / 0.9) / ryck.length, 0) : (t - ACK[0]) / (ACK[1] - ACK[0]);
      const q = RANNA.getPointAt(k01(ryck ? u : u * u * (1.6 - 0.6 * u))), tg = RANNA.getTangentAt(k01(u));
      return { x: q.x, y: q.y, z: RZ, sitt: 1, rot: 0.6 * Math.atan2(tg.y, -tg.x) * (1 - mjuk((u - 0.85) / 0.15)), ack: u }; }
    const u = (t - AV[0]) / (AV[1] - AV[0]), q = RANNA.getPointAt(1);
    return { x: lerp(q.x, SANDP[0], mjuk(u)), y: lerp(q.y, 0, u) + 0.03 * Math.sin(PI * u), z: lerp(RZ, SANDP[1], mjuk(u)), sitt: 1 }; }
  if (t >= AV[1] && t < S('24b') + 0.25) return { x: SANDP[0], y: 0, z: SANDP[1], sitt: 1 - mjuk((t - S('24b')) / 0.25) };
  if (t >= AKEN[1].AV[1] && t < S('25') + 0.4) return { x: SANDP[0], y: 0, z: SANDP[1], sitt: 1 - mjuk((t - S('25')) / 0.4) };
  if (t >= HUVUD[0] && t < NERAV[1]) {
    const h = hjassa(), sn = snabelv();
    if (t < HUVUD[1]) { const u = (t - HUVUD[0]) / (HUVUD[1] - HUVUD[0]), e = mjuk(u);
      return { x: lerp(CVR, h.x - 0.01, e), y: lerp(0, h.y - SIDA - 0.012, e) + 0.12 * Math.sin(PI * u), z: lerp(CZ, EZ + 0.004, mjuk(u * 1.4)), hopp: u, sitt: mjuk((u - 0.7) / 0.3) }; }
    if (t < NERSN[0]) return { x: h.x - 0.01, y: h.y - SIDA - 0.012, z: EZ + 0.004, sitt: 1 };
    if (t < NERSN[1]) { const u = (t - NERSN[0]) / (NERSN[1] - NERSN[0]), e = u * u * (1.5 - 0.5 * u);   // framför ansiktet och ner längs snabeln
      const a = v3(h.x - 0.01, h.y - 0.012, EZ + 0.004), m = v3(h.x + 0.03, lerp(h.y, sn.y, 0.45), EZ + 0.016), b = v3(sn.x + 0.012, sn.y - 0.01, EZ + 0.016);
      const q = new THREE.QuadraticBezierCurve3(a, m, b).getPoint(e); return { x: q.x, y: q.y - SIDA, z: q.z, sitt: 1, rot: -0.35 * Math.sin(PI * u) }; }
    const u = (t - NERAV[0]) / (NERAV[1] - NERAV[0]);
    return { x: lerp(sn.x + 0.012, CHO, mjuk(u)), y: lerp(sn.y - SIDA - 0.01, 0, u) + 0.05 * Math.sin(PI * u), z: lerp(EZ + 0.016, CZ, mjuk(u)), sitt: 1 - mjuk(u / 0.6), hopp: u };
  }
  if (t >= NERAV[1] && t < S('34')) return { x: CHO, y: 0, z: CZ };
  const [SEG, start] = t >= S('34') ? [CSEG.slice(6), [CHO, CZ]] : t >= AKEN[1].AV[1] ? [CSEG.slice(5, 6), SANDP] : t >= AV[1] ? [CSEG.slice(4, 5), SANDP] : [CSEG.slice(0, 4), [-0.25, CZ]];
  const [x, y, z, g] = vag(SEG, t, start);
  return { x, y, z, g };
}
const ebettK = t => Math.max(0, ...EBETT.map(b => bump(b - 0.3, b + 0.35, t, 0.2)));   // elefanten sänker snabeln mot den stora glassen
const bettK = t => Math.max(0, ...BETT.map(b => bump(b - 0.25, b + 0.3, t, 0.2)));   // huvudet ner mot glassen vid varje tugga
const EARM = [32, 35, 20, 40];   // elefantens högra arm med glassen: grader upp (utöver uttryckets), extra grader i tuggan, klapp (px in mot kroppen), extra klapp i tuggan
const ehall = t => mjuk((t - EGRAB[0] + 0.25) / 0.5) * (1 - mjuk((t - GONE2 - 0.1) / 0.4));   // armen ut mot glassen, håller, ner när den är uppäten

// reaktionsslagen per figur (se reagera): efter en fråga lutar de huvudet, när något dyker upp studsar eller skuttar de, "Oj!" ger förvånad
const ER = [[S('04') + 1.3, 'oron'], [MS('05') + 0.1, 'tilt', -1], [MS('07') + 0.05, 'oj'], [SOLF[1] + 0.05, 'studs'], [MS('10') + 1.0, 'tilt', -1],
  [GLF[1] + 0.05, 'studs'], [MS('13') + 0.2, 'nick'], [MS('14') + 0.05, 'oj'], [MS('17') + 0.1, 'studs'], [MS('18b') + 1.9, 'tilt', 1],
  [F2[1] + 0.05, 'studs'], [GONE2 + 0.3, 'oron'], [AKEN[0].ACK[0] + 0.4, 'skratt'], [MS('23') + 0.3, 'tilt', -1], [MS('24') + 0.1, 'studs'], [RYCK[1] - 0.2, 'tilt', -1],
  [ME('33') + 0.3, 'nick'], [MS('35') + 0.1, 'tilt', -1]];
const CR = [[MS('05') + 0.2, 'tilt', 1], [MS('07') + 0.05, 'oj'], [SOLF[1] + 0.1, 'hopp'], [GLF[1] + 0.1, 'hopp'], [MS('16') + 0.4, 'tilt', 1], [ME('16') + 1.3, 'rys'],
  [F2[1] + 0.1, 'hopp'], [MS('18') + 1.6, 'tilt', 1], [GONE + 0.3, 'hopp'], [MS('23') + 0.3, 'tilt', 1], [ME('23') + 1.4, 'studs'], [MS('26') + 0.9, 'tilt', 1],
  [MS('27') + 0.05, 'oj'], [MS('28') + 0.7, 'hopp'], [MS('35') + 0.1, 'tilt', 1], [MS('38') + 0.3, 'studs']];
function kycklingen(t, r, pl, FIG) {
  const L = KYC.L, H = hjalp(L, t, 3.0), id = r.id, tl = t - r.s, haller = t >= GRAB[1] - 0.05 && t < GONE + 0.3;
  if (t < S('04') + 1.1) { H.min('glad', 1); H.titt(10, 0, 1); }
  else if (id === '04') { H.min('jatteglad', i_(S('04') + 1.1, r.e, t)); H.p.armar[1] += i_(S('04') + 1.3, S('04') + 3.6, t, 0.35) * (60 + 14 * Math.sin(2 * PI * 1.4 * t)); }
  else if (id === '05') { H.titt(0, 0, 1); const svar = PIP.find(a => a > r.s); [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '06') { H.min('jatteglad', 1); H.posen('hurra', i_(r.s, r.e + 0.2, t)); }
  else if (id === '07' || id === '08') { H.posen('upp', mjuk(tl / 0.5)); H.titt(2, -14, 1); H.min('nyfiken', 0.7); if (id === '08') H.min('jatteglad', mjuk((t - SOLF[1]) / 0.3)); }
  else if (id === '09') { H.min('glad', 0.8); H.titt(10, -4, 1); }
  else if (id === '10') { const k = i_(r.s - 0.2, MS('10') + 0.6, t, 0.3); H.min('skrattar', 0.6 * k); H.posen('neutral', 1, {}); H.p.armar = H.p.armar.map(a => lerp(a, 40, k));
    H.f = { ...H.f, mun: H.f.mun.map((v, j) => j === 1 ? v * (0.55 + 0.45 * Math.sin(2 * PI * 3 * t)) : v) };   // flämtar
    const svar = PIP.filter(a => a > r.s)[1] ?? PIP.find(a => a > r.s); [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '11' || id === '12') { H.min('nyfiken', 1); H.titt(-14, 8, 1); if (id === '12') { H.min('jatteglad', mjuk((t - GLF[1]) / 0.3)); H.posen('ner', i_(GRAB[0] - 0.3, GRAB[1] + 0.1, t, 0.15)); } }
  else if (id === '13') { H.min('jatteglad', 1); [H.f, H.p] = FIG.nick(H.f, H.p, t - MS('13') - 0.5); }
  else if (id === '14') { const smak = i_(r.s + 0.1, r.s + 1.1, t, 0.2); H.min('forvanad', mjuk((tl - 0.6) / 0.25)); H.titt(0, 6, 1); H.p.upp = (H.p.upp || 0) - 0.3 * smak; }
  else if (id === '15') { const k = i_(r.s, r.e - 0.3, t, 0.15); H.min('forvanad', 1); H.p.luta = (H.p.luta || 0) + 3.5 * Math.sin(2 * PI * 9 * t) * k; H.p.oron = [-25 * k, -25 * k]; H.p.bred = (H.p.bred || 0) - 0.02 * k; }
  else if (id === '16') { H.min('glad', 0.6); H.titt(6, 8, 1); }
  else if (id === '17') { H.min('jatteglad', 1); [H.f, H.p] = FIG.nick(H.f, H.p, t - MS('17') - 0.2); }
  else if (id === '18' || id === '18b' || id === '18c' || id === '18d') { H.min(id === '18c' ? 'jatteglad' : 'glad', 1); H.titt(10, 2, 1); }
  else if (id === '19') { H.min('mums', i_(r.s + 0.1, MS('19') + 1.8, t)); H.min('jatteglad', mjuk((t - MS('19') - 1.8) / 0.3)); H.min('mums', bettK(t)); }
  else if (id === '20') { H.min('glad', 1); H.titt(6, 8, 1); H.min('mums', bettK(t)); H.min('jatteglad', mjuk((t - GONE - 0.1) / 0.3)); }
  else if (id === '21') { H.titt(-14, -6, mjuk(tl / 0.3)); H.min('jatteglad', 1); H.p.strack = (H.p.strack || 0) + 0.04 * Math.sin(PI * k01((tl - 0.2) / 0.35)); }
  else if (id === '22') H.min('skrattar', 1);
  else if (id === '22b') { const A = AKEN[0]; H.min(t > A.ACK[0] ? 'skrattar' : 'jatteglad', 1); if (t > A.ACK[0] && t < A.AV[0]) H.p.armar = [100, 100]; }
  else if (id === '24b') { const A = AKEN[1]; H.min('glad', 1); if (t > A.SATT[1] && t < A.AV[0]) { H.p.armar = [30, 30]; H.titt(-6, 6, 1); } }   // långsamt: håller i kanterna
  else if (id === '23') { H.min('glad', 0.7); H.titt(0, 6, 1); }
  else if (id === '24') { H.min('jatteglad', 1); H.p.armar = H.p.armar.map(a => lerp(a, 80, i_(r.s, r.e, t))); }
  else if (id === '25' || id === '26') { H.min('glad', 1); H.titt(14, 0, 1); }
  else if (id === '27') { H.min('nyfiken', 1); H.titt(12, -6, 1); }
  else if (id === '28') { H.min('nyfiken', 1); H.titt(12, -10, 1); }
  else if (id === '29') { H.min('jatteglad', 1); }
  else if (id === '30') { H.min('skrattar', 1); if (t < NERAV[0]) H.p.armar = [90, 90]; }
  else if (id === '31') { H.min('jatteglad', 1); H.posen('hurra', i_(r.s + 0.2, r.e, t)); H.titt(-10, -4, 1); }
  else if (id === '32') { H.min('glad', 1); H.f = { ...H.f, mun: H.f.mun.map((v, j) => j === 1 ? Math.max(v, 8 * (0.5 + 0.5 * Math.sin(2 * PI * 3 * t))) : v) }; }   // flämtar igen
  else if (id === '33') { H.min('nyfiken', 1); H.titt(-14, -4, 1); H.p.armar = [lerp(H.p.armar[0], 32, i_(r.s + 0.1, MS('33') + 2.2, t)), H.p.armar[1]]; H.p.rikt = (H.p.rikt || 0) - 0.3 * i_(r.s + 0.1, MS('33') + 2.2, t);   // pekar mot skuggträdet
    const svar = PIP.filter(a => a > r.s)[1]; [H.f, H.p] = FIG.nick(H.f, H.p, t - svar); }
  else if (id === '34' || id === '35' || id === '36') { H.min('glad', 1); }
  else if (id === '37') { H.min('jatteglad', 1); H.p.armar[0] += i_(r.s + 0.2, r.e, t, 0.35) * (60 + 14 * Math.sin(2 * PI * 1.4 * t)); }
  else if (id === '38' || id === '39') { H.min('glad', 1); H.titt(-10, 0, 1); }
  // sitta: på rutschkanan, i gräset vid rännans slut, på huvudet, i skuggan
  const sitt = Math.max(pl.sitt || 0, t >= SITTE[0] ? mjuk((t - SITTE[0]) / (SITTE[1] - SITTE[0])) : 0);
  if (sitt > 0) H.posen('sitter', sitt);
  if (pl.klatt != null) { const s = Math.sin(4 * PI * pl.klatt); H.p.armar = [70 + 20 * s, 70 - 20 * s]; H.p.benY = [-20 * Math.max(0, s), -20 * Math.max(0, -s)]; }   // klättrar
  if (pl.hopp != null && pl.hopp < 0.9) H.p.armar = H.p.armar.map(a => Math.max(a, 50 + 20 * Math.sin(2 * PI * 4 * t)));
  if (haller) { const k = mjuk((t - GRAB[1] + 0.05) / 0.2) * (1 - mjuk((t - GONE) / 0.3)); H.posen('haller', k, GREPP); }
  { const b = bettK(t); if (b > 0.01) H.p.upp = (H.p.upp || 0) - 0.3 * b; }   // tuggan: som smaken i rad 14
  reagera(H, t, CR, KYC.F);
  if (munVid(PIP, t) > 0.01) H.min('jatteglad', munVid(PIP, t));
  H.gang(pl.g);
  return [renaOgon(KYC.BL, H.f, t), H.p];
}

// ---- glassen: kortet, i vingen eller nedställd ----
function glassen(t, FIGK) {
  GI.style.display = 'none'; GLAS.visible = false; GLASSKUGGA.visible = false;
  if (t < GLF[1]) return;
  const ivinge = t >= GRAB[1] && t < GONE, rot = S('14') <= t && t < S('15') ? lerp(-10, -24, i_(S('14') + 0.1, S('14') + 1.4, t, 0.2)) : -10;
  if (t >= GONE) return;   // uppäten (Sanna 17/12 1:24)
  if (ivinge) { GI.style.display = '';
    GI.setAttribute('transform', `translate(${GAT[0]} ${GAT[1]}) rotate(${rot.toFixed(2)}) scale(${(GS * LT(t)).toFixed(3)}) translate(-126 -300)`);
    // frostlinjerna borta (Sanna 17/12 1:02), rysningen på kycklingen visar kall
    // tuggorna: glassens överkant sjunker i tre bett, med tre runda tandmärken i kanten
    let y = -20; BETT.forEach((b, i) => { y = lerp(y, BNIV[i], mjuk((t - b) / 0.12)); });
    const bag = (x0, x1) => `L${x0} ${y.toFixed(1)} A${(x1 - x0) / 2} 26 0 0 0 ${x1} ${y.toFixed(1)}`;
    GI.querySelector('#bett097 path').setAttribute('d', `M-20 460 L-20 ${y.toFixed(1)} ${bag(20, 100)} ${bag(100, 170)} ${bag(170, 240)} L272 ${y.toFixed(1)} L272 460 Z`);
    return; }
  // kortet på gräset, tills kycklingen tar det
  const vinge = () => { const w = FIGK.fig2varld(GAT); return v3(w.x, w.y - 114 * GS * KYC.E, w.z + 0.004); };
  let p, h = GH0, rz = 0;
  if (t < GRAB[0]) { p = v3(GX, SIDA, GZ); h = GH0 * (1 + 0.1 * Math.sin(PI * k01((t - GLF[1] - 0.1) / 0.35))); }   // poppar till när fyllningen är klar (inte från 0: teckningen tonas över i kortet)
  else if (t < GRAB[1]) { const u = mjuk((t - GRAB[0]) / (GRAB[1] - GRAB[0])); p = v3(GX, SIDA, GZ).lerp(vinge(), u); h = lerp(GH0, GVIS, u); rz = -10 * PI / 180 * u; }
  else return;
  GLAS.visible = true; GLAS.position.copy(p); GLAS.rotation.z = rz; GLAS.scale.setScalar(h / GH0);
  GLASSKUGGA.visible = p.y < SIDA + 0.005; GLASSKUGGA.position.set(p.x, SIDA + 0.0009, p.z + 0.004);
}

// ================= den stora glassen: ett kort på gräset till höger om elefanten, 3,5 gånger den lilla (stills 17/12: vid snabeln blev den knappt större än den lilla) =================
// samma glass-rosa.png som den lilla; tuggorna klipper bort överkanten (bildens 427-skala, som den lillas #bett097), i en egen duk
const GR = ruta(GLASI), GK = GLASI.height / 427, GC = duk(GR.w, GR.h), GQ = GC.getContext('2d'), GTEX = tex(GC); let gniv = null;
function storNiva(y) { y = Math.round(y); if (y === gniv) return; gniv = y; GQ.clearRect(0, 0, GC.width, GC.height); GQ.save(); GQ.translate(-GR.ox, -GR.oy); GQ.scale(GK, GK);
  GQ.beginPath(); GQ.moveTo(-20, 460); GQ.lineTo(-20, y); for (const [x0, x1] of [[20, 100], [100, 170], [170, 240]]) GQ.ellipse((x0 + x1) / 2, y, (x1 - x0) / 2, 26, 0, PI, 0, true);
  GQ.lineTo(272, y); GQ.lineTo(272, 460); GQ.closePath(); GQ.clip(); GQ.setTransform(1, 0, 0, 1, -GR.ox, -GR.oy); GQ.drawImage(GLASI, 0, 0); GQ.restore(); GTEX.needsUpdate = true; }
storNiva(-20);
const GBH = 0.17, GBW = GBH * GR.w / GR.h, GSX = EBR + 0.24;   // elefanten är ca 0,3 bred med öronen: glassen står fri från örat
const STOR = (() => { const g = new THREE.PlaneGeometry(GBW, GBH); g.translate(0, GBH / 2, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(GTEX))); m.customDepthMaterial = djup(GTEX); m.material.side = m.customDepthMaterial.side = THREE.DoubleSide; m.name = 'stora glassen';
  m.position.set(GSX, SIDA, EZ + 0.02); m.visible = false; scen.add(m); return m; })();
const SSKUGGA = flack(GBW * 0.9, 0.035, 0.8); SSKUGGA.position.set(STOR.position.x, SIDA + 0.0009, STOR.position.z + 0.004);
// i tassen från EGRAB[1] (elefantensGlass); i EGRAB glider kortet upp i tassen och krymper till EGS, som kycklingens i rad 12
let EHAND = null;   // tassens mitt i elefantens rigg, räknad i den här bildrutans ritning (elefantensGlass)
function storaGlassen(t) {
  STOR.visible = t >= F2[1] && t < EGRAB[1]; SSKUGGA.visible = STOR.visible && t < EGRAB[0] + 0.1; if (!STOR.visible) return;
  if (t < EGRAB[0]) { STOR.position.set(GSX, SIDA, EZ + 0.02); STOR.scale.setScalar(1 + 0.08 * Math.sin(PI * k01((t - F2[1] - 0.05) / 0.35))); return; }   // poppar till när fyllningen är klar
  const u = mjuk((t - EGRAB[0]) / (EGRAB[1] - EGRAB[0])), w = ELE.F.fig2varld([EHAND.x, EHAND.y]);
  STOR.position.copy(v3(GSX, SIDA, EZ + 0.02).lerp(v3(w.x, w.y - 114 * EGS / 400, w.z + 0.004), u)); STOR.scale.setScalar(lerp(1, EGS / GBH, u));
}
// glassen i elefantens tass: armens transform + tassen, rak i bild (vrids tillbaka lika mycket som armen), studsar på "stor" och "kall", tuggorna klipper överkanten
const mat = e => { const m = e.transform.baseVal.consolidate()?.matrix; return m ? new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]) : new DOMMatrix(); };
ELE.efter = (t, f, p) => {
  EHAND = new DOMPoint(831, 646).matrixTransform(mat(ELE.G.querySelector('.figuren')).multiply(mat(GEARM)));
  const vis = t >= EGRAB[1] && t < GONE2; GE.style.display = vis ? '' : 'none'; if (!vis) return;
  const A = f.armar[1] + p.armar[1], sk = EGS / (400 * ELE.E) * ST(t);
  GE.setAttribute('transform', `${GEARM.getAttribute('transform')} translate(831 646) rotate(${(A - 6).toFixed(2)}) scale(${sk.toFixed(4)}) translate(-126 -300)`);
  let y = -20; EBETT.forEach((b, i) => { y = lerp(y, BNIV[i], mjuk((t - b) / 0.12)); });
  const bag = (x0, x1) => `L${x0} ${y.toFixed(1)} A${(x1 - x0) / 2} 26 0 0 0 ${x1} ${y.toFixed(1)}`;
  GE.querySelector('#bett097e path').setAttribute('d', `M-20 460 L-20 ${y.toFixed(1)} ${bag(20, 100)} ${bag(100, 170)} ${bag(170, 240)} L272 ${y.toFixed(1)} L272 460 Z`);
};

// ================= kritan ritar solen (07) och glassen (11) =================
const KR = kritan(cam), { skarm } = KR;
U.satt(PARM[1]); scen.updateMatrixWorld(true);   // boken öppen: solen på pärmen på sin plats (kritan och himmel-vyn räknar ur den)
const SOLD = await kontur(P_ + 'sol-bok-kontur.json');
KR.teckning('sol', U.SOLBILD.toDataURL(), SOLD, ruta(U.SOLBILD), U.SOL,
  { in: [S('07') + 3.2, S('07') + 3.6], rit: [S('07') + 3.65, S('07') + 6.2], vanta: [S('07') + 6.35, SOLF[0] - 0.05], ut: [MS('08') + 0.3, MS('08') + 1.1] }, SOLF, [-220, 120]);
GLAS.position.set(GX, SIDA, GZ); GLAS.updateMatrixWorld();
KR.teckning('glass', R_ + 'glass-rosa/cut/glass-rosa.png', await kontur(R_ + 'glass-rosa/cut/glass-rosa-kontur.json'), ruta(GLASI), GLAS,
  { in: [S('11') + 0.3, S('11') + 0.7], rit: [S('11') + 0.75, S('11') + 3.6], vanta: [S('11') + 3.75, GLF[0] - 0.05], ut: [MS('12') + 0.3, MS('12') + 1.1] }, GLF, [-170, -40], { gnista: 30 });
KR.teckning('storglass', R_ + 'glass-rosa/cut/glass-rosa.png', await kontur(R_ + 'glass-rosa/cut/glass-rosa-kontur.json'), GR, STOR,
  { in: [S('18b') + 0.5, S('18b') + 0.9], rit: [S('18b') + 0.95, S('18b') + 3.6], vanta: [S('18b') + 3.75, F2[0] - 0.05], ut: [MS('18c') + 0.3, MS('18c') + 1.1] }, F2, [170, -60], { gnista: 34 });

// ---- värmen (rad 09, 10, 32) och rysningen (rad 15) i #ov ----
function varme(t, p, w, k) { if (k < 0.01) return ''; const [cx, cy] = skarm(p); let h = '';
  for (let i = 0; i < 4; i++) { const x = cx + (i - 1.5) * w / 4, ph = (t * 0.7 + i * 0.29) % 1, y = cy - 40 * ph, op = 0.6 * k * Math.sin(PI * ph);
    h += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q10 -12 0 -24 q-10 -12 0 -24" fill="none" stroke="#F4A64A" stroke-width="5" stroke-linecap="round" opacity="${op.toFixed(3)}"/>`; }
  return h; }
function rys(t, p, r, k) { if (k < 0.01) return ''; const [cx, cy] = skarm(p), d = 2 * Math.sin(2 * PI * 9 * t); let h = '';
  for (const s of [-1, 1]) h += `<path d="M${(cx + s * r + d).toFixed(1)} ${cy - 30} l${s * 12} 10 l${-s * 12} 10 l${s * 12} 10 l${-s * 12} 10" fill="none" stroke="#7EC8F0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${k.toFixed(2)}"/>`;
  return h; }

// ================= ljuset =================
const LJ = ljuset(scen, BONDGARD), DOF = djupskarpa(SC);
const LJUS = [LJ?.ljus, LJ?.hemi].filter(Boolean), BAS = LJUS.map(l => l.color.clone()), VARM = new THREE.Color('#FFE8CC');   // en aning varmare när solen kommer

// ================= en bildruta =================
async function figur(X, t, f, p) { $('figurer').append(X.G); X.L.rita(X.G, f, p); X.efter?.(t, f, p); scen.updateMatrixWorld(true); await X.F.textur(t); X.G.remove(); }
const fallFig = (m, t) => { m.rotation.x = t >= STANG + 0.15 ? PI / 2 * mjuk((t - STANG - 0.15) / 0.3) : 0; m.visible = m.visible && t < STANG + 0.5; };   // figurerna ner först
async function bildruta(t) {
  const r = RD.rad(t); r.e = r.s + r.d;
  FALL.parm(t);
  for (const k of KORTEN) stall(k, FALL.e(k, t));
  U.SOL.visible = t >= SOLF[1];
  { const k = 0.03 * mjuk((t - SOLF[1]) / 1.0); LJUS.forEach((l, i) => l.color.copy(BAS[i]).lerp(VARM, k)); }   // bara en aning varmare när solen kommer (Sanna 17/12: ljuset såg gult ut)
  TRADSKUGGA.visible = t > OPPNA + 1.4 && t < STANG + 0.4;
  // hej då-raden: solen, glassen och rutschkanan studsar på sitt ord
  const hej = S('36'); U.SOL.scale.setScalar((1 + 0.08 * Math.sin(PI * k01((t - hej - 0.75) / 0.45))) * (1 + 0.08 * Math.sin(PI * k01((t - MS('20') - 0.55) / 0.45))));   // på "varma solen" och "Solen är varm"
  U.RUTSCH.m.rotation.z = 0.02 * Math.sin(2 * PI * 2.2 * (t - hej - 2.2)) * bump(hej + 2.2, hej + 3.2, t, 0.25);
  // elefanten
  const [ex, ey, ez, eg] = vag(ESEG, t, [1.1, EZ]);
  ELE.m.visible = t >= S('03') - 0.3; ELE.m.position.set(ex, SIDA + 0.004 + ey, ez); fallFig(ELE.m, t); ELE.m.updateMatrixWorld(true);
  if (ELE.m.visible) { const [f, p] = elefanten(t, r, eg, ELE.F); await figur(ELE, t, f, p); }
  // kycklingen
  const pl = kycklingPlats(t);
  KYC.m.visible = t >= S('04') - 0.2; KYC.m.position.set(pl.x, SIDA + 0.003 + pl.y, pl.z); KYC.m.rotation.z = pl.rot || 0; fallFig(KYC.m, t); KYC.m.updateMatrixWorld(true);
  glassen(t, KYC.F); storaGlassen(t);
  if (KYC.m.visible) { const [f, p] = kycklingen(t, r, pl, KYC.F); await figur(KYC, t, f, p); }
  scen.updateMatrixWorld(true);
  // överlägget: kritan, värmen, rysningen, glimtarna
  let ov = KR.rita(t);
  const kv = Math.max(i_(S('09'), S('11') - 0.3, t, 0.5), i_(S('32'), S('33') + 1.0, t, 0.5));
  if (kv > 0.01) ov += varme(t, v3((ex + pl.x) / 2, SIDA + 0.33, EZ), 260, kv);
  ov += rys(t, v3(pl.x, SIDA + CH * 0.55, pl.z), 70, i_(S('15'), S('15') + 1.6, t, 0.15));
  for (const [t0, p] of [[hej + 0.75, () => U.SOL.getWorldPosition(v3())], [hej + 2.2, () => v3(RK[0], SIDA + 0.2, RK[1] + 0.02)], [MS('20') + 0.6, () => U.SOL.getWorldPosition(v3())],
    [SOLF[1] + 0.05, () => U.SOL.getWorldPosition(v3())], [GLF[1] + 0.05, () => v3(GX, SIDA + 0.05, GZ)], [F2[1] + 0.05, () => v3(STOR.position.x, SIDA + GBH * 0.6, STOR.position.z)]]) ov += KR.glimt(t, t0, p(), 70, 4, 30);
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ================= kameran: storyboardens vyer (uppslaget.js VY), lugna glidningar =================
const solpos = () => U.SOL.getWorldPosition(v3());
const VY = { ...U.VY,
  himmel: () => { const s = solpos(); return [v3(s.x - 0.1, s.y - 0.1, s.z + 1.3), s, 30]; },
  rita: g => [v3(g, 0.3, 1.15), v3(g, 0.13, 0.26), 26],   // kritan ritar glassen: teckningen ≥ 15 % av bildens höjd (kritan-ritar regel 4)
  // kameran högre (Sanna 18/12 1:12 "raise camera", 2:00 "raise camera a bit"): närbilden på glassen i vingen har hela huvudet och tofsen med
  // luft ovanför (förut klipptes huvudet), kycklingens närbild en bit högre så att det tomma gräset nedtill blir mindre
  glassnara: g => [v3(g, 0.2, 0.6), v3(g, 0.15, 0.24), 22],
  kyc: g => [v3(g, 0.24, 0.78), v3(g, 0.145, 0.24), 25],
};
const BLUR = { himmel: 0.002, hel: 0.003, ut: 0.003, halv: 0.006, hog: 0.006, spring: 0.005, rutsch: 0.005, skugga: 0.005, kyc: 0.008, glassnara: 0.008, rita: 0.007 };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => BLUR[n] ?? 0.005 }), { vy, glid } = KAM;
// per rad: [vy, g, glid (0 = klipp), förskjutning in i raden]. Rader som saknas behåller förra vyn
const KV = {
  '03': ['halv', 0.38], '07': ['himmel', null, 1.6, 0.4], '09': ['halv', 0.38], '10': ['halv', 0.28, 1.0, 0.0], '11': ['rita', 0.17], '14': ['kyc', 0.25], '16': ['glassnara', 0.26, 1.2, 0.0],
  '18': ['halv', 0.38], '18d': ['halv', 0.32, 0.8, 0.0], '20': ['himmel'], '21': ['halv', 0.28], '22b': ['rutsch', null, 0.7, 0.0], '23': ['kyc', SANDP[0] + 0.05], '24b': ['rutsch'],
  '25': ['spring', 0.36], '26': ['rutsch'], '28': ['halv', 0.08], '29': ['hog', EVR], '31': ['halv', 0.27], '32': ['hel'], '33': ['halv', 0.27], '34': ['skugga'], '35': ['ut', null, 1.4, 0.0],
  '36': ['hel'], '37': ['skugga'],
};
for (const r of RAD) {
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'hel'); continue; }
  if (r.id === '39') { KAM.slutet(r.s, U.insida); continue; }
  const v = KV[r.id]; if (!v) continue;
  const [namn, g, d, o = 0] = v; if (d) glid(r.s + o, d, namn, g); else vy(r.s + o, namn, g);
  if (r.id === '25') glid(r.s + 1.0, 5.0, 'spring', 0.16);   // kameran glider sakta med elefanten
  if (r.id === '20') glid(MS('20') + 1.1, 1.0, 'halv', 0.32);   // från solen ("Solen är varm") till båda glassarna på "kall", som de äter upp
}

// ================= ljudet =================
const VOL = f => 0.7 * Math.min(12, NIV[f] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const e_ = (t, f, v, o = {}) => ({ t, fil: EF + f + '.m4a', vol: VOL(f) * v / 0.7, ...o });
const EXTRA = [
  ...[0, 1, 2].map(i => e_(S('03') - 0.1 + i * 0.4, `steg/steg-${i % 3 + 1}`, 0.35)),
  ...[0, 1, 2, 3].map(i => e_(S('04') - 0.1 + i * 0.3, `smasteg/smasteg-${i % 2 + 1}`, 0.3)),
  e_(GRAB[1] - 0.1, 'pop/pop-1', 0.25), e_(HUVUD[1] - 0.05, 'landa-mjuk/landa-mjuk-1', 0.3), e_(NERAV[1] - 0.05, 'hopp-mjuk/hopp-mjuk-2', 0.3),
  e_(SITTE[0], 'hopp-mjuk/hopp-mjuk-3', 0.25),
  // öronen (rad 09): ett flax per öronslag, öronen ute när sin(2π·2t) = 1 (Sanna 17/12 0:39: låter som öron, inte som en fläkt)
  ...Array.from({ length: 7 }, (_, i) => (Math.ceil((S('09') - 0.125) * 2) + i) / 2 + 0.125 - 0.06).filter(x => x < S('09') + 3.4).map((x, i) => e_(x, `oronflax/oronflax-${i % 2 + 1}`, 0.3)),
  e_(S('02'), 'lekplatsljud/lekplatsljud-1', 0.25, { langd: DURATION - S('02'), loop: true, fadeIn: 2, fade: 2.5 }),
];
window.MOTSATS097 = { GRAB, BETT, GONE, F2, EBETT, GONE2, AKEN, SOLF, GLF, HUVUD, NERSN, SITTE };
// fframes (avsnitt/097-…/fframes/facit097.mjs): det Rust läser ur three.js en gång: rännan som punkter (CatmullRom med båglängd), glassens bilder och
// rutor, figurernas mått, och scenen och kameran för jämförelsebilderna
window.SCEN = scen; window.CAM = cam;
window.FF097 = () => { const png = c => { const d = duk(c.width, c.height); d.getContext('2d').drawImage(c, 0, 0); return d.toDataURL('image/png'); };
  const N = 400, ranna = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, q = RANNA.getPointAt(u), tg = RANNA.getTangentAt(u); return [q.x, q.y, tg.x, tg.y]; });
  return { ranna, glast: [GLAST.image.width, GLAST.image.height], gr: GR, gk: GK, ele: { E: ELE.E, fot: ELE.L.FOTTER }, kyc: { E: KYC.E, fot: KYC.L.FOTTER }, gvis: GVIS,
    bilder: { 'glass-trim': png(GLAST.image), 'sol-ansikte': png(U.SOLBILD) } }; };
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: ['lekplatsljud/lekplatsljud-1', 0], RIT: KR.RIT, extra: EXTRA });
