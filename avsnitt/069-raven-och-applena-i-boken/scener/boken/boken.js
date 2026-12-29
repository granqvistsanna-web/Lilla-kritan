// 069 Räven och äpplena i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/uppslaget.js
// (samma som storyboarden), raderna i ../../storyboard/rader.mjs. Scenens t = 0 är rad 01.
//   node avsnitt/069-…/scener/render.mjs avsnitt/069-…/scener/boken --snabb        (eller tider för stillbilder: 3 12 40)
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, renaOgon, kritan, ljuset, djupskarpa, kamera,
  starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, FOT, TOPP, E, SKK, AH, IGH, TASS, GREPP, FRAMME, HOG2, IG, TRADX, KRATTA, KARRA, vidTrad, karraTrad, byggUppslaget } from '../../storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, S, MAL, LN, DURATION, rad, GLES, MATTA, ROSTMAPP } = RD, Y = SIDA, R = Object.fromEntries(RAD.map(r => [r.id, r]));
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const L = await v2rigg('raven-rut'), G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: rav, BL, nick } = FIG;
ljuset(scen, { himmel: ['#FFF8EC', '#D8B892', 2.2], sol: ['#FFE8CC', 2.2] });
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;
const mix = (a, b, u) => a.map((x, i) => lerp(x, b[i], u)), bage = (a, b, h, u) => { const p = mix(a, b, u); p[1] += h * 4 * u * (1 - u); return p; };
const KL = (t, ...K) => { let x = K[0][1]; K.forEach(([a, v], i) => { if (i && t >= K[i - 1][0]) x = lerp(K[i - 1][1], v, mjuk((t - K[i - 1][0]) / (a - K[i - 1][0]))); }); return x; };   // [[tid, värde], …]
const slut = id => S(id) + R[id].d, fig = id => R[id].st.fig.p, AR = AH * 0.48;   // AR: äpplets halva höjd

// ---- boken och korten ----
const OPPNA = S('02'), STANG = S('48'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...U.BAK, ...U.SKOG, ...Object.values(U.trad), U.H1.b, U.H1.f]); FALL.ner([...ORDNING, U.H2.b, U.H2.f, FIG]); FIG.upp = 0;

// ---- kritan: skottkärran (rad 08–09) och krattan (rad 30) ----
{ const a = S('08'), b = S('10'), q = MAL('09', 9) - 0.15, RQ = '/assets/rekvisita/';
  KR.teckning('karra', RQ + 'skottkarra/cut/skottkarra.png', await kontur(RQ + 'skottkarra/cut/skottkarra-kontur.json'), U.YTA.karra.r, U.YTA.karra.m, { in: [a + 0.1, a + 0.5], rit: [a + 0.6, q], vanta: [q + 0.1, b - 0.05], ut: [b + 0.05, b + 0.8] }, [b, b + 0.5], [120, -260]);
  const c = S('30'), d = S('31'), e = MAL('30', 30) + 0.4;
  KR.teckning('kratta', RQ + 'kratta/cut/kratta.png', await kontur(RQ + 'kratta/cut/kratta-kontur.json'), U.YTA.kratta.r, U.YTA.kratta.m, { in: [c + 0.1, c + 0.5], rit: [c + 0.6, e + 0.9], vanta: [e + 1.0, d - 0.05], ut: [d + 0.05, d + 0.8] }, [d, d + 0.5], [-230, -180]); }

// ---- rävens gångar [start, slut, från, till]; mellan raderna är det klipp ----
const VT = n => vidTrad(n), GKARRA = [karraTrad('rott')[0] + GREPP, 0], RULLA = [S('20a') + 0.7, S('20') + R['20'].d - 0.5];
const KG = { 33: [0.1, -0.16], 35: [-0.02, -0.26], 37: [-0.14, -0.42] };   // rävens x, start och slut, i varje krattning (två tag)
const TAG = id => [0, 1].map(i => [S(id) + 0.25 + 0.95 * i, S(id) + 0.95 + 0.95 * i]);
const GA = [[S('04') + 0.05, S('04') + 1.9, [1.62, 0.32], fig('04')], [S('12') + 0.1, S('12') + 1.2, [1.5, 0.12], VT('gront')], [S('14a') + 0.3, S('14a') + 2.3, VT('gront'), VT('gult')], [S('15a') + 0.3, S('15a') + 2.3, VT('gult'), VT('rott')], [S('32') + 0.9, S('32') + 2.0, fig('31'), fig('32')]];
for (const id of Object.keys(KG)) TAG(id).forEach(([a, b], i) => { const [f, g] = KG[id], x = k => lerp(f, g, k / 2); GA.push([a, b, [x(i), 0.46], [x(i + 1), 0.46]]); });
const RULLT = [RULLA[0], RULLA[1], GKARRA, FRAMME]; GA.push(RULLT); const KNUFF = [GA[2], GA[3], RULLT]; GA.sort((p, q) => p[0] - q[0]);
const gaM = u => (u = k01(u), 0.15 * u + 0.85 * mjuk(u));
function plats(t) {
  const r = rad(t), w = GA.find(([a, b]) => t >= a && t <= b); if (w) { const m = gaM((t - w[0]) / (w[1] - w[0])); return mix(w[2], w[3], m); }
  const f = GA.filter(x => x[0] >= r.s && x[0] > t)[0], b = GA.filter(x => x[1] <= t && x[1] > r.s).at(-1);   // före gången i raden: startplatsen, efter: slutplatsen
  if (b) return b[3]; if (f && f[0] < r.s + r.d) return f[2]; if (r.id === '20') return FRAMME; return r.st.fig?.p ?? [0, 0];
}
function gang(f, p, t, w) {
  const [a, b, fr, ti] = w, d = b - a, tl = t - a, kant = Math.min(tl, d - tl), dx = ti[0] - fr[0], rs = Math.abs(dx) > 0.02 ? Math.sign(dx) : 0, n = 2 * Math.max(1, Math.round(Math.min(Math.hypot(dx, ti[1] - fr[1]) / 0.14, d * 1.2)));
  const [, gp] = L.steg(n * gaM(tl / d) / 2.4, mjuk((kant + 0.05) / 0.2), 0.8 * rs * mjuk((kant + 0.1) / 0.3));
  const g = L.blandaPose(p, gp, mjuk((kant + 0.1) / 0.2));
  if (KNUFF.includes(w)) Object.assign(g, { rikt: -0.8, bada: 1, armar: [0, 0], fram: [0, 0], luta: 0 });   // tassarna kvar på skaften hela vägen
  return [f, g];
}

