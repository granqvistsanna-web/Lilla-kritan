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
const SAML = [[122.05, LAG + 'saker/fisk-ansikte.png', 615 / 803], [122.73, LAG + 'saker/korall-turkos.png', 323 / 291],
  [123.59, '/assets/rekvisita/snacka-turkos/cut/snacka-turkos.png', 903 / 997], [124.28, LAG + 'saker/sten.png', 520 / 600]];
const RAD4 = i => [960 + 290 * (i - 1.5), 540];   // raden mitt i bild (Sanna 2026-12-03: "no boat just stickers in center"; förut överst, 630 + 220 i, 140)   // samma i hejda
const ALLT = v2S(137.21), TURK_A = v2S(138.11), TURK_B = v2S(139.04);   // "Allt är turkos, turkos!" (v4 137,21 · 138,11)   // samma rad som hejda (MARKEN/RAD4 där), d 170

// Resan stannar när ubåten landar på sanden (bild 33) och står still i bubblan (34); i samlingen (35) börjar den åka igen.
const FARTK = s => 1 - del(LAND - 0.35, LAND, s) * (1 - del(SPRICK + 0.6, SPRICK + 2.6, s));
// Stoppet räknas i verklig tid (t4), som panS: räknat i scentid gled bakgrunden bakåt medan ubåten stod still (Sanna 2026-12-03, 2:29
// "dont make boat back up"). Räknas först när scenen spelas, eftersom t4 beror på sångens tidtabell (som MX i kit.js).
let STOPP_C = null;
const STOPP = () => STOPP_C ??= (() => { const a = LAND - 0.4, b = SPRICK + 2.7, n = 400, d = (b - a) / n, c = [0]; for (let i = 0; i < n; i++) c.push(c[i] + (1 - FARTK(a + (i + .5) * d)) * (t4(a + (i + 1) * d) - t4(a + i * d))); return { a, b, d, c }; })();
const panX = S => { const { a, d, c } = STOPP(); if (S <= a) return panS(S); const i = Math.min(c.length - 1, Math.floor((S - a) / d)); return panS(S) - FART * c[i]; };   // panS i verklig tid (kit.js), stoppet dras av
const propA = S => 360 * panX(S) / FART;   // propellern snurrar när ubåten åker

