// 070 scen "refrang2": storyboard-v2 bild 17–21, sångtid 66,7–81,2 (refräng 2 i det djupare revet, blåare ljus, korallbågen).
const DJ = 0.3, UD = { ...UR, y: UR.y + 108 };          // ubåten där 3-2-1 i bild 16 lämnade den
const uDj = (S, o = {}) => urLage(S, { y: UD.y, ...o });
const ubD = (S, u, o = {}) => ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, nalle: NALLE(S), ...o });
// 17: detalj tornet, 68,50 · 69,02 · 69,52: tre stora bubblor ur periskopet
const BL17 = [68.50, 69.02, 69.52], TRE16 = [64.46, 65.44, 66.62];   // 3-2-1 från vers2 står kvar och poppar på blubbarna (D1)
function b17(S) {
  const u = uDj(S), [px, py] = ubSak(u, UF.peri); kam(2.3, px - 10, py + 190); revBak(S, { djup: DJ });   // tornet och hela stora fönstret (apans ansikte klipps inte)
  const anda = del(66.8, 67.1, S) * (1 - del(68.3, 68.5, S)), o = Math.max(.55 * anda, ...BL17.map(t0 => bula(S, t0 - 0.05, 0.4)));   // håller andan efter "ett"
  ubD(S, u, { alma: { f: oMun(mim(FON, S, [[0, 'ivrig'], [68.4, 'jatteglad']]), o), p: { upp: .3 * anda } } }); revFram(S, { djup: DJ });
  ra(R(), 'blubb', BL17.map((t0, i) => stigBubbla(S, t0, px + 8, py - 8, 26 + 4 * i, { liv: 1.0, upp: 190 })).join(''));
}
// 18: helbild. "havet" 71,44: ubåten glider ner genom den stora korallbågen (överraskning 2), sanden kommer upp. Sjöstjärnan på botten.
const BAGEN = 'M560 1010 Q540 420 700 270 Q960 70 1220 270 Q1380 420 1360 1010';
function korallbage(S) {
  return `<g filter="url(#vaxi)"><path d="${BAGEN}" fill="none" stroke="#fff" stroke-width="112" stroke-linecap="round"/><path d="${BAGEN}" fill="none" stroke="#FF7F8A" stroke-width="96" stroke-linecap="round"/>
    <path d="${BAGEN}" fill="none" stroke="#FFB0A8" stroke-width="22" stroke-linecap="round" stroke-dasharray="2 54" opacity=".9" transform="translate(-14 -10)"/>
    <path d="${BAGEN}" fill="none" stroke="#E2566A" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 70" transform="translate(16 18)"/></g>`;
}
function b18(S) {
  // ubåten kommer inifrån djupet, liten bakom bågen, och glider genom öppningen mot oss på "havet" (förut ner genom bågens topp)
  HEL(); revBak(S, { djup: DJ }); const k = del(69.9, 72.2, S), u = { ...uDj(S, { x: 960, y: mix(600, 660, k) }), k: .32 + .66 * k }, fram = u.k > .7;
  const o = { rot: u.rot, under: true, prop: propV(S), surr: 1, nalle: NALLE(S), alma: ALMA(S, [[0, 'glad'], [71.3, 'jatteglad']]) };
  if (!fram) ubat(F(), u.x, u.y, u.k, o);
  ra(R(), 'bagen', korallbage(S)); korall(R(), S, 'sjogras-1', 600, 1010, .7, 2.2); korall(R(), S, 'sjogras-2', 1330, 1010, .66, 3.1);
  if (fram) ubat(R(), u.x, u.y, u.k, o);
  revFram(S, { djup: DJ }); ra(R(), 'glitter', glans(S, 71.44, 960, 380, 420, 330, 12, 1.2));
}
// 19: närbild lilla fönstret. 72,60 · 73,14 · 73,64: leoparden blinkar på varje blubb, bubblor glider förbi glaset
const BL19 = [72.60, 73.14, 73.64];
function b19(S) {
  const u = uDj(S, { y: UD.y + 150 }); narLiten(u); revBak(S, { djup: DJ }); const bl = BL19.some(t0 => S > t0 - 0.04 && S < t0 + 0.2) ? 1 : 0;
  ubD(S, u, { alma: ALMA(S, [[0, 'glad']]), nalle: { blink: bl, mun: .3 * Math.max(...BL19.map(t0 => bula(S, t0, 0.35))) } }); revFram(S, { djup: DJ });
  const [lx, ly] = ubSak(u, [-143.5, 83.5]); ra(R(), 'blubb', BL19.map((t0, i) => stigBubbla(S, t0 - 0.2, lx - 70 + 50 * i, ly + 70, 13 + 3 * i, { liv: 0.9, upp: 150 })).join(''));
}
// 20: helbild. "simma" 74,50: fisken, maneten och småfiskarna simmar med; "turkos" 76,68: fisken glittrar, 77,86: maneten glittrar
function b20(S) {
  HEL(); revBak(S, { djup: DJ }); const u = uDj(S, { y: 520 }), in1 = del(74.3, 75.2, S), in2 = del(74.6, 75.6, S);
  stim(F(), S, 2000 - 260 * (S - 74.5), 250, .9);
  ubD(S, u, { alma: { f: { ...mim(FON, S, [[0, 'jatteglad'], [76, 'glad']]), titt: [12, -4] }, p: { rikt: .3 } } });
  const fx = mix(2100, 1460, in1) - 14 * (S - 75.2) * (S > 75.2), mx = mix(2100, 1620, in2), my = 260 + 20 * Math.sin(S * 2.2);
  fisk(F(), fx, 700 + 12 * Math.sin(S * 1.3), 170, S, { glad: S > 76.6 && S < 77.4 ? 1 : 0 }); manet(F(), mx, my, 220, S, { fas: S * 2.2, glad: S > 77.8 && S < 78.5 ? 1 : 0 });
  revFram(S, { djup: DJ }); ra(R(), 'glitter', glans(S, 76.68, fx, 700, 160, 115, 8) + glans(S, 77.86, mx, my, 140, 160, 8));
}
// 21: närbild apan. "färg" 80,64: jublar med kawaiiögon (1 av 3)
function b21(S) {
  const u = uDj(S, { y: 520 }); narStor(u); revBak(S, { djup: DJ }); const h = del(80.4, 80.7, S);
  ubD(S, u, { alma: { f: mim(FON, S, [[0, 'glad'], [80.5, 'kawaii']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } } }); revFram(S, { djup: DJ });
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22; ra(R(), 'glitter', glans(S, 80.64, fx, fy, r, r, 10, 1.1));
}
kor({ fran: 66.7, till: 81.2, over: S => S < 69.8 ? tre21(S, TRE16, 690, 230, 270, 250, BL17) : '',
  bilder: [[66.7, b17], [69.8, b18], [72.0, b19], [73.9, b20], [78.6, b21]],
  ljud: [ef(66.7, 'sus/sus-1', 0.5, { langd: 14.5, loop: true, fadeIn: 0, fade: 0.05 }), ef(71.3, 'swoosh/swoosh-3', 0.45), ef(71.44, 'tindra/tindra-4', 0.55), ef(74.5, 'swoosh/swoosh-4', 0.3),
    ef(76.68, 'tindra/tindra-1', 0.5), ef(77.86, 'tindra/tindra-2', 0.5), ef(80.64, 'lamm-jippi/lamm-jippi-2', 0.6)] });
