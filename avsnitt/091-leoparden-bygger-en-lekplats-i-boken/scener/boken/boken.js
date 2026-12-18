// 091 Hunden bygger en lekplats, grind 6: hela scenen, utan bok (titeln i himlen och kritringen, som 098). Motorn i produktion/three-rum/popupbok/uppslag.js,
// uppslaget och fordonen i ../../storyboard/uppslaget.js och raderna i ../../storyboard/rader.mjs.
// Byggdjuret är hunden (Sanna 2026-12-18): v2-riggen med en gul bygghjälm i kod. Han går in i bild och står i luckan mellan sandlådan och rutschkanan.
// Fordonen är statister: kör in, gör sitt jobb på Malins ord (GRAV, "ner, ner … där", "tipp", "upp, upp … och ner") och kör till staketet.
// Gaffeltrucken bär in sandlådans ram och sätter den runt gropen, lastbilen backar med backpip och tippar sanden i ramen.
// Läget i varje rad är radens s (rader.mjs); rörelserna putsas i grind 6b. Scenens t = 0 är rad 01.
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/render.mjs avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/boken 3 12 40
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, SLUTET, fallning, figurKort, renaOgon, kritan, ljuset, BONDGARD, djupskarpa,
  kamera, starta, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';
import { byggLekplatsen, utanBok, STAKETPLATS, SL, RK, RV, HOGX, HOGZ, RACKE, PLATTFORM, STEGE, KANAN, PX, GAFFEL } from '../../storyboard/uppslaget.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';

const RM = await import('../../storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L, { UT_T, GRAV, TAL, SANDEN, HEJDA, NER: NERORD } = RM;
const M = (id, nr = id) => MAL(id, N(nr)), slut = id => S(id) + RR[id].d;
const PI = Math.PI, SC = scenen(), { scen, cam } = SC, O = await byggLekplatsen(SC), U = O, { K } = O, VARLD = await utanBok(SC, O);   // utan bok (Sanna 2026-12-18)
const DOF = djupskarpa(SC), KR = kritan(cam), { skarm } = KR;
ljuset(scen, BONDGARD);
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v && k.m.rotation.x < 0.6; };
const nyckel = (ks, t) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return lerp(v0, v1, mjuk((t - t0) / (t1 - t0))); } return ks.at(-1)[1]; };
const MWH = MW / 2;

// ---- kritans ritning (rad 05): sandlådans fyrkant och rutschkanan (speglad), kvar som kontur på gräset tills fordonen gjort sitt jobb ----
// "Fyllningen" är konturen själv (sanden och rutschkanan kommer när fordonen jobbat), så teckningen blir kvar som de ljusa korten SANDK och RUTSCHK
const spegelD = (d, W) => d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, x, y) => `${(W - +x).toFixed(1)} ${y}`);
async function ritning(fil, spegel) {
  const i = await bild(fil + '.png'), W = i.width, d = (await kontur(fil + '-kontur.json')).map(s => spegel ? spegelD(s, W) : s);
  const c = duk(W, i.height), q = c.getContext('2d'); q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 62; q.lineCap = q.lineJoin = 'round'; for (const s of d) q.stroke(new Path2D(s));
  const r = ruta(i); if (spegel) r.ox = W - r.ox - r.w;
  return { href: c.toDataURL(), d, r };
}
{ const s5 = S('05'), m5 = M('05'), sl = s5 + 0.5, r1 = m5 + 1.75, r2 = m5 + L_('05') + 0.2, f0 = S('06') - 0.25, f1 = S('06') + 0.3;
  const A = await ritning(RQ + 'sandlada/cut/sandlada'), B = await ritning(RQ + 'rutschkana-gul-v2/cut/rutschkana-gul-v2');
  KR.teckning('sandlada', A.href, A.d, A.r, O.SANDK.m, { in: [s5 + 0.05, sl], rit: [sl, r1], vanta: [r1 + 0.01, r1 + 0.02], ut: [r1 + 0.02, r1 + 0.03] }, [f0, f1], [0, 0]);
  KR.teckning('rutsch', B.href, B.d, B.r, O.RUTSCHK.m, { in: [r1 + 0.03, r1 + 0.3], rit: [r1 + 0.3, r2], vanta: [r2 + 0.1, r2 + 0.8], ut: [f1 + 0.5, f1 + 1.2] }, [f0, f1], [260, -60],
    { fran: () => KR.RIT[0].spets }); }
const RITNING_KLAR = S('06') - 0.25;

// ---- boken: korten fälls upp när pärmen slås upp och ner när den stängs ----
// utan bok: allt står uppe från första bilden och fälls aldrig ner (OPPNA före filmen, STANG efter den)
const OPPNA = -10, STANG = 1e5, FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const BOKKORT = [...O.GARD, ...VARLD.TRAD];
// siffrorna 1–4 över fordonen vid staketet (rad 36)
function siffra(n) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c); }
const NAMN = ['gravskopa', 'gaffeltruck', 'tippbil', 'kran'], F = O.FORDON;
// titeln i himlen, bokstav för bokstav (Kritans musik, 098), en färg: rutschkanans gula
const TITEL = await Promise.all([['Hunden bygger', 2.0], ['en lekplats', 1.84]].map(async ([s, y]) => { const T = await titeln(scen, s, 0.11, '#E3A92B', 3); T.G.position.set(0, y, 0); return T; }));
const ritaTitel = t => TITEL.forEach(({ G, lista }, r) => { G.visible = t < S('02') + 2.6; for (const { o, i } of lista) { const e = reser((t - 0.3 - r * 0.6 - i * 0.05) / 0.4); o.visible = e > 0.01; o.scale.setScalar(Math.max(0.01, e)); } });
const SIFFROR = [1, 2, 3, 4].map(i => O.kort(siffra(String(i)), 0.1, 0, 0, { flik: false }));
const SAKER = [O.SAND, O.RAM, O.RUTSCH, O.SANDK, O.RUTSCHK, O.LYFT, O.KLUMP, ...O.HOG, ...NAMN.map(n => F[n].k), ...SIFFROR];
FALL.upp(BOKKORT);
for (const k of SAKER) { k.upp ??= OPPNA + 1.4; k.hog ??= 0.004; }

