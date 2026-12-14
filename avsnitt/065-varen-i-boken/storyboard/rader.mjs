// Storyboardens rader för 065 Våren i boken: en stillbild per uppslag i manus.md (förlaga: 062 rader.mjs).
// bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna i three.js-boken (scen.html + scen.js), skriver tabellen i
// storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, sekunder in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in]].
// s = bildens läge i boken (scen.js läser det).
//
// Malins repliker, uppmätta (ffprobe, −3 dBFS, Sannas tagning 1 2026-11-27, grind 3). Text ur ../rost.txt.
// 02, 04, 05 och 11 omklippta 28/11 (Sanna 0:12 "VO clipped here on kritan ri (CUT) tar"): tagningen var delad inne i ordet, så att
// "tar" låg i början av 05, "k" ur "bok" i 02 och slutet av "vår" i 11.
import { ROST_EN } from './rost-en.mjs';
import { ROST_DE } from './rost-de.mjs';
import { ROST_PL } from './rost-pl.mjs';
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur en/rost.txt, längderna i rost-en.mjs (verktyg/rost-en.py), 2026-12-04
// DE: tyska (?de, DE=1), Mamas repliker ur de/rost.txt, längderna i rost-de.mjs (verktyg/rost-en.py … de), 2026-12-13. EN är sann även för tyska: samma
// pauser som engelskan. Strukna repliker (10, 11, 21, 32, 41) har längd 0 och spelas inte (uppslag.js).
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias repliker ur pl/rost.txt, längderna i rost-pl.mjs, samma strukna repliker som DE, 2026-12-14
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || (typeof location !== 'undefined' ? new URLSearchParams(location.search).has('en') : process.env.EN === '1');
export const UPPSKATTAD = false;
const ROST_SV = [
  ['01-titta-en-bok', 1.43, 'Titta! En bok.'],
  ['02-var-i-boken', 1.96, 'Det är vår i boken.'],
  ['03-var-ar-blommorna', 3.07, 'Gräset är grönt. Men var är blommorna?'],
  ['04-kritan-ritar', 1.50, 'Kritan ritar …'],
  ['05-vad-blir-det', 2.25, 'Hm … vad blir det nu?'],
  ['06-en-gul-tulpan', 1.58, 'En gul tulpan!'],
  ['07-knopparna-blir-blommor', 2.51, 'Titta. Knopparna blir blommor.'],
  ['08-hej-musen', 1.91, 'Hej, musen! Hej, hej!'],
  ['09-tycker-du-om-blommorna', 1.32, 'Tycker du om blommorna?'],
  ['10-nu-ar-det-var', 1.77, 'Ja, nu är det vår!'],
  ['11-solen-skiner', 1.98, 'Solen skiner.'],
  ['12-blommorna-hanger-ner', 1.54, 'Men blommorna hänger ner.'],
  ['13-behover-vatten', 3.18, 'De är törstiga. Blommor behöver vatten.'],
  ['14-vad-gor-vi-nu', 1.84, 'Hm … vad gör vi nu?'],
  ['15-kritan-ritar-nagot', 2.50, 'Titta. Kritan ritar något.'],
  ['16-vattenkanna-varsagod', 3.46, 'En vattenkanna! Varsågod, musen.'],
  ['17-tack-kritan', 1.04, 'Tack, kritan!'],
  ['18-vatten-pa-fotterna', 2.38, 'Oj! Vatten på fötterna!'],
  ['19-blota-fotter', 2.79, 'Ha ha, blöta fötter!'],
  ['20-ska-du-vattna', 1.40, 'Ska du vattna blommorna?'],
  ['21-vi-hjalper-dem', 1.33, 'Kom, vi hjälper dem!'],
  ['22-vattna-upp-1', 3.01, 'Vattna, vattna … upp!'],
  ['23-den-roda-en', 2.23, 'Den röda står upp. En!'],
  ['24-vattna-upp-2', 3.11, 'Vattna, vattna … upp!'],
  ['25-den-gula-tva', 2.14, 'Den gula. Två!'],
  ['26-hanger-fortfarande', 2.11, 'En blomma hänger fortfarande ner.'],
  ['27-vilken-ar-torstig', 1.65, 'Vilken blomma är törstig?'],
  ['28-ja-den-lila', 1.54, 'Ja, den lila!'],
  ['29-vattna-upp-3', 3.10, 'Vattna, vattna … upp!'],
  ['30-den-lila-tre', 2.06, 'Den lila. Tre!'],
  ['31-en-tva-tre', 5.44, 'En, två, tre. Nu står alla blommorna upp.'],
  ['32-vatten-och-sol', 2.97, 'Vatten och sol. Så växer blommorna.'],
  ['33-sma-djur', 2.14, 'Ser du några små djur på blommorna?'],
  ['34-en-fjaril', 1.07, 'En fjäril!'],
  ['35-en-nyckelpiga', 3.81, 'Och en nyckelpiga. Röd med svarta prickar.'],
  ['36-fjarilen-pa-huvudet', 2.29, 'Fjärilen sitter på huvudet!'],
  ['37-det-kittlas', 2.03, 'Ha ha, det kittlas!'],
  ['38-vad-finns-i-tradet', 2.79, 'Titta upp i trädet. Vad finns där?'],
  ['39-ett-fagelbo', 1.27, 'Ett fågelbo!'],
  ['40-tre-sma-agg', 3.06, 'Ett, två, tre små ägg.'],
  ['41-fagler-lagger-agg', 1.98, 'På våren lägger fåglarna ägg.'],
  ['42-fin-vardag', 2.04, 'Var det en fin vårdag, musen?'],
  ['43-det-tycker-jag', 1.38, 'Ja, det tycker jag!'],
  ['44-hej-da-musen', 1.13, 'Hej då, musen!'],
  ['45-hej-da-blommorna', 1.14, 'Hej då, blommorna!'],
  ['46-hej-da-fjarilen', 3.67, 'Hej då, fjärilen! Hej då, nyckelpigan!'],
  ['47-hej-da-fagelboet', 1.56, 'Hej då, fågelboet!'],
  ['48-vi-ses-snart', 3.90, 'Hej då! Vi ses snart!'],
  // äggen kläcks, ungarna och mamman (Sannas v4-tagning 29/11)
  ['49-aggen-ror-sig', 1.95, 'Titta, äggen rör sig!'],
  ['50-ett-litet-hal', 2.29, 'Knack, knack … ett litet hål!'],
  ['51-tre-sma-fagelungar', 1.85, 'Tre små fågelungar!'],
  ['52-de-ar-hungriga', 1.10, 'De är hungriga.'],
  ['53-mamman-har-mat', 1.19, 'Mamman har mat.'],
  // ur 043 (Malins färdiga tagningar, samma röst): räknar ungarna och mammans mask (Sanna 28/11 3:24 och 3:32)
  ['19-en-tva-tre-faglar', 3.14, 'En fågel … två fåglar … tre fåglar!'],
  ['20-lilla-fageln-ocksa', 2.58, 'Nu får den lilla fågeln också. Mums!'],
  // befintlig Malin-replik ur 066, återanvänd efter Sannas feedback 29/11 4:07
  ['56-dags-att-saga-hej-da', 1.5713, 'Det är dags att säga hej då.'],
  // hej då efter det gemensamma receptet (format/kritans-bok.md, Sanna 2026-12-02): v4, original i produktion/ljud-original/roster/slut-1202/65-slut-1…8
  ['57-vilken-fin-vardag', 3.75, 'Åh, vilken fin vårdag, musen! Eller hur?'],   // ny v4-tagning (Sanna 5/12 4:11), förra i aldre/
  ['58-ska-du-vila', 2.69, 'Vad sa du, musen? Ska du vila nu?'],
  ['59-bra-ide', 1.66, 'Ja, bra idé!'],
  ['60-da-sager-vi-hej-da', 1.77, 'Då säger vi hej då.'],
  ['61-hej-da-blommorna-2', 1.53, 'Hej då, blommorna!'],
  ['62-hej-da-fjarilen-2', 2.92, 'Hej då, fjärilen! Hej då, nyckelpigan!'],
  ['63-hej-da-fagelboet-2', 1.78, 'Hej då, fågelboet!'],
  ['64-hej-da-musen-vi-ses', 2.40, 'Och hej då, musen! Vi ses!'],
];
export const ROST = PL ? ROST_SV.map((r, i) => ROST_PL[i + 1] ?? [r[0], 0, '']) : DE ? ROST_SV.map((r, i) => ROST_DE[i + 1] ?? [r[0], 0, '']) : EN ? ROST_SV.map((r, i) => ROST_EN[i + 1] ?? r) : ROST_SV;
export const L = n => ROST[n - 1][1];

