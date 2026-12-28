// 068 Musen och moroten: storyboardens rader (förlaga 065 rader.mjs). bygg.mjs räknar starttiderna, ritar stillbilderna och animatiken.
// d = bildens längd. malin = [[replikens nr, s in]]. ljud = [[fil under assets/ljud/effekter/, s in, volym]]. s = läget i boken (scen.js), ärvs från raden före.
// Längderna uppmätta (Malin v4, 2026-11-30). Malin börjar när rörelsen har landat (lead); tail = svar, reaktion och paus. Rösten ändras aldrig i fart.
import { ROST_EN } from './rost-en.mjs';
import { ROST_DE } from './rost-de.mjs';
import { ROST_PL } from './rost-pl.mjs';
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur ../en/rost.txt, längderna i rost-en.mjs (verktyg/rost-en.py), 2026-12-04
// DE: hälsningar: bara mus-hej-1 och mus-hejda-3 finns på tyska (DE_FIL), så 09 och 45 får ordlösa glada pip som 065, 35 Hallo! (mus-hej-1)
// DE: tyska (?de, DE=1), Mamas repliker ur ../de/rost.txt, längderna i rost-de.mjs (verktyg/rost-en.py … de), 2026-12-15. EN är sann även för tyska: samma pauser
export const DE = typeof location !== 'undefined' ? new URLSearchParams(location.search).has('de') : process.env.DE === '1';
// PL: polska (?pl, PL=1), Julias repliker ur ../pl/rost.txt, längderna i rost-pl.mjs (verktyg/rost-en.py … pl), 2026-12-24. EN är sann även för polska.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || (typeof location !== 'undefined' ? new URLSearchParams(location.search).has('en') : process.env.EN === '1');
export const UPPSKATTAD = false;
const ROST_SV = [
  ['01-titta-en-bok', 1.54, 'Titta! En bok.'], ['02-var-i-boken', 1.84, 'Det är vår i boken.'], ['03-odlingsladan-ar-tom', 3.01, 'Odlingslådan är tom. Vad ska växa här?'],
  ['04-vad-blir-det', 1.75, 'Hm … vad blir det nu?'], ['05-en-morot', 2.99, 'En morot! En påse med morotsfrön.'], ['06-hej-musen', 1.55, 'Hej, musen! Hej, hej!'],
  ['07-ska-du-odla', 1.47, 'Ska du odla morötter?'], ['08-varsagod-frona', 2.01, 'Varsågod, musen. Här är fröna.'], ['09-tack-kritan', 1.07, 'Tack, kritan!'],
  ['10-ett-fro-1', 1.42, 'Ett frö … plopp!'], ['11-ett-fro-2', 1.42, 'Ett frö … plopp!'], ['12-ett-fro-3', 1.48, 'Ett frö … plopp!'],
  ['13-klapp-klapp', 2.44, 'Klapp, klapp. Nu ligger fröna i jorden.'], ['14-frona-ar-torstiga', 2.58, 'Inget växer än. Fröna är törstiga.'], ['15-kritan-ritar-igen', 2.08, 'Titta. Kritan ritar igen.'],
  ['16-ett-moln', 1.04, 'Ett moln!'], ['17-regn-pa-frona', 1.58, 'Regnet vattnar fröna.'], ['18-blot-nos', 2.03, 'Nu blev nosen blöt!'],
  ['19-titta-under-jorden', 1.48, 'Ska vi titta under jorden?'], ['20-frona-sover', 1.55, 'Där ligger fröna och sover.'], ['21-en-liten-rot', 2.82, 'Ett frö vaknar. En liten rot växer.'],
  ['22-god-natt', 2.22, 'Solen går ner. God natt, musen.'], ['23-god-morgon', 2.28, 'Solen går upp. God morgon, musen!'], ['24-gron-blast', 2.88, 'Titta, det växer! Grön blast.'],
  ['25-vilken-ar-storst', 1.11, 'Vilken är störst?'], ['26-liten-mellan-stor', 3.27, 'Ja, den! Liten, mellan, stor.'], ['27-dra-upp-en-morot', 1.47, 'Ska du dra upp en morot?'],
  ['28-dra-upp-1', 1.70, 'Dra, dra … upp!'], ['29-en-liten-morot', 2.39, 'En liten, liten morot.'], ['30-dra-upp-2', 1.67, 'Dra, dra … upp!'],
  ['31-en-storre-morot', 1.51, 'En större morot!'], ['32-dra-dra', 1.79, 'Dra, dra …'], ['33-sitter-fast', 2.53, 'Hoppsan! Moroten sitter fast.'],
  ['34-vem-graver', 1.19, 'Vem är det som gräver?'], ['35-en-mullvad', 2.27, 'En mullvad! Hej, mullvaden!'], ['36-drar-och-knuffar', 2.38, 'Musen drar. Mullvaden knuffar.'],
  ['37-dra-upp-3', 1.45, 'Dra, dra … upp!'], ['38-en-stor-morot', 2.93, 'Oj! En stor, stor morot!'], ['39-en-bit-till-dig', 2.41, 'Tack, mullvaden! En bit till dig.'],
  ['40-knapra', 2.13, 'Knapra, knapra … mums!'], ['41-dags-att-saga-hej-da', 1.39, 'Det är dags att säga hej då.'], ['42-hej-da-molnet', 2.25, 'Hej då, molnet! Hej då, solen!'],
  ['43-hej-da-mullvaden', 2.63, 'Hej då, moroten! Hej då, mullvaden!'], ['44-hej-da-kritan', 2.17, 'Hej då, kritan. Tack för hjälpen.'], ['45-hej-da-musen', 1.01, 'Hej då, musen!'],
  ['46-vi-ses-snart', 1.65, 'Hej då! Vi ses snart!'],
  ['47-en-spade', 2.68, 'Titta, en spade! Ska du gräva?'], ['48-grav-1', 2.18, 'Gräv, gräv … ett hål!'], ['49-grav-2', 2.09, 'Gräv, gräv … två hål!'], ['50-grav-3', 2.15, 'Gräv, gräv … tre hål!'], ['51-knack', 2.19, 'Knäck! Två bitar.'],
  ['52-en-odlingslada', 3.95, 'Det här är en odlingslåda. I jorden kan man odla.'], ['53-vad-kul-det-var', 1.22, 'Vad kul det var!'],   // tillagda 2026-11-30, spelas i radernas ordning
];
const ROST_X = PL ? ROST_PL : DE ? ROST_DE : ROST_EN;
export const ROST = EN ? ROST_SV.map((r, i) => ROST_X[i + 1] ?? (PL ? [r[0], 0, ''] : r)) : ROST_SV;
export const L = n => ROST[n - 1][1];
// Orden inne i replikerna (s in i röstfilen), som scenen och ljuden väntar på. sv = Malins (2026-11-30), en = Shannys (whisper, 2026-12-04)
export const ORD = PL ? ORD_PL() : DE ? ORD_DE() : EN ? ORD_EN() : { odling: 0.9, morot: 0.4, hal: [1.43, 1.27, 1.2], klapp: [0.1, 0.6], vaknar: 1.2, rot: 1.9, storlek: [1.1, 1.8, 2.6],
  knuff: 1.1, tugga: [0.15, 0.8], mums: 1.45, sol: 1.2, mull: 0.9 };
