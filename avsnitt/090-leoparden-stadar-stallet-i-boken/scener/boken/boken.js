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
const SAKER = [ST.HAST, ST.ASNA, ST.HASTUTE, ST.ASNAUTE, ST.HOG, ST.TRAGET.tom, ST.TRAGET.full, ST.BAJS, ST.HOBAL, ...ST.FORDON, ...ST.LASS, ST.TIPPHO, GAFFELKORT];
const BOKKORT = [...U.BAK, ...ST.HAGEN, ...ST.STALLET];
FALL.upp([...BOKKORT, ST.HOG, ST.TRAGET.tom]);
for (const k of SAKER) { k.upp ??= OPPNA + 1.4; k.hog ??= 0.004; }
for (const k of [ST.HAST, ST.ASNA]) k.upp = U.STALLOPPEN.upp;   // dörrkorten sitter på stallet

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
function gaffelOchTassar(gx, gy, deg) {
  const th = deg * GR, d = [Math.cos(th), -Math.sin(th)], a = Math.atan2(d[1], d[0]) * 180 / PI - 90, k = (GFY - GUPP) * GSK;
  GIMG.setAttribute('transform', `translate(${gx} ${gy}) rotate(${a}) scale(${GSK}) translate(${-GFX} ${-GFY})`);
  for (const [n, T] of [['l', [gx, gy]], ['r', [gx - k * d[0], gy - k * d[1]]]]) {
    const g = A.geo(n), H = L.HAND[n], v = (Math.atan2(T[1] - g.py, T[0] - g.px) - Math.atan2(H[1] - g.py, H[0] - g.px)) * 180 / PI;
    const c = Math.cos(v * GR), s_ = Math.sin(v * GR), hx = g.px + c * (H[0] - g.px) - s_ * (H[1] - g.py), hy = g.py + s_ * (H[0] - g.px) + c * (H[1] - g.py);
    INRE.querySelectorAll(':scope > .arm-' + n).forEach(e => e.setAttribute('transform', `translate(${T[0] - hx} ${T[1] - hy}) rotate(${v} ${g.px} ${g.py})`)); }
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
const aktuellt = t => LYFTEN.findLast(l => t >= l.a - 0.3);
function spar(n, t) {   // nyckelvärdet i det lyft som pågår; rad 15 stannar uppe (åsnan äter), före och mellan lyften står gaffeln nere
  const l = aktuellt(t), ks = NYCKLAR[n]; if (!l) return ks[0][1];
  let tl = t - l.a; if (!l.n) tl = t < S('17') ? Math.min(tl, 1.65) : lerp(1.65, 3.6, k01((t - S('17')) / 0.8));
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
  const id = r.id, tl = t - r.s, n = r.st.leo === 'tr' ? 'hej' : r.st.leo[0];
  let f = B('glad'), p = POSE(); [f, p] = L.vila(f, p, t);
  p = { ...p, armar: (p.armar || [0, 0]).map(v => v - 22), fram: p.fram || [0, 0], oron: p.oron || [0, 0], luta: (p.luta || 0) + 1.2 * Math.sin(t * 2 * PI / 2.6) };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const min = (m, k) => { f = L.blanda(f, m, /jatteglad|sover/.test(m) ? mjuk(k * 2 - 0.5) : k); };
  const gaffel = harGaffel(t, id);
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
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];   // slutet framför boken (077, 080)
function utPos(t) { const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45); return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(PI * u), UTZ]; }

