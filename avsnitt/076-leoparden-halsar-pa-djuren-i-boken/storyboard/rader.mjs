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
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs), 2026-12-12
// PL: polska (?pl, PL=1): Julias längder i rostdata-pl.mjs (verktyg/rostdata.mjs --sprak pl). EN är sann även för polska: samma pauser som engelskan, 2026-12-15
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (verktyg/rostdata.mjs --sprak de), samma upplägg som 077, 2026-12-16
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe ur röstfilerna (tagning 2, 2026-12-08). "Hör du?" (11) används vid
// ladugården och stallet, "Kasta … hämta!" (26) vid alla tre kasten
const ROST_SV = [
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
  // fix 8 (Sanna 9/12 "more clear script"): tagning 2 i ljud/fix8, normaliserad till −18,5 LUFS
  ['56-hunden-kan-hjalpa', 1.70, 'Hunden kan hjälpa till!'],
  ['57-dar-kommer-asnan', 2.52, 'Där kommer åsnan! Hej, åsnan!'],
  ['58-hasten-springer', 2.05, 'Titta, hästen springer!'],
  // fix 9 (Sanna 9/12: hästen i det ritade stallet, kattungarnas tittut): tagning 2 i ljud/fix9, normaliserad till −18,5 LUFS
  ['59-halsa-pa-fler', 2.49, 'Ska du hälsa på fler djur, leoparden?'],
  ['60-hasten-kom-ocksa', 1.94, 'Titta, hästen kom också!'],
  ['61-kattungarna-mjau', 1.74, 'Kattungarna säger mjau!'],
  ['62-brun-gra-svart', 2.41, 'En brun, en grå och en svart.'],
  ['63-var-ar-svarta', 2.32, 'Oj! Var är den svarta kattungen?'],
  ['64-kan-du-hitta', 1.00, 'Kan du hitta den?'],
  ['65-tittut', 1.68, 'Tittut! Där är den!'],
  // fix 10 (Sanna 9/12): tagning 1 i ljud/fix10, normaliserad till −18,5 LUFS
  ['66-kritan-ritar-nagot', 2.37, 'Titta, kritan ritar något.'],
  ['67-ja-vad-kul', 1.51, 'Ja, vad kul!'],
  ['68-vad-sager-hasten', 1.09, 'Vad säger hästen?'],
  ['69-den-gnaggar', 1.60, 'Ja, den gnäggar!'],
  ['70-vart-tog-svarta', 2.64, 'Oj! Vart tog den svarta kattungen vägen?'],
  ['71-gomt-sig', 2.29, 'Den har gömt sig. Den är borta!'],
  // fix 12 (QA 9/12, Sanna "fix top 7"): ny fråga vid stallet på uppslag 4, inte samma "Vem bor i stallet?" två gånger. Tagning 2 i ljud/fix12, −18,5 LUFS
  ['72-vem-mer-bor-i-stallet', 1.89, 'Vem mer bor i stallet?'],
  // fix 13 (Sanna 9/12, feedback på förhandsvisning 12): "Ja! Kom, vi går och hälsar på fler djur!" (1:19), "Kasta!" och "Hämta!" som två
  // rop med paus emellan (3:17 "malin say hämta too fast"), nytt slut (4:57) och hela hej då-blocket i samma tagning (78–82 ersätter
  // 44–48). Tagning 2 i ljud/fix13, −18,5 LUFS. Utgått: 09, 26, 40, 43–48
  ['73-ja-kom-fler-djur', 3.11, 'Ja! Kom, vi går och hälsar på fler djur!'],
  ['74-kasta', 0.78, 'Kasta!'],
  ['75-hamta', 0.80, 'Hämta!'],
  ['76-vad-kul-halsa', 1.89, 'Vad kul det var att hälsa på djuren!'],
  ['77-dags-att-saga-hej-da', 3.95, 'Det får vi göra om snart. Men nu är det dags att säga hej då.'],
  ['78-hej-da-stallet', 1.24, 'Hej då, stallet!'],
  ['79-hej-da-hasten-asnan', 2.31, 'Hej då, hästen! Hej då, åsnan!'],
  ['80-hej-da-hunden', 1.10, 'Hej då, hunden!'],
  ['81-hej-da-katterna', 2.44, 'Hej då, katten! Hej då, kattungarna!'],
  ['82-hej-da-leoparden', 2.56, 'Och hej då, leoparden! Vi ses!'],
  // fix 14 (Sanna 10/12 2:57 "change line from men vi har inget att leka med to men vad ska vi leka med?"): tagning 2 i ljud/fix14, −18,5 LUFS. Utgått: 22
  ['83-vad-ska-vi-leka-med', 2.01, 'Men vad ska vi leka med?'],
  // fix 16 (Sanna 10/12 4:22 "add something what donkey says"): som hästens 68/69, efter åsnans morot. Tagning 1 i ljud/fix16, −18,5 LUFS
  ['84-vad-sager-asnan', 1.57, 'Vad säger åsnan?'],
  ['85-den-sager-tack', 1.97, 'Ja, den säger tack!'],
];
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
// GLES: luft i radens slut (manus: 1,1 s). GISS: gisspausen, stilla. SLAG: reaktionsslaget efter en fråga eller händelse
const GLES = 1.1, GISS = 3.0, SLAG = 0.6, SVAR08 = 1.5;   // SVAR08: leopardens nick och spinn före "Ja, vad kul!" (rad 08)
// ljudens längd (ffprobe) för tiderna
const LJ = { 'pip-mjau/pip-mjau-1': 0.64, 'pip-mjau/pip-mjau-2': 0.8, 'pip-mjau/pip-mjau-3': 0.7, 'pip-mjau/pip-mjau-4': 0.7, 'gnagg/gnagg-1': 1.84, 'gnagg/gnagg-5': 1.68, 'kattunge-mjau/kattunge-mjau-3': 0.8, 'kattunge-mjau/kattunge-mjau-4': 0.8, 'i-a/i-a-nyfiken-1': 0.94, 'i-a/i-a-skri-1': 1.37, 'i-a/i-a-skri-2': 1.45 };
// "Hör du?" (som 075 fix 7): djurets ljud först, sedan "Hör du?", 0,6 s tyst, ljudet igen (efter: en eller två gånger, 0,8 s mellan),
// ljudkrumelurer i krita stiger ur kattluckan/dörren. fix 12 (QA 9/12): dörren/luckan skakar till på varje ljud, leoparden lyssnar
// (boken.js), och 08h har bara två gnägg (gnagg-1 är 1,84 s)
const hor = (id, upp, [fore, ...efter], namn, var_, s) => { const h = 0.25 + LJ[fore] + 0.5, T = [];
  let a = h + L('11') + 0.6; for (const l of efter) { T.push([l, a]); a += LJ[l] + 0.8; }
  return { id, d: a - 0.8 + 0.7, plats: `Uppslag ${upp}, ${var_}, halvbild`, malin: [M('11', h)], ljud: [[fore, 0.25], ...T],
    bild: `*${namn}* först, sedan *"Hör du?"*, 0,6 s tyst, sedan *${namn}* ${efter.length === 1 ? 'en gång till' : 'två gånger'}; ${var_} skakar till på varje ljud och ljudkrumelurer i krita stiger ur den`,
    ljudtext: `${namn} × ${efter.length + 1}`, s }; };