function ORD_DE() { return { odling: 0.2, morot: 0.42, hal: [1.36, 1.28, 1.3], klapp: [0.06, 0.4], vaknar: 0.6, rot: 2.0, storlek: [1.31, 2.17, 2.94],
  knuff: 1.82, tugga: [0.05, 0.68], mums: 1.38, sol: 1.54, mull: 1.76 }; }   // Mamas filer, whisper -ml 1 + silencedetect −32 dB, 2026-12-15
function ORD_PL() { return { odling: 0.35, morot: 0.1, hal: [1.50, 1.45, 1.75], klapp: [0.06, 0.30], vaknar: 0.7, rot: 2.15, storlek: [1.26, 1.91, 2.78],
  knuff: 1.71, tugga: [0.10, 0.43], mums: 1.08, sol: 1.50, mull: 1.59 }; }   // Julias filer, silencedetect −35 dB + whisper -ml 1, 2026-12-24, knuff och mull 2026-12-28
function ORD_EN() { return { odling: 0.95, morot: 0.3, hal: [1.6, 1.55, 1.45], klapp: [0.05, 0.44], vaknar: 0.95, rot: 2.5, storlek: [1.95, 3.1, 4.05],
  knuff: 1.85, tugga: [0.15, 0.65], mums: 1.4, sol: 1.3, mull: 1.53 }; }   // whisper -ml 1 + silencedetect −32 dB, 2026-12-04
