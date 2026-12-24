// 103 Vad gör djuren? (Kritans ord 1): storyboardens rader, en stillbild per rad i manus.md (01–55), ett uppslag (091:s lekplats),
// inga sidvändningar (grind 5). Byggd ur 096:s rader.mjs. Tio ordslingor i samma ordning: fråga + gisspaus → ordet → meningen → utbyggnaden.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x för vyerna med g.
export const TITEL = 'Vad gör djuren?';
export const ROSTMAPP = 'vad-gor-djuren';
export const UPPSKATTAD = false;
export const MATTA = ['lekplatsljud/lekplatsljud-1', 0.45];
// språken: node med EN=1, DE=1 eller PL=1, eller sidan med ?en, ?de, ?pl (exportera.mjs --sprak en|de|pl). Rösternas längder i rostdata-<språk>.mjs
// (verktyg/rostdata.mjs). EN är sant på alla tre: samma pauser
const pa = l => globalThis.process?.env[l.toUpperCase()] === '1' || new URLSearchParams(globalThis.location?.search).has(l);
export const DE = pa('de'), PL = pa('pl'), EN = pa('en') || DE || PL;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-20)
const ROST_SV = [
  ['01-en-bok', 1.66, 'Titta! En bok.'], ['02-vad-gor-djuren', 1.56, 'Vad gör djuren i dag?'], ['03-vad-gor-kaninen', 1.25, 'Vad gör kaninen?'],
  ['04-hoppar', 0.91, 'Hoppar!'], ['05-kaninen-hoppar', 1.43, 'Kaninen hoppar.'], ['06-hoppar-hogt', 1.59, 'Kaninen hoppar högt!'],
  ['07-vad-gor-kycklingen', 1.30, 'Vad gör kycklingen?'], ['08-vinkar', 0.97, 'Vinkar!'], ['09-kycklingen-vinkar', 1.48, 'Kycklingen vinkar.'],
  ['10-vinkar-till-kaninen', 1.91, 'Kycklingen vinkar till kaninen!'], ['11-vad-gor-lammet', 1.24, 'Vad gör lammet?'], ['12-gar', 0.79, 'Går!'],
  ['13-lammet-gar', 1.23, 'Lammet går.'], ['14-gar-langsamt', 1.71, 'Lammet går långsamt.'], ['15-vad-gor-kaninen-2', 2.31, 'Och kaninen? Vad gör kaninen?'],
  ['16-springer', 1.02, 'Springer!'], ['17-kaninen-springer', 1.42, 'Kaninen springer.'], ['18-springer-fort', 1.51, 'Kaninen springer fort!'],
  ['19-vad-gor-kycklingen-2', 1.30, 'Vad gör kycklingen?'], ['20-klappar', 0.86, 'Klappar!'], ['21-kycklingen-klappar', 1.47, 'Kycklingen klappar.'],
  ['22-klappar-med-vingarna', 1.83, 'Kycklingen klappar med vingarna!'], ['22a-ritar-nagot', 3.00, 'Kritan ritar något. Vad blir det?'], ['22b-en-radio', 2.55, 'En radio! Nu blir det musik.'],
  ['23-vad-gor-lammet-2', 1.24, 'Vad gör lammet?'], ['24-dansar', 1.02, 'Dansar!'],
  ['25-lammet-dansar', 1.45, 'Lammet dansar.'], ['26-dansar-med-kaninen', 1.84, 'Lammet dansar med kaninen!'], ['27-vad-gor-kycklingen-3', 2.47, 'Och kycklingen? Vad gör kycklingen?'],
  ['28-aker', 0.80, 'Åker!'], ['29-kycklingen-aker', 1.40, 'Kycklingen åker.'], ['30-aker-rutschkana', 1.87, 'Kycklingen åker rutschkana!'],
  ['31-vad-gor-kaninen-3', 1.25, 'Vad gör kaninen?'], ['32-grav', 0.86, 'Gräver!'], ['33-kaninen-grav', 1.31, 'Kaninen gräver.'],
  ['34-grav-i-sandladan', 2.06, 'Kaninen gräver i sandlådan!'], ['35-vad-gor-lammet-3', 1.23, 'Vad gör lammet?'], ['36-gommer-sig', 0.95, 'Gömmer sig!'],
  ['37-lammet-gommer-sig', 1.35, 'Lammet gömmer sig.'], ['38-gommer-sig-bakom', 2.24, 'Lammet gömmer sig bakom rutschkanan!'], ['39-vad-gor-kycklingen-4', 1.26, 'Vad gör kycklingen?'],
  ['40-sitter', 0.88, 'Sitter!'], ['41-kycklingen-sitter', 1.39, 'Kycklingen sitter.'], ['42-sitter-pa-rutschkanan', 1.97, 'Kycklingen sitter på rutschkanan.'],
  ['43-en-gang-till', 1.08, 'En gång till!'], ['44-s-hoppar', 0.90, 'Hoppar!'], ['45-s-vinkar', 0.98, 'Vinkar!'],
  ['46-s-gar', 0.79, 'Går!'], ['47-s-springer', 1.03, 'Springer!'], ['48-s-klappar', 0.95, 'Klappar!'],
  ['49-s-dansar', 1.02, 'Dansar!'], ['50-s-aker', 0.81, 'Åker!'], ['51-s-grav', 0.96, 'Gräver!'],
  ['52-s-gommer-sig', 0.99, 'Gömmer sig!'], ['53-s-sitter', 0.83, 'Sitter!'], ['54a-oj-vad-mycket', 2.23, 'Oj, vad mycket vi har gjort!'], ['54b-bra-jobbat', 2.09, 'Bra jobbat, djuren!'], ['54c-vi-ses', 1.96, 'Vi ses en annan gång. Hej då!'],
];
export const ROST = EN ? (await import(`./rostdata-${DE ? 'de' : PL ? 'pl' : 'en'}.mjs`)).ROST : ROST_SV;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.0, GISS = 2.5;
const FX = (n, i = 1) => `${n}/${n}-${i}`;
// platserna: SX/SZ = scenen till höger om rutschkanan, sandlådan, stegen och toppen (096)
// GRAV: i sandlådan (Sanna 21/12: "bunny inside sandlåda"): mellan sandlådan (z 0,1) och dess framkant (z 0,16, uppslaget.js), lyft så att kanten döljer benen
const SX = 0.38, SZ = 0.24, scen = (n, y = 0, x = SX) => [n, x, SZ, y];
// 097:s lekplats: rutschkanan v2 på x −0,12 (stegen till höger, rännan slutar på gräset vid −0,36), sandlådan på −0,74 (Sanna 20/12: mer plats mellan sandlådan och rutschkanan)
const STEGE = ['c-stege', 0.06, 0.09, 0.06], TOPP = ['c-topp', 0.03, 0.09, 0.17], SANDEN = ['c-sand', -0.37, 0.14, 0];
const GRAV = n => [n, -0.74, 0.13, 0.045], BAKOM = ['l-gommer', -0.08, -0.03], TITTAR = ['l-tittar', 0.15, 0.0], SITTER = ['c-sitter', 0.03, 0.09, 0.17];
export const KORTEN = ['k-hopp', 'k-land', 'k-springer', 'k-springer-nara', 'k-grav', 'k-grav-sand', 'c-vinkar', 'c-vinkar-k', 'c-klappar', 'c-klappar-2',
  'c-stege', 'c-topp', 'c-sand', 'c-sitter', 'l-gar', 'l-gar-2', 'l-dansar', 'lk-dansar', 'l-gommer', 'l-tittar', 'alla-glad', 'alla-hej', 'radio-kontur', 'radio', 'radio-noter'];
