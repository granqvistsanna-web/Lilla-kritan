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
].map(([f, text]) => [f, TJ[f].d, text]);
// orden i tagningarna (whisper): när varje räkneord börjar i sin fil
export const ORD = { fyra: TJ['10-ett-till-fyra'].ord.map(o => o[1]), fem: TJ['14-fem-fem-knappar'].ord[0][1] };
const L = n => ROST[n - 1][1], LUFT = 0.6;

// Tiderna inne i raderna (s från radens början), som scen.js också läser
export const RITA = { b0: 0.9, per: 1.2, glid: 0.25, ring: 0.5, fyll: 0.3, ord: 0.4 };   // kritan: knapp i börjar glida dit b0 + i · per
const ritOrd = i => RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + RITA.ord;          // räkneordet 0,4 s efter att fyllningen börjar
export const HOPP = { skutt: [0.55, 1.2], plopp: 1.6, land: 2.05, rull: 3.35, upp: 3.7 };   // rad hopp: två skutt (0,4 s), knappen ploppar av på andra landningen
export const GISS = 4.0;                                                                 // gisspausen efter "Hur många knappar nu?"
export const SOK = { skimmer: 1.5, paus: 2.5 };                                          // "Var är knappen?": paus 2,5 s, knappen skimrar 1,5 s in i pausen
export const DAR = { malin: 0.5, ga1: [1.4, 2.9], plock: [3.0, 2.0], ga2: [5.05, 6.65], satt: [6.6, 7.0, 7.4] };   // gå, plocka (start, längd), gå tillbaka, sätt dit (sträck, flyg, sitter)
const KLAPP = 0.2;                                                                       // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s in

export const RADER = [
  { id: 'oppna', d: 2.6, ljud: [['prassel-tyg/prassel-tyg-1', 0.3], ['pop/pop-1', 1.0, 0.5], ['pop/pop-2', 1.65, 0.5]],
    bild: 'Den stängda blå boken uppifrån. Pärmen slås upp på 0,4 s, korten reser sig, kameran glider ner till snögubben och kaninen' },
  { id: 'inga', d: 0.7 + L(1) + LUFT, malin: [[1, 0.7]], ljud: [['kanin-ny/kanin-ny-fragande-1', 0.35]],
    bild: 'Halvbild. Kaninen tittar på snögubbens mage och pekar med en arm' },
  { id: 'rita', d: ritOrd(4) + L(6) + 0.25, malin: [0, 1, 2, 3, 4].map(i => [2 + i, ritOrd(i)]),
    ljud: [0, 1, 2, 3, 4].map(i => [`glimt/glimt-${i % 2 + 1}`, RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + 0.05, 0.45]),
    bild: 'Närbild på snögubben. Kritan ritar fem svarta knappar uppifrån och ner, ett räkneord per knapp' },
  { id: 'fem', d: 0.5 + L(7) + LUFT, malin: [[7, 0.5]], ljud: [['tindra/tindra-1', 0.3]],
    bild: 'Kritan flyger ut. Alla fem knapparna studsar och glimtar' },
  { id: 'hopp', d: HOPP.upp + 1.0, ljud: [['kanin-ny/kanin-ny-fortjust-1', 0.3], ['landa-mjuk/landa-mjuk-1', HOPP.skutt[0] + 0.4, 0.5], ['landa-mjuk/landa-mjuk-2', HOPP.skutt[1] + 0.4, 0.5],
      ['plopp/plopp-1', HOPP.plopp], ['kanin-ny/kanin-ny-fragande-2', HOPP.plopp + 0.35], ['pop/pop-3', HOPP.land, 0.35], ['rull/rull-1', HOPP.land + 0.05, 0.6], ['pop/pop-4', HOPP.upp - 0.05, 0.4]],
    bild: 'Halvbild. Kaninen laddar och gör två glada skutt. Den nedersta knappen ploppar av, rullar framför kaninen och hoppar upp på snöhögen. Stora ögon, 1 s utan ord' },
  { id: 'hoppsan', d: 0.3 + L(8) + LUFT, malin: [[8, 0.3]],
    bild: 'Samma. Kaninen tittar på tomrummet på magen' },
  { id: 'gissa', d: 0.4 + L(9) + GISS, malin: [[9, 0.4]],
    bild: 'Närbild på snögubben: fyra knappar och tomrummet. Gisspaus 4 s, knapparna gungar svagt' },
  { id: 'fyra', d: L(10) + LUFT + L(11) + 0.7, malin: [[10, 0], [11, L(10) + LUFT]],
    ljud: [...ORD.fyra.map((o, i) => [`glimt/glimt-${i % 2 + 1}`, o + 0.05, 0.35]), ['tindra/tindra-2', L(10) + LUFT + 0.25, 0.8]],
    bild: 'Samma. Varje knapp studsar på sitt ord, sedan alla fyra' },
  { id: 'var', d: 0.3 + L(12) + SOK.paus, malin: [[12, 0.3]], ljud: [['glimt/glimt-2', 0.3 + L(12) + SOK.skimmer, 0.7]],
    bild: 'Kaninen och snöhögen. Kaninen ser sig om, knappen på högen skimrar' },
  { id: 'dar', d: DAR.satt[2] + 0.5, malin: [[13, DAR.malin]], ljud: [['kanin-ny/kanin-ny-ja-1', 0.15], ['pop/pop-1', DAR.satt[2], 0.6], ['kanin-ny/kanin-ny-fortjust-2', DAR.satt[2] + 0.25]],
    bild: 'Kaninen går dit, böjer sig, tar knappen i tassen, går tillbaka och sätter den på plats' },
  { id: 'fem2', d: 0.4 + L(14) + 1.0, malin: [[14, 0.4]],
    ljud: [['tindra/tindra-3', 0.4 + ORD.fem, 0.8], ...[1.0, 1.5, 2.0].map((k, i) => [`klapp/klapp-${i % 2 + 1}`, KLAPP + k, 0.6]), ['kanin-ny/kanin-ny-fniss-1', 0.4 + L(14) + 0.3]],
    bild: 'Halvbild. Den femte knappen studsar och klistermärket 5 slås upp på "Fem!". Snögubben blinkar, kaninen klappar' },
  { id: 'hejda', d: 0.3 + L(15) + 1.0, malin: [[15, 0.3]], ljud: [['vingflax/vingflax-1', 0.1, 0.35], ['fagel-pip/fagel-pip-2', 1.9, 0.4], ['vingflax/vingflax-2', 2.3, 0.3]],
    bild: 'Kaninen vinkar hej då. Fem små fåglar flyger förbi ovanför (temat fem en gång till)' },
  { id: 'stang', d: 2.8, ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-3', 1.3]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran åker upp till den stängda boken uppifrån: samma bild som den första' },
].map(r => ({ malin: [], ljud: [], s: {}, ...r }));
export { KLAPP };
