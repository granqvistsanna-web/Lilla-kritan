// 091 Hunden bygger en lekplats: radernas tider och lägen, en rad per bild i manus.md. Utan bok (Sanna 2026-12-18): titeln i himlen och kritringen
// på slutet, som 098. Byggdjuret är hunden (Sanna 2026-12-18 "another building animal, not farmer, maybe a dog with building hat?"), med bygghjälm,
// och gaffeltrucken bär in sandlådans ram innan lastbilen tippar sanden i den (0:54 "a forklift should come with the frame of the sandlåda").
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = scenens läge, ärvs från raden före.
export const TITEL = 'Hunden bygger en lekplats';
export const ROSTMAPP = 'hunden-bygger-en-lekplats';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-3', 0.11];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };
export const KORTEN = ['star', 'hej', 'glad', 'oj', 'undrar', 'vand', 'ga'];
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, tagningen 2026-12-18 i assets/ljud/roster/hunden-bygger-en-lekplats/). 08 och 13 används igen
export const ROST = [
  ['02-stor-grasmatta', 2.46, 'Titta, en stor gräsmatta!'],
  ['03-hej-hunden', 1.19, 'Hej, hunden!'],
  ['04-bygga-nagot', 2.20, 'Vad sa du? Ska du bygga något här?'],
  ['05-ritar-pa-graset', 2.96, 'Kritan ritar något på gräset. Vad blir det?'],
  ['06-en-lekplats', 3.27, 'En lekplats! En sandlåda och en rutschkana.'],
  ['07-hur-bygga', 2.45, 'Men hur ska hunden bygga allt det här?'],
  ['08-hor-du', 0.67, 'Hör du?'],
  ['09-stor-skopa', 1.61, 'Vem har en stor skopa?'],
  ['10-en-gravskopa', 1.50, 'En grävskopa!'],
  ['11-hej-gravskopan', 4.16, 'Hej, grävskopan! Sandlådan behöver en grop. Kan du gräva här?'],
  ['13-grav-grav', 2.20, 'Gräv, gräv … töm!'],
  ['15-bra-gravskopan', 3.08, 'Grävskopan gräver. Bra, grävskopan!'],
  ['g2-langa-gafflar', 1.93, 'Vem har två långa gafflar?'],
  ['g3-en-gaffeltruck', 1.39, 'En gaffeltruck!'],
  ['g4-hej-gaffeltrucken', 3.37, 'Hej, gaffeltrucken! Kan du lägga ramen runt gropen?'],
  ['g5-ner-ner', 2.27, 'Ner, ner … där!'],
  ['g6-bra-gaffeltrucken', 2.97, 'Gaffeltrucken bär. Bra, gaffeltrucken!'],
  ['16-vem-piper', 1.96, 'Hör du? Vem piper så?'],
  ['17-stort-flak', 2.02, 'Vem har ett stort flak med sand?'],
  ['18-en-lastbil', 1.27, 'En lastbil!'],
  ['19-backa-backa', 1.82, 'Backa, backa …'],
  ['20-tipp', 0.72, '… tipp!'],
  ['21-en-sandlada', 1.87, 'Titta! En sandlåda!'],
  ['22-bra-lastbilen', 2.83, 'Lastbilen tippar. Bra, lastbilen!'],
  ['23-sa-tung', 1.92, 'Rutschkanan är så tung.'],
  ['25-lang-arm', 1.76, 'Vem har en lång arm och en krok?'],
  ['26-en-kran', 1.58, 'En kran!'],
  ['27-hej-kranen', 2.56, 'Hej, kranen! Kan du lyfta rutschkanan?'],
  ['28-upp-upp', 0.99, 'Upp, upp …'],
  ['30-och-ner', 0.80, '… och ner!'],
  ['31-bra-kranen', 2.48, 'Kranen lyfter. Bra, kranen!'],
  ['32-lekplatsen-klar', 1.40, 'Lekplatsen är klar!'],
  ['33-ska-hunden-aka', 1.24, 'Ska hunden åka?'],
  ['34-wiii-i-sanden', 2.00, 'Wiii … i sanden!'],
  ['36-en-tva-tre-fyra', 5.89, 'En, två, tre, fyra! Grävskopan, gaffeltrucken, lastbilen och kranen!'],
  ['37-rolig-dag', 1.72, 'Åh, vilken rolig dag!'],
  ['38-en-gang-till', 2.64, 'Vad sa du, hunden? Ska du åka en gång till?'],
  ['39-vad-kul', 1.33, 'Ja, vad kul!'],
  ['40-da-sager-vi-hej-da', 1.28, 'Då säger vi hej då.'],
  ['41-hej-da-fordonen', 5.65, 'Hej då, grävskopan! Hej då, gaffeltrucken! Hej då, lastbilen! Hej då, kranen!'],
  ['42-hej-da-hunden', 2.18, 'Och hej då, hunden! Vi ses!'],
];
// --sprak i fframes/rader-v2.mjs lägger det språkets längder här innan filen läses; annars Malins
for (const r of ROST) r[1] = globalThis.SPRAKET?.langd[r[0]] ?? r[1];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0, GISS4 = 4.0;
// orden (whisper -ml 1 och tystnaden i Malins filer 2026-12-18): "Gräv, gräv … töm!" (0,11 0,82 1,63), "En, två, tre, fyra!" (0,06 0,5 1,0 1,54),
// "Wiii … i sanden!" (sanden 1,05), "Hej då, grävskopan! … gaffeltrucken! … lastbilen! … kranen!" (0,45 1,85 3,39 5,05), "Ner, ner … där!" (0,08 0,76 1,72)
export const GRAV = [0.11, 0.82, 1.63], TAL = globalThis.SPRAKET?.TAL ?? [0.06, 0.5, 1.0, 1.54], SANDEN = 1.05, HEJDA = globalThis.SPRAKET?.HEJDA ?? [0.45, 1.85, 3.39, 5.05], NER = [0.08, 0.76, 1.72];
// hundens platser [x, z]: i luckan mellan sandlådan och rutschkanan så att ritningen syns (Sanna 2026-12-18 0:30 "dont have leo stand in the way"),
// till höger om lastbilen när den backar, och till höger om rutschkanan när kranen sänker den
export const LUCKA = [-0.16, 0.24], HOGRA = [0.52, 0.27], VID_RUTSCH = [0.42, 0.26], UTANFOR = [0.7, 0.27];
const hund = (n, [x, z] = LUCKA, y = 0) => [n, x, z, y];
// hundens ljud (vov-*, ElevenLabs SFX ur 021, 036 och 042)
const S = n => 'vov-' + n, VOV = { hej: S('hej/vov-hej-1'), prat: S('babbel/vov-babbel-1'), prat2: S('babbel/vov-babbel-4'), ja: S('ja/vov-ja-1'), ja2: S('ja/vov-ja-3'),
  glad: S('pip/vov-pip-1'), glad2: S('pip/vov-pip-3'), undrar: S('gullig/vov-gullig-5'), oj: S('pip/vov-pip-2'), fniss: S('fniss/vov-fniss-1'), fniss2: S('fniss/vov-fniss-3'), hejda: S('hejda/vov-hejda-1') };
