// Räkna-short 01 Snögubbens knappar: raderna (manus.md). Längderna kommer ur röstfilerna (tider.json), ingen längd skrivs för hand.
// Läses av scen.js med rader() ur popupbok/uppslag.js. d = radens längd i s, malin = [[filens nr i ROST, s in i raden]],
// ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, volym]]. Bara i webbläsaren (top-level await fetch).
export const TITEL = 'Snögubbens knappar';
export const ROSTMAPP = 'rakna-snogubbens-knappar';
export const MATTA = ['vinterljud/vinterljud-2', 0.22];

const TJ = await (await fetch('/assets/ljud/roster/rakna-snogubbens-knappar/tider.json')).json();
export const ROST = [
  ['01-inga-knappar', 'Oj! Snögubben har inga knappar.'], ['02-ett', 'Ett.'], ['03-tva', 'Två.'], ['04-tre', 'Tre.'], ['05-fyra', 'Fyra.'],
  ['06-fem', 'Fem.'], ['07-fem-knappar', 'Fem knappar!'], ['08-ramlade-av', 'Hoppsan! En knapp ramlade av.'], ['09-hur-manga-nu', 'Hur många knappar nu?'],
  ['10-ett-till-fyra', 'Ett, två, tre, fyra.'], ['11-fyra-knappar', 'Fyra knappar!'], ['12-var-ar-knappen', 'Var är knappen?'],
  ['13-dar-ar-den', 'Där är den!'], ['14-fem-fem-knappar', 'Fem! Fem knappar!'], ['15-hej-da-snogubben', 'Hej då, snögubben!'],
  // tagning 2 (Sanna 5/12: längre intro, och fem fåglar som räknas)
  ['16-hej-kaninen', 'Hej kaninen!'], ['17-gjort-snogubbe', 'Har du gjort en snögubbe?'], ['18-vad-fin', 'Vad fin!'], ['19-vad-sa-du', 'Vad sa du?'],
  ['20-satta-pa-knappar', 'Ska du sätta på knappar nu?'], ['21-bra-ide', 'Ja, bra idé!'], ['22-titta-faglar', 'Titta! Fåglar!'], ['23-fem-faglar', 'Fem fåglar!'],
  // rost-3.txt (Sanna 5/12: fråga kaninen hur många knappar, hej då till kaninen och fåglarna; snöflingorna togs bort igen, "not very clear"), en fil per replik (eleven-repliker.py)
  ['24-hur-manga-ska', 'Hur många knappar ska snögubben få?'],
  ['25-hej-da-kaninen-faglarna', 'Hej då, kaninen! Hej då, fåglarna!'],
  // rost-4.txt (Sanna 5/12, idéerna 1–6 och 8: gissa fåglarna, "Och en till" före femte knappen)
  ['26-hur-manga-faglar', 'Hur många fåglar?'], ['27-och-en-till', 'Och en till …'],
].map(([f, text]) => [f, TJ[f].d, text]);
// orden i tagningarna (whisper): när varje räkneord börjar i sin fil
export const ORD = { fem: TJ['14-fem-fem-knappar'].ord[0][1] };   // fil 10 ("Ett, två, tre, fyra." i en tagning) används inte längre: omräkningen går ord för ord
const L = n => ROST[n - 1][1], LUFT = 0.6;

