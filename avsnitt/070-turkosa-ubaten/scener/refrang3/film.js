// 070 scen "refrang3": refräng 3 i sång v4 (88,4–103,3: "Håll i er! Tre, två, ett!" + refrängen), som inte finns i v2/v3. Egna bilder (2026-12-03),
// byggda av samma lager och kod som refrang2. Tiden S = v4 − 6,4 (VARP.refrang3), så att första bilden fortsätter bubblor2:s sista (samma revläge,
// samma ljus, stenen kvar). Orden läggs ut i v4-tid via T(). Ljuset blir lite blåare ett steg per "ner"/"djupt".
const T = t => varpTid(VARP.refrang3, t);
const HALL = T(88.8), TRE = [90.09, 90.82, 91.54].map(T), NER1 = [92.02, 93.59].map(T), DJ3 = [95.07, 95.51, 95.95].map(T),
  BLUBB = [96.32, 96.8, 97.28].map(T), NER2 = [97.66, 99.23].map(T), TURK = [101.78, 102.75].map(T);
const steg = (S, tider) => tider.reduce((s, t0) => s + del(t0 - 0.05, t0 + 0.25, S), 0);
const dopp = (S, tider) => Math.max(0, ...tider.map(t0 => bula(S, t0 - 0.05, 0.7)));   // nosen tippar ner på ordet och rätar upp sig
const DJUP = S => 0.78 + 0.015 * steg(S, NER1) + 0.015 * steg(S, DJ3);   // 0,78 (= stenen i bubblor2, djupare efter stupet) → 0,84
const ubRita = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, nalle: NALLE(S), ...o });
const ubFri = (S, x, y, rot = -2) => ({ x, y: y + 8 * Math.sin(S * 1.3), k: UR.k, rot: rot + 1.2 * Math.sin(S * 1.3 + 1) });

// Stimmet i bakgrunden (Sanna 2026-12-03, 1:47: "make yellow fishes swim in bg like background element not follow submarine"): mindre, högt upp i
// vattnet bakom ubåten, i världen. Det glider åt vänster med revet (halv parallax, långt bort) och simmar själv sakta åt vänster, nosen åt vänster.
const bakStim = (S, pan) => stim(P(), S, 1500 - .5 * (pan - panS(NER1[0])) - 55 * (S - NER1[0]), 250, .6, false);

// R1: resbild B, fortsättningen på bubblor2:s sista bild. Stenen (förut sjöhästen) guppar vidare åt höger på "Håll i er!", ubåten rycker till
// och apan gör sig redo. "Tre, två, ett!" som märken, poppar på "Ner".
function r1(S) {
  const u = resaLage(S, { rot: -2 + 3 * damp(S, HALL, 12, 4) }), [fx, fy] = fonsterMitt(u), ut = del(HALL + 0.4, HALL + 1.6, S);
  resa(S, { u, z: RESA_Z, djup: DJUP(S), alma: { f: { ...mim(FON, S, [[0, 'glad'], [HALL - 0.05, 'forvanad'], [HALL + 0.6, 'ivrig']]), titt: [13 * (1 - ut), -2] }, p: { rikt: .35 * (1 - ut) } },
    nalle: leo(S, [1 - del(HALL + 0.6, HALL + 1.8, S), -.2], [], [HALL]) });
  if (ut < 1) sten(F(), fx + 315 + 900 * ut * ut, fy - 30 - 60 * ut, 230, S, { glad: S > HALL - 0.1 && S < HALL + 0.8 ? 1 : 0 });
}

// R2: helbild (z 1,25). "Ner i havet, ner i havet": ubåten dyker ett steg per "ner", nosen tippar; ett stim små fiskar simmar förbi långt bak.
function r2(S) {
  kam(1.25, 880, 520); const pan = panS(S); revLangBak(S, pan, { djup: DJUP(S), stjarna: false });
  const u = ubFri(S, 760, 370 + 85 * steg(S, NER1) + 10 * (S - NER1[0]), -2 + 9 * dopp(S, NER1));
  bakStim(S, pan);
  ubRita(S, u, { alma: ALMA(S, [[0, 'ivrig'], [NER1[1] - 0.1, 'jatteglad']]) });
  revLangFram(S, pan, { djup: DJUP(S) });
}

