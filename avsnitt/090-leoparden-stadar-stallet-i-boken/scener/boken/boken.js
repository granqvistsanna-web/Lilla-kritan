// 090 Leoparden städar stallet i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/stallet.js
// (samma som storyboarden) och raderna i ../../storyboard/rader.mjs. Ett uppslag, inga sidvändningar. Leoparden och slutet är 080:s, gaffeln med båda
// tassarna och lassen är gaffelprovets (../../prov/gaffel/prov.js). Läget i varje rad är radens s (rader.mjs); rörelserna putsas i grind 6b.
// Scenens t = 0 är rad 01.
//   node avsnitt/090-leoparden-stadar-stallet-i-boken/scener/render.mjs avsnitt/090-leoparden-stadar-stallet-i-boken/scener/boken 3 12 40
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, rader, scenen, bild, lad, ruta, kontur, vik, SLUTET, fallning, figurKort, renaOgon, kritan, ljuset, BONDGARD, djupskarpa,
  kamera, starta, urklipp, djup, skugga, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ } from '../../storyboard/uppslaget.js';
import { byggStallet } from '../../storyboard/stallet.js';
import { hastRigg } from './hasten.js';

const RM = await import('../../storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L, { UT_T, ORD14, TAL, TIPP } = RM;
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
const SAKER = [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR, ST.HASTUTE, ST.ASNAUTE, ST.HOG, ST.TRAGET.tom, ST.TRAGET.full, ST.BAJS, ST.HOBAL, ...ST.FORDON, ...ST.LASS, ST.TIPPHO, GAFFELKORT];
const BOKKORT = [...U.BAK, ...ST.HAGEN, ...ST.STALLET];
FALL.upp([...BOKKORT, ST.HOG, ST.TRAGET.tom]);
for (const k of SAKER) { k.upp ??= OPPNA + 1.4; k.hog ??= 0.004; }
for (const k of [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR]) k.upp = U.STALLOPPEN.upp;   // dörrkorten och luckorna sitter på stallet

// ---- leoparden: v2-riggen i bondgårdskläderna (080), högaffeln i riggen mellan kroppen och framarmarna (gaffelprovet) ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, G = L.figur(512, FOT, 1, $('figurer'));
{ const KL = '/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png', RO = { l: [380, 486], r: [555, 656] }, BX = 834;
  const hal = ['l', 'r'].map(n => `M${RO[n][0]} ${BX} H${RO[n][1]} V1024 H${RO[n][0]} Z`).join(' ');
  G.querySelector('.mage').insertAdjacentHTML('afterend', `<g class="klader"><clipPath id="kl-topp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M0 0 H1024 V1024 H0 Z ${hal}"/></clipPath>
    <image href="${KL}" width="1024" height="1024" clip-path="url(#kl-topp)"/></g>`);
  G.querySelector('.kropp').insertAdjacentHTML('beforebegin', ['l', 'r'].map(n => `<g class="byxben-${n}"><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse">
    <rect x="${RO[n][0]}" y="790" width="${RO[n][1] - RO[n][0]}" height="234"/></clipPath><image href="${KL}" width="1024" height="1024" clip-path="url(#bx-${n})"/></g>`).join('')); }
const GFX = 317, GFY = 1045, GUPP = 300, GSK = 0.26 / (0.335 / (FOT - 104)) / 1868;   // gaffelns px → riggens px (0,26 hög i världen)
{ const inre = G.querySelector(':scope > g'), fa = [...inre.querySelectorAll(':scope > .arm-l, :scope > .arm-r')][2] || inre.querySelector(':scope > .kropp').nextElementSibling;
  fa.insertAdjacentHTML('beforebegin', `<g class="gaffel"><image href="${GAFF}.png" width="634" height="1868"/></g>`); }
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 104, hojd: 0.335 }), { m: leo, BL, nick } = FIG;
leo.name = 'leoparden';
const A = L.ARMROR, B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0], oron: [0, 0] });
function ritaLeo(f, p) { L.rita(G, f, p); for (const n of ['l', 'r']) G.querySelector('.byxben-' + n).setAttribute('transform', G.querySelector('.leg-' + n).getAttribute('transform') || ''); }
const INRE = G.querySelector(':scope > g'), GG = G.querySelector('.gaffel'), GIMG = GG.querySelector('image');
// gaffelns läge (nedre greppet gx, gy i riggens px, pinnarnas riktning i grader, y upp) styr allt: vänster tass på nedre greppet, höger på övre
function gaffelOchTassar(gx, gy, deg, tva = 1) {   // tva: 1 = båda tassarna på skaftet, 0 = bara höger på övre greppet, vänster arm hänger fritt (vila)
  const th = deg * GR, d = [Math.cos(th), -Math.sin(th)], a = Math.atan2(d[1], d[0]) * 180 / PI - 90, k = (GFY - GUPP) * GSK;
  GIMG.setAttribute('transform', `translate(${gx} ${gy}) rotate(${a}) scale(${GSK}) translate(${-GFX} ${-GFY})`);
  for (const [n, T] of [['l', [gx, gy]], ['r', [gx - k * d[0], gy - k * d[1]]]]) {
    const g = A.geo(n), H = L.HAND[n], v = (Math.atan2(T[1] - g.py, T[0] - g.px) - Math.atan2(H[1] - g.py, H[0] - g.px)) * 180 / PI;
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
function vilaK(t) { const l = aktuellt(t); if (!l) return 1; if (!l.n) return 0; const tl = t - l.a; return tl < 0 ? 1 - mjuk((tl + 0.5) / 0.5) : tl > 3.6 ? mjuk((tl - 3.6) / 0.6) : 0; }
const VILA = { vinkel: -86, gx: 655, gy: 760, rikt: 0, tittX: 0, tittY: 2 };   // gaffeln upprätt bredvid kroppen när hon inte lastar (Sanna 2026-12-17: gaffeln pekade åt sidan)
function spar(n, t) {   // nyckelvärdet i det lyft som pågår; rad 15 stannar uppe (åsnan äter), före och mellan lyften står gaffeln nere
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
const BAJSHEM = ST.BAJS.m.position.clone(), BAJSSLAP = v3(ST.SLAP.x + 0.06, ST.LASS[2].m.position.y + ST.LASS[2].h * 0.75, ST.SLAP.z - 0.001);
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
    if (!gaffel) p.armar = p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, GANG.k * 0.7)); }
  if (gaffel) { p = { ...p, fram: [1, 1], hand: 0, rikt: spar('rikt', t), sank: spar('sank', t), boj: spar('boj', t) }; f = { ...f, titt: [spar('tittX', t), spar('tittY', t)] };
    const l = aktuellt(t); if (l) { const lyft = bump(l.a + LYFT1, l.a + LYFT1 + 0.3, t, 0.12) + bump(l.a + LYFT2, l.a + LYFT2 + 0.35, t, 0.12); p.strack = (p.strack || 0) + 0.04 * lyft;
      min('nyfiken', 0.5 * bump(l.a - 0.2, l.a + 1.0, t, 0.3)); if (l.n) min('jatteglad', bump(l.a + LANDA, l.a + LANDA + 0.9, t, 0.15)); } }
  switch (n) {
    case 'hej': if (!gaffel) [f, p] = vinkar(f, p, tl - (r.malin ? r.malin[0][1] : 0.3), 2.6); break;
    case 'glad': min('jatteglad', bump(r.s + 0.2, slut(id), t, 0.2)); if (/^(13|26)$/.test(id)) [f, p] = nick(f, p, t - M(id, '13') - L_('13') - 0.1); break;
    case 'stolt': min('jatteglad', 0.5); p.luta -= 3; break;
    case 'oj': { const k = mjuk((tl - 0.1) / 0.15); min('forvanad', k); blick(11, 4, k); if (id === '20c') min('jatteglad', bump(r.s + 0.8, r.s + 1.6, t, 0.15)); if (!gaffel) for (const i of [0, 1]) p.armar[i] += 40 * k; break; }
    case 'undrar': min('nyfiken', 1); p.luta += 5; if (id === '17') p.luta += 6 * Math.sin(tl * 7) * bump(r.s + 0.3, r.s + 1.6, t, 0.2); break;
    case 'gaffel': case 'lyft': break;
  }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p, gaffel];
}
// ---- traktorn kör (Sanna 2026-12-17: "needs much improvement overall"): in från vänster på rad 06 och stannar med ett gupp, ut till höger på rad 21
// (tömmer bakom kullen), in från vänster igen på rad 22; dx = hur långt från sin plats, framåt är åt höger (figurerna vänds aldrig)
const KOR = [[S('06') + 0.1, S('06') + 3.0, -0.95, 0, 'in'], [S('21') + 0.3, S('21') + 3.3, 0, 1.5, 'ut'], [S('22') + 0.05, S('22') + 2.9, -1.9, 0, 'in']];
function traktorDx(t) { let dx = 0; for (const [a, b, f, g, typ] of KOR) { if (t < a) { if (dx === 0 && typ === 'in' && t > a - 9) dx = f; break; } const u = k01((t - a) / (b - a)); dx = lerp(f, g, typ === 'in' ? 1 - (1 - u) ** 2.2 : u ** 2); if (t < b) break; } return dx; }
const traktorFart = t => Math.abs(traktorDx(t + 0.02) - traktorDx(t - 0.02)) / 0.04;
// tuffet i takt med ljudet: tuff-tuff-1 puttrar 3,19 gånger/s (uppmätt), ett litet hopp per putt räknat från ljudets start på raden (Sanna 2026-12-17: "look at tractor song")
const TUFF = ['06', '21', '22'].map(id => S(id)), tuffFas = t => { const a = TUFF.findLast(x => t >= x) ?? 0; return (t - a) * 3.19; };
const traktorY = t => 0.004 * Math.abs(Math.sin(PI * tuffFas(t))) ** 0.6 * k01(traktorFart(t) * 3) + KOR.filter(k => k[4] === 'in').reduce((y, k) => y + 0.008 * Math.sin(PI * k01((t - k[1] + 0.05) / 0.3)), 0);   // tuff-tuff medan den kör, ett gupp när den stannar
const FORDON0 = ST.FORDON.map(k => k.m.position.x), LASS0 = ST.LASS.map(k => k.m.position.x);
const sate = t => [ST.tXp(545) + traktorDx(t), FIG.y + ST.tY(790) - SIDA + 0.022 + traktorY(t), ST.TZ + 0.003];   // upp i sätet: fötterna stack ut under huven
const BREDVID = t => [ST.tXp(545) + traktorDx(t) - 0.14, 0.17];   // på marken framför släpets främre del, där hon kliver ner och upp
// ---- leopardens väg: hon går mellan radernas platser i stället för att stå på nästa plats efter klippet, och kliver ner ur och upp i traktorn
const VAG = [];   // [start, slut, från, till, typ] (typ: 'ga' | 'ner' | 'upp'; från/till [x, z] eller 'sate')
{ let fore = null; for (const r of RAD) { const l = r.st.leo; if (!l) continue;
    if (l === 'tr') { if (Array.isArray(fore)) { const v = BREDVID(r.s + 0.6); VAG.push([r.s + 0.05, r.s + 0.6, [fore[1], fore[2]], v, 'ga'], [r.s + 0.6, r.s + 1.2, v, 'sate', 'upp']); } fore = l; continue; }
    const ner = r.id === '22' ? r.s + 3.0 : r.s + 0.3;
    if (fore === 'tr' || r.id === '22') { const v = BREDVID(ner + 0.6); VAG.push([ner, ner + 0.6, 'sate', v, 'ner']); const d = Math.hypot(l[1] - v[0], l[2] - v[1]); VAG.push([ner + 0.65, ner + 0.65 + Math.min(1.6, 0.4 + 2.2 * d), v, [l[1], l[2]], 'ga']); }
    else if (fore && Math.hypot(l[1] - fore[1], l[2] - fore[2]) > 0.02) { const d = Math.hypot(l[1] - fore[1], l[2] - fore[2]); VAG.push([r.s + 0.05, r.s + 0.05 + Math.min(1.4, 0.35 + 2.2 * d), [fore[1], fore[2]], [l[1], l[2]], 'ga']); }
    fore = l; } }
