// 070 scen "hejda": storyboard-v3 bild 36–41, sångtid 129,9–154,56 (upp ur revet, bubbelövergången hem till stranden, hej då, det instrumentala slutet, kritirisen).
// Sången tar slut 154,56. Ljudet tystnar 152,8–153,6 (volumedetect: −19 dB 152,8, −36 dB 153,2, −52 dB 153,6); irisen är stängd 153,4.
// Missödet med nallen är borta (Sanna 2026-12-03). Efter irisen svart; prenumerera-kortet och outrot i satt-ihop.sh.

// Samlingens fyra märken (bild 35) står kvar i raden överst första sekunden och tonar bort. MARKEN ska stå där samlingen lämnar dem.
const MARKEN = [[LAG + 'saker/fisk-ansikte.png', 615 / 803], [LAG + 'saker/korall-turkos.png', 323 / 291], ['/assets/rekvisita/snacka-turkos/cut/snacka-turkos.png', 903 / 997], [LAG + 'saker/sten.png', 520 / 600]];
const RAD4 = i => [960 + 290 * (i - 1.5), 540];   // samma rad och storlek (d 260) som sista refrängens samling (mitt i bild, 2026-12-03)
// Sång v4 går i ca 86 bpm (slag 0,696 s, ett slag 145,44; mätt i ljudet 2026-12-03), kit.js takt() i v2:s 107 bpm. takt4 = slaget i v4,
// ubL = ubåtens gupp på v4-slaget (kit:s ubLage med en v2-tid som ligger på samma slagfas).
// v6 (2026-12-03 kväll; förut v5): slaget i v6 (0,6235 s, en baskagge 143,66 i v6, uppmätt 140,54–154,89), v4-tiden ur VARP.hejda omräknad till v6 med tid45.
const takt4 = S => (tid45('hejda', varpTill3(VARP.hejda, S) ?? S + 8.6) - 143.66) / 0.6235;
const ubL = (S, sjunk = 0) => ({ ...ubLage(slag(takt4(S)), sjunk), rot: -2 + 0.8 * Math.sin(S * .8) });
// Märkena slutar med sista refrängen (Sanna 2026-12-03: raden står nu mitt i bild, och här skulle den tona bort över ubåten).
// QA 4/12 (2:40): klippet från samlingen till ubåten var hårt. Nu fortsätter bild 36 samlingen: samma rev, samma rad märken, ingen ubåt,
// och på "upp" stiger märkena med bubbelväggen, som tar oss upp till stranden (spegelbild av dyket 0:32, där väggen tar oss ner).
const marken = S => S >= BYT37 ? '' : MARKEN.map(([bild, hb], i) => { const [x, y] = RAD4(i), u = ease(del(VAGG + 0.04 * i, VAGG + 0.75 + 0.04 * i, S));
  return klistermarke(S, { x, y: y - 760 * u * u, d: 260, t0: 120, bild, hb, skiva: '#D8F5F0', tilt: [-5, 4, -4, 5][i] + 8 * u * (i % 2 ? 1 : -1), gnistor: false }); }).join('');

// 36: helbild långa revet med märkena (samlingen fortsätter, ingen ubåt). "upp" 131,1: bubblor ur revet, märkena stiger, bubbelväggen (131,1–132,3) täcker bilden kring 131,7
const UPP36 = 131.1, VAGG = 131.1, BYT37 = 131.7;
// Revet står där sista refrängen slutar: panS här ligger 841 px före sista refrängens panX vid skarven (mätt 4/12: 26427,6 mot 25574,0, minus 0,07 s fart).
const PAN36 = 841;
function b36(S) {
  TURKV = () => 1;   // revet är kvar turkost efter "Allt är turkos" (drama 2 #1)
  kam(1.06, 960, 560); const pan = panS(S) - PAN36;   // samma kamera som slutet av sista refrängens samling (SAML_Z)
  revLangBak(S, pan, { djup: 0.6 }); revLangFram(S, pan);
  ra(R(), 'blubb', puff(S, 131.0, 960, 1000, 9, 26, { liv: 0.9, upp: 420, sprid: 600 }));   // bubblor ur revet på "upp"
  ra(O(), 'revglitter', revGlitter(S, varpTid(VARP.hejda, 139.04)));   // fortsätter glittret från sista refrängen (andra "turkos")
}

