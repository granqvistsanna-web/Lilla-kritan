// 012 Blå sången: storyboardens bilder. Världen som i ../scener/tunnelprov: plattan och tunneln 1:1 i 2000-rutan, rälsen på RALS,
// tåget i 1024-rutor × LS. Räven sitter som bild 1 (Sanna 2026-12-01). board.html laddar; bygg.mjs ritar en bild per rad i storyboard.md.
const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id), P = () => $('plats'), F = () => $('fig'), O = () => $('over');
const R = '/assets/rekvisita/', TG = R + 'taget-blatt/cut/', RALS = 897, LS = 0.6, FS = 0.476, BLA = '#2F6FD6';
const grupp = (p, h = '', tr) => { const g = document.createElementNS(NS, 'g'); g.innerHTML = h; if (tr) g.setAttribute('transform', tr); p.appendChild(g); return g; };
const bild = (f, w, h, x = '') => `<image href="${f}" width="${w}" height="${h}" ${x}/>`;
const kam = (z, cx, cy) => { $('kamera').setAttribute('transform', `translate(${960 - cx * z} ${540 - cy * z}) scale(${z})`); $('flytt').setAttribute('scale', 2.5 / z); };
let L = {}, KONT = '';

// --- platserna -------------------------------------------------------------------------------------------------------------------
const platta = () => grupp(P(), [-2, -1, 0, 1, 2].map(i => bild('/assets/bakgrunder/ralsen/ralsen-bold.jpg', 2002, 1116.5, `x="-1" preserveAspectRatio="none" transform="${i % 2 ? `translate(${(i + 1) * 2000} 0) scale(-1 1)` : `translate(${i * 2000} 0)`}"`)).join(''));
const SPAR = `<rect x="-3500" y="${RALS + 5}" width="8600" height="17" rx="8" fill="#D9C7A0"/>` + Array.from({ length: 90 }, (_, i) => `<rect x="${-3400 + i * 92 + (i * 37) % 7 - 3}" y="${RALS + 1}" width="46" height="15" rx="6" fill="#9B6C49"/>`).join('') + `<rect x="-3500" y="${RALS - 3}" width="8600" height="8" rx="4" fill="#7C7873"/>`;
const ralsen = () => { platta(); grupp(F(), SPAR); };
const tunnel = (mellan = () => {}) => { platta(); const t = n => bild(R + `tunnelkulle/cut/tunnel-${n}-bold.png`, 2000, 1116.28); grupp(F(), t('bak') + SPAR); mellan(); grupp(F(), t('fram')); };
const papper = () => { kam(1, 960, 540); grupp(P(), '<rect width="1920" height="1080" fill="#FDFBF4"/>'); };

// --- figurer -----------------------------------------------------------------------------------------------------------------------
// gom: tassarna för ögonen, mun: tassarna för munnen (målade armar, klapp-kopian, skjuts in över ansiktet), rulla: armarna som hjul
const GEST = { gom: { fram: [1, 1], hand: 1, armar: [-144, -144], klapp: 59, armY: -158 }, mun: { fram: [1, 1], hand: 1, armar: [-144, -144], klapp: 122, armY: -80 },
  rulla: { fram: [1, 1], hand: 1, armar: [-126, -150], klapp: 105, armY: -20 }, hurra: { armar: [100, 100] } };
