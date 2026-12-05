// 012 Blå sången: rälsen (02a–07f, sångtid 0–89) och slutet (../slutet, window.DEL = 'slut', sångtid 117,4–153,2; sedan prenumerera-kortet och ../outro under sångens instrumentala slut).
// Nya sången 2026-12-01: spelet är skrivet i den förra sångens tid s. TID räknar om sångtiden T till s (mjukt, PCHIP), och KLIPP säger vilket klipp som visas vid T.
// Det som går i takt (liv, dans, gupp) följer T genom NU i ../varld.js.
const RAVX = 405, FSR = 0.5;   // rävens plats och storlek i hytten (taket 2026-12-01)
const SLUT = window.DEL === 'slut', T0 = SLUT ? 117.4 : 0, T1 = SLUT ? 153.2 : 88.9;
const TID = SLUT ? [[117.4, 50.4], [118.2, 50.8], [120.4, 53.4], [124.7, 56.2], [125.9, 57.4], [126.9, 59.4], [127.3, 59.6], [128.45, 61.25], [129.3, 62.6], [131, 64], [136.5, 65.9]]
  : [[0, 0], [3.0, 2.9], [6.6, 4.9], [7.8, 5.8], [9.5, 7.1], [12.1, 11.0], [13.8, 14.8], [16.1, 17.2], [18.8, 19.8], [21.0, 22.8], [25.5, 26.5], [27.1, 29.3], [28.1, 31.4], [28.4, 31.88], [29.55, 32.92], [30.3, 33.9], [32.4, 35.0], [36.7, 36.0], [39.6, 38.6], [41.7, 39.9], [42.9, 41.4], [44.2, 42.0], [46.19, 44.2], [46.2, 45.9], [48.5, 48.1], [52.69, 50.75], [52.7, 53.4], [58.5, 57.4], [59.8, 59.4], [60.1, 59.6], [61.2, 61.25], [62.0, 62.6], [65.3, 66.0], [69.8, 70.0], [73.2, 73.0], [77.7, 77.0], [81.0, 80.0], [84.0, 82.7], [89, 87.6]];
const ID = SLUT ? [['06a', 117.4], ['06b', 120.4], ['12d', 126.9], ['12e', 128.35], ['06e', 129.3], ['04g', 131.0], ['13a', 136.6], ['13b', 138.6], ['13h', 141.5], ['13c', 143.9], ['13f', 147.1], ['13g', 149.4]]
  : [['02a', 0], ['02b', 5.7], ['03a', 9.5], ['03b', 12.1], ['03c', 13.8], ['03d', 16.1], ['04a', 18.8], ['04b', 21.0], ['04d', 27.1], ['04e', 28.1], ['04f', 30.3], ['04g', 32.3], ['05a', 36.7], ['05c', 41.7], ['05d', 42.9], ['05f', 46.2], ['06b', 52.7], ['06d', 59.8], ['06e', 62.0], ['07a', 65.3], ['07b', 69.8], ['07c', 73.2], ['07d', 77.7], ['07e', 81.0], ['07f', 84.0]];
const LUTN = (() => { const P = TID, d = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])); return P.map((_, i) => i === 0 ? d[0] : i === P.length - 1 ? d[i - 1] : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])); })();
const tillS = t => { const i = Math.max(0, Math.min(TID.length - 2, TID.findLastIndex(p => p[0] <= t))), [a, ya] = TID[i], [b, yb] = TID[i + 1], h = b - a, u = (t - a) / h;
  if (u > 1) return t;        // efter sista punkten (hejdå-delen) är s = sångtiden
  return ya + (yb - ya) * (u * u * (3 - 2 * u)) + h * u * (1 - u) * (LUTN[i] * (1 - u) - LUTN[i + 1] * u); };
const tillT = s => { let a = T0, b = T1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (tillS(m) < s) a = m; else b = m; } return (a + b) / 2; };
const HOPP = [6.25];   // sångtid: räven poppar upp i hytten
// få och låga effekter, där sången har plats (scenTid i ../varld.js: längd, sångbit, effekter; på engelska omräknade)
scenTid(T0, T1, (SLUT ? [['rav-fniss', 128.5, .35], ['tuta-tut', 137.4, .3], ['tuta-tut', 137.95, .3]].map(([n, t, v]) => [n, t - T0, v]) : [['rav-gullig-2', tillS(3.95), 1.1], ['rav-gullig-3', tillS(4.5), 1.1], ['hopp-mjuk', 1.2, .3], ['hopp-mjuk', tillS(HOPP[0]), .5], ['landa-mjuk', tillS(HOPP[0] + 0.4), .4], ['tuta-tut', 6.3, .35], ['rav-fniss', 31.2, .4], ['vingflax', 37.2, .3], ['fagel-pip', 38.7, .3], ['strumpa', 42.2, .4], ['strumpa', 42.45, .35], ['plupp', 46.8, .25], ['plupp', 47.3, .25], ['hopp-mjuk', tillS(49.0), .35], ['landa-mjuk', tillS(49.8), .35], ['hopp-mjuk', tillS(50.0), .35], ['landa-mjuk', tillS(50.8), .35], 
  ['klonk', 63.3, .12], ['klonk', 66.9, .35], ['plupp', 67.7, .4], ['plupp', 68.0, .4], ['plupp', 68.3, .4], ['vingflax', 73.0, .4], ['fagel-pip', 73.8, .4], ['pick', 74.05, .5], ['plupp', 74.9, .4], ['pick', 75.05, .5], ['plupp', 75.9, .4], ['pick', 76.05, .5], ['plupp', 76.9, .4], ['mums', 78.5, .4], ['mums', 81.1, .35], ['moln-puff', tillS(88.2), .3]].map(([n, s, v]) => [n, tillT(s), v]))
  .map(([n, t, vol]) => ({ fil: n.startsWith('rav-gullig') ? `assets/ljud/effekter/rav-gullig/${n}.m4a` : `assets/ljud/effekter/${n}/${n}-1.m4a`, t, vol, langd: 1.6 })));