// 37: helbild stranden. Ubåten poppar upp i ytan under väggen (132,2); "då" 132,6: alla vinkar 0,25 s isär (apan i fönstret, elefanten, alpackan);
// "havet" 133,6: glitter på havet; blubb 134,5 · 135,0 · 136,3: en turkos bubbla stiger ur havet och poppar på varje blubb; nynnandet till ca 137,5
const UPP37 = 132.2, DA = 132.6, HAVET = 133.6, BL37 = [134.5, 135.0, 136.3];
// Havet säger hej då (drama 2 #6): på "havet" hoppar den turkosa fisken upp ur vattnet i en båge bakom ubåten, blinkar mot barnet och
// plaskar ner igen. Tiderna i v4 (hoppet 141,1–142,2, högst på "havet" 141,6) omräknade till scenens tid. Elefanten och alpackan följer den med blicken.
const [HOPP_UT, HOPP_TOPP, HOPP_IN] = [141.1, 141.6, 142.2].map(t => varpTid(VARP.hejda, t));
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<clipPath id="ovanyta" clipPathUnits="userSpaceOnUse"><rect x="-400" y="-400" width="2800" height="${YTA + 404}"/></clipPath>`);
const hoppFisk = S => { if (S < HOPP_UT - 0.05 || S > HOPP_IN + 0.1) return null; const q = klm((S - HOPP_UT) / (HOPP_IN - HOPP_UT));
  return { x: mix(1790, 850, q), y: YTA + 80 - 600 * Math.sin(Math.PI * q), rot: mix(-38, 38, q) }; };
function b37(S) {
  const k = del(BYT37, UPP37, S), u = { ...ubL(S, mix(260, 0, k) - 24 * bula(S, UPP37 - 0.05, 0.35)), rot: mix(-10, -2, k) };
  // Sanna 2026-12-03, 2:46 "more zoom to monkey": efter fiskhoppet glider kameran in mot apan i fönstret (z 1 → 1,7) och stannar där till klippet.
  const zi = ease(del(Math.max(HOPP_IN + 0.15, 134.0), 135.1, S)); kam(mix(1, 1.25, zi), mix(960, 812, zi), mix(540, 648, zi)); strandBak(S);   // QA 4/12 (2:44): elefanten och alpackan hela i bild, apan i fönstret till höger (förut z 1,7 mot apan)
  const w = del(DA - 0.3, DA + 0.1, S) * (1 - del(135.6, 136.0, S)), va = w * (50 + 18 * svingV(Math.max(0, S - DA - 0.1)));   // apan vinkar med armen i fönstret, framför kroppen (fram), aldrig bakom (Sanna 4/12: "monkey arms never behind body on wave")
  const o = Math.max(...BL37.map(t0 => bula(S, t0 - 0.05, 0.4)));
  const e = strandUb(S, u, { alma: { f: oMun(mim(FON, S, [[0, 'jatteglad'], [134.2, 'glad']]), o), p: { armar: [0, va], fram: [0, w], klapp: 1 } }, nalle: { ...NALLE(S), mun: .5 * o } }); vatten(S, e, u);
  const hf = hoppFisk(S);
  if (hf) { const kl = nod(P(), 'fiskklipp', g => g.setAttribute('clip-path', 'url(#ovanyta)')); fisk(kl.g, hf.x, hf.y, 140, S, { rot: hf.rot, svans: 14, glad: S > HOPP_TOPP + 0.15 ? 1 : 0, b: Math.abs(S - HOPP_TOPP) < 0.05 ? .1 : undefined }); }
  const ft = hf || { x: 1400, y: 400 }, fv = del(HOPP_UT - 0.1, HOPP_UT + 0.15, S) * (1 - del(HOPP_IN + 0.2, HOPP_IN + 0.5, S)), titt = n => [fv * klm((ft.x - n) / 90, -14, 14), fv * klm((ft.y - 800) / 40, -12, 6)];
  const fig = strandFig(S, { elsa: { f: { ...mim('elsa', S, [[0, 'jatteglad'], [136, 'glad']]), titt: titt(ELSA) }, p: { ...gung(takt4(S), 0.25), ...vink(S - (DA + 0.25) + 0.5, 3.0), ...HALL } }, alma: { f: { ...mim('alma', S, [[0, 'jatteglad'], [136.2, 'glad']]), titt: titt(ALF) }, p: { ...gung(takt4(S) - 0.5, 0.25), ...vink(S - (DA + 0.5) + 0.5, 3.0) } } });
  flaska(FLX, SANDG); pinne(fig.elsa); strandFram(S);
  const X = [400, 530, 430];   // till höger om ubåten: vänster om den gick bubblan genom alpackan
  // Inga bubblor ur vattnet vid stranden (Sanna 2026-12-03 "no bubbles from water"; förut BL37, tre turkosa bubblor ur ytan)
  ra(R(), 'plask', stank(S, UPP37 - 0.05, u.x, YTA, 11, 140) + glans(S, HAVET, 1300, 895, 400, 25, 10, 1.1) + stank(S, HOPP_UT - 0.03, 1790, YTA, 5, 60) + stank(S, HOPP_IN - 0.03, 850, YTA, 6, 70));
}

// 38: halvnära elefanten och alpackan. Från slaget 137,97 gungar de i takt (tyngden på slaget); elefanten blåser en liten fontän av turkosa bubblor
// ur snabeln (139,1–140,7; Sanna 2026-12-02: bubblor, inte vatten)
const FONT = [139.1, 140.7];
// Sanna 2026-12-03: "bubbles some times are too random. elephant can blow bubbles using a container and tool". Elefanten håller
// bubbelpinnen (samma rosa pinne och turkosa flaska som i discot) i snabeln; flaskan står på sanden mellan elefanten och alpackan.
// Bubblorna kommer ur ringen en i taget, på varje halvslag i v4 (0,348 s), olika stora, och stiger i en lugn rad rakt upp och sedan
// åt vänster över elefantens huvud (inte över alpackans ansikte).
const BLAS = Array.from({ length: 5 }, (_, i) => FONT[0] + 0.348 * i);
// Sanna 2026-12-03 (andra omgången): "elefantens armar behöver lite jobb ... och behållaren dyker in och ut". Nu som i discot: elefanten
// håller pinnen i högra handen (armen framför magen) hela slutet, och på "blås" vrids pinnen in mot snabelns spets (handen lyfts lite).
// Flaskan står på samma ställe på sanden i alla strandbilderna (37, 38, 40), inte bara i halvnära bilden.
const PINNE = 150, RING = 26, FLASKA = 150, PV = -12, HANDR = [842, 658], RINGMAL = [676, 552], FLX = ELSA + 175;
const pinneSvg = L => `<path d="M0 0V${f1(-L + RING)}" stroke="#E8689A" stroke-width="11" stroke-linecap="round"/>
  <circle cy="${f1(-L)}" r="${RING}" fill="none" stroke="#E8689A" stroke-width="10"/><path d="M${-RING * 0.55} ${f1(-L - RING * 0.45)}A${RING * 0.7} ${RING * 0.7} 0 0 1 ${RING * 0.1} ${f1(-L - RING * 0.72)}" fill="none" stroke="#FFC4DA" stroke-width="4" stroke-linecap="round"/>`;
const flaskaSvg = `<path d="M-44 ${-FLASKA * 0.62}Q-48 ${FLASKA * 0.38} -30 ${FLASKA * 0.4}H30Q48 ${FLASKA * 0.38} 44 ${-FLASKA * 0.62}Q30 ${-FLASKA * 0.72} 22 ${-FLASKA * 0.8}H-22Q-30 ${-FLASKA * 0.72} -44 ${-FLASKA * 0.62}Z" fill="#DDF7F3"/>
  <path d="M-42 ${-FLASKA * 0.25}Q0 ${-FLASKA * 0.32} 42 ${-FLASKA * 0.25}Q46 ${FLASKA * 0.36} 30 ${FLASKA * 0.38}H-30Q-46 ${FLASKA * 0.36} -42 ${-FLASKA * 0.25}Z" fill="#4FD4C4"/>
  <rect x="-26" y="${-FLASKA * 0.8 - 16}" width="52" height="20" rx="7" fill="#E8689A"/>
  <path d="M-30 ${-FLASKA * 0.5}Q-34 ${-FLASKA * 0.1} -28 ${FLASKA * 0.15}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`;
