// 077 Leoparden mjölkar kon i boken: storyboardens rader, en stillbild per rad i manus.md (raderna 01–49, 45 repliker), med tre
// uppslag och två sidvändningar (grind 5). Byggd ur 076:s rader.mjs: sidvändningen VANDT, gången GANG, GLES, gisspauserna och
// "Hör du?"-mönstret (djurets ljud först). bygg.mjs räknar starttiderna, ritar stillbilderna (scen.html + scen.js), skriver
// tabellen i storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol?]].
// s = bildens läge i boken (scen.js). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
// Kommentarer på egen rad (075: kod efter // på en lång rad kördes aldrig).
export const TITEL = 'Leoparden mjölkar kon i boken';
export const ROSTMAPP = 'leoparden-mjolkar-kon-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-3', 0.2];   // som 075 och 076
export const UPPSKATTAD = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe ur röstfilerna (v4, en tagning, godkänd 2026-12-10).
// "Tack, kritan!" (11) används på rad 11 och 36, "Sch, sch … mjölk!" (21) på rad 21 och 22, "Slurp, slurp!" (37) på rad 39 och 40
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs ur en/rost.txt), 2026-12-12
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs. EN är sann även för tyska: samma pauser och nickar som engelskan
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1): Julias längder i rostdata-pl.mjs, samma upplägg som DE, 2026-12-14
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
const ROST_SV = [
  ['01-en-bok', 1.14, 'En bok!'],
  ['02-rod-lada', 2.06, 'Titta, en röd lada!'],
  ['03-hej-leoparden', 3.66, 'Titta, där är leoparden! Hej, leoparden! Hej, hej!'],
  ['04-hej-katten', 1.96, 'En katt! Hej, katten!'],
  ['05-skalen-ar-tom', 2.00, 'Oj! Skålen är tom.'],
  ['06-vill-du-ha-mjolk', 2.32, 'Är du hungrig, katten? Vill du ha mjölk?'],
  ['07-mjolk-av-kon', 3.65, 'Mjölk får vi av kon. Men vad ska vi ha mjölken i?'],
  ['08-kritan-ritar', 2.18, 'Titta, kritan ritar något.'],
  ['09-vad-blir-det', 1.13, 'Vad blir det nu?'],
  ['10-en-hink', 2.35, 'En hink! Varsågod, leoparden.'],
  ['11-tack-kritan', 1.00, 'Tack, kritan!'],
  ['12-ga-till-kon', 1.45, 'Kom, vi går till kon!'],
  ['13-stor-hage', 2.21, 'Titta, en stor hage!'],
  ['14-hej-kon', 1.75, 'En ko! Hej, kon!'],
  ['15-fa-mjolk', 1.66, 'Kan vi få lite mjölk, kon?'],
  ['16-kon-gick', 1.85, 'Oj! Kon gick iväg.'],
  ['17-ata-forst', 1.58, 'Kon vill äta först!'],
  ['18-har-far-du-ho', 1.41, 'Här får du hö, kon.'],
  ['19-kon-ater-ho', 2.26, 'Kon äter hö. Mm-mm!'],
  ['20-star-still', 1.36, 'Nu står kon still.'],
  ['21-sch-sch-mjolk', 1.81, 'Sch, sch … mjölk!'],
  ['22-katten-fick', 2.13, 'Oj! Katten fick också mjölk!'],
  ['23-hinken-full', 1.80, 'Titta, hinken är full!'],
  ['24-tack-kon', 0.99, 'Tack, kon!'],
  ['25-vad-tungt', 1.37, 'Oj, vad tungt!'],
  ['26-tillbaka-ladan', 1.68, 'Nu går vi tillbaka till ladan.'],
  ['27-hor-du', 0.70, 'Hör du?'],
  ['28-vem-piper', 1.70, 'Vem är det som piper?'],
  ['29-kattungarna', 1.15, 'Kattungarna!'],
  ['30-hej-kattungarna', 1.46, 'Hej, kattungarna!'],
  ['31-ocksa-mjolk', 1.43, 'Vill ni också ha mjölk?'],
  ['32-for-liten', 2.01, 'Oj! Skålen är för liten.'],
  ['33-nagot-runt', 2.60, 'Kritan ritar något runt. Vad blir det?'],
  ['34-stor-skal', 2.31, 'En stor skål! Varsågod!'],
  ['35-haller-mjolk', 1.79, 'Leoparden häller i mjölken.'],
  ['36-fyra-katter', 3.79, 'En, två, tre, fyra. Fyra katter!'],
  ['37-slurp-slurp', 1.49, 'Slurp, slurp!'],
  ['38-mjolk-pa-nosen', 1.95, 'Oj! Mjölk på nosen!'],
  ['39-kon-kom-ocksa', 1.83, 'Titta, kon kom också!'],
  ['40-fin-sommardag', 2.26, 'Åh, vilken fin sommardag!'],
  ['41-da-sager-vi-hej-da', 1.16, 'Då säger vi hej då.'],
  ['42-hej-da-hinken', 1.04, 'Hej då, hinken!'],
  ['43-hej-da-kon', 0.98, 'Hej då, kon!'],
  ['44-hej-da-katterna', 2.38, 'Hej då, katten! Hej då, kattungarna!'],
  ['45-hej-da-leoparden', 2.35, 'Och hej då, leoparden! Vi ses!'],
  ['46-kul-att-mjolka', 2.34, 'Vad kul det var att mjölka kon!'],   // rad 43 (Sanna 10/12, i stället för 40)
  // fix 1 (Sanna 10/12, en ny tagning, ljud/fix1/tagning-2.mp3): rad 07 i tre repliker med tankebubblan, "Kon vill äta lite först!" (17),
  // "Nu kan leoparden mjölka kon." (20) och "Ska vi räkna katterna?" (38a)
  ['47-mjolk-av-kon', 1.99, 'Mjölk får vi av kon.'],
  ['48-ga-och-mjolka', 1.96, 'Då måste vi gå och mjölka kon!'],
  ['49-vad-ha-mjolken-i', 2.01, 'Men vad ska vi ha mjölken i?'],
  ['50-ata-lite-forst', 1.76, 'Kon vill äta lite först!'],
  ['51-nu-kan-leoparden', 2.21, 'Nu kan leoparden mjölka kon.'],
  ['52-rakna-katterna', 1.43, 'Ska vi räkna katterna?'],
  // fix 2 (Sanna 10/12, 1:33): "Jaha! Kon vill äta lite först!" i stället för 50 (ljud/fix2/b, rost-4.txt)
  ['53-jaha-ata-forst', 2.80, 'Jaha! Kon vill äta lite först!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
// rad 07 (fix 1): när tankebubblan kommer, när "Då måste vi …" och "Men vad ska vi …" börjar (s in i raden)
export const T07 = { bubbla: 0.6 + L('47') + 0.1 }; T07.mu = T07.bubbla + 0.5; T07.b48 = T07.mu + 1.6 + 0.2; T07.ut = T07.b48 + L('48') + 0.5; T07.b49 = T07.ut + 0.5;   // fix 3 (0:39): kon i bubblan säger mu före repliken
// GLES: luft i radens slut (manus: 1,1 s, som 076). GISS: gisspausen, stilla
const GLES = 1.1, GISS = 3.0;
// ljudens längd (ffprobe) för tiderna
const LJ = { 'kattunge-mjau/kattunge-mjau-3': 1.0, 'kattunge-mjau/kattunge-mjau-4': 1.0, 'mjolk-hink/mjolk-hink-2': 3.0, 'glugg/glugg-2': 3.0 };
// sidvändningen (076): bladet fälls rakt bakåt, korten ner 0,4 s och vändningen 1,1 s. Repliken medan leoparden går ut (UTG)
export const VANDT = { ner: 0.4, vand: 1.1, paus: 0, upp: 0 }, VANDL = VANDT.ner + VANDT.vand + VANDT.paus + VANDT.upp + 0.45;
// gången (076 fix 8): in från IN_X, precis utanför bild, i jämn fart GANG (världen per s)
export const GANG = 0.4, IN_X = -1.6, UTG = 2.0;
export const gangTid = (fran, till) => Math.hypot(till[0] - fran[0], till[1] - fran[1]) / GANG;
const vand = (id, till, fore, text) => { const v0 = 0.3 + L(fore) + UTG;
  return { id, d: v0 + VANDL, v0, plats: `Sidan vänds till uppslag ${till}`, malin: [M(fore, 0.3)],
    ljud: [['prassel-tyg/prassel-tyg-1', v0 + VANDT.ner - 0.05], ['pop/pop-1', v0 + VANDT.ner + VANDT.vand + 0.15, 0.5]],
    bild: text, ljudtext: 'prassel-tyg', s: { vy: 'vand', upp: till, vand: true, fig: {}, hink: null, pall: null, hotuss: null, strale: null, bage: null } }; };
// figurernas och sakernas platser [x, z]
// uppslag 1 och 3 (ladan): leoparden, katten vid luckan och vid sin lilla skål (SKAL_L 0,4, −0,04 i uppslaget.js)
const L1 = [-0.2, 0.18], L3 = [0.05, 0.2], KATT_UT = [0.78, 0.06], KATT_SKAL = [0.56, 0.0];
// uppslag 2 (hagen): kon (står vänd åt vänster, mot höstacken) och hennes tre platser, leoparden, katten
const KO0 = [0.25, 0.0], KO1 = [0.0, 0.0], KO2 = [-0.25, 0.0], L2 = [-0.45, 0.22], KATT2 = [-0.72, 0.26];
// mjölkningen (rörelseprovet): hinken rakt under juvret, leoparden sitter på pallen framför kon
const JUVER = KO2[0] + 0.07, PALL = [JUVER + 0.2, 0.11], LEO_PALL = [JUVER + 0.2, 0.13, { lyft: 0.03 }], HINK_JUVER = [JUVER, 0.05];
// "Hör du?" (076): kattungens mjau först, sedan "Hör du?", 0,6 s tyst, mjau igen; luckan skakar till på varje ljud
export const ING3 = gangTid([IN_X, L3[1]], L3);
const H28 = { mjau: ING3 + 0.6 }; H28.hor = H28.mjau + LJ['kattunge-mjau/kattunge-mjau-3'] + 0.5; H28.igen = H28.hor + L('27') + 0.6;
// räkningen (rad 38): talens början i 36-fyra-katter (silencedetect), katterna går fram en i taget på sitt tal
// EN: "One, two, three, four" (whisper-ord + silencedetect, 2026-12-12)
// DE: "Eins, zwei, drei, vier" (silencedetect, 2026-12-12)
// PL: "Jeden, dwa, trzy, cztery" (whisper dtw + silencedetect, 2026-12-14)
const ORD = PL ? [0.06, 0.78, 1.48, 2.12] : DE ? [0.06, 0.83, 1.69, 2.38] : EN ? [0.06, 0.84, 1.58, 2.23] : [0.05, 0.63, 1.3, 1.87];
const R38 = 0.4;
// rad 20 (fix 1): "Nu kan leoparden mjölka kon." när hon satt sig (s in i raden), och förväntan före första strålen
// EN: Shannys rad 20 är 3,0 s och slutar 5,4 s in, så "Okay, leopard …" kommer 6,0 s in (0,6 s luft)
export const R20 = { nu: EN ? 6.0 : 5.7, fore: 1.3 };
// katterna vid skålarna (högst två vid samma skål, Sanna 10/12): den svarta och den grå vid den stora skålen (SKAL_S 0,62, 0,24),
// katten och den bruna vid kattens lilla skål
const DRICKER = { ku3: [0.49, 0.27], ku2: [0.77, 0.29], katt: [0.27, 0.01, { spegel: true }], ku1: [0.53, 0.02] };

// Lägena: upp: uppslaget (1–3). vand: sidan vänds. lucka: 'stangd' | 'oppen'. skalL: 'tom' | 'mjolk' (kattens lilla skål).
// hink: null | 'kontur' | 'detalj' | { niva 0–3, p [x, z], lyft, vrid }. skalS: '' | 'kontur' | 'detalj' | 'tom' | 'mjolk' (den stora skålen).
// pall: null | [x, z]. hotuss, strale, bage: null | [x, y, z]. kritan: '' | 'hink' | 'skal'. fig: { namn: [x, z, { lyft, spegel }] }. siffror: 0–4.
const START = { vy: 'bord', parm: 0, kort: 0, upp: 1, vand: false, lucka: 'stangd', skalL: 'tom', hink: null, skalS: '', pall: null, hotuss: null,
  strale: null, bage: null, kritan: '', fig: {}, siffror: 0 };
const HAR_HINK = { niva: 0, p: [L1[0] + 0.11, L1[1] + 0.04], lyft: 0.07 };
// svenskan och engelskan: "Sch, sch … mjölk!" är borttagen på rad 21 och 22 (Sanna 2026-12-27: "remove malin lines"), bara mjölken i hinken hörs, lite starkare. Radernas längd är
// kvar, så inget annat flyttas. Tyskan och polskan är publicerade och har kvar repliken
const SCH = DE || PL ? [M('21', 0.3)] : [], MJOLKLJUD = [['mjolk-hink/mjolk-hink-2', 0.2, DE || PL ? 0.8 : 1.1]];
export const RADER = [
  // ---- uppslag 1: vid ladan ----
  { id: '01', d: 0.3 + L('01') + 0.6, plats: 'Skrivbordet, helbild', malin: [M('01', 0.3)], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda röda boken med mjölkhinken i siluett på pärmen. Kameran driver lugnt mot boken', ljudtext: 'matta lågt, glimt, musik E', s: { ...START } },
  { id: '02', d: 1.5 + L('02') + 1.0, plats: 'Uppslag 1, kameran glider in till ladan', malin: [M('02', 1.5)], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],
    bild: 'Pärmen slås upp, korten fälls upp: kullarna, den röda ladan med kattluckan till höger, staketet, solrosorna, halmbalen, kattens lilla röda skål vid dörren. *"Titta, en röd lada!"* när uppslaget står uppe',
    ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 2.6 + L('03') + 0.6 + GLES, plats: 'Uppslag 1, ladan och leoparden', malin: [M('03', 2.6)], ljud: [['pop/pop-1', 0.3, 0.5], ['spinn-gullig/spinn-gullig-2', 2.6 + L('03') + 0.3]],
    bild: 'Leoparden (v2 i hängselbyxor och halmhatt) kliver in från vänster och vinkar', ljudtext: 'pop, spinn-gullig-2', s: { vy: 'lada', fig: { leo: L1 } } },
  // katten kommer ut som i 076 (KATTUT): luckan skakar, huvudet tittar ut, kliver ut, luckan slår igen; nick och mjau först, sedan Malin
  { id: '04', d: 4.1 + L('04') + GLES, plats: 'Uppslag 1, kattluckan', malin: [M('04', 4.1)], ljud: [['tra-knarr/tra-knarr-1', 0.3, 0.6], ['klonk/klonk-1', 2.95, 0.6], ['mjau-gullig/mjau-gullig-6', 3.35]],
    bild: 'Kattluckan skakar till, katten tittar ut (blink, öronryck), kliver ut, luckan slår igen (*klonk*). Katten nickar och mjauar **först**, sedan Malin', ljudtext: 'tra-knarr, klonk, mjau-gullig-6',
    s: { vy: 'katt', fig: { leo: L1, katt: KATT_UT } } },
  { id: '05', d: 3.4 + L('05') + GLES, plats: 'Uppslag 1, katten vid sin skål', malin: [M('05', 3.4)], ljud: [['mjau-gullig/mjau-gullig-5', 2.5]],
    bild: 'Katten går till sin lilla skål, nosar ner i den, tittar upp på leoparden och mjauar. Visas **före** *"Skålen är tom."*', ljudtext: 'mjau-fraga',
    s: { vy: 'skal1', fig: { leo: L1, katt: KATT_SKAL } } },
  { id: '06', d: 1.3 + L('06') + 0.5 + 1.0 + GLES, plats: 'Uppslag 1, leoparden och katten, halvbild', malin: [M('06', 1.3)], ljud: [['mjau-oj/mjau-oj-1', 0.3], ['mjau-gullig/mjau-gullig-2', 1.3 + L('06') + 0.5]],
    bild: 'Katten mjauar igen, leoparden lutar huvudet **först**. *Pausen:* katten nickar och mjauar glatt', ljudtext: 'mjau-oj, mjau-gullig', s: { vy: 'halv1' } },
  // fix 1 (0:38): tre repliker, och en tankebubbla med kon i stiger ur leopardens huvud mellan den första och den andra
  { id: '07', d: T07.b49 + L('49') + GLES, plats: 'Uppslag 1, leoparden tittar ut och tänker på kon', malin: [M('47', 0.6), M('48', T07.b48), M('49', T07.b49)],
    ljud: [['pop/pop-1', T07.bubbla + 0.25, 0.5], ['mu/mu-11', T07.mu, 0.8]],
    bild: 'Leoparden tittar ut över gården mot hagen, kameran glider lugnt i sidled. En tankebubbla med kon i stiger ur hennes huvud (*"Då måste vi gå och mjölka kon!"*) och försvinner före frågan', ljudtext: 'pop, mu-11', s: { vy: 'utsikt' } },
  { id: '08', d: 0.5 + L('08') + 1.2, plats: 'Uppslag 1, fri mark framför leoparden', malin: [M('08', 0.5)], ljud: [['krita-ritar/krita-ritar-1', 0]],
    bild: 'Kritan kommer in och ritar hinkens kontur (sidorna och botten) på fri mark framför leoparden. Repliken 0,5 s in', ljudtext: 'krita-ritar',
    s: { vy: 'hink', hink: 'kontur', kritan: 'hink' } },
  { id: '09', d: 0.3 + L('09') + GISS, plats: 'Uppslag 1, hinken', malin: [M('09', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0]],
    bild: 'Handtaget som en båge och de två ringarna som detaljstreck. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { hink: 'detalj' } },
  { id: '10', d: 0.8 + L('10') + GLES, plats: 'Uppslag 1, hinken', malin: [M('10', 0.8)], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-1', 0.8 + L('10') + 0.1, 0.5]],
    bild: 'Hinken fylls i inifrån, handtaget glimtar, kritan flyger ut', ljudtext: 'glitter, pop', s: { hink: { niva: 0 }, kritan: '' } },
  { id: '11', d: 0.9 + L('11') + GLES + 0.6, plats: 'Uppslag 1, leoparden, närbild', malin: [M('11', 0.9)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.9 + L('11') + 0.2]],
    bild: 'Leoparden tar hinken i höger tass och nickar', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara1', hink: HAR_HINK } },
  vand('12', 2, '12', 'Leoparden går ut till höger med hinken, katten trippar efter (*"Kom, vi går till kon!"*), bladet fälls bakåt'),
  // ---- uppslag 2: hagen ----
  { id: '13', d: Math.max(gangTid([IN_X, L2[1]], L2) + 0.6, 1.0 + L('13') + GLES), plats: 'Uppslag 2, hagen, helbild', malin: [M('13', 1.0)],
    bild: 'Kon betar mitt i hagen. Leoparden med hinken och katten går in från vänster. *"Titta, en stor hage!"* medan de går in', ljudtext: '–',
    s: { vy: 'hage', vand: false, fig: { leo: L2, katt: KATT2, ko: KO0 }, hink: { niva: 0, p: [L2[0] + 0.11, L2[1] + 0.04], lyft: 0.07 } } },
  { id: '14', d: 1.9 + L('14') + GLES, plats: 'Uppslag 2, kon', malin: [M('14', 1.9)], ljud: [['mu/mu-1', 0.3]],
    bild: 'Kon lyfter huvudet och muar **först**', ljudtext: 'mu-1', s: { vy: 'ko1' } },
  { id: '15', d: 0.5 + L('15') + 0.5 + 1.6 + 0.6, plats: 'Uppslag 2, leoparden och kon, halvbild', malin: [M('15', 0.5)], ljud: [['mu/mu-12', 0.5 + L('15') + 0.5]],
    bild: 'Leoparden håller fram hinken. *Pausen:* kon nickar och muar', ljudtext: 'mu-12',
    s: { vy: 'koHalv', fig: { leo: [-0.15, 0.2], katt: KATT2, ko: KO0 }, hink: { niva: 0, p: [-0.04, 0.24], lyft: 0.07 } } },
  // fix 2 (1:29): hon hukar längre med hinken under juvret och nickar, sedan går kon och hon blir förvånad (ett skutt bakåt), Malin efter
  { id: '16', d: 5.1 + L('16') + GLES, plats: 'Uppslag 2, kon', malin: [M('16', 5.1)], ljud: [['steg/steg-1', 3.0, 0.6], ['steg/steg-2', 3.6, 0.6]],
    bild: 'Leoparden ställer hinken under kon (huk, armen ner). Kon tittar mot höstacken och tar två lugna steg framåt, hinken står tom bakom henne. Leoparden tittar på hinken, på kon: förvånad. Visas **före** repliken',
    ljudtext: 'steg × 2', s: { vy: 'ko1', fig: { leo: [0.5, 0.2], katt: KATT2, ko: KO1 }, hink: { niva: 0, p: [0.32, 0.08] } } },
  { id: '17', d: 5.8 + L('53') + GLES, plats: 'Uppslag 2, kon', malin: [M('53', 5.8)], ljud: [['steg/steg-3', 3.5, 0.6], ['steg/steg-4', 4.1, 0.6], ['mu/mu-13', 5.0]],
    bild: 'Leoparden flyttar hinken under kon igen. Kon går två steg till och nosar mot höstacken **först**, *mu*', ljudtext: 'steg × 2, mu-13',
    s: { vy: 'ko2', fig: { leo: [0.25, 0.2], katt: KATT2, ko: KO2 }, hink: { niva: 0, p: [0.07, 0.08] } } },
  { id: '18', d: 3.0 + L('18') + GLES, plats: 'Uppslag 2, höstacken', malin: [M('18', 3.0)], ljud: [['prassel-ho/prassel-ho-1', 2.2]],
    bild: 'Leoparden går till höstacken, tar en hötuss i tassen och håller fram den mot kon', ljudtext: 'prassel-ho',
    s: { vy: 'hoet', fig: { leo: [-0.66, 0.15], katt: [-0.98, 0.26], ko: KO2 }, hotuss: [-0.53, 0.13, 0.17] } },
  { id: '19', d: 2.1 + L('19') + 0.8 + 0.6, plats: 'Uppslag 2, kon, närbild', malin: [M('19', 2.1)], ljud: [['nom/nom-2', 0.3], ['nom/nom-2', 0.9], ['nom/nom-2', 1.5], ['mums/mums-8', 2.1 + L('19') + 0.1, 0.6]],
    bild: 'Kon äter tre tuggor ur tassen, svansen viftar', ljudtext: 'nom-2 × 3, mums-8', s: { vy: 'koNara' } },
  // fix 1 (1:47): när hon sitter, "Nu kan leoparden mjölka kon.", sedan sträcker hon fram tassen mot juvret och väntar lite
  { id: '20', d: R20.nu + L('51') + R20.fore, plats: 'Uppslag 2, kon och leoparden på pallen', malin: [M('20', 2.4), M('51', R20.nu)],
    bild: 'Kon står still. Leoparden ställer hinken rakt under juvret och sätter sig på pallen framför kon. Hon tittar glatt ut mot barnet (*"Nu kan leoparden mjölka kon."*), vänder sig mot juvret och sträcker fram tassen', ljudtext: '–',
    s: { vy: 'mjolka', fig: { leo: LEO_PALL, katt: [-0.7, 0.24], ko: KO2 }, hotuss: null, pall: PALL, hink: { niva: 0, p: HINK_JUVER } } },
  { id: '21', d: 0.3 + L('21') + 0.6 + GLES, plats: 'Uppslag 2, mjölkningen', malin: SCH, ljud: MJOLKLJUD,
    bild: 'Tassen upp och ner, en vit stråle går ner i hinken, mjölken stiger ett steg. Repliken på strålen', ljudtext: 'mjolk-hink-2',
    s: { hink: { niva: 1, p: HINK_JUVER }, strale: [JUVER, 0.055, 0.05] } },
  { id: '22', d: 0.3 + L('21') + 0.6 + GLES, plats: 'Uppslag 2, mjölkningen', malin: SCH, ljud: MJOLKLJUD,
    bild: 'Samma, mjölken stiger ett steg till (rad 21:s tagning)', ljudtext: 'mjolk-hink-2', s: { hink: { niva: 2, p: HINK_JUVER } } },
  { id: '23', d: 2.9 + L('22') + GLES, plats: 'Uppslag 2, mjölkningen och katten', malin: [M('22', 2.9)], ljud: [['slurp/slurp-3', 0.5], ['slick/slick-1', 1.3, 0.6], ['spinn-fniss/spinn-fniss-1', 2.0]],
    bild: 'Katten har satt sig bredvid och tittar upp med öppen mun. Tredje strålen går i en båge rakt i kattens mun (*slurp*). **Paus 1,2 s utan ord.** Katten slickar sig om munnen, leoparden stora ögon, fniss, sedan Malin',
    ljudtext: 'slurp, slick, spinn-fniss', s: { fig: { leo: LEO_PALL, katt: [JUVER - 0.2, 0.15], ko: KO2 }, strale: null, bage: [JUVER - 0.11, 0.08, 0.1] } },
  { id: '24', d: 0.6 + L('23') + GLES, plats: 'Uppslag 2, hinken, närbild', malin: [M('23', 0.6)], ljud: [['tindra/tindra-1', 0.2, 0.6]],
    bild: 'Närbild in i hinken: den är full, mjölken glittrar', ljudtext: 'tindra', s: { vy: 'hinkNara', bage: null, hink: { niva: 3, p: HINK_JUVER } } },
  { id: '25', d: 0.5 + L('24') + 0.4 + 1.6 + 0.6, plats: 'Uppslag 2, kon och leoparden', malin: [M('24', 0.5)], ljud: [['mu/mu-14', 0.5 + L('24') + 0.4]],
    bild: '*"Tack, kon!"* Kon vänder huvudet mot leoparden och muar glatt, leoparden nickar', ljudtext: 'mu-14', s: { vy: 'mjolka' } },
  // fix 1 (2:11): repliken när hon har lyft hinken och anstränger sig
  { id: '26', d: 3.0 + L('25') + 1.2 + 0.6, plats: 'Uppslag 2, leoparden med den fulla hinken', malin: [M('25', 3.0)], ljud: [['spinn-gullig/spinn-gullig-3', 3.0 + L('25') + 0.2]],
    bild: 'Leoparden reser sig och lyfter den fulla hinken, lutar sig åt sidan och kniper ihop ögonen, sedan *"Oj, vad tungt!"*', ljudtext: 'spinn-gullig-3',
    s: { fig: { leo: [JUVER + 0.2, 0.17], katt: [JUVER - 0.2, 0.15], ko: KO2 }, hink: { niva: 3, p: [JUVER + 0.31, 0.19], lyft: 0.04 } } },
  vand('27', 3, '26', 'Leoparden bär den fulla hinken ut till höger, katten efter (*"Nu går vi tillbaka till ladan."*), bladet fälls bakåt'),
  // ---- uppslag 3: vid ladan igen ----
  { id: '28', d: H28.igen + LJ['kattunge-mjau/kattunge-mjau-4'] + 0.7, plats: 'Uppslag 3, kattluckan, halvbild', malin: [M('27', H28.hor)],
    ljud: [['kattunge-mjau/kattunge-mjau-3', H28.mjau], ['kattunge-mjau/kattunge-mjau-4', H28.igen]],
    bild: 'Leoparden och katten går in från vänster, leoparden ställer ner hinken. Luckan skakar till, *pip* bakom luckan, *"Hör du?"*, 0,6 s tyst, *pip* igen; ljudkrumelurer i krita stiger ur luckan. Leoparden vänder sig mot luckan',
    ljudtext: 'kattunge-mjau × 2', s: { vy: 'lucka3', vand: false, fig: { leo: L3, katt: [0.3, 0.08] }, hink: { niva: 3, p: [0.17, 0.27] } } },
  { id: '29', d: 0.3 + L('28') + GISS, plats: 'Uppslag 3, kattluckan', malin: [M('28', 0.3)],
    bild: 'Samma, stilla. **Gisspaus 3 s**, luckan vickar lite', ljudtext: '–', s: {} },
  { id: '30', d: 2.0 + L('29') + GLES, plats: 'Uppslag 3, kattluckan', malin: [M('29', 2.0)], ljud: [['kattunge-mjau/kattunge-mjau-5', 0.3], ['hopp-mjuk/hopp-mjuk-1', 0.9]],
    bild: 'Luckan svängs upp, den bruna kattungen tumlar ut och landar mjukt. Paus 0,8 s, sedan Malin', ljudtext: 'kattunge-mjau, hopp-mjuk',
    s: { vy: 'ungar3', lucka: 'oppen', fig: { leo: L3, katt: [0.3, 0.08], ku1: [0.84, 0.08] } } },
  { id: '31', d: 2.6 + L('30') + GLES, plats: 'Uppslag 3, kattungarna', malin: [M('30', 2.6)],
    ljud: [['kattunge-mjau/kattunge-mjau-6', 0.3], ['hopp-mjuk/hopp-mjuk-2', 0.8], ['kattunge-mjau/kattunge-mjau-3', 1.3], ['hopp-mjuk/hopp-mjuk-3', 1.8], ['klonk/klonk-1', 2.2, 0.6]],
    bild: 'Den grå och den svarta tumlar ut, en i taget, luckan slår igen (*klonk*)', ljudtext: 'kattunge-mjau × 2, hopp-mjuk × 2, klonk',
    s: { lucka: 'stangd', fig: { leo: L3, katt: [0.3, 0.08], ku1: [0.66, 0.12], ku2: [0.95, 0.12], ku3: [0.8, 0.16] } } },
  { id: '32', d: 1.8 + L('31') + GLES, plats: 'Uppslag 3, kattungarna och hinken', malin: [M('31', 1.8)], ljud: [['kattunge-mjau/kattunge-mjau-4', 1.2]],
    bild: 'Kattungarna nosar mot hinken **först**, *mjau*', ljudtext: 'kattunge-mjau',
    s: { vy: 'katter', fig: { leo: L3, katt: [0.32, 0.1], ku1: [0.3, 0.3], ku2: [0.42, 0.32, { spegel: true }], ku3: [0.52, 0.28, { spegel: true }] } } },
  { id: '33', d: 3.6 + L('32') + GLES, plats: 'Uppslag 3, kattens lilla skål', malin: [M('32', 3.6)], ljud: [['kattunge-mjau/kattunge-mjau-2', 2.6]],
    bild: 'Alla fyra går till den lilla skålen och trängs. Den svarta kattungen puttas ut åt sidan och tittar upp med öronen ner. Visas **före** repliken', ljudtext: 'mjau-puttar',
    s: { vy: 'skal1b', fig: { leo: L3, katt: [0.31, 0.0], ku1: [0.46, 0.04], ku2: [0.55, 0.0, { spegel: true }], ku3: [0.82, 0.1, { spegel: true }] } } },
  { id: '34', d: 0.5 + L('33') + GISS, plats: 'Uppslag 3, fri mark framför dörren', malin: [M('33', 0.5)], ljud: [['krita-ritar/krita-ritar-3', 0], ['krita-ritar/krita-ritar-4', 1.6]],
    bild: 'Kritan ritar en låg, bred oval, sedan kanten runt om och fisken på sidan som detaljstreck. **Gisspaus 3 s**', ljudtext: 'krita-ritar × 2',
    s: { vy: 'skal3', skalS: 'detalj', kritan: 'skal' } },
  { id: '35', d: 0.8 + L('34') + GLES, plats: 'Uppslag 3, den stora skålen', malin: [M('34', 0.8)], ljud: [['glitter/glitter-2', 0.1], ['pop/pop-1', 0.8 + L('34') + 0.1, 0.5]],
    bild: 'Skålen fylls i inifrån, fisken glimtar. Den svarta kattungen spetsar öronen', ljudtext: 'glitter, pop', s: { skalS: 'tom', kritan: '' } },
  { id: '36', d: 0.3 + L('11') + GLES + 0.6, plats: 'Uppslag 3, leoparden, närbild', malin: [M('11', 0.3)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.3 + L('11') + 0.2]],
    bild: 'Leoparden nickar (rad 11:s tagning)', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara3' } },
  { id: '37', d: 2.4 + Math.max(L('35'), LJ['glugg/glugg-2'] - 0.2) + GLES, plats: 'Uppslag 3, leoparden häller', malin: [M('35', 2.4)], ljud: [['glugg/glugg-2', 2.2]],
    bild: 'Leoparden går till skålen, lyfter hinken med båda tassarna (ansats: lyfter först) och lutar den sakta. En tjock vit stråle rinner i den stora skålen, mjölken stiger. Hinken ställs ner bredvid',
    ljudtext: 'glugg-2', s: { vy: 'skal3', skalS: 'mjolk', skalL: 'mjolk', fig: { leo: [0.4, 0.33], katt: [0.31, 0.0], ku1: [0.46, 0.04], ku2: [0.85, 0.12, { spegel: true }], ku3: [0.9, 0.2, { spegel: true }] },
      hink: { niva: 2, p: [0.54, 0.3], lyft: 0.06, vrid: -0.7 } } },
  // fix 1 (3:16): frågan före räkningen
  { id: '38a', d: 0.4 + L('52') + 0.9, plats: 'Uppslag 3, katterna vid skålarna', malin: [M('52', 0.4)],
    bild: 'Katterna står vid den lilla skålen, leoparden tittar ut mot barnet', ljudtext: '–', s: { vy: 'dricka' } },
  { id: '38', d: R38 + L('36') + GLES, plats: 'Uppslag 3, katterna vid skålarna', malin: [M('36', R38)],
    ljud: [...ORD.map(o => ['pop/pop-1', R38 + o + 0.05, 0.4]), ['kattunge-mjau/kattunge-mjau-3', R38 + ORD[0] + 0.3, 0.35], ['kattunge-mjau/kattunge-mjau-4', R38 + ORD[1] + 0.3, 0.35],
      ['mjau-gullig/mjau-gullig-6', R38 + ORD[2] + 0.3, 0.35], ['kattunge-mjau/kattunge-mjau-6', R38 + ORD[3] + 0.3, 0.35]],
    bild: 'Katterna går fram en i taget på sitt tal, den svarta och den grå till den stora skålen, katten och den bruna till den lilla, en siffra i krita per katt (klistermärke). *"Fyra katter!"*',
    ljudtext: 'pop × 4, katternas mjau lågt', s: { fig: { leo: [0.12, 0.3], ...DRICKER }, hink: { niva: 1, p: [0.3, 0.37] }, siffror: 4 } },
  // fix 2 (3:36): Malins "Slurp, slurp!" borta på rad 39 och 40, bara katternas slurp
  { id: '39', d: 2.6, plats: 'Uppslag 3, katterna dricker', ljud: [['slurp/slurp-3', 0.3, 0.6], ['slurp/slurp-5', 1.0, 0.6]],
    bild: 'Två vid varje skål slickar, huvudena ner och upp i olika takt, mjölken sjunker lite', ljudtext: 'slurp × 2', s: { siffror: 0 } },
  { id: '40', d: 2.6, plats: 'Uppslag 3, katterna dricker, närmare', ljud: [['slurp/slurp-4', 0.3, 0.6], ['slurp/slurp-6', 1.0, 0.6]],
    bild: 'Samma, närmare (rad 39:s tagning)', ljudtext: 'slurp × 2', s: { vy: 'dricka2' } },
  { id: '41', d: 2.9 + L('38') + GLES, plats: 'Uppslag 3, den svarta kattungen, närbild', malin: [M('38', 2.9)], ljud: [['slick/slick-1', 1.4, 0.6], ['kattunge-mjau/kattunge-mjau-6', 2.0, 0.6]],
    bild: 'Den svarta kattungen tittar upp med en vit mjölkfläck på nosen. **Paus 1 s.** Den blinkar, slickar sig och fnissar, sedan Malin', ljudtext: 'slick, kattunge-mjau', s: { vy: 'nos' } },
  { id: '42', d: 4.4 + L('39') + GLES, plats: 'Uppslag 3, kon bakom staketet', malin: [M('39', 4.4)], ljud: [['steg/steg-1', 0.8, 0.5], ['steg/steg-2', 1.5, 0.5], ['mu/mu-15', 3.2]],
    bild: 'Kon går in från vänster och stannar bakom staketet, tittar på katterna och muar **först**', ljudtext: 'steg × 2, mu-15',
    s: { vy: 'kon3', fig: { leo: [0.12, 0.3], ...DRICKER, ko: [-0.78, -0.44] } } },
  { id: '43', d: 0.5 + L('46') + GLES, plats: 'Uppslag 3, helbild', malin: [M('46', 0.5)],
    bild: 'Ladan, katterna vid skålarna, kon bakom staketet, solen', ljudtext: '–', s: { vy: 'lada3' } },
  { id: '44', d: 0.4 + L('41') + 0.8, plats: 'Uppslag 3, kameran glider ut', malin: [M('41', 0.4)],
    bild: 'Kameran glider ut till hela uppslaget', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '45', d: 0.3 + L('42') + 0.6, plats: 'Uppslag 3, hinken', malin: [M('42', 0.3)], ljud: [['glimt/glimt-1', 0.1]],
    bild: 'Hinken, handtaget glimtar', ljudtext: 'glimt', s: { vy: 'hej-hink' } },
  { id: '46', d: 0.3 + L('43') + 0.6 + 0.4, plats: 'Uppslag 3, kon', malin: [M('43', 0.3)], ljud: [['mu/mu-16', 0.3 + L('43') + 0.05, 0.7]],
    bild: 'Kon nickar och muar', ljudtext: 'mu-16', s: { vy: 'hej-kon' } },
  { id: '47', d: 0.3 + L('44') + 0.6, plats: 'Uppslag 3, katten och kattungarna', malin: [M('44', 0.3)], ljud: [['mjau-oj/mjau-oj-2', 0.3 + (EN ? 0.9 : 1.1), 0.5], ['kattunge-mjau/kattunge-mjau-3', 0.3 + L('44') + 0.05, 0.5]],
    bild: 'Katten och kattungarna, var sin nick', ljudtext: 'mjau-trill-1, kattunge-mjau', s: { vy: 'hej-katter' } },
  { id: '48', d: 0.6 + L('45') + 1.0, plats: 'Uppslag 3, leoparden, halvbild', malin: [M('45', 0.6)], ljud: [['spinn-gullig/spinn-gullig-7', 0.6 + L('45') + 0.1]],
    bild: 'Leoparden vinkar hej då', ljudtext: 'spinn-gullig-7', s: { vy: 'hej-leo' } },
  // slutet utanför boken (075/076): korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in, vinkar, kritirisen
  { id: '49', d: 7.75, plats: 'Kameran glider ut, boken stängs, leoparden vinkar framför boken', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3],
    ...[1.8, 2.25, 2.7].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), ['spinn-gullig/spinn-gullig-7', 3.7]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken och vinkar, kritirisen sluter sig runt henne', ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E',
    s: { vy: 'bord', parm: 0, kort: 0 } },
];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };
// EN (som 069): 0,6 s extra luft bara på rader där Shannys replik är kortare än Malins (uppslag.js PAUS_EN annars på alla rader)
for (const r of RADER) r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1]) ? 0.6 : 0;
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
