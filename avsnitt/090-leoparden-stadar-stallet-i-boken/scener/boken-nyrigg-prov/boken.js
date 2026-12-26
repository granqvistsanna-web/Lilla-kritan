// 090 Leoparden städar stallet i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/stallet.js
// (samma som storyboarden) och raderna i ../../storyboard/rader.mjs. Ett uppslag, inga sidvändningar. Leoparden och slutet är 080:s, gaffeln med båda
// tassarna och lassen är gaffelprovets (../../prov/gaffel/prov.js). Läget i varje rad är radens s (rader.mjs); rörelserna putsas i grind 6b.
// Scenens t = 0 är rad 01.
//   node avsnitt/090-leoparden-stadar-stallet-i-boken/scener/render.mjs avsnitt/090-leoparden-stadar-stallet-i-boken/scener/boken 3 12 40
import * as THREE from 'three';
import { SIDA, duk, tex, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, rader, scenen, bild, lad, ruta, kontur, vik, SLUTET, fallning, figurKort, renaOgon, kritan, ljuset, BONDGARD, djupskarpa,
  kamera, starta, markUt, urklipp, djup, skugga, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ } from '../../storyboard/uppslaget.js';
import { byggStallet } from '../../storyboard/stallet.js';
import { hastRigg } from './hasten.js';

const RM = await import('../../storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L, { UT_T, ORD14, HO27 } = RM;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const PI = Math.PI, GR = PI / 180, SC = scenen(), { scen, cam } = SC, ST = await byggStallet(scen), U = ST.U, { K } = ST;
const DOF = djupskarpa(SC), KR = kritan(cam), { skarm } = KR;
ljuset(scen, BONDGARD);
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v && k.m.rotation.x < 0.6; };

// ---- kritans teckningar: högaffeln bredvid leoparden (rad 11–12) och höbalen (rad 24–25) ----
const GAFF = RQ + 'hogaffel/cut/hogaffel', GAFFELKORT = K(await lad(GAFF + '.png'), 0.26, -0.1, 0.14, { flik: false });
{ const ig = await bild(GAFF + '.png'), ib = await bild(P + 'halmbal.png'), s11 = S('11'), s12 = S('12'), s24 = S('24'), s25 = S('25');
  KR.teckning('gaffel', GAFF + '.png', await kontur(GAFF + '-kontur.json'), ruta(ig), GAFFELKORT.m, { in: [s11 + 0.05, s11 + 0.45], rit: [s11 + 0.5, M('11') + L_('11') + 0.3], vanta: [M('11') + L_('11') + 0.4, s12 - 0.05], ut: [s12 + 0.8, s12 + 1.5] }, [s12, s12 + 0.7], [260, 80]);
  KR.teckning('hobal', P + 'halmbal.png', await kontur(P + 'halmbal-kontur.json'), ruta(ib), ST.HOBAL.m, { in: [s24 + 0.05, s24 + 0.45], rit: [s24 + 0.5, M('24') + L_('24') + 0.3], vanta: [M('24') + L_('24') + 0.4, s25 - 0.05], ut: [s25 + 0.8, s25 + 1.5] }, [s25, s25 + 0.7], [-300, 60]); }
const GAFFEL_KLAR = S('12') + 0.7, GREPP = S('12') + 1.2, BAL_KLAR = S('25') + 0.7;

// ---- boken: korten fälls upp när pärmen slås upp och ner när den stängs; allt som står på sidan följer med ----
const OPPNA = S('02'), STANG = S('36'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
// höet på marken (rad 27, Sanna 2026-12-17: "remove the food tray", "leo can put hay on ground"): en hög framför hästen och en framför åsnan, där de äter.
// Hästen står till vänster (HP.vanster) med mulen över sin hög, åsnan kliver ut till ASNAUTE (stallet.js) med mulen över sin
// åsnan är riggad som hästen (hasten.js med asna-fyra, samma åsna som 076:s kort): den kan gå, skaka på huvudet och ändra munnen (Sanna 2026-12-17, feedback 1:23 och 0:33)
const ASNAR = await hastRigg(scen, 0.36, 'asna');
const HVX = -0.80;   // hästens plats till vänster, framför sin egen dörr (feedback 1:40: längre från åsnan)
// framför djuren och högre, så att mulen når höet utan att halsen sträcks ner till marken (Sanna 2026-12-17, feedback 2:31 "set hay higher to horse reach", 2:37 "place hay in front of animals")
const HPX_ = 0.4 / 870, HOGX = [HVX + (318 - 512) * HPX_ - 0.01, ST.ASNAUTE.x + ASNAR.MUN[0]], HOGZ = [-0.18 + 0.04, ST.UTEZ + 0.05];
const HOGAR = [0, 1].map(i => ST.K(ST.NYTT, [0.15, 0.13][i], HOGX[i], HOGZ[i])); HOGAR.forEach((h, i) => { h.m.name = 'hog-' + i; });
const SAKER = [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR, ST.HASTUTE, ST.ASNAUTE, ST.HOG, ST.TRAGET.tom, ST.TRAGET.full, ST.BAJS, ST.HOBAL, ...ST.FORDON, ...ST.LASS, ...HOGAR, GAFFELKORT];
const BOKKORT = [...U.BAK, ...ST.HAGEN, ...ST.STALLET];
FALL.upp([...BOKKORT, ST.HOG, ST.TRAGET.tom]);
for (const k of SAKER) { k.upp ??= OPPNA + 1.4; k.hog ??= 0.004; }
for (const k of [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR]) k.upp = U.STALLOPPEN.upp;   // dörrkorten och luckorna sitter på stallet

// ---- leoparden: v2-riggen i bondgårdskläderna (080), högaffeln i riggen mellan kroppen och framarmarna (gaffelprovet) ----
// PROV: ?gammal = riggen som i filmen, annars nya stilen. Allt nytt ligger bakom NYR, så att gammal och ny är samma scen
const NYR = !new URLSearchParams(location.search).has('gammal'), L = NYR ? await v2riggNy('leoparden-lova', { bok: true }) : await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, G = L.figur(512, FOT, 1, $('figurer'));
{ const KL = '/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png', RO = { l: [380, 486], r: [555, 656] }, BX = 834;
  const hal = NYR ? 'M372 799 L380 809 L390 813 L400 816 L420 822 L440 826 L460 829 L478 831 L490 837 V1024 H372 Z M668 789 L660 795 L650 800 L640 805 L630 809 L620 814 L600 820 L580 825 L560 829 L548 837 V1024 H668 Z'   // nya riggen: byxorna på magen slutar vid kroppens underkant, och hela byxbenet hör till benet
    : ['l', 'r'].map(n => `M${RO[n][0]} ${BX} H${RO[n][1]} V1024 H${RO[n][0]} Z`).join(' ');
  G.querySelector('.mage').insertAdjacentHTML('afterend', `<g class="klader"><clipPath id="kl-topp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M0 0 H1024 V1024 H0 Z ${hal}"/></clipPath>
    <image href="${KL}" width="1024" height="1024" clip-path="url(#kl-topp)"/></g>`);
  const BYX = { l: 'M396 780 H466 L477 826 L482 836 V1024 H376 L381 802 Z', r: 'M574 780 H638 L657 798 V1024 H552 L563 826 Z' };   // byxbenets form: överkanten smalnar av, så att inget av grenen och magen följer med ut när benet vrids
  if (NYR) for (const n of ['l', 'r']) {   // byxbenet är en kopia av benet med samma ledband, så att tyget böjs med knät; riggens ledVrid hittar bandens klass själv
    const d = G.querySelector('defs.nystil'), b = G.querySelector('.leg-' + n).cloneNode(true); b.setAttribute('class', 'byxben-' + n);
    d.insertAdjacentHTML('beforeend', `<image id="klader-${n}" href="${KL}" width="1024" height="1024"/><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse"><path d="${BYX[n]}"/></clipPath>`);
    b.querySelectorAll('use').forEach(u => { u.setAttribute('href', '#klader-' + n); u.setAttribute('clip-path', `url(#bx-${n})`); }); G.querySelector('.kropp').before(b); }
  else G.querySelector('.kropp').insertAdjacentHTML('beforebegin', ['l', 'r'].map(n => `<g class="byxben-${n}"><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse">
    <rect x="${RO[n][0]}" y="790" width="${RO[n][1] - RO[n][0]}" height="234"/></clipPath><image href="${KL}" width="1024" height="1024" clip-path="url(#bx-${n})"/></g>`).join('')); }
const GFX = 317, GFY = 1045, GUPP = 300, GSK = 0.26 / (0.335 / (FOT - 104)) / 1868;   // gaffelns px → riggens px (0,26 hög i världen)
{ const inre = G.querySelector(':scope > g'), fa = [...inre.querySelectorAll(':scope > .arm-l, :scope > .arm-r')][2] || inre.querySelector(':scope > .kropp').nextElementSibling;
  fa.insertAdjacentHTML('beforebegin', `<g class="gaffel"><image href="${GAFF}.png" width="634" height="1868"/></g>`); }
if (NYR) await G.klar;   // den mjuka svansen
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 104, hojd: 0.335 }), { m: leo, BL, nick } = FIG;
leo.name = 'leoparden';
const A = L.ARMROR, B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0], oron: [0, 0] });
function ritaLeo(f, p) { L.rita(G, f, p);
  // gången börjar och slutar: bakre armen byter lager på en ruta i riggen, så att roten poppar fram på magen. Här tonar framarmen in medan armen bakom ligger kvar
  if (NYR && p.gang > 0 && p.gang < 1) { const e = G.querySelectorAll('.arm-' + (p.rikt < 0 ? 'r' : 'l')), k = mjuk((p.gang - 0.25) / 0.6); e[0].setAttribute('opacity', k < 1 ? 1 : 0); e[1].setAttribute('opacity', k); }
  ['l', 'r'].forEach((n, i) => {   // nya riggen: byxbenet följer bara med en femtedel upp när foten lyfts, annars åker hela byxbenet in under magen och benet blir bart
  G.querySelector('.byxben-' + n).setAttribute('transform', `${NYR ? `translate(0 ${-0.8 * p.benY[i]}) ` : ''}${G.querySelector('.leg-' + n).getAttribute('transform') || ''}`); }); }
