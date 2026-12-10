// Storyboardens rader för 050 Kaninen bygger torn i snön: en stillbild per uppslag (manus.md, version 2). bygg.mjs räknar
// starttiderna (summan av d), ritar stillbilderna ur scen.html, skriver tabellen i storyboard.md, index.html och animatiken.
// (Förlaga: 048 storyboard/rader.mjs.) d = radens längd i s. malin = [[replikens nr i ../rost.txt, sekunder in i raden]].
// ljud = [[fil under assets/ljud/effekter/ utan .m4a, sekunder in i raden]]. musik: true = julkarolen ligger lågt under raden.
// Längderna är uppmätta på Malins klippta filer (tagning 1, 2026-11-22, assets/ljud/roster/kaninen-bygger-torn/).
import { readFileSync } from 'node:fs';

const HAR = new URL('./', import.meta.url).pathname;
const rader = readFileSync(HAR + '../rost.txt', 'utf8').trim().split('\n').map(l => l.match(/^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+?)(?:\s*\[[^\]]*\])?$/).slice(1));
const MATT = [1.66, 1.72, 1.85, 1.77, 2.08, 2.08, 2.53, 1.42, 1.75, 1.51, 2.32, 2.79, 1.93, 2.27, 4.03, 0.97, 1.62, 1.55, 3.75, 0.93,
  0.72, 2.46, 1.49, 2.16, 2.63, 1.72, 3.38, 3.71, 2.47, 2.67, 2.49, 1.97, 3.05, 1.37, 1.11, 5.71, 1.36, 4.49, 1.14, 2.66];
export const UPPSKATTAT = false;
// EN=1 (node) eller ?en (webbläsaren): engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-06 (som 041)
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const ROST = EN ? (await import('./rostdata-en.mjs')).ROST : rader.map(([namn, text], i) => [namn, text, MATT[i]]);   // [namn, text, längd]
export const L = n => ROST[n - 1][2];
// Ordtider inne i replikerna (s från replikens start; scenen läser bara ORD). fkv: fyll, klappa, vänd (19, 28); klapp: "klappa" i 22;
// spade: kritan börjar rita spaden och spaden fylls i 15 ("Och en spade!"); gran: "julgran" i 30; pling: ett, två, tre i 36;
// hopp: "Hopp, hopp!" i 38; kul: "Det är så kul" i 7 (kaninen nickar). Svenska: bråkdelarna av Malins repliker som förut.
const ORD_SV = { fkv: { 19: [0, L(19) * 0.4, L(19) * 0.85], 28: [0, L(28) * 0.4, L(28) * 0.85] }, klapp: L(22) * 0.6,
  spade: [L(15) * 0.075, L(15) * 0.49], gran: 1.8, pling: [0.5, 0.72, 0.92].map(k => L(36) * k), hopp: [3.4, 4.11], kul: 2.05 };
// Engelska: whisper (ord) + silencedetect −35 dB på Shannys filer i roster/kaninen-bygger-torn-en/, 2026-12-06 (ljudet börjar efter pausen).
// fkv: "Fill" 0,05, "pat" 0,98, hinken landar när "flip" (1,72) är sagt, 2,15 (bågen behöver ca 0,6 s efter klappen); 28 är samma fil.
// spade: "shovel" börjar 1,18 s in, så kritan ritar spaden från replikens början och den fylls 1,7 (direkt när ritandet, 1,6 s, är klart).
// hopp: 38 togs om med "Hop! … Hop!" (första tagningen hade orden 0,25 s isär, för tätt för två hopp).
const ORD_EN = { fkv: { 19: [0.05, 0.98, 2.15], 28: [0.05, 0.98, 2.15] }, klapp: 1.14, spade: [0.0, 1.7], gran: 1.55,
  pling: [1.85, 2.88, 3.81], hopp: [3.37, 4.13], kul: 2.2 };
export const ORD = EN ? ORD_EN : ORD_SV;

