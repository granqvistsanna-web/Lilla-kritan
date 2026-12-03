// 070 scen "bubblor1": storyboard-v3 bild 10–14, sångtid 30,1–52,1 ("Vad finns i bubblan?": fisken och maneten).
// Ordtiderna ur sang-v2/ord.json: "bubbla" 30,85 · "kommer" 33,39 · "bubblan" 37,24 · "fisk" 38,57 · "turkos" 39,63 ·
// "till" 43,08 · "bubblan" 45,44 · "manet" 47,39 · "turkos" 49,01 · "mane(t)" 49,98.
// Ubåten står still i världen och revet glider förbi (resa, panS). Det som följer med ubåten har fast x; det som stannar i vattnet
// glider åt vänster med revets fart (FART px/s).

// Bubbla 1 (fisken): stiger underifrån på "bubbla" och glider fram till stora fönstret, sedan svävar den där med ubåten.
const B1 = S => { const u = resaLage(S), [fx, fy] = fonsterMitt(u), upp = del(30.85, 32.3, S), fram = del(32.0, 34.6, S);
  return [mix(fx + 320, fx + 245, fram) + 10 * Math.sin(S * 1.1), mix(fy + 290, fy - 30, upp) + 8 * Math.sin(S * 1.7)]; };
const R1 = 70, FISK_T = 38.57, FISK_G = 39.63;
// Bubbla 2 (maneten): kommer ner uppifrån på "till" och stannar ovanför tornet, framför nosen.
const B2 = S => { const u = resaLage(S), [fx] = fonsterMitt(u), ner = del(42.95, 44.0, S);
  return [fx + 80 + 8 * Math.sin(S * 1.2), mix(150, 330, ner) + 8 * Math.sin(S * 1.6)]; };
const R2 = 62, MAN_T = 47.39, MAN_G = 49.01;
const vickIdle = S => 0.04 * Math.sin(S * 1.5);
// Apans blick mot en punkt i världen (titt ±14)
const blickMot = (S, [x, y]) => { const [fx, fy] = fonsterMitt(resaLage(S)); return [klm((x - fx) / 160, -1, 1), klm((y - fy) / 160, -1, 1)]; };

// 10: utsnitt B. "bubbla" 30,85: bubblan stiger underifrån och glider mot stora fönstret; "kommer" 33,39: apan följer den med blicken och lutar sig mot glaset.
function b10(S) {
  const [bx, by] = B1(S), [tx, ty] = blickMot(S, [bx, by]), f = del(31.2, 31.6, S), l = del(33.3, 33.9, S);
  const fa = mim(FON, S, [[0, 'glad'], [31.0, 'nyfiken']]);
  resa(S, { alma: { f: { ...fa, titt: [14 * tx * f, 12 * ty * f] }, p: { rikt: .45 * tx * f + .15 * l, luta: 4 * l, x: 10 * l } },
    nalle: NALLE(S, { titt: [.5 * f, .3 * f] }), mitt: S > 30.8 ? fragaBubbla(bx, by, R1 * pop((S - 30.85) / 0.4), 'fisk', vickIdle(S)) : '' });
}
// 11: detalj bubblan (halva bildens höjd), stora fönstret i vänsterkanten. "bubblan" 37,24: skuggan vickar; tyst takt 37,6–38,3.
function b11(S) {
  const [bx, by] = B1(S), Z = 3.7, [tx, ty] = blickMot(S, [bx, by]);
  resa(S, { z: Z, alma: { f: { ...mim(FON, S, [[0, 'nyfiken']]), titt: [14 * tx, 12 * ty] }, p: { rikt: .45 * tx + .15, luta: 4, x: 10 } },
    mitt: fragaBubbla(bx, by, R1, 'fisk', S > 37.2 ? klm(S - 37.2, 0, 0.7) : vickIdle(S)) });
  kam(Z, bx - 80, by + 10);
}
// 12: helbild. "fisk" 38,57: bubblan spricker och papegojfisken simmar ut; "turkos" 39,63: glitter runt fisken.
// Fisken håller jämna steg med ubåten en stund, simmar sedan under stora fönstret och ut till vänster (vänds aldrig). Apan jublar.
const FISK = S => { const [bx, by] = B1(FISK_T), u = Math.max(0, S - 39.9), x = bx - 30 * del(FISK_T, 39.2, S) - 420 * (u - 0.45 * (1 - Math.exp(-u / 0.45)));
  return [x, mix(by, by + 175, del(39.9, 41.0, S)) + 10 * Math.sin(S * 1.3)]; };