const INRE = G.querySelector(':scope > g'), GG = G.querySelector('.gaffel'), GIMG = GG.querySelector('image');
// gaffelns läge (nedre greppet gx, gy i riggens px, pinnarnas riktning i grader, y upp) styr allt: vänster tass på nedre greppet, höger på övre
const HANDK = 16;
function gaffelOchTassar(gx, gy, deg, tva = 1) {   // tva: 1 = båda tassarna på skaftet, 0 = bara höger på övre greppet, vänster arm hänger fritt (vila)
  const th = deg * GR, d = [Math.cos(th), -Math.sin(th)], a = Math.atan2(d[1], d[0]) * 180 / PI - 90, k = (GFY - GUPP) * GSK;
  GIMG.setAttribute('transform', `translate(${gx} ${gy}) rotate(${a}) scale(${GSK}) translate(${-GFX} ${-GFY})`);
  for (const [n, T] of [['l', [gx, gy]], ['r', [gx - k * d[0], gy - k * d[1]]]]) {
    const g = A.geo(n); let H = L.HAND[n];
    if (NYR) {   // handleden: tassen vrids mot skaftet, högst 16°, mjukt genom alla vinklar; greppunkten räknas om så att tassen ligger kvar på skaftet
      const arm = Math.atan2(T[1] - g.py, T[0] - g.px), hand = -HANDK * Math.sin(2 * (arm - a * GR)) * (n === 'l' ? tva : 1); L.ledVrid(G, 'arm-' + n, { hand }); H = L.ledPunkt('arm-' + n, { hand }, H); }
    const v = (Math.atan2(T[1] - g.py, T[0] - g.px) - Math.atan2(H[1] - g.py, H[0] - g.px)) * 180 / PI;
    const c = Math.cos(v * GR), s_ = Math.sin(v * GR), hx = g.px + c * (H[0] - g.px) - s_ * (H[1] - g.py), hy = g.py + s_ * (H[0] - g.px) + c * (H[1] - g.py);
    const w = n === 'l' ? tva : 1;
    INRE.querySelectorAll(':scope > .arm-' + n).forEach(e => e.setAttribute('transform', `translate(${w * (T[0] - hx)} ${w * (T[1] - hy)}) rotate(${w * v} ${g.px} ${g.py})`)); }
}
const gaffelV = (x, y) => { const q = new DOMPoint(x, y).matrixTransform($('figurer').getScreenCTM().inverse().multiply(GIMG.getScreenCTM())); return FIG.fig2varld([q.x, q.y], leo.position); };

// ---- lassen: "Lyft, lyft … i släpet!" (rad 14, 14b, 18 och bajset på 20d); på rad 15 äter åsnan lasset på gaffeln ----
// a = när gaffeln börjar gå ner i högen, satt så att "lyft, lyft" och "i släpet" i Malins replik faller på gaffelprovets tag och släpp
const LYFT1 = 0.95, LYFT2 = 1.4, SLAPP = 2.15, LANDA = 2.85;
const aRad = id => S(id) + RR[id].malin[0][1] + ORD14.lyft[0] - LYFT1;
const LYFTEN = [{ id: '14', a: aRad('14'), n: 1 }, { id: '14b', a: aRad('14b'), n: 2 }, { id: '15', a: S('15') + 0.1, n: 0 }, { id: '18', a: aRad('18'), n: 3 }, { id: '20d', a: aRad('20d'), n: 4, bajs: true }];
const NYCKLAR = {   // gaffelprovet (Sanna har sett det 2026-12-17)
  vinkel: [[0, -160], [0.55, -152], [0.75, -152], [1.15, -180], [1.3, -178], [1.65, -212], [2.0, -228], [2.25, -242], [2.8, -236], [3.6, -160]],
  gx: [[0, 390], [0.55, 395], [0.75, 395], [1.15, 385], [1.3, 385], [1.65, 390], [2.0, 405], [2.25, 420], [2.8, 415], [3.6, 390]],
  gy: [[0, 680], [0.55, 735], [0.75, 735], [1.15, 640], [1.3, 648], [1.65, 545], [2.0, 505], [2.25, 470], [2.8, 490], [3.6, 680]],
  rikt: [[0, -0.35], [0.5, -0.45], [1.3, -0.3], [1.65, -0.15], [2.0, -0.05], [2.35, 0.55], [2.95, 0.55], [3.5, -0.35]],
  sank: [[0, 0], [0.5, 8], [0.75, 8], [1.1, 0]],
  boj: [[0, 0], [0.5, -5], [0.8, -4], [1.25, 1], [2.1, 3], [2.4, 4], [3.3, 0]],
  tittX: [[0, -9], [0.5, -11], [1.2, -10], [1.7, -6], [2.1, 6], [2.4, 11], [3.0, 11], [3.4, -9]],
  tittY: [[0, 5], [0.45, 9], [0.8, 8], [1.3, -3], [1.7, -6], [2.1, -7], [2.5, -4], [2.85, 4], [3.4, 5]],
};
const aktuellt = t => LYFTEN.findLast(l => t >= l.a - 0.5);
// hur mycket gaffeln vilar (1) eller lastas (0): i vila hålls den med en tass och vänster arm hänger fritt (Sanna 2026-12-17: "holding gaffel 1.00 arm left looks odd")
function vilaK(t) { if (iRad27(t)) return mjuk((t - KAST[1] - 0.5) / 0.6); const l = aktuellt(t); if (!l) return 1; if (!l.n) return 0; const tl = t - l.a; return tl < 0 ? 1 - mjuk((tl + 0.5) / 0.5) : tl > 3.6 ? mjuk((tl - 3.6) / 0.6) : 0; }
const VILA = { vinkel: -86, gx: 655, gy: 636, rikt: 0, tittX: 0, tittY: 2 };   // gy 760 → 636: pinnarna nådde 1040 px, under figurkortets kant (Sanna 2026-12-17: "dont clip bottom of gaffel")   // gaffeln upprätt bredvid kroppen när hon inte lastar (Sanna 2026-12-17: gaffeln pekade åt sidan)
// rad 27: hon bär gaffeln vågrätt med höet på pinnarna, och på "hästen" och "åsnan" (HO27) lyfter hon och kastar en hög åt vänster, ner på marken
const KAST = HO27.map(o => S('27') + RR['27'].malin[0][1] + o), BARA = { vinkel: -172, gx: 430, gy: 650, rikt: -0.3, tittX: -9, tittY: 4 };
const DOPP_ = { vinkel: -196, gx: 410, gy: 690, rikt: -0.4, tittX: -11, tittY: 7 }, KASTA = { vinkel: -138, gx: 388, gy: 596, rikt: -0.25, tittX: -10, tittY: -3 };
function ho27(n, t) {
  if (!(n in BARA)) return 0;
  const v = (a, b, k) => lerp(a[n], b[n], k), [k1, k2] = KAST, ut = mjuk((t - k2 - 0.5) / 0.6);
  let x = BARA[n];
  for (const k of KAST) { const w = t - k; if (w > -0.5 && w < 0.6) x = w < -0.2 ? v(BARA, DOPP_, mjuk((w + 0.5) / 0.3)) : w < 0 ? v(DOPP_, KASTA, mjuk((w + 0.2) / 0.2)) : v(KASTA, BARA, mjuk(w / 0.6)); }
  return lerp(x, VILA[n] ?? x, ut); }
const iRad27 = t => t >= S('27') && t < S('28');
// rad 15–17: hon håller gaffeln vågrätt ut åt vänster, fram till åsnan som kliver ut ur dörren och äter (feedback 1:23)
const GE = { vinkel: -176, gx: 395, gy: 650, rikt: -0.45, tittX: -11, tittY: 3 }, geK = t => bump(S('15') + 1.0, S('17') + 0.4 + L_('17') + 0.4, t, 0.5);
function spar(n, t) { const v = spar0(n, t), l = aktuellt(t); return l && !l.n && n in GE ? lerp(v, GE[n], geK(t)) : v; }
function spar0(n, t) {   // nyckelvärdet i det lyft som pågår; rad 15 stannar uppe (åsnan äter), före och mellan lyften står gaffeln nere
  if (iRad27(t)) return ho27(n, t);
  const l = aktuellt(t), ks = NYCKLAR[n], vila = VILA[n] ?? ks[0][1]; if (!l) return vila;
  let tl = t - l.a;
  if (l.n && tl < 0) return lerp(vila, ks[0][1], mjuk((tl + 0.5) / 0.5));
  if (l.n && tl > 3.6) return lerp(ks.at(-1)[1], vila, mjuk((tl - 3.6) / 0.6)); if (!l.n) tl = t < S('17') ? Math.min(tl, 1.65) : lerp(1.65, 3.6, k01((t - S('17')) / 0.8));
  if (tl <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (tl < ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return lerp(v0, v1, mjuk((tl - t0) / (t1 - t0))); }
  return ks.at(-1)[1];
}
const LASSH = 0.062, BAJSTEX = ST.BAJS.m.material.map;
const FLYG = (() => { const w = LASSH * ST.GAMMALT.image.width / ST.GAMMALT.image.height, g = new THREE.PlaneGeometry(w, LASSH);
  const m = skugga(new THREE.Mesh(g, urklipp(ST.GAMMALT))); m.customDepthMaterial = djup(ST.GAMMALT); m.name = 'lasset'; m.visible = false; scen.add(m); return m; })();
const FLYGB = (() => { const h = 0.06, w = h * BAJSTEX.image.width / BAJSTEX.image.height, g = new THREE.PlaneGeometry(w, h);
  const m = skugga(new THREE.Mesh(g, urklipp(BAJSTEX))); m.customDepthMaterial = djup(BAJSTEX); m.name = 'bajset'; m.visible = false; scen.add(m); return m; })();
// rad 27: nytt hö på gaffeln (FLYGN) och de två klumparna som flyger ner till högarna (KLUMP)
const KASTD = 0.45, nyttMesh = () => { const T_ = ST.NYTT, w = LASSH * T_.image.width / T_.image.height, m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, LASSH), urklipp(T_)));
  m.customDepthMaterial = djup(T_); m.visible = false; scen.add(m); return m; }, FLYGN = nyttMesh(), KLUMP = [nyttMesh(), nyttMesh()];