// Tiderna inne i raderna (s från radens början), som scen.js också läser
export const RITA = { b0: 0.5, per: 1.2, glid: 0.25, ring: 0.5, fyll: 0.3, ord: 0.4 };   // kritan: knapp i börjar glida dit b0 + i · per
const ritOrd = i => RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + RITA.ord;          // räkneordet 0,4 s efter att fyllningen börjar
export const HOPP = { skutt: [0.55, 1.2], in: 1.6, plopp: 2.05, land: 2.5, ut: 3.1, rull: 4.6, upp: 4.95 };   // rad hopp: två skutt (0,4 s); på andra landningen (in) klipp till magen, knappen vickar och ploppar av, klipp ut (ut) till kaninen
export const IGEN = { in: 1.6, still: 2.7 };   // rad igen: samma två skutt, klipp till magen på andra landningen, knappen vickar … och sitter kvar
export const GISS = 4.0;                                                                 // gisspausen efter "Hur många knappar nu?"
export const SOK = { skimmer: 1.5, paus: 2.5 };                                          // "Var är knappen?": paus 2,5 s, knappen skimrar 1,5 s in i pausen
const OCH = 8.3;   // "Och en till …" när kaninen står vid snögubben igen, räknaren slår upp 4 vid 7,9
export const DAR = { malin: 0.5, ga1: [1.2, 3.4], plock: [3.5, 2.0], ga2: [5.55, 7.75], fyra: 7.9, och: OCH, satt: [OCH, OCH + L(27) + 0.15, OCH + L(27) + 0.55] };   // gå, plocka (start, längd), gå tillbaka, sätt dit (sträck, flyg, sitter)
const KLAPP = 0.2;   // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s in
// fåglarna: fyra flyger in och landar i trädet (0–2,0 s), "Titta! Fåglar!", räknas där de sitter med samma räkneord som knapparna (02–06), en i sekunden, "Fem fåglar!"
// "Hur många fåglar?" och en gisspaus (GISS) innan de räknas
const FT = { titta: 2.4 }; FT.hur = FT.titta + L(22) + 0.6; FT.pip = FT.hur + L(26) + 2.0; FT.c0 = FT.hur + L(26) + GISS; FT.per = 1.0; FT.fem = FT.c0 + 4 * FT.per + L(6) + 0.45;
const HEJ = 1.6, HEJ2 = HEJ + L(15) + 0.5;   // kaninen fnissar först (0,15), "Hej då, snögubben!" 1,6 s in   // "Hej då, kaninen! Hej då, fåglarna!" efter "Hej då, snögubben!"
export { FT, HEJ2 };

