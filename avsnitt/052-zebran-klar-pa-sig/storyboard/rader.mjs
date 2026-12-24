// Raderna för 052 Zebran klär på sig: ett uppslag per rad (manus.md). Scenen läser rader.json, som den här filen skriver:
//   node avsnitt/052-zebran-klar-pa-sig/storyboard/rader.mjs     -> ../scener/sovrummet/rader.json
// d = radens längd i s. malin = [[replikens nr i ../rost.txt, sekunder in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a,
// sekunder in i raden]]. Längderna mäts med ffprobe på assets/ljud/roster/zebran-klar-pa-sig/<namn>.m4a. Tills rösten är inspelad
// (grind 3) uppskattas de ur texten (UPPSKATTAD), så en ny tagning räknar om tiderna av sig själv.
//   EN=1 node avsnitt/052-zebran-klar-pa-sig/storyboard/rader.mjs -> ../scener/sovrummet/rader-en.json: engelska versionen (Shannys repliker
//   i roster/zebran-klar-pa-sig-en/ via rostdata-en.mjs, engelska ordtider i ORD, zebrans ljud ur <familj>-en/ där en engelsk fil finns), 2026-12-04
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const HAR = new URL('./', import.meta.url).pathname, ROSTER = new URL('../../../assets/ljud/roster/zebran-klar-pa-sig/', import.meta.url).pathname;
const rader = readFileSync(HAR + '../rost.txt', 'utf8').trim().split('\n').map(l => l.match(/^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)$/).slice(1));
// ponytail: uppskattning ca 14 tecken/s + 0,4 s per "…", byts mot ffprobe så fort filen finns
const gissa = text => +(0.35 + text.length / 14 + 0.4 * (text.match(/…/g) || []).length).toFixed(2);
const UPPSKATTAD = [];
const langd = (namn, text) => existsSync(ROSTER + namn + '.m4a')
  ? +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ROSTER + namn + '.m4a'])).toFixed(2)
  : (UPPSKATTAD.push(namn), gissa(text));
// PL=1: polska versionen (Julia, rostdata-pl.mjs, 2026-12-24), samma rytm som den engelska med egna ordtider
export const DE = globalThis.process?.env.DE === '1', PL = globalThis.process?.env.PL === '1', EN = DE || PL || globalThis.process?.env.EN === '1';
export const X = PL ? '-pl' : DE ? '-de' : EN ? '-en' : '';   // DE=1: tyska versionen (Mama, 2026-12-13), samma rytm som den engelska (PAUS, SLAG) med egna ordtider
// Engelska: Shanny är snabbare (Sanna 4/12 "Shanny is overall a bit too fast"): rösten rörs inte (minnet malin-taltempo), i stället räknas
// varje replik PAUS längre, så att allt efter den (zebrans svar, nästa replik, scenens reaktioner via rader-en.json) kommer 0,6 s senare.
export const PAUS = EN ? 0.6 : 0;
export const ROST = EN ? (await import(`./rostdata${X}.mjs`)).ROST.map(([n, t, l]) => [n, t, l ? +(l + PAUS).toFixed(2) : 0])
  : rader.map(([namn, text]) => [namn, text, langd(namn, text)]);
// Engelska replik 10 delad vid pausen efter "first?" (5,67 s), så att zebran hinner svara (Sanna 4/12, 0:56 "make some time to let zebra
// reply to what goes on first"): 10 = 10a, 54 = 10b (ROST-platser efter de 53 svenska; rostdata-en.mjs har hela tagningen).
if (EN) { const ENR = new URL(`../../../assets/ljud/roster/zebran-klar-pa-sig${X}/`, import.meta.url).pathname,
  m = n => +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ENR + n + '.m4a'])).toFixed(2) + PAUS;
  ROST[9] = ['10a-kla-pa-kroken-forst', PL ? 'No to się ubieramy! Tu wiszą ubranka. Hmm… od czego zaczniemy?' : DE ? 'Erst mal anziehen! Da hängen die Sachen. Hm… was kommt zuerst?' : "Let's get dressed! Clothes on the hook. Hmm… what goes on first?", m('10a-kla-pa-kroken-forst')];
  ROST[53] = ['10b-strumporna-bra-ide', PL ? 'Od skarpetek? No pewnie! Najpierw skarpetki.' : DE ? 'Die Socken? Genau! Erst die Socken.' : 'Socks? Good idea! Socks first.', m('10b-strumporna-bra-ide')]; }