const RADIO = (n = 'radio-noter') => [n, SX + 0.2, SZ - 0.04];   // radion på gräset till höger om lammet
const MUSIK = '../musik/stada-radion';   // relativ effekter/ (bygg.mjs)   // radions låt (027), ingen ny musik

// en ordslinga: fyra rader (fråga + gisspaus, ordet, meningen, utbyggnaden). b = [fråga, ord, mening, utb]: { s, bild, plats, ljud }
const slinga = (nr, b) => {
  const n = i => String(+nr + i).padStart(2, '0'), id = i => n(i);
  const lt = x => (x.ljud || []).map(([f]) => f.split('/').pop()).join(', ') || '–';
  return [
    { id: id(0), d: 0.6 + L(n(0)) + GISS, malin: [M(n(0), 0.6)], ...b[0], ljudtext: lt(b[0]) },
    { id: id(1), d: 0.3 + L(n(1)) + GLES, malin: [M(n(1), 0.3)], ...b[1], ljudtext: lt(b[1]) },
    { id: id(2), d: 0.3 + L(n(2)) + GLES, malin: [M(n(2), 0.3)], ...b[2], ljudtext: lt(b[2]) },
    { id: id(3), d: 0.3 + L(n(3)) + GLES + 0.6, malin: [M(n(3), 0.3)], ...b[3], ljudtext: lt(b[3]) },
  ];
};
const SAMLING = [['44', 'k-hopp', scen('k-hopp', 0.06), 'mid', SX, 'hopp-mjuk'], ['45', 'c-vinkar', scen('c-vinkar'), 'mid', SX, 'fagelunge-pip'],
  ['46', 'l-gar', scen('l-gar'), 'mid', SX, 'smasteg'], ['47', 'k-springer', scen('k-springer'), 'mid', SX, 'smasteg'], ['48', 'c-klappar', scen('c-klappar'), 'mid', SX, 'klapp'],
  ['49', 'lk-dansar', scen('lk-dansar'), 'mid', SX, 'ba'], ['50', 'c-sand', SANDEN, 'rutsch', 0, 'wiii'], ['51', 'k-grav-sand', GRAV('k-grav-sand'), 'sand', 0, 'sand'],
  ['52', 'l-gommer', BAKOM, 'rutsch', 0, 'ba-fniss'], ['53', 'c-sitter', SITTER, 'topp', 0, 'fagelunge-pip']];

