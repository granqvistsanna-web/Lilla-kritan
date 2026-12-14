// Storyboardens rader för 064 Vintern i boken: en stillbild per uppslag i manus.md (förlaga: 063 rader.mjs).
// bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna i three.js-boken (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, sekunder in i bilden]]. ljud = [[fil under assets/ljud/effekter/ (utan .m4a), s in, volym?]].
// s = bildens läge i boken (scen.js läser det).
//
// Malins repliker, uppmätta (filernas längd efter normalisering). Tagning 1, grind 3 godkänd 2026-11-27.
// Orden som bilden träffar är mätta med whisper (ord för ord) 2026-11-27 och står vid raderna (ORD).
export const UPPSKATTAD = false;
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur ../en/rost.txt, längderna i rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-04
// DE: tyska (?de, DE=1), Mamas repliker ur ../de/rost.txt, längderna i rostdata-de.mjs, 2026-12-13. EN är sann även för tyska: samma pauser som engelskan.
// En struken replik (25) har längd 0 och spelas inte (uppslag.js).
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias repliker ur ../pl/rost.txt, samma upplägg som DE, 2026-12-13
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
  ['01-titta-en-bok', 1.43, 'Titta! En bok.'],
  ['02-vinter-i-boken', 1.97, 'Oj, det är vinter i boken.'],
  ['03-var-ar-snon', 2.34, 'Det är kallt. Men var är snön?'],
  ['04-kritan-ritar', 1.62, 'Kritan ritar …'],
  ['05-vad-blir-det', 1.95, 'Hm … vad blir det nu?'],
  ['06-en-snoflinga', 1.24, 'En snöflinga.'],
  ['07-det-snoar', 1.73, 'Titta, det snöar.'],
  ['08-vit-och-kall', 2.13, 'Snön är vit och kall.'],
  ['09-hej-kaninen', 2.27, 'Hej, kaninen! Hej, hej!'],
  ['10-tycker-om-snon', 1.65, 'Tycker du om snön, kaninen?'],
  ['11-leka-i-snon', 1.99, 'Jaså, du vill leka i snön.'],
  ['12-snon-knarrar', 3.75, 'Knarr, knarr. Snön knarrar när du går.'],
  ['13-landar-pa-oronen', 1.72, 'Snön landar på öronen.'],
  ['14-fryser-du', 1.38, 'Fryser du om öronen?'],
  ['15-vad-gor-vi-nu', 1.64, 'Hm … vad gör vi nu?'],
  ['16-kritan-ritar-nagot', 2.40, 'Titta, kritan ritar något.'],
  ['17-ett-pannband-varsagod', 2.92, 'Ett pannband! Varsågod, kaninen.'],
  ['18-tack-kritan', 1.09, 'Tack, kritan!'],
  ['19-tar-pa-pannbandet', 1.85, 'Kaninen tar på sig pannbandet.'],
  ['20-bara-ett-ora', 2.61, 'Plopp! … Oj, bara ett öra.'],
  ['21-dar-kom-det', 2.51, 'Plopp! Där kom det.'],
  ['22-skont-med-pannbandet', 1.95, 'Är det skönt med pannbandet?'],
  ['23-oronen-varma', 3.39, 'Mmm, nu är öronen varma igen.'],
  ['24-gora-snogubbe', 1.53, 'Ska du göra en snögubbe?'],
  ['25-ja-en-stor', 1.59, 'Ja, en stor!'],
  ['26-rulla-snoboll', 2.67, 'Rulla, rulla … snöboll!'],
  ['27-stor-mellan-liten', 2.79, 'En stor, en mellan och en liten.'],
  ['28-en-tva-tre', 2.74, 'En, två, tre snöbollar.'],
  ['29-sno-pa-huvudet', 2.71, 'Hoppsan! Snö på huvudet.'],
  ['30-vem-piper', 1.21, 'Vem är det som piper?'],
  ['31-det-ar-faglarna', 2.78, 'Det är fåglarna! De sitter i trädet.'],
  ['32-en-rod-fagel', 1.32, 'En röd fågel.'],
  ['33-en-bla-fagel', 1.30, 'En blå fågel.'],
  ['34-och-en-gul', 1.33, 'Och en gul fågel.'],
  ['35-faglarna-sager-hej', 2.45, 'Fåglarna säger hej till dig, kaninen.'],
  ['36-vad-ska-det-bli', 2.82, 'Tre snöbollar … vad ska det bli av dem?'],
  ['37-ja-en-snogubbe', 1.76, 'Ja, en snögubbe!'],
  ['38-roligt-i-snon', 1.72, 'Var det roligt i snön, kaninen?'],
  ['39-hej-da-kaninen', 1.14, 'Hej då, kaninen!'],
  ['40-hej-da-snoflingan', 1.30, 'Hej då, snöflingan!'],
  ['41-hej-da-faglarna', 1.12, 'Hej då, fåglarna!'],
  ['42-hej-da-snogubben', 1.29, 'Hej då, snögubben!'],
  ['43-vi-ses-snart', 2.49, 'Hej då! Vi ses snart!'],
  // snögubbens delar (Sanna 2026-11-28 "adding nose eyes arms"): Sannas tagning 10:45, delad med verktyg/dela-tagning.py, topp −3 dB
  ['37b-inget-ansikte', 2.46, 'Men snögubben har inget ansikte.'],
  ['37c-tva-ogon', 1.19, 'Två ögon …'],
  ['37d-en-morot', 1.64, '… och en morot till näsa!'],
  ['37e-tva-armar', 1.78, 'Två armar av pinnar.'],
  ['37f-rod-halsduk', 3.00, 'Och en röd halsduk, så att snögubben inte fryser.'],
  ['37g-vad-fin', 1.86, 'Vad fin snögubben blev!'],
  // den längre snögubben (Sanna 28/11: kaninen hittar delarna själv, kritan ritar moroten, snögubben blir levande): ElevenLabs v3-API, Malin, stability 0,5, similarity 0,75, topp −3 dB
  ['44-dar-ar-tva-stenar', 1.92, 'Där är två stenar!'],
  ['45-dar-ar-tva-pinnar', 1.30, 'Där är två pinnar!'],
  ['46-ingen-nasa', 2.00, 'Men snögubben har ingen näsa.'],
  ['47-en-morot', 1.68, 'En morot!'],
  ['48-snogubben-blinkar', 2.47, 'Oj! Snögubben blinkar!'],
  // hej då, samma i alla böcker (Sanna 2026-12-02, mix 7): ElevenLabs v4, Malin, produktion/ljud-original/roster/slut-1202/64-slut-1 … 8, tystnaden trimmad, topp −3 dB
  ['49-vilken-kul-vinterdag', 2.50, 'Åh, vilken kul vinterdag!'],
  ['50-ska-du-ga-in', 3.30, 'Vad sa du, kaninen? Ska du gå in och värma dig nu?'],
  ['51-ja-vad-skont', 1.71, 'Ja, vad skönt!'],
  ['52-da-sager-vi-hej-da', 1.57, 'Då säger vi hej då.'],
  ['53-hej-da-snoflingan-2', 1.94, 'Hej då, snöflingan!'],
  ['54-hej-da-faglarna-2', 1.63, 'Hej då, fåglarna!'],
  ['55-hej-da-snogubben-2', 1.95, 'Hej då, snögubben!'],
  ['56-hej-da-kaninen-vi-ses', 2.39, 'Och hej då, kaninen! Vi ses!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const L = n => ROST[n - 1][1];
// ordens tider i sina filer (whisper, s). Scenen (boken.js) läser samma ORD.
const ORD_SV = { snoflinga: 0.37, knarr1: 0.06, knarr2: 0.73, plopp1: 0.05, plopp2: 0.15, snoboll: 1.2, stor: 0.22, mellan: 1.11, liten: 2.4,
  en: 0.06, tva: 0.72, tre: 1.15, rod: 0.26, bla: 0.27, gul: 0.49, snogubbe: 0.75,
  ogon: 0.33, morot: 0.35, armar: 0.24, halsduk: 0.6, fin: 0.44,
  stenar: 0.61, pinnar: 0.72, morot2: 0.48, blinkar: 1.81,
  hejFlinga: 0.52, hejFaglar: 0.62, hejGubbe: 0.63, hejKanin: 0.57, vinterdag: 1.21 };   // hej då-orden i 53–56 (2/12)
// Shannys ord (whisper -ml 1 + silencedetect −35 dB, 2026-12-04): "snowflake", "Crunch, crunch", "Pop!" (21 börjar med ett skratt), "snowball",
// "big … middle … little", "One, two, three", "red/blue/yellow", "snowman", "lovely", "stones", "winked", "snowflake/birds/snowman" i hej då, "winter day"
const ORD_EN = { snoflinga: 0.15, knarr1: 0.05, knarr2: 0.55, plopp1: 0.05, plopp2: 0.82, snoboll: 1.0, stor: 0.3, mellan: 1.12, liten: 2.55,
  en: 0.05, tva: 0.8, tre: 1.5, rod: 0.2, bla: 0.15, gul: 0.48, snogubbe: 0.9, fin: 0.6, stenar: 1.66, blinkar: 1.55,
  hejFlinga: 0.47, hejFaglar: 0.32, hejGubbe: 0.32, vinterdag: 1.42 };
// Mamas ord (whisper dtw + silencedetect −32 dB, 2026-12-13): "Schneeflocke", "Knirsch, knirsch", "Plopp" (21 börjar med ett skratt), "Kugel",
// "Groß, mittel, klein", "Eins, zwei, drei", "roter/blauer/gelber", "Schneemann", "schöner", "Steine", "zwinkert", hej då-orden, "Wintertag"
const ORD_DE = { snoflinga: 0.40, knarr1: 0.07, knarr2: 0.67, plopp1: 0.07, plopp2: 0.60, snoboll: 2.09, stor: 0.07, mellan: 0.86, liten: 1.57,
  en: 0.07, tva: 0.78, tre: 1.50, rod: 0.36, bla: 0.32, gul: 0.72, snogubbe: 0.45, fin: 0.72, stenar: 1.08, blinkar: 0.95,
  hejFlinga: 0.42, hejFaglar: 0.55, hejGubbe: 0.45, vinterdag: 1.50 };
// Julias ord (whisper dtw + silencedetect −32 dB, 2026-12-13): "Śnieżynka", "Skrzyp, skrzyp", "Pyk" (21 börjar med ett skratt), "kula", "Duża, średnia, mała",
// "Jedna, dwie, trzy", "Czerwony/Niebieski/żółty", "Bałwanek", "piękny", "kamyki", "mrugnął", hej då-orden, "śniegu"
const ORD_PL = { snoflinga: 0.06, knarr1: 0.10, knarr2: 0.52, plopp1: 0.06, plopp2: 0.65, snoboll: 1.36, stor: 0.06, mellan: 0.74, liten: 1.64,
  en: 0.06, tva: 0.60, tre: 1.36, rod: 0.06, bla: 0.06, gul: 0.12, snogubbe: 0.08, fin: 0.46, stenar: 0.70, blinkar: 0.85,
  hejFlinga: 0.31, hejFaglar: 0.36, hejGubbe: 0.40, vinterdag: 0.96 };
export const ORD = PL ? ORD_PL : DE ? ORD_DE : EN ? ORD_EN : ORD_SV;

// Kaninens röst (grind 4, ljud-effekter.md): kanin-gullig, kanin-ny, kanin-tack; aldrig samma två rader i följd
const K = (fil, o) => [(fil.startsWith('kanin-ny') ? 'kanin-ny/' : fil.startsWith('kanin-tack') ? 'kanin-tack/' : 'kanin-gullig/') + fil, o];
const SVAR = 1.6;   // kaninens svar i pausen mellan Malins fråga och hennes reaktion (som 062 och 063)
const GISS = 3.0;   // gisspausen (manus: alltid 3 s)
// snögubbens rad 22c–22f: gångarnas och upplockningarnas längd (boken.js räknar samma tider ur raderna)
export const GA_STEN = 2.2, GA_TILL = 2.6, GA_PINNE = 2.6, GA_RUNT = 2.6, PLOCK = 2.2, PINNPLOCK = 2 * PLOCK;
// knarret per steg i gångarna (rad 06, 22b–22f) räknas i boken.js ur stegen (STEGTID) och läggs på där
export const MATTA = ['skog-lugn/skog-lugn-1-sus', 0.25];   // mattan under hela scenen (bygg.mjs slingar den): suset i Skog 1 (Sanna 30/11), fåglarna i den läggs på i boken.js

// Lägena. Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// sno: 0 frostigt | 1 vitt. snofall: 0 | 1 glest | 2 tätare. flinga: nej | kontur | ja. kanin: nere | uppe; plats: mitt | steg | bollar | gran | trad | vid-bollar.
// pannband: nej | kontur | kort | pa. bollar: 0–3. gubbe: snögubben uppe. oronsno, puff, tuss, spar (fotspåren). glimt: null | bollar | faglar | flinga | gubbe.
const START = { vy: 'bord', parm: 0, kort: 0, sno: 0, snofall: 0, flinga: 'nej', kanin: 'nere', plats: 'mitt', pannband: 'nej', bollar: 0, gubbe: false,
  kritan: false, oronsno: false, puff: false, tuss: false, spar: false, glimt: null };

export const RADER = [
  { id: '00', d: 1.0, plats: 'Logga', bild: 'Lilla Kritans logotyp, 1 s', ljudtext: '–', s: { ...START, vy: 'logga' } },

  // --- Boken öppnas, det är vinter men ingen snö ---
  { id: '01a', d: 0.3 + L(1) + 0.3, plats: 'Skrivbordet, helbild', malin: [[1, 0.3]], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda blå boken med snöflingans siluett, kameran driver lugnt mot den', ljudtext: 'vinterljud lågt (hela scenen), glimt', s: { ...START } },
  { id: '01b', d: 0.5 + L(2) + 1.6, plats: 'Skrivbordet, kameran börjar glida in', malin: [[2, 0.5]], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],
    bild: 'Pärmen slås upp med den bleka vinterhimlen, korten fälls upp. Kullarna är frostigt grågröna, granarna och det kala trädet utan snö, fåglarna sitter i trädet. Kaninens kort ligger kvar nedfällt', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '02', d: 0.2 + L(3) + 0.6, plats: 'Himlen och kullarna, halvbild', malin: [[3, 0.2]],
    ljud: [['fagel-pip/fagel-pip-1', 0.05, 0.6], ['vingflax/vingflax-1', 0.3, 0.5]],
    bild: 'Som 062 (Sanna 30/11): kameran åker från landskapet upp till himlen. Den gula fågeln lyfter från trädet och leder den, stannar på himlen och flyger ut när kritan kommer', ljudtext: 'fagel-pip, vingflax', s: { vy: 'himmel' } },
  { id: '03', d: 0.4 + L(4) + 0.6 + L(5) + GISS, plats: 'Himlen, närbild', malin: [[4, 0.4], [5, 0.4 + L(4) + 0.6]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: '**Gissa 1.** Kritan ritar snöflingans kontur på himlen: mitten och de sex armarna, sidogrenarna som detaljstreck. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'flinga', flinga: 'kontur', kritan: true } },
  { id: '04', d: 0.5 + L(6) + 0.8, plats: 'Himlen, närbild', malin: [[6, 0.5]], ljud: [['glitter/glitter-1', 0.1], ['tindra/tindra-3', 0.5 + ORD.snoflinga]],
    bild: 'Snöflingan fylls i inifrån och glimtar på *"snöflinga"*', ljudtext: 'glitter, tindra', s: { flinga: 'ja', kritan: false } },
  { id: '05', d: 0.3 + L(7) + 1.0, plats: 'Uppslaget, bred', malin: [[7, 0.3]],
    bild: 'Snön börjar falla, långsamt och glest: små platta vita kritflingor som vajar', ljudtext: 'vinterljud', s: { vy: 'bred', snofall: 1 } },
  { id: '05b', d: 0.3 + L(8) + 1.5, plats: 'Uppslaget, bred', malin: [[8, 0.3]], ljud: [['tindra/tindra-4', 0.3, 0.4]],
    bild: 'Marken blir vit nerifrån och upp, snön växer in på kullarna, granarna och trädet uppifrån och ner (ca 5 s, lugnt). Fåglarna sitter ovanpå snön', ljudtext: 'tindra svagt', s: { sno: 1, snofall: 2 } },

  // --- Hej, kaninen ---
  { id: '06', d: 3.5 + L(9) + 1.2, plats: 'Kaninens plats, halvbild', malin: [[9, 3.5]],
    ljud: [K('kanin-hej-4', 3.5 + L(9) + 0.2)],
    bild: 'Kaninen går lugnt in i bild från höger (2,4 s, jämnt antal steg, ett knarr per steg, fotspår i snön), stannar och sätter sig lite, tittar sig omkring och sedan på oss, jätteglad. Malins hej 0,7 s efter att den stannat, och kaninen vinkar (armen bakom kroppen, snett ut förbi kanten). Sanna 28/11: "have bunny walk in view"', ljudtext: 'knarr-sno per steg, kanin-hej-4', s: { vy: 'halv', kanin: 'uppe', snofall: 1 } },
  { id: '06b', d: 0.2 + L(10) + SVAR + L(11) + 0.8, plats: 'Kaninens plats, halvbild', malin: [[10, 0.2], [11, 0.2 + L(10) + SVAR]],
    ljud: [K('kanin-ny-fortjust-1', 0.2 + L(10) + 0.2), ['knarr-sno/knarr-sno-1', 0.2 + L(10) + 0.85, 0.5]],
    bild: 'Kaninen tittar runt på snön och sedan på oss. Pausen: förtjust pip, två små skutt med snöpuffar vid fötterna', ljudtext: 'kanin-ny-fortjust-1, knarr-sno', s: {} },
  { id: '06c', d: 0.8 + L(12) + 0.8, plats: 'Kaninens plats, halvbild', malin: [[12, 0.8]],
    ljud: [['knarr-sno/knarr-sno-2', 0.1, 0.6], ['knarr-sno/knarr-sno-3', 0.8 + ORD.knarr1, 0.6], ['knarr-sno/knarr-sno-4', 0.8 + ORD.knarr2, 0.6]],
    bild: 'Kaninen går några lugna steg åt höger, små fotspår syns i snön. Ett knarr per steg, två av dem på Malins *"Knarr, knarr"*', ljudtext: 'knarr-sno per steg', s: { plats: 'steg', spar: true } },
  { id: '07', d: 1.0 + L(13) + 1.4, plats: 'Kaninen, närbild', malin: [[13, 1.0]], ljud: [K('kanin-ny-brr-1', 1.0 + L(13) + 0.2)],   // QA 29/11: alla tre flingorna har landat före repliken
    bild: 'Flingor landar långsamt på öronspetsarna och ligger kvar. Öronen sjunker lite, spetsarna blir frostblå, en liten huttring, andedräkten blir ett litet vitt moln', ljudtext: 'kanin-ny-brr-1', s: { vy: 'nara', oronsno: true, puff: true } },
  { id: '07b', d: 0.2 + L(14) + SVAR + L(15) + 1.2, plats: 'Kaninen, närbild', malin: [[14, 0.2], [15, 0.2 + L(14) + SVAR]], ljud: [K('kanin-ny-fragande-1', 0.2 + L(14) + SVAR + L(15) + 0.2)],
    bild: 'Kaninen huttrar lite och tittar på oss. Pausen: en liten nick. Efter *"vad gör vi nu?"*: frågande pip', ljudtext: 'kanin-ny-fragande-1', s: {} },

  // --- Pannbandet ---
  { id: '08', d: 0.4 + L(16) + 1.2 + GISS, plats: 'Snön bredvid kaninen, nära', malin: [[16, 0.4]], ljud: [['krita-ritar/krita-ritar-2', 0.2]],
    bild: '**Gissa 2.** Kritan ritar pannbandets båge på snön bredvid kaninen, sedan randen och ribborna. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'pannband', pannband: 'kontur', kritan: true, puff: false } },
  { id: '09', d: 0.6 + L(17) + 1.2, plats: 'Snön bredvid kaninen, nära', malin: [[17, 0.6]], ljud: [['glitter/glitter-2', 0.1], ['pop/pop-2', 0.85], K('kanin-gullig-2', 0.6 + L(17) + 0.2)],
    bild: 'Pannbandet fylls i, kortet fälls upp. Kaninen ser det, stora glada ögon', ljudtext: 'glitter, pop, kanin-gullig-2', s: { pannband: 'kort', kritan: false } },
  { id: '10', d: 0.3 + L(18) + 1.2, plats: 'Kaninen, närbild', malin: [[18, 0.3]], ljud: [K('kanin-tack-1', 0.3 + L(18) + 0.2)],
    bild: 'Kaninen nickar', ljudtext: 'kanin-tack-1', s: { vy: 'nara' } },
  { id: '11', d: 0.6 + L(19) + 0.8, plats: 'Kaninens plats, halvbild', malin: [[19, 0.6]], ljud: [['swoosh/swoosh-1', 0.6, 0.5]],   // QA 29/11: bandet gungar till först, flyger på 0,65
    bild: 'Pannbandet glider lugnt i en båge ner över öronen (ca 1 s), öronen trycks ihop under bandet, flingorna faller av', ljudtext: 'swoosh mjukt', s: { vy: 'halv', pannband: 'pa', oronsno: false } },
  { id: '12', d: 0.4 + L(20) + 1.0, plats: 'Kaninen, närbild', malin: [[20, 0.4]], ljud: [['pop/pop-1', 0.4 + ORD.plopp1, 0.5], K('kanin-ny-fragande-2', 0.4 + L(20) + 0.2)],
    bild: 'På *"Plopp!"* kommer vänster öra upp ur bandet, det högra stannar under. Kaninen tittar upp mot det och vickar lite på huvudet', ljudtext: 'pop litet, kanin-ny-fragande-2', s: { vy: 'nara' } },
  { id: '12b', d: 0.4 + L(21) + 1.0, plats: 'Kaninen, närbild', malin: [[21, 0.4]], ljud: [['pop/pop-2', 0.4 + ORD.plopp2, 0.5], K('kanin-ny-fniss-1', 0.4 + L(21) + 0.2)],
    bild: 'På *"Plopp!"* kommer det högra örat upp. Kaninen fnissar', ljudtext: 'pop litet, kanin-ny-fniss-1', s: {} },
  { id: '13', d: 0.2 + L(22) + SVAR + L(23) + 0.7, plats: 'Kaninen, närbild', malin: [[22, 0.2], [23, 0.2 + L(22) + SVAR]], ljud: [K('kanin-ny-mmm-1', 0.2 + L(22) + 0.2)],
    bild: 'Frosten på spetsarna tonas bort, öronen reser sig. Pausen: mysig suck, kaninen blundar glatt', ljudtext: 'kanin-ny-mmm-1', s: {} },

  // --- Snöbollarna ---
  { id: '14', d: 1.9 + L(24) + SVAR + L(25) + 1.0, plats: 'Snöfältet, halvbild', malin: [[24, 1.9], [25, 1.9 + L(24) + SVAR]], ljud: [K('kanin-ny-fortjust-2', 1.9 + L(24) + 0.2)],
    bild: 'Kaninen går till snön, hukar och börjar forma en liten boll. Därefter frågar Malin om snögubben. Pausen: förtjust pip, nick', ljudtext: 'kanin-ny-fortjust-2', s: { vy: 'halv', snofall: 1 } },
  { id: '15', d: 0.6 + L(26) + 0.8, plats: 'Snöbollarna, halvbild', malin: [[26, 0.6]],   // QA 29/11: bollen rullar 0,55 s före "Rulla"
    ljud: [['rull/rull-1', 0.0, 0.6], ['knarr-sno/knarr-sno-1', 0.3, 0.4], ['sno-duns/sno-duns-1', 0.6 + ORD.snoboll]],
    bild: 'Kaninen (riktningsposen, raka armar framåt) rullar en boll åt vänster, den växer till den stora och stannar på *"snöboll"*. Ett mjukt spår i snön', ljudtext: 'rull, knarr-sno, sno-duns på "snöboll"', s: { vy: 'bollar', plats: 'bollar', bollar: 1 } },
  { id: '15b', d: 0.4 + L(26) + 1.0, plats: 'Snöbollarna, halvbild', malin: [[26, 0.4]],
    ljud: [['rull/rull-1', 0.0, 0.6], ['sno-duns/sno-duns-2', 0.4 + ORD.snoboll], K('kanin-ny-ja-1', 0.4 + L(26) + 0.2)],
    bild: 'En mellanstor boll rullas fram och stannar bredvid på *"snöboll"*', ljudtext: 'rull, sno-duns, kanin-ny-ja-1', s: { bollar: 2 } },
  { id: '15c', d: 0.4 + L(26) + 1.0, plats: 'Snöbollarna, halvbild', malin: [[26, 0.4]],
    ljud: [['rull/rull-1', 0.0, 0.6], ['sno-duns/sno-duns-1', 0.4 + ORD.snoboll], K('kanin-ny-jippi-1', 0.4 + L(26) + 0.2)],
    bild: 'En liten boll rullas fram och stannar på *"snöboll"*', ljudtext: 'rull, sno-duns, kanin-ny-jippi-1', s: { bollar: 3 } },
  { id: '16', d: 0.4 + L(27) + 0.6, plats: 'Snöbollarna, halvbild', malin: [[27, 0.4]],
    ljud: [['glimt/glimt-1', 0.4 + ORD.stor], ['glimt/glimt-2', 0.4 + ORD.mellan], ['glimt/glimt-1', 0.4 + ORD.liten]],
    bild: 'De tre bollarna på rad. Varje boll glimtar på sitt ord: *"stor"*, *"mellan"*, *"liten"*', ljudtext: 'glimt per boll', s: { glimt: 'bollar' } },
  { id: '16b', d: 0.4 + L(28) + 2.6,   // Sanna 2/12: ingen gång till granen, rad 17 (snö på huvudet) borttagen
    plats: 'Snöbollarna, halvbild', malin: [[28, 0.4]],
    ljud: [['glimt/glimt-2', 0.4 + ORD.en], ['glimt/glimt-2', 0.4 + ORD.tva], ['glimt/glimt-2', 0.4 + ORD.tre]],
    bild: 'Varje boll studsar lite på sitt räkneord: *"En, två, tre"*. Sedan går kaninen några steg till bollarnas framsida', ljudtext: 'glimt per boll', s: {} },

  // --- Det piper ---
  { id: '18', d: 1.4 + L(30) + GISS, plats: 'Kaninen vid bollarna, närbild', malin: [[30, 1.4]],
    ljud: [['fagel-pip/fagel-pip-1', 0.1], ['fagel-pip/fagel-pip-2', 0.7], K('kanin-gullig-7', 1.4 + L(30) + 0.4), ['fagel-pip/fagel-pip-3', 1.4 + L(30) + 1.8]],
    bild: '**Gissa 3.** Samma närbild, trädet syns inte. Det piper två gånger, kaninen vänder öronen mot ljudet. Gisspaus 3 s med ett pip till mitt i', ljudtext: 'fagel-pip ×3, kanin-gullig-7 (frågande)', s: { vy: 'nara', plats: 'titta', tuss: false } },
  { id: '19', d: 0.8 + L(31) + 1.0, plats: 'Trädet, halvbild', malin: [[31, 0.8]], ljud: [['glimt/glimt-1', 0.5], K('kanin-ny-fortjust-1', 0.8 + L(31) + 0.2)],
    bild: 'Kameran glider till trädet: fåglarna sitter där de suttit hela tiden och lyfter vingarna', ljudtext: 'glimt, kanin-ny-fortjust-1', s: { vy: 'trad' } },
  { id: '19b', d: 0.4 + L(32) + 0.5 + L(33) + 0.5 + L(34) + 0.8, plats: 'Trädet, närbild',
    malin: [[32, 0.4], [33, 0.4 + L(32) + 0.5], [34, 0.4 + L(32) + 0.5 + L(33) + 0.5]],
    ljud: [['fagel-pip/fagel-pip-4', 0.4 + ORD.rod], ['glimt/glimt-1', 0.4 + ORD.rod + 0.1], ['fagel-pip/fagel-pip-5', 0.4 + L(32) + 0.5 + ORD.bla - 0.3], ['glimt/glimt-2', 0.4 + L(32) + 0.5 + ORD.bla + 0.1],
      ['fagel-pip/fagel-pip-6', 0.4 + L(32) + 0.5 + L(33) + 0.5 + ORD.gul], ['glimt/glimt-1', 0.4 + L(32) + 0.5 + L(33) + 0.5 + ORD.gul + 0.1]],
    bild: 'Varje fågel lyfter vingen, piper, studsar och glimtar på sitt färgord: den röda, den blå, den gula', ljudtext: 'fagel-pip + glimt per fågel', s: { vy: 'tradnara', glimt: 'faglar' } },
  { id: '20', d: 1.2 + L(35) + 1.6, plats: 'Trädet, halvbild', malin: [[35, 1.2]],
    ljud: [['knarr-sno/knarr-sno-2', 0.88, 0.5], ['knarr-sno/knarr-sno-3', 1.4, 0.5], K('kanin-ny-hej-2', 1.2 + L(35) + 0.1),   // QA 29/11: knarren på skuttens landningar (efter huket)
      ['fagel-pip/fagel-pip-1', 1.2 + L(35) + 0.7], ['fagel-pip/fagel-pip-3', 1.2 + L(35) + 1.0], ['fagel-pip/fagel-pip-5', 1.2 + L(35) + 1.3]],
    bild: 'Kaninen skuttar lugnt till trädet och vinkar upp mot fåglarna. De piper i tur och ordning', ljudtext: 'knarr-sno, kanin-ny-hej-2, fagel-pip ×3', s: { vy: 'tradkanin', plats: 'trad', glimt: null } },

  // --- Snögubben ---
  { id: '21', d: 0.3 + L(36) + GISS, plats: 'Snöbollarna, halvbild', malin: [[36, 0.3]], ljud: [K('kanin-gullig-5', 0.3 + L(36) + 0.4)],
    bild: '**Gissa 4.** Halvbild mot de tre snöbollarna, kaninen står bredvid och tittar på dem. Gisspaus 3 s, bollarna glimtar svagt', ljudtext: 'kanin-gullig-5 (nyfiken)', s: { vy: 'bollar', plats: 'vid-bollar', glimt: 'bollar' } },
  { id: '22', d: 8.1 + L(37) + 1.2, plats: 'Snöbollarna, halvbild', malin: [[37, 8.1]],   // QA 29/11: varje boll tar sats (trycks ihop, vickar) och kaninen hukar före hoppet
    ljud: [['knarr-sno/knarr-sno-2', 1.65, 0.4], ['sno-duns/sno-duns-1', 3.65, 0.8], ['knarr-sno/knarr-sno-3', 5.3, 0.4], ['sno-duns/sno-duns-2', 7.65, 0.8],
      ['glimt/glimt-2', 8.1 + ORD.snogubbe], K('kanin-ny-jippi-1', 8.1 + L(37) + 0.2)],
    bild: 'Kaninen bygger själv (Sanna 30/11 "have bunny assemble them"): går fram till den mellersta bollen, hukar och tar den, lyfter, bär den till den stora och ställer den på plats (duns). Hämtar den lilla, sträcker på sig och sätter den överst (duns). Tornet skiner på *"snögubbe"*', ljudtext: 'knarr-sno, sno-duns ×2, glimt, kanin-ny-jippi-1', s: { bollar: 0, gubbe: true, glimt: null } },

  // --- Snögubben får ansikte, armar och näsa (Sanna 28/11: "the bunny FINDS the parts itself"). Kaninen hittar två stenar i snön
  // (ligger där från början) och sätter dem som ögon, hämtar två pinnar vid granarna och sticker in dem som armar; ingen näsa:
  // kritan ritar en morot, kaninen sätter den på. Sedan halsduken som förut, och snögubben blir levande (blinkar, vinkar). ---
  { id: '22b', d: 0.3 + L(44) + 1.2, plats: 'Snögubben, nära', malin: [[44, 0.3]], ljud: [K('kanin-gullig-7', 0.3 + L(44) + 0.3)],
    bild: 'Kameran glider nära snögubben, kaninen går fram till den. Kaninen tittar på huvudet och lutar huvudet (frågande pip)', ljudtext: 'kanin-gullig-7', s: { vy: 'gubbnara', plats: 'vid-gubbe' } },
  { id: '22c', d: 1.8 + L(50) + 0.3 + GA_STEN + PLOCK, plats: 'Snöfältet, halvbild', malin: [[50, 1.8]],
    ljud: [['knarr-sno/knarr-sno-1', 1.8 + L(50) + 0.3 + GA_STEN + 0.9, 0.5], K('kanin-ny-ja-1', 1.8 + L(50) + 0.3 + GA_STEN + PLOCK - 0.1)],
    bild: 'Kaninen tittar sig omkring (vänster, höger) och får syn på två små stenar i snön (de har legat där hela tiden). Efter *"stenar"* går den dit, böjer sig och plockar upp dem', ljudtext: 'knarr-sno per steg, kanin-ny-ja-1', s: { vy: 'stenar', plats: 'stenar' } },
  { id: '22d', d: GA_TILL + 2.3 + L(45) + 1.0, plats: 'Snögubben, nära', malin: [[45, GA_TILL + 2.3]],
    ljud: [['pop/pop-1', GA_TILL + 0.95, 0.6], ['pop/pop-2', GA_TILL + 1.65, 0.6], K('kanin-ny-fniss-1', GA_TILL + 2.3 + L(45) + 0.2)],
    bild: 'Kaninen bär stenarna till snögubben, sträcker upp tassen och sätter dem som ögon, en i taget (pop). Snögubben tittar. Kameran skjuter sakta in mot ansiktet', ljudtext: 'knarr-sno, pop ×2, kanin-ny-fniss-1', s: { vy: 'gubbnara', plats: 'gubbe-h' } },
  { id: '22e', d: 1.4 + L(51) + 0.3 + GA_PINNE + PINNPLOCK, plats: 'Granarna, halvbild', malin: [[51, 1.4]],
    ljud: [['knarr-sno/knarr-sno-1', 1.4 + L(51) + 0.3 + GA_PINNE + 0.9, 0.5], K('kanin-ny-fortjust-2', 1.4 + L(51) + 0.3 + GA_PINNE + PINNPLOCK - 0.1)],
    bild: 'Kaninen tittar bort mot granarna, där ligger två pinnar i snön. Den går dit (framför snögubben, aldrig genom den), böjer överkroppen med fötterna kvar i snön och tar en pinne i taget från marken', ljudtext: 'knarr-sno per steg, kanin-ny-fortjust-2', s: { vy: 'pinnar', plats: 'pinnar' } },
  { id: '22f', d: 1.2 + GA_RUNT + 1.4 + L(47) + 1.0, plats: 'Snögubben, halvbild', malin: [[47, 1.2 + GA_RUNT + 1.4]],
    ljud: [['sno-duns/sno-duns-1', 0.95, 0.5], ['sno-duns/sno-duns-2', 1.2 + GA_RUNT + 0.85, 0.5], K('kanin-ny-jippi-1', 1.2 + GA_RUNT + 1.4 + L(47) + 0.2)],
    bild: 'Kaninen sticker in den första pinnen i den mellersta bollen (bildens vänstra sida), går framför snögubben till andra sidan och sticker in den andra. Efter båda: *"Två armar av pinnar."*', ljudtext: 'sno-duns ×2, knarr-sno, kanin-ny-jippi-1', s: { vy: 'pinnar', plats: 'gubbe-h' } },
  { id: '22g', d: 0.8 + L(52) + 1.4, plats: 'Snögubben, nära', malin: [[52, 0.8]], ljud: [K('kanin-ny-fragande-1', 0.8 + L(52) + 0.3)],   // QA 29/11: kaninen tittar och lutar huvudet först
    bild: 'Kaninen tittar på snögubbens ansikte och lutar huvudet: ingen näsa (frågande pip)', ljudtext: 'kanin-ny-fragande-1', s: { vy: 'gubbnara' } },
  { id: '22h', d: 0.4 + L(16) + 0.8 + L(5) + GISS, plats: 'Över snögubben, närbild', malin: [[16, 0.4], [5, 0.4 + L(16) + 0.8]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: '**Gissa 5.** Kritan ritar moroten stående i luften mellan kaninen och snögubben: konturen, bladen och två ränder. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'morot', kritan: true } },
  { id: '22i', d: 0.6 + L(53) + 0.5 + L(18) + 1.2, plats: 'Över snögubben, närbild', malin: [[53, 0.6], [18, 0.6 + L(53) + 0.5]],
    ljud: [['glitter/glitter-2', 0.1], ['pop/pop-2', 0.65], K('kanin-tack-1', 0.6 + L(53) + 0.5 + L(18) + 0.2)],
    bild: 'Moroten fylls i inifrån och studsar lite. *"En morot!"* *"Tack, kritan!"*, kaninen nickar', ljudtext: 'glitter, pop, kanin-tack-1', s: { kritan: false } },
  { id: '22j', d: 2.6 + L(46) + 3.2, plats: 'Snögubben, nära', malin: [[46, 2.6]], ljud: [['swoosh/swoosh-1', 0.5, 0.3], ['pop/pop-1', 2.1, 0.6], ...[0, 1, 2, 3, 4].map(i => ['pop/pop-' + (1 + i % 2), 2.6 + L(46) + 0.68 + 0.35 * i, 0.4]), K('kanin-gullig-3', 2.6 + L(46) + 2.4)],   // Sanna 30/11: glad mun av fem små stenar, en i taget
    bild: 'Kaninen sträcker upp tassen, moroten glider ner i den. Kaninen sätter den mitt i snögubbens ansikte (pop). *"… och en morot till näsa!"*', ljudtext: 'swoosh, pop, kanin-ny-fniss-2', s: { vy: 'gubbnara' } },
  { id: '22k0', d: 0.4 + L(4) + 3.2, plats: 'Över snögubben, närbild', malin: [[4, 0.4]], ljud: [['krita-ritar/krita-ritar-2', 0.2]],
    bild: 'Kritan ritar halsduken stående i luften, där moroten ritades (Sanna 30/11 "kritan rita halsduken också")', ljudtext: 'kritan ritar', s: { vy: 'halsduk', kritan: true } },
  { id: '22k', d: 0.7 + L(48) + 1.2, plats: 'Över snögubben, närbild', malin: [[48, 0.7]], ljud: [['glitter/glitter-2', 0.1], ['swoosh/swoosh-1', 1.9, 0.35], ['pop/pop-1', 2.8, 0.5]],
    bild: 'Halsduken fylls i, kaninen sträcker sig och den läggs om snögubbens hals efter *"halsduk"*', ljudtext: 'glitter, swoosh, pop', s: { vy: 'gubbnara', kritan: false } },
  { id: '22l', d: 0.3 + L(49) + 1.8, plats: 'Snöbollarna, halvbild', malin: [[49, 0.3]],
    ljud: [['glitter/glitter-3', 0.3 + ORD.fin], ['klapp/klapp-1', 0.3 + L(49) + 0.15], ['klapp/klapp-2', 0.3 + L(49) + 0.65], ['klapp/klapp-1', 0.3 + L(49) + 1.15], K('kanin-ny-fniss-2', 0.3 + L(49) + 0.6)],
    bild: 'Snögubben studsar lite och glittrar på *"fin"*. Kaninen klappar', ljudtext: 'glitter, klapp ×3, kanin-ny-fniss-2', s: { vy: 'gubbkanin' } },
  { id: '22m', d: 2.2 + L(54) + 2.2, plats: 'Snögubben, nära', malin: [[54, 2.2]],   // QA 29/11: 1,05 s efter blinkningen åt kaninen
    ljud: [['tindra/tindra-3', 0.35, 0.6], ['tindra/tindra-4', 1.15, 0.7], K('kanin-gullig-2', 1.55), ['glitter/glitter-1', 2.2 + L(54) - 0.2, 0.6], K('kanin-ny-fniss-1', 2.2 + L(54) + 0.9)],
    bild: 'Snögubben lever: den blinkar med båda ögonen, sedan **blinkar den åt kaninen** med ett öga (tindra). Kaninen blir förvånad. Efter *"blinkar"* vinkar snögubben lugnt med ena pinnarmen och gungar lite glatt på stället (ingen snurr, inga hopp). Kaninen skrattar. Kameran skjuter sakta in', ljudtext: 'tindra ×2, kanin-gullig-2, glitter, kanin-ny-fniss-1', s: { vy: 'gubbansikte' } },

  // --- Hej då ---
  { id: '23', d: 0.4 + L(55) + 0.5, plats: 'Uppslaget, halvbild', malin: [[55, 0.4]], ljud: [['glimt/glimt-1', 0.4 + ORD.vinterdag]],
    bild: 'Kaninen och snögubben i snön, kaninen jätteglad mot oss (hej då-mönstret, Sanna 2/12)', ljudtext: 'glimt på "vinterdag"', s: { vy: 'hejda' } },
  { id: '23b', d: 0.2 + L(56) + SVAR, plats: 'Kaninen, närbild', malin: [[56, 0.2]], ljud: [K('kanin-ny-ja-1', 0.2 + L(56) + 0.2)],
    bild: 'Kaninen lyssnar på frågan. Pausen: kaninen svarar med sitt läte och nickar', ljudtext: 'kanin-ny-ja-1', s: { vy: 'nara' } },
  { id: '23c', d: 0.3 + L(57) + 0.6 + L(58) + 0.4, plats: 'Kaninen, närbild', malin: [[57, 0.3], [58, 0.3 + L(57) + 0.6]],
    bild: 'Kaninen myser (kawaii) på "Ja, vad skönt!", tittar på oss på "Då säger vi hej då"', ljudtext: '–', s: { vy: 'nara' } },
  { id: '24b', d: 0.3 + L(59) + 1.2, plats: 'Himlen, halvbild', malin: [[59, 0.3]], ljud: [['glimt/glimt-1', 0.3 + ORD.hejFlinga - 0.1]],
    bild: 'Snöflingan singlar lugnt ner från himlen och glimtar på "snöflingan"', ljudtext: 'glimt', s: { vy: 'flinga-hej', glimt: 'flinga' } },
  { id: '24c', d: 0.3 + L(60) + 0.6, plats: 'Trädet, halvbild', malin: [[60, 0.3]], ljud: [['fagel-pip/fagel-pip-2', 0.3 + ORD.hejFaglar - 0.2]],
    bild: 'Fåglarna lyfter vingarna och piper på "fåglarna"', ljudtext: 'fagel-pip', s: { vy: 'trad', glimt: null } },
  { id: '24d', d: 0.3 + L(61) + 0.6, plats: 'Snögubben, halvbild', malin: [[61, 0.3]], ljud: [['glimt/glimt-2', 0.3 + ORD.hejGubbe - 0.1]],
    bild: 'Snögubben studsar lite, glimtar och vinkar med pinnarmen på "snögubben"', ljudtext: 'glimt', s: { vy: 'gubbe', glimt: 'gubbe' } },
  { id: '25', d: 0.3 + L(62) + 1.2, plats: 'Uppslaget, halvbild', malin: [[62, 0.3]], ljud: [K('kanin-hejda-3', 0.3 + L(62) + 0.2)],
    bild: 'Sist kaninen: vinkar på "hej då, kaninen", snön faller lätt', ljudtext: 'kanin-hejda-3', s: { vy: 'hejda', glimt: null } },
  { id: '26', d: 3.05, plats: 'Skrivbordet, kameran glider ut', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]],   // SLUTET i uppslag.js (Sanna 28/11 "more snappy"): d = langd, ljuden vid prassel och landa
    bild: 'Kameran glider ut ur boken. Korten fälls ner, kaninen först, pärmen slår igen med en liten studs, kameran åker upp mot snöflingan på pärmen och kritirisen sluter sig runt den till svart', ljudtext: 'prassel-tyg, landa-mjuk',
    s: { vy: 'bord', parm: 0, kort: 0, kanin: 'nere', gubbe: false, snofall: 0, spar: false } },
];
RADER.reduce((f, r) => (r.s = { ...f, ...r.s }), START);
// Lugnt tempo (manus: GLES 1,0 s, reaktionsslaget i slutet av varje rad; öppningen och slutet utan)
export const GLES = 1.0;
for (const r of RADER) if (!['00', '01a', '01b', '02', '26'].includes(r.id)) r.d += GLES;

// EN (Sanna 4/12: "in between lines need pauses and time for reactions"). rader() i uppslag.js ger varje rad med en replik 0,6 s extra.
// Shanny är i 064 sammanlagt långsammare än Malin (123,7 s mot 112,1 s), så reaktionsslaget (SLAG) läggs bara på raderna där hennes repliker
// är kortare än Malins, efter frågor och händelser, så att kaninens svar hinner synas. Rösten saktas aldrig ner.
// Öppningen blir i stället tätare och utan extra paus: Shannys rad 03 är 4,7 s (Malins 2,3), och kritan ska komma in när intromusiken
// (musik.sh, 9,05 s) tonar ut (rad 03 börjar 9,8 s, svenska 9,2 s).
const SLAG = { '06': 0.5, '11': 0.4, '13': 0.6, '15c': 0.4, '19': 0.4, '20': 0.5, '22i': 0.5, '22j': 0.4, '22m': 0.6, '23b': 0.4 };
// DE: Mamas tagning är tätare (98 s tal), så reaktionsslagen är bara pausen i rader(). 02: kritan kommer efter intromusiken (9,05 s).
// 06c: stegen hinner klart efter det korta "Knirsch, knirsch!". 14: svaret 25 är struket, så nicken räcker.
const SLAG_DE = { '02': 0.35, '06c': 0.9, '14': -0.5 };
// PL: Julia är ungefär lika tät som Mama. 25 finns kvar ("Tak, dużego!"), så 14 behåller sin längd. 06c: klipp ca 1 s efter sista steget (2,6 s).
const SLAG_PL = { '02': 0.35, '06c': -0.8 };
if (EN) {
  const R = id => RADER.find(r => r.id === id);
  Object.assign(R('01a'), { d: 0.2 + L(1) + 0.3, malin: [[1, 0.2]], enPaus: 0 });
  Object.assign(R('01b'), { d: 0.3 + L(2) + 0.45, malin: [[2, 0.3]], enPaus: 0 });
  Object.assign(R('02'), { d: 0.05 + L(3) + 0.1, malin: [[3, 0.05]], enPaus: 0 });
  for (const r of RADER) r.d = +(r.d + ((PL ? SLAG_PL : DE ? SLAG_DE : SLAG)[r.id] || 0)).toFixed(3);
}
