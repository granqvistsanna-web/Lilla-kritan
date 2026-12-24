// Storyboardens rader för 028 Leoparden bygger i sanden: en rad per uppslag i ../manus.md (01, 5 och 17 delade i två–tre bilder,
// för att bilden byts mitt i uppslaget). Förlaga: 023. Läses av bygg.mjs (stillbilder ur kodscenen, storyboard.md, animatiken) och
// av kodscenen ../scener/stranden/index.html (tiderna och ljuden).
// d = radens längd i s. malin = [[replikens nr i ROST, sekunder in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a,
// sekunder in i raden, vol]]. SP(känsla, o) = leopardens spinn-gullig (finns den inte än: spinn-fniss som stand-in, se SPINN).
//
// Malins repliker: filnamn och text ur ../rost.txt. UPPSKATTAD = true: längderna är gissade (0,35 s + 0,072 s per tecken) tills
// tagningen finns i assets/ljud/roster/leoparden-bygger-i-sanden/; mät då om (ffprobe) och sätt ORD (silencedetect).
export const UPPSKATTAD = false;
export const SPINN = true;    // true när assets/ljud/effekter/spinn-gullig/spinn-gullig-1…8.m4a finns
// uppmätta längder (ffprobe) ur ../rost-langder.txt, tagning a
const LANGDER = Object.fromEntries([
['01-kritan-ritar', 1.96],
['02-vad-blir-det', 1.91],
['03-leopard', 2.38],
['04-hej-leoparden-hej', 2.70],
['05-bygga-i-sanden', 1.44],
['06-sanden-rasar', 2.42],
['07-sanden-vill-visst', 1.81],
['08-vad-gor', 2.07],
['09-titta-kritan-ritar', 2.29],
['10-hink-varsagod-leoparden', 3.19],
['11-saga-tack', 1.19],
['12-tack', 0.71],
['13-hinken-pa-huvudet', 2.55],
['14-en-hinkhatt', 2.13],
['15-bygga-nu', 1.06],
['16-forst-en-sandkaka', 3.95],
['17-och-en-till', 3.55],
['18-spaden-leoparden-vet', 4.31],
['19-hjalpa-leoparden-se', 3.75],
['20-dar-bakom-hinken', 2.78],
['21-klapp-sandkaka', 2.30],
['22-tre-sandkakor', 2.69],
['23-sma-vagor-hopp', 3.22],
['24-kan-du-hoppa', 1.31],
['25-hopp', 1.63],
['26-hej-da-leoparden-hinken', 2.79],
['27-hej-ses-snart', 2.98],
['28-plask-plask-badar', 2.84],
['29-vattnet-sa-stort', 2.81],
['30-vill-bada-vagar-inte', 4.18],
['31-kritan-ritar-igen', 2.09],
['32-badring-varsagod', 2.98],
['33-tack-kritan', 1.02],
['34-nu-flyter', 2.46],
]);
const g = t => +(0.35 + 0.072 * t.length).toFixed(2);
// EN=1 (node) eller ?en (webbläsaren): engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-05
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
// PL=1 (node) eller ?pl (webbläsaren): polska versionen, Julias repliker ur rostdata-pl.mjs, 2026-12-16 (ingen intro, prenumerera-pl sist)
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
// DE=1 (node) eller ?de: tyska versionen (Mama, rostdata-de.mjs); samma pauser och reaktionsslag som EN, egna ordtider, 2026-12-24
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : [
  ['01-kritan-ritar', 'Kritan ritar …'],
  ['02-vad-blir-det', 'Hm … vad blir det nu?'],
  ['03-leopard', 'Oj! En leopard!'],
  ['04-hej-leoparden-hej', 'Hej, leoparden! Hej, hej!'],
  ['05-bygga-i-sanden', 'Ska du bygga i sanden?'],
  ['06-sanden-rasar', 'Oj då. Sanden rasar!'],
  ['07-sanden-vill-visst', 'Sanden vill visst inte stå.'],
  ['08-vad-gor', 'Hm … vad gör vi nu?'],
  ['09-titta-kritan-ritar', 'Titta! Kritan ritar något.'],
  ['10-hink-varsagod-leoparden', 'En hink! Varsågod, leoparden.'],
  ['11-saga-tack', 'Ska vi säga tack?'],
  ['12-tack', 'Tack!'],
  ['13-hinken-pa-huvudet', 'Oj! Hinken på huvudet!'],
  ['14-en-hinkhatt', 'Ha ha! En hinkhatt!'],
  ['15-bygga-nu', 'Ska vi bygga nu?'],
  ['16-forst-en-sandkaka', 'Först en sandkaka. Klapp, klapp … sandkaka!'],
  ['17-och-en-till', 'Och en till. Klapp, klapp … sandkaka!'],
  ['18-spaden-leoparden-vet', 'Oj, spaden då? Leoparden vet inte var.'],
  ['19-hjalpa-leoparden-se', 'Kan du hjälpa leoparden? Kan du se var spaden är?'],
  ['20-dar-bakom-hinken', 'Ja, där! Ja, bakom hinken!'],
  ['21-klapp-sandkaka', 'Klapp, klapp … sandkaka!'],
  ['22-tre-sandkakor', 'Oj! Tre sandkakor!'],
  ['23-sma-vagor-hopp', 'Titta, små vågor! Hopp!'],
  ['24-kan-du-hoppa', 'Kan du också hoppa?'],
  ['25-hopp', 'Hopp!'],
  ['26-hej-da-leoparden-hinken', 'Hej då, leoparden! Hej då, hinken!'],
  ['27-hej-ses-snart', 'Hej då! Vi ses snart!'],
  ['28-plask-plask-badar', 'Plask, plask! Leoparden badar!'],   // ny 2026-11-11, tagning b
  // kritan ritar igen (bilderbok 9): badringen (rad 18c–18f, 18b), Sanna 2026-11-11
  ['29-vattnet-sa-stort', 'Oj. Vattnet är så stort.'],
  ['30-vill-bada-vagar-inte', 'Leoparden vill bada … men vågar inte riktigt.'],
  ['31-kritan-ritar-igen', 'Titta! Kritan ritar igen.'],
  ['32-badring-varsagod', 'En badring! Varsågod, leoparden.'],
  ['33-tack-kritan', 'Tack, kritan!'],
  ['34-nu-flyter', 'Nu flyter leoparden!'],
].map(([f, t]) => [f, LANGDER[f] ?? g(t), t]);
export const L = n => ROST[n - 1][1];
export const SAKNAS = new Set(ROST.filter(r => !(r[0] in LANGDER)).map(r => r[0]));   // repliker utan tagning: hoppas över i ljudet
// var ett ord börjar i en replik (s). Uppmätt (silencedetect) står i MATT; annars gissat ur var ordet står i texten.
// MATT_EN: samma nycklar (de svenska orden i koden), tider på Shannys engelska ord (whisper -ml 1 + ljudnivån): rasar = "falling",
// klapp = "pat", sandkaka = "ta-da", där = "There", hopp = "Jump", hink(en) = "bucket", sandkakor = "sandcastles", badring = "floatie"
const MATT_EN = { '6 rasar 0': 1.65, '16 klapp 0': 2.23, '16 klapp 1': 2.59, '16 sandkaka 1': 3.27, '17 klapp 0': 1.45, '17 klapp 1': 1.79,
  '17 sandkaka 1': 2.43, '21 klapp 0': 0.05, '21 klapp 1': 0.40, '21 sandkaka 0': 1.21, '20 där 0': 0.15, '23 hopp 0': 2.06, '25 hopp 0': 0.12,
  '10 hink 0': 0.06, '22 sandkakor 0': 1.23, '32 badring 0': 0.33, '26 hinken 0': 1.81 };   // Shanny 2026-12-05, whisper -ml 1 + silencedetect −35 dB