// Pinnen i elefantens högra hand (efter djur(): armen framför magen, fram [0, 1]). k 0–1: från rakt upp till ringen vid snabelns spets.
// Ritas i figurens innersta grupp, under handen, med figurens vita kant. Ger ringens mitt i R-lagrets koordinater.
function pinne(e, k = 0) {
  const fig = e.fig, inre = fig.querySelector(':scope > g'), arm = [...inre.querySelectorAll(':scope > .arm-r')], vis = arm.find(a => a.getAttribute('opacity') !== '0') || arm[0];
  if (k > 0) arm.forEach(a => a.setAttribute('transform', `translate(${f1(-12 * k)} ${f1(-26 * k)}) ${a.getAttribute('transform') || ''}`));
  const t = vis.transform.baseVal.consolidate(), hr = new DOMPoint(...HANDR).matrixTransform(t ? t.matrix : new DOMMatrix());
  const drag = inre.querySelector('.drag') || inre, M = new DOMPoint(...RINGMAL).matrixTransform(inre.getCTM().inverse().multiply(drag.getCTM()));
  const v = mix(PV, Math.atan2(M.x - hr.x, hr.y - M.y) * 180 / Math.PI, k), L = mix(PINNE, Math.hypot(M.x - hr.x, M.y - hr.y), k), b = v * Math.PI / 180;
  let g = inre.querySelector(':scope > .pinne');
  const ny = !g; if (ny) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'pinne'); }
  const Lr = Math.round(L); if (g.dataset.l != Lr) { g.innerHTML = pinneSvg(Lr); g.dataset.l = Lr; }
  g.setAttribute('transform', `translate(${f1(hr.x)} ${f1(hr.y)}) rotate(${f1(v)})`); vis.before(g); if (ny) window.kant?.lagg(g);
  return new DOMPoint(hr.x + Math.sin(b) * L, hr.y - Math.cos(b) * L).matrixTransform(R().getCTM().inverse().multiply(inre.getCTM()));
}
const flaska = (x, y) => { const e = nod(F(), 'flaska', g => { g.innerHTML = flaskaSvg; }); tr(e, `translate(${f1(x)} ${f1(y)}) scale(${FS}) translate(0 ${-FLASKA * 0.4})`);
  if (!e.kant) { e.kant = 1; window.kant?.lagg(e.g); } return e; };