// ---- hunden: v2-riggen (hunden-hugo, som 087) med en gul bygghjälm i kod (Sanna 2026-12-18 "maybe a dog with building hat?") ----
// Hjälmen sitter på huvudets topp (kroppen börjar vid y 205, öronens rötter 269) och ligger över öronrötterna, så att öronen kommer ut under brättet.
// Vit pappersgräns runt om som figurens kant, en mörkare kam i mitten och en ljus glans.
const L = await v2rigg('hunden-hugo'), FOT = L.FOTTER || 923, G = L.figur(512, FOT, 1, $('figurer'));
{ const kupa = 'M336 292 C336 196 414 150 512 150 C610 150 688 196 688 292 Z', bratt = 'M298 280 H726 A16 16 0 0 1 726 312 H298 A16 16 0 0 1 298 280 Z';
  G.querySelector('.kropp').insertAdjacentHTML('beforeend', `<g class="hjalm"><path d="${kupa} ${bratt}" fill="#FFFDF6" stroke="#FFFDF6" stroke-width="22" stroke-linejoin="round"/>
    <path d="${kupa}" fill="#F5C33B"/><path d="M490 156 Q512 151 534 156 L536 284 L488 284 Z" fill="#E3A42A"/><path d="${bratt}" fill="#E8A92C"/>
    <path d="M376 262 Q386 208 438 180" fill="none" stroke="#FFF0B0" stroke-width="13" stroke-linecap="round" opacity="0.75"/></g>`); }
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 140, hojd: 0.34 }), { m: leo, BL, nick } = FIG;
leo.name = 'hunden';
if (scen.children.at(-1) !== leo) scen.children.at(-1).name = 'hundens skugga';   // figurKort:s kontaktskugga (fframes hittar den på namnet)
const HJALM = 0.34;   // hjälmens topp över fötterna (världen), där jordklumpen landar
const B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0], oron: [0, 0] });
const ritaLeo = (f, p) => L.rita(G, f, p);
// vinkar: armen bakom kroppen men högt (080)
function armUpp(f, p, i, k, grad) { const armar = [...p.armar]; armar[i] = lerp(armar[i], grad - (f.armar?.[i] || 0), k); return [f, { ...p, armar, fram: p.fram.map((v, j) => j === i ? v * (1 - k) : v) }]; }
function vinkar(f, p, tl, d, i = 0, grad = 86) { if (tl < 0 || tl > d) return [f, p]; const k = mjuk(Math.min(tl / 0.5, (d - tl) / 0.5)), s = Math.sin(2 * PI * 1.3 * Math.max(0, tl - 0.25)); [f, p] = armUpp(f, p, i, k, grad + 13 * s); return [f, { ...p, luta: (p.luta || 0) + (i ? -1 : 1) * k * (2 + 2 * s) }]; }
// pekar (visar fordonen var de ska jobba): en arm rakt ut åt sidan, bakom kroppen
const pekar = (f, p, k, i) => armUpp(f, p, i, k, 92);

// ---- hundens plats: radernas [namn, x, z, y]; han går in i bild (03), går mellan platserna, klättrar upp på stegen (33, 40) och åker ner (34) ----
const TOPP = [RK[0] + PLATTFORM[0], RK[1] - 0.012, PLATTFORM[1]], SANDPLATS = [-0.42, 0.095, 0.04], FOTEN = [RK[0] + STEGE[0], 0.13];
const platsen = l => (l[3] || 0) > 0.05 ? TOPP : [l[1], l[2], l[3] || 0];   // storyboardens 'på stegen' (y 0,12) blir plattformen på v2
const VAG = [];   // [start, slut, från [x, z, y], till [x, z, y], typ]
const IN = [S('03') + 0.05, S('03') + 1.75];   // går in från höger (Sanna 2026-12-18 0:12 "have leo walk in")
{ let fore = null; for (const r of RAD) { const l = r.st.leo; if (!Array.isArray(l) || r.id === '43') continue; const till = platsen(l);
    if (r.id === '03') VAG.push([...IN, [till[0] + 0.62, till[1], 0], till, 'ga']);
    if (fore && Math.hypot(till[0] - fore[0], till[1] - fore[1]) + Math.abs(till[2] - fore[2]) > 0.02) {
      if (r.id === '33' || r.id === '40') { const a = r.s + 0.2, b = a + 1.1; VAG.push([a, b, fore, [...FOTEN, 0], 'ga'], [b, b + 1.3, [...FOTEN, 0], till, 'klattra']); }
      else if (r.id === '34') { const a = r.s + 0.1, b = M('34') + SANDEN; VAG.push([a, b, fore, till, 'aka']); }
      else { const d = Math.hypot(till[0] - fore[0], till[1] - fore[1]); VAG.push([r.s + 0.05, r.s + 0.05 + Math.min(1.4, 0.35 + 2.2 * d), fore, till, fore[2] > 0.03 ? 'hopp' : 'ga']); } }
    fore = till; } }