const L = n => ROST[n - 1][2];
const PA_MATT = { 11: 1.99, 30: 1.86, 33: 1.97, 39: 1.99, 49: 1.55, 52: 1.43 };   // 49, 52: tagning 4 (2026-11-26)
// nya repliker (49, 52) innan de mätts: uppskattat ur texten fram till "…"
// Ordtider inne i replikerna (s från replikens början), svenska och engelska (receptändring 3; scenen läser bara ORD ur rader.json):
//   pa = ordet efter "…" i 11, 30, 33, 39, 49, 52 (plagget landar); rad10 = replik 10: klippen (krok, tillbaka, str), zebrans två ljud
//   (nyfiken, svar); kul = [nicket, skuttet] i replik 9; upp18 = "tillsammans"/"together" (öronen lyfts); lyft25 = "där inne"/"in there"
//   (mössans kant lyfts); klader = strumpor, mössa, halsduk, jacka, stövlar i 53 (varje plagg glimtar).
// Engelska: tystnaderna i Shannys filer (silencedetect) och whisper ord för ord, 2026-12-04. Svenska som förut (bråkdelar av replikens längd).
export const ORD = PL
  ? { pa: { 11: 1.53, 30: 1.21, 33: 1.28, 39: 1.50, 49: 1.49, 52: 1.26 },   // Julia, silencedetect −35 dB + whisper på bitarna 2026-12-24
      rad10: { krok: 1.37, nyfiken: 2.3, tillbaka: 2.74, svar: 4.65, b: 7.35, str: 2.09, strNr: 54 },   // 10a 4,45 s, 10b = "Od skarpetek? …", str = "Najpierw"
      kul: [0.8, 1.73], upp18: 1.2, lyft25: 1.01, klader: [0.07, 1.11, 1.48, 2.52, 3.37] }
  : DE
  ? { pa: { 11: 1.12, 30: 1.14, 33: 1.24, 39: 1.14, 49: 1.20, 52: 1.34 },   // Mama, mätt med fonemen i qa-uttal.py 2026-12-13
      rad10: { krok: 1.2, nyfiken: 1.55, tillbaka: 2.85, svar: 4.57, b: 7.26, str: 1.62, strNr: 54 },
      kul: [1.2, 1.9], upp18: 1.0, lyft25: 1.06, klader: [0.16, 0.82, 1.52, 2.14, 3.12] }
  : EN
  ? { pa: { 11: 1.21, 30: 1.14, 33: 1.41, 39: 1.16, 49: 1.32, 52: 1.19 },
      rad10: { krok: 1.3, nyfiken: 1.64, tillbaka: 3.95, svar: 5.87, b: 8.56, str: 2.18, strNr: 54 },   // svar efter 10a (5,67 s), 10b (54) börjar när pratet (2,4 s) är klart; närbilden på "Socks first." i 10b
      kul: [1.5, 2.45], upp18: 2.5, lyft25: 1.45, klader: [0.05, 0.86, 1.47, 2.37, 3.48] }
  : { pa: Object.fromEntries([11, 30, 33, 39, 49, 52].map(n => [n, PA_MATT[n] ?? +(0.35 + ROST[n - 1][1].split('…')[0].length / 14 + 0.4).toFixed(2)])),   // "på foten / på huvudet / runt halsen" börjar här i tagning 2 (tystnaden efter "…" slutar, mätt 2026-11-25)
      rad10: { krok: 1.5, nyfiken: 2.0, tillbaka: 5.0, svar: 7.3, str: 9.6 },   // replik 10 har 2 s paus efter "… först?" (7,0 s in i filen): zebran svarar där
      kul: [L(9) * 0.45, L(9) * 0.72], upp18: L(18) * 0.7, lyft25: L(25) * 0.5, klader: [0.05, 0.25, 0.45, 0.62, 0.9].map(k => L(53) * k) };
const PA = n => ORD.pa[n];