// MATT_PL: Julias polska ord (whisper -ml 1 + silencedetect −35 dB, 2026-12-16): rasar = "sypie", klapp = "klep", sandkaka = "babka" (andra
// "babka" i 16 och 17: den första står i "Najpierw babka z piasku"), där = "Jest", hopp = "Hop", hink(en) = "wiaderko", sandkakor = "babki", badring = "kółko"
const MATT_PL = { '6 rasar 0': 1.10, '16 klapp 0': 1.87, '16 klapp 1': 2.12, '16 sandkaka 1': 2.93, '17 klapp 0': 1.14, '17 klapp 1': 1.40,
  '17 sandkaka 1': 2.07, '21 klapp 0': 0.05, '21 klapp 1': 0.33, '21 sandkaka 0': 1.03, '20 där 0': 0.11, '23 hopp 0': 1.71, '25 hopp 0': 0.11,
  '10 hink 0': 0.12, '22 sandkakor 0': 1.00, '32 badring 0': 0.06, '26 hinken 0': 1.53 };
// MATT_DE: Mamas tyska ord (whisper -ml 1 + silencedetect −35 dB + nivåkurvan, 2026-12-24): rasar = "rutscht", klapp = "Klopf",
// sandkaka = "Tada", där = "Da", hopp = "Hopp", hink(en) = "Eimer", sandkakor = "Sandkuchen", badring = "Schwimmring"
const MATT_DE = { '6 rasar 0': 0.88, '16 klapp 0': 1.50, '16 klapp 1': 1.80, '16 sandkaka 1': 2.50, '17 klapp 0': 1.16, '17 klapp 1': 1.46,
  '17 sandkaka 1': 2.16, '21 klapp 0': 0.05, '21 klapp 1': 0.38, '21 sandkaka 0': 1.06, '20 där 0': 0.06, '23 hopp 0': 1.80, '25 hopp 0': 0.05,
  '10 hink 0': 0.34, '22 sandkakor 0': 1.24, '32 badring 0': 0.17, '26 hinken 0': 1.72 };