// Kaninens röst (kanin-ny, kanin-gullig) och ljuden. Siffran = tagningen.
const HEJ = 'kanin-gullig/kanin-hej-1', HEJDA = 'kanin-gullig/kanin-hejda-1', TACK = n => `kanin-tack/kanin-tack-${n}`;
const KN = (k, n) => `kanin-ny/kanin-ny-${k}-${n}`;
const RITA = n => `krita-ritar/krita-ritar-${n}`, GLITTER = n => `glitter/glitter-${n}`, TINDRA = n => `tindra/tindra-${n}`, PLING = n => `pling/pling-${n}`;
const HOPP = n => `hopp-mjuk/hopp-mjuk-${n}`, KLAPP = n => `klapp/klapp-${n}`, PUFF = n => `puff/puff-${n}`, DUNS = n => `sno-duns/sno-duns-${n}`;
const KNARR = n => `knarr-sno/knarr-sno-${n}`, BJALL = 'bjallror/bjallror-1';
const G = 0.7;   // GLES: extra luft på varje rad med en replik (receptet)
// "Fyll … klappa … vänd!" på orden: snöpuffen, klappen och dunsen vid ungefär 0, 40 och 85 % av repliken
const fkv = (r, n) => [[PUFF(1), r + ORD.fkv[n][0]], [KLAPP(1), r + ORD.fkv[n][1]], [DUNS(1), r + ORD.fkv[n][2]]];