const HALL = { fram: [0, 1] };   // elefanten håller pinnen framför magen med högra armen
// Bubblorna i en rad: växer ur ringen på 0,25 s, lossnar och stiger 520 px på 2 s, alla i samma bana (båge åt vänster).
const STORL = [24, 34, 18, 40, 28];   // olika stora (Sanna 2026-12-03 "different size bubbles"; förut alla 26)
const blasBubblor = (S, x, y) => BLAS.map((t0, i) => { const u = S - t0; if (u < 0 || u > 2.2) return ''; const v = Math.min(1, u / 0.25), w = Math.max(0, u - 0.25) / 1.95;
  return bubbla(x - 200 * w * w + 8 * Math.sin(w * 5), y - 34 * v - 520 * (w * .8 + w * w * .2), STORL[i] * pop(v), true, 1 - del(1.95, 2.2, u)); }).join('');
const gungS = (S, fas = 0) => gung(takt4(S) - fas, mix(0.25, 0.7, del(137.8, 138.1, S)));
function b38(S) {
  kam(1.5, (ELSA + ALF) / 2, 706); strandBak(S); const f = del(138.8, 139.1, S) * (1 - del(140.7, 141.0, S));
  const el = djur(F(), 'elsa', ELSA, SANDG, FS, mim('elsa', S, [[0, 'glad'], [139.0, 'jatteglad'], [140.9, 'glad']]), { ...gungS(S), upp: .4 * f, ...HALL });
  flaska(FLX, SANDG);
  djur(F(), 'alma', ALF, SANDG, FS, mim('alma', S, [[0, 'glad'], [139.3, 'jatteglad']]), { ...gungS(S, 0.5), rikt: -.3 * f });
  const ring = pinne(el, f); if (ring) ra(R(), 'fontan', blasBubblor(S, ring.x, ring.y)); strandFram(S);
}

// 39: halvnära ubåten. Guppar kort på slaget (ubLage), apan och leoparden gungar i fönstren, några turkosa bubblor stiger och poppar
const BL39 = [150.31, 151.0, 151.7].map(t => varpTid(VARP.hejda, t));   // på v4-slagen i bilden (förut slag(253…), v2-slag som mest låg efter bilden)
function b39(S) {
  kam(...glid(S, 141.8, 3.8, [1.5, UB.x, UB.y - 20], [1.7, UB.x, UB.y - 30])); strandBak(S); const u = ubL(S), g = GUNG(takt4(S) - 0.25);
  const e = strandUb(S, u, { alma: { f: mim(FON, S, [[0, 'glad'], [143.3, 'jatteglad'], [144.6, 'glad']]), p: { ...gung(takt4(S) - 0.25, 0.6), armar: [24, 24] } }, nalle: NALLE(S, { titt: [.7 * g, 0] }) });
  vatten(S, e, u); strandFram(S);
  const X = [-480, 380, 470];   // bredvid ubåten, inte framför den
  // Inga bubblor ur vattnet (Sanna 2026-12-03 "no bubbles from water"; förut BL39, tre turkosa bubblor ur ytan bredvid ubåten)
}

