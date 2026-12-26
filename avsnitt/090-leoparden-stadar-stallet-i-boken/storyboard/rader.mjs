// 090 Leoparden städar stallet i boken: storyboardens rader, en stillbild per rad i manus.md (01–36, 14 i två bilder), ett uppslag
// (076:s hage med stallet), inga sidvändningar (grind 5). Byggd ur 080:s rader.mjs: GLES, gisspauserna, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1]].
// Ljuden är de godkända i grind 4 (ljud/provlyssna-ljud.py). s = bokens läge (scen.js), ärvs från raden före.
export const TITEL = 'Leoparden städar stallet i boken';
export const ROSTMAPP = 'leoparden-stadar-stallet-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-3', 0.11];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };   // slutet (rad 36), som 080
export const KORTEN = ['star', 'hej', 'glad', 'oj', 'undrar', 'vand', 'ga', 'ledsen', 'gaffel', 'lyft', 'stolt'];
// EN: engelska (?en i sidan, EN=1 i node): Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs ur en/rost.txt), 2026-12-23
// DE/PL: tyska (?de, DE=1) och polska (?pl, PL=1): Mamas och Julias längder i rostdata-de/-pl.mjs. EN är sann även där (samma pauser), ENG bara för engelskan, 2026-12-24
const pa = l => globalThis.process?.env[l.toUpperCase()] === '1' || new URLSearchParams(globalThis.location?.search).has(l);
export const DE = pa('de'), PL = pa('pl'), EN = DE || PL || pa('en'), ENG = EN && !DE && !PL;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17, godkänd av Sanna). 13 och 14 används igen
const ROST_SV = [
  ['01-en-bok', 1.10, 'En bok!'],
  ['02-ett-stall', 1.81, 'Titta, ett stall!'],
  ['03-vem-later-sa', 1.78, 'Hör du? Vem låter så?'],
  ['04-hej-hasten', 2.07, 'Hästen! Hej, hästen!'],
  ['05-hej-asnan', 2.26, 'Och åsnan! Hej, åsnan!'],
  ['06-brum-hej-leoparden', 2.64, 'Brum, brum! Hej, leoparden!'],
  ['07-gamla-hoet', 2.37, 'Oj! Titta på det gamla höet.'],
  ['08-vill-inte-ata', 2.23, 'Hästen och åsnan vill inte äta det.'],
  ['09-stada-stallet', 2.09, 'Ska du städa stallet, leoparden?'],
  ['10-hur-lyfta', 3.29, 'Hm … hur ska leoparden lyfta allt höet?'],
  ['11-langa-pinnar', 3.94, 'Titta, kritan ritar något med långa pinnar. Vad blir det?'],
  ['12-en-hogaffel', 2.71, 'En högaffel! Varsågod, leoparden.'],
  ['13-tack-kritan', 1.13, 'Tack, kritan!'],
  ['14-lyft-lyft', 2.41, 'Lyft, lyft … i släpet!'],
  ['16x-asnan-ater', 2.59, 'Oj! Åsnan äter det gamla höet!'],
  ['17-nej-nej-asnan', 2.72, 'Nej, nej, åsnan! Det är gammalt hö.'],
  ['20-slapet-fullt', 1.55, 'Nu är släpet fullt!'],
  ['20b-hasten-bajsade', 2.26, 'Oj! Hästen bajsade!'],   // ny tagning 2026-12-17 (Sanna: "maybe horse can do a poo? which needs to be cleaned too")
  ['20c-ocksa-i-slapet', 2.14, 'Det ska också i släpet.'],
  ['22-stallet-rent', 1.60, 'Nu är stallet rent!'],
  ['23-hungriga', 2.13, 'Men hästen och åsnan är hungriga.'],
  ['24-stort-fyrkantigt', 3.52, 'Kritan ritar något stort och fyrkantigt. Vad blir det?'],
  ['25-en-hobal', 3.20, 'En höbal! Nytt hö till hästen och åsnan.'],
  ['27-lite-ho', 3.06, 'Lite hö till hästen … och lite hö till åsnan!'],
  ['28-mums-mums', 2.82, 'Mums, mums! Nytt hö är gott.'],
  ['30-rolig-dag', 2.23, 'Åh, vilken rolig dag i stallet!'],
  ['31-kora-igen', 2.93, 'Vad sa du, leoparden? Ska du köra traktorn igen?'],
  ['32-bra-ide', 1.44, 'Ja, bra idé!'],
  ['33-da-sager-vi-hej-da', 1.25, 'Då säger vi hej då.'],
  ['34-hej-da-hasten-asnan', 2.30, 'Hej då, hästen! Hej då, åsnan!'],
  ['35-hej-da-leoparden', 2.34, 'Och hej då, leoparden! Vi ses!'],
];
export const ROST = DE ? (await import('./rostdata-de.mjs')).ROST : PL ? (await import('./rostdata-pl.mjs')).ROST : ENG ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// orden (whisper -ml 1 på Malins filer 2026-12-17): "Lyft, lyft … i släpet!" (lyft 0,09 och 0,63, "i släpet" 0,87),
// "En, två, tre" (1,10 1,36 2,01), "Brum, brum … tipp!" (tipp 1,54), "… till hästen … till åsnan" (hästen 0,99, åsnan 2,32)
// EN: "Scoop, scoop… into the trailer!" (0,05 0,55, "into" 1,08), "… for the horse… for the donkey" (horse 1,17, donkey 3,09)
// DE: "Hau ruck… und rein in den Anhänger!" (Hau 0,08, ruck 0,30, "und rein" 1,02), "… Pferd… … Esel" (0,77 2,32). PL: "Podnosimy… i hop, na przyczepę!" (0,04, "-simy" 0,55, "i hop" 1,13), "… konika… … osiołka" (0,82 2,10); silencedetect −35 dB + whisper 2026-12-24
export const ORD14 = DE ? { lyft: [0.08, 0.6], slap: 1.02 } : PL ? { lyft: [0.04, 0.55], slap: 1.13 } : ENG ? { lyft: [0.05, 0.55], slap: 1.08 } : { lyft: [0.09, 0.63], slap: 0.87 }, TAL = [1.1, 1.36, 2.01], TIPP = 1.54, HO27 = DE ? [0.77, 2.32] : PL ? [0.82, 2.10] : ENG ? [1.17, 3.05] : [0.99, 2.32];
// platser i uppslaget (scen.js): leoparden vid höet (LX), vid tråget (TRX), i traktorn ('tr')
const LX = 0.0, LZ = 0.13, TRX = -0.45;   // rad 24–31: leoparden står till höger om höbalen (0,38), så att kritan ritar den fritt (Sanna 2026-12-17)
// när hon lastar står hon bakom högen (gaffelprovet), och bakom bajset på rad 20d (stallet.js: BAJSX −0,232, BAJSZ −0,13)
const LYFTP = [-0.04, 0.0], BAJSP = [-0.547, -0.16];   // bajset 0,5 åt vänster med hästen (feedback 1:40)   // framför höet och till vänster om släpet (Sanna 2026-12-17, feedback 1:06: hon gick genom släpet)
const leo = (n, x = LX, z = LZ) => [n, x, z];
const S = 'spinn-gullig/spinn-gullig-', LEO = (n, s, v = 0.7) => ['leo/leo-' + n, s, v];
const LYFT = (s0) => [['prassel-ho/prassel-ho-1', s0 + ORD14.lyft[0], 0.5], ['prassel-gras/prassel-gras-1', s0 + ORD14.lyft[1], 0.4], ['duns/duns-2', s0 + ORD14.slap + 0.5, 0.45]];
const TRAKTOR = (s, l = 4, v = 0.4) => ['tuff-tuff/tuff-tuff-1', s, v, { langd: l, fade: 1.0 }];
export const RADER = [
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [['glimt/glimt-1', 0.1, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda röda boken med höbalen i siluett på pärmen', s: { vy: 'bord', parm: 0, kort: 0, hast: 0, asna: 0, hog: 1, trag: 'tom', traktor: 0, leo: null, lass: 0 } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)], ljud: [['prassel-tyg/prassel-tyg-1', 0, 0.5], ['pop/pop-1', 1.2, 0.4]], ljudtext: 'prassel-tyg, pop',
    bild: 'Pärmen slås upp, korten fälls upp: stallet, hagen, staketet', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 1.0 + 0.4 + L('03') + GISS, plats: 'Stallet, de tomma dörrarna', malin: [M('03', 1.4)], ljud: [['gnagg/gnagg-1', 0.2, 0.55]], ljudtext: 'gnagg (inifrån)',
    bild: 'De övre halvdörrarna är tomma. Inifrån hörs ett gnägg **först**. **Gisspaus 3 s**', s: { vy: 'stall' } },
  { id: '04', d: 1.6 + L('04') + GLES, plats: 'Hästen i dörren, närbild', malin: [M('04', 1.6)], ljud: [['gnagg/gnagg-3', 0.3, 0.6]], ljudtext: 'gnagg',
    bild: 'Hästen tittar ut genom den vänstra halvdörren och gnäggar **först**', s: { vy: 'hast', hast: 1 } },
  { id: '05', d: 1.5 + L('05') + GLES, plats: 'Åsnan i dörren, närbild', malin: [M('05', 1.5)], ljud: [['i-a/i-a-glad-4', 0.2, 0.6]], ljudtext: 'i-a-glad-4',
    bild: 'Åsnan tittar ut genom den högra halvdörren, *i-a* **först**', s: { vy: 'asna', asna: 1 } },
  { id: '06', d: 3.0 + L('06') + 1.4, plats: 'Traktorn kör in, halvbild', malin: [M('06', 3.0)], ljud: [TRAKTOR(0, 3.4), [S + '2', 3.0 + L('06') + 0.1, 0.8]], ljudtext: 'tuff-tuff, spinn-gullig-2',
    bild: 'Traktorn med släpet kör in från vänster, förbi stallet, och stannar med en liten gupp. Leoparden vinkar ur hytten', s: { vy: 'traktor', traktor: 1, leo: 'tr' } },
  { id: '07', d: 0.6 + L('07') + GLES, plats: 'Det gamla höet, närbild', malin: [M('07', 0.6)], ljudtext: '–',
    bild: 'Kameran glider in mot högen framför stallet: grått, platt, några strån', s: { vy: 'ho' } },
  { id: '08', d: 2.0 + L('08') + GLES, plats: 'Djuren och högen', malin: [M('08', 2.0)], ljud: [['nos/nos-hast-1', 0.1, 0.5], ['fnys-sot/fnys-sot-2', 0.9, 0.5], ['i-a/i-a-sur-1', 1.3, 0.5]], ljudtext: 'nos-hast, fnys-sot, i-a-sur-1',
    bild: 'Hästen nosar och vänder bort huvudet, åsnan rynkar nosen **först**', s: { vy: 'ho2' } },
  { id: '09', d: 1.6 + L('09') + 1.8, plats: 'Leoparden kliver ner, halvbild', malin: [M('09', 1.6)], ljud: [['hopp-mjuk/hopp-mjuk-1', 0.5, 0.4], LEO('glad', 1.6 + L('09') + 0.2)], ljudtext: 'hopp-mjuk, leo-glad',
    bild: 'Leoparden kliver ner ur traktorn. *Pausen:* nick och spinn', s: { vy: 'halv', leo: leo('star') } },
  { id: '10', d: 1.0 + L('10') + 1.6, plats: 'Leoparden, närbild', malin: [M('10', 1.0)], ljud: [LEO('undrar', 0.3)], ljudtext: 'leo-undrar',
    bild: 'Leoparden tittar på högen, på tassarna, lutar huvudet', s: { vy: 'nara', leo: leo('undrar') } },
  { id: '11', d: 0.5 + L('11') + GISS, plats: 'Bredvid leoparden', malin: [M('11', 0.5)], ljud: [['krita-ritar/krita-ritar-2', 0, 0.45], ['krita-ritar/krita-ritar-3', 2.4, 0.45]], ljudtext: 'krita-ritar × 2',
    bild: 'Kritan ritar skaftet, sedan pinnarna. **Gisspaus 3 s**', s: { vy: 'ritar', leo: leo('star', 0.12), gaffel: 'kontur', kritan: 'gaffel' } },
  { id: '12', d: 1.0 + L('12') + GLES, plats: 'Leoparden med högaffeln', malin: [M('12', 1.0)], ljud: [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.8, 0.35]], ljudtext: 'glitter, pop',
    bild: 'Högaffeln fylls i och landar i leopardens tass', s: { vy: 'ritar', leo: leo('gaffel', 0.12), gaffel: 0, kritan: '' } },
  { id: '13', d: 0.3 + L('13') + 1.6, plats: 'Leoparden, närbild', malin: [M('13', 0.3)], ljud: [[S + '2b', 0.3 + L('13') + 0.2, 0.8]], ljudtext: 'spinn-gullig-2b',
    bild: 'Leoparden nickar', s: { vy: 'nara', leo: leo('glad', 0.12) } },
  { id: '14', d: 0.6 + L('14') + 1.6, plats: 'Högen och släpet', malin: [M('14', 0.6)], ljud: LYFT(0.6), ljudtext: 'prassel-ho, prassel-gras, duns',
    bild: 'Första lasset: in med gaffeln i högen, lyft på *"lyft"*, i släpet på *"i släpet"*', s: { vy: 'lyft', leo: leo('lyft', ...LYFTP), lass: 1, hog: 0.75 } },
  { id: '14b', d: 0.6 + L('14') + 1.6, plats: 'Högen och släpet', malin: [M('14', 0.6)], ljud: LYFT(0.6), ljudtext: 'prassel-ho, prassel-gras, duns',
    bild: 'Andra lasset', s: { lass: 2, hog: 0.5 } },
  { id: '15', d: 3.2, plats: 'Högen, släpet och åsnan', ljud: [['prassel-ho/prassel-ho-1', 0.2, 0.5], ['nom/nom-2', 1.4, 0.55]], ljudtext: 'prassel-ho, nom',
    bild: '**Utan ord:** tredje lasset lyfts. Leoparden vänder sig mot släpet, och bakom henne sträcker åsnan ut huvudet och tuggar på höet på gaffeln', s: { vy: 'lyft', leo: leo('lyft', ...LYFTP), asna: 'strack' } },
  { id: '16', d: 1.5, plats: 'Leopardens ansikte', ljud: [LEO('oj', 0.35)], ljudtext: 'leo-oj', bild: 'Leoparden vänder sig om, stora ögon', s: { vy: 'nara', leo: leo('oj', ...LYFTP) } },
  { id: '16x', d: 0.3 + L('16x') + 0.9, plats: 'Åsnan, närbild', malin: [M('16x', 0.3)], ljud: [['nom/nom-2', 0.1, 0.5]], ljudtext: 'nom',
    bild: 'Åsnan tuggar vidare, ett strå hänger ur munnen', s: { vy: 'asna2', leo: leo('lyft', ...LYFTP) } },
  { id: '17', d: 0.4 + L('17') + 1.4, plats: 'Leoparden och åsnan', malin: [M('17', 0.4)], ljud: [['i-a/i-a-sur-4', 0.4 + L('17') + 0.2, 0.5]], ljudtext: 'i-a-sur-4',
    bild: 'Leoparden skakar på huvudet. Åsnan drar in huvudet, *i-a* lite snopet', s: { vy: 'lyft', leo: leo('undrar', ...LYFTP), asna: 1 } },
  { id: '18', d: 0.6 + L('14') + 1.6, plats: 'Högen och släpet', malin: [M('14', 0.6)], ljud: LYFT(0.6), ljudtext: 'prassel-ho, prassel-gras, duns',
    bild: 'Tredje lasset i släpet', s: { vy: 'lyft', leo: leo('lyft', ...LYFTP), lass: 3, hog: 0 } },
  // rad 19 ("Vi räknar! En, två, tre. Tre lass!") borttagen: lassen syntes inte tydligt (Sanna 2026-12-17, feedback 1:37)
  { id: '20', d: 0.4 + L('20') + 1.6, plats: 'Släpet och leoparden', malin: [M('20', 0.4)], ljud: [['tindra/tindra-3', 0.1, 0.5], LEO('glad', 0.4 + L('20') + 0.1, 0.6)], ljudtext: 'tindra, leo-glad',
    bild: 'Hela släpet, höet över kanten', s: { vy: 'slap2', leo: leo('glad', 0.0), siffror: 0 } },
  // 20b (Sanna 2026-12-17: hästen ska gå ut ur dörren i bild; feedback 1:45 "improve animation of horse taking a poo, more time"): hästen skrittar ut
  // 0,1–2,4 s och stannar, lyfter svansen 2,5 s, bajset faller och landar 3,0 s (plopp), hästen tittar bakåt och gnäggar, Malin efter
  { id: '20b', d: 4.0 + L('20b') + GLES, plats: 'Hästen går ut, halvbild', malin: [M('20b', 4.0)], ljud: [['plopp/plopp-1', 3.0, 0.6], ['gnagg/gnagg-3', 3.45, 0.45]], ljudtext: 'plopp, gnägg',
    bild: 'Hästen kliver ut ur sin dörr och skrittar fram. Den stannar, lyfter svansen, och *plopp!* **först**: bajset faller ner bakom den. Hästen tittar förvånad bakåt', s: { vy: 'bajs', leo: null, hast: 'ute', bajs: 1 } },
  { id: '20c', d: 0.9 + 0.6 + L('20c') + GLES, plats: 'Leoparden, närbild', malin: [M('20c', 1.5)], ljud: [LEO('oj', 0.15), LEO('fniss', 0.8)], ljudtext: 'leo-oj, leo-fniss',
    bild: 'Leoparden får stora ögon och fnissar sedan', s: { vy: 'nara', leo: leo('oj', 0.0) } },
  { id: '20d', d: 0.6 + L('14') + 1.6, plats: 'Bajset och släpet', malin: [M('14', 0.6)], ljud: LYFT(0.6), ljudtext: 'prassel-ho, prassel-gras, duns',
    bild: 'Leoparden lyfter bajset med gaffeln och lägger det överst i det fulla släpet', s: { vy: 'lyft2', leo: leo('lyft', ...BAJSP), bajs: 0 } },
  // 21 (Sanna 2026-12-17, feedback 2:01 "remove the tipp animtions and remove line"): bara traktorn som kör ut till höger, ingen replik och ingen tipp
  { id: '21', d: 3.8, plats: 'Helbild', ljud: [TRAKTOR(0, 3.6)], ljudtext: 'tuff-tuff',
    bild: 'Leoparden kör ut till höger med det fulla släpet', s: { vy: 'hel', traktor: 0, leo: null, lass: 0 } },
  { id: '22', d: 3.2 + L('22') + 1.4, plats: 'Det rena golvet', malin: [M('22', 3.2)], ljud: [TRAKTOR(0, 3.0), LEO('stolt', 3.2 + L('22') + 0.1)], ljudtext: 'tuff-tuff, leo-stolt',
    bild: 'Leoparden kör tillbaka med tomt släp och kliver ner. Kameran glider in mot det rena golvet', s: { vy: 'hel', traktor: 1, leo: leo('stolt', 0.05) } },
  { id: '23', d: 1.8 + L('23') + GLES, plats: 'Djuren och de tomma trågen', malin: [M('23', 1.8)], ljud: [['kurr/kurr-1-ljus', 0.2, 0.6], ['kurr/kurr-1-ljus', 1.0, 0.5]], ljudtext: 'kurr-1-ljus × 2',
    bild: 'Magarna kurrar **först**, en i taget. Hästen (ute) och åsnan (i dörren) tittar på det tomma tråget', s: { vy: 'dorrar', leo: null } },
  { id: '24', d: 0.5 + L('24') + GISS, plats: 'Framför stallet', malin: [M('24', 0.5)], ljud: [['krita-ritar/krita-ritar-4', 0, 0.45], ['krita-ritar/krita-ritar-2', 1.8, 0.45]], ljudtext: 'krita-ritar × 2',
    bild: 'Kritan ritar en stor fyrkant med snöre runt. **Gisspaus 3 s**', s: { vy: 'hobal', leo: leo('star', 0.38), hobal: 'kontur', kritan: 'hobal' } },
  { id: '25', d: 1.0 + L('25') + GLES, plats: 'Höbalen', malin: [M('25', 1.0)], ljud: [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.7, 0.35]], ljudtext: 'glitter, pop',
    bild: 'Höbalen fylls i, guldgul', s: { hobal: 'ja', kritan: '' } },
  { id: '26', d: 0.3 + L('13') + 1.6, plats: 'Leoparden, närbild', malin: [M('13', 0.3)], ljud: [[S + '2b', 0.3 + L('13') + 0.2, 0.8]], ljudtext: 'spinn-gullig-2b',
    bild: 'Leoparden nickar', s: { vy: 'nara', leo: leo('glad', 0.38) } },
  // 27 (Sanna 2026-12-17, feedback 1:45 "remove the food tray" och 2:32 "leo can put hay on ground"): inget tråg. Leoparden kommer med gaffeln full av nytt hö
  // och lägger en hög på marken framför hästen på "hästen" och en framför åsnan på "åsnan" (boken.js HOGAR)
  { id: '27', d: 1.4 + L('27') + 1.2, plats: 'Framför stallet', malin: [M('27', 1.4)], ljud: HO27.map(o => ['prassel-gras/prassel-gras-2', 1.4 + o, 0.45]), ljudtext: 'prassel-gras × 2',
    bild: 'Leoparden kommer med gaffeln full av nytt hö och lägger en hög på marken framför hästen på *"hästen"*, sedan en framför åsnan', s: { vy: 'dorrar', leo: leo('gaffel', -0.135), trag: 'full' } },
  { id: '28', d: 2.0 + L('28') + GLES, plats: 'Djuren äter, närbild', malin: [M('28', 2.0)], ljud: [['hast-ater/hast-ater-1', 0.1, 0.5], ['mums/mums-6', 0.9, 0.5]], ljudtext: 'hast-ater, mums-6',
    bild: 'Åsnan kliver också ut. Hästen och åsnan äter var sin hög på marken **först**', s: { vy: 'ater', leo: null, ater: 1, asna: 'ute' } },
  { id: '29', d: 2.4, plats: 'Stallet', ljud: [['gnagg/gnagg-4', 0.2, 0.6], ['i-a/i-a-glad-1', 0.8, 0.55], LEO('fniss', 1.3)], ljudtext: 'gnagg, i-a-glad-1, leo-fniss',
    bild: '**Utan ord:** hästen gnäggar glatt, åsnan *i-a*, leoparden skuttar till', s: { vy: 'dorrar', leo: leo('glad', 0.38), ater: 0 } },
  { id: '30', d: 0.6 + L('30') + GLES, plats: 'Helbild', malin: [M('30', 0.6)], ljudtext: '–', bild: 'Allt i solen, djuren äter', s: { vy: 'hel', ater: 1 } },
  { id: '31', d: 1.6 + L('31') + 1.9, plats: 'Leoparden, halvbild', malin: [M('31', 1.6)], ljud: [[S + '7', 0.0, 0.8], LEO('stolt', 1.6 + L('31') + 0.2)], ljudtext: 'spinn-gullig-7, leo-stolt',
    bild: 'Leoparden pratar **först**. *Pausen:* nick och spinn', s: { vy: 'halv', leo: leo('star', 0.38) } },
  { id: '32', d: 0.3 + L('32') + 1.7, plats: 'Leoparden och traktorn', malin: [M('32', 0.3)], ljud: [TRAKTOR(0.3 + L('32'), 1.4, 0.3)], ljudtext: 'tuff-tuff lågt',
    bild: 'Leoparden klättrar upp i traktorn', s: { vy: 'traktor', leo: 'tr' } },
  { id: '33', d: 0.5 + L('33') + 0.8, plats: 'Kameran glider ut', malin: [M('33', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut' } },
  { id: '34', d: 0.3 + L('34') + 1.4, plats: 'Djuren i dörrarna', malin: [M('34', 0.3)], ljud: [['gnagg/gnagg-4', 0.3 + 1.0, 0.5], ['i-a/i-a-hejda-1', 0.3 + L('34') + 0.1, 0.55]], ljudtext: 'gnagg, i-a-hejda-1',
    bild: 'Hästen och åsnan tittar upp ur trågen och nickar', s: { vy: 'dorrar', ater: 0 } },
  { id: '35', d: 0.6 + L('35') + 2.4, plats: 'Leoparden i traktorn', malin: [M('35', 0.6)], ljud: [[S + '8c', 0.6 + L('35') + 0.2, 0.8]], ljudtext: 'spinn-gullig-8c (hej då)',
    bild: 'Leoparden vinkar ur hytten', s: { vy: 'traktor' } },
  { id: '36', d: 7.75, plats: 'Boken stängs', ljud: [['prassel-tyg/prassel-tyg-1', 0.8, 0.5], ['landa-mjuk/landa-mjuk-1', 1.3, 0.35], ...[1, 2, 3].map(i => [`hopp-mjuk/hopp-mjuk-${i}`, 1.8 + 0.45 * i, 0.35]), [S + '7', 3.7, 0.8]],
    ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', bild: 'Som 080: korten ner, pärmen stängs, leoparden skuttar in framför boken och vinkar, kritirisen', s: { vy: 'bord', parm: 0, kort: 0, leo: null } },
];
// EN: 0,6 s extra luft bara där Shannys replik är kortare än Malins (som 077), 2026-12-23
// ENG: åsnans svenska i-a och leopardens "hej då" byts mot de engelska tagningarna (som 076). DE och PL: i-a är samma läte där (som 076), "hej då" (8c) blir spinn-gullig-7 (som 080)
if (EN) for (const r of RADER) { r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1]) ? 0.6 : 0;
  r.ljud = r.ljud?.map(([f, ...v]) => [!ENG ? f === S + '8c' ? S + '7' : f : /^i-a\/i-a-(sur-1|hejda-1)$/.test(f) ? f.replace('i-a/', 'i-a-en/') : f === S + '8c' ? 'spinn-gullig-en/spinn-gullig-8c' : f, ...v]); }
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