const MATT = PL ? MATT_PL : DE ? MATT_DE : EN ? MATT_EN : { '6 rasar 0': 1.55, '16 klapp 0': 1.98, '16 klapp 1': 2.26, '16 sandkaka 1': 2.96, '17 klapp 0': 1.51, '17 klapp 1': 1.80,
  '17 sandkaka 1': 2.52, '21 klapp 0': 0.05, '21 klapp 1': 0.39, '21 sandkaka 0': 1.18, '20 där 0': 0.37, '23 hopp 0': 2.58, '25 hopp 0': 0.08 };   // tagning a, whisper + silencedetect
export const ORD = (n, ord, nr = 0) => { const k = `${n} ${ord} ${nr}`; if (k in MATT) return MATT[k];
  if (EN || PL || DE) throw new Error(`ORD saknas i MATT_${PL ? 'PL' : DE ? 'DE' : 'EN'}: ${k}`);   // engelska: alla ordtider är uppmätta, ingen gissning ur svensk text
  const t = ROST[n - 1][2].toLowerCase(); let i = -1; for (let j = 0; j <= nr; j++) i = t.indexOf(ord, i + 1);
  return +(0.15 + (L(n) - 0.3) * i / t.length).toFixed(2); };

// spinn-gullig, 8 känslor i receptets ordning
export const KANSLA = { hej: 1, 'förtjust': 2, fniss: 3, 'mysig suck': 4, nyfiken: 5, trumpen: 6, pratar: 7, 'hej då': 8 };
const SP = (k, o) => ['spinn ' + k, o];
export const H8 = () => 0.4 + L(14) + 1.4;   // rad 8: hinken glider ner från huvudet efter "En hinkhatt!" och fnisset (Sanna: leoparden leker innan Malin beskriver)
let nf = 0;   // spinn-fniss 1 och 2 växlar (6 lät som "No!", Sanna 2026-11-11)
const FNISS = o => [`spinn-fniss/spinn-fniss-${(nf++ % 2) + 1}`, o, 1.1];

// "klapp, klapp … sandkaka!" i replik n: [klapp 1, klapp 2, sandkaka]
export const KLAPP = n => [ORD(n, 'klapp', 0), ORD(n, 'klapp', 1), ORD(n, 'sandkaka', n === 21 ? 0 : 1)];
export const FYLL = 2.6;   // spaden fyller hinken två gånger och hinken tippar (före första klappen)

const kaka = (n, fore) => { const [a, b, c] = KLAPP(n).map(x => x + fore);
  return [['sand/sand-1', 0.35, 1.0], ['sand/sand-3', 1.05, 1.0], ['swoosh/swoosh-2', 1.75, 0.6], ['landa-mjuk/landa-mjuk-2', 2.35, 1.2],
    ['klapp/klapp-1', a, 1.4], ['klapp/klapp-1', b, 1.4], ['plupp/plupp-2', c + 0.05, 1.0], FNISS(Math.max(c + 0.7, fore + L(n) + 0.2))]; };   // fnisset aldrig över Malin
const fore = n => Math.max(0.3, FYLL + 0.2 - KLAPP(n)[0]);   // Malin börjar så att första "klapp" kommer efter att hinken landat