const PL = A + 'bakgrunder/ralsen/ralsen-ljusbla.jpg', TN = A + 'rekvisita/tunnelkulle/cut/tunnel-', SVEP = [], SVEPFARG = '#4FAE45';
// plattan i två lager med rak skarv i horisonten (y 742): himlen och kullarna (#fjarran, glider långsammare, se kamera i ../varld.js) och marken som spåret ligger på
const plattor = [-3, -2, -1, 0, 1, 2, 3].map(i => `<image href="${PL}" x="-1" width="2002" height="1116.5" preserveAspectRatio="none" transform="${i % 2 ? `translate(${(i + 1) * 2000} 0) scale(-1 1)` : `translate(${i * 2000} 0)`}"/>`).join('');
document.querySelector('defs').insertAdjacentHTML('beforeend', '<clipPath id="ovan"><rect x="-9000" y="-600" width="20000" height="1343"/></clipPath><clipPath id="nedan"><rect x="-9000" y="741" width="20000" height="800"/></clipPath>');
$('platta').innerHTML = `<g clip-path="url(#ovan)"><g id="fjarran">${plattor}</g></g><g clip-path="url(#nedan)">${plattor}</g>`;
const tunnelBild = n => `<image class="tunnel" href="${TN}${n}-bold.png" width="2000" height="1116.28" transform="translate(0 ${RALS}) scale(1 1.13) translate(0 ${-RALS})"/>`;
$('spar').innerHTML = tunnelBild('bak') + `<rect x="-6000" y="${RALS + 5}" width="13000" height="17" rx="8" fill="#D9C7A0"/>` + Array.from({ length: 140 }, (_, i) => `<rect x="${-5900 + i * 92 + (i * 37) % 7 - 3}" y="${RALS + 1}" width="46" height="15" rx="6" fill="#9B6C49"/>`).join('') + `<rect x="-6000" y="${RALS - 3}" width="13000" height="8" rx="4" fill="#7C7873"/>`;
$('fram').innerHTML = `<g id="rokbakom"></g>${tunnelBild('fram')}<g id="tuva"></g>`;
// tvättlinan (bakom spåret), strumpan på linan, busken framför spåret
const LINA = 2000, XB = 370;
const PV = LINA - 420, PH = LINA + 600, linaY = x => { const u = kl((x - PV) / (PH - PV)); return 338 + 4 * 19 * u * (1 - u); };
grupp($('bakom'), `<g fill="none" stroke-linecap="round"><path d="M${PV} 890V330M${PH} 890V330" stroke="#fff" stroke-width="26"/><path d="M${PV} 890V330M${PH} 890V330" stroke="#9B6C49" stroke-width="16"/><path d="M${PV} 338Q${(PV + PH) / 2} 376 ${PH} 338" stroke="#8c7a63" stroke-width="6"/></g>`, 'lina');
// kläderna på linan, inget blått: [dx, bild, bredd, höjd i bild, storlek, vriden, fästets andel från överkanten, klämmornas avstånd]
const TVATT = [[-270, A + 'rekvisita/overall/cut/overall.png', 796, 760, 190, 0, 0.1, 26], [215, '../../storyboard-v2/lager/skjorta-gul.png', 876, 736, 158, 0, 0.1, 34],
  [385, A + 'rekvisita/tumvantar-rosa/cut/tumvante-rosa-2.png', 448, 684, 128, 180, 0.1, 16], [500, A + 'rekvisita/tumvantar-rosa/cut/tumvante-rosa-1.png', 449, 685, 128, 180, 0.1, 16]];
const LINID = ['05a', '05c', '05d'];
const tvatt = s => TVATT.map(([dx, f, w, h, st, v, fa, kl2], i) => { const x = LINA + dx, y = linaY(x), k = st / h, q = v ? -1 : 1;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(2.6 * Math.sin(s * 2.1 + 1.7 * i))})"><image href="${f}" width="${w}" height="${h}" transform="translate(0 ${f1(-fa * st)}) rotate(${v} 0 ${f1(st / 2)}) scale(${k.toFixed(4)}) translate(${-w / 2} 0)"/>${[-kl2, kl2].map(a => `<rect x="${a - 4}" y="-11" width="8" height="26" rx="4" fill="#C99A6B" stroke="#fff" stroke-width="2"/>`).join('')}</g>`; }).join('');
// strumporna, ett par: [plats på linan, släpper (s), plats i vagnen, vriden]
const PAR = [[-84, 41.75, 430, -9], [44, 42.0, 590, 12]];
const klammor = PAR.flatMap(([dx]) => [dx - 22, dx + 14]).map(a => `<rect x="${LINA + a}" y="${f1(linaY(LINA + a) - 11)}" width="8" height="26" rx="4" fill="#C99A6B" stroke="#fff" stroke-width="2"/>`).join('');
const tag = byggTag($('tag'), 4), sak = [1, 2, 3].map(i => grupp(tag.v[i].inne));
grupp($('fore'), `<g transform="translate(${XB} 985) scale(${400 / 1018}) translate(-509 -700)"><image href="${A}rekvisita/blabarsbuske/cut/blabarsbuske.png" width="1018" height="713"/>${[[300, 330], [420, 220], [560, 400], [680, 260], [780, 400], [240, 470], [500, 520]].map(([a, b], i) => `<g id="bb${i}">${bar(a, b, 34)}</g>`).join('')}</g>`, 'buske');
grupp($('bakom'), '', 'bakomrav'); document.querySelector('defs').insertAdjacentHTML('beforeend', '<clipPath id="bakomlok"><rect x="-500" y="0" width="3000" height="838"/></clipPath>');   // bakom loket: fötterna göms av hjulen
const fore = grupp($('fore'));   // lösa saker framför tåget (bär, fågeln på marken), ovanpå figurerna

