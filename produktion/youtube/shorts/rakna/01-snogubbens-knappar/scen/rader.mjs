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
  // rost-7.txt (Sanna 6/12: räkna "en", vinden tar en knapp och fågeln hittar den, "Kan du pipa, kaninen?", fem fåglar och fem knappar)
  ['55-en', 'En.'], ['56-knappen-blaste-bort', 'Oj! Knappen blåste bort!'], ['57-fageln-hittade-knappen', 'Fågeln hittade knappen! Tack, fågeln!'],
  ['58-kan-du-pipa', 'Kan du pipa, kaninen?'], ['59-fem-faglar-fem-knappar', 'Fem fåglar och fem knappar!'], ['60-med-sina-kompisar', 'Nu är fågeln med sina kompisar.'],
  // rost-8.txt (Sanna 6/12: "better outro … vilken kul dag, vad sa du kaninen, ska du gå in och värma tassarna, bra idé")
  ['61-vilken-kul-dag', 'Vilken kul dag!'], ['62-vad-sa-du-kaninen', 'Vad sa du, kaninen?'], ['63-varma-tassarna', 'Ska du gå in och värma tassarna?'],
  // rost-12.txt (Sanna 7/12: "då är snögubben klar, kaninen skakar på huvudet, nähä vad saknas?", "vad många kompisar, hur många … vi räknar")
  ['64-da-ar-snogubben-klar', 'Då är snögubben klar!'], ['65-naha-vad-saknas', 'Nähä? Vad saknas då?'], ['66-vad-manga-kompisar', 'Vad många kompisar!'],
  ['67-hur-manga-faglar', 'Hur många fåglar?'], ['68-vi-raknar', 'Vi räknar!'],
].map(([f, text]) => [f, TJ[f].d, text]);
const L = n => ROST[n - 1][1], LUFT = 0.9;
export const RAKNA = [55, 3, 4, 5, 6];   // "En. Två. Tre. Fyra. Fem." (Sanna 6/12: "dont count ett instead en": en knapp, en fågel)

