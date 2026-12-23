// Storyboardens rader för 057 Katten tvättar händerna (förlaga: 023): en stillbild per uppslag i ../manus.md (01, 9 och 19 är
// delade, för att bilden byts mitt i uppslaget). bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna ur scen.html,
// skriver tabellen i storyboard.md, index.html och animatiken.
// d = radens längd i s. malin = [[replikens nr i ROST, s in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a,
// s in i raden, volym (valfri, 0,7)]].
//
// Malins repliker, tagning A 2026-11-25, normaliserade till −3 dBFS. Filnamn och text ur ../rost.txt, längderna ur
// ../rost-langder.txt. Mät om om tagningen byts. Pauserna är manusets.
export const UPPSKATTAD = false;
// EN=1 (node) eller ?en (webbläsaren): engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-04
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL=1 eller ?pl: polska versionen (Julia, rostdata-pl.mjs, 2026-12-23), samma rytm som den engelska med egna ordtider
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const X = PL ? '-pl' : DE ? '-de' : EN ? '-en' : '';   // DE=1: tyska versionen (Mama, 2026-12-13), samma rytm som den engelska (PAUS, SLAG) med egna ordtider
export const ROST = EN ? (await import(`./rostdata${X}.mjs`)).ROST : [
  ['01-kritan-ritar', 1.93, 'Kritan ritar …'],
  ['02-vad-blir-det', 1.88, 'Hm … vad blir det nu?'],
  ['03-oj-en-pensel', 2.16, 'Oj! En pensel!'],
  ['04-hej-katten', 1.66, 'Hej, katten! Hej, hej!'],
  ['05-hur-ar-det', 1.09, 'Hur är det, katten?'],
  ['06-glad-i-dag', 1.75, 'Jaså, du är glad i dag!'],
  ['07-rod-tass-gul-tass', 5.02, 'Oj, oj, oj! En röd tass … och en gul tass!'],
  ['08-har-du-malat', 2.19, 'Har du målat med tassarna, katten?'],
  ['09-ja-vad-kul', 1.07, 'Ja, vad kul!'],
  ['10-tassar-pa-golvet', 4.10, 'Titta, röda och gula tassar på golvet!'],
  ['11-ska-vi-tvatta', 2.09, 'Ska du tvätta bort färgen från tassarna?'],
  ['12-ja-bra-ide', 1.35, 'Ja, bra idé!'],
  ['13-bara-vatten', 3.56, 'Nu tvättar du tassarna med vatten. Plask, plask …'],
  ['14-fargen-sitter-kvar', 2.61, 'Hm. Färgen sitter kvar på tassarna.'],
  ['15-sitter-fast', 3.42, 'Oj då. Färgen sitter visst fast.'],
  ['16-inte-roligt', 1.58, 'Mm, det är inte roligt.'],
  ['17-vad-gor-vi-nu', 2.28, 'Hm … hur får vi bort färgen?'],
  ['18-kritan-ritar-nagot', 3.29, 'Titta! Kritan ritar något på handfatet.'],
  ['19-en-tval', 3.98, 'En tvål! Varsågod, katten.'],
  ['20-luktar-gott', 2.24, 'Mm, den luktar gott!'],
  ['21-saga-tack', 1.19, 'Ska vi säga tack?'],
  ['22-tack', 0.65, 'Tack!'],
  ['23-mycket-skum', 4.44, 'Du tvättar tassarna med tvål. Oj! Mycket skum!'],
  ['24-skumskagg', 2.33, 'Ha ha! Ett skumskägg!'],
  ['25-jasa-roligt', 2.42, 'Jaså, det tycker du är roligt?'],
  ['26-roda-tassen', 4.70, 'Först den röda tassen. Tvätta, tvätta … borta!'],
  ['27-gula-tassen', 4.79, 'Och den gula tassen. Tvätta, tvätta … borta!'],
  ['28-rena-tassar', 1.84, 'Rena tassar!'],
  ['29-sa-fina', 1.34, 'Oj, så fina!'],
  ['30-lite-blatt-kvar', 3.47, 'Men lite blått är kvar. Katten vet inte var.'],
  ['31-kan-du-hjalpa', 3.61, 'Kan du hjälpa katten? Kan du se den blå fläcken?'],
  ['32-ja-dar-pa-orat', 1.96, 'Ja, där! På örat!'],
  ['33-tvatta-borta', 5.02, 'Nu tvättar du örat. Tvätta, tvätta … borta!'],
  ['34-bubblor', 1.70, 'Oj! Bubblor!'],
  ['35-rod-gul-bla-plopp', 5.45, 'En röd … en gul … och en blå. Plopp!'],
  ['36-torka-torka', 4.24, 'Nu torkar du tassarna med handduken. Torka, torka.'],
  ['37-vad-har-du-malat', 1.80, 'Men vad har du målat, katten?'],
  ['38-far-vi-se', 2.33, 'Jaså? Får vi se din målning?'],
  ['39-kritan-ritar-igen', 3.39, 'Titta! Kritan ritar din målning på väggen.'],
  ['40-tassar-rod-gul-bla', 5.15, 'Tassar! En röd, en gul … och en blå!'],
  ['41-fin-malning', 3.65, 'Vilken fin målning! Tack, kritan!'],
  ['42-roligt-att-tvatta', 1.83, 'Var det roligt att tvätta tassarna?'],
  ['43-jag-ocksa', 1.85, 'Mm, jag tyckte också det!'],
  ['44-hej-da-katten', 2.68, 'Hej då, katten! Hej då, tvålen!'],
  ['45-vi-ses-snart', 2.50, 'Hej då! Vi ses snart! [giggles]'],
];
export const L = n => ROST[n - 1][1];
// ordtider i replikerna (silencedetect −35 dB + whisper, tagning A): färgen är borta på "borta", bubblorna spricker och
// avtrycken fylls i på färgorden. Mät om om tagningen byts.
// 06/07 och 12/13 omklippta 2026-11-25 (grind 6, qa-scen: slutet av "dag" och "idé" låg i nästa fil); FARG[7] −0,22 s
// 08 11 13 14 17 18 23 33 36 38 39: tydligare repliker, tagning 2 generation 2 (2b) 2026-11-25; BORTA[33] mätt med whisper
// Alla tider inne i replikerna står i ORD (sv + en, scenen läser dem ur rader.json): borta = "borta"/"gone", farg = färgorden,
// skum = "Oj!"/"Whoa" i 23 (skummet växer), klipp = rad 19a:s längd (klippet till örat vid andra frågan i 31),
// tackpaus = pausen efter 21 (svenska: barnet säger tack; engelska: Malin tackar själv, receptändring 7).
// Engelska 2026-12-04: whisper -ml 1 + silencedetect −35 dB på Shannys filer. I 35 spricker den blå bubblan på "Pop!".
// Polska 2026-12-23 (Julia): whisper -ml 1 + silencedetect −35 dB. I 35 spricker den blå bubblan på "Pyk!".
export const ORD = PL
  ? { borta: { 26: 3.04, 27: 2.66, 33: 2.29 }, farg: { 7: [1.76, 3.12], 35: [0.15, 1.05, 2.88], 40: [1.23, 2.06, 2.95] },
      skum: { 23: 1.25 }, klipp: { 31: 1.45 }, tackpaus: 1.2 }
  : DE
  ? { borta: { 26: 2.72, 27: 2.72, 33: 2.40 }, farg: { 7: [0.96, 2.64], 35: [0.38, 1.46, 3.54], 40: [1.58, 2.50, 3.68] },   // Mama, mätt med fonemen i qa-uttal.py 2026-12-13
      skum: { 23: 1.22 }, klipp: { 31: 1.63 }, tackpaus: 1.2 }
  : EN
  ? { borta: { 26: 3.45, 27: 3.45, 33: 3.08 }, farg: { 7: [1.8, 3.35], 35: [0.25, 1.5, 4.15], 40: [1.35, 2.45, 3.6] },
      skum: { 23: 1.0 }, klipp: { 31: 2.05 }, tackpaus: 1.2 }
  : { borta: { 26: 4.04, 27: 3.93, 33: 4.20 }, farg: { 7: [1.98, 4.08], 35: [0.95, 2.6, 4.1], 40: [1.7, 3.1, 4.6] },
      skum: { 23: 2.42 }, klipp: { 31: 2.0 }, tackpaus: 2.5 };
