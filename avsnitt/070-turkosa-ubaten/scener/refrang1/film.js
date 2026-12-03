// 070 scen "refrang1": storyboard-v3 bild 06–09, sångtid 19,6–30,1 (refräng 1: ner i vattnet, bubbelövergången, resan i revet, fiskbågen).
// Tiderna: whisper (ord.json) kontrollerad mot ansatserna i sången och takten (kit.js). Blubbarna ligger på slagen (whisper drar ihop dem).
const NER1 = [slag(35), slag(35.5), slag(36)];       // 20,16 · 20,44 · 20,72 ("Ner, ner, ner"; whisper 20,7 är för sent, vattnet ca 21,0)
const VATT = 21.0, BYT = 21.5;                        // "vattnet": nosen tippar; bubbelväggen täcker bilden och platsen byts vid BYT
const BL7 = [slag(38), slag(39), slag(40), slag(41)]; // 21,84 · 22,40 · 22,96 · 23,52 (whisper 21,76 · 22,28 · 22,80 · 23,32)
const RUNT = slag(42);                                // 24,08
const NER2 = [25.2, 25.5, 25.82];                     // "Ner, ner, ner" (whisper 25,20 · 25,54 · 25,88, slag 44–45)
const BL8 = [26.87, 27.37, 27.87], C8 = 26.55;       // blubbarna (mellan whisper och slagen), närbilden C från "vattnet"
const TURK = 28.5, UBAT = slag(51);                   // "turkos" (whisper 28,42), "ubåt" 29,13
// Från stranden: 3-2-1 på slag 30, 32, 34, ubåten tre steg à 24 px ner, propellern igång från "redo" 16,0
const TRE = [slag(30), slag(31.5), slag(33)], REDO = 16.0;
const propL = S => { const u = Math.max(0, S - REDO); return 900 * (u - 0.6 * (1 - Math.exp(-u / 0.6))); };