function leoPlats(t) {   // [x, y, z, gång { k, dir, fas } | null]
  for (const [a, b, f, g, typ] of VAG) { if (t < a || t > b) continue; const u = k01((t - a) / (b - a));
    if (typ === 'ga') { const e = 0.6 * u + 0.4 * mjuk(u), d = Math.hypot(g[0] - f[0], g[1] - f[1]);
      return [lerp(f[0], g[0], e), FIG.y + lerp(f[2], g[2], e), lerp(f[1], g[1], e), { k: bump(a, b, t, 0.18), dir: Math.sign(g[0] - f[0]) || 1, fas: 2 * Math.max(1, Math.round(d / 0.22)) * e / 2.4 }]; }
    if (typ === 'klattra') { const steg = Math.floor(u * 4), w = u * 4 - steg, y = lerp(f[2], g[2], (steg + mjuk(w)) / 4);   // fyra steg upp, ett i taget
      return [lerp(f[0], g[0], mjuk(u)), FIG.y + y, lerp(f[1], g[1], mjuk(u)), null]; }
    if (typ === 'aka') {   // åker allt fortare ner längs kanan (70 %), flyger sedan ett litet skutt från kanans slut och landar i sanden
      const KP = [[f[0], f[2]], ...KANAN.map(([x, y]) => [RK[0] + x, y - 0.01])], z = lerp(f[1], g[1], mjuk(u));
      if (u < 0.7) { const e = (u / 0.7) ** 2, i = Math.min(KP.length - 2, Math.floor(e * (KP.length - 1))), w = e * (KP.length - 1) - i;
        return [lerp(KP[i][0], KP[i + 1][0], w), FIG.y + lerp(KP[i][1], KP[i + 1][1], w), z, null]; }
      const w = (u - 0.7) / 0.3, [x0, y0] = KP.at(-1);
      return [lerp(x0, g[0], w), FIG.y + lerp(y0, g[2], w) + 0.07 * Math.sin(PI * w), z, null]; }
    if (typ === 'hopp') { const e = mjuk(u); return [lerp(f[0], g[0], e), FIG.y + lerp(f[2], g[2], e) + 0.06 * Math.sin(PI * u), lerp(f[1], g[1], e), null]; } }
  let l = null; for (const r of RAD) { if (r.s > t) break; if (Array.isArray(r.st.leo)) l = r.st.leo; }
  if (!l) return null; const q = platsen(l); return [q[0], FIG.y + q[2], q[1], null];
}
let GANG = null;
const UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];   // slutet framför boken (077, 080, 090)
function utPos(t) { const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45); return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(PI * u), UTZ]; }

