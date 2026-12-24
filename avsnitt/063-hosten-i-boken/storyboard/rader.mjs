// Storyboardens rader för 063 Hösten i boken: en stillbild per uppslag i manus.md (förlaga: 062 rader.mjs).
// bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna i three.js-boken (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, sekunder in i bilden]]. ljud = [[fil under assets/ljud/effekter/ (utan .m4a), s in, volym?]].
// s = bildens läge i boken (scen.js läser det).
//
// Malins repliker, uppmätta (ffprobe, filernas längd ur dela-tagning.py). Tagning 1 + omtagningen av 07, 08, 11, 28, 30 (grind 3 godkänd 2026-11-27).
import { ROST_EN } from './rost-en.mjs';
import { ROST_DE } from './rost-de.mjs';
import { ROST_PL } from './rost-pl.mjs';
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur en/rost.txt, längderna i rost-en.mjs (verktyg/rost-en.py), 2026-12-04
// DE: tyska (?de, DE=1), Mamas repliker ur de/rost.txt, längderna i rost-de.mjs (verktyg/rost-en.py … de), 2026-12-13. EN är sann även för tyska: samma
// pauser som engelskan. Den strukna repliken (35) har längd 0 och spelas inte (uppslag.js).
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias repliker ur pl/rost.txt, längderna i rost-pl.mjs (verktyg/rost-en.py … pl), 2026-12-24. EN är sann även för polska.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || (typeof location !== 'undefined' ? new URLSearchParams(location.search).has('en') : process.env.EN === '1');
export const UPPSKATTAD = false;
const ROST_SV = [
  ['01-titta-en-bok', 1.78, 'Titta! En bok.'],
  ['02-host-i-boken', 2.27, 'Oj! Det är höst i boken!'],
  ['03-titta-tradet', 1.48, 'Titta, trädet.'],   // feedback 27/11: eken är grön från början, "Men var är löven?" klippt bort (originalet 03-var-ar-loven ligger kvar)
  ['04-kritan-ritar', 1.44, 'Kritan ritar …'],
  ['05-vad-blir-det', 0.86, 'Vad blir det nu?'],
  ['06-oj-ett-lov', 1.65, 'Oj! Ett löv!'],
  ['07-sa-manga-lov', 1.84, 'Så många löv.'],
  ['08-roda-och-gula', 2.68, 'På hösten blir löven röda och gula.'],
  ['09-faller-ner', 3.75, 'Och sedan faller de ner … sakta, sakta.'],
  ['10-hej-raven', 2.03, 'Hej, räven! Hej, hej!'],
  ['11-nu-ar-det-host', 1.79, 'Räven, nu är det höst.'],
  ['12-nu-blaser-det', 1.93, 'Oj! Nu blåser det!'],
  ['13-brr-fryser', 2.39, 'Brr. Räven fryser.'],
  ['14-vad-gor-vi-nu', 1.98, 'Hm … vad gör vi nu?'],
  ['15-kritan-ritar-varmt', 2.87, 'Titta, kritan ritar något varmt …'],
  ['16-vad-blir-det-2', 0.77, 'Vad blir det?'],
  ['17-en-halsduk-varsagod', 3.19, 'En halsduk! Varsågod, räven.'],
  ['18-tack-kritan', 1.14, 'Tack, kritan!'],
  ['19-tar-pa-halsduken', 3.05, 'Räven tar på sig halsduken. Så där.'],
  ['20-mjuk-och-varm', 2.01, 'Är halsduken mjuk och varm?'],
  ['21-kall-och-varm', 4.37, 'Mmm. Vinden är kall, men halsduken är varm.'],
  ['22-en-lovhog', 2.51, 'Titta, en stor lövhög.'],
  ['23-hoppa-i-loven', 1.50, 'Ska du hoppa i löven?'],
  ['24-bra-ide', 1.52, 'Ja, bra idé!'],
  ['25-hopp', 0.67, 'Hopp!'],
  ['26-en-gang-till', 2.33, 'En gång till … hopp!'],
  ['27-lov-pa-huvudet', 2.57, 'Ha ha, löv på huvudet.'],
  ['28-vad-mer-finns', 1.48, 'Vad mer finns på hösten?'],
  ['29-ser-du-lov', 1.89, 'Ser du några löv på marken?'],
  ['30-ett-rott-lov', 1.04, 'Ett rött löv.'],
  ['31-ett-gult-lov', 1.26, 'Ett gult löv.'],
  ['32-ett-brunt-lov', 1.33, 'Och ett brunt löv.'],
  ['33-ser-du-ekollonen', 1.40, 'Och ser du ekollonen?'],
  ['34-vi-raknar-snabb', 5.47, 'Där är ekollonen. Vi räknar. Ett … två … tre.'],
  ['35-vad-fina-ekollon', 1.61, 'Vad fina ekollon.'],
  ['36-luktar-skog', 2.29, 'Mmm … de luktar skog.'],
  ['37-ekorren-samlar', 4.17, 'Ekorren tycker om ekollon. Den samlar dem till vintern.'],
  ['38-hej-ekorren', 4.49, 'Titta, där är den ju! Hej, ekorren! Hej, hej!'],
  ['39-vad-vaxer-dar', 1.9, 'Titta, vad växer där?'],
  ['40-en-svamp', 4.16, 'En svamp! En röd svamp med vita prickar.'],
  ['41-giftig', 2.92, 'Den är giftig. Den ska man inte äta.'],
  ['42-titta-pa-den', 1.72, 'Men man kan titta på den.'],
  ['43-fin-hostdag', 2.03, 'Var det en fin höstdag, räven?'],
  ['44-hej-da-raven', 1.08, 'Hej då, räven!'],
  ['45-hej-da-ekorren', 1.25, 'Hej då, ekorren!'],
  ['46-hej-da-loven', 1.23, 'Hej då, löven!'],
  ['47-hej-da-lovhogen', 1.47, 'Hej då, lövhögen!'],
  ['48-hej-da-svampen', 1.46, 'Hej då, svampen!'],
  ['49-vi-ses-snart', 3.07, 'Hej då! Vi ses snart!'],
  // regndelen (Sanna 28/11 "some other fall sign such as light rain falling and hopping in water puddle", "Ja, med stövlar"): Sannas v4-tagning
  ['50-droppe-pa-nosen', 2.20, 'Oj! En droppe på nosen!'],
  ['51-nu-regnar-det', 3.02, 'Nu regnar det. Dropp, dropp, dropp.'],
  ['52-tycker-du-om-regn', 2.00, 'Räven, tycker du om regn?'],
  ['53-tassarna-blota', 2.38, 'Oj, nu blir tassarna blöta.'],
  ['54-kritan-ritar-gult', 2.69, 'Titta, nu ritar kritan något gult …'],
  ['55-gula-stovlar', 2.54, 'Gula stövlar! Varsågod, räven.'],
  ['56-en-stovel-pa', 3.34, 'En stövel på … och en stövel till. Så där.'],
  ['57-en-vattenpol', 1.98, 'Titta, en vattenpöl!'],
  ['58-hoppa-i-vattenpolen', 1.58, 'Ska du hoppa i vattenpölen?'],
  ['59-hopp-plask', 2.62, 'En gång till … hopp … plask!'],
  ['60-vad-det-skvatter', 1.84, 'Ha ha, vad det skvätter!'],
  ['61-nu-slutar-regnet', 3.22, 'Nu slutar regnet. Titta, där kommer solen.'],
  ['62-hej-da-vattenpolen', 1.51, 'Hej då, vattenpölen!'],
  ['63-hopp-plask-1', 1.27, 'Hopp … plask!'],   // 062:s tagning av samma replik
  // hej då efter det gemensamma receptet (Sanna 2026-12-02, mix 7): v4, rad 63-slut-1 … 9 i produktion/ljud-original/roster/slut-1202/rost.txt
  ['64-rolig-hostdag', 2.38, 'Åh, vilken rolig höstdag!'],
  ['65-sova-i-lovhogen', 3.53, 'Vad sa du, räven? Ska du sova i lövhögen nu?'],
  ['66-later-mysigt', 2.20, 'Ja, det låter mysigt!'],
  ['67-da-sager-vi-hejda', 1.48, 'Då säger vi hej då.'],
  ['68-hejda-ekorren', 1.50, 'Hej då, ekorren!'],
  ['69-hejda-loven', 1.67, 'Hej då, löven!'],
  ['70-hejda-svampen', 1.68, 'Hej då, svampen!'],
  ['71-hejda-vattenpolen', 1.82, 'Hej då, vattenpölen!'],
  ['72-och-hejda-raven', 2.21, 'Och hej då, räven! Vi ses!'],
];
export const ROST = DE || PL ? ROST_SV.map((r, i) => (PL ? ROST_PL : ROST_DE)[i + 1] ?? [r[0], 0, '']) : EN ? ROST_SV.map((r, i) => ROST_EN[i + 1] ?? r) : ROST_SV;
export const L = n => ROST[n - 1][1];

