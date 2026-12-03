// 070 scen "bubblor2": storyboard-v3 bild 19–22, sångtid 65,7–83,2 (bubbla 3 och 4 i det djupare revet: snäckan och sjöhästen).
// Ubåten åker hela tiden åt höger genom långa revet (resa, panS). Blåare ljus: djup DJ.
const DJ = 0.6;
// "stor" och "stor" på slagen (whisper klumpar ihop dem kring 65,84; ansatserna i sången 66,0 och 66,6), "bubblan" 68,4
const STOR = [66.02, 66.6], VICK19 = 68.35;
const SNACKA = 69.82, TURKOS1 = 71.6, LITEN = 74.85, BUBBLAN4 = 77.0, SJOHAST = 78.36, TURKOS2 = 80.6;
const OMUN = 73.45, LE = 74.01;   // instrumentalt: o-mun och leende på slagen 130 och 131

// 19: resbild, lite vidare än B (z 1,75) så att den stora bubblan ryms bredvid ubåten. Bubblan växer ett steg per "stor",
// nästan lika hög som ubåten (diameter 340 mot ubåtens 455). "bubblan" 68,4: skuggan inuti vickar, sedan stilla takt.
const Z19 = 1.75;
const r19 = S => 70 * pop((S - 65.72) / 0.25) + 50 * pop((S - STOR[0]) / 0.3) + 50 * pop((S - STOR[1]) / 0.3);
const vick19 = S => S > VICK19 && S < VICK19 + 0.93 ? (S - VICK19) * 1.5 : 0;   // två hela vickningar, slutar i vila
function b19(S) {
  const u = resaLage(S), [fx, fy] = fonsterMitt(u), bx = fx + 380 - 8 * (S - 65.7), by = fy - 40 + 10 * Math.sin(S * 1.6);
  let f = mim(FON, S, [[0, 'glad'], [STOR[0] - 0.05, 'forvanad'], [67.3, 'nyfiken']]); f = { ...f, titt: [13, -3] };
  resa(S, { z: Z19, djup: DJ, alma: { f, p: { rikt: .35 } }, nalle: NALLE(S, { titt: [1, -.3] }), mitt: fragaBubbla(bx, by, r19(S), 'snacka', vick19(S)) });
}

// 20: detalj på botten (kameran stilla, revet glider sakta). "snäcka" 69,82: bubblan spricker, snäckan dalar ner och landar PÅ sanden
// bredvid sjöstjärnan; "turkos" 71,6: glitter och snäckan ler.
const Z20 = 2.4, P20 = S => panS(69.5) + 15 * (S - 69.5), D20 = S => 15 * (S - 69.5);   // D20: hur långt botten glidit
const STJ = [840, 1012, 130], LAND = [1060, 1032], SH = 110, FALL = [SNACKA + 0.05, 71.1];
const B20 = S => [1050, mix(790, 760, del(69.5, SNACKA, S))];
function snackaLage(S) {
  const [bx, by] = B20(SNACKA), k = del(...FALL, S), sv = 1 - k;
  const x = mix(bx, LAND[0], k) + 22 * Math.sin((S - SNACKA) * 4.2) * sv, botten = mix(by + SH * .49, LAND[1], k) - 12 * Math.abs(damp(S, FALL[1], 13, 7));
  return [x - D20(S), botten - SH * .49, 12 * Math.sin((S - SNACKA) * 4.2 + .6) * sv];
}
function b20(S) {
  kam(Z20, 1000, 860); revLangBak(S, P20(S), { djup: DJ, stjarna: false });
  sjostjarna(P(), S, STJ[0] - D20(S), STJ[1], STJ[2]);
  const [bx, by] = B20(S), r = 110; let h = '';
  if (S < SNACKA) h += fragaBubbla(bx - D20(S), by, r, 'snacka', S > 69.6 ? (S - 69.6) * 1.2 : 0);
  if (S >= SNACKA) { const [x, y, rot] = snackaLage(S); snacka(F(), x, y, SH * pop((S - SNACKA) / 0.25), S, { rot, glad: S > TURKOS1 && S < TURKOS1 + 1.1 ? 1 : 0 }); }
  ra(R(), 'djup20', `<rect x="-100" y="-100" width="2120" height="1300" fill="#1C3F9E" opacity="${(.38 * DJ).toFixed(3)}" style="mix-blend-mode:multiply"/>`);   // inga koraller framför i detaljen, de skymde snäckan
  h += sprickBubbla(S, SNACKA, bx - D20(SNACKA), by, r);
  // sandpuff när snäckan landar
  const q = (S - FALL[1]) / 0.6; if (q > 0 && q < 1) h += [-1, -.5, .5, 1].map((d, i) => `<circle cx="${f1(LAND[0] - D20(S) + d * (60 + 50 * q))}" cy="${f1(LAND[1] - 6 - 18 * q * (1 - q) * (2 - Math.abs(d)))}" r="${f1(6 * (1 - q))}" fill="#F3DDB0" opacity="${f1(1 - q)}"/>`).join('');
  const [sx, sy] = S > 71 ? snackaLage(S) : [0, 0]; h += glans(S, TURKOS1, sx, sy, 95, 80, 8, 1.1);
  ra(R(), 'b20', h);
}