// badet, rad 18b: hon vadar ut 0,2–2,4 s, plaskar sedan med båda armarna var 0,7 s (fart i takt med "Plask, plask!")
// badet: hon vadar ut med badringen (0,2–2,4 s), flyter och guppar; "Nu flyter leoparden!" på BAD_FLYT, sedan plasket
export const BAD_FLYT = 3.0, RITR = 4.0;
export const BAD_PLASK = BAD_FLYT + L(34) + 0.6, BAD_TAKT = 0.7, BAD_D = () => BAD_PLASK + 0.5 + L(28) + 3.6;   // två plask till (längre lek i vattnet)
export const PLASKEN = (d = BAD_D()) => { const ut = []; for (let t = BAD_PLASK; t < d - 1.3; t += BAD_TAKT) ut.push(+t.toFixed(2)); return ut; };
function badLjud() {
  const d = BAD_D(), fil = ['plask/plask-1', 'plask/plask-3', 'plask-stor/plask-stor-1', 'plask/plask-2', 'stank/stank-2', 'plask/plask-4', 'plask-stor/plask-stor-3', 'stank/stank-4'];
  return [['tass/tass-1', 0.4, 0.4], ['tass/tass-3', 0.8, 0.4], ['plask/plask-4', 1.3, 0.45], ['plask/plask-1', 1.8, 0.5], ['plask/plask-3', 2.25, 0.55],   // vadar
    ...PLASKEN(d).map((t, i) => [fil[i % fil.length], t + 0.06, fil[i % fil.length].startsWith('plask/') ? 1.0 : 0.8]),
    SP('förtjust', BAD_PLASK + 0.5 + L(28) + 0.2), FNISS(BAD_PLASK + 0.5 + L(28) + 1.0)];
}

// pausen efter 11 (barnet säger tack på svenska; på engelska säger Shanny det själv) och före "Hopp!" i rad 18 (barnet hoppar;
// på engelska "…ready?" före "Jump!"); scenen läser samma tal
export const TACK_P = EN || PL || DE ? 1.0 : 2.5, HOPP_P = EN || PL || DE ? 2.2 : 4.0;   // PL som EN: Julia säger tacket och "Hop!" själv
export const RAS0 = 1.9;
// skämten får en reaktion (berättelsegranskningen 2026-11-12): förvånad dubbelblinkning när det händer, sedan en kort paus innan Malin
export const OJ_HALL = 0.8, HATT_M = 4.1;   // Malin efter rasets början (var 0,5) och efter att hinkhatten landat (3,4; var 3,6)   // rad 3: högen börjar rasa (efter andra skopan), Malin 0,5 s in, platt på "rasar"