// Alla tider inne i en replik (s in i röstfilen), svenska (Malin, uppmätta 27–30/11) och engelska (Shanny, whisper -ml 1 + energi, 2026-12-04).
// Scenen (boken.js) läser bara ORD. lov: "löv" (rad 07). sadar: "Så där"/"There!" (19). hopp: "hopp"/"jump" börjar, slutar (26).
// rakna: "Ett … två … tre" (34). hejEkorre: "Hej, ekorren"/"Hello" (38), vink: räven vinkar. svamp: "svamp" (40). stovel: "på"/"on" och
// "till"/"more" (56). plask63/plask59: hoppet lyfter och landar på "plask"/"splash". sol: solen börjar, uppe på "Titta"/"Look", glitter (61).
// hogIn: rad 23c hade fast längd för Malins "Ja, det låter mysigt!" (räven går och hoppar i högen efter repliken).
// de: Mamas filer, verktyg/qa-uttal.py (fonem för fonem) 2026-12-13: "Blätter", "so", "hüpf", "Eins zwei drei", "Hallo", "Pilz", "Stiefel" och "einer", "platsch", "Schau mal"
// pl: Julias filer, silencedetect −35 dB + whisper -ml 1, 2026-12-24: "listków", "już", "hop", "Jeden dwa trzy", "Cześć", "Grzybek", "kaloszek" och "drugi", "chlup", "Patrz"
export const ORD = PL
  ? { lov: 0.85, sadar: 1.60, hopp: [1.37, 1.90], rakna: [1.23, 2.09, 2.90], hejEkorre: 1.55, vink: 1.2, svamp: 0.1, stovel: [0.45, 1.62],
      plask63: [0.09, 0.65], plask59: [1.07, 1.70], sol: [0.6, 1.4, 2.0], hogIn: 4.0 }
  : DE
  ? { lov: 1.18, sadar: 1.86, hopp: [0.98, 1.50], rakna: [1.16, 2.04, 2.82], hejEkorre: 1.98, vink: 1.6, svamp: 0.38, stovel: [0.72, 1.90],
      plask63: [0.12, 0.76], plask59: [1.08, 1.70], sol: [0.9, 1.8, 2.4], hogIn: 4.0 }
  : EN
  ? { lov: 0.8, sadar: 2.0, hopp: [1.14, 1.85], rakna: [2.57, 3.54, 4.41], hejEkorre: 3.1, vink: 1.85, svamp: 0.2, stovel: [0.95, 2.5],
      plask63: [0.17, 0.75], plask59: [1.54, 2.14], sol: [0.84, 2.24, 3.3], hogIn: 4.0 }   // "Yes! That sounds cozy!" 2,3 s som Malins, 23c oförändrad
  : { lov: 0.9, sadar: 2.37, hopp: [1.25, 1.85], rakna: [3.08, 4.01, 4.94], hejEkorre: 3.0, vink: 2.0, svamp: 0.45, stovel: [0.72, 2.25],
      plask63: [0.07, 0.64], plask59: [1.28, 1.88], sol: [0.7, 2.1, 2.2], hogIn: 4.0 };