const iSatet = (t, r) => r.st.leo === 'tr' || r.id === '21' || (r.id === '22' && t < S('22') + 3.0);
function leoPlats(t, r) {   // [x, y, z, skala, gång { k, dir, fas } | null]
  for (const [a, b, f, g, typ] of VAG) { if (t < a || t > b) continue; const u = k01((t - a) / (b - a));
    if (typ === 'ga') { const e = 0.6 * u + 0.4 * mjuk(u), d = Math.hypot(g[0] - f[0], g[1] - f[1]); return [lerp(f[0], g[0], e), FIG.y, lerp(f[1], g[1], e), 1, { k: bump(a, b, t, 0.18), dir: Math.sign(g[0] - f[0]) || 1, fas: 2 * Math.max(1, Math.round(d / 0.22)) * e / 2.4 }]; }
    const S0 = sate(t), [p0, p1] = typ === 'ner' ? [[S0[0], S0[1], S0[2]], [g[0], FIG.y, g[1]]] : [[f[0], FIG.y, f[1]], S0], e = mjuk(u);   // ett litet skutt
    return [lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e) + 0.07 * Math.sin(PI * u), lerp(p0[2], p1[2], e), typ === 'ner' ? lerp(0.78, 1, e) : lerp(1, 0.78, e), null]; }
  if (iSatet(t, r)) { const p = sate(t); return [p[0], p[1], p[2], 0.78, null]; }
  const l = r.st.leo; return Array.isArray(l) ? [l[1], FIG.y, l[2], 1, null] : null;
}
let GANG = null;
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];   // slutet framför boken (077, 080)
function utPos(t) { const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45); return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(PI * u), UTZ]; }

