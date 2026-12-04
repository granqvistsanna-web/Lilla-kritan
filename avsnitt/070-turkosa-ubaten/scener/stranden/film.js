// 070 scen "stranden": sångtid 4,1–18,85 i sång v4 (ritintrots slut till refräng 1). Skriven direkt i v4-tid (VARP.stranden är rak, Sanna 2026-12-03).
// Scenens 0 = sångtid 4,1: pappret öppnas i en cirkel runt ubåten som kritan ritade (../ritintro, samma läge och storlek).
// Orden (sang-v4/ord.json): "Titta, titta, en ubåt!" ×2 (ubåt 4,55 och 6,9), "Vilken färg? Turkos!" ×2 (7,3/8,7 och 10,0/11,6),
// "Den kan åka under vattnet" 13,0–15,08, "Ner, ner, ner" 15,08/15,51/15,94, "Är ni redo?" 16,22, "Tre, två, ett!" 17,25/17,85/18,5.
// Sista bilden slutar 18,85 med ubåten i ubLage(S, 72) (tre steg à 24 px ner), propellern igång, som refrang1 väntar sig.
const UBAT1 = 4.55, UBAT = 6.9, FRAGA = [7.3, 10.0], TURK = [8.7, 11.6], DEN = 13.0, UNDER = 13.84, NER = [15.08, 15.51, 15.94], REDO = 16.22;
const TRE = [17.25, 17.85, 18.5], SLUTET = 18.85;
// v4 har ca 85 slag/min (0,704 s, fas 0,475, mätt ur sang-v4.mp3) mot kit.js 107: guppet och gungningen räknas om så att de går i v4:s takt
const SL4 = S => slag((S - 0.475) / 0.704);
const propL = S => { const u = Math.max(0, S - REDO); return 900 * (u - 0.6 * (1 - Math.exp(-u / 0.6))); };   // propellern startar på "redo"
const SJ = 24, sjunkS = S => TRE.reduce((a, t0) => a + SJ * del(t0 - 0.3, t0, S), 0);   // ett steg per siffra, landar på ordet; 3 × 24 = 72
const skum = (S, u, sv) => { const [px] = ubSak(u, UF.prop); return S > REDO ? Array.from({ length: 9 }, (_, i) => { const a = ((S - REDO) * 1.6 + i / 9) % 1, r = (8 + 14 * hash(i)) * (1 - a) * sv;
  return `<circle cx="${f1(px - 20 - a * 170)}" cy="${f1(YTA - 6 + (hash(i + 3) - .5) * 30 - a * 12)}" r="${f1(r)}" fill="#fff" opacity="${(.9 * (1 - a)).toFixed(2)}"/>`; }).join('') : ''; };
const ubL = (S, sjunk = 0) => ({ ...ubLage(SL4(S), sjunk), rot: -2 + 0.8 * Math.sin(S * .8) });
// fönstren på ritintrots ubåt (ljust turkosa, utan passagerare), i ubat.png-koordinater, så att inget hoppar vid klippet
const FONSTER = [[331, 455, 60, 8], [691, 451, 117, 13]].map(([x, y, r, b]) => `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="#B5EAE2"/><path d="M${x - r * .62} ${y - r * .3} Q${x - r * .4} ${y - r * .7} ${x} ${y - r * .8}" fill="none" stroke="#fff" stroke-width="${b}" stroke-linecap="round" opacity=".7"/>`).join('');

