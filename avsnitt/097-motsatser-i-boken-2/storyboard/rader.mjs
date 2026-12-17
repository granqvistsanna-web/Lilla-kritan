// 097 Motsatser i boken 2: storyboardens rader, en stillbild per rad i manus.md (01–36, 20b åket), ett uppslag (091:s lekplats, som 096),
// inga sidvändningar (grind 5). Byggd ur 096:s rader.mjs: GLES, gisspauserna, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html), s.g = kamerans x för vyerna halv/hog/kyc/glassnara,
// s.sol = 0 (ingen sol), 'k' (kritans kontur) eller 1 (solen, varmare ljus).
export const TITEL = 'Motsatser i boken 2';
export const ROSTMAPP = 'motsatser-i-boken-2';
export const UPPSKATTAD = false;
export const MATTA = ['platsljud/lekplatsljud-1', 0.25];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17)
export const ROST = [
  ['01-en-bok', 1.11, 'En bok!'], ['02-lekplatsen-igen', 2.01, 'Titta, lekplatsen igen!'], ['03-hej-elefanten', 1.37, 'Hej, elefanten!'],
  ['04-hej-kycklingen', 1.28, 'Hej, kycklingen!'], ['05-var-ar-solen', 2.91, 'Himlen är blå. Men var är solen?'], ['06-solen', 1.09, 'Solen!'],
  ['07-flaktar', 3.20, 'Elefanten fläktar med öronen. Fläkt, fläkt!'], ['08-ar-du-varm', 2.27, 'Vad sa du, kycklingen? Är du varm?'],
  ['09-ritar-nagot', 2.49, 'Kritan ritar något. Vad blir det?'], ['10-en-glass', 2.29, 'En glass! Varsågod, kycklingen.'], ['11-tack-kritan', 1.14, 'Tack, kritan!'],
  ['12-glassen-ar-kall', 2.91, 'Kycklingen smakar. Glassen är kall!'], ['13-brr', 0.92, 'Brr!'], ['14-varm-eller-kall', 1.92, 'Är glassen varm eller kall?'],
  ['15-kall', 1.46, 'Kall! Mums.'], ['16-solen-varm', 2.69, 'Solen är varm. Glassen är kall.'], ['17-springer-snabbt', 2.89, 'Kycklingen springer. Snabbt, snabbt, snabbt!'],
  ['18-gar-langsamt', 4.30, 'Elefanten går. Långsamt … långsamt …'], ['19-elefanten-snabbt', 2.64, 'Oj! Nu springer elefanten snabbt!'],
  ['20-kycklingen-langsamt', 1.99, 'Och kycklingen går långsamt.'], ['21-snabbt-eller-langsamt', 2.46, 'Åkte kycklingen snabbt eller långsamt?'],
  ['22-snabbt', 2.17, 'Snabbt! Det gick fort!'], ['23-stor', 1.50, 'Elefanten är stor.'], ['24-liten', 1.84, 'Kycklingen är liten.'],
  ['25-tva-kompisar', 2.60, 'Stor och liten. Två kompisar!'], ['26-varm-och-kall', 1.32, 'Varm och kall!'], ['27-snabb-och-langsam', 1.68, 'Snabb och långsam!'],
  ['28-stor-och-liten', 1.78, 'Stor och liten!'], ['29-varm-dag', 1.86, 'Åh, vilken varm dag!'], ['30-skuggan', 2.90, 'Vad sa du, elefanten? Ska ni sitta i skuggan nu?'],
  ['31-bra-ide', 1.65, 'Ja, bra idé!'], ['32-da-sager-vi-hej-da', 1.17, 'Då säger vi hej då.'],
  ['33-hej-da-sakerna', 3.62, 'Hej då, solen! Hej då, glassen! Hej då, rutschkanan!'], ['34-hej-da-kycklingen', 1.23, 'Hej då, kycklingen!'],
  ['35-hej-da-elefanten', 2.47, 'Och hej då, elefanten! Vi ses!'],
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
  'ek-glass-stilla', 'ek-mums', 'k-spring', 'e-titta', 'k-titta', 'e-ga', 'e-spring', 'k-ga', 'k-aker', 'k-sand', 'k-sand-skaka', 'ek-fart', 'ek-stor',
  'ek-liten', 'ek-huvud', 'ek-pekar', 'ek-skugga', 'ek-skugga-hej'];
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1, musik E',
    bild: 'Den stängda rosa boken med glassen i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, k: [], kritan: null, sol: 0 } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [[FX('prassel-tyg'), 0, 0.5], [FX('pop'), 1.2, 0.4]], ljudtext: 'prassel-tyg-1, pop-1, lekplatsljud lågt',
    bild: 'Pärmen slås upp, lekplatsen fälls upp. Himlen är tom, ingen sol', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 0.8 + L('03') + GLES, plats: 'Elefanten, halvbild', malin: [M('03', 0.8)], ljud: [[FX('elefant-trut'), 0.1, 0.5]], ljudtext: 'elefant-trut-1',
    bild: 'Elefanten skuttar upp på sitt kort och vinkar **först**', s: { vy: 'halv', g: EX, k: [['e-hej', EX + 0.1, EZ]] } },
  { id: '04', d: 0.8 + L('04') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('04', 0.8)], ljud: [[FX('fagelunge-pip'), 0.1, 0.5]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen poppar upp bredvid och vinkar', s: { k: [par('ek-hej')] } },
  // ---- varm och kall ----
  { id: '05', d: 1.4 + L('05') + GISS, plats: 'Himlen, kameran åker upp', malin: [M('05', 1.4)], ljud: [[FX('krita-ritar', 2), 1.0, 0.45], [FX('krita-ritar', 3), 3.6, 0.45]], ljudtext: 'krita-ritar-2, -3',
    bild: 'De tittar upp. Kameran åker upp till den tomma blå himlen. Kritan ritar solen. **Gisspaus 3 s**', s: { vy: 'himmel', k: [par('ek-titt')], kritan: 'sol', sol: 'k' } },
  { id: '06', d: 0.6 + L('06') + GLES, plats: 'Solen', malin: [M('06', 0.6)], ljud: [[FX('tindra'), 0.1, 0.45]], ljudtext: 'tindra-1',
    bild: 'Solen fylls i och lyser, ljuset blir varmare', s: { sol: 1, kritan: null } },
  { id: '07', d: 1.4 + L('07') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('07', 1.4)], ljud: [[FX('flakt'), 0.1, 0.4, { langd: 3, fade: 0.6 }]], ljudtext: 'flakt-1 (3 s)',
    bild: 'Elefanten fläktar med öronen **först**, värmen darrar svagt', s: { vy: 'halv', g: EX, k: [par('ek-flakt')] } },
  { id: '08', d: 1.0 + L('08') + 1.9, plats: 'Kycklingen, halvbild', malin: [M('08', 1.0)], ljud: [[FX('flamt'), 0.1, 0.4], [FX('fagelunge-pip', 2), 1.0 + L('08') + 0.5, 0.45]], ljudtext: 'flamt-1, fagelunge-pip-2',
    bild: '✱ Kycklingen flämtar **först**. *Pausen:* pip och nick', s: { g: KX + 0.05, k: [par('ek-flamt')] } },
  { id: '09', d: 0.8 + L('09') + GISS, plats: 'Gräset, kritan ritar', malin: [M('09', 0.8)], ljud: [[FX('krita-ritar', 4), 0, 0.45]], ljudtext: 'krita-ritar-4',
    bild: 'Kritan ritar glassen på gräset. **Gisspaus 3 s**', s: { g: GX + 0.12, k: [par('ek-glad'), ['glass-kontur', GX, EZ + 0.02]], kritan: [GX + 0.05, 0.09, EZ + 0.04] } },
  { id: '10', d: 0.6 + L('10') + GLES, plats: 'Glassen', malin: [M('10', 0.6)], ljud: [[FX('pop', 2), 0.1, 0.4], [FX('glitter'), 0.2, 0.45]], ljudtext: 'pop-2, glitter-1',
    bild: 'Glassen fylls i och poppar upp, kritan räcker fram den', s: { k: [par('ek-glad'), ['glass', GX, EZ + 0.02]], kritan: [GX + 0.06, 0.1, EZ + 0.04] } },
  { id: '11', d: 0.3 + L('11') + GLES, plats: 'Kycklingen och glassen', malin: [M('11', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('11') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen tar glassen', s: { g: EX, k: [par('ek-glass')], kritan: null } },
  { id: '12', d: 1.0 + 1.0 + L('12') + GLES, plats: 'Kycklingen, närbild', malin: [M('12', 2.0)], ljud: [[FX('slurp', 3), 0.3, 0.45]], ljudtext: 'slurp-3',
    bild: 'Kycklingen smakar. Stora ögon, **paus 1 s** **före** repliken. Frostånga', s: { vy: 'kyc', g: KX + 0.02, k: [par('ek-smakar')] } },
  { id: '13', d: 0.4 + L('13') + GLES, plats: 'Kycklingen, närbild', malin: [M('13', 0.4)], ljud: [[FX('brr'), 0.0, 0.45]], ljudtext: 'brr-1',
    bild: 'Rysning, tofsen reser sig, frostånga', s: { k: [par('ek-brr')] } },
  { id: '14', d: 0.6 + L('14') + GISS, plats: 'Glassen, närbild', malin: [M('14', 0.6)], ljudtext: '–',
    bild: 'Närbild på glassen, stilla, frostångan. **Gisspaus 3 s**', s: { vy: 'glassnara', g: KX + 0.035, k: [par('ek-glass-stilla')] } },
  { id: '15', d: 0.4 + L('15') + GLES + 0.6, plats: 'Elefanten och kycklingen', malin: [M('15', 0.4)], ljud: [[FX('mums', 5), 0.4 + 0.5, 0.45], [FX('elefant-trut', 2), 0.4 + L('15') + 0.4, 0.45]], ljudtext: 'mums-5, elefant-trut-2',
    bild: 'Kycklingen smakar igen, glad. Elefanten får smaka med snabeln (rör inte glassen)', s: { vy: 'halv', g: EX, k: [par('ek-mums')] } },
  { id: '16', d: 0.6 + L('16') + GLES, plats: 'Helbild: solen, sedan glassen', malin: [M('16', 0.6)], ljud: [[FX('tindra', 2), 0.3, 0.4]], ljudtext: 'tindra-2',
    bild: 'Kameran från solen till glassen', s: { vy: 'hel', k: [par('ek-glass')] } },
  // ---- snabb och långsam ----
  { id: '17', d: 1.2 + L('17') + GLES, plats: 'Gräset, kameran följer', malin: [M('17', 1.2)], ljud: [[FX('smasteg', 2), 0.1, 0.5, { langd: 3, fade: 0.5 }], [FX('smasteg', 2), 2.4, 0.5, { langd: 1.6, fade: 0.4 }]], ljudtext: 'smasteg-2',
    bild: 'Kycklingen springer **först**, fram och tillbaka, tre gånger', s: { vy: 'spring', g: 0.36, k: [['k-spring', 0.3, EZ], ['e-titta', 0.6, EZ]] } },
  { id: '18', d: 1.4 + L('18') + GLES, plats: 'Elefanten, kameran glider sakta', malin: [M('18', 1.4)], ljud: [[FX('steg'), 0.2, 0.6], [FX('steg', 2), 1.6, 0.6], [FX('steg'), 3.4, 0.6], [FX('steg', 2), 5.2, 0.6]], ljudtext: 'steg-1, steg-2 (ett per kliv)',
    bild: 'Elefanten kliver långsamt **först**, ett kliv per *långsamt*', s: { g: 0.38, k: [['e-ga', 0.45, EZ], ['k-titta', 0.18, EZ]] } },
  { id: '19', d: 0.8 + L('19') + GLES, plats: 'Elefanten springer', malin: [M('19', 0.8)], ljud: [[FX('steg', 3), 0.1, 0.6], [FX('steg', 3), 0.45, 0.6], [FX('fniss'), 0.8 + L('19') + 0.1, 0.4]], ljudtext: 'steg-3, fniss-1',
    bild: 'Elefanten börjar springa, kort och lugnt studsigt **först**', s: { g: 0.4, k: [['e-spring', 0.5, EZ], ['k-titta', 0.18, EZ]] } },
  { id: '20', d: 1.0 + L('20') + GLES, plats: 'Kycklingen går', malin: [M('20', 1.0)], ljud: [[FX('tass'), 0.2, 0.4], [FX('tass'), 1.4, 0.4], [FX('tass'), 2.6, 0.4]], ljudtext: 'tass-1 (ett per kliv)',
    bild: 'Kycklingen går långsamt och vickar', s: { g: 0.36, k: [['k-ga', 0.3, EZ], ['e-titta', 0.6, EZ]] } },
  { id: '20b', d: 3.2, plats: 'Rutschkanan', ljud: [[FX('wiii'), 0.6, 0.5], [FX('sand'), 2.2, 0.5]], ljudtext: 'wiii-1, sand-1',
    bild: 'Kycklingen klättrar upp och åker ner snabbt, landar i sanden **innan** frågan', s: { vy: 'rutsch', k: [TOPP, ['e-titta', 0.42, EZ]] } },
  { id: '21', d: 0.6 + L('21') + GISS, plats: 'Kycklingen i sanden, närbild', malin: [M('21', 0.6)], ljudtext: '–',
    bild: 'Kycklingen sitter stilla i sanden. **Gisspaus 3 s**', s: { vy: 'kyc', g: SANDEN[1], k: [SANDEN, ['e-titta', 0.42, EZ]] } },
  { id: '22', d: 0.4 + L('22') + GLES, plats: 'Kycklingen i sanden', malin: [M('22', 0.4)], ljud: [[FX('fagelunge-pip'), 0.1, 0.45]], ljudtext: 'fagelunge-pip-1',
    bild: 'Kycklingen fnissar och skakar sanden ur fjädrarna', s: { k: [['k-sand-skaka', SANDEN[1], SANDEN[2], SANDEN[3]], ['e-titta', 0.42, EZ]] } },
  // ---- stor och liten ----
  { id: '23', d: 0.8 + L('23') + GLES, plats: 'Elefanten och kycklingen, halvbild', malin: [M('23', 0.8)], ljud: [[FX('elefant-trut', 3), 0.1, 0.5]], ljudtext: 'elefant-trut-3',
    bild: 'Elefanten sträcker på sig, armarna upp **först**', s: { vy: 'hog', g: EX, k: [par('ek-stor')] } },
  { id: '24', d: 0.8 + L('24') + GLES, plats: 'Elefanten och kycklingen', malin: [M('24', 0.8)], ljud: [[FX('fagelunge-pip', 2), 0.1, 0.45]], ljudtext: 'fagelunge-pip-2',
    bild: 'Kycklingen hukar', s: { vy: 'halv', k: [par('ek-liten')] } },
  { id: '25', d: 1.0 + L('25') + GLES, plats: 'Kycklingen på huvudet', malin: [M('25', 1.0)], ljud: [[FX('hopp-mjuk'), 0.2, 0.45], [FX('jippi', 4), 1.0 + L('25') - 0.2, 0.4]], ljudtext: 'hopp-mjuk-1, jippi-4',
    bild: 'De står bredvid varandra, kycklingen hoppar upp **på** elefantens huvud (086)', s: { vy: 'hog', k: [par('ek-huvud', EX + 0.05)] } },
  // ---- sammanfattningen ----
  { id: '26', d: 0.3 + L('26') + GLES, plats: 'Solen och glassen', malin: [M('26', 0.3)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1',
    bild: 'Solen, sedan glassen', s: { vy: 'hel', k: [par('ek-glass')] } },
  { id: '27', d: 0.3 + L('27') + GLES, plats: 'Gräset', malin: [M('27', 0.3)], ljud: [[FX('smasteg', 2), 0.1, 0.45, { langd: 1.6, fade: 0.4 }]], ljudtext: 'smasteg-2',
    bild: 'Kycklingen springer, elefanten går', s: { vy: 'spring', g: 0.4, k: [par('ek-fart', 0.4)] } },
  { id: '28', d: 0.3 + L('28') + GLES, plats: 'Elefanten och kycklingen', malin: [M('28', 0.3)], ljud: [[FX('glimt', 2), 0.1, 0.4]], ljudtext: 'glimt-2',
    bild: 'De två bredvid varandra', s: { vy: 'halv', g: EX, k: [par('ek-glad')] } },
  // ---- hej då ----
  { id: '29', d: 0.6 + L('29') + GLES, plats: 'Helbild', malin: [M('29', 0.6)], ljudtext: '–', bild: 'Allt i solen, värmen flimrar svagt', s: { vy: 'hel', k: [par('ek-varm')] } },
  { id: '30', d: 1.6 + L('30') + 1.9, plats: 'Elefanten och kycklingen, halvbild', malin: [M('30', 1.6)], ljud: [[FX('elefant-trut'), 0.1, 0.45], [FX('elefant-trut'), 1.6 + L('30') + 0.4, 0.4]], ljudtext: 'elefant-trut-1 × 2',
    bild: '✱ Elefanten pekar på skuggan under rutschkanan **först**. *Pausen:* trut och nick', s: { vy: 'halv', g: EX - 0.1, k: [par('ek-pekar')] } },
  { id: '31', d: 1.0 + L('31') + GLES, plats: 'Skuggan under rutschkanan', malin: [M('31', 1.0)], ljud: [[FX('steg'), 0.1, 0.5]], ljudtext: 'steg-1',
    bild: 'De går dit och sätter sig i rutschkanans skugga, bredvid den (elefanten är för stor för att få plats under)', s: { vy: 'skugga', k: [['ek-skugga', SX, SZ]] } },
  { id: '32', d: 0.5 + L('32') + 0.8, plats: 'Kameran glider ut', malin: [M('32', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', k: [['ek-skugga', SX, SZ], ['glass', GX + 0.32, EZ]] } },
  { id: '33', d: 0.3 + L('33') + 1.2, plats: 'Solen, glassen, rutschkanan', malin: [M('33', 0.3)], ljud: [[FX('glimt'), 0.6, 0.4], [FX('glimt', 2), 1.9, 0.4], [FX('glimt'), 3.2, 0.4]], ljudtext: 'glimt-1, glimt-2, glimt-1',
    bild: 'Solen, glassen, rutschkanan, en i taget, var och en studsar och glimtar', s: { vy: 'hel' } },
  { id: '34', d: 0.3 + L('34') + GLES, plats: 'Kycklingen', malin: [M('34', 0.3)], ljud: [[FX('fagelunge-pip', 3), 0.3 + L('34') + 0.1, 0.45]], ljudtext: 'fagelunge-pip-3',
    bild: 'Kycklingen vinkar', s: { vy: 'skugga', k: [['ek-skugga-hej', SX, SZ], ['glass', GX + 0.32, EZ]] } },
  { id: '35', d: 0.6 + L('35') + 2.4, plats: 'Elefanten', malin: [M('35', 0.6)], ljud: [[FX('elefant-trut', 2), 0.6 + L('35') + 0.2, 0.45]], ljudtext: 'elefant-trut-2',
    bild: 'Elefanten vinkar', s: {} },
  { id: '36', d: 7.75, plats: 'Boken stängs', ljud: [[FX('prassel-tyg'), 0.8, 0.5], [FX('landa-mjuk'), 1.3, 0.35]],
    ljudtext: 'prassel-tyg-1, landa-mjuk-1, musik E', bild: 'Korten ner, pärmen stängs, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, k: [] } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