// ---- tiderna ----
const SKAKA = { gront: S('13a') + 0.15, gult: S('14a') + 2.75, rott: S('15a') + 2.75 }, LANDAR = { gront: MAL('13', 13) + 0.1, gult: MAL('14', 14) + 0.1, rott: MAL('15', 15) + 0.1 };
const LAND4 = S('16') + 1.9, AV = [S('17') + 0.5, S('17') + 1.15], RULLAR = [AV[1], S('18') + 0.9];
const VIND = [S('28') + 0.2, S('28') + 3.2], LOVN = [0, 1, 2].map(i => MAL('40', 40) + RM.ORD.lovn[i]), TUGG = [S('26') + 1.3, S('26') + 2.0], TA = S('42') + 0.5, ATER = [S('42') + 1.6, S('42') + 2.2];
const LADD = [[0, 1], [1, 2], [2, 3]];

// ---- äpplena ----
const VAR = (m, o = v3(0, 0, 0)) => { m.updateWorldMatrix(true, false); return m.localToWorld(o.clone()).toArray(); };
const iKarra = (k, i) => [k[0] + (222 + i * 150) * SKK, Y + 415 * SKK + 0.01, k[1] - 0.004 - 0.001 * i];
const HUVUD = [VT('rott')[0] - 0.005, Y + 0.3 + AH * 0.2, VT('rott')[1] + 0.012], GOLV = [0.09, Y + AR, 0.3], VID_HOG = [-0.86, Y + AR, 0.44];
function applen(t) {
  for (const m of Object.values(U.LOST)) m.visible = false;
  const vis = (m, p, r = 0, k = 1) => { m.visible = true; m.position.set(...p); m.rotation.z = r; m.scale.setScalar(k); };
  ['gront', 'gult', 'rott'].forEach((n, i) => { const k = U.trad[n], L1 = LANDAR[n], F0 = L1 - 0.8, s = t - SKAKA[n];
    k.m.rotation.z = 0.026 * Math.sin(s * 8.5) * bump(SKAKA[n], SKAKA[n] + 1.3, t, 0.25) + 0.006 * Math.sin(t * 1.1 + i) + (n === 'rott' ? 0.012 * Math.sin((t - S('16')) * 7) * bump(S('16') + 0.1, S('16') + 1.1, t, 0.3) : 0);
    k.applen.forEach((a, j) => a.rotation.z = 0.06 * Math.sin(t * 1.6 + j * 2) + (j === 5 ? 0.3 * Math.sin(t * 19) * bump(F0 - 0.45, F0, t, 0.1) : 0) + (j === 4 && n === 'rott' ? 0.3 * Math.sin(t * 17) * bump(S('16') + 0.25, S('16') + 0.95, t, 0.12) : 0)
      + (j === 1 && n === 'gult' ? 0.35 * Math.sin(t * 6) * (bump(S('03') + 0.2, S('03') + 2.2, t) + bump(S('43') + 0.2, S('43') + 2.4, t)) : 0));
    k.applen[5].visible = t < F0; k.applen[4].visible = !(n === 'rott' && t >= S('16') + 0.95);
    if (t >= F0 && t < L1) { const u = (t - F0) / 0.8, a = VAR(k.applen[5]), b = iKarra(karraTrad(n), i), q = mix(a, b, mjuk(u * 2)); q[1] = lerp(a[1], b[1], u * u); q[2] = Math.max(q[2], b[2]); vis(U.LOST[n], q, 0.5 * u); }
    U.LAST[i].visible = t >= L1; U.LAST[i].scale.setScalar(1 + 0.16 * bump(L1, L1 + 0.3, t, 0.1)); });
  const A = U.LOST.rott, T = U.LOST.tugg;
  if (t >= S('16') + 0.95 && t < AV[0]) { const u = k01((t - S('16') - 0.95) / (LAND4 - S('16') - 0.95)), a = VAR(U.trad.rott.applen[4]), q = mix(a, HUVUD, mjuk(u * 1.5)); q[1] = lerp(a[1], HUVUD[1], u * u); q[2] = Math.max(q[2], HUVUD[2]);
    if (u >= 1) q[1] += -0.012 * bump(LAND4, LAND4 + 0.3, t, 0.1) + 0.003 * Math.sin(t * 2.4); vis(A, q, 0.12 * Math.sin(t * 2) * k01(t - LAND4)); }
  else if (t >= AV[0] && t < TUGG[0]) {
    let q, r = 0; if (t < AV[1]) { const u = (t - AV[0]) / (AV[1] - AV[0]); q = [lerp(HUVUD[0], GOLV[0], mjuk(u * 1.4)), lerp(HUVUD[1], GOLV[1], k01((u - 0.3) / 0.7) ** 2) + 0.04 * Math.sin(Math.PI * k01(u / 0.6)), lerp(HUVUD[2], GOLV[2], mjuk(u))]; r = 0.6 * u; }
    else { const u = k01((t - RULLAR[0]) / (RULLAR[1] - RULLAR[0])), e = 1 - (1 - u) ** 1.7; q = mix(GOLV, VID_HOG, e); q[1] += 0.03 * Math.abs(Math.sin(Math.min(1, (t - AV[1]) / 0.5) * 2 * Math.PI)) * k01(1 - (t - AV[1]) / 0.5); r = 0.6 + (2 * Math.PI * Math.round((GOLV[0] - VID_HOG[0]) / AR / 2 / Math.PI) - 0.5) * e; }
    vis(A, q, r); }
  else if (t >= TUGG[0]) { const u = mjuk((t - VIND[0] - 0.8) / 1.6), B = R['28'].st.lost.tugg; vis(T, mix(VID_HOG, [B[0], Y + AR, B[2]], u), -u * (B[0] - VID_HOG[0]) / AR * 0 + 0.03 * bump(TUGG[0], TUGG[1] + 0.5, t) * Math.sin(t * 12)); }
  // räven äter det gröna (rad 42)
  if (t >= TA) { U.LAST[0].visible = false; if (t < S('42b')) { const k = R['21'].st.karra.p, a = iKarra(k, 0), m = [fig('42')[0] - 0.022, Y + 0.185, a[2] > 0 ? 0.17 : 0.1], u = mjuk((t - TA) / 0.8), q = t < TA + 0.8 ? bage(a, m, 0.02, u) : m; q[2] = lerp(a[2], 0.175, mjuk(u * 1.2)); if (t < TA + 0.25) q[1] += 0; vis(U.LOST.gront, q, 0.05 * Math.sin(t * 14) * (bump(ATER[0], ATER[0] + 0.5, t, 0.1) + bump(ATER[1], ATER[1] + 0.5, t, 0.1)), Math.max(0.01, 1 - mjuk((t - S('42') - 6.0) / 0.4))); } }
}

