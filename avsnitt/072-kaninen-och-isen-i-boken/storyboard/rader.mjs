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
export const ROST = [
  ['01-titta-en-bok', 1.80, 'Titta! En bok.'],
  ['02-vinter-i-boken', 2.23, 'Oj! Det är vinter i boken!'],
  ['03-en-damm', 3.34, 'Titta, en damm. Den är alldeles blank.'],
  ['04-hej-kaninen', 1.84, 'Hej, kaninen! Hej, hej!'],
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
  ['16-aker-skridskor', 2.40, 'Titta! Kaninen åker skridskor!'],
  ['17-det-gar-fort', 1.69, 'Oj, oj, det går fort!'],
  ['18-rakt-in-i-snon', 2.07, 'Oj! Rakt in i snön!'],
  ['19-sno-pa-oronen', 2.70, 'Ha ha! Kaninen har snö på öronen.'],
  ['20-vill-du-sitta-ner', 2.60, 'Det går för fort. Vill du sitta ner, kaninen?'],
  ['21-nagot-att-sitta-pa', 2.84, 'Kritan ritar något att sitta på. Vad blir det?'],
  ['22-en-kalke', 2.34, 'En kälke! Varsågod, kaninen.'],
  ['23-tack-for-kalken', 1.54, 'Tack för kälken, kritan!'],
  ['24-sitter-pa-kalken', 1.92, 'Nu sitter kaninen på kälken.'],
  ['25-glid-stopp-1', 2.03, 'Glid, glid … stopp!'],
  ['26-vem-piper', 2.30, 'Pip, pip. Vem är det som piper?'],
  ['27-ankungen-halkar', 2.61, 'En ankunge! Den halkar också!'],
  ['28-hej-ankungen', 2.96, 'Hej, ankungen! En liten gul ankunge.'],
  ['29-vill-ocksa-aka', 2.05, 'Ankungen vill också åka skridskor.'],
  ['29b-nagot-litet', 3.40, 'Kritan ritar något litet, litet. Vad blir det?'],
  ['29c-sma-skridskor', 2.54, 'Små skridskor! Varsågod, ankungen.'],
  ['30-glid-stopp-2', 1.95, 'Glid, glid … stopp!'],
  ['31-aker-ocksa-skridskor', 1.84, 'Ankungen åker också skridskor!'],
  ['32-glid-stopp-3', 1.95, 'Glid, glid … stopp!'],
  ['33-en-stor-ring', 3.29, 'Titta! Kaninen har ritat en stor ring i isen.'],
  ['35-harlig-vinterdag', 2.22, 'Åh, vilken härlig vinterdag!'],
  ['36-varma-tassarna', 2.87, 'Vad sa du, kaninen? Ska du gå hem och värma tassarna?'],
  ['37-ja-gor-det', 1.19, 'Ja, gör det!'],
  ['38-da-sager-vi-hej-da', 1.12, 'Då säger vi hej då.'],
  ['39-hej-da-ankungen', 1.17, 'Hej då, ankungen!'],
  ['40-hej-da-kalken', 1.13, 'Hej då, kälken!'],
  ['41-hej-da-dammen', 1.10, 'Hej då, dammen!'],
  ['42-hej-da-kaninen', 2.24, 'Och hej då, kaninen! Vi ses!'],
];
const NR = Object.fromEntries(ROST.map((r, i) => [r[0].split('-')[0], i + 1]));   // '29b' → plats i ROST
export const N = k => NR[k], L = k => ROST[NR[k] - 1][1];
// Ord inne i replikerna (s in i röstfilen, whisper-cli -ml 1, 2026-12-04): kälken stannar på "stopp", ringen glittrar på "ring".
export const ORD = { stopp25: 1.42, stopp30: 1.00, stopp32: 1.38, ring: 2.47 };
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
R('02', 'Kameran glider in i boken', ['02', 0.6], 3.0, 'Pärmen slås upp, korten fälls upp bakifrån och fram, kameran glider in (ca 4 s). Snö på kullarna', { vy: 'in', parm: 1, kort: 1 }, [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.7], ['pop/pop-2', 1.2]]);
R('03', 'Dammen', ['03', 0.9], GLES, 'Kameran glider ner till dammen. Glansen glider över isen först', { vy: 'damm' }, [['glimt/glimt-2', 0.4]]);
R('04', 'Kaninen, halvbild vid kanten', ['04', 1.6], GLES, 'Kaninen skuttar in från vänster på snön, stannar vid kanten och vinkar', { vy: 'halv', fig: 'uppe', p: 'kant' }, (E) => [['pop/pop-3', 0.0], ['knarr-sno/knarr-sno-1', 0.5], ['knarr-sno/knarr-sno-2', 0.95], ['knarr-sno/knarr-sno-3', 1.4], ['kanin-gullig/kanin-hej-4', E]]);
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
R('15', 'Kaninen, halvbild', ['15', 1.1], GLES, 'Kaninen lyfter ena foten, skridskon poppar på, sedan den andra', { vy: 'halv', skr: 'fot' }, [['pop/pop-2', 0.3], ['pop/pop-3', 0.85]]);
R('16', 'Dammen', ['16', 1.8], 0.6, 'Ansats: huka, gunga en gång. Sedan glider kaninen ut på isen, spåret syns efter', { vy: 'is', p: 'fart1' }, [['is-glid/is-glid-1', 1.3]]);
R('17', 'Dammen', ['17', 0.4], 0.3, 'Det går fortare, kaninen vickar, fortare …', { p: 'fart2' }, (E) => [['is-glid/is-glid-1', 0], ['kanin-ny/kanin-ny-ja-2', E - 0.1]]);
R('18', 'Drivan', ['18', 1.8], GLES, 'Kaninen glider åt höger rakt in i snödrivan, puff, bara öronspetsarna syns. Paus 1 s', { vy: 'drivan', p: 'drivan', dold: 1 }, [['sno-duns/sno-duns-1', 0.4], ['puff/puff-1', 0.45]]);
R('19', 'Drivan', ['19', 1.0], GLES, 'Kaninen kommer upp med snö på huvudet och skakar av den', { p: 'framdriva', dold: 0, sno: 1 }, (E) => [['knarr-sno/knarr-sno-4', 0.5], ['kanin-ny/kanin-ny-fniss-1', E]]);
R('25', 'Dammen', ['25', 1.8], GLES, 'Kaninen kliver ut på isen igen, försiktigt. Ansats: huka, gunga en gång, sedan glider den lugnt åt vänster, saktar in och stannar på "stopp". Siffran 1', { vy: 'is', p: 'stopp1', sno: 0, siffra: 1 }, [['is-glid/is-glid-1', 1.6]]);
R('26', 'Dammen', ['26', 0.6], GISS, 'Det piper bakom den lilla drivan till vänster, kaninen tittar dit. Gisspaus 3 s, en liten gul stjärt syns över drivan efter 2 s', { siffra: 0, anka: 'gomd' }, [['kvack/kvack-1', 0.2]]);
R('27', 'Dammen', ['27', 2.8], GLES, 'Ankungen vaggar fram åt höger, sätter foten på isen, glider och sätter sig på stjärten. Paus 0,8 s', { anka: 'is' }, (E) => [['kvack/kvack-2', 0.5], ['is-glid/is-glid-2', 1.4], ['landa-mjuk/landa-mjuk-1', 1.85], ['kanin-ny/kanin-ny-fniss-2', E]]);
R('28', 'Dammen', ['28', 0.6], GLES, 'Kaninen vinkar, ankungen skakar på sig', {}, (E) => [['kanin-ny/kanin-ny-hej-2', E], ['kvack-glad/kvack-glad-1', E + 0.8]]);
R('29', 'Ankungen, halvbild', ['29', 1.0], GLES, 'Ankungen försöker resa sig, fötterna glider isär först. Kaninen tittar', { vy: 'anka' }, (E) => [['is-glid/is-glid-2', 0.3], ['kvack/kvack-1', E]]);
R('29b', 'Ankungen, halvbild', ['29b', 0.4], 1.0 + GISS, 'Kritan ritar två små, små skenor bredvid ankungen. Gisspaus 3 s', { ankskr: 'kontur', kritan: 'ankskr' }, [['krita-ritar/krita-ritar-1', 0.3]]);
R('29c', 'Ankungen, halvbild', ['29c', 0.6], 1.0 + GLES, 'De små skridskorna fylls i och poppar på ankungens fötter', { ankskr: 'fot', kritan: null }, (E) => [['glitter/glitter-3', 0.1], ['pop/pop-1', E], ['pop/pop-2', E + 0.5], ['kvack-glad/kvack-glad-1', E + 1.1]]);
R('29d', 'Ankungen och kaninen', ['14', 0.5], GLES + 0.4, 'Ankungen gungar glatt, kaninen nickar. (Rad 14:s tagning)', { vy: 'is' }, (E) => [['kanin-ny/kanin-ny-ja-1', E]]);
R('30', 'Dammen', ['30', 0.4], GLES, 'Kaninen glider till dammens vänstra ände, ankungen åt höger längs bortre kanten. Stopp. Siffran 2', { p: 'stopp2', anka: 'vid2', siffra: 2 }, [['is-glid/is-glid-1', 0.2], ['is-glid/is-glid-3', 0.4]]);
R('31', 'Dammen', ['31', 1.2], GLES, 'Ankungen glider vidare längs bortre kanten och stannar', { siffra: 0, anka: 'vid2b' }, (E) => [['is-glid/is-glid-3', 0.1], ['kvack-glad/kvack-glad-1', E]]);
R('32', 'Dammen', ['32', 0.4], GLES + 0.5, 'Kaninen glider runt den vänstra änden och längs bortre kanten. Stopp. Siffran 3', { p: 'stopp3', anka: 'vid3', siffra: 3 }, (E) => [['is-glid/is-glid-1', 0.2], ['kanin-ny/kanin-ny-fortjust-1', E]]);
R('33', 'Helbild över dammen', ['33', 1.2], GLES, 'Kameran glider upp: kaninens spår (och ankungens) bildar en ring som glittrar ett varv på "ring"', { vy: 'ring', siffra: 0, ring: 1 }, (E, f) => [['glitter/glitter-4', f + ORD.ring]]);
R('34', 'Kaninen, halvbild', null, 2.6, 'Kaninen tittar på ringen och gungar glatt två gånger på skridskorna', { vy: 'halv' }, [['kanin-ny/kanin-ny-fniss-1', 0.8]]);
R('35', 'Hela uppslaget', ['35', 0.5], GLES, 'Helbild, allt lugnt, glansen glider', { vy: 'uppslag' });
R('36', 'Kaninen, halvbild', ['36', 0.3], PAUS + GLES, 'Kaninen gäspar lite. Pausen: pip och nick', { vy: 'halv' }, (E) => [['kanin-ny/kanin-ny-ja-1', E + 0.2]]);
R('37', 'Kaninen, halvbild', ['37', 0.2], GLES);
R('38', 'Dammen', ['38', 0.3], 0.6, 'Kameran glider ut lite', { vy: 'is' });
R('39', 'Ankungen', ['39', 0.3], GLES, 'Ankungen på sina små skridskor, piper', { vy: 'ankhej', anka: 'vid3' }, (E) => [['kvack-glad/kvack-glad-1', E]]);
R('41', 'Dammen', ['41', 0.3], GLES, 'Glansen glider över isen', { vy: 'damm' }, (E, f) => [['glimt/glimt-2', f + 0.55]]);
R('42', 'Kaninen, halvbild', ['42', 0.6], 1.2, 'Kaninen vinkar, armen bakom kroppen snett ut förbi kanten', { vy: 'hejda' }, (E) => [['kanin-gullig/kanin-hejda-2', E]]);
R('slut', 'Skrivbordet', null, 3.05, 'Kameran glider ut, korten fälls ner (kaninen först), pärmen slås igen', { vy: 'bord', parm: 0, kort: 0 }, [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3]]);

// rad 37 har bara text i bildkolumnen
RADER_.find(r => r.id === '37').bild = 'Samma, kaninen nickar';
RADER_.find(r => r.id === '37').s = {};
export const RADER = RADER_;
// läget ärvs från raden före
{ let s = {}; for (const r of RADER) r.s = s = { ...s, ...r.s }; }
