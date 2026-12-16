// 069 Räven och äpplena i boken: raderna, en stillbild per rad i manus.md (48 rader). bygg.mjs räknar tiderna, scenen läser samma rader.
// d = längd i s. malin = [[replikens nr i ROST, s in]]. ljud = [[fil under assets/ljud/effekter/, s in, volym]].
// s = läget (scen.js). Bara det nya skrivs, resten ärvs. Malins fart ändras aldrig.
import { E, AH, SKK, TRADX, TRADH, KRATTA, HOG1, HOG2, IG, IGH, FRAMME, GREPP, TASS, vidTrad, karraTrad, KARRA } from './matt.js';
export const TITEL = 'Räven och äpplena i boken', ROSTMAPP = 'raven-och-applena-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-1', 0.14];
export const UPPSKATTAD = false;
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-04
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (node verktyg/rostdata.mjs … --sprak de), 2026-12-15. EN är sann även för tyska: samma pauser och reaktionsslag.
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias längder i rostdata-pl.mjs (node verktyg/rostdata.mjs … --sprak pl), 2026-12-15. Som DE: EN är sann, samma pauser och reaktionsslag.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
  ['01-titta-en-bok', 1.73, 'Titta! En bok.'],
  ['02-host-i-boken', 2.04, 'Oj! Det är höst i boken!'],
  ['03-appeltrad', 3.23, 'Titta, äppelträd! Så många äpplen!'],
  ['04-hej-raven', 1.61, 'Hej, räven! Hej, hej!'],
  ['05-plocka-applen', 1.57, 'Vill du plocka äpplen, räven?'],
  ['06-applena-ar-mogna', 1.79, 'Ja, nu är äpplena mogna.'],
  ['07-var-ska-applena-ligga', 1.82, 'Men var ska äpplena ligga?'],
  ['08-kritan-ritar-runt', 2.29, 'Titta, kritan ritar något runt.'],
  ['09-ett-hjul', 2.11, 'Ett hjul … Vad blir det nu?'],
  ['10-en-skottkarra', 2.40, 'En skottkärra! Varsågod, räven.'],
  ['11-tack-kritan', 1.00, 'Tack, kritan!'],
  ['12-raven-skakar', 2.25, 'Räven skakar på trädet.'],
  ['13-ett-apple', 0.87, 'Ett äpple.'],
  ['14-tva-applen', 1.01, 'Två äpplen.'],
  ['15-tre-applen', 1.14, 'Tre äpplen!'],
  ['16-apple-pa-huvudet', 2.05, 'Oj! Ett äpple på huvudet!'],
  ['17-applet-rullar-ivag', 2.28, 'Ha ha! Och nu rullar äpplet iväg.'],
  ['18-ska-du-hamta', 1.88, 'Räven, ska du hämta äpplet?'],
  ['19-ta-med-skottkarran', 2.12, 'Bra idé! Ta med dig skottkärran.'],
  ['20-hjulet-snurrar', 2.68, 'Hjulet snurrar, runt, runt, runt.'],
  ['21-ser-du-applet', 1.82, 'Var är äpplet nu? Ser du det?'],
  ['22-vid-lovhogen', 2.28, 'Där! Äpplet ligger vid lövhögen.'],
  ['23-lovhogen-snarkar', 2.33, 'Men … lövhögen snarkar!'],
  ['24-vem-snarkar', 1.34, 'Vem är det som snarkar?'],
  ['25-en-igelkott', 2.51, 'En igelkott! Hej, igelkotten!'],
  ['26-smakar-pa-applet', 3.49, 'Igelkotten smakar på äpplet. Mums!'],
  ['27-sova-hela-vintern', 3.83, 'Nu gäspar den. Igelkotten ska sova hela vintern.'],
  ['28-loven-blaser-bort', 2.40, 'Oj då! Alla löven blåste bort.'],
  ['29-inga-lov-att-sova-i', 3.00, 'Hm … nu har igelkotten inga löv att sova i.'],
  ['30-kritan-ritar-langt', 2.59, 'Kritan ritar något långt. Vad blir det?'],
  ['31-en-kratta', 2.18, 'En kratta! Varsågod, räven.'],
  ['32-tack-for-krattan', 1.48, 'Tack för krattan, kritan!'],
  ['33-kratta-lov-1', 2.05, 'Kratta, kratta … löv!'],
  ['34-en-liten-lovhog', 1.45, 'En liten lövhög.'],
  ['35-kratta-lov-2', 2.04, 'Kratta, kratta … löv!'],
  ['36-en-mellanstor-lovhog', 1.62, 'En mellanstor lövhög.'],
  ['37-kratta-lov-3', 1.96, 'Kratta, kratta … löv!'],
  ['38-en-stor-lovhog', 1.68, 'En stor lövhög!'],
  ['39-kryper-in', 2.19, 'Nu kryper igelkotten in i löven.'],
  ['40-raven-baddar-om', 4.51, 'Räven bäddar om den. Ett löv … två löv … tre löv.'],
  ['41-god-natt', 1.27, 'God natt, igelkotten.'],
  ['42-ater-tyst', 3.08, 'Räven äter ett äpple. Tyst, tyst.'],
  ['43-hej-da-appeltraden', 1.41, 'Hej då, äppelträden!'],
  ['44-hej-da-skottkarran', 2.44, 'Hej då, skottkärran! Hej då, krattan!'],
  ['45-sov-gott', 2.00, 'Hej då, igelkotten. Sov gott.'],
  ['46-hej-da-raven', 1.00, 'Hej då, räven!'],
  ['47-vi-ses-snart', 2.22, 'Hej då! Vi ses snart!'],
  ['48-fin-dag', 4.10, 'Vilken fin dag! Men nu är det dags att säga hej då.'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const L = n => ROST[n - 1][1];
const LSV = n => ROST_SV[n - 1][1];
// tider inne i repliker (s från replikens start): lovn = "Ett löv … två löv … tre löv" / "One leaf… two leaves… three leaves" (whisper + silencedetect)
// de: "Ein Blatt… zwei Blätter… drei Blätter" (whisper -ml 1 + silencedetect på Mamas fil, 2026-12-15)
// pl: "Jeden listek… dwa listki… trzy listki" (whisper -ml 1 -dtw + silencedetect −32 dB på Julias fil, 2026-12-15)
export const ORD = { lovn: PL ? [0.05, 1.22, 2.38] : DE ? [0.12, 1.04, 2.17] : EN ? [1.35, 2.60, 3.96] : [1.74, 2.83, 3.95] };
export const GLES = 1.0, PAUS = 0.6, GISS = 3.0;   // reaktionsslaget i radens slut, luften mellan repliker, gisspausen

const Y = 0.075, F = (p, e = 'glad', po = {}) => ({ p, e, po }), PUSH = { rikt: -0.8, bada: 1 };
const VID = vidTrad, KT = karraTrad, kt = (n, k, o = {}) => ({ p: KT(n), n: k, ...o });
const HEM = [0.98, 0.3], RITK = [1.2, 0.3];                  // räven hemma vid det gröna trädet, och när kritan ritar kärran
const luft = (n, h) => [KT(n)[0] + 330 * SKK, Y + h, KT(n)[1] - 0.02];
const tal = n => [[n, [KT(['gront', 'gult', 'rott'][n - 1])[0] + 0.03, Y + 0.28, 0.1]]];
const KF = { p: [FRAMME[0] - GREPP, FRAMME[1] + 0.035], n: 3 }, APPLE4 = [-0.86, Y + AH * 0.42, 0.44], UT = [0.04, 0.1];
const krGrepp = g => [g[0] - TASS - 0.004, g[1] - 0.008, -0.06];   // krattan upprätt, skaftet vid tassens spets
const G1 = [0, 0.46], G2 = [-0.18, 0.46], G3 = [-0.4, 0.46], GS = [-0.36, 0.42];
const START = { vy: 'bord', parm: 0, kort: 0, fig: null, plockat: [], fjarde: 0, skaka: null, lost: {}, karra: null, atit: 0, kratta: null, hog1: 1, hog2: 0, ig: null, marklov: 0, yra: 0, drag: null, tacke: 0, kontur: null, delar: 0, siffra: null, glimt: null, zz: null };
const ENG = { siffra: null, glimt: null, zz: null, skaka: null };   // gäller bara sin rad
// en rad: rep = [replik, luft före]; d räknas ur replikerna + svans
// rävens engelska tagningar (rav-gullig-en) är 7–11 dB starkare än de svenska (ebur128): ner till samma nivå
// PL: rävens hej är den svenska tagningen (polskt "hej"), hej då "Pa, pa!" (rav-gullig-pl/) har samma topp som den svenska: ingen ändring
const EN_VOL = PL ? {} : DE   // DE: de tyska Hallo!/Tschüss! (rav-gullig-de/) lika starka som de engelska (ebur128, 2026-12-15)
  ? { 'rav-gullig/rav-gullig-1': 0.4, 'rav-gullig/rav-gullig-1b': 0.12, 'rav-gullig/rav-gullig-8': 0.36, 'rav-gullig/rav-gullig-8b': 0.48 }
  : { 'rav-gullig/rav-gullig-1': 0.47, 'rav-gullig/rav-gullig-1b': 0.35, 'rav-gullig/rav-gullig-8': 0.27, 'rav-gullig/rav-gullig-8b': 0.38 };
// EN: ljudens tider flyttas med Shannys längd (före repliken orörda, inne i den i proportion, efter den med skillnaden); fast = tiderna redan rätt.
// enPaus 0,6 s bara där Shannys replik är kortare än Malins (som 068), annars 0
// EN-QA 2026-12-05: rad 07 väntar ut rävens hela ljud (rav-gullig-5 har en tyst andra del som hamnade under "Hmm…"), EN ? 2.5 : 1.6. SV likadant 2026-12-13 (2.2, samma radlängd), och rad 32: rävens ljud 0,35 s tidigare så att det inte ligger under "Kratta".
function R(id, plats, rep, svans, bild, s = {}, ljud = [], fast = false) {
  let t = 0, ts = 0; const karta = [];
  const malin = rep.map(([n, fore]) => { t += fore; ts += fore; const m = [n, +t.toFixed(2)]; karta.push([ts, ts + LSV(n), t, t + L(n)]); t += L(n); ts += LSV(n); return m; });
  const tid = x => { let d = 0; for (const [a, b, c, e] of karta) { if (x < a) break; if (x < b) return c + (x - a) * (e - c) / (b - a); d = e - b; } return x + d; };
  if (EN && !fast) ljud = ljud.map(([f, x, ...v]) => [f, +tid(x).toFixed(2), ...v]);
  if (EN) ljud = ljud.map(([f, x, v]) => [f, x, +(v * (EN_VOL[f] ?? 1)).toFixed(2)]);
  const enPaus = rep.some(([n]) => L(n) < LSV(n)) ? 0.6 : 0;
  return { id, plats, bild, malin, ljud, ljudtext: ljud.map(l => l[0]).join(', ') || '–', d: +(t + svans).toFixed(2), s: { ...ENG, ...s }, enPaus };
}
const rav = n => `rav-gullig/rav-gullig-${n}`;
export const RADER = [
  R('01', 'Skrivbordet', [[1, 0.5]], 0.6, 'Den bruna boken med äpplet på pärmen', { ...START }, [['glimt/glimt-1', 0.2, 0.4]]),
  R('02', 'Kameran glider in', [[2, 1.2]], 1.4, 'Pärmen slås upp, korten fälls upp bakifrån', { vy: 'in', parm: 1, kort: 1 }, [['prassel-tyg/prassel-tyg-1', 0, 0.5], ['pop/pop-1', 0.7, 0.3]]),
  R('03', 'De tre träden', [[3, 1.0]], GLES, 'Kameran glider till träden, ett äpple gungar först', { vy: 'traden', glimt: [[TRADX.gult + 0.1, 0.62, 0]] }, [['prassel-buske/prassel-buske-1', 0.2, 0.2]]),
  R('04', 'Entrén, helbild', [[4, 2.6]], 1.6, 'Räven går in från höger, stannar, vinkar. Malin efter stoppet', { vy: 'entre', fig: F(HEM, 'jatteglad', { armar: [62, 0] }) }, [['tass/tass-1', 0.3, 0.2], ['tass/tass-2', 0.9, 0.2], ['tass/tass-3', 1.5, 0.2], [rav('1'), 4.3, 0.7]]),
  R('05', 'Halvbild', [[5, 1.0]], 2.4, 'Tittar upp mot äpplena, sedan på oss. Nick, svansen viftar', { vy: 'halv', fig: F(HEM, 'nyfiken', { upp: 0.6 }) }, [[rav('2'), 3.1, 0.7]]),
  R('06', 'Kronorna, närbild', [[6, 0.8]], GLES, 'Grönt, gult, rött: kameran glider längs kronorna', { vy: 'kronor', fig: null }, [['glimt/glimt-1', 0.6, 0.35], ['glimt/glimt-2', 1.6, 0.35]]),
  R('07', 'Halvbild', [[7, EN ? 2.5 : 2.2]], EN ? GLES : 0.4, 'Räven letar åt vänster och höger, marken är tom', { vy: 'halv', fig: F(HEM, 'tanker', { rikt: -0.6 }) }, [[rav('5'), 0.2, 0.6]]),
  R('08', 'Fri mark, räven bredvid', [[8, 0.6]], 1.2, 'Kritan ritar ett hjul', { vy: 'ritak', fig: F(RITK, 'nyfiken', { rikt: -0.5 }), kontur: 'karra', delar: 1 }, [['krita-ritar/krita-ritar-1', 0.2, 0.5]]),
  R('09', 'Fri mark, räven bredvid', [[9, 2.4]], GISS, 'Gissa 1: baljan, skaften, benet. Kritan svajar', { delar: 0, fig: F(RITK, 'tanker', { rikt: -0.5 }) }, [['krita-ritar/krita-ritar-2', 0.1, 0.5], [rav('5b'), 5.8, 0.6]]),
  R('10', 'Fri mark, räven bredvid', [[10, 0.9]], GLES, 'Skottkärran fylls och står klar före namnet', { kontur: null, karra: { p: KARRA }, fig: F(RITK, 'jatteglad', { rikt: -0.4 }) }, [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.5, 0.4], [rav('2b'), 3.6, 0.7]]),
  R('11', 'Närbild', [[11, 0.5]], GLES + 0.6, 'Räven nickar', { vy: 'nara', fig: F(RITK, 'jatteglad') }, [[rav('7'), 1.8, 0.6]]),
  R('12', 'Det gröna trädet', [[12, 1.4]], 0.8, 'Räven går fram och lägger tassarna på stammen', { vy: 'tr-gront', fig: F(VID('gront'), 'glad', PUSH), karra: kt('gront', 0) }, [['tass/tass-1', 0.2, 0.2], ['tass/tass-2', 0.7, 0.2]]),
  R('13a', 'Det gröna trädet', [], 1.8, 'Skakar, äpplet vickar och faller', { skaka: 'gront', plockat: ['gront'], lost: { gront: luft('gront', 0.3) } }, [['prassel-buske/prassel-buske-1', 0.2, 0.5], ['tra-knarr/tra-knarr-2', 0.3, 0.12]]),
  R('13', 'Det gröna trädet', [[13, 0.1]], GLES, 'Landar på "Ett", klistermärket 1', { lost: {}, karra: kt('gront', 1), fig: F(VID('gront'), 'jatteglad', PUSH), siffra: tal(1) }, [['apple-studs/apple-studs-1', 0.1, 0.5]]),
  R('14a', 'Det gula trädet', [], 4.4, 'Räven rullar kärran till det gula trädet, kameran åker med. Skakar, äpplet faller', { vy: 'tr-gult', fig: F(VID('gult'), 'glad', PUSH), karra: kt('gult', 1), skaka: 'gult', plockat: ['gront', 'gult'], lost: { gult: luft('gult', 0.3) } }, [['skottkarra/skottkarra-1', 0.3, 0.4], ['prassel-buske/prassel-buske-1', 2.9, 0.5]]),
  R('14', 'Det gula trädet', [[14, 0.1]], GLES, 'Landar på "Två", klistermärket 2', { lost: {}, karra: kt('gult', 2), fig: F(VID('gult'), 'jatteglad', PUSH), siffra: tal(2) }, [['apple-studs/apple-studs-2', 0.1, 0.5]]),
  R('15a', 'Det röda trädet', [], 4.4, 'Räven rullar kärran till det röda trädet, kameran åker med. Skakar, äpplet faller', { vy: 'tr-rott', fig: F(VID('rott'), 'glad', PUSH), karra: kt('rott', 2), skaka: 'rott', plockat: ['gront', 'gult', 'rott'], lost: { rott: luft('rott', 0.3) } }, [['skottkarra/skottkarra-1', 0.3, 0.4], ['prassel-buske/prassel-buske-1', 2.9, 0.5]]),
  R('15', 'Det röda trädet', [[15, 0.1]], 1.8, 'Landar på "Tre", klistermärket 3, räven stolt', { lost: {}, karra: kt('rott', 3), fig: F(VID('rott'), 'jatteglad', PUSH), siffra: tal(3) }, [['apple-studs/apple-studs-3', 0.1, 0.5], ['rav-fniss/rav-fniss-1', 1.5, 0.5]]),
  R('16', 'Halvbild', [[16, 3.0]], GLES, 'Ett fjärde äpple vickar, faller och duttar på huvudet. Paus 1 s', { vy: 'huvud', fjarde: 1, fig: F(VID('rott'), 'forvanad', { upp: 0.6 }), lost: { rott: [VID('rott')[0], Y + 0.3 + AH * 0.2, VID('rott')[1] + 0.02] } }, [['prassel-buske/prassel-buske-1', 0.2, 0.2], ['puff/puff-1', 1.9, 0.6]]),
  R('17', 'Det röda trädet, marken', [[17, 1.6]], 2.2, 'Äpplet glider av och rullar åt vänster framför kärran', { vy: 'rull', fig: F(VID('rott'), 'skrattar', { rikt: -0.4 }), lost: { rott: [KT('rott')[0] + 0.12, Y + AH * 0.42, 0.26, 1.2] } }, [['rull/rull-1', 0.6, 0.3], ['rav-fniss/rav-fniss-1', 4.2, 0.6]]),
  R('18', 'Närbild', [[18, 1.0]], 2.4, 'Tittar efter äpplet, sedan på oss. Nick', { vy: 'nara', fig: F(VID('rott'), 'nyfiken', { rikt: -0.7 }), lost: { rott: APPLE4 } }, [[rav('2c'), 3.1, 0.7]]),
  R('19', 'Halvbild', [[19, 1.4]], GLES, 'Räven går till skaften och tar i dem', { vy: 'karra', fig: F([KT('rott')[0] + GREPP, 0], 'glad', PUSH) }, [['tass/tass-3', 0.2, 0.2], ['tass/tass-4', 0.7, 0.2], [rav('7b'), 3.8, 0.6]]),
  R('20a', 'Halvbild', [], 1.6, 'Ansats, benen lyfter, kärran rullar', { fig: F([KT('rott')[0] + GREPP, 0], 'jatteglad', PUSH), karra: kt('rott', 3, { lyft: 0.044 }) }, [['skottkarra/skottkarra-1', 0.7, 0.5]]),
  R('20', 'Hjulet, närbild', [[20, 0.6]], 0.8, 'Hjulet snurrar genom några löv', { vy: 'hjul', fig: F([FRAMME[0] + 0.1, FRAMME[1]], 'glad', PUSH), karra: { p: [KF.p[0] + 0.1, KF.p[1]], n: 3, lyft: 0.044, v: 0.6 } }, [['skottkarra/skottkarra-1', 0, 0.5], ['prassel-lov/prassel-lov-1', 0.6, 0.25]]),
  R('21', 'Hela uppslaget', [[21, 1.0]], GISS, 'Framme, benen ner. Stilla, äpplet syns vid lövhögen. Barnet tittar', { vy: 'uppslag', fig: F(FRAMME, 'tanker', PUSH), karra: KF }, []),
  R('22', 'Lövhögen', [[22, 0.5]], GLES, 'Äpplet glimtar', { vy: 'hog-bred', fig: F(FRAMME, 'jatteglad'), glimt: [[APPLE4[0] + 0.04, APPLE4[1] + 0.05, APPLE4[2]]] }, [['glimt/glimt-1', 0.2, 0.5], [rav('2d'), 3.2, 0.7]]),
  R('23', 'Lövhögen, närbild', [[23, 3.6]], 0.8, 'Högen höjs och sänks, Z:or, mjuk snarkning (snark-katt, läggs på i boken.js)', { vy: 'hog', zz: [HOG1[0] + 0.08, Y + 0.24, HOG1[1]] }, []),   // snark-pip-1 och -2 lät som "bää" (Sanna 2026-12-13), boken.js lägger på snark-katt-1 lågt
  R('24', 'Lövhögen, närbild', [[24, 0.4]], GISS + 0.6, 'Gissa 2: Z:or, en liten nostipp sticker fram', { ig: { p: [HOG1[0] + 0.075, HOG1[1] + 0.035], o: 'blund' }, zz: [HOG1[0] + 0.08, Y + 0.24, HOG1[1]] }, []),
  R('25', 'Lövhögen, närbild', [[25, 1.2]], GLES, 'Igelkotten kikar fram, blinkar', { ig: { p: [HOG1[0] + 0.12, HOG1[1] + 0.035], o: 'oppen' } }, [['prassel-lov/prassel-lov-1', 0.1, 0.5], ['nos/nos-2', 4.0, 0.4], [rav('1b'), 4.6, 0.7]]),
  R('26', 'Igelkotten, närbild', [[26, 2.6]], 1.4, 'Luktar och tar två små tuggor först', { vy: 'hog-nara', ig: { p: [IG[0] + 0.01, IG[1] + 0.06], o: 'blund' }, lost: { tugg: APPLE4 } }, [['nos/nos-1', 0.2, 0.3], ['nom/nom-2', 1.3, 0.4], ['nom/nom-2', 2.0, 0.4]]),
  R('27', 'Igelkotten, närbild', [[27, 1.8]], GLES, 'Gäspar, ögonen blir smala', { ig: { p: [IG[0], IG[1] + 0.06], o: 'gasp', r: 0.06 } }, [['gaspning/gaspning-2', 0.2, 0.4]]),
  R('28', 'Lövhögen, vinden', [[28, 3.8]], GLES, 'Mild vind, löven lättar. Igelkotten står utan löv. Paus 0,8 s', { vy: 'hog-bred', hog1: 0.55, yra: 1, ig: { p: IG, o: 'oppen' }, fig: F(UT, 'forvanad'), lost: { tugg: [-0.94, Y + AH * 0.42, 0.62] } }, [['vind-host/vind-host-1', 0, 0.5], ['prassel-lov/prassel-lov-1', 0.8, 0.4]]),
  R('29', 'Igelkotten', [[29, 1.2]], 1.6, 'Den tomma marken, räven på oss', { hog1: 0, yra: 0, marklov: 24, ig: { p: IG, o: 'smal' }, fig: F(UT, 'ledsen') }, [[rav('5c'), 5.0, 0.5]]),
  R('30', 'Fri mark', [[30, 1.4]], GISS, 'Gissa 3: kritan ritar krattan, svajar', { vy: 'ritkr', kontur: 'kratta', fig: F([-0.24, 0.42], 'nyfiken', { rikt: -0.5 }) }, [['krita-ritar/krita-ritar-3', 0.2, 0.5]]),
  R('31', 'Fri mark', [[31, 0.9]], GLES, 'Krattan fylls', { kontur: null, kratta: [...KRATTA, 0], fig: F([-0.24, 0.42], 'jatteglad', { rikt: -0.4 }) }, [['glitter/glitter-1', 0.1, 0.5], ['pop/pop-1', 0.5, 0.4], [rav('2'), 3.4, 0.7]]),
  R('32', 'Halvbild', [[32, 0.8]], GLES + 0.4, 'Nickar, tar krattan', { vy: 'ritkr', fig: F([KRATTA[0] + TASS + 0.004, KRATTA[1] + 0.008], 'glad', PUSH) }, [[rav('7c'), EN ? 2.7 : 2.35, 0.6]]),
  R('33', 'Krattar', [[33, 0.4]], 0.4, 'Två tag åt vänster, löven glider', { vy: 'krattar', fig: F(G1, 'glad', PUSH), kratta: krGrepp(G1), marklov: 16, drag: [G1[0] - TASS - 0.1, 0.46] }, [['kratta/kratta-1', 0.3, 0.45], ['kratta/kratta-2', 1.2, 0.45]]),
  R('34', 'Den lilla högen', [[34, 0.4]], GLES, 'Liten hög, igelkotten bredvid', { vy: 'ny', drag: null, hog2: 0.4 }, [['glimt/glimt-1', 0.2, 0.35]]),
  R('35', 'Krattar', [[35, 0.4]], 0.4, 'Två tag till', { vy: 'krattar', fig: F(G2, 'glad', PUSH), kratta: krGrepp(G2), marklov: 8, drag: [G2[0] - TASS - 0.1, 0.46] }, [['kratta/kratta-3', 0.3, 0.45], ['kratta/kratta-1', 1.2, 0.45]]),
  R('36', 'Den mellanstora högen', [[36, 0.4]], GLES, 'Lika hög som igelkotten', { vy: 'ny', drag: null, hog2: 0.68 }, [['glimt/glimt-2', 0.2, 0.35]]),
  R('37', 'Krattar', [[37, 0.4]], 0.4, 'Två tag till', { vy: 'krattar', fig: F(G3, 'glad', PUSH), kratta: krGrepp(G3), marklov: 0, drag: [G3[0] - TASS - 0.1, 0.46] }, [['kratta/kratta-2', 0.3, 0.45], ['kratta/kratta-3', 1.2, 0.45]]),
  R('38', 'Den stora högen', [[38, 0.5]], 2.2, 'Stor hög, räven jätteglad, två små skutt', { vy: 'ny-bred', drag: null, hog2: 1.1, fig: F([-0.26, 0.42], 'jatteglad', { strack: 0.02 }), kratta: [KF.p[0] + 0.3, KF.p[1] + 0.05, 0.32], ig: { p: IG, o: 'oppen' } }, [['glimt/glimt-1', 0.2, 0.35], [DE || PL ? 'rav-fniss/rav-fniss-4' : 'rav-fniss/rav-fniss-3', 2.4, 0.6]]),
  R('39', 'Högen, närbild', [[39, 1.0]], 1.6, 'Igelkotten går in mellan halvorna', { vy: 'ny', ig: { p: [HOG2[0] - 0.12, HOG2[1] + 0.035], o: 'smal' }, fig: F([-0.26, 0.42], 'glad') }, [['smasteg/smasteg-1', 0.2, 0.3], ['prassel-lov/prassel-lov-1', 0.9, 0.4]]),
  R('40', 'Högen, räven', [[40, 0.8]], GLES, 'Rött, gult, brunt, ett på varje tal', { vy: 'ny-bred', fig: F(GS, 'glad', PUSH), ig: { p: [HOG2[0] + 0.12, HOG2[1] + 0.035], o: 'blund' }, tacke: 3, siffra: [[1, [HOG2[0] - 0.12, Y + 0.27, HOG2[1] + 0.09]], [2, [HOG2[0], Y + 0.3, HOG2[1] + 0.09]], [3, [HOG2[0] + 0.12, Y + 0.27, HOG2[1] + 0.09]]] }, (EN ? ORD.lovn.map(o => +(0.8 + o - 0.24).toFixed(2)) : [2.3, 3.4, 4.6]).map(x => ['prassel-lov/prassel-lov-1', x, 0.3]), true),
  R('41', 'Närbild', [[41, 1.0]], 2.0, 'Igelkotten blundar, högen andas', { vy: 'ny', fig: F([-0.26, 0.42]), zz: [HOG2[0] + 0.2, Y + 0.2, HOG2[1] + 0.05] }, []),
  R('42', 'Kärran, halvbild', [[42, 2.8]], 1.6, 'Räven tar det gröna äpplet, tuggar tyst, tittar mot högen', { vy: 'ater', fig: F([KF.p[0] + 0.12, 0.06], 'mums', { armar: [0, 0] }), atit: 1, lost: { gront: [KF.p[0] + 0.12, Y + 0.185, 0.16] } }, [['nom/nom-2', 1.6, 0.25], ['nom/nom-2', 6.1, 0.2]]),
  R('42b', 'Hela uppslaget', [[48, 2.6]], 1.2, 'Äpplet är slut. Kameran glider ut till hela uppslaget, räven ser sig om, nickar', { vy: 'uppslag', fig: F([KF.p[0] + 0.12, 0.06], 'glad'), lost: {} }, [['glimt/glimt-1', 1.2, 0.3]]),
  R('43', 'De tre träden', [[43, 0.8]], 1.4, 'Ett äpple gungar', { vy: 'traden', kratta: null, atit: 1, lost: {}, fig: null, glimt: [[TRADX.gult + 0.1, 0.62, 0]] }, [['glimt/glimt-1', 0.6, 0.35]]),
  R('44', 'Kärran och krattan', [[44, 0.6]], 1.2, 'Var sin glimt på sitt ord', { vy: 'bort', kratta: [KF.p[0] + 0.3, KF.p[1] + 0.05, 0.32], glimt: [[KF.p[0] + 0.1, Y + 0.18, 0.2], [KF.p[0] + 0.27, Y + 0.28, 0.2]] }, [['glimt/glimt-1', 0.6, 0.35], ['glimt/glimt-2', 2.0, 0.35]]),
  R('45', 'Lövhögen', [[45, 0.8]], 1.6, 'Högen andas', { vy: 'ny', zz: [HOG2[0] + 0.2, Y + 0.2, HOG2[1] + 0.05] }, [['snark-pip/snark-pip-3', 2.4, 0.7]]),
  R('46', 'Halvbild', [[46, 0.6]], 2.0, 'Räven vinkar lugnt', { vy: 'nara', fig: F([0.14, 0.4], 'glad', { armar: [62, 0] }) }, [[rav('8'), 1.8, 0.7]]),
  R('47', 'Halvbild', [[47, 0.6]], 1.8, 'Räven vinkar klart', { vy: 'halv', fig: F([0.14, 0.4], 'jatteglad', { armar: [84, 0] }) }, [[rav('8b'), 3.2, 0.7]]),
  R('48', 'Skrivbordet', [], 3.05, 'Kameran ut, korten ner, pärmen stängs, kritiris', { ...START }, [['prassel-tyg/prassel-tyg-1', 0.8, 0.5], ['landa-mjuk/landa-mjuk-1', 1.3, 0.5]]),
];
// läget ärvs från raden före
{ let s = {}; for (const r of RADER) r.s = s = { ...s, ...r.s }; }