// --- vägarna ------------------------------------------------------------------------------------------------------------------------
const IN0 = 26.5, MEL = 3652;   // mellanspelet fortsätter på samma bana som 06e (x 3189, 420 px/s vid s 66)
const X = {
  in: s => lerp(-1150, 640, 1 - Math.pow(1 - kl(s / 3.6), 2.2)),
  kor: s => { const u = Math.max(0, s - 6.9); return 640 + (u < 1.2 ? 300 * u * u / 2.4 : 180 + 300 * (u - 1.2)); },
  t1: s => { const u = s - IN0; return u > -1.5 ? -323 + 431 * u : -323 - 646.5 + 330 * (u + 1.5); },
  tittut: t0 => s => 1723 - 190 * (1 - sm((s - t0 + 0.2) / 0.75)),
  ut: (t0, x0) => s => { const u = Math.max(0, s - t0); return x0 + (u < 0.8 ? 230 * u * u / 0.8 : 184 + 420 * (u - 0.8)); },
  // vers 2: jämn lugn fart, vagn 2 är under strumpan vid 42,0
  v2: s => LINA - (2 * VX + 518 * LS) + 70 * (s - 42.0) - 1200 * Math.pow(Math.max(0, 41.4 - s) / 5.4, 2),   // kör fram till tvättlinan, så att den glider in i bild
  t2: s => -150 + 560 * Math.max(0, s - 53.4),
  mel: s => { const u = s - 67.6; return u < 0 ? MEL + 230 * u - 95 * Math.max(0, 67 - s) ** 2 : MEL + 230 * (Math.min(u, 1.4) - Math.min(u, 1.4) ** 2 / 2.8); },
  hem: () => { const u = NU - 143.9; return 640 + (u < 1.6 ? 190 * u * u / 3.2 : 152 + 190 * (u - 1.6)); },
  slut: s => X.mel(80) + 110 * Math.max(0, s - 82.7),
};
const XM = MEL + 161;                              // tågets läge när det stannat i mellanspelet
const PICK = [74, 75, 76], BARPL = [[260, 400], [320, 385], [385, 395], [290, 360], [350, 345], [410, 425], [240, 430]];
const FALLER = [1, 3, 4], BAR0 = [67.5, 67.25, 67.0].map((t0, i) => ({ t0, x0: X.mel(t0) + 3 * VX + BARPL[FALLER[i]][0] * LS, x1: X.mel(67.4) + 3 * VX + 345 + i * 80, y1: 968 + (i % 2) * 14 }));   // de översta bären (4, 3, 1) hoppar ur vagn 3 när hjulet går över stenen, det översta först
const BILDER = [
  ['02a', 0, X.in, 1], ['02b', 4.0, () => 640, 1], ['03a', 7.1, X.kor, 1], ['03b', 11.0, X.kor, 1], ['03c', 14.8, X.kor, 1], ['03d', 17.2, X.kor, 1],
  ['04a', 19.8, s => -2600 + 170 * (s - 19.8), 1], ['04b', 22.8, X.t1, 1, 1], ['04d', 29.3, () => 900, 1, 1], ['04e', 31.4, X.tittut(31.4), 4, 1], ['04f', 33.9, X.ut(33.9, 1723), 4, 1],
  ['05a', 36.0, X.v2, 4], ['05c', 39.9, X.v2, 4], ['05d', 41.4, X.v2, 4], ['05f', 45.9, s => 2100 - 60 * Math.pow(1 - kl((s - 45.9) / 0.9), 2) + 120 * Math.max(0, NU - 51.7) ** 2, 4],
  ['06a', 50.8, s => -2600 + 170 * (s - 50.8), 4], ['06b', 53.4, X.t2, 4, 1], ['06d', 59.4, s => s < 61 ? X.tittut(59.4)(s) : 1723 + 190 * del(61.0, 61.9, s), 4, 1], ['06e', 62.6, X.ut(62.6, 1913), 4, 1],
  ['07a', 66.0, X.mel, 4, 1], ['07b', 70.0, () => XM, 4, 1], ['07c', 73.0, () => XM, 4, 1], ['07d', 77.0, () => XM, 4, 1], ['07e', 80.0, () => XM, 4, 1],
  ['07f', 82.7, X.slut, 4, 1], ['04g', 0, () => -2600 + 170 * (NU - (SLUT ? 131 : 32.3)), 4],
  ['12d', 59.4, X.tittut(59.6), 4, 1], ['12e', 60.9, X.tittut(59.6), 4, 1],
  ['13a', 0, () => 640, 4], ['13b', 0, () => 640, 4], ['13c', 0, X.hem, 4], ['13f', 0, () => -600 + 190 * (NU - 147.1), 4], ['13g', 0, () => 190 * (NU - 147.1) - 600, 4], ['13h', 0, () => 640, 4],
].map(([id, fran, x, n, tunnel]) => ({ id, fran, x, n, tunnel }));
// stenen på rälsen (Sanna 2026-12-01): hjulen rullar över den, ett i taget, och vagnen vickar. Den lilla stöten får de översta bären att falla.
const SX = 2500, STENH = 26, STENID = id => !SLUT && (id === '06e' || id.startsWith('07'));
grupp($('spar'), `<path d="M${SX - 36} ${RALS + 2}Q${SX - 40} ${RALS - 17} ${SX - 16} ${RALS - STENH + 1}Q${SX + 10} ${RALS - STENH - 4} ${SX + 28} ${RALS - 18}Q${SX + 42} ${RALS - 8} ${SX + 35} ${RALS + 2}Z" fill="#B7AFA4" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round"/><path d="M${SX - 20} ${RALS - 16}Q${SX - 6} ${RALS - 23} ${SX + 8} ${RALS - 20}" fill="none" stroke="#D9D3C9" stroke-width="5" stroke-linecap="round"/>`, 'sten');
const hjulLyft = wx => { const r = HR * LS, d = Math.abs(wx - SX); return d * d >= r * r - (r - STENH) ** 2 ? 0 : Math.sqrt(r * r - d * d) - (r - STENH); };
const stenLyft = (i, x) => { const l = HJ[i ? 'vagn' : 'lok'].map(([hx]) => hjulLyft(x + i * VX + hx * LS)), m = i ? 0 : 0.8 * l[1]; return [Math.max(l[0], m), Math.max(l[l.length - 1], m)]; };
const SCEN13 = id => id >= '13' || id === '04g', fart = (b, s) => { if (SCEN13(b.id)) return ['13a', '13b', '13h'].includes(b.id) ? 0 : b.id === '13c' ? del(143.9, 145.5, NU) : 1; return kl((b.x(s + 0.05) - b.x(s - 0.05)) / 10 / 12); };
let F, TROG = 0;
// ett bär in i munnen: lyfter lite, sjunker till munnens höjd vid sidan av ansiktet och glider sist in i munnen (inte ner genom ögonen)
const iMun = (u, x0, y0, x1, y1, h) => { u = kl(u); return [lerp(x0, x1, u * u), lerp(y0, y1, 1 - (1 - u) ** 2) - h * Math.sin(Math.PI * u) * (1 - u)]; };
// trögheten: när tåget tar fart lutar sig alla lite bakåt, när det bromsar lite framåt. Tågets läge jämförs 0,42 s före och efter (i sångtid, inom bilden: utanför klippet fortsätter tåget rakt fram), så att lutningen sväller och klingar av utan hopp.
const troghet = (b, n0, n1) => { const nu = NU, a = 0.42, p = t => { NU = t; const v = b.x(tillS(t)); NU = nu; return v; };
  const x = t => t < n0 ? p(n0) + (p(n0 + 0.05) - p(n0)) / 0.05 * (t - n0) : t > n1 ? p(n1) + (p(n1) - p(n1 - 0.05)) / 0.05 * (t - n1) : p(t);
  return 3 * Math.tanh(-(x(nu + a) - 2 * x(nu) + x(nu - a)) / a / a / 1100); };
const trog = l => ({ ...l, boj: (l.boj || 0) + TROG, rikt: (l.rikt || 0) + 0.04 * TROG });

const duck = wx => del(60, 190, wx) * (1 - del(1900, 2020, wx));   // passagerarna dyker i tunneln

function rav(s, f, p, l = liv(s), ner = 0) { F.rav.stall(RAVX, 631 + 196 * ner, FSR); F.rav.rita(s, f, pos(F.rav.L, p, trog(l)), false); }
const R = (a, b, k) => ans(F.rav.L, a, b, k);

