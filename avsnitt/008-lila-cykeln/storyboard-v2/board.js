// Storyboardens bilder, en funktion per rad i rader.mjs. Kör med bygg.mjs.
const P = () => $('plats'), F = () => $('fig'), O = () => $('over');
const kam = (z, cx, cy) => { const k = (v, a, b) => Math.max(a, Math.min(b, v)); $('kamera').setAttribute('transform', `translate(${k(960 - cx * z, 1920 - 1920 * z, 0)} ${k(540 - cy * z, 1080 - 1080 * z, 0)}) scale(${z})`); $('flytt').setAttribute('scale', 2.5 / z); };
const G = 915, A = 930;                       // golvlinjen på vägen och ängen
const rad = (xs, y = 772, h = 150) => xs.forEach((x, i) => tulpan(F(), x, y + (i % 2) * 8, h * (1 + .1 * (i % 3)), { v: [-4, 3, -1, 5][i % 4] }));
const fart = (x, y, n = 3, L = 180) => grupp(F(), Array.from({ length: n }, (_, i) => `<line x1="${x - i % 2 * 40}" y1="${y + i * 95}" x2="${x - L - i % 2 * 40}" y2="${y + i * 95}" stroke="#fff" stroke-width="13" stroke-linecap="round" filter="url(#vax)" opacity=".95"/>`).join(''));
const cyk = (x, o = {}, y = G) => cykel(F(), x, y, .62, o), pk = (x, pt, y = G) => punkt(x, y, .62, pt);
const halvC = (x, tx = .42) => kam(1.5, x + (.5 - tx) * 1280, 640), nara = (x, golv, z = 2.5) => kam(z, x, golv - 520 + 540 / z), naraC = (x, z = 2.2, y = G) => { const [hx, hy] = pk(x, [345, -46], y); kam(z, hx, hy - 18 + 540 / z); };
// backen: hela världen lutar (figuren vrids aldrig för sig), z 1,3 täcker hörnen
const backe = (v, cx = 960) => { $('kamera').setAttribute('transform', `translate(960 540) rotate(${v}) scale(1.32) translate(${-cx} -545)`); $('flytt').setAttribute('scale', 1.9); };
const blad = (n, seed = 1, o = P()) => { let q = seed * 7919; const R = () => (q = (q * 16807) % 2147483647) / 2147483647; R(); grupp(o, Array.from({ length: n }, () => `<path d="M0 -30Q26 -10 0 30Q-26 -10 0 -30Z" transform="translate(${R() * 1920} ${R() * 1080}) rotate(${R() * 360}) scale(${.6 + R() * .7})" fill="${R() > .5 ? '#9d5bd0' : '#b98ae0'}" stroke="#fff" stroke-width="8" paint-order="stroke"/>`).join('')); };
// cykelsvepet: cykeln kör över bilden och drar ett lila kritsvep efter sig, nästa plats under
const svep = x => grupp(O(), `<path d="M-80 160 L${x - 120} 100 M-80 330 L${x - 10} 300 M-80 500 L${x - 70} 490 M-80 670 L${x} 680 M-80 840 L${x - 40} 860 M-80 1000 L${x - 150} 1010" stroke="#9d5bd0" stroke-width="190" stroke-linecap="round" fill="none" filter="url(#vax)"/>`);
const spot = (x, y, rad, m = .3) => grupp(O(), `<path fill-rule="evenodd" d="M0 0H1920V1080H0Z M${x - rad} ${y}a${rad} ${rad * 1.05} 0 1 0 ${2 * rad} 0a${rad} ${rad * 1.05} 0 1 0 ${-2 * rad} 0Z" fill="#2d1450" opacity="${m}" filter="url(#vax)"/>`);
const papper = () => grupp(P(), '<rect width="1920" height="1080" fill="#FDFBF4"/>');
const moln = (o = 1) => grupp(O(), [[120, 930, 330], [520, 1010, 360], [980, 960, 390], [1450, 1010, 370], [1820, 920, 330]].map(([x, y, r], i) => `<g fill="${i % 2 ? '#fff' : '#f3eefb'}" filter="url(#vax)"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * .6}" cy="${y + 60}" r="${r * .7}"/><circle cx="${x + r * .6}" cy="${y + 60}" r="${r * .7}"/></g>`).join(''), { opacity: o });
// lila himlen, rampen och volten
const MOLNB = (x, y, r) => bild('/assets/rekvisita/moln/cut/moln-stor.png', r * 3, r * 3 * 366 / 641, `x="${x - r * 1.5}" y="${y - r * .86}"`);
// lila himlen är 1936 × 1936: kameran kan resa uppåt. y = 0 visar toppen, −856 botten
let hn = 0;
const himmel = (o = {}) => grupp(P(), `<defs><clipPath id="hk${++hn}"><rect x="-400" y="-400" width="2720" height="${(o.kant ?? 1480) + 400}"/></clipPath></defs><g clip-path="url(#hk${hn})">${bild('/assets/bakgrunder/himlen-lila/himlen-lila.jpg', 1936, 1936, `x="-8" y="${o.y ?? (o.kant ? o.kant - 1500 : -420)}"`)}</g>` + (o.sol ? bild('/assets/rekvisita/sol-gul/cut/sol-gul.png', o.sol[2] * 2.3, o.sol[2] * 2.3, `x="${o.sol[0] - o.sol[2] * 1.15}" y="${o.sol[1] - o.sol[2] * 1.15}"`) : '') + (o.moln || []).map(m => MOLNB(...m)).join('') + (o.stjarnor || []).map(([x, y, r]) => `<path d="M${x} ${y - r}Q${x + r * .15} ${y - r * .15} ${x + r} ${y}Q${x + r * .15} ${y + r * .15} ${x} ${y + r}Q${x - r * .15} ${y + r * .15} ${x - r} ${y}Q${x - r * .15} ${y - r * .15} ${x} ${y - r}Z" fill="#ffd23f" stroke="#fff" stroke-width="8" paint-order="stroke" filter="url(#vax)"/>`).join(''));
// cykeln och hunden vridna som en bit runt sin mitt (bara i luften och på rampen). (x, y) = mitten
const vrid = (x, y, v, o = {}, s = .62) => { const C = cykel(F(), 0, 0, s, o); C.previousSibling.remove(); C.setAttribute('transform', `translate(${x} ${y}) rotate(${v}) scale(${s}) translate(-420 -500)`); return C; };
const SKY = { sol: [1520, 300, 190], moln: [[300, 230, 95]] };
const FX = [480, 960, 1440];
function disco(val = {}) { discot(P(), !val.ingenFia); kam(1, 960, 540);
  [['kanin', 0], ['rav', 2], ['hund', 1]].forEach(([l, i]) => { if (val.solo && l !== 'hund') return; const v = { ...(val.alla || {}), ...(val[l] || {}) }, s = (l === 'hund' ? .62 : .6) * (v.sk || 1);
    djur(F(), l, FX[i], 985 + (v.y || 0), s, v.u || 'jatteglad', { ...v, ...(l === 'hund' && !val.utan ? { hjalm: v.hjalm || {} } : {}) }); });
  if (!val.ingenFia) fjaril(F(), val.fx || 1230, val.fy || 330, .24, 'glad', { luta: 6 }); }