export const RADER = [
  { id: '01a', d: 6.0, plats: 'Papperet, helbild', malin: [[1, 1.0]],
    bild: 'Rent papper (efter bilderbok-introt). Kritan kommer in och ritar leopardens kontur i lugna drag, halvvägs här', ljudtext: 'kritan ritar, skogsljud under', ansikte: '–' },
  { id: '01b', d: 7.5, plats: 'Papperet, helbild', malin: [[2, 0.0]],
    bild: 'Konturen ritas klar (armarna ett drag var, fläckarna sist), kritan väntar bredvid och vajar: barnet gissar', ljudtext: 'kritan ritar', ansikte: '–' },
  { id: '01c', d: 0.6 + L(3) + 0.5, plats: 'Papperet → zoom in', malin: [[3, 0.6]],
    bild: 'Den riktiga leoparden fylls i inifrån. Sista 0,8 s: zoom in i teckningen', ljudtext: '–', ansikte: 'glad' },

  { id: '1', d: 3.0 + L(4) + 1.5, plats: 'Stranden, helbild', malin: [[4, 2.8]], ljud: [SP('hej', 3.0 + L(4))],   // vinkningen börjar 2,3, Malin 0,5 s in
    bild: 'Leoparden trippar in från vänster (riggens gång), stannar och vinkar. **Hej med vinkning**', ljudtext: 'små steg, glatt spinn', ansikte: 'jätteglad' },
  { id: '2', d: 0.4 + L(5) + 1.8, plats: 'Stranden, halvbild', malin: [[5, 0.6]], ljud: [['sand/sand-2', 0.3, 0.5], SP('förtjust', 0.8 + L(5))],
    bild: 'Leoparden står på sanden (benen syns). Spaden står i sanden till höger. Öronen vippar', ljudtext: 'förtjust spinn', ansikte: 'glad' },
  { id: '3', d: RAS0 + OJ_HALL + L(6) + 1.6, plats: 'Närbild, sanden', malin: [[6, RAS0 + OJ_HALL]], ljud: [['sand/sand-1', 0.4, 1.0], ['sand/sand-2', 1.1, 1.0], ['sand/sand-4', RAS0 + 0.05, 0.8], SP('nyfiken', RAS0 + OJ_HALL + 0.4 + L(6))],
    bild: 'Spaden glider och lägger sand i en hög (två gånger). Högen börjar sjunka ihop, Malins *"Oj då"* kommer 0,5 s in och högen är platt på *"rasar"*', ljudtext: '`sand`, frågande spinn', ansikte: 'nyfiken' },
  { id: '4', d: 0.3 + L(7) + 1.0 + L(8) + 1.3, plats: 'Närbild, leoparden', malin: [[7, 0.3], [8, 1.3 + L(7)]], ljud: [SP('trumpen', 0.5 + L(7)), SP('trumpen', 1.5 + L(7) + L(8))],
    bild: 'Leoparden tittar ner på den platta sanden, öronen faller (riktningspose åt vänster). Paus 1 s mellan replikerna', ljudtext: 'trumpet spinn', ansikte: 'trumpen' },
  { id: '5a', d: 0.6 + L(9) + 4.0 + 3.0, plats: 'Stranden → närbild där hinken ritas', malin: [[9, 0.3]], ljud: [['glitter/glitter-2', 0.1, 0.6]],
    bild: 'Kritan kommer in och ritar hinkens kontur i sanden (4 s, nära bild), väntar sedan bredvid och vajar: gisspaus 3 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '5b', d: 0.5 + L(10) + 0.5, plats: 'Samma → halvbild', malin: [[10, 0.5]], ljud: [['glitter/glitter-1', 0.0, 0.9]],
    bild: 'Den riktiga gula hinken fylls i inifrån, kritan flyger iväg. *Varsågod*', ljudtext: 'glitter', ansikte: 'förvånad' },
  { id: '6', d: 0.3 + L(11) + TACK_P + L(12) + 1.2, plats: 'Stranden, halvbild', malin: [[11, 0.3], [12, 0.3 + L(11) + TACK_P]],
    ljud: [SP('nyfiken', 0.6 + L(11)), SP('förtjust', 0.4 + L(11) + TACK_P + L(12))],
    bild: 'Leoparden tittar på hinken, öronen reser sig. Paus 2,5 s: barnet säger tack. På *Tack!* nickar leoparden', ljudtext: 'nyfiket spinn, sedan förtjust spinn', ansikte: 'nyfiken → jätteglad' },
  { id: '6b', d: 3.0, plats: 'Stranden, halvbild',
    bild: 'Leoparden går fram till hinken (riggens gång)', ljudtext: 'små steg', ansikte: 'glad' },
  { id: '7', d: HATT_M + L(13) + 1.4, plats: 'Stranden, halvbild', malin: [[13, HATT_M]], ljud: [['sand/sand-2', 1.2, 0.4], ['swoosh/swoosh-1', 2.45, 0.7], ['landa-mjuk/landa-mjuk-1', 3.3, 1.2], FNISS(HATT_M + 0.2 + L(13))],
    bild: 'Leoparden plockar upp hinken i handtaget och sätter den upp och ner på huvudet, högt upp, öronen sticker ut under kanten. **Leken (hinkhatten)**', ljudtext: '`swoosh`, fniss', ansikte: 'förvånad → fnissig' },
  { id: '8', d: H8() + 2.8, plats: 'Samma', malin: [[14, 0.3]], ljud: [FNISS(0.4 + L(14)), ['swoosh/swoosh-3', H8(), 0.5], ['hink-dunk/hink-dunk-1', H8() + 1.8, 0.9]],
    bild: 'Hon tar ner hinken i handen och ställer den på sanden igen', ljudtext: '`hink-dunk`, långt fniss', ansikte: 'fnissig' },
  { id: '9', d: 0.3 + L(15) + 1.5, plats: 'Samma', malin: [[15, 0.3]], ljud: [SP('förtjust', 0.5 + L(15))],
    bild: 'Leoparden och hinken. **Shorten börjar här**', ljudtext: 'förtjust spinn', ansikte: 'glad' },
  { id: '10', d: fore(16) + L(16) + 1.6, plats: 'Närbild, bygget', malin: [[16, fore(16)]], ljud: kaka(16, fore(16)),
    bild: 'Spaden fyller hinken två gånger, hinken tippar i en lugn båge och landar upp och ner. Två klapp (riggens klapp), hinken guppar på varje. På *"sandkaka!"* lyfts hinken och sandkakan står kvar', ljudtext: '`sand`, `klapp` ×2, `plupp`, fniss', ansikte: 'glad → fnissig' },
  { id: '11', d: fore(17) + L(17) + 1.6, plats: 'Samma', malin: [[17, fore(17)]], ljud: kaka(17, fore(17)),
    bild: 'Samma, sandkaka nummer två bredvid. Efteråt glider hinken tillbaka och spaden blir kvar bakom den', ljudtext: '`sand`, `klapp` ×2, `plupp`, fniss', ansikte: 'fnissig' },
  { id: '12', d: 0.3 + L(18) + 1.8, plats: 'Stranden, halvbild', malin: [[18, 0.3]], ljud: [SP('nyfiken', 0.5 + L(18))],
    bild: 'Leoparden tittar åt vänster, sedan åt höger (ögonen och ansiktet). Spaden är borta', ljudtext: 'frågande spinn', ansikte: 'nyfiken' },
  { id: '13', d: 0.3 + L(19) + 4.0, plats: 'Närbild hinken (klipp)', malin: [[19, 0.3]],
    bild: 'Spadens gula skaft sticker upp bakom hinken. Paus 5 s (med GLES); efter ca 3 s skimrar skaftet svagt', ljudtext: 'tyst', ansikte: '–' },
  { id: '14', d: L(20) + 1.6, plats: 'Samma → halvbild', malin: [[20, 0.0]], ljud: [['tindra/tindra-3', 0.2, 0.9], SP('förtjust', 0.3 + L(20))],
    bild: 'Skaftet skimrar tydligt och spaden glider fram på *"där"*', ljudtext: 'förtjust spinn, `tindra`', ansikte: 'jätteglad' },
  { id: '15', d: fore(21) + L(21) + 1.6, plats: 'Närbild, bygget', malin: [[21, fore(21)]], ljud: kaka(21, fore(21)),
    bild: 'Spaden fyller, hinken tippar, två klapp, hinken lyfts: sandkaka nummer tre', ljudtext: '`sand`, `klapp` ×2, `plupp`, fniss', ansikte: 'fnissig' },
  { id: '16', d: 0.8 + L(22) + 1.5, plats: 'Stranden, halvbild', malin: [[22, 0.8]], ljud: [['tindra/tindra-4', 0.3, 0.8], SP('förtjust', 1.0 + L(22))],
    bild: 'Tre sandkakor i rad, de skimrar till en i taget. Leoparden stolt', ljudtext: '`tindra`, förtjust spinn', ansikte: 'stolt' },
  { id: '17a', d: 3.4, plats: 'Stranden, helbild',
    bild: 'Leoparden reser sig och trippar ner till strandkanten (riggens gång åt höger)', ljudtext: 'små steg', ansikte: 'glad' },
  { id: '17b', d: 1.0 + L(23) + 1.8, plats: 'Strandkanten, halvbild', malin: [[23, 1.0]],   // vågen syns redan när Malin säger "små vågor"
    ljud: [['vagor/vagor-2', 0.3, 0.7], ['landa-mjuk/landa-mjuk-3', 1.0 + ORD(23, 'hopp') + 0.55, 1.2], FNISS(1.0 + L(23) + 0.2)],
    bild: 'En liten våg glider upp på sanden. På *"Hopp!"* ett lugnt skutt, och vågen glider tillbaka under leoparden. **Leken (hoppa över vågorna)**', ljudtext: '`vagor`, `landa-mjuk`, fniss', ansikte: 'jätteglad' },
  { id: '18', d: 0.3 + L(24) + HOPP_P + L(25) + 1.8, plats: 'Samma', malin: [[24, 0.3], [25, 0.3 + L(24) + HOPP_P]],
    ljud: [['vagor/vagor-4', 0.3 + L(24) + 1.6, 0.7], ['landa-mjuk/landa-mjuk-4', 0.3 + L(24) + HOPP_P + ORD(25, 'hopp') + 0.55, 1.2], FNISS(0.3 + L(24) + HOPP_P + L(25) + 0.2)],
    bild: 'En våg till. Paus 4 s: barnet hoppar. På *"Hopp!"* hoppar leoparden. **Shorten slutar här**', ljudtext: '`vagor`, `landa-mjuk`, långt fniss', ansikte: 'jätteglad' },
  // badet (Sanna 2026-11-11): hon vadar ut, plaskar med båda armarna; Malin börjar när plaskandet redan har börjat
  // kritan ritar igen: badringen. Hon doppar en tass, en våg kommer, hon drar tillbaka tassen (vågar inte)
  { id: '18c', d: 1.9 + L(29) + 1.0 + L(30) + 1.2, plats: 'Strandkanten, halvbild', malin: [[29, 1.9], [30, 1.9 + L(29) + 1.0]],
    ljud: [['vagor/vagor-2', 0.2, 0.7], ['plask/plask-1', 1.15, 0.45], ['vagor/vagor-4', 1.9 + L(29) + 0.3, 0.6], SP('trumpen', 1.9 + L(29) + 0.2)],
    bild: 'En liten våg glider upp, leoparden sträcker fram en tass och doppar den; vågen når tassen och hon drar tillbaka den, öronen sjunker. Malin efter. Hon tittar ut över havet', ljudtext: '`vagor`, litet plask, trumpet spinn', ansikte: 'nyfiken → försiktig' },
  { id: '18d', d: 0.6 + L(31) + RITR + 3.0, plats: 'Strandkanten → närbild där badringen ritas', malin: [[31, 0.3]], ljud: [['glitter/glitter-2', 0.1, 0.6]],
    bild: 'Kritan ritar en badring på sanden bredvid henne: yttre ringen, inre ringen, sedan fyra ränder (ett drag var). Halvbild medan kritan väntar: gisspaus 3 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '18e', d: 0.5 + L(32) + 0.5, plats: 'Samma → halvbild', malin: [[32, 0.5]], ljud: [['glitter/glitter-1', 0.0, 0.9]],
    bild: 'Den riktiga badringen (röd och vit) fylls i inifrån, kritan flyger iväg. Kawaii-ögon. *Varsågod*', ljudtext: 'glitter', ansikte: 'förvånad → kawaii' },
  { id: '18f', d: 0.3 + L(33) + 0.5 + 2.2 + 1.6, plats: 'Strandkanten, halvbild', malin: [[33, 0.3]],
    ljud: [SP('förtjust', 0.5 + L(33)), ['landa-mjuk/landa-mjuk-2', 0.3 + L(33) + 0.5 + 2.2 + 0.1, 0.6], ['swoosh/swoosh-1', 0.3 + L(33) + 0.5 + 2.2 + 0.5, 0.4]],
    bild: 'På *Tack, kritan!* nickar hon, går fram och kliver in i ringen; ringen glider upp till midjan och armarna vilar på den', ljudtext: 'förtjust spinn, steg, litet swoosh', ansikte: 'jätteglad' },
  { id: '18b', d: BAD_D(), plats: 'Strandkanten → i vattnet, halvbild', malin: [[34, BAD_FLYT], [28, BAD_PLASK + 0.5]], ljud: badLjud(),
    bild: 'Leoparden vadar ut i det grunda vattnet tills det når till magen och plaskar glatt med båda armarna, droppar stänker. **Hon badar**', ljudtext: '`tass`, `plask` ×n, `plask-stor`, `stank`, förtjust spinn, fniss', ansikte: 'jätteglad' },
  { id: '19', d: 0.6 + L(26) + 1.5, plats: 'I vattnet, halvbild', malin: [[26, 0.6]], ljud: [SP('hej då', 0.8 + L(26)), ['plask/plask-2', 0.3, 0.5]],
    bild: 'Leoparden står kvar i vattnet och vinkar (armen bakom kroppen, snett ut förbi kanten); vinkningen börjar före Malin. Hinken på sanden. **Hej då med vinkning**', ljudtext: 'hej då-spinn', ansikte: 'jätteglad' },
  { id: '20', d: 0.3 + L(27) + 1.6, plats: 'I vattnet', malin: [[27, 0.3]], ljud: [FNISS(0.5 + L(27))],
    bild: 'Leoparden vinkar klart, armen sjunker', ljudtext: 'fniss', ansikte: 'glad' },
  { id: '21', d: 2.5, plats: 'Stranden → kritirisen', bild: 'Kritirisen drar ihop sig runt leoparden i vattnet', ljudtext: '–', ansikte: 'glad' },
];