const f = (n, o, v) => [n.replace(/-\d+(-stark)?$/, '') + '/' + n, o, v];
// en rad: lead (s före Malin), tail (s efter), ljuden som (a, e) => […]: a = när repliken börjar, e = när den slutar
const rad = (id, n, lead, tail, plats, bild, s = {}, ljud = () => [], ljudtext = '–') => {
  const e = lead + (n ? L(n) : 0); return { id, d: +(e + tail).toFixed(2), plats, malin: n ? [[n, lead]] : [], ljud: ljud(lead, e), bild, ljudtext, s };
};
const START = { vy: 'bord', parm: 0, kort: 0, pase: 'nej', moln: 'nej', mus: null, x: -0.3, hal: ['', '', ''], fron: '', lucka: 0, blast: 0, mull: '', regn: 0, natt: 0, kritan: '', las: null, hand: null, skimmer: 0 };

export const RADER = [
  rad('01', 1, 0.4, 0.5, 'Skrivbordet, helbild', 'Den stängda gröna boken med moroten på pärmen, kameran driver mot den', START, () => [f('glimt-1', 0.2, 0.5)], 'glimt, bokens musik'),
  rad('02', 2, 1.0, 0.5, 'Uppslaget, kameran glider in', 'Pärmen upp, korten och odlingslådan reser sig, kameran glider in', { vy: 'bred', parm: 1, kort: 1 }, () => [f('prassel-tyg-1', 0), f('pop-1', 0.8, 0.5)], 'prassel-tyg, pop'),
  rad('02b', 52, 0.9, 0.8, 'Odlingslådan, halvbild', 'Kameran stannar på odlingslådan. Glimt på kanten på "odlingslåda"', { vy: 'land' }, a => [f('glimt-1', a + ORD.odling, 0.4)], 'glimt'),
  rad('03', 3, 0.9, 2.0, 'Jorden, närmare', 'Kameran glider in mot den tomma, bruna jorden. Paus', { vy: 'jord' }, () => [f('fagelkvitter-1-stark', 0, 0.12)], 'fågelkvitter lågt'),
  rad('04', 4, 4.4, 3.0, 'Odlingslådans vänstra ände, nära', 'Kritan ritar påsen i fyra drag. Gissning 1, 3 s, kritan svajar', { vy: 'pase', pase: 'kontur', kritan: 'pase' }, () => [f('krita-ritar-1', 0.3), f('krita-ritar-2', 2.2)], 'krita-ritar'),
  rad('05', 5, 0.8, 1.2, 'Påsen, nära', 'Påsen fylls i inifrån, kortet står upp. Moroten på etiketten glimtar på "morot"', { pase: 'sta', kritan: '' }, a => [f('glitter-1', 0), f('pop-2', 0.5, 0.5), f('glimt-1', a + ORD.morot, 0.5)], 'glitter, pop, glimt'),
  rad('06', 6, 2.6, 1.4, 'Odlingslådan, halvbild', 'Två öron sticker upp bakom lådan, paus, huvudet, sats och skutt upp. Musen vinkar', { vy: 'land', mus: 'pekar' }, (a, e) => [f('pop-1', 0.4, 0.5), f('hopp-mjuk-1', 1.6), f('landa-mjuk-1', 2.0, 0.6), f('mus-hej-1', e + 0.2)], 'pop, hopp, mus-hej'),
  rad('07', 7, 0.5, 2.2, 'Musen, halvnära', 'Musen tittar på påsen. Svar: nick och två små skutt', { vy: 'mus', mus: 'glad' }, (a, e) => [f('mus-fortjust-3', e + 0.2), f('hopp-mjuk-2', e + 0.9, 0.5)], 'mus-fortjust'),
  rad('08', 8, 2.0, 1.3, 'Påsen och musen, halvnära', 'Musen skuttar till påsen, sträcker fram armen, påsen i handen', { vy: 'mus', mus: 'haller', x: -0.3, pase: 'hand' }, () => [f('tass-1', 0.5), f('tass-2', 0.9), f('tass-3', 1.3)], 'tass'),
  rad('09', 9, 0.4, 1.4, 'Musen, närbild', 'Nick mot kritan, glatt pip', { vy: 'nara', mus: 'nick' }, (a, e) => [f(DE ? 'mus-fortjust-4' : 'mus-hej-3', e + 0.15)], 'mus-hej'),
  rad('g0', 47, 1.6, 2.2, 'Odlingslådan, halvbild', 'Musen ställer ner påsen. Spaden står i jorden. Svar: nick', { vy: 'land', mus: 'nick', pase: 'sta' }, (a, e) => [f('landa-mjuk-1', 0.6, 0.4), f('glimt-1', a + 0.4, 0.5), f('mus-pratar-1', e + 0.2)], 'glimt, mus-pratar'),
  rad('g1', 48, 2.4, 1.3, 'Hål 1, halvnära', 'Musen skuttar till spaden, tar den och gräver två tag. Hålet på "hål"', { vy: 'hal1', mus: 'nar', x: -0.1, hal: ['o', '', ''] }, (a, e) => [f('tass-1', 0.3), f('tass-2', 0.6), f('tass-3', 0.9), f('pop-2', a + ORD.hal[0], 0.5), f('sand-1', a, 0.8), f('sand-2', a + 0.6, 0.8)], 'spaden i jorden'),
  rad('g2', 49, 1.5, 1.3, 'Hål 2, halvnära', 'Samma igen', { vy: 'hal2', x: 0.16, hal: ['o', 'o', ''] }, (a, e) => [f('hopp-mjuk-1', 0.2, 0.5), f('pop-2', a + ORD.hal[1], 0.5), f('sand-2', a, 0.8), f('sand-1', a + 0.6, 0.8)], 'spaden i jorden'),
  rad('g3', 50, 1.5, 2.4, 'Hål 3, halvnära', 'Samma igen. Musen sticker ner spaden i jorden till höger', { vy: 'hal3', x: 0.43, hal: ['o', 'o', 'o'] }, (a, e) => [f('hopp-mjuk-3', 0.2, 0.5), f('pop-2', a + ORD.hal[2], 0.5), f('sand-1', a, 0.8), f('sand-2', a + 0.6, 0.8), f('mus-fortjust-1', e + 0.1), f('sand-2', e + 1.2, 0.7)], 'spaden i jorden, mus-fortjust'),
  rad('g4', 0, 0, 3.4, 'Odlingslådan, halvbild', 'Musen skuttar tillbaka till påsen och tar den', { vy: 'land', mus: 'haller', x: -0.38, pase: 'hand' }, () => [f('tass-1', 0.3), f('tass-2', 0.7), f('tass-3', 1.1), f('fro-prassel-1', 1.8, 0.5), f('pop-1', 1.7, 0.3), f('pop-1', 2.0, 0.3), f('pop-1', 2.3, 0.3)], 'tass, fröpåsen prasslar, pop ×3'),
  rad('10', 10, 1.9, 1.6, 'Hål 1, halvnära', 'Musen skuttar till hål 1 med påsen, kameran följer med. Musen tippar påsen, fröet landar på "plopp"', { vy: 'hal1', mus: 'haller', x: 0.22 }, (a, e) => [f('hopp-mjuk-1', 0.2, 0.5), f('hopp-mjuk-2', 0.6, 0.5), f('hopp-mjuk-1', 0.95, 0.5), f('fro-prassel-1', a - 0.1, 0.6), f('plopp-1', e - 0.35)], 'fro-prassel, plopp'),
  rad('11', 11, 1.5, 1.4, 'Hål 2, halvnära', 'Musen skuttar till hål 2. Samma igen', { vy: 'hal2', x: 0.49 }, (a, e) => [f('hopp-mjuk-3', 0.25, 0.5), f('plopp-1', e - 0.35)], 'plopp'),
  rad('12', 12, 3.0, 1.9, 'Hål 3, halvnära', 'Inget kommer ur påsen. Musen tittar i den, skakar. Fröet ploppar ut på "plopp"', { vy: 'hal3', mus: 'ner', x: 0.7 }, (a, e) => [f('hopp-mjuk-2', 0.25, 0.5), f('fro-prassel-1', 1.4, 0.7), f('plopp-1', e - 0.35), f('mus-fniss-kort-1', e + 0.3)], 'fro-prassel, plopp, kort fniss'),
  rad('13', 13, 0.6, 1.3, 'Odlingslådan, halvbild', 'Påsen ställs ner. Två klappar på orden, hålen täcks', { vy: 'land', mus: 'ner', x: 0.33, pase: 'sta2', hal: ['', '', ''] }, a => [f('tass-klapp-1', a + ORD.klapp[0], 0.5), f('tass-klapp-2', a + ORD.klapp[1], 0.5), f('sand-1', a + 0.2, 0.8)], 'klapp, sand'),
  rad('14', 14, 2.0, 1.6, 'Musen, halvnära', 'Musen hukar, tittar ner, väntar, skakar på huvudet. Reaktion: öronen sjunker', { vy: 'mus', mus: 'ledsen' }, (a, e) => [f('mus-nyfiken-3', e + 0.2)], 'mus-nyfiken'),
  rad('15', 15, 0.6, 5.2, 'Himlen', 'Kritan kommer och ritar på himlen. Gissning 2, 3 s. (Påsen ställs undan till vänster medan bara himlen syns)', { vy: 'moln', pase: 'sta', moln: 'kontur', kritan: 'moln', mus: 'upp', x: -0.1 }, a => [f('krita-ritar-3', 0.4), f('krita-ritar-4', 2.2)], 'krita-ritar'),
  rad('16', 16, 0.8, 1.4, 'Himlen och musen', 'Molnet fylls i. Musen pekar upp med en arm', { vy: 'molnmus', moln: 'fylld', kritan: '', mus: 'pekar', x: -0.1 }, (a, e) => [f('glitter-1', 0), f('mus-pip-4', e + 0.1)], 'glitter, mus-pip'),
  rad('17', 17, EN ? 1.8 : 2.6, EN ? 2.4 : 2.64, 'Odlingslådan och molnet, helbild', 'Molnet glider fram, regnet faller på ovansidan, fläckarna växer', { regn: 1, mus: 'upp', x: -0.1 }, () => [f('regn-droppar-1-stark', 1.0, 0.35)], 'regn-droppar lågt'),
  rad('18', 18, 2.2, 2.0, 'Musen, närbild', 'En stor droppe faller, musen följer den med blicken, den landar på nosen. Paus 1 s, Malin, fniss', { vy: 'nara', regn: 2, mus: 'fniss' }, (a, e) => [f('droppar-1', 1.0), f('mus-fniss-kort-2', e + 0.2)], 'droppe, kort fniss'),
  rad('19', 19, 0.8, 2.0, 'Odlingslådan, halvbild', 'Regnet slutar. Musen lutar sig fram över kanten och tittar ner. Svar: nick', { vy: 'under', regn: 0, moln: 'vid', mus: 'lyssnar', x: 0.16 }, (a, e) => [f('mus-nyfiken-1', e + 0.2)], 'mus-nyfiken'),
  rad('20', 20, 2.0, 1.8, 'Under jorden (samma vy)', 'Luckan gungar till och faller ner. Tre frön ligger och sover. Reaktion: musen tittar', { lucka: 1, fron: 'sov', mus: 'ner' }, () => [f('prassel-tyg-1', 0.3, 0.6)], 'prassel-tyg mjukt'),
  rad('21', 21, 2.2, 4.0, 'Fröna, närbild', 'En vattendroppe når mittfröet, det rör på sig och vaknar långsamt. Roten växer ner på "rot" och får fyra små sidorötter', { vy: 'fron', fron: 'vaken' }, a => [f('droppar-1', 0.5, 0.5), f('glimt-1', a + ORD.vaknar, 0.5), f('tindra-1', a + ORD.rot + 0.2, 0.4)], 'droppe, glimt, tindra'),
  rad('22', 22, 2.8, 2.6, 'Odlingslådan, helbild, kväll', 'Luckan stängs. Solen glider ner, himlen blir kvällsblå. Musen gäspar, hukar, det lilla hoppet till sovbilden', { vy: 'gryning', lucka: 0, natt: 1, mus: 'somnig', x: -0.3, moln: 'vid' }, (a, e) => [f('prassel-tyg-1', 0.2, 0.4), f('syrsor-1', 1.5, 0.15), f('gaspning-2', e + 0.1, 0.7)], 'syrsor svagt, gäspning'),
  rad('22b', 0, 0, 3.2, 'Musen, halvnära, natt', 'Musen sover och andas, tre z. Ingen replik', { vy: 'mus', natt: 2, mus: 'sover' }, () => [f('snark-pip-2', 0.3, 0.3)], 'snark-pip mycket svagt'),
  rad('23', 23, 3.6, 5.2, 'Himlen och musen, morgon', 'Solen stiger långsamt bakom kullen, ljuset blir varmt. Kameran till musen: den rör på sig, sätter sig upp, kisar, blinkar, gäspar och sträcker på sig', { vy: 'gryning', natt: 0, mus: 'hurra' }, (a, e) => [f('fagelkvitter-1-stark', 1, 0.15), f('gaspning-2', e + 3.1, 0.6), f('mus-fortjust-3', e + 4.5)], 'fågelkvitter, gäspning, mus-fortjust'),
  rad('24', 24, 1.8, 1.8, 'Hålen, halvbild', 'Tre gröna spetsar upp ur hålen, växer till tre storlekar på "blast"', { vy: 'tre', fron: '', blast: 1, mus: 'upp', x: -0.14, hal: ['o', 'o', 'o'] }, (a, e) => [f('pop-1', 0.4, 0.4), f('pop-1', 0.8, 0.4), f('pop-1', 1.2, 0.4), f('mus-fortjust-4', e + 0.2)], 'pop ×3, mus-fortjust'),
  rad('25', 25, 0.4, 4.0, 'Alla tre, halvbild', 'Barnet tittar, 4 s. Den stora skimrar svagt efter 2,5 s', { mus: 'glad' }, (a, e) => [f('glimt-2', e + 2.5, 0.3)], 'tyst, glimt svagt'),
  rad('26', 26, 0.4, 1.2, 'Alla tre, halvbild', 'Den stora skimrar. En studs var på liten, mellan, stor', { skimmer: 1 }, a => [f('glimt-1', a, 0.5), ...ORD.storlek.map((o, i) => f('pop-1', a + o, 0.3 + 0.05 * i))], 'glimt, pop ×3'),
  rad('27', 27, 0.6, 2.0, 'Musen vid hål 1, halvnära', 'Musen tittar på den lilla. Svar: nick', { vy: 'hal1', mus: 'nick', x: 0.14, skimmer: 0 }, (a, e) => [f('mus-pratar-3', e + 0.2)], 'mus-pratar'),
  rad('28', 28, 1.2, 1.4, 'Hål 1, halvnära', 'Musen griper den lilla blasten, gungar två gånger, upp på "upp"', { mus: 'nar', x: -0.06, hand: 0 }, (a, e) => [f('plupp-2', e - 0.4, 0.8)], 'plupp'),
  rad('29', 29, 0.8, 1.8, 'Den lilla moroten, närbild', 'Närbild på den lilla moroten, musen ser på den och fnissar', { vy: 'nara', mus: 'nar' }, (a, e) => [f('mus-fniss-kort-3', e + 0.2)], 'kort fniss'),
  rad('30', 30, 2.0, 1.2, 'Hål 2, halvnära', 'Den lilla läggs undan. Samma grepp, den mellersta upp på "upp"', { vy: 'hal2', mus: 'nar', x: 0.2, las: 1, hand: 1 }, (a, e) => [f('tass-1', 0.9), f('tass-2', 1.3), f('plupp-2', e - 0.4, 0.9)], 'tass, plupp'),
  rad('31', 31, 0.5, 1.7, 'Musen, halvnära', 'Musen håller upp den, stolt', { vy: 'mus' }, (a, e) => [f('mus-fortjust-1', e + 0.2)], 'mus-fortjust'),
  rad('32', 32, 2.2, 1.4, 'Hål 3, halvnära', 'Den sista: tre drag, musen lutar sig mer och mer, inget händer', { vy: 'hal3', mus: 'nar', x: 0.46, las: 2, hand: null }, () => [f('tass-3', 0.9), f('tass-4', 1.3)], '–'),
  rad('33', 33, 2.0, 2.0, 'Hål 3, halvnära', 'Tassarna glider, musen dimper ner på rumpan. Paus 1 s, sedan Malin', { mus: 'sitter-oj', x: 0.3 }, (a, e) => [f('duns-4', 0.5, 0.5), f('ohoh-2', 1.05)], 'duns mjukt, mus oj'),
  rad('34', 34, 2.2, 3.4, 'Hål 3 och luckan', 'Jordklumparna rör sig, en liten jordpuff, luckan skakar till. Musen tittar dit. Gissning 3, 3 s', { vy: 'mull', mus: 'ner', x: 0.34 }, (a, e) => [f('grav-1', 0.3, 1.0), f('mus-nyfiken-2', e + 0.2)], 'grav, mus-nyfiken'),
  rad('35', 35, 3.2, 2.2, 'Under jorden vid hål 3, sedan nära', 'Luckan faller. Mullvaden står på en liten hög under moroten och vickar på nosen. Kameran åker nära. Musen ser den', { vy: 'mullnara', lucka: 1, mull: 'under', mus: 'upp' }, (a, e) => [f('prassel-tyg-1', 0.2, 0.6), f('nos-2', 1.3, 0.8), f(DE ? 'mus-hej-1' : 'mus-hej-2', e + 0.2)], 'prassel-tyg, mullvaden nosar, mus-hej'),
  rad('36', 36, 1.2, 1.6, 'Musen ovanför, mullvaden under', 'På "drar" gungar musen, på "knuffar" sträcker mullvaden upp tassarna mot spetsen', { vy: 'mull', mull: 'knuff', mus: 'nar', x: 0.46 }, () => [], '–'),
  rad('37', 37, 2.6, 1.4, 'Musen ovanför, mullvaden under', 'Ansats, moroten stiger två steg och kommer på "upp"', { mull: 'upp' }, (a, e) => [f('plupp-2', e - 0.4, 1.0)], 'plupp större'),
  rad('38', 38, 1.8, 2.0, 'Musen, halvnära', 'Musen sitter med den stora i famnen. Paus 1,2 s före repliken', { vy: 'mus', mus: 'sitter', x: 0.3, mull: '', lucka: 1, hand: 2, hogt: 1 }, (a, e) => [f('landa-mjuk-2', 0.3, 0.6), f('mus-fortjust-2', e + 0.2)], 'landa-mjuk, mus-fortjust'),
  rad('38b', 51, 1.0, 1.2, 'Musen, halvnära', 'Moroten knäcks i två bitar på "knäck"', { mus: 'sitter' }, (a, e) => [f('knack-1', a, 0.7), f('mus-fortjust-1', e + 0.1)], 'knäck, mus-fortjust'),
  rad('39', 39, 1.2, 0.9, 'Musen och mullvaden', 'Mullvaden kliver upp på sin hög. Musen räcker fram spetsbiten på "till dig", mullvaden tar den med båda tassarna och nosar', { vy: 'delar', mus: 'nick', x: 0.42, mull: 'topp', las: 3, hand: null }, (a, e) => [f('nos-1', 0.9, 0.7), f('tass-1', e - 0.3, 0.5)], 'mullvaden nosar'),
  rad('39b', 0, 0, 2.4, 'Mullvaden, närbild', 'Mullvaden nosar på sin bit och vänder nosen mot musen', { vy: 'bit' }, () => [f('nos-2', 0.4, 0.7), f('mus-pratar-1', 1.3)], 'mullvaden nosar, mus-pratar'),
  rad('40', 40, 1.2, 2.4, 'Musen och mullvaden, halvnära', 'Båda knaprar på var sin bit, en tugga per "knapra", blundar på "mums"', { vy: 'delar', mus: 'mums', mull: 'topp', las: 4, hand: 2, x: 0.4 }, (a, e) => [f('knaper-morot-1', a + ORD.tugga[0] - 0.05), f('knaper-morot-2', a + ORD.tugga[1] - 0.05), f('mums-7', e + 0.1)], 'knaper ×2, mums'),
  rad('40b', 53, 1.2, 1.2, 'Musen och mullvaden, halvnära', 'Musen sänker moroten i famnen och ser på mullvaden. Båda glada', { vy: 'delar', mus: 'mums' }, (a, e) => [f('mus-fortjust-1', e + 0.1)], 'mus-fortjust'),
  rad('41', 41, 0.8, 1.6, 'Musen, halvnära', 'Musen tittar på oss', { vy: 'mus', mus: 'glad', las: 4, hand: null }, (a, e) => [f('mus-suck-1', e + 0.1)], 'mus-suck'),
  rad('42', 42, 0.8, 1.2, 'Himlen', 'Molnet guppar, kameran glider, solen blinkar', { vy: 'himmel', moln: 'vid' }, a => [f('glimt-1', a + 1.5, 0.5)], 'glimt'),
  rad('43', 43, 0.6, 1.6, 'Odlingslådan, halvbild', 'Den mellersta moroten studsar. Mullvaden vinkar med en tass, sjunker ner, luckan stängs', { vy: 'hejda', mus: 'glad', mull: 'vinkar' }, (a, e) => [f('pop-1', a + 0.4, 0.4), f('fnys-sot-2', e, 0.6), f('prassel-tyg-1', e + 0.5, 0.5)], 'mullvadens fnys, prassel-tyg'),
  rad('44', 44, 1.0, 1.0, 'Musen och kritan, halvnära', 'Kritan glider in och svajar, musen nickar', { vy: 'mus', mus: 'nick', mull: '', lucka: 0, kritan: 'hej' }, () => [], '–'),
  rad('45', 45, 0.5, 1.6, 'Musen, halvnära', 'Musen vinkar (armen bakom kroppen)', { mus: 'pekar', kritan: '' }, (a, e) => [f(DE || PL ? 'mus-fortjust-1' : 'mus-hejda-1', e + 0.1)], 'mus-hejda'),
  rad('46', 46, 0.5, 1.8, 'Musen, närmare', 'Musen vinkar klart', { vy: 'nara', mus: 'hurra' }, (a, e) => [f('mus-hejda-3', e + 0.1)], 'mus-hejda'),
  rad('47', 0, 0, 3.05, 'Boken, helbild', 'Kameran ut, musen först, lådan fälls ihop, pärmen slås igen', { vy: 'bord', parm: 0, kort: 0, mus: null }, () => [f('prassel-tyg-1', 0.8), f('landa-mjuk-1', 1.3, 0.8)], 'prassel-tyg, landa-mjuk'),
];
// PL: rad 44 ("Hej då, kritan. Tack för hjälpen.") är struken, som i den svenska filmen (satt-ihop.sh klipper bort den, Sanna 2026-12-13): raden är 0 s
if (PL) Object.assign(RADER.find(r => r.id === '44'), { d: 0, malin: [], ljud: [] });
// EN (Sanna 4/12): uppslag.js rader() lägger 0,6 s paus efter varje replik, för att Shanny var snabbare än Malin. I 068 är hon långsammare
// (+22,7 s på 53 repliker, 2026-12-04), så pausen läggs bara där hennes replik är kortare än Malins; raderna blir ändå längre av repliken själv.
// Öppningen (01–03) får ingen extra paus: första teckningen (rad 04) ligger redan efter intromusiken (9,05 s) på svenska, 17,3 s.
if (EN) for (const r of RADER) { const n = r.malin[0]?.[0]; r.enPaus = n && !['01', '02', '02b', '03'].includes(r.id) && ROST_X[n][1] < ROST_SV[n - 1][1] ? 0.6 : 0; }
// fågelkvittret (25 s) som matta: lågt, tyst under regnet och natten
for (const id of ['07', '10', '13', '26', '29', '34', '38', '43']) RADER.find(r => r.id === id).ljud.push(f('fagelkvitter-1-stark', 0, 0.1));
let arv = {}; for (const r of RADER) arv = r.s = { ...arv, ...r.s };