const BAJSHEM = ST.BAJS.m.position.clone(), BAJSSLAP = v3(ST.SLAP.x + 0.03, ST.LASS[2].m.position.y + ST.LASS[2].h * 0.74, ST.SLAP.z - 0.0035), BAJSI = 0.06 / 0.075;   // bakom lassets framkant: höet täcker bajsets fot
const landat = t => Math.max(0, ...LYFTEN.filter(l => l.n && l.n < 4 && t >= l.a + LANDA).map(l => l.n));
const tagna = t => LYFTEN.filter(l => !l.bajs && t >= l.a + 0.6).length;

// ---- leoparden per rad ----
// vinkar: armen bakom kroppen men högt (080)
function armUpp(f, p, i, k, grad) { const armar = [...p.armar]; armar[i] = lerp(armar[i], grad - (f.armar?.[i] || 0), k); return [f, { ...p, armar, fram: p.fram.map((v, j) => j === i ? v * (1 - k) : v) }]; }
function vinkar(f, p, tl, d, i = 0) { if (tl < 0 || tl > d) return [f, p]; const k = mjuk(Math.min(tl / 0.5, (d - tl) / 0.5)), s = Math.sin(2 * PI * 1.3 * Math.max(0, tl - 0.25)); [f, p] = armUpp(f, p, i, k, 86 + 13 * s); return [f, { ...p, luta: (p.luta || 0) + (i ? -1 : 1) * k * (2 + 2 * s) }]; }
const GAFFELRADER = new Set(['12', '13', '14', '14b', '15', '16', '16x', '17', '18', '20', '20c', '20d', '27']);
const harGaffel = (t, id) => GAFFELRADER.has(id) && (id !== '12' || t >= GREPP);
function leoparden(t, r) {
  const id = r.id, tl = t - r.s, n = Array.isArray(r.st.leo) && !iSatet(t, r) ? r.st.leo[0] : 'hej';
  let f = B('glad'), p = POSE(); [f, p] = L.vila(f, p, t);
  p = { ...p, armar: (p.armar || [0, 0]).map(v => v - 22), fram: p.fram || [0, 0], oron: p.oron || [0, 0], luta: (p.luta || 0) + 1.2 * Math.sin(t * 2 * PI / 2.6) };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const min = (m, k) => { f = L.blanda(f, m, /jatteglad|sover/.test(m) ? mjuk(k * 2 - 0.5) : k); };
  const gaffel = harGaffel(t, id);
  if (GANG && GANG.k > 0.01) { const [, ps] = L.steg(GANG.fas, 1.1 * GANG.k, GANG.dir * GANG.k); p = { ...p, ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: 0.35 * GANG.dir * GANG.k };
    if (NYR && !gaffel) p = { ...p, gang: GANG.k, sving: ps.sving };   // riggens egen gång: knäna böjs åt det håll hon går, bakre armen framför kroppen
    else if (!gaffel) p.armar = p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, GANG.k * 0.7)); }
  if (gaffel) { p = { ...p, fram: [1, 1], hand: 0, rikt: spar('rikt', t), sank: spar('sank', t), boj: spar('boj', t) }; f = { ...f, titt: [spar('tittX', t), spar('tittY', t)] };
    const l = aktuellt(t); if (l) { const lyft = bump(l.a + LYFT1, l.a + LYFT1 + 0.3, t, 0.12) + bump(l.a + LYFT2, l.a + LYFT2 + 0.35, t, 0.12); p.strack = (p.strack || 0) + 0.04 * lyft; if (NYR && l.n) { p.sank = 0; p.strack -= 0.06 * bump(l.a + 0.15, l.a + 0.95, t, 0.4); }   // böjer knäna när hon tar höet, fötterna står kvar
      min('nyfiken', 0.5 * bump(l.a - 0.2, l.a + 1.0, t, 0.3)); if (l.n) min('jatteglad', bump(l.a + LANDA, l.a + LANDA + 0.9, t, 0.15)); } }
  if (NYR && NER[id] != null) p.strack = (p.strack || 0) - 0.055 * bump(NER[id] + HOPP - 0.06, NER[id] + HOPP + 0.34, t, 0.16);   // landar mjukt ur traktorn: knäna tar emot
  switch (n) {
    case 'hej': if (!gaffel) [f, p] = vinkar(f, p, tl - (r.malin ? r.malin[0][1] : 0.3), 2.6); break;
    case 'glad': min('jatteglad', bump(r.s + 0.2, slut(id), t, 0.2)); if (/^(13|26)$/.test(id)) [f, p] = nick(f, p, t - M(id, '13') - L_('13') - 0.1); break;
    case 'stolt': min('jatteglad', 0.5); p.luta -= 3; break;
    case 'star': if (/^(09|31)$/.test(id)) { const a = r.s + r.malin[0][1] + L_(id) + 0.1; min('jatteglad', bump(a, a + 1.4, t, 0.2)); [f, p] = nick(f, p, t - a); } break;   // "nick och spinn" i pausen (Sanna 2026-12-17: "add nodding")
    case 'oj': { const k = mjuk((tl - 0.1) / 0.15); min('forvanad', k); blick(11, 4, k); if (id === '20c') min('jatteglad', bump(r.s + 0.8, r.s + 1.6, t, 0.15)); if (!gaffel) for (const i of [0, 1]) p.armar[i] += 40 * k; break; }
    case 'undrar': if (id === '17') {   // "Nej, nej, åsnan!": orolig och ledsen, öronen ner, skakar på huvudet (Sanna 2026-12-17, feedback 1:26 "more distressed look"; 080:s rad 17)
        const k = mjuk((tl - 0.1) / 0.3) * (1 - mjuk((t - slut('17') + 0.6) / 0.5)), o = mjuk((tl - 0.1) / 0.15) * (1 - mjuk((tl - 0.7) / 0.4));
        min('forvanad', o); min('ledsen', 0.95 * k); p = { ...p, oron: [p.oron[0] - 16 * k, p.oron[1] + 16 * k], sank: (p.sank || 0) + 5 * k };
        [f, p] = L.skakaHuvud(f, p, tl - 0.35, 1.9, 2.5); f = { ...f, titt: [f.titt[0], f.titt[1] + 3 * k] }; break; }
      min('nyfiken', 1); p.luta += 5; break;
    case 'gaffel': case 'lyft': break;
  }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p, gaffel];
}
// ---- traktorn kör (Sanna 2026-12-17: "needs much improvement overall"): in från vänster på rad 06 och stannar med ett gupp, ut till höger på rad 21
// (tömmer bakom kullen), in från vänster igen på rad 22; dx = hur långt från sin plats, framåt är åt höger (figurerna vänds aldrig)
const KOR = [[S('06') + 0.1, S('06') + 3.0, -0.95, 0, 'in'], [S('21') + 0.3, S('21') + 3.3, 0, 1.5, 'ut'], [S('22') + 0.05, S('22') + 2.9, -1.9, 0, 'in']];
function traktorDx(t) { let dx = 0; for (const [a, b, f, g, typ] of KOR) { if (t < a) { if (dx === 0 && typ === 'in' && t > a - 9) dx = f; break; } const u = k01((t - a) / (b - a)); dx = lerp(f, g, typ === 'in' ? 1 - (1 - u) ** 2.2 : u ** 2); if (t < b) break; } return dx; }
// avgaspuffarna (082:s runda puff): en var PUFFDT s medan tuff-tuff hörs (radernas traktorljud), från rörets topp (px 752, 321) där traktorn var då
const ROK = (() => { const c = duk(400, 360), x = c.getContext('2d'), g = duk(400, 360), form = e => { x.beginPath(); for (const [cx, cy, q] of [[135, 215, 88], [262, 208, 96], [195, 130, 92], [200, 225, 90]]) { x.moveTo(cx + q + e, cy); x.arc(cx, cy, q + e, 0, 7); } };
  kritYta(g.getContext('2d'), 400, 360, '#DDE1E6', '#EEF1F4', '#CBD1D9', 0.7); x.fillStyle = '#FFFDF6'; form(14); x.fill(); x.save(); form(0); x.clip(); x.drawImage(g, 0, 0); x.restore(); return tex(c); })();