export const GLES = 1.2;   // extra luft på varje rad med en replik: 0,7 (020) → 1,2 s (Sanna 2026-11-12: längre klipp, 0,3–0,5 s kvar efter varje handling)
for (const r of RADER) if (r.malin && !['01a', '01b', '01c', '5b', '18e'].includes(r.id)) r.d += GLES;   // 01c: zoomen in är redan luften (QA 2026-11-12)

// Engelska (Sanna 4/12: "Shanny is overall a bit too fast. In between lines need pauses and time for reactions."): rösten saktas
// aldrig ner (minnet malin-taltempo). I stället PAUS_EN efter varje rad med en replik och ett reaktionsslag SLAG_EN (s) efter frågor och
// händelser. Läggs sist i raden, så att allt inne i raden står kvar på sina tider. Inte i ritintrot (01a–01c). Bara EN (som 023, 024).
export const PAUS_EN = 0.6;
export const SLAG_EN = { '1': 0.5, '2': 0.6, '3': 0.6, '4': 0.8, '6': 0.4, '7': 0.6, '8': 0.4, '9': 0.6, '12': 0.6, '16': 0.6, '17b': 0.4, '18c': 0.6, '18f': 0.4, '19': 0.4 };
if (EN || PL || DE) for (const r of RADER) if (r.malin && !['01a', '01b', '01c'].includes(r.id)) r.d += PAUS_EN + (SLAG_EN[r.id] || 0);
// fniss högst fyra gånger per film och aldrig två rader i rad (Sanna 2026-11-11: zebran skrattade alldeles för mycket).
// De andra fnissen blir ett förtjust spinn (litet glatt hopp), eller den känsla som står här; null = inget ljud (raden har redan ett spinn).
export const FNISS_RADER = ['8', '18'];   // högst två fniss (berättelsegranskningen 2026-11-12): hinkhatten och vågen
const FNISS_ERSATT = { '7': 'mysig suck', '18b': null };
for (const r of RADER) if (r.ljud && !FNISS_RADER.includes(r.id)) r.ljud = r.ljud.flatMap(l => !/spinn-fniss/.test(l[0]) ? [l]
  : FNISS_ERSATT[r.id] === null ? [] : [SP(FNISS_ERSATT[r.id] || 'förtjust', l[1])]);