function djur(p, n, x, y, s, u = 'glad', o = {}) {
  const l = L[n], g = l.figur(x, y, s, p), { gest, f, ben = true, tunga, ...q } = o;
  l.rita(g, { ...l.param(u), armar: [0, 0], ...(tunga ? { mun: [20, 14, 1, 456], streck: 0, tungan: [1.35, 0, 0], glad: [1, 1] } : {}), ...f }, { ...l.POSE0, armar: [8, 8], ...(GEST[gest] || {}), ...q });
  if (!ben) g.querySelectorAll('.leg-l, .leg-r, .skugga').forEach(e => e.setAttribute('display', 'none'));
  const t = g.querySelector('.tunga2'); if (t) { t.setAttribute('fill', '#3E7BDE'); t.setAttribute('stroke', '#27529e'); }
  return g;
}
const fagel = (p, x, y, w, o = {}) => grupp(p, fagelSvg('bla', { t: 0.1, ...o }), `translate(${x} ${y}) scale(${w / 800}) translate(-400 -689)`);
const strumpa = (p, x, y, h, v = 0) => grupp(p, bild(R + 'strumpor/cut/strumpa-bla-1-tunn.png', 291, 398, 'filter="url(#strumpbla)"'), `translate(${x} ${y}) rotate(${v}) scale(${h / 350}) translate(-145 -200)`);
const bar = (x, y, r = 26) => `<circle cx="${x}" cy="${y}" r="${r + r * .16}" fill="#FFFDF6"/><circle cx="${x}" cy="${y}" r="${r}" fill="#3F5FA8"/><path d="M${x - r * .35} ${y - r * .7} L${x} ${y - r * .45} L${x + r * .35} ${y - r * .7}" fill="none" stroke="#2A4178" stroke-width="${r * .22}" stroke-linecap="round"/><circle cx="${x - r * .38}" cy="${y - r * .2}" r="${r * .22}" fill="#fff" opacity=".75"/>`;
const buske = (p, x, y, w) => grupp(p, bild(R + 'blabarsbuske/cut/blabarsbuske.png', 1018, 713) + [[300, 330], [420, 220], [560, 400], [680, 260], [780, 400], [240, 470], [500, 520]].map(([a, b]) => bar(a, b, 34)).join(''), `translate(${x} ${y}) scale(${w / 1018}) translate(-509 -700)`);
const puff = (p, x, y, r, o = 1) => grupp(p, `<g opacity="${o}"><g fill="#E9DFC8"><circle cx="${x}" cy="${y}" r="${r + 3}"/><circle cx="${x + r * .75}" cy="${y + r * .25}" r="${r * .72 + 3}"/><circle cx="${x - r * .7}" cy="${y + r * .3}" r="${r * .6 + 3}"/></g><g fill="#fff"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r * .75}" cy="${y + r * .25}" r="${r * .72}"/><circle cx="${x - r * .7}" cy="${y + r * .3}" r="${r * .6}"/></g></g>`);
const glitter = (p, pts, r = 40) => grupp(p, pts.map(([x, y, k = 1]) => `<path d="M${x} ${y - r * k}Q${x + 6 * k} ${y - 6 * k} ${x + r * k} ${y}Q${x + 6 * k} ${y + 6 * k} ${x} ${y + r * k}Q${x - 6 * k} ${y + 6 * k} ${x - r * k} ${y}Q${x - 6 * k} ${y - 6 * k} ${x} ${y - r * k}Z" fill="#FFF6D8" stroke="#F2C94C" stroke-width="3"/>`).join(''));