// EN (QA 5/12): rav-fniss-2 och -3 hörs som "bye-bye"/"hej hej" i whisper, så engelska tar 4 och 1 i r8 och r8c.
// Rävens röst (grind 4): familjen rav-gullig 1–8 med b–d-varianter och rav-fniss, valen i manus.md (aldrig samma två gånger i rad)
const R = (v, o) => ['rav-gullig/rav-gullig-' + v, o];
// hej då (2/12): räven pratar PRAT s före Malins fråga, gäspar och nickar (GASP); går till högen och hoppar i (23c: steg 1,0–2,2, en kort
// huk, hoppet HOG_HOPP); vinkar VINK_EFTER s efter repliken och lägger sig sedan på sidan i högen (LAGG, riggens laggaSig)
export const PRAT = 1.0, GASP = 0.3 + 1.7 + 1.0, HOG_HOPP = [2.8, 3.5], HOG_IN = 4.0, VINK_EFTER = 0.5, LAGG = 3.4;
const SVAR = 1.6;   // rävens svar i pausen mellan Malins fråga och hennes reaktion (som 062)
const GISS = 3.0;   // gisspausen och tittpausen (manus: alltid 3 s)
const P5 = EN ? 0.6 : 0.3, P19 = EN ? 0.6 : 0.5, P22 = EN ? 0.6 : 0.4;   // EN: minst 0,6 s mellan Shannys repliker i samma rad (QA 5/12: 0,3/0,5/0,4 s var för tätt)
// QA 29/11 (visa, vänta, säg; som 062:s UPP15): ansatsen före hoppen i högen (16) och pölen (r8) är egen tid i raden, droppen på nosen
// landar DR1 s in i rad r1 och Malin väntar 0,95 s (chock och paus). Kritans teckningar är klara 0,5 s före namnet (FYLLD).
export const UPP16 = 1.3, UPPR8 = 1.3, DR1 = 1.15, FYLLD = 1.1;

// Lägena. Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// ek: kal | host. lov: nej | kontur | ja (kritans löv på grenen). rav: nere | uppe; plats: mitt | hog (i lövhögen) | framfor-hog | ekollon.
// halsduk: nej | kontur | kort | pa. ekorre: nere | svans | uppe. svamp: nere | halv | uppe. falla: löv i luften. yra: lövyran ur högen.
const START = { vy: 'bord', parm: 0, kort: 0, ek: 'kal', lov: 'nej', rav: 'nere', plats: 'mitt', halsduk: 'nej', ekorre: 'nere', svamp: 'nere',
  kritan: false, falla: 0, vind: false, puff: false, yra: false, huvudlov: false, glimt: null };

