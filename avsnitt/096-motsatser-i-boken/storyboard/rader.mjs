// 096 Motsatser i boken: storyboardens rader, en stillbild per rad i manus.md (01–47, 10b ett andra åk), ett uppslag (091:s lekplats),
// inga sidvändningar (grind 5). Byggd ur 091:s rader.mjs: GLES, gisspauserna, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x för vyerna halv/nara/hink.
export const TITEL = 'Motsatser i boken';
export const ROSTMAPP = 'motsatser-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['platsljud/lekplatsljud-1', 0.25];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17). 07 och 08 används igen (10b)
export const ROST = [
  ['01-en-bok', 1.15, 'En bok!'], ['02-en-lekplats', 2.51, 'Titta, en lekplats i boken!'], ['03-hor-du', 2.29, 'Hör du? Vem är det som trutar?'],
  ['04-hej-elefanten', 2.36, 'Elefanten! Hej, elefanten!'], ['05-hej-kycklingen', 2.67, 'Och där är kycklingen! Hej, kycklingen!'],
  ['06-klattrar-upp', 1.82, 'Kycklingen klättrar upp.'], ['07-upp-upp', 1.40, 'Upp, upp, upp …'], ['08-och-ner', 1.15, '… och ner!'],
  ['09-en-gang-till', 2.59, 'Vad sa du, kycklingen? Vill du åka en gång till?'], ['10-ja-gor-det', 1.36, 'Ja, gör det!'],
  ['11-elefanten-lyfter', 2.24, 'Elefanten lyfter kycklingen. Upp!'], ['12-ner-igen', 0.85, 'Och ner.'], ['13-uppe-eller-nere', 2.10, 'Är kycklingen uppe eller nere?'],
  ['14-uppe', 2.95, 'Uppe! Kycklingen är uppe på elefanten.'], ['15-ritar-nagot', 2.55, 'Kritan ritar något. Vad blir det?'], ['16-en-hink', 1.03, 'En hink!'],
  ['17-varsagod-hinken', 1.32, 'Varsågod, kycklingen.'], ['18-tack-kritan', 1.11, 'Tack, kritan!'], ['19-hinken-ar-tom', 2.24, 'Titta i hinken. Den är tom.'],
  ['20-fyller-med-sand', 2.22, 'Kycklingen fyller hinken med sand.'], ['21-full', 1.50, 'Nu är hinken full!'], ['22-tippa-tom', 1.55, 'Tippa … tom!'],
  ['23-elefanten-fyller', 2.19, 'Elefanten fyller hinken med vatten.'], ['24-full-eller-tom', 1.80, 'Är hinken full eller tom?'], ['25-full-med-vatten', 1.94, 'Full! Full med vatten.'],
  ['26-oj-vat', 2.04, 'Oj! Kycklingen är våt!'], ['27-skaka-skaka', 1.34, 'Skaka, skaka!'], ['28-ritar-igen', 2.62, 'Kritan ritar något igen. Vad blir det?'],
  ['29-en-handduk', 2.49, 'En handduk! Varsågod, kycklingen.'], ['30-tack-kritan-2', 1.14, 'Tack, kritan!'], ['31-torkar-sig', 2.75, 'Kycklingen torkar sig. Gnugg, gnugg.'],
  ['32-torr', 1.59, 'Nu är kycklingen torr!'], ['33-elefanten-vat', 1.74, 'Och nu är elefanten våt!'], ['34-vat-eller-torr', 2.02, 'Är elefanten våt eller torr?'],
  ['35-vat', 1.63, 'Våt! Plask!'], ['36-hjalper-till', 3.39, 'Kycklingen hjälper till. Nu är elefanten också torr!'], ['37-upp-och-ner', 1.10, 'Upp och ner!'],
  ['38-full-och-tom', 1.45, 'Full och tom!'], ['39-vat-och-torr', 1.36, 'Våt och torr!'], ['40-harlig-dag', 1.97, 'Åh, vilken härlig dag!'],
  ['41-ska-ni-vila', 2.56, 'Vad sa du, elefanten? Ska ni vila nu?'], ['42-vad-skont', 1.69, 'Ja, vad skönt!'], ['43-da-sager-vi-hej-da', 1.18, 'Då säger vi hej då.'],
  ['44-hej-da-sakerna', 3.93, 'Hej då, rutschkanan! Hej då, hinken! Hej då, handduken!'], ['45-hej-da-kycklingen', 1.24, 'Hej då, kycklingen!'],
  ['46-hej-da-elefanten', 2.44, 'Och hej då, elefanten! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// platserna: E = elefanten och kycklingen till höger om rutschkanan, H = hinken framför sandlådan, stegen, toppen, sanden
const EX = 0.38, EZ = 0.24, HX = -0.22, HZ = 0.24;
const par = (n, x = EX) => [n, x, EZ], vid = (n, x = HX) => [n, x, HZ];
const STEGE = ['k-stege', 0.2, 0.09, 0.09], TOPP = ['k-topp', 0.17, 0.09, 0.205], SANDEN = ['k-sand', -0.2, 0.13, 0.015];
const E1 = ['e-glad', EX + 0.06, EZ];   // elefanten står kvar och tittar på när kycklingen åker
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const UT_T = { ner: 1.35, landa: 2.6 };
export const KORTEN = ['e-hej', 'e-glad', 'k-hej', 'k-glad', 'k-ga', 'k-stege', 'k-topp', 'k-sand', 'k-pekar', 'ek-ora', 'ek-glad', 'ek-hej', 'ek-huka', 'ek-lyft',
  'ek-ner', 'ek-huvud', 'ek-huvud-klapp', 'hink', 'hink-kontur', 'hink-vatten', 'k-hink', 'k-hink-tom', 'k-hink-sand', 'k-full-sand', 'k-tippa', 'e-spruta-hink',
  'ek-vat', 'k-vat', 'k-skaka', 'handduk', 'handduk-kontur', 'k-handduk', 'k-torkar', 'k-torr', 'e-vat', 'e-droppar', 'e-skaka', 'ek-torkar', 'ek-vila', 'ek-gaspar'];
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda blå boken med hinken i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, k: [], kritan: null } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [[FX('prassel-tyg'), 0, 0.5], [FX('pop'), 1.2, 0.4]], ljudtext: 'prassel-tyg, pop, lekplatsljud lågt',
    bild: 'Pärmen slås upp, korten fälls upp: kullarna, staketet, sandlådan, rutschkanan', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 1.0 + L('03') + GISS, plats: 'Rutschkanan, halvbild', malin: [M('03', 1.0)], ljud: [[FX('elefant-trut'), 0.1, 0.5]], ljudtext: 'elefant-trut-1',
    bild: 'Stilla. Bakom rutschkanan hörs ett trut **först**. **Gisspaus 3 s**', s: { vy: 'rutsch' } },
  { id: '04', d: 0.8 + L('04') + GLES, plats: 'Elefanten, halvbild', malin: [M('04', 0.8)], ljud: [[FX('elefant-trut', 2), 0.1, 0.5]], ljudtext: 'elefant-trut-2',
    bild: 'Elefanten kommer fram bakom rutschkanan och vinkar **först**', s: { vy: 'halv', g: EX, k: [['e-hej', EX, EZ]] } },
  { id: '05', d: 0.8 + L('05') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('05', 0.8)], ljud: [[FX('fagelunge-pip'), 0.1, 0.5]], ljudtext: 'fagelunge-pip-1',
    bild: 'Ett pip. Kycklingen tittar fram bakom elefantens öra och vinkar', s: { k: [['ek-ora', EX, EZ]] } },
  // ---- upp och ner ----
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Stegen', malin: [M('06', 0.8)], ljud: [[FX('smasteg'), 0.1, 0.5]], ljudtext: 'smasteg-1',
    bild: 'Kycklingen skuttar till stegen och börjar klättra **först**', s: { vy: 'stege', k: [STEGE, E1] } },
  { id: '07', d: 0.3 + L('07') + 0.6, plats: 'Stegen, kameran följer upp', malin: [M('07', 0.3)], ljud: [[FX('visselpipa-upp'), 0.3, 0.45]], ljudtext: 'visselpipa-upp-1',
    bild: 'Ett steg per *upp*, kameran följer upp. Kycklingen sitter i toppen', s: { k: [TOPP, E1] } },
  { id: '08', d: 0.4 + L('08') + GLES + 0.6, plats: 'Rutschkanan och sandlådan', malin: [M('08', 0.4)], ljud: [[FX('wiii'), 0.0, 0.5], [FX('visselpipa-ner'), 0.4, 0.4], [FX('sand'), 0.4 + L('08') + 0.1, 0.5]], ljudtext: 'wiii-1, visselpipa-ner-1, sand-1',
    bild: 'Ansats i toppen, åker ner, landar i sanden', s: { vy: 'rutsch', k: [SANDEN, E1] } },
  { id: '09', d: 1.2 + L('09') + 1.8, plats: 'Kycklingen i sanden', malin: [M('09', 1.2)], ljud: [[FX('fagelunge-pip', 2), 0.1, 0.5], [FX('fagelunge-pip', 2), 1.2 + L('09') + 0.4, 0.45]], ljudtext: 'fagelunge-pip-2 × 2',
    bild: '✱ Kycklingen piper **först** och pekar på stegen. *Pausen:* nick och pip', s: { vy: 'lada', k: [['k-pekar', -0.2, 0.13, 0.015], E1] } },
  { id: '10', d: 0.3 + L('10') + 0.9, plats: 'Kycklingen skuttar', malin: [M('10', 0.3)], ljud: [[FX('hopp-mjuk'), 0.3 + L('10') + 0.1, 0.4]], ljudtext: 'hopp-mjuk-1',
    bild: 'Kycklingen skuttar mot stegen', s: { k: [['k-ga', -0.04, 0.2], E1] } },
  { id: '10b', d: 0.3 + L('07') + 0.2 + L('08') + 1.4, plats: 'Rutschkanan, andra åket', malin: [M('07', 0.3), M('08', 0.5 + L('07'))],
    ljud: [[FX('visselpipa-upp', 2), 0.3, 0.45], [FX('wiii', 2), 0.3 + L('07') + 0.1, 0.5], [FX('sand', 2), 0.5 + L('07') + L('08') + 0.1, 0.5]], ljudtext: 'visselpipa-upp-2, wiii-2, sand-2',
    bild: 'Andra åket: *"Upp, upp, upp … och ner!"*', s: { vy: 'rutsch', k: [SANDEN, E1] } },
  { id: '11', d: 0.6 + L('11') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('11', 0.6)], ljud: [[FX('visselpipa-upp'), 0.6 + L('11') - 0.6, 0.45]], ljudtext: 'visselpipa-upp-1',
    bild: 'Elefanten hukar och lyfter kycklingen med armarna **först**', s: { vy: 'halv', g: EX, k: [par('ek-lyft')] } },
  { id: '12', d: 0.3 + L('12') + GLES, plats: 'Elefanten och kycklingen', malin: [M('12', 0.3)], ljud: [[FX('visselpipa-ner'), 0.1, 0.4], [FX('landa-mjuk'), 0.3 + L('12'), 0.35]], ljudtext: 'visselpipa-ner-1, landa-mjuk-1',
    bild: 'Ner till marken, mjukt', s: { k: [par('ek-ner')] } },
  { id: '13', d: 1.0 + L('13') + GISS, plats: 'Kycklingen på huvudet, halvbild', malin: [M('13', 1.0)], ljud: [[FX('hopp-mjuk', 2), 0.1, 0.4]], ljudtext: 'hopp-mjuk-2',
    bild: 'Elefanten lyfter kycklingen upp på huvudet. Den sitter där och vinkar. **Gisspaus 3 s**', s: { k: [par('ek-huvud')] } },
  { id: '14', d: 0.3 + L('14') + GLES, plats: 'Kycklingen på huvudet', malin: [M('14', 0.3)], ljud: [[FX('jippi', 4), 0.3 + L('14') - 0.6, 0.4]], ljudtext: 'jippi-4',
    bild: 'Kycklingen klappar med vingarna', s: { k: [par('ek-huvud-klapp')] } },
  // ---- full och tom ----
  { id: '15', d: 0.8 + L('15') + GISS, plats: 'Sanden, kritan ritar', malin: [M('15', 0.8)], ljud: [[FX('krita-ritar', 2), 0, 0.45], [FX('krita-ritar', 3), 2.6, 0.45]], ljudtext: 'krita-ritar-2, -3',
    bild: 'Kycklingen hoppar ner. Kritan kommer och ritar hinken i sanden. **Gisspaus 3 s**', s: { vy: 'hink', g: HX, k: [vid('hink-kontur', HX + 0.03), ['k-glad', HX - 0.1, HZ - 0.01]], kritan: [HX + 0.07, 0.1, HZ + 0.03] } },
  { id: '16', d: 0.6 + L('16') + GLES, plats: 'Hinken', malin: [M('16', 0.6)], ljud: [[FX('pop', 2), 0.1, 0.4], [FX('glitter'), 0.2, 0.45]], ljudtext: 'pop-2, glitter-1',
    bild: 'Hinken fylls i och poppar upp', s: { k: [vid('hink', HX + 0.03), ['k-glad', HX - 0.1, HZ - 0.01]], kritan: [HX + 0.1, 0.12, HZ + 0.03] } },
  { id: '17', d: 0.5 + L('17') + 0.8, plats: 'Hinken', malin: [M('17', 0.5)], ljud: [[FX('glimt', 2), 0.1, 0.4]], ljudtext: 'glimt-2',
    bild: 'Kritan puttar hinken till kycklingen', s: { kritan: [HX + 0.04, 0.07, HZ + 0.03] } },
  { id: '18', d: 0.3 + L('18') + GLES, plats: 'Kycklingen och hinken', malin: [M('18', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('18') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen tar hinken', s: { k: [vid('k-hink')], kritan: null } },
  { id: '19', d: 1.0 + L('19') + GLES, plats: 'Hinken, närbild', malin: [M('19', 1.0)], ljud: [[FX('hink-dunk'), 0.3, 0.45]], ljudtext: 'hink-dunk-1',
    bild: 'Kycklingen tittar ner i hinken **först**, lutar huvudet. Närbild: tom', s: { vy: 'kyc', g: HX, k: [vid('k-hink-tom')] } },
  { id: '20', d: 1.6 + L('20') + 0.8, plats: 'Kycklingen och hinken', malin: [M('20', 1.2)], ljud: [[FX('sand', 3), 0.2, 0.5], [FX('sand', 3), 1.0, 0.45], [FX('sand', 3), 1.2 + L('20') + 0.2, 0.45]], ljudtext: 'sand-3 × 3',
    bild: 'Kycklingen skyfflar sand, tre gånger', s: { vy: 'hink', k: [vid('k-hink-sand')] } },
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Hinken, närbild', malin: [M('21', 0.6)], ljud: [[FX('glitter', 2), 0.1, 0.45]], ljudtext: 'glitter-2',
    bild: 'Sanden når kanten. Närbild', s: { vy: 'kyc', k: [vid('k-full-sand')] } },
  { id: '22', d: 0.4 + L('22') + GLES + 0.4, plats: 'Sandkakan', malin: [M('22', 0.4)], ljud: [[FX('sand', 4), 0.4 + 0.6, 0.5], [FX('duns'), 0.4 + L('22') - 0.2, 0.25]], ljudtext: 'sand-4, duns-1 lågt',
    bild: 'Ansats, vänder hinken, sandkakan står kvar', s: { vy: 'hink', k: [vid('k-tippa')] } },
  { id: '23', d: 1.4 + L('23') + GLES, plats: 'Elefanten sprutar i hinken', malin: [M('23', 1.4)], ljud: [[FX('slang-spruta'), 0.1, 0.5], [FX('plask'), 0.9, 0.4]], ljudtext: 'slang-spruta-1, plask-1',
    bild: 'Elefanten sprutar vatten ur snabeln i hinken **först**', s: { vy: 'halv', g: -0.08, k: [['e-spruta-hink', -0.03, HZ]] } },
  { id: '24', d: 0.6 + L('24') + GISS, plats: 'Hinken, närbild', malin: [M('24', 0.6)], ljudtext: '–',
    bild: 'Vattnet står vid kanten. Stilla. **Gisspaus 3 s**', s: { vy: 'hinknara', g: -0.13, k: [['hink-vatten', -0.13, HZ]] } },
  { id: '25', d: 0.3 + L('25') + GLES, plats: 'Hinken, närbild', malin: [M('25', 0.3)], ljud: [[FX('glitter', 3), 0.1, 0.45]], ljudtext: 'glitter-3',
    bild: 'Vattnet glittrar', s: {} },
  // ---- våt och torr ----
  { id: '26', d: 2.0 + L('26') + GLES, plats: 'Elefanten och kycklingen', malin: [M('26', 2.0)], ljud: [[FX('slang-spruta', 2), 0.1, 0.5], [FX('droppar'), 0.6, 0.45]], ljudtext: 'slang-spruta-2, droppar-1',
    bild: 'Elefanten sprutar en gång till, lite för högt. Kycklingen blir våt. **Chock och paus 1 s** **före** repliken', s: { vy: 'halv', g: -0.03, k: [['ek-vat', -0.03, HZ]] } },
  { id: '27', d: 0.3 + L('27') + GLES + 0.4, plats: 'Kycklingen, närbild', malin: [M('27', 0.3)], ljud: [[FX('skaka-vatten'), 0.1, 0.5], [FX('fniss'), 0.3 + L('27') + 0.2, 0.45]], ljudtext: 'skaka-vatten-1, fniss-1',
    bild: 'Kycklingen skakar sig, droppar åt sidorna', s: { vy: 'kyc', g: -0.15, k: [['k-skaka', -0.15, HZ]] } },
  { id: '28', d: 0.6 + L('28') + GISS, plats: 'Kritan ritar bredvid', malin: [M('28', 0.6)], ljud: [[FX('krita-ritar', 4), 0, 0.45]], ljudtext: 'krita-ritar-4',
    bild: 'Kritan ritar handduken bredvid. **Gisspaus 3 s**', s: { vy: 'hink', g: -0.1, k: [['k-vat', -0.18, HZ], ['handduk-kontur', -0.04, HZ]], kritan: [0.0, 0.11, HZ + 0.03] } },
  { id: '29', d: 0.6 + L('29') + GLES, plats: 'Handduken', malin: [M('29', 0.6)], ljud: [[FX('pop', 3), 0.1, 0.4], [FX('glitter'), 0.2, 0.45]], ljudtext: 'pop-3, glitter-1',
    bild: 'Handduken fylls i och poppar upp, kritan räcker fram den', s: { k: [['k-vat', -0.18, HZ], ['handduk', -0.04, HZ]], kritan: [0.0, 0.13, HZ + 0.03] } },
  { id: '30', d: 0.3 + L('30') + GLES, plats: 'Kycklingen och handduken', malin: [M('30', 0.3)], ljud: [[FX('fagelunge-pip'), 0.3 + L('30') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen tar handduken', s: { k: [['k-handduk', -0.14, HZ]], kritan: null } },
  { id: '31', d: 0.5 + L('31') + GLES, plats: 'Kycklingen, närbild', malin: [M('31', 0.5)], ljud: [[FX('handduk-gnugg'), 0.3, 0.5]], ljudtext: 'handduk-gnugg-1',
    bild: 'Kycklingen gnuggar sig', s: { vy: 'kyc', g: -0.14, k: [['k-torkar', -0.14, HZ]] } },
  { id: '32', d: 0.6 + L('32') + GLES, plats: 'Kycklingen, närbild', malin: [M('32', 0.6)], ljud: [[FX('tindra'), 0.1, 0.45]], ljudtext: 'tindra-1',
    bild: 'Fjädrarna burriga, sedan släta. Kycklingen skuttar till', s: { k: [['k-torr', -0.14, HZ]] } },
  { id: '33', d: 1.4 + L('33') + GLES, plats: 'Elefanten, halvbild', malin: [M('33', 1.4)], ljud: [[FX('slang-spruta', 3), 0.1, 0.5], [FX('plask', 2), 0.8, 0.45]], ljudtext: 'slang-spruta-3, plask-2',
    bild: 'Elefanten sprutar vatten över sig själv **först**', s: { vy: 'halv', g: EX, k: [['e-vat', EX, EZ], ['k-glad', EX - 0.22, EZ]] } },
  { id: '34', d: 0.6 + L('34') + GISS, plats: 'Elefanten, halvbild', malin: [M('34', 0.6)], ljud: [[FX('droppar'), 0.6 + L('34') + 0.6, 0.4]], ljudtext: 'droppar-1',
    bild: 'Elefanten står still och droppar. **Gisspaus 3 s**', s: { k: [['e-droppar', EX, EZ], ['k-glad', EX - 0.22, EZ]] } },
  { id: '35', d: 0.3 + L('35') + GLES, plats: 'Elefanten', malin: [M('35', 0.3)], ljud: [[FX('plask', 3), 0.3 + 0.7, 0.45]], ljudtext: 'plask-3',
    bild: 'Elefanten skakar öronen, ett plask', s: { k: [['e-skaka', EX, EZ], ['k-glad', EX - 0.22, EZ]] } },
  { id: '36', d: 1.4 + L('36') + GLES, plats: 'Kycklingen torkar elefanten', malin: [M('36', 1.4)], ljud: [[FX('vingflax'), 0.1, 0.45], [FX('handduk-gnugg', 2), 0.9, 0.5], [FX('elefant-trut', 3), 1.4 + L('36') + 0.2, 0.45]], ljudtext: 'vingflax-1, handduk-gnugg-2, elefant-trut-3',
    bild: 'Kycklingen flyger upp med handduken och torkar elefantens huvud och öron **först**', s: { k: [['ek-torkar', EX, EZ]] } },
  // ---- sammanfattningen ----
  { id: '37', d: 0.3 + L('37') + GLES, plats: 'Rutschkanan', malin: [M('37', 0.3)], ljud: [[FX('wiii', 3), 0.1, 0.45]], ljudtext: 'wiii-3',
    bild: 'Kycklingen åker rutschkanan', s: { vy: 'rutsch', k: [TOPP, E1] } },
  { id: '38', d: 0.3 + L('38') + GLES, plats: 'Hinken', malin: [M('38', 0.3)], ljud: [[FX('pop', 4), 0.3, 0.4]], ljudtext: 'pop-4',
    bild: 'Hinken: tom, sedan full', s: { vy: 'hink', g: HX, k: [vid('k-full-sand'), E1] } },
  { id: '39', d: 0.3 + L('39') + GLES, plats: 'Handduken', malin: [M('39', 0.3)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1',
    bild: 'Handduken, droppar, sedan torrt', s: { k: [vid('k-torkar'), E1] } },
  // ---- hej då ----
  { id: '40', d: 0.6 + L('40') + GLES, plats: 'Helbild', malin: [M('40', 0.6)], ljudtext: '–', bild: 'Allt i solen', s: { vy: 'hel', k: [par('ek-glad'), vid('hink', HX + 0.05), ['handduk', HX + 0.14, HZ]] } },
  { id: '41', d: 1.6 + L('41') + 1.9, plats: 'Elefanten och kycklingen, halvbild', malin: [M('41', 1.6)], ljud: [[FX('elefant-trut'), 0.1, 0.45], [FX('elefant-trut'), 1.6 + L('41') + 0.4, 0.4]], ljudtext: 'elefant-trut-1 × 2',
    bild: '✱ Elefanten gäspar och sätter sig i sanden **först**. *Pausen:* trut och nick', s: { vy: 'halv', g: EX, k: [par('ek-gaspar')] } },
  { id: '42', d: 0.3 + L('42') + GLES, plats: 'Elefanten och kycklingen', malin: [M('42', 0.3)], ljud: [[FX('fagelunge-pip', 2), 0.3, 0.45]], ljudtext: 'fagelunge-pip-2',
    bild: 'Kycklingen kryper upp i elefantens knä', s: { k: [par('ek-vila')] } },
  { id: '43', d: 0.5 + L('43') + 0.8, plats: 'Kameran glider ut', malin: [M('43', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', k: [par('ek-vila'), vid('hink', HX + 0.05), ['handduk', HX + 0.14, HZ]] } },
  { id: '44', d: 0.3 + L('44') + 1.2, plats: 'Rutschkanan, hinken, handduken', malin: [M('44', 0.3)], ljud: [[FX('glimt'), 0.6, 0.4], [FX('glimt', 2), 1.9, 0.4], [FX('glimt'), 3.2, 0.4]], ljudtext: 'glimt-1, glimt-2, glimt-1',
    bild: 'Rutschkanan, hinken, handduken, en i taget, var och en studsar och glimtar', s: { vy: 'saker' } },
  { id: '45', d: 0.3 + L('45') + GLES, plats: 'Kycklingen', malin: [M('45', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('45') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen vinkar', s: { vy: 'halv', g: EX, k: [par('ek-hej')] } },
  { id: '46', d: 0.6 + L('46') + 2.4, plats: 'Elefanten', malin: [M('46', 0.6)], ljud: [[FX('elefant-trut', 2), 0.6 + L('46') + 0.2, 0.45]], ljudtext: 'elefant-trut-2',
    bild: 'Elefanten vinkar', s: {} },
  { id: '47', d: 7.75, plats: 'Boken stängs', ljud: [[FX('prassel-tyg'), 0.8, 0.5], [FX('landa-mjuk'), 1.3, 0.35]],
    ljudtext: 'prassel-tyg-1, landa-mjuk-1, musik E', bild: 'Korten ner, pärmen stängs, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