// Zebrans röst: gnagg-mjuk (027, Sannas mjukare tagningar), hej/hej då på svenska ur gnagg-gullig, nej ur gnagg-nej.
const Z = (k, b = '') => `gnagg-mjuk/gnagg-mjuk-${k}${b ? '-' + b : ''}`;
const HEJ = 'gnagg-gullig/gnagg-gullig-1c', HEJDA = 'gnagg-gullig/gnagg-gullig-8c', NEJ = 'gnagg-nej/gnagg-nej-3';
const SVAR10 = 'gnagg-gullig/gnagg-gullig-7b';   // zebrans svar i replik 10 (pratet, 2,4 s)
const SVAR = 1.0;   // pausen där zebran svarar innan Malin reagerar
export const VANTA = 4.0, HJALP = 5.0, TACK = 1.3;   // gisspausen i ritintrot, frågan till barnet, zebrans svar på "Tack, kritan!" (ingen tack-fråga, Sanna 2026-11-27)

export const RADER = [
  // --- Kritan ritar halsduken på papperet ---
  { id: '01a', d: 3.6, malin: [[1, 0.5]], ljud: [['krita-ritar/krita-ritar-1', 0.3]], bild: 'kritan ritar halsdukens kontur, maskorna och tofsarna' },
  { id: '01b', d: 1.0 + L(2) + VANTA, malin: [[2, 1.0]], bild: 'konturen står, kritan svajar: barnet gissar' },
  { id: '01c', d: 0.9 + L(3) + 1.0, malin: [[3, 0.9]], ljud: [['glitter/glitter-1', 0.1]], bild: 'den riktiga halsduken fylls i, zoom in' },

  // --- Sovrummet: hej, snön ---
  { id: '1', d: 2.6 + L(4) + 1.0, malin: [[4, 2.6]], ljud: [['trav/trav-1', 0.2], [HEJ, 2.8 + L(4)]], bild: 'helbild, zebran trippar in och vinkar' },
  { id: '1b', d: 0.3 + L(5) + SVAR + L(6) + 0.6, malin: [[5, 0.3], [6, 0.3 + L(5) + SVAR]], ljud: [['gnagg-gullig/gnagg-gullig-7', 0.4 + L(5)]], bild: 'halvnära, nickar i pausen' },
  { id: '2', d: 0.6 + L(7) + 0.3 + SVAR + L(8) + 0.6, malin: [[7, 0.6], [8, 0.6 + L(7) + 0.3 + SVAR]], ljud: [['glimt/glimt-1', 0.3], [Z('fortjust'), 0.8 + L(7) + 0.3]], bild: 'närbild fönstret med snön, klipp till zebran' },
  { id: '3', d: 0.3 + L(9) + 0.9, malin: [[9, 0.3]], ljud: [[Z('fniss'), 0.3 + L(9) - 0.6]], bild: 'halvnära, nickar, glatt skutt på "Ja, vad kul!"' },
  { id: '4', d: EN ? 0.4 + ORD.rad10.b + L(54) + 0.6 : 0.4 + L(10) + 0.6, malin: EN ? [[10, 0.4], [54, 0.4 + ORD.rad10.b]] : [[10, 0.4]], ljud: [[Z('nyfiken'), 0.4 + ORD.rad10.nyfiken], [SVAR10, 0.4 + ORD.rad10.svar]], bild: 'helbild → närbild kroken → den blå strumpan' },

  // --- Strumpan, och den andra är borta ---
  { id: '5', d: 1.2 + L(11) + 2.0, malin: [[11, 1.2]], ljud: [['strumpa/strumpa-1', 1.2 + PA(11) - 0.3], ['tindra/tindra-3', 1.2 + PA(11) + 0.1], [Z('fortjust', 'b'), 1.4 + L(11)]], bild: 'närbild benen, strumpan glider på' },
  { id: '6', d: 1.3 + L(12) + 1.2, malin: [[12, 1.3]], ljud: [['pling/pling-1', 1.0], [Z('nyfiken', 'b'), 1.5 + L(12)]], bild: 'lyfter andra benet: ingen strumpa, förvånad' },
  { id: '7', d: 0.3 + L(13) + 1.2 + L(14) + 0.8, malin: [[13, 0.3], [14, 0.3 + L(13) + 1.2]], ljud: [[NEJ, 0.5 + L(13) + 1.2 + L(14)]], bild: 'närbild under pallen: bara golv' },
  { id: '8', d: 0.3 + L(15) + 1.2 + L(16) + 0.8, malin: [[15, 0.3], [16, 0.3 + L(15) + 1.2]], ljud: [[Z('nej'), 0.5 + L(15) + 1.2 + L(16)]], bild: 'närbild i korgen: tom' },
  { id: '9', d: 1.6 + L(17) + SVAR + L(18) + 0.8, malin: [[17, 1.6], [18, 1.6 + L(17) + SVAR]], ljud: [[Z('trumpen'), 1.7 + L(17)]], bild: 'närbild, öronen faller, lite ledsen' },

  // --- Barnet hittar strumpan direkt (Sanna 2026-11-25: "put on sock first and find it too not at the end") ---
  { id: '22a', d: 0.3 + L(37) + 2.0, malin: [[37, 0.3]], bild: 'bred bild mot dörren, stövlarna och pallen' },
  { id: '22b', d: 1.6, ljud: [['glimt/glimt-1', 0.2]], bild: 'närbild stöveln, strumpan skimrar direkt (Sanna 2026-11-25: "find sock earlier when they are looking")' },
  { id: '23', d: 0.5 + L(38) + 1.0, malin: [[38, 0.5]], ljud: [['tindra/tindra-4', 0.5], [Z('fortjust'), 0.7 + L(38)]], bild: 'strumpan i stöveln skimrar tydligt, zebran skuttar' },
  { id: '24', d: 1.6 + L(39) + SVAR + 0.7 + L(40) + 0.8, malin: [[39, 1.6], [40, 1.6 + L(39) + SVAR + 0.7]], ljud: [['strumpa/strumpa-2', 1.6 + PA(39) - 0.3], ['tindra/tindra-3', 1.6 + PA(39) + 0.1], [Z('mysig-suck', 'c'), 1.7 + L(39)]],
    bild: 'kudden lutar, strumpan glider fram och på hoven' },

  // --- Kritan ritar mössan, för liten, för stor, lagom ---
  { id: '10', d: 0.3 + L(19) + 0.5, malin: [[19, 0.3]], ljud: [['swoosh/swoosh-1', 0.1]], bild: 'halvnära, kritan flyger in' },
  { id: '11', d: 0.3 + L(20) + 3.0 + 3.0 + L(21) + 0.6, malin: [[20, 0.3], [21, 0.3 + L(20) + 6.0]], ljud: [['krita-ritar/krita-ritar-2', 0.3 + L(20)], [Z('nyfiken'), 0.3 + L(20) + 3.5], ['glitter/glitter-2', 0.3 + L(20) + 6.0], [Z('fortjust'), 0.5 + L(20) + 6.0 + L(21)]],
    bild: 'kritan ritar en mössa i luften, gisspaus, den fylls i pytteliten' },
  { id: '12', d: 1.4 + L(22) + 1.0, malin: [[22, 1.4]], ljud: [['prassel-tyg/prassel-tyg-1', 0.3], ['pop/pop-1', 1.3], [Z('fniss'), 1.6 + L(22)]], bild: 'den lilla mössan sitter på örat' },
  // rad 13: långa fnisset (2,8 s) hörs klart före klippet
  { id: '13', d: 0.3 + L(23) + 2.4 + L(24) + 0.8 + L(25) + SVAR + 1.5, malin: [[23, 0.3], [24, 0.3 + L(23) + 2.4], [25, 0.3 + L(23) + 2.4 + L(24) + 0.8]],
    ljud: [['krita-ritar/krita-ritar-3', 0.3 + L(23)], ['prassel-tyg/prassel-tyg-1', 0.3 + L(23) + 2.0], ['landa-mjuk/landa-mjuk-1', 0.3 + L(23) + 3.1], [Z('langt-fniss'), 0.4 + L(23) + 2.4 + L(24) + 0.8 + L(25)]],
    bild: 'kritan ritar en jättestor, den glider ner över ögonen; "där inne": kanten lyfts' },
  { id: '14', d: 0.3 + L(26) + 3.0 + L(27) + 0.9, malin: [[26, 0.3], [27, 0.3 + L(26) + 3.0]],
    ljud: [['swoosh/swoosh-2', 0.2], ['krita-ritar/krita-ritar-4', 0.3 + L(26)], ['glitter/glitter-3', 0.3 + L(26) + 2.9], [Z('fortjust'), 0.5 + L(26) + 3.0 + L(27)]],
    bild: 'den stora glider av, kritan ritar en tredje, lagom, fylls i' },
  { id: '15', d: 0.3 + L(28) + TACK, malin: [[28, 0.3]], ljud: [[Z('hej', 'b'), 0.5 + L(28)]], bild: 'zebran tittar på mössan, öronen reser sig' },
  // replik 29 ("Tack!") används inte längre: Malin säger direkt "Tack, kritan!" i rad 15 (QA 2026-11-27). Förtjust-ljudet slutar före klippet.
  { id: '16', d: 1.6, ljud: [[Z('fortjust', 'b'), 0.3]], bild: 'nickar' },
  { id: '17', d: 1.0 + L(30) + SVAR + 0.4 + L(31) + 0.7, malin: [[30, 1.0], [31, 1.0 + L(30) + SVAR + 0.4]], ljud: [['prassel-tyg/prassel-tyg-1', 1.0 + PA(30) - 0.6], ['pop/pop-2', 1.0 + PA(30)], [Z('fniss', 'b'), 1.1 + L(30)]],
    bild: 'mössan glider ner på huvudet, kritan flyger ut' },

  // --- Halsduken ---
  { id: '18', d: 0.8 + L(32) + 0.8, malin: [[32, 0.8]], ljud: [['glimt/glimt-2', 0.4]], bild: 'närbild halsduken på kroken, den glimtar' },
  { id: '19', d: 1.2 + L(33) + 1.4, malin: [[33, 1.2]], ljud: [['prassel-tyg/prassel-tyg-1', 1.2 + PA(33) - 0.8], ['tindra/tindra-4', 1.2 + PA(33) + 0.2], [Z('fortjust'), 1.2 + L(33) + 0.2]], bild: 'halsduken glider från kroken runt halsen, glad närbild' },
  { id: '20', d: 0.5 + L(34) + SVAR + 0.9, malin: [[34, 0.5]],   // "Mm, du tycker om halsduken." (35) borttagen (Sanna 2026-11-26)
    ljud: [[Z('mysig-suck'), 0.6 + L(34)]], bild: 'närbild, gosar in mulen i halsduken' },

  // --- Jackan (grön, ritad i kod som strumporna) och stövlarna (Sanna 2026-11-25: "zebra need shoes and jacket too") ---
  { id: 'J1', d: 0.8 + L(48) + 0.8, malin: [[48, 0.8]], ljud: [['glimt/glimt-1', 0.4]], bild: 'närbild jackan på andra knoppen, den glimtar' },
  { id: 'J2', d: 1.2 + L(49) + 1.6, malin: [[49, 1.2]], ljud: [['prassel-tyg/prassel-tyg-1', 1.2 + PA(49) - 0.8], ['tindra/tindra-4', 1.2 + PA(49) + 0.1], [Z('mysig-suck'), 1.2 + L(49) + 0.3]], bild: 'jackan glider från knoppen in på kroppen, ärmarna kommer, mysig närbild' },
  { id: 'S1', d: 0.3 + L(50) + HJALP, malin: [[50, 0.3]], ljud: [[Z('nyfiken', 'b'), 0.6 + L(50)], ['glimt/glimt-1', 0.3 + L(50) + 1.2]], bild: 'zebran tittar på hovarna, klipp till stövlarna vid dörren som skimrar: barnet svarar' },
  { id: 'S2', d: 0.3 + L(51) + SVAR, malin: [[51, 0.3]], ljud: [[Z('fortjust'), 0.5 + L(51)]], bild: 'halvnära, zebran nickar och skuttar' },
  { id: 'S3', d: 1.4 + L(52) + 1.6, malin: [[52, 1.4]], ljud: [['swoosh/swoosh-1', 1.2], ['landa-mjuk/landa-mjuk-1', 1.4 + PA(52)], ['tindra/tindra-3', 1.4 + PA(52) + 0.15], [Z('fniss'), 1.4 + PA(52) + 1.3]], bild: 'stövlarna hoppar från dörren till hovarna, glad närbild på benen' },

  // --- Färdig, hej då ---
  { id: '25', d: 0.6 + L(53) + 0.3 + L(42) + 1.0, malin: [[53, 0.6], [42, 0.6 + L(53) + 0.3]], ljud: ORD.klader.map((k, i) => [`glimt/glimt-${1 + i % 2}`, 0.6 + k]).concat([[Z('fortjust', 'b'), 1.2 + L(53) + 0.3 + L(42)]]),
    bild: 'halvbild, allt på, varje plagg glimtar när det nämns, stolt' },
  { id: '26', d: 0.4 + L(43) + SVAR + L(44) + 1.2, malin: [[43, 0.4], [44, 0.4 + L(43) + SVAR]], ljud: [[Z('hej'), 0.5 + L(43)], [Z('langt-fniss', 'b'), 0.5 + L(43) + SVAR + L(44)]], bild: 'tittar mot snön, nickar' },
  { id: '27', d: 0.6 + L(45) + SVAR + L(46) + 0.6, malin: [[45, 0.6], [46, 0.6 + L(45) + SVAR]], ljud: [[HEJDA, 0.7 + L(45)]], bild: 'vinkar' },
  { id: '28', d: 0.3 + L(47) + 1.6, malin: [[47, 0.3]], ljud: [[Z('hejda'), 0.5 + L(47)]], bild: 'vinkar klart' },
  { id: '29', d: 2.5 + 0.6, bild: 'kritirisen runt zebran' },
];