// ---- skottkärran och krattan ----
const HJULV = x => -(x - karraTrad('gront')[0]) / (142 * SKK);   // hjulet rullar utan att hoppa tillbaka
function karran(t) {   // { p, lyft, v }
  if (t < S('10')) return null; if (t < S('12')) return { p: KARRA };
  for (const [a, b, n] of [['12', '14a', 'gront'], ['14a', '15a', 'gult'], ['15a', '20a', 'rott']]) if (t < S(b)) { const w = GA.find(x => x[0] > S(a) && x[1] < S(b) && n !== 'gront'); if (w && t < w[1] + 0.4) { const u = gaM((t - w[0]) / (w[1] - w[0])), fr = karraTrad({ gult: 'gront', rott: 'gult' }[n]), q = mix(fr, karraTrad(n), u); return { p: q, lyft: 0.044 * (mjuk((t - S(a)) / 0.3) - mjuk((t - w[1]) / 0.4)), v: HJULV(q[0]) }; } return { p: karraTrad(n), gung: LANDAR[n], v: HJULV(karraTrad(n)[0]) }; }
  if (t >= RULLA[1]) return { p: R['21'].st.karra.p, lyft: 0.044 * (1 - mjuk((t - RULLA[1]) / 0.4)), v: HJULV(R['21'].st.karra.p[0]) };
  const g = plats(t), x0 = karraTrad('rott'), u = k01((t - RULLA[0]) / (RULLA[1] - RULLA[0])), dx = g[0] - GKARRA[0];
  return { p: [x0[0] + dx, lerp(x0[1], R['21'].st.karra.p[1], gaM(u))], lyft: 0.044 * (mjuk((t - S('20a') - 0.25) / 0.4) - mjuk((t - RULLA[1]) / 0.4)), v: HJULV(x0[0] + dx) };
}
const KRL = R['38'].st.kratta;
function krattan(t) {   // [x, z, lutning bakåt, höjd]
  if (t < S('31') + 0.45) return null; if (t < S('33')) return [...KRATTA, 0, 0];
  if (t < S('38')) { const g = plats(t), r = rad(t); if (!KG[r.id]) { const n = ['34', '36'].includes(r.id) ? KG[+r.id - 1][1] : g[0]; return [n - TASS - 0.004, 0.452, 0, 0, 1]; } return [g[0] - TASS - 0.004, 0.452, 0, 0]; }
  return [...KRL, 0];
}