// En bild i revet: bakgrunden, ubåten, (bak/fram: html bakom och framför ubåten i figurlagret), korallerna framför. Kameran sätts av bilden.
function rev(S, u, o = {}) {
  const pan = o.pan ?? panX(S); revLangBak(S, pan, { stjarna: o.stjarna, djup: DJUPS, bakom: o.bakom });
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
const DJUPS = 0.6;   // efter stupet i 29 ligger hela sista refrängen djupare (Sanna 3/12 15:57: "going deeper in ocean beyond cliff")
const ojaNer = (S, tider, d = 0.3) => tider.reduce((a, t0) => a + bula(S, t0 - 0.05, d), 0);

// 29: helbild långa revet. Lugnt först (kritsvepet), småfiskarna simmar förbi. "ner" ×4 (103,25–104,08): ubåten glider ner uppifrån, ett steg per ner.
const steg = (S, tider, a, b, d = 0.22) => mix(a, b, tider.reduce((s, t0) => s + del(t0 - 0.04, t0 - 0.04 + d, S), 0) / tider.length);
// Kompisarna (korallen, stenen, fisken, snäckan) åker med på samma plats intill ubåten i 29–33, så att de aldrig poppar in eller ut i ett klipp.
const VANNER = [['korall', 360, -135, 120], ['sten', 270, 40, 120], ['fisk', 430, 75, 75], ['snacka', 380, 170, 70]];
const vanPos = (S, u, utan = []) => { const [fx, fy] = fonsterMitt(u), s = u.k / UR.k;
  return VANNER.filter(v => !utan.includes(v[0])).map(([n, dx, dy, h], i) => [n, fx + dx * s + 6 * s * Math.sin(S * .9 + i), fy + dy * s + 9 * s * Math.sin(S * 1.3 + i * 1.7), h * s]); };
const vanner = (S, u, o = {}) => vanPos(S, u, o.utan).forEach(([n, x0, y, h], i) => { const x = x0 + (o.in ? 900 * (1 - ease(del(o.in + .1 * i, o.in + 1.3 + .1 * i, S))) : 0); const g = { glad: o.glad || 0 };   // o.in: simmar in från höger (30)
  n === 'fisk' ? fisk(F(), x, y, h, S, g) : n === 'korall' ? turkorall(F(), x, y, h, S, g) : n === 'snacka' ? snacka(F(), x, y, h, S, { ...g, rot: -8 }) : sten(F(), x, y, h, S, g); });
// 29 (Sanna 3/12 15:57, 2:17: "remove items from this shot", "maybe going deeper in ocean beyond cliff here"): ubåten åker ut över stupet.
// Djuphålan (Sanna 2026-12-03 kväll, som refrang2 bild 15): den breda plattan (stupPlatta(true)); ubåten väntar vid kanten under "Tre, två, ett",
// glider ut och dyker ner i hålan mot höger på "ner" ×4, och kameran drar sig bakåt så att hålan syns. Inga kompisar här (inte heller i 30–34).
const [KX29] = STUP_KANT, LYKT29 = v2S(122.7);   // lyktan tänds vid kanten (v4 122,7)
const BANA29 = [[100.9, KX29 - 80, 800], [102.3, KX29 + 190, 860], [NER29[0], KX29 + 500, 1250], [NER29[2], KX29 + 760, 1700], [104.7, KX29 + 1000, 2150]];
const u29 = S => { const x = kurva(BANA29, S, 1), y = kurva(BANA29, S, 2), vx = kurva(BANA29, S + .05, 1) - kurva(BANA29, S - .05, 1), vy = kurva(BANA29, S + .05, 2) - kurva(BANA29, S - .05, 2);
  const lut = Math.max(-10, Math.min(16, .35 * Math.atan2(vy, Math.max(1, vx)) * 180 / Math.PI));
  return { x, y: y + 18 * ojaNer(S, NER29, 0.5) + 8 * Math.sin(t4(S) * 1.1), k: UR.k, rot: -2 + lut + 5 * ojaNer(S, NER29, 0.5) + 1.2 * Math.sin(t4(S) * 1.1 + 1) }; };
function b29(S) {
  // kameran går före ner (drama 2 #11), ubåten lite under mitten (3-2-1-märkena uppe till höger), och drar sig bakåt (1,3 → 0,75) när ubåten dyker; lyktan tänds när den glider över kanten (#4)
  const u = u29(S), uf = u29(S + 0.3), z = mix(1.3, 0.75, ease(del(102.3, 103.7, S)));
  stupKam(z, uf.x + 180 * (1 - del(102.3, 103.7, S)) + 100 * del(102.3, 103.7, S), mix(u.y - 70, uf.y - 90, del(101.4, 102.4, S)), DIP_W); stupPlatta(true); stupBotten(S);
  LYKTA = del(LYKT29, LYKT29 + 0.3, S); DJUP_NU = .45 * del(101.2, LYKT29 + .4, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propA(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'glad'], [103.2, 'jatteglad']]), titt: [4, 8 * del(103.1, 104.6, S)] } }, nalle: NALLE(S, { titt: [.2, .5] }) });
  ra(O(), 'fartbubblor', fartbubblor(S, z, .4));
  const [px, py] = ubSak(u, [-470, 60]); ra(R(), 'blubb', NER29.map((t0, i) => stigBubbla(S, t0, px, py - 10 * i, 14 + 4 * (i % 2), { liv: 0.9, upp: 170 })).join(''));
}
// 30: utsnitt B. "djupt" ×3: ubåten tar ett steg djupare per ord (kameran följer, så revet stiger) med nosen lite ner.
// "blubb" ×3: en bubbla per blubb runt fönstret, apan säger o. Fisken, krabban, snäckan och sjöhästen åker med till höger om ubåten.
const BP30 = [[-.9, -.95], [1.05, -.7], [1.15, .55]];
// Sanna 2026-12-03, 2:25: "remove items here, maybe just boat going in ocean in a wave": inga kompisar i 30–34, ubåten gungar
// mjukt upp och ner i en lång havsvåg (ca 2,4 s per våg) och lutar med vågen.
const vag30 = S => Math.sin((S - 104.7) * 2.6);
function b30(S) {
  const vg = del(104.7, 105.3, S), u = resaLage(S, { y: UR.y + 60 + steg(S, DJ30, 0, 70, 0.3) + 34 * vg * vag30(S), rot: -2 + 4 * ojaNer(S, DJ30, 0.35) - 3.5 * vg * Math.cos((S - 104.7) * 2.6) }), [fx, fy] = fonsterMitt(u); kam(RESA_Z, fx + 150, fy - 10);
  const R0 = 150, rb = 20, o = Math.max(...BL30.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const bubb = BL30.map((t0, i) => S < t0 - 0.03 ? '' : bubbla(fx + R0 * BP30[i][0] + 6 * Math.sin(S * 3 + i), fy + R0 * BP30[i][1] - 30 * (S - t0), rb * pop((S - t0 + 0.03) / 0.25))).join('');
  const vu = del(DJ30[0] - 0.2, DJ30[0] + 0.3, S) * (1 - del(BL30[1], BL30[1] + 0.4, S));   // apan och leoparden tittar upp på valen
  rev(S, u, { botten: () => {},   // inga koraller framför ubåten (Sanna 2026-12-03, 2:19)
     fram: bubb, bakom: () => ra(P(), 'val', val(S, fx, fy)), alma: { f: { ...oMun(mim(FON, S, [[0, 'glad'], [DJ30[0], 'forvanad'], [BL30[0] - 0.1, 'jatteglad']]), o), titt: [mix(10, 4, vu), -13 * vu] }, p: { rikt: .2 } }, nalle: NALLE(S, { titt: [mix(.5, .2, vu), -.8 * del(DJ30[0], DJ30[0] + 0.5, S) * (1 - del(BL30[1] + .2, BL30[1] + .6, S))], mun: .5 * o }),
  });
  ra(O(), 'fartbubblor', fartbubblor(S, RESA_Z, .5));
}
// Drama 2 #14: något stort och snällt i djupet. Under "djupt, djupt, djupt" glider en stor ljusblå val förbi långt bak, suddig som det
// avlägsna revet, med ett stängt glatt öga och ett litet leende; på första "blubb" blåser den en bubbla. Ritas i kod (ingen ny bild),
// mellan det avlägsna revet och korallerna (revLangBak o.bakom). Nosen åt vänster, simmar åt vänster, vänds aldrig.
const VALD = 'M-210 8C-212 -58 -120 -98 -5 -96C110 -94 175 -58 222 -22C246 -46 272 -80 306 -82C298 -50 288 -22 292 2C302 24 304 58 290 76C262 54 238 34 220 28C172 64 92 86 -6 84C-128 82 -208 62 -210 8Z';
function val(S, fx, fy) {
  const a = DJ30[0] - 0.6, b = BL30[2] + 0.8; if (S < a || S > b) return '';
  const q = (S - a) / (b - a), x = fx + mix(560, -330, q), y = fy - 170 + 10 * Math.sin(S * 1.2), k = .95, op = .62 * del(a, a + .5, S) * (1 - del(b - .5, b, S));
  const [hx, hy] = [x + (-70) * k, y - 96 * k], bl = stigBubbla(S, BL30[0], hx, hy - 10, 22, { liv: 1.1, upp: 150, fas: 1 });
  return `<g opacity="${f1(op)}"><g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(2 * Math.sin(S * .9))}) scale(${k})" filter="url(#mjuk)">`
    + `<path d="${VALD}" fill="#A9D3F4"/><path d="M-196 30C-150 66 -60 80 40 74C120 70 175 50 205 32C160 58 80 74 -6 74C-110 74 -175 58 -196 30Z" fill="#DDF0FC"/>`
    + `<path d="M-40 40C-30 78 -6 96 24 100C10 82 4 62 6 44Z" fill="#94C4EC"/>`
    + `<path d="M-150 -14Q-134 -2 -118 -14" fill="none" stroke="#2E5F8E" stroke-width="7" stroke-linecap="round"/><path d="M-196 18Q-178 34 -158 26" fill="none" stroke="#2E5F8E" stroke-width="6" stroke-linecap="round"/>`
    + `<ellipse cx="-128" cy="10" rx="16" ry="9" fill="#F3A5B4" opacity=".7"/></g></g>` + (bl ? `<g opacity="${f1(Math.min(1, op * 1.5))}">${bl}</g>` : '');
}
// 31: utsnitt C, närbild apan. Nickar på varje "ner" (107,97 · 108,25 · 108,52); o-mun på blubbarna (109,62 · 110,19 · 110,73); "turkos" 111,2: glitter runt fönstret.
function b31(S) {
  const u = resaLage(S), [fx, fy] = fonsterMitt(u), r = fonsterR(u); resaKam(u, NARA_Z);
  const n = klm(ojaNer(S, NER31, 0.28)), nl = klm(ojaNer(S, NER31.map(t => t + 0.08), 0.3)), o = Math.max(...BL31.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const f0 = mim(FON, S, [[0, 'glad'], [TURK31 - 0.1, 'jatteglad']]), f = { ...oMun(f0, o), titt: [(f0.titt || [0, 0])[0], (f0.titt || [0, 0])[1] + 5 * n] };
  rev(S, u, { botten: () => {},   // inga koraller framför ubåten (Sanna 2026-12-03, 2:19)
     alma: { f, p: { nick: [n, nl], strack: -0.012 * n } }, nalle: { ...NALLE(S), mun: .5 * o } });
  ra(R(), 'blubb', BL31.map((t0, i) => puff(S, t0 - 0.15, fx + r * .4 * (hash(i) - .5), fy + r * 1.1, 3, 10, { liv: 0.9, upp: 110, sprid: 3 })).join('') + glans(S, TURK31, fx, fy, r * 1.25, r * 1.25, 10, 1.1));
  ra(O(), 'fartbubblor', fartbubblor(S, NARA_Z, .4));
}
// 32: helbild. "ner" ×3 (112,4–112,95): ett steg ner per ner. De fyra kompisarna åker med intill ubåten som i 30; "turkos" 114,05: alla glittrar.
// "runt" 115,6: bubblorna går i en ring förbi glaset, leoparden blinkar.
function b32(S) {
  kam(1, 960, 540); const u = resaLage(S, { y: steg(S, NER32, 380, 500) - 60 }), [fx, fy] = fonsterMitt(u);
  const rg = ring(S, RUNT32, fx, fy, 125, 85, 13, 8, 1.4), bl = S > RUNT32 + 0.1 && S < RUNT32 + 0.3 ? 1 : 0;
  rev(S, u, { bak: rg.bak, fram: rg.fram, alma: { f: { ...mim(FON, S, [[0, 'glad'], [TURK32 - 0.1, 'jatteglad']]), titt: [12, -2] }, p: { rikt: .3 } }, nalle: NALLE(S, { titt: [.6, 0], blink: bl }),
  });
  ra(R(), 'glitter', glans(S, TURK32, fx, fy, 150, 150, 10, 1.1));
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
  const [fx, fy] = fonsterMitt(u), pan = panX(S), q = ease(del(116.7, LAND + 0.2, S));
  // börjar i helbild och glider in till utsnitt B när ubåten landar (Sanna 4/12 2:25: "a bit harsh cut here": klippet från närbilden 31 gick till nästan samma utsnitt)
  kam(mix(1, RESA_Z, q), mix(960, fx + 150, q), mix(540, Math.min(fy + 70, 855), q));
  const [sx] = SKATT(S, pan), bot = ubSak(u, [0, 370]);
  rev(S, u, { pan, stjarna: false, botten: bottenFram(S), alma: ALMA(S, [[0, 'glad'], [LAND, 'jatteglad']]), saker: () => { sjostjarna(F(), S, sx + 300, 1000, 110); snacka(F(), sx, 990, 80, S, { rot: -4 }); } });
  ra(R(), 'puff', sandpuff(S, LAND - 0.04, bot[0], 962));
  ra(O(), 'fartbubblor', fartbubblor(S, RESA_Z, .5 * (1 - del(NER33[0], LAND, S))));
}
// 34: halvnära, överraskning 3. Ubåten lyfter lite från sanden när jättebubblan bildas; "turkos" 118,5: bubblan sluter sig runt ubåten (två bågar möts överst);
// "ubåt" 120,15: den lyfter mjukt mot ljuset, apan jublar med kawaiiögon (3 av 3). Spricker 121,3 (bild 35).
// Jättebubblan runt ubåten är borta (Sanna 2026-12-03, "ta bort delen vid 2.26 när båten är inuti en bubbla"): ubåten står kvar på sanden,
// glitter och jubel på "turkos, turkos" (jattebubbla() ritar inget längre).
const lyft = S => 0;
const JB_R = 320;
function jattebubbla(S, x, y, r) {
  return '';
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
  rev(S, u, { stjarna: false, botten: bottenFram(S), alma: { f: mim(FON, S, [[0, 'jatteglad'], [LYFT - 0.1, 'kawaii']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } },
    nalle: NALLE(S, { titt: [0, -.6] }), saker: () => { sjostjarna(F(), S, sx + 300, 1000, 110); snacka(F(), sx, 990, 80, S, { rot: -4 }); } });
  const bot = ubSak({ ...u, y: VILA_Y }, [0, 370]);
  ra(R(), 'bubblan', glans(S, SLUT, c[0], c[1], 360, 250, 10, 1.0) + glans(S, LYFT, c[0], c[1], 380, 270, 12, 1.1));
}
// 35: halvnära, samlingen. Jättebubblan spricker med glitter 121,3 och ubåten sjunker mjukt tillbaka och börjar åka igen.
// "fisk" · "korall" · "mussla" · "sten" (SAML): märket poppar upp på sin plats i raden mitt i bild (förut stort mitt i bild och upp till raden överst).
// den riktiga saken simmar in med märket. Apan och leoparden tittar upp mot varje märke. Märkena står kvar i raden till hejda (RAD4).
function samlingen(S) {
  return SAML.map(([t0, url, hb], i) => { if (S < t0 - 0.2) return ''; const f = del(t0 + 0.9, t0 + 1.4, S), [rx, ry] = RAD4(i);
    return klistermarke(S, { x: rx, y: ry - 24 * bula(S, ALLT + 0.15 * i, 0.45), d: 260, t0, bild: url, hb, skiva: '#D8F5F0', tilt: [-5, 4, -4, 5][i] }); }).join('') + SAML.map((_, i) => glans(S, TURK_A + 0.06 * i, ...RAD4(i), 105, 105, 7)).join('');
}
// Vågens framkant (bildens x) går över bilden på 1,5 s från "Allt". revGlitter: glitter över hela revet på andra "turkos" (samma i hejda).
const turkVag = S => mix(-300, 2350, ease(del(ALLT - 0.1, ALLT + 1.4, S)));
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="turkvaggrad" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7FF0E0" stop-opacity="0"/><stop offset=".75" stop-color="#A6F7EC" stop-opacity=".8"/><stop offset="1" stop-color="#A6F7EC" stop-opacity="0"/></linearGradient>`);
const verklig = t4;   // kit.js t4 (verklig tid); b35 har ett eget t4 (fjärde märket)
const SAML_Z = 1.06, SAML_SLUT = 127.21;   // scenens sista bildruta (NU 127,21); hejda bild 36 börjar i samma kamera
function b35(S) {
  // Samlingen utan ubåt (Sanna 2026-12-03, "make stickers section less busy, no boat just stickers in center"): från första märket
  // bara vattnet och revet i helbild, och märkena i en rad mitt i bild (samlingen() i over). Före det: jättebubblan spricker vid ubåten.
  if (S > SAML[0][0] - 0.35) { const dz = del(SAML[0][0] - 0.35, SAML_SLUT, S); kam(mix(1, SAML_Z, dz), 960, mix(540, 560, dz)); const pan = panX(S);   // QA 4/12: revet glider sakta in bakom märkena (märkena ligger i over och står still); inga nya glimtar (Sanna 4/12: "reduce use of shine")
    // "Allt är turkos, turkos!" (drama 2 #1): på "Allt" går en mjuk turkos ljusvåg från vänster till höger över revet; korallerna den
    // passerar blir turkosa och står kvar så. På andra "turkos" glittrar hela revet (märkena glittrar på första, samlingen()).
    const wx = turkVag(S); TURKV = x => klm((wx - x) / 260);
    revLangBak(verklig(S), pan, { stjarna: false, djup: DJUPS }); revLangFram(verklig(S), pan);   // revets gung i verklig tid (v5 håller länge före "Fisken")
    ra(R(), 'turkvag', wx > -400 && wx < 2400 ? `<g style="mix-blend-mode:screen"><rect x="${f1(wx - 420)}" y="-50" width="560" height="1180" fill="url(#turkvaggrad)" opacity="${f1(.55 * (1 - del(ALLT + 1.2, ALLT + 1.7, S)))}"/></g>` : '');
    ra(O(), 'revglitter', revGlitter(S, TURK_B)); return; }
  const u = urLage(S, { x: 720, y: 640 + 0.7 * lyft(S) }); kam(1.45, 960, 520);
  const ga = (t0) => (S > t0 && S < t0 + 0.8) || (S > TURK_A - 0.05 && S < TURK_A + 0.9) ? 1 : 0;
  const upp = SAML.reduce((a, [t0]) => Math.max(a, bula(S, t0 - 0.1, 1.6)), 0), [t1, t2, t3, t4] = SAML.map(s => s[0]);
  rev(S, u, { alma: { f: { ...mim(FON, S, [[0, 'kawaii'], [SPRICK + 0.3, 'jatteglad'], [t1 + 0.9, 'glad'], [t2, 'jatteglad'], [t2 + 0.9, 'glad'], [t3, 'jatteglad'], [t3 + 0.9, 'glad'], [t4, 'jatteglad']]), titt: [10, -16 * upp] }, p: { upp: .4 * upp } },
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
    ef(SLUT, 'tindra/tindra-2', 0.45), ef(LYFT, 'jippi/jippi-4', 0.6),
    ...SAML.map(([t], i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45)), ...SAML.map(([t], i) => ef(t + 0.05, 'pling/pling-' + (i + 1), 0.7)), ef(TURK_A, 'tindra/tindra-1', 0.45)] });