// jordklumpen (rad 14): faller på hjälmen på "duns" (0,9 s), ligger kvar, skakas av efter fnisset (2,6 s)
const KLUMP_T = [S('14') + 0.55, S('14') + 0.9, S('14') + 3.0, S('14') + 3.4];
function leoparden(t, r) {
  const id = r.id, tl = t - r.s, n = Array.isArray(r.st.leo) ? r.st.leo[0] : 'glad', m0 = r.malin ? r.malin[0][1] : 0.3;
  let f = B('glad'), p = POSE(); [f, p] = L.vila(f, p, t);
  p = { ...p, armar: (p.armar || [0, 0]).map(v => v - 22), fram: p.fram || [0, 0], oron: p.oron || [0, 0], luta: (p.luta || 0) + 1.2 * Math.sin(t * 2 * PI / 2.6) };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const min = (m, k) => { f = L.blanda(f, m, /jatteglad|sover/.test(m) ? mjuk(k * 2 - 0.5) : k); };
  if (GANG && GANG.k > 0.01) { const [, ps] = L.steg(GANG.fas, 1.1 * GANG.k, GANG.dir * GANG.k); p = { ...p, ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: 0.35 * GANG.dir * GANG.k };
    p.armar = p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, GANG.k * 0.7)); }
  switch (n) {
    case 'hej':
      if (id === '11' || id === '19' || id === '29' || id === 'g4') { const k = bump(r.s + 0.2, slut(id) - 0.2, t, 0.3); [f, p] = pekar(f, p, k, 1); min('jatteglad', 0.5 * k); blick(-10, 3, k); }   // visar fordonet var det ska jobba (åt vänster)
      else [f, p] = vinkar(f, p, id === '03' ? t - IN[1] + 0.1 : tl - m0, id === '42' ? 3.0 : 2.6, 0, id === '42' ? 110 : 86);   // 03: vinkar när han stannat, före Malins hej
      if (id === '35') { const s = Math.sin(t * 2 * PI * 2.2) * bump(r.s + 0.5, slut(id) - 0.1, t, 0.2); p.armar = p.armar.map((v, i) => v + (i ? -1 : 1) * 14 * s); min('jatteglad', 0.8); }
      break;
    case 'glad': min('jatteglad', bump(r.s + 0.2, slut(id), t, 0.2)); if (id === '04' || id === '38') [f, p] = nick(f, p, t - M(id) - L_(id) - 0.1); break;
    case 'star': break;
    case 'oj': { const k = mjuk((t - KLUMP_T[1]) / 0.15), fn = bump(KLUMP_T[1] + 1.6, KLUMP_T[3], t, 0.2); min('forvanad', k * (1 - fn)); min('jatteglad', fn); blick(0, -8, k * (1 - fn));
      p.luta += 8 * Math.sin((t - KLUMP_T[2]) * 2 * PI * 3) * bump(KLUMP_T[2], KLUMP_T[3], t, 0.08); break; }   // skakar av klumpen
    case 'undrar': min('nyfiken', 1); p.luta += 5; if (id === '23') blick(9, 4); break;
    case 'vand': { const k = mjuk((tl - 0.4) / 0.4); p.rikt = -0.35 * k; blick(-12, 0, k); min('nyfiken', k); p.oron = p.oron.map(v => v + 0.4 * k); break; }   // lyssnar åt vänster
    case 'ga': { const k = mjuk((tl - 0.4) / 0.4); p.rikt = 0.35 * k; blick(12, 0, k); min('nyfiken', k); p.oron = p.oron.map(v => v + 0.4 * k); break; }    // lyssnar åt höger
  }
  if (/^(09|g2|17|25)$/.test(id)) { min('nyfiken', 0.6); blick(/^(09|g2)$/.test(id) ? -12 : 12, -2); }   // gisspausen: han tittar mot delen vid kanten
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- fordonen ----
// kör: mjuk start, lugn fart, stannar mjukt med en liten gungning; dx från/till
const kor = (t, a, b) => 1 - (1 - k01((t - a) / (b - a))) ** 2.2;
const backa = (t, a, b) => mjuk(k01((t - a) / (b - a)));
const gung = (t, b) => 0.006 * Math.sin(PI * k01((t - b) / 0.35)) * (t > b ? 1 : 0);
// grävtagen: g = [ner, upp full, töm] i scenens tid (Sanna 2026-12-18 1:04 "the animations need work"): armen lyfts först (ansats), skopan sjunker ner i
// fyrkanten, kurar ihop sig och fylls med jord, lyfts full, tippar jorden på högen bakom gropen (smulorna faller) och går tillbaka. Grävskopan gungar till när skopan tar i
const TAGEN = [['13', M('13'), GRAV], ['13b', M('13b', '13'), GRAV], ['14', S('14') - 0.05, [0.0, 0.3, 0.55]]].map(([id, a, g]) => ({ id, g: g.map(x => a + x) }));
function gravPose(t) {
  for (const { g: [g0, g1, g2] } of TAGEN) { if (t < g0 - 0.6 || t > g2 + 1.1) continue;
    const smul = k01((t - g2 + 0.05) / 0.7);
    return { arm: nyckel([[g0 - 0.6, 0], [g0 - 0.25, 7], [g0 + 0.12, -14], [g1 - 0.2, -14], [g1 + 0.35, 12], [g2, 12], [g2 + 1.1, 0]], t),
      skopa: nyckel([[g0 - 0.6, 0], [g0 - 0.25, -10], [g0 + 0.12, -8], [g1 - 0.2, 26], [g2, 26], [g2 + 0.3, -32], [g2 + 1.1, 0]], t),
      jord: t < g2 ? mjuk((t - g0 - 0.12) / (g1 - g0 - 0.3)) : 1 - mjuk((t - g2) / 0.3), smulor: smul > 0 && smul < 1 ? smul : null,
      dy: -0.004 * Math.sin(PI * k01((t - g0 - 0.05) / 0.4)) }; }
  return { arm: 0, skopa: 0 };
}
const grop = t => TAGEN.filter(T => t >= T.g[1] - 0.15).length, hogN = t => TAGEN.filter(T => t >= T.g[2] + 0.3).length;
// lastbilen tippar (Sanna 2026-12-18 1:34 "improve animation"): flaket lyfts mjukt med en liten skakning, sanden rinner i en stråle med korn ner i ramen
// och ramen fylls från höger, där flaket tippar
const TIPP = M('20') + 0.05, SAND_IN = [TIPP + 0.5, TIPP + 2.3], SANDLADA = S('21') + 0.3;
// platserna: grävskopan bredvid fyrkanten (skopan når mitt i den), gaffeltrucken så att ramens vänstra ände ligger på gafflarna, lastbilen så att flakets bakkant är över ramen
const GX = SL[0] - 0.2, TX_IN = 0.12, TX = SL[0] + 0.36, TZ = -0.02;
const RAMDX = (1341 - 1024) * PX + O.RAM.w / 2 + 0.005, GFX = SL[0] - RAMDX, GZ = SL[1] + 0.012;   // 1341 px: masten i gaffeltruck-rigg.json
const LAND = M('g5') + NERORD[2];   // ramen landar runt gropen på "där"
const gaffelG5 = t => { const a = M('g5'); return nyckel([[a + NERORD[0], 70], [a + NERORD[1], -20], [a + NERORD[1] + 0.3, -20], [LAND, -GAFFEL.ner]], t); };
// kranens x så att kroken hänger över mal (som storyboardens KR)
const kranX = (mal, pose) => mal - F.kran.krok(0, { bom: 0, ned: 0, ...pose })[0];
const NER = (pose) => (F.kran.krok(0, { bom: 0, ...pose, ned: 0 })[1] - SIDA - RACKE[1]) / PX;   // kroken ner till räckets topp
const K27 = { bom: 95 }, X27 = kranX(RV[0] + RACKE[0], K27), N27 = NER(K27), K28 = { bom: 78 };
const X29a = kranX(-0.12 + RACKE[0], K28), X29b = kranX(RK[0] + RACKE[0], K28), N30 = NER(K28);
const ST = n => ({ x: STAKETPLATS[n][0], z: STAKETPLATS[n][1] });
function fordon(t, r) {   // { namn: { x, z, pose, kant, dy } | null }
  const id = r.id, s = r.st, o = {}, tl = t - r.s, iRad = (...ids) => ids.includes(id);
  // grävskopan
  { let g = null;
    if (iRad('09')) g = { x: -MWH + 0.04, z: 0.05, pose: { arm: -8 + 4 * Math.sin(t * 3), skopa: 10 + 12 * Math.max(0, Math.sin(t * 4.2)) } };
    else if (iRad('10')) { const u = kor(t, r.s + 0.2, r.s + 2.3); g = { x: lerp(-MWH - 0.75, GX, u), z: lerp(0.05, 0.03, u), pose: {}, dy: gung(t, r.s + 2.3) }; }
    else if (iRad('11', '12', '13', '13b', '14')) { const p = iRad('12') ? { skopa: 18 * bump(r.s + 0.2, r.s + 1.4, t, 0.3) } : gravPose(t); g = { x: GX, z: 0.03, pose: p, dy: p.dy || 0 }; }
    else if (iRad('15')) { const u = backa(t, r.s + 0.8, r.s + 3.0); g = { x: lerp(GX, ST('gravskopa').x, u), z: lerp(0.03, ST('gravskopa').z, u), pose: {} }; }
    else if (s.gravskopa === 'staket') g = { ...ST('gravskopa'), pose: {} };
    o.gravskopa = g; }
  // gaffeltrucken: kikar in med ramen på gafflarna (g2), kör in (g3), sänker ramen runt gropen (g5), backar ut till vänster (g6) och står vid staketet efter det
  { let g = null;
    if (iRad('g2')) g = { x: -MWH + 0.04, z: GZ, pose: { gafflar: 70 + 45 * Math.sin(t * 2.2) } };
    else if (iRad('g3')) { const u = kor(t, r.s + 0.2, r.s + 2.3); g = { x: lerp(-MWH - 0.75, GFX, u), z: GZ, pose: { gafflar: 70 }, dy: gung(t, r.s + 2.3) }; }
    else if (iRad('g4')) g = { x: GFX, z: GZ, pose: { gafflar: 70 } };
    else if (iRad('g5')) g = { x: GFX, z: GZ, pose: { gafflar: gaffelG5(t) } };
    else if (iRad('g6')) { const u = backa(t, r.s + 0.9, r.s + 3.6); g = { x: lerp(GFX, -MWH - 0.8, u), z: GZ, pose: { gafflar: lerp(-GAFFEL.ner, 0, mjuk((tl - 1.7) / 0.8)) } }; }
    else if (s.gaffeltruck === 'staket') g = { ...ST('gaffeltruck'), pose: {} };
    o.gaffeltruck = g; }
  // lastbilen (tippbilens rigg): backar in från höger, backar fram till ramen, tippar, kör till staketet
  { let g = null;
    if (iRad('17')) g = { x: MWH - 0.1, z: 0.05, pose: { flak: 3 + 3 * Math.sin(t * 3.4) } };
    else if (iRad('18')) { const u = kor(t, r.s + 0.2, r.s + 2.3); g = { x: lerp(MWH + 0.8, TX_IN, u), z: lerp(0.05, TZ, u), pose: {}, dy: gung(t, r.s + 2.3) }; }
    else if (iRad('19')) g = { x: lerp(TX_IN, TX, backa(t, r.s + 0.3, r.s + 2.1)), z: TZ, pose: {}, dy: gung(t, r.s + 2.1) };
    else if (iRad('20')) g = { x: TX, z: TZ, pose: { flak: 42 * mjuk((t - TIPP) / 0.9) + 1.2 * Math.sin(t * 31) * bump(TIPP, TIPP + 0.9, t, 0.2),
      sand: bump(SAND_IN[0] - 0.15, SAND_IN[1] + 0.2, t, 0.35), tid: t } };
    else if (iRad('21')) g = { x: TX, z: TZ, pose: { flak: 42 * (1 - mjuk((tl - 0.6) / 1.2)) } };
    else if (iRad('22')) { const u = kor(t, r.s + 0.8, r.s + 3.0); g = { x: lerp(TX, ST('tippbil').x, u), z: lerp(TZ, ST('tippbil').z, u), pose: {} }; }
    else if (s.tippbil === 'staket') g = { ...ST('tippbil'), pose: {} };
    o.tippbil = g; }
  // kranen
  { let g = null;
    if (iRad('25')) g = { x: MWH + 0.06, z: 0, pose: { bom: 100 + 5 * Math.sin(t * 1.3), ned: 120 + 25 * Math.sin(t * 2.1) } };
    else if (iRad('26')) { const u = kor(t, r.s + 0.2, r.s + 2.3); g = { x: lerp(MWH + 0.95, 0.93, u), z: lerp(0, -0.05, u), pose: { bom: 0 }, dy: gung(t, r.s + 2.3) }; }
    else if (iRad('27')) { const u = mjuk((tl - 0.1) / 1.6); g = { x: lerp(0.93, X27, u), z: -0.05, pose: { bom: 95 * u, ned: N27 * mjuk((tl - 1.7) / 1.0) } }; }
    else if (iRad('28')) { const u = mjuk((tl - 0.4) / 1.8); g = { x: X27, z: -0.05, pose: { bom: lerp(95, 78, u), ned: lerp(N27, 0, u) } }; }
    else if (iRad('29')) { const x = tl < 1.6 ? lerp(X27, X29a, mjuk((tl - 0.2) / 1.4)) : lerp(X29a, X29b, mjuk((tl - 1.9) / 1.1)); g = { x, z: -0.05, pose: { bom: 78, ned: 6 * Math.sin(t * 3) } }; }
    else if (iRad('30')) g = { x: X29b, z: -0.05, pose: { bom: 78, ned: N30 * mjuk((t - M('30') - 0.0) / 0.9) } };
    else if (iRad('31')) { const u = kor(t, r.s + 0.9, r.s + 3.0), up = mjuk((tl - 0.05) / 0.6); g = { x: lerp(X29b, ST('kran').x, u), z: lerp(-0.05, ST('kran').z, u), pose: { bom: 78 * (1 - u), ned: N30 * (1 - up) } }; }
    else if (s.kran === 'staket') g = { ...ST('kran'), pose: {} };
    o.kran = g; }
  // tutet och hej då vid staketet: fordonet hoppar till på sitt ord och rör sin del
  const ord = iRad('36') ? TAL.map(x => M('36') + x) : iRad('41') ? HEJDA.map(x => M('41') + x) : null;
  if (ord) NAMN.forEach((n, i) => { const g = o[n]; if (!g) return; const k = bump(ord[i], ord[i] + 0.9, t, 0.2), h = Math.sin(PI * k01((t - ord[i]) / 0.3));
    g.dy = (g.dy || 0) + 0.012 * h; g.pose = n === 'gravskopa' ? { skopa: 22 * k } : n === 'gaffeltruck' ? { gafflar: 90 * k } : n === 'tippbil' ? { flak: 12 * k } : { bom: 12 * k }; });
  return o;
}
// rutschkanan: på gräset (23–27), i kroken (27–30), på ritningen (31–)
function rutschPlats(t) {   // [x, y, z] för LYFT, eller null
  const kp = F.kran.k.m.visible ? F.kran.krok(F.kran.k.x, F.kran.nu || {}) : null;
  if (t < S('23') || t >= S('31')) return null;
  const fast = t >= S('27') + 2.7;
  if (!fast || !kp) return [RV[0], SIDA, RV[1]];
  const z = lerp(RV[1], RK[1], mjuk((t - S('29') - 0.2) / 2.6));
  return [kp[0] - RACKE[0], Math.max(SIDA, kp[1] - RACKE[1]), z];
}