// R3: halvnära, båda fönstren. "Djupt" ×3: ett steg ner per ord och blåare, apan och nallen tittar ner.
// "Blubb" ×3: o-mun och en bubbla per ord, apan – nallen – apan.
function r3(S) {
  const ned = steg(S, DJ3), u = resaLage(S, { y: UR.y + 40 + 14 * ned, rot: -2 + 5 * dopp(S, DJ3) }), [ax, ay] = fonsterMitt(u), [nx, ny] = ubSak(u, UF.liten);
  const mun = i => bula(S, BLUBB[i] - 0.05, 0.4), am = Math.max(mun(0), mun(2)), titt = .5 * ned / 3;
  resa(S, { u, z: 2.4, djup: DJUP(S), fart: .6,
    alma: { f: { ...oMun(mim(FON, S, [[0, 'ivrig'], [DJ3[0] - 0.1, 'forvanad'], [BLUBB[0] - 0.1, 'jatteglad']]), am * .9), titt: [0, 12 * titt * (1 - am)] } },
    nalle: NALLE(S, { titt: [0, titt], mun: mun(1) }) });
  const r = fonsterR(u);
  ra(R(), 'blubb', [[ax, ay], [nx, ny], [ax, ay]].map(([x, y], i) => stigBubbla(S, BLUBB[i], x + r * .2, y - r * (i === 1 ? .7 : .5), i === 1 ? 16 : 22, { liv: 0.9, upp: 150 })).join(''));
}

// R4: helbild lågt nere vid botten. "Ner i havet" ×2: ubåten glider ett steg närmare sanden per "ner" (aldrig ner i korallerna),
// sjöstjärnan ligger på sanden och glider förbi med revet, stimmet kommer tillbaka långt bak.
function r4(S) {
  kam(1.2, 960, 600); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false });
  sjostjarna(P(), S, 1750 - pan + panS(NER2[0]), 1000, 150);
  const u = ubFri(S, 860, 420 + 50 * steg(S, NER2), -2 + 8 * dopp(S, NER2)); bakStim(S, pan);
  ubRita(S, u, { alma: ALMA(S, [[0, 'glad'], [NER2[0] - 0.1, 'ivrig'], [NER2[1] + 0.3, 'jatteglad']]) });
  revLangFram(S, pan, { djup: d });
}

// R5: halvnära på hela ubåten. "Ubåten är turkos, turkos!": glitter runt hela skrovet och en liten gupp uppåt per "turkos",
// apan jublar med kawaiiögon på andra. Sista halvsekunden lugn för kritsvepet till discot.
function r5(S) {
  const hopp = Math.max(...TURK.map(t0 => bula(S, t0 - 0.05, 0.5))), u = ubFri(S, 900, 520 - 18 * hopp), h = del(TURK[1] - 0.23, TURK[1] + 0.07, S);
  kam(1.55, 930, 520); const pan = panS(S), d = DJUP(S); revLangBak(S, pan, { djup: d, stjarna: false }); bakStim(S, pan);
  ubRita(S, u, { alma: { f: mim(FON, S, [[0, 'glad'], [TURK[0] - 0.04, 'jatteglad'], [TURK[1] - 0.08, 'jatteglad']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } }, nalle: leo(S, [.3, 0], [], TURK) });   // leoparden gläds 0,2 s efter apan (drama 2 #8)
  revLangFram(S, pan, { djup: d });
  const [sx, sy] = ubSak(u, [0, 20]);
  ra(R(), 'glitter', glans(S, TURK[0], sx, sy, 330, 230, 12, 1.0) + glans(S, TURK[1], sx, sy, 350, 245, 12, 1.0));
}

kor({ fran: 82.0, till: 96.9, over: S => S < NER1[0] + 0.6 ? tre21(S, TRE, 1150, 230, 270, 250, [0, .12, .24].map(d => NER1[0] + d)) : '',
  bilder: [[82.0, r1], [NER1[0], r2], [DJ3[0], r3], [NER2[0], r4], [T(100.56), r5]],
  ljud: [ef(82.0, 'sus/sus-1', 0.5, { langd: 14.9, loop: true, fadeIn: 0, fade: 0.05 }), ef(HALL + 0.4, 'swoosh/swoosh-1', 0.3),
    ...NER1.map(t => ef(t, 'swoosh/swoosh-2', 0.3)), ...BLUBB.map((t, i) => ef(t, `blubb/blubb-${i + 1}`, 0.35)),
    ef(TURK[0], 'jippi/jippi-4', 0.6, { langd: 1.3, fade: 0.3 }), ef(TURK[1], 'tindra/tindra-2', 0.5)] });   // jublet på första "turkos" och tonat före klippet (förut på andra, klipptes av: Sanna 2026-12-03 "yaay sounds clipped")