// ---- en bildruta ----
FALL.ner([...BOKKORT, ...SAKER, FIG]);
for (const k of [ST.HAST, ST.ASNA, ST.HASTD, ST.ASNAD, ...ST.LUCKOR]) k.ner = U.STALLOPPEN.ner;   // dörrkorten fälls med stallet, inte genom det (Bokkollen)
const STANK = (x, y, t, i) => { const w = Math.sin(t * 3 + i * 1.7) * 4; return `<path d="M${(x + (i - 1) * 16).toFixed(1)} ${y.toFixed(1)} q${(6 + w).toFixed(1)} -9 0 -18 q${(-6 - w).toFixed(1)} -9 0 -18" fill="none" stroke="#B9B4A8" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`; };
// ---- djurens rörelser (Sanna 2026-12-17: "why is horse and donkey pulsing floating? looks odd. opt for more natural movement"): kroppen och fötterna
// står still på marken och bara huvudet rör sig kring halsen (stallet.js ritaDjur). Lugnt: små vridningar, ett nick då och då, inga studsar
const blink = (t, i) => ((t + 1.3 * i) % (3.1 + 0.7 * i)) < 0.15 || ((t + 1.3 * i + 0.4) % (7.3 + i)) < 0.13;   // ibland två blink i rad
const vag = (t, per, fas) => Math.sin(t * 2 * PI / per + fas);
const puls = (t, per, fas, upp, ner) => { const u = ((t + fas) % per + per) % per; return u < upp ? mjuk(u / upp) : u < upp + ner ? 1 - mjuk((u - upp) / ner) : 0; };   // 0 → 1 → 0 en gång per period
// reaktioner på radernas ljud: [rad, djur (0 häst, 1 åsna), s in i raden, typ]: lyft = huvudet upp när det gnäggar/i-a, bort = vänder bort huvudet, skak = skakar lite
const REAK = [['04', 0, 0.3, 'lyft'], ['05', 1, 0.2, 'lyft'], ['08', 0, 0.85, 'bort'], ['08', 1, 1.3, 'skak'], ['17', 1, 0.4 + L_('17') + 0.2, 'skak'],
  ['20b', 0, 2.65, 'lyft'], ['29', 0, 0.2, 'lyft'], ['29', 1, 0.8, 'lyft'], ['34', 0, 1.3, 'lyft'], ['34', 1, 0.3 + L_('34') + 0.1, 'lyft']];
