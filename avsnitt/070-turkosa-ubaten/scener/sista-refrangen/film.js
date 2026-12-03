// 070 scen "sista-refrangen": storyboard-v3 bild 29–35, sångtid 100,9–129,9 (sång v2). Börjar direkt i långa revet: kritsvepet från discot
// läggs i satt-ihop.sh över 100,9–102,5, så de första 1,6 s är lugna. Slutar med samlingens fyra märken i raden överst (hejda tar över dem).
// Ordtiderna: whisper (rader.txt, ord.json) jämförda med ljudets ansatser (2026-12-03), inte kontrollerade i örat.
const v2S = t => varpTid(VARP['sista-refrangen'], t);   // sång v4 → scenens v2-tid
const NER29 = [103.25, 103.53, 103.81, 104.08];
// v4: "djupt" ×3 (125,6 · 126,09 · 126,58) = DJ30, "blubb" ×3 (127,02 · 127,48 · 127,94) = BL30, klippet till bild 33 före "ner" 128,32
const DJ30 = [105.2, 105.75, 106.3], BL30 = [106.85, 107.3, 107.75];
const NER31 = [107.97, 108.25, 108.52], BL31 = [109.62, 110.19, 110.73], TURK31 = 111.2;
const NER32 = [112.4, 112.67, 112.95], TURK32 = 114.05, RUNT32 = 115.6;
const NER33 = [116.83, 117.1, 117.38], LAND = 117.62;
const SLUT = 118.5, LYFT = 120.15, SPRICK = 121.3;
// Sång v4 räknar upp sakerna snabbare ("Fisken! Korallen! Musslan! Stenen!" 0,7 s isär): märkena kommer 0,7–0,9 s isär (v2: 122,05 · 123,45 · 125,7 · 127,9).
// Bilderna: fisk, korall (turkorall, 2026-12-03; förut krabba), snäcka (sjungs "mussla") och stenen (ädelsten).
const SAML = [[122.05, LAG + 'saker/fisk.png', 615 / 803], [122.73, LAG + 'saker/korall-turkos.png', 323 / 291],
  [123.59, '/assets/rekvisita/snacka-turkos/cut/snacka-turkos.png', 903 / 997], [124.28, LAG + 'saker/sten.png', 520 / 600]];
const RAD4 = i => [960 + 290 * (i - 1.5), 540];   // raden mitt i bild (Sanna 2026-12-03: "no boat just stickers in center"; förut överst, 630 + 220 i, 140)   // samma i hejda
const ALLT = v2S(137.21), TURK_A = v2S(138.11);   // "Allt är turkos, turkos!" (v4 137,21 · 138,11)   // samma rad som hejda (MARKEN/RAD4 där), d 170

// Resan stannar när ubåten landar på sanden (bild 33) och står still i bubblan (34); i samlingen (35) börjar den åka igen.
const FARTK = s => 1 - del(LAND - 0.35, LAND, s) * (1 - del(SPRICK + 0.6, SPRICK + 2.6, s));
const STOPP = (() => { const a = LAND - 0.4, b = SPRICK + 2.7, n = 400, d = (b - a) / n, c = [0]; for (let i = 0; i < n; i++) c.push(c[i] + (1 - FARTK(a + (i + .5) * d)) * d); return { a, b, d, c }; })();
const panX = S => { const { a, b, d, c } = STOPP; if (S <= a) return panS(S); const i = Math.min(c.length - 1, Math.floor((S - a) / d)); return panS(S) - FART * c[i]; };   // panS i verklig tid (kit.js), stoppet dras av
const propA = S => 360 * panX(S) / FART;   // propellern snurrar när ubåten åker