// ---- dammtussar (Sanna 2026-12-17 "make it more visually stunning"): damm vid hjulen när fordonen kör och stannar, jord när skopan gräver och
// tömmer, sand när flaket tippar och när hunden landar i sandlådan. Varje tuss står kvar där den föddes, växer och tonas bort ----
const TUSS = (() => { const c = duk(256, 256), x = c.getContext('2d'); x.fillStyle = '#fff'; for (const [cx, cy, r] of [[100, 150, 70], [160, 140, 66], [128, 100, 64], [130, 160, 68]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
  const g = x.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(c); })();
const POOL = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TUSS, transparent: true, depthWrite: false })); m.visible = false; m.name = 'tuss'; scen.add(m); return m; });
const FARG = { damm: '#EADFC6', jord: '#A97E58', sand: '#F0D896' };
const TUSSAR = [];   // [t0, x, y, z, storlek, liv, färg, dx]
const tuss = (t0, x, y, z, st, liv, farg, dx = 0) => TUSSAR.push([t0, x, y, z, st, liv, farg, dx]);
const KORNING = [['gravskopa', '10', 0.2, 2.3], ['gravskopa', '15', 0.8, 3.0], ['gaffeltruck', 'g3', 0.2, 2.3], ['gaffeltruck', 'g6', 0.9, 3.6], ['tippbil', '18', 0.2, 2.3], ['tippbil', '19', 0.3, 2.1], ['tippbil', '22', 0.8, 3.0],
  ['kran', '26', 0.2, 2.3], ['kran', '27', 0.1, 1.7], ['kran', '29', 0.2, 1.6], ['kran', '29', 1.9, 3.0], ['kran', '31', 0.9, 3.0]];
