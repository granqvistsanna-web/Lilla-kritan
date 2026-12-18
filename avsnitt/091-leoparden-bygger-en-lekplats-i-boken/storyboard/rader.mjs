// 091 Leoparden bygger en lekplats i boken: storyboardens rader, en stillbild per rad i manus.md (01–43, 13 i två bilder), ett uppslag
// (075:s gård utan ladugård), inga sidvändningar (grind 5). Byggd ur 080:s och 090:s rader.mjs: GLES, gisspauserna, hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// Ljuden är de godkända i grind 4 (ljud/provlyssna-ljud.py). s = bokens läge (scen.js), ärvs från raden före.
export const TITEL = 'Leoparden bygger en lekplats i boken';
export const ROSTMAPP = 'leoparden-bygger-en-lekplats-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-3', 0.11];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };   // slutet (rad 43), som 080
export const KORTEN = ['star', 'hej', 'glad', 'oj', 'undrar', 'vand', 'ga'];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17). 08 och 13 används igen
export const ROST = [
  ['01-en-bok', 1.09, 'En bok!'],
  ['02-stor-grasmatta', 2.63, 'Titta, en stor gräsmatta!'],
  ['03-hej-leoparden', 1.34, 'Hej, leoparden!'],
  ['04-bygga-nagot', 2.39, 'Vad sa du? Ska du bygga något här?'],
  ['05-ritar-pa-graset', 3.02, 'Kritan ritar något på gräset. Vad blir det?'],
  ['06-en-lekplats', 3.47, 'En lekplats! En sandlåda och en rutschkana.'],
  ['07-hur-bygga', 2.79, 'Men hur ska leoparden bygga allt det här?'],
  ['08-hor-du', 0.92, 'Hör du?'],
  ['09-stor-skopa', 1.67, 'Vem har en stor skopa?'],
  ['10-en-gravskopa', 1.35, 'En grävskopa!'],
  ['11-hej-gravskopan', 2.46, 'Hej, grävskopan! Kan du gräva här?'],
  ['13-grav-grav', 2.21, 'Gräv, gräv … töm!'],
  ['15-bra-gravskopan', 3.06, 'Grävskopan gräver. Bra, grävskopan!'],
  ['16-vem-piper', 1.90, 'Hör du? Vem piper så?'],
  ['17-stort-flak', 2.12, 'Vem har ett stort flak med sand?'],
  ['18-en-tippbil', 1.16, 'En tippbil!'],
  ['19-backa-backa', 1.71, 'Backa, backa …'],
  ['20-tipp', 0.59, '… tipp!'],
  ['21-en-sandlada', 1.90, 'Titta! En sandlåda!'],
  ['22-bra-tippbilen', 2.69, 'Tippbilen tippar. Bra, tippbilen!'],
  ['23-sa-tung', 1.93, 'Rutschkanan är så tung.'],
  ['25-lang-arm', 2.18, 'Vem har en lång arm och en krok?'],
  ['26-en-kran', 1.01, 'En kran!'],
  ['27-hej-kranen', 2.53, 'Hej, kranen! Kan du lyfta rutschkanan?'],
  ['28-upp-upp', 1.25, 'Upp, upp …'],
  ['30-och-ner', 0.94, '… och ner!'],
  ['31-bra-kranen', 2.49, 'Kranen lyfter. Bra, kranen!'],
  ['32-lekplatsen-klar', 1.52, 'Lekplatsen är klar!'],
  ['33-ska-leoparden-aka', 1.37, 'Ska leoparden åka?'],
  ['34-wiii-i-sanden', 1.92, 'Wiii … i sanden!'],
  ['36-en-tva-tre', 4.20, 'En, två, tre! Grävskopan, tippbilen och kranen!'],
  ['37-rolig-dag', 1.80, 'Åh, vilken rolig dag!'],
  ['38-en-gang-till', 2.74, 'Vad sa du, leoparden? Ska du åka en gång till?'],
  ['39-vad-kul', 1.42, 'Ja, vad kul!'],
  ['40-da-sager-vi-hej-da', 1.22, 'Då säger vi hej då.'],
  ['41-hej-da-fordonen', 3.88, 'Hej då, grävskopan! Hej då, tippbilen! Hej då, kranen!'],
  ['42-hej-da-leoparden', 2.37, 'Och hej då, leoparden! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0, GISS4 = 4.0;
// orden (whisper -ml 1 på Malins filer 2026-12-17): "Gräv, gräv … töm!" (0,11 0,78 1,57), "En, två, tre!" (0,06 0,32 0,77),
// "Wiii … i sanden!" (sanden 0,68), "Hej då, grävskopan! … tippbilen! … kranen!" (0,41 1,69 3,07)
export const GRAV = [0.11, 0.78, 1.57], TAL = [0.06, 0.32, 0.77], SANDEN = 0.68, HEJDA = [0.41, 1.69, 3.07];
const LX = 0.34, LZ = 0.22;
const leo = (n, x = LX, z = LZ, y = 0, flip = 1) => [n, x, z, y, flip];
const S = 'spinn-gullig/spinn-gullig-', LEO = (n, s, v = 0.7) => ['leo/leo-' + n, s, v];
// motorerna (grind 4): grävskopan bussens tyngre tomgång, tippbilen brandbilens motor, kranen brum-2
const MOTOR = { grav: 'buss/buss-brum-2', tipp: 'brandbil-motor/brandbil-motor-1', kran: 'brum/brum-2' };
const motor = (f, s, l = 3, v = 0.35) => [MOTOR[f], s, v, { langd: l, fade: 0.8 }];
const TUT = { grav: 'tuta-tut/tuta-tut-1', tipp: 'tuta-tut/tuta-tut-2', kran: 'tuta-tut/tuta-tut-3' };
// fordonens lägen: arbetsplatsen (uppslaget.js: sandlådan −0,3, rutschkanan 0,04, väntar på gräset 0,62) och kikar in från kanten (P1)
const MWH = 2.26 * 1.3 / 2;
const G = (pose = {}) => ({ x: -0.62, z: 0.03, pose }), GKANT = { x: -MWH + 0.04, z: 0.05, kant: 'v', pose: { arm: -8, skopa: 10 } };
const T = (pose = {}) => ({ x: -0.03, z: -0.02, pose }), TKANT = { x: MWH - 0.1, z: 0.05, kant: 'h' };
const KR = (mal, pose = {}) => ({ mal, z: -0.05, pose: { bom: 95, ...pose } }), KKANT = { x: MWH + 0.06, z: 0.0, kant: 'h', pose: { bom: 100, ned: 120 } };
// rad 38: spinnet 0,3 s efter klippet, inte på det (qa-film.sh 2026-12-18: första spinnet slutar tvärt i filen och lästes som röst som klipps)
const GRAVTAG = s0 => [['grav/grav-1', s0 + GRAV[0], 0.5], ['grav/grav-1', s0 + GRAV[1], 0.45], ['duns/duns-2', s0 + GRAV[2] + 0.1, 0.4]];
export const RADER = [
  // utan bok (Sanna 2026-12-18 "can we do this without book, semaless scene like kritans musik"): titeln i himlen, inget "En bok!" (som 098)
  { id: '01', d: 3.4, plats: 'Himlen, titeln', ljud: [['glimt/glimt-1', 0.2, 0.35], ['fagelkvitter/fagelkvitter-1', 0.2, 0.25, { langd: 8, fade: 3 }]], ljudtext: 'glimt, fagelkvitter, musik E',
    bild: 'Titeln kommer bokstav för bokstav i himlen över kullarna', s: { vy: 'titel', parm: 0, kort: 0, leo: null, gravskopa: null, tippbil: null, kran: null, rutsch: null, sand: null, ritning: 0, grop: 0, hog: 0 } },
  { id: '02', d: 2.5 + L('02') + GLES, plats: 'Kameran åker ner till gräset', malin: [M('02', 2.5)], ljud: [['swoosh/swoosh-1', 0.2, 0.3]], ljudtext: 'swoosh',
    bild: 'Kameran åker ner från himlen till gräsmattan: kullarna, staketet, den tomma gräsplätten', s: { vy: 'hel', parm: 1, kort: 1 } },
  { id: '03', d: 0.8 + L('03') + GLES, plats: 'Leoparden, halvbild', malin: [M('03', 0.8)], ljud: [['hopp-mjuk/hopp-mjuk-1', 0.1, 0.4], [S + '2', 0.5, 0.8]], ljudtext: 'hopp-mjuk, spinn-gullig-2',
    bild: 'Leoparden skuttar upp på sitt kort mitt på gräset och vinkar **först**', s: { vy: 'halv', leo: leo('hej', 0.0) } },
  { id: '04', d: 1.4 + L('04') + 1.8, plats: 'Leoparden, halvbild', malin: [M('04', 1.4)], ljud: [[S + '7', 0.0, 0.8], LEO('glad', 1.4 + L('04') + 0.2)], ljudtext: 'spinn-gullig-7, leo-glad',
    bild: '✱ Leoparden pratar **först** och pekar ut över gräset. *Pausen:* nick och spinn', s: { leo: leo('glad', 0.0) } },
  { id: '05', d: 0.5 + L('05') + GISS, plats: 'Gräset, ritningen', malin: [M('05', 0.5)], ljud: [['krita-ritar/krita-ritar-2', 0, 0.45], ['krita-ritar/krita-ritar-3', 2.6, 0.45]], ljudtext: 'krita-ritar × 2',
    bild: 'Kritan ritar en fyrkant, sedan en lång böjd linje och en stege. **Gisspaus 3 s**', s: { vy: 'ritning', leo: leo('star'), sand: 'kontur', ritning: 1, kritan: 1 } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Gräset, ritningen', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1, 0.5], LEO('glad', 0.5)], ljudtext: 'glitter, leo-glad',
    bild: 'Ritningen glimtar till. Leoparden skuttar till', s: { leo: leo('glad'), kritan: 0 } },
  { id: '07', d: 0.6 + L('07') + 1.6, plats: 'Leoparden, närbild', malin: [M('07', 0.6)], ljud: [LEO('undrar', 0.2)], ljudtext: 'leo-undrar',
    bild: 'Leoparden tittar på ritningen, på tassarna, lutar huvudet', s: { vy: 'nara', leo: leo('undrar') } },
  // ---- grävskopan ----
  { id: '08', d: 1.4 + L('08') + 1.2, plats: 'Vänster kant', malin: [M('08', 1.4)], ljud: [motor('grav', 0, 3.6, 0.3), ['grav/grav-1', 0.6, 0.45]], ljudtext: 'motor (buss-brum-2), grav',
    bild: 'Stilla. Bakom kanten hörs motorn och ett skrammel **först**. Leoparden spetsar öronen', s: { vy: 'vanster', leo: leo('vand', -0.42) } },
  { id: '09', d: 0.4 + L('09') + GISS4, plats: 'Vänster kant', malin: [M('09', 0.4)], ljud: [['grav/grav-1', 0.1, 0.45], ['grav/grav-1', 0.4 + L('09') + 1.5, 0.4]], ljudtext: 'grav × 2',
    bild: 'Skopan nickar fram vid kanten. **Gisspaus 4 s**, skopan nickar', s: { gravskopa: GKANT } },
  { id: '10', d: 3.0 + L('10') + GLES, plats: 'Grävskopan kör in, halvbild', malin: [M('10', 3.0)], ljud: [motor('grav', 0, 2.6), [TUT.grav, 2.4, 0.5]], ljudtext: 'motor, tuta-tut-1',
    bild: 'Grävskopan kör in och stannar mjukt, tutar. Står still 0,4 s **först**', s: { vy: 'grav', gravskopa: G(), leo: leo('glad', 0.12) } },
  { id: '11', d: 0.3 + L('11') + 1.4, plats: 'Leoparden och grävskopan', malin: [M('11', 0.3)], ljud: [LEO('glad', 0.1)], ljudtext: 'leo-glad',
    bild: 'Leoparden vinkar in grävskopan och pekar på sandlådans fyrkant', s: { leo: leo('hej', 0.12) } },
  { id: '12', d: 1.8, plats: 'Grävskopan', ljud: [[TUT.grav, 0.4, 0.5]], ljudtext: 'tuta-tut-1', bild: 'Grävskopan nickar med skopan och tutar', s: { gravskopa: G({ skopa: 18 }) } },
  { id: '13', d: 0.4 + L('13') + 1.0, plats: 'Gropen', malin: [M('13', 0.4)], ljud: GRAVTAG(0.4), ljudtext: 'grav × 2, duns',
    bild: 'Skopan ner, upp full med jord, töm på högen bakom gropen', s: { vy: 'gropen', gravskopa: G({ arm: -10, skopa: -10 }), grop: 1, hog: 1, leo: leo('star', 0.12) } },
  { id: '13b', d: 0.4 + L('13') + 1.0, plats: 'Gropen', malin: [M('13', 0.4)], ljud: GRAVTAG(0.4), ljudtext: 'grav × 2, duns',
    bild: 'Andra gången, gropen djupare', s: { gravskopa: G({ arm: 8, skopa: -30 }), grop: 2, hog: 2 } },
  { id: '14', d: 4.0, plats: 'Leoparden, närbild', ljud: [['grav/grav-1', 0.1, 0.45], ['duns/duns-1', 0.9, 0.5], LEO('oj', 1.1), LEO('fniss', 2.6)], ljudtext: 'grav, duns-1, leo-oj, leo-fniss',
    bild: '**Utan ord:** tredje gången. En jordklump faller på leopardens hatt. Stora ögon, paus 1 s, sedan fniss och hon skakar av den', s: { vy: 'nara', grop: 3, hog: 3, leo: leo('oj', 0.12), klump: 1 } },
  { id: '15', d: 0.8 + L('15') + 1.4, plats: 'Gropen och grävskopan', malin: [M('15', 0.8)], ljud: [[TUT.grav, 0.2, 0.5], motor('grav', 0.6, 2.6, 0.3)], ljudtext: 'tuta-tut-1, motor',
    bild: 'Gropen är klar. Grävskopan tutar och backar till staketet', s: { vy: 'grav', gravskopa: 'staket', leo: leo('glad', 0.12), klump: 0 } },
  // ---- tippbilen ----
  { id: '16', d: 1.4 + L('16') + 1.2, plats: 'Höger kant', malin: [M('16', 1.4)], ljud: [motor('tipp', 0, 3.4, 0.3), ['pip/pip-1', 0.5, 0.35], ['pip/pip-1', 1.0, 0.35]], ljudtext: 'motor (brandbil-motor-1), pip × 2',
    bild: 'Stilla. Bakom kanten hörs motorn och ett pip, pip **först**. Leoparden vänder sig', s: { vy: 'hoger', leo: leo('ga', 0.4) } },
  { id: '17', d: 0.4 + L('17') + GISS4, plats: 'Höger kant', malin: [M('17', 0.4)], ljud: [['pip/pip-1', 0.4 + L('17') + 1.2, 0.35], ['pip/pip-1', 0.4 + L('17') + 1.7, 0.35]], ljudtext: 'pip × 2',
    bild: 'Flaket syns vid kanten, fullt med sand. **Gisspaus 4 s**, flaket gungar', s: { tippbil: TKANT } },
  { id: '18', d: 3.0 + L('18') + GLES, plats: 'Tippbilen kör in, halvbild', malin: [M('18', 3.0)], ljud: [motor('tipp', 0, 2.6), [TUT.tipp, 2.4, 0.5]], ljudtext: 'motor, tuta-tut-2',
    bild: 'Tippbilen kör in och stannar, tutar. Står still 0,4 s **först**', s: { vy: 'tipp', tippbil: T(), leo: leo('glad') } },
  { id: '19', d: 0.3 + L('19') + 0.8, plats: 'Tippbilen backar', malin: [M('19', 0.3)], ljud: [['pip/pip-1', 0.3, 0.35], ['pip/pip-1', 1.1, 0.35], ['pip/pip-1', 1.9, 0.35]], ljudtext: 'pip × 3',
    bild: 'Leoparden vinkar *"kom, kom"* medan bilen backar mot gropen, pip, pip', s: { leo: leo('hej') } },
  { id: '20', d: 0.2 + L('20') + 2.4, plats: 'Tippbilen tippar', malin: [M('20', 0.2)], ljud: [['sand/sand-1', 0.5, 0.55], ['sand/sand-2', 1.5, 0.55]], ljudtext: 'sand-1, sand-2',
    bild: 'Flaket lyfts, sanden rinner ner i gropen', s: { tippbil: T({ flak: 40, sand: 1 }), leo: leo('star') } },
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Sandlådan', malin: [M('21', 0.6)], ljud: [['glitter/glitter-1', 0.0, 0.5], ['pop/pop-1', 0.3, 0.4], LEO('glad', 0.6 + L('21') + 0.1)], ljudtext: 'glitter, pop, leo-glad',
    bild: 'Plankorna fylls i i ritningen. Sandlådan är klar, leoparden skuttar till', s: { vy: 'gropen', tippbil: T({ flak: 20 }), sand: 'ja', leo: leo('glad', 0.2) } },
  { id: '22', d: 0.8 + L('22') + 1.4, plats: 'Tippbilen kör till staketet', malin: [M('22', 0.8)], ljud: [[TUT.tipp, 0.2, 0.5], motor('tipp', 0.6, 2.6, 0.3)], ljudtext: 'tuta-tut-2, motor',
    bild: 'Flaket sänks, tippbilen tutar och kör till staketet', s: { vy: 'tipp', tippbil: 'staket', leo: leo('glad') } },
  // ---- kranen ----
  { id: '23', d: 1.4 + L('23') + 1.6, plats: 'Leoparden och rutschkanan', malin: [M('23', 1.4)], ljud: [LEO('undrar', 0.3)], ljudtext: 'leo-undrar',
    bild: 'Leoparden tittar på rutschkanans ritning. Den riktiga rutschkanan ligger på gräset till höger, för tung', s: { vy: 'kran', rutsch: 'mark', leo: leo('undrar', 0.4, 0.26) } },
  { id: '24', d: 1.4 + L('08') + 1.2, plats: 'Höger kant', malin: [M('08', 1.4)], ljud: [motor('kran', 0, 3.4, 0.3), ['kran/kran-1', 0.4, 0.4, { langd: 2.4, fade: 0.6 }]], ljudtext: 'motor (brum-2), kran',
    bild: 'Stilla. Från höger hörs motorn och ett klirr av kättingen **först**', s: { vy: 'hogerhog', leo: leo('ga', 0.4, 0.26) } },
  { id: '25', d: 0.4 + L('25') + GISS4, plats: 'Höger kant', malin: [M('25', 0.4)], ljud: [['kran/kran-1', 0.4 + L('25') + 0.8, 0.35, { langd: 2.4, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Kranarmen svänger in högt vid kanten, kroken dinglar. **Gisspaus 4 s**', s: { kran: KKANT } },
  { id: '26', d: 3.0 + L('26') + GLES, plats: 'Kranen kör in, halvbild', malin: [M('26', 3.0)], ljud: [motor('kran', 0, 2.6), [TUT.kran, 2.4, 0.5]], ljudtext: 'motor, tuta-tut-3',
    bild: 'Kranen kör in, förbi rutschkanan, och stannar med baksidan mot ritningen, tutar. Står still 0,4 s **först**', s: { vy: 'kran', kran: { x: 0.93, z: -0.05, pose: { bom: 0 } } } },
  { id: '27', d: 2.0 + L('27') + GLES, plats: 'Kranen och rutschkanan', malin: [M('27', 2.0)], ljud: [['kran/kran-1', 0.1, 0.4, { langd: 2.0, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Bommen svänger bakåt över flaket, kroken sänks. Leoparden hakar fast rutschkanan', s: { kran: KR(0.73, { ned: 'ner' }), rutsch: 'krok', leo: leo('hej', 0.42, 0.26) } },
  { id: '28', d: 0.4 + L('28') + 1.4, plats: 'Rutschkanan lyfts', malin: [M('28', 0.4)], ljud: [['kran/kran-1', 0.3, 0.4, { langd: 2.4, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Rutschkanan lyfts sakta. Leoparden tittar upp', s: { vy: 'kranlyft', kran: KR(0.73, { bom: 78, ned: 0 }), leo: leo('glad', 0.42, 0.26) } },
  { id: '29', d: 3.2, plats: 'Rutschkanan svänger för långt', ljud: [motor('kran', 0.2, 1.6, 0.25), LEO('oj', 1.4)], ljudtext: 'motor, leo-oj',
    bild: '**Utan ord:** den svänger lite för långt, förbi ritningen. Leoparden pekar tillbaka, kranen backar lite', s: { kran: KR(-0.03, { bom: 78, ned: 0 }), leo: leo('hej', 0.42, 0.26) } },
  { id: '30', d: 0.6 + L('30') + 1.6, plats: 'Rutschkanan på ritningen', malin: [M('30', 0.6)], ljud: [['duns/duns-2', 0.6 + 0.6, 0.45], ['glitter/glitter-1', 0.6 + L('30') + 0.2, 0.5]], ljudtext: 'duns-2, glitter',
    bild: 'Den sänks ner på ritningen och landar mjukt', s: { kran: KR(0.15, { ned: 'ner' }), leo: leo('glad', 0.42, 0.26) } },
  { id: '31', d: 0.8 + L('31') + 1.4, plats: 'Kranen kör till staketet', malin: [M('31', 0.8)], ljud: [[TUT.kran, 0.2, 0.5], motor('kran', 0.6, 2.6, 0.3)], ljudtext: 'tuta-tut-3, motor',
    bild: 'Kranen lyfter kroken, tutar och kör till staketet', s: { vy: 'kran', kran: 'staket', rutsch: 'ja', ritning: 0, leo: leo('glad', 0.42, 0.26) } },
  // ---- lekplatsen ----
  { id: '32', d: 1.6 + L('32') + GLES, plats: 'Kameran glider ut', malin: [M('32', 1.6)], ljud: [['tindra/tindra-3', 0.1, 0.5]], ljudtext: 'tindra-3',
    bild: 'Hela ritningen fylld. Kameran glider ut till hela lekplatsen', s: { vy: 'hel', leo: leo('glad') } },
  { id: '33', d: 1.8 + L('33') + 1.4, plats: 'Rutschkanan', malin: [M('33', 1.8)], ljud: [LEO('glad', 0.3)], ljudtext: 'leo-glad',
    bild: 'Leoparden klättrar upp på stegen, sätter sig, ansats', s: { vy: 'ritning', leo: leo('star', 0.15, 0.07, 0.12) } },
  { id: '34', d: 1.0 + L('34') + 0.8, plats: 'Rutschkanan och sandlådan', malin: [M('34', 1.0)], ljud: [['wiii/wiii-1', 0.1, 0.5], ['sand/sand-3', 1.0 + SANDEN, 0.55]], ljudtext: 'wiii-1, sand-3',
    bild: 'Hon åker ner och landar i sanden, sanden stänker', s: { vy: 'rutsch', leo: leo('glad', -0.2, 0.12, 0.02) } },
  { id: '35', d: 2.2, plats: 'Sandlådan', ljud: [LEO('fniss', 0.6)], ljudtext: 'leo-fniss', bild: 'Paus 1 s. Leoparden fnissar och viftar med tassarna i sanden', s: { leo: leo('hej', -0.2, 0.12, 0.02) } },
  { id: '36', d: 0.4 + L('36') + GLES, plats: 'Staketet, kameran åker förbi', malin: [M('36', 0.4)], ljud: [[TUT.grav, 0.4 + TAL[0], 0.45], [TUT.tipp, 0.4 + TAL[1] + 0.2, 0.45], [TUT.kran, 0.4 + TAL[2] + 0.35, 0.45]], ljudtext: 'tuta-tut-1, -2, -3',
    bild: 'Fordonen vid staketet tutar en gång var. Varje fordon studsar på sitt tal, siffrorna 1–3', s: { vy: 'staket', leo: null, siffror: 3 } },
  { id: '37', d: 0.6 + L('37') + GLES, plats: 'Helbild', malin: [M('37', 0.6)], ljudtext: '–', bild: 'Allt i solen', s: { vy: 'hel', leo: leo('glad', -0.2, 0.12, 0.02), siffror: 0 } },
  { id: '38', d: 1.6 + L('38') + 1.9, plats: 'Leoparden, halvbild', malin: [M('38', 1.6)], ljud: [[S + '7', 0.3, 0.8], LEO('glad', 1.6 + L('38') + 0.2)], ljudtext: 'spinn-gullig-7, leo-glad',
    bild: '✱ Leoparden pratar **först** och pekar på stegen. *Pausen:* nick och spinn', s: { vy: 'halv', leo: leo('hej', LX, LZ) } },
  { id: '39', d: 0.3 + L('39') + 1.4, plats: 'Leoparden skuttar', malin: [M('39', 0.3)], ljud: [LEO('glad', 0.3 + L('39') + 0.1), ['hopp-mjuk/hopp-mjuk-2', 0.3 + L('39') + 0.5, 0.4]], ljudtext: 'leo-glad, hopp-mjuk',
    bild: 'Leoparden skuttar mot stegen', s: { leo: leo('ga', 0.26) } },
  { id: '40', d: 0.5 + L('40') + 0.8, plats: 'Kameran glider ut', malin: [M('40', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', leo: leo('star', 0.15, 0.07, 0.12) } },
  { id: '41', d: 0.3 + L('41') + 1.2, plats: 'Staketet', malin: [M('41', 0.3)], ljud: HEJDA.map((o, i) => [Object.values(TUT)[i], 0.3 + o + 0.4, 0.4]), ljudtext: 'tuta-tut-1, -2, -3',
    bild: 'Grävskopan nickar med skopan, tippbilen lyfter flaket lite, kranen svänger kroken. Ett fordon i taget', s: { vy: 'staket' } },
  { id: '42', d: 0.6 + L('42') + 2.4, plats: 'Leoparden på rutschkanan', malin: [M('42', 0.6)], ljud: [[S + '8c', 0.6 + L('42') + 0.2, 0.8]], ljudtext: 'spinn-gullig-8c (hej då)',
    bild: 'Leoparden vinkar från toppen av rutschkanan', s: { vy: 'ritning', leo: leo('hej', 0.15, 0.07, 0.12) } },
  { id: '43', d: 2.6, plats: 'Kritringen', ljud: [['glimt/glimt-1', 0.2, 0.25]], ljudtext: 'glimt, musik E', bild: 'Leoparden vinkar kvar på rutschkanan, kritringen sluter sig mjukt runt henne, till svart' },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
