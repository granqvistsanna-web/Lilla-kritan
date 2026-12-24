// Storyboardens rader för 062 Sommaren i boken: en stillbild per uppslag i manus.md (förlaga: 059 rader.mjs).
// bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna i three.js-boken (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, sekunder in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in]].
// s = bildens läge i boken (scen.js läser det): vy, pärmen, korten, solen, glassen, blommorna, sandslottet, grodans plats.
//
// Malins repliker, uppmätta (ffprobe, −3 dBFS, Sannas tagning 1 2026-11-27). Text ur ../rost.txt.
import { ROST_EN } from './rost-en.mjs';
import { ROST_DE } from './rost-de.mjs';
import { ROST_PL } from './rost-pl.mjs';
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur ../en/rost.txt, längderna i rost-en.mjs (verktyg/rost-en.py), 2026-12-04
// DE: tyska (?de, DE=1), Mamas repliker ur ../de/rost.txt, längderna i rost-de.mjs (verktyg/rost-en.py … de), 2026-12-13. EN är sann även för tyska: samma pauser som engelskan.
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias repliker ur pl/rost.txt, längderna i rost-pl.mjs (verktyg/rost-en.py … pl), 2026-12-24. EN är sann även för polska.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || (typeof location !== 'undefined' ? new URLSearchParams(location.search).has('en') : process.env.EN === '1');
export const UPPSKATTAD = false;
const ROST_SV = [
  ['01-titta-en-bok', 1.69, 'Titta! En bok.'],
  ['02-sommar-i-boken', 2.25, 'Oj! Det är sommar i boken!'],
  ['03-var-ar-solen', 2.79, 'Himlen är blå. Men var är solen?'],
  ['04-kritan-ritar', 1.46, 'Kritan ritar …'],
  ['05-vad-blir-det', 1.69, 'Vad blir det nu?'],
  ['06-oj-en-sol', 1.49, 'Oj! En sol!'],
  ['07-hej-grodan', 1.62, 'Hej, grodan! Hej, hej!'],
  ['08-hur-ar-det', 1.01, 'Hur är det, grodan?'],
  ['09-tycker-om-sommaren', 2.01, 'Jaså, du tycker om sommaren!'],
  ['10-solen-skiner', 2.32, 'Solen skiner. Det blir varmt!'],
  ['11-puh-varm', 2.34, 'Puh! Grodan är så varm.'],
  ['12-ar-du-varm', 1.21, 'Är du varm, grodan?'],
  ['13-vad-gor-vi-nu', 1.50, 'Hm … vad gör vi nu?'],
  ['14-kritan-ritar-nagot', 2.09, 'Titta! Kritan ritar något.'],
  ['15-en-glass-varsagod', 2.23, 'En glass! Varsågod, grodan.'],
  ['16-tack-kritan', 1.00, 'Tack, kritan!'],
  ['17-smakar-mums', 2.73, 'Grodan smakar på glassen. Mums!'],
  ['18-kall-och-god', 1.53, 'Är glassen kall och god?'],
  ['19-kall-glass', 2.66, 'Mmm, kall glass när det är varmt!'],
  ['20-glass-pa-nasan', 1.98, 'Oj! Glass på näsan!'],
  ['21-hoppsan', 1.44, 'Ha ha, hoppsan!'],
  ['22-glassen-slut', 2.83, 'Nu är glassen slut. Det är fortfarande varmt.'],
  ['23-svalka-dig', 1.42, 'Ska du svalka dig i dammen?'],
  ['24-bra-ide', 1.31, 'Ja, bra idé!'],
  ['25-hopp-plask', 1.27, 'Hopp … plask!'],
  ['26-vad-skont', 1.49, 'Ah, vad skönt!'],
  ['27-sval-och-glad', 1.59, 'Nu är du sval och glad!'],
  ['28-vad-mer-finns', 1.41, 'Vad mer finns på sommaren?'],
  ['29-blommor', 0.83, 'Blommor!'],
  ['30-var-ar-blommorna', 0.83, 'Var är blommorna?'],
  ['31-kan-du-hjalpa', 1.86, 'Kan du hjälpa grodan att hitta blommor?'],
  ['32-ja-dar-blommorna', 1.29, 'Ja, där är blommorna!'],
  ['33-vad-fina', 0.93, 'Vad fina!'],
  ['34-luktar-gott', 2.05, 'Mmm … vad gott de luktar.'],
  ['35-och-sand', 0.82, 'Och sand!'],
  ['36-sandslott', 1.70, 'Titta, ett sandslott!'],
  ['37-fin-sommardag', 1.83, 'Var det en fin sommardag, grodan?'],
  ['38-hej-da-grodan', 2.14, 'Hej då, grodan! Hej då, solen!'],
  ['39-vi-ses-snart', 2.51, 'Hej då! Vi ses snart!'],
  // tagning 2 (ElevenLabs v3, Natural, 2026-11-27): blomscenen utan gömda blommor, färgerna sägs (Sanna 27/11)
  ['40-ser-du-blommor', 1.36, 'Ser du några blommor?'],
  ['41-en-rod-blomma', 1.20, 'En röd blomma!'],
  ['42-en-gul-blomma', 1.19, 'En gul blomma!'],
  ['43-lila-och-rosa', 2.63, 'Och en lila och en rosa!'],
  // tagning 3 (ElevenLabs v3, Natural, 2026-11-27): hej då till sakerna (Sanna 27/11 "say hejdå to blommor and sandslott and dammen also")
  ['44-hej-da-blommorna', 1.37, 'Hej då, blommorna!'],
  ['45-hej-da-sandslottet', 1.71, 'Hej då, sandslottet!'],
  ['46-hej-da-dammen', 1.30, 'Hej då, dammen!'],
  // tagning 4 (ElevenLabs v3, Natural, 2026-11-27, malin-tagning-4.mp3): utkast A "kan grodan bada?" och B "frog build sand castle" (Sanna 27/11 "Både A och B")
  ['47-grodan-badar', 1.55, 'Grodan badar!'],
  ['48-ar-vattnet-svalt', 1.66, 'Är vattnet svalt, grodan?'],
  ['49-plask-plask', 1.55, 'Plask, plask, plask!'],
  ['50-hink-och-spade', 2.20, 'Titta! En hink och en spade!'],
  ['51-bygga-sandslott', 1.86, 'Ska du bygga ett sandslott, grodan?'],
  ['52-ja-vad-kul', 1.45, 'Ja, vad kul!'],
  ['53-fyller-hinken', 2.02, 'Grodan fyller hinken med sand.'],
  ['54-vand-pa-hinken', 2.25, 'Vänd på hinken … och lyft!'],
  ['55-ett-torn', 1.02, 'Ett torn!'],
  ['56-en-gang-till', 1.91, 'En gång till … och lyft!'],
  ['57-ett-tva-torn', 1.52, 'Ett, två torn!'],
  // tagning 5 (ElevenLabs v3, Natural, 2026-11-28, malin-tagning-5.mp3): värmen i tre steg (Sanna 28/11 "make the summer heat impact feel bigger … skönt i solen,
  // oj nu blev det lite varmt, grodan svettas, oj då, det vore skönt med något svalkande").
  ['58-skont-i-solen', 1.94, 'Är det skönt i solen, grodan?'],
  ['59-solen-varmer', 2.85, 'Mmm, solen värmer så gott.'],
  ['60-lite-varmt', 2.27, 'Oj! Nu blev det lite varmt.'],
  ['61-grodan-svettas', 2.48, 'Grodan svettas. Oj då!'],
  ['62-for-varmt', 1.20, 'Är det för varmt nu?'],
  ['63-nagot-svalkande', 2.03, 'Det vore skönt med något svalkande!'],
  // runda 8 (Sanna 28/11, 0:44 "oj is too dramatic", 0:53 "maybe just remove oj nu blev det lite varmt"): 60 utgår, och 61 utan "Oj då!"
  // (klippt i pausen vid 1,33 s ur 61-grodan-svettas.m4a, originalet orört)
  ['64-grodan-svettas', 1.45, 'Grodan svettas.'],
  // tagning 6 (ElevenLabs v4, 2026-11-28, malin-tagning-6.mp3): runda 12, Sannas feedback 28/11 kväll (utan ledande frågor, favoritblomman, vilan)
  ['65-grodan-solar-sig', 1.78, 'Grodan solar sig.'],
  ['66-sa-skont', 2.14, 'Så skönt!'],
  ['67-oj-da-svettas', 2.48, 'Oj då. Grodan svettas.'],
  ['68-lite-for-varmt', 1.85, 'Blev det lite för varmt i solen?'],
  ['69-hmm-svalkande', 2.89, 'Hmm … det vore skönt med något svalkande.'],
  ['70-vilken-favorit', 1.64, 'Vilken är din favorit, grodan?'],
  ['71-den-gula', 2.20, 'Den gula? Ja, den är fin.'],
  ['72-lika-fina', 3.11, 'Jag tycker alla är lika fina, faktiskt.'],
  ['73-vad-sa-du-vila', 2.16, 'Vad sa du, grodan? Vill du vila nu?'],
  ['74-lang-dag', 2.78, 'Ja, det har varit en lång dag. Bra idé!'],
  ['75-sov-gott', 2.22, 'Ha det så bra, grodan. Sov gott!'],
  // hej då, samma i alla böcker (Sanna 2026-12-02, mix 7; ElevenLabs v4). Hela blocket i EN tagning (slut-1202/62-slut-hel-3.mp3, delad med
  // verktyg/dela-tagning.py, toppnormaliserad −3 dBFS): raderna en och en lät hackiga ihop (Sanna 2/12). Tagning 1 och 2 sa "dock" i rad 77.
  ['76-harlig-sommardag', 2.61, 'Åh, vilken härlig sommardag!'],
  ['77-dopp-i-dammen', 2.74, 'Vad sa du, grodan? Ska du ta ett dopp i dammen?'],
  ['78-ja-vad-skont', 1.63, 'Ja, vad skönt!'],
  ['79-da-sager-vi-hejda', 1.10, 'Då säger vi hej då.'],
  ['80-hejda-solen', 1.03, 'Hej då, solen!'],
  ['81-hejda-blommorna', 1.07, 'Hej då, blommorna!'],
  ['82-hejda-sandslottet', 1.43, 'Hej då, sandslottet!'],
  ['83-hejda-dammen', 1.09, 'Hej då, dammen!'],
  ['84-hejda-grodan-vi-ses', 2.13, 'Och hej då, grodan! Vi ses!'],
];
export const ROST = DE || PL ? ROST_SV.map((r, i) => (PL ? ROST_PL : ROST_DE)[i + 1] ?? [r[0], 0, '']) : EN ? ROST_SV.map((r, i) => ROST_EN[i + 1] ?? r) : ROST_SV;
export const L = n => ROST[n - 1][1];

