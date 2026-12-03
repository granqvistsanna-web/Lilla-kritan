// 070 scen "missodet": storyboard-v2 bild 22–27, sångtid 81,2–96,2 (mellanspelet: ubåten stiger, en våg gungar ubåten så att leoparden trillar i,
// den turkosa papegojfisken knuffar tillbaka den och slänger upp den i luckan; Sanna 2026-12-02: "Vågen + turkosa fisken hjälper", ingen vattenstråle).
// Instrumentalt (whisper hör inget sjunget 1:20,6–1:41,5). Kritsvepet till discot läggs i satt-ihop.sh (de sista 0,9 s täcks).
const BYT = 82.5, POPP = 83.29, NH = 291 * UF.k * UB.k;          // bubbelväggen byter plats; nallens höjd i världen
const HX = () => ubSak(UB, UF.lucka);                               // luckan i världen (ubåten stilla i ytan)
// 22: revet → ubåten stiger (slag 81,76), bubblorna täcker bytet; stranden: den poppar upp i ytan (slag 83,29)
function b22(S) {
  if (S < BYT) { HEL(); revBak(S, { djup: .3 * (1 - del(81.2, 82, S)) }); const u = urLage(S, { y: mix(520, -420, del(81.6, 82.7, S) ** 1.3), rot: mix(-2, -12, del(81.6, 82, S)) });
    ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'jatteglad']]), nalle: NALLE(S) }); revFram(S);
    const [px, py] = ubSak(u, [0, 300]); ra(R(), 'blubb', [81.8, 81.95, 82.1, 82.25].map((t0, i) => stigBubbla(S, t0, px - 200 + 130 * i, py, 24 + 8 * (i % 2), { liv: 0.8, upp: 260 })).join('')); return; }
  fri(...KAK(S)); strandBak(S); const k = del(BYT + 0.2, POPP, S), u = { ...ubLage(S, mix(330, 0, k) - 34 * bula(S, POPP - 0.05, 0.4) + 10 * damp(S, POPP + 0.35, 12, 5)), x: akX(S), rot: mix(-12, -2, k) };   // poppar upp och åker vidare åt höger i samma bild
  const e = strandUb(S, u, { alma: ALMA(S, [[0, 'jatteglad'], [83.6, 'glad']]), nalle: NALLE(S) }); vatten(S, e, u); strandFram(S);   // kompisarna är utanför bild här
  ra(R(), 'plask', stank(S, POPP - 0.05, u.x, YTA, 11, 150));
}
// 23: halvnära tornet. Slag 84,31: luckan öppnas och leoparden kikar upp mot stranden. En våg (85,6–86,6) gungar ubåten,
// leoparden vinglar två slag, tippar framåt (86,36) och glider av fören ner i vattnet (87,0).
const FALL = [86.36, 87.0], VAG = 85.6;
// Sanna 2026-12-02 ("the mishap makes no sense … boat go from left to right more clean and be mostly much closer"): ubåten åker åt höger i ytan,
// kameran följer med (stor, avskuren till vänster). En våg slår mot fören (85,6): nosen upp, ubåten tvärbromsar, tippar framåt och leoparden flyger av fören.
const AK = { v: 130, A: 85.7, b: 0.6 };
const akX = S => { const { v, A, b } = AK, t = S - A; return t < 0 ? UB.x - v * b / 2 + v * t : t < b ? UB.x - v * b / 2 + v * t - v * t * t / (2 * b) : UB.x; };
// Kameran följer ubåten i en enda tagning från ytan till leoparden i vattnet (Sanna 2026-12-02: "make clips a bit more smooth")
const KAK = S => [1.75, Math.min(akX(S) + 200, 1461), 570], VIDA = [1.75, 1461, 570];
const gungV = S => ({ rot: -7 * bula(S, VAG, 0.55) + 9 * bula(S, VAG + 0.45, 0.7), y: -22 * bula(S, VAG, 0.6) });   // nosen upp mot vågen, sedan framåt
function nallensFall(S) {   // [x, y, rot] i världen: av fören, ut till höger, ovanför skrovet
  const [hx, hy] = HX(), k = klm((S - FALL[0]) / (FALL[1] - FALL[0])), y0 = hy + 12, x = hx + 440 * k, y = y0 - 140 * Math.sin(Math.PI * k) + (YTA - y0) * k * k;
  return [x, y, 30 + 120 * ease(k)];
}
function stortVag(S) {   // en riktig våg från höger mot fören: turkos kropp, mörkare dal, vitt skum i en krusig kam och en liten lock fram
  const q = (S - VAG + 0.6) / 1.6; if (q < 0 || q > 1) return ''; const x = mix(UB.x + 1000, UB.x - 300, q), h = 95 * Math.sin(Math.PI * q), w = 300;
  const top = k => [x + w * k, YTA + 4 - h * Math.exp(-((k + .1) ** 2) / .12)];   // kammen lutar åt vänster, dit vågen går
  const pts = Array.from({ length: 25 }, (_, i) => top(-1 + i / 12)), kam_ = 'M' + pts.slice(5, 21).map(([a, b]) => `${f1(a)} ${f1(b)}`).join(' L'), d = kam_ + ` L${f1(x + w)} ${YTA + 14} L${f1(x - w)} ${YTA + 14}Z`;
  const skum = pts.filter((_, i) => i > 6 && i < 16).map(([a, b], i) => `<circle cx="${f1(a)}" cy="${f1(b + 4)}" r="${f1((12 + 8 * hash(i + 3)) * (h / 95))}"/>`).join('');
  const [lx, ly] = top(-.18);
  return `<path d="${d}" fill="#22B3AA"/><path d="${kam_}" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M${f1(x - w * .7)} ${f1(YTA + 30)} Q${f1(x)} ${f1(YTA + 10 - h * .2)} ${f1(x + w * .7)} ${f1(YTA + 30)}" fill="none" stroke="#0B5F6A" stroke-width="6" opacity=".3" stroke-linecap="round"/>
    <g fill="#fff">${skum}</g><path d="M${f1(lx + 30)} ${f1(ly + 4)} q-46 -16 -62 18 q10 -6 22 2" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${f1(h / 95)}"/>`;
}
function b23(S) {
  const g = gungV(S), u = { ...ubLage(S, g.y), x: akX(S), rot: -2 + g.rot }, lu = del(84.2, 84.6, S); fri(...KAK(S)); strandBak(S);
  const vingl = 14 * Math.sin(2 * Math.PI * (S - 85.5) / 0.51) * del(85.5, 85.7, S) * (1 - del(86.1, 86.3, S));
  const kik = S < FALL[0] ? { y: 165 * del(84.45, 84.95, S) + 10 * del(85.9, 86.3, S), rot: vingl + 28 * del(86.1, 86.36, S), fram: S > 84.9, blink: ((S + .3) % 2.2) > 2.05 ? 1 : 0, mun: .4 * bula(S, 85.0, 0.8) + .6 * del(85.8, 86.0, S) } : null;   // leoparden njuter av åkturen i luckan
  const e = strandUb(S, u, { lucka: lu, kik, alma: { f: { ...mim(FON, S, [[0, 'glad'], [84.5, 'nyfiken'], [85.8, 'forvanad']]), titt: [-10 + 22 * del(85.8, 86.6, S), -16] }, p: { upp: .9 } }, nalle: { ute: true } }); vatten(S, e, u);
  if (S >= FALL[0] && S < FALL[1]) { const [x, y, r] = nallensFall(S); nalleUte(F(), x, y, NH, r, S, { mun: .6 }); }
  strandFram(S); const [fx] = nallensFall(FALL[1]); ra(R(), 'plask', stortVag(S) + stank(S, FALL[1], fx, YTA, 9, 130) + flytande(S));
}
// Ytan över det som ligger i vattnet: havsblått över delen under ytan, maskat med sakens egen form, och en vit vattenlinje
const ytan = (id, x, y, w, S) => `<mask id="m${id}" maskUnits="userSpaceOnUse" x="-600" y="-600" width="3200" height="2400"><use href="#${id}" filter="url(#vit)"/></mask>
    <g mask="url(#m${id})"><path d="${vagLinje(x - w, x + w, y, 5, 120, S * 3)} L${x + w} ${y + 300} L${x - w} ${y + 300}Z" fill="${HAV[1]}" opacity=".55"/></g>
    <path d="${vagLinje(x - w * .7, x + w * .7, y, 5, 120, S * 3)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
// Leoparden flyter ut till höger, bort från ubåten; fisken knuffar tillbaka den mot fören (91,9–93,3) och slänger upp den (93,44)
const FLICK = 93.44, LANDA = 94.2;
const LX = S => mix(mix(nallensFall(FALL[1])[0], 1800, del(FALL[1], 90.0, S)), 1730, del(91.9, 93.3, S));
const FLYT = S => [LX(S), YTA + 4 + 7 * Math.sin(S * 2.6)];
function flytande(S) { if (S < FALL[1] || S >= FLICK) return ''; const [x, y] = FLYT(S);
  const e = nalleUte(F(), x, y - NH * 0.12, NH, 90 + 6 * Math.sin(S * 2.2), S, { blink: 0, mun: S > 92 ? .5 : .2 }); e.g.id = 'nalleute'; return ytan('nalleute', x, y, 170, S); }
// Papegojfisken simmar in från höger (alltid åt vänster) i ytan, knuffar leoparden, hoppar upp med den på nosen och dyker igen
const FX = S => Math.max(mix(2120, LX(S) + 175, del(91.45, 91.95, S)), LX(Math.min(S, FLICK)) + 175);
const FY = S => YTA + 30 + 6 * Math.sin(S * 2.4) - 120 * bula(S, FLICK - 0.25, 0.7) + 240 * del(93.95, 94.5, S);
function fiskYta(S) { if (S < 91.4 || S > 94.5) return '';
  const e = fisk(F(), FX(S), FY(S), 170, S, { glad: S > 91.9 ? 1 : 0 }); e.g.id = 'fiskyta'; return ytan('fiskyta', FX(S), YTA + 4, 200, S); }
// 24: helbild. Leoparden flyter ut till höger, apan i fönstret och kompisarna på stranden tittar efter
const VID = () => fri(...VIDA);   // samma bild som slutet av åkturen, utan klipp   // fören, stora fönstret och leoparden i vattnet
function b24(S) {
  VID(); strandBak(S); const u = ubLage(S);
  const e = strandUb(S, u, { lucka: 1, alma: { f: { ...mim(FON, S, [[0, 'forvanad'], [89.0, 'ledsen']]), titt: [14, 4] }, p: { rikt: .6 } }, nalle: { ute: true } }); vatten(S, e, u);
  strandFig(S, { elsa: { f: { ...mim('elsa', S, [[0, 'forvanad']]), titt: [10, 4] } }, alma: { f: { ...mim('alma', S, [[0, 'forvanad']]), titt: [10, 4] } } });
  ra(R(), 'flyt', flytande(S)); strandFram(S);
}
// 25: närbild apan, ledsen, öronen sjunker (reaktionsslaget)
function b25(S) {
  const u = ubLage(S), [wx, wy] = fonsterMitt(u); fri(...glid(S, 89.6, 0.7, VIDA, [2.3, wx, wy + 18])); strandBak(S); const s = del(90.2, 90.8, S);   // glider in till apan
  const e = strandUb(S, u, { lucka: 1, alma: { f: { ...mim(FON, S, [[0, 'ledsen']]), titt: [8, 8] }, p: { oron: [18 * s, 18 * s], upp: -.3 * s } }, nalle: { ute: true } }); vatten(S, e, u); strandFram(S);
}
// 26: halvnära vid leoparden. Fisken simmar in från höger (91,45) och börjar knuffa den mot ubåten (slag 91,91)
function b26(S) {
  const [wx, wy] = fonsterMitt(ubLage(S)); fri(...glid(S, 91.2, 0.6, [2.3, wx, wy + 18], VIDA)); strandBak(S); const u = ubLage(S);   // och ut igen
  const e = strandUb(S, u, { lucka: 1, alma: { f: { ...mim(FON, S, [[0, 'ledsen'], [92.0, 'nyfiken']]), titt: [14, 6] }, p: { rikt: .6 } }, nalle: { ute: true } }); vatten(S, e, u);
  ra(R(), 'flyt', fiskYta(S) + flytande(S)); strandFram(S);
}
// 27: helbild. Fisken knuffar leoparden till fören, hoppar upp och slänger den i en båge upp i luckan (landar 94,2). Alla jublar i en sekund före svepet.
function b27(S) {
  fri(...glid(S, 92.9, 1.0, VIDA, [1.65, 1380, 560])); strandBak(S); const u = ubLage(S), [hx, hy] = HX(), k = klm((S - FLICK) / (LANDA - FLICK)), sank = del(LANDA, LANDA + 0.45, S), h = del(LANDA - 0.05, LANDA + 0.25, S);
  const kik = S >= LANDA ? { y: mix(175, 120, sank) - 18 * bula(S, LANDA, 0.3), rot: 0, blink: 0, mun: .5 * bula(S, LANDA + .1, .6) } : null;
  const e = strandUb(S, u, { lucka: 1, kik, alma: { f: mim(FON, S, [[0, 'nyfiken'], [FLICK, 'forvanad'], [LANDA, 'jatteglad']]), p: { armar: [60 * h, 60 * h], strack: .03 * h } }, nalle: { ute: true } }); vatten(S, e, u);
  const kl = Math.max(0, Math.sin(Math.PI * 2 * 2.2 * (S - LANDA))) * del(LANDA - 0.05, LANDA + 0.15, S);
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'nyfiken'], [LANDA, 'jatteglad']]), p: { upp: .4 * h, rikt: .3 } }, alma: { f: mim('alma', S, [[0, 'nyfiken'], [LANDA, 'jatteglad']]), p: { armar: [-60 + 30 * kl, -60 + 30 * kl], klapp: 40 * h } } });
  let fram = fiskYta(S) + flytande(S);
  if (S >= FLICK && S < LANDA) { const [x0, y0] = FLYT(FLICK), P = q => [mix(x0, hx, q), mix(y0 - NH * .3, hy - NH * .4, q) - 380 * 4 * q * (1 - q)], [x, y] = P(ease(k)); nalleUte(F(), x, y, NH, mix(90, 360, ease(k)), S, { mun: .6 }); }
  fram += stank(S, FLICK - 0.25, FX(FLICK), YTA, 7, 110) + stank(S, 93.95, FX(93.95), YTA, 7, 90) + (S > LANDA - .1 ? glans(S, LANDA, hx, hy - 40, 140, 90, 7) : '');
  ra(R(), 'flyt', fram); strandFram(S);
}
kor({ fran: 81.2, till: 96.2, over: S => bubbelvagg((S - (BYT - 0.6)) / 1.2),
  bilder: [[81.2, b22], [84.0, b23], [87.6, b24], [89.6, b25], [91.2, b26], [92.9, b27]],
  ljud: [ef(81.2, 'sus/sus-1', 0.5, { langd: 1.4, fade: 0.4 }), ef(81.8, 'blubb/blubb-4', 0.5), ef(82.6, 'vagor/vagor-3', 2.0, { langd: 13.6, loop: true, fadeIn: 0.4, fade: 0.05 }), ef(POPP, 'plopp/plopp-1', 0.8), ef(POPP + 0.05, 'plask/plask-1', 0.5),
    ef(84.31, 'pop/pop-1', 0.5), ef(VAG + 0.2, 'vagor/vagor-2', 1.0, { langd: 1.4, fade: 0.5 }), ef(FALL[1], 'plask-stor/plask-stor-2', 0.8), ef(90.2, 'ledsen/ledsen-1', 0.5),
    ef(91.45, 'simma/simma-1', 0.5), ef(FLICK - 0.25, 'plask/plask-2', 0.6), ef(FLICK, 'swoosh/swoosh-2', 0.45), ef(93.95, 'plask/plask-3', 0.4),
    ef(LANDA, 'plopp/plopp-1', 0.8), ef(LANDA + 0.1, 'lamm-jippi/lamm-jippi-3', 0.6), ef(LANDA + 0.15, 'klapp/klapp-1', 0.5), ef(LANDA + 0.3, 'elefant-trut/elefant-trut-1', 0.3)] });
