// 098 Traktorn drar loss vagnen i boken: storyboardens rader, en stillbild per rad i manus.md (01–30), ett uppslag (vägen vid hagen),
// inga sidvändningar (grind 5). Byggd ur 097:s rader.mjs: GLES, gisspausen, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x för vyerna vagn/nara/alla.
import { VAGN, HAST, HASTSIDA, TRAK, PUFF } from './platser.mjs';
export const TITEL = 'Traktorn drar loss vagnen i boken';
export const ROSTMAPP = 'traktorn-drar-loss-vagnen-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['platsljud/gardsljud-1', 0.22];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17)
export const ROST = [
  ['01-en-bok', 1.11, 'En bok!'], ['02-vag-vid-hagen', 2.28, 'Titta, en väg vid hagen!'], ['03-hej-hasten', 1.31, 'Hej, hästen!'],
  ['04-vagn-med-applen', 2.18, 'Hästen drar en vagn med äpplen.'], ['05-fastnade-i-leran', 2.65, 'Oj! Hjulet fastnade i leran.'],
  ['06-drar-och-drar', 2.31, 'Hästen drar och drar …'], ['07-sitter-fast', 1.56, 'Vagnen sitter fast.'], ['08-hor-du', 0.68, 'Hör du?'],
  ['09-vem-puffar', 1.19, 'Vem puffar så?'], ['10-en-traktor', 1.07, 'En traktor!'], ['11-hej-kaninen', 2.02, 'Och kaninen! Hej, kaninen!'],
  ['12-kan-du-dra-loss', 2.15, 'Traktorn, kan du dra loss vagnen?'], ['13-fram-med-repet', 1.30, 'Fram med repet!'],
  ['14-traktorn-drar', 2.79, 'Traktorn drar. Dra, dra …'], ['15-lite-till', 0.90, 'Lite till?'], ['16-dra-dra', 1.41, 'Dra, dra …'],
  ['17-dra-dra-loss', 2.17, 'Dra, dra … loss!'], ['18-lera-pa-nosen', 2.55, 'Oj! Kaninen fick lera på nosen!'], ['19-bra-traktorn', 1.35, 'Bra, traktorn!'],
  ['20-ett-apple', 2.12, 'Titta! Ett äpple till hästen.'], ['21-mums-mums', 1.38, 'Mums, mums!'], ['22-tack', 2.16, 'Tack, traktorn! Tack, kaninen!'],
  ['23-hem-till-stallet', 2.65, 'Brum, brum … hem till stallet!'], ['24-rolig-dag', 2.34, 'Åh, vilken rolig dag vid hagen!'],
  ['25-tvatta-nosen', 2.50, 'Vad sa du, kaninen? Ska du tvätta nosen?'], ['26-bra-ide', 1.35, 'Ja, bra idé!'], ['27-da-sager-vi-hej-da', 1.14, 'Då säger vi hej då.'],
  ['28-hej-da-traktorn', 2.14, 'Hej då, traktorn! Hej då, hästen!'], ['29-hej-da-kaninen', 2.22, 'Och hej då, kaninen! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 4.0;
const FX = (n, i = 1) => `${n}/${n}-${i}`;
// platserna. Efter "loss!" (rad 17) har vagnen och traktorn rullat 0,1 fram. Hemvägen (rad 23–24): ekipaget 0,4 längre till höger
const V = VAGN[0], VZ = VAGN[1], H = HAST[0], HZ = HAST[1] + 0.01, T = TRAK[0], TZ = TRAK[1], SX = HASTSIDA[0], SZ = HASTSIDA[1];
const FRAM = 0.1, HEM = 0.45, KX = V + 0.25, KZ = VZ + 0.06;
const SATE = -0.018;   // kaninen i sätet: (488 − 525) traktor-px från traktorns mitt
const vagn = (n, d = 0) => [n, V + d, VZ], hast = (n, x = H, z = HZ) => [n, x, z], trak = (n, d = 0) => [n, T + d, TZ];
const MOTOR = (s, langd, v = 0.3) => [FX('traktor-nara'), s, v, { langd, fade: 0.6 }];
export const KORTEN = ['vagn', 'vagn-fast', 'vagn-rep', 'vagn-rep-drar', 'vagn-rep-halv', 'vagn-rep-loss', 'vagn-rep-4',
  'h-hej', 'h-dra', 'h-bak', 'h-lyssnar', 'h-pekar', 'h-titt-vagn', 'h-apple', 'h-mums', 'h-nick', 'h-trav',
  'tr-in', 'tr-tut', 'tr-hej', 'tr-kanin', 'tr-tom', 'tr-drar', 'tr-drar2', 'tr-lera', 'tr-lera-fniss', 'tr-lera-tut', 'tr-lera-hej', 'tr-nos', 'tr-skutt', 'tr-hem',
  'k-knyter', 'puff2'];
const FAST = [vagn('vagn-fast')];
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1, musik E',
    bild: 'Den stängda gröna boken med traktorns bakhjul i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [[FX('prassel-tyg'), 0, 0.5], [FX('pop'), 1.2, 0.4]], ljudtext: 'prassel-tyg-1, pop-1, gårdsljud lågt',
    bild: 'Pärmen slås upp, korten fälls upp: vägen, hagen med staketet, lerpölen på vägen, stallet längst bort till höger', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 1.0 + L('03') + GLES, plats: 'Hästen och vagnen, halvbild', malin: [M('03', 1.0)], ljud: [[FX('trav', 3), 0, 0.5, { langd: 1.2, fade: 0.4 }], [FX('hast-mhm'), 0.4, 0.5]], ljudtext: 'trav-3, hast-mhm-1',
    bild: 'Hästen travar in med vagnen och nickar **först**', s: { vy: 'vagn', g: (V + H) / 2, k: [vagn('vagn'), hast('h-hej')] } },
  { id: '04', d: 0.4 + L('04') + GLES, plats: 'Vagnen, närbild', malin: [M('04', 0.4)], ljud: [[FX('trav', 3), 0, 0.35, { langd: 2, fade: 0.6 }]], ljudtext: 'trav-3',
    bild: 'Vagnen full med röda äpplen', s: { vy: 'nara', g: V + 0.02 } },
  { id: '05', d: 1.2 + L('05') + GLES, plats: 'Hjulet, närbild', malin: [M('05', 1.2)], ljud: [[FX('lera'), 0.1, 0.55]], ljudtext: 'lera-1',
    bild: 'Hjulet sjunker ner i lerpölen, vagnen lutar en aning och stannar **före** *"Oj!"*', s: { g: V - 0.1, k: [...FAST, hast('h-hej')] } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Hästen och vagnen, halvbild', malin: [M('06', 0.8)], ljud: [[FX('trav', 3), 0.1, 0.4, { langd: 1.6, fade: 0.5 }]], ljudtext: 'trav-3',
    bild: 'Hästen lutar sig fram med huvudet lågt och drar, hovarna glider lite. Vagnen står still', s: { vy: 'vagn', g: (V + H) / 2, k: [...FAST, hast('h-dra')] } },
  { id: '07', d: 0.6 + L('07') + GLES, plats: 'Hästen och vagnen', malin: [M('07', 0.6)], ljud: [[FX('hast-mhm'), 0.6 + L('07') + 0.2, 0.4]], ljudtext: 'hast-mhm-1',
    bild: 'Vagnen står kvar. Hästen tittar bak mot vagnen', s: { k: [...FAST, hast('h-bak')] } },
  { id: '08', d: 2.0 + L('08') + GLES, plats: 'Hästen och kullen', malin: [M('08', 2.0)], ljud: [[FX('tuff-tuff'), 0.1, 0.35, { langd: 3.6, fade: 0.8 }]], ljudtext: 'tuff-tuff-1, långt bort',
    bild: 'Stilla. Bakom kullen hörs motorn och tuff-tuff **först**, hästen spetsar öronen och tittar mot kullen', s: { vy: 'kulle', k: [...FAST, hast('h-lyssnar')] } },
  { id: '09', d: 1.0 + L('09') + GISS, plats: 'Kullen, puffarna', malin: [M('09', 1.0)], ljud: [[FX('tuff-tuff'), 0, 0.35, { langd: 6, fade: 1 }], [FX('puff'), 0.3, 0.5], [FX('puff', 2), 3.2, 0.5]], ljudtext: 'tuff-tuff-1, puff-1, puff-2',
    bild: 'En vit puff stiger upp bakom kullen, sedan en till. **Gisspaus 4 s**', s: { k: [...FAST, hast('h-lyssnar'), ['puff2', PUFF[0], PUFF[1], PUFF[2]]] } },
  { id: '10', d: 2.0 + L('10') + GLES, plats: 'Vägen, alla tre', malin: [M('10', 2.0)], ljud: [MOTOR(0, 2.2, 0.4), [FX('tuta-tut'), 1.4, 0.45]], ljudtext: 'traktor-nara-1, tuta-tut-1',
    bild: 'Traktorn rullar in och stannar mjukt, gungar till, tutar. Still 0,4 s **före** namnet', s: { vy: 'alla', g: 0.04, k: [...FAST, hast('h-lyssnar'), trak('tr-in')] } },
  { id: '11', d: 0.4 + L('11') + GLES, plats: 'Kaninen i traktorn, halvbild', malin: [M('11', 0.4)], ljud: [[FX('kanin-gullig'), 0.4 + 0.8, 0.45]], ljudtext: 'kanin-gullig-1',
    bild: 'Kaninen vinkar från sätet', s: { vy: 'vagn', g: T, k: [...FAST, hast('h-lyssnar'), trak('tr-hej')] } },
  { id: '12', d: 1.0 + L('12') + 1.4, plats: 'Alla tre', malin: [M('12', 1.0)], ljud: [[FX('hast-mhm'), 0.1, 0.45], [FX('tuta-tut', 2), 1.0 + L('12') + 0.4, 0.4]], ljudtext: 'hast-mhm-1, tuta-tut-2',
    bild: 'Hästen kliver åt sidan och pekar med mulen på vagnen **först**. Efter frågan nickar kaninen och traktorn tutar', s: { vy: 'alla', g: 0.04, k: [...FAST, hast('h-pekar', SX, SZ), trak('tr-kanin')] } },
  { id: '13', d: 1.6 + L('13') + GLES, plats: 'Kaninen vid vagnen', malin: [M('13', 1.6)], ljud: [[FX('hopp-mjuk'), 0.1, 0.4], [FX('prassel-tyg'), 1.6 + L('13') + 0.1, 0.4]], ljudtext: 'hopp-mjuk-1, prassel-tyg-1',
    bild: 'Kaninen hoppar ner från sätet och knyter repet från traktorns bakdel till vagnens dragstång, hoppar upp igen', s: { vy: 'vagn', g: (V + T) / 2 - 0.05, k: [vagn('vagn-rep'), hast('h-titt-vagn', SX, SZ), trak('tr-tom'), ['k-knyter', KX, KZ]] } },
  { id: '14', d: 0.8 + L('14') + GLES, plats: 'Alla tre', malin: [M('14', 0.8)], ljud: [MOTOR(0, 4.6), [FX('puff'), 0.4, 0.4], [FX('tuff-tuff', 2), 1.2, 0.3, { langd: 2.4, fade: 0.6 }]], ljudtext: 'traktor-nara-1, puff-1, tuff-tuff-2',
    bild: 'Repet sträcks, traktorn puffar, vagnen rubbas lite', s: { vy: 'alla', g: 0.04, k: [vagn('vagn-rep-drar'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')] } },
  { id: '15', d: 0.4 + L('15') + GLES, plats: 'Alla tre', malin: [M('15', 0.4)], ljud: [MOTOR(0, 2.2, 0.2)], ljudtext: 'traktor-nara-1 lågt',
    bild: 'Vagnen gungar tillbaka ner i leran. Kaninen tittar på hästen', s: { k: [vagn('vagn-rep'), hast('h-titt-vagn', SX, SZ), trak('tr-drar2')] } },
  { id: '16', d: 0.6 + L('16') + GLES, plats: 'Alla tre', malin: [M('16', 0.6)], ljud: [MOTOR(0, 3.0), [FX('puff', 2), 0.4, 0.4]], ljudtext: 'traktor-nara-1, puff-2',
    bild: 'Andra gången: hjulet kommer halvvägs upp', s: { k: [vagn('vagn-rep-halv'), hast('h-titt-vagn', SX, SZ), trak('tr-drar')] } },
  { id: '17', d: 0.6 + L('17') + GLES + 0.4, plats: 'Alla tre', malin: [M('17', 0.6)], ljud: [MOTOR(0, 3.2), [FX('lera', 2), 0.6 + L('17') - 0.35, 0.55], [FX('plopp'), 0.6 + L('17') - 0.3, 0.4]], ljudtext: 'traktor-nara-1, lera-2 + plopp-1 på *"loss!"*',
    bild: 'Tredje gången: *plopp*, hjulet lossnar på *"loss!"* och vagnen rullar upp på vägen. Leran stänker', s: { k: [vagn('vagn-rep-loss', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-drar', FRAM)] } },
  { id: '18', d: 1.0 + 1.0 + L('18') + GLES, plats: 'Kaninen, närbild', malin: [M('18', 2.0)], ljud: [[FX('lera', 3), 0.1, 0.55], [FX('kanin-gullig', 3), 2.0 + L('18') + 0.2, 0.45]], ljudtext: 'lera-3, kanin-gullig-3 (fniss)',
    bild: '**Utan ord först:** lerklicken landar på kaninens nos, stora ögon, paus 1 s. Efter repliken fnissar kaninen', s: { vy: 'kanin', g: T + FRAM + SATE, k: [vagn('vagn-rep-4', FRAM), trak('tr-lera', FRAM)] } },
  { id: '19', d: 0.6 + L('19') + GLES, plats: 'Alla tre', malin: [M('19', 0.6)], ljud: [[FX('tuta-tut'), 0.1, 0.45]], ljudtext: 'tuta-tut-1',
    bild: 'Traktorn tutar **först**, kaninen fnissar med lera på nosen', s: { vy: 'alla', g: 0.1, k: [vagn('vagn-rep-4', FRAM), hast('h-titt-vagn', SX, SZ), trak('tr-lera-tut', FRAM)] } },
  { id: '20', d: 1.4 + L('20') + GLES, plats: 'Hästen och vagnen', malin: [M('20', 1.4)], ljud: [[FX('plopp'), 0.2, 0.35]], ljudtext: 'plopp-1',
    bild: 'Ett äpple rullar över vagnens kant och ner, hästen fångar det med mulen **före** repliken', s: { vy: 'vagn', g: V + FRAM + 0.2, k: [vagn('vagn-rep-4', FRAM), hast('h-apple', V + FRAM + 0.3, SZ), trak('tr-lera-fniss', FRAM)] } },
  { id: '21', d: 0.8 + L('21') + GLES, plats: 'Hästen, närbild', malin: [M('21', 0.8)], ljud: [[FX('hast-ater'), 0.1, 0.45, { langd: 3, fade: 0.6 }]], ljudtext: 'hast-ater-1 (3 s)',
    bild: 'Hästen knaprar på äpplet **först**', s: { vy: 'hastnara', g: V + FRAM + 0.3, k: [vagn('vagn-rep-4', FRAM), hast('h-mums', V + FRAM + 0.3, SZ), trak('tr-lera-fniss', FRAM)] } },
  { id: '22', d: 0.6 + L('22') + GLES, plats: 'Alla tre', malin: [M('22', 0.6)], ljud: [[FX('hast-mhm'), 0.6 + 1.1, 0.4], [FX('kanin-gullig', 2), 0.6 + L('22') + 0.1, 0.4]], ljudtext: 'hast-mhm-1, kanin-gullig-2',
    bild: 'Hästen nickar mot traktorn, kaninen vinkar', s: { vy: 'alla', g: 0.1, k: [vagn('vagn-rep-4', FRAM), hast('h-nick', SX + FRAM, SZ), trak('tr-lera-hej', FRAM)] } },
  { id: '23', d: 1.4 + L('23') + GLES + 0.6, plats: 'Vägen hem, kameran följer', malin: [M('23', 1.4)], ljud: [MOTOR(0, 5.4, 0.35), [FX('trav', 2), 0.4, 0.35, { langd: 4.6, fade: 0.8 }]], ljudtext: 'traktor-nara-1, trav-2',
    bild: 'Traktorn drar vagnen längs vägen, hästen travar bredvid. Stallet skymtar till höger', s: { vy: 'hem', k: [vagn('vagn-rep-4', HEM), hast('h-trav', H + HEM, SZ + 0.02), trak('tr-hem', HEM)] } },
  { id: '24', d: 0.6 + L('24') + GLES, plats: 'Helbild', malin: [M('24', 0.6)], ljudtext: 'gårdsljud',
    bild: 'Allt i solen: ekipaget har stannat vid stallet', s: { vy: 'hel', k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-lera', HEM)] } },
  { id: '25', d: 1.6 + L('25') + 1.9, plats: 'Kaninen i traktorn, halvbild', malin: [M('25', 1.6)], ljud: [[FX('kanin-gullig', 7), 0.2, 0.45], [FX('kanin-gullig', 5), 1.6 + L('25') + 0.4, 0.45]], ljudtext: 'kanin-gullig-7, -5',
    bild: '✱ Kaninen pratar **först** och pekar på nosen. *Pausen:* ett glatt pip och en nick', s: { vy: 'vagn', g: T + HEM, k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-nos', HEM)] } },
  { id: '26', d: 0.4 + L('26') + GLES, plats: 'Kaninen i traktorn', malin: [M('26', 0.4)], ljud: [[FX('hopp-mjuk'), 0.2, 0.4]], ljudtext: 'hopp-mjuk-1',
    bild: 'Kaninen skuttar i sätet', s: { k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-skutt', HEM)] } },
  { id: '27', d: 0.5 + L('27') + 0.8, plats: 'Kameran glider ut', malin: [M('27', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-lera', HEM)] } },
  { id: '28', d: 0.3 + L('28') + GLES + 0.4, plats: 'Traktorn och hästen', malin: [M('28', 0.3)], ljud: [[FX('tuta-tut'), 0.3 + 0.6, 0.4], [FX('hast-mhm'), 0.3 + L('28') - 0.3, 0.4]], ljudtext: 'tuta-tut-1, hast-mhm-1',
    bild: 'Traktorn tutar på sitt ord, hästen nickar och gnäggar mjukt på sitt', s: { vy: 'alla', g: 0.1 + HEM * 0.8, k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-lera-tut', HEM)] } },
  { id: '29', d: 0.6 + L('29') + 2.4, plats: 'Kaninen', malin: [M('29', 0.6)], ljud: [[FX('kanin-gullig', 8), 0.6 + L('29') + 0.2, 0.45]], ljudtext: 'kanin-gullig-8',
    bild: 'Kaninen vinkar (armen bakom kroppen, högt)', s: { vy: 'vagn', g: T + HEM, k: [vagn('vagn-rep-4', HEM), hast('h-nick', H + HEM, SZ + 0.02), trak('tr-lera-hej', HEM)] } },
  { id: '30', d: 7.75, plats: 'Boken stängs', ljud: [[FX('prassel-tyg'), 0.8, 0.5], [FX('landa-mjuk'), 1.3, 0.35]],
    ljudtext: 'prassel-tyg-1, landa-mjuk-1, musik E', bild: 'Korten ner, pärmen stängs, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