export const RADER = [
  { id: '00', d: 1.0, plats: 'Logga', bild: 'Lilla Kritans logotyp, 1 s', ljudtext: '–', s: { ...START, vy: 'logga' } },

  // --- Boken öppnas, trädet är kalt ---
  { id: '01a', d: 0.3 + L(1) + 0.3, plats: 'Skrivbordet, helbild', malin: [[1, 0.3]], ljud: [['skogsljud/skogsljud-1', 0, 0.25], ['glimt/glimt-1', 0.2]],
    bild: 'Den stängda bruna boken med det orange lövets siluett, kameran driver mot den', ljudtext: 'skogsljud lågt, glimt', s: { ...START } },
  { id: '01b', d: 0.5 + L(2) + 0.4, plats: 'Skrivbordet, kameran börjar glida in', malin: [[2, 0.5]], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6]],
    bild: 'Pärmen slås upp med den svala höst-himlen, korten fälls upp. **Eken är grön (sommar).** Räven, ekorren och svampen ligger kvar nedfällda', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '02', d: 0.4 + L(3) + 1.0, plats: 'Eken, halvbild', malin: [[3, 0.2]],
    bild: 'Kameran har glidit in mot den gröna eken och stannar. Molnen glider', ljudtext: '–', s: { vy: 'ek' } },
  { id: '03', d: 0.4 + L(4) + 0.6 + L(5) + GISS, plats: 'Ekens gren, närbild', malin: [[4, 0.4], [5, 0.4 + L(4) + 0.6]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: 'Kritan ritar det orange lövets kontur på en gren, sedan skaftet och nerverna. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'gren', lov: 'kontur', kritan: true } },
  { id: '04', d: 1.0 + L(6) + 0.8, plats: 'Ekens gren, närbild', malin: [[6, 1.0]], ljud: [['glitter/glitter-1', 0.1]],
    bild: 'Lövet fylls i inifrån och glimtar. Barnet hinner se det (0,4 s) före *"Oj! Ett löv!"*. Kronan börjar färgas runt lövet i slutet', ljudtext: 'glitter', s: { lov: 'ja', kritan: false } },
  { id: '05', d: 0.4 + L(7) + P5 + L(8) + 0.6, plats: 'Eken, kameran glider ut till halvbild', malin: [[7, 0.4], [8, 0.4 + L(7) + P5]], ljud: [['tindra/tindra-2', 0.4 + ORD.lov]],
    bild: 'På *"Så många löv"* växer kronan ut från det ritade lövet: eken fylls av orange, röda och gula löv', ljudtext: 'tindra mjukt på "löv"', s: { vy: 'ek', ek: 'host' } },
  { id: '06', d: 0.3 + L(9) + 0.8, plats: 'Eken, halvbild', malin: [[9, 0.3]], ljud: [['prassel-lov/prassel-lov-1', 0.4, 0.4]],
    bild: 'Ett löv lossnar ur kronan och singlar sakta ner till marken, sedan ett till', ljudtext: 'prassel-lov svagt', s: { falla: 2 } },

  // --- Hej, räven ---
  { id: '07', d: 3.1 + L(10) + 1.2, plats: 'Rävens plats, halvbild', malin: [[10, 3.1]], ljud: [R(1, 3.1 + L(10) + 0.2)],   // stegljuden (lövprassel per steg) räknas ur gången i boken.js
    bild: 'Räven går lugnt in i bilden från vänster på löven (6 steg, ca 2,4 s), stannar mitt fram med en liten sättning, tittar sig omkring och sedan glad på oss. Hej 0,55 s efter att den stannat, sedan vinkar räven, svansen viftar (Sanna 28/11: samma entré i alla bokavsnitt)', ljudtext: 'lövprassel per steg, rav-gullig-1 (hej)', s: { vy: 'halv', rav: 'uppe', falla: 1 } },
  { id: '07b', d: 0.2 + L(11) + SVAR, plats: 'Rävens plats, halvbild', malin: [[11, 0.2]], ljud: [R('2', 0.2 + L(11) + 0.2)],
    bild: 'Räven tittar upp på ett fallande löv och följer det med blicken ner till marken. Pausen: förtjust', ljudtext: 'rav-gullig-2 (förtjust)', s: {} },

  // --- Det blåser, räven fryser ---
  { id: '08', d: 0.3 + L(12) + 1.0, plats: 'Uppslaget, bred', malin: [[12, 0.3]], ljud: [['vind-host/vind-host-1', 0.3, 0.4, { langd: 6.5, fade: 2.0 }], ['prassel-lov/prassel-lov-1', 0.9, 0.5]],
    bild: 'På *"blåser"*: vita vindkrumelurer över bilden, fler löv i luften, molnen fortare. Rävens öron fladdrar bakåt, den blundar och lutar sig bakåt', ljudtext: 'vind-host, prassel-lov', s: { vy: 'bred', vind: true, falla: 5 } },
  { id: '09', d: 0.4 + L(13) + 1.4, plats: 'Räven, närbild', malin: [[13, 0.4]], ljud: [R('6', 0.4 + L(13) + 0.2)],
    bild: 'Räven darrar lätt, armarna in mot magen, svansen runt benen, en liten andningspuff vid nosen. Besvärad, inte ledsen', ljudtext: 'rav-gullig-6 (frusen)', s: { vy: 'nara', vind: false, falla: 1, puff: true } },
  { id: '09b', d: 0.3 + L(14) + 0.9, plats: 'Räven, närbild', malin: [[14, 0.3]], ljud: [R('5', 0.3 + L(14) + 0.2)],
    bild: 'Räven tittar på oss', ljudtext: 'rav-gullig-5 (nyfiken)', s: { puff: false } },
  { id: '10', d: 0.4 + L(15) + 0.6 + L(16) + GISS, plats: 'Gräset bredvid räven, nära', malin: [[15, 0.4], [16, 0.4 + L(15) + 0.6]], ljud: [['krita-ritar/krita-ritar-2', 0.2]],
    bild: 'Kritan ritar halsdukens kontur stående mot kameran bredvid räven, sedan ränderna och tofsarna. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'halsduk', halsduk: 'kontur', kritan: true } },
  { id: '11', d: FYLLD + L(17) + 1.2, plats: 'Gräset bredvid räven, nära', malin: [[17, FYLLD]], ljud: [['glitter/glitter-2', 0.1], ['pop/pop-3', 0.6], R('2b', FYLLD + L(17) + 0.2)],
    bild: 'Halsduken fylls i, grön och gul, och står upprätt med ett pop och en liten studs. Räven ser den, stora glada ögon, sedan *"En halsduk!"*', ljudtext: 'glitter, pop, rav-gullig-2b', s: { halsduk: 'kort', kritan: false } },
  { id: '12', d: 0.3 + L(18) + 0.9, plats: 'Räven, närbild', malin: [[18, 0.3]], ljud: [R('7', 0.3 + L(18) + 0.2)],
    bild: 'Räven nickar', ljudtext: 'rav-gullig-7 (pratar)', s: { vy: 'nara' } },
  { id: '13', d: 0.6 + L(19) + 0.8, plats: 'Rävens plats, halvbild', malin: [[19, 0.6]], ljud: [['swoosh/swoosh-1', 0.1], ['prassel-tyg/prassel-tyg-1', 0.6 + ORD.sadar + 0.03, 0.5]],
    bild: 'Halsduken glider sakta i en båge till räven och lägger sig runt halsen, räven lyfter tassarna mot halsen och tar emot den. Darrandet slutar och tassarna sänks på *"Så där"*', ljudtext: 'swoosh mjukt, prassel-tyg', s: { vy: 'halv', halsduk: 'pa' } },
  { id: '13b', d: 0.2 + L(20) + SVAR + L(21) + 0.8, plats: 'Räven, närbild', malin: [[20, 0.2], [21, 0.2 + L(20) + SVAR]], ljud: [R('4', 0.2 + L(20) + 0.2), ['vind-host/vind-host-1', 0.2 + L(20) + SVAR + 0.8, 0.25, { langd: 6.0, fade: 2.0 }]],
    bild: 'Räven trycker nosen ner i halsduken och blundar. Pausen: mysig suck. En svag vindkrumelur glider förbi, räven sitter kvar varm', ljudtext: 'rav-gullig-4 (mysig), vind svagt', s: { vy: 'nara' } },

  // --- Lövhögen ---
  { id: '15', d: 0.4 + L(22) + 0.8, plats: 'Lövhögen, halvbild', malin: [[22, 0.4]],
    bild: 'Räven vänder sig mot den stora lövhögen och går fram till den. I slutet petar den i högen med tassen, ett löv lyfter och singlar ner (före frågan)', ljudtext: 'prassel-lov svagt när den petar', ljud: [['prassel-lov/prassel-lov-1', 0.4 + L(22) + 1.0, 0.35]], s: { vy: 'hog' } },
  { id: '15b', d: 0.2 + L(23) + SVAR + L(24) + 0.8, plats: 'Lövhögen, halvbild', malin: [[23, 0.2], [24, 0.2 + L(23) + SVAR]], ljud: [R('2c', 0.2 + L(23) + 0.2)],
    bild: 'Räven tittar på oss. Pausen: förtjust, nick', ljudtext: 'rav-gullig-2c', s: {} },
  { id: '16', d: UPP16 + 0.5 + L(25) + 1.2, plats: 'Lövhögen, halvbild, kameran glider ut med hoppet', malin: [[25, UPP16 + 0.5]], ljud: [['hopp-mjuk/hopp-mjuk-1', 0.3, 0.3], ['hopp-mjuk/hopp-mjuk-1', 0.75, 0.4], ['hopp-mjuk/hopp-mjuk-2', UPP16 + 0.1], ['hostlov/lovhog.mp3', UPP16 + 0.5, 0.6]],
    bild: 'Ansatsen (UPP16): räven tittar på högen, gungar två gånger i knäna med armarna bakåt, hukar djupt och vickar. Kameran står still. Sedan hoppar den lugnt in i lövhögen och kameran glider ut med hoppet. På *"Hopp!"* sjunker den ner mellan högens två halvor, bara huvudet och öronen syns, löven yr upp', ljudtext: 'hopp-mjuk, hostlov', s: { plats: 'hog', yra: true } },
  { id: '16b', d: 0.6 + L(26) + 1.2, plats: 'Lövhögen, halvbild', malin: [[26, 0.6]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.6 + ORD.hopp[0]], ['hostlov/lovhog.mp3', 0.6 + ORD.hopp[1] - 0.05, 0.6]],
    bild: 'En lugn paus, räven reser sig lite på *"En gång till"*, hukar (kort ansats) och hoppar upp ur högen och ner igen på *"hopp"*, löven yr. I slutet hoppar räven ut ur högen och har landat 0,7 s före klippet', ljudtext: 'hopp-mjuk, hostlov', s: {} },
  { id: '17', d: 0.5 + L(27) + 1.2, plats: 'Räven vid högen, närbild', malin: [[27, 0.5]], ljud: [['rav-fniss/rav-fniss-1', 0.5 + L(27) + 0.2]],
    bild: 'Räven står framför högen med tre små löv på huvudet. Den tittar upp mot dem, skakar lugnt, ett faller av', ljudtext: 'rav-fniss', s: { vy: 'nara', plats: 'framfor-hog', yra: false, huvudlov: true } },

  // --- Löven och ekollonen ---
  { id: '18', d: 0.3 + L(28) + 0.8, plats: 'Räven, halvbild', malin: [[28, 0.3]], ljud: [R('5b', 0.3 + L(28) + 0.2)],
    bild: 'Räven tittar runt. Vid stubben syns svampens röda hatt lite över gräset', ljudtext: 'rav-gullig-5b', s: { vy: 'halv', svamp: 'halv' } },
  { id: '19', d: 0.3 + L(29) + GISS, plats: 'Hela uppslaget', malin: [[29, 0.3]],
    bild: 'Hela uppslaget. Barnet tittar (3 s): tre löv ligger på marken, ett vid eken, ett mitt fram, ett vid stubben', ljudtext: 'tyst', s: { vy: 'uppslag' } },
  { id: '19b', d: 0.4 + L(30) + P19 + L(31) + P19 + L(32) + 0.6 + 0.5, plats: 'Hela uppslaget', malin: [[30, 0.4], [31, 0.4 + L(30) + P19], [32, 0.4 + L(30) + P19 + L(31) + P19]],
    ljud: [['glimt/glimt-1', 0.4], ['glimt/glimt-2', 0.4 + L(30) + 0.5], ['glimt/glimt-1', 0.4 + L(30) + 0.5 + L(31) + 0.5 + 0.3]],
    bild: 'Varje löv studsar lugnt och glimtar på sitt färgord: det röda, det gula, det bruna', ljudtext: 'glimt per löv', s: { glimt: 'lov' } },
  { id: '20', d: 0.3 + L(33) + GISS, plats: 'Under eken, halvbild', malin: [[33, 0.3]],
    bild: 'Kameran glider från hela uppslaget ner mot ekollonen under eken. Barnet tittar (3 s)', ljudtext: 'tyst', s: { vy: 'ekmark', glimt: null } },
  { id: '20b', d: 0.4 + L(34) + 0.6 + 0.5, plats: 'Ekollonen, närbild', malin: [[34, 0.4]], ljud: ORD.rakna.map((s, i) => [`glimt/glimt-${1 + i % 2}`, 0.4 + s + 0.07]),
    bild: 'Kameran glider in mot ekollonen på *"Där är ekollonen"*. De glimtar ett i taget på *"Ett … två … tre"*', ljudtext: 'glimt per ekollon', s: { vy: 'ekollon', glimt: 'ekollon' } },
  { id: '21', d: 2.0 + L(35) + 1.0, plats: 'Under eken, halvbild', malin: [[35, 2.0]], ljud: [R('4b', 2.0 + L(35) + 0.2)],
    bild: 'Kameran glider ut igen medan räven går långsamt till ekollonen (riktningsposen, speglas aldrig) och tittar på dem', ljudtext: 'rav-gullig-4b', s: { vy: 'ekmark', plats: 'ekollon', glimt: null } },
  { id: '21b', d: 0.4 + L(36) + 1.2, plats: 'Räven och ekollonen, närbild', malin: [[36, 0.4]], ljud: [['nos/nos-1', 0.75], R('4c', 0.4 + L(36) + 0.2)],
    bild: 'Räven böjer sig ner mot ekollonen, nosen ner, blundar och luktar. Räven hel och ekollonen vid fötterna i bild', ljudtext: 'nos, mysig suck', s: { vy: 'nos' } },
  { id: '21c', d: 0.4 + L(37) + 0.8, plats: 'Ekens stam, halvbild', malin: [[37, 0.4]],
    bild: 'Halvbild mot ekollonen och stammen. Ekorrens svans syns lite bakom stammen. I slutet skuttar ekorren fram bredvid stammen (före *"Titta"*)', ljudtext: 'pop, hopp-mjuk litet', ljud: [], s: { vy: 'stam', ekorre: 'svans' } },
  { id: '21d', d: 0.3 + L(38) + 1.0, plats: 'Ekens stam, halvbild', malin: [[38, 0.3]], ljud: [['hopp-mjuk/hopp-mjuk-4', 0.3 + 0.1, 0.6], ['hopp-mjuk/hopp-mjuk-5', 0.3 + 0.6, 0.6], R('1b', 0.3 + ORD.hejEkorre + 0.2)],
    bild: 'Ekorren har skuttat fram före *"Titta"*, två små skutt fram till ekollonen, den tar ett och skuttar tillbaka. Räven vinkar på *"Hej, ekorren"*', ljudtext: 'pop, hopp-mjuk litet ×2, rav-gullig-1b', s: { ekorre: 'uppe' } },

  // --- Svampen ---
  { id: '22', d: 0.3 + L(39) + GISS, plats: 'Stubben, halvbild', malin: [[39, 0.3]], ljud: [['pop/pop-2', 0.3 + 0.5]],
    bild: 'Halvbild mot svampen (mitt i bild). Svampens röda hatt syns lite över gräset. Barnet gissar (3 s)', ljudtext: 'tyst', s: { vy: 'stubbe' } },
  { id: '22b', d: 0.4 + L(40) + 0.8, plats: 'Stubben, halvbild', malin: [[40, 0.4]], ljud: [['glimt/glimt-2', 0.4 + ORD.svamp + 0.05]],
    bild: 'Svampens kort fälls upp helt på *"svamp"* och studsar lite. Räven går lugnt dit och kameran följer med till räven och svampen', ljudtext: 'pop på "svamp"', s: { svamp: 'uppe', plats: 'svamp' } },
  { id: '22c', d: 0.4 + L(41) + P22 + L(42) + 0.4, plats: 'Räven och svampen, halvbild', malin: [[41, 0.4], [42, 0.4 + L(41) + P22]], ljud: [R('7b', 0.4 + L(41) + P22 + L(42) + 0.2)],
    bild: 'Räven skakar lugnt på huvudet, sedan lutar den sig fram och tittar på svampen med stora ögon. Ingen rädd min', ljudtext: 'rav-gullig-7b', s: { vy: 'rav-svamp' } },

  // --- Regnet, stövlarna och vattenpölen ---
  { id: 'r1', d: DR1 + 0.95 + L(50) + 0.8, plats: 'Räven vid svampen, närbild', malin: [[50, DR1 + 0.95]], ljud: [['regn-droppar/regn-droppar-1-stark', DR1 - 0.05, 0.5, { langd: 1.0, fade: 0.4 }], R('3b', DR1 + 0.95 + L(50) + 0.2)],
    bild: 'En enda stor droppe faller uppifrån (0,8 s), räven tittar upp mot den, den landar på nosen. Räven blinkar till och ser förvånad på droppen som dallrar kvar på nosen medan Malin talar, skakar sedan av den och skrattar (Sanna 30/11). Paus 0,95 s utan ord', ljudtext: 'en droppe, rav-gullig-3b', s: { vy: 'droppe', plats: 'svamp' } },
  { id: 'r2', d: 0.6 + L(51) + 1.1, plats: 'Hela uppslaget', malin: [[51, 0.6]], ljud: [['regn/regn-4', 0, 2.4, { langd: 60, fade: 2.5, loop: true, fadeIn: 2.0 }], ['regn-droppar/regn-droppar-1-stark', 0.2, 0.4]],
    bild: 'Himlen och molnen blir grå, ett lugnt regn faller över uppslaget med små ringar där dropparna landar. Räven går tillbaka till mitten i en båge framför lövhögen', ljudtext: 'regn lågt till rad r9', s: { vy: 'uppslag', plats: 'mitt', regn: true } },   // hela uppslaget: räven syns hela vägen tillbaka (i 'bred' gick den ut ur bild)
  { id: 'r3', d: 0.3 + L(52) + SVAR + 0.2, plats: 'Räven, närbild', malin: [[52, 0.3]], ljud: [R('7d', 0.3 + L(52) + 0.2)],
    bild: 'Räven tittar upp mot dropparna. Pausen: funderar och nickar', ljudtext: 'rav-gullig-7d', s: { vy: 'nara' } },
  { id: 'r3b', d: 1.2 + L(53) + 0.8, plats: 'Rävens plats, halvbild', malin: [[53, 1.2]], ljud: [['regn-droppar/regn-droppar-1-stark', 0.2, 0.35], R('6c', 1.2 + L(53) + 0.2)],
    bild: 'Räven lyfter en tass, sedan den andra, och tittar ner. Små droppar faller av', ljudtext: 'droppar, rav-gullig-6c', s: { vy: 'halv' } },
  { id: 'r4', d: 0.4 + L(54) + 0.6 + L(16) + GISS, plats: 'Gräset bredvid räven, nära', malin: [[54, 0.4], [16, 0.4 + L(54) + 0.6]], ljud: [['krita-ritar/krita-ritar-3', 0.2]],
    bild: 'Kritan ritar stövlarnas konturer, kanterna och sulorna. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'halsduk', kritan: true } },
  { id: 'r5', d: FYLLD + L(55) + 1.0, plats: 'Gräset bredvid räven, nära', malin: [[55, FYLLD]], ljud: [['glitter/glitter-1', 0.1], R('2c', FYLLD + L(55) + 0.2)],
    bild: 'Stövlarna fylls i, gula, och står klara 0,5 s före *"Gula stövlar!"*. Räven blir jätteglad', ljudtext: 'glitter, rav-gullig-2c', s: { kritan: false } },
  { id: 'r5b', d: 0.3 + L(18) + 0.8, plats: 'Räven, närbild', malin: [[18, 0.3]], ljud: [R('7c', 0.3 + L(18) + 0.2)],
    bild: 'Räven nickar', ljudtext: 'rav-gullig-7c', s: { vy: 'nara' } },
  { id: 'r6', d: 0.8 + L(56) + 0.8, plats: 'Gräset bredvid räven, nära', malin: [[56, 0.8]], ljud: [['swoosh/swoosh-1', 0.8 + ORD.stovel[0] - 1.22, 0.5], ['pop/pop-3', 0.8 + ORD.stovel[0] + 0.03, 0.5], ['swoosh/swoosh-1', 0.8 + ORD.stovel[1] - 1.15, 0.5], ['pop/pop-1', 0.8 + ORD.stovel[1] + 0.05, 0.5]],
    bild: 'En stövel i taget glider i en låg båge till rävens fot och sitter på. "Så där": räven tittar ner, jätteglad', ljudtext: 'swoosh, pop ×2', s: { vy: 'halsduk' } },
  { id: 'r7', d: 1.6 + L(57) + 0.8, plats: 'Pölen framför räven', malin: [[57, 1.6]], ljud: [['regn-droppar/regn-droppar-1-stark', 0.1, 0.45], ['glimt/glimt-2', 1.6]],
    bild: 'En vattenpöl växer på marken bredvid räven, dropparna ritar ringar i den. I slutet tar räven ett litet steg fram till kanten och doppar foten i pölen två gånger, det ringar (före frågan)', ljudtext: 'droppar, glimt, plupp ×2', s: { vy: 'pol' } },
  { id: 'r7b', d: 0.3 + L(58) + SVAR + L(24) + 0.6, plats: 'Pölen framför räven', malin: [[58, 0.3], [24, 0.3 + L(58) + SVAR]], ljud: [R('2', 0.3 + L(58) + 0.2)],
    bild: 'Räven tittar på oss. Pausen: förtjust, nick', ljudtext: 'rav-gullig-2', s: { vy: 'pol' } },
  { id: 'r8', d: UPPR8 + L(63) + 1.0, plats: 'Pölen framför räven', malin: [[63, UPPR8]], ljud: [['hopp-mjuk/hopp-mjuk-1', 0.25, 0.3], ['hopp-mjuk/hopp-mjuk-1', 0.7, 0.4], ['hopp-mjuk/hopp-mjuk-2', UPPR8 + 0.05], ['plask/plask-3', UPPR8 + ORD.plask63[1] - 0.02, 0.8], ['plask-stor/plask-stor-3', UPPR8 + ORD.plask63[1] - 0.02, 0.25], [EN ? 'rav-fniss/rav-fniss-4' : 'rav-fniss/rav-fniss-2', UPPR8 + L(63) + 0.3]],
    bild: 'Ansatsen (UPPR8): räven tittar ner i pölen, gungar två gånger i knäna med armarna bakåt och hukar, kameran står still. Sedan hoppar den lugnt i pölen och kameran glider ut lite. På *"plask"* skvätter det runda droppar åt sidorna och ringar växer ut', ljudtext: 'hopp-mjuk, plask, rav-fniss', s: {} },
  { id: 'r8b', d: 0.5 + L(59) + 0.6, plats: 'Pölen framför räven', malin: [[59, 0.5]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.5 + ORD.plask59[0] - 0.02], ['plask/plask-1', 0.5 + ORD.plask59[1] - 0.01, 1.0], ['plask-stor/plask-stor-3', 0.5 + ORD.plask59[1] - 0.01, 0.25]],
    bild: 'En gång till: en kort ansats på *"En gång till"*, sedan rakt upp och ner i pölen, lite högre', ljudtext: 'hopp-mjuk, plask', s: {} },
  { id: 'r8c', d: 0.4 + L(60) + 1.0, plats: 'Räven i pölen, närbild', malin: [[60, 0.4]], ljud: [[EN ? 'rav-fniss/rav-fniss-1' : 'rav-fniss/rav-fniss-3', 0.4 + L(60) + 0.1]],
    bild: 'Räven skrattar', ljudtext: 'rav-fniss', s: { vy: 'nara', plats: 'pol' } },
  { id: 'r9', d: 0.8 + L(61) + 1.6, plats: 'Uppslaget med himlen', malin: [[61, 0.8]], ljud: [['glitter/glitter-2', 0.8 + ORD.sol[2], 0.6], R('4d', 0.8 + L(61) + 0.4)],
    bild: 'Regnet tunnas ut och slutar, himlen ljusnar. På *"där kommer solen"* går solen upp på himlen och ljuset blir varmt. Räven tittar upp', ljudtext: 'regnet tonar ut, glitter, rav-gullig-4d', s: { vy: 'sol', regn: false } },
  { id: 'r9b', d: 2.6, plats: 'Pölen framför räven', malin: [], ljud: [['glimt/glimt-1', 0.6], ['hopp-mjuk/hopp-mjuk-4', 2.75, 0.5]],
    bild: 'Solen speglar sig i pölen. Räven tittar ner på den, sedan på oss, och kliver ur pölen med ett litet hopp', ljudtext: 'glimt, hopp-mjuk litet', s: { vy: 'pol', plats: 'mitt' } },

  // --- Hej då (Sanna 2026-12-02, mix 7: samma mönster i alla böcker, format/kritans-bok.md). Förut 43–49 och 62 ---
  { id: '23', d: 0.3 + L(64), plats: 'Uppslaget, räven i mitten', malin: [[64, 0.3]], ljud: [['glimt/glimt-1', 0.15]],
    bild: 'Räven jätteglad, svansen viftar', ljudtext: 'glimt', s: { vy: 'hejda' } },
  { id: '23b', d: PRAT + L(65) + GASP, plats: 'Räven, närbild', malin: [[65, PRAT]], ljud: [R('7', 0.15), ['gaspning/gaspning-2', PRAT + L(65) + 0.3, 1.8]],
    bild: 'Räven pratar lite. Malin frågar. Räven gäspar stort och nickar', ljudtext: 'rav-gullig-7, gaspning-2', s: { vy: 'nara' } },
  { id: '23c', d: ORD.hogIn, plats: 'Lövhögen, halvbild', malin: [[66, 0.3]], ljud: [['hopp-mjuk/hopp-mjuk-2', HOG_HOPP[0] + 0.05], ['hostlov/lovhog.mp3', HOG_HOPP[1], 0.6]],
    bild: 'Räven går till lövhögen och hoppar i', ljudtext: 'steg, hopp-mjuk, lövhög', s: { vy: 'hog', plats: 'hog' } },
  { id: '24', d: 0.4 + L(67), plats: 'Lövhögen, halvbild', malin: [[67, 0.4]],
    bild: 'Räven i högen tittar på oss, glad', ljudtext: '–', s: {} },
  { id: '24b', d: 0.4 + L(68) + 0.3, plats: 'Ekens stam, halvbild', malin: [[68, 0.4]], ljud: [['hopp-mjuk/hopp-mjuk-4', 0.4, 0.6], ['glimt/glimt-1', 0.5]],
    bild: 'Ekorren gör ett glatt skutt', ljudtext: 'hopp-mjuk, glimt', s: { vy: 'ekorrhej' } },
  { id: '24c', d: 0.4 + L(69) + 0.3, plats: 'Eken, halvbild', malin: [[69, 0.4]], ljud: [['glimt/glimt-2', 0.5]],
    bild: 'Löven i kronan och på marken glimtar', ljudtext: 'glimt', s: { vy: 'ek' } },
  { id: '24e', d: 0.4 + L(70) + 0.3, plats: 'Stubben, halvbild', malin: [[70, 0.4]], ljud: [['glimt/glimt-1', 0.5]],
    bild: 'Svampen studsar', ljudtext: 'glimt', s: { vy: 'svamphej' } },
  { id: '24f', d: 0.4 + L(71) + 0.3, plats: 'Pölen', malin: [[71, 0.4]], ljud: [['regn-droppar/regn-droppar-1-stark', 0.3, 0.3, { langd: 1.4, fade: 0.5 }], ['glimt/glimt-2', 0.5]],
    bild: 'En ring i pölen, solen glittrar i den', ljudtext: 'en droppe, glimt', s: { vy: 'pol' } },
  { id: '25', d: 0.4 + L(72) + VINK_EFTER + LAGG + 0.6, plats: 'Lövhögen, halvbild', malin: [[72, 0.4]], ljud: [R('8c', 0.4 + L(72) + 0.1), ['prassel-lov/prassel-lov-1', 0.4 + L(72) + VINK_EFTER + 1.9, 0.4]],
    bild: 'Räven vinkar i högen, sätter sig, blundar och lägger sig på sidan i löven', ljudtext: 'rav-gullig-8c (hej då), prassel-lov', s: { vy: 'hog' } },
  { id: '26', d: 3.05, plats: 'Skrivbordet, kameran glider ut', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]],   // SLUTET i uppslag.js (Sanna 28/11 "more snappy"): d = langd, ljuden vid prassel och landa
    bild: 'Kameran glider ut ur boken (0,9 s). Korten fälls ner framifrån, pärmen slår igen med en liten studs, kameran åker upp mot lövet på pärmen och kritirisen sluter sig runt det till svart', ljudtext: 'prassel-tyg, landa-mjuk', s: { vy: 'bord', parm: 0, kort: 0, rav: 'nere', ekorre: 'nere', svamp: 'nere', huvudlov: false } },
];
RADER.reduce((f, r) => (r.s = { ...f, ...r.s }), START);
// EN: öppningen (boken, eken) får ingen extra paus, så att kritan börjar rita före intromusikens slut (musik.sh 9,05 s): ca 8,3 s in
for (const r of RADER) if (['01a', '01b', '02'].includes(r.id)) r.enPaus = 0;
// Lugnt tempo (manus: GLES 1,1 s, reaktionsslaget i slutet av varje rad; öppningen och slutet utan)
export const GLES = 1.1;
// hej då-åkningen (24b–24f): kameran glider till nästa sak medan förra raden tonar ut, så slaget i slutet är kortare (QA 29/11, fynd 6 och 9)
export const GLES_HEJ = 0.5;
for (const r of RADER) if (!['00', '01a', '01b', '02', '26'].includes(r.id)) r.d += ['24b', '24c', '24e', '24f'].includes(r.id) ? GLES_HEJ : GLES;
if (DE || PL) RADER.find(r => r.id === '21c').d += 1.4;   // PL också (24/12), "Kto lubi żołędzie?"; "Wer mag denn Eicheln?" är en gåta: barnet hinner gissa innan ekorren skuttar fram
// ekorren skuttar fram ur gömstället i slutet av rad 21c, före "Titta, där är den ju!" (QA 29/11, show don't tell)
{ const r = RADER.find(r => r.id === '21c'); r.ljud.push(['pop/pop-1', r.d - 0.25], ['hopp-mjuk/hopp-mjuk-4', r.d - 0.6, 0.45], ['hopp-mjuk/hopp-mjuk-5', r.d - 0.25, 0.6]); }
// räven doppar foten i pölen i slutet av rad r7, före "Ska du hoppa i vattenpölen?" (som grodans tå i 062)
export const DOPP_R7 = [-1.15, -0.55];   // de två doppen, s före radens slut
{ const r = RADER.find(r => r.id === 'r7'); r.ljud.push(...DOPP_R7.map((o, i) => ['plupp/plupp-' + (i + 1), r.d + o + 0.05, 0.45])); }
// regnljudet varar från rad r2 tills regnet tunnats ut i rad r9
RADER.find(r => r.id === 'r2').ljud[0][3].langd = RADER.slice(RADER.findIndex(r => r.id === 'r2'), RADER.findIndex(r => r.id === 'r9')).reduce((a, r) => a + r.d, 0) + 2.6;
