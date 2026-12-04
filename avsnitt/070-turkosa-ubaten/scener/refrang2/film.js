// 070 scen "refrang2": storyboard-v3 bild 15–17, refräng 2 i det djupare revet (blåare ljus, korallbågen). Koden räknar i v2-tid (S), så att revet
// fortsätter från bubblor1; orden läggs ut i v4-tid via T() (VARP.refrang2 är nästan rak, ett hopp vid klippet 15 → 16). Bild 18 (fisken och maneten) är borta: v4 har ingen plats för den.
// Bilden på orden (2026-12-03): "ner" ×2 och "djupt" ×3 = ett steg ner och blåare per ord, "blubb" ×3 = en bubbla per ord, andra "ner i havet" = genom bågen, "turkos" ×2 = glitter.
const T = t => varpTid(VARP.refrang2, t);
const NER = [55.64, 57.21].map(T), DJ3 = [58.54, 59.05, 59.56].map(T), BLUBB = [59.94, 60.48, 61.0].map(T), NER2 = [61.26, 62.84].map(T), TURK = [65.4, 66.44].map(T);
const steg = (S, tider) => tider.reduce((s, t0) => s + del(t0 - 0.05, t0 + 0.25, S), 0);
const dopp = (S, tider) => Math.max(0, ...tider.map(t0 => bula(S, t0 - 0.05, 0.7)));   // nosen tippar ner på ordet och rätar upp sig
const DJUP = S => 0.45 + 0.05 * steg(S, [NER[1]]) + 0.05 * steg(S, DJ3) + 0.05 * steg(S, NER2);   // efter stupet: 0,45 → 0,75 (bubblor2 0,78), aldrig ytan igen
const UX = 640;   // ubåten till vänster i helbilden, så att bågen syns framför nosen
const ubHel = (S, o = {}) => ({ ...resaLage(S, o), x: UX });
const ubRita = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, nalle: NALLE(S), ...o });

// 15: STUPET och DJUPHÅLAN (Sanna 2026-12-03 kväll: "build a bigger 2d bg with a big dip that ubåt can travel through", vänster till höger).
// Den breda plattan (stupPlatta(true) i kit.js): revets hylla till vänster, en stor håla med sandbotten och en klippvägg till höger.
// Ubåten glider ut över kanten, dyker ner i hålan på "ner" ×2, åker längs botten på "djupt" ×3 och börjar stiga mot andra sidan när
// klippet kommer. Kameran drar sig bakåt från kanten (1,2 → 0,65) så att hela hålan syns, och följer sedan mjukt.
const LYKT_T = 53.0;   // lyktan tänds (klick)
const S15 = 52.1, ALLA15 = [...NER, ...DJ3];
// Ubåtens bana [S, x, y], mjuk kurva (Hermite) genom punkterna. Start där bubblor1 bild 15 lämnar den: stilla vid kanten (880, 595; förut 650, skrovet sjönk ner i sanden).
const BANA15 = [[S15, 880, 595], [53.0, 1330, 780], [NER[1], 1620, 1300], [DJ3[0], 1960, 2330], [DJ3[1], 2250, 2560], [DJ3[2], 2700, 2560], [56.5, 3250, 2420]];   // in bakom högra klippväggen före klippet (1:09)
const u15 = S => { const x = kurva(BANA15, S, 1), y = kurva(BANA15, S, 2), vx = kurva(BANA15, S + .05, 1) - kurva(BANA15, S - .05, 1), vy = kurva(BANA15, S + .05, 2) - kurva(BANA15, S - .05, 2);
  const lut = Math.max(-10, Math.min(16, .35 * Math.atan2(vy, Math.max(1, vx)) * 180 / Math.PI));   // nosen följer banan, lugnt
  return { x, y: y + 22 * dopp(S, ALLA15.slice(1)) + 8 * Math.sin(t4(S) * 1.1), k: UR.k, rot: -2 + lut + 4 * dopp(S, ALLA15) + 1.2 * Math.sin(t4(S) * 1.1 + 1) }; };