// ---- löven: vinden lyfter dem ur högen, krattan skjuter dem, högen växer ----
const SVEP = [['33', '34'], ['35', '36'], ['37', '38']];
const LV = U.MARKLOV.map((m, i) => ({ x: m.position.x, z: m.position.z, r: m.rotation.z, y: m.position.y, a: Math.abs(Math.sin(i * 91.7) * 43758.5) % 1, b: Math.abs(Math.sin(i * 37.3) * 2758.5) % 1 }));
const pinne = t => plats(t)[0] - TASS - 0.02;
function loven(t) {
  const H = KL(t, [S('28') + 0.6, 1], [S('28') + 2.8, 0]), sn = t > S('23') && t < S('26') ? 1 : 0;
  U.H1.satt(t < S('28') + 2.8 ? Math.max(0.001, H) : 0); const and = sn * 0.035 * Math.sin((t - S('23')) * 2.3); for (const k of [U.H1.b, U.H1.f]) k.m.scale.y *= 1 + and;
  LV.forEach((l, i) => { const t0 = VIND[0] + 0.3 + 1.3 * i / 24, u = k01((t - t0) / 1.5), y = U.YRA[i], m = U.MARKLOV[i]; y.visible = t >= t0 && u < 1 && t < S('29');
    if (y.visible) { const e = mjuk(u), a = [-1.28 + 0.2 * l.a, Y + 0.05 + 0.1 * l.b, 0.4], b = [l.x, l.y + 0.02, l.z]; y.position.set(lerp(a[0], b[0], e), lerp(a[1], b[1], e) + (0.2 + 0.16 * l.b) * 4 * u * (1 - u), Math.max(0.4, lerp(a[2], b[2], e))); y.rotation.z = l.r + 5 * (1 - u) * (l.a - 0.5); y.scale.set(1, 1 - 0.75 * mjuk((u - 0.7) / 0.3), 1); }
    let x = l.x, z = l.z, v = t >= S('29') || (t >= t0 && u >= 1);
    for (const [k, e] of SVEP) if (v && t >= S(k)) { const slutX = KG[k][1] - TASS - 0.02; if (l.x > slutX) { if (t >= S(e)) v = false; else { const P = pinne(t), q = P - 0.03 - 0.05 * l.a; if (P < l.x + 0.02) { x = Math.min(l.x, q); z = lerp(l.z, 0.45 + 0.1 * (l.b - 0.5), mjuk((l.x - P) / 0.1)); } } break; } }
    m.visible = v; m.position.x = x; m.position.z = z; m.rotation.z = l.r + (l.x - x) * 6 * (l.a - 0.5); });
  // löven som samlas framför pinnarna
  const r = rad(t); U.DRAG.forEach((m, k) => { const on = KG[r.id]; m.visible = false; if (!on) return; const P = pinne(t), u = k01((on[0] - TASS - P) / 0.24), n = u * 9 - k; m.visible = n > 0; m.scale.setScalar(Math.max(0.01, mjuk(n)));
    m.position.set(P - 0.035 - 0.032 * (k % 3), Y + 0.024 + 0.024 * Math.floor(k / 3), 0.47 + 0.004 * k); });
  const st = t < S('34') ? 0 : t < S('36') ? 0.4 : t < S('38') ? 0.68 : 1.1, ny = { 34: 0, 36: 0.4, 38: 0.68 }, rs = [S('34'), S('36'), S('38')].filter(x => x <= t).at(-1);
  U.H2.satt(st * (rs ? lerp(0.75, 1, Math.min(1.06, reser((t - rs) / 0.5))) : 1)); const an = t > S('40') ? 0.022 * Math.sin((t - S('40')) * 1.9) : 0; for (const k of [U.H2.b, U.H2.f]) k.m.scale.y *= 1 + an;
}
const TASSP = () => [plats(S('40') + 1)[0] - TASS - 0.012, Y + 0.145, 0.46];
function tacket(t) { U.TACKE.forEach((m, k) => { const P = LOVN[k], a = [TASSP()[0] + 0.02 * k + 0.02, Y + 0.036, 0.5], h = TASSP(), b = [HOG2[0] - 0.06 + 0.065 * k, Y + [0.14, 0.165, 0.135][k], HOG2[1] + 0.085], r = [0.5, -0.1, -0.6][k];
  m.visible = t >= S('40') && t < STANG + 0.6; let p = a, v = r + 1; const u1 = mjuk((t - P + 1.15) / 0.35), u2 = k01((t - P + 0.75) / 0.85);
  if (u2 > 0) { p = bage(h, b, 0.09, mjuk(u2)); v = r + 1 - mjuk(u2) + 0.35 * Math.sin(u2 * 9) * (1 - u2); } else if (u1 > 0) { p = mix(a, h, u1); } m.position.set(...p); m.rotation.z = v; }); }

