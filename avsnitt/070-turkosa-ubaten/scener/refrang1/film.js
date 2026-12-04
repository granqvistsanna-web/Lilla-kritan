// 070 scen "refrang1": refräng 1 i sång v4, sångtid 18,85–30,4 (ner i havet, bubbelövergången, djupt, blubb, resan, fiskbågen).
// Från 2026-12-03 (v4) räknar scenen direkt i v4-tid: VARP.refrang1 är rak (v4 = tiden här), så inget sträcks ut eller hoppas över.
// Orden ur sang-v4/ord.json: Ner 19,06 · havet 19,73 · ner 20,83 · havet 21,32 · djupt 21,96 · 22,47 · 23,05 · blubb 23,38 · 23,91 · 24,49 ·
// ner 24,66 · havet 25,24 · ner 26,26 · havet 26,83 · ubåten 27,62 · turkos 28,88 · turkos 29,64.
const NER1 = [19.06, 19.73, 20.83];                   // ett steg ner och ett plask per ord, märkena 3-2-1 poppar ett i taget
// Snabbare ner (Sanna 2026-12-03, andra omgången: "någon sekund där den liksom är stilla och avvaktar"): ubåten dyker redan på första "havet"
// (förut andra, 21,32), och i revet glider den ner hela tiden fram till "djupt".
const VATT = 19.73, BYT = 20.05;                      // första "havet": nosen tippar och ubåten dyker; bubbelväggen täcker och platsen byts vid BYT
const DJUPT = [21.96, 22.47, 23.05];                  // ett tydligt steg djupare per "djupt" (helbilden), bubbelspår ur propellern
const BLUBB = [23.38, 23.91];   // v6 sjunger två blubb (Sanna 4/12 0:37), förut tre                  // närbild C: o-mun och en bubbla förbi glaset per "blubb"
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
  const st = 12 * steg(S, NER1.slice(0, 1), 0.25), tip = del(VATT - 0.15, VATT + 0.3, S), dyk = 320 * del(VATT - 0.05, VATT + 0.6, S) ** 1.6;
  const sats = bula(S, VATT - 0.45, 0.45), anda = del(VATT - 0.45, VATT - 0.2, S);   // sats före dyket: nosen upp, lite upp, apan drar efter andan (Sanna 2026-12-03 "drama … boat going under water")
  const u = { ...ubLage(SL4(S), 72 + st + dyk - 22 * sats), rot: -2 + 0.8 * Math.sin(S * .8) + 18 * tip - 8 * sats };
  const a = ALMA(S, [[0, 'jatteglad'], [NER1[0] - 0.1, 'jatteglad'], [VATT - 0.45, 'forvanad']], { armar: [55, 55], strack: 0.02 + 0.03 * anda, upp: .2 * anda });
  const e = strandUb(S, u, { prop: propL(S), surr: 1, alma: { ...a, f: oMun(a.f, .8 * anda) }, nalle: NALLE(S) });
  vatten(S, e, u); strandFram(S);
  ra(R(), 'plask', stank(S, NER1[0], u.x - 200, YTA, 6, 70) + stank(S, VATT, u.x, YTA, 11, 160) + stank(S, VATT + 0.12, u.x + 140, YTA, 7, 110));
}
// 07: helbild långa revet. "djupt, djupt, djupt": ubåten kommer ner uppifrån i tre tydliga steg, nosen nickar ner på varje,
// och ett litet bubbelspår ur propellern blir kvar bakom (åt vänster).
const u7 = S => { const u = resaLage(S), k = steg(S, DJUPT) / 3, in_ = del(BYT - 0.1, DJUPT[0] - 0.1, S);   // glider ner uppifrån direkt efter bubbelväggen
  return { ...u, y: mix(mix(-170, 150, in_), u.y, k), rot: mix(14, u.rot, del(DJUPT[0], 22.6, S)) + 6 * nick(S, DJUPT) }; };