function passagerare(s, b, x) {
  const ombord = s > 45.9 && b.id !== '05f', l = liv(s, 0.8);
  for (const [n, i, t0, xx] of [['tilda', 3, 49.0, 640], ['pim', 4, 50.0, 520]]) {
    const fig = F[n + 'In'], L = fig.L, wx = x + i * VX + xx * LS;
    // kliver på som räven: böjer knäna, en lugn båge, byter lager när fötterna är på väg ner över vagnskanten, fjädrar och jublar
    if (b.id === '05f') { const t = NU, ute = F[n], u = kl((t - t0) / 0.85), [bx, by] = bage(u, n === 'tilda' ? 1020 : 690, 985, wx, TY + 520 * LS, 108), inne = u > 0.5 && by > TY + 400 * LS, luft = Math.sin(Math.PI * u), k = lerp(0.36, FS * LS, sm(u));
      const huk = puls(t0 - 0.42, t0 - 0.12, t0 - 0.06, t0 + 0.06, t), ned = bump(t0 + 0.8, t0 + 1.12, t), fj = bump(t0 + 1.08, t0 + 1.4, t), hurra = n === 'tilda' ? puls(49.95, 50.2, 51.9, 52.3, t) : puls(50.9, 51.1, 52.0, 52.4, t), kasta = n === 'tilda' && !EN ? Math.max(...[46.65, 47.1, 47.6, 48.1].map(q => bump(q - 0.12, q + 0.38, t))) : 0;
      const arm = 8 + 90 * Math.max(Math.sin(Math.PI * kl(u / 0.6)), hurra), f = ans(L, 'glad', 'jatteglad', Math.max(n === 'tilda' ? puls(46.5, 46.8, 48.2, 48.5, t) : 0, puls(t0 - 0.1, t0 + 0.15, t0 + 0.9, t0 + 1.1, t), hurra));
      const p = pos(L, { armar: [Math.max(arm, 8 + 84 * kasta), arm], strack: 0.035 * luft - 0.13 * puls(6.55, 6.85, 7.0, 7.3, t) - 0.085 * huk - 0.06 * ned + 0.025 * fj, bred: -0.02 * luft + 0.06 * huk + 0.045 * ned - 0.015 * fj, rikt: -0.5 * (n === 'tilda' && !EN ? puls(46.5, 46.7, 48.2, 48.5, t) : 0), upp: 0.6 * puls(t0 - 0.9, t0 - 0.6, t0 - 0.45, t0 - 0.3, t), svans: 8 * luft, lyft: -14 * (bump(51.0, 51.4, t) + bump(51.55, 51.95, t)) * (u >= 1) }, trog(liv(s, u > 0 && u < 1 ? 0 : 0.8 * (1 - huk))));
      const kp = kedjaPose(n); if (kp) Object.assign(p, kp);
      ute.vis(!inne); fig.vis(inne);
      if (!inne) { ute.stall(bx, by, k); ute.rita(s, f, p, true, u <= 0); } else { fig.stall((bx - x - i * VX) / LS, (by - TY) / LS, k / LS); fig.rita(s, f, p, u < 1, false); }
      continue; }
    F[n].vis(false); fig.vis(ombord); if (!ombord) continue;
    let f = ans(L, 'glad', 'jatteglad', Math.max(puls(50.8, 51.1, 53, 53.4, s), puls(62.6, 62.9, 66, 66.6, s), puls(76.8, 77, 79, 79.4, s), puls(81.0, 81.2, 82.4, 82.8, s))), p = {}, ner = b.tunnel ? duck(wx) : 0;
    if (b.id === '07e') { const t1 = n === 'tilda' ? 80.95 : 81.35, gap = puls(t1 - 0.6, t1 - 0.35, t1, t1 + 0.12, s), tugg = del(t1 + 0.1, t1 + 0.25, s);
      f = ans(L, 'nyfiken', 'glad', tugg); if (gap > 0.02) f = { ...f, mun: [30, 48 * gap, 1, 456], streck: 0 }; p = { upp: 0.5 * gap, strack: -0.02 * tugg * Math.abs(Math.sin(Math.PI * (s - t1) / 0.5)) }; }
    if (['13b', '13h', '13c', '13f'].includes(b.id)) { const f2 = n === 'tilda' ? 0.25 : 0.5; f = ans(L, 'glad', 'jatteglad', 1); p = { armar: [8, 8 + (NU > 143.9 ? vink(144.3, 149, f2) : vink(138.9, 143.4, f2))] }; }
    if (b.id === '07b' || b.id === '07a' && s > 67.3) f = ans(L, 'glad', 'forvanad', 0.8);
    fig.stall(xx, 520 + 210 * ner, FS); fig.rita(s, f, pos(L, p, trog(l)), false);
  }
}
function saker(s, b, x) {
  // fågeln: flyger in och landar på vagn 1 (38,5), sitter där; i mellanspelet är den på marken
  const lf = s < 36 ? null : s < 38.5 ? (() => { const u = kl((s - 36.5) / 2.0), [a, c] = bage(sm(u), -950, 40, 520, 452, 30); return [a, c, 1 - del(38.3, 38.55, s)]; })() : [520, 452, 0.9 * puls(50.8, 51.0, 53, 53.3, s) + 0.9 * puls(62.6, 62.9, 64.5, 65, s)];
  const pa = lf && !(s >= 73 && s < 80), ner = b.tunnel && lf ? duck(x + VX + 450) : 0;
  sak[0].innerHTML = pa ? fagel(lf[0], lf[1] + 80 * ner - 14 * Math.abs(Math.sin(Math.PI * s)) * (s > 38.6 ? 0.5 : 0), 330, { t: s, flax: lf[2], oppen: Math.max(bump(38.6, 38.9, s), bump(39.1, 39.4, s), bump(61.5, 61.9, s)), blink: s % 3.1 < 0.12 ? 1 : 0 }, 2 * Math.sin(Math.PI * s)) : '';
  // strumpan: hänger på linan, släpper vid 41,7 och faller över kanten ner i vagn 2
  const wxs = x + 2 * VX + 400;
  const pa2 = s >= 36 && (b.id === '05c' || b.id === '05d' || s > 42.2);
  sak[1].innerHTML = !pa2 ? '' : PAR.map(([dx, t0, vx, v], i) => { const u = kl((s - t0) / 0.5), hx = (LINA + dx - (x + 2 * VX)) / LS; return s < t0 ? '' : strumpa(lerp(hx, vx, sm(u)), lerp((linaY(LINA + dx) + 76 - TY) / LS, 352, u * u) + (b.tunnel ? 130 * duck(wxs) : 0) + 12 * bump(t0 + 0.5, t0 + 0.75, s), 283, v * sm(u) + 3 * Math.sin(s * 2 + i) * (u >= 1), i); }).join('');
  $('tvatt').innerHTML = LINID.includes(b.id) ? tvatt(s) : '';
  $('klammor').innerHTML = b.id === '05a' || b.id === '05c' || b.id === '05d' ? klammor : '';
  $('strumpalina').innerHTML = LINID.includes(b.id) ? PAR.map(([dx, t0], i) => s >= t0 ? '' : `<g transform="rotate(${f1(3 * Math.sin(s * 2.4 + 0.8 * i))} ${LINA + dx} ${f1(linaY(LINA + dx))})">${strumpa(LINA + dx, linaY(LINA + dx) + 76, 170, 0, i)}</g>`).join('') : '';
  // bären: sju kastas över kanten i vagn 3 (46,0–47,6)
  let inne = '', ute = '';
  BARPL.forEach(([a, c], i) => { const t0 = 46.3 + 0.22 * i, u = EN ? 1 : (s - t0) / 0.7; if (EN ? ENU < LAND[i] : s < t0) return;
    const j = FALLER.indexOf(i), borta = !SLUT && s >= 67 && j >= 0;                              // de tre första hoppar ur i mellanspelet
    if (borta) { const tb = PICK[j] + 0.15, v = (s - tb) / 0.75; if (v < 0) { const q = BAR0[j], w = (s - q.t0) / 0.75; if (w >= 1 || w < 0) { if (w >= 1) { const r = kl((s - q.t0 - 0.75) / 0.5); ute += bar(q.x1, q.y1 - 10 * bump(0, 0.6, r), 21); } else inne += bar(a, c, 36); } else { const [bx, by] = bage(w, q.x0, TY + c * LS, q.x1, q.y1, 46); ute += bar(bx, by, 21); } }
      else if (v < 1) { const q = BAR0[j], [bx, by] = bage(v, q.x1, q.y1, x + 3 * VX + a * LS, TY + c * LS, 70); if (v < 0.7) ute += bar(bx, by, 21); else inne += bar((bx - x - 3 * VX) / LS, (by - TY) / LS, 36); } else inne += bar(a, c, 36); return; }
    if (u < 1) { const [bx, by] = bage(u, 885, 835, x + 3 * VX + a * LS, TY + c * LS, 60); if (u < 0.75) ute += bar(bx, by, 21); else inne += bar((bx - x - 3 * VX) / LS, (by - TY) / LS, 36); }
    else if (!(SLUT || b.id === '07e' || s > 80) || i < 3 || i > 4) inne += bar(a, c + (b.id === '07a' ? -18 * bump(66.95, 67.3, s) : 0), 36); });
  if (b.id === '07e') [[4, 3, 640, 80.3, 80.95, 16], [3, 4, 520, 80.7, 81.35, 0]].forEach(([i, v, xx, t0, t1, dy]) => { const [a, c] = BARPL[i], u = (s - t0) / (t1 - t0); if (u < 0) inne += bar(a, c, 36); else if (u < 1) { const [bx, by] = iMun(u, x + 3 * VX + a * LS, TY + c * LS, x + v * VX + xx * LS, TY + 520 * LS - 465 * FS * LS + 8 + dy, 55); ute += bar(bx, by, lerp(21, 13, del(0.7, 1, u))); } });
  // fågeln i mellanspelet
  if (s >= 73 && s < 77) { const st = BAR0.map(q => q.x1 - 78), i = s < 74.5 ? 0 : s < 75.5 ? 1 : 2, h = s < 74.5 ? 0 : s < 75.5 ? kl((s - 74.45) / 0.4) : kl((s - 75.45) / 0.4);
    let fx, fy = 975; if (s < 73.8) { const u = sm((s - 73) / 0.8); fx = lerp(st[0] - 330, st[0], u); fy = lerp(640, 975, u); } else fx = i ? lerp(st[i - 1], st[i], h) : st[0]; fy -= i ? 30 * Math.sin(Math.PI * h) : 0;
    const pick = Math.max(...PICK.map(t => puls(t - 0.18, t + 0.02, t + 0.12, t + 0.35, s)));
    ute += fagel(fx, fy, 200, { t: s, flax: 1 - del(73.65, 73.85, s), oppen: 0.7 * pick }, 26 * pick); }
  if (b.id === '07d') { const kom = sm((s - 77) / 0.6), ga = del(78.9, 79.9, s), bx = x + RAVX * LS, fx = bx - 150 - 260 * (1 - kom) + 60 * ga, fy = 610 - 60 * (1 - kom) - 420 * ga + 5 * Math.sin(s * 6);
    ute += fagel(fx, fy, 150, { t: s, flax: 1, oppen: puls(77.7, 77.82, 78.2, 78.4, s) }); const nb = [fx + 72, fy - 92], mu = [bx + 0, 779 - 470 * FSR * LS], u = (s - 77.85) / 0.55;
    if (u < 0) ute += bar(nb[0] + 4, nb[1], 13); else if (u < 1) { const [p, q] = iMun(u, nb[0] + 4, nb[1], ...mu, 12); ute += bar(p, q, lerp(13, 8, u)); } }
  sak[2].innerHTML = inne; fore.innerHTML = ute;
}
grupp($('bakom'), '', 'tvatt'); grupp($('bakom'), '', 'strumpalina'); grupp($('bakom'), '', 'klammor');