// Grodans röst (grind 4, Sanna 2026-11-27): befintliga ljud, valen i ../ljud-effekter.md.
const G = (f, o) => [f.replace(/-\d+$/, '') + '/' + f, o];
// Orden inne i replikerna, s in i röstfilen (sv: whisper ord för ord 2/12 och tidigare; en: Shannys filer, whisper -ml 1, 2026-12-04)
// hej: saken i hej då-raderna 80–83 ("solen", "blommorna" …), mums: "Mums"/"Yum" i 17, plask: "plask"/"splash" i 25, blom: färgerna i 41–43, torn: "ett", "två" i 57
// EN: Shanny är snabbare än Malin, så två repliker i rad i samma bild får 0,6 s mellan sig (sv 0,4), Sanna 4/12 "in between lines need pauses"
export const MELLAN = EN ? 0.6 : 0.4;
// de: Mamas filer, verktyg/qa-uttal.py (fonem för fonem) 2026-12-13. plask49: avståndet mellan de tre "platsch" i 49
// pl: Julias filer, silencedetect −35 dB + whisper -ml 1, 2026-12-24. hoch: "w górę"
export const O = PL
  ? { hej: [0.42, 0.42, 0.40, 0.40], mums: 1.33, plask: 0.60, blom: [0.07, 0.03, 0.12, 1.25], torn: [0.06, 0.84], hoch: [1.20, 1.05] }
  : DE
  ? { hej: [0.66, 0.54, 0.40, 0.72], mums: 1.50, plask: 0.68, blom: [0.40, 0.36, 0.34, 1.34], torn: [0.12, 0.88], hoch: [1.62, 1.40] }
  : EN
  ? { hej: [0.56, 0.6, 0.57, 0.6], mums: 1.48, plask: 0.74, blom: [0.15, 0.15, 0.48, 2.1], torn: [0.05, 0.93] }
  : { hej: [0.35, 0.35, 0.35, 0.35], mums: 2.1, plask: 0.9, blom: [0.15, 0.15, 0.55, 1.55], torn: [0.03, 0.55] };