// ---- igelkotten: minerna i IGMIN (uppslaget.js); sx/sy klämmer ihop och sträcker från fötterna ----
function igel(t) {   // { x, z, o, r, dy, sx, sy }
  if (t < S('24') + 1.9 || t >= STANG + 0.9) return null; const H1 = [-1.2, 0.3], zz = H1[1] + 0.035, T = (id, s = 0) => t - S(id) - s; let x, z, o = 'oppen', r = 0, dy = 0, sy = 1 + 0.014 * Math.sin(t * 2.6), sx = 1 / sy;
  const ga = (a, b) => { const k = bump(a, b, t, 0.2); r += 0.055 * k * Math.sin(t * 13); dy += 0.009 * k * Math.abs(Math.sin(t * 13)); };
  const hopp = (a, h = 0.03) => { const u = (t - a) / 0.42, k = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; dy += h * k; const q = 0.12 * (bump(a - 0.16, a, t, 0.08) + bump(a + 0.42, a + 0.62, t, 0.08)) - 0.07 * k; sy *= 1 - q; sx *= 1 + 0.6 * q; };
  const sniff = (a, b) => { const k = bump(a, b, t, 0.15); r += 0.022 * k * Math.sin(t * 24); };
  const under = (a, b) => t >= a && t < b, blink = () => { if (o === 'oppen' && t % 2.7 < 0.14) o = 'blund'; };
  if (t < S('26')) { x = KL(t, [S('24') + 1.9, H1[0] - 0.01], [S('24') + 2.6, H1[0] + 0.075], [S('25') + 0.1, H1[0] + 0.075], [S('25') + 1.0, H1[0] + 0.12], [S('25') + 1.1, H1[0] + 0.12], [S('25') + 1.8, H1[0] + 0.145]); z = zz; sniff(S('24') + 2.7, S('24') + 4.2);
    const n = slut('25') - 1.15; o = t < S('25') + 0.3 || under(S('25') + 1.2, S('25') + 1.36) || under(S('25') + 1.5, S('25') + 1.66) ? 'blund' : t < S('25') + 1.2 ? 'oppen' : t < S('25') + 2.2 ? 'forvanad' : t < n ? 'oppen' : 'glad'; hopp(n + 0.1); hopp(n + 0.6, 0.02); r += 0.03 * bump(S('25') + 1.7, S('25') + 2.6, t, 0.3); }
  else if (t < S('28')) { x = KL(t, [S('26'), H1[0] + 0.145], [S('26') + 1.0, IG[0] + 0.005]); z = KL(t, [S('26'), zz + 0.02], [S('26') + 0.8, IG[1] + 0.06]); ga(S('26'), S('26') + 1.0); sniff(S('26') + 0.8, TUGG[0] - 0.1);
    if (t > TUGG[0] - 0.4) o = 'ner'; for (const b of TUGG) { const k = bump(b - 0.25, b + 0.3, t, 0.2); r -= 0.11 * k; x += 0.028 * k; }
    if (t > TUGG[0] - 0.1) { const k = bump(TUGG[0] + 0.2, TUGG[1] + 2.4, t, 0.3); o = t < TUGG[1] + 2.4 ? (t % 0.42 < 0.21 ? 'tugg1' : 'tugg2') : 'glad'; sy *= 1 + 0.02 * k * Math.sin(t * 15); }
    hopp(slut('26') - 1.5, 0.028); hopp(slut('26') - 0.98, 0.02); r += 0.05 * bump(slut('26') - 1.9, slut('26'), t, 0.3) * Math.sin(t * 9);
    if (t >= S('27')) { const u = T('27'), g = bump(S('27') + 0.2, S('27') + 1.9, t, 0.4), n = bump(S('27') + 4.2, S('27') + 5.6, t, 0.3); r += 0.13 * g - 0.05 * mjuk((u - 2.2) / 0.8) + 0.02 * Math.sin(u * 1.9) * mjuk((u - 2) / 1); sy *= 1 + 0.07 * g; sx *= 1 - 0.04 * g;
      o = u < 0.35 ? 'oppen' : u < 0.6 ? 'halvgasp' : u < 1.75 ? 'gasp' : u < 2.0 ? 'halvgasp' : u % 1.7 < 0.75 ? 'blund' : 'smal'; r -= 0.06 * n * Math.abs(Math.sin(u * 2.2)); } }
  else if (t < S('39')) { [x, z] = IG; if (t < S('28') + 0.5) z = lerp(IG[1] + 0.06, IG[1], mjuk(T('28') / 0.5));
    if (t < S('29')) { const v = bump(VIND[0], VIND[1], t, 0.4); hopp(S('28') + 0.45, 0.035); r += -0.05 * v + 0.016 * v * Math.sin(t * 22); o = T('28') < 0.4 ? 'smal' : t < VIND[1] - 0.6 ? 'forvanad' : t < VIND[1] + 0.5 ? 'bak' : t < VIND[1] + 1.4 ? 'ner' : 'ledsen'; x -= 0.012 * v; }
    else if (t < S('30')) { const u = T('29'); o = u < 1.2 ? 'bak' : u < 2.2 ? 'ner' : u % 2.2 < 0.15 ? 'blund' : 'ledsen'; r += 0.05 * bump(S('29') + 0.1, S('29') + 1.2, t, 0.3) - 0.06 * mjuk((u - 1.4) / 0.6); const k = bump(S('29') + 3.6, S('29') + 5.2, t, 0.6); sy *= 1 - 0.05 * k; sx *= 1 + 0.03 * k; }
    else if (t < S('33')) { o = t < S('31') ? (T('30') % 2.6 > 2.3 ? 'blund' : 'ner') : t < S('32') ? 'glad' : 'oppen'; hopp(S('31') + 0.6); blink(); sniff(S('30') + 1, S('30') + 2.2); }
    else { o = 'oppen'; blink(); for (const [id, h] of [['34', 0.026], ['36', 0.032], ['38', 0.042]]) { if (under(S(id) + 0.4, slut(id))) o = 'glad'; hopp(S(id) + 0.55, h); if (id === '38') { hopp(S(id) + 1.15, 0.036); hopp(S(id) + 1.75, 0.03); } if (t < S(id) && t > S(id) - 2.6) o = t % 2.7 < 0.14 ? 'blund' : 'stor'; }
      r += 0.03 * Math.sin(t * 3.1) * bump(S('33'), S('39'), t, 0.5); } }
  else { const a = S('39') + 0.2, b = S('39') + 2.7; x = KL(t, [a, IG[0]], [b, HOG2[0] + 0.12]); z = KL(t, [a, IG[1]], [a + 0.4, HOG2[1] + 0.035]); if (t < b) ga(a, b); o = t < a + 0.9 ? 'nojd' : t < b ? 'smal' : 'blund'; if (t >= b) { sy *= 1 + 0.03 * Math.sin((t - b) * 1.9); sniff(b + 0.2, b + 1.0);
      for (const P of LOVN) { const k = bump(P, P + 0.7, t, 0.15); r += 0.03 * k * Math.sin((t - P) * 16); if (under(P, P + 0.8)) o = 'nojd'; } const n = bump(S('41') + 1.0, S('41') + 2.6, t, 0.3); r += 0.03 * n; } }
  return { x, z, o, r, dy, sx, sy };
}