function b07(S) {
  const u = u7(S); kam(mix(1, 1.18, del(BYT, BLUBB[0], S)), mix(960, u.x + 80, del(BYT, BLUBB[0], S)), 540); revLangBak(S, panS(S));   // kameran glider långsamt in (mer dynamik)
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: ALMA(S, [[0, 'jatteglad'], [22.3, 'ivrig']]), nalle: NALLE(S) });
  revLangFram(S, panS(S));
  ra(R(), 'blubb', DJUPT.map(t0 => { const [px, py] = ubSak(u7(t0 + 0.1), UF.prop);
    return puff(S, t0, px - 40, py - 10, 4, 13, { liv: 0.9, upp: 150, sv: -110, sprid: 3 }); }).join(''));
}
// 08: närbild C på apan. "blubb" ×2: o-mun och en bubbla förbi glaset per blubb (reaktionen nära).
function b08(S) {
  const u = resaLage(S), o = Math.max(...BLUBB.map(t0 => bula(S, t0 - 0.02, 0.32) ** 0.7));   // munnen öppnas snabbt på ordet och sluts på "-bb" (Sanna 4/12 0:37)
  resa(S, { u, z: NARA_Z, alma: { f: oMun(mim(FON, S, [[0, 'glad']]), o), p: {} }, nalle: { ...NALLE(S), mun: .5 * o } });
  const [fx, fy] = fonsterMitt(u);
  ra(R(), 'blubb', BLUBB.map((t0, i) => puff(S, t0 - 0.1, fx - 20 + 30 * hash(i + 2), fy + 95, 3, 15, { liv: 0.9, upp: 230, sv: -90, sprid: 3 })).join(''));
}
// 08b: resbilden, utsnitt B. "Ner i havet, ner i havet": ett steg djupare per ord (kameran följer, revet stiger), nosen nickar.
// Lugnare (Sanna 2026-12-03 kväll, 0:38: "less shaky bounce"): ett jämnt glid nedåt under raden och bara en liten mjuk nick per ord (förut 4 tvära steg à 25 px och 4° nick).
const u8 = S => { const u = resaLage(S); return { ...u, y: u.y + 60 * del(NER2[0] - 0.2, NER2[3] + 0.5, S) + 6 * steg(S, NER2, 0.5), rot: u.rot + 1.5 * nick(S, NER2) }; };
function b08b(S) {
  resa(S, { u: u8(S), alma: ALMA(S, [[0, 'jatteglad'], [26.0, 'glad'], [26.7, 'jatteglad']]), nalle: NALLE(S) });
}
// 09: helbild, kameran glider in till bubbla 1:s första utsnitt (z 1,15 kring (1010, 560)), så att klippet till bubblor1 möts (Sanna 2026-12-03,
// "scenes seem disconnected"). Ubåten står still i bild som i resten av revet (revet glider förbi). "ubåten" 27,62: stimmet kommer ikapp bakifrån
// (från vänster, nosen åt höger som ubåten) och lägger sig framför och ovanför den, där det simmar med (foljStim) in i bubblor1.
// Första "turkos" 28,88: glitter runt ubåten; andra "turkos" 29,64: glitter igen, apan tittar upp på fiskarna.
// Hjärnkorallen (bubblor1:s gömställe) glider in från höger redan här: samma upptackt() som bubblor1, så att den står på samma ställe i klippet.
const GOM_A = upptackt({ fran: 30.4, in: [31.2, 33.0], ut: [40.3, 41.0], vid: [34, 1330], narma: [31.4, 33.4], nos: [31.6, 32.8], lyft: 36.1 });   // gom() räknas när scenen spelas (MX i kit.js)
function b09(S) {
  const u0 = resaLage(S), zk = del(B9, 30.4, S), u = { ...u0, y: mix(u0.y + 90, u0.y, zk) };
  kam(mix(1, 1.15, zk), mix(960, 1010, zk), mix(540, 560, zk)); revLangBak(S, panS(S));
  foljStim(S, u, -950 * (1 - ease(del(B9 - 0.2, TURK[1] + 0.5, S))), 60 * (1 - ease(del(B9, TURK[1], S))) - 90);   // −90 som i bubblor1: stimmet simmade genom periskopet (QA 2026-12-03)   // lugnare in (Sanna 3/12 15:57: "slower fishes"): kortare väg på 2,5 s
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1,
    alma: ALMA(S, [[0, 'glad'], [TURK[0] - 0.1, 'jatteglad'], [TURK[1] - 0.15, { ...L[FON].param('jatteglad'), titt: [8, -10] }]], { rikt: .2 }), nalle: NALLE(S, { titt: [.5, -.6] }) });
  korall(F(), S, 'hjarnkorall', GOM_A.gom(30.4) + panS(30.4) - panS(S), 1000, 1.0, 9, false, 0);
  revLangFram(S, panS(S)); ra(R(), 'glitter', TURK.map(t0 => glans(S, t0, u.x + 10, u.y, 340, 250, 10, 1.1)).join(''));
}
kor({ fran: 18.85, till: 30.4,
  over: S => (S < BYT ? tre21(S, TRE, 690, 230, 270, 250, [NER1[0], NER1[0] + 0.3, NER1[1]]) : '') + bubbelvagg((S - (BYT - 0.6)) / 1.2),
  bilder: [[18.85, b06], [BYT, b07], [BLUBB[0], b08], [NER2[0], b08b], [B9, b09]],
  ljud: [ef(18.85, 'vagor/vagor-2', 0.9, { langd: 2, fade: 0.6 }), ef(NER1[0], 'plask/plask-1', 0.45),
    ef(VATT, 'plask-stor/plask-stor-1', 0.8), ef(VATT + 0.1, 'blubb/blubb-1', 0.6, { langd: 1.4 }), ef(BYT - 0.15, 'sus/sus-1', 0.45, { langd: 30.4 - BYT + 0.15, loop: true, fadeIn: 0.4, fade: 0.05 }),
    ef(TURK[0], 'tindra/tindra-2', 0.5), ef(UBAT - 0.1, 'swoosh/swoosh-2', 0.35), ef(TURK[1], 'tindra/tindra-1', 0.4)] });
