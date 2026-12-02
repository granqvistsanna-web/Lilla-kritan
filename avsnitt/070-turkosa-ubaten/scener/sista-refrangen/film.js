// 070 scen "sista-refrangen": storyboard-v2 bild 37–44, sångtid 125,5–157,6 (kritsvepet från discot läggs i satt-ihop.sh, de första 0,8 s täcks).
// En gång till på stranden → bubbelövergången → revet med jättebubblan (överraskning 3) och samlingen med tre klistermärken → upp igen.
// 37: halvnära ubåten, glider långsamt in. "till" 126,68: apan sträcker upp armarna; "redo" 128,84: leoparden blinkar
const TRE37 = [129.76, 130.74, 131.98], BL38 = [133.76, 134.28, 134.76], BYT38 = 137.25, SJ = 24;
const sjunk37 = S => TRE37.reduce((a, t0) => a + SJ * del(t0 - 0.05, t0 + 0.35, S), 0);
function b37(S) {
  kam(...glid(S, 125.5, 3.9, [1.5, UB.x, UB.y - 20], [1.75, UB.x + 60, UB.y - 10])); strandBak(S); const u = ubLage(S, sjunk37(S)), h = del(126.9, 127.2, S) * (1 - del(128.4, 128.8, S));   // armarna upp efter "till", när snurran från discot har öppnat (127,4)
  const e = strandUb(S, u, { prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'glad'], [126.9, 'jatteglad'], [128.6, 'ivrig']], { armar: [60 * h, 60 * h], strack: .03 * h }),
    nalle: { ...NALLE(S), blink: S > 128.84 && S < 129.1 ? 1 : 0, mun: .3 * bula(S, 128.8, 0.5) } }); vatten(S, e, u); strandFram(S);
}
// 37b: helbild, den största nedräkningen (D6): kompisarna på stranden vinkar på varje siffra och kameran glider in mot ubåten.
// Efter "ett" (131,98) håller alla andan till första "Blubb" (133,76).
function b37b(S) {
  kam(...glid(S, 129.4, 2.8, [1, 960, 540], [1.15, 1060, 560])); strandBak(S); const u = ubLage(S, sjunk37(S)), anda = del(132.1, 132.4, S);
  const e = strandUb(S, u, { prop: propV(S), surr: 1 - .7 * anda, alma: { f: oMun(mim(FON, S, [[0, 'ivrig']]), .55 * anda), p: { armar: [50, 50] } }, nalle: NALLE(S) }); vatten(S, e, u);
  const upp = i => .2 * TRE37.reduce((a, t0) => a + bula(S, t0 - 0.1 + .2 * i, 0.5), 0);   // små hopp på varje siffra, vinkningen som i stranden
  strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'jatteglad'], [132.1, 'ivrig']]), p: { ...vink(S - 129.6, 2.8), upp: upp(0) } }, alma: { f: mim('alma', S, [[0, 'jatteglad'], [132.1, 'ivrig']]), p: { ...vink(S - 129.85, 2.6), upp: upp(1) } } }); strandFram(S);
  ra(R(), 'plask', TRE37.map(t0 => stank(S, t0, u.x - 60, YTA)).join(''));
}
// 37c: halvnära, lågt i ytan. Blubb 133,76 · 134,28 · 134,76: ett märke poppar per blubb. "Ner i havet" (136,1–136,7): sats, nosen ner, dyket, stort plask.
function b37c(S) {
  HALV_U(); strandBak(S); const sats = del(135.8, 136.1, S) * (1 - del(136.2, 136.45, S)), tip = del(136.25, 136.75, S), o = Math.max(...BL38.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const u = { ...ubLage(S, 3 * SJ - 16 * sats + 360 * del(136.3, 137.05, S) ** 1.6), rot: -2 - 6 * sats + 18 * tip };
  const e = strandUb(S, u, { prop: propV(S), surr: 1, alma: { f: oMun(mim(FON, S, [[0, 'jatteglad'], [135.8, 'ivrig']]), o), p: { armar: [40, 40] } }, nalle: { ...NALLE(S), mun: .5 * o } }); vatten(S, e, u); strandFram(S);
  ra(R(), 'blubb', BL38.map((t0, i) => stigBubbla(S, t0, [u.x - 420, u.x + 400, u.x - 160][i], YTA - 10, [50, 42, 58][i], { liv: 0.9, upp: 220 })).join('') + stank(S, 136.45, u.x, YTA, 11, 170) + stank(S, 136.6, u.x + 160, YTA, 7, 120));
}
// 39: närbild apan, o-mun på varje blubb (137,80 · 138,32 · 138,80), bubblor förbi glaset
const BL39 = [137.80, 138.32, 138.80], U39 = S => urLage(S, { x: 960, y: 530 });
function b39(S) {
  const u = U39(S); narStor(u); revBak(S); const o = Math.max(...BL39.map(t0 => bula(S, t0 - 0.05, 0.4)));
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: oMun(mim(FON, S, [[0, 'glad']]), o), p: {} }, nalle: { ...NALLE(S), mun: .5 * o } }); revFram(S);
  const [fx, fy] = fonsterMitt(u), r = fonsterR(u);
  ra(R(), 'blubb', BL39.map((t0, i) => stigBubbla(S, t0 - 0.15, fx - r * .9 + r * .9 * i, fy + r * 1.1, 16 + 4 * i, { liv: 0.9, upp: 190 })).join(''));
}
// 40: helbild. "simma" 139,74: fisken, maneten och småfiskarna simmar med; glitter på "turkos" 141,84 (fisken) och 142,98 (maneten)
function b40(S) {
  HEL(); revBak(S); const u = U39(S), in1 = del(139.5, 140.4, S), in2 = del(139.8, 140.8, S);
  stim(F(), S, 2000 - 260 * (S - 139.7), 260, .9);
  ubat(F(), u.x - 120, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'jatteglad'], [141, 'glad']]), titt: [12, -4] }, p: { rikt: .3 } }, nalle: NALLE(S, { titt: [.6, 0] }) });
  const fx = mix(2100, 1440, in1) - 14 * (S - 140.4) * (S > 140.4), mx = mix(2100, 1640, in2), my = 250 + 20 * Math.sin(S * 2.2);
  fisk(F(), fx, 720 + 12 * Math.sin(S * 1.3), 170, S, { glad: S > 141.8 && S < 142.6 ? 1 : 0 }); manet(F(), mx, my, 220, S, { fas: S * 2.2, glad: S > 142.9 && S < 143.6 ? 1 : 0 });
  revFram(S); ra(R(), 'glitter', glans(S, 141.84, fx, 720, 160, 115, 8) + glans(S, 142.98, mx, my, 140, 160, 8));
}
// 41–42: jättebubblan. "härlig" 145,08: den sluter sig runt ubåten (två bågar möts överst); "färg" 145,74: den lyfter mjukt; slag 147,68: den spricker och ubåten sjunker tillbaka
const SLUT = 145.08, LYFT = 145.74, SPRICK = 147.68;
const lyft = S => -150 * del(LYFT - 0.1, LYFT + 0.9, S) * (1 - del(SPRICK + 0.05, SPRICK + 1.2, S)) + 10 * Math.sin((S - LYFT) * 2.2) * del(LYFT, LYFT + 0.5, S) * (S < SPRICK);
function jattebubbla(S, x, y, r) {
  if (S > SPRICK + 0.6) return ''; const k = del(144.2, SLUT, S), C = 2 * Math.PI * r, L = C / 2 * k, sp = del(SPRICK, SPRICK + 0.25, S);
  if (S >= SPRICK) {   // spricker: ringen växer lite och blir droppar och glitter
    const R1 = r * (1 + .15 * sp); return Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 2 * Math.PI, d = R1 + 120 * klm((S - SPRICK) / .6);
      return `<circle cx="${f1(x + Math.cos(a) * d)}" cy="${f1(y + Math.sin(a) * d + 160 * (S - SPRICK) ** 2)}" r="${f1(12 * (1 - klm((S - SPRICK) / .6)))}" fill="#BFF3EC" stroke="#fff" stroke-width="4"/>`; }).join('') + glans(S, SPRICK, x, y, r, r, 12, 1); }
  const bage = (sv) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-dasharray="${f1(L)} ${f1(C)}" transform="rotate(90 ${f1(x)} ${f1(y)}) ${sv ? `scale(1 -1) translate(0 ${f1(-2 * y)})` : ''}"/>`;
  const fyll = del(SLUT - 0.15, SLUT + 0.3, S);
  return `<g filter="url(#vaxi)"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#5FE0CF" opacity="${(.22 * fyll).toFixed(3)}"/>${bage(0)}${bage(1)}
    <path d="M${f1(x - r * .62)} ${f1(y - r * .38)}A${f1(r * .72)} ${f1(r * .72)} 0 0 1 ${f1(x - r * .12)} ${f1(y - r * .72)}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity="${(.9 * fyll).toFixed(3)}"/>
    <circle cx="${f1(x + r * .55)} " cy="${f1(y - r * .5)}" r="${f1(r * .06)}" fill="#fff" opacity="${(.9 * fyll).toFixed(3)}"/></g>`;
}
const U41 = S => { const u = U39(S); return { ...u, y: u.y + lyft(S) }; };
function b41(S) {
  // kameran följer bubblan upp, så att sprickan (slag 147,68) syns i halvnära (D5); klippet till helbilden kommer när ubåten sjunker tillbaka
  const u = U41(S); kam(1.4, 960, 500 + 0.85 * lyft(S)); revBak(S); const h = del(LYFT - 0.2, LYFT + 0.1, S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: mim(FON, S, [[0, 'glad'], [144.9, 'jatteglad'], [LYFT - 0.1, 'kawaii'], [SPRICK, 'forvanad'], [SPRICK + 0.4, 'jatteglad']]), p: { armar: [44 * h, 44 * h], strack: .03 * h, oron: [-6 * h, -6 * h] } }, nalle: NALLE(S, { titt: [0, -.6] }) });
  revFram(S); ra(R(), 'bubblan', jattebubbla(S, u.x, u.y - 10, 330) + glans(S, LYFT, u.x, u.y - 10, 340, 340, 10, 1.1));
}
function b42(S) {
  HEL(); revBak(S); const u = U41(S);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: mim(FON, S, [[0, 'kawaii'], [SPRICK, 'forvanad'], [SPRICK + 0.5, 'jatteglad']]), p: { armar: [44, 44] } }, nalle: NALLE(S) });
  revFram(S); ra(R(), 'bubblan', jattebubbla(S, u.x, u.y - 10, 330));
}
// 43: halvnära, samlingen: "fisk" 150,94 · "manet" 152,82 · "ubåt" 155,38. Märket slås upp stort mitt i bild och flyger till raden överst;
// den riktiga saken simmar in samtidigt. Apan och leoparden tittar upp mot varje märke.
const SAML = [[150.94, LAG + 'saker/fisk.png', 615 / 803], [152.82, LAG + 'saker/manet.png', 1], [155.38, LAG + 'ubat/ubat.png', 743 / 949]];
const RAD = i => [740 + 220 * i, 140];
function samlingen(S) {
  return SAML.map(([t0, url, hb], i) => { if (S < t0 - 0.2) return ''; const f = del(t0 + 0.9, t0 + 1.4, S), [rx, ry] = RAD(i);
    return klistermarke(S, { x: mix(1280, rx, f), y: mix(430, ry, f), d: mix(300, 170, f), t0, t1: 157.6, bild: url, hb: hb * (url.includes('manet') ? 1.05 : 1), skiva: '#D8F5F0', tilt: [-5, 4, -4][i] }); }).join('');
}
function b43(S) {
  const u = urLage(S, { x: 720, y: 640 }); kam(1.45, 960, 520); revBak(S);
  const upp = SAML.reduce((a, [t0]) => Math.max(a, bula(S, t0 - 0.1, 1.6)), 0);
  if (S > 150.6) fisk(F(), 1750 - 230 * (S - 150.6), 330 + 10 * Math.sin(S * 1.3), 150, S, { glad: S > 151 && S < 151.8 ? 1 : 0 });
  if (S > 152.4) manet(F(), 1330, mix(-250, 280, del(152.4, 153.4, S)) + 14 * Math.sin(S * 2), 190, S, { fas: S * 2.2 });
  if (S > 155) stilla(F(), 'lillubat', bild(LAG + 'ubat/ubat.png', UF.w, UF.h), `translate(${f1(mix(1750, 1420, del(155.0, 156.2, S)))} ${f1(760 + 8 * Math.sin(S * 2))}) scale(.17) translate(${-UF.w / 2} ${-UF.h / 2})`);
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: { f: { ...mim(FON, S, [[0, 'glad'], [150.9, 'jatteglad'], [151.8, 'glad'], [152.8, 'jatteglad'], [153.7, 'glad'], [155.3, 'jatteglad']]), titt: [10, -16 * upp] }, p: { upp: .4 * upp } }, nalle: NALLE(S, { titt: [.3, -1.1 * upp] }) });
  revFram(S);
}
// 44: helbild. "upp" 157,12: ubåten stiger, bubblorna börjar (bubbelövergången till stranden ligger i början av hejda)
function b44(S) {
  HEL(); revBak(S); const u = urLage(S, { x: 820, y: 640 - 600 * del(156.9, 157.9, S) ** 1.3, rot: -2 - 10 * del(156.9, 157.3, S) });
  ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: propV(S), surr: 1, alma: ALMA(S, [[0, 'glad'], [157, 'jatteglad']], { armar: [40 * del(156.9, 157.2, S), 40 * del(156.9, 157.2, S)] }), nalle: NALLE(S) });
  revFram(S); const [px, py] = ubSak(u, [0, 300]); ra(R(), 'blubb', [157.1, 157.25, 157.4].map((t0, i) => stigBubbla(S, t0, px - 160 + 160 * i, py, 22 + 8 * (i % 2), { liv: 0.8, upp: 240 })).join(''));
}
kor({ fran: 125.5, till: 157.6,
  over: S => (S > 129.4 && S < 135.2 ? tre21(S, TRE37, 690, 230, 270, 250, BL38) : '') + bubbelvagg((S - (BYT38 - 0.6)) / 1.2) + (S > 150.7 ? samlingen(S) : '') + bubbelvagg((S - 157.0) / 0.9),   // bubbelövergången till stranden (fortsätter i hejda), klar före "Hej"
  bilder: [[125.5, b37], [129.4, b37b], [133.4, b37c], [BYT38, b39], [139.2, b40], [143.8, b41], [148.2, b42], [149.3, b43], [155.8, b44]],
  ljud: [ef(125.5, 'vagor/vagor-3', 2.0, { langd: 11.8, fadeIn: 0.6, fade: 0.3 }), ef(126.68, 'lamm-jippi/lamm-jippi-2', 0.5), ef(128.84, 'tindra/tindra-1', 0.4),
    ...TRE37.map((t, i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45)), ...TRE37.map((t, i) => ef(t + 0.05, 'plask/plask-' + (1 + i % 2), 0.35)),
    ef(136.45, 'plask-stor/plask-stor-1', 0.8), ef(136.7, 'blubb/blubb-1', 0.6, { langd: 1.4 }), ef(137.0, 'sus/sus-1', 0.5, { langd: 20.6, loop: true, fadeIn: 0.4, fade: 0.8 }),
    ef(139.74, 'swoosh/swoosh-4', 0.3), ef(141.84, 'tindra/tindra-1', 0.5), ef(142.98, 'tindra/tindra-2', 0.5),
    ef(144.3, 'swoosh/swoosh-2', 0.35), ef(SLUT, 'plupp/plupp-1', 0.6), ef(LYFT, 'lamm-jippi/lamm-jippi-3', 0.6), ef(SPRICK, 'pop/pop-2', 0.7), ef(SPRICK + 0.02, 'glitter/glitter-1', 0.45),
    ...SAML.map(([t], i) => ef(t - 0.03, 'klistra/klistra-' + (1 + i % 2), 0.45)), ...SAML.map(([t], i) => ef(t + 0.05, 'pling/pling-' + (i + 2), 0.7)),
    ef(157.12, 'blubb/blubb-1', 0.5, { langd: 1.4 })] });