// 40: helbild. Ubåten guppar vid stranden, alla gungar i takt
function b40(S) {
  HEL(); strandBak(S); const u = ubL(S);
  const e = strandUb(S, u, { alma: { f: mim(FON, S, [[0, 'glad']]), p: { ...gungS(S, 0.25), armar: [20, 20] } }, nalle: NALLE(S, { titt: [.7 * GUNG(takt4(S) - 0.25), 0] }) }); vatten(S, e, u);
  const fig = strandFig(S, { elsa: { f: mim('elsa', S, [[0, 'glad']]), p: { ...gungS(S), ...HALL } }, alma: { f: mim('alma', S, [[0, 'glad']]), p: gungS(S, 0.5) } });
  flaska(FLX, SANDG); pinne(fig.elsa); strandFram(S);
}

// 41: närbild apan i fönstret, ler mot barnet. Slaget 150,87: kritirisen börjar sluta sig runt ansiktet, står kvar runt det 152,2–152,6,
// stänger 152,6–153,4 när ljudet tystnar (stängd 153,4), stjärnglimt när den stänger; sedan svart till 154,56
const IRIS = [150.87, 152.2, 152.6, 153.4], VINK = 151.35;
function b41(S) {
  const u = ubL(S); narStor(u, 2.15); strandBak(S);
  // En sista blinkning (drama 2 #12): apan blinkar med ena ögat mot barnet medan irisen ännu är vid, leoparden 0,2 s senare
  const fa = mim(FON, S, [[0, 'glad'], [151.9, 'jatteglad']]), vk = S > VINK && S < VINK + 0.32;
  const e = strandUb(S, u, { alma: { f: vk ? { ...fa, lock: [0, 1] } : fa, p: { luta: 3 * Math.sin((S - 149.5) * 1.4) * (1 - del(152, 153, S)) } }, nalle: { ...NALLE(S), vink: S > VINK + 0.2 && S < VINK + 0.52 } }); vatten(S, e, u); strandFram(S);
  const [fx, fy] = skarm(...fonsterMitt(u)), r = S < IRIS[2] ? mix(1300, 330, del(IRIS[0], IRIS[1], S)) : mix(330, 0, del(IRIS[2], IRIS[3], S));
  if (S > IRIS[0]) iris(fx, fy - 10, Math.max(1, r));
  ra(O(), 'glimt', S > 152.7 && S < 153.45 ? gnista(fx + 150, fy - 170, 34 * bula(S, 152.7, 0.75)) : '');
  if (S >= IRIS[3]) form(O(), 'svart', { d: 'M-9 -9H1930V1090H-9Z', fill: '#0E3A37' });
  // en liten turkos bubbla blir kvar i det mörka, stiger och poppar på sista tonen (irisen stängd 153,4)
  ra(O(), 'sistabubbla', stigBubbla(S, 152.65, fx - 150, fy + 420, 26, { liv: 0.78, upp: 330, turkos: true, fas: 2 }));
}

kor({ fran: 129.9, till: 154.56, over: S => marken(S) + bubbelvagg((S - VAGG) / 1.2),
  bilder: [[129.9, b36], [BYT37, b37], [137.8, b38], [141.8, b39], [145.6, b40], [149.5, b41]],
  ljud: [ef(UPP36 - 0.1, 'blubb/blubb-1', 0.5, { langd: 1.4 }), ef(VAGG, 'swoosh/swoosh-2', 0.3),
    ef(BYT37, 'vagor/vagor-1', 2.0, { langd: 154.56 - BYT37, loop: true, fadeIn: 0.3, fade: 1.5 }), ef(UPP37 - 0.05, 'plopp/plopp-1', 0.8), ef(UPP37, 'plask/plask-3', 0.45), ef(HAVET, 'tindra/tindra-3', 0.45),
    ef(138.9, 'elefant-trut/elefant-trut-1', 0.4), ...BLAS.map((t0, i) => ef(t0 + 0.2, 'plupp/plupp-' + [1, 2, 3, 4, 2][i], 0.3)), ef(152.7, 'glimt/glimt-1', 0.5), ef(HOPP_UT, 'plask/plask-1', 0.35), ef(HOPP_IN, 'plask/plask-2', 0.4), ef(153.43, 'pop/pop-2', 0.35)] });
