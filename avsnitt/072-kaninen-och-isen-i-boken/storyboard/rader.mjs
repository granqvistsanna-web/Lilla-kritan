// 072 Kaninen och isen i boken: storyboardens rader, en stillbild per uppslag i manus.md. Scenen (../scener/boken/boken.js) läser samma rader.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in]].
// s = bildens läge i boken (scen.js). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// Tiderna: handlingen först (fore), sedan repliken, sedan GLES (reaktionsslaget). Frågorna kommer först, med pausen efter.
export const TITEL = 'Kaninen och isen i boken';
export const ROSTMAPP = 'kaninen-och-isen-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-1-sus', 0.25];
export const UPPSKATTAD = false;
// Malins repliker: [fil, längd i s (ffprobe 2026-12-04), text]. 34 har ingen replik, 29d använder 14.
// 20–24 och 40 (kälken) används inte: Sanna 2026-12-04 "remove the släde and bunny will åka skidskor on ice". De står kvar så att numren stämmer.
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur en/rost.txt, mätta med verktyg/rostdata.mjs → rostdata-en.mjs (2026-12-12).
// Uppslag.js ger varje rad med replik 0,6 s extra (PAUS_EN). Rösten saktas aldrig ner. Svenska oförändrad.
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (node verktyg/rostdata.mjs … --sprak de), 2026-12-15. EN är sann även för tyska: samma pauser och reaktionsslag.
// PL: polska (?pl, PL=1), Julias repliker ur ../pl/rost.txt i rostdata-pl.mjs, samma upplägg som DE, 2026-12-15. Kaninens "hej då" blir "Pa, pa!" (kanin-hejda-3 → kanin-gullig-pl/, PL_FIL i uppslag.js).
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
  ['01-titta-en-bok', 1.80, 'Titta! En bok.'],
  ['02-vinter-i-boken', 2.23, 'Oj! Det är vinter i boken!'],
  ['03-en-damm', 3.34, 'Titta, en damm. Den är alldeles blank.'],
  ['04-hej-kaninen', 1.84, 'Hej, kaninen! Hej, hej!'],
  ['04b-tva-vantar', 4.58, 'Titta, kaninen har vantar! En vante … två vantar!'],   // tvåan (Sanna 2026-12-05), Malins tagning 5
  ['05-leka-pa-dammen', 1.80, 'Vill du leka på dammen, kaninen?'],
  ['06-kaninen-halkade', 2.04, 'Oj! Kaninen halkade!'],
  ['07-dammen-har-frusit', 2.60, 'Dammen har frusit. Det är is.'],
  ['08-isen-ar-hard', 1.98, 'Knack, knack. Isen är hård.'],
  ['09-kall-och-hal', 1.71, 'Och den är kall och hal.'],
  ['10-hur-ska-kaninen-leka', 3.00, 'Hm … hur ska kaninen leka på isen?'],
  ['11-kritan-ritar-langt', 3.13, 'Titta, kritan ritar något långt och rakt.'],
  ['12-tva-vad-blir-det', 2.01, 'Två … Vad blir det nu?'],
  ['13-skridskor', 2.28, 'Skridskor! Varsågod, kaninen.'],
  ['14-tack-kritan', 1.05, 'Tack, kritan!'],
  ['15-tar-pa-skridskorna', 1.78, 'Kaninen tar på sig skridskorna.'],
  ['15b-tva-skridskor', 2.36, 'En skridsko … två skridskor!'],
  ['16-aker-skridskor', 2.40, 'Titta! Kaninen åker skridskor!'],
  ['17-det-gar-fort', 1.69, 'Oj, oj, det går fort!'],
  ['18-rakt-in-i-snon', 2.07, 'Oj! Rakt in i snön!'],
  ['19-sno-pa-oronen', 2.70, 'Ha ha! Kaninen har snö på öronen.'],
  ['20-vill-du-sitta-ner', 2.60, 'Det går för fort. Vill du sitta ner, kaninen?'],
  ['21-nagot-att-sitta-pa', 2.84, 'Kritan ritar något att sitta på. Vad blir det?'],
  ['22-en-kalke', 2.34, 'En kälke! Varsågod, kaninen.'],
  ['23-tack-for-kalken', 1.54, 'Tack för kälken, kritan!'],
  ['24-sitter-pa-kalken', 1.92, 'Nu sitter kaninen på kälken.'],
  ['24b-for-fort', 3.63, 'Det gick för fort. Sakta, sakta, kaninen.'],   // putsning 2 (2026-12-05): drivans problem får sin lösning, Malins tagning 6
  ['25-glid-stopp-1', 2.03, 'Glid, glid … stopp!'],
  ['26-vem-piper', 2.30, 'Pip, pip. Vem är det som piper?'],
  ['27-en-fagel-halkar', 2.49, 'En fågel! Den halkar också!'],   // fågeln i stället för ankungen (Sanna 2026-12-05), Malins tagning 2
  ['28-hej-fageln', 3.08, 'Hej, fågeln! En liten röd fågel.'],
  ['29-fageln-vill-aka', 2.32, 'Fågeln vill också åka skridskor.'],
  ['29b-nagot-litet', 3.40, 'Kritan ritar något litet, litet. Vad blir det?'],
  ['29c-sma-skridskor-fageln', 2.52, 'Små skridskor! Varsågod, fågeln.'],
  ['29e-tva-sma-skridskor', 2.56, 'En, två! Två små skridskor.'],
  ['30-glid-stopp-2', 1.95, 'Glid, glid … stopp!'],
  ['31-fageln-aker', 1.89, 'Fågeln åker också skridskor!'],
  ['31b-tva-som-aker', 3.67, 'Kaninen … och fågeln! Två som åker skridskor!'],
  ['32-glid-stopp-3', 1.95, 'Glid, glid … stopp!'],
  ['33-en-stor-ring', 3.29, 'Titta! Kaninen har ritat en stor ring i isen.'],
  ['34b-halkade-igen', 3.00, 'Oj! Kaninen halkade igen!'],   // putsning 2: efter hoppet och fallet, Malins tagning 6
  ['35-harlig-vinterdag', 2.22, 'Åh, vilken härlig vinterdag!'],
  ['36-varma-tassarna', 2.87, 'Vad sa du, kaninen? Ska du gå hem och värma tassarna?'],
  ['37-ja-gor-det', 1.19, 'Ja, gör det!'],
  ['38-da-sager-vi-hej-da', 1.12, 'Då säger vi hej då.'],
  ['39-hej-da-fageln', 1.10, 'Hej då, fågeln!'],
  ['40-hej-da-kalken', 1.13, 'Hej då, kälken!'],
  ['41-hej-da-dammen', 1.10, 'Hej då, dammen!'],
  ['42-hej-da-kaninen', 2.24, 'Och hej då, kaninen! Vi ses!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
const NR = Object.fromEntries(ROST.map((r, i) => [r[0].split('-')[0], i + 1]));   // '29b' → plats i ROST
export const N = k => NR[k], L = k => ROST[NR[k] - 1][1];
// Ord inne i replikerna (s in i röstfilen, whisper-cli -ml 1, 2026-12-04): kälken stannar på "stopp", ringen glittrar på "ring".
const ORD_SV = { stopp25: 1.42, stopp30: 1.00, stopp32: 1.38, ring: 2.47,
  // tvåan: klistermärkena 1 och 2 på "en" och "två" (whisper 2026-12-05)
  en04b: 2.00, tva04b: 2.99, en15b: 0.08, tva15b: 1.20, en29e: 0.05, tva29e: 0.63, kan31b: 0.08, fag31b: 1.22,
  // putsning 2 (whisper 2026-12-05): "Sakta" i 24b, "Oj" i 34b
  sakta24b: 1.43, oj34b: 0.11 };
// EN: samma ord i Shannys filer (whisper-cli -ml 1, 2026-12-12): "stop", "circle", "One"/"two", "bunny"/"bird", "Slowly", "Whoops"
const ORD_EN = { stopp25: 2.13, stopp30: 1.71, stopp32: 1.74, ring: 2.34, en04b: 1.88, tva04b: 2.58, en15b: 0.05, tva15b: 1.35, en29e: 0.09, tva29e: 0.77,
  kan31b: 0.36, fag31b: 1.58, sakta24b: 1.92, oj34b: 0.05 };
// DE: Mamas filer (whisper -ml 1 -dtw + silencedetect −32 dB, 2026-12-15): "stopp", "Kreis", "Ein"/"zwei", "Hase"/"Vogel", "Langsam", "Ups"; 04b och 25 omtagna 2026-12-18 (ljudkoll: Fäustlinge-betoningen, "stopp"), mätta på samma sätt
const ORD_DE = { stopp25: 1.84, stopp30: 1.36, stopp32: 1.50, ring: 1.92, en04b: 2.11, tva04b: 3.23, en15b: 0.03, tva15b: 1.06, en29e: 0.07, tva29e: 0.90,
  kan31b: 0.26, fag31b: 1.12, sakta24b: 1.15, oj34b: 0.05 };
// PL: Julias filer (whisper -ml 1 -dtw + silencedetect −32/−38 dB, 2026-12-15): "stop", "kółko", "Jedna"/"dwie", "Króliczek"/"ptaszek", "Powolutku", "Oj"
const ORD_PL = { stopp25: 1.40, stopp30: 1.38, stopp32: 1.40, ring: 2.70, en04b: 1.42, tva04b: 2.86, en15b: 0.04, tva15b: 1.25, en29e: 0.06, tva29e: 0.77,
  kan31b: 0.07, fag31b: 1.06, sakta24b: 1.34, oj34b: 0.03 };
export const ORD = PL ? ORD_PL : DE ? ORD_DE : EN ? ORD_EN : ORD_SV;
export const GLES = 1.0, GISS = 3.0, PAUS = 1.4;   // reaktionsslaget, gisspausen, svarspausen efter en fråga till kaninen

// R(id, plats, [nyckel, fore], efter, bild, s, ljud): d = fore + replik + efter. ljud-tider kan använda E (0,2 s efter repliken).
const RADER_ = [];
function R(id, plats, rep, efter, bild, s, ljud = [], ljudtext) {
  const [k, fore] = rep || [null, 0], lng = k ? L(k) : 0, E = fore + lng + 0.2;
  RADER_.push({ id, plats, d: +(fore + lng + efter).toFixed(2), malin: k ? [[N(k), fore]] : [], bild, s,
    ljud: (typeof ljud === 'function' ? ljud(E, fore) : ljud), ljudtext: ljudtext || (typeof ljud === 'function' ? ljud(E, fore) : ljud).map(l => l[0].split('/')[0]).join(', ') || '–' });
}
const START = { vy: 'bord', parm: 0, kort: 0, fig: 'nere', p: 'start', sitt: 0, dold: 0, sno: 0, skr: 'nej', anka: null, ankskr: 'nej', ring: 0, kritan: null, siffra: 0 };

R('01', 'Skrivbordet, helbild', ['01', 0.3], 0.3, 'Den stängda blå boken med skridskorna i siluett. Kameran driver lugnt mot den', { ...START }, [['glimt/glimt-1', 0.2]]);
R('02', 'Kameran glider in i boken', ['02', 0.6], 3.0, 'Pärmen slås upp, korten fälls upp bakifrån och fram, kameran glider in (ca 4 s). Snö på kullarna', { vy: 'in', parm: 1, kort: 1 }, [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.7], ['pop/pop-2', 1.2], ['vingflax/vingflax-2', 2.3], ['fagel-pip/fagel-pip-1', 4.7]]);   // fågeln flyger in och sätter sig i trädet (Sanna 2026-12-05)
R('03', 'Dammen', ['03', 0.9], GLES, 'Kameran glider ner till dammen. Glansen glider över isen först', { vy: 'damm' }, [['glimt/glimt-2', 0.4]]);
R('04', 'Kaninen, halvbild vid kanten', ['04', 1.6], GLES, 'Kaninen skuttar in från vänster på snön, stannar vid kanten och vinkar', { vy: 'halv', fig: 'uppe', p: 'kant' }, (E) => [['pop/pop-3', 0.0], ['knarr-sno/knarr-sno-1', 0.5], ['knarr-sno/knarr-sno-2', 0.95], ['knarr-sno/knarr-sno-3', 1.4], ['kanin-gullig/kanin-hej-4', E]]);
R('04b', 'Kaninen, halvbild', ['04b', 0.4], GLES, 'Kaninen visar vantarna: ena tassen upp på "En vante", den andra på "två vantar". Klistermärkena 1 och 2 vid tassarna', {}, (E, f) => [['pop/pop-1', f + ORD.en04b - 0.05], ['pop/pop-2', f + ORD.tva04b - 0.05], ['kanin-ny/kanin-ny-fortjust-1', E]]);
R('05', 'Kaninen, halvbild', ['05', 0.3], PAUS + GLES, 'Kaninen tittar på dammen, sedan på oss. Pausen: förtjust, nick', {}, (E) => [['kanin-ny/kanin-ny-ja-1', E + 0.2]]);
R('06', 'Kaninen på isen, halvbild', ['06', 2.2], GLES, 'Foten på isen, den glider, kaninen dunsar ner på rumpan. Paus 1 s, sedan Malin', { p: 'is', sitt: 1 }, [['is-glid/is-glid-2', 0.35], ['duns/duns-1', 1.05]]);
R('07', 'Kaninen, närbild', ['07', 0.5], GLES, 'Kaninen blinkar och tittar ner på isen', { vy: 'nara' });
R('08', 'Kaninen, halvbild', ['08', 1.0], GLES, 'Kaninen böjer sig fram och knackar med tassen på isen två gånger först', { vy: 'halv' }, [['knack-is/knack-is-1', 0.3], ['knack-is/knack-is-2', 0.65]]);
R('09', 'Kaninen, halvbild', ['09', 0.7], GLES, 'Kaninen reser sig försiktigt, en fot glider lite', { sitt: 0 }, (E) => [['is-glid/is-glid-2', 0.2], ['kanin-ny/kanin-ny-fragande-1', E]]);
R('10', 'Kaninen, halvbild', ['10', 0.3], PAUS + GLES, 'Kaninen tittar på isen och på oss. Pausen: ledsen, sänker huvudet', {}, (E) => [['kanin-ny/kanin-ny-fragande-2', E + 0.2]]);
R('11', 'Teckningen och kaninen', ['11', 0.5], 1.5, 'Kritan kommer in och ritar en lång, rak skena på snön bredvid kaninen', { vy: 'skr', skr: 'kontur', kritan: 'skr' }, [['krita-ritar/krita-ritar-1', 0.4]]);
R('12', 'Teckningen och kaninen', ['12', 0.3], GISS + 0.3, 'Kritan ritar en skena till och kängorna, svajar. Gisspaus 3 s, kaninen lägger huvudet på sned', {}, [['krita-ritar/krita-ritar-1', 0]]);
R('13', 'Teckningen och kaninen', ['13', 0.6], GLES + 0.3, 'Skridskorna fylls i, klara 0,4 s före namnet. Kaninen stora glada ögon', { skr: 'ja', kritan: null }, (E) => [['glitter/glitter-1', 0.1], ['pop/pop-1', 0.3], ['kanin-ny/kanin-ny-fortjust-1', E]]);
R('14', 'Kaninen, närbild', ['14', 0.3], GLES + 0.6, 'Kaninen nickar', { vy: 'nara' }, (E) => [['kanin-ny/kanin-ny-ja-1', E]]);
R('15', 'Kaninen, halvbild', ['15', 0.3], 0.3, 'Kaninen tittar ner på fötterna', { vy: 'halv' });
R('15b', 'Kaninen, halvbild', ['15b', 0.3], GLES, 'Kaninen lyfter ena foten, skridskon poppar på på "En skridsko", den andra på "två skridskor". Klistermärkena 1 och 2 vid fötterna', { skr: 'fot' }, (E, f) => [['pop/pop-2', f + ORD.en15b - 0.05], ['pop/pop-3', f + ORD.tva15b - 0.05]]);
R('16', 'Dammen', ['16', 1.8], 0.6, 'Ansats: huka, gunga en gång. Sedan glider kaninen ut på isen, spåret syns efter', { vy: 'is', p: 'fart1' }, [['is-glid/is-glid-1', 1.3]]);
R('17', 'Kaninen, kameran följer', ['17', 1.0], 0.7, 'Det går fortare och fortare: öronen fladdrar bakåt, stora ögon, isflisor och fartstreck bakom skenorna, kameran följer med', { p: 'fart2' }, (E) => [['is-glid/is-glid-1', 0], ['is-glid/is-glid-3', 0.6], ['kanin-ny/kanin-ny-ja-2', E - 0.1]]);
R('18', 'Drivan', ['18', 1.8], GLES, 'Kaninen glider åt höger rakt in i snödrivan, puff, bara öronspetsarna syns. Paus 1 s', { vy: 'drivan', p: 'drivan', dold: 1 }, [['sno-dyk/sno-dyk-1', 0.36], ['puff/puff-2', 1.15], ['puff/puff-3', 1.45]]);
R('19', 'Drivan', ['19', 1.0], GLES, 'Kaninen kommer upp med snö på huvudet och skakar av den', { p: 'framdriva', dold: 0, sno: 1 }, (E) => [['knarr-sno/knarr-sno-4', 0.5], ['kanin-ny/kanin-ny-fniss-1', E]]);
R('24b', 'Kaninen, halvbild', ['24b', 1.9], GLES, 'Kaninen kliver försiktigt ut på isen, två små steg, vinglar en gång med armarna ute. Sedan Malin: det gick för fort. Kaninen nickar', { vy: 'halv', p: 'is24b', sno: 0 }, (E) => [['knarr-sno/knarr-sno-1', 0.15], ['knarr-sno/knarr-sno-2', 0.55], ['is-glid/is-glid-2', 1.05], ['kanin-ny/kanin-ny-ja-1', E + 0.1]]);
R('25', 'Kaninen, kameran följer', ['25', 1.4], GLES, 'Ansats: huka, gunga en gång. Sedan glider kaninen sakta och lugnt åt vänster, saktar in och stannar på "stopp" (svaret på "sakta, sakta")', { vy: 'hel', p: 'stopp1' }, [['is-glid/is-glid-1', 1.2]]);
R('26', 'Kaninen och trädet', ['26', 0.6], GISS, 'Det piper i trädet: kaninen lyssnar och tittar upp åt höger. I gisspausen glider kameran upp till grenen: den lilla röda fågeln guppar på varje pip. Sedan lyfter den', { vy: 'halv', anka: 'gomd' }, [['fagel-pip/fagel-pip-1', 0.2], ['fagel-pip/fagel-pip-5', 3.45], ['fagel-pip/fagel-pip-2', 4.0], ['vingflax/vingflax-1', 4.7]]);
R('27', 'Dammen', ['27', 2.2], GLES, 'Fågeln flyger ner från trädet, landar på isen till höger om kaninen, glider och sätter sig på stjärten. Paus 1 s', { vy: 'tva', anka: 'is' }, (E) => [['fagel-pip/fagel-pip-3', 0.4], ['is-glid/is-glid-2', 0.7], ['landa-mjuk/landa-mjuk-1', 1.15], ['kanin-ny/kanin-ny-fniss-2', E]]);
R('28', 'Kaninen och fågeln', ['28', 0.6], GLES, 'Kaninen vinkar, fågeln skakar på sig', { vy: 'tva' }, (E) => [['kanin-ny/kanin-ny-hej-2', E], ['fagel-pip/fagel-pip-4', E + 0.8]]);
R('29', 'Fågeln, närbild', ['29', 1.0], GLES, 'Fågeln försöker resa sig, fötterna glider först, vingarna flaxar. Kaninen tittar', { vy: 'fagel' }, (E) => [['is-glid/is-glid-2', 0.3], ['vingflax/vingflax-1', 0.5], ['fagel-pip/fagel-pip-5', E]]);
R('29b', 'Fågeln, närbild', ['29b', 0.4], 1.0 + GISS, 'Kritan ritar två små, små skenor bredvid fågeln. Gisspaus 3 s', { ankskr: 'kontur', kritan: 'ankskr' }, [['krita-ritar/krita-ritar-1', 0.3]]);
R('29c', 'Fågeln, närbild', ['29c', 0.6], GLES, 'De små skridskorna fylls i, fågeln tittar på dem', { ankskr: 'ja', kritan: null }, (E) => [['glitter/glitter-3', 0.1], ['fagel-pip/fagel-pip-6', E]]);
R('29e', 'Fågeln, närbild', ['29e', 0.3], GLES, 'De små skridskorna poppar på fågelns fötter på "En" och "två". Klistermärkena 1 och 2', { ankskr: 'fot' }, (E, f) => [['pop/pop-1', f + ORD.en29e - 0.05], ['pop/pop-2', f + ORD.tva29e - 0.05], ['fagel-pip/fagel-pip-5', E]]);
R('29d', 'Fågeln och kaninen', ['14', 0.5], GLES + 0.4, 'Fågeln skuttar glatt två gånger, kaninen nickar. (Rad 14:s tagning)', { vy: 'tva' }, (E) => [['kanin-ny/kanin-ny-ja-1', E]]);
R('30', 'Dammen', ['30', 0.4], GLES, 'Kaninen glider åt vänster längs främre kanten. Fågeln tittar på. Stopp', { vy: 'hel', p: 'stopp2', anka: 'vid2' }, [['is-glid/is-glid-1', 0.2], ['is-glid/is-glid-3', 0.4]]);
R('31', 'Fågeln, närbild som följer med', ['31', 1.2], GLES, 'Fågeln glider efter kaninen längs främre kanten och stannar en bit ifrån den', { vy: 'fglid', anka: 'vid2b' }, (E) => [['is-glid/is-glid-3', 0.1], ['fagel-pip/fagel-pip-4', E]]);
R('31b', 'Dammen, båda', ['31b', 0.3], GLES, 'Kaninen och fågeln i bild, var sin tredjedel. Klistermärket 1 över kaninen på "Kaninen", 2 över fågeln på "fågeln"', { vy: 'tva2' }, (E, f) => [['pop/pop-1', f + ORD.kan31b], ['pop/pop-2', f + ORD.fag31b], ['fagel-pip/fagel-pip-4', E], ['kanin-ny/kanin-ny-fortjust-1', E + 0.4]]);
R('32', 'Dammen', ['32', 0.4], GLES + 0.5, 'Kaninen glider runt den vänstra änden. Fågeln tittar på. Stopp', { vy: 'hel', p: 'stopp3', anka: 'vid3' }, (E) => [['is-glid/is-glid-1', 0.2], ['kanin-ny/kanin-ny-fortjust-1', E]]);
R('33', 'Helbild över dammen', ['33', 1.2], GLES, 'Kameran glider upp: kaninens spår (och fågelns) bildar en ring. På "ring" springer ett glitter ett varv och spåret lyser upp bakom det', { vy: 'ring', ring: 1 }, (E, f) => [['glitter/glitter-4', f + ORD.ring]]);
R('34', 'Kaninen, halvbild', ['34b', 1.9], 1.7, 'Kaninen hoppar glatt på skridskorna, landar, fötterna glider och den dimper ner på rumpan (Sanna 2026-12-05: "bunny do a hop and fall for some drama"). Malin 0,5 s efter dunsen. Fågeln glider fram till kaninen och piper, kaninen fnissar och reser sig försiktigt. Sedan står de bredvid varandra', { vy: 'halv' }, [['kanin-ny/kanin-ny-fortjust-1', 0.3], ['is-glid/is-glid-2', 0.85], ['duns/duns-1', 1.4], ['is-glid/is-glid-3', 2.4], ['fagel-pip/fagel-pip-4', 4.0], ['kanin-ny/kanin-ny-fniss-1', 4.4], ['is-glid/is-glid-2', 5.2]]);
R('35', 'Hela uppslaget', ['35', 0.5], GLES, 'Helbild, allt lugnt, glansen glider. Kaninen och fågeln står bredvid varandra', { vy: 'uppslag' });
R('36', 'Kaninen, halvbild', ['36', 0.3], PAUS + GLES, 'Kaninen och fågeln. Kaninen huttrar lite och gnuggar vantarna, gäspar. Pausen: pip och nick', { vy: 'tva3' }, (E) => [['kanin-ny/kanin-ny-ja-1', E + 0.2]]);
R('37', 'Kaninen, halvbild', ['37', 0.2], GLES);
R('38', 'Dammen', ['38', 0.3], 0.6, 'Kameran glider ut lite: kaninen och fågeln tillsammans', { vy: 'tva3' });
R('39', 'Fågeln', ['39', 0.3], GLES, 'Fågeln bredvid kaninen på sina små skridskor, piper och flaxar', { vy: 'fhej', anka: 'vid3' }, (E) => [['fagel-pip/fagel-pip-2', E]]);
R('41', 'Dammen', ['41', 0.3], GLES, 'Glansen glider över isen', { vy: 'damm' }, (E, f) => [['glimt/glimt-2', f + 0.55]]);
R('42', 'Kaninen, halvbild', ['42', 0.6], 1.2, 'Kaninen vinkar (armen bakom kroppen, högt) och fågeln flaxar med vingen bredvid', { vy: 'tva3' }, (E) => [[PL ? 'kanin-gullig/kanin-hejda-3' : 'kanin-gullig/kanin-hejda-2', E]]);   // PL: "Pa, pa!"
R('slut', 'Skrivbordet', null, 3.05, 'Kameran glider ut, korten fälls ner (kaninen först), pärmen slås igen', { vy: 'bord', parm: 0, kort: 0 }, [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]]);

// rad 37 har bara text i bildkolumnen
RADER_.find(r => r.id === '37').bild = 'Samma, kaninen nickar på "Ja, gör det!"';
RADER_.find(r => r.id === '37').s = {};
export const RADER = RADER_;
// läget ärvs från raden före
{ let s = {}; for (const r of RADER) r.s = s = { ...s, ...r.s }; }