export const LYFT = [54, 56].map((n, i) => O.hoch ? O.hoch[i] : L(n) - 0.25);   // hinken lyfts: på "hoch" (de), i slutet av repliken (sv, en)
export const PLASK49 = PL ? 0.31 : DE ? 0.53 : L(49) / 3;   // de tre plasken i 49
const SVAR = 1.6;   // grodans svar i pausen mellan Malins fråga och hennes reaktion (som 056 och 059)
// runda 12 (28/11): radernas egna tider som scenen också läser
export const TA14 = 2.6, UPP15 = 1.7, FRAGA22B = 5.1, GRAV22F = 3.35, RIT22G = 5.4;   // tån i vattnet före frågan; laddar före hoppet; bygger före frågan; gräver tre skopor; kritan ritar slottet
export const IN05 = 2.75;   // rad 05: Malins "Hej, grodan!" efter grodans två hopp in i bild (landar 2,0 s in)

// Lägena. Varje rad ändrar bara det som är nytt, resten ärvs från raden före (bygg.mjs slår ihop dem).
const START = { vy: 'bord', parm: 0, kort: 0, sol: 'nej', glass: 'nej', blommor: 'gomda', slott: false, groda: 'nere', blad: 1, kritan: false, droppe: false, stank: false, vink: false, luktar: false };