export const RADER = [
  { id: 'oppna', d: 2.6, ljud: [['prassel-tyg/prassel-tyg-1', 0.3], ['pop/pop-1', 1.0, 0.5], ['pop/pop-2', 1.65, 0.5]],
    bild: 'Den stängda blå boken uppifrån. Pärmen slås upp på 0,4 s, korten reser sig, kameran glider ner till snögubben och kaninen' },
  { id: 'hej', d: 0.6 + L(16) + 1.5, malin: [[16, 0.6]], ljud: [['kanin-ny/kanin-ny-hej-1', 0.6 + L(16) + 0.15]],
    bild: 'Halvbild. Kaninen vinkar mot oss. Malin hälsar, kaninen svarar hej' },
  { id: 'gjort', d: 0.3 + L(17) + 1.6, malin: [[17, 0.3]], ljud: [['kanin-ny/kanin-ny-ja-1', 0.3 + L(17) + 0.2], ['landa-mjuk/landa-mjuk-1', 0.3 + L(17) + 0.5, 0.35]],
    bild: 'Kaninen visar snögubben med en arm och gör ett litet stolt skutt: ja!' },
  { id: 'fin', d: 0.2 + L(18) + 1.5, malin: [[18, 0.2]], ljud: [['kanin-ny/kanin-ny-fniss-2', 0.2 + L(18) + 0.15]],
    bild: 'Kaninen blir stolt och fnissar, snögubben blinkar' },
  { id: 'inga', d: 0.7 + L(1) + LUFT, malin: [[1, 0.7]],
    bild: 'Halvbild. Kaninen tittar på snögubbens mage och pekar med en arm' },
  { id: 'prat', d: 1.55 + L(19) + 0.6 + L(20) + 0.3, malin: [[19, 1.55], [20, 1.55 + L(19) + 0.6]], ljud: [['kanin-ny/kanin-ny-fragande-1', 0.15]],
    bild: 'Kaninen pratar (pip och gungar) och pekar på snögubbens mage. Malin: "Vad sa du?" … "Ska du sätta på knappar nu?"' },
  { id: 'bra', d: 1.5 + L(21) + 0.4, malin: [[21, 1.5]], ljud: [['kanin-ny/kanin-ny-ja-2', 0.1], ['landa-mjuk/landa-mjuk-2', 0.55, 0.35], ['landa-mjuk/landa-mjuk-3', 0.95, 0.35]],
    bild: 'Kaninen svarar ja och gör två glada skutt. Malin: "Ja, bra idé!"' },
  { id: 'hurmanga', d: 0.2 + L(24) + 0.9, malin: [[24, 0.2]], ljud: [['kanin-ny/kanin-ny-mmm-3', 0.2 + L(24) + 0.2]],
    bild: 'Malin: "Hur många knappar ska snögubben få?" Kaninen lutar huvudet, tittar på snögubbens mage och funderar: mmm. Kritan kommer in under mmm' },
  { id: 'rita', d: ritOrd(4) + L(6) + 0.25, malin: [0, 1, 2, 3, 4].map(i => [2 + i, ritOrd(i)]),
    ljud: [0, 1, 2, 3, 4].map(i => [`glimt/glimt-${i % 2 + 1}`, RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + 0.05, 0.45]),
    bild: 'Kameran glider in till magen (närbild på knapparna). Kritan ritar fem svarta knappar uppifrån och ner, ett räkneord per knapp' },
  { id: 'fem', d: 0.5 + L(7) + LUFT, malin: [[7, 0.5]], ljud: [['tindra/tindra-1', 0.3]],
    bild: 'Kritan flyger ut. Alla fem knapparna studsar och glimtar' },
  { id: 'hopp', d: HOPP.upp + 1.0, ljud: [['kanin-ny/kanin-ny-fortjust-1', 0.3], ['landa-mjuk/landa-mjuk-1', HOPP.skutt[0] + 0.4, 0.5], ['landa-mjuk/landa-mjuk-2', HOPP.skutt[1] + 0.4, 0.5],
      ['plopp/plopp-1', HOPP.plopp], ['pop/pop-3', HOPP.land, 0.35], ['rull/rull-1', HOPP.land + 0.05, 0.6], ['kanin-ny/kanin-ny-fragande-2', HOPP.ut + 0.1], ['pop/pop-4', HOPP.upp - 0.05, 0.4]],
    bild: 'Snögubben och kaninen. Kaninen laddar och gör två glada skutt, den nedersta knappen vickar. Klipp till magen: knappen vickar mer och ploppar av, ut ur bild. Klipp tillbaka: snögubben med stora ögon och armarna upp, kaninen följer knappen som rullar framför den och hoppar upp på snöhögen. 1 s utan ord' },
  { id: 'hoppsan', d: 0.3 + L(8) + LUFT, malin: [[8, 0.3]],
    bild: 'Samma. Kaninen tittar på tomrummet på magen' },
  { id: 'gissa', d: 0.4 + L(9) + GISS, malin: [[9, 0.4]],
    bild: 'Klipp till magen: fyra knappar och tomrummet. Gisspaus 4 s, knapparna gungar svagt' },
  { id: 'fyra', d: 3 + L(5) + 0.45 + L(11) + 0.7, malin: [[2, 0], [3, 1], [4, 2], [5, 3], [11, 3 + L(5) + 0.45]],   // ett ord i sekunden, som fåglarna
    ljud: [...[0, 1, 2, 3].map(i => [`glimt/glimt-${i % 2 + 1}`, i + 0.05, 0.35]), ['tindra/tindra-2', 3 + L(5) + 0.45 + 0.25, 0.8]],
    bild: 'Samma. Varje knapp studsar på sitt ord, sedan alla fyra' },
  { id: 'var', d: 0.3 + L(12) + SOK.paus, malin: [[12, 0.3]], ljud: [['glimt/glimt-2', 0.3 + L(12) + SOK.skimmer, 0.7]],
    bild: 'Kaninen och snöhögen. Kaninen ser sig om, knappen på högen skimrar' },
  { id: 'dar', d: DAR.satt[2] + 0.5, malin: [[13, DAR.malin], [27, DAR.och]], ljud: [['kanin-ny/kanin-ny-ja-1', DAR.malin + L(13) + 0.05], ['glimt/glimt-1', DAR.fyra, 0.35], ['pop/pop-1', DAR.satt[2], 0.6]],   // inget förtjust pip här: det hamnade under "Fem! Fem knappar!"; kaninen fnissar efter repliken i fem2
    bild: 'Kaninen går dit, böjer sig, tar knappen i tassen och går tillbaka. Räknaren visar 4. "Och en till …": kaninen sträcker fram knappen och sätter den på plats' },
  { id: 'fem2', d: 0.4 + L(14) + 1.5, malin: [[14, 0.4]],
    ljud: [['tindra/tindra-3', 0.4 + ORD.fem, 0.8], ...[1.0, 1.5, 2.0].map((k, i) => [`klapp/klapp-${i % 2 + 1}`, KLAPP + k, 0.6]), ['kanin-ny/kanin-ny-fniss-1', 0.4 + L(14) + 0.3]],
    bild: 'Halvbild. Den femte knappen studsar och klistermärket 5 slås upp på "Fem!". Snögubben blinkar, kaninen klappar' },
  { id: 'faglar', d: FT.fem + L(23) + 0.9, malin: [[22, FT.titta], [26, FT.hur], ...[2, 3, 4, 5, 6].map((n, i) => [n, FT.c0 + i * FT.per]), [23, FT.fem]],
    ljud: [['vingflax/vingflax-1', 0.05, 0.4], ['vingflax/vingflax-2', 0.8, 0.3], ['fagel-pip/fagel-pip-1', 1.5, 0.35], ['fagel-pip/fagel-pip-2', FT.pip, 0.3],
      ...[0, 1, 2, 3, 4].map(i => [`glimt/glimt-${i % 2 + 1}`, FT.c0 + i * FT.per + 0.05, 0.35]), ['tindra/tindra-1', FT.fem + 0.2, 0.8]],
    bild: 'Klipp till trädet. Fyra fåglar flyger in och landar på grenarna bredvid den blå. "Titta! Fåglar!" "Hur många fåglar?" Gisspaus 4 s (den blå piper). Malin räknar dem, var och en hoppar på sitt ord. "Fem fåglar!"' },
  { id: 'igen', d: 3.3, ljud: [['kanin-ny/kanin-ny-fortjust-2', 0.1], ['landa-mjuk/landa-mjuk-1', HOPP.skutt[0] + 0.4, 0.5], ['landa-mjuk/landa-mjuk-2', HOPP.skutt[1] + 0.4, 0.5]],
    bild: 'Klipp till snögubben och kaninen. Kaninen gör samma två glada skutt. Klipp till magen: den nedersta knappen vickar … saktar in … och sitter kvar. Snögubbens armar åker upp lite och ner igen' },
  { id: 'hejda', d: HEJ2 + L(25) + 1.6, malin: [[15, HEJ], [25, HEJ2]],
    ljud: [['kanin-ny/kanin-ny-fniss-3', 0.15], ['vingflax/vingflax-3', HEJ2 + 0.55 * L(25), 0.35], ['fagel-pip/fagel-pip-2', HEJ2 + 0.75 * L(25), 0.3], ['kanin-ny/kanin-ny-hej-2', HEJ2 + L(25) + 0.15]],
    bild: 'Hela bilden: snögubben, kaninen och fåglarna i trädet. Kaninen fnissar, snögubben blinkar. Kaninen vinkar hej då, fåglarna viftar med vingarna och kaninen svarar hej då' },
  { id: 'stang', d: 2.8, ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-3', 1.3]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran åker upp till den stängda boken uppifrån: samma bild som den första' },
].map(r => ({ malin: [], ljud: [], s: {}, ...r }));
export { KLAPP };