// --- tåget: x = lokets ruta, vagnar i ordning bakom loket. rav: { u, ner, …pose }; tom: utan räv --------------------------------------
const VX = (103.5 - 933.5 + 34) * LS, HJ = { lok: [286.9, 522.5, 761.6], vagn: [286.9, 761.7] };
const im = f => bild(TG + f + '.png', 1024, 1024), navar = n => HJ[n].map((x, i) => im(`${n}-hjul-${i}`) + [0, 1, 2, 3, 4].map(k => `<circle cx="${x + 24 * Math.cos(k * 1.2566)}" cy="${744 + 24 * Math.sin(k * 1.2566)}" r="5" fill="#8E8E8A"/>`).join('') + `<circle cx="${x}" cy="744" r="9" fill="#9C9C98"/>`).join('');
function tag(p, x, { vagnar = ['tom'], rav = {}, rok = true, utanRav = false } = {}) {
  const led = 478 * vagnar.length;
  grupp(p, `<ellipse cx="${x + 310 - led / 2}" cy="${RALS + 6}" rx="${270 + led / 2}" ry="10" fill="#3f5a22" opacity=".18"/>`);
  vagnar.forEach((v, i) => vagn(p, x + VX * (i + 1), v));
  const g = grupp(p, im('lok-bak'), `translate(${x} ${RALS - 845 * LS}) scale(${LS})`), k = grupp(g); k.setAttribute('clip-path', 'url(#karet)');
  if (!utanRav) { const { u = 'glad', ner = 0, ...o } = rav; djur(k, 'rav', 438, 631 + 196 * ner, FS, u, { ben: false, ...o }); }
  grupp(g, im('lok-fram') + navar('lok'));
  if (rok) [[0, 0, 13, 1], [-34, -48, 22, 1], [-78, -92, 30, .7]].forEach(([a, b, r, o]) => puff(p, x + 751 * LS + a, 486 + b, r, o));
}
function vagn(p, x, v) {
  const g = grupp(p, im('vagn-bak'), `translate(${x} ${RALS - 845 * LS}) scale(${LS})`), n = grupp(g);
  if (v.includes('fagel')) fagel(n, 520, 452, 330);
  if (v.includes('strumpa')) strumpa(n, 510, 350, 300, 24);
  if (v.includes('tilda')) djur(n, 'tilda', v.includes('bar') ? 640 : 520, 520, FS, 'glad', { ben: false });
  if (v.includes('pim')) djur(n, 'pim', 520, 520, FS, 'glad', { ben: false });
  if (v.includes('bar')) grupp(n, [[260, 400], [320, 385], [385, 395], [290, 360], [350, 345], [410, 425], [240, 430]].map(([a, b]) => bar(a, b, 36)).join(''));
  grupp(g, im('vagn-fram') + navar('vagn'));
}
const ALLA = ['fagel', 'strumpa', 'bar tilda', 'pim'], SAKER = ['fagel', 'strumpa', 'bar', 'tom'];
const helT = (x, o, z = 1.2, cx = x + 70, cy = 575) => { tag(F(), x, o); kam(z, cx, cy); };
const X0 = -2600, NARA = x => [x + 438 * LS + 20, 735];

// --- discot: som 013 (Sanna 2026-12-01): schackgolv, käglor från kulan, dansarna ca hälften av bildhöjden, solo = ett djur ensamt stort,
// danstecknet uppe till höger, klistermärken i en båge två och två runt kulan. Tittut: de duckar nära kameran och kommer upp stora.
const D = 'lager/', sym = { not: '<path d="M-30 30V-34L34 -46V18" fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="-44" cy="32" rx="17" ry="13" fill="#24509e"/><ellipse cx="20" cy="20" rx="17" ry="13" fill="#24509e"/>',
  rulla: '<g fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M-40 4A42 42 0 0 1 34 -26M40 -4A42 42 0 0 1 -34 26M34 -50V-24H8M-34 50V24H-8"/></g>',
  gom: '<g fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round"><path d="M-54 -4Q-32 22 -10 -4M10 -4Q32 22 54 -4M-48 12l-8 12M-32 18v13M32 18v13M48 12l8 12"/></g>',
  hopp: '<g fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M-46 36Q0 -84 46 36" stroke-dasharray="2 20"/><path d="M-60 48H-30M30 48H60"/></g><circle cx="0" cy="-26" r="15" fill="#24509e"/>',
  hander: '<g fill="none" stroke="#24509e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M-44 0H44M-26 -20L-46 0L-26 20M26 -20L46 0L26 20"/></g>' };
const marke = (p, x, y, r, rita) => { const g = grupp(p, `<circle r="${r + r * .12}" fill="#fff" filter="url(#vax)"/><circle r="${r}" fill="#E3EEFD"/>`, `translate(${x} ${y})`); rita(g); return g; };
const tecken = n => n && marke(O(), 1735, 148, 92, g => grupp(g, sym[n], 'scale(1.15)'));
const SAK = { f: (g, r) => fagel(g, 4, r * .52, r * 1.35), s: (g, r) => strumpa(g, 0, 0, r * 1.15, 8), b: (g, r) => grupp(g, [[-.32, .24], [.32, .24], [0, -.26]].map(([a, b]) => bar(a * r, b * r, r * .31)).join('')),
  t: (g, r) => grupp(g, `<path d="M-46 -62H46V24A46 46 0 0 1 -46 24Z" fill="#3E7BDE" stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"/><path d="M0 -50V22" stroke="#27529e" stroke-width="7" stroke-linecap="round"/>`, `scale(${r / 110})`) };