// Musens röst (grind 4, Sanna 2026-11-27 "Ta dina förslag"): befintliga ljud, valen i ../ljud-effekter.md.
const M = (f, o) => [f.replace(/-\d+$/, '') + '/' + f, o];
const SVAR = 1.6;   // musens svar i pausen mellan Malins fråga och hennes reaktion (som 062)
const VATTEN = 'regn-droppar/regn-droppar-1-stark';   // kopia +26 dB (originalet −52 LUFS hördes inte)

// Lägena. Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// rod/gul/lila: 'nej' | 'knopp' | 'uppe' | 'hanger' | 'kontur' (bara gul: kritans teckning) · kanna: 'nej' | 'kontur' | 'gras' | 'hand'
// droppar: false | 'fotter' | 'rod' | 'gul' | 'lila' · fjaril: 'blomma' | 'huvud' · siffra: '' | '1' | '2' | '3' | '123'
const START = { vy: 'bord', parm: 0, kort: 0, rod: 'nej', gul: 'nej', lila: 'nej', mus: 'nere', pos: 'start', kanna: 'nej',
  droppar: false, fjaril: 'blomma', siffra: '', kritan: false };

export const RADER = [
  { id: '00', d: 1.0, plats: 'Logga', bild: 'Lilla Kritans logotyp, 1 s', ljudtext: '–', s: { ...START, vy: 'logga' } },

  // --- Boken öppnas ---
  { id: '01', d: 0.3 + L(1) + 0.3, plats: 'Skrivbordet, helbild', malin: [[1, 0.3]], ljud: [['fagelkvitter/fagelkvitter-1', 0], ['glimt/glimt-1', 0.2]],
    bild: 'Den stängda gröna boken med tulpanknoppen, ljuset glimtar långsamt över pärmen', ljudtext: 'fågelkvitter mjukt, glimt', s: { ...START } },
  { id: '02', d: 0.7 + L(2) + 0.4, plats: 'Skrivbordet, kameran börjar glida in', malin: [[2, 0.7]], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6]],
    bild: 'Pärmen slås upp, korten fälls upp bakifrån och fram. Gräset är tomt, inga blommor än (Sanna 28/11 "first no flowers then, so logic is better")', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 0.2 + L(3) + 0.6, plats: 'Rabatten, halvbild', malin: [[3, 0.2]],
    bild: 'Kameran glider i en enda lång rörelse in mot det tomma gräset, ända fram till där kritan ska rita', ljudtext: '–', s: { vy: 'rabatt' } },
  { id: '04', d: 0.4 + L(4) + 0.6 + L(5) + 3.0, plats: 'Rabattens mitt, nära', malin: [[4, 0.4], [5, 0.4 + L(4) + 0.6]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: 'Kritan ritar en tulpanknopp mitt i gräset: knoppen, stjälken och två blad. Gissning 1: paus 3 s, kritan svajar', ljudtext: 'kritan ritar', s: { vy: 'gul-rita', gul: 'kontur', kritan: true } },
  { id: '05', d: 1.8 + L(6) + 0.8, plats: 'Rabattens mitt, nära', malin: [[6, 1.8]], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-2', 1.3], ['glimt/glimt-1', 1.35]],
    bild: 'Knoppen fylls i inifrån, slår ut (1,3 s) och blir en gul tulpan. Malin efter', ljudtext: 'glitter, pop mjukt', s: { vy: 'gul-nara', gul: 'uppe', kritan: false } },
  { id: '05b', d: 1.8 + L(7) + 1.0, plats: 'Rabatten, halvbild', malin: [[7, 1.8]], ljud: [['pop/pop-1', 0.8], ['pop/pop-1', 1.25], ['glimt/glimt-1', 3.2], ['glimt/glimt-2', 3.8]],
    bild: 'En röd och en lila knopp växer upp ur gräset, och på "blir blommor" slår de ut, en i taget', ljudtext: 'glimt ×2', s: { vy: 'rabatt', rod: 'uppe', lila: 'uppe' } },

  // --- Hej, musen ---
  // Sanna 28/11 (alla fyra bokavsnitten, som 064:s kanin "have bunny walk in view"): musen går in i bild från höger i gräset framför
  // rabatten (6 lugna steg, 0,2–2,5 s, ett mjukt tass-ljud per steg läggs i scenen), stannar, tittar på blommorna och sedan glad på oss.
  // Malin 0,6 s efter att den stannat.
  { id: '06', d: 3.1 + L(8) + 1.2, plats: 'Musen framför rabatten, halvbild', malin: [[8, 3.1]], ljud: [M('mus-hej-1', 3.1 + L(8) + 0.2)],
    bild: 'Musen går lugnt in i bild från höger i gräset framför rabatten (ca 2,3 s, ett mjukt steg per steg), stannar, tittar på blommorna och sedan glad på oss. Hej, och musen vinkar (armen bakom kroppen)', ljudtext: 'tass per steg, mus-hej', s: { vy: 'halv', mus: 'uppe' } },
  { id: '06b', d: 0.2 + L(9) + SVAR + L(10) + 0.8, plats: 'Musen, halvbild', malin: [[9, 0.2], [10, 0.2 + L(9) + SVAR]], ljud: [M('mus-fortjust-3', 0.2 + L(9) + 0.2)],
    bild: 'Musen tittar på blommorna och sedan på oss. Pausen: förtjust pip, nick', ljudtext: 'mus-fortjust', s: {} },
  { id: '07', d: 1.27 + L(11) + 0.6, plats: 'Solen och rabatten, halvbild', malin: [[11, 1.27]], ljud: [['tindra/tindra-3', 0.3, 0.5]],
    bild: 'Solen ler mjukt med stängd mun, blinkar och tittar ner mot blommorna, paus 1 s', ljudtext: 'tindra svagt', s: { vy: 'halv-sol' } },
  { id: '07b', d: 1.2 + L(12) + 1.2, plats: 'Rabatten, halvbild', malin: [[12, 1.2]],
    bild: 'Tulpanerna hänger sakta ner, en i taget (röd, gul, lila, 1 s mellan), med en långsam vickning', ljudtext: '–', s: { vy: 'rabatt', rod: 'hanger', gul: 'hanger', lila: 'hanger' } },
  { id: '08', d: 0.4 + L(13) + 1.2, plats: 'Musen, närbild', malin: [[13, 0.4]], ljud: [M('mus-nyfiken-3', 0.4 + L(13) + 0.2)],
    bild: 'Musen lutar huvudet, öronen sjunker lite', ljudtext: 'mus-nyfiken', s: { vy: 'nara' } },
  { id: '08b', d: 0.2 + L(14) + SVAR + 0.4, plats: 'Musen, halvbild', malin: [[14, 0.2]], ljud: [M('mus-pratar-3', 0.2 + L(14) + 0.2)],
    bild: 'Musen tittar på oss. Pausen: nyfiket pip', ljudtext: 'mus-pratar', s: { vy: 'halv' } },

  // --- Vattenkannan ---
  { id: '09', d: 0.4 + L(15) + 3.0, plats: 'Gräset bredvid musen, nära', malin: [[15, 0.4]], ljud: [['krita-ritar/krita-ritar-1', 0.2]],
    bild: 'Kritan ritar en vattenkanna i gräset bredvid musen och svajar. Gissning 2: paus 3 s', ljudtext: 'kritan ritar', s: { vy: 'kanna', kanna: 'kontur', kritan: true } },
  { id: '10', d: 1.2 + L(16) + 0.9, plats: 'Gräset bredvid musen, nära', malin: [[16, 1.2]], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-2', 1.1], M('mus-fortjust-1', 1.2 + L(16) + 0.2)],   // QA 29/11: Malin när kannan står upp
    bild: 'Kannan fylls i och kortet fälls upp. Musen ser den och får stora glada ögon (kawaii)', ljudtext: 'glitter, pop, mus-fortjust', s: { kanna: 'gras', kritan: false } },
  { id: '11', d: 0.3 + L(17) + 1.2, plats: 'Musen, närbild', malin: [[17, 0.3]], ljud: [M(DE || PL ? 'mus-fortjust-4' : 'mus-hej-3', 0.3 + L(17) + 0.2)],   // DE: ett glatt pip, inte "Hallo!" mitt i
   
    bild: 'Musen nickar', ljudtext: 'glatt pip (mus-hej)', s: { vy: 'nara' } },
  // QA 29/11: kameran glider först (0–0,8), sedan sträcker musen sig efter kannan (0,75–1,45), dropparna landar 1,95–2,25, chock och paus, "Oj!" 3,05
  { id: '12', d: 3.05 + L(18) + 1.2, plats: 'Musen, halvbild', malin: [[18, 3.05]],
    ljud: [['swoosh/swoosh-1', 0.75], ['droppar/droppar-1', 1.95], ['droppar/droppar-1', 2.1], ['droppar/droppar-1', 2.25], M('oj-oj-1', 3.05 + L(18) + 0.2)],
    bild: 'Kameran glider in, sedan sträcker musen sig efter kannan som glider till handen. Musen lutar den för tidigt: några droppar ur pipen landar på fötterna. Stora ögon, paus, sedan Malin (QA 29/11)', ljudtext: 'swoosh mjukt, droppar ×3, oj-oj (förvånad)', s: { vy: 'halv', kanna: 'hand', droppar: 'fotter' } },
  { id: '12b', d: 0.5 + L(19) + 3.2, plats: 'Musen, halvbild', malin: [[19, 0.5]],
    ljud: [['hopp-mjuk/hopp-mjuk-1', 0.15], ['hopp-mjuk/hopp-mjuk-2', 0.55], M('mus-fniss-4', 0.5 + L(19) + 0.1)],
    bild: 'Musen tittar ner på fötterna, skakar en fot lite och gör två små skutt. Sedan byter kannan hand framför magen: vänster hand för den in mot mitten, händerna möts, höger hand tar den ut åt sidan', ljudtext: 'hopp-mjuk ×2, mus-fniss (långt)', s: { droppar: false } },

  // --- Vattna, vattna … upp! ---
  { id: '13', d: 0.2 + L(20) + SVAR + L(21) + 0.6, plats: 'Musen och den röda, halvbild', malin: [[20, 0.2], [21, 0.2 + L(20) + SVAR]], ljud: [M('mus-fortjust-2', 0.2 + L(20) + 0.2)],
    bild: 'Musen har gått till den röda tulpanen och tittar på den. Pausen: glatt pip, nick', ljudtext: 'mus-fortjust (glatt pip)', s: { pos: 'rod' } },
  { id: '14', d: 0.4 + L(22) + 0.5, plats: 'Den röda, närbild', malin: [[22, 0.4]], ljud: [[VATTEN, 0.4], ['glimt/glimt-1', 0.4 + L(22) - 0.3]],
    bild: 'Dropparna faller i en båge ur kannan på blomman. På "upp" reser den sig (bildbyte till den utslagna, en liten vickning)', ljudtext: 'regn-droppar lågt, glimt på "upp"', s: { vy: 'rod-nara', droppar: 'rod' } },
  { id: '14b', d: 0.3 + L(23) + 0.6, plats: 'Den röda, närbild', malin: [[23, 0.3]], ljud: [['tindra/tindra-3', 0.3 + L(23) - 0.5, 0.5]],
    bild: 'Den röda står upp. En liten 1:a i krita glimtar vid blomman på "En!"', ljudtext: 'tindra svagt', s: { rod: 'uppe', droppar: false, siffra: '1' } },
  { id: '15', d: 0.9 + L(24) + 0.5, plats: 'Den gula, närbild', malin: [[24, 0.9]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.1], [VATTEN, 0.9], ['glimt/glimt-2', 0.9 + L(24) - 0.3]],
    bild: 'Musen går lugnt till den gula (svansen vickar), vattnar, och den reser sig på "upp"', ljudtext: 'steg, regn-droppar lågt, glimt på "upp"', s: { vy: 'gul-nara', pos: 'gul', droppar: 'gul', siffra: '' } },
  { id: '15b', d: 0.3 + L(25) + 1.2, plats: 'Den gula, närbild', malin: [[25, 0.3]], ljud: [['tindra/tindra-3', 0.3 + L(25) - 0.5, 0.5], M(DE || PL ? 'mus-fortjust-1' : 'mus-hej-2', 0.3 + L(25) + 0.2)],
    bild: 'En 2:a glimtar vid den gula', ljudtext: 'tindra svagt, glatt pip (mus-hej)', s: { gul: 'uppe', droppar: false, siffra: '2' } },
  { id: '16', d: 0.3 + L(26) + 1.0, plats: 'Rabatten, halvbild', malin: [[26, 0.3]], ljud: [M('mus-nyfiken-1', 0.3 + L(26) + 0.2)],
    bild: 'Musen tittar runt. Den lila hänger fortfarande, i bild när den nämns', ljudtext: 'frågande pip (mus-nyfiken)', s: { vy: 'rabatt', siffra: '' } },
  { id: '17', d: 0.2 + L(27) + 4.0, plats: 'Hela rabatten', malin: [[27, 0.2]], ljud: [['glimt/glimt-2', 0.2 + L(27) + 2.0]],
    bild: 'Hela rabatten. Barnet tittar (4 s). Den lila hänger fortfarande och skimrar svagt efter 2 s', ljudtext: 'tyst, glimt svagt när skimret börjar', s: { vy: 'rabatt-hel' } },
  { id: '18', d: 0.3 + L(28) + 1.0, plats: 'Den lila, närbild', malin: [[28, 0.3]], ljud: [['glimt/glimt-1', 0.1], M('mus-fortjust-3', 0.3 + L(28) + 0.2)],
    bild: 'Den lila skimrar tydligt. Musen tittar dit', ljudtext: 'glimt, mus-fortjust', s: { vy: 'lila-nara' } },
  { id: '19', d: 0.9 + L(29) + 0.5, plats: 'Den lila, närbild', malin: [[29, 0.9]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.1], [VATTEN, 0.9], ['glimt/glimt-1', 0.9 + L(29) - 0.3]],
    bild: 'Musen går dit och vattnar, den lila reser sig på "upp"', ljudtext: 'steg, regn-droppar lågt, glimt på "upp"', s: { pos: 'lila', droppar: 'lila' } },
  { id: '19b', d: 0.3 + L(30) + 0.6, plats: 'Den lila, närbild', malin: [[30, 0.3]], ljud: [['tindra/tindra-3', 0.3 + L(30) - 0.5, 0.5]],
    bild: 'En 3:a glimtar vid den lila', ljudtext: 'tindra svagt', s: { lila: 'uppe', droppar: false, siffra: '3' } },
  { id: '20', d: 0.3 + L(31) + 1.4, plats: 'Hela rabatten', malin: [[31, 0.3]],
    ljud: [['glimt/glimt-1', 0.35], ['glimt/glimt-2', PL ? 1.02 : DE ? 1.01 : 0.85], ['glimt/glimt-1', PL ? 1.65 : DE ? 1.61 : 1.35], ['klapp/klapp-1', 0.3 + L(31) + 0.1], M('mus-fortjust-4', 0.3 + L(31) + 0.4)],
    bild: 'Alla tre tulpanerna vajar sakta i otakt. Siffrorna 1, 2, 3 glimtar en i taget på orden och tonas bort. Musen klappar', ljudtext: 'glimt ×3, klapp mjukt, mus-fortjust', s: { vy: 'rabatt-hel', siffra: '123' } },
  { id: '20b', d: 0.6 + L(32) + 1.6, plats: 'Solen och rabatten, halvbild', malin: [[32, 0.6]], ljud: [['tindra/tindra-3', 0.2, 0.5], M('mus-suck-2', 0.6 + L(32) + 0.2)],
    bild: 'Solen glimtar (musen går till blommorna utanför bild). På "Så växer blommorna" tiltar kameran ner till uppslaget, blommorna glimtar. Fjärilen flyger in till den lila, sedan kryper nyckelpigan upp på den gulas blad (QA 29/11)', ljudtext: 'tindra svagt, mysigt pip (mus-suck)', s: { vy: 'halv-sol', siffra: '' } },

  // --- Fjärilen och nyckelpigan ---
  // QA 29/11: djuren kommer i slutet av 20b (fjärilen, sedan nyckelpigan), frågan först när båda sitter still
  { id: '21', d: 0.7 + L(33) + 3.0, plats: 'Hela uppslaget', malin: [[33, 0.7]],
    bild: 'Hela uppslaget, inget rör sig. Fjärilen på den lila och nyckelpigan på den gula sitter still när Malin frågar. Barnet tittar (3 s)', ljudtext: 'tyst', s: { vy: 'uppslag' } },
  { id: '22', d: 0.4 + L(34) + 1.0, plats: 'Fjärilen, närbild', malin: [[34, 0.4]], ljud: [['glimt/glimt-1', 0.4], M('mus-nyfiken-3', 0.4 + L(34) + 0.2)],
    bild: 'Fjärilen fäller vingarna sakta och glimtar på sitt ord', ljudtext: 'glimt, mus-nyfiken', s: { vy: 'fjaril', pos: 'blommor' } },
  { id: '22b', d: 0.3 + L(35) + 0.6, plats: 'Nyckelpigan, närbild', malin: [[35, 0.3]], ljud: [['glimt/glimt-2', 0.3]],
    bild: 'Nyckelpigan kryper lite på blomman och glimtar på sitt ord', ljudtext: 'glimt', s: { vy: 'nyckelpiga' } },
  // QA 29/11: fjärilen laddar (0,15–0,55), flyger 0,55–1,55, Malin 0,95 s efter landningen
  { id: '23', d: 2.5 + L(36) + 1.4, plats: 'Musen vid blommorna, halvbild', malin: [[36, 2.5]], ljud: [['swoosh/swoosh-1', 0.55], M('ooh-1', 2.5 + L(36) + 0.2)],
    bild: 'Fjärilen flyger upp i en långsam båge och landar mellan musens öron. Musen tittar i kors upp mot den', ljudtext: 'swoosh mjukt, ooh (förvånad)', s: { vy: 'halv', fjaril: 'huvud' } },
  { id: '23b', d: 0.3 + L(37) + 1.0, plats: 'Musen vid blommorna, halvbild', malin: [[37, 0.3]], ljud: [M('mus-fniss-kort-1', 0.3 + L(37) + 0.1)],
    bild: 'Öronen vickar, fjärilen flyger tillbaka till sin blomma', ljudtext: 'mus-fniss-kort', s: { fjaril: 'blomma' } },

  // --- Fågelboet ---
  { id: '24', d: 0.8 + L(38) + 1.8, plats: 'Lövträdet, halvbild', malin: [[38, 0.8]], ljud: [['fagel-pip/fagel-pip-1', 0.4]],
    bild: 'Halvbilden står kvar: musen tittar upp mot trädet på "Titta upp i trädet". Klipp till lövträdet före "Vad finns där?". Boet ligger i grenen (har stått där hela tiden). En fågel piper svagt. Gissning 3: paus 3 s', ljudtext: 'fågel-pip svagt', s: { vy: 'trad' } },
  { id: '24b', d: 0.3 + L(39) + 1.0, plats: 'Boet, nära', malin: [[39, 0.3]], ljud: [['glimt/glimt-1', 0.3], M('mus-fortjust-1', 0.3 + L(39) + 0.2)],
    bild: 'Boet glimtar på sitt ord. Musen får kawaii-ögon', ljudtext: 'glimt, mus-fortjust', s: { vy: 'bo' } },
  { id: '24c', d: 0.3 + L(40) + 0.6, plats: 'Boet, närbild', malin: [[40, 0.3]], ljud: [['glimt/glimt-1', 0.4], ['glimt/glimt-2', PL ? 1.05 : DE ? 1.0 : 0.9], ['glimt/glimt-1', PL ? 1.71 : DE ? 1.61 : 1.4]],
    bild: 'Äggen glimtar ett i taget på "ett, två, tre", en siffra under varje ägg', ljudtext: 'glimt ×3 svagt', s: { vy: 'bo-nara' } },
  { id: '24d', d: 0.5 + L(41) + 0.6, plats: 'Boet, närbild', malin: [[41, 0.5]], ljud: [['fagel-pip/fagel-pip-1', 0.1], M('mus-pratar-1', 0.5 + L(41) + 0.2)],
    bild: 'En fågel piper svagt i trädet', ljudtext: 'fågel-pip svagt, mus-pratar (mysigt)', s: {} },

  // Sanna 28/11 3:24 "eggs hatch and small bird babies pop out", 3:32 "mother bird might feed baby birds worm"
  { id: '24e', d: 13.2 + L(54) + 0.7, plats: 'Boet, nära', malin: [[49, 0.9], [50, EN ? 3.55 : 3.35], [54, 13.2]], ljud: [['glimt/glimt-1', 13.2, 0.4], ['glimt/glimt-2', PL ? 13.97 : DE ? 14.09 : 14.25, 0.4], ['glimt/glimt-1', PL ? 14.66 : DE ? 14.86 : 15.3, 0.4]],
    bild: 'Alla tre äggen vickar på "rör sig". Det vänstra spricker på "Knack, knack" och öppnar sig på "ett litet hål", sedan mitten och höger. Ungarna är rosa, i lite olika nyanser, och kommer upp med den övre skalhalvan som hatt: skalet spricker, ungen kikar ut och dyker ner, ägget darrar, och sedan kommer den upp. Mamman sitter vänd mot äggen och lutar sig närmare. Malin räknar, en siffra under varje unge (Sanna 30/11)', ljudtext: 'knack lågt, knaster, pop, ungarnas pip', s: { vy: 'bo-ungar' } },
  { id: '24f', d: 1.5, plats: 'Musen, närbild', ljud: [M('mus-fortjust-2', 0.5)],
    bild: 'Musen tittar upp mot boet, överraskad och sedan kawaii', ljudtext: 'mus-fortjust', s: { vy: 'nara' } },
  { id: '24f2', d: 6.2, plats: 'Boet, nära', malin: [[51, 0.4], [52, 3.5]], ljud: [['vingflax/vingflax-2', 4.85]],
    bild: 'Mamman lutar sig lugnt och lyfter vingen lite mot ungarna innan hon flyger efter mat. Alla tre ungarna blir glada på "Tre små fågelungar!". Mittens skalhatt tippar av, de gapar och piper efter mat. Malin: De är hungriga. Mamman flyger iväg', ljudtext: 'ungarnas pip, vingflax', s: { vy: 'bo-ungar' } },
  { id: '24f3', d: 1.5, plats: 'Musen, närbild', ljud: [M('mus-nyfiken-2', 0.5)],
    bild: 'Musen tittar nyfiket efter mamman', ljudtext: 'mus-nyfiken', s: { vy: 'nara' } },
  { id: '24g', d: 9.4, plats: 'Boet, nära', malin: [[53, PL ? 1.2 : 1.75], [55, 7.2]], ljud: [['vingflax/vingflax-1', 0.3], ['slurp/slurp-6', 3.75], ['slurp/slurp-5', 5.4], ['slurp/slurp-6', 7.75]],   // QA 29/11: "Nu får den lilla …" när den lilla får masken. PL: "Leci" (hon flyger) medan hon är i luften, språkkollen 14/12
    bild: 'Mamman kommer tillbaka med tre små maskar i näbben och landar på boets kant. Malin: Mamman har mat. Hon matar ungarna, en i taget (hon skuttar fram längs kanten). Ungarna gapar, sväljer och blir glada', ljudtext: 'vingflax, slurp lågt, ungarnas pip', s: { vy: 'bo-ungar' } },

  // --- Hej då (Sanna 2026-12-02, samma i alla böcker: format/kritans-bok.md) ---
  // 25 dagen och uppslaget, musen säger något; 25b Malin frågar, musen svarar (mysig suck) och nickar, Malin reagerar; 26 bryggan;
  // 26b–26d en bild per sak, saken studsar och glimtar på sitt ord; 27 musen vinkar först, Malin efter (Malin efter handlingen)
  // Sanna 5/12 4:11: Malin frågar musen ("… musen! Eller hur?"), musen svarar med två glada skutt och viftar på svansen (boken.js SKUTT)
  { id: '25', d: 0.5 + L(57) + 0.3 + 1.9, plats: 'Uppslaget, helbild', malin: [[57, 0.5]],
    ljud: [M('mus-fortjust-2', 0.5 + L(57) + 0.3), M('hopp-mjuk-1', 0.5 + L(57) + 0.3), M('hopp-mjuk-2', 0.5 + L(57) + 0.75)],
    bild: 'Tillbaka från boet: hela uppslaget med musen vid blommorna. Musen tittar från trädet till oss; på Malins fråga skuttar den glatt två gånger och viftar på svansen', ljudtext: 'mus-fortjust, hopp-mjuk ×2', s: { vy: 'uppslag' } },
  { id: '25b', d: 0.2 + L(58) + SVAR + L(59) + 0.8, plats: 'Musen, närbild', malin: [[58, 0.2], [59, 0.2 + L(58) + SVAR]], ljud: [M('mus-suck-1', 0.2 + L(58) + 0.2)],
    bild: 'Musen tittar på oss. Pausen: mysig suck, nick', ljudtext: 'mus-suck (mysig)', s: { vy: 'nara' } },
  { id: '26', d: 0.4 + L(60) + 0.5, plats: 'Musen, halvbild', malin: [[60, 0.4]],
    bild: 'Musen och den lila tulpanen, musen glad', ljudtext: 'fågelkvitter', s: { vy: 'halv' } },
  { id: '26b', d: 0.3 + L(61) + 0.6, plats: 'Rabatten, halvbild', malin: [[61, 0.3]], ljud: [['glimt/glimt-1', 0.3 + 0.5]],
    bild: 'Tulpanerna vajar, studsar och glimtar på "blommorna"', ljudtext: 'glimt', s: { vy: 'rabatt-hej' } },
  { id: '26c', d: 0.3 + L(62) + 0.6, plats: 'Fjärilen och nyckelpigan, nära', malin: [[62, 0.3]], ljud: [['glimt/glimt-1', 0.3 + 0.5], ['glimt/glimt-2', 0.3 + (PL ? 1.65 : DE ? 1.6 : 1.9)]],
    bild: 'Fjärilen och nyckelpigan studsar och glimtar, var och en på sitt ord', ljudtext: 'glimt ×2', s: { vy: 'insekter' } },
  { id: '26d', d: 0.3 + L(63) + 0.8, plats: 'Lövträdet, halvbild', malin: [[63, 0.3]], ljud: [['glimt/glimt-2', 0.3 + 0.65], ['fagel-pip/fagel-pip-1', 0.3 + L(63) + 0.1]],
    bild: 'Boet studsar och glimtar på "fågelboet"', ljudtext: 'glimt, fågel-pip svagt', s: { vy: 'trad' } },
  { id: '27', d: 0.6 + L(64) + 1.0, plats: 'Musen, halvbild', malin: [[64, 0.6]], ljud: [M('mus-hejda-3', 0.6 + L(64) + 0.1)],
    bild: 'Musen vinkar (armen bakom kroppen), sedan stängs boken', ljudtext: 'mus-hejda', s: { vy: 'hejda', pos: 'start' } },
  { id: '28', d: 3.05, plats: 'Skrivbordet, kameran glider ut', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]],   // SLUTET i uppslag.js (Sanna 28/11 "more snappy"): d = langd, ljuden vid prassel och landa
    bild: 'Kameran glider ut ur boken (0,9 s). Korten fälls ner, musen först, pärmen slår igen med en liten studs, kameran åker upp mot tulpanknoppen på pärmen och kritirisen sluter sig runt den till svart', ljudtext: 'prassel-tyg, landa-mjuk', s: { vy: 'bord', parm: 0, kort: 0, mus: 'nere' } },
];
// varje rad ärver läget från raden före
RADER.reduce((f, r) => (r.s = { ...f, ...r.s }), START);
// Lugnt tempo (manus, Sanna 2026-11-27): varje rad får GLES s luft i slutet, där musen reagerar (reaktionsslaget).
// Öppningen och stängningen får ingen extra luft (062: "we need a faster intro").
export const GLES = 1.0;
for (const r of RADER) if (!['00', '01', '02', '28'].includes(r.id)) r.d += GLES;