function rok(s, b) { let h = '';
  if (b.fran !== 45.9 && !LINID.includes(b.id) && !(b.id >= '07b' && b.id < '07f')) for (let i = Math.ceil((NU - 1.6 - TAKT0) / BEAT); i * BEAT + TAKT0 <= NU; i++) { const t0 = i * BEAT + TAKT0, u = (NU - t0) / 1.6; if (u < 0 || u >= 1 || t0 < ID.findLast(k => k[1] <= NU)[1]) continue; const nu = NU, s0 = tillS(t0); NU = t0; const x1 = b.x(s0), f0 = fart(b, s0); NU = nu; if (f0 < 0.15) continue;
    const x0 = x1 + 751 * LS; if (b.tunnel && x0 > 150 && x0 < 1860) continue;
    h += puff(x0 - 40 * u, TY + 190 * LS - 8 - 120 * sm(u), 11 + 22 * Math.sqrt(u), 1 - sm((u - 0.5) / 0.5)); }
  $('rok').innerHTML = h; }

const SPEL = {
  '02a': () => ombordKamera(),
  '02b': () => ombordKamera(),
  '03a': (s, x) => { rav(s, R('glad', 'jatteglad', bump(7.4, 9, s)), {}); const k = del(7.3, 10.4, s); kamera(lerp(1.14, 1.9, k), x + lerp(270, 285, k), lerp(570, 650, k)); },
  '03b': (s, x) => { rav(s, R('glad', 'glad', 0), {}); kamera(1.5, x + 75, 625); },
  '03c': (s, x) => { rav(s, R('glad', 'glad', 0), {}); kamera(3.3, x + 312, 884); },
  '03d': (s, x) => { const v = puls(17.4, 17.7, 19.2, 19.5, s); rav(s, R('glad', 'jatteglad', v), { armar: [8, 8 + v * (84 + 12 * Math.sin(2 * Math.PI * (s - 17.5) / 0.5))] }); kamera(2.5, x + 285, 650); },
  '04a': (s, x) => jubel(s, x, 19.8, 2.0), '06a': (s, x) => jubel(s, x, 50.8, 2.1, 355),
  '04b': (s, x) => { rav(s, R('glad', 'jatteglad', 1.2 * Math.max(bump(22.9, 24, s), del(26.2, 26.5, s))), { rikt: 0.55 * del(24.5, 25.3, s), armar: [8 + 92 * puls(22.95, 23.25, 24.0, 24.4, s), 8 + 92 * puls(22.95, 23.25, 24.0, 24.4, s)] }); kamera(lerp(1.34, 1.12, del(23, 26.5, s)), mjukmin(x + 330, 70, 300), lerp(595, 570, del(23, 26.5, s))); },
  '04d': (s) => { rav(s, R('glad', 'glad', 0), {}); const u = (s - 29.7) / 1.7; if (u > 0 && u < 1) $('rokbakom').innerHTML = puff(1010 + 40 * u, 250 - 140 * sm(u), 40 + 14 * u, 1 - sm((u - 0.6) / 0.4)); kamera(0.975, 1000, 558); },
  '04e': (s) => { tittut(s, 31.88, 32.55, 32.92); kamera(2.3, 1985, 705); },
  '04f': (s, x) => { skratt(s); kamera(1.15, 1800 + 0.72 * (x - 1723), 575); },
  // engelska gissningspauser: räven blir nyfiken på frågan och tittar sig omkring i takt (ett halvt varv per 4 slag) tills svaret (KIKA: [frågan, svaret/slutet])
  '05a': (s, x) => { if (EN && ENU < KIKA.a[1]) { const [a, l] = kika(KIKA.a); rav(s, R('glad', 'nyfiken', a), { upp: 0.9 * a, rikt: -0.5 * a + 0.45 * l }); kamera(1.25, x - 150, 590); return; }
    const f = puls(36.1, 36.5, 38.3, 38.6, s), g = del(38.7, 39, s), k = del(37.6, 38.8, s);   // helbild direkt efter klippet, kameran följer fågeln den in och landar på den och räven
    rav(s, g > 0 ? R('nyfiken', 'jatteglad', g) : R('glad', 'nyfiken', f), { upp: 0.9 * f, rikt: -0.5 * f - 0.6 * g }); kamera(lerp(1.25, 1.85, k), x + lerp(-150, 40, k), lerp(590, 615, k)); },
  '05c': (s, x) => { const l = del(39.95, 40.3, s); rav(s, R('glad', 'nyfiken', l), { rikt: -0.9 * l, upp: 0.3 * l }); const k = del(39.9, 40.8, s); kamera(lerp(1.85, 1.35, k), x + lerp(40, -240, k), lerp(615, 600, k)); },
  '05d': (s, x) => { rav(s, R('glad', 'jatteglad', 1), { rikt: -0.6 }); const k = del(41.4, 42.0, s); kamera(lerp(1.35, 1.75, k), x + lerp(-240, 2 * VX + 330, k), lerp(600, 622, k)); },
  '05f': (s, x) => { if (EN && ENU < KIKA.f[1] + 0.4) { const [a, l] = kika(KIKA.f), g = del(KIKA.f[1], KIKA.f[1] + 0.4, ENU);
      rav(s, g > 0 ? R('nyfiken', 'jatteglad', g) : R('glad', 'nyfiken', a), { upp: 0.6 * a * (1 - g), rikt: -0.6 * g + (1 - g) * (-0.3 * a + 0.45 * l) }); } else rav(s, R('glad', 'jatteglad', 1), { rikt: -0.6 }); const k = del(49.8, 51.6, NU); kamera(lerp(1.05, 1.3, k), lerp(780, 800, k), lerp(585, 625, k)); },
  '06b': (s, x) => { rav(s, R('jatteglad', 'glad', del(55, 56, s)), { rikt: 0.4 }); const k = del(57.4, 59.2, s);
    for (const [t0, dx] of [[57.6, 0], [58.3, -50]]) { const u = (s - t0) / 1.6; if (u > 0 && u < 1) $('rok').innerHTML += puff(130 + dx - 60 * u, 560 - 220 * sm(u), 24 + 30 * u, 1 - sm((u - 0.5) / 0.5)); }
    kamera(lerp(1.05, 1.22, k), lerp(-70, 170, k), lerp(575, 600, k)); },
  '06d': (s) => { tittut(s, 59.6, 60.6, 61.25); kamera(1.85, 1990, 665); },
  '06e': (s, x) => { skratt(s); kamera(0.975, mjukmax(2350, x - 330, 250), 558); },
  '07a': (s, x) => { const o = del(67.1, 67.5, s); rav(s, R('glad', 'forvanad', o), { rikt: -0.6 * o }); kamera(0.975, x - 330 - 600 * del(66.0, 67.6, s), 558); },
  '07b': (s, x) => { const l = del(71, 71.6, s), suck = bump(71.9, 72.8, s); rav(s, R('forvanad', 'ledsen', l), { rikt: -0.75 + 0.55 * puls(70.7, 71.0, 71.5, 71.8, s), upp: -0.4 * l, strack: 0.02 * bump(71.7, 72.1, s) - 0.04 * suck }, liv(s, 0.3)); kamera(lerp(2.2, 2.5, del(70, 73, s)), x + 335, 690); },
  '07c': (s, x) => { rav(s, R('ledsen', 'glad', del(74, 75, s)), {}); kamera(1.75, lerp(BAR0[0].x1, BAR0[2].x1, del(74.3, 76.1, s)) + 90, 800); },
  '07d': (s, x) => { const gap = puls(77.45, 77.75, 78.4, 78.55, s), tugg = del(78.45, 78.75, s); let f = R('nyfiken', 'jatteglad', tugg * (s > 79.2 ? 1 : 0.35)); if (gap > 0.02) f = { ...f, mun: [30, 50 * gap, 1, 456], streck: 0 };
    rav(s, f, { rikt: -0.35 * (1 - tugg), strack: -0.02 * tugg * (1 - del(79.2, 79.4, s)) * Math.abs(Math.sin(2 * Math.PI * (s - 78.5))), armar: [8 + 92 * puls(79.2, 79.5, 80.2, 80.4, s), 8] }, liv(s, 0.5)); kamera(2.4, x + 200, 675); },
  '07e': (s, x) => { rav(s, R('glad', 'glad', 0), {}); kamera(1.5, x + 3.5 * VX + 330, 640); },
  '07f': (s, x) => { const v = puls(84.6, 85, 87.6, 88.2, NU); rav(s, R('glad', 'jatteglad', v), { armar: [8, 8 + v * (84 + 12 * Math.sin(2 * Math.PI * (NU - 85) / 0.6))] }); kamera(0.975, x - 930 + 600 * del(84.4, 87.0, NU), 558); },
  '04g': (s, x) => { const t0 = SLUT ? 131.2 : 32.4; jubel(NU, x, t0, 1.75, 330); },
  '12d': (s) => { tittut(s, 59.6, 60.6, 61.25); kamera(1.25, 1700, 590); },
  '12e': (s) => { tittut(s, 59.6, 60.6, 61.25); kamera(2.4, 1985, 700); },
  '13a': (s, x) => { const g = puls(137, 137.3, 138.2, 138.6, NU); rav(s, R('glad', 'jatteglad', g), { strack: -0.05 * Math.max(bump(137.3, 137.65, NU), bump(137.85, 138.2, NU)), armar: [8, 8 + 92 * g] }, liv(s, 0.5)); for (const t0 of [137.4, 137.95]) { const u = (NU - t0) / 1.1; if (u > 0 && u < 1) $('rok').innerHTML += puff(x + 751 * LS - 24 * u, TY + 106 - 110 * sm(u), 14 + 24 * Math.sqrt(u), 1 - sm((u - 0.5) / 0.5)); } kamera(lerp(1.62, 1.72, del(136.6, 138.6, NU)), x + 300, 615); },
  '13b': (s, x) => { rav(s, R('glad', 'jatteglad', 1), { armar: [8, 8 + vink(138.9, 143.4)] }, liv(s, 0.6)); kamera(0.975, x - 330 - 600 * del(139.4, 141.5, NU), 558); },
  '13c': (s, x) => { rav(s, R('jatteglad', 'glad', del(144, 145, NU)), {}); kamera(0.975, x - 930 + 600 * del(143.9, 146.6, NU), 558); },
  '13h': (s, x) => { rav(s, R('glad', 'jatteglad', 1), {}); kamera(1.5, x + 3.5 * VX + 330, 640); },
  '13f': (s, x) => { rav(s, R('glad', 'jatteglad', 1), {}); kamera(1.35, x + 3.5 * VX + 330, 620); },
  '13g': (s, x) => { rav(s, R('glad', 'jatteglad', 1), { armar: [8, 8 + vink(149.6, 152.4)] }); kamera(lerp(1.9, 2.15, del(149.4, 152, NU)), x + lerp(440, 250, del(150.2, 152, NU)), 660); },
};
// Räven kliver på (sångtid 0–9, Sanna 2026-12-01: "polish going in train"): väntar på andra sidan rälsen, jublar åt tåget, skuttar in bakom loket (bara öronen
// syns), hukar sig och poppar upp i hytten som ett tittut. Samma storlek hela vägen; lagret byts medan han är helt gömd: inget går genom något.
const UTE = FSR * LS, BAKY = 892, ombordKamera = () => { const k = del(4.2, 6.0, NU); kamera(lerp(1.32, 1.75, k), lerp(870, 850, k), lerp(655, 672, k)); };
const ombordGung = () => { const u = NU - 6.45, g = u < 0 || u > 1.2 ? 0 : Math.exp(-3 * u) * Math.sin(u * 15); return [5 * Math.max(0, g), 5 * Math.max(0, -g)]; };   // loket gungar till när han landar
function ombord() {
  const t = NU, L = F.rav.L, xh = 640 + RAVX * LS, inne = t >= HOPP[0], u = kl((t - HOPP[0]) / 0.42), e = t - HOPP[0] - 0.42;
  const ga = kl((t - 3.3) / 1.6), steg = ga > 0 && ga < 1 ? Math.abs(Math.sin(3 * Math.PI * ga)) : 0, land = [3.83, 4.37, 4.9].reduce((m, c) => Math.max(m, bump(c - 0.06, c + 0.16, t)), 0);
  const sk = Math.max(bump(1.2, 1.65, t), bump(1.8, 2.25, t)), hej = puls(1.1, 1.4, 2.6, 3, t), huk = del(5.7, 6.1, t) * (inne ? 0 : 1), ned = e < 0 ? 0 : Math.exp(-5 * e) * Math.sin(e * 13);
  const titt = puls(5.0, 5.25, 5.5, 5.75, t), hurra = puls(6.4, 6.65, 8.4, 8.8, t), arm = 8 + 90 * Math.max(hej, hurra);
  const f = !inne ? ans(L, 'nyfiken', 'jatteglad', del(0.9, 1.2, t)) : ans(L, 'glad', 'jatteglad', puls(6.3, 6.5, 8.5, 8.9, t));
  const l = liv(0, inne ? 0.6 * u : 0.7 * (1 - Math.min(1, steg * 2 + huk)));
  const p = pos(L, { armar: [arm, arm], lyft: -44 * sk - (t < 3.83 ? 110 : 250) * steg - 430 * titt - 20 * bump(7.55, 7.95, t) - 16 * bump(7.95, 8.3, t), strack: inne ? 0.05 * Math.sin(Math.PI * u) - 0.06 * ned : -0.04 * land, bred: inne ? -0.02 * Math.sin(Math.PI * u) + 0.035 * ned : 0.03 * land,
    rikt: -0.5 * puls(0, 0.01, 0.9, 1.3, t) - 0.55 * puls(3.0, 3.4, 5.6, 5.8, t), luta: -3.5 * puls(3.2, 3.5, 4.6, 4.95, t) }, l);
  F.ravUte.vis(!inne); F.rav.vis(inne);
  if (!inne) { $('bakomrav').setAttribute('clip-path', t > 4.1 ? 'url(#bakomlok)' : 'none'); F.ravUte.stall(lerp(1340, xh, sm(ga)), BAKY + 90 * huk, UTE); F.ravUte.rita(0, f, p, true, ga < 0.15); }
  else { F.rav.stall(RAVX, 631 + 330 * (1 - Math.sin(Math.PI / 2 * u)) , FSR); F.rav.rita(0, f, p, false, false); }
}
const vink = (a, b, f = 0) => puls(a + f, a + f + 0.35, b, b + 0.35, NU) * (84 + 12 * Math.sin(2 * Math.PI * (NU - a - f) / 0.6));
// slutet: kritirisen sluter sig runt räven (svart, som prenumerera-kortet öppnar ur)
const iris = t => t < 150.6 ? '' : kritiris(t < 152.35 ? lerp(1400, 300, del(150.8, 152.0, t)) : lerp(300, 0, del(152.35, 152.9, t)), 948, 530, t);
function jubel(s, x, t0, z, dx = 330) { const k = Math.max(bump(t0 + 0.65, t0 + 1.2, s), bump(t0 + 1.65, t0 + 2.2, s)), h = puls(t0 + 0.4, t0 + 0.7, t0 + 2.3, t0 + 2.7, s);
  rav(s, R('glad', 'jatteglad', h), { armar: [8 + 92 * h, 8 + 92 * h], lyft: -34 * k, strack: 0.02 * k }); kamera(z, x + dx - 20, 668); }