// sidvändningen (075 fix 10): bladet fälls rakt bakåt, korten ner 0,4 s och vändningen 1,1 s, kameran still. [fore] en replik medan
// leoparden går ut (UTG), och på det nya uppslaget säger Malin vad som finns där medan leoparden kommer in (ING). Ingen kärra här, så
// kortare gång än i 075 (UTG 2,6, ING 3,4)
export const VANDT = { ner: 0.4, vand: 1.1, paus: 0, upp: 0 }, VANDL = VANDT.ner + VANDT.vand + VANDT.paus + VANDT.upp + 0.45;
// fix 8 (Sanna 9/12 "i have asked this many times … walk in slower on entrance"): fix 7 gjorde gången längre men startade den långt
// utanför boken (x −2,1) med mjuk start, så att den långsamma början hände utanför bild och det som syntes var den snabba mitten.
// Nu: alla går in från IN_X, precis utanför bild, i jämn fart GANG (världen per s), och tiden räknas ur sträckan
export const GANG = 0.4, IN_X = -1.6, UTG = 2.0, INGV = {};
export const gangTid = (fran, till) => Math.hypot(till[0] - fran[0], till[1] - fran[1]) / GANG;
const vand = (id, till, text, fore, kommentar, mal, s = {}) => { const v0 = 0.3 + L(fore) + UTG, k = v0 + VANDL - 0.3, ING = INGV[id] = gangTid([IN_X, mal[1]], mal);
  return { id, d: k + Math.max(ING + 0.6, L(kommentar) + 1.0), v0, plats: `Sidan vänds till uppslag ${till}`,
    malin: [M(fore, 0.3), M(kommentar, k)], ljud: [['prassel-tyg/prassel-tyg-1', v0 + VANDT.ner - 0.05], ['pop/pop-1', v0 + VANDT.ner + VANDT.vand + VANDT.paus + 0.15, 0.5]],
    bild: text, ljudtext: 'prassel-tyg', s: { vy: 'vand', upp: till, vand: true, fig: {}, ...s } }; };
// kasten (rad 22–24): ansats (armen bakåt), kast, pinnen i luften minst 0,8 s, hunden springer, tar pinnen och travar tillbaka.
// "Kasta …" på kastet och "hämta!" när hunden springer (replik 26 har pausen i sig). KAST: s in i raden
export const KAST = { ansats: 0.3, kast: 0.75, luft: [0.75, 1.75], spring: 1.1, tar: 2.4, tillbaka: [2.6, 3.8] };
// fix 13 (Sanna 9/12 3:17 "malin say hämta too fast"): två rop med luft emellan i stället för en replik: "Kasta!" på kastet och
// "Hämta!" först när pinnen landar och hunden är på väg (ca 0,7 s tyst emellan). ROP: s in i kastet; rop(k) ger båda vid kastets start k
export const ROP = { kasta: KAST.ansats, hamta: 1.5 };
const rop = (k = 0, h = ROP.hamta) => [M('74', k + ROP.kasta), M('75', k + h)];
// tredje kastet: pinnen i dammen, sedan 1,2 s utan ord. fix 12 (QA 9/12, "the pond gag is nearly invisible"): pinnen stannar i bild,
// klipp till dammen strax före landningen (dammen: s före landningen), stort plask; hunden doppar nosen, kommer upp med pinnen och
// skakar sig (upp: s från doppet till skakningen); klipp till den blöta leoparden (blot: s in i skakningen), stora ögon, blink,
// fniss (fniss: s efter klippet), sedan Malin (malin: s efter klippet). Tiderna räknas från landningen (PLASKT.T, s in i rad 24)
export const PLASKT = { landa: 1.75, tyst: 1.2, dammen: 0.3, upp: 0.95, blot: 0.55, blink: 0.7, fniss: 1.1, malin: 2.0 };
PLASKT.T = { land: KAST.ansats + PLASKT.landa }; PLASKT.T.dopp = PLASKT.T.land + PLASKT.tyst; PLASKT.T.skak = PLASKT.T.dopp + PLASKT.upp;
PLASKT.T.blot = PLASKT.T.skak + PLASKT.blot; PLASKT.T.malin = PLASKT.T.blot + PLASKT.malin;
// djurens hopp på "Titta, alla djuren!" (rad 39b): ett i taget med sitt ljud, s in i raden
// leoparden lägger sig i höet (rad 37, grind 6a, Sanna 8/12 "improve leo laying down"): går dit 0,2–1,4 s, riggens laggaSig 3,6 s, sedan Malin
export const LAGG = { ga: [0.2, 1.4], ner: 1.4, d: 3.6, malin: 5.4 };
// figurernas platser [x, z] per uppslag (LX = kattluckans x i uppslaget.js, ca 0,83)
const L1 = [0.1, 0.2],   // fix 11: som LEO1 i uppslaget.js
      L2 = [-0.2, 0.18], L3 = [-0.12, 0.22], L4 = [0.5, 0.24];
export const ENTRE = gangTid([IN_X, L1[1]], L1);   // rad 07: leoparden går in
// fix 7: hunden (rad 17) skäller två gånger inne i kojan, tittar ut, skäller, och kommer ut först sedan (Sanna 9/12 "more anticipation and voff")
export const KOJ = { kik: [1.6, 2.3], vov: 2.45, ut: [2.9, 3.9] };
// fix 7: åsnan (rad 29): i-a bakom dörren, dörren vickar, "Vem är det?", paus, sedan öppnas dörren (Sanna 9/12 "more anticipation, vem är det?")
export const ASNAKIK = { vick: 0.9, fraga: 1.25, oppna: 2.6 };
// fix 8: uppslag 4 får en plats var, så att ingen står i någon annan (Sanna 9/12 "avoid overlap", "lots of overlap on running around").
// Från vänster: hunden (H0 längst till vänster, HD vid åsnans dörr, HM i mitten), åsnan (A_UT utanför dörren, sedan vid korgen), korgen,
// leoparden, hästen (H_VILA framför höstacken). Hästen och åsnan äter vid korgen (platsen räknas i boken.js ur munnen och moroten)
// fix 12 (QA 9/12): H0: hunden följer med leoparden in och stannar mitt på sidan, i bild (förut −1,12, utanför bild), och travar till åsnans dörr i rad 31, HD längre från åsnans dörr så att den inte står i åsnans ben
export const P4 = { H0: [0.0, 0.42], HD: [-0.78, 0.17], HM: [-0.12, 0.3],   // HM 0,08 åt höger (fix 12): fri från kattungarna i hej då-bilden
  A_UT: [-0.3, 0.06], H_VILA: [1.0, 0.12] };