// 01: pappret öppnas runt ubåten, kameran glider ut till helbilden. Första "ubåt" (4,55): glitter runt ubåten på pappret.
function b01(S) {
  const k = ease((S - 4.35) / 0.85), z = mix(Z0, 1, k), cx = mix(UB.x, 960, k), cy = mix(UB.y - 20 / Z0, 540, k); fri(z, cx, cy);   // ritintrot slutar med ubåten i (960, 560), skala 0,85
  strandBak(S); const u = ubL(S), e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFig(SL4(S)); strandFram(S);
  const r = 1450 * klm((S - 4.1) / 1.0) ** 1.7, [X, Y] = skarm(UB.x, UB.y);
  if (r < 1450) { const R0 = Math.max(1, r), hal = `M${X - R0} ${Y}a${R0} ${R0} 0 1 0 ${2 * R0} 0a${R0} ${R0} 0 1 0 ${-2 * R0} 0Z`;
    form(O(), 'papper', { d: 'M-40 -40H1960V1120H-40Z ' + hal, 'fill-rule': 'evenodd', fill: '#FDFBF4', filter: 'url(#vaxi)' });
    form(O(), 'papperkant', { d: hal, fill: 'none', stroke: '#2FB5A8', 'stroke-width': 18, opacity: klm(r / 60), filter: 'url(#vaxi)' });
    const op = 1 - klm((r - 520) / 160); if (op > 0) stilla(O(), 'ubO', bild(LAG + 'ubat/ubat.png', UF.w, UF.h) + FONSTER, `translate(${X} ${Y}) scale(${(UF.k * UB.k * z).toFixed(4)}) translate(${-UF.w / 2} ${-UF.h / 2})`, op); }
  ra(O(), 'glitter1', glans(S, UBAT1, X, Y + 10, 300, 200, 8, 1.0));
}
// 02: halvnära elefanten och alpackan vinkar på andra "Titta, titta" (5,0 och 5,9), hela vinkningen hinns med före klippet 6,8
function b02(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S); const tE = 5.1, tA = 5.45;
  strandFig(SL4(S), { elsa: { f: mim('elsa', S, [[0, 'glad'], [tE - 0.1, 'jatteglad']]), p: { ...vink(S - tE, 1.65), upp: 0.25 * bula(S, tE + 0.1, 1.4) } },
    alma: { f: mim('alma', S, [[0, 'glad'], [tA - 0.1, 'jatteglad']]), p: vink(S - tA, 1.3) } }); strandFram(S);
}
// 03: halvnära ubåten. "ubåt" 6,9: gupp och glitter runt ubåten. "Vilken färg?" 7,3: apan och leoparden tittar ner på skrovet.
// "Turkos!" 8,7: krit-gnistor över skrovet, apan tittar upp och blir jätteglad.
function b03(S) {
  kam(...glid(S, 6.8, 3.2, [1.15, UB.x, UB.y - 30], [1.35, UB.x + 40, UB.y - 24])); strandBak(S);
  const u = ubL(S, -14 * bula(S, UBAT + 0.05, 0.45)), ner = del(FRAGA[0] + 0.1, FRAGA[0] + 0.5, S) * (1 - del(TURK[0], TURK[0] + 0.3, S));
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad'], [UBAT, 'jatteglad'], [FRAGA[0] + 0.1, { ...L[FON].param('nyfiken'), titt: [0, 14] }], [TURK[0], 'jatteglad']], { upp: -0.7 * ner, luta: 3 * ner }),
    nalle: NALLE(S, { titt: [0, 8 * ner] }) });
  vatten(S, e, u); strandFram(S); const [hx, hy] = ubSak(u, [-200, 60]);
  ra(R(), 'glitter', glans(S, UBAT, u.x - 20, u.y + 36, 410, 280, 8, 1.1) + glans(S, TURK[0], hx, hy - 10, 240, 130, 9, 1.2));
}
// 03b: närbild på skrovet och stora fönstret för andra "Vilken färg?" (10,0): apan tittar ner igen; "Turkos!" 11,6: gupp och glitter över hela skrovet
function b03b(S) {
  const u = ubL(S, -10 * bula(S, TURK[1] + 0.05, 0.45)), [mx, my] = ubSak(u, [90, 85]);
  // på "Turkos!" glider kameran in till närbild på apan i stora fönstret, som blir jätteglad (Sanna 2026-12-03 kväll, 0:24: "closeup on monkey happy")
  const [sx, sy] = ubSak(u, [216.5, 79.5]), nar = del(TURK[1] - 0.45, TURK[1] + 0.25, S);
  const [z0, x0, y0] = glid(S, 9.95, 1.6, [1.85, mx, my - 45], [2.0, mx + 10, my - 50]); kam(mix(z0, 3.0, nar), mix(x0, sx, nar), mix(y0, sy + 18, nar)); strandBak(S);   // tornet med i bild
  const ner = del(FRAGA[1] + 0.1, FRAGA[1] + 0.5, S) * (1 - del(TURK[1], TURK[1] + 0.3, S));
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad'], [FRAGA[1] + 0.1, { ...L[FON].param('nyfiken'), titt: [0, 14] }], [TURK[1], 'jatteglad'], [TURK[1] + 0.6, 'skrattar'], [12.4, 'jatteglad']], { upp: -0.7 * ner + 0.25 * bula(S, TURK[1], 0.7), luta: 3 * ner }),
    nalle: NALLE(S, { titt: [0, 8 * ner] }) });
  vatten(S, e, u); strandFram(S); const [hx, hy] = ubSak(u, [10, 95]);
  ra(R(), 'glitter', glans(S, TURK[1], hx, hy, 330, 150, 10, 1.3));
}
// 04: halvnära, glider in mot fönstren. "Den kan åka" 13,0: apan vinkar åt barnet (armen framför kroppen, fram, aldrig bakom: Sanna 4/12). "under vattnet" 13,84: ubåten doppar nosen och kommer upp igen.
// "Ner, ner, ner": tre små nickar ner, en per ord. "redo" 16,22: propellern snurrar igång, apan tar tag i fönsterringen, leoparden kikar upp.
function b04(S) {
  kam(...glid(S, 12.9, 4.0, [1.3, UB.x, UB.y - 30], [1.55, UB.x + 60, UB.y - 10])); strandBak(S); const sv = klm((S - REDO) / 0.8);
  const dopp = bula(S, UNDER, 1.1), nick = NER.reduce((a, t0) => a + bula(S, t0 - 0.05, 0.4), 0), u0 = ubL(S, 16 * dopp + 7 * nick), u = { ...u0, rot: u0.rot + 4 * dopp + 2 * nick };
  const w = del(DEN - 0.15, DEN + 0.1, S) * (1 - del(13.75, 14.1, S)), va = w * (74 + 20 * svingV(Math.max(0, S - DEN - 0.1))), tag = del(REDO - 0.1, REDO + 0.25, S), kik = del(REDO - 0.05, REDO + 0.3, S);
  const titt = del(UNDER, UNDER + 0.3, S) * (1 - del(REDO - 0.2, REDO, S));
  const e = strandUb(S, u, { prop: propL(S), surr: sv, alma: ALMA(S, [[0, 'glad'], [DEN - 0.15, 'jatteglad'], [UNDER, { ...L[FON].param('nyfiken'), titt: [0, 12] }], [REDO, 'ivrig']], { armar: [62 * tag, Math.max(va, 62 * tag)], fram: [0, w], klapp: 1, strack: 0.02 * tag }),
    nalle: { blink: NALLE(S).blink, titt: [0, 20 * (1 - kik) * (1 - titt) + 12 * titt], mun: 0.35 * bula(S, REDO + 0.1, 0.6) } });
  vatten(S, e, u); strandFram(S); ra(R(), 'skum', skum(S, u, sv) + NER.map(t0 => stank(S, t0 + 0.15, u.x + 260, YTA)).join(''));
}
// 05: helbild. 3 · 2 · 1 på rösten: ett klistermärke per siffra, ubåten sjunker ett steg per siffra. Elefanten och alpackan vinkar vid kanten.
function b05(S) {
  HEL(); strandBak(S); const u = ubL(S, sjunkS(S));
  const e = strandUb(S, u, { prop: propL(S), surr: 1, alma: ALMA(S, [[0, 'ivrig']], { armar: [55, 55], strack: 0.02 }), nalle: NALLE(S) }); vatten(S, e, u);
  strandFig(SL4(S), { elsa: { f: mim('elsa', S, [[0, 'jatteglad']]), p: vink(S - 16.95, 1.9) }, alma: { f: mim('alma', S, [[0, 'jatteglad']]), p: vink(S - 17.2, 1.65) } }); strandFram(S);
  ra(R(), 'plask', TRE.map(t0 => stank(S, t0, u.x - 60, YTA)).join('') + skum(S, u, 1));
}
const OV = S => S > 16.95 ? tre21(S, TRE, 690, 230, 270, 250) : '';
kor({ fran: 4.1, till: SLUTET, over: OV,
  bilder: [[4.1, b01], [5.2, b02], [6.8, b03], [9.95, b03b], [12.9, b04], [16.9, b05]],
  ljud: [ef(4.1, 'vagor/vagor-1', 2.2, { langd: SLUTET - 4.1, loop: true, fadeIn: 0.1, fade: 0.05 }), ef(4.2, 'swoosh/swoosh-1', 0.4), ef(UBAT1, 'pling/pling-1', 0.45),
    ef(5.15, 'elefant-trut/elefant-trut-1', 0.35), ef(UBAT, 'pling/pling-1', 0.6),
    ...TURK.flatMap(t => [ef(t, 'pling/pling-2', 0.8), ef(t, 'tindra/tindra-1', 0.5)]), ef(UNDER + 0.2, 'blubb/blubb-1', 0.4),
    ...NER.map((t, i) => ef(t + 0.1, 'blubb/blubb-' + (1 + i % 2), 0.3)),
    ef(REDO, 'propeller/propeller-1', 0.35, { langd: SLUTET - REDO, fade: 0.05, loop: true }),
    ...TRE.map((t, i) => ef(t, 'plask/plask-' + (i + 1), 0.6))] });   // klistra-ljuden till 3-2-1-märkena borta med märkena (2026-12-03 kväll)