// ---- räven per rad: ansikte och pose ur raden, plus det som rör sig ----
const REAKTION = { '05': 'jatteglad', '07': 'forvanad', '10': 'jatteglad', '13': 'jatteglad', '14': 'jatteglad', '15': 'jatteglad', '17': 'skrattar', '18': 'jatteglad', '20a': 'jatteglad', '22': 'jatteglad', '28': 'forvanad', '29': 'ledsen', '31': 'jatteglad', '32': 'glad', '40': 'glad', '46': 'glad' };
const skutt = (t, t0, n = 2, h = 40) => { const u = t - t0; return u < 0 || u > 0.55 * n ? 0 : -h * Math.abs(Math.sin(Math.PI * u / 0.55)); };
// rävens vink: armen hålls mellan 58° och 86° (över 100° göms den bakom kroppen)
function vink(f, p, tl, d) { if (tl < 0 || tl > d) return [f, p]; const u = mjuk(Math.min(tl / 0.4, (d - tl) / 0.4)), v = Math.sin(2 * Math.PI * 1.4 * tl); return [f, { ...p, armar: [u * (72 + 14 * v), p.armar[1]], fram: [0, 0], luta: (p.luta || 0) + u * (1.5 + 1.2 * v) }]; }
function rawPose(t) {
  const r = rad(t), tl = t - r.s, id = r.id, st = r.st.fig ?? { e: 'glad', po: {} }, B = n => L.blanda('neutral', n, 1), PUSH = { rikt: -0.8, bada: 1 };
  let f = B(st.e), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, ...st.po, armar: [0, 0], fram: [0, 0] };
  const hall = k => { p.rikt = -0.8 * k; p.bada = k; };
  const blick = (x, y) => { f = { ...f, titt: [x, y] }; };
  switch (id) {
    case '04': f = B('glad'); [f, p] = vink(f, p, t - MAL('04', 4) - 0.35, 2.2); break;
    case '05': { const s = MAL('05', 5) + LN(5) + 0.2; p.upp = 0.6 * bump(0.2, 1.5, tl, 0.4); blick(-8 * bump(0.2, 1.5, tl), -9 * bump(0.2, 1.5, tl)); [f, p] = nick(f, p, t - s); if (t > s) f = L.blanda(f, 'jatteglad', mjuk((t - s) / 0.3)); break; }
    case '07': { const v = bump(0.1, 0.95, tl), h = bump(1.0, 1.8, tl); p.rikt = -0.6 * v + 0.6 * h; blick(-12 * v + 12 * h, 6); break; }
    case '08': case '09': blick(-12, 7); p.luta = id === '09' ? -3 * mjuk((tl - 3.2) / 0.5) : 0; break;
    case '10': blick(-10, 7); [f, p] = nick(f, p, t - MAL('10', 10) - LN(10) + 0.1); p.lyft = skutt(t, S('10') + 0.7); break;
    case '11': [f, p] = nick(f, p, t - MAL('11', 11) - 0.2); break;
    case '12': hall(mjuk((tl - 1.15) / 0.3)); p.upp = 0.4 * bump(1.3, 3.2, tl); break;
    case '13a': case '13': case '14a': case '14': case '15a': case '15': { const n = { 13: 'gront', 14: 'gult', 15: 'rott' }[id.slice(0, 2)], s = SKAKA[n]; hall(1); p.luta = -3.2 * Math.max(0, Math.sin((t - s) * 8.5)) * bump(s, s + 1.3, t, 0.2); if (t < LANDAR[n]) blick(-8, -8 + 14 * k01((t - LANDAR[n] + 0.8) / 0.8)); else blick(-8, 8); if (id === '15' && tl > 1.5) { hall(1 - mjuk((tl - 1.5) / 0.4)); p.strack = 0.02 * mjuk((tl - 1.5) / 0.4); blick(0, 0); } break; }
    case '16': { const u = mjuk((t - LAND4) / 0.1); hall(0); f = t < LAND4 - 0.4 ? B('glad') : L.blanda('glad', 'forvanad', u); p.strack = -0.04 * bump(LAND4, LAND4 + 0.35, t, 0.12); blick(0, -8 * u); break; }
    case '17': { const e = k01((t - AV[0]) / 1.5); f = L.blanda('forvanad', 'skrattar', mjuk((t - S('17') - 1.5) / 0.3)); p.rikt = -0.5 * mjuk(e); blick(-12 * e, 6 * e); p.lyft = -8 * bump(2.2, 4.4, tl) * Math.abs(Math.sin(t * 8)); break; }
    case '18': { const s = MAL('18', 18) + LN(18) + 0.2; p.rikt = -0.7 * (1 - mjuk((tl - 0.9) / 0.4)); blick(-12 * (1 - mjuk((tl - 0.9) / 0.4)), 4); [f, p] = nick(f, p, t - s); break; }
    case '19': hall(mjuk((tl - 1.1) / 0.35)); blick(-8, 6); break;
    case '20a': hall(1); p = L.blandaPose(p, 'huka', 0.6 * bump(0.05, 0.7, tl, 0.25)); p.rikt = -0.8; p.bada = 1; break;
    case '20': hall(1); break;
    case '21': hall(1 - mjuk((tl - 0.1) / 0.4)); blick(12 * Math.sin(tl * 1.5), 2); p.rikt = -0.8 * (1 - mjuk(tl / 0.4)) + 0.4 * Math.sin(tl * 1.5) * mjuk(tl / 0.6); break;
    case '22': blick(-12, 6); p.rikt = -0.4; p.lyft = skutt(t, S('22') + 2.6); break;
    case '28': blick(-10, -4); f = L.blanda('glad', 'forvanad', mjuk((tl - 0.5) / 0.4)); break;
    case '29': { const o = mjuk((tl - 3.2) / 0.5); blick(-12 * (1 - o), 5 * (1 - o)); p.rikt = -0.4 * (1 - o); break; }
    case '30': blick(-11, 7); p.luta = 3 * mjuk((tl - 4) / 0.5); break;
    case '31': blick(-9, 6); p.lyft = skutt(t, S('31') + 0.7); break;
    case '32': [f, p] = nick(f, p, t - S('32') - 0.1); hall(mjuk((tl - 1.9) / 0.35)); break;
    case '33': case '35': case '37': hall(1); blick(-9, 10); break;
    case '38': p.lyft = skutt(t, S('38') + 0.5, 2, 46); break;
    case '40': { hall(1); p.armar = [0, 0]; let b = 0; LOVN.forEach(P => { b = Math.max(b, bump(P - 1.3, P - 0.9, t, 0.15)); }); p = L.blandaPose(p, 'huka', 0.45 * b); p.rikt = -0.8; p.bada = 1; blick(-10, 5); break; }
    case '42': { const n = mjuk((t - ATER[0]) / 0.25) * (1 - mjuk((t - ATER[1] - 0.7) / 0.3)); f = L.blanda(B('nyfiken'), 'mums', n); p.armar = [10 * bump(TA - 0.1, TA + 0.9, t), 10 * bump(TA - 0.1, TA + 0.9, t)]; p.strack = 0.012 * Math.sin(t * 11) * n; if (tl > 3) { f = L.blanda('neutral', 'glad', 0.6); blick(-12, 2); p.rikt = -0.35 * mjuk((tl - 3) / 0.5) * (1 - mjuk((tl - 5.2) / 0.4)); f = L.blanda(f, 'mums', bump(S('42') + 5.5, S('42') + 7.3, t, 0.3)); } break; }
    case '42b': { const a = mjuk(tl / 0.4); f = L.blanda(B('glad'), 'jatteglad', 0.6 * bump(S('42b') + 2.4, S('42b') + 4.2, t, 0.3)); const s = Math.sin(tl * 1.7) * mjuk((2.6 - tl) / 0.6); blick(10 * s, 2); p.rikt = 0.45 * s * a; [f, p] = nick(f, p, t - MAL('42b', 48) - 1.9); break; }
    case '46': [f, p] = vink(B('glad'), p, t - MAL('46', 46) - 0.1, r.d - 0.8); break;
    case '47': case '48': [f, p] = vink(B('jatteglad'), p, t - MAL('47', 47) - 0.1, 2.8); break;
  }
  const w = GA.find(([a, b]) => t > a - 0.1 && t < b + 0.1); if (w) { const knuffar = p.bada > 0.5; [f, p] = gang(f, p, t, w); if (knuffar) { p.rikt = -0.8; p.bada = 1; } }
  if (REAKTION[id]) { const k = bump(r.d - GLES - 0.15, r.d + 0.1, tl, 0.3); f = { ...L.blanda(f, REAKTION[id], 0.9 * k), titt: f.titt }; p.luta = (p.luta || 0) + (p.bada > 0.5 ? 0 : (RAD.indexOf(r) % 2 ? 2 : -2) * k); }
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);
  return [f, p];
}
// öronen: lika på båda sidor och högst ±5°, annars syns den skurna roten när de fälls ut (Sanna 2026-11-30)
function raven(t) { const [f, p] = rav0(t), o = Math.max(-5, Math.min(5, 0.5 * (f.oron[0] + f.oron[1] + (p.oron?.[0] || 0) + (p.oron?.[1] || 0)))); const v = 7 * Math.max(-1, Math.min(1, p.rikt || 0)); return [{ ...f, oron: [o + v, o - v] }, { ...p, oron: [0, 0] }]; }   // v: tar bort riggens lutning i riktningsposen
function rav0(t) {
  const r = rad(t), u = mjuk((t - r.s) / 0.3), [f1, p1] = rawPose(t); if (u >= 1 || r.s <= 0) return [renaOgon(BL, f1, t), p1];
  const [f0, p0] = rawPose(r.s - 0.001); return [renaOgon(BL, L.blanda(f0, f1, u), t), p1.bada !== p0.bada ? p1 : L.blandaPose(p0, p1, u)];
}

