// 070 scen "hejda": storyboard-v2 bild 45–49, sångtid 157,6–181,2 (hemma på stranden, hej då, det instrumentala slutet, kritirisen).
// Bubbelövergången från revet börjar i sista-refrangen (157,25) och fortsätter här. Efter irisen svart; prenumerera-kortet och outrot i satt-ihop.sh.
const BYT45 = 157.85;
// 45: helbild. Ubåten poppar upp i ytan; "hej" 158,18 · "då" 159,18: alla vinkar, 0,25 s isär; "havet" 160,72: glitter på havet
const UPP45 = 158.2;
function b45(S) {
  HEL(); strandBak(S); const k = del(157.6, UPP45, S), u = { ...ubLage(S, mix(260, 0, k) - 24 * bula(S, UPP45 - 0.05, 0.35)), rot: mix(-10, -2, k) };
  const w = del(158.1, 158.5, S) * (1 - del(160.6, 161.0, S)), va = w * (50 + 18 * svingV(Math.max(0, S - 158.5)));   // alpackan vinkar med armen i fönstret
  const e = strandUb(S, u, { alma: { f: mim('alma', S, [[0, 'jatteglad'], [159.6, 'glad']]), p: { armar: [0, va] } }, nalle: NALLE(S) }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad'], [160, 'glad']]), p: vink(S - 158.18 + 0.5, 3.0) }, alfons: { f: mim('alfons', S, [[0, 'jatteglad'], [160.2, 'glad']]), p: vink(S - 158.68 + 0.5, 3.0) } });
  strandFram(S); ra(R(), 'plask', stank(S, UPP45 - 0.05, u.x, YTA, 11, 140) + glans(S, 160.72, 1150, 800, 520, 70, 10, 1.1));
}
// 46: halvnära ubåten. 162,08 · 162,62 · 163,12 och 166,14 · 166,68 · 167,14: turkosa bubblor stiger ur havet och poppar, en per blubb
const BL46 = [162.08, 162.62, 163.12, 166.14, 166.68, 167.14];
function b46(S) {
  HALV_U(); strandBak(S); const u = ubLage(S), o = Math.max(...BL46.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const e = strandUb(S, u, { alma: { f: oMun(mim('alma', S, [[0, 'glad'], [164, 'jatteglad'], [165.5, 'glad']]), o), p: { armar: [30, 30] } }, nalle: { ...NALLE(S), mun: .5 * o } }); vatten(S, e, u); strandFram(S);
  const X = [-380, 360, -150, 300, -420, 120];
  ra(R(), 'blubb', BL46.map((t0, i) => stigBubbla(S, t0 - 0.35, u.x + X[i], YTA + 10, [40, 34, 48, 38, 44, 50][i], { liv: 0.75, upp: 260, turkos: true })).join(''));
}
// 47: halvnära elefanten och apan. Från slag 168,12 gungar de i takt; elefanten sprutar en liten fontän (169,4–171,2)
const FONT = [169.4, 171.2];
function fontan(S, x, y) {
  const k = del(FONT[0], FONT[0] + 0.3, S), slut = 1 - del(FONT[1] - 0.3, FONT[1], S); if (k <= 0 || slut <= 0) return '';
  const H = 260 * k * slut, d = `M${f1(x)} ${f1(y)} Q${f1(x + 60)} ${f1(y - H * 1.2)} ${f1(x + 150)} ${f1(y - H)}`;
  return `<g filter="url(#vaxi)"><path d="${d}" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#9FD6FF" stroke-width="18" stroke-linecap="round"/></g>`
    + Array.from({ length: 10 }, (_, i) => { const q = ((S - FONT[0]) * 1.4 + i / 10) % 1, sid = i % 2 ? 1 : -1, X = x + 150 + sid * (30 + 110 * q), Y = y - H + (-60 * Math.sin(Math.PI * q) + 200 * q * q);
      return `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(9 * (1 - q * .5) * slut)}" fill="#DDF1FF" stroke="#fff" stroke-width="3"/>`; }).join('');
}
const SNABEL = [ELSA + (620 - 512) * FS, SANDG + (625 - 930) * FS];
const gungS = (S, fas = 0) => gung(takt(S) - fas, mix(0.25, 0.7, del(167.9, 168.3, S)));
function b47(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S); const f = del(169.1, 169.4, S) * (1 - del(171.2, 171.5, S));
  djur(F(), 'elsa', ELSA, SANDG, FS, mim('elsa', S, [[0, 'glad'], [169.3, 'jatteglad'], [171.4, 'glad']]), { ...gungS(S), upp: .4 * f });
  djur(F(), 'alfons', ALF, SANDG, FS, mim('alfons', S, [[0, 'glad'], [169.6, 'jatteglad']]), { ...gungS(S, 0.5), rikt: -.3 * f });
  const [x, y] = SNABEL; ra(R(), 'fontan', fontan(S, x + 10, y - 20)); strandFram(S);
}
// 48: helbild. Ubåten guppar vid stranden, alla gungar i takt
function b48(S) {
  HEL(); strandBak(S); const u = ubLage(S);
  const e = strandUb(S, u, { alma: { f: mim('alma', S, [[0, 'glad']]), p: { ...gungS(S, 0.25), armar: [20, 20] } }, nalle: NALLE(S) }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'glad']]), p: gungS(S) }, alfons: { f: mim('alfons', S, [[0, 'glad']]), p: gungS(S, 0.5) } }); strandFram(S);
}
// 49: närbild alpackan, ler mot barnet. Slag 177,83 → 180,35 (sista ackordet): kritirisen sluter sig runt ansiktet, stjärnglimt när ackordet tar slut, sedan svart
const IRIS = [177.83, 180.35];
function b49(S) {
  const u = ubLage(S); narStor(u, 2.6); strandBak(S);
  const e = strandUb(S, u, { alma: { f: mim('alma', S, [[0, 'glad'], [178.9, 'jatteglad']]), p: { luta: 3 * Math.sin((S - 176) * 1.4) * (1 - del(179, 180, S)) } }, nalle: NALLE(S) }); vatten(S, e, u); strandFram(S);
  const [fx, fy] = skarm(...fonsterMitt(u)), r = S < 179.4 ? mix(1300, 330, del(IRIS[0], 179.2, S)) : mix(330, 0, del(179.6, IRIS[1], S));
  if (S > IRIS[0]) iris(fx, fy - 10, Math.max(1, r));
  ra(O(), 'glimt', S > 179.5 && S < 180.3 ? gnista(fx + 150, fy - 170, 34 * bula(S, 179.5, 0.8)) : '');
  if (S >= IRIS[1]) form(O(), 'svart', { d: 'M-9 -9H1930V1090H-9Z', fill: '#0E3A37' });
}
kor({ fran: 157.6, till: 181.2, over: S => bubbelvagg((S - 157.25) / 1.2),
  bilder: [[157.6, b45], [161.7, b46], [167.5, b47], [172.0, b48], [176.0, b49]],
  ljud: [ef(157.7, 'vagor/vagor-1', 1, { langd: 23.5, loop: true, fadeIn: 0.6, fade: 1.5 }), ef(UPP45 - 0.05, 'plopp/plopp-1', 0.8), ef(UPP45, 'plask/plask-3', 0.45), ef(160.72, 'tindra/tindra-3', 0.45),
    ef(169.2, 'elefant-trut/elefant-trut-1', 0.4), ef(169.4, 'slang-spruta/slang-spruta-2', 0.4, { langd: 1.8, fade: 0.4 }), ef(179.5, 'glimt/glimt-1', 0.5)] });