function b15(S) {
  const u = u15(S), ned = steg(S, DJ3) / 3, z = mix(1.2, 0.65, ease(del(52.6, 53.9, S))), f = ease(del(S15, 53.2, S));
  // kameran går lite före (drama 2 #11): den följer ubåtens läge 0,3 s fram i tiden
  const uf = u15(S + 0.3); stupKam(z, mix(1060, uf.x + 120, f), mix(730, uf.y - 40, f), DIP_W);   // 730 och uf.y − 40 (förut 820 och + 60): periskopet klipptes av i bildens överkant i början (QA 2026-12-03)
  // lyktan tänds när ubåten glider ut över kanten (drama 2 #4), ljusnätet på skrovet tonar bort
  LYKTA = del(LYKT_T, LYKT_T + 0.3, S) * (1 - del(56.05, 56.3, S));   // släcks när nosen går in bakom klippan DJUP_NU = .45 * del(S15 + .3, LYKT_T + .4, S);
  stupPlatta(true); stupBotten(S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1,
    alma: { f: { ...mim(FON, S, [[0, 'glad'], [NER[0] - 0.1, 'ivrig'], [DJ3[0] - 0.1, 'forvanad'], [DJ3[2] + 0.2, 'jatteglad']]), titt: [4, 10 * ned] } }, nalle: NALLE(S, { titt: [.2, .5 * ned] }) });
  stupVagg(F());   // klippväggarna framför ubåten och sanden
  ra(R(), 'blubb', ALLA15.slice(1).map(t0 => { const [px, py] = ubSak(u15(t0), UF.peri); return puff(S, t0, px, py - 10, 3, 14, { liv: 1.0, upp: 260, sv: -40, sprid: 6 }); }).join(''));
  ra(O(), 'fartbubblor', fartbubblor(S, z, .4));
}

// 16: helbild. Överraskning 2: ubåten glider genom den stora korallbågen på andra "ner i havet". Bågen ses snett, som en ring:
// bakre halvan (vänster) bakom ubåten, främre halvan (höger) framför, så att ubåten åker igenom den. Bågen står på sanden och glider med revet.
// "blubb" ×3: en bubbla per blubb ur periskopet; "ner" ×2: blåare. Sjöstjärnan på botten.
const BAGE_GENOM = T(62.15), stod = (x0, S) => x0 - panS(S) + panS(BAGE_GENOM);   // sanden glider med revet (parallax 1)
const bageStil = (d, farg = '#FF7F8A') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="98" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${farg}" stroke-width="84" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#FFB0A8" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 54" opacity=".9" transform="translate(-14 -10)"/>
    <path d="${d}" fill="none" stroke="#E2566A" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 70" transform="translate(16 18)"/>`;