const DOPP = [100, 52];   // hur långt mulen doppas ner i höet (bildens px)
function djurPose(t, i, r, ater) {
  const nick = puls(t, 5.3 + 1.1 * i, 1.7 * i, 0.5, 0.9);
  const p = { hr: 0.018 * vag(t, 4.6 + 0.9 * i, 2.1 * i) + 0.008 * vag(t, 2.9, 1 + i), hx: 0, hy: 9 * nick, hs: 1 - 0.012 * nick,
    or: (i ? -1 : 1) * 0.15 * puls(t, 3.9 + 1.3 * i, 0.6 + i, 0.1, 0.35), sv: 0.05 * vag(t, 2.6 + 0.4 * i, i) + 0.07 * puls(t, 6.1, 2 + i, 0.3, 0.7) };
  for (const [id, j, o, typ] of REAK) { if (j !== i) continue; const a = S(id) + o, u = t - a; if (u < 0 || u > 2.2) continue;
    if (typ === 'lyft') { const k = bump(a, a + 1.0, t, 0.3); p.hy -= 12 * k; p.hr += 0.03 * k * Math.sin(u * 2 * PI * 1.4); p.or += (i ? -1 : 1) * 0.12 * k; }
    if (typ === 'bort') { const k = bump(a, a + 1.6, t, 0.4); p.hr += -0.07 * k; p.hx -= 10 * k; }
    if (typ === 'skak') { const k = bump(a, a + 0.9, t, 0.2); p.hr += 0.045 * k * Math.sin(u * 2 * PI * 2.6); } }
  if (r.id === '15' || r.id === '16' || r.id === '16x') { const k = bump(S('15') + 1.3, S('16x') + 2.4, t, 0.3); p.hy += 4 * k * Math.max(0, Math.sin(t * 2 * PI * 1.5 + i)); }   // åsnan tuggar på lasset
  if (ater > 0) {   // doppar mulen i höet, lyfter den lite och tuggar, doppar igen
    const upp = puls(t, 2.7 + 0.5 * i, 0.9 * i, 0.35, 0.7), tugg = Math.max(0, Math.sin(t * 2 * PI * 1.6 + 2 * i));
    p.hy = lerp(p.hy, DOPP[i] * (1 - 0.4 * upp) + 3 * tugg * (1 - upp), ater); p.hr = lerp(p.hr, (i ? -1 : 1) * 0.015 + 0.01 * Math.sin(t * 2 * PI * 0.8 + i), ater); p.hs = lerp(p.hs, 0.985, ater); }
  return p;
}
// vid tråget: mulen ner under rader med s.ater, mjukt in och ut när läget byts
function aterK(t) { const i = RAD.indexOf(rad(t)), r = RAD[i], f = RAD[i - 1], nu = !!r.st.ater, fore = !!f?.st.ater;
  return nu === fore ? +nu : nu ? mjuk((t - r.s - 0.15) / 0.7) : 1 - mjuk((t - r.s) / 0.6); }
