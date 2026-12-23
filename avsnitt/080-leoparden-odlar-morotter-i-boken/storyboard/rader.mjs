// 080 Leoparden odlar morötter i boken: storyboardens rader, en stillbild per rad i manus.md (01–42, 16c i två bilder, 32c i tre), ett uppslag,
// inga sidvändningar (grind 5). Byggd ur 077:s rader.mjs: GLES, gisspauserna, hej då och slutet. bygg.mjs räknar starttiderna och ritar.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1]].
// Varje fil jämnas till samma topp i animatiken (bygg.mjs), så vol är hur starkt den hörs. s = bokens läge (scen.js), ärvs från raden före.
export const TITEL = 'Leoparden odlar morötter i boken';
export const ROSTMAPP = 'leoparden-odlar-morotter-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-3', 0.11];   // 075–077 har 0,2, sänkt (Sanna 2026-12-13, 3:00 "lower bg sound")
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };   // slutet (rad 42), som 077
export const KORTEN = ['star', 'hej', 'kanna', 'vattna', 'bort', 'vand', 'ga', 'glad', 'oj', 'ledsen', 'undrar', 'gaspar', 'morot', 'fagel-flyger', 'fagel-ater', 'fagel-sitter', 'fagel-piper', 'fagel-sover', 'fagel-stannar'];
// PL: polska (?pl, PL=1): Julias längder i rostdata-pl.mjs (verktyg/rostdata.mjs ur pl/rost.txt), samma upplägg som 077, 2026-12-15.
// EN är sann även för polska (samma pauser och nickar som engelskan; här används den inte till annat).
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (verktyg/rostdata.mjs --sprak de), samma upplägg som 077, 2026-12-16
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const ENG = EN && !DE && !PL;   // engelska: Shannys längder i rostdata-en.mjs, 2026-12-23
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, 2026-12-13; tretton omtagna i tagning 4 efter feedback 1). 10 och 32 används två gånger
const ROST_SV = [
  ['01-en-bok', 1.03, 'En bok!'],
  ['02-ett-stort-falt', 2.10, 'Titta, ett stort fält!'],
  ['03-hej-leoparden', 1.83, 'Hej, leoparden! Hej, hej!'],
  ['04-full-skottkarra', 2.86, 'Leoparden har en skottkärra full med saker.'],
  ['04b-en-spade', 1.18, 'En spade …'],
  ['04c-en-kratta', 1.17, 'en kratta …'],
  ['04d-en-vattenkanna', 1.45, 'och en vattenkanna!'],
  ['05-vad-vaxer-har', 2.21, 'Titta på skylten! Vad växer här?'],
  ['06-morotter', 2.60, 'Morötter! Här växer morötter.'],
  ['07-ska-du-vattna', 2.17, 'Ska du vattna morötterna, leoparden?'],
  ['08-vattna-med', 1.71, 'Vad ska leoparden vattna med?'],
  ['09-vattenkannan', 1.97, 'Ja! Med vattenkannan!'],
  ['10-vattna-vattna', 1.47, 'Vattna, vattna!'],
  ['11-nu-vaxer-de', 2.06, 'Nu växer morötterna lite till.'],
  ['12-en-fagel', 3.69, 'Oj! Här kommer en blå fågel! Hej, hej, fågeln!'],
  ['13-fageln-ater', 2.68, 'Oj! Nu äter fågeln på morötterna!'],
  ['14-nej-bort', 2.47, 'Nej, nej, fågeln! Bort, bort!'],
  ['15-fageln-ar-borta', 2.02, 'Så! Nu är fågeln borta.'],
  ['16-tva-faglar', 2.78, 'Åh, nej! Nu är det två fåglar!'],
  ['16a-bla-och-rod', 2.68, 'En blå fågel … och en röd fågel!'],
  ['16b-nej-bort-faglarna', 2.44, 'Nej, nej, fåglarna! Bort, bort!'],
  ['17-varje-gang', 3.02, 'Varje gång leoparden vänder sig om, kommer fåglarna!'],
  ['18-hinner-inte-vaxa', 4.32, 'Om fåglarna äter på morötterna, då hinner morötterna inte växa sig stora.'],
  ['19-vad-gor-vi-nu', 1.82, 'Hm … vad gör vi nu?'],
  ['20-nagot-med-hatt', 3.83, 'Titta, kritan ritar något med en stor hatt. Vad blir det?'],
  ['21-en-fagelskramma', 2.67, 'En fågelskrämma! Varsågod, leoparden.'],
  ['22-tack-kritan', 1.05, 'Tack, kritan!'],
  ['23-haller-sig-borta', 1.70, 'Nu håller fåglarna sig borta!'],
  ['24-faglarna-ar-hungriga', 1.67, 'Men fåglarna är hungriga.'],
  ['25-ritar-i-tradet', 2.80, 'Kritan ritar något i trädet. Vad blir det?'],
  ['26-en-talgboll', 2.84, 'En talgboll med frön! Varsågod, fåglarna.'],
  ['27-ater-fron-i-stallet', 2.90, 'Nu äter fåglarna frön i stället. Vad bra!'],
  ['28-god-natt', 2.87, 'Nu går solen ner. God natt, leoparden!'],
  ['29-nasta-dag', 2.32, 'Nästa dag! God morgon, leoparden!'],
  ['30-vad-de-har-vaxt', 2.40, 'Oj! Vad morötterna har växt!'],
  ['31-dags-att-skorda', 1.59, 'Nu är det dags att skörda!'],
  ['32-upp-och-ner', 2.67, 'Upp med moroten … och ner i skottkärran!'],
  ['33-karran-ar-full', 1.56, 'Nu är skottkärran full!'],
  ['34-fem-morotter', 5.44, 'Vi räknar! En, två, tre, fyra, fem. Fem morötter!'],
  ['35-rolig-dag', 2.52, 'Åh, vilken rolig dag på bondgården!'],
  ['36-kora-hem', 3.07, 'Vad sa du, leoparden? Ska du köra hem morötterna nu?'],
  ['37-bra-ide', 1.42, 'Ja, bra idé!'],
  ['38-da-sager-vi-hej-da', 1.24, 'Då säger vi hej då.'],
  ['39-hej-da-fagelskramman', 1.45, 'Hej då, fågelskrämman!'],
  ['40-hej-da-faglarna', 1.15, 'Hej då, fåglarna!'],
  ['41-hej-da-leoparden', 2.29, 'Och hej då, leoparden! Vi ses!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : ENG ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// platser: leoparden vid odlingen, kärran, raden MX, grenen (uppslaget.js)
const LX = -0.33, LZ = 0.2, MX = [-0.02, 0.11, 0.24, 0.37, 0.5], MZ = 0.12, KX = -0.7, LASSX = -0.56;
const leo = (n, x = LX, z = LZ) => [n, x, z], GR = n => ['fagel-' + n, 0.8, -0.03, 0.318, -1], PAJORD = ['fagel-ater', MX[2] - 0.05, MZ + 0.03, 0.012];
const DRA = i => leo('morot', MX[i] - 0.17, 0.3);
const S = 'spinn-gullig/spinn-gullig-', LEO = (n, s, v = 0.7) => ['leo/leo-' + n, s, v], TASS = (...t) => t.map((s, i) => [`tass/tass-${i % 6 + 1}`, s, 0.2]);
// när orden i 32 (upp, ner) och talen i 34 sägs (whisper + tystnaderna i filen)
// PL (whisper dtw + silencedetect på Julias filer, 2026-12-15): "Wyciągamy marchewkę … i do taczki" (upp 0,05, ner = "i do taczki" 1,64);
// "Policzmy! Jedna, dwie, trzy, cztery, pięć." (talens början efter varje paus: 0,91 1,73 2,51 3,19 3,94)
// DE (silencedetect + whisper på Mamas filer, 2026-12-16): "Raus mit der Möhre … und rein in die Schubkarre!" (ner = "und rein" 1,43);
// "Wir zählen! Eins… zwei… drei… vier… fünf!" (talen 1,26 2,26 3,38 4,35 5,25)
// ENG (whisper dtw + silencedetect på Shannys filer, 2026-12-23): "Up comes the carrot… and into the wheelbarrow!" (ner = "into" 1,6),
// "Let's count! One, two, three, four, five.", "blue" 0,25, "red" 1,7, "can't grow big" 2,8
export const ORD32 = DE ? { upp: 0.05, ner: 1.43 } : PL ? { upp: 0.05, ner: 1.64 } : ENG ? { upp: 0.05, ner: 1.6 } : { upp: 0.04, ner: 1.23 }, TAL = DE ? [1.26, 2.26, 3.38, 4.35, 5.25] : PL ? [0.91, 1.73, 2.51, 3.19, 3.94] : ENG ? [1.30, 2.17, 3.07, 3.78, 4.46] : [1.12, 1.69, 2.32, 2.87, 3.42];
// rad 16a: när fåglarna skuttar på sin färg (blå, röd) och rad 18: när blasten börjar sjunka ("hinner inte växa" / "nie urosną"); PL: "czerwony" börjar 1,42, "nie urosną" ca 1,85
export const NAMN16 = DE ? [0.28, 1.62] : PL ? [0.25, 1.45] : ENG ? [0.25, 1.7] : [0.25, 1.6], ORD18 = DE ? 2.0 : PL ? 1.7 : ENG ? 2.8 : 2.3;   // DE: "blauer" 0,28, "roter" 1,62, "nicht groß" 2,0
// rad 04: när spaden, krattan och kannan lyfts fram, s in i raden (Sanna 2026-12-13, 0:15)
export const SAK = [3.6, 5.6, 7.6];
const PICK = (s, v = 0.45) => ['pick/pick-1', s, v];
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [['glimt/glimt-1', 0.1, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda turkosa boken med fågelskrämman i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, jord: 'torr', verktyg: 3, karra: KX } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [['prassel-tyg/prassel-tyg-1', 0, 0.5], ['pop/pop-1', 1.2, 0.4]], ljudtext: 'prassel-tyg, pop',
    bild: 'Pärmen slås upp, korten fälls upp: ladugården, kärran, odlingen, skylten, trädet', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 3.3 + L('03') + 1.5, plats: 'Leoparden kommer in, sedan halvbild', malin: [M('03', 3.3)], ljud: [...TASS(0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8), [S + '2', 3.3 + L('03') + 0.1, 0.8]], ljudtext: 'tass, spinn-gullig-2',
    bild: 'Leoparden går sakta in från vänster **först**, stannar och vinkar', s: { vy: 'hel', leo: leo('hej') } },
  { id: '04', d: SAK[2] + 2.5, plats: 'Skottkärran, sedan sakerna i närbild', malin: [M('04', 0.4), ...['04b', '04c', '04d'].map((n, i) => M(n, SAK[i] + 0.4))], ljud: SAK.map(a => ['glimt/glimt-1', a + 0.15, 0.4]), ljudtext: 'glimt × 3',
    bild: 'Kameran glider in mot kärran. Klipp till närbild: spaden, krattan och kannan lyfts upp ur kärran och blir större, en i taget, när Malin säger vad de heter', s: { vy: 'karra', leo: leo('star') } },
  { id: '05', d: 0.4 + L('05') + GISS, plats: 'Skylten, närbild', malin: [M('05', 0.4)], ljudtext: '–', bild: 'Skylten med moroten på. **Gisspaus 3 s**', s: { vy: 'skylt', leo: null } },
  { id: '06', d: 0.5 + L('06') + GLES, plats: 'Raden', malin: [M('06', 0.5)], ljud: [['prassel-gras/prassel-gras-1', 0.2, 0.4]], ljudtext: 'prassel-gras', bild: 'Kameran glider från skylten till de fem blasttofsarna, de vajar till', s: { vy: 'rad' } },
  { id: '07', d: 0.4 + L('07') + 2.0, plats: 'Leoparden, halvbild', malin: [M('07', 0.4)], ljud: [LEO('glad', 0.4 + L('07') + 0.15, 0.7)], ljudtext: 'leo-glad', bild: '*Pausen:* leoparden nickar och svarar glatt', s: { vy: 'halv', leo: leo('glad') } },
  { id: '08', d: 0.4 + L('08') + GISS, plats: 'Skottkärran', malin: [M('08', 0.4)], ljud: [['glimt/glimt-1', 0.4 + L('08') + 2.0, 0.4]], ljudtext: 'glimt', bild: 'De tre sakerna i kärran. **Gisspaus 3 s**, kannan glimtar på slutet', s: { vy: 'karra', leo: leo('star') } },
  { id: '09', d: 2.9 + L('09') + GLES, plats: 'Leoparden vid kärran', malin: [M('09', 2.9)], ljud: [...TASS(0.1, 0.5), ['klonk/klonk-1', 1.4, 0.25], [S + '2b', 2.9 + L('09') + 0.05, 0.8]], ljudtext: 'tass, klonk lågt, spinn-gullig-2b', bild: 'Leoparden går fram till kärran, sträcker sig efter kannan, lyfter den över kanten och tar den i andra tassen **först**', s: { vy: 'hamta', leo: leo('kanna', -0.56, 0.28), verktyg: 2 } },
  { id: '10', d: 1.4 + L('10') + 1.6, plats: 'Leoparden vid radens början', malin: [M('10', 1.4)], ljud: [...TASS(0.2, 0.6), ['regn-droppar/regn-droppar-1', 1.0, 0.45]], ljudtext: 'tass, regn-droppar', bild: 'Går fram och vattnar de första plantorna, jorden blir mörk', s: { vy: 'leorad', leo: leo('vattna', -0.3) , jord: 'blot' } },
  { id: '10b', d: 1.2 + L('10') + 1.6, plats: 'Längs raden', ljud: [...TASS(0.1, 0.5), ['regn-droppar/regn-droppar-1', 0.9, 0.45]], ljudtext: 'tass, regn-droppar', bild: '**Utan ord:** går längs raden och vattnar resten', s: { vy: 'jaga', leo: leo('vattna', 0.06, 0.3) } },
  { id: '11', d: 1.9 + L('11') + GLES, plats: 'Raden, närbild', malin: [M('11', 1.9)], ljud: [0, 1, 2, 3, 4].map(i => ['pop/pop-1', 0.3 + 0.3 * i, 0.25]), ljudtext: 'pop × 5, mjukt', bild: 'Blasten reser sig lite, en planta i taget, **före** repliken', s: { vy: 'raden', leo: null, rest: 1 } },
  { id: '12', d: 1.7 + L('12') + GLES, plats: 'Odlingen, helbild', malin: [M('12', 1.7)], ljud: [['vingflax/vingflax-1', 0.1, 0.6], ['fagel-pip/fagel-pip-1', 1.4, 0.6]], ljudtext: 'vingflax, fagel-pip', bild: 'Fågeln flyger in från höger, landar vid raden och piper', s: { vy: 'jaga', leo: leo('ga'), verktyg: 3, fagel: ['fagel-piper', MX[3], MZ + 0.03, 0.012, -1] } },
  { id: '13', d: 2.2 + L('13') + GLES, plats: 'Fågeln i raden, närbild', malin: [M('13', 2.2)], ljud: [PICK(0.4), PICK(1.3), PICK(5.2)], ljudtext: 'pick × 3', bild: 'Fågeln nafsar två gånger i blasten **först**, och fortsätter äta under repliken', s: { vy: 'nafs', fagel: PAJORD, nafs: 1 } },
  { id: '14', d: 0.8 + L('14') + GLES + 0.4, plats: 'Leoparden och fågeln', malin: [M('14', 0.8)], ljud: [...TASS(0.1, 0.45), ['vingflax/vingflax-2', 0.8 + L('14') - 0.5, 0.6]], ljudtext: 'tass, vingflax', bild: 'Leoparden går dit och viftar, fågeln flaxar upp mot trädet', s: { vy: 'jaga', leo: leo('bort', -0.22), fagel: ['fagel-flyger', 0.55, MZ, 0.3], nafs: 0 } },
  { id: '15', d: 0.9 + L('15') + 1.6, plats: 'Leoparden, halvbild', malin: [M('15', 0.9)], ljud: [LEO('stolt', 0.9 + L('15') + 0.1)], ljudtext: 'leo-stolt', bild: 'Leoparden borstar av tassarna och pustar ut, nöjd', s: { vy: 'halv', leo: leo('glad'), fagel: GR('sitter') } },
  { id: '15b', d: 4.6, plats: 'Leoparden och raden', ljud: [...TASS(0.1, 0.5), ['vingflax/vingflax-1', 0.9, 0.4], PICK(2.2), ['vingflax/vingflax-2', 2.3, 0.4], PICK(3.7)], ljudtext: 'tass, vingflax lågt × 2, pick × 2', bild: '**Utan ord:** leoparden går mot kärran. Bakom henne hoppar den blå fågeln ner och nafsar, och så kommer en röd fågel också', s: { vy: 'vand', leo: leo('vand', -0.4), fagel: PAJORD, nafs: 1 } },
  { id: '16', d: 1.5, plats: 'Leopardens ansikte', ljud: [LEO('oj', 0.35)], ljudtext: 'leo-oj', bild: 'Leoparden vänder sig om, stora ögon', s: { vy: 'ansikte', leo: leo('oj', -0.41) } },
  { id: '16x', d: 0.2 + L('16') + 0.6, plats: 'Två fåglar i raden, närbild', malin: [M('16', 0.2)], ljud: [PICK(0.1, 0.35), PICK(0.5, 0.35), PICK(2.9, 0.35)], ljudtext: 'pick × 3', bild: 'Den blå och den röda fågeln äter bredvid varandra', s: { vy: 'fagelpar', leo: null } },
  { id: '16a', d: 0.3 + L('16a') + 1.0, plats: 'Den blå, sedan den röda, närbild', malin: [M('16a', 0.3)], ljud: [['fagel-pip/fagel-pip-1', 0.3 + 1.1, 0.4], ['fagel-pip/fagel-pip-2', 0.3 + L('16a') + 0.1, 0.5]], ljudtext: 'fagel-pip × 2', bild: 'Varje fågel skuttar till och piper på sin färg, kameran glider från den blå till den röda', s: { vy: 'bla' } },
  { id: '16b', d: 0.6 + L('16b') + GLES, plats: 'Leoparden och fåglarna', malin: [M('16b', 0.6)], ljud: [['vingflax/vingflax-2', 0.6 + L('16b') - 0.5, 0.6], ['vingflax/vingflax-1', 0.6 + L('16b') - 0.3, 0.4]], ljudtext: 'vingflax × 2', bild: 'Viftar igen, båda fåglarna upp i trädet', s: { vy: 'jaga', leo: leo('bort', -0.22), fagel: ['fagel-flyger', 0.55, MZ, 0.3], nafs: 0 } },
  { id: '16c', d: 1.5, plats: 'Leoparden', ljud: TASS(0.1, 0.5), ljudtext: 'tass', bild: '**Utan ord:** två steg, leoparden vänder sig snabbt', s: { vy: 'vand', leo: leo('undrar', -0.36), fagel: ['fagel-piper', 0.8, -0.03, 0.318, 1] } },
  { id: '16e', d: 1.9, plats: 'Grenen, närbild', ljud: [['fagel-pip/fagel-pip-2', 0.5, 0.6], ['fagel-pip/fagel-pip-1', 1.0, 0.4]], ljudtext: 'fagel-pip × 2', bild: '**Utan ord:** fåglarna sitter i trädet och tittar åt ett annat håll', s: { vy: 'gren', leo: null } },
  { id: '16d', d: 2.8, plats: 'Leoparden och raden', ljud: [...TASS(0.1, 0.5), ['vingflax/vingflax-1', 0.4, 0.3], PICK(1.6), PICK(2.0)], ljudtext: 'tass, vingflax lågt, pick × 2', bild: '**Utan ord:** två steg till, och båda fåglarna är nere igen', s: { vy: 'vand', leo: leo('vand', -0.42), fagel: PAJORD, nafs: 1 } },
  { id: '17', d: 1.5, plats: 'Leopardens ansikte', ljud: [LEO('besviken', 0.35)], ljudtext: 'leo-besviken', bild: 'Leoparden vänder sig om: stora ögon, sedan ledsen mun', s: { vy: 'ansikte', leo: leo('oj', -0.42) } },
  { id: '17x', d: 0.3 + L('17') + 1.0, plats: 'Leoparden och fåglarna', malin: [M('17', 0.3)], ljudtext: '–', bild: 'Fåglarna fryser med blad i näbben', s: { vy: 'tre', leo: leo('oj', -0.28) } },
  { id: '18', d: 1.2 + L('18') + 0.8, plats: 'Den nafsade blasten, närbild', malin: [M('18', 1.2)], ljud: [PICK(0.2, 0.35), PICK(0.8, 0.35)], ljudtext: 'pick × 2', bild: 'Fåglarna äter av blasten **först**. På *"hinner inte växa"* sjunker de nafsade plantorna ihop', s: { vy: 'fagelpar2', leo: null, rest: 0 } },
  { id: '18b', d: 2.6, plats: 'Leopardens ansikte', ljud: [LEO('ledsen', 0.4)], ljudtext: 'leo-ledsen', bild: 'Leoparden med sänkta öron och ledsen mun', s: { vy: 'ansikte', leo: leo('ledsen') } },
  { id: '19', d: 0.4 + L('19') + 1.9, plats: 'Leoparden, närbild', malin: [M('19', 0.4)], ljud: [LEO('undrar', 0.4 + L('19') + 0.3)], ljudtext: 'leo-undrar', bild: 'Leoparden lutar huvudet och tittar på oss', s: { vy: 'nara', leo: leo('undrar') } },
  { id: '20', d: 0.5 + L('20') + GISS, plats: 'Bakom raden', malin: [M('20', 0.5)], ljud: [['krita-ritar/krita-ritar-2', 0, 0.45], ['krita-ritar/krita-ritar-3', 2.6, 0.45]], ljudtext: 'krita-ritar × 2', bild: 'Kritan ritar den stora hatten, huvudet och de raka armarna. **Gisspaus 3 s**', s: { vy: 'ritar', skr: 'kontur', kritan: 'skr', leo: null, nafs: 0 } },
  { id: '21', d: 1.0 + L('21') + GLES, plats: 'Fågelskrämman', malin: [M('21', 1.0)], ljud: [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.8, 0.35]], ljudtext: 'glitter, pop', bild: 'Fågelskrämman fylls i och får sitt glada ansikte', s: { vy: 'skramma', skr: 'ja', kritan: '' } },
  { id: '22', d: 0.3 + L('22') + 1.6, plats: 'Leoparden, närbild', malin: [M('22', 0.3)], ljud: [[S + '2b', 0.3 + L('22') + 0.2, 0.8]], ljudtext: 'spinn-gullig-2b', bild: 'Leoparden nickar', s: { vy: 'nara', leo: leo('glad') } },
  { id: '22b', d: 2.4, plats: 'Fågelskrämman och leoparden', ljud: [['duns/duns-2', 0.9, 0.45]], ljudtext: 'duns, mjukt', bild: 'Leoparden trycker ner stången bakom raden, den vickar och står', s: { vy: 'jaga', leo: leo('ga', 0.0, 0.01) } },
  { id: '23', d: 2.9 + L('23') + 1.6, plats: 'Odlingen, helbild', malin: [M('23', 2.9)], ljud: [...TASS(0.1, 0.5), ['vingflax/vingflax-4', 0.9, 0.6], ['vingflax/vingflax-2', 1.1, 0.4], ['fagel-pip/fagel-pip-3', 1.8, 0.6], LEO('stolt', 2.9 + L('23') + 0.1)], ljudtext: 'tass, vingflax, fagel-pip, leo-stolt', bild: 'Fåglarna flyger ner, ser fågelskrämman, bromsar och vänder upp i trädet **först**', s: { vy: 'bromsa', leo: leo('vand', -0.1), fagel: ['fagel-stannar', 0.47, 0.06, 0.34, -1] } },
  { id: '24', d: 2.9 + L('24') + GLES, plats: 'Grenen, närbild', malin: [M('24', 2.9)], ljud: [['kurr/kurr-1-ljus', 0.3, 0.6], ['kurr/kurr-1-ljus', 1.2, 0.45], ['fagel-pip/fagel-pip-2', 2.1, 0.4]], ljudtext: 'kurr-1-ljus, fagel-pip lågt', bild: 'Magarna kurrar **först**, en i taget', s: { vy: 'gren', fagel: GR('sitter') } },
  { id: '25', d: 0.5 + L('25') + GISS, plats: 'Grenen', malin: [M('25', 0.5)], ljud: [['krita-ritar/krita-ritar-4', 0, 0.45], ['krita-ritar/krita-ritar-2', 1.7, 0.45]], ljudtext: 'krita-ritar × 2', bild: 'Kritan ritar en talgboll som hänger i grenen: konturen, nätet och snöret. **Gisspaus 3 s**', s: { vy: 'pase', pase: 'kontur', kritan: 'pase' } },
  { id: '26', d: 0.9 + L('26') + GLES, plats: 'Talgbollen', malin: [M('26', 0.9)], ljud: [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.7, 0.35]], ljudtext: 'glitter, pop', bild: 'Talgbollen fylls i och gungar', s: { pase: 'ja', kritan: '', fagel: GR('piper') } },
  { id: '27', d: 2.6 + L('27') + 0.8, plats: 'Talgbollen, närbild', malin: [M('27', 2.6)], ljud: [['vingflax/vingflax-2', 0.1, 0.4], PICK(1.15), ['vingflax/vingflax-1', 1.25, 0.35], PICK(1.75), PICK(2.35), ['vingflax/vingflax-2', 4.1, 0.2], ['fagel-pip/fagel-pip-6', 2.6 + L('27') + 0.1, 0.5]], ljudtext: 'vingflax lågt × 3, pick × 3, fagel-pip', bild: 'Den röda fågeln flyger till talgbollen, sedan den blå till andra sidan, båda pickar frön **först**. Den röda flyger upp på grenen och piper nöjt', s: { vy: 'pase', fagel: GR('ater') } },
  { id: '27b', d: 1.9, plats: 'Leoparden, halvbild', ljud: [LEO('fniss', 0.2)], ljudtext: 'leo-fniss', bild: 'Leoparden ser det och skuttar till', s: { vy: 'halv', leo: leo('glad') } },
  { id: '28', d: 2.3 + L('28') + 2.6, plats: 'Helbild, kväll', malin: [M('28', 2.3)], ljud: [['gaspning/gaspning-2', 0.9, 0.7], ...TASS(2.3 + L('28') + 0.4, 2.3 + L('28') + 0.8, 2.3 + L('28') + 1.2)], ljudtext: 'gaspning, tass', bild: 'Solen sjunker **först**. Leoparden gäspar, vinkar och går ut', s: { vy: 'hel', ljus: 'kvall', leo: leo('gaspar'), fagel: GR('sitter'), jord: 'torr' } },
  { id: '28b', d: 4.6, plats: 'Odlingen, natt', ljud: [['syrsor/syrsor-1', 0, 0.2, { langd: 6.6, fade: 2.8, fadeIn: 0.8 }], ...[0, 1, 2, 3, 4].map(i => ['pop/pop-1', 1.0 + 0.6 * i, 0.22])], ljudtext: 'syrsor lågt (tonas ut när solen går upp), pop × 5 mjukt', bild: '**Utan ord:** månen lyser, blasten växer, de orange axlarna kommer upp ur jorden. Fågeln sover på grenen', s: { ljus: 'natt', leo: null, fagel: GR('sover'), stora: 1, vy: 'natt' } },
  { id: '29', d: 2.3 + L('29') + 2.5, plats: 'Helbild, morgon', malin: [M('29', 2.3)], ljud: [['fagelsang/fagelsang-1', 0, 0.22], ...TASS(1.0, 1.4, 1.8), LEO('glad', 2.3 + L('29') + 0.1, 0.6)], ljudtext: 'fagelsang, tass, leo-glad', bild: 'Solen går upp **först**. Leoparden kommer in från vänster och sträcker på sig', s: { vy: 'hel', ljus: 'dag', leo: leo('hej', -0.42), fagel: GR('sitter'), verktyg: 0 } },
  { id: '30', d: 1.5, plats: 'Leopardens ansikte', ljud: [LEO('oj', 0.3)], ljudtext: 'leo-oj', bild: 'Leoparden ser raden, stannar, stora ögon', s: { vy: 'ansikte', leo: leo('oj', -0.28) } },
  { id: '30x', d: 0.3 + L('30') + 1.3, plats: 'De stora morötterna', malin: [M('30', 0.3)], ljud: [['prassel-gras/prassel-gras-1', 0.1, 0.35]], ljudtext: 'prassel-gras', bild: 'De stora morötterna i jorden, blasten vajar', s: { vy: 'stora' } },
  { id: '31', d: 2.3 + L('31') + GLES, plats: 'Kärran och odlingen', malin: [M('31', 2.3)], ljud: [['skottkarra/skottkarra-2', 0.3, 0.5]], ljudtext: 'skottkarra-2', bild: 'Leoparden ställer den tomma kärran vid odlingen', s: { vy: 'skord1', karra: LASSX, leo: leo('star', -0.26, 0.24) } },
  { id: '32', d: 1.0 + L('32') + GLES, plats: 'Den första moroten', malin: [M('32', 1.0)], ljud: [LEO('tar-i', 0.05, 0.55), ['plupp/plupp-2', 1.0 + ORD32.upp + 0.1, 0.6], ['landa-mjuk/landa-mjuk-3', 1.0 + ORD32.ner + 0.35, 0.45]], ljudtext: 'leo-tar-i, plupp, landa-mjuk', bild: 'Tar i, drar upp moroten på *"upp"*, lägger den i kärran på *"ner"*', s: { leo: DRA(0), skordade: 1 } },
  { id: '32b', d: 1.0 + L('32') + GLES, plats: 'Den andra moroten', malin: [M('32', 1.0)], ljud: [LEO('tar-i', 0.05, 0.5), ['plupp/plupp-2', 1.0 + ORD32.upp + 0.1, 0.6], ['landa-mjuk/landa-mjuk-3', 1.0 + ORD32.ner + 0.35, 0.45]], ljudtext: 'leo-tar-i, plupp, landa-mjuk', bild: 'Samma med den andra', s: { leo: DRA(1), skordade: 2, lass: 1 } },
  ...[2, 3, 4].map(i => ({ id: '32c' + (i - 1), d: 1.3, plats: `Morot ${i + 1}`, ljud: [[`plupp/plupp-${i}`, 0.3, 0.6], ['landa-mjuk/landa-mjuk-3', 0.95, 0.4]], ljudtext: 'plupp, landa-mjuk', bild: '**Utan ord,** snabbare', s: { vy: 'skord', leo: DRA(i), skordade: i + 1, lass: i } })),
  { id: '33', d: 0.8 + L('33') + 1.6, plats: 'Kärran, närbild', malin: [M('33', 0.8)], ljud: [['tindra/tindra-3', 0.1, 0.5], LEO('glad', 0.8 + L('33') + 0.1, 0.6)], ljudtext: 'tindra, leo-glad', bild: 'Kärran är full, blasten hänger över kanten', s: { vy: 'lass', leo: leo('glad', -0.2, 0.2), lass: 5, jord: 'torr' } },
  { id: '34', d: 0.4 + L('34') + GLES, plats: 'Kärran, närbild', malin: [M('34', 0.4)], ljud: TAL.map(o => ['pop/pop-1', 0.4 + o, 0.3]), ljudtext: 'pop × 5', bild: 'Morötterna skuttar till på sitt tal, siffrorna 1–5', s: { siffror: 5 } },
  { id: '35', d: 0.6 + L('35') + GLES, plats: 'Helbild', malin: [M('35', 0.6)], ljud: [['fagel-pip/fagel-pip-6', 0.6 + L('35') + 0.2, 0.5]], ljudtext: 'fagel-pip', bild: 'Allt i solen, fågeln pickar i trädet', s: { vy: 'hel', siffror: 0, leo: leo('glad', -0.22), fagel: GR('ater') } },
  { id: '36', d: 1.6 + L('36') + 1.9, plats: 'Leoparden, halvbild', malin: [M('36', 1.6)], ljud: [[S + '7', 0.0, 0.8], LEO('stolt', 1.6 + L('36') + 0.2)], ljudtext: 'spinn-gullig-7, leo-stolt', bild: 'Leoparden pratar **först**. *Pausen:* nick och spinn', s: { vy: 'halv', leo: leo('star', -0.22) } },
  { id: '37', d: 0.3 + L('37') + 1.7, plats: 'Leoparden och kärran', malin: [M('37', 0.3)], ljud: [['skottkarra/skottkarra-2', 0.3 + L('37'), 0.5]], ljudtext: 'skottkarra-2', bild: 'Leoparden lyfter handtagen', s: { vy: 'skord', leo: leo('vand', -0.28) } },
  { id: '38', d: 0.5 + L('38') + 0.8, plats: 'Kameran glider ut', malin: [M('38', 0.5)], ljud: [['vingflax/vingflax-1', 0.35, 0.2]], ljudtext: 'vingflax lågt', bild: 'Hela uppslaget, den blå fågeln flyger ner till talgbollen', s: { vy: 'ut', leo: leo('star', -0.24) } },
  { id: '39', d: 0.3 + L('39') + 0.8, plats: 'Fågelskrämman', malin: [M('39', 0.3)], ljud: [['glimt/glimt-1', 0.1, 0.4]], ljudtext: 'glimt', bild: 'Fågelskrämman vickar på hatten', s: { vy: 'skramma', leo: null } },
  { id: '40', d: 0.3 + L('40') + 1.2, plats: 'Grenen', malin: [M('40', 0.3)], ljud: [['vingflax/vingflax-2', 0.3, 0.2], ['fagel-pip/fagel-pip-6', 0.3 + L('40') + 0.1, 0.6], ['fagel-pip/fagel-pip-1', 0.3 + L('40') + 0.5, 0.4]], ljudtext: 'vingflax lågt, fagel-pip × 2', bild: 'Den blå fågeln flyger upp på grenen, båda piper och vinkar med vingarna', s: { vy: 'pase', fagel: GR('piper') } },
  { id: '41', d: 0.6 + L('41') + 2.4, plats: 'Leoparden, halvbild', malin: [M('41', 0.6)], ljud: [[S + (PL || DE ? '7' : '8c'), 0.6 + L('41') + 0.2, 0.8]], ljudtext: 'spinn-gullig-8c (hej då); PL och DE: spinn-gullig-7, 8c säger "Hej då!" på svenska (whisper 2026-12-16)', bild: 'Leoparden vinkar hej då', s: { vy: 'halv', leo: leo('hej', -0.24) } },
  { id: '42', d: 7.75, plats: 'Boken stängs', ljud: [['prassel-tyg/prassel-tyg-1', 0.8, 0.5], ['landa-mjuk/landa-mjuk-1', 1.3, 0.35], ...[1, 2, 3].map(i => [`hopp-mjuk/hopp-mjuk-${i}`, 1.8 + 0.45 * i, 0.35]), [S + '7', 3.7, 0.8]],
    ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', bild: 'Som 077: korten ner, pärmen stängs, leoparden skuttar in framför boken och vinkar, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, leo: null, fagel: null } },
];
// ENG: bara engelska (inte tyska och polska): 0,6 s extra luft bara där Shannys replik är kortare än Malins (som 077), 2026-12-23
if (ENG) for (const r of RADER) { r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1]) ? 0.6 : 0;
  r.ljud = r.ljud?.map(([f, ...v]) => [f === S + '8c' ? 'spinn-gullig-en/spinn-gullig-8c' : f, ...v]); }   // "Bye-bye!"
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