// ---- en bildruta ----
FALL.ner([...BOKKORT, ...SAKER, FIG]);
for (const k of [ST.HAST, ST.ASNA]) k.ner = U.STALLOPPEN.ner;   // dörrkorten fälls med stallet, inte genom det (Bokkollen)
const STANK = (x, y, t, i) => { const w = Math.sin(t * 3 + i * 1.7) * 4; return `<path d="M${(x + (i - 1) * 16).toFixed(1)} ${y.toFixed(1)} q${(6 + w).toFixed(1)} -9 0 -18 q${(-6 - w).toFixed(1)} -9 0 -18" fill="none" stroke="#B9B4A8" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>`; };
async function bildruta(t) {
  FALL.parm(t);
  const r = rad(t), s = r.st, u = !!s.parm && !!s.kort || (t > OPPNA && t < STANG + 3);
  for (const k of [...BOKKORT, ...SAKER]) { const e = FALL.e(k, t); vik(k, e); if (k.flik) k.flik.visible = e > 0.6; }
  for (const k of BOKKORT) k.m.visible = true;
  // djuren, höet, trågen, bajset
  syns(ST.HAST, true); syns(ST.ASNA, true); ST.djuren(s);
  // djuren står aldrig stilla: lugn andning och en liten nick, tuggar när de äter ur tråget (rad 28–)
  [ST.HAST, ST.ASNA, ST.HASTUTE, ST.ASNAUTE].forEach((k, i) => { const a = t * 2 * PI / (2.6 + 0.4 * i) + 1.9 * i, tugg = s.ater && i > 1 ? 0.018 * Math.sin(t * 2 * PI * 1.6 + i) : 0;
    if (i < 2) { k.m.scale.y = 1 + 0.012 * Math.sin(a); k.m.rotation.z += 0.012 * Math.sin(a * 0.5 + i); } });   // ute vid tråget står korten som i animatiken: all rörelse där (höjd, bredd, sidled) gav kort genom kort i Bokkollen, putsas i 6b
  const hog = 1 - 0.25 * tagna(t); syns(ST.HOG, hog > 0.01); ST.HOG.m.scale.set(0.6 + 0.4 * hog, 0.5 + 0.5 * hog, 1);
  syns(ST.TRAGET.tom, s.trag !== 'full'); syns(ST.TRAGET.full, s.trag === 'full');
  // traktorn, släpet och lassen i släpet
  for (const k of ST.FORDON) syns(k, s.traktor);
  const nl = landat(t); ST.LASS.forEach((k, i) => { syns(k, s.traktor && nl === i + 1 && t < S('21'));   // tömt bakom kullen på rad 21, släpet kommer tillbaka tomt
    const land = LYFTEN.find(l => l.n === i + 1).a + LANDA, q = Math.exp(-6 * (t - land)) * Math.sin(PI * k01((t - land) / 0.5)); k.m.scale.set(1 + 0.08 * q, 1 - 0.18 * q, 1); });
  const tippT = S('21') + RR['21'].malin[0][1] + TIPP; syns(ST.TIPPHO, s.tipp && t > tippT - 0.1 && t < tippT + 1.4); ST.TIPPHO.m.position.y = SIDA + 0.3 + 0.25 * Math.sin(PI * k01((t - tippT + 0.1) / 1.4));
  // kritans teckningar
  syns(GAFFELKORT, t >= GAFFEL_KLAR - 0.2 && t < GREPP); syns(ST.HOBAL, t >= BAL_KLAR - 0.2 && t < STANG + 3);
  // leoparden
  const utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  leo.scale.setScalar(1);
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else if (s.leo === 'tr') { vik(FIG, 1); leo.visible = !!s.traktor; leo.scale.setScalar(0.78); leo.position.set(ST.tXp(545), FIG.y + ST.tY(790) - SIDA, ST.TZ + 0.003); }
  else if (s.leo) { vik(FIG, 1); const [, x, z] = s.leo; leo.position.set(x, FIG.y, z); leo.visible = true; }
  else leo.visible = false;
  FLYG.visible = FLYGB.visible = false;
  // bajset på marken, i luften och i släpet
  const lb = LYFTEN.at(-1), bt = t - lb.a;
  syns(ST.BAJS, s.bajs || (r.id === '20d' && bt < 0.55) || (bt >= LANDA && s.traktor && t < S('21')));
  ST.BAJS.m.position.copy(bt >= LANDA ? BAJSSLAP : BAJSHEM);
  if (leo.visible) {
    let [f, p, gaffel] = utanfor ? [B('glad'), POSE(), false] : leoparden(t, r);
    if (utanfor && t >= STANG + UT_T.vink) { const d = UT_T.vinkD, tl2 = t - STANG - UT_T.vink; f = L.blanda(f, 'jatteglad', bump(0, d, tl2, 0.3)); [f, p] = vinkar(f, p, tl2, d); }
    GG.style.display = gaffel ? '' : 'none';
    const rita = tt => { ritaLeo(f, p); if (gaffel) gaffelOchTassar(spar('gx', tt), spar('gy', tt), spar('vinkel', tt)); };
    const l = gaffel && aktuellt(t), tl = l ? t - l.a : -9, paPinnar = () => gaffelV(317, 1480).add(v3(0, 0.015, 0)).setZ(leo.position.z + 0.012);
    let p0 = null; if (l && l.n && tl >= SLAPP && tl < LANDA) { rita(l.a + SLAPP - 1e-3); p0 = paPinnar(); }
    rita(t);
    if (l) { const ater = !l.n && t > S('16x') + 1.6, paGaffel = tl > 0.55 && (l.n ? tl < SLAPP : !ater), flyger = l.n && tl >= SLAPP && tl < LANDA, M_ = l.bajs ? FLYGB : FLYG;
      const lassRot = deg => (deg + 180) * 0.22 * GR;
      if (paGaffel) { M_.visible = true; M_.position.copy(paPinnar()); M_.rotation.z = lassRot(spar('vinkel', t)); M_.scale.setScalar(lerp(0.45, 1, mjuk((tl - 0.55) / 0.45))); }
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
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: TONADE });
