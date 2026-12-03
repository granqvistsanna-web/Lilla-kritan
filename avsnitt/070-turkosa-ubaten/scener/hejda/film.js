// 070 scen "hejda": storyboard-v3 bild 36–41, sångtid 129,9–154,56 (upp ur revet, bubbelövergången hem till stranden, hej då, det instrumentala slutet, kritirisen).
// Sången tar slut 154,56. Ljudet tystnar 152,8–153,6 (volumedetect: −19 dB 152,8, −36 dB 153,2, −52 dB 153,6); irisen är stängd 153,4.
// Missödet med nallen är borta (Sanna 2026-12-03). Efter irisen svart; prenumerera-kortet och outrot i satt-ihop.sh.

// Samlingens fyra märken (bild 35) står kvar i raden överst första sekunden och tonar bort. MARKEN ska stå där samlingen lämnar dem.
const MARKEN = [[LAG + 'saker/fisk.png', 615 / 803], [KRABBA, 754 / 954], ['/assets/rekvisita/snacka-turkos/cut/snacka-turkos.png', 903 / 997], ['/assets/rekvisita/sjohast-turkos/cut/sjohast-turkos.png', 1146 / 612]];
const RAD4 = i => [630 + 220 * i, 140];
const marken = S => S > 131.1 ? '' : MARKEN.map(([bild, hb], i) => { const [x, y] = RAD4(i); return klistermarke(S, { x, y, d: 170, t0: 120, t1: 131.0, bild, hb, skiva: '#D8F5F0', tilt: [-5, 4, -4, 5][i], gnistor: false }); }).join('');

// 36: helbild långa revet. "upp" 131,1: ubåten stiger med nosen upp, bubblorna börjar; bubbelväggen (131,1–132,3) täcker bilden kring 131,7
const UPP36 = 131.1, VAGG = 131.1, BYT37 = 131.7;
function b36(S) {
  kam(1, 960, 540); revLangBak(S, panS(S)); const s = del(UPP36 - 0.2, UPP36 + 0.8, S), u = resaLage(S, { y: 560 - 520 * s ** 1.3, rot: -2 - 9 * del(UPP36 - 0.2, UPP36 + 0.25, S) });
  const h = del(UPP36 - 0.3, UPP36, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: ALMA(S, [[0, 'glad'], [130.6, 'jatteglad']], { armar: [40 * h, 40 * h] }), nalle: NALLE(S) });
  revLangFram(S, panS(S)); ra(O(), 'fartbubblor', fartbubblor(S, 1, .6));
  const [px, py] = ubSak(u, [0, 300]); ra(R(), 'blubb', [131.0, 131.15, 131.3, 131.45].map((t0, i) => stigBubbla(S, t0, px - 200 + 130 * i, py, 22 + 8 * (i % 2), { liv: 0.8, upp: 240 })).join(''));
}

