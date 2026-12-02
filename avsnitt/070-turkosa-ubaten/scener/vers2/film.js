// 070 scen "vers2": storyboard-v2 bild 11–16, sångtid 40,4–66,7 (frågeleken: fisken och maneten, "Ska vi dyka?", 3-2-1).
// 12 åker som en bil på en väg (Sanna 2026-12-02, feedback 1:00): stor ubåt, avskuren till vänster, apan i fokus, åker åt höger och revet glider förbi.
// Papegojfisken står nästan stilla (−20 px/s) så att ubåten åker förbi den; i 13 simmar den vidare ut till vänster, från samma ställe i bild.
const Z12 = 1.9, UX12 = S => 480 + 110 * (S - 46.0), CX12 = S => UX12(S) + 305, FISKY = 690;   // fisken under fönstret, så att apan syns
const FISKX = S => CX12(47.94) - 20 * (S - 47.94) + 420 * (1 - del(46.0, 47.7, S));
const FISK13 = S => UR.x + (960 + (FISKX(50.1) - CX12(50.1)) * Z12 - 960) / 1.45 - 150 * (S - 50.1);
const blick = (S, x) => klm((x - fonsterMitt(urLage(S))[0]) / 420, -1, 1);
// 11: halvnära. "turkost" 44,00: apan tittar åt vänster, leoparden åt höger (tyst takt); "här" 45,76: apan pekar åt höger
function b11(S) {
  const u = urLage(S), [fx, fy] = fonsterMitt(UR); kam(...glid(S, 40.6, 5.2, [1.45, UR.x, UR.y + 30], [2.05, fx - 60, fy + 20])); revBak(S); const k = del(43.8, 44.2, S) * (1 - del(45.4, 45.7, S)), pk = del(45.55, 45.85, S);   // glider in mot apan som letar (D3)
  let f = mim(FON, S, [[0, 'glad'], [43.6, 'nyfiken'], [45.6, 'jatteglad']]); f = { ...f, titt: [mix(f.titt ? f.titt[0] : 0, -14, k) + 12 * pk, 0] };
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f, p: { rikt: -0.5 * k + 0.4 * pk, armar: [0, 40 * pk], luta: 2 * pk } }, nalle: NALLE(S, { titt: [k, 0] }) });
  revFram(S);
}
// 12: helbild. "fisk" 47,94: papegojfisken mitt i bild, glittrar; "förbi" 49,58: förbi stora fönstret och ut till vänster. Apan följer den.
function b12(S) {
  const u = urLage(S, { x: UX12(S) }); kam(Z12, CX12(S), 560); revBak(S); const x = FISKX(S), b = klm((x - fonsterMitt(u)[0]) / 220, -1, 1);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'nyfiken'], [47.9, 'jatteglad'], [49, 'glad']]), titt: [14 * b, 10] }, p: { rikt: 0.5 * b, upp: -0.3 } }, nalle: NALLE(S, { titt: [b, .5] }) });
  fisk(F(), x, FISKY + 10 * Math.sin(S * 1.3), 130, S, { glad: S > 47.9 && S < 48.8 ? 1 : 0 });
  revFram(S); ra(R(), 'glitter', glans(S, 47.94, x, FISKY, 130, 95, 8, 1.1));
}
// 13: halvnära. "turkost" 52,22: båda tittar runt; "där" 54,12: leoparden tittar upp. Fisken simmar ut till vänster.
function b13(S) {
  const u = urLage(S); kam(...glid(S, 50.2, 4.2, [1.45, UR.x, UR.y + 30], [1.8, UR.x - 70, UR.y - 10])); revBak(S); const ro = Math.sin(Math.PI * klm((S - 52.0) / 1.6) * 2) * del(52, 52.3, S) * (1 - del(53.5, 53.8, S)), upp = del(53.9, 54.2, S);
  if (FISK13(S) > -200) fisk(F(), FISK13(S), FISKY + 10 * Math.sin(S * 1.3), 170, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'glad'], [52, 'nyfiken']]), titt: [14 * ro, -10 * upp] }, p: { rikt: .5 * ro, upp: .4 * upp } }, nalle: NALLE(S, { titt: [-ro, -1.1 * upp] }) });
  revFram(S);
}
// 14: halvnära maneten över tornet. "manet" 55,76: maneten guppar ner i bild och glittrar; "guppar" 57,20 och "så" 58,04: ett gupp per ord
const MAN = S => { const ner = del(55.2, 55.9, S); return [UR.x + 300, mix(-260, 150, ner) + 46 * bula(S, 57.1, 0.6) + 46 * bula(S, 57.95, 0.6)]; };
function b14(S) {
  const u = urLage(S); kam(1.6, u.x + 40, 300); revBak(S); const [mx, my] = MAN(S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'nyfiken'], [55.8, 'jatteglad']]), titt: [4, -14] }, p: { upp: .7 } }, nalle: NALLE(S, { titt: [.6, -1.2] }) });
  manet(F(), mx, my, 240, S, { fas: S * 2.2, glad: S > 55.8 && S < 56.6 ? 1 : 0 });
  revFram(S); ra(R(), 'glitter', glans(S, 55.76, mx, my, 150, 170, 8, 1.1));
}
// 15: närbild apan. "dyka" 61,14: apan nickar mot barnet och väntar (glatt läte i pausen)
function b15(S) {
  const u = urLage(S); narStor(u); revBak(S); const n = Math.sin(Math.PI * 2 * klm((S - 61.1) / 0.9)) * del(61.05, 61.2, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: mim(FON, S, [[0, 'glad'], [60.2, 'nyfiken'], [61.1, 'jatteglad'], [62, 'glad']]), p: { upp: -0.35 * n, luta: 2 * n } }, nalle: NALLE(S) });
  revFram(S);
}
// 16: halvnära. "er" 63,48: nosen tippar ner; 3 64,46 · 2 65,44 · 1 66,62: klistermärken, ubåten sjunker ett steg per siffra och ljuset blir blåare
const TRE16 = [64.46, 65.44, 66.62];
const steg16 = S => TRE16.reduce((a, t0) => a + del(t0 - 0.05, t0 + 0.35, S), 0);
function b16(S) {
  const st = steg16(S), u = urLage(S, { y: UR.y + 36 * st, rot: -2 + 9 * del(63.3, 63.7, S) }); kam(...glid(S, 62.2, 4.5, [1.45, UR.x, UR.y + 30], [1.7, UR.x, UR.y + 60])); revBak(S, { djup: .1 * st });
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: mim(FON, S, [[0, 'glad'], [63.4, 'ivrig']]), p: { armar: [50, 50] } }, nalle: NALLE(S) });
  revFram(S, { djup: .1 * st }); const [px, py] = ubSak(u, UF.peri); ra(R(), 'blubb', TRE16.map(t0 => stigBubbla(S, t0, px + 10, py - 10, 22, { liv: 0.9, upp: 160 })).join(''));
}
kor({ fran: 40.4, till: 66.7, over: S => S > 62.2 ? tre21(S, TRE16) : '',   // står kvar in i refrang2 och poppar på blubbarna där
  bilder: [[40.4, b11], [46.0, b12], [50.1, b13], [54.5, b14], [58.3, b15], [62.2, b16]],
  ljud: [ef(40.4, 'sus/sus-1', 0.5, { langd: 26.3, loop: true, fadeIn: 0, fade: 0.05 }), ef(47.94, 'pling/pling-3', 0.8), ef(55.76, 'pling/pling-4', 0.8), ef(57.2, 'blubb/blubb-2', 0.35), ef(58.04, 'blubb/blubb-3', 0.35),
    ef(61.5, 'lamm-ah/lamm-ah-1', 0.6), ...TRE16.map((t, i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45))] });
