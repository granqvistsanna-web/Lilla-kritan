// 070 scen "stranden": storyboard-v3 bild 01–05, sångtid 4,1–19,6 (förspelet från papperet, "Titta, en ubåt!", "Kliv in", 3-2-1).
// Scenens 0 = sångtid 4,1: pappret öppnas i en cirkel runt ubåten som kritan ritade (../kritan-ritar, samma läge och storlek).
// Blubbarna hör till refrang1. Sista bilden slutar 19,6 med ubåten i ubLage(S, 72) (tre steg à 24 px ner), propellern igång.
const UBAT = 9.7, TURK = 12.2, IN1 = 14.0, IN2 = 14.8, REDO = 16.0;   // "ubåt", "turkos", "in", "in", "redo" (rader.txt/brief, ±0,3)
const TRE = [slag(30), slag(31.5), slag(33)];   // 17,36 · 18,20 · 19,04: på rösten (whisper tre 17,21 · två 18,03 · ett 18,99; Sanna 2026-12-03)
// propellern startar på "redo" (kit.js propV startar 17,68, den gamla sången)
const propL = S => { const u = Math.max(0, S - REDO); return 900 * (u - 0.6 * (1 - Math.exp(-u / 0.6))); };
const SJ = 24, sjunkS = S => TRE.reduce((a, t0) => a + SJ * del(t0 - 0.3, t0, S), 0);   // ett steg per siffra, landar på ordet; 3 × 24 = 72 från 19,04
const skum = (S, u, sv) => { const [px] = ubSak(u, UF.prop); return S > REDO ? Array.from({ length: 9 }, (_, i) => { const a = ((S - REDO) * 1.6 + i / 9) % 1, r = (8 + 14 * hash(i)) * (1 - a) * sv;
  return `<circle cx="${f1(px - 20 - a * 170)}" cy="${f1(YTA - 6 + (hash(i + 3) - .5) * 30 - a * 12)}" r="${f1(r)}" fill="#fff" opacity="${(.9 * (1 - a)).toFixed(2)}"/>`; }).join('') : ''; };