export const RADER = [
  { id: '01', d: 2.4, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda gröna boken med kaninen i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, k: [], kritan: null } },
  { id: '02', d: 1.7 + L('02') + GLES + 0.6, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [[FX('prassel-tyg'), 0, 0.5], [FX('pop'), 1.0, 0.4], [FX('pop', 2), 1.25, 0.4], [FX('pop', 3), 1.5, 0.4]],
    ljudtext: 'prassel-tyg, pop × 3, lekplatsljud lågt', bild: 'Pärmen slås upp, korten fälls upp, djuren poppar upp och vinkar', s: { vy: 'hel', parm: 1, kort: 1, k: [scen('alla-hej', 0, 0.3)] } },
  // ---- 1 hoppar (kaninen) ----
  ...slinga('03', [
    { plats: 'Kaninen, halvnära', bild: 'Kaninen hoppar **först**. **Gisspaus 2,5 s**', ljud: [[FX('hopp-mjuk'), 0.1, 0.4], [FX('hopp-mjuk', 2), 2.2, 0.4]], s: { vy: 'mid', g: SX, k: [scen('k-hopp', 0.05)] } },
    { plats: 'Helbild', bild: 'Kaninen landar', ljud: [[FX('landa-mjuk'), 0.1, 0.35]], s: { vy: 'bred', k: [scen('k-land')] } },
    { plats: 'Närbild fötterna', bild: 'Närbild på fötterna i hoppet', ljud: [[FX('hopp-mjuk', 3), 0.2, 0.4]], s: { vy: 'fot', k: [scen('k-hopp', 0.03)] } },
    { plats: 'Halvbild', bild: 'Det höga hoppet, öronen släpar efter', ljud: [[FX('boing'), 0.2, 0.25], [FX('landa-mjuk', 2), 1.6, 0.35], [FX('fniss', 3), 2.05, 0.4]], s: { vy: 'bred', k: [scen('k-hopp', 0.12)] } }]),
  // ---- 2 vinkar (kycklingen) ----
  ...slinga('07', [
    { plats: 'Kycklingen, halvnära', bild: 'Kycklingen vinkar **först**. Gisspaus', ljud: [[FX('fagelunge-pip'), 0.1, 0.5]], s: { vy: 'mid', g: SX, k: [scen('c-vinkar')] } },
    { plats: 'Helbild', bild: 'Kycklingen vinkar', s: { vy: 'bred' } },
    { plats: 'Närbild vingen', bild: 'Närbild på vingen', s: { vy: 'fig' } },
    { plats: 'Halvbild', bild: 'Kaninen kommer in och vinkar tillbaka', ljud: [[FX('fagelunge-pip', 2), 0.2, 0.45], [FX('kanin-gullig', 2), 1.4, 0.45]], s: { vy: 'mid', k: [scen('c-vinkar-k')] } }]),
  // ---- 3 går (lammet) ----
  ...slinga('11', [
    { plats: 'Lammet, halvnära', bild: 'Lammet går **först**, mot sandlådan. Gisspaus', ljud: [[FX('smasteg'), 0.1, 0.45]], s: { vy: 'mid', g: SX, k: [scen('l-gar', 0, SX + 0.04)] } },
    { plats: 'Helbild', bild: 'Lammet går', ljud: [[FX('smasteg', 2), 0.1, 0.45]], s: { vy: 'bred', k: [scen('l-gar', 0, SX - 0.02)] } },
    { plats: 'Närbild klövarna', bild: 'Närbild på klövarna', ljud: [[FX('smasteg'), 0.2, 0.45]], s: { vy: 'fot' } },
    { plats: 'Halvbild', bild: 'Långsamma steg, huvudet gungar', ljud: [[FX('steg'), 0.2, 0.4], [FX('ba'), 1.5, 0.45]], s: { vy: 'mid', k: [scen('l-gar-2', 0, SX - 0.06)] } }]),
  // ---- 4 springer (kaninen) ----
  ...slinga('15', [
    { plats: 'Kaninen, halvnära', bild: 'Kaninen springer **först**, damm bakom. Gisspaus', ljud: [[FX('smasteg'), 0.1, 0.5], [FX('smasteg', 2), 1.4, 0.5]], s: { vy: 'mid', g: SX, k: [scen('k-springer')] } },
    { plats: 'Helbild', bild: 'Kaninen springer', s: { vy: 'bred', k: [scen('k-springer', 0, SX + 0.05)] } },
    { plats: 'Närbild fötterna', bild: 'Närbild på fötterna och dammet', ljud: [[FX('smasteg'), 0.2, 0.5]], s: { vy: 'fot', k: [scen('k-springer-nara')] } },
    { plats: 'Kameran följer, varvet runt sandlådan', bild: 'Varvet runt sandlådan', ljud: [[FX('wiii'), 0.2, 0.25], [FX('smasteg', 2), 0.3, 0.5]], s: { vy: 'sand', k: [['k-springer', -0.5, 0.26]] } }]),
  // ---- 5 klappar (kycklingen) ----
  ...slinga('19', [
    { plats: 'Kycklingen, halvnära', bild: 'Kycklingen klappar **först**, vingarna möts framför kroppen. Gisspaus', ljud: [[FX('klapp'), 0.1, 0.5], [FX('klapp', 2), 0.7, 0.5], [FX('klapp'), 1.3, 0.5]], s: { vy: 'mid', g: SX, k: [scen('c-klappar')] } },
    { plats: 'Helbild', bild: 'Kycklingen klappar', ljud: [[FX('klapp', 2), 0.1, 0.5]], s: { vy: 'bred' } },
    { plats: 'Halvnära', bild: 'Kycklingen klappar', ljud: [[FX('klapp'), 0.2, 0.5], [FX('klapp', 2), 0.8, 0.5]], s: { vy: 'mid' } },
    { plats: 'Närbild vingarna', bild: 'Närbild på vingarna', ljud: [[FX('klapp'), 0.2, 0.5], [FX('fagelunge-pip', 3), 1.8, 0.45]], s: { vy: 'fig', k: [scen('c-klappar-2')] } }]),
  // ---- 6 dansar (lammet): kritan ritar radionmusiken först (Sanna 20/12) ----
  { id: '22a', d: 0.6 + L('22a') + GISS + 0.6, plats: 'Gräset vid lammet, kritan ritar', malin: [M('22a', 0.6)], ljud: [[FX('krita-ritar', 2), 0, 0.45], [FX('krita-ritar', 3), 2.4, 0.45]],
    ljudtext: 'krita-ritar-2, -3', bild: 'Kritan ritar radions kontur på gräset bredvid lammet. **Gisspaus 2,5 s**', s: { vy: 'radio', k: [scen('l-gar'), RADIO('radio-kontur')], kritan: [SX + 0.25, 0.06, SZ - 0.02] } },
  { id: '22b', d: 0.6 + L('22b') + 0.9, plats: 'Radion', malin: [M('22b', 0.6)], ljud: [[FX('pop', 2), 0.1, 0.4], [FX('lampa-klick'), 0.6 + L('22b') - 0.2, 0.5], [MUSIK, 0.6 + L('22b') + 0.1, 0.32, { langd: 18, fade: 2.5 }]],
    ljudtext: 'pop-2, lampa-klick (radion sätts på), stada-radion under hela dansen', bild: 'Radion fylls i och poppar upp, noterna kommer när musiken börjar', s: { k: [scen('l-gar'), RADIO()], kritan: null } },
  ...slinga('23', [
    { plats: 'Lammet, halvnära', bild: 'Lammet dansar **först**. Gisspaus', ljud: [[FX('ba'), 2.0, 0.4]], s: { vy: 'mid', g: SX, k: [scen('l-dansar'), RADIO()] } },
    { plats: 'Helbild', bild: 'Lammet dansar', s: { vy: 'bred' } },
    { plats: 'Halvnära', bild: 'Lammet dansar', s: { vy: 'fig' } },
    { plats: 'Halvbild', bild: 'Kaninen hoppar in och dansar bredvid, i fas', ljud: [[FX('ba'), 0.3, 0.4], [FX('kanin-gullig', 3), 1.6, 0.45]], s: { vy: 'mid', k: [scen('lk-dansar'), RADIO()] } }]),
  // ---- 7 åker (kycklingen) ----
  ...slinga('27', [
    { plats: 'Stegen', bild: 'Kycklingen klättrar upp **först**. Gisspaus', ljud: [[FX('smasteg'), 0.1, 0.5], [FX('visselpipa-upp'), 1.2, 0.4]], s: { vy: 'stege', k: [STEGE] } },
    { plats: 'Rutschkanan och sandlådan', bild: 'Kycklingen åker ner och landar i sanden', ljud: [[FX('wiii'), 0.0, 0.5], [FX('sand'), 0.5, 0.5]], s: { vy: 'rutsch', k: [SANDEN] } },
    { plats: 'Toppen, närbild', bild: 'Andra åket: kycklingen i toppen', ljud: [[FX('wiii', 2), 0.6, 0.5]], s: { vy: 'topp', k: [TOPP] } },
    { plats: 'Rutschkanan', bild: 'Landar i sanden, skrattar', ljud: [[FX('sand', 2), 0.1, 0.5], [FX('fagelunge-pip'), 1.8, 0.45]], s: { vy: 'rutsch', k: [SANDEN] } }]),
  // ---- 8 gräver (kaninen) ----
  ...slinga('31', [
    { plats: 'Sandlådan', bild: 'Kaninen gräver **först** med spaden. Gisspaus', ljud: [[FX('grav'), 0.1, 0.5], [FX('sand'), 1.4, 0.4]], s: { vy: 'sand', k: [GRAV('k-grav')] } },
    { plats: 'Sandlådan, närmare', bild: 'Sanden stänker', ljud: [[FX('sand', 2), 0.1, 0.45]], s: { vy: 'sandnara', k: [GRAV('k-grav-sand')] } },
    { plats: 'Närbild spaden och gropen', bild: 'Närbild på spaden', ljud: [[FX('grav'), 0.2, 0.5]], s: { vy: 'spade', k: [GRAV('k-grav')] } },
    { plats: 'Hela sandlådan', bild: 'Kaninen gräver i sandlådan, sanden stänker', ljud: [[FX('sand', 3), 0.2, 0.45], [FX('kanin-gullig', 2), 1.9, 0.45]], s: { vy: 'sand', k: [GRAV('k-grav-sand')] } }]),
  // ---- 9 gömmer sig (lammet) ----
  ...slinga('35', [
    { plats: 'Rutschkanan', bild: 'Lammet går bakom rutschkanan **först**, öronen sticker upp. Gisspaus', ljud: [[FX('smasteg'), 0.1, 0.4]], s: { vy: 'rutsch', k: [BAKOM] } },
    { plats: 'Rutschkanan, närmare', bild: 'Bara öronen syns', s: { vy: 'bakom' } },
    { plats: 'Rutschkanan', bild: 'Svansen vickar', ljud: [[FX('ba'), 0.3, 0.3]], s: { vy: 'rutsch' } },
    { plats: 'Kameran glider, lammet tittar fram efter repliken', bild: 'Lammet tittar fram vid rutschkanan', ljud: [[FX('ba-fniss'), 1.9, 0.45]], s: { vy: 'rutsch', k: [TITTAR] } }]),
  // ---- 10 sitter (kycklingen) ----
  ...slinga('39', [
    { plats: 'Toppen', bild: 'Kycklingen sätter sig på toppen **först**. Gisspaus', ljud: [[FX('landa-mjuk'), 0.1, 0.35]], s: { vy: 'rutsch', k: [SITTER] } },
    { plats: 'Toppen, närmare', bild: 'Kycklingen sitter', s: { vy: 'topp' } },
    { plats: 'Närbild', bild: 'Närbild', s: { vy: 'toppnara' } },
    { plats: 'Halvbild', bild: 'Kycklingen tittar ut över lekplatsen', ljud: [[FX('fagelunge-pip', 2), 1.9, 0.45]], s: { vy: 'topp' } }]),
  // ---- en gång till ----
  { id: '43', d: 0.3 + L('43') + 0.6, plats: 'Hela uppslaget', malin: [M('43', 0.3)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1',
    bild: 'Hela uppslaget, alla tre', s: { vy: 'hel', k: [scen('alla-glad', 0, 0.3)] } },
  ...SAMLING.map(([nr, kort, k, vy, g, fx]) => ({ id: nr, d: 0.2 + L(nr) + 1.0, plats: 'Samlingen', malin: [M(nr, 0.2)], ljud: [[FX(fx), 0.1, 0.4]], ljudtext: fx,
    bild: `Samma bild som ordet: ${kort}`, s: { vy, g, k: [k] } })),
  // ---- hej då ----
  // längre slut (Sanna 21/12: "ok to have a longer outro like oj vad mycket vi gjort. bra jobbar djuren! vi ses en annan gång. hejdå")
  { id: '54a', d: 0.6 + L('54a') + 0.8, plats: 'Hela lekplatsen, alla tre', malin: [M('54a', 0.6)], ljud: [[FX('kanin-gullig', 3), 0.6 + L('54a') + 0.1, 0.35]],
    ljudtext: 'kanin-gullig-3', bild: 'Alla tre glada på lekplatsen', s: { vy: 'bred', g: 0, k: [scen('alla-glad', 0, 0.3)] } },
  { id: '54b', d: 0.6 + L('54b') + 1.2, plats: 'Alla tre, halvbild', malin: [M('54b', 0.6)], ljud: [[FX('fagelunge-pip'), 0.6 + L('54b') + 0.1, 0.4], [FX('ba'), 0.6 + L('54b') + 0.4, 0.35]],
    ljudtext: 'fagelunge-pip-1, ba-1', bild: 'Alla tre jublar', s: { vy: 'mid', g: 0.3, k: [scen('alla-glad', 0, 0.3)] } },
  { id: '54c', d: 0.6 + L('54c') + 1.6, plats: 'Alla tre, halvbild', malin: [M('54c', 0.6)], ljud: [[FX('kanin-gullig', 2), 0.6 + L('54c') + 0.1, 0.4], [FX('fagelunge-pip'), 0.6 + L('54c') + 0.3, 0.4], [FX('ba'), 0.6 + L('54c') + 0.5, 0.35]],
    ljudtext: 'kanin-gullig-2, fagelunge-pip-1, ba-1', bild: 'Alla tre vinkar', s: { vy: 'mid', g: 0.3, k: [scen('alla-hej', 0, 0.3)] } },
  { id: '55', d: 3.75, plats: 'Boken stängs', ljud: [[FX('prassel-tyg'), 0.8, 0.5], [FX('landa-mjuk'), 1.3, 0.35]],
    ljudtext: 'prassel-tyg-1, landa-mjuk-1, musik E', bild: 'Korten ner, pärmen stängs, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
];
if (EN) for (const r of RADER) {
  // extra paus bara där rösten är tydligt kortare än Malin (uppslag.js lägger annars 0,6 s på varje replik)
  r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1] - 0.1) ? 0.6 : 0;
  // djurets läte efter meningen i stället för mitt i den (de läten som inte hör till en rörelse)
  if (['14', '22', '34', '42'].includes(r.id)) r.ljud.at(-1)[1] = 0.3 + L(r.id) + 0.1;
}
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