const PUFF = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.075 / 0.9, 0.075), urklipp(ROK)); m.visible = false; m.name = 'puff'; scen.add(m); return m; });
const PUFFDT = 0.45, PUFFLIV = 1.3, PUFFAR = RAD.flatMap(r => (r.ljud || []).filter(l => l[0].startsWith('tuff')).flatMap(l => { const a = r.s + l[1], b = a + (l[3]?.langd ?? 2) - 0.3, ut = []; for (let q = a + 0.1; q < b; q += PUFFDT) ut.push(q); return ut; }));
const ROR = a => v3(ST.tXp(752) + traktorDx(a), ST.tY(321) + traktorY(a), 0);
const traktorFart = t => Math.abs(traktorDx(t + 0.02) - traktorDx(t - 0.02)) / 0.04;
// tuffet i takt med ljudet: tuff-tuff-1 puttrar 3,19 gånger/s (uppmätt), ett litet hopp per putt räknat från ljudets start på raden (Sanna 2026-12-17: "look at tractor song")
const TUFF = ['06', '21', '22'].map(id => S(id)), tuffFas = t => { const a = TUFF.findLast(x => t >= x) ?? 0; return (t - a) * 3.19; };
const traktorY = t => 0.004 * Math.abs(Math.sin(PI * tuffFas(t))) ** 0.6 * k01(traktorFart(t) * 3) + KOR.filter(k => k[4] === 'in').reduce((y, k) => y + 0.008 * Math.sin(PI * k01((t - k[1] + 0.05) / 0.3)), 0);   // tuff-tuff medan den kör, ett gupp när den stannar
const FORDON0 = ST.FORDON.map(k => k.m.position.x), LASS0 = ST.LASS.map(k => k.m.position.x);
const SATESK = 0.78 * ST.TH / 0.5;   // samma storlek mot traktorn som förut (0,78 i den mindre); ≈ 1, så att hon inte växer när hon kliver ur
const sate = t => [ST.tXp(545) + traktorDx(t), FIG.y + ST.tY(790) - SIDA + 0.022 + traktorY(t), ST.TZ + 0.003];   // upp i sätet: fötterna stack ut under huven
const BREDVID = t => [ST.tXp(545) + traktorDx(t) - 0.1, 0.17];   // på marken framför släpets främre del, där hon kliver ner och upp
// ---- leopardens väg: hon går mellan radernas platser i stället för att stå på nästa plats efter klippet, och kliver ner ur och upp i traktorn
const VAG = [], NER = {};   // [start, slut, från, till, typ] (typ: 'ga' | 'ner' | 'upp'; från/till [x, z] eller 'sate'); NER: när hon kliver ur på raden (före dess sitter hon kvar)
const HOPP = 0.9;
{ let fore = null; for (const r of RAD) { const l = r.st.leo; if (!l) continue;
    if (l === 'tr') { if (Array.isArray(fore)) { const v = BREDVID(r.s + 0.6); VAG.push([r.s + 0.05, r.s + 0.6, [fore[1], fore[2]], v, 'ga'], [r.s + 0.6, r.s + 0.6 + HOPP, v, 'sate', 'upp']); } fore = l; continue; }
    const ner = r.id === '22' ? r.s + 3.0 : r.s + 0.3;
    if (fore === 'tr' || r.id === '22') { NER[r.id] = ner; const v = BREDVID(ner + HOPP); VAG.push([ner, ner + HOPP, 'sate', v, 'ner']); const d = Math.hypot(l[1] - v[0], l[2] - v[1]); VAG.push([ner + HOPP, ner + HOPP + Math.min(1.6, 0.4 + 2.2 * d), v, [l[1], l[2]], 'ga']); }   // utan glapp efter hoppet: i 0,05 s stod hon på slutplatsen (feedback 2:00 "leo flash")
    else if (fore && r.id !== '20d' && Math.hypot(l[1] - fore[1], l[2] - fore[2]) > 0.02) { const d = Math.hypot(l[1] - fore[1], l[2] - fore[2]); VAG.push([r.s, r.s + Math.min(1.4, 0.35 + 2.2 * d), [fore[1], fore[2]], [l[1], l[2]], 'ga']); }   // 20d: hon står redan vid bajset efter klippet; förut gick hon dit medan gaffeln sänktes (feedback 1:50 "polish transition")
    fore = l; } }
const iSatet = (t, r) => r.st.leo === 'tr' || r.id === '21' || (NER[r.id] != null && t < NER[r.id]);   // rad 09: sitter kvar tills hon kliver ur (förut stod hon 0,3 s på sin plats först, feedback 0:39)
function leoPlats(t, r) {   // [x, y, z, skala, gång { k, dir, fas } | null]
  for (const [a, b, f, g, typ] of VAG) { if (t < a || t > b) continue; const u = k01((t - a) / (b - a));
    if (typ === 'ga') { const e = 0.6 * u + 0.4 * mjuk(u), d = Math.hypot(g[0] - f[0], g[1] - f[1]);
      // bakåt i djupet: först i sidled framför sakerna, sedan bakåt; framåt: först fram, sedan i sidled. Då går hon aldrig genom släpet eller höet (feedback 1:06)
      const L = Math.abs(g[1] - f[1]) > 0.05, bak = g[1] < f[1], ex = L ? (bak ? k01(e / 0.62) : k01((e - 0.38) / 0.62)) : e, ez = L ? (bak ? k01((e - 0.38) / 0.62) : k01(e / 0.62)) : e;
      return [lerp(f[0], g[0], ex), FIG.y, lerp(f[1], g[1], ez), 1, { k: bump(a, b, t, 0.18), dir: Math.sign(g[0] - f[0]) || 1, fas: 2 * Math.max(1, Math.round(d / 0.22)) * e / 2.4 }]; }
    // ur och upp i sätet (082): rakt upp tills fötterna är över karets kant, fram i djupet där uppe (taket står bakom henne), sedan ut och ner
    const S0 = sate(t), M_ = typ === 'ner' ? [g[0], g[1]] : [f[0], f[1]], v = typ === 'ner' ? u : 1 - u, topp = S0[1] + 0.15;
    const y = v < 0.42 ? lerp(S0[1], topp, Math.sin(v / 0.42 * PI / 2)) : lerp(topp, FIG.y, ((v - 0.42) / 0.58) ** 2);
    return [lerp(S0[0], M_[0], mjuk((v - 0.3) / 0.7)), y, lerp(S0[2], M_[1], mjuk((v - 0.3) / 0.22)), lerp(SATESK, 1, mjuk(v)), null]; }
  if (iSatet(t, r)) { const p = sate(t); return [p[0], p[1], p[2], SATESK, null]; }
  const l = r.st.leo; return Array.isArray(l) ? [l[1], FIG.y, l[2], 1, null] : null;
}
let GANG = null;
// nya riggen: svansen och öronen följer efter rörelsen (L.lev läser läget 1,6 s bakåt). Lägets x är hennes plats i boken, så att svansen släpar när hon går;
// vid ett klipp där hon byter plats börjar historien om, annars svänger svansen till i första rutan
function leoLage(u) { const r = rad(u), lp = leoPlats(u, r); GANG = lp?.[4] ?? null; const [f, p] = leoparden(u, r); return [f, { ...p, x: lp ? lp[0] / FIG.ENHET : 0, lyft: p.lyft - (lp ? (lp[1] - FIG.y) / FIG.ENHET : 0) }]; }
function leoMjuk(t, r) {
  const a = leoPlats(r.s - 0.01, rad(r.s - 0.01)), b = leoPlats(r.s + 0.01, r), t0 = !a || !b || Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.03 ? r.s + 0.01 : 0;
  const [f, q] = L.lev(u => leoLage(Math.max(t0, u)))(t), lp = leoPlats(t, r); GANG = lp?.[4] ?? null; const [, p, g] = leoparden(t, r);
  return [f, { ...q, x: p.x, lyft: p.lyft }, g]; }
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];   // slutet framför boken (077, 080)
function utPos(t) { const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45); return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(PI * u), UTZ]; }

