// Raderna för 036 Hunden äter julmat: ett uppslag per rad (manus.md), delade som 022 där kritan ritar (a: kommer in / ritar
// konturen, b: fylls i). Scenen (../scener/koket/index.html) räknar starttiderna ur summan av d.
// d = radens längd i s. malin = [[replikens nr i ROST, sekunder in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a,
// sekunder in i raden, volym (valfri, annars familjens standard i scenen), längd (valfri, kortas med uttoning)]].
// Inga BYT-/GLADARE-lager: de riktiga ljuden står här direkt.
// ROST = [filnamn i assets/ljud/roster/hunden-ater-julmat/, uppmätt längd i s, text]. Längderna ur ../rost-langder.txt (tagning b,
// −3 dBFS, 2026-11-14), texterna ur ../rost.txt. Byts en tagning: mät om och klistra in här.
// EN=1 (node) eller ?en (webbläsaren): engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-05.
// Rad 11 ("Ska vi säga tack?") finns inte på engelska (längd 0): Malin säger direkt "Thank you, crayon!" (som 021).
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const ROST = EN ? (await import('./rostdata-en.mjs')).ROST : [
  ['01-kritan-ritar', 1.91, 'Kritan ritar …'],
  ['02-vad-blir-det', 1.86, 'Hm … vad blir det nu?'],
  ['03-hund', 1.98, 'Oj! En hund!'],
  ['04-hej-hunden-god-jul', 2.67, 'Hej, hunden! Hej, hej! God jul!'],
  ['05-ljusen-lyser', 3.09, 'Titta, ljusen lyser. Det är jul!'],
  ['06-kurrar-i-magen', 2.92, 'Oj! Det kurrar i magen!'],
  ['07-julbordet-tomt', 2.32, 'Oj då. Julbordet är visst tomt.'],
  ['08-vad-gor', 1.66, 'Hm … vad gör vi nu?'],
  ['09-titta-kritan-ritar', 2.48, 'Titta! Kritan ritar något.'],
  ['10-julskinka-varsagod', 3.00, 'En julskinka! Varsågod, hunden.'],
  ['11-saga-tack', 1.89, 'Ska vi säga tack?'],
  ['12-tack', 0.60, 'Tack!'],
  ['13-sniff-sniff', 2.55, 'Sniff, sniff! Mmm, vad gott det luktar!'],
  ['14-kritan-ritar-igen', 1.54, 'Kritan ritar igen …'],
  ['15-en-pepparkaka', 1.72, 'En pepparkaka!'],
  ['16-glas-mjolk', 1.61, 'Och ett glas mjölk!'],
  ['17-sa-mycket-julmat', 2.00, 'Oj, så mycket julmat!'],
  ['18-ska-du-ata', 1.16, 'Ska du äta nu?'],
  ['19-skinkan-mums', 4.00, 'Först skinkan. En tugga … mums!'],
  ['20-pepparkakan-mums', 4.57, 'Och pepparkakan. En tugga … mums!'],
  ['21-smulor-pa-nosen', 2.62, 'Oj! Smulor på nosen!'],
  ['22-slick-slick-borta', 1.82, 'Slick, slick … borta!'],
  ['23-mjolken-vet-inte-var', 3.65, 'Oj, mjölken! Hunden vet inte var.'],
  ['24-kan-du-hjalpa', 3.65, 'Kan du hjälpa hunden? Kan du se var mjölken är?'],
  ['25-ja-dar-bakom-ljusen', 1.38, 'Ja, där!'],
  ['26-vick-oj-oj', 2.14, 'Oj! Oj, oj, oj!'],
  ['27-mjolken-skvatte', 3.03, 'Plask! Mjölken skvätte ut.'],
  ['28-gor-ingenting', 2.05, 'Det gör ingenting. Det kan hända.'],
  ['29-kritan-ritar-handduk', 2.78, 'Titta! Kritan ritar en handduk.'],
  ['30-torka-torka-borta', 2.68, 'Torka, torka … borta!'],
  ['31-mjolken-mums', 4.23, 'Och nu mjölken. En klunk … mums!'],
  ['32-mjolkmustasch', 2.47, 'Ha ha! En mjölkmustasch!'],
  ['33-matt-i-magen', 2.65, 'Mmm … mätt i magen.'],
  ['34-saga-god-jul', 2.23, 'Kan du säga god jul till hunden?'],
  ['35-god-jul', 1.04, 'God jul!'],
  ['36-hej-da-hunden', 0.84, 'Hej då, hunden!'],
  ['37-vi-ses-snart', 3.18, 'Hej då! Vi ses snart!'],
];
export const L = n => ROST[n - 1][1];
// Ordens tider inne i replikerna (s in i filen), mätta 2026-11-14 med whisper-cli (large-v3-turbo, -ml 1) och RMS/silencedetect
// −35 dB på tagning b. tugga/mums: biten på "tugga", resten borta på "mums!" (31: "klunk"). borta: fläcken/smulorna borta på ordet.
// 13: whisper hör bara "Mmm, vad gott det luktar!"; början (0,05–0,35 s) är två svaga nosljud i stället för orden "Sniff, sniff!"
// (står i ljud-effekter.md). Nosryckningarna läggs där: sniff [0,1, 0,3].
// EN: whisper -ml 1 på Shannys filer (sniff, bite/sip, yum, lick, gone, wipe, clean), 2026-12-05.
export const ORD = EN ? {
  13: { sniff: [0.05, 0.43] },             // "Sniff, sniff!"
  19: { tugga: 2.13, mums: 3.21 },         // "One bite… yum!"
  20: { tugga: 1.57, mums: 2.38 },
  22: { slick: [0.05, 0.6], borta: 1.45 }, // "Lick, lick… all gone!" (borta på "gone")
  30: { torka: [0.05, 0.64], borta: 1.62 },// "Wipe, wipe… all clean!" (borta på "clean")
  31: { tugga: 1.47, mums: 2.54 },         // "One sip… yum!"
} : {
  13: { sniff: [0.1, 0.3] },
  19: { tugga: 1.9, mums: 3.09 },
  20: { tugga: 2.35, mums: 3.63 },
  22: { slick: [0.15, 0.45], borta: 1.15 },
  30: { torka: [0.3, 0.9], borta: 2.0 },
  31: { tugga: 2.2, mums: 3.33 },
};