// En bild i revet: bakgrunden, ubåten, (bak/fram: html bakom och framför ubåten i figurlagret), korallerna framför. Kameran sätts av bilden.
function rev(S, u, o = {}) {
  const pan = o.pan ?? panX(S); revLangBak(S, pan, { stjarna: o.stjarna });
  if (o.bak) ra(F(), 'bak', o.bak);
  if (o.saker) o.saker();
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propA(S), surr: o.surr ?? 1, alma: o.alma || ALMA(S, [[0, 'glad']]), nalle: o.nalle || NALLE(S) });
  if (o.fram) ra(F(), 'fram', o.fram);
  if (o.botten) o.botten(pan); else revLangFram(S, pan);
}
// Bubblor i en ring runt (cx, cy): bak = halvan bakom ubåten (övre), fram = nedre. v = vinkeln, n bubblor.
function ring(S, t0, cx, cy, rx, ry, r, n = 8, varv = 1.6) {
  const k = pop((S - t0) / 0.3), v0 = (S - t0) * 2 * Math.PI / varv; let bak = '', fram = '';
  if (S < t0) return { bak, fram };
  for (let i = 0; i < n; i++) { const v = v0 + i * 2 * Math.PI / n, h = bubbla(cx + rx * Math.cos(v), cy + ry * Math.sin(v), r * (0.8 + 0.4 * hash(i)) * k);
    if (Math.sin(v) < 0) bak += h; else fram += h; }
  return { bak, fram };
}
const ojaNer = (S, tider, d = 0.3) => tider.reduce((a, t0) => a + bula(S, t0 - 0.05, d), 0);

