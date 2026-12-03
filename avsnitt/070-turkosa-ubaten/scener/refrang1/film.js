// 070 scen "refrang1": refräng 1 i sång v4, sångtid 18,85–30,4 (ner i havet, bubbelövergången, djupt, blubb, resan, fiskbågen).
// Från 2026-12-03 (v4) räknar scenen direkt i v4-tid: VARP.refrang1 är rak (v4 = tiden här), så inget sträcks ut eller hoppas över.
// Orden ur sang-v4/ord.json: Ner 19,06 · havet 19,73 · ner 20,83 · havet 21,32 · djupt 21,96 · 22,47 · 23,05 · blubb 23,38 · 23,91 · 24,49 ·
// ner 24,66 · havet 25,24 · ner 26,26 · havet 26,83 · ubåten 27,62 · turkos 28,88 · turkos 29,64.
const NER1 = [19.06, 19.73, 20.83];                   // ett steg ner och ett plask per ord, märkena 3-2-1 poppar ett i taget
const VATT = 21.32, BYT = 21.6;                       // andra "havet": nosen tippar och ubåten dyker; bubbelväggen täcker och platsen byts vid BYT
const DJUPT = [21.96, 22.47, 23.05];                  // ett tydligt steg djupare per "djupt" (helbilden), bubbelspår ur propellern
const BLUBB = [23.38, 23.91, 24.49];                  // närbild C: o-mun och en bubbla förbi glaset per "blubb"
const NER2 = [24.66, 25.24, 26.26, 26.83];            // utsnitt B: ett steg djupare per ord (ner, havet, ner, havet), revet stiger
const B9 = 27.62, TURK = [28.88, 29.64], UBAT = 28.95; // "ubåten": fiskarna bildar bågen; första "turkos": genom bågen + glitter; andra "turkos": glitter igen
// Från stranden: 3-2-1 (v4 17,25 · 17,85 · 18,5), ubåten tre steg à 24 px ner, propellern igång från "redo" (v4 16,22)
const TRE = [17.25, 17.85, 18.5], REDO = 16.22;
const propL = S => { const u = Math.max(0, S - REDO); return 900 * (u - 0.6 * (1 - Math.exp(-u / 0.6))); };
const SL4 = S => slag((S - 0.475) / 0.704);   // v4-takten i v2-slag (som stranden), så att guppet går i v4:s takt
const steg = (S, tider, d = 0.3) => tider.reduce((a, t0) => a + del(t0 - 0.05, t0 + d, S), 0);
const nick = (S, tider) => tider.reduce((a, t0) => a + bula(S, t0 - 0.05, 0.5), 0);

// 06: halvnära ytan (som strandens sista läge). Ett steg ner och ett litet plask per ord, märkena 3-2-1 poppar ett per ord.
// Andra "havet" 21,32: nosen tippar ner och ubåten dyker, stort plask, bubbelväggen stiger upp underifrån.
function b06(S) {
  HALV_U(); strandBak(S);
  const st = 12 * steg(S, NER1, 0.25), tip = del(VATT - 0.15, VATT + 0.3, S), dyk = 320 * del(VATT - 0.05, VATT + 0.6, S) ** 1.6;
  const sats = bula(S, VATT - 0.6, 0.6), anda = del(VATT - 0.55, VATT - 0.3, S);   // sats före dyket: nosen upp, lite upp, apan drar efter andan (Sanna 2026-12-03 "drama … boat going under water")
  const u = { ...ubLage(SL4(S), 72 + st + dyk - 22 * sats), rot: -2 + 0.8 * Math.sin(S * .8) + 18 * tip - 8 * sats };
  const a = ALMA(S, [[0, 'jatteglad'], [NER1[0] - 0.1, 'jatteglad'], [VATT - 0.6, 'forvanad']], { armar: [55, 55], strack: 0.02 + 0.03 * anda, upp: .2 * anda });
  const e = strandUb(S, u, { prop: propL(S), surr: 1, alma: { ...a, f: oMun(a.f, .8 * anda) }, nalle: NALLE(S) });
  vatten(S, e, u); strandFram(S);
  ra(R(), 'plask', NER1.map((t0, i) => stank(S, t0, u.x - 200 + 160 * i, YTA, 6, 70)).join('') + stank(S, VATT, u.x, YTA, 11, 160) + stank(S, VATT + 0.12, u.x + 140, YTA, 7, 110));
}
// 07: helbild långa revet. "djupt, djupt, djupt": ubåten kommer ner uppifrån i tre tydliga steg, nosen nickar ner på varje,
// och ett litet bubbelspår ur propellern blir kvar bakom (åt vänster).
const u7 = S => { const u = resaLage(S), k = steg(S, DJUPT) / 3;
  return { ...u, y: mix(150, u.y, k), rot: mix(12, u.rot, del(BYT, 22.2, S)) + 6 * nick(S, DJUPT) }; };