const V = (n, s, v = 0.7) => [VOV[n], s, v];
// motorerna: grävskopan bussens tyngre tomgång, gaffeltrucken brum-4, lastbilen brandbilens motor, kranen brum-2
const MOTOR = { grav: 'buss/buss-brum-2', gaffel: 'brum/brum-4', tipp: 'brandbil-motor/brandbil-motor-1', kran: 'brum/brum-2' };
const motor = (f, s, l = 3, v = 0.35) => [MOTOR[f], s, v, { langd: l, fade: 0.8 }];
// tutet: leksakstut, en tonhöjd per fordon (tuta-tut lät som en fågel, Sanna 2026-12-18)
export const TUT = { grav: 'leksakstut/leksakstut-1', gaffel: 'leksakstut/leksakstut-4', tipp: 'leksakstut/leksakstut-2', kran: 'leksakstut/leksakstut-3' };
// lastbilen piper när den backar (Sanna 2026-12-18 1:22 "should not be bird peep"): backpipet, 0,24 s, var 0,5 s
const PIP = 'backpip/backpip-1', pip = (s0, n, v = 0.3) => Array.from({ length: n }, (_, i) => [PIP, s0 + 0.5 * i, v]);
const GRAVTAG = s0 => [['grav/grav-1', s0 + GRAV[0], 0.5], ['grav/grav-1', s0 + GRAV[1], 0.45], ['duns/duns-2', s0 + GRAV[2] + 0.1, 0.4]];
export const RADER = [
  { id: '01', d: 3.4, plats: 'Himlen, titeln', ljud: [['glimt/glimt-1', 0.2, 0.35], ['fagelkvitter/fagelkvitter-1', 0.2, 0.25, { langd: 8, fade: 3 }]], ljudtext: 'glimt, fagelkvitter, musik E',
    bild: 'Titeln kommer bokstav för bokstav i himlen över kullarna', s: { vy: 'titel', leo: null, sand: null, ritning: 0 } },
  { id: '02', d: 2.5 + L('02') + GLES, plats: 'Kameran åker ner till gräset', malin: [M('02', 2.5)], ljud: [['swoosh/swoosh-1', 0.2, 0.3]], ljudtext: 'swoosh',
    bild: 'Kameran åker ner från himlen till gräsmattan: kullarna, staketet, den tomma gräsplätten', s: { vy: 'hel' } },
  // hunden går in i bild (Sanna 2026-12-18 0:12 "have leo walk in"), stannar och vinkar först
  { id: '03', d: 2.3 + L('03') + GLES, plats: 'Hunden går in, halvbild', malin: [M('03', 2.3)], ljud: [['prassel-gras/prassel-gras-1', 0.1, 0.25], V('hej', 1.75, 0.75)], ljudtext: 'prassel-gras, vov-hej',
    bild: 'Hunden i bygghjälm går in från höger, stannar och vinkar **först**', s: { vy: 'halv', leo: hund('hej') } },
  { id: '04', d: 1.4 + L('04') + 1.8, plats: 'Hunden, halvbild', malin: [M('04', 1.4)], ljud: [V('prat', 0.0, 0.75), V('ja', 1.4 + L('04') + 0.2)], ljudtext: 'vov-babbel, vov-ja',
    bild: '✱ Hunden pratar **först** och pekar ut över gräset. *Pausen:* nick och "ja"', s: { leo: hund('glad') } },
  { id: '05', d: 0.5 + L('05') + GISS, plats: 'Gräset, ritningen', malin: [M('05', 0.5)], ljud: [['krita-ritar/krita-ritar-2', 0, 0.45], ['krita-ritar/krita-ritar-3', 2.6, 0.45]], ljudtext: 'krita-ritar × 2',
    bild: 'Kritan ritar en fyrkant, sedan en lång böjd linje och en stege. Hunden står i luckan mellan dem. **Gisspaus 3 s**', s: { vy: 'ritning', leo: hund('star'), sand: 'kontur', ritning: 1, kritan: 1 } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Gräset, ritningen', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1, 0.5], V('glad', 0.5)], ljudtext: 'glitter, vov-pip',
    bild: 'Ritningen glimtar till. Hunden skuttar till', s: { leo: hund('glad'), kritan: 0 } },
  { id: '07', d: 0.6 + L('07') + 1.6, plats: 'Hunden, närbild', malin: [M('07', 0.6)], ljud: [V('undrar', 0.2)], ljudtext: 'vov-gullig-5',
    bild: 'Hunden tittar på ritningen, på tassarna, lutar huvudet', s: { vy: 'nara', leo: hund('undrar') } },
  // ---- grävskopan ----
  { id: '08', d: 1.4 + L('08') + 1.2, plats: 'Vänster kant', malin: [M('08', 1.4)], ljud: [motor('grav', 0, 3.6, 0.3), ['grav/grav-1', 0.6, 0.45]], ljudtext: 'motor (buss-brum-2), grav',
    bild: 'Kameran glider mot vänster kant. Bakom kanten hörs motorn och ett skrammel **först**. Hunden spetsar öronen', s: { vy: 'vanster', leo: hund('vand') } },
  { id: '09', d: 0.4 + L('09') + GISS4, plats: 'Vänster kant', malin: [M('09', 0.4)], ljud: [['grav/grav-1', 0.1, 0.45], ['grav/grav-1', 0.4 + L('09') + 1.5, 0.4]], ljudtext: 'grav × 2',
    bild: 'Skopan nickar fram vid kanten. **Gisspaus 4 s**, skopan nickar', s: { gravskopa: 'kant' } },
  { id: '10', d: 3.0 + L('10') + GLES, plats: 'Grävskopan kör in, kameran följer', malin: [M('10', 3.0)], ljud: [motor('grav', 0, 2.6), [TUT.grav, 2.4, 0.5]], ljudtext: 'motor, leksakstut-1',
    bild: 'Grävskopan kör in och stannar mjukt bredvid fyrkanten, tutar. Står still 0,4 s **först**', s: { vy: 'grav', gravskopa: 'jobb', leo: hund('glad') } },
  { id: '11', d: 0.3 + L('11') + 1.2, plats: 'Hunden och grävskopan', malin: [M('11', 0.3)], ljud: [V('glad2', 0.1)], ljudtext: 'vov-pip',
    bild: 'Hunden pekar på sandlådans fyrkant: där ska gropen vara', s: { leo: hund('hej') } },
  { id: '12', d: 1.8, plats: 'Grävskopan', ljud: [[TUT.grav, 0.4, 0.5]], ljudtext: 'leksakstut-1', bild: 'Grävskopan nickar med skopan och tutar' },
  { id: '13', d: 0.4 + L('13') + 1.2, plats: 'Gropen', malin: [M('13', 0.4)], ljud: GRAVTAG(0.4), ljudtext: 'grav × 2, duns',
    bild: 'Armen lyfts, skopan sjunker ner i fyrkanten, kommer upp full med jord och tömmer på högen bakom', s: { vy: 'gropen', grop: 1, hog: 1, leo: hund('star') } },
  { id: '13b', d: 0.4 + L('13') + 1.2, plats: 'Gropen', malin: [M('13', 0.4)], ljud: GRAVTAG(0.4), ljudtext: 'grav × 2, duns',
    bild: 'Andra gången, gropen djupare', s: { grop: 2, hog: 2 } },
  { id: '14', d: 4.0, plats: 'Hunden, närbild', ljud: [['grav/grav-1', 0.1, 0.45], ['duns/duns-1', 0.9, 0.5], V('oj', 1.1), V('fniss', 2.6)], ljudtext: 'grav, duns-1, vov-pip, vov-fniss',
    bild: '**Utan ord:** tredje gången. En jordklump faller på hundens hjälm. Stora ögon, paus 1 s, sedan fniss och han skakar av den', s: { vy: 'nara', grop: 3, hog: 3, leo: hund('oj'), klump: 1 } },
  { id: '15', d: 0.8 + L('15') + 1.4, plats: 'Gropen och grävskopan', malin: [M('15', 0.8)], ljud: [[TUT.grav, 0.2, 0.5], motor('grav', 0.6, 2.6, 0.3)], ljudtext: 'leksakstut-1, motor',
    bild: 'Gropen är klar. Grävskopan tutar och backar till staketet', s: { vy: 'grav', gravskopa: 'staket', leo: hund('glad'), klump: 0 } },
  // ---- gaffeltrucken: bär in sandlådans ram och sätter den runt gropen ----
  { id: 'g1', d: 1.4 + L('08') + 1.2, plats: 'Vänster kant', malin: [M('08', 1.4)], ljud: [motor('gaffel', 0, 3.6, 0.3), ['klonk/klonk-1', 0.7, 0.3]], ljudtext: 'motor (brum-4), klonk',
    bild: 'Stilla. Bakom kanten hörs en motor och ett klonk **först**. Hunden spetsar öronen', s: { vy: 'vanster', leo: hund('vand') } },
  { id: 'g2', d: 0.4 + L('g2') + GISS4, plats: 'Vänster kant', malin: [M('g2', 0.4)], ljud: [['klonk/klonk-1', 0.4 + L('g2') + 1.3, 0.3]], ljudtext: 'klonk',
    bild: 'Gafflarna sticker fram vid kanten med en träram på. **Gisspaus 4 s**, gafflarna hissas upp och ner', s: { gaffeltruck: 'kant' } },
  { id: 'g3', d: 3.0 + L('g3') + GLES, plats: 'Gaffeltrucken kör in, kameran följer', malin: [M('g3', 3.0)], ljud: [motor('gaffel', 0, 2.6), [TUT.gaffel, 2.4, 0.5]], ljudtext: 'motor, leksakstut-4',
    bild: 'Gaffeltrucken kör in med ramen och stannar framför gropen, tutar. Står still 0,4 s **först**', s: { vy: 'gaffel', gaffeltruck: 'jobb', leo: hund('glad') } },
  { id: 'g4', d: 0.3 + L('g4') + 1.2, plats: 'Hunden och gaffeltrucken', malin: [M('g4', 0.3)], ljud: [V('ja2', 0.3 + L('g4') + 0.2)], ljudtext: 'vov-ja',
    bild: 'Hunden pekar på gropen', s: { leo: hund('hej') } },
  { id: 'g5', d: 0.3 + L('g5') + 1.2, plats: 'Ramen sänks', malin: [M('g5', 0.3)], ljud: [['duns/duns-2', 0.3 + NER[2] + 0.05, 0.4]], ljudtext: 'duns-2',
    bild: 'Gafflarna sänks sakta, ramen landar runt gropen på "där"', s: { vy: 'gropen', leo: hund('star') } },
  { id: 'g6', d: 0.8 + L('g6') + 1.4, plats: 'Gaffeltrucken backar ut', malin: [M('g6', 0.8)], ljud: [[TUT.gaffel, 0.2, 0.5], motor('gaffel', 0.6, 2.6, 0.3), ...pip(0.9, 4, 0.22)], ljudtext: 'leksakstut-4, motor, backpip',
    bild: 'Gaffeltrucken tutar, drar ut gafflarna och backar ut till vänster', s: { vy: 'gaffel', gaffeltruck: 'staket', leo: hund('glad') } },
  // ---- lastbilen ----
  { id: '16', d: 1.4 + L('16') + 1.2, plats: 'Höger kant', malin: [M('16', 1.4)], ljud: [motor('tipp', 0, 3.4, 0.3), ...pip(0.3, 2)], ljudtext: 'motor (brandbil-motor-1), backpip × 2',
    bild: 'Kameran glider mot höger kant. Bakom kanten hörs motorn och ett backpip **först**. Hunden går åt sidan och tittar dit', s: { vy: 'hoger', leo: hund('ga', HOGRA) } },
  { id: '17', d: 0.4 + L('17') + GISS4, plats: 'Höger kant', malin: [M('17', 0.4)], ljud: pip(0.4 + L('17') + 1.2, 2), ljudtext: 'backpip × 2',
    bild: 'Flaket syns vid kanten, fullt med sand. **Gisspaus 4 s**, flaket gungar', s: { tippbil: 'kant' } },
  { id: '18', d: 3.0 + L('18') + GLES, plats: 'Lastbilen backar in, kameran följer', malin: [M('18', 3.0)], ljud: [motor('tipp', 0, 2.6), ...pip(0.2, 4, 0.25), [TUT.tipp, 2.4, 0.5]], ljudtext: 'motor, backpip, leksakstut-2',
    bild: 'Lastbilen backar in och stannar, tutar. Står still 0,4 s **först**', s: { vy: 'tipp', tippbil: 'in', leo: hund('glad', HOGRA) } },
  { id: '19', d: 0.3 + L('19') + 0.8, plats: 'Lastbilen backar till sandlådan', malin: [M('19', 0.3)], ljud: pip(0.3, 4), ljudtext: 'backpip × 4',
    bild: 'Hunden vinkar *"kom, kom"* medan lastbilen backar fram till ramen, backpip', s: { tippbil: 'jobb', leo: hund('hej', HOGRA) } },
  { id: '20', d: 0.2 + L('20') + 2.6, plats: 'Lastbilen tippar', malin: [M('20', 0.2)], ljud: [['sand/sand-1', 0.6, 0.55], ['sand/sand-2', 1.5, 0.55]], ljudtext: 'sand-1, sand-2',
    bild: 'Flaket lyfts, sanden rinner ner i ramen och fyller den', s: { leo: hund('star', HOGRA) } },
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Sandlådan', malin: [M('21', 0.6)], ljud: [['glitter/glitter-1', 0.0, 0.5], ['pop/pop-1', 0.3, 0.4], V('glad', 0.6 + L('21') + 0.1)], ljudtext: 'glitter, pop, vov-pip',
    bild: 'Sandlådan är klar, hunden skuttar till', s: { vy: 'gropen', sand: 'ja', leo: hund('glad', HOGRA) } },
  { id: '22', d: 0.8 + L('22') + 1.4, plats: 'Lastbilen kör till staketet', malin: [M('22', 0.8)], ljud: [[TUT.tipp, 0.2, 0.5], motor('tipp', 0.6, 2.6, 0.3)], ljudtext: 'leksakstut-2, motor',
    bild: 'Flaket sänks, lastbilen tutar och kör till staketet', s: { vy: 'tipp', tippbil: 'staket' } },
  // ---- kranen ----
  { id: '23', d: 1.4 + L('23') + 1.6, plats: 'Hunden och rutschkanan', malin: [M('23', 1.4)], ljud: [V('undrar', 0.3)], ljudtext: 'vov-gullig-5',
    bild: 'Hunden tittar på rutschkanans ritning. Den riktiga rutschkanan ligger på gräset till höger, för tung', s: { vy: 'kran', rutsch: 'mark', leo: hund('undrar', VID_RUTSCH) } },
  { id: '24', d: 1.4 + L('08') + 1.2, plats: 'Höger kant', malin: [M('08', 1.4)], ljud: [motor('kran', 0, 3.4, 0.3), ['kran/kran-1', 0.4, 0.4, { langd: 2.4, fade: 0.6 }]], ljudtext: 'motor (brum-2), kran',
    bild: 'Kameran glider mot höger kant. Därifrån hörs motorn och ett klirr av kättingen **först**', s: { vy: 'hogerhog', leo: hund('ga', VID_RUTSCH) } },
  { id: '25', d: 0.4 + L('25') + GISS4, plats: 'Höger kant', malin: [M('25', 0.4)], ljud: [['kran/kran-1', 0.4 + L('25') + 0.8, 0.35, { langd: 2.4, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Kranarmen svänger in högt vid kanten, kroken dinglar. **Gisspaus 4 s**', s: { kran: 'kant' } },
  { id: '26', d: 3.0 + L('26') + GLES, plats: 'Kranen kör in, kameran följer', malin: [M('26', 3.0)], ljud: [motor('kran', 0, 2.6), [TUT.kran, 2.4, 0.5]], ljudtext: 'motor, leksakstut-3',
    bild: 'Kranen kör in, förbi rutschkanan, och stannar, tutar. Står still 0,4 s **först**', s: { vy: 'kran', kran: 'in' } },
  { id: '27', d: 2.0 + L('27') + GLES, plats: 'Kranen och rutschkanan', malin: [M('27', 2.0)], ljud: [['kran/kran-1', 0.1, 0.4, { langd: 2.0, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Bommen svänger bakåt över flaket, kroken sänks. Hunden hakar fast rutschkanan', s: { kran: 'jobb', rutsch: 'krok', leo: hund('hej', VID_RUTSCH) } },
  { id: '28', d: 0.4 + L('28') + 1.4, plats: 'Rutschkanan lyfts', malin: [M('28', 0.4)], ljud: [['kran/kran-1', 0.3, 0.4, { langd: 2.4, fade: 0.6 }]], ljudtext: 'kran',
    bild: 'Rutschkanan lyfts sakta. Hunden tittar upp', s: { vy: 'kranlyft', leo: hund('glad', VID_RUTSCH) } },
  { id: '29', d: 3.2, plats: 'Rutschkanan svänger för långt', ljud: [motor('kran', 0.2, 1.6, 0.25), V('oj', 1.4)], ljudtext: 'motor, vov-pip',
    bild: '**Utan ord:** den svänger lite för långt, förbi ritningen. Hunden går åt sidan och pekar tillbaka, kranen backar lite', s: { leo: hund('hej', UTANFOR) } },
  { id: '30', d: 0.6 + L('30') + 1.6, plats: 'Rutschkanan på ritningen', malin: [M('30', 0.6)], ljud: [['duns/duns-2', 0.6 + 0.6, 0.45], ['glitter/glitter-1', 0.6 + L('30') + 0.2, 0.5]], ljudtext: 'duns-2, glitter',
    bild: 'Den sänks ner på ritningen och landar mjukt', s: { leo: hund('glad', UTANFOR) } },
  { id: '31', d: 0.8 + L('31') + 1.4, plats: 'Kranen kör till staketet', malin: [M('31', 0.8)], ljud: [[TUT.kran, 0.2, 0.5], motor('kran', 0.6, 2.6, 0.3)], ljudtext: 'leksakstut-3, motor',
    bild: 'Kranen lyfter kroken, tutar och kör till staketet', s: { vy: 'kran', kran: 'staket', rutsch: 'ja', ritning: 0 } },
  // ---- lekplatsen ----
  { id: '32', d: 1.6 + L('32') + GLES, plats: 'Kameran glider ut', malin: [M('32', 1.6)], ljud: [['tindra/tindra-3', 0.1, 0.5]], ljudtext: 'tindra-3',
    bild: 'Sandlådan och rutschkanan står där ritningen var. Kameran glider ut till hela lekplatsen', s: { vy: 'hel', leo: hund('glad', UTANFOR) } },
  { id: '33', d: 1.8 + L('33') + 1.4, plats: 'Rutschkanan', malin: [M('33', 1.8)], ljud: [V('ja', 0.3 + 1.8 + L('33'))], ljudtext: 'vov-ja',
    bild: 'Hunden klättrar upp på stegen, sätter sig, ansats', s: { vy: 'ritning', leo: hund('star', [0, 0], 0.12) } },
  { id: '34', d: 1.0 + L('34') + 0.8, plats: 'Rutschkanan och sandlådan', malin: [M('34', 1.0)], ljud: [['wiii/wiii-1', 0.1, 0.5], ['sand/sand-3', 1.0 + SANDEN, 0.55]], ljudtext: 'wiii-1, sand-3',
    bild: 'Han åker ner, flyger ett litet skutt från kanans slut och landar i sandlådan, bakom kanten, sanden stänker', s: { vy: 'rutsch', leo: hund('glad', [-0.42, 0.095], 0.04) } },
  { id: '35', d: 2.2, plats: 'Sandlådan', ljud: [V('fniss2', 0.6)], ljudtext: 'vov-fniss', bild: 'Paus 1 s. Hunden fnissar och viftar med tassarna i sanden', s: { leo: hund('hej', [-0.42, 0.095], 0.04) } },
  { id: '36', d: 0.4 + L('36') + GLES, plats: 'Staketet, kameran åker förbi', malin: [M('36', 0.4)], ljud: [[TUT.grav, 0.4 + TAL[0], 0.45], [TUT.gaffel, 0.4 + TAL[1] + 0.15, 0.45], [TUT.tipp, 0.4 + TAL[2] + 0.2, 0.45], [TUT.kran, 0.4 + TAL[3] + 0.25, 0.45]],
    ljudtext: 'leksakstut × 4', bild: 'Fordonen vid staketet tutar en gång var. Varje fordon studsar på sitt tal, siffrorna 1–4', s: { vy: 'staket', siffror: 4 } },
  { id: '37', d: 0.6 + L('37') + GLES, plats: 'Helbild', malin: [M('37', 0.6)], ljudtext: '–', bild: 'Allt i solen', s: { vy: 'hel', siffror: 0 } },
  { id: '38', d: 1.6 + L('38') + 1.9, plats: 'Hunden, halvbild', malin: [M('38', 1.6)], ljud: [V('prat2', 0.3, 0.75), V('ja', 1.6 + L('38') + 0.2)], ljudtext: 'vov-babbel, vov-ja',
    bild: '✱ Hunden pratar **först** och pekar på stegen. *Pausen:* nick och "ja"', s: { vy: 'halv', leo: hund('hej', [-0.42, 0.095], 0.04) } },
  { id: '39', d: 0.3 + L('39') + 1.4, plats: 'Hunden skuttar', malin: [M('39', 0.3)], ljud: [V('glad', 0.3 + L('39') + 0.1), ['hopp-mjuk/hopp-mjuk-2', 0.3 + L('39') + 0.5, 0.4]], ljudtext: 'vov-pip, hopp-mjuk',
    bild: 'Hunden skuttar mot stegen', s: { leo: hund('ga', UTANFOR) } },
  { id: '40', d: 0.5 + L('40') + 0.8, plats: 'Kameran glider ut', malin: [M('40', 0.5)], ljudtext: '–', bild: 'Hela uppslaget', s: { vy: 'ut', leo: hund('star', [0, 0], 0.12) } },
  { id: '41', d: 0.3 + L('41') + 1.2, plats: 'Staketet', malin: [M('41', 0.3)], ljud: HEJDA.map((o, i) => [Object.values(TUT)[i], 0.3 + o + 0.4, 0.4]), ljudtext: 'leksakstut × 4',
    bild: 'Grävskopan nickar med skopan, gaffeltrucken hissar gafflarna, lastbilen lyfter flaket lite, kranen svänger kroken. Ett fordon i taget', s: { vy: 'staket' } },
  { id: '42', d: 0.6 + L('42') + 2.4, plats: 'Hunden på rutschkanan', malin: [M('42', 0.6)], ljud: [V('hejda', 0.6 + L('42') + 0.2, 0.8)], ljudtext: 'vov-hejda',
    bild: 'Hunden vinkar från toppen av rutschkanan', s: { vy: 'ritning', leo: hund('hej', [0, 0], 0.12) } },
  { id: '43', d: 2.6, plats: 'Kritringen', ljud: [['glimt/glimt-1', 0.2, 0.25]], ljudtext: 'glimt, musik E', bild: 'Hunden vinkar kvar på rutschkanan, kritringen sluter sig mjukt runt honom, till svart' },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