// ---- siffrorna ----
function siffror(t) { let h = ''; const en = (q, t0, t1, n, dh, tilt) => { if (t < t0 - 0.4 || t > t1 + 0.4) return; const [x, y] = skarm(q), [, y2] = skarm(q.clone().add(v3(0, dh, 0))); h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(n), tilt }); };
  [['13', 'gront'], ['14', 'gult'], ['15', 'rott']].forEach(([id, n], i) => en(v3(karraTrad(n)[0] + 0.02, Y + 0.28, 0.12), LANDAR[n], slut(id) - 0.5, i + 1, 0.1, [-5, 4, -3][i]));
  LOVN.forEach((P, i) => en(v3(HOG2[0] - 0.13 + 0.13 * i, Y + [0.3, 0.33, 0.3][i], HOG2[1] + 0.09), P, slut('40') - 0.5, i + 1, 0.085, [-5, 4, -3][i])); return h; }
function zz(t) { let h = ''; for (const [a, b, q] of [[S('23') + 0.1, S('24') + 3.6, v3(-1.1, Y + 0.15, 0.36)], [S('41') + 0.4, slut('41'), v3(HOG2[0] + 0.12, Y + 0.15, 0.44)], [S('45') + 0.4, slut('45'), v3(HOG2[0] + 0.12, Y + 0.15, 0.44)]]) { if (t < a || t > b) continue; const [x, y] = skarm(q), kant = k01((t - a) / 0.4) * k01((b - t) / 0.3);
  for (let k = 0; k < 3; k++) { const u = ((t - a) / 3 + k / 3) % 1; h += `<text x="${(x + 150 * u + 22 * Math.sin(u * 7)).toFixed(1)}" y="${(y - 300 * u).toFixed(1)}" text-anchor="middle" transform="rotate(${(10 * Math.sin(u * 8 + k)).toFixed(1)} ${(x + 150 * u).toFixed(1)} ${(y - 300 * u).toFixed(1)})" font-family="Fredoka, Arial Rounded MT Bold" font-weight="700" font-size="${(80 + 130 * u).toFixed(1)}" fill="#fff" stroke="#4a3226" stroke-width="14" paint-order="stroke" stroke-linejoin="round" opacity="${(kant * Math.min(1, 1.6 * Math.sin(Math.PI * u))).toFixed(2)}">z</text>`; } } return h; }

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t); const slutK = 1 - mjuk((t - STANG - SLUTET.ner[0]) / 0.3);
  loven(t); for (const k of ORDNING) stall(k, FALL.e(k, t)); for (const k of [U.H2.b, U.H2.f]) { vik(k, FALL.e(k, t, 1)); if (k.flik) k.flik.visible = t >= S('34') && t < STANG + 0.4; }
  if (t >= S('28') + 2.8) { U.H1.b.flik.visible = false; }
  for (const k of U.MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.25 + k.i * 2); U.SOLEN.rotation.z = 0.03 * Math.sin(t * 0.9);
  U.SKOG.slice(0, 2).forEach((k, i) => k.m.rotation.z = 0.01 * Math.sin(t * 1.2 + i) + 0.04 * bump(...VIND, t, 0.5) * Math.sin(t * 5 + i));
  const r = rad(t), g = plats(t), vis = t >= S('04') - 0.02 && !!(r.st.fig || t >= STANG) && t < STANG + 1.1;
  rav.visible = vis; rav.position.set(g[0], FIG.y, g[1]); vik(FIG, FALL.e(FIG, t, 1)); if (vis) { const [f, p] = raven(t); L.rita(G, f, p); await FIG.textur(t); }
  const k = karran(t), dold = r.id === '43'; U.karra.visible = !!k && t >= S('10') + 0.45 && slutK > 0.02 && !dold;
  if (k) { U.karra.position.set(k.p[0], Y, k.p[1]); U.karra.scale.set(1, Math.max(0.01, slutK), 1); U.vrid.rotation.z = (k.lyft || 0) + (k.gung ? -0.015 * bump(k.gung, k.gung + 0.3, t, 0.1) : 0); U.hjul.rotation.z = (k.v || 0) - U.vrid.rotation.z; }
  const q = krattan(t); U.kratta.visible = !!q && slutK > 0.02 && !dold; if (q) { U.kratta.position.set(q[0], Y + (q[3] || 0), q[1]); U.kratta.rotation.x = -q[2]; U.kratta.scale.set(1, Math.max(0.01, slutK), 1); }
  const i = igel(t); U.ig.visible = !!i && slutK > 0.02; if (i) { U.ig.material.map = U.IGT[i.o]; U.ig.position.set(i.x, Y + IGH / 2 * slutK * i.sy + i.dy, i.z); U.ig.rotation.z = i.r; U.ig.scale.set(i.sx, Math.max(0.01, slutK * i.sy), 1); }
  const vv = bump(VIND[0] - 0.1, VIND[1], t, 0.5); U.VIND.visible = vv > 0.01; U.VIND.material.opacity = 0.85 * vv; U.VIND.position.x = -0.8 + 0.16 * (t - VIND[0]);
  scen.updateMatrixWorld(true); applen(t); tacket(t); if (slutK < 1) for (const m of [...Object.values(U.LOST), ...U.TACKE]) m.scale.setScalar(Math.max(0.01, slutK));
  if (dold || t > STANG + 0.7) for (const m of U.LAST) m.visible = false;
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t) + zz(t);
  for (const [t0, P, rr] of [[S('03') + 0.6, [TRADX.gult + 0.02, Y + 0.55, 0], 90], [S('06') + 0.8, [TRADX.gront, Y + 0.5, 0], 90], [S('06') + 1.7, [TRADX.gult, Y + 0.5, 0], 90], [S('06') + 2.6, [TRADX.rott, Y + 0.5, 0], 90], [S('22') + 0.2, VID_HOG, 80],
    [S('34') + 0.3, [HOG2[0], Y + 0.08, 0.44], 90], [S('36') + 0.3, [HOG2[0], Y + 0.14, 0.44], 110], [S('38') + 0.3, [HOG2[0], Y + 0.2, 0.44], 130], [S('43') + 0.6, [TRADX.gult + 0.02, Y + 0.55, 0], 90], [MAL('44', 44) + 0.4, [KRL[0] - 0.18, Y + 0.16, 0.2], 110], [MAL('44', 44) + 2.0, [KRL[0], Y + 0.24, 0.2], 90]]) ov += glimt(t, t0, v3(...P), rr);
  $('ov').innerHTML = ov; DOF.komp.render();
}