// Engelska gissningspausen före "Blueberries!" (Sanna 2026-12-05: "panda picking berries passing to raccoon loading up train"): när tåget har stannat
// plockar pandan ett bär ur busken med vänstra tassen, flyttar det till den högra och räcker det till tvättbjörnen, som tar emot och slänger upp det
// i vagn 3. Fyra varv, två slag var, det sista landar på "Blueberries!". Tassarna mäts i bilden (armens yttersta del åt det håll den pekar).
const KEDJA = [52.0, 53.11, 54.23, 55.34], KBAR = [[0], [1, 2], [3, 4], [5, 6]], KBUSK = [4, 3, 2, 6], KLAND = 1.8;
const LAND = BARPL.map((_, i) => KEDJA[KBAR.findIndex(q => q.includes(i))] + KLAND);
const BUSKBAR = [[300, 330], [420, 220], [560, 400], [680, 260], [780, 400], [240, 470], [500, 520]].map(([a, b]) => [XB + (a - 509) * 400 / 1018, 985 + (b - 700) * 400 / 1018]);
const kAktiv = () => EN && ENU > KEDJA[0] - 0.1 && ENU < KEDJA.at(-1) + KLAND + 0.1;
function kedjaPose(n) { if (!kAktiv()) return null; let a = 0, b = 0, c = 0;
  for (const k of KEDJA) { const r = ENU - k;
    if (n === 'pim') { a = Math.max(a, puls(0, 0.3, 0.45, 0.65, r)); b = Math.max(b, puls(0.55, 0.75, 0.95, 1.15, r)); }
    else { a = Math.max(a, puls(0.6, 0.85, 1.0, 1.2, r)); c = Math.max(c, puls(1.0, 1.2, 1.3, 1.55, r)); } }
  return n === 'pim' ? { armar: [8 + 82 * a, 8 + 70 * b], rikt: -0.6 * a + 0.5 * b, luta: -4 * a + 2 * b }
    : { armar: [8 + 72 * a + 60 * c, 8], rikt: -0.55 * a * (1 - c), upp: 0.5 * c }; }
