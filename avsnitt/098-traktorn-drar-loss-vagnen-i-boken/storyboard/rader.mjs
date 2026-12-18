// 098 Traktorn drar loss vagnen: storyboardens rader i en hel värld utan bok (Sanna 2026-12-17: "seamless scene no book", "add fia … maybe at the start").
// En rad i manus.md = en rad här (01–30). 01 är titeln i himlen ("En bok!" sägs inte längre), 30 är kritringen.
// r.flytt = så länge tar sakernas resa till radens platser (annars 1,3 s), r.byt = [s in, kort] byter pose mitt i raden, r.klipp = klipp i stället
// för glidning, s.fran = var saken börjar när den inte fanns i raden före, r.still = var i raden stillbilden tas (0–1).
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bildens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x i vyn (varlden.js).
import { VAGN, HAST, HASTSIDA, TRAK, TRAKIN, PUFF, HEM } from './platser.mjs';
export const TITEL = 'Traktorn drar loss vagnen';
export const ROSTMAPP = 'traktorn-drar-loss-vagnen-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['platsljud/gardsljud-1', 0.22];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17)
export const ROST = [
  ['01-en-bok', 1.11, 'En bok!'], ['02-vag-vid-hagen', 2.28, 'Titta, en väg vid hagen!'], ['03-hej-hasten', 1.31, 'Hej, hästen!'],
  ['04-vagn-med-applen', 2.18, 'Hästen drar en vagn med äpplen.'], ['04b-applet-trillade', 2.65, 'Hoppsan! Ett äpple trillade av.'], ['04c-var-ar-applet', 1.14, 'Var är äpplet?'],
  ['04d-bland-blommorna', 1.72, 'Där! Bland blommorna.'], ['04e-lagger-tillbaka', 1.89, 'Hästen lägger tillbaka äpplet.'], ['05-fastnade-i-leran', 2.65, 'Oj! Hjulet fastnade i leran.'],
  ['06-drar-och-drar', 2.31, 'Hästen drar och drar …'], ['07-sitter-fast', 1.56, 'Vagnen sitter fast.'], ['08-hor-du', 0.68, 'Hör du?'],
  ['09-vem-puffar', 1.19, 'Vem puffar så?'], ['10-en-traktor', 1.07, 'En traktor!'], ['11-hej-kaninen', 2.02, 'Och kaninen! Hej, kaninen!'],
  ['12-kan-du-dra-loss', 2.15, 'Traktorn, kan du dra loss vagnen?'], ['13-fram-med-repet', 1.30, 'Fram med repet!'],
  ['14-traktorn-drar', 2.79, 'Traktorn drar. Dra, dra …'], ['15-lite-till', 0.90, 'Lite till?'], ['16-dra-dra', 1.41, 'Dra, dra …'],
  ['17-dra-dra-loss', 2.17, 'Dra, dra … loss!'], ['18-lera-pa-nosen', 2.55, 'Oj! Kaninen fick lera på nosen!'], ['19-bra-traktorn', 1.35, 'Bra, traktorn!'],
  ['20-ett-apple', 2.12, 'Titta! Ett äpple till hästen.'], ['21-mums-mums', 1.38, 'Mums, mums!'], ['22-tack', 2.16, 'Tack, traktorn! Tack, kaninen!'],
  ['23-hem-till-stallet', 2.65, 'Brum, brum … hem till stallet!'], ['24-rolig-dag', 2.34, 'Åh, vilken rolig dag vid hagen!'],
  ['25-bra-att-du-hjalpte', 3.60, 'Vad bra att du kunde hjälpa till, kaninen! Tack!'], ['27-da-sager-vi-hej-da', 1.14, 'Då säger vi hej då.'],
  ['28-hej-da-traktorn', 2.14, 'Hej då, traktorn! Hej då, hästen!'], ['29-hej-da-kaninen', 2.22, 'Och hej då, kaninen! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 4.0;
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const TUT = FX('leksakstut');   // traktorns tuta: leksakstut-1 (traktorns ton, som tittut med fordonen), inte tuta-tut som låter som en fågel (Sanna 2026-12-18)
// platserna. Efter "loss!" (rad 17) har vagnen och traktorn rullat 0,1 fram. Hemvägen (rad 23–24): ekipaget HEM längre till höger
const V = VAGN[0], VZ = VAGN[1], H = HAST[0], HZ = HAST[1] + 0.01, T = TRAK[0], TZ = TRAK[1], SX = HASTSIDA[0], SZ = HASTSIDA[1];
export const APP = [-1.13, 0.31];   // äpplet som trillar av (rad 19b–19e) stannar bland blommorna vid vägkanten (varlden.js)
const FRAM = 0.1, KX = V + 0.25, KZ = VZ + 0.06;
const AT = SX + FRAM + 0.2;   // hästen går fram bakom vagnen och äter ur den, mulen över äpplena (Sanna 2026-12-18: "horse can maybe eat from the cart")
const SATE = -0.0203;   // kaninen i sätet: (488 − 525) traktor-px från traktorns mitt (traktorn 1,15 × större, Sanna 2026-12-18: "make tractor a bit smaller")
const vagn = (n, d = 0) => [n, V + d, VZ], hast = (n, x = H, z = HZ) => [n, x, z], trak = (n, d = 0) => [n, T + d, TZ];
const MOTOR = (s, langd, v = 0.3) => [FX('traktor-nara'), s, v, { langd, fade: 0.6 }];
export const KORTEN = ['vagn', 'vagn-fast', 'vagn-rep', 'vagn-rep-drar', 'vagn-rep-halv', 'vagn-rep-loss', 'vagn-rep-4',
  'h-hej', 'h-fast', 'h-trav-sele', 'h-dra', 'h-bak', 'h-lyssnar', 'h-pekar', 'h-titt-vagn', 'h-apple', 'h-mums', 'h-nick', 'h-trav',
  'tr-in', 'tr-tut', 'tr-hej', 'tr-kanin', 'tr-tom', 'tr-drar', 'tr-drar2', 'tr-lera', 'tr-lera-fniss', 'tr-lera-tut', 'tr-lera-hej', 'tr-nos', 'tr-skutt', 'tr-hem',
  'k-knyter', 'puff2'];
const FAST = [vagn('vagn-fast')];
export const RADER = [
  { id: '01', d: 3.8, still: 0.72, plats: 'Himlen, titeln', ljud: [[FX('glimt'), 0.2, 0.35], [FX('fagelkvitter'), 0.2, 0.25, { langd: 9, fade: 4 }], [FX('vingflax'), 1.3, 0.25]], ljudtext: 'glimt-1, fagelkvitter-1, vingflax-1',
    bild: 'Titeln kommer bokstav för bokstav i himlen. Fia fjäril flyger in under den', s: { vy: 'titel', k: [] } },
  { id: '02', d: 2.4 + L('02') + 0.7, glid: 2.8, flytt: 5.4, still: 0.75, plats: 'Hela världen, kameran följer Fia ner', malin: [M('02', 2.4)], ljud: [[FX('trav', 3), 2.2, 0.25, { langd: 3, fade: 0.8 }]], ljudtext: 'trav-3 långt bort, gårdsljud lågt',
    bild: 'Fia leder kameran ner från himlen till vägen vid hagen. Hästen och vagnen kommer från äppelträden, stallet står längst till höger', s: { vy: 'hel', k: [vagn('vagn', -0.85), hast('h-trav-sele', H - 0.85)], fran: { vagn: [V - 1.9, VZ], hast: [H - 1.9, HZ] } } },
  { id: '03', d: 1.3 + L('03') + GLES, flytt: 1.5, glid: 1.6, still: 0.7, plats: 'Hästen och vagnen, halvbild', malin: [M('03', 1.3)], ljud: [[FX('trav', 3), 0, 0.5, { langd: 1.5, fade: 0.4 }], [FX('hast-mhm'), 0.7, 0.5]], ljudtext: 'trav-3, hast-mhm-1',
    bild: 'Hästen travar fram med vagnen och nickar **först**. Fia flyger iväg', s: { vy: 'vagn', g: (V + H) / 2 - 0.3, k: [vagn('vagn', -0.42), hast('h-hej', H - 0.42)] } },
  { id: '04', d: 0.4 + L('04') + GLES, flytt: 3.6, plats: 'Vagnen, närbild', malin: [M('04', 0.4)], ljud: [[FX('trav', 3), 0, 0.35, { langd: 3.4, fade: 0.6 }]], ljudtext: 'trav-3',
    bild: 'Vagnen rullar långsamt, full med röda äpplen', s: { vy: 'nara', g: V - 0.28, k: [vagn('vagn', -0.22), hast('h-trav-sele', H - 0.22)] } },
  { id: '05', d: 1.2 + L('05') + GLES, flytt: 1.0, byt: [0.95, [...FAST, hast('h-fast')]], still: 0.5, plats: 'Hjulet, närbild', malin: [M('05', 1.2)], ljud: [[FX('lera'), 0.8, 0.55]], ljudtext: 'lera-1',
    bild: 'Bakhjulet rullar ner i lerpölen och sjunker, vagnen lutar en aning och stannar **före** *"Oj!"*', s: { g: V - 0.02, k: [vagn('vagn'), hast('h-hej')] } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Hästen och vagnen, halvbild', malin: [M('06', 0.8)], ljud: [[FX('trav', 3), 0.1, 0.4, { langd: 1.6, fade: 0.5 }]], ljudtext: 'trav-3',
    bild: 'Hästen lutar sig fram med huvudet lågt och drar, hovarna glider lite. Vagnen står still', s: { vy: 'vagn', g: (V + H) / 2, k: [...FAST, hast('h-dra')] } },
  { id: '07', d: 0.6 + L('07') + GLES, plats: 'Hästen och vagnen', malin: [M('07', 0.6)], ljud: [[FX('hast-mhm'), 0.6 + L('07') + 0.2, 0.4]], ljudtext: 'hast-mhm-1',
    bild: 'Vagnen står kvar. Hästen tittar bak mot vagnen', s: { k: [...FAST, hast('h-bak')] } },
  { id: '08', d: 2.0 + L('08') + GLES, plats: 'Hästen och kullen', malin: [M('08', 2.0)], ljud: [[FX('tuff-tuff'), 0.1, 0.35, { langd: 3.6, fade: 0.8 }]], ljudtext: 'tuff-tuff-1, långt bort',
    bild: 'Stilla. Bakom kullen hörs motorn och tuff-tuff **först**, hästen spetsar öronen och tittar mot kullen', s: { vy: 'kulle', g: 0, k: [...FAST, hast('h-lyssnar')] } },
  { id: '09', d: 1.0 + L('09') + GISS, plats: 'Kullen, puffarna', malin: [M('09', 1.0)], ljud: [[FX('tuff-tuff'), 0, 0.35, { langd: 6, fade: 1 }], [FX('puff'), 0.3, 0.5], [FX('puff', 2), 3.2, 0.5]], ljudtext: 'tuff-tuff-1, puff-1, puff-2',
    bild: 'Bara ljudet: tuff-tuff och puffar bakom kullen, ingen puff syns förrän traktorn är i bild. **Gisspaus 4 s**', s: { k: [...FAST, hast('h-lyssnar'), ['puff2', PUFF[0], PUFF[1], PUFF[2]]] } },
  { id: '10', flytt: 1.6, still: 0.75, d: 2.0 + L('10') + GLES, plats: 'Vägen, alla tre', malin: [M('10', 2.0)], ljud: [MOTOR(0, 2.2, 0.4), [TUT, 1.4, 0.45]], ljudtext: 'traktor-nara-1, leksakstut-1',
    bild: 'Traktorn backar in längs vägen från höger och stannar mjukt framför hästen, tutar. Still 0,4 s **före** namnet.', s: { vy: 'alla', g: 0.04 + TRAKIN / 2, fran: { trak: [T + TRAKIN + 1.9, TZ] }, k: [...FAST, hast('h-lyssnar'), trak('tr-in', TRAKIN)] } },
  { id: '11', d: 0.4 + L('11') + GLES, plats: 'Kaninen i traktorn, halvbild', malin: [M('11', 0.4)], ljud: [['kanin-gullig/kanin-hej-4', 0.4 + 0.8, 0.45]], ljudtext: 'kanin-hej-4 (kaninens hej, inte "hello", Sanna 2026-12-18)',
    bild: 'Kaninen vinkar från sätet', s: { vy: 'vagn', g: T + TRAKIN, k: [...FAST, hast('h-lyssnar'), trak('tr-hej', TRAKIN)] } },
  { id: '12', glid: 1.0, d: 1.6 + L('12') + 1.6, plats: 'Alla tre', malin: [M('12', 1.6)], ljud: [[FX('hast-mhm'), 0.1, 0.45], [FX('plopp'), 0.5, 0.4], [FX('trav', 3), 0.8, 0.3, { langd: 2.3, fade: 0.6 }], MOTOR(3.0, 1.5, 0.3), [TUT, 1.6 + L('12') + 0.9, 0.4]], ljudtext: 'hast-mhm-1, plopp-1, trav-3, traktor-nara-1, leksakstut-1',
    bild: 'Hästen rycker i selen, draglinan lossnar från vagnen (*plopp*) och faller. Hästen backar ut och går bakom vagnen till gräset, tittar bakåt, och pekar med mulen på vagnen. Efter frågan backar traktorn närmare vagnen, kaninen nickar och traktorn tutar', s: { vy: 'alla', g: -0.06, fran: { hast: [SX, SZ] }, k: [...FAST, hast('h-pekar', SX, SZ), trak('tr-kanin')] } },
  { id: '13', d: 1.6 + L('13') + GLES, plats: 'Kaninen vid vagnen', malin: [M('13', 1.6)], ljud: [[FX('hopp-mjuk'), 0.1, 0.4], [FX('prassel-tyg'), 1.6 + L('13') + 0.1, 0.4]], ljudtext: 'hopp-mjuk-1, prassel-tyg-1',
    bild: 'Kaninen hoppar ner från sätet och knyter repet från traktorns bakdel till vagnens dragstång, hoppar upp igen', s: { vy: 'vagn', g: (V + T) / 2 - 0.02, k: [vagn('vagn-rep'), hast('h-titt-vagn', SX, SZ), trak('tr-tom'), ['k-knyter', KX, KZ]] } },
  { id: '14', d: 0.8 + L('14') + GLES, plats: 'Alla tre', malin: [M('14', 0.8)], ljud: [MOTOR(0, 4.6), [FX('puff'), 0.4, 0.4], [FX('tuff-tuff', 2), 1.2, 0.3, { langd: 2.4, fade: 0.6 }]], ljudtext: 'traktor-nara-1, puff-1, tuff-tuff-2',
    bild: 'Repet sträcks, traktorn puffar, vagnen rubbas lite', s: { vy: 'alla', g: -0.06, k: [vagn('vagn-rep-drar'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')] } },
  { id: '15', d: 0.4 + L('15') + GLES, plats: 'Alla tre', malin: [M('15', 0.4)], ljud: [MOTOR(0, 2.2, 0.2)], ljudtext: 'traktor-nara-1 lågt',
    bild: 'Vagnen gungar tillbaka ner i leran. Kaninen tittar på hästen', s: { k: [vagn('vagn-rep'), hast('h-titt-vagn', SX, SZ), trak('tr-drar2')] } },
  { id: '16', byt: [0.9, [vagn('vagn-rep-halv'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')]], still: 0.8, d: 0.6 + L('16') + GLES, plats: 'Alla tre', malin: [M('16', 0.6)], ljud: [MOTOR(0, 3.0), [FX('puff', 2), 0.4, 0.4]], ljudtext: 'traktor-nara-1, puff-2',
    bild: 'Andra gången: hjulet kommer halvvägs upp', s: { k: [vagn('vagn-rep-drar'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')] } },
  { id: '17', byt: [0.6 + L('17') - 0.4, [vagn('vagn-rep-loss', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-drar', FRAM)]], still: 0.75, d: 0.6 + L('17') + GLES + 0.4, plats: 'Alla tre', malin: [M('17', 0.6)], ljud: [MOTOR(0, 3.2), [FX('lera', 2), 0.6 + L('17') - 0.35, 0.55], [FX('plopp'), 0.6 + L('17') - 0.3, 0.4]], ljudtext: 'traktor-nara-1, lera-2 + plopp-1 på *"loss!"*',
    bild: 'Tredje gången: *plopp*, hjulet lossnar på *"loss!"* och vagnen rullar upp på vägen. Leran stänker', s: { k: [vagn('vagn-rep-halv'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')] } },
  { id: '18', byt: [0.3, [vagn('vagn-rep-4', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-lera', FRAM)]], d: 1.0 + 1.0 + L('18') + GLES, plats: 'Kaninen, närbild', malin: [M('18', 2.0)], ljud: [[FX('lera', 3), 0.1, 0.55], [FX('kanin-gullig', 3), 2.0 + L('18') + 0.2, 0.45]], ljudtext: 'lera-3, kanin-gullig-3 (fniss)',
    bild: '**Utan ord först:** lerklicken landar på kaninens nos, stora ögon, paus 1 s. Efter repliken fnissar kaninen', s: { vy: 'kanin', g: T + FRAM + SATE, k: [vagn('vagn-rep-4', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-drar2', FRAM)] } },
  { id: '19', d: 0.6 + L('19') + GLES, plats: 'Alla tre', malin: [M('19', 0.6)], ljud: [[TUT, 0.1, 0.45]], ljudtext: 'leksakstut-1',
    bild: 'Traktorn tutar **först**, kaninen fnissar med lera på nosen', s: { vy: 'alla', g: 0.0, k: [vagn('vagn-rep-4', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-lera-tut', FRAM)] } },
  // äpplet trillar av (Sanna 2026-12-18: "any ideas what we can add to make video a bit longer"; valde "Äpplet trillar av"). Efter "loss!" är hästen lös och kan hämta det
  { id: '19b', klipp: true, d: 1.0 + L('04b') + GLES, plats: 'Alla tre, vägkanten', malin: [M('04b', 1.0)], ljud: [[FX('plopp'), 0.12, 0.35], [FX('apple-studs'), 0.72, 0.45], [FX('rull', 2), 0.8, 0.25, { langd: 1.1, fade: 0.4 }]], ljudtext: 'plopp-1, apple-studs-1, rull-2',
    bild: 'Vagnen skumpar till **först**, ett äpple studsar ur vagnen, rullar ut över vägen och stannar bland blommorna vid vägkanten', s: { vy: 'vagn', g: -0.8, k: [vagn('vagn-rep-4', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-lera-fniss', FRAM)] } },   // närmare bild med klipp, så att äpplet syns när det trillar (Sanna 2026-12-18)
  { id: '19c', d: 0.8 + L('04c') + 3.0, plats: 'Hästen och blommorna', malin: [M('04c', 0.8)], ljud: [[FX('hast-mhm'), 0.2, 0.4]], ljudtext: 'hast-mhm-1',
    bild: 'Hästen tittar sig omkring, först åt fel håll. Äpplet skymtar bland blommorna. **Letpaus 3 s**', s: { vy: 'vagn', g: -0.95 } },
  { id: '19d', d: 0.5 + L('04d') + 0.8, plats: 'Hästen och blommorna', malin: [M('04d', 0.5)], ljud: [[FX('glimt'), 0.1, 0.3]], ljudtext: 'glimt-1',
    bild: 'Äpplet gungar till bland blommorna **först**, hästen tittar dit', s: {} },
  { id: '19e', d: 4.2 + L('04e') + GLES, plats: 'Hästen, blommorna och vagnen', malin: [M('04e', 4.2)], ljud: [[FX('trav', 3), 0.1, 0.3, { langd: 1.3, fade: 0.4 }], [FX('plopp'), 1.8, 0.35], [FX('trav', 3), 2.3, 0.3, { langd: 1.8, fade: 0.4 }], [FX('plopp'), 4.5, 0.35], [FX('hast-mhm'), 5.0, 0.4]], ljudtext: 'trav-3, plopp-1, trav-3, plopp-1, hast-mhm-1',
    bild: 'Hästen backar till blommorna, tar äpplet med mulen (*plopp*), går fram bakom vagnen och lägger ner det (*plopp*), nickar. Repliken när det landar', s: { vy: 'alla', g: -0.6, k: [vagn('vagn-rep-4', FRAM), hast('h-apple', AT, SZ), trak('tr-lera-fniss', FRAM)] } },
  { id: '20', flytt: 1.1, d: 1.8 + L('20') + GLES, plats: 'Hästen och vagnen', malin: [M('20', 1.8)], ljud: [[FX('trav', 3), 0, 0.3, { langd: 1.1, fade: 0.4 }], [FX('plopp'), 1.35, 0.35]], ljudtext: 'trav-3, plopp-1',
    bild: 'Hästen går fram till vagnen, sticker ner mulen bland äpplena och tar ett (*plopp*), lyfter huvudet med äpplet **före** repliken', s: { vy: 'vagn', g: V + FRAM - 0.1, k: [vagn('vagn-rep-4', FRAM), hast('h-apple', AT, SZ), trak('tr-lera-fniss', FRAM)] } },
  { id: '21', d: 0.8 + L('21') + GLES, plats: 'Hästen, närbild', malin: [M('21', 0.8)], ljud: [[FX('hast-ater'), 0.1, 0.45, { langd: 3, fade: 0.6 }]], ljudtext: 'hast-ater-1 (3 s)',
    bild: 'Hästen knaprar på äpplet **först**', s: { vy: 'hastnara', g: AT + 0.12, k: [vagn('vagn-rep-4', FRAM), hast('h-mums', AT, SZ), trak('tr-lera-fniss', FRAM)] } },
  { id: '22', d: 0.6 + L('22') + GLES, plats: 'Alla tre', malin: [M('22', 0.6)], ljud: [[FX('hast-mhm'), 0.6 + 1.1, 0.4], [FX('kanin-gullig', 2), 0.6 + L('22') + 0.1, 0.4]], ljudtext: 'hast-mhm-1, kanin-gullig-2',
    bild: 'Hästen backar ett steg från vagnen och nickar mot traktorn, kaninen vinkar', s: { vy: 'alla', g: 0.0, k: [vagn('vagn-rep-4', FRAM), hast('h-nick', SX + FRAM, SZ), trak('tr-lera-hej', FRAM)] } },
  { id: '23', flytt: 5.2, glid: 4.6, d: 1.4 + L('23') + GLES + 0.6, plats: 'Vägen hem, kameran följer', malin: [M('23', 1.4)], ljud: [MOTOR(0, 5.4, 0.35), [FX('trav', 2), 0.4, 0.35, { langd: 4.6, fade: 0.8 }]], ljudtext: 'traktor-nara-1, trav-2',
    bild: 'Traktorn drar vagnen längs vägen, hästen travar bredvid. Stallet skymtar till höger', s: { vy: 'hem', g: HEM + 0.15, k: [vagn('vagn-rep-4', HEM), hast('h-trav', SX + HEM, SZ), trak('tr-hem', HEM)] } },
  { id: '24', d: 2.0, plats: 'Helbild', ljudtext: 'gårdsljud',   // utan replik (Sanna 2026-12-18: "remove vilken rolig dag vid hagen")
    bild: 'Allt i solen: ekipaget har stannat vid stallet', s: { vy: 'dagen', g: HEM + 0.15, k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-lera', HEM)] } },
  { id: '25', d: 0.6 + L('25') + 1.6, plats: 'Kaninen i traktorn, halvbild', malin: [M('25', 0.6)], ljud: [[FX('kanin-gullig', 5), 0.6 + L('25') + 0.3, 0.45]], ljudtext: 'kanin-gullig-5',
    bild: 'Kaninen sitter stolt i sätet med lera på nosen. Malin tackar (Sanna 2026-12-17: ny replik i stället för tvätta nosen). *Pausen:* ett glatt pip och en nick', s: { vy: 'vagn', g: T + HEM, k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-nos', HEM)] } },
  { id: '26', d: 2.4, plats: 'Kaninen i traktorn', ljud: [[FX('hopp-mjuk'), 0.2, 0.4], [FX('kanin-gullig', 2), 0.35, 0.4]], ljudtext: 'hopp-mjuk-1, kanin-gullig-2',
    bild: 'Kaninen skuttar glatt i sätet (ingen replik)', s: { k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-skutt', HEM)] } },
  { id: '27', d: 0.5 + L('27') + 0.8, plats: 'Kameran glider ut', malin: [M('27', 0.5)], ljudtext: '–', bild: 'Vägen, stallet och alla tre', s: { vy: 'hem', g: HEM + 0.1, k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-lera', HEM)] } },
  { id: '28', d: 0.3 + L('28') + GLES + 0.4, plats: 'Traktorn och hästen', malin: [M('28', 0.3)], ljud: [[TUT, 0.3 + 1.1, 0.4], [FX('hast-mhm'), 0.3 + L('28') - 0.3, 0.4]], ljudtext: 'leksakstut-1, hast-mhm-1',
    bild: 'Traktorn tutar på sitt ord, hästen nickar och gnäggar mjukt på sitt', s: { vy: 'alla', g: HEM - 0.02, k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-lera-tut', HEM)] } },
  { id: '29', d: 0.6 + L('29') + 2.4, plats: 'Kaninen', malin: [M('29', 0.6)], ljud: [['kanin-gullig/kanin-hejda-2', 0.6 + L('29') + 0.2, 0.5]], ljudtext: 'kanin-hejda-2 (kaninens hej då)',
    bild: 'Kaninen vinkar (armen bakom kroppen, högt)', s: { vy: 'vagn', g: T + HEM, k: [vagn('vagn-rep-4', HEM), hast('h-nick', SX + HEM, SZ), trak('tr-lera-hej', HEM)] } },
  { id: '30', d: 2.8, still: 0.4, plats: 'Kritringen', ljud: [[FX('glimt'), 0.2, 0.25]], ljudtext: 'glimt-1', bild: 'Kritringen sluter sig mjukt runt kaninen, till svart', iris: [0.3, [T + HEM + SATE, 0.36, TZ]], s: {} },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, fran: undefined, ...RADER[i].s }; }
let t0 = 0; for (const r of RADER) { r.t = t0; t0 += r.d; }
export const LANGD = t0;
// Fia fjäril, en flykt per lista: [rad, s in i raden, x, y, z, storlek, sitter 0–1]
export const FIA = [   // bara i öppningen (Sanna 2026-12-17: "loose fia only keep in the opening"): leder kameran ner och flyger iväg upp åt höger på rad 03
  [['01', 0.9, -2.6, 2.35, -1, 0.46, 0], ['01', 1.9, -1.2, 2.16, -1, 0.5, 0], ['01', 2.9, -0.3, 2.3, -1, 0.5, 0], ['02', 0.2, 0.2, 2.1, -0.7, 0.5, 0], ['02', 1.2, 0.5, 1.5, -0.3, 0.5, 0], ['02', 2.2, 0.35, 1.1, 0, 0.46, 0],
    ['02', 3.4, -0.15, 0.85, 0, 0.4, 0], ['02', 4.6, 0.1, 0.66, -0.2, 0.3, 0], ['03', 0.8, 0.3, 0.5, -0.4, 0.22, 0], ['03', 1.8, 0.75, 0.72, -0.45, 0.22, 0], ['03', 2.8, 1.4, 1.05, -0.5, 0.22, 0], ['03', 3.7, 2.2, 1.5, -0.6, 0.22, 0]],
];