export const RADER = [
  // Introt är det gemensamma bilderboksintrot (produktion/youtube/bilderbok-intro), det sätts före i film/satt-ihop.sh.
  { id: '01a', d: 6.0, plats: 'Papperet, helbild', malin: [[1, 1.0]], bild: 'Kritan kommer in och börjar rita hundens kontur' },
  { id: '01b', d: 7.5, plats: 'Papperet, helbild', malin: [[2, 0.0]], bild: 'Konturen ritas klar (hängöronen och armarna som egna drag), kritan väntar och svajar: barnet gissar' },
  { id: '01c', d: 0.6 + L(3) + 0.5, plats: 'Papperet → zoom in', malin: [[3, 0.6]], ljud: [['glitter/glitter-4', 0.0]],
    bild: 'Den riktiga hunden fylls i inifrån. Sista 0,8 s: zoom in i teckningen' },

  { id: '1', d: 6.4 + L(4) + 1.6, plats: 'Köket, helbild', malin: [[4, 6.4]],
    ljud: [['tass/tass-2', 0.5], ['tass/tass-5', 1.0], ['tass/tass-2', 1.5], ['tass/tass-5', 2.6], ['tass/tass-2', 3.1], ['tass/tass-5', 3.6], ['tass/tass-2', 4.1], ['landa-mjuk/landa-mjuk-1', 5.3], ['vov-hej/vov-hej-1', 6.7 + L(4)]],
    bild: 'Julköket, lågorna fladdrar. Hunden trippar in från vänster, går uppför pallens två steg (riggens trappa), hoppar över till stolen bakom bordet och vinkar; Malin 0,5 s in i vinken' },
  { id: '2', d: 1.0 + L(5) + 1.2, plats: 'Köket, närbild glaset på matbordet', malin: [[5, 1.0]], ljud: [['vov-ja/vov-ja-1', 1.3 + L(5)]],
    bild: 'Närbild på ljusstaken, lågorna fladdrar och lyser upp lite' },
  { id: '3', d: 1.2 + L(6) + 1.2, plats: 'Köket, halvbild', malin: [[6, 1.2]], ljud: [['kurr/kurr-1', 0.1, null, 1.3], ['vov-pip/vov-pip-1', 1.5 + L(6)]],
    bild: 'Magen kurrar: kroppen breddas två gånger, hunden tittar ner. Kurret före repliken' },
  { id: '4', d: 0.6 + L(7) + 1.3 + L(8) + 1.3, plats: 'Köket, närbild bordet', malin: [[7, 0.6], [8, 0.6 + L(7) + (EN ? 1.6 : 1.3)]], ljud: [['vov-gullig/vov-gullig-6', 0.8 + L(7)]],
    bild: 'Bordet är tomt (ljusstaken står på bakbordet). Öronen faller. Ett ledset vov i pausen' },

  { id: '5a', d: 2.3, plats: 'Köket, helbild', bild: 'Kritan kommer in uppifrån höger, ner mot tallriken' },
  { id: '5b', d: 7.5, plats: 'Köket, närbild tallriken', malin: [[9, 0.9]], bild: 'Kritan ritar skinkans kontur på tallriken (4 s), väntar och svajar: gisspaus' },
  { id: '5c', d: 0.6 + L(10) + 0.9, plats: 'Samma', malin: [[10, 0.6]], ljud: [['glitter/glitter-1', 0.0]], bild: 'Skinkan fylls i inifrån, kritan flyger ut' },
  EN ? { id: '6', d: 1.8, plats: 'Köket, halvbild', ljud: [['vov-gullig/vov-gullig-5', 0.2]], bild: 'Hunden tittar på skinkan, öronen upp, glittriga ögon (ingen tack-fråga på engelska)' } :
  { id: '6', d: 1.1 + L(11) + 1.8, plats: 'Köket, halvbild', malin: [[11, 1.1]], ljud: [['vov-gullig/vov-gullig-5', 0.2]],
    bild: 'Hunden tittar på skinkan, öronen upp, glittriga ögon. Paus 2,5 s: barnet säger tack' },
  { id: '7', d: 0.4 + L(12) + 1.3, plats: 'Samma', malin: [[12, 0.4]], ljud: [['vov-ja/vov-ja-2', 0.5 + L(12)]], bild: 'Hunden nickar direkt på "Tack!"' },
  { id: '8', d: 0.6 + L(13) + 2.6, plats: 'Köket, närbild skinkan', malin: [[13, 0.6]], ljud: [['nos/nos-2', 0.15], ['flamt-valp/flamt-valp-1', 0.8 + L(13)]],
    bild: 'Nosen sträcks mot skinkan, två små ryck, svansen viftar' },
  { id: '9a', d: 1.6 + L(14) + 2.0, plats: 'Köket, närbild framkanten', malin: [[14, 1.6]], bild: 'Kritan ritar pepparkakshjärtat bredvid tallriken (repliken 0,4 s in i ritandet)' },
  { id: '9b', d: 0.6 + L(15) + 0.8, plats: 'Samma', malin: [[15, 0.6]], ljud: [['glitter/glitter-2', 0.0]], bild: 'Pepparkakan fylls i' },
  { id: '10a', d: 3.0, plats: 'Köket, närbild glaset på matbordet', bild: 'Kritan ritar glasets kontur på bakbordet, vid ljusstaken' },
  { id: '10b', d: 0.6 + L(16) + 1.0, plats: 'Samma', malin: [[16, 0.6]], ljud: [['glitter/glitter-3', 0.0]], bild: 'Glaset fylls i, kritan flyger ut uppåt höger' },
  { id: '11', d: 1.0 + L(17) + 1.8, plats: 'Köket, halvbild', malin: [[17, EN ? 1.3 : 1.0]], ljud: [['vov-ja/vov-ja-3', 0.2], ['vov-fniss/vov-fniss-6', (EN ? 1.6 : 1.3) + L(17)]],
    bild: 'Hunden ser all mat, öronen vippar' },
  { id: '12', d: 0.3 + L(18) + 1.8, plats: 'Köket, halvbild', malin: [[18, 0.3]], ljud: [['vov-ja/vov-ja-4', 0.7 + L(18)]], bild: 'Hunden framför maten, nickar. Shorten börjar här' },
  { id: '13', d: 0.3 + L(19) + 2.2, plats: 'Köket, närbild skinkan', malin: [[19, 0.3]],
    ljud: [['nom/nom-2', 0.3 + ORD[19].tugga], ['mums/mums-5', 0.6 + L(19)]],
    bild: 'Hunden böjer sig mot skinkan: en bit borta på "tugga", resten borta på "mums!"' },
  { id: '14', d: 0.3 + L(20) + 2.2, plats: 'Köket, närbild framkanten', malin: [[20, 0.3]],
    ljud: [['knaster/knaster-2', 0.3 + ORD[20].tugga, null, 1.0], ['mums/mums-6', 0.6 + L(20)]],
    bild: 'Samma med pepparkakan, krsch på "tugga"' },
  { id: '15', d: 0.6 + L(21) + 1.4, plats: 'Köket, närbild hunden', malin: [[21, 0.6]], ljud: [['vov-fniss/vov-fniss-3', 0.9 + L(21)]],
    bild: 'Hunden reser sig med smulor på nosen' },
  { id: '16', d: 0.6 + L(22) + 2.0, plats: 'Samma', malin: [[22, 0.6]], ljud: [['slick/slick-1', 0.6, null, 1.1], ['tindra/tindra-4', 0.6 + ORD[22].borta]],
    bild: 'Tungan slickar två gånger på "slick, slick", smulorna borta på "borta!"' },
  { id: '17', d: 0.9 + L(23) + 1.2, plats: 'Köket, halvbild', malin: [[23, 0.9]], ljud: [['vov-gullig/vov-gullig-5', 1.1 + L(23)]],
    bild: 'Hunden letar först (tittar åt vänster), Malin 0,9 s in, sedan tittar han åt höger på "vet inte var". Glaset står kvar på matbordet' },
  { id: '18a', d: 0.3 + L(24) + 0.2, plats: 'Köket, helbild', malin: [[24, 0.3]], bild: 'Bred bild för frågan' },
  { id: '18b', d: 4.1, plats: 'Köket, närbild glaset på matbordet', ljud: [['glimt/glimt-1', 2.1]], bild: 'Paus 5 s: barnet pekar. Efter 3 s skimrar glaset' },
  { id: '19', d: 0.5 + L(25) + 1.6, plats: 'Samma', malin: [[25, 0.5]], ljud: [['tindra/tindra-3', 0.0], ['vov-ja/vov-ja-1', 0.8 + L(25)]],
    bild: 'Kritan drar fram glaset bakom ljusstaken, det skimrar, hunden tittar dit och blir jätteglad' },
  { id: '19a', d: 2.7 + L(26) + 0.6, plats: 'Köket, halvbild', malin: [[26, 2.7]], ljud: [['vick/vick-1', 2.25, null, 1.3], ['glas-klirr/glas-klirr-1', 2.2]],
    bild: 'Kritan bär glaset i en lugn båge fram till stora bordet, nosen puttar till det, det vickar' },
  { id: '19b', d: 0.5 + L(27) + 1.4, plats: 'Köket, närbild glaset', malin: [[27, 0.5]], ljud: [['plask/plask-3', 0.15], ['vov-gullig/vov-gullig-6', 0.8 + L(27)]],
    bild: 'Det skvätter: en vit mjölkpöl på duken, glaset står kvar halvfullt. Öronen faller' },
  { id: '19c', d: 0.8 + L(28) + 1.8, plats: 'Köket, halvbild', malin: [[28, 0.8]], bild: 'Hunden tittar ner på pölen, öronen hänger' },
  { id: '19d', d: 5.0, plats: 'Köket, närbild pölen', malin: [[29, 1.6]], bild: 'Kritan kommer in och ritar handdukens kontur bredvid pölen (3 s), repliken 0,4 s in i ritandet' },
  { id: '19d2', d: 1.6, plats: 'Samma', ljud: [['glitter/glitter-4', 0.0]], bild: 'Handduken fylls i, kritan flyger ut' },
  { id: '19e', d: 0.6 + L(30) + 2.0, plats: 'Samma', malin: [[30, 0.6]], ljud: [['skrubb/skrubb-1', 0.4, null, 2.2], ['tindra/tindra-4', 0.6 + ORD[30].borta], ['vov-ja/vov-ja-2', 0.9 + L(30)]],
    bild: 'Handduken glider fram och tillbaka över pölen, pölen borta på "borta!", öronen upp' },
  { id: '20', d: 0.3 + L(31) + 2.5, plats: 'Köket, närbild glaset', malin: [[31, 0.3]], ljud: [['slurp/slurp-3', 0.3 + ORD[31].tugga], ['mums/mums-7', 0.6 + L(31)]],
    bild: 'Hunden håller glaset i tassen upp till munnen, en klunk på "klunk", mjölken sjunker, ställer ner det' },
  { id: '21', d: 0.6 + L(32) + 1.6, plats: 'Köket, närbild hunden', malin: [[32, 0.6]], ljud: [['vov-fniss/vov-fniss-1', 0.9 + L(32)]], bild: 'Hunden reser sig med vit mustasch. Shorten slutar här' },
  { id: '22', d: 0.6 + L(33) + 2.8, plats: 'Köket, halvbild', malin: [[33, 0.6]], ljud: [['vov-gullig/vov-gullig-4', 0.9 + L(33)]], bild: 'Hunden blundar nöjt, öronen hänger mjukt' },
  { id: '23', d: 0.6 + L(34) + 3.3, plats: 'Köket, helbild', malin: [[34, 0.6]], bild: 'Helbild med ljusen, hunden tittar ut mot barnet, blinkar, svansen viftar. Paus 4 s' },
  { id: '24', d: 0.5 + L(35) + 1.3, plats: 'Samma', malin: [[35, 0.5]], ljud: [['landa-mjuk/landa-mjuk-1', 0.75], ['vov-hej/vov-hej-2', 0.7 + L(35)]], bild: 'Ett litet glatt skutt, "God jul!"' },
  { id: '25', d: 0.6 + L(36) + 1.8, plats: 'Samma', malin: [[36, 0.6]], ljud: [['vov-hejda/vov-hejda-1', 0.9 + L(36)]], bild: 'Hunden vinkar (armen bakom kroppen, snett ut)' },
  { id: '26', d: 0.5 + L(37) + 1.6, plats: 'Samma', malin: [[37, 0.5]], bild: 'Vinkar klart, armen sänks' },
  { id: '27', d: 2.5, plats: 'Köket → kritirisen', bild: 'Kritirisen drar ihop sig runt hunden' },
];