export const RADER = [
  { id: '00', d: 1.0, plats: 'Logga', bild: 'Lilla Kritans logotyp, 1 s', ljudtext: '–', s: { ...START, vy: 'logga' } },

  // --- Boken öppnas ---
  { id: '01a', d: 0.3 + L(1) + 0.3, enPaus: 0, plats: 'Skrivbordet, helbild', malin: [[1, 0.3]], ljud: [['skogsljud/skogsljud-1', 0], ['glimt/glimt-1', 0.2]],
    bild: 'Den stängda boken med grodans siluett, ljuset glimtar över pärmen', ljudtext: 'skogsljud lågt, glimt', s: { ...START } },
  { id: '01b', d: 0.5 + L(2) + 0.4, enPaus: 0, plats: 'Skrivbordet, kameran börjar glida in', malin: [[2, 0.5]], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6]],
    bild: 'Pärmen slås upp till stående med himlen på insidan, alla kort fälls upp, också grodan och sandslottet (Sanna 27/11 runda 5 "flip up all")', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '02', d: 0.2 + L(3) + 0.6, enPaus: 0, plats: 'Inne i boken, bred', malin: [[3, 0.2]],
    bild: 'Kameran åker upp från landskapet till himlen på "Himlen är blå" och stannar där. Himlen är tom, molnen glider', ljudtext: '–', s: { vy: 'bred' } },
  { id: '03', d: 0.4 + L(4) + 0.6 + L(5) + 3.0, plats: 'Himlen, nära', malin: [[4, 0.4], [5, 0.4 + L(4) + 0.6]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: 'Kritan ritar solens kontur på himlen: skivan, sedan tolv strålar. Gisspaus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'himmel', sol: 'kontur', kritan: true } },
  { id: '04', d: 0.5 + L(6) + 0.8, plats: 'Himlen, nära', malin: [[6, 0.5]], ljud: [['glitter/glitter-1', 0.1], ['tindra/tindra-2', 0.3]],
    bild: 'Solen fylls i inifrån och glimtar, ljuset blir varmare', ljudtext: 'glitter, tindra', s: { sol: 'ja', kritan: false } },

  // --- Hej, grodan ---
  // in i bild (Sanna 28/11, samma entré i alla fyra bokavsnitten): grodan syns inte när boken öppnas; hon hoppar in från höger i två små hopp
  // (blad 2 utanför bild → det lilla mittbladet → sitt blad), stannar, tittar runt och på oss, och Malin säger hej 0,75 s efter landningen
  { id: '05', d: IN05 + L(7) + 1.2, plats: 'Grodans blad, halvbild', malin: [[7, IN05]],
    ljud: [['hopp-mjuk/hopp-mjuk-1', 0.3], ['plask/plask-2', 1.0, 0.35], ['hopp-mjuk/hopp-mjuk-2', 1.3], ['plask/plask-3', 2.0, 0.35], G('groda-hej-2', IN05 + L(7) + 0.2)],
    bild: 'Bladet är tomt. Grodan hoppar in från höger i två små hopp över bladen (mjukt plask, små ringar), stannar på sitt blad, tittar runt och sedan glatt på oss. Hej, och grodan vinkar (armen bakom kroppen)', ljudtext: 'hopp-mjuk, plask ×2 svagt, kvak (hej)', s: { vy: 'halv', groda: 'uppe', vink: true } },
  { id: '05b', d: 0.2 + L(8) + SVAR + L(9) + 0.8, plats: 'Grodans blad, halvbild', malin: [[8, 0.2], [9, 0.2 + L(8) + SVAR]], ljud: [G('groda-fortjust-1', 0.2 + L(8) + 0.2)],
    bild: 'Grodan tittar runt och sedan på oss. Pausen: glatt kvak', ljudtext: 'kvak-dubbel (förtjust)', s: { vink: false } },
  // värmen (Sanna 28/11, runda 8 utan "Oj!"): skönt i solen → grodan svettas (värmestreck, ljuset hett) (svettdroppar, fläktar sig) → något svalkande
  { id: '06', d: 0.6 + L(65) + SVAR + L(66) + 0.8, plats: 'Grodans blad, halvbild', malin: [[65, 0.6], [66, 0.6 + L(65) + SVAR]], ljud: [['tindra/tindra-2', 0.2], G('groda-mysig-suck-3', 0.6 + L(65) + 0.2)],
    bild: 'Grodan tittar upp mot solen, ljuset blir varmare. Pausen: grodan blundar och suckar mysigt, solen värmer gott', ljudtext: 'tindra svagt, mus-suck (mysig)', s: { vy: 'halv-sol' } },
  { id: '07', d: 1.2 + L(67) + 1.6, plats: 'Grodan, närbild', malin: [[67, 1.2]], ljud: [G('groda-mysig-suck-2', 1.2 + L(67) + 0.2)],
    bild: 'Ljuset blir varmt och orange, värmestreck stiger, kinderna blir röda. Svettdroppar rinner från pannan, fler värmestreck. Grodan torkar pannan och fläktar sig med handen, suckar', ljudtext: 'gran-suck (puh)', s: { vy: 'nara' } },
  { id: '07b', d: 0.2 + L(68) + SVAR + L(69) + 0.8, plats: 'Grodan, närbild', malin: [[68, 0.2], [69, 0.2 + L(68) + SVAR]], ljud: [G('groda-nyfiken-1', 0.2 + L(68) + 0.2)],
    bild: 'Grodan tittar på oss. Pausen: trött kvak och en nick. Sedan tittar hon runt efter något svalt', ljudtext: 'kvak (trött)', s: {} },

  // --- Glassen ---
  { id: '08', d: 0.4 + L(14) + 3.0, plats: 'Gräset vid dammen, nära', malin: [[14, 0.4]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: 'Kritan ritar en glass på gräset bredvid grodan: konturen och skarven (utan våffelstreck, Sanna 28/11). Gisspaus 3 s', ljudtext: 'kritan ritar', s: { vy: 'glass', glass: 'kontur', kritan: true } },
  { id: '09', d: 0.6 + L(15) + 1.2, plats: 'Gräset vid dammen, nära', malin: [[15, 0.6]], ljud: [['glitter/glitter-1', 0.1], G('groda-fortjust-2', 0.6 + L(15) + 0.2)],   // runda 8: inget pop, glassen fälls inte upp längre
    bild: 'Glassen fylls i och står där kritan ritade den. Grodan ser den, stora glada ögon', ljudtext: 'glitter, pop, kvak-dubbel (förtjust)', s: { glass: 'kort', kritan: false } },
  { id: '10', d: 0.3 + L(16) + 1.2, plats: 'Grodan, närbild', malin: [[16, 0.3]], ljud: [G('groda-prat-1', 0.3 + L(16) + 0.2)],
    bild: 'Grodan nickar', ljudtext: 'kvak (glad)', s: { vy: 'nara' } },
  { id: '11', d: 0.6 + L(17) + 0.8, plats: 'Grodans blad, halvbild', malin: [[17, 0.6]], ljud: [['swoosh/swoosh-1', 0.1], ['slick/slick-1', 0.6 + O.mums]],
    bild: 'Glassen glider till grodans hand. Grodan smakar, en bit av kulan är borta på "Mums"', ljudtext: 'swoosh mjukt, slick på "Mums"', s: { vy: 'halv', glass: 'hand' } },
  { id: '11b', d: 0.2 + L(18) + SVAR + L(19) + 0.8, plats: 'Grodan, närbild', malin: [[18, 0.2], [19, 0.2 + L(18) + SVAR]], ljud: [G('groda-mysig-suck-3', 0.2 + L(18) + 0.2)],
    bild: 'Grodan blundar glatt. Pausen: mysig suck', ljudtext: 'mus-suck (mysig)', s: { vy: 'nara' } },
  { id: '12', d: 0.6 + L(20) + 1.0, plats: 'Grodan, närbild', malin: [[20, 0.6]], ljud: [['plupp/plupp-2', 0.2], G('oj-oj-1', 0.6 + L(20) + 0.2)],
    bild: 'En rosa droppe faller från kulan och landar på grodans näsa. Grodan tittar i kors upp mot den', ljudtext: 'plupp, oj-oj (förvånad)', s: { droppe: true } },
  { id: '12b', d: 0.5 + L(21) + 1.2, plats: 'Grodan, närbild', malin: [[21, 0.5]], ljud: [['plupp/plupp-2', 0.2], G('groda-fniss-1', 0.5 + L(21) + 0.2)],
    bild: 'Grodan skakar lugnt på huvudet, droppen faller ner i dammen', ljudtext: 'plupp, olle-fniss', s: { droppe: false } },
  { id: '13', d: 3.7 + L(22) + 0.8, plats: 'Grodans blad, halvbild', malin: [[22, 3.7]], ljud: [['slick/slick-1', 0.45], ['slick/slick-1', 1.15], ['slick/slick-1', 1.85], ['nom/nom-1', 2.5], ['nom/nom-2', 3.1]],   // struten äts upp i två tuggor (Sanna 27/11 "should be eaten up")
    bild: 'Grodan slickar upp det sista av glassen (tre slick, kulan är borta), sedan äter hon upp struten i två tuggor. Grodan tittar ut över dammen', ljudtext: '–', s: { vy: 'halv', glass: 'nej' } },

  // --- Dammen ---
  { id: '14', d: TA14 + L(23) + SVAR + L(24) + 0.8, plats: 'Bladet, halvbild, sedan dammen', malin: [[23, TA14], [24, TA14 + L(23) + SVAR]], ljud: [['vagor/vagor-1', 0], ['plupp/plupp-2', 0.95], ['droppar/droppar-1', 1.6, 0.3], G('groda-fniss-2', 1.75), G('groda-fortjust-1', TA14 + L(23) + 0.2)],
    bild: 'Grodan doppar tån i vattnet (plupp, liten ring) och fnissar, sedan frågar Malin. Bred bild över dammen, grodan nickar', ljudtext: 'vågor svagt, kvak-dubbel (förtjust)', s: { vy: 'damm' } },
  { id: '15', d: UPP15 + 1.4 - O.plask + L(25) + 0.9, plats: 'Dammen, halvbild', malin: [[25, UPP15 + 1.4 - O.plask]],   // "plask" när grodan landar (UPP15 + 1,4)
    ljud: [['hopp-mjuk/hopp-mjuk-1', 0.35, 0.35], ['hopp-mjuk/hopp-mjuk-1', 0.95, 0.45], ['hopp-mjuk/hopp-mjuk-2', UPP15 + 0.4], ['plask/plask-1', UPP15 + 1.4], ['droppar/droppar-1', UPP15 + 1.5]],
    bild: 'Grodan laddar (gungar i knäna två gånger, hukar djupt), hoppar ut i dammen (helbild) och landar mitt i vattnet på "plask": hon sjunker ner till axlarna (bad 4, inget vågkort), vattnet stänker och ringar sig', ljudtext: 'hopp-mjuk, plask, droppar', s: { vy: 'halv2', blad: 'bad', stank: true } },
  { id: '15b', d: 0.4 + L(26) + 1.1, plats: 'Grodan, närbild', malin: [[26, 0.4]], ljud: [G('groda-prat-2', 0.4 + L(26) + 0.2)],
    bild: 'Droppar faller på grodan, hon blundar glatt. Hon har sjunkit ner till bröstet i vattnet', ljudtext: 'kvak (glad)', s: { vy: 'nara2', stank: false } },
  // grodan badar på riktigt (utkast A, Sanna 27/11 "kan grodan bada?"): hon simmar ett varv och plaskar med händerna
  { id: '15c', d: 0.4 + L(47) + 1.8, plats: 'Dammen, halvbild', malin: [[47, 0.4]], ljud: [['simma/simma-1', 0.2], ['vagor/vagor-2', 0.3], ['simma/simma-2', 1.6]],
    bild: 'Grodan simmar lugnt ett varv i dammen (helbild), simtagen syns över ytan, vattenringar följer henne', ljudtext: 'simma, vågor', s: { vy: 'halv2' } },
  { id: '15d', d: 0.2 + L(48) + SVAR + L(49) + 0.8, plats: 'Grodan i vattnet, närbild', malin: [[48, 0.2], [49, 0.2 + L(48) + SVAR]],
    ljud: [G('groda-fniss-3', 0.2 + L(48) + 0.2), ...[0, 1, 2].map(i => ['plask/plask-' + (2 + i), 0.2 + L(48) + SVAR + 0.1 + i * PLASK49])],
    bild: 'Grodan plaskar med händerna, tre plask på "Plask, plask, plask!". Pausen: fniss-kvak', ljudtext: 'fniss-kvak, plask ×3 lågt', s: { vy: 'nara2' } },
  { id: '16', d: 0.3 + L(27) + 1.4, plats: 'Grodan, närbild', malin: [[27, 0.3]], ljud: [G('groda-prat-1', 0.3 + L(27) + 0.2)],
    bild: 'Grodan sval och glad, dropparna glittrar', ljudtext: 'kvak (glad)', s: {} },

  // --- Blommorna ---
  // Blommorna (runda 4, Sanna 27/11 "flowers dont need to hide, just ask viewer if they see any flowers … then we can name colors"):
  // fem blommor står synliga vid dammen från början, Malin frågar om barnet ser några, sedan sägs färgerna och blomman studsar på sitt ord
  { id: '17', d: 0.3 + L(28) + 1.2, plats: 'Dammen och blommorna, halvbild', malin: [[28, 0.3]], ljud: [G('groda-nyfiken-2', 0.3 + L(28) + 0.2)],
    bild: 'Grodan tittar runt. Blommorna står vid stranden', ljudtext: 'kvak (frågande)', s: { vy: 'buske', blommor: 'uppe', blad: 2 } },
  { id: '18', d: 0.3 + L(40) + 3.0, plats: 'Hela uppslaget', malin: [[40, 0.3]], ljud: [['glimt/glimt-2', 0.3 + L(40) + 2.0]],
    bild: 'Hela uppslaget med blommorna. Barnet tittar (3 s), blommorna skimrar svagt efter 2 s', ljudtext: 'tyst, glimt svagt när skimret börjar', s: { vy: 'buske-nara' } },
  { id: '19', d: 0.2 + L(32) + 1.0, plats: 'Blommorna, nära', malin: [[32, 0.2]], ljud: [['glimt/glimt-1', 0], G('groda-fortjust-3', 0.2 + L(32) + 0.2)],
    bild: 'Blommorna skimrar tydligt och studsar lite. Grodan glad', ljudtext: 'glimt, kvak-dubbel (förtjust)', s: { vy: 'blommor-nara' } },
  { id: '19b', d: 0.4 + L(41) + MELLAN + L(42) + MELLAN + L(43) + 0.6, plats: 'Blommorna, nära',
    malin: [[41, 0.4], [42, 0.4 + L(41) + MELLAN], [43, 0.4 + L(41) + MELLAN + L(42) + MELLAN]],
    ljud: [['glimt/glimt-1', 0.3], ['glimt/glimt-2', 0.4 + L(41) + MELLAN - 0.1], ['tindra/tindra-2', 0.4 + L(41) + MELLAN + L(42) + MELLAN]],
    bild: 'Malin säger färgerna. Röda, gula, lila och rosa blomman studsar och glimtar var och en på sitt ord', ljudtext: 'glimt per blomma', s: {} },
  { id: '20', d: 0.9 + L(33) + 1.1, plats: 'Stranden vid blommorna, halvbild', malin: [[33, 0.9]], ljud: [['hopp-mjuk/hopp-mjuk-2', 0.2], G('groda-prat-2', 0.9 + L(33) + 0.2)],
    bild: 'Grodan hoppar till stranden bredvid blommorna och tittar på dem', ljudtext: 'hopp-mjuk, kvak (glad)', s: { vy: 'blommor', blad: 3 } },
  { id: '21', d: 0.5 + L(34) + 1.4, plats: 'Grodan och blommorna, närbild', malin: [[34, 0.5]], ljud: [G('groda-mysig-suck-3', 0.5 + L(34) + 0.2)],
    bild: 'Grodan lutar sig mot blommorna, blundar och luktar', ljudtext: 'mus-suck (mysig)', s: { vy: 'blommor-nara', luktar: true } },

  // runda 12 (Sanna 28/11, 2:34 "maybe add to frog, vilken är din favorit? den gula ja den är fin …"): grodan tittar på blommorna, kvakar mot den gula
  { id: '21b', d: 0.4 + L(70) + 1.9 + L(71) + 0.5 + L(72) + 0.9, plats: 'Grodan och blommorna, halvbild', malin: [[70, 0.4], [71, 0.4 + L(70) + 1.9], [72, 0.4 + L(70) + 1.9 + L(71) + 0.5]],
    ljud: [G('groda-fortjust-1', 0.4 + L(70) + 0.75), ['glimt/glimt-1', 0.4 + L(70) + 1.95], ['tindra/tindra-2', 0.4 + L(70) + 1.9 + L(71) + 1.0], G('groda-fniss-1', 0.4 + L(70) + 1.9 + L(71) + 0.5 + L(72) + 0.1)],
    bild: 'Grodan tittar från blomma till blomma och kvakar mot den gula, som studsar och glimtar på "Den gula?". Alla fyra studsar på "lika fina"', ljudtext: 'kvak (förtjust), glimt, fniss-kvak', s: { vy: 'favorit', luktar: false } },

  // --- Sanden och hej då ---
  // grodan bygger sandslottet (utkast B, Sanna 27/11 "maybe add scene where frog build sand castle"): sandhögen och hinken står uppe
  // från början, slottet är inte byggt. Två torn med hinken, sedan reser sig hela slottet på "sandslott".
  { id: '22', d: 2.5 + L(35) + MELLAN + L(50) + 0.8, plats: 'Sandhörnet, bred', malin: [[35, 2.5], [50, 2.5 + L(35) + MELLAN]],
    ljud: [['hopp-mjuk/hopp-mjuk-1', 0.1], ['hopp-mjuk/hopp-mjuk-2', 0.75], ['hopp-mjuk/hopp-mjuk-1', 1.6], ['landa-mjuk/landa-mjuk-2', 2.3], G('groda-nyfiken-3', 2.5 + L(35) + MELLAN + L(50) + 0.2)],
    bild: 'Hela uppslaget medan grodan hoppar över bladen, kameran glider med till sandhörnet när hon landar bredvid hinken. Sandhögen utan slott, hinken med spaden', ljudtext: 'hopp ×3, landa-mjuk, nyfiket kvak', s: { vy: 'bygge', blad: 'sand', luktar: false } },
  { id: '22b', d: FRAGA22B + L(51) + SVAR + L(52) + 0.8, plats: 'Sandhörnet, halvbild', malin: [[51, FRAGA22B], [52, FRAGA22B + L(51) + SVAR]],   // runda 12 (Sanna 28/11, 2:46 "start building before malin say")
    ljud: [['swoosh/swoosh-1', 0.25], ['hink-dunk/hink-dunk-1', 2.75], ['swoosh/swoosh-1', 3.0], ['grav/grav-1', 4.0], ['sand/sand-1', 4.5], G('groda-fortjust-3', FRAGA22B + L(51) + 0.2)],
    bild: 'Grodan bär hinken till sandhögen, ställer ner den, tar spaden och gräver en skopa. Sedan frågar Malin, grodan tittar på oss. Pausen: glatt kvak, nick', ljudtext: 'kvak-dubbel (förtjust)', s: {} },
  // runda 9 (Sanna 28/11 "frog can carry hink and go to sand to gräva a bit more", "scene will be a bit longer"): grodan bär hinken till
  // sandhögen, ställer ner den, tar spaden och gräver fyra skopor ur högen
  { id: '22c', d: 4.7, plats: 'Sandhörnet, halvbild', malin: [[53, 0.9]],
    ljud: [0, 1, 2, 3].flatMap(k => [['grav/grav-1', 0.4 + k], [`sand/sand-${k % 3 + 1}`, 0.9 + k]]),
    bild: 'Grodan gräver fyra skopor till. Sanden syns i hinken', ljudtext: 'gräv + sand ×4', s: {} },
  { id: '22d', d: 0.4 + L(54) + 1.0, plats: 'Sandhörnet, halvbild', malin: [[54, 0.4]], ljud: [['swoosh/swoosh-1', 0.15], ['hink-dunk/hink-dunk-1', 1.15], ['pop/pop-1', 0.4 + LYFT[0] + 0.05]],
    bild: 'Hinken lyfts upp och vänds över sandhögen (dunk). På "lyft!" lyfts den, och ett torn står kvar', ljudtext: 'swoosh, hink-dunk, pop på "lyft"', s: {} },
  { id: '22e', d: 0.5 + L(55) + 1.2, plats: 'Tornet, närbild', malin: [[55, 0.5]], ljud: [['glimt/glimt-1', 0.5], G('groda-fortjust-1', 0.5 + L(55) + 0.2)],
    bild: 'Närbild på tornet, som glimtar. Hinken flyger tillbaka bakom bilden', ljudtext: 'glimt, kvak-dubbel (förtjust)', s: { vy: 'torn' } },
  { id: '22f', d: GRAV22F + L(56) + 1.0, plats: 'Sandhörnet, halvbild', malin: [[56, GRAV22F]],   // runda 12 (Sanna 28/11, 3:09 "dig longer"): tre skopor
    ljud: [...[0, 1, 2].flatMap(k => [['grav/grav-1', 0.25 + k], [`sand/sand-${k + 1}`, 0.75 + k]]), ['swoosh/swoosh-1', GRAV22F + 0.15], ['hink-dunk/hink-dunk-1', GRAV22F + 1.05], ['pop/pop-2', GRAV22F + LYFT[1] + 0.05]],
    bild: 'Tre skopor till, hinken vänds på andra sidan om mitten, och på "lyft!" står torn två kvar', ljudtext: 'gräv + sand ×3, swoosh, hink-dunk, pop', s: { vy: 'bygge' } },
  // runda 9 (Sanna 28/11, 3:10 "a bit slower"): längre paus före "Titta, ett sandslott!" (kritan flyger in lugnare) och längre efteråt
  { id: '22g', d: 0.4 + L(57) + RIT22G + L(36) + 2.6, plats: 'Sandhörnet, halvbild', malin: [[57, 0.4], [36, 0.4 + L(57) + RIT22G]],
    ljud: [['glimt/glimt-1', 0.42 + O.torn[0]], ['glimt/glimt-2', 0.4 + O.torn[1]], ['pop/pop-3', 0.4 + L(57) + RIT22G + 0.9], ['tindra/tindra-2', 0.4 + L(57) + RIT22G + 1.3],
      ['swoosh/swoosh-1', 0.4 + L(57) + RIT22G + 1.85], ['klapp/klapp-1', 0.4 + L(57) + RIT22G + 3.2], G('groda-fniss-2', 0.4 + L(57) + RIT22G + 3.8)],   // spaden framför hinken, sedan klappen (QA 28/11 F5)
    bild: 'Tornen (vanliga hinktorn) glimtar på "ett" och "två". Kritan ritar slottet på högen (4,3 s: konturen, taket, muren, porten och fönstren), svajar, och i ett puff blir det ett sandslott på "sandslott", sedan lägger grodan spaden i hinken (swoosh) och klappar', ljudtext: 'glimt ×2, pop och tindra på "sandslott", klapp, olle-fniss', s: { slott: true } },
  // Hej då, samma i alla böcker (Sanna 2026-12-02, mix 7, format/kritans-bok.md): dagen, frågan till grodan, hennes svar och Malins reaktion,
  // "Då säger vi hej då", hej då till varje sak (kameran på saken, som studsar och glimtar på sitt ord, ORD s in i repliken), sist grodan som vinkar.
  // Ersätter 37 "Var det en fin sommardag", vilan (73–75), 38, 44–46 och 39 "Hej då! Vi ses snart!".
  { id: '23', d: 0.6 + L(76) + 0.5, plats: 'Sandhörnet och dammen, bred', malin: [[76, 0.6]], ljud: [G('groda-fortjust-2', 0.6 + L(76) + 0.2)],
    bild: 'Sommaruppslaget i solen: grodan vid sandslottet, dammen bakom. Grodan ser glad ut', ljudtext: 'kvak-dubbel (förtjust)', s: { vy: 'sand' } },
  { id: '23b', d: 0.3 + L(77) + SVAR + L(78) + 1.1, plats: 'Grodan, närbild', malin: [[77, 0.3], [78, 0.3 + L(77) + SVAR]],
    ljud: [G('groda-prat-2', 0.3 + L(77) + 0.25), ['hopp-mjuk/hopp-mjuk-1', 0.3 + L(77) + SVAR + L(78) + 0.2], G('groda-fniss-1', 0.3 + L(77) + SVAR + L(78) + 0.8)],
    bild: 'Malin frågar, grodan tittar mot dammen. Pausen: kvak och en nick. Efter "Ja, vad skönt!" ett litet glatt skutt på stället, vänd mot dammen', ljudtext: 'kvak, hopp-mjuk, fniss', s: { vy: 'nara3' } },
  { id: '23c', d: 0.4 + L(79) + 0.5, plats: 'Grodan, halvbild', malin: [[79, 0.4]],
    bild: 'Grodan tittar på oss, glad', ljudtext: '–', s: { vy: 'hejda' } },
  { id: '24', d: 0.3 + L(80) + 0.6, plats: 'Solen', malin: [[80, 0.3]], ljud: [['glimt/glimt-2', 0.3 + O.hej[0]]],
    bild: 'Solen på himlen glimtar, blinkar två gånger och skuttar lite på "solen"', ljudtext: 'glimt', s: { vy: 'himmel' } },
  { id: '24b', d: 0.3 + L(81) + 0.6, plats: 'Blommorna, halvbild', malin: [[81, 0.3]], ljud: [['glimt/glimt-1', 0.3 + O.hej[1]]],
    bild: 'Blommorna studsar och glimtar på "blommorna"', ljudtext: 'glimt', s: { vy: 'blommor' } },
  { id: '24c', d: 0.3 + L(82) + 0.6, plats: 'Sandslottet, nära', malin: [[82, 0.3]], ljud: [['glimt/glimt-2', 0.3 + O.hej[2] + 0.1]],
    bild: 'Sandslottet studsar och glimtar på "sandslottet"', ljudtext: 'glimt', s: { vy: 'rita' } },
  { id: '24d', d: 0.3 + L(83) + 0.6, plats: 'Dammen, bred', malin: [[83, 0.3]], ljud: [['vagor/vagor-1', 0], ['plupp/plupp-2', 0.3 + O.hej[3]]],
    bild: 'Vattnet ringar sig lugnt runt bladen på "dammen"', ljudtext: 'vågor, plupp', s: { vy: 'damm' } },
  { id: '25', d: 0.3 + L(84) + 1.4, plats: 'Grodan, halvbild', malin: [[84, 0.3]], ljud: [G('groda-hejda-2', 0.3 + L(84) + 0.2)],
    bild: 'Grodan vinkar (armen bakom kroppen) och kvakar hej då', ljudtext: 'mus-hejda', s: { vy: 'hejda', vink: true } },
  { id: '26', d: 3.05, plats: 'Skrivbordet, kameran glider ut en bit', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]],   // SLUTET i uppslag.js (Sanna 28/11 "more snappy"): d = langd, ljuden vid prassel och landa
    bild: 'Kameran glider ut ur boken (0,9 s) medan korten fälls ner, grodan först. Pärmen slår igen med en liten studs, kameran åker upp mot solen på pärmen och kritirisen sluter sig runt den till svart', ljudtext: 'prassel-tyg, landa-mjuk', s: { vy: 'bord', parm: 0, kort: 0, groda: 'nere', vink: false } },
];
// Prov ?slut=ut (Sanna 2026-12-06, ur popup-boksången): när pärmen har slagit igen sänks kameran till bordet, grodan skuttar in
// framför den stängda boken i tre små hopp och vinkar hej då, och kritirisen sluter sig runt henne. Tider i s från radens början.
export const UT = typeof location !== 'undefined' && new URLSearchParams(location.search).get('slut') === 'ut';
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7, langd: 7.75 };
if (UT) Object.assign(RADER.at(-1), { d: UT_T.langd, ljud: [...RADER.at(-1).ljud, ...UT_T.hopp.map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), G('groda-hejda-1', UT_T.vink + 0.2)] });
// varje rad ärver läget från raden före
RADER.reduce((f, r) => (r.s = { ...f, ...r.s }), START);
// Lugnare tempo (Sanna 27/11, grind 6: "a bit slower pace and more expressions"): varje rad får GLES s luft i slutet, där grodan
// reagerar (reaktionsslaget, Reaktionstid för små barn), i stället för att rörelserna blir segare.
export const GLES = 0.9;
// snabbare intro (Sanna 27/11 "we need a faster intro"): öppningen får ingen extra luft, inte heller EN:s 0,6 s (enPaus 0 i 01a–02):
// kritan börjar rita solen när intromusiken tar slut (musik.sh 9,05 s; EN 8,9 s, sv 9,0 s)
for (const r of RADER) if (!['00', '01a', '01b', '02', '26'].includes(r.id)) r.d += GLES;
if (DE || PL) RADER.find(r => r.id === '02').d -= 0.5;   // Mamas (och Julias) öppning är längre: kritan börjar ändå när intromusiken tar slut (9,05 s)