function b12(S) {
  const [bx, by] = B1(S), [x, y] = FISK(S), [tx] = blickMot(S, [x, y]), j = del(38.7, 39.1, S) * (1 - del(41.6, 42.2, S)), h = 150 * mix(.55, 1, del(FISK_T, FISK_T + .35, S));
  resa(S, { z: 1.3, alma: { f: { ...mim(FON, S, [[0, 'nyfiken'], [38.6, 'jatteglad'], [41.8, 'glad']]), titt: [14 * tx, 6] }, p: { rikt: .4 * tx, armar: [60 * j, 60 * j], strack: .03 * j, upp: -.2 * j } },
    nalle: NALLE(S, { titt: [klm(tx, -1, 1), .4] }), mitt: S < FISK_T ? fragaBubbla(bx, by, R1, 'fisk', vickIdle(S)) : '' });
  kam(1.3, 1000, 560);
  if (S >= FISK_T && x > -300) fisk(F(), x, y, h, S, { glad: S > 39.6 && S < 40.5 ? 1 : 0 });
  ra(R(), 'glitter', sprickBubbla(S, FISK_T, bx, by, R1) + glans(S, FISK_T, bx, by, R1 * 1.2, R1 * 1.2, 8) + glans(S, FISK_G, x, y, 120, 90, 8, 1.1));
}
// 13: utsnitt B, lite högre så att tornet syns. "till" 43,08: en ny bubbla kommer ner uppifrån över tornet;
// "bubblan" 45,44: leoparden i lilla fönstret tittar upp (närbild lilla fönstret 45,2–46,9, tyst takt).
function b13(S) {
  const [bx, by] = B2(S), [tx, ty] = blickMot(S, [bx, by]), upp = del(45.3, 45.7, S), kz = mix(-290, -320, del(42.8, 45.2, S));
  const mitt = fragaBubbla(bx, by, R2, 'krabba', vickIdle(S)), u = resaLage(S);
  if (S < 45.2) { resa(S, { dy: kz, alma: { f: { ...mim(FON, S, [[0, 'glad'], [43.2, 'nyfiken']]), titt: [14 * tx * del(43.1, 43.5, S), 12 * ty * del(43.1, 43.5, S)] }, p: { upp: .5 * del(43.3, 43.9, S) } }, nalle: NALLE(S, { titt: [.3, -.4 * del(43.4, 44, S)] }), mitt }); return; }
  resa(S, { z: 4.4, alma: ALMA(S, [[0, 'nyfiken']], { upp: .5 }), nalle: NALLE(S, { titt: [.5 * upp, -1.1 * upp] }), mitt });
  narLiten(u);
}
// 14: halvnära maneten över tornet. "manet" 47,39: bubblan spricker och maneten guppar ut; "turkos" 49,01: glitter; ett gupp på "mane(t)" 49,98;
// sedan instrumentalt: apan jublar mot barnet.
const MAN = S => { const [bx, by] = B2(MAN_T), g = 34 * bula(S, 47.45, 0.6) + 30 * bula(S, 49.95, 0.6);
  return [bx - 15 * del(48.0, 52, S), by + 10 * del(MAN_T, 48.2, S) + g]; };
function b14(S) {
  const [bx, by] = B2(S), [mx, my] = MAN(S), j = del(50.6, 50.95, S), [tx, ty] = blickMot(S, [mx, my]), h = 150 * mix(.55, 1, del(MAN_T, MAN_T + .35, S));
  const titt = S < 50.6 ? [14 * tx, 12 * ty] : [0, 0];   // tittar på maneten, sedan rakt fram mot barnet
  resa(S, { z: 1.6, alma: { f: { ...mim(FON, S, [[0, 'nyfiken'], [47.4, 'jatteglad'], [48.6, 'glad'], [50.6, 'jatteglad']]), titt }, p: { upp: .6 * (1 - j), armar: [65 * j, 65 * j], strack: .03 * j, oron: [-6 * j, -6 * j] } },
    nalle: NALLE(S, { titt: [.6, -1.2 * (1 - j)] }), mitt: S < MAN_T ? fragaBubbla(bx, by, R2, 'krabba', vickIdle(S)) : '' });
  const u = resaLage(S); kam(1.6, u.x + 80, 470);
  if (S >= MAN_T) krabba(F(), mx, my, h, S, { fas: S * 2.2, glad: (S > 47.4 && S < 48.2) || (S > 49.0 && S < 49.8) ? 1 : 0 });
  ra(R(), 'glitter', sprickBubbla(S, MAN_T, bx, by, R2) + glans(S, MAN_T, bx, by, R2 * 1.2, R2 * 1.2, 8) + glans(S, MAN_G, mx, my, 85, 100, 8, 1.1));
}
// Sång v3: "Håll i er! Tre, två, ett!" (v3 56,1 · 56,8 · 57,5) – märkena 3-2-1 poppar ett per siffra och spricker innan refrängen.
const v2B = t => varpTid(VARP.bubblor1, t), TRE_B = [56.1, 56.8, 57.5].map(v2B), POPP_B = [57.62, 57.72, 57.82].map(v2B);
kor({ fran: 30.1, till: 52.1, over: S => S > TRE_B[0] - 0.3 ? tre21(S, TRE_B, 330, 230, 270, 250, POPP_B) : '',
  bilder: [[30.1, b10], [36.2, b11], [38.3, b12], [42.8, b13], [46.9, b14]],
  ljud: [ef(30.1, 'sus/sus-1', 0.5, { langd: 22, loop: true, fadeIn: 0, fade: 0.05 }), ef(30.85, 'blubb/blubb-2', 0.35), ef(43.0, 'blubb/blubb-3', 0.35),
    ef(FISK_T, 'plopp/plopp-1', 0.8), ef(FISK_G, 'pling/pling-3', 0.8), ef(39.9, 'lamm-jippi/lamm-jippi-1', 0.6),
    ef(MAN_T, 'plopp/plopp-1', 0.8), ef(MAN_G, 'pling/pling-4', 0.8), ef(50.6, 'lamm-jippi/lamm-jippi-2', 0.6)] });
