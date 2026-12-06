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
  // rost-5.txt (Sanna 6/12: mindre räkning, fågeln som är ensam och har ont i halsen), en fil per replik
  ['28-vem-ar-det', 'Oj, vem är det?'], ['29-hej-fageln', 'Hej, fågeln!'], ['30-ar-fageln-ledsen', 'Är fågeln ledsen?'],
  ['31-fageln-ar-ensam', 'Fågeln är ensam. Den vill ha sin familj.'], ['32-ska-du-ropa', 'Ska du ropa på dem?'], ['33-ont-i-halsen', 'Oj! Fågeln har ont i halsen.'],
  ['34-later-som-en-kanin', 'Det låter som en kanin!'], ['35-kritan-ritar-pipa', 'Kritan ritar en pipa!'], ['36-later-som-en-fagel', 'Pip-pip! Den låter som en fågel!'],
  ['37-nagon-svarar', 'Oj! Någon svarar!'], ['38-dar-kommer-en', 'Där kommer en fågel!'], ['39-en-till', 'En till!'], ['40-hela-familjen', 'Hela familjen!'],
  ['41-inte-ensam', 'Nu är fågeln inte ensam.'],
  // rost-6.txt (Sanna 6/12: kaninen kommer på knapparna, fågeln kan inte pipa, kompisar, fåglarna räknas), en fil per replik
  ['42-rod-halsduk', 'Snögubben har en röd halsduk.'], ['43-tva-armar', 'Och två armar.'], ['44-morot-nasa', 'En morot till näsa.'], ['45-tva-ogon', 'Och två ögon.'],
  ['46-vad-saknas', 'Vad saknas?'], ['47-knappar-av-stenar', 'Just det! Knappar av stenar.'], ['48-sen-ar-den-klar', 'Sen är snögubben klar.'],
  ['49-fem-ja-fem', 'Fem? Ja, fem knappar!'], ['50-ensam-kompisar', 'Fågeln är ensam. Den vill ha sina kompisar.'], ['51-kan-inte-pipa', 'Oj! Fågeln kan inte pipa.'],
  ['52-ont-i-halsen', 'Den har ont i halsen.'], ['53-lata-som-fagel', 'Kan kaninen låta som en fågel?'], ['54-dar-kommer-kompisarna', 'Där kommer kompisarna!'],
].map(([f, text]) => [f, TJ[f].d, text]);
const L = n => ROST[n - 1][1], LUFT = 0.6;