// fix 7/8: hästen går ut långsammare och kameran följer den ända fram till korgen (Sanna 9/12 "make camera follow horse"): s in i rad 28
// fix 12 (QA 9/12): hästens huvud i övre dörren hålls ca 1,3 s (blink, öronryck, gnägg) innan nedre dörren öppnas, som hundens titt (KOJ).
// KIK: [huvudet in, gnägg, blink, öronryck, nedre dörren öppnas]
export const KIK28 = { in: [0.25, 0.6], gnagg: 0.75, blink: 1.35, ora: 1.65, nedre: 1.9 };
export const HASTUT = [KIK28.nedre + 0.3, KIK28.nedre + 3.7], HASTLANGS = KIK28.nedre + 1.8;   // fix 11 (Sanna 9/12 0:51 "improve horse exit stable avoid overlap going through walls"): först åt höger längs väggen tills bakdelen är i dörrhålet (till HASTLANGS), sedan fram
export const GN28 = { gnagg: 0.3 + L('68') + 0.7 }; GN28.svar = GN28.gnagg + LJ['gnagg/gnagg-1'] + 0.2;   // fix 10: rad 28s, s in i raden
// fix 8: hästen äter direkt när den kommit ut, före åsnan (Sanna 9/12 "feed horse earlier before the donkey show"), rad 28m;
// åsnan äter när hunden hjälpt den ut, rad 31m. s in i raden. ga: hästen går till sin plats framför höstacken; hund: hunden till mitten
export const MATA = {
  hast: { tar: [0.9, 1.6], fram: 2.5 },   // fix 9: på uppslag 1, hästen står kvar vid korgen
  asna: { ga: [0.4, 1.9], tar: [0.5, 1.2], fram: 2.0, bett: [3.8, 4.4, 5.0], fraga: 5.6 } };
// fix 16 (Sanna 10/12 4:22): "Vad säger åsnan?", i-a, "Ja, den säger tack!" (som hästens rad 28s); hunden går till mitten efter svaret
// fix 22 (Sanna 12/12 0:59 "maybe horse sniff first"): hästen nosar på moroten efter "Varsågod, hästen!" (nos: start, slut), sedan tre
// tuggor i takt med krasen i hast-ater-1 (0,93, 1,93 och 3,06 s in i ljudet), ett lugnt gnägg (gnagg-5) och Malin
{ const h = MATA.hast, n = h.fram + 0.3 + L('51a') + 0.1, b = n + 1.4; h.nos = [n, n + 1.15]; h.bett = [b, b + 1.0, b + 2.13]; h.gnagg = b + 2.7; h.mums = b + 3.95; }
MATA.asna.ia = MATA.asna.fraga + L('84') + 0.7; MATA.asna.svar = MATA.asna.ia + LJ['i-a/i-a-skri-2'] + 0.2;
MATA.asna.hund = [0.5, 1.7];   // fix 16 (QA): hunden går till mitten medan åsnan går till korgen, inte halv i bildkanten under svaret
// fix 8: hunden hjälper åsnan ut, rad 31 (Sanna 9/12 "more clear script"): "Hunden kan hjälpa till!", hunden går till dörren, voff voff
// två gånger, öronen upp, dörren öppnas, åsnan kliver ut, "Där kommer åsnan! Hej, åsnan!", i-a. s in i raden
export const HJALP = { ga: [0.8, 2.2], vov: [2.4, 3.3], oron: 2.7, oppna: [3.4, 3.7], ut: [3.8, 5.6], malin: 4.4, ia: 7.1 };   // fix 14 (Sanna 10/12 4:13 "improve walking out from the stable"): ut 1,8 s (förut 1,1)
// fix 8: hästen springer ut över sidans kant och tillbaka (rad 33), ensam, så att ingen springer i vägen för någon
export const SPRING = { ut: [0.6, 2.0], vand: 2.2, in: [2.5, 4.1] };
// fix 9: hästen travar in från höger på uppslag 4 (rad 33), "Klippeti-klopp" medan den travar, sedan "Titta, hästen kom också!"
export const ANKOMST = { in: [0.3, 2.8] };
// fix 9 (Sanna 9/12 1:20): kattungarna mjauar en i taget (rad 15a, s in i raden), färgorden i 62-brun-gra-svart (whisper),
// den svarta smyger bakom höbalen (rad 15c) och tittar fram (rad 15d)
export const KUMJAU = [0, 1, 2].map(i => 0.3 + L('61') + 0.4 + 0.8 * i), FARG = DE ? [0.07, 1.11, 2.3] : PL ? [0.05, 1.17, 2.13] : EN ? [0.15, 1.25, 2.7] : [0.2, 0.9, 1.6];   // EN: "A brown one, a gray one, and a black one" (whisper)
// rad 14: "En, två, tre kattungar!" / "One, two, three kittens!": talens början i 15-tre-kattungar
// PL: "Jedno, dwa, trzy kociątka!" (whisper + energikurva, 2026-12-15; "Jedno brązowe, jedno szare i jedno czarne" för FARG, frasernas början)
// DE: "Eins, zwei, drei! Drei Katzenbabys!" och "Ein braunes, ein graues und ein schwarzes" (silencedetect, 2026-12-16)
export const TRE = DE ? [0.06, 0.77, 1.53] : PL ? [0.05, 0.70, 0.93] : EN ? [0.05, 0.71, 1.35] : [0.05, 0.75, 1.6];
// fix 10 (Sanna 9/12 2:05 "cut to leo face clapping hands and then oj vad tog den svarta vägen, den har gömt sig. den är borta. zoom ut and
// then peek face"): rad 15c är en närbild på leoparden som klappar (klapp) medan den svarta smyger till höbalen utanför bild (ga),
// sedan 70 och 71; rad 15e zoomar ut till höbalen, "Kan du hitta den?" (hitta) och gisspausen med svansspetsen (giss), s in i raden
export const GOMMA = { klapp: [0.2, 2.6], ga: [0.3, 3.0], fraga: 3.0 }; GOMMA.gomt = GOMMA.fraga + L('70') + 0.5; GOMMA.d = GOMMA.gomt + L('71') + 1.4; GOMMA.ut = GOMMA.gomt - 0.3;   // fix 11: kameran glider ut på "Den har gömt sig" så att man ser att den saknas
GOMMA.hitta = 1.3; GOMMA.giss = [GOMMA.hitta + L('64'), GOMMA.hitta + L('64') + GISS];
// fix 12 (QA 9/12): tittut: kattungen hoppar fram bakom balen (ut), "Tittut!", kameran glider ut (glid: s in i raden) och syskonen
// och leoparden skuttar och fnissar (reak)
export const TITTUT = { ut: [0.1, 0.62, 1.0], pip: 0.65, malin: 1.05 }; TITTUT.glid = TITTUT.malin + L('65') - 0.2; TITTUT.reak = TITTUT.glid + 1.0;
// fix 7: räkna djuren (Sanna 9/12 "lets count animals more"): ett djur i taget hoppar på sitt tal, med en siffra som klistermärke.
// ORD: talens början i 54-en-till-sju (silencedetect)
// PL: "Jeden. Dwa. Trzy. Cztery. Pięć. Sześć. Siedem!" (whisper + silencedetect + energikurva, 2026-12-15)
// DE: "Eins. Zwei. … Sieben!" (silencedetect + whisper, 2026-12-16)
const ORD = DE ? [0.05, 0.93, 1.84, 2.66, 3.51, 4.27, 5.0] : PL ? [0.06, 0.85, 1.60, 2.30, 3.10, 3.82, 4.58] : EN ? [0.05, 1.11, 2.04, 3.08, 4.04, 5.03, 5.92] : [0.05, 0.96, 1.96, 2.84, 3.81, 4.66, 5.58];   // EN: whisper + silencedetect
// fix 12 (QA 9/12): kameran glider in till halvnära före "En" och åker längs raden medan djuren räknas, sedan ut till helbilden före
// "Sju djur!" (boken.js raknaKamera), därför lite mer tid före och efter
export const RAKNA = { fraga: 0.4 + L('39') + 0.3 }; RAKNA.start = RAKNA.fraga + L('53') + 1.2; RAKNA.sju = RAKNA.start + L('54') + 1.1;
export const HOPP = ORD.map(o => RAKNA.start + o);
// fix 11 (Sanna 9/12 4:44 "order of counting is weird"): från vänster till höger i bild, inte hästen först längst till höger
export const RAKNA_ORDNING = ['katt_4', 'ku1_4', 'ku2_4', 'ku3_4', 'hund4', 'asna', 'hast4'];