// åsnan lutar sig ut mot gaffeln på rad 15 och drar in huvudet igen på rad 17, efter "Det är gammalt hö"
const strackK = t => t < S('15') || t > S('18') ? 0 : t < S('17') ? mjuk((t - S('15') - 0.2) / 0.9) : 1 - mjuk((t - S('17') - 2.3) / 0.8);
// ---- hästen är 082:s rigg (hasten.js; Sanna 2026-12-17: "look at tractor song and motion of horse"): i dörren på raderna 04–20 ritad in i dörrhålets
// duk, ute i hagen ett eget kort. På rad 20b skrittar den ut ur sin dörr i bild (vänd åt höger, bytt vid klippet) och stannar med bakdelen vid bajset
// (plopp 2,35 s in), kliver undan åt höger på 20c så att leoparden kommer åt bajset, och galopperar på rad 21 i helbild bort till tråget (vänd åt
// vänster från klippet till 21). Ut ur dörren: kortet står strax framför den öppna luckan och klipps längs dörrkarmens vänstra kant sedd från kameran
// (HKLIPP), så att hästen kommer fram ur dörren och inte genom väggen
const HAST = await hastRigg(scen, 0.4), HZ_ = -0.18, UT0 = S('20b');
const HP = { dorr: [-0.97, -0.2], bajs: [-0.08, HZ_], vanta: [0.32, HZ_], trag: [-0.44, HZ_] };   // dorr: bakom karmen, framför luckan (dess framkant z −0,211); trag: mulen över trågets vänstra del
const HVAG = [[UT0 + 0.1, UT0 + 2.4, HP.dorr, HP.bajs, 'ut'], [S('20c') + 0.6, S('20c') + 3.0, HP.bajs, HP.vanta, 'ga'], [S('21') + 0.4, S('21') + 3.0, HP.vanta, HP.trag, 'galopp']];
const jamn = u => u - Math.sin(2 * PI * u) / (2 * PI);   // mjuk start och stopp, farten 1 − cos
const platå = u => { const a = 0.22, b = 0.3, v = 1 / (1 - a / 2 - b / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (a / 2 + u - a) : 1 - v * (1 - u) ** 2 / (2 * b); };   // jämn skritt med mjuk start och stopp
function hastPos(t) {   // [x, z, flip, galopp]
  const flip = t < S('21') ? -1 : 1; let p = HP.dorr;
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
const HDOPP = 115;   // mulen ner i höet (riggens px)
function hastHuvud(t, r, b, gar, tr) {   // djurPose för huvudet, som riggens hg (grader) och ned (px); svansen och munnen
  const ater = t >= UT0 ? aterK(t) : 0, p = djurPose(t, 0, r, 0), up = puls(t, 2.7, 0, 0.35, 0.7), tugg = Math.max(0, Math.sin(t * 2 * PI * 1.6));
  let hg = p.hr / GR, ned = p.hy;
  hg = lerp(hg, 3 * Math.sin(2 * tr.v - 0.9), gar); ned = lerp(ned, 7 * Math.cos(2 * tr.v - 0.7), gar);
  if (ater > 0) { hg = lerp(hg, 1.5 * Math.sin(t * 2 * PI * 0.8), ater); ned = lerp(ned, HDOPP * (1 - 0.35 * up) + 4 * tugg * (1 - up), ater); }
  const svans = (1 - gar) * (6 * Math.sin(t * 2 * PI / 2.6) + 12 * puls(t, 5.3, 1.2, 0.3, 0.7)) + gar * (-16 + 9 * Math.sin(tr.v - 0.6));
  return { trav: tr, hg, ned, svans, mu: ater * 0.5 * tugg * (1 - up), bl: b ? 0.08 : 1 };
}
function hastIDorr(t, r, b) { HAST.rita(hastHuvud(t, r, b, 0, HAST.travet(0, 0, 0, false))); HAST.iDorr(ST.DUK.hast, ST.KD, 420, 120); ST.DTEX.hast.needsUpdate = true; }
function hastenUte(t, r, e) {
  const syns_ = t >= UT0 && e > 0.001; HAST.mesh.visible = syns_; HAST.SK.visible = syns_ && e > 0.9; if (!syns_) return;
  const [x, z, flip, G] = hastPos(t), fart = hastFart(t), gar = mjuk(k01(fart / 0.06)), tr = HAST.travet(hastFas(t), fart, gar, G && fart > 0.15);
  HAST.mesh.position.set(x, SIDA + 0.001 + (5 + 8 * (1 - e)) * HAST.HPX, z);   // nedfälld ligger den 13 px upp, över det fällda tråget
  hastKlipp(t); HAST.mesh.scale.x = flip; HAST.mesh.rotation.x = PI / 2 * (1 - e); HAST.SK.position.set(x, SIDA + 0.0026, z + 0.01);   // hovens tunna vita kant står på marken, inte under (Bokkollen)
  HAST.rita(hastHuvud(t, r, +blink(t, 0), gar, tr)); }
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
    syns(dk, iDorr); if (iDorr) { const k = i ? strackK(t) : 0, P = k ? ST.DORRP.asna.map((v, j) => lerp(v, ST.DORRP.strack[j], mjuk(k))) : undefined; ST.ritaDorr(n, b, djurPose(t, i, r, 0), P); }
    if (ute.m.visible) ST.ritaUte(n, b, djurPose(t, i, r, aterK(t))); }
  const hog = 1 - 0.25 * tagna(t); syns(ST.HOG, hog > 0.01); ST.HOG.m.scale.set(0.6 + 0.4 * hog, 0.5 + 0.5 * hog, 1);
  syns(ST.TRAGET.tom, s.trag !== 'full'); syns(ST.TRAGET.full, s.trag === 'full');
  // traktorn, släpet och lassen i släpet
  const dx = traktorDx(t), ty = traktorY(t), korUt = r.id === '21' && t < S('21') + 3.4;
  const tyS = traktorY(t - 0.07);   // släpet tuffar en bråkdel efter traktorn
  ST.FORDON.forEach((k, i) => { syns(k, s.traktor || korUt); k.m.position.x = FORDON0[i] + dx; k.m.position.y += k === ST.SLAP ? tyS : ty; if (k.flik) k.flik.position.x = k.m.position.x; });
  const tippT = S('21') + RR['21'].malin[0][1] + TIPP, nl = landat(t); ST.LASS.forEach((k, i) => { syns(k, (s.traktor || korUt) && nl === i + 1 && t < tippT); k.m.position.x = LASS0[i] + dx; k.m.position.y += tyS;   // tömt bakom kullen på rad 21, släpet kommer tillbaka tomt
    const land = LYFTEN.find(l => l.n === i + 1).a + LANDA, q = Math.exp(-6 * (t - land)) * Math.sin(PI * k01((t - land) / 0.5)); k.m.scale.set(1 + 0.08 * q, 1 - 0.18 * q, 1); });
  syns(ST.TIPPHO, s.tipp && t > tippT - 0.1 && t < tippT + 1.4); ST.TIPPHO.m.position.y = SIDA + 0.3 + 0.25 * Math.sin(PI * k01((t - tippT + 0.1) / 1.4));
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
  FLYG.visible = FLYGB.visible = false;
  // bajset på marken, i luften och i släpet
  const lb = LYFTEN.at(-1), bt = t - lb.a;
  const PLOPP = S('20b') + RR['20b'].ljud.find(l => l[0].startsWith('plopp'))[1];   // bajset kommer när hästen stannar
  syns(ST.BAJS, s.bajs && (r.id !== '20b' || t >= PLOPP) || (r.id === '20d' && bt < 0.55) || (bt >= LANDA && (s.traktor || korUt) && t < tippT));
  { const q = r.id === '20b' ? Math.exp(-7 * (t - PLOPP)) * Math.sin(PI * k01((t - PLOPP) / 0.3)) : 0; ST.BAJS.m.scale.set(1 + 0.12 * q, 1 - 0.2 * q, 1); }
  ST.BAJS.m.position.copy(bt >= LANDA ? BAJSSLAP.clone().add(v3(dx, tyS, 0)) : BAJSHEM);
  if (leo.visible) {
    let [f, p, gaffel] = utanfor ? [B('glad'), POSE(), false] : leoparden(t, r);
    if (utanfor && t >= STANG + UT_T.vink) { const d = UT_T.vinkD, tl2 = t - STANG - UT_T.vink; f = L.blanda(f, 'jatteglad', bump(0, d, tl2, 0.3)); [f, p] = vinkar(f, p, tl2, d); }
    GG.style.display = gaffel ? '' : 'none';
    const rita = tt => { ritaLeo(f, p); if (gaffel) gaffelOchTassar(spar('gx', tt), spar('gy', tt), spar('vinkel', tt), 1 - vilaK(tt)); };
    const l = gaffel && aktuellt(t), tl = l ? t - l.a : -9, paPinnar = () => gaffelV(317, 1480).add(v3(0, 0.015, 0)).setZ(leo.position.z + 0.012);
    let p0 = null; if (l && l.n && tl >= SLAPP && tl < LANDA) { rita(l.a + SLAPP - 1e-3); p0 = paPinnar(); }
    rita(t);
    if (l) { const ater = !l.n && t > S('16x') + 2.2, paGaffel = tl > 0.55 && (l.n ? tl < SLAPP : !ater), flyger = l.n && tl >= SLAPP && tl < LANDA, M_ = l.bajs ? FLYGB : FLYG;
      const lassRot = deg => (deg + 180) * 0.22 * GR;
      if (paGaffel) { M_.visible = true; M_.position.copy(paPinnar()); M_.rotation.z = lassRot(spar('vinkel', t)); M_.scale.setScalar(lerp(0.45, 1, mjuk((tl - 0.55) / 0.45)) * (l.n ? 1 : 1 - 0.75 * k01((t - S('16x') - 0.3) / 1.9) - 0.04 * Math.max(0, Math.sin((t - S('16x')) * 2 * PI * 1.5)))); }   // åsnan äter: lasset krymper tugga för tugga
      if (flyger) { M_.visible = true; const v0 = spar('vinkel', l.a + SLAPP - 1e-3), lv = l.bajs ? null : ST.LASS[l.n - 1], p1 = lv ? v3(lv.m.position.x, lv.m.position.y + lv.h * 0.45, lv.z) : BAJSSLAP.clone();
        const w = k01((tl - SLAPP) / (LANDA - SLAPP)), e = w * (2 - w) * 0.35 + w * 0.65;
        M_.position.lerpVectors(p0, p1, e); M_.position.y += 0.1 * Math.sin(PI * e); M_.position.z = lerp(p0.z, p1.z, mjuk(w)); M_.rotation.z = lerp(lassRot(v0), 0, mjuk(w)) - 0.25 * Math.sin(PI * w);
        if (lv) M_.scale.setScalar(lerp(1, lv.h / LASSH * 0.95, mjuk(w))); } }
    await FIG.textur(t);
  }
  scen.updateMatrixWorld(true);
  let ov = KR.rita(t);
  // stanklinjerna över bajset
  if (ST.BAJS.m.visible || FLYGB.visible) { const b = (FLYGB.visible ? FLYGB : ST.BAJS.m).position, [x, y] = skarm(v3(b.x, b.y + (FLYGB.visible ? 0.035 : 0.08), b.z)); for (const i of [0, 1, 2]) ov += STANK(x, y, t, i); }
  // siffrorna på lassen (rad 19)
  TAL.forEach((o, i) => { const k = ST.LASS[2].m.position, [x, y] = skarm(v3(k.x - 0.08 + 0.08 * i, SIDA + 0.27, k.z)); ov += klistermarke(t, { x, y, d: 104, t0: M('19') + o, t1: slut('19') - 0.1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); });
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(2); scen.updateMatrixWorld(true);
const KAM = kamera(cam, ST.VY, { fovGlid: true, lyft: () => 0, blur: n => /nara|bajs|^hast|^asna|ho$/.test(n) ? 0.006 : /halv|lyft|slap|ater|hobal|ritar/.test(n) ? 0.005 : 0.003 }), { vy, glid } = KAM;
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