// Omgång 5 (Sanna 6/12: "too much focus on counting … add more plot lines"): knapparna räknas en gång, sedan fågelns berättelse.
// Omgång 6 (Sanna 6/12): Malin går igenom snögubben, kaninen kommer på knapparna och föreslår fem, fågeln kan inte pipa, fåglarna räknas.
// har: en sak i taget, glimt på saken när den sägs (halsduken, armarna vickar, moroten, ögonen blinkar)
export const HAR = { m: [] }; { let x = 0.3; for (const n of [42, 43, 44, 45]) { HAR.m.push(x); x += L(n) + 0.45; } HAR.d = x + 0.15; }
// saknas: "Vad saknas?", kaninen funderar, pratar och pekar på magen, "Vad sa du?", "Just det! Knappar av stenar.", ja-skutt, "Sen är snögubben klar."
export const SAK = { m1: 0.3 }; SAK.prat = SAK.m1 + L(46) + 1.0; SAK.m2 = SAK.prat + 1.5; SAK.m3 = SAK.m2 + L(19) + 0.6; SAK.ja = SAK.m3 + L(47) + 0.15; SAK.m4 = SAK.ja + 1.1; SAK.d = SAK.m4 + L(48) + 0.4;
// hurmanga: "Hur många knappar ska snögubben få?", kaninen funderar (mmm), räcker upp tassen och svarar, "Fem? Ja, fem knappar!"
export const HUR = { m1: 0.3 }; HUR.mmm = HUR.m1 + L(24) + 0.2; HUR.tass = HUR.mmm + 1.2; HUR.m2 = HUR.tass + 1.1; HUR.d = HUR.m2 + L(49) + 0.3;
// Tiderna inne i raderna (s från radens början), som scen.js också läser
export const RITA = { b0: 0.5, per: 1.2, glid: 0.25, ring: 0.5, fyll: 0.3, ord: 0.4 };   // kritan: knapp i börjar glida dit b0 + i · per
const ritOrd = i => RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + RITA.ord;          // räkneordet 0,4 s efter att fyllningen börjar
// fagel: den lilla blå fågeln flyger in från vänster och landar på snögubbens vänstra pinnarm, piper svagt, "Oj, vem är det?", "Hej, fågeln!", kaninen vinkar och säger hej
export const FAG = { in: 0.2, land: 1.5, pip: 1.55, m1: 2.1 }; FAG.m2 = FAG.m1 + L(28) + 0.6; FAG.svar = FAG.m2 + L(29) + 0.15;
// ledsen: fågeln kryper ihop i närbild, "Är fågeln ledsen?", klipp till det tomma trädet på "Fågeln är ensam …"
export const LED = { m1: 0.8 }; LED.trad = LED.m1 + L(30) + 0.5; LED.m2 = LED.trad + 0.5;
// ropa: "Ska du ropa på dem?", fågeln sträcker på sig och öppnar näbben: bara ett hest krr; försöker igen, ännu mindre; "Oj! Fågeln kan inte pipa." "Den har ont i halsen."
export const ROP = { m1: 0.3 }; ROP.krr = ROP.m1 + L(32) + 0.6; ROP.krr2 = ROP.krr + 1.1 + 0.5; ROP.m2 = ROP.krr2 + 1.1 + 0.4; ROP.m3 = ROP.m2 + L(51) + 0.5;
// kanin: "Kan kaninen låta som en fågel?", kaninen tassen vid munnen, laddar och ropar (ett kaninljud), fågeln hoppar till, "Det låter som en kanin!", kaninen fnissar
export const KRP = { m0: 0.3 }; KRP.rop = KRP.m0 + L(53) + 0.8; KRP.m = KRP.rop + 1.45; KRP.fniss = KRP.m + L(34) + 0.15;
// pipa: kritan kommer och ritar en liten röd pipa bredvid kaninen, "Kritan ritar en pipa!" medan den ritas, kaninen tar den
export const PIP = { b: 0.5, glid: 0.25, rit: 1.3, fyll: 0.3 }; PIP.f0 = PIP.b + PIP.glid + PIP.rit; PIP.f1 = PIP.f0 + PIP.fyll; PIP.m = PIP.b + PIP.glid + 0.5; PIP.ta = PIP.f1 + 0.6;
// blasa: kaninen tar pipan till munnen och blåser pip-pip, fågeln piggnar till, "Pip-pip! Den låter som en fågel!"
export const BLA = { upp: 0.5, pip: [0.7, 1.25], piggna: 1.1 }; BLA.m = BLA.pip[1] + 0.5 + 0.45; BLA.ner = BLA.m + 0.4;
// svar: tyst en stund, ett pip långt borta, alla tittar mot trädet, "Oj! Någon svarar!"
export const SVR = { pip: 1.2 }; SVR.m = SVR.pip + 0.67 + 0.45;
// familj: klipp till trädet. Fyra fåglar landar en i taget (var och en piper när den landar), "Där kommer kompisarna!" efter den första;
// den blå flyger dit från snögubbens arm, sedan räknas alla fem, ett ord i sekunden med räknaren (Sanna 6/12), "Fem fåglar!" (alla hoppar)
export const FLYG = 1.3, FAM = { land: [] };
{ let land = 0.15 + FLYG; for (let j = 0; j < 4; j++) { FAM.land.push(land); land += j === 0 ? 0.55 + L(54) + 0.3 : 0.95; } }
FAM.m = FAM.land[0] + 0.55; FAM.bla0 = FAM.land[3] + 0.6; FAM.blaFlyg = 1.7; FAM.blaLand = FAM.bla0 + FAM.blaFlyg;
FAM.ord = [0, 1, 2, 3, 4].map(i => FAM.blaLand + 0.9 + 1.1 * i); FAM.fem = FAM.ord[4] + L(6) + 0.6;
// fira: alla firar: kaninen skuttar och klappar, fåglarna viftar, snögubben blinkar, "Nu är fågeln inte ensam."
export const FIR = { klapp: 0.6 }; FIR.m = FIR.klapp + 2.6;   // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s efter FIR.klapp
const HEJ = 1.6, HEJ2 = HEJ + L(15) + 0.5;   // kaninen fnissar först (0,15), "Hej då, snögubben!" 1,6 s in, "Hej då, kaninen! Hej då, fåglarna!" efter
export { HEJ2 };
const FPIP = j => `fagel-pip/fagel-pip-${[1, 2, 3, 6][j]}`;

