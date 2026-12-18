// 097 Motsatser i boken 2: storyboardens rader, en stillbild per rad i manus v2 (01–39, 22b åket), ett uppslag (091:s lekplats, som 096),
// inga sidvändningar (grind 5). Byggd ur 096:s rader.mjs: GLES, gisspauserna, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x för vyerna halv/hog/kyc/glassnara,
// s.sol = 0 (ingen sol), 'k' (kritans kontur) eller 1 (solen, varmare ljus).
export const TITEL = 'Motsatser i boken 2';
export const ROSTMAPP = 'motsatser-i-boken-2';
export const UPPSKATTAD = false;
export const MATTA = ['platsljud/lekplatsljud-1', 0.25];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, manus v2, tagning 3, 2026-12-17 kväll; manus v3:s 12, 18–18d, 24b, 30, 36 ur tagning 4, samma kväll)
export const ROST = [
  ['01-en-bok', 1.08, 'En bok!'],
  ['02-lekplatsen-igen', 2.16, 'Titta, lekplatsen igen!'],
  ['03-har-kommer-elefanten', 2.56, 'Här kommer elefanten! Hej, elefanten!'],
  ['04-har-kommer-kycklingen', 2.63, 'Och här kommer kycklingen! Hej, kycklingen!'],
  ['05-ska-vi-leka', 1.04, 'Ska vi leka?'],
  ['06-ja-det-gor-vi', 1.42, 'Ja, det gör vi!'],
  ['07-var-ar-solen', 2.91, 'Oj, himlen är tom. Var är solen?'],
  ['08-solen', 2.29, 'Solen! Nu blir det varmt.'],
  ['09-flaktar', 3.07, 'Elefanten fläktar med öronen. Fläkt, fläkt!'],
  ['10-ar-du-varm', 2.15, 'Vad sa du, kycklingen? Är du varm?'],
  ['11-ritar-till-kycklingen', 2.92, 'Kritan ritar något till kycklingen. Vad blir det?'],
  ['12-en-liten-glass', 2.92, 'En liten glass! Varsågod, kycklingen.'],   // tagning 4
  ['13-tack-kritan', 1.09, 'Tack, kritan!'],
  ['14-glassen-ar-kall', 1.98, 'Oj! Glassen är kall!'],
  ['15-brr', 0.78, 'Brr!'],
  ['16-varm-eller-kall', 1.94, 'Är glassen varm eller kall?'],
  ['17-kall', 0.63, 'Kall!'],
  ['18-vill-du-ocksa', 2.85, 'Vad sa du, elefanten? Vill du också ha glass?'],   // tagning 4
  ['18b-stor-eller-liten', 3.29, 'Kritan ritar en till. Blir den stor eller liten?'],   // tagning 4
  ['18c-en-stor-glass', 3.54, 'Stor! En stor glass till den stora elefanten.'],   // tagning 4
  ['18d-stor-och-liten-glass', 2.23, 'En stor glass och en liten glass.'],   // tagning 4
  ['19-mums', 2.17, 'Mums! Kall och god.'],
  ['20-solen-varm', 2.68, 'Solen är varm. Glassen är kall.'],
  ['21-aka-rutschkana', 2.06, 'Nu vill kycklingen åka rutschkana!'],
  ['23-snabbt-eller-langsamt', 2.53, 'Åkte kycklingen snabbt eller långsamt?'],
  ['24-snabbt', 1.83, 'Snabbt! Vad kul!'],
  ['24b-en-gang-till', 5.95, 'En gång till! Nu åker kycklingen långsamt. Långsamt … långsamt.'],   // tagning 4
  ['25-elefanten-kommer', 4.24, 'Och här kommer elefanten. Långsamt … långsamt.'],
  ['26-vill-du-aka', 2.59, 'Vad sa du, elefanten? Vill du också åka?'],
  ['27-for-liten', 3.92, 'Oj! Elefanten är stor. Rutschkanan är liten.'],
  ['28-en-ide', 1.56, 'Elefanten har en idé!'],
  ['29-upp-pa-huvudet', 2.56, 'Kycklingen är liten. Upp på huvudet!'],
  ['30-ner-for-snabeln', 3.17, 'Och ner för snabeln. Snabbt! Vad kul!'],   // tagning 4
  ['31-tva-kompisar', 2.76, 'Stor och liten. Två kompisar!'],
  ['32-varm-dag', 1.92, 'Åh, vilken varm dag!'],
  ['33-skuggan', 2.87, 'Vad sa du, kycklingen? Ska ni vila i skuggan nu?'],
  ['34-bra-ide', 1.54, 'Ja, bra idé!'],
  ['35-da-sager-vi-hej-da', 1.15, 'Då säger vi hej då.'],
  ['36-hej-da-sakerna', 3.34, 'Hej då, varma solen! Hej då, snabba rutschkanan!'],   // tagning 4 (utan glassen, den är uppäten); tagning 3 klippt och hel i aldre/
  ['37-hej-da-kycklingen', 1.18, 'Hej då, kycklingen!'],
  ['38-hej-da-elefanten', 2.39, 'Och hej då, elefanten! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// platserna: elefanten och kycklingen till höger om rutschkanan (kycklingen i EX − 0,15), glassen ritas mellan rutschkanan och dem
const EX = 0.38, EZ = 0.24, KX = EX - 0.15, GX = 0.11, SX = 0.22, SZ = 0.16;
const par = (n, x = EX) => [n, x, EZ];
const TOPP = ['k-aker', 0.0, 0.11, 0.1], SANDEN = ['k-sand', -0.36, 0.13, 0.015];
const FX = (n, i = 1) => `${n}/${n}-${i}`;
export const KORTEN = ['e-hej', 'ek-hej', 'ek-glad', 'ek-titt', 'ek-flakt', 'ek-flamt', 'ek-varm', 'glass-kontur', 'glass', 'ek-glass', 'ek-smakar', 'ek-brr',
  'ek-glass-stilla', 'ek-mums', 'k-spring', 'e-titta', 'k-titta', 'e-ga', 'k-aker', 'k-sand', 'ek-huvud', 'ek-skugga', 'ek-skugga-hej',
  'ek-leka', 'ek-dela', 'k-jubel', 'e-rutsch', 'e-for-stor', 'ek-ide', 'ek-snabel', 'ek-kompisar', 'ek-pekar-k'];
// manus v2 (Sanna 2026-12-17 kväll): de leker, varje motsats leder till nästa steg. 38 repliker, ✱ = djuret svarar i pausen
const RK = -0.12;   // rutschkanan (uppslaget.js)
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1, musik E',
    bild: 'Den stängda rosa boken med glassen i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, k: [], kritan: null, sol: 0 } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [[FX('prassel-tyg'), 0, 0.5], [FX('pop'), 1.2, 0.4]], ljudtext: 'prassel-tyg-1, pop-1, lekplatsljud lågt',
    bild: 'Pärmen slås upp, lekplatsen fälls upp. Himlen är tom, ingen sol', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 0.9 + L('03') + GLES, plats: 'Elefanten, halvbild', malin: [M('03', 0.9)], ljud: [[FX('elefant-trut'), 0.1, 0.5]], ljudtext: 'elefant-trut-1',
    bild: 'Elefanten kliver in från höger, skuttar upp och vinkar **först**', s: { vy: 'halv', g: EX, k: [['e-hej', EX + 0.1, EZ]] } },
  { id: '04', d: 0.9 + L('04') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('04', 0.9)], ljud: [[FX('fagelunge-pip'), 0.1, 0.5]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen tultar in bredvid och vinkar', s: { k: [par('ek-hej')] } },
  { id: '05', d: 0.4 + L('05') + 1.9, plats: 'Elefanten och kycklingen', malin: [M('05', 0.4)], ljud: [[FX('elefant-trut', 2), 0.4 + L('05') + 0.4, 0.45], [FX('fagelunge-pip', 2), 0.4 + L('05') + 0.9, 0.45]], ljudtext: 'elefant-trut-2, fagelunge-pip-2',
    bild: '✱ *Pausen:* elefanten trutar och kycklingen piper, båda nickar', s: { k: [par('ek-glad')] } },
  { id: '06', d: 0.4 + L('06') + GLES, plats: 'Elefanten och kycklingen', malin: [M('06', 0.4)], ljud: [[FX('jippi', 4), 0.2, 0.35]], ljudtext: 'jippi-4',
    bild: 'De skuttar glatt, armarna upp', s: { k: [par('ek-leka')] } },
  // ---- varm och kall ----
  { id: '07', d: 3.0 + L('07') + GISS, plats: 'Himlen, kameran åker upp', malin: [M('07', 3.0)], ljud: [[FX('krita-ritar', 2), 2.6, 0.45], [FX('krita-ritar', 3), 5.2, 0.45]], ljudtext: 'krita-ritar-2, -3',
    bild: 'De tittar upp. Kameran åker upp till den tomma blå himlen. Kritan ritar solen. **Gisspaus 3 s**', s: { vy: 'himmel', k: [par('ek-titt')], kritan: 'sol', sol: 'k' } },
  { id: '08', d: 0.6 + L('08') + GLES + 0.4, plats: 'Solen', malin: [M('08', 0.6)], ljud: [[FX('tindra'), 0.1, 0.45]], ljudtext: 'tindra-1',
    bild: 'Solen fylls i och ler, ljuset blir lite varmare', s: { sol: 1, kritan: null } },
  { id: '09', d: 1.4 + L('09') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('09', 1.4)], ljudtext: 'oronflax-1, -2, ett per öronslag (boken.js EXTRA, Sanna 17/12 0:39)',
    bild: 'Elefanten fläktar med öronen **först**, värmen darrar svagt', s: { vy: 'halv', g: EX, k: [par('ek-flakt')] } },
  { id: '10', d: 1.0 + L('10') + 1.9, plats: 'Kycklingen, halvbild', malin: [M('10', 1.0)], ljud: [[FX('flamt'), 0.1, 0.4], [FX('fagelunge-pip', 2), 1.0 + L('10') + 0.5, 0.45]], ljudtext: 'flamt-1, fagelunge-pip-2',
    bild: '✱ Kycklingen flämtar **först**. *Pausen:* pip och nick', s: { g: KX + 0.05, k: [par('ek-flamt')] } },
  { id: '11', d: 0.8 + L('11') + GISS, plats: 'Gräset, kritan ritar', malin: [M('11', 0.8)], ljud: [[FX('krita-ritar', 4), 0, 0.45]], ljudtext: 'krita-ritar-4',
    bild: 'Kritan ritar glassen på gräset. **Gisspaus 3 s**', s: { g: GX + 0.12, k: [par('ek-glad'), ['glass-kontur', GX, EZ + 0.02]], kritan: [GX + 0.025, 0.11, EZ + 0.04] } },
  { id: '12', d: 0.6 + L('12') + GLES, plats: 'Glassen', malin: [M('12', 0.6)], ljud: [[FX('pop', 2), 0.1, 0.4], [FX('glitter'), 0.2, 0.45]], ljudtext: 'pop-2, glitter-1',
    bild: 'Glassen fylls i och poppar upp, kritan räcker fram den', s: { k: [par('ek-glad'), ['glass', GX, EZ + 0.02]], kritan: [GX + 0.06, 0.1, EZ + 0.04] } },
  { id: '13', d: 0.3 + L('13') + GLES, plats: 'Kycklingen och glassen', malin: [M('13', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('13') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen tar glassen i vingen', s: { g: EX, k: [par('ek-glass')], kritan: null } },
  { id: '14', d: 1.0 + 1.0 + L('14') + GLES, plats: 'Kycklingen, närbild', malin: [M('14', 2.0)], ljud: [[FX('slurp', 3), 0.3, 0.45]], ljudtext: 'slurp-3',
    bild: 'Kycklingen smakar. Stora ögon, **paus 1 s** **före** repliken. Frostånga', s: { vy: 'kyc', g: KX + 0.02, k: [par('ek-smakar')] } },
  { id: '15', d: 0.4 + L('15') + GLES, plats: 'Kycklingen, närbild', malin: [M('15', 0.4)], ljud: [[FX('brr'), 0.0, 0.45]], ljudtext: 'brr-1',
    bild: 'Rysning, tofsen reser sig, frostånga', s: { k: [par('ek-brr')] } },
  { id: '16', d: 0.6 + L('16') + GISS, plats: 'Glassen, närbild', malin: [M('16', 0.6)], ljudtext: '–',
    bild: 'Närbild på glassen i vingen, stilla, frostångan. **Gisspaus 3 s**', s: { vy: 'glassnara', g: KX + 0.035, k: [par('ek-glass-stilla')] } },
  { id: '17', d: 0.4 + L('17') + GLES, plats: 'Kycklingen', malin: [M('17', 0.4)], ljud: [[FX('fagelunge-pip'), 0.4 + L('17') + 0.1, 0.4]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen nickar glatt', s: { vy: 'kyc', g: KX + 0.02, k: [par('ek-glass')] } },
  { id: '18', d: 0.6 + L('18') + 1.9, plats: 'Elefanten och kycklingen, halvbild', malin: [M('18', 0.6)], ljud: [[FX('elefant-trut'), 0.6 + L('18') + 0.4, 0.45]], ljudtext: 'elefant-trut-1',
    bild: '✱ Elefanten tittar på kycklingens lilla glass **först**. *Pausen:* trut och nick', s: { vy: 'halv', g: EX, k: [par('ek-dela')] } },
  { id: '18b', d: 0.4 + L('18b') + GISS, plats: 'Gräset framför elefanten, kritan ritar', malin: [M('18b', 0.4)], ljud: [[FX('krita-ritar', 4), 0.5, 0.45]], ljudtext: 'krita-ritar-4',
    bild: 'Kritan ritar en **stor** glass framför elefanten (samma glass-rosa, uppskalad). **Gisspaus 3 s**', s: { k: [par('ek-dela')] } },
  { id: '18c', d: 0.5 + L('18c') + GLES, plats: 'Elefanten och den stora glassen', malin: [M('18c', 0.5)], ljud: [[FX('pop', 2), 0.05, 0.4], [FX('glitter'), 0.15, 0.45], [FX('elefant-trut', 3), 0.5 + L('18c') + 0.2, 0.45]], ljudtext: 'pop-2, glitter-1, elefant-trut-3',
    bild: 'Den stora glassen fylls i och poppar upp, elefanten lyser upp', s: { k: [par('ek-dela')] } },
  { id: '18d', d: 0.6 + L('18d') + GLES, plats: 'Båda glassarna, halvbild', malin: [M('18d', 0.6)], ljud: [[FX('glimt'), 0.6 + 0.13, 0.35], [FX('glimt', 2), 0.6 + 1.1, 0.35]], ljudtext: 'glimt-1 (stor), glimt-2 (liten)',
    bild: 'Den stora glassen och den lilla i samma bild. Den stora studsar på *stor*, den lilla på *liten*', s: { k: [par('ek-dela')] } },
  { id: '19', d: 0.4 + L('19') + GLES + 0.8, plats: 'Elefanten och kycklingen', malin: [M('19', 0.4)], ljud: [[FX('mums', 6), 0.3, 0.35], [FX('slurp', 4), 1.0, 0.4], [FX('mums', 7), 2.2, 0.35], [FX('elefant-trut', 2), 0.4 + L('19') + 0.6, 0.45]], ljudtext: 'mums-6 (kycklingen), slurp-4 (snabeln), mums-7, elefant-trut-2',
    bild: 'Båda äter: kycklingen tar en tugga av den lilla, elefanten tar med snabeln av den stora. Glassarna krymper', s: { k: [par('ek-mums')] } },
  { id: '20', d: 0.6 + L('20') + GLES + 0.6, plats: 'Solen, sedan elefanten och kycklingen', malin: [M('20', 0.6)], ljud: [[FX('tindra', 2), 0.6 + 0.55, 0.4], [FX('mums', 8), 0.6 + L('20') + 0.15, 0.4]], ljudtext: 'tindra-2 (på varm), mums-8 (sista tuggan)',
    bild: 'Solen pulserar på *varm*, kameran glider till dem, glassarna studsar på *kall*, sista tuggan: båda glassarna är uppätna (Sanna 17/12 1:24)', s: { vy: 'hel', k: [par('ek-glass')] } },
  // ---- snabb och långsam ----
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Elefanten och kycklingen', malin: [M('21', 0.6)], ljud: [[FX('fagelunge-pip', 3), 0.2, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen tittar mot rutschkanan och hoppar till', s: { vy: 'halv', g: EX - 0.1, k: [par('ek-glad')] } },
  { id: '22b', d: 3.2, plats: 'Rutschkanan', ljud: [[FX('wiii'), 0.6, 0.5], [FX('sand'), 2.2, 0.4]], ljudtext: 'wiii-1, sand-1',
    bild: 'Kycklingen klättrar upp och åker ner snabbt, landar i gräset vid rännans slut **innan** frågan', s: { vy: 'rutsch', k: [TOPP, ['e-titta', 0.52, EZ]] } },
  { id: '23', d: 0.6 + L('23') + GISS, plats: 'Kycklingen, närbild', malin: [M('23', 0.6)], ljudtext: '–',
    bild: 'Kycklingen sitter stilla vid rännans slut. **Gisspaus 3 s**', s: { vy: 'kyc', g: SANDEN[1], k: [SANDEN] } },
  { id: '24', d: 0.4 + L('24') + GLES, plats: 'Kycklingen', malin: [M('24', 0.4)], ljud: [[FX('fagelunge-pip'), 0.1, 0.45]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen jublar, vingarna upp', s: { k: [['k-jubel', SANDEN[1], SANDEN[2], SANDEN[3]]] } },
  { id: '24b', d: 0.3 + L('24b') + GLES, plats: 'Rutschkanan', malin: [M('24b', 0.3)], ljud: [[FX('glid'), 0.3 + 2.21, 0.35], [FX('glid'), 0.3 + 3.32, 0.35], [FX('glid'), 0.3 + 4.77, 0.35], [FX('sand'), 6.35, 0.3]], ljudtext: 'glid-1 på varje långsamt, sand-1',
    bild: 'Kycklingen tultar tillbaka till stegen och åker en gång till, nu **långsamt**: håller i kanterna och glider ett ryck per *långsamt* (Sanna 17/12 1:43)', s: { vy: 'rutsch', k: [TOPP, ['e-titta', 0.52, EZ]] } },
  { id: '25', d: 1.4 + L('25') + GLES, plats: 'Elefanten, kameran glider sakta', malin: [M('25', 1.4)], ljud: [[FX('steg'), 0.2, 0.6], [FX('steg', 2), 1.8, 0.6], [FX('steg'), 3.4, 0.6], [FX('steg', 2), 5.0, 0.6]], ljudtext: 'steg-1, steg-2 (ett per kliv)',
    bild: 'Elefanten kommer efter, stora långsamma kliv **först**, ett kliv per *långsamt*', s: { vy: 'spring', g: 0.2, k: [['e-ga', 0.32, EZ], ['k-titta', SANDEN[1] + 0.06, SANDEN[2]]] } },
  { id: '26', d: 1.6 + L('26') + 1.9, plats: 'Elefanten vid rutschkanan', malin: [M('26', 1.6)], ljud: [[FX('elefant-trut'), 1.6 + L('26') + 0.4, 0.45]], ljudtext: 'elefant-trut-1',
    bild: '✱ Elefanten tittar upp på rutschkanan **först**. *Pausen:* trut och nick', s: { vy: 'rutsch', k: [['e-rutsch', RK + 0.3, EZ], ['k-titta', SANDEN[1] + 0.06, SANDEN[2]]] } },
  { id: '27', d: 0.6 + L('27') + GLES, plats: 'Elefanten och rutschkanan', malin: [M('27', 0.6)], ljudtext: '–',
    bild: 'Elefanten bredvid den lilla rutschkanan, stora ögon: den är för stor', s: { k: [['e-for-stor', RK + 0.3, EZ], ['k-titta', SANDEN[1] + 0.06, SANDEN[2]]] } },
  { id: '28', d: 0.8 + L('28') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('28', 0.8)], ljud: [[FX('elefant-trut', 3), 0.1, 0.5]], ljudtext: 'elefant-trut-3',
    bild: 'Elefanten lyser upp och pekar på sitt huvud **först**', s: { vy: 'halv', g: EX, k: [par('ek-ide')] } },
  { id: '29', d: 1.0 + L('29') + GLES, plats: 'Kycklingen på huvudet', malin: [M('29', 1.0)], ljud: [[FX('hopp-mjuk'), 0.2, 0.45]], ljudtext: 'hopp-mjuk-1',
    bild: 'Kycklingen hoppar upp **på** elefantens huvud (086) **först**', s: { vy: 'hog', k: [par('ek-huvud', EX + 0.05)] } },
  { id: '30', d: 1.2 + L('30') + GLES, plats: 'Elefanten, halvbild', malin: [M('30', 1.2)], ljud: [[FX('wiii'), 0.1, 0.4], [FX('fniss'), 1.2 + L('30') - 0.2, 0.4]], ljudtext: 'wiii-1, fniss-1',
    bild: 'Kycklingen glider från huvudet ner längs elefantens framsida, över snabeln, och landar i gräset **först**. Elefanten skrattar', s: { vy: 'hog', k: [['ek-snabel', EX + 0.05, EZ]] } },
  { id: '31', d: 1.0 + L('31') + GLES, plats: 'Elefanten och kycklingen', malin: [M('31', 1.0)], ljud: [[FX('jippi', 4), 1.0 + L('31') - 0.2, 0.4]], ljudtext: 'jippi-4',
    bild: 'De står bredvid varandra och jublar, stor och liten', s: { vy: 'halv', g: EX, k: [par('ek-kompisar')] } },
  // ---- hej då ----
  { id: '32', d: 0.6 + L('32') + GLES, plats: 'Helbild', malin: [M('32', 0.6)], ljudtext: '–', bild: 'Allt i solen, värmen flimrar svagt', s: { vy: 'hel', k: [par('ek-varm')] } },
  { id: '33', d: 1.6 + L('33') + 1.9, plats: 'Elefanten och kycklingen, halvbild', malin: [M('33', 1.6)], ljud: [[FX('fagelunge-pip', 2), 0.1, 0.45], [FX('fagelunge-pip', 3), 1.6 + L('33') + 0.4, 0.4]], ljudtext: 'fagelunge-pip-2, -3',
    bild: '✱ Kycklingen pekar på rutschkanans skugga **först**. *Pausen:* pip och nick', s: { vy: 'halv', g: EX - 0.1, k: [par('ek-pekar-k')] } },
  { id: '34', d: 1.0 + L('34') + GLES, plats: 'Skuggan vid rutschkanan', malin: [M('34', 1.0)], ljud: [[FX('steg'), 0.1, 0.5]], ljudtext: 'steg-1',
    bild: 'De går dit och sätter sig i rutschkanans skugga, bredvid den', s: { vy: 'skugga', k: [['ek-skugga', SX, SZ]] } },
  { id: '35', d: 0.5 + L('35') + 0.8, plats: 'Kameran glider ut', malin: [M('35', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', k: [['ek-skugga', SX, SZ]] } },
  { id: '36', d: 0.3 + L('36') + 1.2, plats: 'Solen, glassen, rutschkanan', malin: [M('36', 0.3)], ljud: [[FX('glimt'), 0.75, 0.4], [FX('glimt', 2), 2.2, 0.4]], ljudtext: 'glimt-1 (varma solen), glimt-2 (snabba rutschkanan)',
    bild: 'Solen och rutschkanan, en i taget, var och en studsar och glimtar', s: { vy: 'hel' } },
  { id: '37', d: 0.3 + L('37') + GLES, plats: 'Kycklingen', malin: [M('37', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('37') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen vinkar', s: { vy: 'skugga', k: [['ek-skugga-hej', SX, SZ]] } },
  { id: '38', d: 0.6 + L('38') + 2.4, plats: 'Elefanten', malin: [M('38', 0.6)], ljud: [[FX('elefant-trut', 2), 0.6 + L('38') + 0.2, 0.45]], ljudtext: 'elefant-trut-2',
    bild: 'Elefanten vinkar', s: {} },
  { id: '39', d: 7.75, plats: 'Boken stängs', ljud: [[FX('prassel-tyg'), 0.8, 0.5], [FX('landa-mjuk'), 1.3, 0.35]],
    ljudtext: 'prassel-tyg-1, landa-mjuk-1, musik E', bild: 'Korten ner, pärmen stängs, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