for (const [n, id, a0, b0] of KORNING) { const a = S(id) + a0, b = S(id) + b0, pos = t => fordon(t, rad(t))[n];
  const hjul = (t, i) => { const g = pos(t), w = F[n].rigg.hjul.at(i), [x, y] = F[n].varld(g.x, [w.cx, w.cy + w.r]); return [x, y, g.z + 0.02]; };
  for (let t = a + 0.15; t < b - 0.1; t += 0.28) { const g0 = pos(t - 0.05), g1 = pos(t + 0.05), bak = g1.x > g0.x ? 0 : -1; const [x, , z] = hjul(t, bak); tuss(t, x, SIDA + 0.01, z, 0.035, 0.9, 'damm', (g1.x > g0.x ? -1 : 1) * 0.03); }
  for (const i of [0, -1]) { const [x, , z] = hjul(b, i); tuss(b - 0.05, x, SIDA + 0.012, z, 0.05, 1.1, 'damm', i ? 0.03 : -0.03); } }
for (const T of TAGEN) { tuss(T.g[0] + 0.1, SL[0] - 0.02, SIDA + 0.015, SL[1] - 0.01, 0.05, 0.9, 'jord', -0.02); tuss(T.g[0] + 0.2, SL[0] + 0.04, SIDA + 0.012, SL[1] - 0.005, 0.04, 0.8, 'jord', 0.02);
  tuss(T.g[2] + 0.3, HOGX, SIDA + 0.03, HOGZ + 0.01, 0.06, 1.0, 'jord'); }
for (const d of [0, 0.5, 1.0]) tuss(SAND_IN[0] + d, SL[0] + 0.1 - 0.07 * d, SIDA + 0.13, SL[1] - 0.01, 0.06, 1.1, 'sand', -0.02);   // sandmoln över ramen där sanden landar
for (const dx of [-0.2, 0.2]) tuss(LAND, SL[0] + dx, SIDA + 0.01, SL[1] + 0.02, 0.05, 1.0, 'damm', dx * 0.15);   // ramen landar
tuss(M('30') + 0.85, RK[0] - 0.1, SIDA + 0.01, RK[1] + 0.02, 0.06, 1.1, 'damm', -0.03); tuss(M('30') + 0.85, RK[0] + 0.12, SIDA + 0.01, RK[1] + 0.02, 0.06, 1.1, 'damm', 0.03);
for (const [i, dx] of [[0, -0.04], [1, 0.03], [2, 0]]) tuss(M('34') + SANDEN + 0.03 * i, SANDPLATS[0] + dx, SIDA + 0.03, SANDPLATS[1] + 0.01, 0.07, 1.0, 'sand', dx);
function tussarna(t) { let j = 0;
  for (const [t0, x, y, z, st, liv, farg, dx] of TUSSAR) { const u = (t - t0) / liv; if (u < 0 || u > 1 || j >= POOL.length) continue; const m = POOL[j++];
    m.visible = true; m.material.color.set(FARG[farg]); m.material.opacity = 0.85 * Math.sin(PI * Math.min(1, u * 3)) * (1 - mjuk((u - 0.45) / 0.55));
    m.position.set(x + dx * mjuk(u), y + 0.05 * st / 0.05 * (1 - (1 - u) ** 2), z); m.scale.setScalar(st * (0.5 + 0.9 * (1 - (1 - u) ** 2))); m.rotation.z = 0.6 * u + x * 10; }
  for (; j < POOL.length; j++) POOL[j].visible = false; }