// 29: helbild långa revet. Lugnt först (kritsvepet), småfiskarna simmar förbi. "ner" ×4 (103,25–104,08): ubåten glider ner uppifrån, ett steg per ner.
const steg = (S, tider, a, b, d = 0.22) => mix(a, b, tider.reduce((s, t0) => s + del(t0 - 0.04, t0 - 0.04 + d, S), 0) / tider.length);
function b29(S) {
  // Ubåten sjunker in under 1,35 s (förut 0,55 s, "går för fort", Sanna 2026-12-03).
  kam(1, 960, 540); const in1 = del(101.8, 103.15, S), y = S < 103.15 ? mix(-330, 140, in1) : steg(S, NER29, 140, 500);
  const u = resaLage(S, { y: y - 60, rot: -2 + 10 * (1 - del(103.9, 104.6, S)) });
  rev(S, u, { saker: () => stim(F(), S, 2050 - 150 * (S - 100.9), 520, .8), alma: ALMA(S, [[0, 'glad'], [103.2, 'jatteglad']]) });
  const [px, py] = ubSak(u, [-470, 60]); ra(R(), 'blubb', NER29.map((t0, i) => stigBubbla(S, t0, px, py - 10 * i, 14 + 4 * (i % 2), { liv: 0.9, upp: 170 })).join(''));
}
// 30: utsnitt B. "djupt" ×3: ubåten tar ett steg djupare per ord (kameran följer, så revet stiger) med nosen lite ner.
// "blubb" ×3: en bubbla per blubb runt fönstret, apan säger o. Fisken, krabban, snäckan och sjöhästen åker med till höger om ubåten.
const BP30 = [[-.9, -.95], [1.05, -.7], [1.15, .55]];
function b30(S) {
  const u = resaLage(S, { y: UR.y + 60 + steg(S, DJ30, 0, 70, 0.3), rot: -2 + 4 * ojaNer(S, DJ30, 0.35) }), [fx, fy] = fonsterMitt(u); kam(RESA_Z, fx + 150, fy - 10);
  const R0 = 150, rb = 20, o = Math.max(...BL30.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const bubb = BL30.map((t0, i) => S < t0 - 0.03 ? '' : bubbla(fx + R0 * BP30[i][0] + 6 * Math.sin(S * 3 + i), fy + R0 * BP30[i][1] - 30 * (S - t0), rb * pop((S - t0 + 0.03) / 0.25))).join('');
  rev(S, u, { fram: bubb, alma: { f: { ...oMun(mim(FON, S, [[0, 'glad'], [BL30[0] - 0.1, 'jatteglad']]), o), titt: [10, 0] }, p: { rikt: .2 } }, nalle: NALLE(S, { titt: [.5, 0], mun: .5 * o }),
    saker: () => { turkorall(F(), fx + 360, fy - 135 + 10 * Math.sin(S * 2), 120, S); sten(F(), fx + 270, fy + 40, 120, S);
      fisk(F(), fx + 430, fy + 75 + 8 * Math.sin(S * 1.3), 75, S); snacka(F(), fx + 380, fy + 170, 70, S, { rot: -8 }); } });
  ra(O(), 'fartbubblor', fartbubblor(S, RESA_Z, .5));
}
// 31: utsnitt C, närbild apan. Nickar på varje "ner" (107,97 · 108,25 · 108,52); o-mun på blubbarna (109,62 · 110,19 · 110,73); "turkos" 111,2: glitter runt fönstret.
function b31(S) {
  const u = resaLage(S), [fx, fy] = fonsterMitt(u), r = fonsterR(u); resaKam(u, NARA_Z);
  const n = klm(ojaNer(S, NER31, 0.28)), nl = klm(ojaNer(S, NER31.map(t => t + 0.08), 0.3)), o = Math.max(...BL31.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const f0 = mim(FON, S, [[0, 'glad'], [TURK31 - 0.1, 'jatteglad']]), f = { ...oMun(f0, o), titt: [(f0.titt || [0, 0])[0], (f0.titt || [0, 0])[1] + 5 * n] };
  rev(S, u, { alma: { f, p: { nick: [n, nl], strack: -0.012 * n } }, nalle: { ...NALLE(S), mun: .5 * o } });
  ra(R(), 'blubb', BL31.map((t0, i) => puff(S, t0 - 0.15, fx + r * .4 * (hash(i) - .5), fy + r * 1.1, 3, 10, { liv: 0.9, upp: 110, sprid: 3 })).join('') + glans(S, TURK31, fx, fy, r * 1.25, r * 1.25, 10, 1.1));
  ra(O(), 'fartbubblor', fartbubblor(S, NARA_Z, .4));
}
// 32: helbild. "ner" ×3 (112,4–112,95): ett steg ner per ner. De fyra sakerna simmar med i ett led framför ubåten; "turkos" 114,05: alla glittrar.
// "runt" 115,6: bubblorna går i en ring förbi glaset, leoparden blinkar.
const LED = [['fisk', 1250, 470, 120], ['korall', 1440, 380, 150], ['snacka', 1620, 520, 105], ['sten', 1790, 420, 140]];
function b32(S) {
  kam(1, 960, 540); const u = resaLage(S, { y: steg(S, NER32, 380, 500) - 60 }), [fx, fy] = fonsterMitt(u), gl = S > TURK32 - 0.05 && S < TURK32 + 0.8 ? 1 : 0;
  const pos = LED.map(([n, x, y, h], i) => [n, x + 10 * Math.sin(S * .9 + i), y + 12 * Math.sin(S * 1.4 + i * 1.7), h]);
  const rg = ring(S, RUNT32, fx, fy, 125, 85, 13, 8, 1.4), bl = S > RUNT32 + 0.1 && S < RUNT32 + 0.3 ? 1 : 0;
  rev(S, u, { bak: rg.bak, fram: rg.fram, alma: { f: { ...mim(FON, S, [[0, 'glad'], [TURK32 - 0.1, 'jatteglad']]), titt: [12, -2] }, p: { rikt: .3 } }, nalle: NALLE(S, { titt: [.6, 0], blink: bl }),
    saker: () => pos.forEach(([n, x, y, h]) => n === 'fisk' ? fisk(F(), x, y, h, S, { glad: gl }) : n === 'korall' ? turkorall(F(), x, y, h, S, { glad: gl })
      : n === 'snacka' ? snacka(F(), x, y, h, S, { glad: gl, rot: -6 }) : sten(F(), x, y, h, S, { glad: gl })) });
  ra(R(), 'glitter', pos.map(([n, x, y, h], i) => glans(S, TURK32 + .05 * i, x, y, h * (n === 'sten' ? .7 : .8), h * .7, 8)).join(''));
}
// 33: utsnitt B, kameran följer ner. "ner" ×3 (116,83 · 117,1 · 117,38): ubåten sjunker ett steg per ner och landar på sanden 117,62 med en liten sandpuff.
const VILA_Y = 738;   // skrovets botten på sanden (SAND 959)
const ubVila = S => ({ ...UR, x: UR.x + 40, k: UR.k, y: VILA_Y, rot: -0.5 + 0.3 * Math.sin(S * .8) });
function sandpuff(S, t0, x, y, b = 230) { const u = (S - t0) / 0.8; if (u < 0 || u > 1) return '';
  return Array.from({ length: 14 }, (_, i) => { const s = i % 2 ? 1 : -1, q = hash(i + 3), d = (60 + b * q) * ease(u), X = x + s * (b * .55 + d), Y = y - (20 + 70 * hash(i + 9)) * Math.sin(Math.PI * Math.min(1, u * 1.3)) * (0.5 + q * .5);
    return `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1((10 + 12 * hash(i + 5)) * (1 - u * .6))}" fill="#F1DDB0" opacity="${f1(.85 * (1 - u))}"/>`; }).join(''); }
// På sanden (33–34) står korallerna framför bara vid sidorna, så att de aldrig täcker fönstren (långa revets korallrad la en korall mitt framför apan).
const PSTOPP = () => panX(LAND + 3);
const bottenFram = S => pan => { const d = (pan - PSTOPP()) * 1.3; korall(R(), S, 'solfjader', 230 - d, 1095, 1.2, .5); korall(R(), S, 'sjogras-2', 1330 - d, 1095, .9, 3.5);
  korall(R(), S, 'korall-orange', 1520 - d, 1100, 1.2, 4.5); korall(R(), S, 'hjarnkorall', 1760 - d, 1095, 1.0, 5.5); };
const SKATT = (S, pan) => [1180 - (pan - panX(LAND + 3)), 1000];   // snäckans och sjöstjärnans plats på sanden (följer sanden)
function b33(S) {
  const yy = S < LAND ? steg(S, NER33, 560, VILA_Y + 20, 0.25) : VILA_Y, k = S < LAND ? 1 - del(NER33[2], LAND, S) : 0;
  const v = ubVila(S), u = { ...v, y: S < LAND ? Math.min(VILA_Y, yy + 8 * Math.sin(S * 1.3) * k) : VILA_Y, rot: mix(-0.5, -2 + 1.2 * Math.sin(S * 1.3 + 1), k) };
  const [fx, fy] = fonsterMitt(u), pan = panX(S); kam(RESA_Z, fx + 150, Math.min(fy + 70, 855));
  const [sx] = SKATT(S, pan), bot = ubSak(u, [0, 370]);
  rev(S, u, { pan, stjarna: false, botten: bottenFram(S), alma: ALMA(S, [[0, 'glad'], [LAND, 'jatteglad']]), saker: () => { sjostjarna(F(), S, sx + 300, 1000, 110); snacka(F(), sx, 990, 80, S, { rot: -4 }); } });
  ra(R(), 'puff', sandpuff(S, LAND - 0.04, bot[0], 962));
  ra(O(), 'fartbubblor', fartbubblor(S, RESA_Z, .5 * (1 - del(NER33[0], LAND, S))));
}
// 34: halvnära, överraskning 3. Ubåten lyfter lite från sanden när jättebubblan bildas; "turkos" 118,5: bubblan sluter sig runt ubåten (två bågar möts överst);
// "ubåt" 120,15: den lyfter mjukt mot ljuset, apan jublar med kawaiiögon (3 av 3). Spricker 121,3 (bild 35).
const lyft = S => -105 * del(118.15, 118.6, S) - 150 * del(LYFT - 0.1, LYFT + 0.9, S) * (1 - del(SPRICK + 0.05, SPRICK + 1.6, S)) + 10 * Math.sin((S - LYFT) * 2.2) * del(LYFT, LYFT + 0.5, S) * (S < SPRICK);
const JB_R = 320;
function jattebubbla(S, x, y, r) {
  if (S > SPRICK + 0.6) return ''; const k = del(118.15, SLUT, S), C = 2 * Math.PI * r, L = C / 2 * k, sp = del(SPRICK, SPRICK + 0.25, S);
  if (S >= SPRICK) {   // spricker: ringen växer lite och blir droppar och glitter
    const R1 = r * (1 + .15 * sp); return Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 2 * Math.PI, d = R1 + 120 * klm((S - SPRICK) / .6);
      return `<circle cx="${f1(x + Math.cos(a) * d)}" cy="${f1(y + Math.sin(a) * d + 160 * (S - SPRICK) ** 2)}" r="${f1(12 * (1 - klm((S - SPRICK) / .6)))}" fill="#BFF3EC" stroke="#fff" stroke-width="4"/>`; }).join('') + glans(S, SPRICK, x, y, r, r, 12, 1); }
  const bage = (sv) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="${f1(L)} ${f1(C)}" transform="rotate(90 ${f1(x)} ${f1(y)}) ${sv ? `scale(1 -1) translate(0 ${f1(-2 * y)})` : ''}"/>`;
  const fyll = del(SLUT - 0.15, SLUT + 0.3, S);
  return `<g filter="url(#vaxi)"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#5FE0CF" opacity="${(.22 * fyll).toFixed(3)}"/>${bage(0)}${bage(1)}
    <path d="M${f1(x - r * .62)} ${f1(y - r * .38)}A${f1(r * .72)} ${f1(r * .72)} 0 0 1 ${f1(x - r * .12)} ${f1(y - r * .72)}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity="${(.9 * fyll).toFixed(3)}"/>
    <circle cx="${f1(x + r * .55)}" cy="${f1(y - r * .5)}" r="${f1(r * .06)}" fill="#fff" opacity="${(.9 * fyll).toFixed(3)}"/></g>`;
}
function b34(S) {
  const v = ubVila(S), u = { ...v, y: VILA_Y + lyft(S), rot: mix(-0.5, -2, del(118.15, 118.6, S)) }, h = del(LYFT - 0.2, LYFT + 0.1, S), c = ubSak(u, [0, 0]);
  kam(1.4, c[0], 615 + 0.85 * (lyft(S) + 105)); const [sx] = SKATT(S, panX(S));
  rev(S, u, { stjarna: false, botten: bottenFram(S), alma: { f: mim(FON, S, [[0, 'jatteglad'], [118.4, 'forvanad'], [118.9, 'jatteglad'], [LYFT - 0.1, 'kawaii']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } },
    nalle: NALLE(S, { titt: [0, -.6] }), saker: () => { sjostjarna(F(), S, sx + 300, 1000, 110); snacka(F(), sx, 990, 80, S, { rot: -4 }); } });
  const bot = ubSak({ ...u, y: VILA_Y }, [0, 370]);
  ra(R(), 'bubblan', sandpuff(S, 118.15, bot[0], 962, 180) + jattebubbla(S, c[0], c[1] - 20, JB_R) + glans(S, LYFT, c[0], c[1] - 20, JB_R + 10, JB_R + 10, 10, 1.1));
}
// 35: halvnära, samlingen. Jättebubblan spricker med glitter 121,3 och ubåten sjunker mjukt tillbaka och börjar åka igen.
// "fisk" · "korall" · "mussla" · "sten" (SAML): märket poppar upp på sin plats i raden mitt i bild (förut stort mitt i bild och upp till raden överst).
// den riktiga saken simmar in med märket. Apan och leoparden tittar upp mot varje märke. Märkena står kvar i raden till hejda (RAD4).
function samlingen(S) {
  return SAML.map(([t0, url, hb], i) => { if (S < t0 - 0.2) return ''; const f = del(t0 + 0.9, t0 + 1.4, S), [rx, ry] = RAD4(i);
    return klistermarke(S, { x: rx, y: ry - 24 * bula(S, ALLT + 0.15 * i, 0.45), d: 260, t0, bild: url, hb, skiva: '#D8F5F0', tilt: [-5, 4, -4, 5][i] }); }).join('') + SAML.map((_, i) => glans(S, TURK_A + 0.06 * i, ...RAD4(i), 105, 105, 7)).join('');
}
function b35(S) {
  // Samlingen utan ubåt (Sanna 2026-12-03, "make stickers section less busy, no boat just stickers in center"): från första märket
  // bara vattnet och revet i helbild, och märkena i en rad mitt i bild (samlingen() i over). Före det: jättebubblan spricker vid ubåten.
  if (S > SAML[0][0] - 0.35) { kam(1, 960, 540); const pan = panX(S); revLangBak(S, pan, { stjarna: false }); revLangFram(S, pan); return; }
  const u = urLage(S, { x: 720, y: 640 + 0.7 * lyft(S) }); kam(1.45, 960, 520);
  const ga = (t0) => (S > t0 && S < t0 + 0.8) || (S > TURK_A - 0.05 && S < TURK_A + 0.9) ? 1 : 0;
  const upp = SAML.reduce((a, [t0]) => Math.max(a, bula(S, t0 - 0.1, 1.6)), 0), [t1, t2, t3, t4] = SAML.map(s => s[0]);
  rev(S, u, { alma: { f: { ...mim(FON, S, [[0, 'kawaii'], [SPRICK + 0.1, 'forvanad'], [SPRICK + 0.5, 'jatteglad'], [t1 + 0.9, 'glad'], [t2, 'jatteglad'], [t2 + 0.9, 'glad'], [t3, 'jatteglad'], [t3 + 0.9, 'glad'], [t4, 'jatteglad']]), titt: [10, -16 * upp] }, p: { upp: .4 * upp } },
    nalle: NALLE(S, { titt: [.3, -1.1 * upp] }), saker: () => {
      if (S > t1 - 0.4) fisk(F(), mix(1750, 1480, del(t1 - 0.4, t1 + 0.8, S)) - 6 * Math.max(0, S - t1 - 0.8), 400 + 10 * Math.sin(S * 1.3), 140, S, { glad: ga(t1) });
      if (S > t2 - 0.4) krabba(F(), mix(1800, 1100, del(t2 - 0.4, t2 + 0.8, S)), 690 + 6 * Math.sin(S * 2), 130, S, { fas: S * 2.2, glad: ga(t2) });
      if (S > t3 - 0.4) snacka(F(), mix(1720, 1320, del(t3 - 0.4, t3 + 1.0, S)), 760 + 8 * Math.sin(S * 1.6), 120, S, { rot: -6, glad: ga(t3) });
      if (S > t4 - 0.4) sten(F(), mix(1700, 1500, del(t4 - 0.4, t4 + 1.0, S)), 620, 200, S, { glad: ga(t4) });
    } });
  const c = ubSak(u, [0, 0]); ra(R(), 'bubblan', jattebubbla(S, c[0], c[1] - 20, JB_R));
  ra(O(), 'fartbubblor', fartbubblor(S, 1.45, .35 * del(SPRICK + 0.6, SPRICK + 2.6, S)));
}
// Sång v3: "Sista gången! Tre, två, ett!" (v3 111,15 · 112,2 · 113,25) – märkena står kvar och spricker på "Djupt, djupt, ner" (NER29).
// "Där solen glittrar! (Glittrar!)" 119,24 · 119,8 · 120,5 · 121,0 – solstrålar och glitter över b30 och närbilden b31 (kit solGlitter).
const SOLG3 = [999, 999, 999, 999].map(v2S), TRE_S = [120.9, 121.55, 122.25].map(v2S);   // sång v4: inget solglitter (ingen "solen glittrar"); 3-2-1 i v4-tid (v3: 111,15 · 112,2 · 113,25)
kor({ fran: 100.9, till: 130.3, over: S => (S > TRE_S[0] - 0.3 && S < NER29[2] + 0.5 ? tre21(S, TRE_S, 1230, 230, 240, 220, NER29.slice(0, 3)) : '') + solGlitter(S, SOLG3) + (S > SAML[0][0] - 0.3 ? samlingen(S) : ''),
  bilder: [[100.9, b29], [104.7, b30], [107.8, b31], [112.3, b32], [116.6, b33], [118.2, b34], [SPRICK, b35]],
  ljud: [ef(100.9, 'sus/sus-1', 0.5, { langd: 29, loop: true, fadeIn: 0.6, fade: 0.05 }), ef(102.6, 'swoosh/swoosh-2', 0.3),
    ef(SOLG3[1] - 0.03, 'glitter/glitter-1', 0.4), ...BL30.map(t => ef(t, 'blubb/blubb-1', 0.3, { langd: 0.6, fade: 0.2 })), ef(TURK31, 'pling/pling-1', 0.5), ef(TURK31 + 0.02, 'tindra/tindra-2', 0.4), ef(TURK32, 'tindra/tindra-1', 0.5),
    ef(LAND - 0.03, 'landa-mjuk/landa-mjuk-1', 0.6), ef(LAND, 'sand/sand-1', 0.35),
    ef(118.1, 'swoosh/swoosh-2', 0.35), ef(SLUT, 'plupp/plupp-1', 0.6), ef(LYFT, 'jippi/jippi-4', 0.6), ef(SPRICK, 'pop/pop-2', 0.7), ef(SPRICK + 0.02, 'glitter/glitter-1', 0.45),
    ...SAML.map(([t], i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45)), ...SAML.map(([t], i) => ef(t + 0.05, 'pling/pling-' + (i + 1), 0.7)), ef(TURK_A, 'tindra/tindra-1', 0.45)] });