// DE: repliker som är strukna eller mycket kortare än Malins, så att kameran och djuren hinner klart: 03 kameran glider fram till kritans plats,
// 06b nicken räcker, 07 solen ler och tittar ner (utan ord), 13 musen går till den röda, 20b fjärilen och nyckelpigan kommer (klara 6,2 s in, utan ord),
// 22b nyckelpigan kryper. 14, 15 och 19: vattnet rinner ca 2 s före "hoch", så hela repliken börjar senare.
// PL: samma rader, plus det som Julias repliker är kortare än Mamas. "hop" kommer tidigare i repliken än "hoch", så SEN är större och glimten 0,2 s tidigare.
if (DE || PL) {
  const D = PL ? { '03': 1.05, '06b': -0.3, '07': 0.7, '13': 0.9, '20b': 2.5, '22b': 1.1 } : { '03': 0.8, '06b': -0.8, '07': 0.7, '13': 0.5, '20b': 2.5, '22b': 0.4 },
    SEN = PL ? { '14': 0.75, '15': 1.15, '19': 1.15 } : { '14': 0.5, '15': 0.8, '19': 0.8 }, GL = PL ? -0.2 : 0;
  for (const r of RADER) {
    r.d += (D[r.id] || 0) + (SEN[r.id] || 0);
    if (SEN[r.id]) { r.malin = r.malin.map(([n, o]) => [n, o + SEN[r.id]]); r.ljud = r.ljud.map(l => /glimt/.test(l[0]) ? [l[0], l[1] + SEN[r.id] + GL] : l); }
  }
}