// ---- sandstrålen (rad 20): flakets bakkant ligger nästan vid ramens kant, så strålen i lastbilens bild döljs av ramen. Här ett eget kort framför ramen,
// från flakets kant ner till sandytan (som stiger när ramen fylls), smalt upptill och bredare nere, med korn som faller ----
const STRALE = (() => { const W = 96, H = 256, c = duk(W, H), q = c.getContext('2d'), map = tex(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.visible = false; m.name = 'sandstrale'; scen.add(m);
  const rita = (t, k) => { q.clearRect(0, 0, W, H); q.globalAlpha = Math.min(1, 1.5 * k); q.fillStyle = '#E8C77E'; q.beginPath(); q.moveTo(W * 0.62, 0); q.quadraticCurveTo(W * 0.45, H * 0.5, W * 0.5 - 0.4 * W * k, H);
    q.lineTo(W * 0.5 + 0.4 * W * k, H); q.quadraticCurveTo(W * 0.62, H * 0.5, W * 0.82, 0); q.fill(); q.fillStyle = '#F2D69A'; q.beginPath(); q.moveTo(W * 0.68, 0); q.quadraticCurveTo(W * 0.55, H * 0.5, W * 0.5, H); q.lineTo(W * 0.58, H); q.quadraticCurveTo(W * 0.64, H * 0.5, W * 0.76, 0); q.fill();
    for (let i = 0; i < 10; i++) { const f = (t * 1.9 + i / 10) % 1; q.fillStyle = i % 3 ? '#D4AE62' : '#F6E0AA'; q.beginPath(); q.arc(W * (0.6 + 0.25 * Math.sin(i * 2.3)) - 18 * f * (i % 2 ? 1 : -1), f * H, 4 + (i % 3) * 2, 0, 7); q.fill(); }
    q.globalAlpha = 1; map.needsUpdate = true; };
  return { m, rita }; })();
function sandstrale(t, g) {
  const k = g?.pose?.sand || 0; STRALE.m.visible = k > 0.02; if (!STRALE.m.visible) return;
  const fv = F.tippbil.rigg.delar.flak.vrid, a = -(g.pose.flak || 0) * PI / 180, dx = -20, dy = -260;   // flakets övre bakkant, vriden som i uppslaget.js (vridP)
  const [x0, y0] = F.tippbil.varld(g.x, [fv[0] + dx * Math.cos(a) - dy * Math.sin(a), fv[1] + dx * Math.sin(a) + dy * Math.cos(a)]);
  const yb = SIDA + 0.095 + 0.015 * (O.RAM.f || 0), h = y0 - yb, w = 0.085; if (h < 0.01) { STRALE.m.visible = false; return; }
  STRALE.rita(t, k); STRALE.m.scale.set(w, h, 1); STRALE.m.position.set(x0 - 0.025, yb + h / 2, SL[1] + 0.012);
}

// ---- en bildruta ----
FALL.ner([...BOKKORT, ...SAKER, FIG]);
const Y0 = Object.fromEntries(NAMN.map(n => [n, F[n].k.y]));
async function bildruta(t) {
  FALL.parm(t); ritaTitel(t); VARLD.liv(t);
  const r = rad(t), s = r.st, u = t > OPPNA && t < STANG + 3;
  for (const k of [...BOKKORT, ...SAKER]) { const e = FALL.e(k, t); vik(k, e); if (k.flik) k.flik.visible = e > 0.6; }
  // fordonen
  const FO = u ? fordon(t, r) : {};
  for (const n of NAMN) { const g = FO[n], e = FALL.e(F[n].k, t); if (g) { const i = NAMN.indexOf(n), b = ((t + 1.7 * i) % (3.4 + 0.9 * i)) < 0.15 || ((t + 1.7 * i + 0.4) % (7.9 + i)) < 0.13;   // fordonen lever när de står: blinkar och andas svagt
    g.pose = { ...g.pose, hjul: g.x / F[n].R, blunda: b }; g.dy = (g.dy || 0) + 0.0025 * Math.sin(2 * PI * (t / (2.6 + 0.3 * i) + 0.3 * i)); } F[n].satt(g && e > 0.01 ? g : null); if (g) { F[n].nu = { ...g.pose }; vik(F[n].k, e); F[n].k.m.position.y += g.dy || 0; } }
  // gropen, jordhögen och sanden
  const ng = u && t < SANDLADA + 0.5 ? grop(t) : 0, nh = u ? hogN(t) : 0;
  O.GROP.forEach((m, i) => { m.visible = ng === i + 1; });
  O.HOG.forEach((k, i) => { syns(k, nh === i + 1); if (nh === i + 1) { const a = TAGEN[i].g[2] + 0.3, q = Math.exp(-6 * (t - a)) * Math.sin(PI * k01((t - a) / 0.45)); k.m.scale.set(1 + 0.1 * q, 1 - 0.2 * q, 1); } });
  // ramen: på gafflarna (g2–g5, ramens underkant där gafflarnas underkant är), runt gropen efter "där", fylls med sand när lastbilen tippar, blir sandlådan
  { const g = FO.gaffeltruck, bars = g && t < LAND && t >= S('g2'), on = u && t >= S('g2') && t < SANDLADA + 0.05; syns(O.RAM, on);
    if (on) { const gaf = bars ? g.pose.gafflar : -GAFFEL.ner, x = bars ? g.x + RAMDX : SL[0]; O.RAM.m.position.x = x; O.RAM.m.position.y = O.RAM.y + Math.max(0, GAFFEL.ner + gaf) * PX + (bars ? g.dy || 0 : 0);
      if (O.RAM.flik) O.RAM.flik.visible = !bars;   // skuggremsan ligger kvar på marken: borta medan ramen bärs
      const f = mjuk(k01((t - SAND_IN[0]) / (SAND_IN[1] - SAND_IN[0]))); if (f !== O.RAM.f) { O.RAM.fyll(f); O.RAM.f = f; } } }
  sandstrale(t, FO.tippbil);
  // ritningen och lekplatsen
  const ritn = t >= RITNING_KLAR && t < STANG + 3;
  syns(O.SANDK, ritn && t < LAND); syns(O.RUTSCHK, ritn && t < S('31') + 0.1);
  syns(O.SAND, t >= SANDLADA && t < STANG + 3);   // den fyllda ramen blir sandlådan rakt av (samma bild)
  syns(O.RUTSCH, t >= S('31') && t < STANG + 3);
  { const p = rutschPlats(t); O.LYFT.m.visible = !!p; if (p) O.LYFT.m.position.set(...p); }
  // siffrorna över fordonen (rad 36)
  SIFFROR.forEach((k, i) => { const a = M('36') + TAL[i], on = r.id === '36' && t >= a; syns(k, on); if (!on) return; const [x, z] = STAKETPLATS[NAMN[i]];
    const q = reser((t - a) / 0.35); k.m.position.set(x + (i === 0 ? 0.12 : 0), SIDA + 0.42, z + 0.12); k.m.scale.setScalar(Math.max(0.01, q)); });
  // hunden
  const utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  leo.scale.setScalar(1); GANG = null;
  if (utanfor) { vik(FIG, 1); const [x, y, z] = utPos(t); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { const lp = u && t >= S('03') ? leoPlats(t) : null; leo.visible = !!lp;
    if (lp) { const [x, y, z, g] = lp, upp = 1; vik(FIG, FALL.e(FIG, t, upp));   // går in i bild: kortet står redan
      leo.position.set(x, leo.position.y - FIG.y + y, z); GANG = g; } }
  // klumpen på hjälmen
  { const [a, b, c, d] = KLUMP_T, on = t >= a && t < d && leo.visible; O.KLUMP.m.visible = on;
    if (on) { const hx = leo.position.x + 0.01, hy = leo.position.y + HJALM, hz = leo.position.z + 0.004, w = k01((t - a) / (b - a)), ut = k01((t - c) / (d - c));
      O.KLUMP.m.position.set(hx + 0.12 * ut, hy + 0.3 * (1 - w * w) - 0.3 * ut * ut, hz); O.KLUMP.m.rotation.z = 2 * ut; } }
  if (leo.visible) {
    let [f, p] = utanfor ? [B('glad'), POSE()] : leoparden(t, r);
    if (utanfor && t >= STANG + UT_T.vink) { const d = UT_T.vinkD, tl2 = t - STANG - UT_T.vink; f = L.blanda(f, 'jatteglad', bump(0, d, tl2, 0.3)); [f, p] = vinkar(f, p, tl2, d); }
    ritaLeo(f, p); await FIG.textur(t);
  }
  tussarna(u ? t : -9);
  scen.updateMatrixWorld(true);
  $('ov').innerHTML = KR.rita(t) + KR.glimt(t, S('06') + 0.1, v3(RK[0] - 0.15, SIDA + 0.15, RK[1]), 140, 5) + KR.glimt(t, SANDLADA, v3(SL[0], SIDA + 0.08, SL[1]), 90, 4)
    + KR.glimt(t, M('30') + L_('30') + 0.2, v3(RK[0], SIDA + 0.18, RK[1]), 110, 4) + KR.glimt(t, S('32') + 0.1, v3(-0.1, SIDA + 0.15, 0.1), 160, 5);
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(2); scen.updateMatrixWorld(true);
const KAM = kamera(cam, O.VY, { fovGlid: true, lyft: () => 0, blur: n => /nara|gropen/.test(n) ? 0.006 : /halv|rutsch|ritar/.test(n) ? 0.005 : 0.003 }), { vy, glid } = KAM;
// glid i stället för klipp där kameran byter plats på gräset (Sanna 2026-12-18 0:41 "a bit choppy cuts here, polish"): mot kanten där fordonet hörs,
// efter fordonet när det kör in, in mot gropen och ut igen. Närbilderna på hunden (07, 14) är kvar som klipp. [s in i raden, glidets längd]
const GLID = { '07': [0, 1.0], '08': [0.1, 1.4], '10': [0.25, 2.1], '13': [0, 0.9], '15': [0.1, 1.1], 'g1': [0.1, 1.4], 'g3': [0.25, 2.1], 'g5': [0, 0.9], 'g6': [0.6, 1.3],
  '16': [0.1, 1.4], '18': [0.25, 2.1], '21': [0, 0.9], '22': [0.2, 1.1], '24': [0.1, 1.4], '26': [0.25, 2.1], '32': [0, 1.4], '40': [0, 1.2] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy, g = Array.isArray(r.st.leo) ? r.st.leo[1] : 0, key = namn + (/halv|nara/.test(namn) ? g : '');
  if (r.id === '01') { vy(r.s, 'titel'); continue; }   // utan bok: titeln i himlen, kameran åker ner till gräset på rad 02
  if (r.id === '02') { glid(r.s + 0.1, 2.3, 'hel'); forra = 'hel'; continue; }
  if (r.id === '43') {   // utan bok: hunden vinkar kvar på rutschkanan och kritringen sluter sig mjukt runt hans ansikte (Kritans musik, 098)
    KAM.irisVid(r.s + 0.2, v3(RK[0] + PLATTFORM[0], SIDA + PLATTFORM[1] + 0.27, RK[1] - 0.012), 300, { iris: [0, 1.1, 1.45, 2.2], len: true }); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet: filerna jämnade som i animatiken (nivaer.json); radljud med ett fjärde fält { langd, fade } (motorerna) tonas ut ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4;
const TONADE = RAD.flatMap(r => (r.ljud || []).filter(l => l[3]).map(([f, o, v, x]) => ({ t: r.s + o, fil: `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
// ---- fframes (../../fframes): namnen Rust hittar i scen.glb, bilderna som följer med (FF_BILDER) och talen Rust läser (FF091) ----
window.SCEN = scen; window.CAM = cam;
NAMN.forEach(n => { F[n].k.m.name = 'fordon ' + n; });
for (const [k, n] of [[O.SAND, 'sandlådan'], [O.RAM, 'ramen'], [O.RUTSCH, 'rutschkanan'], [O.SANDK, 'ritning sandlåda'], [O.RUTSCHK, 'ritning rutschkana'], [O.LYFT, 'rutschkanan i kroken'], [O.KLUMP, 'jordklumpen'],
  ...O.HOG.map((k, i) => [k, 'jordhög ' + (i + 1)]), ...SIFFROR.map((k, i) => [k, 'siffra ' + (i + 1)])]) { k.m.name = n; if (k.flik) k.flik.name = n + ' flik'; }
O.GROP.forEach((m, i) => { m.name = 'grop ' + (i + 1); });
TITEL.forEach(({ G }, r) => { G.name = 'titel ' + (r + 1); });
window.FF_BILDER = { 'ram tom': O.RAM.m.material.map, 'sand full': O.SAND.m.material.map, tuss: TUSS };
window.FF091 = { SIDA, FIGY: FIG.y, HJALM, RAM: { y: O.RAM.y, w: O.RAM.w }, SANDK_Y: O.SANDK.y, RUTSCHK_Y: O.RUTSCHK.y,
  FORDON: Object.fromEntries(NAMN.map(n => [n, { fot: F[n].fot, R: F[n].R, y: F[n].k.y, h: F[n].k.h }])), SIFFRA_Y: SIFFROR[0].y };
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: TONADE });