// tassen i världen: tassens spets i armbilden (1024-rutan, armen ur pim-arm-l.png, likadan hos tvättbjörnen) genom armens egen transform
const TASS = { l: [172, 662], r: [844, 662] };
function tass(fig, n) { const e = [...fig.g.querySelectorAll('.arm-' + n)].find(q => q.getAttribute('opacity') !== '0');
  const p = new DOMPoint(...TASS[n]).matrixTransform(fore.getScreenCTM().inverse().multiply(e.getScreenCTM())); return [p.x, p.y]; }
function kedja(b, x) {
  BUSKBAR.forEach((_, i) => { const k = KBUSK.indexOf(i), e = $('bb' + i); if (e) e.style.display = EN && k >= 0 && ENU > KEDJA[k] + 0.3 ? 'none' : ''; });
  if (b.id !== '05f' || !kAktiv()) return;
  const P = kedjaPose('pim'), T = kedjaPose('tilda'), pl = tass(F.pim, 'l'), pr = tass(F.pim, 'r'), tl = tass(F.tilda, 'l');
  let ute = '', inne = '';
  KEDJA.forEach((k, j) => { const r = ENU - k; if (r < 0.3 || r >= KLAND) return;
    KBAR[j].forEach((i, m) => { const d = [14 * m, -8 * m], [a, c] = BARPL[i], vw = [x + 3 * VX + a * LS, TY + c * LS]; let pt;
      if (r < 0.45) pt = bage((r - 0.3) / 0.15, ...BUSKBAR[KBUSK[j]], pl[0] + d[0], pl[1] + d[1], 20);
      else if (r < 0.62) pt = [pl[0] + d[0], pl[1] + d[1]];
      else if (r < 0.75) { const u = sm((r - 0.62) / 0.13); pt = [lerp(pl[0], pr[0], u) + d[0], lerp(pl[1], pr[1], u) + d[1] + 16 * Math.sin(Math.PI * u)]; }
      else if (r < 0.82) pt = [pr[0] + d[0], pr[1] + d[1]];
      else if (r < 1.02) pt = bage((r - 0.82) / 0.2, pr[0] + d[0], pr[1] + d[1], tl[0] + d[0], tl[1] + d[1], 45);
      else if (r < 1.22) pt = [tl[0] + d[0], tl[1] + d[1]];
      else { const v = (r - 1.22) / (KLAND - 1.22), [bx, by] = bage(v, tl[0] + d[0], tl[1] + d[1], ...vw, 70); if (v >= 0.75) { inne += bar((bx - x - 3 * VX) / LS, (by - TY) / LS, 36); return; } pt = [bx, by]; }
      ute += bar(pt[0], pt[1], 21); }); });
  fore.insertAdjacentHTML('beforeend', ute); sak[2].insertAdjacentHTML('beforeend', inne);
}
const KIKA = { a: [31.6, 35.8], f: [49.7, 56.9] };   // engelsk sångtid
const kika = ([a, b]) => [del(a + 0.1, a + 0.5, ENU), Math.sin(Math.PI * (ENU - a - 0.6) / (4 * BEAT_EN)) * del(a + 0.6, a + 1.2, ENU) * (1 - del(b - 1.4, b - 0.6, ENU))];
function tittut(s, a, b, c) { const upp = Math.max(puls(a, a + 0.24, b, b + 0.25, s), del(c, c + 0.24, s)), v = Math.max(puls(a + 0.1, a + 0.3, b - 0.15, b + 0.05, s), del(c + 0.1, c + 0.3, s));
  rav(s, R('fnissig', 'jatteglad', upp * 1.5), { armar: [8 + 92 * v, 8 + 92 * v], strack: 0.05 * bump(a + 0.05, a + 0.5, s) + 0.05 * bump(c + 0.05, c + 0.5, s) }, liv(s, 0.4), 1 - upp); }