// ---- kameran ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
const KV = x => () => [v3(x, 0.6, 1.02), v3(x, 0.55, -0.1), 30];
const VY = { ...U.VY, slut: () => [v3(-0.28, 2.75, 4.65), v3(0, 0.25, -0.1), 32], kr1: KV(0.94), kr2: KV(0.22) };
// bara ?short (stående, 2026-12-29): [filmtid, x, bak, upp], se sikte i uppslag.js
const SIKTE = [[69, 0.52, 1.6, -0.06], [72.5, 0.52, 1.6, -0.06], [75, 0.45, 1.85, -0.07], [77.5, 0.45, 1.85, -0.07], [79.5, 0.57, 1.85, -0.09], [85, 0.57, 1.85, -0.09], [86.3, 0.54, 1.6, -0.02], [92, 0.54, 1.6, -0.02],
  [100.5, 0.22, 1.3, -0.04], [105.5, 0.22, 1.3, -0.04], [107, 0.2, 1.6, -0.07], [109.6, 0.13, 1.6, -0.07], [111, 0.42, 2.1, -0.09], [122.8, 0.42, 2.1, -0.09], [125.5, 0.5, 1.75, -0.09], [137, 0.5, 1.75, -0.09],
  [154, 0.5, 2.35, -0.08], [161, 0.5, 2.35, -0.08], [162.5, 0.51, 2.35, -0.08], [165, 0.51, 2.35, -0.08], [165.9, 0.43, 2.3, -0.08], [166.9, 0.33, 1.7, -0.05], [168.4, 0.33, 1.7, -0.05], [169.5, 0.69, 1.75, -0.07], [171.2, 0.69, 1.75, -0.07], [172.5, 0.42, 1.8, -0.1], [175, 0.42, 1.8, -0.1]];
const KAM = kamera(cam, VY, { fovGlid: true, sikte: SIKTE, blur: n => /nara|hjul|baljan/.test(n) ? 0.005 : /halv|karra|huvud|ny$|hog$|ater|bort/.test(n) ? 0.004 : 0.002 }), { vy, glid } = KAM;
const GLID = { '14a': [0.2, 2.2], '15a': [0.2, 2.2], '03': [0.0, 2.0], '05': [0, 1.2], '22': [0, 1.4], '30': [0, 1.2], '39': [0, 1.2], '47': [0, 1.0], '42b': [0, 2.4] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy, pl = r.st.fig?.p ?? [0, 0], g = v3(pl[0], SIDA, pl[1]), key = namn + (VY[namn]?.length ? pl : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in'; continue; }
  if (r.id === '02') continue;
  if (r.id === '06') { vy(r.s, 'kr1', g); glid(r.s + 0.5, 3.0, 'kr2', g); forra = 'kr2'; continue; }
  if (KG[r.id]) { const z = x => v3(x, SIDA, 0.46); vy(r.s, 'krattar', z(KG[r.id][0])); glid(r.s + 0.25, 1.7, 'krattar', z(KG[r.id][1])); forra = 'kr'; continue; }
  if (r.id === '48') { KAM.slutet(r.s, U.insida); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet ----
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => l[0] && !l[0].startsWith('vind-host')) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: () => 1.0, matta: MATTA, RIT: KR.RIT, extra: [{ t: S('28'), fil: 'assets/ljud/effekter/vind-host/vind-host-1.m4a', vol: 0.45, langd: 4.2, fadeIn: 0.4, fade: 1.6 },
  // igelkottens snarkning: mjuk och låg (Sanna 2026-12-13, snark-pip lät som "bää"), tre andetag före "lövhögen snarkar", två efter "Vem är det som snarkar?"
  ...[[S('23') + 0.05, 3.5], [S('24') + 2.2, 1.95]].map(([t, langd]) => ({ t, fil: 'assets/ljud/effekter/snark-katt/snark-katt-1.m4a', vol: 0.8, langd, fade: 0.1 }))] });   // vindfilen är 68 s: spelas bara raden ut