const bageBak = x => `<g filter="url(#vaxi)" opacity=".92"><g filter="url(#dis-rev)">${bageStil(`M${f1(x - 130)} 950 C${f1(x - 165)} 600 ${f1(x - 110)} 290 ${f1(x)} 262`, '#E86A78')}</g></g>`;
const bageFram = x => `<g filter="url(#vaxi)">${bageStil(`M${f1(x)} 262 C${f1(x + 110)} 290 ${f1(x + 175)} 640 ${f1(x + 145)} 1035`)}</g>`;
// 16 (Sanna 3/12 15:57, 1:14: "boat can go in tunnel and come out other side"): en tunnel av sten och korall (Flow, lager/tunnel/) står på
// sanden och glider med revet. I 2D från sidan (Sanna 2026-12-03 kväll: "no shrinking down and fading in, more going through, make it bigger …
// more 2d"): tunneln är större (TS 1,4, hela tunneln i bild) och ubåten har samma storlek hela vägen. Den kör in i vänstra mynningen, är gömd
// bakom stenen mellan mynningarna och kör ut ur den högra på andra "ner" (UT16, glitter). Stenen mellan mynningarna (tunnel-fram, med hål där
// mynningarna är, klippt till x 168–1238) ritas framför ubåten; i mynningarna syns den mot mörkret, lite mörkare, med lyktan tänd. "blubb" ×3 ur periskopet innan.
const TS = 1.4, TB = 1376, TH = 768, TMUN = [[288, 512], [1123, 512]], TFOT = 650, TY = 1012, MITT = [365, 1030];   // bara stenen mellan mynningarna (hålen 175–380 och 1015–1230, uppmätta ur alfa) framför ubåten; mynningarnas yttre kanter bakom den (Sanna 4/12 1:10 och 1:12: "wall edge goes over submarine, should be behind it"; förut 0–1238)   // från 0: tunnelns vänstra sida också framför, så att tornet inte ligger över kanten när ubåten kör in (Sanna 2026-12-03 kväll, 1:12: "tiny overlap of edge"; förut 168)   // skala, bildens mått, mynningarnas mitt, foten, från vänstra mynningens ytterkant till högras (bildens px, uppmätt ur alfa): mynningarnas hål visar ubåten, stenen emellan täcker den
const tunnelX = S => stod(960, S);   // tunnelns mitt i bild, glider med sanden
const tvx = (S, px) => tunnelX(S) + (px - TB / 2) * TS;   // bildens x → världens x
const munX = (S, i) => tvx(S, TMUN[i][0]), MUN_Y = TY - (TFOT - TMUN[0][1]) * TS;
const tunnelBild = (S, del_) => `<image href="${LAG}tunnel/tunnel-${del_}.png" width="${TB}" height="${TH}" transform="translate(${f1(tunnelX(S) - TB / 2 * TS)} ${f1(TY - TFOT * TS)}) scale(${TS})"/>`;
const tunnelMitt = S => `<clipPath id="tmitt"><rect x="${f1(tvx(S, MITT[0]))}" y="0" width="${f1((MITT[1] - MITT[0]) * TS)}" height="1100"/></clipPath><g clip-path="url(#tmitt)">${tunnelBild(S, 'fram')}</g>`;
const UK16 = 0.44, UY16 = TY - (TFOT - 511) * TS;   // ubåten 286 px hög, mitt i mynningen (mynningen 390–632 i bilden = 339 px)
// korallerna framför tas bort där tunneln står under hela bilden (världens x i främre lagret, parallax 1,3)
const TGLEST = () => { const v = [56.5, 60.0].flatMap(S => [tunnelX(S) - TB / 2 * TS + 1.3 * panS(S), tunnelX(S) + TB / 2 * TS + 1.3 * panS(S)]); return { fram: [Math.min(...v), Math.max(...v)] }; };
// Ubåtens mitt relativt tunnelns mitt: fram till vänstra mynningen (IN16), genom stenen, mitt i högra mynningen på andra "ner" (UT16), vidare ut.
// Mjuk kurva genom punkterna (Hermite), farten ca 500–700 px/s, inga stopp.
const IN16 = 57.25, UT16 = T(62.84), REL16 = [[56.5, -1000], [IN16, (TMUN[0][0] - TB / 2) * TS], [UT16, (TMUN[1][0] - TB / 2) * TS], [60.0, 1150]];
const relX = S => { const P = REL16, n = P.length; if (S <= P[0][0]) return P[0][1]; if (S >= P[n - 1][0]) return P[n - 1][1];
  let i = 0; while (S > P[i + 1][0]) i++;
  const lut = j => j <= 0 ? (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]) : j >= n - 1 ? (P[n - 1][1] - P[n - 2][1]) / (P[n - 1][0] - P[n - 2][0]) : (P[j + 1][1] - P[j - 1][1]) / (P[j + 1][0] - P[j - 1][0]);
  const [t0, y0] = P[i], [t1, y1] = P[i + 1], h = t1 - t0, q = (S - t0) / h, q2 = q * q, q3 = q2 * q;
  return (2 * q3 - 3 * q2 + 1) * y0 + (q3 - 2 * q2 + q) * h * lut(i) + (-2 * q3 + 3 * q2) * y1 + (q3 - q2) * h * lut(i + 1); };