const PL = [[494, 178], [716, 134], [1204, 134], [1426, 178]], rad = k => [...'fsbt'].slice(0, k).forEach((n, i) => marke(O(), ...PL[i], 80, g => SAK[n](g, 80)));
const disco = () => { grupp(P(), bild(D + 'disco-bla.png', 1920, 1080) + `<defs><linearGradient id="kagla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="flack"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`
  + [-62, -36, -12, 12, 36, 62].map(a => `<path d="M-14 0L14 0L190 1150L-190 1150Z" fill="url(#kagla)" transform="translate(960 128) rotate(${a})"/>`).join('')
  + [[250, 320, 130], [1520, 240, 150], [620, 930, 220], [1330, 960, 240]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#flack)"/>`).join('') + '<path d="M960 0V60" stroke="#fff" stroke-width="5"/>' + bild(D + 'discokula-bla.png', 170, 222, 'x="875" y="-8"')); kam(1, 960, 540); };
const DX = { tilda: 430, rav: 960, pim: 1490 }, stj = pts => glitter(F(), pts, 34);
function dans(gest, o = {}, per = {}, t) { disco(); for (const n of ['tilda', 'pim', 'rav']) { const q = { u: 'jatteglad', gest, ...o, ...per[n] }, { u, sk = 1, x = DX[n], y = 985, ...r } = q; djur(F(), n, x, y, 0.68 * sk, u, r); } tecken(t); }
const solo = (n, o, t) => { disco(); const { u = 'jatteglad', y = 1015, s = .88, ...r } = o; djur(F(), n, 960, y, s, u, r); stj([[480, 480, .8], [1430, 420, .9], [1560, 720, .6], [370, 760, .6]]); tecken(t); };
const dukar = (vilka, k) => { disco(); kam(1.25, 960, 648); vilka.forEach(n => djur(F(), n, vilka.length > 1 ? 960 + (DX[n] - 960) * .98 : 960, vilka.length > 1 ? 1480 : 1640, vilka.length > 1 ? .92 : 1.25, 'nyfiken', {})); if (k) rad(k); else tecken('gom'); };
const samla = (k, n, z) => { disco(); for (const m of ['tilda', 'pim', 'rav']) djur(F(), m, DX[m], 1330, 0.68, 'forvanad', { upp: .9 }); rad(k); marke(O(), 960, 470, 205, g => SAK[n](g, 205)); stj([[690, 350, .9], [1240, 330, .8], [1260, 590, .7]]); };

const B = {
  '00': () => { papper(); grupp(F(), im('lok-hel'), 'translate(560 60) scale(.78)'); grupp(O(), `<text x="960" y="900" text-anchor="middle" style="font:700 170px Fredoka,system-ui;fill:${BLA}">Blå sången</text>`); },
  '01a': () => { papper(); const K = 0.5, e = document.createElementNS(NS, 'path'); e.setAttribute('d', KONT); const l = e.getTotalLength() * .62, q = e.getPointAtLength(l);
    grupp(F(), `<path d="${KONT}" transform="translate(448 20) scale(${K})" fill="none" stroke="#1f3f80" stroke-width="18" stroke-dasharray="${l} 99999" stroke-linecap="round" filter="url(#vax)"/>` + kritaBild(448 + q.x * K, 20 + q.y * K)); },
  '01b': () => { papper(); grupp(F(), im('lok-hel'), 'translate(448 20)'); glitter(F(), [[420, 260], [1500, 220], [1540, 700], [380, 760]], 60); },
  '01c': () => { ralsen(); kam(.97, 1000, 558); grupp(O(), '<path fill-rule="evenodd" d="M0 0H1920V1080H0Z M500 560a460 400 0 1 0 920 0a460 400 0 1 0 -920 0Z" fill="#FDFBF4" filter="url(#vax)"/>'); },
  '02a': () => { ralsen(); djur(F(), 'rav', 1250, 975, .42, 'jatteglad', { gest: 'hurra', lyft: -40 }); tag(F(), 150, { utanRav: true, vagnar: ['tom'] }); kam(1.1, 660, 575); },
  '02b': () => { ralsen(); tag(F(), 500, { rok: false, rav: { u: 'glad', armar: [8, 70], luta: 5, lyft: -60, x: -30 } }); kam(2.35, 830, 702); },
  '03a': () => { ralsen(); helT(700, { rav: { u: 'jatteglad' } }); },
  '03b': () => { ralsen(); tag(F(), 700, { rok: false }); kam(3.6, 985, 748); glitter(F(), [[850, 690, .5], [1080, 660, .4], [1150, 790, .5], [900, 800, .35]], 40); },
  '03c': () => { ralsen(); tag(F(), 700, { rok: false }); kam(4.4, 1010, 830); },
  '03d': () => { ralsen(); tag(F(), 700, { rok: false, rav: { u: 'jatteglad', armar: [8, 100], strack: .02 } }); kam(3.3, ...NARA(700)); $('kamera') && kam(3.3, 975, 660); },
  '04a': () => { tunnel(() => tag(F(), -560, { rav: { u: 'jatteglad', gest: 'hurra', lyft: -30 } })); kam(1.75, -120, 640); },
  '04b': () => { tunnel(() => tag(F(), -700, { rav: { rikt: .5 } })); kam(1.2, -370, 575); },
  '04c': () => { tunnel(() => tag(F(), -200, { rok: false, rav: { u: 'jatteglad' } })); kam(1.2, 70, 575); },
  '04d': () => { platta(); const t = n => bild(R + `tunnelkulle/cut/tunnel-${n}-bold.png`, 2000, 1116.28); grupp(F(), t('bak') + SPAR); puff(F(), 1020, 165, 46); grupp(F(), t('fram')); kam(.975, 1000, 558); },
  '04e': () => { tunnel(() => tag(F(), 1723, { rok: false, rav: { u: 'jatteglad', gest: 'hurra' } })); kam(2.3, 1985, 705); },
  '04f': () => { tunnel(() => tag(F(), 2250, { vagnar: ['tom', 'tom', 'tom', 'tom'], rav: { u: 'skrattar', gest: 'hurra' } })); kam(1.05, 2080, 575); },
  '05a': () => { ralsen(); tag(F(), 500, { rav: { u: 'nyfiken', upp: .9, rikt: -.4 } }); fagel(F(), 420, 560, 130, { flax: 1 }); kam(2.2, 760, 690); },
  '05b': () => { ralsen(); tag(F(), 900, { vagnar: ['fagel', 'tom', 'tom', 'tom'], rav: { u: 'glad', rikt: -.6 } }); kam(1.35, 880, 600); },
  '05c': () => { ralsen(); lina(60, 900); tag(F(), 900, { vagnar: ['fagel', 'tom', 'tom', 'tom'], rav: { u: 'nyfiken', rikt: -1 } }); kam(1.35, 700, 600); strumpa(F(), 330, 430, 110, 0); },
  '05d': () => { ralsen(); lina(60, 900); tag(F(), 900, { vagnar: ['fagel', 'tom', 'tom', 'tom'] }); strumpa(F(), 250, 560, 180, 22); kam(2.2, 330, 660); },
  '05e': () => { ralsen(); buske(F(), 1290, 880, 520); tag(F(), 560, { rok: false, vagnar: SAKER, rav: { u: 'nyfiken', rikt: 1, luta: 3 } }); kam(1.8, 960, 650); },
  '05f': () => { ralsen(); tag(F(), 1850, { rok: false, vagnar: ['fagel', 'strumpa', 'bar', 'tom'], rav: { u: 'jatteglad' } }); buske(F(), 230, 970, 400); djur(F(), 'pim', 510, 985, .4, 'glad'); djur(F(), 'tilda', 760, 990, .4, 'jatteglad', { armar: [8, 100] }); grupp(F(), [[900, 690], [985, 600], [1090, 590]].map(([a, b]) => bar(a, b, 24)).join('')); kam(1.05, 960, 585); },
  '06a': () => { tunnel(() => tag(F(), -560, { rav: { u: 'jatteglad', gest: 'hurra' }, vagnar: ALLA })); kam(2.3, -340, 670); },
  '06b': () => { tunnel(() => tag(F(), 750, { rok: false, vagnar: ALLA })); kam(1.05, -70, 575); },
  '06c': () => { tunnel(); puff(F(), 120, 420, 30, .9); puff(F(), 60, 330, 40, .7); kam(1.5, 300, 640); },
  '06d': () => { tunnel(() => tag(F(), 1900, { rok: false, vagnar: ALLA, rav: { u: 'jatteglad', gest: 'hurra' } })); kam(1.75, 1990, 660); },
  '06e': () => { tunnel(() => tag(F(), 2650, { vagnar: ALLA, rav: { u: 'skrattar', gest: 'hurra' } })); kam(.975, 2350, 558); },
  '07a': () => { ralsen(); helT(1500, { vagnar: ALLA, rav: { u: 'forvanad', rikt: -.6 }, rok: false }, .975, 1060, 558); grupp(F(), [[290, 690], [230, 830], [160, 950]].map(([a, b]) => bar(a, b, 24)).join('')); },
  '07b': () => { ralsen(); tag(F(), 500, { rok: false, rav: { u: 'ledsen', rikt: -.7, upp: -.6 }, vagnar: ['fagel'] }); kam(2.4, 760, 690); },
  '07c': () => { ralsen(); grupp(F(), [[760, 985], [1010, 1000]].map(([a, b]) => bar(a, b, 24)).join('')); fagel(F(), 880, 1005, 200, { oppen: .5 }); tag(F(), 1500, { rok: false, vagnar: ALLA.map(v => v.replace('fagel', 'tom')) }); fagel(F(), 880, 1005, 200, { oppen: .5 }); kam(2, 880, 846); },
  '07d': () => { ralsen(); tag(F(), 900, { rok: false, vagnar: ['tom', 'strumpa'], rav: { u: 'jatteglad', armar: [100, 8], rikt: -.4 } }); grupp(F(), bar(1066, 600, 16)); fagel(F(), 980, 600, 150, { flax: 1, t: .05, oppen: .6 }); kam(2.4, 1090, 680); },
  '07e': () => { ralsen(); tre(x => ({ u: 'glad', f: { glad: [1, 1], kind: 1, leBred: .7 } })); },
  '08a': () => { ralsen(); tag(F(), 500, { rok: false, rav: { u: 'tanker', upp: .4 } }); kam(3.2, 770, 665); },
  '08b': () => { ralsen(); tre(() => ({ u: 'nyfiken', f: { luta: 0, titt: [0, 0], leX: 0 } })); },
  '08c': () => { ralsen(); tag(F(), 500, { rok: false, rav: { u: 'jatteglad', armar: [8, 8] } }); kam(3.2, 770, 665); },
  '08d': () => { ralsen(); tag(F(), 500, { rok: false, rav: { u: 'jatteglad', tunga: 1 } }); kam(3.6, 770, 665); },
  '09a': () => { dans('hurra', { u: 'glad' }, {}, 'not'); grupp(O(), [[150, 1000, 180], [420, 1060, 150], [1500, 1060, 160], [1780, 990, 190], [80, 120, 130], [1850, 130, 140]].map(([x, y, r]) => `<g fill="#fff"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + r}" cy="${y + r * .3}" r="${r * .7}"/><circle cx="${x - r}" cy="${y + r * .3}" r="${r * .65}"/></g>`).join('')); },
  '09b': () => solo('rav', { gest: 'rulla' }, 'rulla'),
  '09c': () => dukar(['tilda']),
  '09d': () => solo('pim', { gest: 'hurra', lyft: -130, s: .84 }, 'hopp'),
  '09e': () => dans(null, { u: 'glad', luta: 3, boj: 3, armar: [40, 10] }, {}, 'hander'),
  '09f': () => dans('rulla', {}, {}, 'rulla'),
  '09g': () => dukar(['tilda', 'pim', 'rav']),
  '09h': () => dans('hurra', { lyft: -120 }, {}, 'hopp'),
  '10a': () => samla(0, 'f'), '10b': () => samla(1, 's'), '10c': () => samla(2, 'b'),
  '10d': () => { solo('rav', { tunga: 1, s: 1.15, y: 1250 }); rad(3); },
  '10e': () => { dans('hurra', { lyft: -60 }); rad(4); stj([[300, 360, .8], [700, 300, .6], [1210, 290, .7], [1640, 350, .8]]); },
  '10f': () => dukar(['tilda', 'pim', 'rav'], 4),
  '10g': () => { dans('hurra'); rad(4); },
  '11a': () => { disco(); rad(4); hejda(); },
  '11b': () => { disco(); hejda(); kam(2.1, 975, 600); grupp(O(), '<path fill-rule="evenodd" d="M0 0H1920V1080H0Z M430 540a530 480 0 1 0 1060 0a530 480 0 1 0 -1060 0Z" fill="#17376f" filter="url(#vax)"/>'); },
  '12': () => { papper(); grupp(O(), `<text x="960" y="570" text-anchor="middle" style="font:700 110px Fredoka,system-ui;fill:${BLA}">Prenumerera-kortet</text>`); },
};
// hejdå som 013: tåget mitt i bild med räven, de andra två vinkar på var sin sida
function hejda() { tag(grupp(F(), '', 'translate(555 -425) scale(1.6)'), 0, { vagnar: [], rok: false, rav: { u: 'jatteglad', armar: [8, 100] } }); djur(F(), 'tilda', 330, 1000, .58, 'glad', { armar: [8, 100] }); djur(F(), 'pim', 1690, 1000, .58, 'glad', { armar: [100, 8] }); }
// tvättlinan mellan två pinnar bakom tåget
function lina(a, b) { grupp(F(), `<g fill="none" stroke-linecap="round"><path d="M${a} 880V380M${b - 260} 880V380" stroke="#fff" stroke-width="26"/><path d="M${a} 880V380M${b - 260} 880V380" stroke="#9B6C49" stroke-width="16"/><path d="M${a} 388Q${(a + b - 260) / 2} 430 ${b - 260} 388" stroke="#8c7a63" stroke-width="6"/></g>`); }
// alla tre: räven i loket, tvättbjörnen och pandan i vagnarna närmast (bilden 07e, 08b, 08d)
function tre(fn) { const x = 1200, o = fn(); tag(F(), x, { rok: false, rav: o, vagnar: [] });
  ['tilda', 'pim'].forEach((n, i) => { const g = grupp(F(), im('vagn-bak'), `translate(${x + VX * (i + 1)} ${RALS - 845 * LS}) scale(${LS})`); const { u, ...q } = fn(); djur(g, n, 520, 500, FS, u, { ben: false, ...q }); grupp(g, im('vagn-fram') + navar('vagn')); });
  kam(1.28, x - 160, 640); }
window.IDS = () => Object.keys(B);
window.visa = id => { for (const g of ['plats', 'fig', 'over']) $(g).innerHTML = ''; kam(1, 960, 540); B[id](); };
window.klar = (async () => { KONT = (await (await fetch(TG + 'lok-kontur.json')).json()).d; for (const [k, m] of [['rav', 'raven-rut'], ['tilda', 'tvattbjornen-tilda'], ['pim', 'pandan-pim']]) L[k] = await v2rigg(m); })();