// 37: helbild stranden. Ubåten poppar upp i ytan under väggen (132,2); "då" 132,6: alla vinkar 0,25 s isär (apan i fönstret, elefanten, alpackan);
// "havet" 133,6: glitter på havet; blubb 134,5 · 135,0 · 136,3: en turkos bubbla stiger ur havet och poppar på varje blubb; nynnandet till ca 137,5
const UPP37 = 132.2, DA = 132.6, HAVET = 133.6, BL37 = [134.5, 135.0, 136.3];
function b37(S) {
  HEL(); strandBak(S); const k = del(BYT37, UPP37, S), u = { ...ubLage(S, mix(260, 0, k) - 24 * bula(S, UPP37 - 0.05, 0.35)), rot: mix(-10, -2, k) };
  const w = del(DA - 0.3, DA + 0.1, S) * (1 - del(135.6, 136.0, S)), va = w * (50 + 18 * svingV(Math.max(0, S - DA - 0.1)));   // apan vinkar med armen i fönstret
  const o = Math.max(...BL37.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const e = strandUb(S, u, { alma: { f: oMun(mim(FON, S, [[0, 'jatteglad'], [134.2, 'glad']]), o), p: { armar: [0, va] } }, nalle: { ...NALLE(S), mun: .5 * o } }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad'], [136, 'glad']]), p: vink(S - (DA + 0.25) + 0.5, 3.0) }, alma: { f: mim('alma', S, [[0, 'jatteglad'], [136.2, 'glad']]), p: vink(S - (DA + 0.5) + 0.5, 3.0) } });
  strandFram(S);
  const X = [-420, 400, 520];   // bredvid ubåten, inte framför den
  ra(R(), 'plask', stank(S, UPP37 - 0.05, u.x, YTA, 11, 140) + glans(S, HAVET, 1150, 800, 520, 70, 10, 1.1)
    + BL37.map((t0, i) => stigBubbla(S, t0 - 0.75, u.x + X[i], YTA + 10, [44, 38, 50][i], { liv: 0.75, upp: 260, turkos: true })).join(''));
}

// 38: halvnära elefanten och alpackan. Från slaget 137,97 gungar de i takt (tyngden på slaget); elefanten blåser en liten fontän av turkosa bubblor
// ur snabeln (139,1–140,7; Sanna 2026-12-02: bubblor, inte vatten)
const FONT = [139.1, 140.7], BLAS = Array.from({ length: 8 }, (_, i) => FONT[0] + 0.22 * i);
const blasBubblor = (S, x, y) => BLAS.map((t0, i) => stigBubbla(S, t0, x + 10, y - 10, [24, 18, 28, 20, 26, 16, 30, 22][i], { liv: 1.3 + .1 * (i % 3), upp: 560, turkos: true, sv: 220 + 50 * (i % 3) })).join('');
const SNABEL = [ELSA + (620 - 512) * FS, SANDG + (625 - 930) * FS];
const gungS = (S, fas = 0) => gung(takt(S) - fas, mix(0.25, 0.7, del(137.8, 138.1, S)));
function b38(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S); const f = del(138.8, 139.1, S) * (1 - del(140.7, 141.0, S));
  djur(F(), 'elsa', ELSA, SANDG, FS, mim('elsa', S, [[0, 'glad'], [139.0, 'jatteglad'], [140.9, 'glad']]), { ...gungS(S), upp: .4 * f });
  djur(F(), 'alma', ALF, SANDG, FS, mim('alma', S, [[0, 'glad'], [139.3, 'jatteglad']]), { ...gungS(S, 0.5), rikt: -.3 * f });
  const [x, y] = SNABEL; ra(R(), 'fontan', blasBubblor(S, x, y)); strandFram(S);
}

// 39: halvnära ubåten. Guppar kort på slaget (ubLage), apan och leoparden gungar i fönstren, några turkosa bubblor stiger och poppar
const BL39 = [slag(253), slag(255), slag(257)];
function b39(S) {
  kam(...glid(S, 141.8, 3.8, [1.5, UB.x, UB.y - 20], [1.7, UB.x, UB.y - 30])); strandBak(S); const u = ubLage(S), g = GUNG(takt(S) - 0.25);
  const e = strandUb(S, u, { alma: { f: mim(FON, S, [[0, 'glad'], [143.3, 'jatteglad'], [144.6, 'glad']]), p: { ...gung(takt(S) - 0.25, 0.6), armar: [24, 24] } }, nalle: NALLE(S, { titt: [.7 * g, 0] }) });
  vatten(S, e, u); strandFram(S);
  const X = [-480, 380, 470];   // bredvid ubåten, inte framför den
  ra(R(), 'blubb', BL39.map((t0, i) => stigBubbla(S, t0, u.x + X[i], YTA + 10, [40, 34, 46][i], { liv: 0.9, upp: 280, turkos: true })).join(''));
}

// 40: helbild. Ubåten guppar vid stranden, alla gungar i takt
function b40(S) {
  HEL(); strandBak(S); const u = ubLage(S);
  const e = strandUb(S, u, { alma: { f: mim(FON, S, [[0, 'glad']]), p: { ...gungS(S, 0.25), armar: [20, 20] } }, nalle: NALLE(S, { titt: [.7 * GUNG(takt(S) - 0.25), 0] }) }); vatten(S, e, u);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'glad']]), p: gungS(S) }, alma: { f: mim('alma', S, [[0, 'glad']]), p: gungS(S, 0.5) } }); strandFram(S);
}

// 41: närbild apan i fönstret, ler mot barnet. Slaget 150,87: kritirisen börjar sluta sig runt ansiktet, står kvar runt det 152,2–152,6,
// stänger 152,6–153,4 när ljudet tystnar (stängd 153,4), stjärnglimt när den stänger; sedan svart till 154,56
const IRIS = [150.87, 152.2, 152.6, 153.4];
function b41(S) {
  const u = ubLage(S); narStor(u, 2.15); strandBak(S);
  const e = strandUb(S, u, { alma: { f: mim(FON, S, [[0, 'glad'], [151.9, 'jatteglad']]), p: { luta: 3 * Math.sin((S - 149.5) * 1.4) * (1 - del(152, 153, S)) } }, nalle: NALLE(S) }); vatten(S, e, u); strandFram(S);
  const [fx, fy] = skarm(...fonsterMitt(u)), r = S < IRIS[2] ? mix(1300, 330, del(IRIS[0], IRIS[1], S)) : mix(330, 0, del(IRIS[2], IRIS[3], S));
  if (S > IRIS[0]) iris(fx, fy - 10, Math.max(1, r));
  ra(O(), 'glimt', S > 152.7 && S < 153.45 ? gnista(fx + 150, fy - 170, 34 * bula(S, 152.7, 0.75)) : '');
  if (S >= IRIS[3]) form(O(), 'svart', { d: 'M-9 -9H1930V1090H-9Z', fill: '#0E3A37' });
}

kor({ fran: 129.9, till: 154.56, over: S => marken(S) + bubbelvagg((S - VAGG) / 1.2),
  bilder: [[129.9, b36], [BYT37, b37], [137.8, b38], [141.8, b39], [145.6, b40], [149.5, b41]],
  ljud: [ef(UPP36 - 0.1, 'blubb/blubb-1', 0.5, { langd: 1.4 }), ef(VAGG, 'swoosh/swoosh-2', 0.3),
    ef(BYT37, 'vagor/vagor-1', 2.0, { langd: 154.56 - BYT37, loop: true, fadeIn: 0.3, fade: 1.5 }), ef(UPP37 - 0.05, 'plopp/plopp-1', 0.8), ef(UPP37, 'plask/plask-3', 0.45), ef(HAVET, 'tindra/tindra-3', 0.45),
    ef(138.9, 'elefant-trut/elefant-trut-1', 0.4), ...BLAS.filter((_, i) => i % 2 === 0).map(t0 => ef(t0 + 0.05, 'blubb/blubb-1', 0.35, { langd: 0.6, fade: 0.2 })), ef(152.7, 'glimt/glimt-1', 0.5)] });