export const BORTA = ORD.borta, FARG = ORD.farg;

const MJAU = (n, o, v) => PL && n === 8 ? ['mjau-gullig/mjau-gullig-2', o, v] : [EN && !PL && [1, 8].includes(n) ? `mjau-gullig${X}/mjau-gullig-${n}` : `mjau-gullig/mjau-gullig-${n}`, o, v];   // engelska "Hi!"/"Bye-bye!"; polska: "Hej" (1) får vara kvar, "Hej då" (8) blir det ordlösa 2   // 1 hej, 2 förtjust/glatt svar, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 pratar, 8 hej då
const BADRUM = ['badrumsljud/badrumsljud-2', 0, 0.25];

export const RADER = [
  { id: '00', d: 3.3, plats: 'Intro', bild: 'Seriens standardintro *Djuren hittar på!* (`produktion/youtube/bilderbok-intro/`, 3,3 s, som 023). ⚠ Platshållare i storyboarden: introt läggs in i filmen', ljudtext: 'introts jingel och röst', ansikte: '–' },

  { id: '01a', d: 6.0, plats: 'Papperet, helbild', malin: [[1, 3.0]], ljud: [['skogsljud/skogsljud-1', 0, 0.35], ['krita-ritar/krita-ritar-1', 0.3]],
    bild: 'Kritan ritar penselns kontur i ett lugnt drag runt hela penseln (ca 2,8 s), sedan två korta streck vid hylsans kanter', ljudtext: 'kritan ritar, skogsljud under', ansikte: '–' },
  { id: '01b', d: 7.0, plats: 'Papperet, helbild', malin: [[2, 0.3]], ljud: [['skogsljud/skogsljud-1', 0, 0.35]],
    bild: 'Konturen är klar. Kritan väntar bredvid och vajar lugnt i ca 3 s: barnet gissar', ljudtext: 'skogsljud', ansikte: '–' },
  { id: '01c', d: 0.6 + L(3) + 0.6, plats: 'Papperet → zoom in', malin: [[3, 0.6]], ljud: [['glitter/glitter-1', 0.0]],
    bild: 'Den riktiga penseln fylls i inifrån, den röda tofsen sist. Sista 0,8 s: zoom in i teckningen', ljudtext: '`glitter`', ansikte: '–' },

  { id: '1', d: 2.5 + L(4) + 1.2, plats: 'Badrummet, helbild', malin: [[4, 2.5]], ljud: [BADRUM, ['tass/tass-1', 0.3], ['tass/tass-2', 1.0], ['tass/tass-3', 1.7], MJAU(1, 2.8 + L(4))],
    bild: 'Katten trippar in från vänster, ett rött och ett gult tassavtryck efter sig, stannar och vinkar. **Hej med vinkning**', ljudtext: '`tass`, mjau hej', ansikte: 'glad' },
  { id: '1b', d: 0.5 + L(5) + 1.7 + L(6) + 0.8, plats: 'Badrummet, halvbild → närbild på mjauet', malin: [[5, 0.5], [6, 0.5 + L(5) + 1.7]], ljud: [['mjau-aah/mjau-aah-1', 0.8 + L(5)], ['svansvift/svansvift-1', 0.9 + L(5), 0.4]],
    bild: 'Katten tittar på oss, svansen vippar. **Pausen:** glatt mjau, öronen upp. Malin reagerar', ljudtext: 'glatt mjau i pausen', ansikte: 'nyfiken → jätteglad' },
  { id: '2', d: 0.4 + L(7) + 1.3, plats: 'Badrummet, närbild', malin: [[7, 0.4]], ljud: [['glimt/glimt-1', 0.4 + FARG[7][0], 0.35], ['glimt/glimt-2', 0.4 + FARG[7][1], 0.35], MJAU(2, 0.6 + L(7))],
    bild: 'Katten håller upp tassarna åt sidorna: vänster röd, höger gul. Tassen lyser till på *röd* och *gul*', ljudtext: 'förtjust mjau', ansikte: 'stolt' },
  { id: '3', d: 0.4 + L(8) + 1.7, plats: 'Badrummet, halvbild', malin: [[8, 0.4]], ljud: [['mjau-trill/mjau-trill-2', 0.8 + L(8)]],
    bild: 'Katten nickar stolt, svansen vippar. **Pausen:** stolt trill', ljudtext: '`mjau-trill` (stolt)', ansikte: 'stolt' },
  { id: '3b', d: 0.6 + L(9) + 0.8, plats: 'Närbild', ljud: [['mjau-glad/mjau-glad-2', 0.7 + L(9), 0.8]], malin: [[9, 0.6]],
    bild: 'Katten håller upp tassarna lite igen', ljudtext: '–', ansikte: 'jätteglad' },
  { id: '4', d: 0.6 + L(10) + 1.3, plats: 'Badrummet, helbild → närbild på fnisset', malin: [[10, 0.6]], ljud: [MJAU(3, 0.8 + L(10))],
    bild: 'Avtrycken på golvet, katten tittar ner på dem', ljudtext: 'fniss-mjau', ansikte: 'fnissig, tittar ner' },
  { id: '5', d: 0.3 + L(11) + 1.6, plats: 'Badrummet, halvbild katten och handfatet', malin: [[11, 0.3]], ljud: [['mjau-glad/mjau-glad-4', 0.8 + L(11)]],
    bild: 'Katten tittar mot handfatet. **Pausen:** glatt mjau och en nick', ljudtext: 'glatt mjau', ansikte: 'nyfiken → glad' },
  { id: '5b', d: 0.6 + L(12) + 3.2, plats: 'Badrummet, helbild', malin: [[12, 0.6]], ljud: [['hopp-mjuk/hopp-mjuk-1', 0.35 + L(12), 0.25], ['tass/tass-4', 0.8 + L(12)], ['hopp-mjuk/hopp-mjuk-3', 0.95 + L(12), 0.25], ['tass/tass-5', 1.4 + L(12)], ['kran/kran-1', 2.5 + L(12), 0.5]],
    bild: 'Katten kliver upp på pallen bakom handfatet (två lugna skutt), kranen börjar rinna', ljudtext: '`tass`, `kran`', ansikte: 'glad' },
  { id: '6', d: 0.6 + L(13) + 1.0, plats: 'Handfatet, närbild tassarna', malin: [[13, 0.6]], ljud: [BADRUM, ['kran/kran-1', 0, 0.5], ['plask/plask-1', 0.9, 0.5], ['plask/plask-2', 2.8, 0.5]],
    bild: 'Högra tassen under strålen (strålen slutar på tassen), droppar stänker. Färgen sitter kvar', ljudtext: '`kran`, `plask` mjukt', ansikte: 'nyfiken' },
  { id: '7', d: 0.6 + L(14) + 1.3, plats: 'Samma', malin: [[14, 0.6]], ljud: [['kran/kran-1', 0, 0.4], ['mjau-fraga/mjau-fraga-1', 0.8 + L(14)]],
    bild: 'Katten tittar på tassarna, öronen sjunker. Färgen sitter kvar', ljudtext: 'frågande mjau', ansikte: 'nyfiken, tittar på tassen, öronen sjunker' },
  { id: '8', d: 0.8 + L(15) + 1.7, plats: 'Badrummet, halvbild → närbild trumpen', malin: [[15, 0.8]], ljud: [['droppar/droppar-1', 0.1], ['droppar/droppar-1', 0.4], ['droppar/droppar-1', 0.7], MJAU(6, 1.3 + L(15))],
    bild: 'Katten skakar tassarna, droppar flyger, färgen kvar. Kranen stängs. **Pausen:** trumpet mjau, öronen ner', ljudtext: '`droppar` ×3, trumpet mjau', ansikte: 'trumpen' },
  { id: '8b', d: 0.6 + L(16) + 0.8 + L(17) + 1.0, plats: 'Badrummet, närbild', malin: [[16, 0.6], [17, 0.6 + L(16) + 0.8]], ljud: [['mjau-fraga/mjau-fraga-3', 0.7 + L(16) + 0.8 + L(17), 0.7]],
    bild: 'Katten tittar ner på tassarna, sedan på oss. Paus 1 s mellan replikerna', ljudtext: '–', ansikte: 'ledsen → nyfiken' },
  { id: '9', d: 0.8 + L(18) + 3.0, plats: 'Handfatets kant, nära bild (som 023 rad 6a)', malin: [[18, 0.8]], ljud: [['krita-ritar/krita-ritar-1', 0.9]],
    bild: 'Kritan flyger in och ritar tvålens kontur på handfatets kant (3 s), väntar och vajar: gisspaus 3 s. Katten kikar dit', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '10', d: 0.6 + L(19) + 1.2, plats: 'Samma', malin: [[19, 0.6]], ljud: [['glitter/glitter-1', 0.0], ['glimt/glimt-1', 0.2, 0.5], ['mjau-ooo/mjau-ooo-1', 0.9 + L(19)]],
    bild: 'Den riktiga tvålen fylls i inifrån, kritan flyger ut. Öronen upp. *Varsågod*', ljudtext: '`glitter`, `mjau-ooo`', ansikte: 'förvånad → glad' },
  { id: '10b', d: 1.0 + L(20) + 1.6, plats: 'Handfatet, närbild', malin: [[20, 1.0]], ljud: [MJAU(4, 1.3 + L(20))],
    bild: 'Katten lutar sig mot tvålen och nosar (nosen puffar), blundar. **Pausen:** mysig suck med spinn', ljudtext: 'mysig suck', ansikte: 'blundar, ler' },
  { id: '11', d: 0.2 + L(21) + ORD.tackpaus, plats: 'Tvålen och katten, nära', malin: [[21, 0.2]], ljud: [['mjau-fraga/mjau-fraga-2', 0.4 + L(21)]],
    bild: 'Katten tittar på tvålen. Paus 2,5 s: barnet säger tack', ljudtext: 'nyfiket mjau', ansikte: 'nyfiken' },
  { id: '12', d: 0.5 + L(22) + 1.2, plats: 'Närbild ansiktet', malin: [[22, 0.5]], ljud: [['mjau-aah/mjau-aah-2', 0.7 + L(22)]],
    bild: 'Katten nickar direkt på *Tack!*', ljudtext: 'förtjust mjau', ansikte: 'jätteglad' },
  { id: '13', d: 0.8 + L(23) + 1.1, plats: 'Handfatet, halvbild → närbild på mjauet', malin: [[23, 0.8]], ljud: [BADRUM, ['skrubb/skrubb-1', 0.3], ['puff/puff-1', 0.75, 0.45], ['puff/puff-2', 1.75, 0.45], ['moln-puff/moln-puff-2', 0.8 + ORD.skum[23], 0.4], ['mjau-ooo/mjau-ooo-2', 0.9 + L(23)]],   // kranen rinner 13–16: en loop i scenens ljud()
    bild: 'Kranen rinner, tvålen mellan tassarna (klappen), skummet växer i tre steg', ljudtext: '`skrubb`, `kran`', ansikte: 'glad' },
  { id: '14', d: 0.8 + L(24) + 1.7, plats: 'Närbild ansiktet', malin: [[24, 0.8]], ljud: [['puff/puff-3', 0.85, 0.5], MJAU(3, 1.2 + L(24))],
    bild: 'En skumtuss landar under hakan: skumskägg. Katten tittar ner på den. **Pausen:** fniss-mjau', ljudtext: 'fniss-mjau', ansikte: 'fnissig, tittar ner' },
  { id: '14b', d: 0.3 + L(25) + 1.3, plats: 'Samma', malin: [[25, 0.3]], ljud: [['mjau-glad/mjau-glad-2', 0.5 + L(25)]],
    bild: 'Katten tittar upp på oss med skägget kvar', ljudtext: 'glatt mjau', ansikte: 'jätteglad' },
  { id: '15', d: 0.6 + L(26) + 1.2, plats: 'Handfatet, närbild röda tassen', malin: [[26, 0.6]], ljud: [['skrubb/skrubb-1', 0.6 + 2.2], ['tindra/tindra-3', 0.6 + BORTA[26]], ['mjau-trill/mjau-trill-1', 0.6 + L(26) + 0.2, 0.7]],
    bild: 'Skummet runt vänstra tassen blir rosa-rött; den röda färgen är borta på *"borta!"*. **Shorten börjar här**', ljudtext: '`skrubb`, `tindra-3` på "borta"', ansikte: 'glad' },
  { id: '16', d: 0.6 + L(27) + 1.2, plats: 'Samma, gula tassen', malin: [[27, 0.6]], ljud: [['skrubb/skrubb-2', 0.6 + 2.5], ['tindra/tindra-4', 0.6 + BORTA[27]], ['mjau-aah/mjau-aah-3', 0.6 + L(27) + 0.2, 0.7]],
    bild: 'Skummet runt högra tassen blir ljusgult; gult borta på *"borta!"* (vänstra redan ren)', ljudtext: '`skrubb`, `tindra-3` på "borta"', ansikte: 'glad' },
  { id: '17', d: 0.5 + L(28) + 1.9, plats: 'Badrummet, halvbild', malin: [[28, 0.5]], ljud: [['tindra/tindra-3', 0.3, 0.5], ['mjau-spinn/mjau-spinn-1', 0.8 + L(28)]],
    bild: 'Katten håller upp två rena tassar. **Pausen:** spinn', ljudtext: '`mjau-spinn`', ansikte: 'stolt' },
  { id: '17b', d: 0.6 + L(29) + 0.8, plats: 'Närbild ansiktet', ljud: [['svansvift/svansvift-2', 0.2, 0.4], ['mjau-glad/mjau-glad-4', 0.7 + L(29)]], malin: [[29, 0.6]],
    bild: 'Svansen vippar', ljudtext: '–', ansikte: 'jätteglad' },
  { id: '18', d: 0.6 + L(30) + 1.3, plats: 'Samma', malin: [[30, 0.6]], ljud: [['mjau-fraga/mjau-fraga-4', 0.8 + L(30)]],
    bild: 'Katten tittar på tassarna, sedan åt vänster och höger. Den blå fläcken på högra örat syns lite', ljudtext: 'frågande mjau', ansikte: 'nyfiken' },
  { id: '19a', d: ORD.klipp[31], plats: 'Samma (örat syns)', malin: [[31, 0.3]],
    bild: '*Kan du hjälpa katten?* Klipp efter 2 s', ljudtext: 'tyst', ansikte: 'nyfiken' },
  { id: '19b', d: 0.3 + L(31) - ORD.klipp[31] + 4.6, plats: 'Närbild örat (klipp)', ljud: [['glimt/glimt-2', 0.3 + L(31) - ORD.klipp[31] + 3.0, 0.35]],
    bild: 'Den blå fläcken på örat. Paus 5 s; efter ca 3 s skimrar fläcken svagt', ljudtext: 'tyst, `glimt-2` svagt', ansikte: 'nyfiken' },
  { id: '20', d: 0.4 + L(32) + 1.2, plats: 'Samma', malin: [[32, 0.4]], ljud: [['glimt/glimt-1', 0.2, 0.6], ['mjau-oj/mjau-oj-1', 0.6 + L(32)]],
    bild: 'Fläcken skimrar tydligt, örat vippar', ljudtext: '`mjau-oj`, `glimt`', ansikte: 'förvånad' },
  { id: '21', d: 0.7 + L(33) + 1.4, plats: 'Samma', malin: [[33, 0.7]], ljud: [['skrubb/skrubb-1', 0.7], ['tindra/tindra-3', 0.7 + BORTA[33]], ['mjau-ooo/mjau-ooo-1', 0.9 + L(33), 0.8]],
    bild: 'Skumtussen svävar upp och snurrar över örat, katten blundar. Blått borta på *"borta!"*', ljudtext: '`skrubb`, `tindra-3` på "borta"', ansikte: 'blundar, ler' },
  { id: '22', d: 0.8 + L(34) + 0.8, plats: 'Badrummet, halvbild', malin: [[34, 0.8]], ljud: [BADRUM, ['blubb/blubb-1', 0.3, 0.45], ['blubb/blubb-2', 0.7, 0.45], ['blubb/blubb-3', 1.1, 0.45], ['mjau-oj/mjau-oj-2', 0.8 + L(34) + 0.1, 0.8]],
    bild: 'En röd bubbla stiger ur handfatet, sedan en gul, sedan en blå', ljudtext: '–', ansikte: 'förvånad' },
  { id: '23', d: 0.3 + L(35) + 1.3, plats: 'Samma', malin: [[35, 0.3]], ljud: [['pop/pop-1', 0.3 + FARG[35][0]], ['pop/pop-2', 0.3 + FARG[35][1]], ['pop/pop-4', 0.3 + FARG[35][2]], MJAU(3, 0.5 + L(35))],
    bild: 'Bubblorna spricker en i taget på färgorden, katten tittar efter varje. **Shorten slutar här**', ljudtext: '`pop` ×3, fniss-mjau', ansikte: 'fnissig' },
  { id: '24', d: 0.6 + L(36) + 1.7, plats: 'Samma', malin: [[36, 0.6]], ljud: [['droppar/droppar-1', 0.1], ['droppar/droppar-1', 0.4], ['droppar/droppar-1', 0.7], ['handduk-gnugg/handduk-gnugg-1', 0.9, 0.5], MJAU(4, 0.8 + L(36))],
    bild: 'Droppar från tassarna. Handduken från kroken glider ner framför tassarna och upp igen', ljudtext: '`droppar`, mysig suck', ansikte: 'blundar, ler' },
  { id: '25', d: 0.5 + L(37) + 1.9, plats: 'Samma', malin: [[37, 0.5]], ljud: [MJAU(7, 0.9 + L(37))],
    bild: 'Katten tittar mot den tomma väggen bredvid handfatet. **Pausen:** tre mjau', ljudtext: '`mjau-gullig-7` (tre mjau)', ansikte: 'glad, tittar åt sidan' },
  { id: '25b', d: 0.3 + L(38) + 0.8, plats: 'Närbild ansiktet', malin: [[38, 0.3]], ljud: [['mjau-prat/mjau-prat-1', 0.4 + L(38), 0.7]],
    bild: 'Katten tittar på väggen igen', ljudtext: '–', ansikte: 'nyfiken' },
  { id: '26', d: Math.max(0.9 + 4.0, 0.8 + L(39)) + 1.0, plats: 'Samma', malin: [[39, 0.8]], ljud: [['krita-ritar/krita-ritar-1', 0.9]],
    bild: 'Kritan flyger in och ritar papperet på väggen, sedan tre tassavtryck (4 s). Konturen står kvar 1 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken, tittar på väggen' },
  { id: '27', d: 0.6 + L(40) + 1.3, plats: 'Samma', malin: [[40, 0.6]], ljud: [['glitter/glitter-1', 0.0], ['glimt/glimt-1', 0.6 + FARG[40][2], 0.5], ['mjau-ooo/mjau-ooo-1', 0.9 + L(40)]],
    bild: 'Papperet fylls i, avtrycken röd, gul, blå på färgorden. Kritan flyger ut', ljudtext: '`glitter`, `glimt`, `mjau-ooo`', ansikte: 'förvånad → jätteglad' },
  { id: '28', d: 0.5 + L(41) + 1.3, plats: 'Halvbild, katten och målningen', malin: [[41, 0.5]], ljud: [['mjau-trill/mjau-trill-1', 0.7 + L(41)]],
    bild: 'Katten nickar stolt, svansen vippar. På *Tack, kritan!* nickar katten', ljudtext: 'förtjust mjau', ansikte: 'stolt' },
  { id: '28b', d: 0.3 + L(42) + 1.6, plats: 'Samma', malin: [[42, 0.3]], ljud: [MJAU(2, 0.8 + L(42))],
    bild: 'Katten tittar på oss. **Pausen:** glatt mjau och en nick', ljudtext: 'glatt mjau', ansikte: 'glad' },
  { id: '28c', d: 0.6 + L(43) + 0.9, plats: 'Närbild ansiktet', malin: [[43, 0.6]], ljud: [MJAU(3, 0.7 + L(43))],
    bild: 'Katten myser', ljudtext: '–', ansikte: 'blundar, ler' },
  { id: '29', d: 0.7 + L(44) + 1.3, plats: 'Badrummet, halvbild', malin: [[44, 0.7]], ljud: [MJAU(8, 0.9 + L(44))],
    bild: 'Katten vinkar (armen bakom kroppen, snett ut förbi kanten), tvålen på kanten. **Hej då med vinkning**', ljudtext: 'mjau hej då', ansikte: 'jätteglad' },
  { id: '30', d: 0.6 + L(45) + 1.4, plats: 'Samma', malin: [[45, 0.6]], ljud: [['mjau-aah/mjau-aah-4', 0.8 + L(45)], ['mjau-glad/mjau-glad-2', 0.5 + L(45) - 0.4, 0.6]],
    bild: 'Katten vinkar klart, armen sjunker', ljudtext: 'mjau hej då', ansikte: 'glad' },
  { id: '31', d: 2.5, plats: 'Badrummet → kritirisen', bild: 'Kritirisen drar ihop sig runt katten och målningen', ljudtext: '–', ansikte: 'glad' },
];

