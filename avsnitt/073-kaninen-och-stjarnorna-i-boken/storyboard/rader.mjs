// 073 Kaninen och stjärnorna i boken: storyboardens rader, en stillbild per uppslag i manus.md (grind 5).
// bygg.mjs räknar starttiderna (summan av d), ritar stillbilderna (scen.html + scen.js), skriver tabellen i storyboard.md,
// index.html och animatiken. Scenen (../scener/boken/boken.js) läser samma rader.
// d = bildens längd i s. malin = [[replikens nr i ROST, sekunder in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol?]].
// s = bildens läge i boken (scen.js läser det). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// Ingen logotyp: filmen börjar med boken (format/kritans-bok.md), filmens tid = scenens tid.
export const TITEL = 'Kaninen och stjärnorna i boken';
export const ROSTMAPP = 'kaninen-och-stjarnorna-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-1-sus', 0.2];   // grind 4 (Sanna 2026-12-04): 064:s matta utan fåglarna
// Malins repliker: [fil, längd i s, text], uppmätta ur röstfilerna (grind 3, 2026-12-04)
export const UPPSKATTAD = false;
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys längder i rostdata-en.mjs (node verktyg/rostdata.mjs avsnitt/073-…), 2026-12-12
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (node verktyg/rostdata.mjs … --sprak de), 2026-12-15. EN är sann även för tyska: samma pauser och reaktionsslag.
// PL: polska (?pl, PL=1), Julias repliker ur ../pl/rost.txt i rostdata-pl.mjs, samma upplägg som DE, 2026-12-15. Kaninens "hej då" blir "Pa, pa!" (kanin-hejda-3 → kanin-gullig-pl/, PL_FIL i uppslag.js).
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
  ['01-titta-en-bok', 1.76, 'Titta! En bok.'],
  ['02-kvall-i-boken', 2.60, 'Oj! Det är kväll i boken.'],
  ['03-var-ar-manen', 2.64, 'Men det är så mörkt. Var är månen?'],
  ['04-kritan-ritar-runt', 2.75, 'Titta, kritan ritar något runt.'],
  ['05-vad-blir-det', 0.99, 'Vad blir det nu?'],
  ['06-manen', 2.28, 'Månen! Nu lyser snön.'],
  ['07-vems-oron', 3.56, 'Titta, två långa öron. Vems öron är det?'],
  ['08-hej-kaninen', 2.69, 'En kanin! Hej, kaninen! Hej, hej!'],
  ['09-vaken-sa-sent', 2.00, 'Är du vaken så sent, kaninen?'],
  ['10-manen-och-stjarnorna', 2.94, 'På kvällen lyser månen. Och stjärnorna.'],
  ['11-var-ar-stjarnorna', 3.28, 'Men titta, himlen är tom. Var är stjärnorna?'],
  ['12-nagot', 2.96, 'Kritan ritar något. Vad blir det?'],   // Fix 8 (Sanna 2026-12-06 0:57 "new line, just kritan ritar något"): ny tagning (v4), "Vad blir det?" 2,2 s in; den klippta från Fix 4 i produktion/ljud-original/roster/073/12-nagot-klippt-fix4.m4a
  ['13-en-stjarna', 2.43, 'En stjärna! Varsågod, kaninen.'],
  ['14-tack-kritan', 0.99, 'Tack, kritan!'],
  ['15-en-stjarna-1', 1.11, 'En stjärna.'],
  ['15b-om-du-hoppar', 3.64, 'Kaninen, om du hoppar, kanske det kommer en stjärna till?'],   // tagning 3 (2026-12-05, Sanna "lägg till kanske")
  ['16-blink-tva', 2.64, 'Hopp, hopp … blink! Två stjärnor.'],
  ['17-blink-tre', 2.61, 'Hopp, hopp … blink! Tre stjärnor!'],
  ['17b-vi-raknar', 4.62, 'Vi räknar! En, två, tre. Tre stjärnor!'],   // tagning 3 (Sanna 2026-12-05 "räkna igen för repetition")
  ['18-stjarnfall', 2.29, 'Oj! En stjärna som faller!'],
  ['18c-onska', 2.64, 'Då får du önska dig något, kaninen.'],   // Fix 8 (Sanna 2026-12-06 1:38 "då får du önska dig något", "och kaninen som önskar något"): ny tagning (v4)
  ['19-vad-fint', 1.22, 'Vad fint!'],
  ['20-i-snon', 1.41, 'Titta, i snön.'],
  ['21-spar', 2.02, 'Spår! Någon har gått här.'],
  ['22-sma-spar', 2.90, 'Små, små spår. Vems spår är det?'],
  ['23-en-fagel', 2.32, 'En fågel! Fågeln har gått här.'],
  ['24-hopp-spar', 2.06, 'Hopp, hopp, hopp. Vems spår är det?'],
  ['25-en-ekorre', 2.15, 'En ekorre! Hej, ekorren!'],
  ['26-till-stubben', 2.12, 'Och de här spåren går till stubben.'],
  ['27-kaninens-egna-spar', 2.68, 'Ha ha! Det är kaninens egna spår!'],
  ['28-langa-och-sma', 1.82, 'Två långa och två små.'],
  // tagning 2 (2026-12-05, Sanna "maybe malin says something skadu lägga dig och sova nu … fågeln ska sova i sitt fågelbo och ekorren i ett hål i trädet")
  ['28b-lagga-dig-och-sova', 2.48, 'Ska du lägga dig och sova nu, kaninen?'],
  ['28c-ett-litet-bo', 4.69, 'Fågeln ska också sova. Kritan ritar ett litet bo av kvistar.'],
  ['28d-ett-fagelbo', 2.63, 'Ett fågelbo! God natt, fågeln.'],
  ['28e-hal-i-tradet', 3.91, 'Och ekorren sover i ett hål i trädet. God natt, ekorren.'],
  ['29-snon-ar-kall', 2.42, 'Oj, snön är kall att sova i.'],
  ['29b-nagot-mjukt', 2.63, 'Kritan ritar något mjukt. Vad blir det?'],
  ['29c-ett-tacke', 2.37, 'Ett täcke! Varsågod, kaninen.'],
  ['30-mysig-vinterkvall', 2.46, 'Åh, vilken mysig vinterkväll!'],
  ['31-skont-under-tacket', 1.97, 'Är det skönt under täcket, kaninen?'],   // tagning 2: ersätter "Ska du sova nu?" (frågan kommer nu i 28b)
  ['32-vad-skont', 1.55, 'Ja, vad skönt!'],
  ['33-da-sager-vi-hej-da', 1.15, 'Då säger vi hej då.'],
  ['34-hej-da-manen', 1.18, 'Hej då, månen!'],
  ['35-hej-da-stjarnorna', 1.25, 'Hej då, stjärnorna!'],
  ['36-hej-da-fageln-ekorren', 2.36, 'Hej då, fågeln! Hej då, ekorren!'],
  ['37-hej-da-kaninen', 2.17, 'Och hej då, kaninen! Vi ses!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const N = id => ROST.findIndex(r => r[0].startsWith(id + '-')) + 1;   // replikens nr ur filens prefix ('29b' → 30)
export const L = id => ROST[N(id) - 1][1];
export const GLES = 1.1;    // luft i varje rads slut (reaktionsslaget), lugnast av vinterböckerna
export const GISS = 3.0;    // gisspausen
export const GISS_SPAR = 3.6;   // spårens gisspaus (Fix 4 "focus more on guessing"): spåren lyser steg för steg mot gömstället, sedan kikar djuret fram och gömmer sig igen
export const ANSATS = 1.3;  // kaninen tittar upp, hukar och gungar före varje hopp (format/kritans-bok.md, Visa, vänta, säg)
export const ONSKA = 2.6;  // rad 18c: kaninen önskar (blundar 0,2 s efter repliken, öppnar ögonen 2,1 s efter)
export const FALL = 1.5;    // stjärnfallet över himlen
export const BRR29 = 3.1;   // rad 29 (Fix 6, visa, vänta, säg): kaninen landar 2,8 s in, huttrar och säger brr 0,4 s efter (ljudet hörs 0,1–1,33 s in i filen), paus 0,8 s, sedan Malin
export const M29 = BRR29 + 1.33 + 0.8;
// orden i replikerna, s in i röstfilen (whisper-cli ord för ord + tystnaderna, 2026-12-04): stjärnan tänds på "blink", spåren glimtar på "långa"/"små"
// fraga12/fraga29b: kritan ritar klart strax före frågan; natt28d/natt28e: fågeln och ekorren blundar på "God natt"
// EN (2026-12-12): Shannys filer, whisper-cli -ml 1 + silencedetect + ljudstyrka per 50 ms
// DE (2026-12-15): Mamas filer, whisper -ml 1 -dtw + silencedetect −32 dB ("pling" och talen efter pauserna)
// PL (2026-12-15): Julias filer, whisper -ml 1 -dtw + silencedetect −32 dB + ljudstyrka per 30 ms ("błysk", "Hop", "Jedna, dwie, trzy", "długie"/"małe", "ptaszku"/"wiewiórko", "Co to będzie?", "Dobranoc")
const ORD_PL = { blink16: 0.94, blink17: 0.87, hopp16: [0.10, 0.30], hopp17: [0.10, 0.30], langa: 0.22, sma: 1.29, fageln: 0.88, ekorren: 2.12, rakna: [0.93, 1.67, 2.36],
  fraga12: 1.56, fraga29b: 2.18, natt28d: 1.12, natt28e: 1.87 };
export const ORD = PL
  ? ORD_PL
  : DE
  ? { blink16: 1.61, blink17: 1.66, hopp16: [0.05, 0.90], hopp17: [0.05, 0.89], langa: 0.33, sma: 1.40, fageln: 1.12, ekorren: 2.53, rakna: [1.25, 2.16, 3.10],
      fraga12: 1.48, fraga29b: 1.88, natt28d: 0.68, natt28e: 2.32 }
  : EN
  ? { blink16: 1.10, blink17: 1.07, hopp16: [0.05, 0.35], hopp17: [0.05, 0.36], langa: 0.30, sma: 1.68, fageln: 0.95, ekorren: 2.45, rakna: [1.37, 2.10, 2.62],
      fraga12: 2.34, fraga29b: 2.78, natt28d: 1.45, natt28e: 3.45 }
  : { blink16: 0.99, blink17: 0.90, hopp16: [0.13, 0.44], hopp17: [0.06, 0.43], langa: 0.24, sma: 1.15, fageln: 0.39, ekorren: 1.38, rakna: [1.24, 1.88, 2.66],   // rakna: "En", "två", "tre" i 17b (silencedetect)
      fraga12: 2.1, fraga29b: 1.65, natt28d: 1.62, natt28e: 2.82 };
const M = (id, s) => [N(id), s];
const K = (n, s, v) => ['kanin-ny/kanin-ny-' + n, s, v];

// Lägena
// mane/stj/tacke: 'nej' | 'kontur' (kritan ritar) | 'ja'. stjarnor: hur många som lyser (0–3). fall: stjärnfallet syns.
// ljus: 0 före månen, 1 månsken på snön. kanin: 'nere' | 'oron' (bakom stubben) | 'uppe' | 'ligger' | 'tacke' (under täcket). plats: PLATS i uppslaget.js
// spar: spåren syns. fagel/ekorre: 'gomd' | 'fram'. kritan: kritan i bild. glimt: spåret som glimtar ('fagel' | 'ekorre' | 'kanin').
const START = { vy: 'bord', parm: 0, kort: 0, mane: 'nej', stj: 'nej', stjarnor: 0, fall: false, ljus: 0, kanin: 'nere', plats: 'bakom',
  spar: false, fagel: 'gomd', ekorre: 'gomd', tacke: 'nej', kritan: false, glimt: '' };
export const RADER = [
  { id: '01', d: 0.3 + L('01') + 0.6, plats: 'Skrivbordet, helbild', malin: [M('01', 0.3)], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda mörkblå boken med månen i siluett på pärmen. Kameran driver lugnt mot boken', ljudtext: 'matta lågt, glimt, musik E', s: { ...START } },
  { id: '02', d: 0.5 + L('02') + 2.0, plats: 'Kameran glider in i boken', malin: [M('02', 0.5)], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],
    bild: 'Pärmen slås upp, korten fälls upp i halvmörker: kullarna, trädet, stenen och stubben. Ingen kanin än', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 0.3 + L('03') + 1.2, plats: 'Den mörka himlen', malin: [M('03', 0.3)],
    bild: 'Kameran glider upp över den tomma mörkblå himlen. Ingen måne, inga stjärnor', ljudtext: '–', s: { vy: 'himmel' } },
  { id: '04', d: 0.5 + L('04') + 1.5, plats: 'Himlen, månens plats', malin: [M('04', 0.5)],
    bild: 'Kritan kommer in och ritar en rund kontur högt uppe till vänster. Repliken 0,5 s in', ljudtext: 'krita-ritar', s: { vy: 'mane', mane: 'kontur', kritan: true } },
  { id: '05', d: 0.3 + L('05') + GISS, plats: 'Himlen, månens plats', malin: [M('05', 0.3)],
    bild: 'Två små kratrar. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: {} },
  { id: '06', d: 1.8 + L('06') + GLES, plats: 'Kvällen, helbild', malin: [M('06', 1.8)], ljud: [['glitter/glitter-1', 0.1], ['maansken/maansken-1', 0.6]],
    bild: 'Månen fylls i. Kameran glider ut: månskenet tänds, snön glittrar från vänster till höger **före** repliken', ljudtext: 'glitter, maansken', s: { vy: 'kvall', mane: 'ja', ljus: 1, kritan: false } },
  { id: '07', d: 0.8 + L('07') + GISS, plats: 'Stubben, halvbild', malin: [M('07', 0.8)],
    bild: 'Två öronspetsar sticker upp bakom stubben och vickar en gång. **Gisspaus 3 s**', ljudtext: '–', s: { vy: 'stubbe', kanin: 'oron' } },
  { id: '08', d: 1.0 + L('08') + GLES, plats: 'Stubben, halvbild', malin: [M('08', 1.0)], ljud: [['pop/pop-2', 0.2, 0.5], ['knarr-sno/knarr-sno-1', 0.5, 0.5], ['kanin-gullig/kanin-hej-4', 1.0 + L('08') + 0.1]],
    bild: 'Kaninen skuttar fram bredvid stubben och vinkar', ljudtext: 'pop, knarr-sno, kanin-hej-4', s: { kanin: 'uppe', plats: 'stubbe' } },
  { id: '09', d: 0.8 + L('09') + 1.4 + GLES, plats: 'Kaninen, halvbild', malin: [M('09', 0.8)], ljud: [['gaspning/gaspning-2', 0.0, 0.5], K('ja-1', 0.8 + L('09') + 0.3)],
    bild: 'Kaninen gäspar lite **först**. *Pausen:* nick, ett litet pip', ljudtext: 'gaspning-2, kanin-ny-ja-1', s: { vy: 'halv' } },
  { id: '10', d: 0.5 + L('10') + GLES, plats: 'Kaninen och månen', malin: [M('10', 0.5)],
    bild: 'Kaninen tittar upp mot månen. Hela månen och hela kaninen med fötterna i bild (Fix 6)', ljudtext: '–', s: { vy: 'halv-mane' } },
  { id: '11', d: 1.0 + L('11') + 1.0 + GLES, plats: 'Kaninen och himlen', malin: [M('11', 1.0)], ljud: [K('fragande-1', 1.0 + L('11') + 0.2)],
    bild: 'Kaninen letar med blicken över himlen **först**, sedan på oss (Fix 6: hela månen och kaninen i bild)', ljudtext: 'kanin-ny-fragande-1', s: { vy: 'halv-himmel' } },
  { id: '12', d: 0.4 + L('12') + GISS, plats: 'Himlen, stjärnans plats', malin: [M('12', 0.4)],
    bild: 'Kritan ritar fem uddar till höger om månen, hela månen i bild bredvid (Fix 6). **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'stjarna', stj: 'kontur', kritan: true } },
  { id: '13', d: 1.4 + L('13') + 1.0 + GLES, plats: 'Kaninen och stjärnan', malin: [M('13', 1.4)], ljud: [['glitter/glitter-2', 0.1], ['pop/pop-1', 0.5, 0.5], K('fortjust-1', 1.4 + L('13') + 0.2)],
    bild: 'Stjärnan fylls i och blinkar. Kaninen tittar upp med stora glada ögon. Malin säger *"En stjärna!"* 1,4 s in, 1 s efter att fyllningen är klar (Fix 6, regel 7)', ljudtext: 'glitter, pop, kanin-ny-fortjust-1', s: { vy: 'halv-himmel', stj: 'ja', stjarnor: 1, kritan: false } },
  { id: '14', d: 0.3 + L('14') + 1.0 + GLES, plats: 'Kaninen, närbild', malin: [M('14', 0.3)], ljud: [['kanin-tack/kanin-tack-1', 0.3 + L('14') + 0.2]],
    bild: 'Kaninen nickar', ljudtext: 'kanin-tack-1', s: { vy: 'nara' } },
  { id: '15', d: 0.3 + L('15') + GLES, plats: 'Himlen, helbild', malin: [M('15', 0.3)], ljud: [['glimt/glimt-1', 0.3]],
    bild: 'Stjärnan blinkar lugnt. Klistermärket **1**. Månen och stjärnan med luft över, kaninens öron helt under bilden (Fix 6)', ljudtext: 'glimt', s: { vy: 'himmel' } },
  { id: '15b', d: 0.6 + L('15b') + 1.4 + GLES, plats: 'Kaninen och himlen', malin: [M('15b', 0.6)], ljud: [K('ja-1', 0.6 + L('15b') + 0.3)],
    bild: 'Halvbild: kaninen tittar upp mot stjärnan, sedan på oss. *Pausen:* nick och ett litet pip (Sanna 2026-12-05 "lägg till kanske"; Fix 6: halvbild så att ansiktet syns)', ljudtext: 'kanin-ny-ja-1', s: { vy: 'ansats' } },
  { id: '16', d: ANSATS + L('16') + GLES, plats: 'Kaninen och himlen', malin: [M('16', ANSATS)], ljud: [['tindra/tindra-3', ANSATS + ORD.blink16, 0.4], ['knarr-sno/knarr-sno-1', ANSATS + ORD.hopp16[1] + 0.36, 0.5]],
    bild: '**Ansats** i halvbild (Fix 6): kaninen tittar upp, hukar, gungar. Kameran glider ut med hoppet. Ett litet hopp på "hopp", ett stort med armarna upp på andra "hopp": ett litet ljus flyger från öronen upp till himlen och blir stjärna 2 **på "blink"** (Fix 4). Klistermärket **2**', ljudtext: 'tindra-3, knarr-sno', s: { vy: 'hopp', stjarnor: 2 } },
  { id: '17', d: ANSATS + L('17') + 0.8 + GLES, plats: 'Kaninen och himlen', malin: [M('17', ANSATS)], ljud: [['tindra/tindra-4', ANSATS + ORD.blink17, 0.4], ['knarr-sno/knarr-sno-2', ANSATS + ORD.hopp17[1] + 0.35, 0.5], K('jippi-1', ANSATS + L('17') + 0.1)],
    bild: 'Samma: ansatsen i halvbild, kameran glider ut med hoppet, stjärna 3 tänds **på "blink"**. Klistermärket **3**. Kameran glider in igen till jublet (Fix 6)', ljudtext: 'tindra-4, knarr-sno, kanin-ny-jippi-1', s: { stjarnor: 3 } },
  { id: '17b', d: 0.4 + L('17b') + GLES, plats: 'Stjärnorna', malin: [M('17b', 0.4)], ljud: ORD.rakna.map(x => ['glimt/glimt-1', 0.4 + x, 0.6]),
    bild: 'Månen och de tre stjärnorna. Vi räknar: klistermärkena 1, 2, 3 poppar fram igen, var och en på sitt tal, och stjärnan glimtar (Sanna 2026-12-05 "räkna igen för repetition")', ljudtext: 'glimt × 3', s: { vy: 'rakna' } },
  { id: '18', d: ANSATS + FALL + 1.0 + L('18') + GLES, plats: 'Kaninen och himlen', malin: [M('18', ANSATS + FALL + 1.0)], ljud: [['knarr-sno/knarr-sno-1', ANSATS + 0.5, 0.5], ['stjarnfall/stjarnfall-2', ANSATS + 0.2, 0.6]],
    bild: 'Ansatsen i halvbild, kameran glider ut med hoppet (Fix 6). Kaninen hoppar en gång till: den tredje stjärnan lossnar och glider snett ner över himlen bakom kullen, med en lång ljus svans, inga gnistor. Månen gör stora ögon. Kaninen följer den med blicken. **Paus 1 s**', ljudtext: 'stjarnfall-2 svagt', s: { vy: 'hopp', fall: true } },
  { id: '18b', d: 2.4, plats: 'Månen, närbild', ljud: [['glimt/glimt-1', 1.0, 0.5]],
    bild: 'Månen tittar efter stjärnan med stora ögon och rund mun, sedan ler den stort och gungar lite (Sanna 2026-12-05 "add reaction from moon")', ljudtext: 'glimt svagt', s: { vy: 'mane', fall: false } },
  // Fix 8: Malin säger att man får önska sig något, kaninen blundar med tassarna mot magen och önskar (mmm), öppnar ögonen jätteglad (glimt)
  { id: '18c', d: 0.3 + L('18c') + ONSKA + GLES, plats: 'Kaninen, närbild', malin: [M('18c', 0.3)], ljud: [K('mmm-1', 0.3 + L('18c') + 0.7), ['glimt/glimt-2', 0.3 + L('18c') + ONSKA - 0.3, 0.6]],
    bild: 'Kaninen blundar, tassarna mot magen, önskar sig något med ett litet mmm, öppnar ögonen jätteglad (Sanna 2026-12-06 "och kaninen som önskar något")', ljudtext: 'kanin-ny-mmm-1, glimt', s: { vy: 'nara' } },
  { id: '19', d: 0.3 + L('19') + 0.8 + GLES, plats: 'Kaninen, närbild', malin: [M('19', 0.3)], ljud: [K('fortjust-2', 0.3 + L('19') + 0.1)],
    bild: 'Kaninen blinkar förtjust, öronen vippar', ljudtext: 'kanin-ny-fortjust-2', s: { vy: 'nara' } },
  { id: '20', d: 1.2 + L('20') + GLES, plats: 'Snön, helbild', malin: [M('20', 1.2)],
    bild: 'Kameran glider ner till snön, månskenet över den', ljudtext: '–', s: { vy: 'sno' } },
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Spåren, halvbild', malin: [M('21', 0.6)], ljud: [['glimt/glimt-2', 0.2]],
    bild: 'De tre spåren syns tydligt i månljuset (de har legat där hela tiden)', ljudtext: 'glimt', s: { vy: 'spar', spar: true } },
  { id: '22', d: 0.3 + L('22') + GISS_SPAR, plats: 'Fågelns spår, närbild', malin: [M('22', 0.3)],
    bild: 'De små pilarna går till stenen. **Gisspaus 3 s**', ljudtext: '–', s: { vy: 'spar-fagel', glimt: 'fagel' } },
  { id: '23', d: 1.9 + L('23') + GLES, plats: 'Stenen', malin: [M('23', 1.9)], ljud: [['fagel-pip/fagel-pip-1', 0.75], ['hopp-mjuk/hopp-mjuk-1', 1.15, 0.3], ['hopp-mjuk/hopp-mjuk-2', 1.5, 0.3]],
    bild: 'Den röda fågeln är gömd bakom stenen. Huvudet kikar sakta fram, piper, sedan två skutt ut med ansats och mjuk landning, lutar huvudet nyfiket. Malin efter landningen (Fix 4)', ljudtext: 'fagel-pip-1', s: { vy: 'sten', fagel: 'fram', glimt: '' } },
  { id: '24', d: 0.3 + L('24') + GISS_SPAR, plats: 'Ekorrens spår, närbild', malin: [M('24', 0.3)],
    bild: 'Hopp-paren går till trädet. **Gisspaus 3 s**', ljudtext: '–', s: { vy: 'spar-ekorre', glimt: 'ekorre' } },
  { id: '25', d: 1.5 + L('25') + 0.8 + GLES, plats: 'Trädet', malin: [M('25', 1.5)], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.85, 0.3], ['hopp-mjuk/hopp-mjuk-1', 1.15, 0.3], K('hej-2', 1.5 + L('25') + 0.1)],
    bild: 'Svansen sticker fram bakom stammen och viftar, sedan två skutt ut (Fix 4)', ljudtext: 'hopp-mjuk, kanin-ny-hej-2', s: { vy: 'trad', ekorre: 'fram', glimt: '' } },
  { id: '26', d: 0.6 + L('26') + 1.0 + GLES, plats: 'Kaninens spår och kaninen', malin: [M('26', 0.6)], ljud: [K('fragande-2', 0.6 + L('26') + 0.2)],
    bild: 'De sista spåren går rakt till stubben. Kaninen tittar ner, förvånad', ljudtext: 'kanin-ny-fragande-2', s: { vy: 'spar-kanin', glimt: 'kanin' } },
  { id: '27', d: 1.6 + L('27') + 1.2 + GLES, plats: 'Kaninen, halvbild', malin: [M('27', 1.6)], ljud: [K('fniss-1', 1.6 + L('27') + 0.1)],
    bild: 'Kaninen tittar på sina fötter och lyfter ena foten. **Paus 1 s**, sedan Malin', ljudtext: 'kanin-ny-fniss-1', s: { vy: 'halv', glimt: '' } },
  { id: '28', d: 0.3 + L('28') + GLES, plats: 'Kaninens spår, närbild', malin: [M('28', 0.3)], ljud: [['glimt/glimt-1', 0.3 + ORD.langa], ['glimt/glimt-2', 0.3 + ORD.sma]],
    bild: 'De två långa glimtar på *"långa"*, de två små på *"små"*', ljudtext: 'glimt × 2', s: { vy: 'spar-kanin-nara', glimt: 'kanin' } },
  { id: '28b', d: 1.9 + L('28b') + 1.2 + GLES, plats: 'Kaninen, halvbild', malin: [M('28b', 1.9)], ljud: [['gaspning/gaspning-2', 0.1, 0.5], K('ja-1', 1.9 + L('28b') + 0.3)],
    bild: 'Kaninen gäspar länge **först** (1,65 s, Fix 2 "longer yawn"), sträcker sig. *Pausen:* nick, ett litet pip', ljudtext: 'gaspning-2, kanin-ny-ja-1', s: { vy: 'halv', glimt: '' } },
  { id: '28c', d: 0.4 + L('28c') + 1.0, plats: 'Boet i trädet', malin: [M('28c', 0.4)],
    bild: 'Kritan ritar ett litet bo av kvistar uppe i trädet, på den högra grenen (kritans teckning 4, ingen gisspaus; Fix 2 "fågelbo should be up in tree")', ljudtext: 'krita-ritar', s: { vy: 'bo', bo: 'kontur', kritan: true } },
  { id: '28d', d: 1.7 + L('28d') + GLES, plats: 'Boet i trädet', malin: [M('28d', 1.7)], ljud: [['glitter/glitter-2', 0.1], ['vingflax/vingflax-1', 0.45, 0.5], ['hopp-mjuk/hopp-mjuk-1', 1.25, 0.3], ['fagel-pip/fagel-pip-1', 1.5, 0.6]],
    bild: 'Boet fylls i. Fågeln flyger in från vänster, landar i boet, ett litet skutt och sätter sig, blundar på *"God natt"*', ljudtext: 'glitter, vingflax, hopp-mjuk, fagel-pip', s: { bo: 'ja', kritan: false, fagel: 'bo' } },
  { id: '28e', d: 1.4 + L('28e') + GLES, plats: 'Trädet', malin: [M('28e', 1.4)], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.2, 0.3], ['hopp-mjuk/hopp-mjuk-1', 0.6, 0.3], ['hopp-mjuk/hopp-mjuk-2', 1.0, 0.3]],
    bild: 'Ekorren skuttar upp längs stammen och kryper in i hålet i trädet. Huvudet sitter i hålet, klippt till öppningen, ögat och nosen syns (Fix 6), och blundar på *"God natt"* (Fix 2)', ljudtext: 'hopp-mjuk × 3', s: { vy: 'trad', ekorre: 'hal' } },
  { id: '29', d: M29 + L('29') + GLES, plats: 'Stubben, kaninen ligger', malin: [M('29', M29)], ljud: [['knarr-sno/knarr-sno-1', 0.3, 0.5], ['gaspning/gaspning-2', 1.2, 0.5], ['knarr-sno/knarr-sno-2', 2.8, 0.5], K('brr-1', BRR29)],
    bild: 'Kaninen skuttar tillbaka till stubben, gäspar, hukar och tippar över på sidan i snön (landar på 2,8 s). **Först** hackar den till och huttrar: brr (3,2 s), paus 0,8 s, **sedan** Malin (Fix 6, visa, vänta, säg)', ljudtext: 'knarr-sno, gaspning-2, kanin-ny-brr-1', s: { vy: 'ligg', kanin: 'ligger', plats: 'ligg', glimt: '' } },
  { id: '29b', d: 0.4 + L('29b') + GISS, plats: 'Snön bredvid kaninen', malin: [M('29b', 0.4)],
    bild: 'Kritan ritar något stort och fyrkantigt på snön bredvid kaninen. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'tacke', tacke: 'kontur', kritan: true } },
  { id: '29c', d: 1.8 + L('29c') + 0.8 + GLES, plats: 'Kaninen under täcket', malin: [M('29c', 1.8)], ljud: [['glitter/glitter-3', 0.1], ['prassel-tyg/prassel-tyg-1', 0.6], K('mmm-1', 1.8 + L('29c') + 0.1)],
    bild: 'Täcket fylls i och glider över kaninen. Kaninen myser, öronen sjunker', ljudtext: 'glitter, prassel-tyg, kanin-ny-mmm-1', s: { tacke: 'ja', kanin: 'tacke', kritan: false } },   // grind 6: kvar i täckets vy medan täcket glider över kaninen
  { id: '29d', d: 0.3 + L('14') + 1.0 + GLES, plats: 'Kaninen under täcket, närbild', malin: [M('14', 0.3)], ljud: [['kanin-tack/kanin-tack-1', 0.3 + L('14') + 0.2]],
    bild: 'Kaninen nickar under täcket (rad 14:s tagning)', ljudtext: 'kanin-tack-1', s: { vy: 'nara-ligg' } },
  { id: '30', d: 0.5 + L('30') + GLES, plats: 'Hela uppslaget', malin: [M('30', 0.5)],
    bild: 'Månen, de två stjärnorna och de små, fågeln sover i boet och ekorren i hålet, allt blinkar lugnt', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '31', d: 0.6 + L('31') + 1.4 + GLES, plats: 'Kaninen under täcket', malin: [M('31', 0.6)], ljud: [K('mmm-1', 0.6 + L('31') + 0.3)],
    bild: 'Kaninen under täcket myser. *Pausen:* mmm och nick', ljudtext: 'kanin-ny-mmm-1', s: { vy: 'ligg' } },
  { id: '32', d: 0.2 + L('32') + GLES, plats: 'Kaninen under täcket', malin: [M('32', 0.2)], bild: 'Samma', ljudtext: '–', s: {} },
  { id: '33', d: 0.3 + L('33') + GLES, plats: 'Kvällen, helbild', malin: [M('33', 0.3)], bild: 'Kameran glider ut till hela uppslaget: månen, stjärnorna, kaninen under täcket och trädet (Fix 6: förut klipptes kaninen av underkanten)', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '34', d: 0.3 + L('34') + 0.6, plats: 'Månen', malin: [M('34', 0.3)], ljud: [['glimt/glimt-1', 0.5]], bild: 'Månen glimtar, hela månen och de två stjärnorna i bild (Fix 6)', ljudtext: 'glimt', s: { vy: 'mane-hej' } },
  { id: '35', d: 0.3 + L('35') + 1.0, plats: 'Stjärnorna', malin: [M('35', 0.3)], ljud: [['glimt/glimt-1', 0.4, 0.6], ['glimt/glimt-2', 0.8, 0.6]],
    bild: 'Stjärnorna, var sin glimt', ljudtext: 'glimt × 2', s: { vy: 'himmel' } },
  { id: '36', d: 0.3 + L('36') + 0.8, plats: 'Trädet: fågeln och ekorren sover', malin: [M('36', 0.3)], ljud: [['fagel-pip/fagel-pip-2', 0.3 + ORD.fageln]],
    bild: 'Fågeln sover i boet och vickar lite på *"fågeln"*, ekorren sover i hålet och vickar på *"ekorren"*. Ingen pärmkant, inget bord (Fix 6)', ljudtext: 'fagel-pip-2', s: { vy: 'statister' } },
  { id: '37', d: 0.3 + L('37') + 1.6, plats: 'Kaninen under täcket', malin: [M('37', 0.3)], ljud: [[PL ? 'kanin-gullig/kanin-hejda-3' : 'kanin-gullig/kanin-hejda-2', 0.3 + L('37') + 0.1]],   // PL: "Pa, pa!"
    bild: 'Kaninen vinkar liggande under täcket, sedan blundar den', ljudtext: 'kanin-hejda-2', s: { vy: 'hejda' } },
  { id: '38', d: 3.05, plats: 'Skrivbordet', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]],
    bild: 'Kameran glider ut, korten fälls ner (kaninen först), pärmen slås igen, kritirisen (`SLUTET`)', ljudtext: 'prassel-tyg, landa-mjuk, musik E', s: { vy: 'bord', parm: 0, kort: 0 } },
];
// läget ärvs från raden före
{ let s = {}; for (const r of RADER) r.s = s = { ...s, ...r.s }; }