// Omgång 5 (Sanna 6/12: "too much focus on counting … add more plot lines"): knapparna räknas en gång, sedan fågelns berättelse.
// Omgång 6 (Sanna 6/12): Malin går igenom snögubben, kaninen kommer på knapparna och föreslår fem, fågeln kan inte pipa, fåglarna räknas.
// Omgång 7 (Sanna 6/12): lugnare tempo (0,9 s luft, ett reaktionsslag efter varje händelse), vinden tar den femte knappen och fågeln kommer med den,
// fågeln tydligt ledsen och svarar med ett litet piip, "Kan du pipa, kaninen?", pipan i närbild, två pip långt bort, "Fem fåglar och fem knappar!".
// har: en sak i taget, kameran glider långsamt till saken när den sägs (inga glimtar: "sparkles is a bit much")
export const HAR = { m: [] }; { let x = 0.5; for (const n of [42, 43, 44, 45]) { HAR.m.push(x); x += L(n) + 1.1; } HAR.d = x + 0.1; }
// klar (omgång 12): hela snögubben, "Då är snögubben klar!", kaninen skakar på huvudet (mmm)
export const KLAR = { m: 0.3 }; KLAR.skak = KLAR.m + L(64) + 0.3; KLAR.skakD = 1.8; KLAR.d = KLAR.skak + KLAR.skakD + 0.3;
// saknas: "Nähä? Vad saknas då?" (omgång 12, förut "Vad saknas?"), kaninen funderar, pratar och pekar på magen, "Vad sa du?", "Just det! Knappar av stenar.", ja-skutt ("Sen är snögubben klar" bort)
export const SAK = { m1: 0.3 }; SAK.prat = SAK.m1 + L(65) + 1.3; SAK.m2 = SAK.prat + 1.6; SAK.m3 = SAK.m2 + L(19) + 0.8; SAK.ja = SAK.m3 + L(47) + 0.2; SAK.d = SAK.ja + 1.7;
// hurmanga: "Hur många knappar ska snögubben få?", kaninen funderar (mmm), räcker upp tassen och svarar, "Fem? Ja, fem knappar!"
export const HUR = { m1: 0.3 }; HUR.mmm = HUR.m1 + L(24) + 0.4; HUR.tass = HUR.mmm + 1.4; HUR.m2 = HUR.tass + 1.2; HUR.d = HUR.m2 + L(49) + 0.8;
// Tiderna inne i raderna (s från radens början), som scen.js också läser
export const RITA = { b0: 0.5, per: 1.3, glid: 0.25, ring: 0.5, fyll: 0.3, ord: 0.4 };   // kritan: knapp i börjar glida dit b0 + i · per
const ritOrd = i => RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + RITA.ord;          // räkneordet 0,4 s efter att fyllningen börjar
// vind: en vindpust från höger, snön yr, den femte knappen vickar, lossnar och flyger ut till vänster, snögubben ser förvånad ut, "Oj! Knappen blåste bort!"
export const VIN = { pust: 0.3, vick: 0.7, loss: 1.3, ute: 2.3 }; VIN.m = VIN.ute + 0.5; VIN.d = VIN.m + L(56) + 1.2;
// fagel: fågeln flyger in från vänster med knappen i fötterna, "Oj, vem är det?", trycker dit knappen, hoppar upp på armen, piper,
// "Fågeln hittade knappen! Tack, fågeln!", kaninen vinkar och säger hej
export const FAG = { in: 0.3, vid: 2.3, satt: 2.8, hopp: 3.3, land: 3.9 }; FAG.m1 = 1.0; FAG.pip = FAG.land + 0.1; FAG.m2 = FAG.land + 0.6; FAG.svar = FAG.m2 + L(57) + 0.3;
// ledsen: fågeln kryper ihop i närbild, "Är fågeln ledsen?", den nickar och svarar med ett litet ledset piip, klipp till det tomma trädet på "Fågeln är ensam …"
// omgång 9 (Sanna 6/12 "show compassion for bird"): efter tåren klipp ut till kaninen och fågeln: kaninen blir ledsen med fågeln, lutar sig mot den, tassarna mot magen och nickar sakta
export const LED = { m1: 1.0 }; LED.nick = LED.m1 + L(30) + 0.4; LED.pip = LED.nick + 0.35; LED.kan = LED.pip + 1.5; LED.trad = LED.kan + 2.8; LED.m2 = LED.trad + 0.6;
// ropa: "Ska du ropa på dem?", fågeln sträcker på sig och försöker pipa: pipet spricker till ett hest krr; försöker igen, ännu mindre; "Oj! Fågeln kan inte pipa." "Den har ont i halsen."
export const ROP = { m1: 0.3 }; ROP.krr = ROP.m1 + L(32) + 0.8; ROP.krr2 = ROP.krr + 0.9 + 0.8; ROP.m2 = ROP.krr2 + 0.9 + 0.8; ROP.m3 = ROP.m2 + L(51) + 0.8;
// kanin: "Kan du pipa, kaninen?", kaninen tassen vid munnen, laddar och försöker: ett kaninljud, fågeln hoppar till, "Det låter som en kanin!", kaninen fnissar
// omgång 9: först tröstar kaninen fågeln (lutar sig mot den och sträcker fram tassen, fågeln lyfter huvudet lite), sedan frågan
// omgång 10 (Sanna 6/12 "bunny look shocked"): på frågan blir kaninen chockad (jag?!), stora ögon och öronen upp, en stund, sedan försöket
export const KRP = { trost: 0.3 }; KRP.m0 = KRP.trost + 2.4; KRP.chock = KRP.m0 + L(58) + 0.1; KRP.rop = KRP.chock + 1.9; KRP.m = KRP.rop + 1.7; KRP.fniss = KRP.m + L(34) + 0.2;
// pipa: kritan kommer och ritar en liten röd pipa bredvid kaninen, "Kritan ritar en pipa!" medan den ritas, kaninen tar den
export const PIP = { b: 0.5, glid: 0.25, rit: 1.3, fyll: 0.3 }; PIP.f0 = PIP.b + PIP.glid + PIP.rit; PIP.f1 = PIP.f0 + PIP.fyll; PIP.m = PIP.b + PIP.glid + 0.5; PIP.ta = PIP.f1 + 0.6;
// blasa: närbild, kaninen tar pipan till munnen och blåser pip-pip (pipan skakar, ljudbågar), klipp ut: fågeln piggnar till, "Pip-pip! Den låter som en fågel!"
// omgång 10: tassen fram med pipan (0–0,8 s), till munnen (0,6–1,05), blåser
export const BLA = { mun: 0.6, pip: [1.5, 2.15], ut: 3.0 }; BLA.piggna = BLA.ut + 0.3; BLA.ner = BLA.ut + 0.6; BLA.m = BLA.ut + 0.9;
// svar: tyst en stund, två pip långt borta med små ljudbågar från trädet, kaninen spetsar öronen, fågeln tittar dit, "Oj! Någon svarar!"
export const SVR = { pip: 1.4, pip2: 2.5 }; SVR.m = SVR.pip2 + 0.67 + 0.7;
// familj: klipp till trädet. Fyra fåglar landar mjukt en i taget (var och en piper när den landar), "Där kommer kompisarna!" efter den första;
// den blå flyger dit från snögubbens arm, sedan räknas alla fem, ett ord i taget med räknaren, "Fem fåglar!" (alla hoppar)
export const FLYG = 1.3, FAM = { land: [] };
{ let land = 0.15 + FLYG; for (let j = 0; j < 4; j++) { FAM.land.push(land); land += j === 0 ? 0.55 + L(54) + 0.4 : 1.2; } }
FAM.m = FAM.land[0] + 0.55; FAM.bla0 = FAM.land[3] + 0.8; FAM.blaFlyg = 1.7; FAM.blaLand = FAM.bla0 + FAM.blaFlyg;
// omgång 12: "Vad många kompisar!" (en fågel piper), "Hur många fåglar?" (paus), "Vi räknar!", sedan räkningen
FAM.m66 = FAM.blaLand + 0.6; FAM.kvitt = FAM.m66 + L(66) + 0.1; FAM.m67 = FAM.m66 + L(66) + 0.8; FAM.m68 = FAM.m67 + L(67) + 1.0;
FAM.ord = [0, 1, 2, 3, 4].map(i => FAM.m68 + L(68) + 0.6 + 1.3 * i); FAM.fem = FAM.ord[4] + L(6) + 0.8;
// fira: alla firar: kaninen skuttar och klappar, fåglarna viftar, snögubben blinkar, "Fem fåglar och fem knappar!", "Nu är fågeln med sina kompisar."
export const FIR = { klapp: 0.6 }; FIR.m1 = FIR.klapp + 2.6; FIR.knappar = FIR.m1 + 0.55 * L(59); FIR.m2 = FIR.m1 + L(59) + LUFT;   // riggens klapp: händerna möts 1,0, 1,5 och 2,0 s efter FIR.klapp
// kul (Sanna 6/12, omgång 8): "Vilken kul dag!", kaninen huttrar (brr) i närbild, "Vad sa du, kaninen?" "Ska du gå in och värma tassarna?", kaninen ja och skutt, "Ja, bra idé!"
export const KUL = { m1: 0.4 }; KUL.fniss = KUL.m1 + L(61) + 0.1; KUL.brr = KUL.fniss + 1.6 + 0.6; KUL.m2 = KUL.brr + 1.4; KUL.m3 = KUL.m2 + L(62) + 0.6; KUL.ja = KUL.m3 + L(63) + 0.5; KUL.m4 = KUL.ja + 1.0; KUL.d = KUL.m4 + L(21) + LUFT;   // omgång 12: klippet till närbilden (brr − 0,4) först när fnisset (1,6 s) är slut, förut gick det över klippet
const HEJ = 0.5, HEJ2 = HEJ + L(15) + 0.7;   // "Hej då, snögubben!" direkt, "Hej då, kaninen! Hej då, fåglarna!" efter
export { HEJ2 };
const FPIP = j => `fagel-pip/fagel-pip-${[1, 2, 3, 6][j]}`;