// 21: närbild apan (C) som glider in mot stora fönstret. Instrumentalt: o-mun på slaget, sedan ett leende mot barnet.
// "liten" 74,85: en pytteliten bubbla stiger upp framför glaset; "bubblan" 77,0: apan kisar och tittar nära. Sedan glider bubblan åt höger.
const ZD = 3.9, RT = 27;
const tiny21 = (S, fx, fy, R) => { const k = del(LITEN, 76.4, S), ut = del(77.45, 77.9, S);
  return [fx + R * .92 + 8 * Math.sin((S - LITEN) * 2.4) * (1 - k) + 40 * ut, mix(fy + R * 2.6, fy - R * .3, k) + 3 * Math.sin(S * 2.1)]; };
function b21(S) {
  const u = resaLage(S), [fx, fy] = fonsterMitt(u), R = fonsterR(u), z = mix(NARA_Z, ZD, del(74.6, 76.9, S)), [tx, ty] = tiny21(S, fx, fy, R);
  const o = del(OMUN - 0.1, OMUN + 0.1, S) * (1 - del(LE - 0.15, LE + 0.05, S)), kis = del(BUBBLAN4 - 0.1, BUBBLAN4 + 0.2, S);
  let f = mim(FON, S, [[0, 'glad'], [OMUN - 0.1, 'forvanad'], [LE - 0.1, 'jatteglad'], [LITEN + 0.2, 'nyfiken']]);
  const ser = del(LITEN + 0.1, LITEN + 0.5, S);
  f = { ...oMun(f, o), titt: [mix(0, 12, ser), mix(o * 8, -2, ser)], lock: [.45 * kis, .45 * kis], bryn: Math.max(f.bryn || 0, kis), brynY: [8 * kis, 8 * kis] };
  resa(S, { z, djup: DJ, alma: { f, p: { rikt: .3 * ser, luta: 4 * kis, upp: .12 * kis } }, nalle: NALLE(S, { titt: [ser, .2] }), fart: .7,
    mitt: S > LITEN ? fragaBubbla(tx, ty, RT * pop((S - LITEN) / 0.3), 'sjohast', S > BUBBLAN4 - 0.2 ? (S - BUBBLAN4 + 0.2) * 1.2 : 0) : '' });
}

// 22: resbild B. Bubblan glider bort från ubåten; "sjöhäst" 78,36: den spricker och sjöhästen guppar fram upprätt;
// "turkos" 80,6: glitter; på slagen guppar den runt till höger om fönstret. Sista sekunden lugn (kritsvepet 82,3).
const H22 = 230;
const bub22 = (S, fx, fy) => [fx + mix(230, 315, del(77.9, SJOHAST, S)), fy - 30 + 6 * Math.sin(S * 2)];
function hastLage(S, fx, fy) {
  const lugn = 1 - del(81.6, 82.3, S), fas = Math.PI / 2 * takt(S), a = del(SJOHAST + 0.6, SJOHAST + 1.4, S) * lugn;
  return [fx + 315 + 26 * Math.sin(fas / 2) * a, fy - 30 + 22 * Math.cos(fas / 2) * a - 16 * gupp(S) * a];
}
function b22(S) {
  const u = resaLage(S), [fx, fy] = fonsterMitt(u), [bx, by] = bub22(S, fx, fy), [hx, hy] = hastLage(S, fx, fy);
  let f = mim(FON, S, [[0, 'nyfiken'], [SJOHAST - 0.05, 'forvanad'], [SJOHAST + 0.6, 'jatteglad'], [81.3, 'glad']]); f = { ...f, titt: [13, -2] };
  let m = S < SJOHAST ? fragaBubbla(bx, by, RT * 1.15, 'sjohast', S * .8) : '';
  resa(S, { z: RESA_Z, djup: DJ, alma: { f, p: { rikt: .35 } }, nalle: NALLE(S, { titt: [1, -.2] }), mitt: m });
  if (S >= SJOHAST) sjohast(F(), hx, hy, H22 * pop((S - SJOHAST) / 0.35), S, { glad: (S > SJOHAST + 0.2 && S < SJOHAST + 1.2) || (S > TURKOS2 && S < TURKOS2 + 1.1) ? 1 : 0 });
  ra(R(), 'b22', sprickBubbla(S, SJOHAST, ...bub22(SJOHAST, fx, fy), RT * 1.15) + glans(S, TURKOS2, hx, hy, 95, 150, 8, 1.1));
}

kor({ fran: 65.7, till: 83.2,
  bilder: [[65.7, b19], [69.5, b20], [73.17, b21], [77.9, b22]],
  ljud: [ef(65.7, 'sus/sus-1', 0.5, { langd: 17.5, loop: true, fadeIn: 0, fade: 0.05 }),
    ef(65.72, 'plupp/plupp-1', 0.5), ef(STOR[0], 'plupp/plupp-2', 0.55), ef(STOR[1], 'plupp/plupp-3', 0.6),
    ef(SNACKA - 0.02, 'plopp/plopp-1', 0.7), ef(FALL[1], 'landa-mjuk/landa-mjuk-2', 0.4), ef(TURKOS1, 'pling/pling-3', 0.7),
    ef(OMUN, 'lamm-ooo/lamm-ooo-1', 0.55), ef(LITEN, 'plupp/plupp-4', 0.4),
    ef(SJOHAST - 0.02, 'plopp/plopp-1', 0.7), ef(TURKOS2, 'pling/pling-4', 0.7)] });