export const RADER = [
  // --- Kritan ritar en spade (papperet). Julkalenderns ram (lucka 23) läggs utanpå av lucka.js ---
  { id: '01a', d: 7.0, plats: 'Papperet, helbild', malin: [[1, 0.6]], ljud: [[RITA(1), 0.3]], musik: true,
    bild: 'Kritan ritar spadens kontur (ytterkonturen, sedan öglan) i ett lugnt drag', ljudtext: 'kritan ritar, karolen lågt', ansikte: '–' },
  { id: '01b', d: L(2) + 4.0, plats: 'Papperet, helbild', malin: [[2, 0.0]], musik: true,
    bild: 'Konturen klar, kritan väntar bredvid och svajar: barnet gissar', ljudtext: 'tyst, karolen lågt', ansikte: '–' },
  { id: '01c', d: 0.6 + L(3) + 1.6, plats: 'Papperet → zoom in', malin: [[3, 0.6]], ljud: [[GLITTER(1), 0.1]], musik: true,
    bild: 'Spaden fylls i inifrån ("En spade!"). Zoom in i papperet, in i granstugans gård', ljudtext: '`glitter`', ansikte: '–' },

  // --- Hej, julafton i morgon ---
  { id: '1', d: 3.0 + L(4) + G + 1.0, plats: 'Granstugan, helbild', malin: [[4, 3.0]], musik: true,
    ljud: [...[1, 2, 3, 4, 5, 6, 7].map(n => [KNARR((n - 1) % 4 + 1), 0.3 + 0.347 * n]), [HEJ, 3.2 + L(4)]],   // feedback 22/11: går in (riggens gång), ett knarr per steg
    bild: 'Kaninen med halsduken går in från vänster, klipp till närbild, vinkar (armen bakom kroppen). Det snöar lätt', ljudtext: '`knarr-sno` per steg, kanin hej', ansikte: 'jätteglad' },
  // rad 2: skuttet (och dunset) 0,2 s in, inte 0,1: dunset slutar tvärt och låg 0,13 s efter klippet (qa-scen "röst tvärt vid klipp", julmixen 2026-12-09)
  { id: '2', d: 0.7 + L(5) + G + 0.4, plats: 'Helbild', malin: [[5, 0.7]], ljud: [[HOPP(4), 0.2], [KN('jippi', 1), 0.9 + L(5)]], musik: true,
    bild: 'Glatt skutt, öronen vippar. Malin när den landat', ljudtext: '`hopp-mjuk`, jippi', ansikte: 'jätteglad' },
  { id: '3', d: 0.4 + L(6) + G + 0.6, plats: 'Närbild', malin: [[6, 0.4]], ljud: [[KN('fortjust', 1), 0.6 + L(6)]], musik: true,
    bild: 'Kaninen tittar mot stugans tända fönster', ljudtext: 'förtjust', ansikte: 'glittriga ögon' },
  { id: '4', d: 0.3 + L(7) + G + 0.4, plats: 'Närbild', malin: [[7, 0.3]], ljud: [[KN('ja', 1), 0.1], [BJALL, 0.6]], musik: true,
    bild: 'Kaninen nickar två gånger', ljudtext: 'ja, `bjallror` lågt', ansikte: 'jätteglad' },
  { id: '5', d: 0.3 + L(8) + G + 1.0, plats: 'Halvbild', malin: [[8, 0.3]], ljud: [[KN('fragande', 1), 0.5 + L(8)]], musik: true,
    bild: 'Kaninen tittar på oss, öronen på sned', ljudtext: 'frågande', ansikte: 'nyfiken' },

  // --- Snö på nosen ---
  { id: '6', d: 0.5 + L(9) + G + 0.6, plats: 'Helbild', malin: [[9, 0.5]], ljud: [[KN('fortjust', 2), 0.7 + L(9)]],
    bild: 'Kaninen tittar upp mot flingorna', ljudtext: 'förtjust', ansikte: 'glad' },
  { id: '7', d: 1.4 + L(10) + G + 0.4, plats: 'Halvbild: kaninen och snöhögen', malin: [[10, 1.4]], ljud: [[KNARR(1), 0.2], [KNARR(2), 0.9], [KN('ja', 2), 1.6 + L(10)]],
    bild: 'Kaninen gräver i snöhögen med rak tass, två gånger. Malin efter första grävet', ljudtext: '`knarr-sno` × 2, ja', ansikte: 'koncentrerad' },
  { id: '8', d: 0.8 + L(11) + G + 0.6, plats: 'Halvbild', malin: [[11, 0.8]], ljud: [[PUFF(2), 0.1], [KN('fniss', 1), 1.0 + L(11)]],
    bild: 'En snöpuff yr rakt upp och landar som små vita prickar på nosen', ljudtext: '`puff`, fniss', ansikte: 'förvånad → fnissig' },
  { id: '9', d: 0.6 + L(12) + G + 0.6, plats: 'Närbild', malin: [[12, 0.6]], ljud: [[KN('trumpen', 1), 0.8 + L(12)]],
    bild: 'Kaninen blinkar, lutar huvudet lugnt, prickarna faller av en i taget', ljudtext: 'trumpen (kort)', ansikte: 'blinkar' },
  { id: '10', d: 0.3 + L(13) + G + 1.0, plats: 'Närbild', malin: [[13, 0.3]], ljud: [[KN('fragande', 2), 0.5 + L(13)]],
    bild: 'Kaninen tittar upp på oss', ljudtext: 'frågande', ansikte: 'nyfiken' },

  // --- Kritan ritar en hink och en spade ---
  { id: '11a', d: 0.3 + L(14) + 3.0, plats: 'Halvbild: snön bredvid kaninen', malin: [[14, 0.3]], ljud: [[RITA(2), 0.4]],
    bild: 'Kritan kommer in och ritar hinkens kontur på snön (tre drag). Gisspaus 3 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  // QA 26/11 (J23, Malin efter handlingen): spaden ritas 0,6–2,2 s och fylls 2,27 s, så att den står klar när Malin säger "spade" (ca 2,4 s in)
  { id: '11b', d: 0.3 + L(15) + G, plats: 'Halvbild', malin: [[15, 0.3]], ljud: [[GLITTER(1), 0.0], [RITA(3), 0.3 + ORD.spade[0]], [GLITTER(3), 0.3 + ORD.spade[1]]],
    bild: 'Hinken fylls i inifrån. På "Och en spade!" ritar kritan spaden bredvid, den fylls i', ljudtext: '`glitter`, kritan ritar', ansikte: 'glittriga ögon' },
  { id: '12', d: 0.4 + L(16) + G + 0.4, plats: 'Halvbild', malin: [[16, 0.4]], ljud: [[TACK(1), 0.6 + L(16)]],
    bild: 'Kaninen tittar upp mot kritan när den flyger ut', ljudtext: 'kanin tack', ansikte: 'glad' },
  { id: '13', d: 0.3 + L(17) + G + 0.4, plats: 'Halvbild', malin: [[17, 0.3]], ljud: [[KN('fortjust', 1), 0.5 + L(17)]],
    bild: 'Kaninen nickar', ljudtext: 'förtjust', ansikte: 'jätteglad' },

  // --- Första och andra tornet ---
  { id: '14', d: 0.8 + L(18) + G + 0.4, plats: 'Halvbild', malin: [[18, 0.8]], ljud: [[KN('jippi', 2), 1.0 + L(18)]],
    bild: 'Spaden glider till kaninens tass och sitter i tasspetsen', ljudtext: 'jippi', ansikte: 'ivrig' },
  { id: '15', d: 0.3 + L(19) + 0.8, plats: 'Halvbild: tornbygget', malin: [[19, 0.3]], ljud: fkv(0.3, 19),
    bild: 'Fyll (snöpuff i hinken), klappa (rak tass), vänd (hinken vänder sig själv i en båge och landar)', ljudtext: '`puff`, `klapp`, `sno-duns`', ansikte: 'koncentrerad' },
  { id: '16', d: 0.3 + L(20) + G + 0.6, plats: 'Halvbild', malin: [[20, 0.3]], ljud: [[GLITTER(2), 0.1], [HOPP(5), 0.4 + L(20)], [KN('fniss', 2), 0.7 + L(20)]],
    bild: 'Hinken lyfts, tornet står kvar, glitter. Glatt skutt', ljudtext: '`glitter`, skutt, fniss', ansikte: 'jätteglad' },
  { id: '17', d: 0.6 + L(21) + G, plats: 'Halvbild', malin: [[21, 0.6]], ljud: [[KN('ja', 3), 0.8 + L(21)]],
    bild: 'Kaninen fyller hinken igen bredvid första tornet', ljudtext: 'ja', ansikte: 'glad' },
  { id: '18', d: 0.3 + L(22) + 0.4, plats: 'Halvbild', malin: [[22, 0.3]], ljud: [[PUFF(1), 0.3], [KLAPP(2), 0.3 + ORD.klapp]],
    bild: 'Fyll, klappa: hinken står full och stilla', ljudtext: '`puff`, `klapp`', ansikte: 'koncentrerad' },
  { id: '19', d: 0.3 + L(23) + 4.6, plats: 'Närbild', malin: [[23, 0.3]],
    bild: 'Kaninen tittar på oss, hinken gungar lite. Paus 4 s: barnet säger "vänd!"', ljudtext: 'tyst, kaninen blinkar och andas', ansikte: 'nyfiken' },
  { id: '20', d: 0.2 + L(24) + G + 1.4, plats: 'Halvbild', malin: [[24, 0.2]], ljud: [[DUNS(2), 1.0], [GLITTER(4), 1.6], [KN('jippi', 1), 2.7]],   // feedback 22/11: hinken vänder i en båge (0,1–1,0), lyfts av (1,35), tillbaka till kaninen
    bild: 'Hinken vänder sig på "Vänd!". Andra tornet tätt bredvid det första', ljudtext: '`sno-duns`, `glitter`, jippi', ansikte: 'jätteglad' },

  // --- Tittut ---
  { id: '21', d: 1.4 + L(25) + 3.0, plats: 'Helbild', malin: [[25, 1.4]], ljud: [[HOPP(6), 0.2]],
    bild: 'Kaninen hoppar bakom tornen, bara öronspetsarna syns i glipan. Paus 3 s, öronen vippar', ljudtext: '`hopp-mjuk`', ansikte: '–' },
  { id: '22', d: 0.5 + L(26) + G + 0.6, plats: 'Helbild', malin: [[26, 0.5]], ljud: [[HOPP(1), 0.0], [KN('fniss', 3), 0.7 + L(26)]],
    bild: 'Kaninen hoppar fram vid sidan', ljudtext: '`hopp-mjuk`, fniss', ansikte: 'jätteglad' },

  // --- Tredje tornet högst upp, julgransdrömmen, snölyktan ---
  { id: '23', d: 0.3 + L(27) + G + 0.6, plats: 'Halvbild', malin: [[27, 0.3]], ljud: [[KN('fragande', 1), 0.5 + L(27)]],
    bild: 'Kaninen tittar upp, ovanför tornen', ljudtext: 'frågande', ansikte: 'nyfiken' },
  { id: '24', d: 0.3 + L(28) + 1.0, plats: 'Halvbild', malin: [[28, 0.3]], ljud: fkv(0.3, 28),
    bild: 'Fyll, klappa, vänd: hinken vänder sig i en högre båge och landar ovanpå båda tornen', ljudtext: '`puff`, `klapp`, `sno-duns`', ansikte: 'koncentrerad' },
  // Sanna 27/11 (QA J23): detalj på tornen när hinken landar högst upp, sedan närbild på kaninens reaktion (+0,6 s)
  { id: '25', d: 0.5 + L(29) + G + 1.0, plats: 'Detalj: tornen → närbild: kaninen', malin: [[29, 0.5]], ljud: [[GLITTER(1), 0.2], [KN('fortjust', 2), 0.5 + L(29) + 0.5]],
    bild: 'Tre torn i en trekant, glipan mellan de två nedre under det översta', ljudtext: '`glitter`, förvånad min', ansikte: 'förvånad' },
  // QA 27/11 (J23, Bilden på orden): drömmen tänds på "julgran" (1,8 s in i repliken), Malin direkt efter tornet, kortare tyst slut
  { id: '25b', d: 0.6 + L(30) + 2.3, plats: 'Närbild → helbild', malin: [[30, 0.6]], ljud: [[TINDRA(3), 0.6 + ORD.gran], [KN('mmm', 1), 0.8 + L(30)]],
    bild: 'Kaninens dröm: tornen tonar mjukt över i en stor pyntad julgran med drömsken, står kvar 2 s, tonar tillbaka', ljudtext: '`tindra`, mmm', ansikte: 'glittriga ögon' },
  { id: '26', d: 0.3 + L(31) + 1.4, plats: 'Halvbild: glipan', malin: [[31, 0.3]], ljud: [[RITA(4), 0.4]],
    bild: 'Kritan kommer in och ritar ljusets kontur i glipan mellan tornen', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '27', d: 0.3 + L(32) + 3.0, plats: 'Närbild: glipan', malin: [[32, 0.3]],
    bild: 'Konturen står klar, kaninen tittar in. Gisspaus 3 s', ljudtext: 'tyst, kaninen blinkar och andas', ansikte: 'nyfiken' },
  { id: '28', d: 0.6 + L(33) + G, plats: 'Närbild: glipan', malin: [[33, 0.6]], ljud: [[GLITTER(2), 0.0], [TINDRA(4), 0.3]],
    bild: 'Ljuset fylls i, lågan tänds, ett varmt gult sken sprider sig i snön', ljudtext: '`glitter`, `tindra`', ansikte: '–' },
  { id: '29', d: 0.6 + L(34) + G + 0.6, plats: 'Helbild', malin: [[34, 0.6]], ljud: [[HOPP(2), 0.0], [KN('jippi', 2), 0.8 + L(34)]],
    bild: 'Lyktan lyser, stugans fönster lyser bakom, kaninen gör ett glatt skutt', ljudtext: '`hopp-mjuk`, jippi', ansikte: 'jätteglad' },
  { id: '30', d: 0.4 + L(35) + G + 0.4, plats: 'Halvbild', malin: [[35, 0.4]], ljud: [[TACK(2), 0.6 + L(35)]],
    bild: 'Kaninen tittar upp mot kritan när den flyger ut', ljudtext: 'kanin tack', ansikte: 'glad' },
  { id: '31', d: 0.3 + L(36) + G + 0.4, plats: 'Helbild', malin: [[36, 0.3]],
    ljud: [[PLING(1), 0.3 + ORD.pling[0]], [PLING(2), 0.3 + ORD.pling[1]], [PLING(3), 0.3 + ORD.pling[2]]],
    bild: 'Ett torn i taget glimtar på "Ett … två … tre!"', ljudtext: '`pling` × 3', ansikte: 'glad' },
  { id: '32', d: 0.6 + L(37) + G + 1.0, plats: 'Närbild: lyktan och fönstret', malin: [[37, 0.6]], ljud: [[BJALL, 0.3]], musik: true,
    bild: 'Lyktan lyser, stugans tända fönster bakom', ljudtext: '`bjallror` lågt', ansikte: '–' },

  // --- Lek och hej då ---
  { id: '33', d: 2.6 + L(38) + G + 0.6, plats: 'Helbild', malin: [[38, 2.6]], ljud: [[HOPP(3), 0.3], [HOPP(4), 1.1], [HOPP(5), 1.9], [KN('fniss', 4), 2.8 + L(38)]], musik: true,
    bild: 'Karolen kommer upp. Kaninen hoppar bakom lyktan och fram på andra sidan', ljudtext: '`hopp-mjuk`, fniss', ansikte: 'jätteglad' },
  { id: '34', d: 0.4 + L(39) + G, plats: 'Halvbild', malin: [[39, 0.4]], ljud: [[HEJDA, 0.6 + L(39)]], musik: true,
    bild: 'Kaninen vinkar (armen bakom kroppen)', ljudtext: 'kanin hej då', ansikte: 'jätteglad' },
  { id: '35', d: 0.3 + L(40) + 1.0, plats: 'Halvbild', malin: [[40, 0.3]], musik: true,
    bild: 'Samma, vinkar klart', ljudtext: '–', ansikte: 'glad' },
  { id: '36', d: 2.5, plats: 'Helbild', musik: true,
    bild: 'Kritirisen runt kaninen och den lysande lyktan', ljudtext: 'karolen tonar ut', ansikte: 'glad' },
];

// Engelska (2026-12-06): "Hopp, hopp!" i rad 33 har två hopp på orden. På svenska ligger de bara i scener/rader.json (feedback J23 3:02,
// inlagda där för hand), så här bara för EN. Engelsk hej och hej då byts i scenen (EN_LJUD i index.html).
if (EN) { const r = RADER.find(x => x.id === '33'); r.ljud.splice(3, 0, [HOPP(1), 2.6 + ORD.hopp[0]], [HOPP(6), 2.6 + ORD.hopp[1]]); }

// Engelska pauser (Sanna 4/12): Shanny är snabbare än Malin och rösten saktas aldrig ner (minnet malin-taltempo). I stället PAUS_EN
// efter varje rad med en replik och ett reaktionsslag SLAG_EN (s) efter frågor och händelser, i slutet av raden, så att kaninens svar
// hinner synas. Inte i ritintrot, när kritan ritar (11a, 26) och inte i rader som redan har en lång paus för barnet (19, 21, 27). Bara EN.
export const PAUS_EN = 0.6;
export const SLAG_EN = { '1': 0.4, '3': 0.6, '5': 0.6, '7': 0.4, '8': 0.6, '10': 0.6, '13': 0.4, '16': 0.6, '20': 0.6, '22': 0.6,
  '23': 0.4, '25': 0.6, '25b': 0.4, '28': 0.6, '29': 0.4, '31': 0.6, '33': 0.4 };
if (EN) for (const r of RADER) if (r.malin && !['01a', '01b', '01c', '11a', '26', '19', '21', '27'].includes(r.id)) r.d += PAUS_EN + (SLAG_EN[r.id] || 0);