function skratt(s) { const a = 100 - 4 * Math.cos(2 * Math.PI * NU); rav(s, R('jatteglad', 'skrattar', 1), { armar: [a, a] }); }

window.seek = t => {
  sattNu(t, T0, T1 - 0.01); const s = tillS(NU), nr = ID.findLastIndex(k => k[1] <= NU), id = ID[nr][0], b = BILDER.find(q => q.id === id), T = b.tunnel;
  // engelska: gissningspauserna är 6–7 s (2 s på svenska). Tåget rullar i verklig tid i stället för att nästan stå still (Sanna 2026-12-05 "too slow, improve flow"):
  // 05a fortsätter v2-banan bakåt i tiden, 05f glider in till busken på 2,5 s efter klippet på "What is blue?"
  const sx = EN && id === '05a' && ENU < KIKA.a[1] ? tillS(enTillSv(KIKA.a[1])) - KIKA.a[1] + ENU : s,
    x = b.x(sx) - (EN && id === '05f' ? 900 * (1 - sm((ENU - KIKA.f[0]) / 2.5)) ** 2 : 0);
  document.querySelectorAll('.tunnel').forEach(e => { e.style.display = T ? '' : 'none'; }); $('tuva').style.display = T ? '' : 'none'; $('rokbakom').innerHTML = '';
  $('lina').style.display = LINID.includes(b.id) ? '' : 'none'; $('buske').style.display = b.id === '05f' ? '' : 'none';
  const skarv = i => b.id.startsWith('02') && i === 0 ? ombordGung() : STENID(b.id) ? stenLyft(i, x) : b.id === '07e' ? 8 * bump(80.35, 80.65, s) : b.id === '03c' ? 2.5 * Math.pow(Math.abs(Math.cos(Math.PI * s / BEAT)), 12) : 0;
  $('sten').style.display = STENID(b.id) ? '' : 'none'; stallTag(tag, x, sx, fart(b, sx) + (EN && id === '05f' ? 0.9 * (1 - kl((ENU - KIKA.f[0]) / 2.5)) : 0), b.n, skarv); rok(s, b); TROG = troghet(b, ID[nr][1], (ID[nr + 1] || [0, T1])[1] - 0.02);
  F.ravUte.vis(false); F.rav.vis(true); if (!SLUT && s < 7.1) ombord();
  saker(s, b, x); passagerare(s, b, x); kedja(b, x); SPEL[b.id](s, x);
  if (b.id === '02b' && s > 6.2) $('rok').innerHTML += [0, 1].map(i => puff(x + 751 * LS, TY + 110 - 110 * sm((s - 6.3 - 0.3 * i) / 1.2), 12 + 22 * kl((s - 6.3 - 0.3 * i)), s > 6.3 + 0.3 * i ? 1 - sm((s - 6.7 - 0.3 * i) / 0.6) : 0)).join('');
  if (b.id === '03b') fore.innerHTML += [[11.4, -330, 700], [11.5, 420, 640], [11.6, 480, 800], [13.2, -240, 800], [13.3, 500, 560], [13.4, 60, 520]].map(([t0, a, c]) => stjarna(x + a, c, 20 * bump(t0, t0 + 0.9, s))).join('');
  const vaj = 7 * Math.sin(s * 2.6);
  $('tuva').innerHTML = `<g transform="translate(1010 948)" fill="none" stroke-linecap="round">${[[-26, -34, 0.6], [-12, -52, 0.8], [2, -62, 1], [16, -50, 0.9], [28, -32, 0.7]].map(([dx, dy, k]) => `<path d="M${dx * 0.5} 0 Q${dx * 0.7} ${dy * 0.6} ${f1(dx + vaj * k)} ${dy}" stroke="#5E9A3E" stroke-width="8"/>`).join('')}</g>`;
  const sv = SVEP.find(c => NU > c - 0.8 && NU < c + 0.8); kritsvep(sv ? (NU - sv + 0.8) / 1.6 : 0, SVEPFARG);
  $('over').innerHTML = SLUT ? moln(1 - (NU - 117.4) / 0.9, true) + iris(NU) : moln((NU - 88.2) / 0.7);
  $('hal').innerHTML = !SLUT && NU < HAL_T ? papperHal(NU / HAL_T) : '';      // ritintrots papper öppnar sig (../papper.js)
  boil(NU); window.kant?.uppdatera();
};
window.ready = (async () => {
  await laddaRiggar();
  F = { rav: ny('rav', tag.v[0].inne), tildaIn: ny('tilda', tag.v[3].inne), pimIn: ny('pim', tag.v[4].inne) };
  tag.v[3].inne.appendChild(sak[2]);                           // bären ligger framför tvättbjörnen
  for (const n of ['rav', 'pim', 'tilda']) F[n === 'rav' ? 'ravUte' : n] = ny(n, $(n === 'rav' ? 'bakomrav' : 'fore'));
  $('fore').appendChild(fore); F.tilda.vis(false); F.pim.vis(false);
  await bilderKlara(); window.seek(0); return true;
})();