// Receptets luft: 0,3 s extra (0,7 före Sannas "a bit faster pace" 2026-11-25) på varje rad med en replik (inte under ritintrots kontur och gisspaus).
// Reaktionsslagen (Sanna 2026-11-25, "strong reactions and expressions"): rad 5, 6, 17 och 24 har en närbild på zebrans känsla efter händelsen.
export const GLES = 0.3;
for (const r of RADER) if (r.malin && !['01a', '01b'].includes(r.id)) r.d += GLES;
// Engelska: reaktionsslag (s) i slutet av raden efter frågor och händelser, så att zebrans svar, öronen, skuttet eller leendet hinner
// synas innan nästa replik (Sanna 4/12 "time for reactions", som SLAG i 066). Rader som redan har lång svans (5, S1) får inget, inte heller 4 och 22a (tystnaden blev över 3 s, QA).
export const SLAG = EN ? { 1: 0.4, 2: 0.6, 3: 0.6, 6: 1.0, 7: 0.6, 8: 0.6, 9: 0.8, 23: 0.6, 24: 0.3, 10: 0.6, 11: 0.4,
  12: 1.0, 13: 0.6, 14: 0.6, 15: 0.4, 17: 0.6, 19: 0.6, 20: 0.4, J2: 0.4, S2: 0.4, S3: 0.3, 25: 0.6, 26: 0.6, 27: 0.6, 28: 0.4 } : {};
