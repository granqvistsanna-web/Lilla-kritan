// 070 scen "refrang2": storyboard-v3 bild 15–17, refräng 2 i det djupare revet (blåare ljus, korallbågen). Koden räknar i v2-tid (S), så att revet
// fortsätter från bubblor1; orden läggs ut i v4-tid via T() (VARP.refrang2 är nästan rak, ett hopp vid klippet 15 → 16). Bild 18 (fisken och maneten) är borta: v4 har ingen plats för den.
// Bilden på orden (2026-12-03): "ner" ×2 och "djupt" ×3 = ett steg ner och blåare per ord, "blubb" ×3 = en bubbla per ord, andra "ner i havet" = genom bågen, "turkos" ×2 = glitter.
const T = t => varpTid(VARP.refrang2, t);
const NER = [55.64, 57.21].map(T), DJ3 = [58.54, 59.05, 59.56].map(T), BLUBB = [59.94, 60.48, 61.0].map(T), NER2 = [61.26, 62.84].map(T), TURK = [65.4, 66.44].map(T);
const steg = (S, tider) => tider.reduce((s, t0) => s + del(t0 - 0.05, t0 + 0.25, S), 0);
const dopp = (S, tider) => Math.max(0, ...tider.map(t0 => bula(S, t0 - 0.05, 0.7)));   // nosen tippar ner på ordet och rätar upp sig
const DJUP = S => 0.1 * steg(S, NER) + 0.08 * steg(S, DJ3) + 0.08 * steg(S, NER2);   // 0 → 0,6 (= bubblor2)
const UX = 640;   // ubåten till vänster i helbilden, så att bågen syns framför nosen
const ubHel = (S, o = {}) => ({ ...resaLage(S, o), x: UX });
const ubRita = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, nalle: NALLE(S), ...o });

// 15: utsnitt B, resan. "ner" ×2 och "djupt" ×3: nosen tippar och ubåten sjunker ett steg per ord (revet glider upp), ljuset blåare.
// Apan och nallen tittar ner på "djupt".
function b15(S) {
  const alla = [...NER, ...DJ3], n = steg(S, alla), ned = steg(S, DJ3) / 3;
  // Djupare (Sanna 2026-12-03 "on ner i havet can ubåt go deeper"): 36 px per ord (förut 12), 180 px i allt, så att revet och sanden
  // kommer upp i bilden; kameran följer bara 70 % så att ubåten syns sjunka i bilden. Kameran stannar inom världen (kam klämmer vid 1080).
  const sjunk = 36 * n, u = resaLage(S, { y: UR.y + sjunk, rot: -2 + 6 * dopp(S, alla) });
  resa(S, { u, dy: -110 - 0.3 * sjunk * RESA_Z, djup: DJUP(S), fart: .8,
    alma: { f: { ...mim(FON, S, [[0, 'glad'], [NER[0] - 0.1, 'ivrig'], [DJ3[0] - 0.1, 'forvanad'], [DJ3[2] + 0.2, 'jatteglad']]), titt: [4, 10 * ned] } },
    nalle: NALLE(S, { titt: [.2, .5 * ned] }) });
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
function b16(S) {
  HEL(); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  sjostjarna(P(), S, stod(1100, S), 1000, 150);
  const u = ubHel(S), ax = stod(UX, S);
  ra(F(), 'bagebak', bageBak(ax)); korall(F(), S, 'sjogras-1', ax - 230, 965, .62, 2.2);
  ubRita(S, u, { alma: ALMA(S, [[0, 'glad'], [BAGE_GENOM - 0.45, 'jatteglad']]) });
  ra(R(), 'bagefram', bageFram(ax)); korall(R(), S, 'sjogras-2', ax + 270, 1050, .7, 3.1);
  const [px, py] = ubSak(u, UF.peri);
  ra(R(), 'blubb', BLUBB.map((t0, i) => stigBubbla(S, t0, px + 6, py - 8, 24 + 3 * i, { liv: 0.9, upp: 160 })).join(''));
  revLangFram(S, pan, { djup: d }); ra(R(), 'glitter', glans(S, BAGE_GENOM - 0.33, ax + 20, 520, 260, 360, 10, 1.1));
}

// 17: utsnitt C, närbild apan. "turkos" (1:a): glitter runt fönsterringen; andra "turkos": jublar med kawaiiögon (1 av 3).
function b17(S) {
  const u = resaLage(S, { y: UR.y + 45 }), h = del(TURK[1] - 0.23, TURK[1] + 0.07, S);
  resa(S, { u, z: NARA_Z, djup: DJUP(S), fart: .6,
    alma: { f: mim(FON, S, [[0, 'glad'], [TURK[0] - 0.04, 'jatteglad'], [TURK[1] - 0.08, 'kawaii']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } } });
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22;
  ra(R(), 'glitter', glans(S, TURK[0], fx, fy, r, r, 10, 1.0) + glans(S, TURK[1], fx, fy, r * 1.15, r * 1.15, 8, 0.8));
}

kor({ fran: 52.1, till: 61.4,
  bilder: [[52.1, b15], [56.5, b16], [60.0, b17]],
  ljud: [ef(52.1, 'sus/sus-1', 0.5, { langd: 11.3, loop: true, fadeIn: 0, fade: 0.05 }), ...BLUBB.map((t, i) => ef(t, `blubb/blubb-${i + 1}`, 0.35)),
    ef(BAGE_GENOM - 0.45, 'swoosh/swoosh-3', 0.45), ef(BAGE_GENOM - 0.33, 'tindra/tindra-4', 0.55),
    ef(TURK[0], 'jippi/jippi-4', 0.6, { langd: 1.3, fade: 0.3 }), ef(TURK[1], 'tindra/tindra-2', 0.5)] });   // jublet på första "turkos" och tonat före klippet (förut på andra, klipptes av: Sanna 2026-12-03 "yaay sounds clipped")