// ---- en bildruta ----
FALL.ner([...BOKKORT, ...SAKER, FIG]);
for (const k of [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR]) k.ner = U.STALLOPPEN.ner;   // dörrkorten fälls med stallet, inte genom det (Bokkollen)
// lukten och flugorna över det gamla höet (k = 0–1 tonar in och ut); storleken räknas i världen, så att de är lika stora i närbild och helbild
function LUKT(t, k) {
  const H = ST.HOG.m, top = v3(H.position.x, H.position.y + ST.HOG.h * H.scale.y * 0.85, H.position.z), [cx, cy] = skarm(top), pm = Math.abs(cy - skarm(top.clone().add(v3(0, 0.1, 0)))[1]) / 0.1;
  let o = '';
  for (const i of [0, 1, 2]) { const fas = (t * 0.5 + i / 3) % 1, x = cx + (i - 1) * 0.045 * pm + Math.sin(t * 1.3 + i * 2) * 0.006 * pm, y = cy - (0.012 + 0.05 * fas) * pm, w = 0.008 * pm * (1 + 0.4 * Math.sin(t * 3 + i)), h = 0.02 * pm, a = k * 0.8 * Math.sin(PI * fas);
    o += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${w.toFixed(1)} ${(-h / 2).toFixed(1)} 0 ${(-h).toFixed(1)} q${(-w).toFixed(1)} ${(-h / 2).toFixed(1)} 0 ${(-h).toFixed(1)}" fill="none" stroke="#8E9670" stroke-width="${(0.003 * pm).toFixed(1)}" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`; }
  for (const i of [0, 1, 2]) { const ft = t * (1.1 + 0.27 * i) + i * 2.1, [x, y] = skarm(top.clone().add(v3(0.09 * Math.sin(ft) + 0.02 * Math.sin(ft * 3.7), 0.03 + 0.022 * Math.sin(ft * 1.7 + i) + 0.008 * Math.sin(ft * 5), 0.02))), r = 0.0035 * pm, vf = Math.abs(Math.sin(t * 47 + i));
    const vinge = dx => `<ellipse cx="${(x + dx * r * 0.7).toFixed(1)}" cy="${(y - r * 0.9).toFixed(1)}" rx="${(r * 0.85).toFixed(1)}" ry="${(r * (0.3 + 0.5 * vf)).toFixed(1)}" fill="rgba(255,255,255,.85)"/>`;
    o += `<g opacity="${k.toFixed(2)}">${vinge(-1)}${vinge(1)}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#2A2622"/></g>`; }
  return o; }
const STANK = (x, y, t, i) => { const w = Math.sin(t * 3 + i * 1.7) * 4; return `<path d="M${(x + (i - 1) * 16).toFixed(1)} ${y.toFixed(1)} q${(6 + w).toFixed(1)} -9 0 -18 q${(-6 - w).toFixed(1)} -9 0 -18" fill="none" stroke="#B9B4A8" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`; };
// ---- djurens rörelser (Sanna 2026-12-17: "why is horse and donkey pulsing floating? looks odd. opt for more natural movement"): kroppen och fötterna
// står still på marken och bara huvudet rör sig kring halsen (stallet.js ritaDjur). Lugnt: små vridningar, ett nick då och då, inga studsar
const blink = (t, i) => ((t + 1.3 * i) % (3.1 + 0.7 * i)) < 0.15 || ((t + 1.3 * i + 0.4) % (7.3 + i)) < 0.13;   // ibland två blink i rad
const vag = (t, per, fas) => Math.sin(t * 2 * PI / per + fas);
const puls = (t, per, fas, upp, ner) => { const u = ((t + fas) % per + per) % per; return u < upp ? mjuk(u / upp) : u < upp + ner ? 1 - mjuk((u - upp) / ner) : 0; };   // 0 → 1 → 0 en gång per period
// reaktioner på radernas ljud: [rad, djur (0 häst, 1 åsna), s in i raden, typ]: lyft = huvudet upp när det gnäggar/i-a, bort = vänder bort huvudet, skak = skakar lite
// nej: skakar huvudet från sida till sida, munnen sur (rad 08, Sanna 2026-12-17 feedback 0:33 "add more expressions … saying noo with heads")
const REAK = [['04', 0, 0.3, 'lyft'], ['05', 1, 0.2, 'lyft'], ['08', 0, 0.85, 'nej'], ['08', 1, 1.3, 'nej'], ['08', 0, 3.0, 'nej'], ['08', 1, 3.3, 'nej'], ['17', 1, 0.4 + L_('17') + 0.2, 'skak'],
  ['20b', 0, 2.65, 'lyft'], ['29', 0, 0.2, 'lyft'], ['29', 1, 0.8, 'lyft'], ['34', 0, 1.3, 'lyft'], ['34', 1, 0.3 + L_('34') + 0.1, 'lyft']];
const DOPP = [100, 90];   // hur långt mulen doppas ner i höet (bildens px)
function djurPose(t, i, r, ater) {
  const nick = puls(t, 5.3 + 1.1 * i, 1.7 * i, 0.5, 0.9);
  const p = { hr: 0.018 * vag(t, 4.6 + 0.9 * i, 2.1 * i) + 0.008 * vag(t, 2.9, 1 + i), hx: 0, hy: 9 * nick, hs: 1 - 0.012 * nick,
    or: (i ? -1 : 1) * 0.15 * puls(t, 3.9 + 1.3 * i, 0.6 + i, 0.1, 0.35), sv: 0.05 * vag(t, 2.6 + 0.4 * i, i) + 0.07 * puls(t, 6.1, 2 + i, 0.3, 0.7) };
  for (const [id, j, o, typ] of REAK) { if (j !== i) continue; const a = S(id) + o, u = t - a; if (u < 0 || u > 2.2) continue;
    if (typ === 'lyft') { const k = bump(a, a + 1.0, t, 0.3); p.hy -= 12 * k; p.hr += 0.03 * k * Math.sin(u * 2 * PI * 1.4); p.or += (i ? -1 : 1) * 0.12 * k; }
    if (typ === 'bort') { const k = bump(a, a + 1.6, t, 0.4); p.hr += -0.07 * k; p.hx -= 10 * k; }
    if (typ === 'nej') { const k = bump(a, a + 1.5, t, 0.25), w = Math.sin(u * 2 * PI * 2.1); p.hx += 16 * k * w; p.hr += 0.07 * k * w; }
    if (typ === 'skak') { const k = bump(a, a + 0.9, t, 0.2); p.hr += 0.045 * k * Math.sin(u * 2 * PI * 2.6); } }
  if (i === 1 && /^(15|16|16x|17)$/.test(r.id)) {   // åsnan tuggar på lasset och fortsätter tugga tills hon drar in huvudet (Sanna 2026-12-17, feedback 1:25 "polish donkey eating animation")
    const k = bump(S('15') + 1.25, S('17') + 2.4, t, 0.3), c = Math.sin(t * 2 * PI * 1.7), tugg = Math.max(0, c);
    p.hy += 7 * k * tugg; p.hr += 0.022 * k * c + 0.012 * k * Math.sin(t * 2 * PI * 0.45); p.or += -0.1 * k * tugg; p.sv += 0.08 * k * Math.sin(t * 2 * PI * 0.9); }
  { const hu = HUNGER(t), ku = KURR(t, i); p.hy += 24 * hu + 3 * Math.abs(ku); p.hr += (i ? 0.035 : -0.03) * hu + 0.02 * ku; p.or += (i ? 0.28 : -0.2) * hu; }   // hungrig: huvudet och öronen hänger
  if (ater > 0) {   // doppar mulen i höet, lyfter den lite och tuggar, doppar igen
    const upp = puls(t, 2.7 + 0.5 * i, 0.9 * i, 0.35, 0.7), tugg = Math.max(0, Math.sin(t * 2 * PI * 1.6 + 2 * i));
    p.hy = lerp(p.hy, DOPP[i] * (1 - 0.4 * upp) + 3 * tugg * (1 - upp), ater); p.hr = lerp(p.hr, (i ? -1 : 1) * 0.015 + 0.01 * Math.sin(t * 2 * PI * 0.8 + i), ater); p.hs = lerp(p.hs, 0.985, ater); }
  return p;
}
// vid tråget: mulen ner under rader med s.ater, mjukt in och ut när läget byts
function aterK(t) { const i = RAD.indexOf(rad(t)), r = RAD[i], f = RAD[i - 1], nu = !!r.st.ater, fore = !!f?.st.ater;
  return nu === fore ? +nu : nu ? mjuk((t - r.s - 0.15) / 0.7) : 1 - mjuk((t - r.s) / 0.6); }
// ---- hästen är 082:s rigg (hasten.js; Sanna 2026-12-17: "look at tractor song and motion of horse"): i dörren på raderna 04–20 ritad in i dörrhålets
// duk, ute i hagen ett eget kort. På rad 20b skrittar den ut ur sin dörr i bild (vänd åt höger, bytt vid klippet) och stannar med bakdelen vid bajset
// (plopp 2,35 s in), kliver undan åt höger på 20c så att leoparden kommer åt bajset, och galopperar på rad 21 i helbild bort till tråget (vänd åt
// vänster från klippet till 21). Ut ur dörren: kortet står strax framför den öppna luckan och klipps längs dörrkarmens vänstra kant sedd från kameran
// (HKLIPP), så att hästen kommer fram ur dörren och inte genom väggen
const HAST = await hastRigg(scen, 0.4), HZ_ = -0.18, UT0 = S('20b');
// Sanna 2026-12-17 (feedback 1:56 "place horse elsewhere and avoid too much overlapping things", 2:10 "avoid horse blocking donkey"): inte bakom släpet och inte framför
// åsnans dörr. Efter bajset går den till vänster och står framför sin egen dörr (vanster), med mulen över sin hög (HOGAR)
const HP = { dorr: [-0.97, -0.2], bajs: [-0.55, HZ_], vanster: [HVX, HZ_] };   // bajs −0,05 → −0,40 (feedback 1:40 "move horse more to the left … dont cover donkey"); på 20c går den till vänster bakom bajset   // dorr: bakom karmen, framför luckan (dess framkant z −0,211)
const HVAG = [[UT0 + 0.1, UT0 + 2.4, HP.dorr, HP.bajs, 'ut'], [S('20c') + 0.5, S('20c') + 3.4, HP.bajs, HP.vanster, 'ga']];
const jamn = u => u - Math.sin(2 * PI * u) / (2 * PI);   // mjuk start och stopp, farten 1 − cos
const platå = u => { const a = 0.22, b = 0.3, v = 1 / (1 - a / 2 - b / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (a / 2 + u - a) : 1 - v * (1 - u) ** 2 / (2 * b); };   // jämn skritt med mjuk start och stopp
function hastPos(t) {   // [x, z, flip, galopp]
  const flip = t < S('20c') ? -1 : 1; let p = HP.dorr;   // vänds vid klippet till 20c
  for (const [a, b, f, g, typ] of HVAG) { if (t < a) break; if (t > b) { p = g; continue; } const u = (t - a) / (b - a), e = typ === 'ut' ? platå(u) : jamn(u);
    return [lerp(f[0], g[0], e), lerp(f[1], g[1], e), flip, typ === 'galopp']; }
  return [p[0], p[1], flip, false]; }
const HKLIPP = new THREE.Plane(); SC.R.localClippingEnabled = true;
for (const m of [HAST.mesh.material, HAST.mesh.customDepthMaterial, HAST.SK.material]) m.clippingPlanes = [HKLIPP];
function hastKlipp(t) {   // planet genom kameran och dörrkarmens vänstra kant: det som ligger till vänster om karmen i bild syns inte (stallets insida)
  if (t > UT0 + 2.6) { HKLIPP.set(v3(1, 0, 0), 99); return; }
  const C = cam.getWorldPosition(v3()), x0 = ST.sx(201), A = v3(x0, SIDA, ST.SZ), B = v3(x0, SIDA + 0.6, ST.SZ);
  HKLIPP.setFromCoplanarPoints(C, A, B); if (HKLIPP.distanceToPoint(v3(x0 + 0.2, SIDA + 0.2, ST.SZ)) < 0) HKLIPP.negate(); }
const hastFart = t => { const a = hastPos(t - 0.01), b = hastPos(t + 0.01); return Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02; };
const FAS0 = S('20b') - 1, FASDT = 1 / 60, FAS = [0];   // stegfasen räknad ur farten, så att hovarna inte glider (082)
for (let i = 1; FAS0 + i * FASDT < S('23'); i++) FAS.push(FAS[i - 1] + FASDT * HAST.takt(hastFart(FAS0 + i * FASDT)));
const hastFas = t => { const i = Math.max(0, Math.min(FAS.length - 2, (t - FAS0) / FASDT)), j = Math.floor(i); return lerp(FAS[j], FAS[j + 1], i - j); };
const HDOPP = 105;   // 165 → 105: högen är högre och står framför hästen (feedback 2:31)   // 200 → 165: kroppen sänks 40 px när den äter   // mulen ner i höet på marken (riggens px)
const PLOPP = S('20b') + RR['20b'].ljud.find(l => l[0].startsWith('plopp'))[1], BAJSFALL = 0.42;   // bajset landar på plopp, faller BAJSFALL s från svansen
const SVANSUPP = t => bump(PLOPP - 0.75, PLOPP + 0.45, t, 0.3);   // svansen lyfts och hästen sätter sig lite på huk
// hungrig (rad 23, feedback 2:10 "add more expression to horse and donkey"): huvudet sjunker, munnen ledsen, ögonen ner; magen kurrar och de rycker till
const SUR = t => bump(S('08') + 0.8, S('09') - 0.3, t, 0.3);   // rad 08: sur mun medan de inte vill äta
const HUNGER = t => bump(S('23') + 0.1, S('24') - 0.2, t, 0.45), KURR = (t, i) => { const a = S('23') + [0.2, 1.0][i], u = t - a; return u < 0 || u > 0.6 ? 0 : Math.sin(u * 2 * PI * 5) * (1 - u / 0.6); };
const GLAD = t => Math.max(bump(S('29') + 0.1, S('29') + 1.6, t, 0.2), bump(S('34') + 1.2, S('34') + 2.4, t, 0.2));   // gnägget på 29 och hej då: öppen glad mun
function hastHuvud(t, r, b, gar, tr) {   // djurPose för huvudet, som riggens hg (grader) och ned (px); svansen och munnen
  const ater = t >= UT0 ? aterK(t) : 0, p = djurPose(t, 0, r, 0), up = puls(t, 2.7, 0, 0.35, 0.7), tugg = Math.max(0, Math.sin(t * 2 * PI * 1.6));
  let hg = p.hr / GR, ned = p.hy;
  hg = lerp(hg, 3 * Math.sin(2 * tr.v - 0.9), gar); ned = lerp(ned, 7 * Math.cos(2 * tr.v - 0.7), gar);
  if (ater > 0) { hg = lerp(hg, 1.5 * Math.sin(t * 2 * PI * 0.8), ater); ned = lerp(ned, HDOPP * (1 - 0.35 * up) + 4 * tugg * (1 - up), ater); }
  const upp = SVANSUPP(t), hu = HUNGER(t), gl = GLAD(t), tit = bump(PLOPP + 0.1, PLOPP + 1.9, t, 0.25);
  const svans = lerp((1 - gar) * (6 * Math.sin(t * 2 * PI / 2.6) + 12 * puls(t, 5.3, 1.2, 0.3, 0.7)) + gar * (-16 + 9 * Math.sin(tr.v - 0.6)), -42 + 4 * Math.sin(t * 9), upp);
  hg += 5 * hu + 1.5 * KURR(t, 0) - 6 * gl * Math.sin(t * 2 * PI * 1.6); ned += 12 * hu - 14 * tit;
  const trav = { ...tr, dy: tr.dy - 12 * upp - 15 * ater, lut: tr.lut - 2 * ater };   // på huk: hovarna står kvar (benen räknas ur dy); när den äter böjer den benen och sänker framdelen (feedback 2:34)
  return { trav, hg, ned, hx: p.hx, svans, mu: Math.max(ater * 0.5 * tugg * (1 - up), 0.45 * tit * bump(PLOPP + 0.1, PLOPP + 0.9, t, 0.15), 0.55 * gl), gl: lerp(1, -1.5, Math.max(hu, SUR(t))), titt: 1.6 * tit, bl: b ? 0.08 : hu > 0.5 && puls(t, 2.2, 0.4, 0.25, 0.4) > 0.5 ? 0.3 : 1 };
}
function hastIDorr(t, r, b) { HAST.rita(hastHuvud(t, r, b, 0, HAST.travet(0, 0, 0, false))); HAST.iDorr(ST.DUK.hast, ST.KD, 420, 120); ST.DTEX.hast.needsUpdate = true; }
function hastenUte(t, r, e) {
  const syns_ = t >= UT0 && e > 0.001; HAST.mesh.visible = syns_; HAST.SK.visible = syns_ && e > 0.9; if (!syns_) return;
  const [x, z, flip, G] = hastPos(t), fart = hastFart(t), gar = mjuk(k01(fart / 0.06)), tr = HAST.travet(hastFas(t), fart, gar, G && fart > 0.15);
  HAST.mesh.position.set(x, SIDA + 0.001 + (5 + 8 * (1 - e)) * HAST.HPX, z);   // nedfälld ligger den 13 px upp, över det fällda tråget
  hastKlipp(t); HAST.mesh.scale.x = flip; HAST.mesh.rotation.x = PI / 2 * (1 - e); HAST.SK.position.set(x, SIDA + 0.0026, z + 0.01);   // hovens tunna vita kant står på marken, inte under (Bokkollen)
  HAST.rita(hastHuvud(t, r, +blink(t, 0), gar, tr)); }
// ---- åsnan (Sanna 2026-12-17, feedback 1:23 "have donkey step out and closer to eat"): på raderna 14–18 är hon riggen vänd åt höger mot leoparden
// (bytt vid klippet till rad 14), skrittar på rad 15 ut ur dörren fram till gaffeln och backar in igen efter "Nej, nej" på rad 17. Bakdelen är kvar
// i dörren: kortet står framför den öppna luckan och klipps längs dörrkarmens vänstra kant sedd från kameran (AKLIPP), som hästen på 20b ----
const A14 = S('14'), A19 = S('20'), AP = { dorr: [-0.36, -0.2], gaffel: [-0.29, -0.16] }, BAKA = S('17') + 0.4 + L_('17') + 0.3;
const AVAG = [[S('15') + 0.1, S('15') + 1.2, AP.dorr, AP.gaffel], [BAKA, BAKA + 1.6, AP.gaffel, AP.dorr]];
function asnaPos(t) { let p = AP.dorr; for (const [a, b, f, g] of AVAG) { if (t < a) break; if (t > b) { p = g; continue; } const e = platå((t - a) / (b - a)); return [lerp(f[0], g[0], e), lerp(f[1], g[1], e)]; } return p; }
const asnaFart = t => { const a = asnaPos(t - 0.01), b = asnaPos(t + 0.01); return Math.sign(b[0] - a[0]) * Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02; };   // + framåt (åt höger), − backar
const AFAS = [0];
for (let i = 1; A14 + i * FASDT < A19; i++) { const v = asnaFart(A14 + i * FASDT); AFAS.push(AFAS[i - 1] + FASDT * ASNAR.takt(Math.abs(v)) * Math.sign(v)); }
const asnaFas = t => { const i = Math.max(0, Math.min(AFAS.length - 2, (t - A14) / FASDT)), j = Math.floor(i); return lerp(AFAS[j], AFAS[j + 1], i - j); };
const AKLIPP = new THREE.Plane(); for (const m of [ASNAR.mesh.material, ASNAR.mesh.customDepthMaterial, ASNAR.SK.material]) m.clippingPlanes = [AKLIPP];
function asnaKlipp(pa) { if (!pa) { AKLIPP.set(v3(1, 0, 0), 99); return; }
  const C = cam.getWorldPosition(v3()), x0 = ST.sx(676), A = v3(x0, SIDA, ST.SZ), B = v3(x0, SIDA + 0.6, ST.SZ);
  AKLIPP.setFromCoplanarPoints(C, A, B); if (AKLIPP.distanceToPoint(v3(x0 + 0.2, SIDA + 0.2, ST.SZ)) < 0) AKLIPP.negate(); }
const GAFTUGG = t => bump(S('15') + 1.25, S('17') + 2.4, t, 0.3);   // tuggar på lasset (djurPose har huvudets tuggning)
const ADOPP = 70;   // 105 → 70 med den högre högen framför (feedback 2:37)   // lägre visar kroppens hals bakom huvudet
function asnaHuvud(t, r, b, gar, tr, ute) {
  const ater = ute ? aterK(t) : 0, p = djurPose(t, 1, r, 0), up = puls(t, 2.9, 0.9, 0.35, 0.7), tugg = Math.max(0, Math.sin(t * 2 * PI * 1.6 + 2)), gt = GAFTUGG(t);
  let hg = p.hr / GR, ned = p.hy;
  hg = lerp(hg, 3 * Math.sin(2 * tr.v - 0.9), gar); ned = lerp(ned, 6 * Math.cos(2 * tr.v - 0.7), gar);
  if (ater > 0) { hg = lerp(hg, -1.5 * Math.sin(t * 2 * PI * 0.8), ater); ned = lerp(ned, ADOPP * (1 - 0.35 * up) + 4 * tugg * (1 - up), ater); }
  const hu = HUNGER(t), gl = GLAD(t);
  const trav = { ...tr, dy: tr.dy - 15 * ater, lut: tr.lut - 2 * ater };   // böjer benen och sänker framdelen när hon äter, som hästen
  return { trav, hg, ned, hx: p.hx, svans: 6 * Math.sin(t * 2 * PI / 2.3 + 1) + 10 * puls(t, 6.1, 2, 0.3, 0.7),
    mu: Math.max(ater * 0.5 * tugg * (1 - up), 0.45 * gt * Math.max(0, Math.sin(t * 2 * PI * 1.7)), 0.55 * gl), gl: lerp(1, -1.5, Math.max(hu, SUR(t))),
    bl: b ? 0.08 : hu > 0.5 && puls(t, 2.4, 1.1, 0.25, 0.4) > 0.5 ? 0.3 : 1 }; }
function asnaIDorr(t, r, b) { ASNAR.rita(asnaHuvud(t, r, b, 0, ASNAR.travet(0, 0, 0, false), false)); ASNAR.iDorr(ST.DUK.asna, ST.KD, 372, 118); ST.DTEX.asna.needsUpdate = true; }
function asnaUte(t, r, iVag, e) {
  const ute = r.st.asna === 'ute', syns_ = (iVag || ute) && e > 0.001; ASNAR.mesh.visible = syns_; ASNAR.SK.visible = syns_ && e > 0.9; if (!syns_) return;
  const [x, z] = iVag ? asnaPos(t) : [ST.ASNAUTE.x, ST.UTEZ + 0.01], fart = iVag ? Math.abs(asnaFart(t)) : 0, gar = mjuk(k01(fart / 0.04)), tr = ASNAR.travet(iVag ? asnaFas(t) : 0, fart, gar, false);
  ASNAR.mesh.position.set(x, SIDA + 0.001 + (5 + 8 * (1 - e)) * ASNAR.HPX, z); ASNAR.mesh.scale.x = iVag ? -1 : 1; ASNAR.mesh.rotation.x = PI / 2 * (1 - e);
  ASNAR.SK.position.set(x, SIDA + 0.0026, z + 0.01); asnaKlipp(iVag);
  ASNAR.rita(asnaHuvud(t, r, +blink(t, 1), gar, tr, ute)); }
// ---- luckorna: stängda på rad 03, hästens öppnas på rad 04 och åsnans på rad 05 (övre halvan först), med ett knarr ----
const LUCKT = { v: S('04') + 0.15, h: S('05') + 0.1 }, LUCKD = 1.0;
const sving = (t, a) => { const u = k01((t - a) / LUCKD); return 1 - (1 - u) ** 2.6 + 0.025 * Math.sin(PI * k01((t - a - LUCKD * 0.8) / 0.45)); };   // ut, en liten gungning när den stannar
// i slutet svänger de sista biten in mot väggen (155° → 179°) innan korten fälls, så att de fälls platt med stallet (Bokkollen: stängda svepte den högra
// genom åsnan vid tråget, öppna i 155° gick genom sidan när stallet fälldes)
function luckorna(t) { const vagg = mjuk((t - STANG - 0.05) / 0.5);
  for (const k of ST.LUCKOR) { const a = LUCKT[k.dorr[0]] + (k.dorr[1] === 'n' ? 0.12 : 0); k.m.rotation.y = k.sida * lerp(155, 179, vagg) * GR * sving(t, a);
    const O = U.STALLOPPEN.m, hy = k.y - U.STALLOPPEN.y, f = O.rotation.x;   // fälls kring stallets fot, inte kring sin egen underkant
    k.m.rotation.x = f; k.m.position.y = O.position.y + hy * Math.cos(f); k.m.position.z = k.z + hy * Math.sin(f); } }
async function bildruta(t) {
  FALL.parm(t);
  const r = rad(t), s = r.st, u = !!s.parm && !!s.kort || (t > OPPNA && t < STANG + 3);
  for (const k of [...BOKKORT, ...SAKER]) { const e = FALL.e(k, t); vik(k, e); if (k.flik) k.flik.visible = e > 0.6; }
  for (const k of BOKKORT) k.m.visible = true;
  // djuren, höet, trågen, bajset
  syns(ST.HAST, true); syns(ST.ASNA, true); ST.djuren(s);
  // djuren lever: kroppen står still, huvudet vrids och nickar, örat vickar, svansen viftar, de blinkar; vid tråget doppar de mulen och tuggar (djurPose)
  luckorna(t); hastenUte(t, r, Math.min(FALL.e(ST.HASTUTE, t), 1 - mjuk((t - ST.TRAGET.full.ner - 0.1) / 0.22)));   // hästen står bakom tråget: den fälls strax efter tråget (lägger sig ovanpå det) och före stallet
  for (const [i, n, dk, dorr, st, ute] of [[0, 'hast', ST.HASTD, ST.HAST, s.hast, ST.HASTUTE], [1, 'asna', ST.ASNAD, ST.ASNA, s.asna, ST.ASNAUTE]]) {
    const iDorr = (st === 1 || st === 'strack') && (i || t < UT0), b = +blink(t, i);
    dorr.m.material.map = (i ? ST.ASNAT : ST.HASTT).tom;
    if (!i) { ST.HASTUTE.m.visible = false; syns(dk, iDorr); if (iDorr) hastIDorr(t, r, b); continue; }   // hästen är riggen (hastenRitas)
    const iVag = t >= A14 && t < A19; ute.m.visible = false;   // åsnan är riggen: i dörren (duken) eller ute (ASNAR.mesh)
    syns(dk, iDorr && !iVag); if (iDorr && !iVag) asnaIDorr(t, r, b);
    asnaUte(t, r, iVag, FALL.e(ST.ASNAUTE, t)); }
  const hog = 1 - 0.25 * tagna(t); syns(ST.HOG, hog > 0.01); ST.HOG.m.scale.set(0.6 + 0.4 * hog, 0.5 + 0.5 * hog, 1);
  syns(ST.TRAGET.tom, false); syns(ST.TRAGET.full, false);   // inget tråg (Sanna 2026-12-17: "remove the food tray")
  HOGAR.forEach((k, i) => { const a = KAST[i] + KASTD; syns(k, t >= a && t < STANG + 3); const q = Math.exp(-6 * (t - a)) * Math.sin(PI * k01((t - a) / 0.45)); k.m.scale.set(1 + 0.1 * q, 1 - 0.22 * q, 1); });
  // traktorn, släpet och lassen i släpet
  const dx = traktorDx(t), ty = traktorY(t), korUt = r.id === '21' && t < S('21') + 3.4;
  for (const h of ST.HJUL) h.m.rotation.z = -dx / h.r;   // hjulen rullar lika långt som traktorn kör (feedback 0:26)
  const tyS = traktorY(t - 0.07);   // släpet tuffar en bråkdel efter traktorn
  ST.FORDON.forEach((k, i) => { syns(k, s.traktor || korUt); k.m.position.x = FORDON0[i] + dx; k.m.position.y += k === ST.SLAP ? tyS : ty; if (k.flik) k.flik.position.x = k.m.position.x; });
  const tippT = S('21') + 3.3, nl = landat(t);   // släpet töms utanför bild (ingen tipp, feedback 2:01)
  ST.LASS.forEach((k, i) => { syns(k, (s.traktor || korUt) && nl === i + 1 && t < tippT); k.m.position.x = LASS0[i] + dx; k.m.position.y += tyS;   // tömt bakom kullen på rad 21, släpet kommer tillbaka tomt
    const land = LYFTEN.find(l => l.n === i + 1).a + LANDA, q = Math.exp(-6 * (t - land)) * Math.sin(PI * k01((t - land) / 0.5)); k.m.scale.set(1 + 0.08 * q, 1 - 0.18 * q, 1); });
  syns(ST.TIPPHO, false);
  // avgaspuffarna medan motorn går (feedback 0:25 "add puffs to tractor"): en liten rund puff var PUFFDT s ur röret, rakt upp och bakåt, växer och försvinner
  PUFF.forEach(m => { m.visible = false; });
  if (s.traktor || korUt) { let j = 0; for (const a of PUFFAR) { const u = (t - a) / PUFFLIV; if (u < 0 || u > 1 || j >= PUFF.length) continue; const m = PUFF[j++], q = ROR(a);
      const stl = (0.35 + 0.65 * k01(u * 1.6)) * k01(u * 10) * (1 - mjuk((u - 0.72) / 0.28)); m.visible = stl > 0.05;
      m.position.set(q.x - 0.05 * mjuk(u) - 0.02 * u, q.y + 0.012 + 0.16 * (1 - (1 - u) ** 1.8), ST.TZ - 0.014 - 0.002 * j); m.scale.setScalar(stl + 0.001); m.rotation.z = 0.4 * u + j; } }
  // kritans teckningar
  syns(GAFFELKORT, t >= GAFFEL_KLAR - 0.2 && t < GREPP);
  { const u = mjuk((t - GREPP + 0.7) / 0.65); GAFFELKORT.m.position.x = lerp(-0.1, 0.12 + 0.075, u); GAFFELKORT.m.position.y += 0.03 * Math.sin(PI * u); }   // glider fram till hennes tass, sedan tar hon den
  syns(ST.HOBAL, t >= BAL_KLAR - 0.2 && t < STANG + 3);;
  // leoparden
  const utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  leo.scale.setScalar(1);
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { const lp = leoPlats(t, r); leo.visible = !!lp && (!iSatet(t, r) || s.traktor || korUt); GANG = null;
    if (lp) { vik(FIG, 1); const [x, y, z, sk, g] = lp; leo.position.set(x, y, z); leo.scale.setScalar(sk); GANG = g; } }
  FLYG.visible = FLYGB.visible = FLYGN.visible = false; for (const m of KLUMP) m.visible = false;
  // bajset på marken, i luften och i släpet
  const lb = LYFTEN.at(-1), bt = t - lb.a;
  // 20b: bajset faller från svansen (BAJSFALL s) och landar på plopp med en liten studs; i släpet lika stort som i luften och lite nersjunket i höet
  const iSlap = bt >= LANDA && (s.traktor || korUt) && t < tippT;
  syns(ST.BAJS, s.bajs && (r.id !== '20b' || t >= PLOPP - BAJSFALL) || (r.id === '20d' && bt < 0.55) || iSlap);
  { const w = k01((t - PLOPP + BAJSFALL) / BAJSFALL), fall = r.id === '20b' && t < PLOPP, q = r.id === '20b' ? Math.exp(-7 * (t - PLOPP)) * Math.sin(PI * k01((t - PLOPP) / 0.3)) : 0;
    const l2 = iSlap ? t - lb.a - LANDA : 9, q2 = Math.exp(-7 * l2) * Math.sin(PI * k01(l2 / 0.35)), sk = iSlap ? BAJSI : fall ? lerp(0.55, 1, w) : 1;
    ST.BAJS.m.scale.set(sk * (1 + 0.14 * q + 0.12 * q2), sk * (1 - 0.24 * q - 0.2 * q2), 1);
    ST.BAJS.m.position.copy(iSlap ? BAJSSLAP.clone().add(v3(dx, tyS, 0)) : BAJSHEM); if (fall) ST.BAJS.m.position.y += 0.15 * (1 - w * w); }
  if (leo.visible) {
    let [f, p, gaffel] = utanfor ? [B('glad'), POSE(), false] : NYR ? leoMjuk(t, r) : leoparden(t, r);
    if (utanfor && t >= STANG + UT_T.vink) { const d = UT_T.vinkD, tl2 = t - STANG - UT_T.vink; f = L.blanda(f, 'jatteglad', bump(0, d, tl2, 0.3)); [f, p] = vinkar(f, p, tl2, d); }
    GG.style.display = gaffel ? '' : 'none';
    const rita = tt => { ritaLeo(f, p); if (gaffel) gaffelOchTassar(spar('gx', tt), spar('gy', tt), spar('vinkel', tt), 1 - vilaK(tt)); };
    const l = gaffel && aktuellt(t), tl = l ? t - l.a : -9, paPinnar = () => gaffelV(317, 1480).add(v3(0, 0.015, 0)).setZ(leo.position.z + 0.012);
    let p0 = null; if (l && l.n && tl >= SLAPP && tl < LANDA) { rita(l.a + SLAPP - 1e-3); p0 = paPinnar(); }
    rita(t);
    if (l) { const ater = !l.n && t > S('16x') + 2.2, paGaffel = tl > 0.55 && (l.n ? tl < SLAPP : !ater), flyger = l.n && tl >= SLAPP && tl < LANDA, M_ = l.bajs ? FLYGB : FLYG;
      const lassRot = deg => (deg + 180) * 0.22 * GR;
      if (paGaffel) { M_.visible = true; M_.position.copy(paPinnar()); M_.rotation.z = lassRot(spar('vinkel', t)); M_.scale.setScalar(lerp(0.45, 1, mjuk((tl - 0.55) / 0.45)) * (l.n ? 1 : 1 - 0.75 * k01((t - S('16x') - 0.3) / 1.9) - 0.04 * Math.max(0, Math.sin((t - S('16x')) * 2 * PI * 1.5)))); }   // åsnan äter: lasset krymper tugga för tugga
      if (flyger) { M_.visible = true; const v0 = spar('vinkel', l.a + SLAPP - 1e-3), lv = l.bajs ? null : ST.LASS[l.n - 1], p1 = lv ? v3(lv.m.position.x, lv.m.position.y + lv.h * 0.45, lv.z) : BAJSSLAP.clone().add(v3(0, 0.03, 0.002));   // FLYGB är centrerat, bajskortet står på sin fot
        const w = k01((tl - SLAPP) / (LANDA - SLAPP)), e = w * (2 - w) * 0.35 + w * 0.65;
        M_.position.lerpVectors(p0, p1, e); M_.position.y += 0.1 * Math.sin(PI * e); M_.position.z = lerp(p0.z, p1.z, mjuk(w)); M_.rotation.z = lerp(lassRot(v0), 0, mjuk(w)) - 0.25 * Math.sin(PI * w);
        if (lv) M_.scale.setScalar(lerp(1, lv.h / LASSH * 0.95, mjuk(w))); } }
    if (iRad27(t)) {   // rad 27: nytt hö på gaffeln, ett kast på varje ord (ho27), högen landar på marken (HOGAR)
      const kvar = t < KAST[0] ? 1 : t < KAST[1] ? 0.6 : 0; if (kvar) { FLYGN.visible = true; FLYGN.position.copy(paPinnar()); FLYGN.rotation.z = (spar('vinkel', t) + 180) * 0.22 * GR; FLYGN.scale.setScalar(kvar); }
      KAST.forEach((a, i) => { const w = (t - a) / KASTD; if (w < 0 || w >= 1) return; const m = KLUMP[i]; rita(a); const p0_ = paPinnar(); rita(t); const H = HOGAR[i], p1 = v3(H.x, SIDA + H.h * 0.45, H.z + 0.002);
        m.visible = true; m.position.lerpVectors(p0_, p1, w); m.position.y += 0.09 * Math.sin(PI * w); m.rotation.z = -0.3 * Math.sin(PI * w); m.scale.setScalar(lerp(i ? 0.4 : 0.5, H.h / LASSH * 0.95, mjuk(w))); }); }
    await FIG.textur(t);
  }
  scen.updateMatrixWorld(true);
  let ov = KR.rita(t);
  // stanklinjerna över bajset
  if (ST.BAJS.m.visible || FLYGB.visible) { const b = (FLYGB.visible ? FLYGB : ST.BAJS.m).position, [x, y] = skarm(v3(b.x, b.y + (FLYGB.visible ? 0.035 : 0.08), b.z)); for (const i of [0, 1, 2]) ov += STANK(x, y, t, i); }
  // det gamla höet luktar och har små flugor (feedback 0:31 "add old smell and small flies to hay"), tills leoparden börjar lasta
  { const k = mjuk((t - S('03')) / 0.6) * (1 - mjuk((t - S('14') - 0.4) / 0.6)); if (k > 0.01 && ST.HOG.m.visible) ov += LUKT(t, k); }
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(2); scen.updateMatrixWorld(true);
// shorten i helskärm (bara ?short, 70,1–92,4 s): marken över bokens kant och vad som står mitt i den stående bilden, se markUt och sikte i uppslag.js
markUt(scen, 2.26 * 1.3, 1.5 * 1.3, ['#7CCB4E', '#A2DE72', '#5DB040']);
const SIKTE = [[70,0.345,1.4,0.02], [77.8,0.345,1.4,0.02], [78,0.425,2.35], [79.4,0.425,2.35], [79.5,0.54,1.65,0.02], [83.1,0.54,1.65,0.02], [83.3,0.345,1.4,0.02], [92.4,0.36,1.45,0.02]];
const KAM = kamera(cam, ST.VY, { fovGlid: true, sikte: SIKTE, lyft: () => 0, blur: n => /nara|bajs|^hast|^asna|ho$/.test(n) ? 0.006 : /^lyft/.test(n) ? 0.0015 : /halv|slap|ater|hobal|ritar/.test(n) ? 0.005 : 0.003 }), { vy, glid } = KAM;   // lyft: åsnan i bakgrunden ska vara skarp (Sanna 2026-12-17, feedback 1:29)
const GLID = { '07': [0, 1.0], '21': [0.2, 1.6], '22': [1.4, 1.6], '33': [0, 1.4] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy, g = r.st.leo === 'tr' ? ST.TX : r.st.leo?.[1] ?? 0, key = namn + (/halv|nara/.test(namn) ? g : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'hel'); forra = 'hel'; continue; }
  if (r.id === '02') continue;
  if (r.id === '09') { vy(r.s, 'traktor', 0); glid(r.s + 0.9, 1.4, 'halv', g); forra = 'halv' + g; continue; }   // hon kliver ner ur traktorn, kameran följer med till högen
  if (r.id === '36') {   // 077:s och 080:s slut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar, kritirisen
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P_ = [0, 0, UTZ], mal = v3(0, 0.19, UTZ), L1 = lage(v3(0, 0.245, UTZ + 0.95), mal, P_), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P_;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P_), till: L1, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1, till: skjut(L1), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet: filerna jämnade som i animatiken (nivaer.json); radljud med ett fjärde fält { langd, fade } (traktorn) tonas ut ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4;
const TONADE = RAD.flatMap(r => (r.ljud || []).filter(l => l[3]).map(([f, o, v, x]) => ({ t: r.s + o, fil: `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
// knarret när luckorna öppnas (tra-knarr, Openverse CC0)
for (const [f, t, v] of [['tra-knarr/tra-knarr-1', LUCKT.v, 0.45], ['tra-knarr/tra-knarr-2', LUCKT.h, 0.45]])
  TONADE.push({ t, fil: `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7 });
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: TONADE });
