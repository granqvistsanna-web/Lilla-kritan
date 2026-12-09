// 076 Leoparden hälsar på djuren i boken: storyboardens rader, en stillbild per rad i manus.md (raderna 01–44 med Malins tagning 2,
// 48 repliker), med de fyra uppslagen och tre sidvändningar (grind 5). Kopia av 075:s rader.mjs (fix 8–15): sidvändningen VANDT,
// djurets ljud FÖRE "Hör du?" (075 fix 7), GLES, gisspauserna och reaktionsslagen. bygg.mjs räknar starttiderna, ritar stillbilderna
// (scen.html + scen.js), skriver tabellen i storyboard.md, index.html och animatiken.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol?]].
// s = bildens läge i boken (scen.js). Varje rad ändrar bara det som är nytt, resten ärvs från raden före.
export const TITEL = 'Leoparden hälsar på djuren i boken';
export const ROSTMAPP = 'leoparden-halsar-pa-djuren-i-boken';
export const MATTA = ['skog-lugn/skog-lugn-3', 0.2];   // som 075 (grind 4 valde ingen ny matta)
export const UPPSKATTAD = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe ur röstfilerna (tagning 2, 2026-12-08). "Hör du?" (11) används vid
// ladugården och stallet, "Kasta … hämta!" (26) vid alla tre kasten
export const ROST = [
  ['01-en-bok', 1.04, 'En bok!'],
  ['02-titta-en-bondgard', 1.94, 'Titta, en bondgård!'],
  ['03-alldeles-tomt', 2.07, 'Men här är det alldeles tomt.'],
  ['04-kritan-ritar-hus', 2.22, 'Titta, kritan ritar ett hus.'],
  ['05-vad-blir-det', 0.93, 'Vad blir det nu?'],
  ['06-ett-stall', 0.98, 'Ett stall!'],
  ['07-hej-leoparden', 3.65, 'Titta, där är leoparden! Hej, leoparden! Hej, hej!'],
  ['08-halsa-pa-djuren', 2.13, 'Ska du hälsa på djuren, leoparden?'],
  ['09-kom-vi-halsar', 1.43, 'Kom, vi går och hälsar!'],
  ['10-stor-lada', 2.19, 'Titta, en stor lada!'],   // fix 7: lada, inte ladugård (Sanna 9/12)
  ['11-hor-du', 0.69, 'Hör du?'],
  ['12-vem-bor-i-ladan', 1.33, 'Vem bor i ladan?'],
  ['13-hej-katten', 1.82, 'En katt! Hej, katten!'],
  ['14-en-kattunge', 1.77, 'Oj! En kattunge!'],
  ['15-tre-kattungar', 2.38, 'En, två, tre kattungar!'],
  ['16-vad-sota', 1.67, 'Åh, vad söta!'],
  ['17-leka-med-svansen', 1.92, 'Kattungarna vill leka med svansen!'],
  ['18-nasta-djur', 1.60, 'Kom, vi går till nästa djur!'],
  ['19-en-hundkoja', 1.81, 'Titta, en hundkoja!'],
  ['20-hej-hunden', 1.75, 'En hund! Hej, hunden!'],
  ['21-vill-du-leka', 1.28, 'Vill du leka, hunden?'],
  ['22-inget-att-leka-med', 1.93, 'Men vi har inget att leka med.'],
  ['23-langt-och-smalt', 3.32, 'Kritan ritar något långt och smalt. Vad blir det?'],
  ['24-en-pinne', 2.29, 'En pinne! Varsågod, leoparden.'],
  ['25-tack-kritan', 0.92, 'Tack, kritan!'],
  ['26-kasta-hamta', 1.32, 'Kasta … hämta!'],
  ['27-en-gang-till', 0.79, 'En gång till!'],
  ['28-leoparden-blot', 2.41, 'Oj! Nu blev leoparden blöt!'],
  ['29-till-stallet', 1.94, 'Kom, hunden! Vi går till stallet.'],
  ['30-stor-hage', 2.18, 'Titta, en stor hage!'],
  ['31-vem-bor-i-stallet', 1.32, 'Vem bor i stallet?'],
  ['32-hej-hasten', 1.81, 'En häst! Hej, hästen!'],
  ['33-dar-ar-asnan', 1.73, 'Oj! Där är åsnan!'],
  ['34-asnan-komma-ut', 1.69, 'Vill åsnan inte komma ut?'],
  ['35-hunden-hjalpte', 2.20, 'Hunden hjälpte till! Hej, åsnan!'],
  ['36-vill-du-springa', 1.34, 'Vill du springa, hästen?'],
  ['37-klippeti-klopp', 1.87, 'Klippeti-klopp, klippeti-klopp!'],
  ['38-katterna-kom', 2.56, 'Titta, katten och kattungarna kom också!'],
  ['39-alla-djuren', 1.98, 'Titta, alla djuren!'],
  ['40-harlig-sommardag', 2.35, 'Åh, vilken härlig sommardag!'],
  ['41-vila-i-hoet', 2.85, 'Vad sa du, leoparden? Ska du vila i höet nu?'],
  ['42-ja-vad-skont', 1.63, 'Ja, vad skönt!'],
  ['43-da-sager-vi-hej-da', 1.11, 'Då säger vi hej då.'],
  ['44-hej-da-stallet', 1.09, 'Hej då, stallet!'],
  ['45-hej-da-hasten-asnan', 2.22, 'Hej då, hästen! Hej då, åsnan!'],
  ['46-hej-da-hunden', 1.11, 'Hej då, hunden!'],
  ['47-hej-da-katterna', 2.43, 'Hej då, katten! Hej då, kattungarna!'],
  ['48-hej-da-leoparden', 2.34, 'Och hej då, leoparden! Vi ses!'],
  // fix 7 (Sanna 9/12): tagning fix 7 (ljud/fix7/rost-fix7.txt, tagning 2), normaliserad till −18,5 LUFS som de andra
  ['49-vem-ar-det', 0.81, 'Vem är det?'],
  ['50-korg-morotter', 2.26, 'Titta, en korg med morötter!'],
  ['51a-varsagod-hasten', 1.20, 'Varsågod, hästen!'],
  ['51b-varsagod-asnan', 1.28, 'Varsågod, åsnan!'],
  ['52-mums', 1.89, 'Mums, vad gott!'],
  ['53-ska-vi-rakna', 1.41, 'Ska vi räkna djuren?'],
  ['54-en-till-sju', 6.30, 'En. Två. Tre. Fyra. Fem. Sex. Sju!'],
  ['55-sju-djur', 1.23, 'Sju djur!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
// GLES: luft i radens slut (manus: 1,1 s). GISS: gisspausen, stilla. SLAG: reaktionsslaget efter en fråga eller händelse
const GLES = 1.1, GISS = 3.0, SLAG = 0.6;
// ljudens längd (ffprobe) för tiderna
const LJ = { 'pip-mjau/pip-mjau-1': 0.64, 'pip-mjau/pip-mjau-2': 0.8, 'pip-mjau/pip-mjau-3': 0.7, 'pip-mjau/pip-mjau-4': 0.7, 'gnagg/gnagg-1': 1.84, 'kattunge-mjau/kattunge-mjau-3': 0.8, 'kattunge-mjau/kattunge-mjau-4': 0.8 };
// "Hör du?" (som 075 fix 7): djurets ljud först, sedan "Hör du?", 0,6 s tyst, ljudet två gånger med 0,8 s mellan, små ljudkrumelurer
// i krita stiger ur kattluckan/stallet. Inget rör sig
const hor = (id, upp, [fore, l1, l2], namn, var_, s) => { const h = 0.25 + LJ[fore] + 0.5, a = h + L('11') + 0.6, b = a + LJ[l1] + 0.8;
  return { id, d: b + LJ[l2] + 0.7, plats: `Uppslag ${upp}, ${var_}, halvbild`, malin: [M('11', h)], ljud: [[fore, 0.25], [l1, a], [l2, b]],
    bild: `Stilla. *${namn}* först, sedan *"Hör du?"*, 0,6 s tyst, sedan *${namn}* två gånger; små ljudkrumelurer i krita stiger ur ${var_}`,
    ljudtext: `${namn} × 3`, s }; };
// sidvändningen (075 fix 10): bladet fälls rakt bakåt, korten ner 0,4 s och vändningen 1,1 s, kameran still. [fore] en replik medan
// leoparden går ut (UTG), och på det nya uppslaget säger Malin vad som finns där medan leoparden kommer in (ING). Ingen kärra här, så
// kortare gång än i 075 (UTG 2,6, ING 3,4)
export const VANDT = { ner: 0.4, vand: 1.1, paus: 0, upp: 0 }, VANDL = VANDT.ner + VANDT.vand + VANDT.paus + VANDT.upp + 0.45;
export const UTG = 1.5, ING = 3.2;   // fix 7: in långsammare (Sanna 9/12 "can characters on entrance walk in slower?", förut 2,2)
const vand = (id, till, text, fore, kommentar, s = {}) => { const v0 = 0.3 + L(fore) + UTG, k = v0 + VANDL - 0.3;
  return { id, d: k + Math.max(ING + 0.4, L(kommentar) + 1.0), v0, plats: `Sidan vänds till uppslag ${till}`,
    malin: [M(fore, 0.3), M(kommentar, k)], ljud: [['prassel-tyg/prassel-tyg-1', v0 + VANDT.ner - 0.05], ['pop/pop-1', v0 + VANDT.ner + VANDT.vand + VANDT.paus + 0.15, 0.5]],
    bild: text, ljudtext: 'prassel-tyg', s: { vy: 'vand', upp: till, vand: true, fig: {}, ...s } }; };
// kasten (rad 22–24): ansats (armen bakåt), kast, pinnen i luften minst 0,8 s, hunden springer, tar pinnen och travar tillbaka.
// "Kasta …" på kastet och "hämta!" när hunden springer (replik 26 har pausen i sig). KAST: s in i raden
export const KAST = { ansats: 0.3, kast: 0.75, luft: [0.75, 1.75], spring: 1.1, tar: 2.4, tillbaka: [2.6, 3.8] };
export const PLASKT = { landa: 1.75, tyst: 1.2 };   // tredje kastet: pinnen i tråget, sedan 1,2 s utan ord
// djurens hopp på "Titta, alla djuren!" (rad 39b): ett i taget med sitt ljud, s in i raden
// leoparden lägger sig i höet (rad 37, grind 6a, Sanna 8/12 "improve leo laying down"): går dit 0,2–1,4 s, riggens laggaSig 3,6 s, sedan Malin
export const LAGG = { ga: [0.2, 1.4], ner: 1.4, d: 3.6, malin: 5.4 };
// fix 7: hunden (rad 17) skäller två gånger inne i kojan, tittar ut, skäller, och kommer ut först sedan (Sanna 9/12 "more anticipation and voff")
export const KOJ = { kik: [1.6, 2.3], vov: 2.45, ut: [2.9, 3.9] };
// fix 7: åsnan (rad 29): i-a bakom dörren, dörren vickar, "Vem är det?", paus, sedan öppnas dörren (Sanna 9/12 "more anticipation, vem är det?")
export const ASNAKIK = { vick: 0.9, fraga: 1.25, oppna: 2.6 };
// fix 7: hästen går ut långsammare (Sanna 9/12 "horse walk out slower"): s in i rad 28
export const HASTUT = [1.2, 2.9];
// fix 7: leoparden matar hästen och åsnan med morötter ur korgen (Sanna 9/12), rad 34m. s in i raden
export const MATA = { tar1: [1.0, 1.7], hast: [0.5, 2.7], fram1: 3.0, bett1: [4.4, 5.0, 5.6], back: [6.3, 7.4], asna: [6.8, 8.7], tar2: [7.1, 7.8], fram2: 8.8, bett2: [10.1, 10.7, 11.3], mums: 12.4 };
// fix 7: räkna djuren (Sanna 9/12 "lets count animals more"): ett djur i taget hoppar på sitt tal, med en siffra som klistermärke.
// ORD: talens början i 54-en-till-sju (silencedetect)
const ORD = [0.05, 0.96, 1.96, 2.84, 3.81, 4.66, 5.58];
export const RAKNA = { fraga: 0.4 + L('39') + 0.3 }; RAKNA.start = RAKNA.fraga + L('53') + 0.9; RAKNA.sju = RAKNA.start + L('54') + 0.5;
export const HOPP = ORD.map(o => RAKNA.start + o);

// figurernas platser [x, z] per uppslag (LX = kattluckans x i uppslaget.js, ca 0,83)
const L1 = [-0.02, 0.2], L2 = [-0.2, 0.18], L3 = [-0.12, 0.22], L4 = [0.5, 0.24];
const KATTER2 = { katt: [0.55, 0.0], ku1: [0.76, 0.14], ku2: [0.92, 0.2], ku3: [1.08, 0.12] };
const HAGE = { hast: [0.18, 0.0], asna: [-0.42, 0.1], hund: [-0.12, 0.16], leo: L4 };
const KATTER4 = { katt: [-0.98, 0.28], ku1: [-0.8, 0.36], ku2: [-0.68, 0.3], ku3: [-0.56, 0.38] };
const ALLA = { ...HAGE, ...KATTER4 };

// Lägena: upp: uppslaget (1–4). vand: sidan vänds. stall: 'nej' | 'kontur' | 'detalj' | 'ja' (uppslag 1). kritan: '' | 'stall' | 'pinne'.
// fig: { namn: [x, z, { lyft, ligg }] } för figurerna som syns. lucka: 'stangd' | 'oppen'. dorr: { vo, vn, ho, hn } (0 stängd, 1 öppen).
// asna: 'nej' | 'ut' | 'oron' (åsnans huvud i dörrhålet). pinne: '' | 'kontur' | [x, y, z, vridning]. stank: stänk vid tråget. siffror: 0–3.
const START = { vy: 'bord', parm: 0, kort: 0, upp: 1, vand: false, stall: 'nej', kritan: '', fig: {}, lucka: 'stangd', dorr: {}, asna: 'nej', pinne: '', stank: false, siffror: 0 };
export const RADER = [
  // ---- uppslag 1: gården ----
  { id: '01', d: 0.3 + L('01') + 0.6, plats: 'Skrivbordet, helbild', malin: [M('01', 0.3)], ljud: [['glimt/glimt-1', 0.2]],
    bild: 'Den stängda gula boken med stallet i siluett på pärmen. Kameran driver lugnt mot boken', ljudtext: 'matta lågt, glimt, musik E', s: { ...START } },
  { id: '02', d: 1.5 + L('02') + 1.0, plats: 'Uppslag 1, kameran glider in', malin: [M('02', 1.5)], ljud: [['prassel-tyg/prassel-tyg-1', 0], ['pop/pop-1', 0.6, 0.5]],
    bild: 'Pärmen slås upp, korten fälls upp (den enda gången): kullarna, ladugården till höger, staketet, träden. Mitt bak är det tomt. *"Titta, en bondgård!"* när uppslaget står uppe', ljudtext: 'prassel-tyg, pop mjukt', s: { vy: 'in', parm: 1, kort: 1 } },
  { id: '03', d: 0.3 + L('03') + GLES, plats: 'Uppslag 1, den tomma platsen', malin: [M('03', 0.3)],
    bild: 'Kameran glider till den tomma platsen mitt bak', ljudtext: '–', s: { vy: 'tom' } },
  { id: '04', d: 0.5 + L('04') + 1.2, plats: 'Uppslag 1, stallets plats', malin: [M('04', 0.5)], ljud: [['krita-ritar/krita-ritar-1', 0]],
    bild: 'Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in', ljudtext: 'krita-ritar', s: { vy: 'stall1', stall: 'kontur', kritan: 'stall' } },
  { id: '05', d: 0.3 + L('05') + GISS, plats: 'Uppslag 1, stallets plats', malin: [M('05', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0]],
    bild: 'De två halvdörrarna och hästskon som detaljstreck. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { stall: 'detalj' } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Uppslag 1, stallet', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1], ['glimt/glimt-1', 0.8 + L('06') + 0.2, 0.6]],
    bild: 'Stallet fylls i inifrån, hästskon glimtar, kritan flyger ut', ljudtext: 'glitter, glimt', s: { stall: 'ja', kritan: '' } },
  { id: '07', d: 1.8 + L('07') + 0.6 + GLES, plats: 'Uppslag 1, stallet och leoparden', malin: [M('07', 1.8)], ljud: [['pop/pop-1', 0.3, 0.5], ['spinn-gullig/spinn-gullig-2', 1.8 + L('07') + 0.3]],
    bild: 'Leoparden (v2 i hängselbyxor och halmhatt) kliver in från vänster och ställer sig framför stallet, hon vinkar', ljudtext: 'pop, spinn-gullig-2', s: { vy: 'gard', fig: { leo: L1 } } },
  { id: '08', d: 0.8 + L('08') + 1.2 + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('08', 0.8)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.8 + L('08') + 0.3]],
    bild: 'Leoparden tittar ut över gården **först**. *Pausen:* nick, spinn', ljudtext: 'spinn-gullig-2b', s: { vy: 'halv1' } },
  vand('v1', 2, 'Leoparden går ut till höger (*"Kom, vi går och hälsar!"*), bladet fälls bakåt, hon kommer in från vänster vid ladugårdsknuten (*"Titta, en stor ladugård!"*)', '09', '10'),
  // ---- uppslag 2: vid ladugården ----
  hor('10', 2, ['kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-3'], 'kattungens mjau',   // fix 7: nytt mjau (ElevenLabs SFX, Sanna 9/12)
  'kattluckan', { vy: 'lucka', vand: false, fig: { leo: L2 } }),
  { id: '11', d: 0.3 + L('12') + GISS, plats: 'Uppslag 2, kattluckan', malin: [M('12', 0.3)], bild: 'Samma, stilla. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '12', d: 1.6 + L('13') + GLES, plats: 'Uppslag 2, katten', malin: [M('13', 1.6)], ljud: [['mjau-gullig/mjau-gullig-1', 0.9], ['klonk/klonk-1', 1.2, 0.7]],
    bild: 'Kattluckan vickar och svängs upp, katten kliver ut (bakom dörren tills hela kroppen är ute), luckan slår igen (*klonk*). Hon blinkar och nickar, *mjau*, **sedan** Malin', ljudtext: 'mjau-gullig-1, klonk', s: { vy: 'katt', fig: { leo: L2, katt: KATTER2.katt } } },
  { id: '13', d: 1.7 + 0.8 + L('14') + GLES, plats: 'Uppslag 2, kattluckan och den första kattungen', malin: [M('14', 2.5)], ljud: [['kattunge-mjau/kattunge-mjau-4', 0.2], ['kattunge-mjau/kattunge-mjau-6', 1.5]],
    bild: '*Pip* bakom luckan. Katten tittar på luckan. Luckan svängs upp och den första kattungen tumlar ut och landar mjukt i gräset. Paus 0,8 s, sedan Malin', ljudtext: 'pip-mjau-2, pip-mjau-1', s: { vy: 'kattungar', lucka: 'oppen', fig: { leo: L2, katt: KATTER2.katt, ku1: [0.84, 0.0] } } },
  { id: '14', d: 2.2 + L('15') + GLES, plats: 'Uppslag 2, kattungarna', malin: [M('15', 2.2)], ljud: [['pip-mjau/pip-mjau-3', 0.4], ['pip-mjau/pip-mjau-4', 1.2], ['klonk/klonk-1', 1.7, 0.6],
    ...[0.05, 0.75, 1.6].map((o, i) => ['pop/pop-1', 2.2 + o, 0.4]), ...[0.15, 0.85, 1.7].map((o, i) => [`pip-mjau/pip-mjau-${[1, 3, 4][i]}`, 2.2 + o, 0.5])],
    bild: 'Två till tumlar ut genom luckan, luckan slår igen. Malin räknar: varje kattunge skuttar på sitt tal och får sin siffra som klistermärke', ljudtext: 'pip-mjau × 5, klonk, pop × 3', s: { lucka: 'stangd', siffror: 3, fig: { leo: L2, ...KATTER2 } } },
  { id: '14b', d: 0.3 + L('16') + GLES, plats: 'Uppslag 2, katten och kattungarna', malin: [M('16', 0.3)], ljud: [['mjau-gullig/mjau-gullig-3', 0.3 + L('16') + 0.2, 0.7]],
    bild: 'Kattungarna sätter sig tätt intill katten, som slickar den minsta', ljudtext: 'mjau-gullig', s: { siffror: 0 } },
  { id: '15', d: 2.0 + L('17') + GLES, plats: 'Uppslag 2, leoparden och en kattunge', malin: [M('17', 2.0)], ljud: [['pip-mjau/pip-mjau-1', 1.0, 0.6], ['spinn-fniss/spinn-fniss-1', 1.5]],
    bild: 'Leopardens svans viftar, en kattunge hukar (ansats) och hoppar på svansspetsen, leoparden tittar bakåt och fnissar **först**', ljudtext: 'pip-mjau, spinn-fniss', s: { vy: 'lek', fig: { leo: L2, katt: [0.4, 0.02], ku1: [L2[0] + 0.22, L2[1] + 0.03, { lyft: 0.03 }], ku2: [0.62, 0.15], ku3: [0.78, 0.1] } } },
  vand('v2', 3, 'Leoparden vinkar till katterna och går ut till höger (*"Kom, vi går till nästa djur!"*), bladet vänds, gräsplanen med hundkojan (*"Titta, en hundkoja!"*)', '18', '19'),
  // ---- uppslag 3: gräsplanen ----
  { id: '17', d: KOJ.ut[1] + 0.3 + L('20') + GLES, plats: 'Uppslag 3, hundkojan och hunden', malin: [M('20', KOJ.ut[1] + 0.3)], ljud: [['vov-hej/vov-hej-1', 0.2], ['vov-hej/vov-hej-3', 1.0, 0.8], ['vov-hej/vov-hej-2', KOJ.vov, 0.9]],
    bild: '*Vov* inifrån kojan, hundens huvud tittar ut, sedan kliver hunden ut (bakom kojans framkant tills den är ute), stannar framför leoparden, viftar och skäller **först**', ljudtext: 'vov-hej × 2', s: { vy: 'koja', vand: false, fig: { leo: L3, hund: [0.5, 0.06] } } },
  { id: '18a', d: 0.3 + L('21') + 0.4 + 0.7 + SLAG, plats: 'Uppslag 3, leoparden och hunden', malin: [M('21', 0.3)], ljud: [['vov-ja/vov-ja-1', 0.3 + L('21') + 0.4]],
    bild: 'Hunden skuttar till och svarar *vov!*', ljudtext: 'vov-ja', s: { vy: 'hund', fig: { leo: L3, hund: [0.3, 0.12, { lyft: 0.02 }] } } },
  { id: '18', d: 1.4 + L('22') + GLES, plats: 'Uppslag 3, leoparden och hunden', malin: [M('22', 1.4)], ljud: [['vov-ja/vov-ja-4', 0.9]],   // fix 7: bara skall, inget pip (Sanna 9/12 "dog only barks")
    bild: 'Hunden tittar sig omkring, puttar leoparden försiktigt med nosen, ett litet pip **före** repliken. Leoparden har tomma tassar', ljudtext: 'vov-pip', s: { fig: { leo: L3, hund: [0.14, 0.16] } } },
  { id: '19', d: 0.5 + L('23') + GISS, plats: 'Uppslag 3, bredvid leoparden', malin: [M('23', 0.5)], ljud: [['krita-ritar/krita-ritar-3', 0]],
    bild: 'Kritan ritar en lång, smal kontur bredvid leoparden, sedan kvistarna som detaljstreck (som i kvist.png). **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'pinne', pinne: 'kontur', kritan: 'pinne' } },
  { id: '20', d: 0.6 + L('24') + GLES, plats: 'Uppslag 3, pinnen', malin: [M('24', 0.6)], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-1', 0.6 + L('24') - 0.4, 0.5]],
    bild: 'Pinnen fylls i inifrån och landar i leopardens tass', ljudtext: 'glitter, pop', s: { pinne: [L3[0] + 0.1, 0.13, L3[1] + 0.02, 0.35], kritan: '' } },
  { id: '21', d: 0.4 + L('25') + 0.3 + GLES, plats: 'Uppslag 3, leoparden, närbild', malin: [M('25', 0.4)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.4 + L('25') + 0.2]],
    bild: 'Leoparden nickar och tittar på pinnen', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara3' } },
  { id: '22', d: KAST.tillbaka[1] + GLES, plats: 'Uppslag 3, kastet', malin: [M('26', KAST.ansats)], ljud: [['swoosh/swoosh-1', KAST.kast - 0.1, 0.6], ['vov-ja/vov-ja-2', KAST.spring + 0.1], ['vov-gullig/vov-gullig-4', KAST.tillbaka[1] - 0.2, 0.6]],
    bild: 'Ansats (armen bakåt), kast: pinnen flyger i en båge och syns i luften 1 s. Hunden springer efter, tar den i munnen, travar tillbaka och lägger den vid leopardens fötter. *"Kasta …"* på kastet, *"hämta!"* när hunden springer', ljudtext: 'swoosh, vov-ja', s: { vy: 'kast', pinne: [0.3, 0.42, 0.05, 0.9], fig: { leo: L3, hund: [0.1, 0.1] } } },
  { id: '23', d: 0.3 + L('27') + SLAG + KAST.tillbaka[1] + 0.3 + GLES, plats: 'Uppslag 3, kastet igen', malin: [M('27', 0.3), M('26', 0.3 + L('27') + SLAG + KAST.ansats)],
    ljud: [['vov-ja/vov-ja-3', 0.3 + L('27') + 0.15, 0.8], ['swoosh/swoosh-2', 0.3 + L('27') + SLAG + KAST.kast - 0.1, 0.6], ['vov-ja/vov-ja-1', 0.3 + L('27') + SLAG + KAST.spring + 0.1]],
    bild: 'Hunden skuttar, *vov!* Samma igen, lite längre kast: pinnen flyger över gräset till kojan', ljudtext: 'vov-ja × 2, swoosh', s: { pinne: [0.7, 0.4, -0.02, -0.5], fig: { leo: L3, hund: [0.42, 0.04] } } },
  { id: '24', d: KAST.ansats + PLASKT.landa + PLASKT.tyst + 2.6 + L('28') + 0.4 + GLES, plats: 'Uppslag 3, pinnen i tråget', malin: [M('26', KAST.ansats), M('28', KAST.ansats + PLASKT.landa + PLASKT.tyst + 2.6)],
    ljud: [['swoosh/swoosh-3', KAST.ansats + KAST.kast - 0.1, 0.6], ['plask/plask-1', KAST.ansats + PLASKT.landa], ['plask/plask-2', KAST.ansats + PLASKT.landa + PLASKT.tyst + 0.6, 0.6],
      ['vov-fniss/vov-fniss-1', KAST.ansats + PLASKT.landa + PLASKT.tyst + 1.4], ['spinn-fniss/spinn-fniss-2', KAST.ansats + PLASKT.landa + PLASKT.tyst + 2.2]],
    bild: 'Tredje kastet: pinnen landar i tråget, *plask*, stänk. Hunden stannar och tittar. **Paus 1,2 s utan ord.** Hunden doppar nosen, kommer upp med pinnen och skakar sig, droppar på leoparden. Leoparden stora ögon, blink, sedan fniss, **sedan** Malin', ljudtext: 'swoosh, plask × 2, vov-fniss, spinn-fniss', s: { vy: 'trag', pinne: [-0.62, 0.105, -0.07, 0.08], stank: true, fig: { leo: L3, hund: [-0.38, 0.05] } } },
  vand('v3', 4, 'Hunden lägger pinnen vid leopardens fötter. Leoparden och hunden går ut till höger tillsammans (*"Kom, hunden! Vi går till stallet."*), bladet vänds, hagen vid stallet (*"Titta, en stor hage!"*)', '29', '30'),
  // ---- uppslag 4: hagen ----
  hor('26', 4, ['gnagg/gnagg-1', 'gnagg/gnagg-1', 'gnagg/gnagg-1'], 'gnägg', 'stallet', { vy: 'stall4', vand: false, pinne: '', stank: false, fig: { leo: L4, hund: [0.3, 0.27] } }),
  { id: '27', d: 0.3 + L('31') + GISS, plats: 'Uppslag 4, stallet', malin: [M('31', 0.3)], bild: 'Samma, stilla. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '28', d: HASTUT[1] + 0.3 + L('32') + GLES, plats: 'Uppslag 4, hästen', malin: [M('32', HASTUT[1] + 0.3)], ljud: [['gnagg/gnagg-1', 0.4], ['trav/trav-1', 1.3, 0.6]],
    bild: 'Övre halvdörren slås upp, hästens huvud tittar ut, *gnägg*, sedan öppnas nedre dörren och hästen kliver ut i hagen och nickar **först**', ljudtext: 'gnagg, trav', s: { vy: 'hast', dorr: { vo: 1, vn: 1 }, fig: { leo: L4, hund: [0.3, 0.27], hast: HAGE.hast } } },
  { id: '29', d: ASNAKIK.oppna + 1.2 + L('33') + GLES, plats: 'Uppslag 4, stallets andra dörr', malin: [M('49', ASNAKIK.fraga), M('33', ASNAKIK.oppna + 1.2)], ljud: [['i-a/i-a-nyfiken-1', 0.2], ['i-a/i-a-nyfiken-1', ASNAKIK.oppna + 0.5, 0.6]],
    bild: '*I-a* bakom den andra dörren. Övre dörren öppnas på glänt, åsnans öron och ansikte syns **först**', ljudtext: 'i-a-nyfiken-1', s: { vy: 'asna', dorr: { vo: 1, vn: 1, ho: 0.6 }, asna: 'ut' } },
  { id: '30', d: 2.1 + L('34') + SLAG + GLES, plats: 'Uppslag 4, stallets andra dörr', malin: [M('34', 2.1)], ljud: [['i-a/i-a-sur-1', 0.2]],
    bild: 'Åsnan skakar på huvudet, *i-a* surt, och backar in. Öronen syns kvar ovanför nedre dörren', ljudtext: 'i-a-sur-1', s: { dorr: { vo: 1, vn: 1, ho: 0.35 }, asna: 'oron' } },
  { id: '31', d: 3.6 + L('35') + GLES, plats: 'Uppslag 4, hunden och åsnan', malin: [M('35', 3.6)], ljud: [['vov-ja/vov-ja-1', 0.9], ['vov-ja/vov-ja-2', 1.5], ['i-a/i-a-glad-4', 2.4]],
    bild: 'Hunden går till dörren, viftar och skäller glatt två gånger. Öronen reser sig, åsnan tittar ut, kliver ut och nickar, *i-a* glatt, **sedan** Malin', ljudtext: 'vov-ja × 2, i-a-glad-4', s: { vy: 'hej-hast-asna', dorr: { vo: 1, vn: 1, ho: 1, hn: 1 }, asna: 'nej', fig: { leo: L4, hund: [-0.15, 0.16], hast: HAGE.hast, asna: HAGE.asna } } },
  { id: '32', d: 1.2 + L('36') + 0.3 + SLAG, plats: 'Uppslag 4, hästen', malin: [M('36', 1.2)], ljud: [['gnagg/gnagg-1', 0.1, 0.6]],
    bild: 'Hästen tittar ut över hagen och skrapar med hoven **först**', ljudtext: 'gnagg', s: { vy: 'hast' } },
  { id: '33', d: 1.6 + L('37') + 1.6, plats: 'Uppslag 4, hagen, kameran glider ut', malin: [],   // fix 7: inget "Klippeti-klopp" (Sanna 9/12) ljud: [['trav/trav-1', 0.6], ['trav/trav-1', 0.6 + 1.79, 0.8], ['spinn-fniss/spinn-fniss-3', 2.4, 0.7]],
    bild: 'Hästen nickar, hukar lite (ansats) och travar ett lugnt varv runt hagen, kameran glider ut, åsnan och hunden travar efter. Leoparden står vid staketet, klappar i händerna och skuttar lite', ljudtext: 'trav × 2, spinn-fniss', s: { vy: 'hage', fig: { leo: [0.9, 0.3, { lyft: 0.02 }], hast: [0.62, -0.06], asna: [0.28, 0.0], hund: [0.02, 0.06] } } },
  { id: '34', d: 1.8 + L('38') + GLES, plats: 'Uppslag 4, katterna vid staketet', malin: [M('38', 1.8)], ljud: [['mjau-gullig/mjau-gullig-1', 0.5, 0.7], ['pip-mjau/pip-mjau-3', 1.1, 0.5]],
    bild: 'Katten och kattungarna går in från vänster längs staketet och sätter sig och tittar **först**', ljudtext: 'mjau-gullig, pip-mjau', s: { vy: 'hej-katter', fig: ALLA } },
  { id: '34m', d: MATA.mums + L('52') + GLES, plats: 'Uppslag 4, leoparden, hästen och åsnan', malin: [M('50', 0.3), M('51a', MATA.fram1 + 0.3), M('51b', MATA.fram2 + 0.2), M('52', MATA.mums)],
    ljud: [['pop/pop-1', MATA.tar1[1] - 0.1, 0.4], ['gnagg/gnagg-1', MATA.hast[1] + 0.05, 0.5], ...MATA.bett1.map(a => ['knaper-morot/knaper-morot-1', a, 0.8]),
      ['pop/pop-1', MATA.tar2[1] - 0.1, 0.4], ...MATA.bett2.map(a => ['knaper-morot/knaper-morot-2', a, 0.8]), ['i-a/i-a-glad-4', MATA.bett2[2] + 0.6, 0.6]],
    bild: 'Leoparden tar en morot ur korgen bredvid sig. Hästen kommer fram och äter (tre tuggor), backar, åsnan kommer fram och får sin morot', ljudtext: 'pop, gnägg, knaper × 6, i-a', s: { vy: 'mata' } },
  { id: '39b', d: RAKNA.sju + L('55') + GLES, plats: 'Uppslag 4, helbild', malin: [M('39', 0.4), M('53', RAKNA.fraga), M('54', RAKNA.start), M('55', RAKNA.sju)],
    ljud: [...HOPP.map(a => ['pop/pop-1', a + 0.05, 0.4]), ...['gnagg/gnagg-1', 'i-a/i-a-glad-4', 'vov-ja/vov-ja-3', 'mjau-gullig/mjau-gullig-2', 'kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-6'].map((f, i) => [f, HOPP[i] + 0.45, 0.35])],
    bild: 'Alla djuren i hagen. *"Ska vi räkna djuren?"* Malin räknar till sju: hästen, åsnan, hunden, katten och de tre kattungarna hoppar var sitt på sitt tal och får sin siffra. *"Sju djur!"*', ljudtext: 'pop × 7, djurens ljud lågt', s: { vy: 'alla' } },
  { id: '35', d: 0.4 + L('40') + GLES, plats: 'Uppslag 4, helbild', malin: [M('40', 0.4)], bild: 'Alla djuren och leoparden, solen och stallet', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '38', d: 0.4 + L('43') + 0.8, plats: 'Uppslag 4, kameran glider ut', malin: [M('43', 0.4)], bild: 'Kameran glider ut till hela uppslaget', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '39', d: 0.3 + L('44') + 0.6, plats: 'Uppslag 4, stallet', malin: [M('44', 0.3)], ljud: [['glimt/glimt-1', 0.1]], bild: 'Stallet, hästskon glimtar', ljudtext: 'glimt', s: { vy: 'hej-stall' } },
  { id: '40', d: 0.3 + L('45') + 0.6, plats: 'Uppslag 4, hästen och åsnan', malin: [M('45', 0.3)], ljud: [['gnagg/gnagg-1', 0.3 + 0.9, 0.45], ['i-a/i-a-hejda-1', 0.3 + L('45') + 0.05, 0.6]],
    bild: 'Hästen och åsnan, var sin nick', ljudtext: 'gnagg, i-a-hejda-1', s: { vy: 'hej-hast-asna' } },
  { id: '41', d: 0.3 + L('46') + 0.6, plats: 'Uppslag 4, hunden', malin: [M('46', 0.3)], ljud: [['vov-hejda/vov-hejda-1', 0.3 + L('46') + 0.05, 0.7]], bild: 'Hunden viftar', ljudtext: 'vov-hejda', s: { vy: 'hej-hund' } },
  { id: '42', d: 0.3 + L('47') + 0.6, plats: 'Uppslag 4, katten och kattungarna', malin: [M('47', 0.3)], ljud: [['mjau-gullig/mjau-gullig-1', 0.3 + 1.1, 0.5], ['pip-mjau/pip-mjau-1', 0.3 + L('47') + 0.05, 0.5]],
    bild: 'Katten och kattungarna, var sin nick', ljudtext: 'mjau-gullig, pip-mjau', s: { vy: 'hej-katter' } },
  { id: '43', d: 0.6 + L('48') + 1.0, plats: 'Uppslag 4, leoparden, halvbild', malin: [M('48', 0.6)], ljud: [['spinn-gullig/spinn-gullig-7', 0.6 + L('48') + 0.1]],
    bild: 'Leoparden står kvar vid staketet och vinkar hej då (Sanna 2026-12-09: inget liggande i höet)', ljudtext: 'spinn-gullig-7', s: { vy: 'leo4' } },
  // slutet utanför boken (075): pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken, vinkar, kritirisen
  { id: '44', d: 7.75, plats: 'Kameran glider ut, boken stängs, leoparden vinkar framför boken', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3],
    ...[1.8, 2.25, 2.7].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), ['spinn-gullig/spinn-gullig-7', 3.7]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken och vinkar, kritirisen sluter sig runt henne', ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', s: { vy: 'bord', parm: 0, kort: 0 } },
];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