const KATTER2 = { katt: [0.55, 0.0], ku1: [0.8, 0.14],   // fix 12: som boken.js
  ku2: [0.92, 0.2], ku3: [1.08, 0.12] };
const HAGE = { hast: [0.13, 0.19], asna: [0.18, 0.19], hund: [-0.2, 0.3], leo: L4 };
const KATTER4 = { katt: [-1.02, 0.28], ku1: [-0.78, 0.36], ku2: [-0.6, 0.3], ku3: [-0.42, 0.38] };   // fix 8: glesare, ingen står i någon annan
const ALLA = { ...HAGE, ...KATTER4 };
// fix 8: katterna går in lugnt (GANG), en i taget: [start, framme] s in i rad 34. Kattungen ku1 sätter sig när den är framme
// fix 11: alla från samma start, den som ska längst bort (ku3) går först och katten sist, så att ingen går om någon
// fix 12 (QA 9/12): kattens huvud i kattluckan hålls ca 1,1 s (mjau, blink, öronryck) innan hon kliver ut, s in i rad 12
export const R14 = 2.6;   // fix 12 (QA 9/12): rad 14, räkningen börjar här (förut 2,2), så att den tredje kattungen hinner landa
export const KATTUT = { kik: [0.35, 0.8], mjau: 0.9, blink: 1.35, ora: 1.6, ut: [1.9, 2.7], stang: [2.1, 2.3] };
export const KATT_IN = Object.values(KATTER4).map((p, i) => { const a = 0.1 + 0.5 * (3 - i); return [a, a + gangTid([-1.6, p[1]], p)]; });
const KATT_FRAM = Math.max(...KATT_IN.map(k => k[1]));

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
  // fix 11 (Sanna 9/12 0:13 "remove men här är det tomt"): ingen replik, bara glidet till den tomma platsen och fjärilen (0:06)
  { id: '03', d: 1.8, plats: 'Uppslag 1, den tomma platsen', malin: [],
    bild: 'En liten fjäril fladdrar in från vänster till den tomma platsen mitt bak och kameran följer efter (fix 13); när kritan kommer flyger den till staketet och sätter sig', ljudtext: '–', s: { vy: 'tom' } },
  { id: '04', d: 0.5 + L('66') + 1.2, plats: 'Uppslag 1, stallets plats', malin: [M('66', 0.5)],   // fix 10 (Sanna 9/12 0:15 "titta kritan ritar något") ljud: [['krita-ritar/krita-ritar-1', 0]],
    bild: 'Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in', ljudtext: 'krita-ritar', s: { vy: 'stall1', stall: 'kontur', kritan: 'stall' } },
  { id: '05', d: 0.3 + L('05') + GISS, plats: 'Uppslag 1, stallets plats', malin: [M('05', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0]],
    bild: 'De två halvdörrarna och hästskon som detaljstreck. Kritan svajar. **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { stall: 'detalj' } },
  { id: '06', d: 0.8 + L('06') + GLES, plats: 'Uppslag 1, stallet', malin: [M('06', 0.8)], ljud: [['glitter/glitter-1', 0.1], ['glimt/glimt-1', 0.8 + L('06') + 0.2, 0.6]],
    bild: 'Stallet fylls i inifrån, hästskon glimtar, kritan flyger ut', ljudtext: 'glitter, glimt', s: { stall: 'ja', kritan: '' } },
  { id: '07', d: 2.6 + L('07') + 0.6 + GLES, plats: 'Uppslag 1, stallet och leoparden', malin: [M('07', 2.6)], ljud: [['pop/pop-1', 0.3, 0.5], ['spinn-gullig/spinn-gullig-2', 2.6 + L('07') + 0.3]],
    bild: 'Leoparden (v2 i hängselbyxor och halmhatt) kliver in från vänster och ställer sig framför stallet, hon vinkar', ljudtext: 'pop, spinn-gullig-2', s: { vy: 'gard', fig: { leo: L1 } } },
  // fix 10 (Sanna 9/12 0:42 "more intro hej leoparden ska du hälsa på djuren ja vad kul"): leoparden nickar och spinner, sedan "Ja, vad kul!"
  { id: '08', d: 0.4 + L('08') + SVAR08 + L('67') + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('08', 0.4), M('67', 0.4 + L('08') + SVAR08)],
    ljud: [['spinn-gullig/spinn-gullig-2b', 0.4 + L('08') + 0.5]], bild: '*"Ska du hälsa på djuren, leoparden?"* Leoparden nickar och spinner, *"Ja, vad kul!"*, hon skuttar till', ljudtext: 'spinn-gullig-2b', s: { vy: 'halv1' } },
  // fix 9 (Sanna 9/12 0:31 "it doesnt make sense that we draw house and then just leave … draw stable and then meet horse and give carrot"):
  // hästen bor i stallet som kritan ritade, leoparden ger den en morot ur korgen
  hor('08h', 1, ['gnagg/gnagg-1', 'gnagg/gnagg-1'], 'gnägg', 'stallet', { vy: 'stall1N', fig: { leo: L1 } }),
  { id: '08v', d: 0.3 + L('31') + GISS, plats: 'Uppslag 1, stallet', malin: [M('31', 0.3)], bild: 'Samma. **Gisspaus 3 s**, leoparden lyssnar mot dörren', ljudtext: '–', s: {} },
  { id: '28', d: HASTUT[1] + 0.3 + L('32') + GLES, plats: 'Uppslag 1, hästen', malin: [M('32', HASTUT[1] + 0.3)], ljud: [['gnagg/gnagg-1', KIK28.gnagg]],
    bild: 'Övre halvdörren slås upp, hästens huvud tittar ut, *gnägg*, blinkar och rycker på örat (ca 1,3 s), sedan öppnas nedre dörren och hästen går lugnt ut till leoparden och korgen. Kameran följer hästen. Hästen nickar **först**', ljudtext: 'gnagg, trav-3 (boken.js)', s: { vy: 'hast1', fig: { leo: L1, hast: [-0.42, 0.15] } } },
  { id: '28m', d: MATA.hast.mums + L('52') + 0.6 + GLES, plats: 'Uppslag 1, leoparden och hästen', malin: [M('50', 0.3), M('51a', MATA.hast.fram + 0.3), M('52', MATA.hast.mums)],
    ljud: [['pop/pop-1', MATA.hast.tar[1] - 0.1, 0.4], ['nos/nos-hast-1', MATA.hast.nos[0] + 0.1, 0.7], ...MATA.hast.bett.map(a => ['knaper-morot/knaper-morot-1', a, 0.5]), ['gnagg/gnagg-5', MATA.hast.gnagg, 0.5]],
    bild: 'Leoparden tar en morot ur korgen bredvid sig och håller fram den. Hästen nosar på moroten, äter (tre tuggor), *lugnt gnägg*, *"Mums, vad gott!"*', ljudtext: 'pop, nos-hast, knaper × 3, hast-ater (boken.js), gnagg-5', s: { vy: 'mata1' } },
  // fix 10 (Sanna 9/12 1:06 "also add vad säger hästen, ja den gnäggar"): frågan, en paus, hästen gnäggar, sedan svaret
  { id: '28s', d: GN28.svar + L('69') + GLES, plats: 'Uppslag 1, leoparden och hästen', malin: [M('68', 0.3), M('69', GN28.svar)], ljud: [['gnagg/gnagg-1', GN28.gnagg]],
    bild: '*"Vad säger hästen?"* Paus, hästen lyfter huvudet och gnäggar, *"Ja, den gnäggar!"*', ljudtext: 'gnagg', s: {} },
  { id: '08n', d: 0.8 + L('59') + 1.2 + GLES, plats: 'Uppslag 1, leoparden, halvbild', malin: [M('59', 0.8)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.8 + L('59') + 0.3]],
    bild: 'Leoparden tittar ut över gården. *Pausen:* nick, spinn', ljudtext: 'spinn-gullig-2b', s: { vy: 'halv1' } },
  vand('v1', 2, 'Leoparden vinkar till hästen och går ut till höger (*"Ja! Kom, vi går och hälsar på fler djur!"*, fix 13), bladet fälls bakåt, hon kommer in från vänster vid ladugårdsknuten (*"Titta, en stor lada!"*)', '73', '10', L2),
  // ---- uppslag 2: vid ladugården ----
  hor('10', 2, ['kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-3'], 'kattungens mjau',   // fix 7: nytt mjau (ElevenLabs SFX, Sanna 9/12)
  'kattluckan', { vy: 'lucka', vand: false, fig: { leo: L2 } }),
  { id: '11', d: 0.3 + L('12') + GISS, plats: 'Uppslag 2, kattluckan', malin: [M('12', 0.3)], bild: 'Samma. **Gisspaus 3 s**', ljudtext: '–', s: {} },
  { id: '12', d: KATTUT.ut[1] + 0.5 + L('13') + GLES, plats: 'Uppslag 2, katten', malin: [M('13', KATTUT.ut[1] + 0.5)], ljud: [['mjau-trill/mjau-trill-1', KATTUT.mjau], ['klonk/klonk-1', KATTUT.stang[1], 0.7]],
    bild: 'Kattluckan vickar och svängs upp, kattens huvud syns i luckan (mjau, blink, öronryck, ca 1,1 s), katten kliver ut (bakom dörren tills hela kroppen är ute), luckan slår igen (*klonk*). Hon blinkar och nickar, *mjau*, **sedan** Malin', ljudtext: 'mjau-trill, klonk', s: { vy: 'katt', fig: { leo: L2, katt: KATTER2.katt } } },
  { id: '13', d: 1.7 + 0.8 + L('14') + GLES, plats: 'Uppslag 2, kattluckan och den första kattungen', malin: [M('14', 2.5)], ljud: [['kattunge-mjau/kattunge-mjau-4', 0.2], ['kattunge-mjau/kattunge-mjau-6', 1.5]],
    bild: '*Pip* bakom luckan. Katten tittar på luckan. Luckan svängs upp och den första kattungen tumlar ut och landar mjukt i gräset. Paus 0,8 s, sedan Malin', ljudtext: 'pip-mjau-2, pip-mjau-1', s: { vy: 'kattungar', lucka: 'oppen', fig: { leo: L2, katt: KATTER2.katt, ku1: [0.84, 0.0] } } },
  { id: '14', d: R14 + L('15') + GLES, plats: 'Uppslag 2, kattungarna', malin: [M('15', R14)], ljud: [['pip-mjau/pip-mjau-3', 0.4], ['pip-mjau/pip-mjau-4', 1.45], ['klonk/klonk-1', 2.35, 0.6],
    ...TRE.map((o, i) => ['pop/pop-1', R14 + o, 0.4]), ...TRE.map((o, i) => [`pip-mjau/pip-mjau-${[1, 3, 4][i]}`, +(R14 + o + 0.1).toFixed(2), 0.5])],
    bild: 'Två till tumlar ut genom luckan, en i taget (den tredje när den andra har landat, fix 12), luckan slår igen. Malin räknar: varje kattunge skuttar på sitt tal och får sin siffra som klistermärke', ljudtext: 'pip-mjau × 5, klonk, pop × 3', s: { lucka: 'stangd', siffror: 3, fig: { leo: L2, ...KATTER2 } } },
  { id: '14b', d: 0.3 + L('16') + GLES, plats: 'Uppslag 2, katten och kattungarna', malin: [M('16', 0.3)], ljud: [['mjau-ooo/mjau-ooo-1', 0.3 + L('16') + 0.2, 0.7]],
    bild: 'Kattungarna sätter sig tätt intill katten, som slickar den minsta', ljudtext: 'mjau-ooo', s: { siffror: 0 } },
  // fix 9 (Sanna 9/12 1:20 "remove the kattunga vill leka med svansen … kattungarna säger mjau … en brun en grå och svart, sen gömmer sig
  // den svarta bakom hö … tittut fråga tittaren kan du hitta")
  { id: '15a', d: KUMJAU[2] + 1.0 + GLES, plats: 'Uppslag 2, kattungarna', malin: [M('61', 0.3)], ljud: ['kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-6'].map((f, i) => [f, KUMJAU[i], 0.8]),
    bild: '*"Kattungarna säger mjau!"* Kattungarna mjauar en i taget och nickar', ljudtext: 'kattunge-mjau × 3', s: { vy: 'kattungar', fig: { leo: L2, ...KATTER2 } } },
  { id: '15b', d: 0.3 + L('62') + 0.6 + GLES, plats: 'Uppslag 2, kattungarna', malin: [M('62', 0.3)], ljud: FARG.map(o => ['pop/pop-1', 0.3 + o + 0.05, 0.35]),
    bild: '*"En brun, en grå och en svart."* Varje kattunge skuttar på sin färg', ljudtext: 'pop × 3', s: {} },
  { id: '15c', d: GOMMA.d, plats: 'Uppslag 2, leoparden, närbild', malin: [M('70', GOMMA.fraga), M('71', GOMMA.gomt)], ljud: [['spinn-fniss/spinn-fniss-1', 0.4, 0.7]],
    bild: 'Klipp till leopardens ansikte: hon klappar i händerna och fnissar (den svarta kattungen smyger till höbalen utanför bild). Hon slutar, tittar sig omkring. *"Oj! Vart tog den svarta kattungen vägen?"* Kameran glider ut till katten och två kattungar (en sitter): *"Den har gömt sig. Den är borta!"*', ljudtext: 'spinn-fniss', s: { vy: 'nara2' } },
  { id: '15e', d: GOMMA.giss[1] + 0.2, plats: 'Uppslag 2, höbalen', malin: [M('64', GOMMA.hitta)],
    bild: 'Kameran glider in till höbalen (leoparden utanför bild). *"Kan du hitta den?"* **Gisspaus 3 s**: öronspetsarna sticker upp över balen och svansen viftar ovanför balens högra hörn', ljudtext: '–', s: { vy: 'gomma' } },
  { id: '15d', d: TITTUT.reak + 1.2 + GLES, plats: 'Uppslag 2, höbalen', malin: [M('65', TITTUT.malin)], ljud: [['pip-mjau/pip-mjau-1', TITTUT.pip, 0.7], ['spinn-fniss/spinn-fniss-1', TITTUT.reak]],
    bild: 'Kattungen hoppar fram bakom balen, *pip*, *"Tittut! Där är den!"* Kameran glider ut: syskonen skuttar och leoparden skuttar och fnissar', ljudtext: 'pip-mjau, spinn-fniss', s: {} },
  vand('v2', 3, 'Leoparden vinkar till katterna och går ut till höger (*"Kom, vi går till nästa djur!"*), bladet vänds, gräsplanen med hundkojan (*"Titta, en hundkoja!"*)', '18', '19', L3),
  // ---- uppslag 3: gräsplanen ----
  { id: '17', d: KOJ.ut[1] + 0.3 + L('20') + GLES, plats: 'Uppslag 3, hundkojan och hunden', malin: [M('20', KOJ.ut[1] + 0.3)], ljud: [['skall/skall-1', 0.2], ['skall/skall-2', 1.0, 0.8], ['skall/skall-dubbel', KOJ.vov, 0.9]],   // fix 8: bara skall (Sanna 9/12 "dog should not say hej or ja. only voff voff bark")
    bild: '*Vov* inifrån kojan, hundens huvud tittar ut, sedan kliver hunden ut (bakom kojans framkant tills den är ute), stannar framför leoparden, viftar och skäller **först**', ljudtext: 'skall × 3', s: { vy: 'koja', vand: false, fig: { leo: L3, hund: [0.5, 0.06] } } },
  { id: '18a', d: 0.3 + L('21') + 0.4 + 0.9 + SLAG + 0.6, plats: 'Uppslag 3, leoparden och hunden', malin: [M('21', 0.3)], ljud: [['skall/skall-dubbel', 0.3 + L('21') + 0.4]],   // fix 8: lugnare (Sanna 9/12 "pacing is a bit fast")
    bild: 'Hunden skuttar till och svarar *vov!*', ljudtext: 'skall × 2', s: { vy: 'hund', fig: { leo: L3, hund: [0.3, 0.12, { lyft: 0.02 }] } } },
  { id: '18', d: 2.0 + L('83') + GLES + 0.4, plats: 'Uppslag 3, leoparden och hunden', malin: [M('83', 2.0)], ljud: [['skall/skall-1', 0.9]],   // fix 7: bara skall; fix 8: lugnare
    bild: 'Hunden tittar sig omkring, puttar leoparden försiktigt med nosen, ett skall **före** repliken. Leoparden har tomma tassar', ljudtext: 'skall', s: { fig: { leo: L3, hund: [0.16, 0.27] } } },
  { id: '19', d: 0.5 + L('23') + GISS, plats: 'Uppslag 3, bredvid leoparden', malin: [M('23', 0.5)], ljud: [['krita-ritar/krita-ritar-3', 0]],
    bild: 'Kritan ritar en lång, smal kontur på fri mark framför leoparden och hunden (fix 12), sedan kvistarna som detaljstreck (som i kvist.png). **Gisspaus 3 s**', ljudtext: 'krita-ritar', s: { vy: 'pinne', pinne: 'kontur', kritan: 'pinne' } },
  { id: '20', d: 0.6 + L('24') + GLES, plats: 'Uppslag 3, pinnen', malin: [M('24', 0.6)], ljud: [['glitter/glitter-1', 0.1], ['pop/pop-1', 1.25, 0.5]],   // fix 12: när pinnen landar i tassen
    bild: 'Pinnen fylls i inifrån, leoparden sträcker fram tassen och tar emot den (fix 12)', ljudtext: 'glitter, pop', s: { pinne: [L3[0] + 0.1, 0.13, L3[1] + 0.02, 0.35], kritan: '' } },
  { id: '21', d: 0.4 + L('25') + 0.3 + GLES, plats: 'Uppslag 3, leoparden, närbild', malin: [M('25', 0.4)], ljud: [['spinn-gullig/spinn-gullig-2b', 0.4 + L('25') + 0.2]],
    bild: 'Leoparden nickar och tittar på pinnen', ljudtext: 'spinn-gullig-2b', s: { vy: 'nara3' } },
  { id: '22', d: KAST.tillbaka[1] + GLES, plats: 'Uppslag 3, kastet', malin: rop(), ljud: [['swoosh/swoosh-1', KAST.kast - 0.1, 0.6], ['skall/skall-1', KAST.spring + 0.1], ['skall/skall-dubbel', KAST.tillbaka[1] - 0.2, 0.6]],
    bild: 'Ansats (armen bakåt), kast: pinnen flyger i en båge och syns i luften 1 s. Hunden springer efter, tar den i munnen, travar tillbaka och lägger den vid leopardens fötter. *"Kasta!"* på kastet, *"Hämta!"* när pinnen landar och hunden är på väg', ljudtext: 'swoosh, skall', s: { vy: 'kast', pinne: [0.3, 0.42, 0.05, 0.9], fig: { leo: L3, hund: [0.1, 0.1] } } },
  { id: '23', d: 0.3 + L('27') + SLAG + KAST.tillbaka[1] + 0.3 + GLES, plats: 'Uppslag 3, kastet igen', malin: [M('27', 0.3), ...rop(0.3 + L('27') + SLAG)],
    ljud: [['skall/skall-2', 0.3 + L('27') + 0.15, 0.8], ['swoosh/swoosh-2', 0.3 + L('27') + SLAG + KAST.kast - 0.1, 0.6], ['skall/skall-1', 0.3 + L('27') + SLAG + KAST.spring + 0.1]],
    bild: 'Hunden skuttar, *vov!* Samma igen, lite längre kast: pinnen flyger över gräset till kojan', ljudtext: 'skall × 2, swoosh', s: { pinne: [0.7, 0.4, -0.02, -0.5], fig: { leo: L3, hund: [0.42, 0.04] } } },
  { id: '24', d: PLASKT.T.malin + L('28') + 0.4 + GLES, plats: 'Uppslag 3, pinnen i dammen', malin: [...rop(0, 1.3), M('28', PLASKT.T.malin)],   // "Hämta!" 0,2 s tidigare här, klart före plasket (2,05 s in)
   
    ljud: [['swoosh/swoosh-3', KAST.ansats + KAST.kast - 0.1, 0.6], ['plask-stor/plask-stor-1', PLASKT.T.land - 0.05, 0.75], ['plask/plask-2', PLASKT.T.dopp + 0.6, 0.6],
      ['stank/stank-1', PLASKT.T.skak, 0.55], ['droppar/droppar-1', PLASKT.T.blot + 0.05, 0.5], ['droppar/droppar-1', PLASKT.T.blot + 0.3, 0.4], ['spinn-fniss/spinn-fniss-2', PLASKT.T.blot + PLASKT.fniss]],
    bild: 'Tredje kastet: pinnen flyger i en låg båge (hela tiden i bild). Klipp till dammen: pinnen landar, stort *plask*, stänk och ringar. Hunden springer fram och tittar. **Paus 1,2 s utan ord.** Hunden doppar nosen, kommer upp med pinnen och skakar sig med stora droppar. Klipp till leoparden: droppar på henne, stora ögon, blink, sedan fniss, **sedan** Malin', ljudtext: 'swoosh, plask-stor, plask, stänk, droppar × 2, spinn-fniss', s: { vy: 'trag', pinne: [-0.62, 0.105, -0.07, 0.08], stank: true, fig: { leo: L3, hund: [-0.38, 0.05] } } },
  vand('v3', 4, 'Hunden lägger pinnen vid leopardens fötter. Leoparden och hunden går ut till höger tillsammans (*"Kom, hunden! Vi går till stallet."*), bladet vänds, hagen vid stallet (*"Titta, en stor hage!"*)', '29', '30', L4),
  // ---- uppslag 4: hagen ----
  // fix 14 (Sanna 10/12 3:51 "improve donkey sound, sounds a bit like a duck"): i-a-skri-1/-2 (ElevenLabs SFX, ett pip in och ett lågt, skrovligt
  // "aaa" ut, som en riktig åsna) ersätter i-a-nyfiken-1 och i-a-glad-4, som låg högt och lät som en anka
  hor('26', 4, ['i-a/i-a-skri-1', 'i-a/i-a-skri-1', 'i-a/i-a-skri-1'], 'i-a', 'stallet', { vy: 'stall4', vand: false, pinne: '', stank: false, fig: { leo: L4, hund: P4.H0 } }),
  { id: '27', d: 0.3 + L('72') + GISS, plats: 'Uppslag 4, stallet', malin: [M('72', 0.3)], bild: '*"Vem mer bor i stallet?"* (fix 12). **Gisspaus 3 s**, leoparden lyssnar', ljudtext: '–', s: {} },
  { id: '29', d: ASNAKIK.oppna + 1.2 + L('33') + GLES, plats: 'Uppslag 4, stallets andra dörr', malin: [M('49', ASNAKIK.fraga), M('33', ASNAKIK.oppna + 1.2)], ljud: [['i-a/i-a-skri-1', ASNAKIK.oppna + 0.5, 0.6]],
    bild: '*I-a* bakom den andra dörren. Dörren vickar, *"Vem är det?"*. Övre dörren öppnas på glänt, åsnans öron och ansikte syns **först**', ljudtext: 'i-a-nyfiken-1', s: { vy: 'asna', dorr: { ho: 0.6 }, asna: 'ut' } },
  { id: '30', d: 2.1 + L('34') + SLAG + GLES, plats: 'Uppslag 4, stallets andra dörr', malin: [M('34', 2.1)], ljud: [['i-a/i-a-sur-1', 0.2]],
    bild: 'Åsnan skakar på huvudet, *i-a* surt, och backar in. Öronen syns kvar ovanför nedre dörren', ljudtext: 'i-a-sur-1', s: { dorr: { ho: 0.35 }, asna: 'oron' } },
  // fix 8: tydligare (Sanna 9/12 "more clear script", "avoid overlap on going outdoor"): hunden står till vänster om dörren och åsnan kliver
  // ut till höger om den, ingen står i den andra
  { id: '31', d: HJALP.ia + 1.0 + GLES, plats: 'Uppslag 4, hunden och åsnan vid dörren', malin: [M('56', 0.3), M('57', HJALP.malin)],
    ljud: [...HJALP.vov.map(a => ['skall/skall-dubbel', a, 0.9]), ['i-a/i-a-skri-1', HJALP.oron + 0.2, 0.5], ['i-a/i-a-skri-2', HJALP.ia]],
    bild: '*"Hunden kan hjälpa till!"* Hunden går till åsnans dörr och skäller *voff voff* två gånger. Öronen reser sig, dörren öppnas, åsnan kliver ut, *"Där kommer åsnan! Hej, åsnan!"*, åsnan nickar, *i-a* glatt', ljudtext: 'skall × 4, i-a × 2', s: { vy: 'asnaUt', dorr: { ho: 1, hn: 1 }, asna: 'nej', fig: { leo: L4, hund: P4.HD, asna: P4.A_UT } } },
  { id: '31m', d: Math.max(MATA.asna.hund[1] + 0.5, MATA.asna.svar + L('85') + GLES), plats: 'Uppslag 4, leoparden och åsnan', malin: [M('51b', MATA.asna.fram + 0.3), M('84', MATA.asna.fraga), M('85', MATA.asna.svar)],
    ljud: [['pop/pop-1', MATA.asna.tar[1] - 0.1, 0.4], ...MATA.asna.bett.map(a => ['knaper-morot/knaper-morot-2', a, 0.8]), ['i-a/i-a-skri-2', MATA.asna.ia, 0.6]],
    bild: 'Åsnan går fram till korgen. Leoparden tar en ny morot, *"Varsågod, åsnan!"*, åsnan äter (tre tuggor), *"Vad säger åsnan?"*, *i-a*, *"Ja, den säger tack!"* Hunden går till mitten', ljudtext: 'pop, knaper × 3, i-a', s: { vy: 'mata', fig: { leo: L4, hund: P4.HM, asna: HAGE.asna } } },
  // fix 9: hästen bor på uppslag 1 och travar in från höger till sin plats framför höstacken (ingen korsar någon)
  { id: '33', d: ANKOMST.in[1] + 0.4 + L('60') + GLES, plats: 'Uppslag 4, hästen kommer', malin: [M('37', ANKOMST.in[0] + 0.3), M('60', ANKOMST.in[1] + 0.4)],
    ljud: [['gnagg/gnagg-1', ANKOMST.in[1] + 0.1, 0.6], ['spinn-fniss/spinn-fniss-3', ANKOMST.in[1] + 0.4 + L('60'), 0.7]],
    bild: 'Hästen travar in från höger (*"Klippeti-klopp, klippeti-klopp!"*) och stannar framför höstacken, *gnägg*, *"Titta, hästen kom också!"* Leoparden klappar i händerna', ljudtext: 'trav-2 (boken.js), gnägg, spinn-fniss', s: { vy: 'hastKom', fig: { leo: L4, hund: P4.HM, asna: HAGE.asna, hast: P4.H_VILA } } },
  { id: '34', d: KATT_FRAM + 0.4 + L('38') + GLES, plats: 'Uppslag 4, katterna vid staketet', malin: [M('38', KATT_FRAM + 0.4)], ljud: [['mjau-trill/mjau-trill-1', 0.5, 0.7], ['pip-mjau/pip-mjau-3', 1.1, 0.5]],
    bild: 'Katten och kattungarna går lugnt in från vänster, den bruna kattungen sätter sig och tittar **först**', ljudtext: 'mjau-trill, pip-mjau', s: { vy: 'hej-katter', fig: ALLA } },
  { id: '39b', d: RAKNA.sju + L('55') + GLES, plats: 'Uppslag 4, helbild', malin: [M('39', 0.4), M('53', RAKNA.fraga), M('54', RAKNA.start), M('55', RAKNA.sju)],
    ljud: [...HOPP.map(a => ['pop/pop-1', a + 0.05, 0.4]), ...['mjau-trill/mjau-trill-1', 'kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-6', 'skall/skall-1', 'i-a/i-a-skri-2', 'gnagg/gnagg-1'].map((f, i) => [f, HOPP[i] + 0.45, 0.35])],
    bild: 'Alla djuren i hagen. *"Ska vi räkna djuren?"* Malin räknar till sju från vänster till höger: katten, de tre kattungarna, hunden, åsnan och hästen hoppar var sitt på sitt tal och får sin siffra. *"Sju djur!"*', ljudtext: 'pop × 7, djurens ljud lågt', s: { vy: 'alla' } },
  // fix 13 (Sanna 9/12 4:57 "vad kul det var att hälsa på djuren. det får vi göra om snart men nu är det dags att säga hej då"): nytt slut,
  // "Åh, vilken härlig sommardag!" och "Då säger vi hej då." utgår
  { id: '35', d: 0.4 + L('76') + GLES, plats: 'Uppslag 4, helbild', malin: [M('76', 0.4)], bild: 'Alla djuren och leoparden, solen och stallet. *"Vad kul det var att hälsa på djuren!"*', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '38', d: 0.4 + L('77') + 0.8, plats: 'Uppslag 4, kameran glider ut', malin: [M('77', 0.4)], bild: 'Kameran glider ut till hela uppslaget. *"Det får vi göra om snart. Men nu är det dags att säga hej då."*', ljudtext: '–', s: { vy: 'uppslag' } },
  { id: '39', d: 0.3 + L('78') + 0.6, plats: 'Uppslag 4, stallet', malin: [M('78', 0.3)], ljud: [['glimt/glimt-1', 0.1]], bild: 'Stallet, hästskon glimtar', ljudtext: 'glimt', s: { vy: 'hej-stall' } },
  { id: '40', d: 0.3 + L('79') + 0.05 + 1.48 + 0.35,   // fix 16 (QA 10/12 5:13): i-a-hejda (1,48 s) klingar ut före hunden
    plats: 'Uppslag 4, hästen och åsnan', malin: [M('79', 0.3)], ljud: [['gnagg/gnagg-1', 0.3 + 0.9, 0.45], ['i-a/i-a-hejda-1', 0.3 + L('79') + 0.05, 0.6]],
    bild: 'Hästen och åsnan, var sin nick', ljudtext: 'gnagg, i-a-hejda-1', s: { vy: 'hej-hast-asna' } },
  { id: '41', d: 0.3 + L('80') + 0.05 + 0.82 + 0.35, plats: 'Uppslag 4, hunden', malin: [M('80', 0.3)], ljud: [['skall/skall-dubbel', 0.3 + L('80') + 0.05, 0.7]], bild: 'Hunden viftar', ljudtext: 'skall × 2', s: { vy: 'hej-hund' } },
  { id: '42', d: 0.3 + L('81') + 0.05 + 0.64 + 0.35, plats: 'Uppslag 4, katten och kattungarna', malin: [M('81', 0.3)], ljud: [['mjau-trill/mjau-trill-1', 0.3 + 1.1, 0.5], ['pip-mjau/pip-mjau-1', 0.3 + L('81') + 0.05, 0.5]],
    bild: 'Katten och kattungarna, var sin nick', ljudtext: 'mjau-trill, pip-mjau', s: { vy: 'hej-katter' } },
  { id: '43', d: 0.6 + L('82') + 1.0, plats: 'Uppslag 4, leoparden, halvbild', malin: [M('82', 0.6)], ljud: [['spinn-gullig/spinn-gullig-7', 0.6 + L('82') + 0.1]],
    bild: 'Leoparden står kvar vid staketet och vinkar hej då (Sanna 2026-12-09: inget liggande i höet)', ljudtext: 'spinn-gullig-7', s: { vy: 'leo4' } },
  // slutet utanför boken (075): pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken, vinkar, kritirisen
  { id: '44', d: 7.75, plats: 'Kameran glider ut, boken stängs, leoparden vinkar framför boken', ljud: [['prassel-tyg/prassel-tyg-1', 0.8], ['landa-mjuk/landa-mjuk-1', 1.3],
    ...[1.8, 2.25, 2.7].map((a, i) => [`hopp-mjuk/hopp-mjuk-${i + 1}`, a + 0.45]), ['spinn-gullig/spinn-gullig-7', 3.7]],
    bild: 'Korten fälls ner, pärmen slår igen, kameran sänks till bordet, leoparden skuttar in framför boken och vinkar, kritirisen sluter sig runt henne', ljudtext: 'prassel-tyg, landa-mjuk, hopp-mjuk × 3, spinn-gullig-7, musik E', s: { vy: 'bord', parm: 0, kort: 0 } },
];
export const UT_T = { ner: 1.35, landa: 2.6, hopp: [1.8, 2.25, 2.7], vink: 3.5, vinkD: 3.0, iris: 6.7 };
// EN (Sanna 2026-12-12 "Yes, make hee-haws"): åsnans svenska i-a byts mot engelska bray i effekter/i-a-en/ (samma filnamn)
// PL: polska "Io, io!" ligger närmare svenska i-a än engelska hee-haw, så PL behåller i-a/ (2026-12-15)
// DE: tyska åsnan säger "I-aah", som svenska i-a, så DE behåller också i-a/ (2026-12-16)
if (EN && !PL && !DE) for (const r of RADER) r.ljud = r.ljud?.map(([f, ...v]) => [/^i-a\/i-a-(skri-[12]|sur-1|hejda-1)$/.test(f) ? f.replace('i-a/', 'i-a-en/') : f, ...v]);
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
