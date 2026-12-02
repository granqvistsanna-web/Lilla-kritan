// 070 scen "stranden": storyboard-v2 bild 01–07, sångtid 4,1–28,7 (förspelet från papperet, vers 1, 3-2-1, första blubbarna).
// Scenens 0 = sångtid 4,1: pappret öppnas i en cirkel runt ubåten som kritan ritade (../kritan-ritar, samma läge och storlek).
// 01: pappret öppnas runt ubåten (slag 4,08), kameran glider ut till helbilden
function b01(S) {
  const k = ease((S - 4.35) / 0.85), z = mix(Z0, 1, k), cx = mix(UB.x, 960, k), cy = mix(UB.y - 20 / Z0, 540, k); fri(z, cx, cy);   // ritintrot slutar med ubåten i (960, 560), skala 0,85
  strandBak(S); const u = ubLage(S), e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFig(S); strandFram(S);
  const r = 1450 * klm((S - 4.1) / 1.0) ** 1.7; if (r < 1450) { const [X, Y] = skarm(UB.x, UB.y), R0 = Math.max(1, r), hal = `M${X - R0} ${Y}a${R0} ${R0} 0 1 0 ${2 * R0} 0a${R0} ${R0} 0 1 0 ${-2 * R0} 0Z`;
    form(O(), 'papper', { d: 'M-40 -40H1960V1120H-40Z ' + hal, 'fill-rule': 'evenodd', fill: '#FDFBF4', filter: 'url(#vaxi)' });
    form(O(), 'papperkant', { d: hal, fill: 'none', stroke: '#2FB5A8', 'stroke-width': 18, opacity: klm(r / 60), filter: 'url(#vaxi)' });
    const op = 1 - klm((r - 520) / 160); if (op > 0) stilla(O(), 'ubO', bild(LAG + 'ubat/ubat.png', UF.w, UF.h), `translate(${X} ${Y}) scale(${(UF.k * UB.k * z).toFixed(4)}) translate(${-UF.w / 2} ${-UF.h / 2})`, op); }
}
// 02: halvnära elefanten och alpackan, vinkar 0,25 s isär (slag 6,64 och 6,89)
function b02(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'glad'], [6.5, 'jatteglad'], [8.8, 'glad']]), p: { ...vink(S - 6.64 + 0.5, 2.6), upp: 0.25 * bula(S, 6.4, 2.4) } },
    alma: { f: mim('alma', S, [[0, 'glad'], [6.75, 'jatteglad'], [9, 'glad']]), p: vink(S - 6.89 + 0.5, 2.6) } }); strandFram(S);
}
// 03: halvnära ubåten. "ubåt" 12,26: gupp och gnistor; "färg" 13,46: apan tittar ner mot skrovet
function b03(S) {
  kam(...glid(S, 9.5, 5.6, [1.35, UB.x, UB.y - 20], [1.65, UB.x + 60, UB.y - 10])); strandBak(S); const u = ubLage(S, -14 * bula(S, 12.2, 0.45)), ner = del(13.3, 13.7, S);   // glider långsamt in (D3)
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad'], [12.2, 'jatteglad'], [13.4, { ...L[FON].param('nyfiken'), titt: [0, 14] }]], { upp: -0.7 * ner, luta: 3 * ner }), nalle: NALLE(S, { titt: [0, .8 * ner] }) });
  vatten(S, e, u); strandFram(S); ra(R(), 'glitter', glans(S, 12.26, u.x - 20, u.y + 36, 410, 280, 8, 1.1));
}
// 04: detalj skrovet med den gula randen, "turkos" 15,96: krit-gnistor över skrovet
function b04(S) {
  const u = ubLage(S), [hx, hy] = ubSak(u, [-200, 60]); kam(2.0, hx, hy - 10); strandBak(S);
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFram(S);
  ra(R(), 'glitter', glans(S, 15.96, hx, hy - 10, 170, 110, 8, 1.2));
}
// 05: halvnära. "åker" 17,68: propellern snurrar igång; "redo" 20,38: leoparden blinkar; "er" 22,34: apan tar tag i fönsterringen
function b05(S) {
  kam(...glid(S, 16.9, 6.0, [1.5, UB.x, UB.y - 20], [2.1, UB.x + 120, UB.y + 10])); strandBak(S); const u = ubLage(S), tag = del(22.1, 22.45, S), sv = klm((S - 17.68) / 0.8);   // glider in mot apan till "Håll i er!" (D3)
  const e = strandUb(S, u, { prop: propV(S), surr: sv, alma: ALMA(S, [[0, 'glad'], [17.6, 'jatteglad'], [19.2, 'glad'], [22.2, 'ivrig']], { armar: [62 * tag, 62 * tag], strack: 0.02 * tag }),
    nalle: { blink: S > 20.3 && S < 20.6 ? 1 : NALLE(S).blink, mun: 0.3 * bula(S, 20.6, 0.6) } });
  vatten(S, e, u); strandFram(S);
  // skum bakom propellern
  const [px, py] = ubSak(u, UF.prop); ra(R(), 'skum', S > 17.68 ? Array.from({ length: 9 }, (_, i) => { const a = ((S - 17.68) * 1.6 + i / 9) % 1, r = (8 + 14 * hash(i)) * (1 - a) * sv;
    return `<circle cx="${f1(px - 20 - a * 170)}" cy="${f1(YTA - 6 + (hash(i + 3) - .5) * 30 - a * 12)}" r="${f1(r)}" fill="#fff" opacity="${(.9 * (1 - a)).toFixed(2)}"/>`; }).join('') : '');
}
// 06: helbild. 3 23,34 · 2 24,32 · 1 25,50: ett klistermärke per siffra, ubåten sjunker ett steg per siffra. Elefanten och alpackan vinkar.
const TRE = [23.34, 24.32, 25.50];
const SJ = 24, sjunkS = S => TRE.reduce((a, t0) => a + SJ * del(t0 - 0.05, t0 + 0.35, S), 0);   // 3 × 24 px: fönstren stannar ovanför ytan (förut 3 × 38)
function b06(S) {
  HEL(); strandBak(S); const u = ubLage(S, sjunkS(S));
  const e = strandUb(S, u, { prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'ivrig']], { armar: [50, 50] }), nalle: NALLE(S) }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad']]), p: vink(S - 23.0, 3.4) }, alma: { f: mim('alma', S, [[0, 'jatteglad']]), p: vink(S - 23.25, 3.2) } }); strandFram(S);
  ra(R(), 'plask', TRE.map(t0 => stank(S, t0, u.x - 60, YTA)).join(''));
}
// 07: halvnära, lågt i ytan. Håll andan (D1): efter "ett" (25,50) ligger ubåten still, nosen lite upp, apan blåser upp kinderna och märkena 3-2-1 står kvar.
// Blubb 27,36 · 27,94 · 28,42: ett märke poppar som en bubbla per blubb, och en bubbla stiger ur havet
const BLUBB7 = [27.36, 27.94, 28.42];
function b07(S) {
  HALV_U(); strandBak(S); const anda = del(25.8, 26.2, S) * (1 - del(27.15, 27.35, S)), u = { ...ubLage(S, 3 * SJ), rot: -2 - 4 * anda }, o = Math.max(.55 * anda, ...BLUBB7.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const e = strandUb(S, u, { prop: propV(S), surr: 1 - .7 * anda, alma: { f: oMun(mim(FON, S, [[0, 'glad'], [25.8, 'ivrig'], [27.3, 'jatteglad']]), o), p: { armar: [40, 40], upp: .3 * anda } }, nalle: { ...NALLE(S), mun: .5 * o } }); vatten(S, e, u); strandFram(S);
  ra(R(), 'blubb', BLUBB7.map((t0, i) => stigBubbla(S, t0, [u.x - 380, u.x + 360, u.x - 150][i], YTA - 10, [44, 36, 52][i], { liv: 0.9, upp: 200 })).join(''));
}
const OV = S => S > 22.9 ? tre21(S, TRE, 690, 230, 270, 250, BLUBB7) : '';
kor({ fran: 4.1, till: 28.7, over: OV,
  bilder: [[4.1, b01], [6.1, b02],   // helbilden står 1 s när pappret öppnats (F5)
    [9.5, b03], [15.1, b04], [16.9, b05], [22.9, b06], [25.7, b07]],
  ljud: [ef(4.1, 'vagor/vagor-1', 2.2, { langd: 24.6, loop: true, fadeIn: 0.1, fade: 0.05 }), ef(4.2, 'swoosh/swoosh-1', 0.4), ef(6.64, 'elefant-trut/elefant-trut-1', 0.35),
    ef(12.26, 'pling/pling-1', 0.6), ef(15.96, 'pling/pling-2', 0.8), ef(15.96, 'tindra/tindra-1', 0.5), ef(17.68, 'propeller/propeller-1', 0.35, { langd: 11, fade: 1, loop: true }),
    ...TRE.map((t, i) => ef(t, 'plask/plask-' + (i + 1), 0.6)), ...TRE.map((t, i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45))] });
