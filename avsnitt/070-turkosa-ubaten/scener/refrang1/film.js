// 070 scen "refrang1": storyboard-v2 bild 08–10, sångtid 28,7–40,4 (refräng 1: dyket med bubbelövergången, revet, fiskbågen, närbilden).
const BYT8 = 30.95;      // bubbelväggen täcker bilden och platsen byts strax efter "havet" (30,38), så att dyket syns först (D2)
const BLUBB8 = [31.52, 32.04, 32.54];
// 08: ytan (helbild, djupt i ytan som i 07) → nosen tippar och ubåten dyker → bubbelväggen → revet, ubåten glider ner uppifrån
function b08(S) {
  if (S < BYT8) {
    // tar sats: nosen upp på "Ner" (29,78), sedan nosen ner och ner under ytan på "havet" (30,38), stort plask
    kam(1.15, 1050, 600); strandBak(S); const sats = del(29.45, 29.75, S) * (1 - del(29.85, 30.1, S)), tip = del(29.9, 30.45, S), u = { ...ubLage(S, 72 - 16 * sats + 330 * del(30.0, 30.75, S) ** 1.6), rot: -2 - 6 * sats + 18 * tip };
    const e = strandUb(S, u, { prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'glad'], [29.5, 'jatteglad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFig(S); strandFram(S);
    ra(R(), 'plask', stank(S, 30.1, u.x, YTA, 11, 160) + stank(S, 30.25, u.x + 140, YTA, 7, 110)); return;
  }
  HEL(); revBak(S); const k = del(BYT8, 32.0, S), u = { ...urLage(S), y: mix(-120, UR.y, k) + 6 * gupp(S), rot: mix(14, -2, del(30.9, 31.9, S)) };
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'jatteglad'], [31.4, 'glad']]), nalle: NALLE(S) });
  revFram(S); const [px, py] = ubSak(u, UF.peri);
  ra(R(), 'blubb', BLUBB8.map((t0, i) => stigBubbla(S, t0, px + 10, py - 10, 24 + 6 * i, { liv: 1.3, upp: 300 })).join(''));
}
// 09: halvnära. "simma" 33,50: små gula fiskar simmar in och följer med; de bildar en båge som ubåten glider under på "mig" (34,3)
const BAGE = Array.from({ length: 11 }, (_, i) => { const v = Math.PI * (1 - i / 10); return [Math.cos(v) * 480, -Math.sin(v) * 300 - 120, .75 + .25 * hash(i)]; });
function b09(S) {
  const u = { ...urLage(S), x: UR.x - 60 + 70 * (S - 32.8) }; kam(1.45, UR.x, UR.y + 30); revBak(S);
  const kx = 1350 - 110 * (S - 33.5) - 80 * del(33.9, 34.8, S), ky = u.y + 20;   // bågen glider lugnare (feedback 0:53)
  // fiskarna simmar in från höger (åt vänster, aldrig vända) till sin plats i bågen
  // lugnare och mjukare (Sanna 2026-12-02, feedback 0:53: "too fast, not natural"): en i taget, 1,5 s var, i en liten båge upp och ner på vägen
  BAGE.forEach(([dx, dy, s], i) => { const t0 = 32.85 + i * 0.09, a = del(t0, t0 + 1.5, S), X = mix(1780 + 60 * i, kx + dx, a), Y = mix(ky + dy + 80 * Math.sin(i), ky + dy, a) - 45 * Math.sin(Math.PI * a);
    if (S > t0 - 0.1) smafisk(F(), X, Y + 8 * Math.sin(S * 2 + i), s * 1.05, S, i); });
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'glad'], [33.6, { ...L[FON].param('jatteglad'), titt: [10, -6] }]], { rikt: .2 }), nalle: NALLE(S, { titt: [.6, -.3] }) });
  revFram(S);
}
// 10: närbild stora fönstret. "turkos" 35,76 och 36,80: glitter runt fönsterringen; "färg" 39,54: apan jublar
function b10(S) {
  const u = urLage(S); narStor(u); revBak(S); const h = del(39.3, 39.6, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'glad'], [35.6, 'jatteglad'], [37.6, 'glad'], [39.4, 'jatteglad']], { armar: [70 * h, 70 * h], strack: 0.03 * h, oron: [-6 * h, -6 * h] }), nalle: NALLE(S) });
  revFram(S); const [fx, fy] = fonsterMitt(u), r = fonsterR(u) * 1.22;
  ra(R(), 'glitter', glans(S, 35.76, fx, fy, r, r, 8) + glans(S, 36.80, fx, fy, r, r, 8) + glans(S, 39.54, fx, fy, r * 1.1, r * 1.1, 10, 1.1));
}
kor({ fran: 28.7, till: 40.4, over: S => bubbelvagg((S - (BYT8 - 0.6)) / 1.2),
  bilder: [[28.7, b08], [32.8, b09], [35.0, b10]],
  ljud: [ef(28.7, 'vagor/vagor-2', 1, { langd: 2, fade: 0.6 }), ef(30.1, 'plask-stor/plask-stor-1', 0.8), ef(30.3, 'blubb/blubb-1', 0.6, { langd: 1.4 }), ef(30.7, 'sus/sus-1', 0.5, { langd: 9.7, loop: true, fadeIn: 0.4, fade: 0.05 }),
    ef(33.5, 'swoosh/swoosh-2', 0.35), ef(35.76, 'tindra/tindra-2', 0.5), ef(36.8, 'tindra/tindra-3', 0.5), ef(39.54, 'lamm-jippi/lamm-jippi-1', 0.6)] });