// Närbild på det Malin nämner (Sanna 2026-11-12: "cuts, close crops on thing on mention"): på ordet klipper bilden till en närbild
// av saken, håller den h s och klipper sedan tillbaka till leoparden. Raden blir längre så att reaktionen hinns med.
// NARBILD[id] = [replikens nr, ordet, h]; NAR(id) = [start, slut] i raden. Kameran står i scenen (NARKAM).
export const NARBILD = { '5b': [10, 'hink', 1.8], '16': [22, 'sandkakor', 2.0], '18e': [32, 'badring', 2.0], '19': [26, 'hinken', 1.6] };
for (const r of RADER) if (NARBILD[r.id]) r.d += NARBILD[r.id][2] - 0.3 + (['5b', '9d', '18e'].includes(r.id) ? 0.5 : 0);   // + långsammare ifyllning
// EN: närbilden på badringen (18e) står kvar 1,1 s längre, så att klippet tillbaka hamnar efter "Here you go, little leopard" och inte
// i pausen mitt i repliken (qa-scen.py: röst tvärt vid klipp 3:33, 2026-12-05). Bara klippet, raden blir inte längre.
const NAR_EN = { '18e': 1.1 };
export const NAR = id => { const r = RADER.find(x => x.id === id), [n, ord, h] = NARBILD[id], m = r.malin.find(x => x[0] === n)[1], a = m + ORD(n, ord) - 0.15; return [a, PL || DE ? Math.max(a + h, m + L(n) + 0.1) : a + h + (EN ? NAR_EN[id] ?? 0 : 0)]; };   // PL/DE: närbilden slutar efter repliken, aldrig mitt i den
// rad 16: jubelhoppet (och dess spinn) kommer efter närbilden på korgen/sandkakorna
export const J16 = Math.max(1.0 + L(22), NAR('16')[1] + 0.2);
{ const r = RADER.find(x => x.id === '16'); r.ljud = r.ljud.map(l => l[0] === 'spinn förtjust' ? [l[0], J16 - 0.1] : l); }