const IK = [['t'], ['f'], ['b'], ['h']];
function ikon(typ, x, y, h) { if (typ === 't') tulpan(F(), x, y + h / 2, h); if (typ === 'f') fjaril(F(), x, y + h * .5, h / 560, 'glad'); if (typ === 'b') boll(F(), x, y + h / 2, h, 0, 5000); if (typ === 'h') hjalm(F(), x, y + h * .34, h * 1.35); }
const radIkon = n => ['t', 'f', 'b', 'h'].slice(0, n).forEach((k, i) => ikon(k, [230, 530, 1390, 1690][i], 190, 190));
const sam = (n, stor) => { disco({ alla: { u: 'forvanad', upp: .8 }, ingenFia: true, hund: { u: 'glad', upp: .8 } }); radIkon(n); if (stor) ikon(stor, 960, 265, 330); };

const B = {
  '00': () => { grupp(P(), '<rect width="1920" height="1080" fill="#FDFBF4"/>'); hjalm(F(), 960, 400, 330); tulpan(F(), 330, 830, 420, { v: -5 }); boll(F(), 1590, 800, 300); grupp(O(), '<text x="960" y="640" text-anchor="middle" style="font:700 170px Fredoka,system-ui;fill:#8A4FC7">Lila sången</text>'); },
  '01a': () => { papper(); const K = 620 / 876, X = 960 - 512 * K, Y = 890 - 949 * K, d = KONT; grupp(F(), `<path d="${d}" transform="translate(${X} ${Y}) scale(${K})" fill="none" stroke="#5c2f8d" stroke-width="18" stroke-dasharray="1700 9000" stroke-linecap="round" filter="url(#vax)"/>`); const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); const q = e.getPointAtLength(1700); grupp(F(), kritaBild(X + q.x * K, Y + q.y * K)); },
  '01b': () => { papper(); tulpan(F(), 960, 890, 620); grupp(F(), [[640, 300], [1290, 260], [1330, 640], [600, 690]].map(([x, y]) => `<path d="M${x} ${y - 46}Q${x + 8} ${y - 8} ${x + 46} ${y}Q${x + 8} ${y + 8} ${x} ${y + 46}Q${x - 8} ${y + 8} ${x - 46} ${y}Q${x - 8} ${y - 8} ${x} ${y - 46}Z" fill="#f7c93b" stroke="#fff" stroke-width="10" paint-order="stroke"/>`).join('')); },
  '01c': () => { B['02a'](); const d = KONT; grupp(O(), `<defs><mask id="tm"><rect width="1920" height="1080" fill="#fff"/><path d="${d}" transform="translate(960 560) scale(1.9) translate(-512 -420)" fill="#000" filter="url(#vax)"/></mask></defs><rect width="1920" height="1080" fill="#FDFBF4" mask="url(#tm)"/><path d="${d}" transform="translate(960 560) scale(1.9) translate(-512 -420)" fill="none" stroke="#9d5bd0" stroke-width="16" filter="url(#vax)"/>`); },
  '02a': () => { vagen(P()); kam(1, 960, 540); rad([820, 960, 1100], 772, 170); cyk(1560, { hund: false, hjalmPaStyret: true }); djur(F(), 'hund', 520, G, .6, 'glad', { rikt: .9, gang: .9, sving: .6, ben: [14, 14], lyft: -8 }); },
  '02b': () => { vagen(P()); kam(1.5, 640, 640); rad([820, 960, 1100], 772, 170); cyk(1560, { hund: false, hjalmPaStyret: true }); djur(F(), 'hund', 520, G, .6, 'jatteglad', { armar: [0, 62], luta: -2 }); },
  '03a': () => { vagen(P(), 100); kam(1.75, 1330, 690); rad([1010, 1680], 772, 150); cyk(1330, { hund: false, hjalmPaStyret: true, rull: 60 }); },
  '03b': () => { vagen(P()); kam(1, 960, 540); rad([620, 740, 860], 772, 170); cyk(1560, { hund: false, hjalmPaStyret: true }); djur(F(), 'hund', 1050, G, .6, 'jatteglad', { rikt: .6, bada: .9, armar: [0, 40] }); },
  '03c': () => { vagen(P()); nara(830, G - 70, 2.1); rad([560, 1150], 772, 170); djur(F(), 'hund', 830, G, .6, 'glad', { upp: .7, armar: [62, 62], hjalm: { lyft: 46, v: -5 } }); },
  '03d': () => { vagen(P(), 300); halvC(900, .45); rad([380, 1330], 772, 160); cyk(900, { fas: -40, tit: .6, u: 'jatteglad' }); },
  '04a': () => { vagen(P(), 700); kam(1, 960, 540); rad([130, 330, 1180, 1370, 1560, 1760], 772, 160); cyk(760, { fas: 20, rull: 300 }); },
  '04b': () => { vagen(P(), 900); kam(2.6, 735, 770); cyk(760, { fas: 50, rull: 340 }); const m = $('kamera').getAttribute('transform'); $('kamera').setAttribute('transform', `translate(960 540) rotate(-9) scale(1.1) translate(-960 -540) ${m}`); },
  '04c': () => { vagen(P(), 1200); backe(-10, 900); rad([420, 1360], 772, 165); cyk(860, { fas: 110, rull: 400, luta: 4, u: 'glad', f: { bryn: 1, brynY: [6, 6], mun: [10, 8, 1, 458], streck: 0 } }); },
  '04d': () => { vagen(P(), 1500); backe(10, 960); rad([300, 560, 1420], 772, 165); fart(720, 560, 3, 220); cyk(1020, { fas: 200, rull: 500, u: 'jatteglad', luta: -3, oron: [26, 30], }); },
  '04e': () => { vagen(P(), 1800); naraC(900); cyk(900, { fas: 260, tit: 1, u: 'jatteglad' }); },
  '04f': () => { vagen(P(), 1900); kam(1.4, 900, 560); rad([420, 1330], 772, 170); grupp(F(), skugga(860, G, 180)); const C = cyk(860, { fas: 70, tit: 1, u: 'jatteglad', vink: 1, oron: [18, 18] }, G - 60); C.previousSibling.remove(); },
  '05a': () => { vagen(P(), 1900); kam(1.5, 640, 640); tulpan(F(), 1205, 772, 190); cyk(330, { hund: false }); djur(F(), 'hund', 870, G, .6, 'nyfiken', { rikt: .9, upp: -.5, armar: [0, 46], bada: .5, hjalm: {} }); },
  '05b': () => { vagen(P(), 1900); kam(2.6, 1190, 640); tulpan(F(), 1190, 772, 250, { v: 4 }); },
  '05c': () => { vagen(P(), 1900); kam(1.5, 640, 640); tulpan(F(), 1205, 772, 190); cyk(330, { hund: false }); djur(F(), 'hund', 870, G, .6, 'tanker', { upp: .9, hjalm: {} }); },
  '05s': () => { vagen(P(), 1900); kam(1.5, 640, 640); grupp(P(), '<g transform="translate(640 470) rotate(-12) scale(1.25)" fill="#8a5a00" opacity=".28" filter="url(#vax)"><ellipse cx="-75" cy="-30" rx="80" ry="58" transform="rotate(30 -75 -30)"/><ellipse cx="75" cy="-30" rx="80" ry="58" transform="rotate(-30 75 -30)"/><ellipse cx="-52" cy="55" rx="50" ry="42"/><ellipse cx="52" cy="55" rx="50" ry="42"/><ellipse rx="26" ry="84"/></g>'); tulpan(F(), 1205, 772, 190); cyk(330, { hund: false }); djur(F(), 'hund', 870, G, .6, 'forvanad', { rikt: -.8, upp: .9, hjalm: {} }); },
  '05d': () => { vagen(P(), 1900); kam(1.5, 640, 640); tulpan(F(), 1205, 772, 190); cyk(330, { hund: false }); djur(F(), 'hund', 870, G, .6, 'forvanad', { rikt: -.6, upp: .3, hjalm: {} }); const [x, y] = pk(330, STYRE); fjaril(F(), x + 10, y + 30, .22, 'glad', { luta: -4 }); },
  '05e': () => { kam(1, 960, 540); blomman(P()); grupp(O(), halvor(700, 1220)); fjaril(O(), 960, 640, .42, 'forvanad'); },
  '06a': () => { blomman(P()); kam(1, 960, 540); cyk(900, { fas: 20, rull: 100, u: 'jatteglad' }, 930); fjaril(F(), 1180, 330, .3, 'glad', { rikt: -.5, luta: 6 }); },
  '06b': () => { blomman(P()); kam(2.4, 880, 790); cyk(860, { fas: 150, rull: 200 }, 930); },
  '06c': () => { vagen(P(), 2800); backe(10, 1000); fart(640, 540, 4, 260); cyk(1000, { fas: 100, rull: 300, luta: -3, oron: [28, 32], u: 'jatteglad' }); fjaril(F(), 1400, 600, .28, 'jatteglad', { luta: 14, rikt: -.4 }); },
  '06d': () => { vagen(P(), 3000); halvC(760, .3); rad([360, 1060], 772, 160); ramp(F(), 1250, G, 460); cyk(700, { fas: 40, u: 'forvanad', f: { titt: [10, 2] } }); fjaril(F(), 1120, 520, .3, 'forvanad', { rikt: .8 }); },
  '06e': () => { vagen(P(), 3200); halvC(860, .44); rad([330, 520], 772, 160); cyk(800, { fas: 250, tit: 1, u: 'jatteglad' }); fjaril(F(), 1200, 560, .28, 'jatteglad'); },
  '06f': () => { vagen(P(), 3300); himmel({ kant: 300, moln: [[300, 150, 80]] }); ramp(F(), 520, G, 460); kam(1, 960, 540); vrid(1250, 400, -31, { fas: 70, u: 'forvanad', oron: [24, 24] }); fart(960, 560, 3, 180); fjaril(F(), 660, 420, .28, 'forvanad', { luta: 14, rikt: .6 }); },
  '06g': () => { himmel(SKY); kam(1, 960, 540); vrid(900, 560, -8, { fas: 90, u: 'jatteglad', oron: [40, 40] }); fjaril(F(), 380, 660, .28, 'jatteglad', { luta: 14, rikt: .5 }); },
  '06h': () => { himmel({ ...SKY, y: -120 }); kam(1, 960, 540); vrid(980, 470, 3, { fas: 90, tit: 1, u: 'jatteglad', vink: 1, oron: [34, 34] }); fjaril(F(), 1640, 690, .3, 'jatteglad', { luta: -6 }); blad(12, 5); moln(1); $('over').firstChild.setAttribute('transform', 'translate(0 290)'); },
  '07a': () => { angen(P()); kam(1, 960, 540); cyk(420, { hund: false }, A - 10); djur(F(), 'hund', 960, A, .6, 'nyfiken', { rikt: .5, hjalm: {} }); fjaril(F(), 1250, 520, .28); },
  '07b': () => { angen(P()); kam(1, 960, 540); cyk(420, { hund: false }, A - 10); djur(F(), 'hund', 960, A, .6, 'forvanad', { rikt: 1, armar: [0, 50], bada: .6, hjalm: {} }); fjaril(F(), 1180, 440, .28, 'forvanad', { rikt: .6 }); boll(F(), 1580, 780, 190, 30, A); },
  '07c': () => { angen(P()); kam(1.5, 1130, 640); djur(F(), 'hund', 880, A, .6, 'jatteglad', { rikt: .7, upp: .3, armar: [30, 40], hjalm: {} }); boll(F(), 1220, 770, 190, 80, A); fjaril(F(), 1480, 620, .28, 'glad', { rikt: -.6 }); },
  '07d': () => { angen(P()); kam(1.5, 1130, 640); djur(F(), 'hund', 820, A, .6, 'jatteglad', { rikt: .6, armar: [50, 40], hjalm: {} }); fjaril(F(), 1560, 560, .28, 'forvanad', { rikt: -.6 }); boll(F(), 1270, 950, 480, 130, 1300); },
  '08a': () => { angen(P()); kam(1.5, 1080, 640); djur(F(), 'hund', 900, A, .6, 'tanker', { upp: .2, hjalm: {} }); boll(F(), 1230, A, 190, 80); fjaril(F(), 1440, 600, .28, 'tanker'); },
  '08b': () => { angen(P()); nara(900, A); djur(F(), 'hund', 900, A, .6, 'glad', { armar: [30, 30], luta: 2, f: { bryn: 1, brynY: [-8, -8] }, hjalm: {} }); },
  '08c': () => { angen(P()); nara(900, A); djur(F(), 'hund', 900, A, .6, 'nyfiken', { rikt: -.9, f: { titt: [-14, 0] }, hjalm: {} }); },
  '09a': () => { angen(P()); kam(1, 960, 540); cyk(420, { hund: false }, A - 10); djur(F(), 'hund', 1180, A - 40, .6, 'nyfiken', { rikt: .6, upp: -.6, sank: 12, hjalm: {} }); [1060, 1170, 1280, 1390].forEach((x, i) => tulpan(F(), x, A + 30 + (i % 2) * 12, 190, { v: [-4, 3, -2, 5][i] })); fjaril(F(), 1740, 480, .28, 'forvanad', { rikt: -.5 }); boll(F(), 1500, 560, 190, 40, A + 30); tulpan(F(), 1500, A + 30, 190, { v: 2 }); },
  '09b': () => { angen(P()); kam(1.5, 640, 640); cyk(400, { hund: false }, A - 10); djur(F(), 'hund', 950, A, .6, 'nyfiken', { rikt: -1, upp: -1, luta: -9, sank: 16, strack: -.05, hjalm: { ner: .18, v: -4 } }); },
  '09c': () => { angen(P()); kam(1.5, 640, 640); cyk(400, { hund: false }, A - 10); djur(F(), 'hund', 950, A, .6, 'forvanad', { armar: [30, 30], f: { lock: [.6, .6] }, hjalm: { ner: 1, v: -3 } }); },
  '09i': () => { angen(P()); kam(2.4, 400, 800); cyk(400, { hund: false }, A - 10); grupp(O(), `<path d="M-60 -60H1980V930Q960 610 -60 930Z" fill="#9d5bd0" filter="url(#vax)"/><path d="M-60 930Q960 610 1980 930" fill="none" stroke="#7d41ae" stroke-width="90" filter="url(#vax)"/><path d="M-60 985Q960 665 1980 985" fill="none" stroke="#fff" stroke-width="26" filter="url(#vax)"/>`); },
  '09d': () => { angen(P()); kam(1.5, 640, 610); cyk(400, { hund: false }, A - 10); djur(F(), 'hund', 950, A, .6, 'forvanad', { upp: .4, hjalm: { ner: .3, v: -3 } }); fjaril(F(), 955, 478, .25, 'glad', { luta: 4 }); },
  '09e': () => { angen(P()); nara(900, A); djur(F(), 'hund', 900, A, .6, 'forvanad', { upp: 1, f: { titt: [0, -14] }, hjalm: {} }); },
  '10a': () => { angen(P()); kam(2, 900, 575); djur(F(), 'hund', 900, A, .6, 'jatteglad', { upp: .5, hjalm: {} }); fjaril(F(), 900, 455, .23, 'jatteglad', { vinge: [.15, .15] }); },
  '10b': () => { angen(P()); kam(1.5, 900, 610); djur(F(), 'hund', 900, A, .6, 'jatteglad', { armar: [0, 64], rikt: .2, hjalm: {} }); fjaril(F(), 1260, 560, .28, 'glad', { rikt: -.6 }); boll(F(), 1360, A, 190, 80); },
  '10c': () => { angen(P()); nara(900, A); djur(F(), 'hund', 900, A, .6, 'glad', { armar: [60, 60], upp: .4, hjalm: { v: 2 } }); },
  '10d': () => { angen(P()); kam(1, 960, 540); cyk(760, { fas: -30, tit: .3, u: 'jatteglad' }, A); const [x, y] = pk(760, STYRE, A); fjaril(F(), x + 10, y + 30, .22); boll(F(), 1450, A, 190, 80); },
  '11s': () => { B['10d'](); $('fig').innerHTML = ''; boll(F(), 1450, A, 190, 80); svep(1080); cykel(O(), 1230, 940, .78, { fas: 20, u: 'jatteglad' }); },
  '11a': () => { vagen(P(), 3600); kam(1, 960, 540); rad([60, 250, 420, 1080], 772, 160); ramp(F(), 1400, G, 460); cyk(760, { fas: 20, rull: 100 }); const [x, y] = pk(760, STYRE); fjaril(F(), x + 10, y + 30, .22, 'glad'); },
  '11b': () => { vagen(P(), 900); ramp(F(), 330, G + 20, 900); kam(2.0, 770, 640); vrid(672, 368, -31, { fas: 50, rull: 340, u: 'glad' }); },
  '11k': () => { vagen(P(), 600); kam(3.4, 1046, 797); cyk(860, { fas: 100, rull: 300 }); },
  '11c': () => { himmel({ ...SKY, y: -300 }); kam(1, 960, 540); vrid(700, 600, -60, { fas: 90, u: 'forvanad', oron: [24, 24] }); fjaril(F(), 1330, 720, .28, 'forvanad', { rikt: -.6, upp: .5 }); },
  '11d': () => { himmel({ ...SKY, y: -150 }); kam(1, 960, 540); grupp(P(), '<path d="M640 780A340 340 0 0 1 660 260" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-dasharray="120 60" filter="url(#vax)"/>'); vrid(900, 470, -180, { fas: 90, u: 'jatteglad', oron: [30, 30] }); fjaril(F(), 1380, 720, .3, 'forvanad', { rikt: -.6, upp: .8 }); },
  '11e': () => { himmel({ kant: 560, moln: [[300, 250, 100]] }); kam(1, 960, 540); grupp(P(), '<rect x="-40" y="560" width="2000" height="560" fill="#fcc300" filter="url(#vax)"/>'); vrid(1080, 560, -340, { fas: 90, u: 'jatteglad', oron: [36, 36] }); fjaril(F(), 1520, 520, .3, 'jatteglad', { rikt: -.6 }); },
  '12a': () => { discot(P(), false); kam(1, 960, 540); grupp(O(), bild('lager/discokula-lila.png', 826, 1077, 'x="556" y="-182"')); },
  '12aa': () => { disco({ alla: { u: 'glad' }, hund: { u: 'jatteglad' } }); spot(960, 690, 480, .3); },
  '12b': () => { disco({ alla: { u: 'glad', sk: .95 }, hund: { u: 'jatteglad', sk: 1.14, pose: 'stampar' } }); spot(960, 690, 370); },
  '12c': () => { disco({ alla: { u: 'glad', sk: .95 }, kanin: { u: 'jatteglad', sk: 1.14, luta: -9, armar: [40, 10] } }); spot(480, 690, 370); },
  '12d': () => { disco({ alla: { u: 'glad', sk: .95 }, rav: { u: 'jatteglad', sk: 1.14, armar: [0, 70] } }); spot(1440, 690, 370); },
  '12e': () => { disco({ alla: { u: 'fnissig' }, kanin: { rikt: .8 }, rav: { rikt: -.8 } }); },
  '13a': () => disco({ alla: { pose: 'stampar' } }),
  '13b': () => disco({ alla: { luta: 8, armar: [10, 40] } }),
  '13c': () => disco({ alla: { armar: [0, 70] } }),
  '13d': () => disco({ fy: 215, fx: 1330, alla: { lyft: -300, armar: [60, 60] } }),
  '14a': () => sam(0, 't'), '14b': () => sam(1, 'f'), '14c': () => sam(2, 'b'), '14d': () => sam(3, 'h'),
  '14e': () => { disco({ alla: { luta: -7, armar: [40, 12] }, ingenFia: true }); radIkon(4); },
  '15a': () => { disco({ alla: { pose: 'hurra' }, ingenFia: true }); himmel({ kant: 690, stjarnor: [[420, 320, 40], [700, 180, 30], [960, 120, 46], [1180, 260, 28], [1250, 430, 34], [620, 480, 26]] }); radIkon(4); blad(26, 3); },
  '15b': () => { disco({ ingenFia: true, solo: 1, hund: { u: 'kawaii', armar: [20, 20] } }); himmel({ kant: 690 }); nara(960, 985, 2.3); },
  '15c': () => { disco({ alla: { pose: 'hurra', lyft: -130 }, ingenFia: true }); himmel({ kant: 690, stjarnor: [[420, 320, 40], [700, 180, 30], [960, 120, 46], [1180, 260, 28], [1250, 430, 34], [620, 480, 26]] }); radIkon(4); blad(40, 9); },
  '16s': () => { B['15c'](); $('fig').querySelectorAll('g'); $('over').innerHTML = ''; svep(1080); const e = cykel(O(), 1230, 940, .78, { fas: 20, u: 'jatteglad' }); },
  '16a': () => { vagen(P(), 400); kam(1, 960, 540); rad([60, 190, 330, 470, 1250, 1390, 1530, 1670, 1820], 772, 165); cyk(860, { fas: 20, tit: .4, u: 'glad' }); const [x, y] = pk(860, HJALMTOPP); fjaril(F(), x, y + 28, .2, 'glad'); },
  '16b': () => { vagen(P(), 800); const [x, y] = pk(860, HUVUD); { const [hx, hy] = pk(860, [345, -46]); kam(1.85, hx, hy - 60 + 540 / 1.85); } cyk(860, { fas: 70, tit: 1, u: 'jatteglad', vink: 1 }); fjaril(F(), x + 8, y + 22, .085, 'glad', { vinge: [.2, .2] });
    grupp(O(), '<path fill-rule="evenodd" d="M0 0H1920V1080H0Z M935 -10a540 540 0 1 0 1 0Z" fill="#3a1d5c" filter="url(#vax)"/>'); },
  '17': () => { papper(); grupp(O(), '<text x="960" y="570" text-anchor="middle" style="font:700 110px Fredoka,system-ui;fill:#8A4FC7">Prenumerera-kortet</text>'); },
};
let KONT = '';
window.visa = id => { for (const g of ['plats', 'fig', 'over']) $(g).innerHTML = ''; kam(1, 960, 540); B[id](); };
window.klar = (async () => { KONT = (await (await fetch('/assets/rekvisita/tulpan-lila/cut/tulpan-lila-kontur.json')).json()).d; await laddaKit(); })();