// 06: halvnära ytan (som strandens sista läge). Ett steg ner och ett litet plask per "ner", märkena 3-2-1 poppar ett per "ner".
// "vattnet" 21,0: nosen tippar ner och ubåten dyker, stort plask, bubbelväggen stiger upp underifrån.
function b06(S) {
  HALV_U(); strandBak(S);
  const steg = NER1.reduce((a, t0) => a + 12 * del(t0 - 0.05, t0 + 0.25, S), 0), tip = del(VATT - 0.15, VATT + 0.3, S), dyk = 320 * del(VATT - 0.05, VATT + 0.6, S) ** 1.6;
  const u = { ...ubLage(S, 72 + steg + dyk), rot: -2 + 18 * tip };
  const e = strandUb(S, u, { prop: propL(S), surr: 1, alma: ALMA(S, [[0, 'ivrig'], [NER1[0] - 0.1, 'jatteglad']], { armar: [55, 55], strack: 0.02 }), nalle: NALLE(S) });
  vatten(S, e, u); strandFram(S);
  ra(R(), 'plask', NER1.map((t0, i) => stank(S, t0, u.x - 200 + 160 * i, YTA, 6, 70)).join('') + stank(S, VATT, u.x, YTA, 11, 160) + stank(S, VATT + 0.12, u.x + 140, YTA, 7, 110));
}
// 07: helbild långa revet. Ubåten glider ner uppifrån, nosen ner; en bubbla ur periskopet per blubb (fyra), bubblorna blir kvar bakom (åt vänster).
const u7 = S => { const u = resaLage(S), k = del(BYT, 22.7, S); return { ...u, y: mix(210, u.y, k), rot: mix(14, u.rot, del(BYT, 22.5, S)) }; };
function b07(S) {
  HEL(); revLangBak(S, panS(S)); const u = u7(S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: ALMA(S, [[0, 'jatteglad'], [22.3, 'glad']]), nalle: NALLE(S) });
  revLangFram(S, panS(S));
  ra(R(), 'blubb', BL7.map((t0, i) => { const [px, py] = ubSak(u7(t0), UF.peri); return stigBubbla(S, t0, px + 10, py - 10, 26 + 5 * i, { liv: 1.3, upp: 300, sv: -180 }); }).join(''));
}
// 08: resbilden, utsnitt B. "Där solen glittrar" (v3): solstrålar och glitter i over (SOLG1);
// "ner" 25,2–25,8: ett steg djupare per ner (kameran följer, revet stiger); blubbarna i C: o-mun och bubblor förbi glaset.
const sjunk8 = S => NER2.reduce((a, t0) => a + 30 * del(t0 - 0.05, t0 + 0.3, S), 0);
const u8 = S => { const u = resaLage(S); return { ...u, y: u.y + sjunk8(S) }; };
function b08(S) {
  const u = u8(S), o = Math.max(...BL8.map(t0 => bula(S, t0 - 0.05, 0.4))), nar = S >= C8;
  resa(S, { u, z: nar ? NARA_Z : RESA_Z, alma: { f: oMun(mim(FON, S, [[0, 'jatteglad'], [24.7, 'glad'], [26.5, 'ivrig']]), o), p: {} }, nalle: { ...NALLE(S), mun: .5 * o } });
  const [fx, fy] = fonsterMitt(u);
  ra(R(), 'blubb', BL8.map((t0, i) => stigBubbla(S, t0 - 0.1, fx - 40 + 45 * i, fy + 95, 15 + 3 * i, { liv: 0.9, upp: 230, sv: -90 })).join(''));
}
// 09: helbild. "turkos" 28,5: glitter runt ubåten. Överraskning 1: småfiskarna simmar ihop till en båge (alltid åt vänster),
// bågen glider åt vänster med revet och ubåten glider genom den på "ubåt" 29,13, sedan stiger den lite tillbaka mot resans läge.
const BAGE = Array.from({ length: 11 }, (_, i) => { const v = Math.PI * (1 - i / 10); return [Math.cos(v) * 480, -Math.sin(v) * 300 - 120, .75 + .25 * hash(i)]; });
const sx9 = S => 640 + 200 * (S - 28.3);
function b09(S) {
  HEL(); revLangBak(S, panS(S)); const u0 = resaLage(S), u = { ...u0, x: sx9(S), y: mix(u0.y + 90, u0.y + 20, del(28.3, 30.1, S)) };
  const kx = sx9(UBAT) - 180 * (S - UBAT), ky = u.y + 20;
  BAGE.forEach(([dx, dy, s], i) => { const t0 = 28.12 + [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10][i] * 0.03, a = del(t0, t0 + 0.85, S);   // ändarna först, toppen sist
    const X = mix(kx + dx + 420 + 60 * hash(i + 2), kx + dx, a), Y = mix(ky + dy + 90 * Math.sin(i * 1.7), ky + dy, a) - 40 * Math.sin(Math.PI * a);
    smafisk(F(), X, Y + 8 * Math.sin(S * 2 + i), s * 1.05, S, i); });
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: ALMA(S, [[0, 'glad'], [TURK - 0.1, 'jatteglad'], [28.95, { ...L[FON].param('jatteglad'), titt: [10, -6] }]], { rikt: .2 }), nalle: NALLE(S, { titt: [.6, -.3] }) });
  revLangFram(S, panS(S)); ra(R(), 'glitter', glans(S, TURK, u.x + 10, u.y, 340, 250, 10, 1.1));
}
// Sång v3: "Där solen glittrar! (Glittrar!)" 25,36 · 26,0 · 26,68 · 27,35 – solstrålar och glitter i vattnet (kit solGlitter), inte bubbelringen.
const SOLG1 = [25.36, 26.0, 26.68, 27.35].map(t => varpTid(VARP.refrang1, t));
kor({ fran: 19.6, till: 30.1,
  over: S => (S < BYT ? tre21(S, TRE, 690, 230, 270, 250, NER1) : '') + bubbelvagg((S - (BYT - 0.6)) / 1.2) + solGlitter(S, SOLG1),
  bilder: [[19.6, b06], [BYT, b07], [24.0, b08], [28.3, b09]],
  ljud: [ef(19.6, 'vagor/vagor-2', 0.9, { langd: 2, fade: 0.6 }), ...NER1.map((t, i) => ef(t, 'plask/plask-' + (i + 1), 0.45)),
    ef(VATT, 'plask-stor/plask-stor-1', 0.8), ef(VATT + 0.1, 'blubb/blubb-1', 0.6, { langd: 1.4 }), ef(21.3, 'sus/sus-1', 0.45, { langd: 8.8, loop: true, fadeIn: 0.4, fade: 0.05 }),
    ef(SOLG1[1] - 0.03, 'glitter/glitter-1', 0.4), ef(SOLG1[2] - 0.03, 'tindra/tindra-1', 0.35), ef(TURK, 'tindra/tindra-2', 0.5), ef(28.95, 'swoosh/swoosh-2', 0.35)] });