export const GLES = 0.7;   // 0,7 s extra luft på varje rad med en replik (som 022), inte i ritintrots 01a/01b
for (const r of RADER) if (r.malin && !['01a', '01b'].includes(r.id)) r.d += GLES;

// Engelska (Sanna 4/12: "Shanny is overall a bit too fast. In between lines need pauses and time for reactions."): rösten saktas
// aldrig ner (minnet malin-taltempo). I stället PAUS_EN efter varje rad med en replik och ett reaktionsslag SLAG_EN (s) efter frågor och
// händelser, där hundens svar, öronen eller leendet hinner synas före nästa replik. Läggs sist i raden, så att allt inne i raden
// (ljuden, ORD, rörelserna) står kvar på sina tider. Inte i ritintrot. Bara EN (som 021).
// QA 2026-12-06: två hundljud slutade bara 0,1 s före nästa replik. Rad 4 ("Hmm… what should we do?") och rad 11 ("Whoa! So much
// Christmas food!" med fnisset efter) börjar 0,3 s senare på engelska, inne i raden (radlängden och bilden är oförändrade).
export const PAUS_EN = 0.6;
export const SLAG_EN = { '1': 0.4, '2': 0.4, '3': 0.6, '4': 0.6, '5c': 0.4, '7': 0.6, '8': 0.6, '11': 0.6, '12': 0.4, '13': 0.6, '14': 0.6,
  '15': 0.6, '16': 0.4, '17': 0.6, '19': 0.6, '19b': 0.8, '19c': 0.6, '19e': 0.6, '20': 0.6, '21': 0.8, '22': 0.6, '24': 0.4, '25': 0.4 };
if (EN) for (const r of RADER) if (r.malin && !['01a', '01b', '01c'].includes(r.id)) r.d += PAUS_EN + (SLAG_EN[r.id] || 0);