export const RADER = [
  { id: 'oppna', d: 2.6, ljud: [['prassel-tyg/prassel-tyg-1', 0.3], ['pop/pop-1', 1.0, 0.5], ['pop/pop-2', 1.65, 0.5]],
    bild: 'Den stängda blå boken uppifrån. Pärmen slås upp på 0,4 s, korten reser sig, kameran glider ner till snögubben och kaninen' },
  { id: 'hej', d: 0.6 + L(16) + 1.5, malin: [[16, 0.6]], ljud: [['kanin-ny/kanin-ny-hej-1', 0.6 + L(16) + 0.15]],
    bild: 'Halvbild. Kaninen vinkar mot oss. Malin hälsar, kaninen svarar hej' },
  { id: 'gjort', d: 0.3 + L(17) + 1.6, malin: [[17, 0.3]], ljud: [['kanin-ny/kanin-ny-ja-1', 0.3 + L(17) + 0.2], ['landa-mjuk/landa-mjuk-1', 0.3 + L(17) + 0.5, 0.35]],
    bild: 'Kaninen visar snögubben med en arm och gör ett litet stolt skutt: ja!' },
  { id: 'fin', d: 0.2 + L(18) + 1.5, malin: [[18, 0.2]], ljud: [['kanin-ny/kanin-ny-fniss-2', 0.2 + L(18) + 0.15]],
    bild: 'Kaninen blir stolt och fnissar, snögubben blinkar' },
  { id: 'har', d: HAR.d, malin: [42, 43, 44, 45].map((n, i) => [n, HAR.m[i]]), ljud: HAR.m.map((m, i) => [`glimt/glimt-${i % 2 + 1}`, m + 0.35, 0.4]),
    bild: 'Snögubben (nara). Malin går igenom den, en sak i taget med en glimt på saken: halsduken, armarna (vickar), moroten, ögonen (blinkar). Kaninen tittar på varje sak' },
  { id: 'saknas', d: SAK.d, malin: [[46, SAK.m1], [19, SAK.m2], [47, SAK.m3], [48, SAK.m4]],
    ljud: [['kanin-ny/kanin-ny-fragande-1', SAK.prat], ['kanin-ny/kanin-ny-ja-2', SAK.ja], ['landa-mjuk/landa-mjuk-2', SAK.ja + 0.45, 0.35]],
    bild: 'Närbild på kaninen. "Vad saknas?" Kaninen funderar, pratar och pekar på snögubbens mage. "Vad sa du?" "Just det! Knappar av stenar." Kaninen svarar ja och skuttar. "Sen är snögubben klar."' },
  { id: 'hurmanga', d: HUR.d, malin: [[24, HUR.m1], [49, HUR.m2]], ljud: [['kanin-ny/kanin-ny-mmm-1', HUR.mmm], ['kanin-ny/kanin-ny-ja-3', HUR.tass + 0.2]],
    bild: 'Närbild på kaninen. "Hur många knappar ska snögubben få?" Kaninen funderar (mmm), räcker upp tassen och svarar. "Fem? Ja, fem knappar!"' },
  { id: 'rita', d: ritOrd(4) + L(6) + 0.25, malin: [0, 1, 2, 3, 4].map(i => [2 + i, ritOrd(i)]),
    ljud: [0, 1, 2, 3, 4].map(i => [`glimt/glimt-${i % 2 + 1}`, RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + 0.05, 0.45]),
    bild: 'Klipp till snögubben, kameran glider in till magen (närbild). Kritan kommer och ritar fem svarta knappar uppifrån och ner, ett räkneord per knapp, räknaren i hörnet' },
  { id: 'fem', d: 0.5 + L(7) + LUFT, malin: [[7, 0.5]], ljud: [['tindra/tindra-1', 0.3]],
    bild: 'Kritan flyger ut. Alla fem knapparna studsar och glimtar' },
  { id: 'fagel', d: FAG.svar + 1.5, malin: [[28, FAG.m1], [29, FAG.m2]], ljud: [['vingflax/vingflax-1', FAG.in, 0.35], [FPIP(3), FAG.pip, 0.3], ['kanin-ny/kanin-ny-hej-2', FAG.svar]],
    bild: 'Snögubben och kaninen. En liten blå fågel flyger in från vänster och landar på snögubbens vänstra pinnarm. Kaninen tittar. "Oj, vem är det?" "Hej, fågeln!" Kaninen vinkar och säger hej, fågeln tittar ner' },
  { id: 'ledsen', d: LED.m2 + L(50) + 0.5, malin: [[30, LED.m1], [50, LED.m2]],
    bild: 'Närbild på fågeln: den kryper ihop, halvslutna ögon, näbben ner. "Är fågeln ledsen?" Klipp till det tomma trädet: "Fågeln är ensam. Den vill ha sina kompisar."' },
  { id: 'ropa', d: ROP.m3 + L(52) + 0.6, malin: [[32, ROP.m1], [51, ROP.m2], [52, ROP.m3]], ljud: [['fagel-hes/fagel-hes-1', ROP.krr, 0.55], ['fagel-hes/fagel-hes-1', ROP.krr2, 0.3]],
    bild: 'Närbild på fågeln. "Ska du ropa på dem?" Fågeln sträcker på sig och öppnar näbben: bara ett hest litet krr. Försöker igen: ännu mindre. Den sjunker ihop. "Oj! Fågeln kan inte pipa." "Den har ont i halsen."' },
  { id: 'kanin', d: KRP.fniss + 1.4, malin: [[53, KRP.m0], [34, KRP.m]], ljud: [['kanin-ny/kanin-ny-hej-3', KRP.rop], ['kanin-ny/kanin-ny-fniss-4', KRP.fniss]],
    bild: 'Snögubben, fågeln och kaninen. "Kan kaninen låta som en fågel?" Kaninen sätter tassen vid munnen, laddar, sträcker på sig och ropar: ett kaninljud. Fågeln hoppar till. "Det låter som en kanin!" Kaninen fnissar' },
  { id: 'pipa', d: Math.max(PIP.m + L(35), PIP.ta + 0.5) + 0.3, malin: [[35, PIP.m]], ljud: [['glimt/glimt-1', PIP.f0 + 0.05, 0.45]],
    bild: 'Närbild på kaninen. Kaninen tittar upp, kritan kommer och ritar en liten röd pipa bredvid den. "Kritan ritar en pipa!" Kaninen tar pipan' },
  { id: 'blasa', d: BLA.m + L(36) + 0.6, malin: [[36, BLA.m]], ljud: [['pip/pip-1', BLA.pip[0], 0.9], ['pip/pip-1', BLA.pip[1], 0.9]],
    bild: 'Snögubben, fågeln och kaninen. Kaninen tar pipan till munnen och blåser: pip-pip! Fågeln piggnar till och tittar upp. "Pip-pip! Den låter som en fågel!"' },
  { id: 'svar', d: SVR.m + L(37) + 0.5, malin: [[37, SVR.m]], ljud: [['fagel-pip/fagel-pip-4', SVR.pip, 0.22]],
    bild: 'Samma. Tyst en stund … ett pip långt borta. Alla tittar mot trädet, kaninen spetsar öronen, fågeln hoppar till. "Oj! Någon svarar!"' },
  { id: 'familj', d: FAM.fem + L(23) + 0.7, malin: [[54, FAM.m], ...FAM.ord.map((o, i) => [2 + i, o]), [23, FAM.fem]],
    ljud: [['vingflax/vingflax-2', 0.15, 0.3], ...FAM.land.map((l, j) => [FPIP(j), l, 0.32]), ['vingflax/vingflax-3', FAM.bla0, 0.3], ['fagel-pip/fagel-pip-5', FAM.blaLand, 0.3],
      ['tindra/tindra-1', FAM.fem + 0.2, 0.8]],
    bild: 'Klipp till trädet. Fyra fåglar landar på grenarna, en i taget, var och en piper. "Där kommer kompisarna!" efter den första. Den blå flyger dit från snögubben. Räkning från vänster, varje fågel hoppar på sitt ord, räknaren i hörnet. Alla hoppar: "Fem fåglar!"' },
  { id: 'fira', d: FIR.m + L(41) + 0.6, malin: [[41, FIR.m]],
    ljud: [['kanin-ny/kanin-ny-jippi-2', 0.1], ['vingflax/vingflax-4', 0.15, 0.3], ...[1.0, 1.5, 2.0].map((k, i) => [`klapp/klapp-${i % 2 + 1}`, FIR.klapp + k, 0.6])],
    bild: 'Hela bilden: snögubben, kaninen och fåglarna i trädet. Kaninen skuttar och klappar, fåglarna viftar med vingarna, snögubben blinkar. "Nu är fågeln inte ensam."' },
  { id: 'hejda', d: HEJ2 + L(25) + 1.6, malin: [[15, HEJ], [25, HEJ2]],
    ljud: [['kanin-ny/kanin-ny-fniss-3', 0.15], ['vingflax/vingflax-3', HEJ2 + 0.55 * L(25), 0.35], ['fagel-pip/fagel-pip-2', HEJ2 + 0.75 * L(25), 0.3], ['kanin-ny/kanin-ny-hej-2', HEJ2 + L(25) + 0.15]],
    bild: 'Samma bild. Kaninen fnissar, snögubben blinkar. Kaninen vinkar hej då, fåglarna viftar med vingarna och kaninen svarar hej då' },
  { id: 'stang', d: 2.8, ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-3', 1.3]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran åker upp till den stängda boken uppifrån: samma bild som den första' },
].map(r => ({ malin: [], ljud: [], s: {}, ...r }));