function b16(S) {
  kam(1, 960, 560); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  const r = relX(S), inne = del(REL16[1][1] - 200, REL16[1][1], r) * (1 - del(REL16[2][1], REL16[2][1] + 200, r));   // 0–1: i tunneln
  const u0 = resaLage(S), u = { ...u0, x: tunnelX(S) + r, y: UY16 + 6 * Math.sin(t4(S) * 1.1), k: UK16, rot: -1 + .6 * Math.sin(t4(S) * 1.1) };
  ra(F(), 'tunnelbak', tunnelBild(S, 'bak') + tunnelBild(S, 'fram'));   // hela tunneln bakom ubåten, stenen mellan mynningarna igen framför (tunnelMitt)
  const e = ubRita(S, u, { alma: ALMA(S, [[0, 'glad'], [IN16 - 0.5, 'nyfiken'], [UT16 - 0.1, 'jatteglad']]) });
  e.g.setAttribute('opacity', '1'); e.g.style.filter = inne > 0.001 ? `brightness(${(1 - .25 * inne).toFixed(3)})` : '';
  ra(F(), 'tunnelfram', tunnelMitt(S));   // stenen mellan mynningarna framför ubåten
  LYKTA = 1 - del(REL16[1][1] + 120, REL16[1][1] + 260, r) * (1 - del(REL16[2][1] - 300, REL16[2][1] - 140, r));   // lyktan lyser i mynningarna, släckt bakom stenen (annars lyste den på stenen)
  const [px, py] = ubSak(u, UF.peri);
  ra(R(), 'blubb', BLUBB.map((t0, i) => stigBubbla(S, t0, px + 6, py - 8, 18 + 3 * i, { liv: 0.9, upp: 160 })).join(''));
  // bubbelspåret blir kvar i vänstra mynningen när ubåten har kört in, och puffar ut ur den högra före ubåten
  ra(F(), 'munbubblor', [0, 1, 2, 3].map(i => stigBubbla(S, IN16 + .3 + .17 * i, munX(S, 0) - 30 + 25 * (i % 2), MUN_Y - 40 - 12 * i, 10 + 4 * (i % 3), { liv: 1.3, upp: 260, sv: -20 })).join('')
    + [0, 1, 2].map(i => stigBubbla(S, UT16 - .55 + .12 * i, munX(S, 1) + 10 + 30 * (i % 2), MUN_Y - 40, 11 + 4 * i, { liv: 1.1, upp: 240, sv: 30 })).join(''));
  revLangFram(S, pan, { djup: d, glest: TGLEST() }); ra(R(), 'glitter', glans(S, UT16 - 0.1, munX(S, 1) + 60, MUN_Y, 300, 240, 10, 1.1));
}

// 17: utsnitt C, närbild apan. "turkos" (1:a): glitter runt fönsterringen; andra "turkos": jublar med kawaiiögon (1 av 3).
function b17(S) {
  const u = resaLage(S, { y: UR.y + 45 }), h = del(TURK[1] - 0.23, TURK[1] + 0.07, S);
  resa(S, { u, z: NARA_Z, djup: DJUP(S), fart: .6,
    alma: { f: mim(FON, S, [[0, 'glad'], [TURK[0] - 0.04, 'jatteglad'], [TURK[1] - 0.08, 'jatteglad']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } }, nalle: leo(S, [.3, 0], [], TURK) });   // leoparden gläds 0,2 s efter apan (drama 2 #8); kawaii bara på toppar (granskningen)
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22;
  ra(R(), 'glitter', glans(S, TURK[0], fx, fy, r, r, 10, 1.0) + glans(S, TURK[1], fx, fy, r * 1.15, r * 1.15, 8, 0.8));
}

kor({ fran: 52.1, till: 61.4,
  bilder: [[52.1, b15], [56.5, b16], [60.0, b17]],
  ljud: [ef(52.1, 'sus/sus-1', 0.5, { langd: 11.3, loop: true, fadeIn: 0, fade: 0.05 }), ef(LYKT_T, 'lampa-klick/lampa-klick-2', 0.35), ...BLUBB.map((t, i) => ef(t, `blubb/blubb-${i + 1}`, 0.35)),
    ef(IN16 - 0.3, 'swoosh/swoosh-3', 0.35), ef(UT16 - 0.5, 'swoosh/swoosh-2', 0.3), ef(UT16 - 0.1, 'tindra/tindra-4', 0.55),
    ef(TURK[0], 'jippi/jippi-4', 0.6, { langd: 1.3, fade: 0.3 }), ef(TURK[1], 'tindra/tindra-2', 0.5)] });   // jublet på första "turkos" och tonat före klippet (förut på andra, klipptes av: Sanna 2026-12-03 "yaay sounds clipped")