function b07(S) {
  HEL(); revLangBak(S, panS(S)); const u = u7(S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: ALMA(S, [[0, 'jatteglad'], [22.3, 'ivrig']]), nalle: NALLE(S) });
  revLangFram(S, panS(S));
  ra(R(), 'blubb', DJUPT.map(t0 => { const [px, py] = ubSak(u7(t0 + 0.1), UF.prop);
    return puff(S, t0, px - 40, py - 10, 4, 13, { liv: 0.9, upp: 150, sv: -110, sprid: 3 }); }).join(''));
}
// 08: närbild C på apan. "blubb" ×3: o-mun och en bubbla förbi glaset per blubb (reaktionen nära).
function b08(S) {
  const u = resaLage(S), o = Math.max(...BLUBB.map(t0 => bula(S, t0 - 0.05, 0.4)));
  resa(S, { u, z: NARA_Z, alma: { f: oMun(mim(FON, S, [[0, 'glad']]), o), p: {} }, nalle: { ...NALLE(S), mun: .5 * o } });
  const [fx, fy] = fonsterMitt(u);
  ra(R(), 'blubb', BLUBB.map((t0, i) => puff(S, t0 - 0.1, fx - 20 + 30 * hash(i + 2), fy + 95, 3, 15, { liv: 0.9, upp: 230, sv: -90, sprid: 3 })).join(''));
}
// 08b: resbilden, utsnitt B. "Ner i havet, ner i havet": ett steg djupare per ord (kameran följer, revet stiger), nosen nickar.
const u8 = S => { const u = resaLage(S); return { ...u, y: u.y + 25 * steg(S, NER2), rot: u.rot + 4 * nick(S, NER2) }; };
function b08b(S) {
  resa(S, { u: u8(S), alma: ALMA(S, [[0, 'jatteglad'], [26.0, 'glad'], [26.7, 'jatteglad']]), nalle: NALLE(S) });
}
// 09: helbild. "ubåten" 27,62: småfiskarna simmar ihop till en båge (alltid åt vänster) som glider åt vänster med revet;
// första "turkos" 28,88: ubåten glider genom bågen, glitter runt ubåten; andra "turkos" 29,64: glitter igen, apan tittar upp på bågen.
const BAGE = Array.from({ length: 11 }, (_, i) => { const v = Math.PI * (1 - i / 10); return [Math.cos(v) * 480, -Math.sin(v) * 300 - 120, .75 + .25 * hash(i)]; });
const sx9 = S => 806 + 200 * (S - UBAT);
function b09(S) {
  HEL(); revLangBak(S, panS(S)); const u0 = resaLage(S), u = { ...u0, x: sx9(S), y: mix(u0.y + 90, u0.y + 20, del(B9, 30.4, S)) };
  const kx = sx9(UBAT) - 180 * (S - UBAT), ky = u.y + 20;
  BAGE.forEach(([dx, dy, s], i) => { const t0 = B9 + 0.15 + [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10][i] * 0.04, a = del(t0, t0 + 0.85, S);   // ändarna först, toppen sist
    const X = mix(kx + dx + 420 + 60 * hash(i + 2), kx + dx, a), Y = mix(ky + dy + 90 * Math.sin(i * 1.7), ky + dy, a) - 40 * Math.sin(Math.PI * a);
    smafisk(F(), X, Y + 8 * Math.sin(S * 2 + i), s * 1.05, S, i); });
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1,
    alma: ALMA(S, [[0, 'glad'], [TURK[0] - 0.1, 'jatteglad'], [TURK[1] - 0.15, { ...L[FON].param('jatteglad'), titt: [10, -6] }]], { rikt: .2 }), nalle: NALLE(S, { titt: [.6, -.3] }) });
  revLangFram(S, panS(S)); ra(R(), 'glitter', TURK.map(t0 => glans(S, t0, u.x + 10, u.y, 340, 250, 10, 1.1)).join(''));
}
kor({ fran: 18.85, till: 30.4,
  over: S => (S < BYT ? tre21(S, TRE, 690, 230, 270, 250, NER1) : '') + bubbelvagg((S - (BYT - 0.6)) / 1.2),
  bilder: [[18.85, b06], [BYT, b07], [BLUBB[0], b08], [NER2[0], b08b], [B9, b09]],
  ljud: [ef(18.85, 'vagor/vagor-2', 0.9, { langd: 2, fade: 0.6 }), ...NER1.map((t, i) => ef(t, 'plask/plask-' + (i + 1), 0.45)),
    ef(VATT, 'plask-stor/plask-stor-1', 0.8), ef(VATT + 0.1, 'blubb/blubb-1', 0.6, { langd: 1.4 }), ef(21.45, 'sus/sus-1', 0.45, { langd: 8.95, loop: true, fadeIn: 0.4, fade: 0.05 }),
    ef(TURK[0], 'tindra/tindra-2', 0.5), ef(UBAT - 0.1, 'swoosh/swoosh-2', 0.35), ef(TURK[1], 'tindra/tindra-1', 0.4)] });