// 01: pappret öppnas runt ubåten (slag 4,08), kameran glider ut till helbilden (oförändrad)
function b01(S) {
  const k = ease((S - 4.35) / 0.85), z = mix(Z0, 1, k), cx = mix(UB.x, 960, k), cy = mix(UB.y - 20 / Z0, 540, k); fri(z, cx, cy);   // ritintrot slutar med ubåten i (960, 560), skala 0,85
  strandBak(S); const u = ubLage(S), e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFig(S); strandFram(S);
  const r = 1450 * klm((S - 4.1) / 1.0) ** 1.7; if (r < 1450) { const [X, Y] = skarm(UB.x, UB.y), R0 = Math.max(1, r), hal = `M${X - R0} ${Y}a${R0} ${R0} 0 1 0 ${2 * R0} 0a${R0} ${R0} 0 1 0 ${-2 * R0} 0Z`;
    form(O(), 'papper', { d: 'M-40 -40H1960V1120H-40Z ' + hal, 'fill-rule': 'evenodd', fill: '#FDFBF4', filter: 'url(#vaxi)' });
    form(O(), 'papperkant', { d: hal, fill: 'none', stroke: '#2FB5A8', 'stroke-width': 18, opacity: klm(r / 60), filter: 'url(#vaxi)' });
    const op = 1 - klm((r - 520) / 160); if (op > 0) stilla(O(), 'ubO', bild(LAG + 'ubat/ubat.png', UF.w, UF.h), `translate(${X} ${Y}) scale(${(UF.k * UB.k * z).toFixed(4)}) translate(${-UF.w / 2} ${-UF.h / 2})`, op); }
}
// 02: halvnära elefanten och alpackan, vinkar 0,25 s isär från slag 10 (6,14 och 6,39)
const V2 = slag(10);
function b02(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'glad'], [V2 - 0.15, 'jatteglad'], [V2 + 2.15, 'glad']]), p: { ...vink(S - V2 + 0.5, 2.6), upp: 0.25 * bula(S, V2 - 0.25, 2.4) } },
    alma: { f: mim('alma', S, [[0, 'glad'], [V2 + 0.1, 'jatteglad'], [V2 + 2.35, 'glad']]), p: vink(S - V2 - 0.25 + 0.5, 2.6) } }); strandFram(S);
}
// 03: halvnära ubåten, glider långsamt in. "ubåt" 9,7: gupp och gnistor runt ubåten; "turkos" 12,2: krit-gnistor över skrovet, apan och leoparden tittar ner på det
function b03(S) {
  kam(...glid(S, 8.4, 5.0, [1.15, UB.x, UB.y - 30], [1.4, UB.x + 50, UB.y - 20])); strandBak(S); const u = ubLage(S, -14 * bula(S, UBAT - 0.05, 0.45)), ner = del(TURK - 0.1, TURK + 0.3, S);
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad'], [UBAT - 0.1, 'jatteglad'], [TURK - 0.1, { ...L[FON].param('nyfiken'), titt: [0, 14] }]], { upp: -0.7 * ner, luta: 3 * ner }), nalle: NALLE(S, { titt: [0, .8 * ner] }) });
  vatten(S, e, u); strandFram(S); const [hx, hy] = ubSak(u, [-200, 60]);
  ra(R(), 'glitter', glans(S, UBAT, u.x - 20, u.y + 36, 410, 280, 8, 1.1) + glans(S, TURK, hx, hy - 10, 240, 130, 9, 1.2));
}
// 04: halvnära, glider in mot fönstren. "in" 14,0: apan vinkar åt barnet med en arm; "in" 14,8: leoparden kikar upp i lilla fönstret;
// "redo" 16,0: propellern snurrar igång och apan tar tag i fönsterringen
function b04(S) {
  kam(...glid(S, 13.4, 3.6, [1.3, UB.x, UB.y - 30], [1.55, UB.x + 60, UB.y - 10])); strandBak(S); const u = ubLage(S), sv = klm((S - REDO) / 0.8);
  const w = del(IN1 - 0.15, IN1 + 0.1, S) * (1 - del(15.4, 15.75, S)), va = w * (74 + 20 * svingV(Math.max(0, S - IN1 - 0.1))), tag = del(REDO - 0.1, REDO + 0.25, S), kik = del(IN2 - 0.1, IN2 + 0.25, S);
  const e = strandUb(S, u, { prop: propL(S), surr: sv, alma: ALMA(S, [[0, 'glad'], [IN1 - 0.15, 'jatteglad'], [15.5, 'glad'], [REDO, 'ivrig']], { armar: [62 * tag, Math.max(va, 62 * tag)], strack: 0.02 * tag }),
    nalle: { blink: NALLE(S).blink, titt: [0, 20 * (1 - kik)], mun: 0.35 * bula(S, IN2, 0.6) } });
  vatten(S, e, u); strandFram(S); ra(R(), 'skum', skum(S, u, sv));
}
// 05: helbild. 3 · 2 · 1 på slag 30, 32, 34: ett klistermärke per siffra, ubåten sjunker ett steg per siffra. Elefanten och alpackan vinkar vid kanten.
function b05(S) {
  HEL(); strandBak(S); const u = ubLage(S, sjunkS(S));
  const e = strandUb(S, u, { prop: propL(S), surr: 1, alma: ALMA(S, [[0, 'ivrig']], { armar: [55, 55], strack: 0.02 }), nalle: NALLE(S) }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad']]), p: vink(S - 16.9, 3.4) }, alma: { f: mim('alma', S, [[0, 'jatteglad']]), p: vink(S - 17.15, 3.2) } }); strandFram(S);
  ra(R(), 'plask', TRE.map(t0 => stank(S, t0, u.x - 60, YTA)).join('') + skum(S, u, 1));
}
const OV = S => S > 16.95 ? tre21(S, TRE, 690, 230, 270, 250) : '';
kor({ fran: 4.1, till: 19.6, over: OV,
  bilder: [[4.1, b01], [5.2, b02], [8.4, b03], [13.4, b04], [17.0, b05]],
  ljud: [ef(4.1, 'vagor/vagor-1', 2.2, { langd: 15.5, loop: true, fadeIn: 0.1, fade: 0.05 }), ef(4.2, 'swoosh/swoosh-1', 0.4), ef(V2, 'elefant-trut/elefant-trut-1', 0.35),
    ef(UBAT, 'pling/pling-1', 0.6), ef(TURK, 'pling/pling-2', 0.8), ef(TURK, 'tindra/tindra-1', 0.5), ef(REDO, 'propeller/propeller-1', 0.35, { langd: 19.6 - REDO, fade: 0.05, loop: true }),
    ...TRE.map((t, i) => ef(t, 'plask/plask-' + (i + 1), 0.6)), ...TRE.map((t, i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45))] });