if (EN) for (const r of RADER) r.d += SLAG[r.id] || 0;
for (const r of RADER) r.d = +r.d.toFixed(2);
// engelska: zebrans hej/hej då ur <familj>-en/ (samma filnamn) där en engelsk tagning finns (plan-alla-avsnitt.md, receptändring 4)
const EF = new URL('../../../assets/ljud/effekter/', import.meta.url).pathname;
if (EN) for (const r of RADER) for (const l of r.ljud || []) { const [fam, fil] = l[0].split('/'); if (existsSync(`${EF}${fam}${X}/${fil}.m4a`)) l[0] = `${fam}${X}/${fil}`; }
// polska: svenska ord i zebrans ljud (whisper 2026-12-24: "hej då", "nej" hörs som "Nie!") byts mot ordlösa läten ur samma familj; "Hej!" får vara kvar
const PL_LJUD = { [HEJDA]: Z('fortjust', 'b'), [Z('hejda')]: Z('fniss', 'b'), [NEJ]: Z('trumpen'), [Z('nej')]: Z('trumpen', 'b') };
if (PL) for (const r of RADER) for (const l of r.ljud || []) l[0] = PL_LJUD[l[0]] || l[0];
// polska: det nyfikna lätet i rad 4 läggs i Julias paus efter "ubranka." (2,29–2,74 s) och kortas så att det inte ligger under rösten
if (PL) RADER.find(r => r.id === '4').ljud.find(l => l[0] === Z('nyfiken')).push(0.45);   // tredje värdet = längd i s

if (process.argv[1] === new URL(import.meta.url).pathname) {
  writeFileSync(HAR + `../scener/sovrummet/rader${X}.json`, JSON.stringify({ RADER, ROST: ROST.map(([n, t, l]) => [n, l, t]), PA: Object.fromEntries([11, 30, 33, 39, 49, 52].map(n => [n, +PA(n).toFixed(2)])), UPPSKATTAD, ORD }, null, 1));
  const tot = RADER.reduce((a, r) => a + r.d, 0);
  console.log(`${RADER.length} rader, ${tot.toFixed(1)} s (${Math.floor(tot / 60)}:${String(Math.round(tot % 60)).padStart(2, '0')})${UPPSKATTAD.length ? `, ${UPPSKATTAD.length} repliker uppskattade` : ''}`);
}