export const RADER = [
  { id: 'oppna', d: 2.6, ljud: [['prassel-tyg/prassel-tyg-1', 0.3], ['pop/pop-1', 1.0, 0.5], ['pop/pop-2', 1.65, 0.5]],
    bild: 'Den stängda blå boken uppifrån. Pärmen slås upp på 0,4 s, korten reser sig, kameran glider ner till snögubben och kaninen' },
  { id: 'hej', d: 0.6 + L(16) + 1.7, malin: [[16, 0.6]], ljud: [['kanin-ny/kanin-ny-hej-1', 0.6 + L(16) + 0.2]],
    bild: 'Halvbild. Kaninen vinkar mot oss. Malin hälsar, kaninen svarar hej' },
  { id: 'gjort', d: 0.3 + L(17) + 1.8, malin: [[17, 0.3]], ljud: [['kanin-ny/kanin-ny-ja-1', 0.3 + L(17) + 0.2], ['landa-mjuk/landa-mjuk-1', 0.3 + L(17) + 0.5, 0.35]],
    bild: 'Kaninen visar snögubben med en arm och gör ett litet stolt skutt: ja!' },
  { id: 'fin', d: 0.2 + L(18) + 1.7, malin: [[18, 0.2]], ljud: [['kanin-ny/kanin-ny-fniss-2', 0.2 + L(18) + 0.2]],
    bild: 'Kaninen blir stolt och fnissar, snögubben blinkar' },
  { id: 'har', d: HAR.d, malin: [42, 43, 44, 45].map((n, i) => [n, HAR.m[i]]),
    bild: 'Snögubben (nara). Malin går igenom den, en sak i taget, kameran glider långsamt till saken: halsduken, armarna (vickar), moroten, ögonen (blinkar). Kaninen tittar på varje sak' },
  { id: 'klar', d: KLAR.d, malin: [[64, KLAR.m]], ljud: [['kanin-ny/kanin-ny-mmm-3', KLAR.skak + 0.2]],
    bild: 'Klipp ut till hela snögubben och kaninen (nara). "Då är snögubben klar!" Kaninen skakar på huvudet, öronen släpar efter, mmm' },
  { id: 'saknas', d: SAK.d, malin: [[65, SAK.m1], [19, SAK.m2], [47, SAK.m3]],
    ljud: [['kanin-ny/kanin-ny-fragande-1', SAK.prat], ['kanin-ny/kanin-ny-ja-2', SAK.ja], ['landa-mjuk/landa-mjuk-2', SAK.ja + 0.45, 0.35]],
    bild: 'Närbild på kaninen. "Nähä? Vad saknas då?" Kaninen funderar, pratar och pekar på snögubbens mage. "Vad sa du?" "Just det! Knappar av stenar." Kaninen svarar ja och skuttar' },
  { id: 'hurmanga', d: HUR.d, malin: [[24, HUR.m1], [49, HUR.m2]], ljud: [['kanin-ny/kanin-ny-mmm-1', HUR.mmm], ['kanin-ny/kanin-ny-ja-3', HUR.tass + 0.2]],
    bild: 'Närbild på kaninen. "Hur många knappar ska snögubben få?" Kaninen funderar (mmm), räcker upp tassen och svarar. "Fem? Ja, fem knappar!"' },
  { id: 'rita', d: ritOrd(4) + L(6) + 0.3, malin: [0, 1, 2, 3, 4].map(i => [RAKNA[i], ritOrd(i)]),
    ljud: [0, 1, 2, 3, 4].map(i => [`glimt/glimt-${i % 2 + 1}`, RITA.b0 + i * RITA.per + RITA.glid + RITA.ring + 0.05, 0.45]),
    bild: 'Klipp till snögubben, kameran glider in till magen (närbild). Kritan kommer och ritar fem svarta knappar uppifrån och ner, ett räkneord per knapp (En … Fem), räknaren i hörnet' },
  { id: 'fem', d: 0.5 + L(7) + LUFT + 0.3, malin: [[7, 0.5]], ljud: [['tindra/tindra-1', 0.3]],
    bild: 'Kritan flyger ut. Alla fem knapparna studsar och glimtar' },
  { id: 'vind', d: VIN.d, malin: [[56, VIN.m]], ljud: [['vind-hatt/vind-hatt-3', VIN.pust - 0.1, 0.8], ['pop/pop-1', VIN.loss, 0.35]],
    bild: 'Snögubben och kaninen (nara). En vindpust från höger: snön yr åt vänster, vindstreck. Den femte knappen vickar, lossnar och flyger ut till vänster. Snögubben ser förvånad ut, kaninen också. "Oj! Knappen blåste bort!"' },
  { id: 'fagel', d: FAG.svar + 1.7, malin: [[28, FAG.m1], [57, FAG.m2]],
    ljud: [['vingflax/vingflax-1', FAG.in, 0.35], ['glimt/glimt-1', FAG.satt, 0.45], ['vingflax/vingflax-2', FAG.hopp, 0.25], [FPIP(3), FAG.pip, 0.3], ['kanin-ny/kanin-ny-hej-2', FAG.svar]],
    bild: 'Samma bild. En liten blå fågel flyger in från vänster med knappen i fötterna. "Oj, vem är det?" Den trycker dit knappen (glimt), hoppar upp på snögubbens vänstra pinnarm och piper. "Fågeln hittade knappen! Tack, fågeln!" Kaninen vinkar och säger hej' },
  { id: 'ledsen', d: LED.m2 + L(50) + LUFT, malin: [[30, LED.m1], [50, LED.m2]], ljud: [['fagel-ledsen/fagel-ledsen-1', LED.pip, 0.4], ['kanin-ledsen/kanin-ledsen-1', LED.kan + 0.75, 0.55]],   // omgång 11 (Sanna 6/12 "create new sad bunny sound"): nytt ElevenLabs-ljud, ett mjukt fallande "aww" i kaninens röst (förut ur kanin-ny-mmm-2, sänkt)
    bild: 'Närbild på fågeln: den kryper ihop, huvudet ner, ledsna bryn, halvslutna ögon. "Är fågeln ledsen?" Den nickar och svarar med ett litet ledset piip, en tår. Klipp ut till kaninen och fågeln: kaninen blir ledsen med fågeln, lutar sig mot den med tassarna mot magen och nickar sakta. Klipp till det tomma trädet: "Fågeln är ensam. Den vill ha sina kompisar."' },
  { id: 'ropa', d: ROP.m3 + L(52) + LUFT, malin: [[32, ROP.m1], [51, ROP.m2], [52, ROP.m3]], ljud: [['fagel-sprucket/fagel-sprucket-1', ROP.krr, 0.55], ['fagel-sprucket/fagel-sprucket-1', ROP.krr2, 0.32]],
    bild: 'Närbild på fågeln. "Ska du ropa på dem?" Fågeln sträcker på sig och försöker pipa: det spricker till ett hest krr. Försöker igen: ännu mindre. Den sjunker ihop. "Oj! Fågeln kan inte pipa." "Den har ont i halsen."' },
  { id: 'kanin', d: KRP.fniss + 1.6, malin: [[58, KRP.m0], [34, KRP.m]], ljud: [['kanin-ny/kanin-ny-fragande-2', KRP.chock + 0.25], ['kanin-ny/kanin-ny-hej-3', KRP.rop], ['kanin-ny/kanin-ny-fniss-4', KRP.fniss]],
    bild: 'Snögubben, fågeln och kaninen. Kaninen tröstar fågeln: lutar sig mot den och sträcker fram tassen, fågeln lyfter huvudet lite. "Kan du pipa, kaninen?" Kaninen sätter tassen vid munnen, laddar, sträcker på sig och försöker: ett kaninljud. Fågeln hoppar till. "Det låter som en kanin!" Kaninen fnissar' },
  { id: 'pipa', d: Math.max(PIP.m + L(35), PIP.ta + 0.5) + 0.6, malin: [[35, PIP.m]], ljud: [['glimt/glimt-1', PIP.f0 + 0.05, 0.45]],
    bild: 'Närbild på kaninen. Kaninen tittar upp, kritan kommer och ritar en liten röd pipa bredvid den. "Kritan ritar en pipa!" Kaninen tar pipan' },
  { id: 'blasa', d: BLA.m + L(36) + LUFT, malin: [[36, BLA.m]], ljud: [['pip/pip-1', BLA.pip[0], 0.9], ['pip/pip-1', BLA.pip[1], 0.9]],
    bild: 'Närbild på kaninen och pipan: pipan till munnen, kaninen blåser pip-pip, pipan skakar och små ljudbågar går ut. Klipp ut (nara): fågeln piggnar till och tittar upp. "Pip-pip! Den låter som en fågel!"' },
  { id: 'svar', d: SVR.m + L(37) + LUFT, malin: [[37, SVR.m]], ljud: [['fagel-pip/fagel-pip-1', SVR.pip, 0.6], ['fagel-pip/fagel-pip-2', SVR.pip2, 0.7]],   // omgång 10 (Sanna 6/12 "more clear bird sound"): klara pip, inte det svaga fagel-pip-4
    bild: 'Samma. Tyst en stund … två pip långt borta, små ljudbågar från trädet i bildens kant. Kaninen spetsar öronen, fågeln sträcker på sig mot ljudet. "Oj! Någon svarar!"' },
  { id: 'familj', d: FAM.fem + L(23) + LUFT, malin: [[54, FAM.m], [66, FAM.m66], [67, FAM.m67], [68, FAM.m68], ...FAM.ord.map((o, i) => [RAKNA[i], o]), [23, FAM.fem]],
    ljud: [['vingflax/vingflax-2', 0.15, 0.3], ...FAM.land.map((l, j) => [FPIP(j), l, 0.32]), ['vingflax/vingflax-3', FAM.bla0, 0.3], ['fagel-pip/fagel-pip-5', FAM.blaLand, 0.3], [FPIP(2), FAM.kvitt, 0.3],
      ['tindra/tindra-1', FAM.fem + 0.2, 0.8]],
    bild: 'Klipp till trädet. Fyra fåglar landar mjukt på grenarna, en i taget, var och en piper. "Där kommer kompisarna!" efter den första. Den blå flyger dit från snögubben. "Vad många kompisar!" (en piper) "Hur många fåglar?" "Vi räknar!" Räkning från vänster (En … Fem), varje fågel hoppar lite på sitt ord, räknaren i hörnet. Alla hoppar: "Fem fåglar!"' },
  { id: 'fira', d: FIR.m2 + L(60) + LUFT, malin: [[59, FIR.m1], [60, FIR.m2]],
    ljud: [['kanin-ny/kanin-ny-jippi-2', 0.1], ['vingflax/vingflax-4', 0.15, 0.3], ...[1.0, 1.5, 2.0].map((k, i) => [`klapp/klapp-${i % 2 + 1}`, FIR.klapp + k, 0.6]), ['tindra/tindra-1', FIR.knappar, 0.6]],
    bild: 'Hela bilden: snögubben, kaninen och fåglarna i trädet. Kaninen skuttar och klappar, fåglarna viftar. "Fem fåglar och fem knappar!" (fåglarna hoppar, knapparna glimtar). "Nu är fågeln med sina kompisar."' },
  { id: 'kul', d: KUL.d, malin: [[61, KUL.m1], [62, KUL.m2], [63, KUL.m3], [21, KUL.m4]],
    ljud: [['kanin-ny/kanin-ny-fniss-3', KUL.fniss], ['kanin-ny/kanin-ny-brr-1', KUL.brr], ['kanin-ny/kanin-ny-ja-2', KUL.ja], ['landa-mjuk/landa-mjuk-2', KUL.ja + 0.45, 0.35]],
    bild: 'Samma bild. "Vilken kul dag!" Kaninen fnissar. Klipp till närbild: kaninen huttrar, brr, och gnider tassarna. "Vad sa du, kaninen?" "Ska du gå in och värma tassarna?" Kaninen svarar ja och skuttar. "Ja, bra idé!"' },
  { id: 'hejda', d: HEJ2 + L(25) + 1.8, malin: [[15, HEJ], [25, HEJ2]],
    ljud: [['vingflax/vingflax-3', HEJ2 + 0.55 * L(25), 0.35], ['fagel-pip/fagel-pip-2', HEJ2 + 0.75 * L(25), 0.3], ['kanin-ny/kanin-ny-hej-2', HEJ2 + L(25) + 0.2]],
    bild: 'Klipp ut till alla. Snögubben blinkar. Kaninen vinkar hej då, fåglarna viftar med vingarna och kaninen svarar hej då' },
  { id: 'stang', d: 2.8, ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-3', 1.3]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran åker upp till den stängda boken uppifrån: samma bild som den första' },
].map(r => ({ malin: [], ljud: [], s: {}, ...r }));