// Malin efter handlingen: rörelsen först, repliken 0,4–0,8 s in eller när det landar; frågor före.
// 0,15 s extra luft (förut 0,7) på varje rad med en replik (som 023), inte i ritintrot och inte före klippet i 19a.
export const GLES = 0.15;   // 0,7 → 0,15 efter Sannas feedback 2026-11-25: "a bit faster pace"
for (const r of RADER) if (r.malin && !['01a', '01b', '19a'].includes(r.id)) r.d += GLES;

// Engelska (Sanna 2026-12-04: "Shanny is overall a bit too fast. In between lines need pauses and time for reactions"): rösten rörs
// inte (malin-taltempo). PAUS efter varje replik och ett reaktionsslag SLAG (s) efter frågor och händelser, som 066, i slutet av
// raden: kattens svar, öronen eller leendet hinner synas innan nästa replik. Inte i ritintrot och inte i klippet 19a.
export const PAUS = 0.6, SLAG = { '1': 0.4, '1b': 0.8, '2': 0.6, '3': 1.0, '3b': 0.4, '4': 0.8, '5': 1.0, '5b': 0.4, '6': 0.6, '7': 0.6,
  '8': 1.0, '8b': 1.2, '10': 0.8, '10b': 0.8, '11': 0.6, '12': 0.4, '13': 0.8, '14': 1.0, '14b': 1.0, '15': 0.6, '16': 0.6, '17': 0.8,
  '17b': 0.4, '18': 1.2, '20': 0.8, '21': 0.6, '22': 0.6, '23': 0.8, '24': 0.6, '25': 1.2, '25b': 0.8, '27': 1.0, '28': 0.6, '28b': 1.2,
  '28c': 0.4, '29': 0.6, '30': 0.4 };
if (EN) for (const r of RADER) if (r.malin && !['01a', '01b', '19a'].includes(r.id)) r.d += PAUS + (SLAG[r.id] ?? 0);
