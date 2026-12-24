// Storyboardens rader för 046 Kaninen går till doktorn: en stillbild per uppslag. bygg.mjs räknar starttiderna (summan av d),
// ritar stillbilderna ur scen.html, skriver tabellen i storyboard.md, index.html och animatiken. (Förlaga: 045 storyboard/rader.mjs.)
// d = radens längd i s. malin = [[replikens nr i ../rost.txt, sekunder in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan
// .m4a, sekunder in i raden]]. Längderna ur ../rost-langder.txt (tagning 1 delad 2026-11-20, replik 49 egen tagning).
// Sannas val 2026-11-20: kritan ritar stetoskopet i ritintrot (01a–01c, svaret replik 49), rad 11 = replik 16, rad 35 behålls, hjärtslagen = `dunk`,
// kaninens gap = bara Malins "aaa". Replik 3 ("Oj! En kanin!") används inte. Gosedjuret är en liten leopard (Sanna 2026-11-20): repliker
// 50–60 ersätter 11, 14, 17, 23, 30, 34, 35, 36, 38, 42 och 47 ("nallen" → "leoparden"); inspelade 2026-11-20 (malin-tagning-leoparden.mp3).
import { readFileSync, existsSync } from 'node:fs';

const HAR = new URL('./', import.meta.url).pathname;
const rader = readFileSync(HAR + '../rost.txt', 'utf8').trim().split('\n').map(l => l.match(/^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+?)(?:\s*\[[^\]]*\])?$/).slice(1));
const las = f => existsSync(HAR + f) ? readFileSync(HAR + f, 'utf8').trim().split('\n').map(l => l.split(/\s+/)).map(([n, s]) => [n, +s]) : [];
const matt = Object.fromEntries([...las('../rost-langder-uppskattade.txt'), ...las('../rost-langder.txt')]);   // uppmätta vinner
// EN=1 (node) eller ?en: engelska versionen, Shannys repliker ur rostdata-en.mjs (verktyg/rostdata.mjs, mätta med ffprobe), 2026-12-04.
// Svenska längderna står kvar i ../rost-langder.txt.
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
// PL=1 / ?pl (Julia, rostdata-pl.mjs) och DE=1 / ?de (Mama, rostdata-de.mjs): samma tajming som EN, egna ordtider (ORD), 2026-12-24
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : rader.map(([namn, text]) => [namn, text, matt[namn]]);   // [namn, text, längd]
export const L = n => ROST[n - 1][2];
// Ordtider inne i replikerna, s från replikens början (receptändring 3: alla tider inne i en replik står här, sv och en; scenen läser
// bara ORD ur rader.json). Svenska: de gamla bråkdelarna av replikens längd, oförändrade. Engelska: whisper -ml 1 på Shannys filer (4/12),
// samma avstånd till ordet som på svenska (t.ex. hjärtslaget 0,49 s före "thump" i 52 som före "Dunk").
//   hopp15a/b  "hopp" / "Hop" och "och hopp!" / "and hop!" (15): skutten upp på pallen och britsen (rad 10)
//   klick22    "lampa" / "light" (22): lampan tänds (rad 16)
//   tindra53   "bra ut" / "all good" (53): skimret på leopardens öra (rad 17)
//   dunk52, dunk18  hjärtslaget börjar strax före "dunk, dunk" / "thump, thump" (rad 12 och 13)
//   gapa54, fniss54  "Gapa" / "Open wide" och "oj" / "oh!" (54): kaninen gapar och visar, sedan fnissar (rad 23)
//   gapa31     "aaa" / "aaah" (31): kaninen gapar (rad 24)
//   klipp28    klippet till pallen i rad 28 kommer så här långt efter frågan (replik 57) + 1 s; på svenska den gamla repliken 36:s längd
// PL och DE: whisper -ml 1 + silencedetect -35 dB på Julias och Mamas filer (24/12), samma avstånd till ordet som på svenska och engelska
export const ORD = PL
  ? { hopp15a: 1.60, hopp15b: 2.15, klick22: 1.27, tindra53: 3.41, dunk52: 3.01, dunk18: 2.63, gapa54: 2.06, fniss54: 3.28, gapa31: 2.42, klipp28: L(57) }
  : DE
  ? { hopp15a: 1.33, hopp15b: 1.93, klick22: 1.71, tindra53: 3.71, dunk52: 2.79, dunk18: 2.56, gapa54: 2.14, fniss54: 3.23, gapa31: 2.42, klipp28: L(57) }
  : EN
  ? { hopp15a: 0.96, hopp15b: 2.77, klick22: 1.78, tindra53: 3.34, dunk52: 2.18, dunk18: 2.88, gapa54: 1.64, fniss54: 3.44, gapa31: 2.11, klipp28: L(57) }
  : { hopp15a: L(15) * 0.55, hopp15b: L(15) * 0.95, klick22: L(22) * 0.4, tindra53: L(53) * 0.8, dunk52: L(52) * 0.62, dunk18: L(18) * 0.62,
      gapa54: L(54) * 0.22, fniss54: L(54) * 0.5, gapa31: L(31) * 0.55, klipp28: L(36) };

// Kaninens röst: kanin-gullig (1 hej, 2 förtjust, 3 fniss, 4 mysig suck, 5 nyfiken, 6 trumpen, 7 frågande, 8 hej då) och kanin-ny.
const K = n => `kanin-gullig/kanin-gullig-${n}`, KN = (n, i = 1) => `kanin-ny/kanin-ny-${n}-${i}`;
const HEJ = 'kanin-gullig/kanin-hej-1', HEJDA = 'kanin-gullig/kanin-hejda-1';
const RITA = n => `krita-ritar/krita-ritar-${n}`, GLITTER = 'glitter/glitter-1', TINDRA = 'tindra/tindra-3', POP = n => `pop/pop-${n}`;
const STEG = 'smasteg/smasteg-1', HOPP = n => `hopp-mjuk/hopp-mjuk-${n}`, KLAPP = 'klapp/klapp-1', KLICK = 'lampa-klick/lampa-klick-1';
const HJARTA = n => `hjartslag/hjartslag-${n}`;   // hjärtslagen (ElevenLabs SFX, Sanna 2026-11-20): två mjuka slag, 1,5 s
// Doktorns små ljud (ElevenLabs SFX 2026-11-20, normaliserade −20 LUFS), valda tagningar; doktorn säger inga meningar
const DV = { hej: 2, hmm: 2, ooo: 2, aaa: 4, mhm: 1, fniss: 5, oj: 2, bra: 1, hejda: 1 }, DOK = n => `doktor-${n}/doktor-${n}-${DV[n]}`;
const G = 1.6;   // glest tempo: extra luft på varje rad med en replik (receptets GLES; 0,9 → 1,3 → 1,6, Sanna 2026-11-20: "a bit slower pace overall", två gånger)
// "dunk, dunk" i repliken: slagen på de två sista ordens plats (ORD.dunk52 och ORD.dunk18)
// Nya repliker 61–63 (Sanna 2026-11-21: kallt, kittlas, duktig) kommer med först när Malins inspelning finns.
const HAR_R = n => existsSync(HAR + `../../../assets/ljud/roster/kaninen-gar-till-doktorn/${ROST[n - 1][0]}.m4a`);
const R13 = (() => { const a = 0.5 + L(18), b = a + 1.2;   // doktorns ooo, sedan kaninens brr (kallt) och fniss (det kittlas)
  if (!HAR_R(61)) return { d: b + 1.6 + 0.3 + 1.6 + G, malin: [[18, 0.4]], brr: b, fniss: b + 1.9 };
  const m61 = b + 1.7, m62 = m61 + L(61) + 0.3, f = m62 + L(62) + 0.2;
  return { d: f + 1.6 + G, malin: [[18, 0.4], [61, m61], ...(HAR_R(62) ? [[62, m62]] : [])], brr: b, fniss: HAR_R(62) ? f : m62 }; })();
const R14 = (() => { const e = HAR_R(63) ? 0.6 + L(19) + L(63) : 0.4 + L(19);
  return { d: e + G + 1.4, malin: [[19, 0.4], ...(HAR_R(63) ? [[63, 0.6 + L(19)]] : [])], mhm: e + 0.1, ja: e + 1.2 }; })();
const dunkar = (o, n, t = 2) => [[HJARTA(t), o + ORD['dunk' + n]]];   // ett hjärtslag (två slag) som börjar strax före "dunk, dunk"

export const RADER = [
  { id: '00', d: 1.0, plats: 'Logotypen', bild: 'Lilla Kritans logotyp i 1 s, sedan papperet', ljudtext: '–', ansikte: '–' },

  // --- Kritan ritar kaninen (papperet) ---
  { id: '01a', d: 8.5, plats: 'Papperet, helbild', malin: [[1, 0.6]], ljud: [[RITA(1), 0.3]],
    bild: 'Kritan ritar stetoskopets kontur i ett lugnt drag (Sanna 2026-11-20: kritan ritar stetoskopet i introt, inte kaninen): öronslangarna, slangen, bröstdelen', ljudtext: 'kritan ritar', ansikte: '–' },
  { id: '01b', d: L(2) + 4.0, plats: 'Papperet, helbild', malin: [[2, 0.0]],
    bild: 'Konturen klar, kritan väntar bredvid och svajar: barnet gissar', ljudtext: 'tyst', ansikte: '–' },
  { id: '01c', d: 0.6 + L(49) + 1.6, plats: 'Papperet → zoom in', malin: [[49, 0.6]], ljud: [[GLITTER, 0.6]],
    bild: 'Stetoskopet fylls i inifrån, kritan flyger ut. Zoom in i teckningen, in i mottagningen', ljudtext: '`glitter`', ansikte: '–' },
  // --- Mottagningen: hej, osäker ---
  { id: '1', d: 3.4 + L(4) + G + 1.0, plats: 'Mottagningen, helbild', malin: [[4, 3.4]], ljud: [[STEG, 0.5], [HEJ, 3.7 + L(4)]],
    bild: 'Kaninen trippar in från vänster, stannar framför pallen och vinkar (armen bakom kroppen). Doktorn står vid britsens högra ände', ljudtext: 'småsteg, hej', ansikte: 'jätteglad' },
  { id: '2', d: 0.8 + L(5) + G, plats: 'Halvbild: doktorn', malin: [[5, 0.8]], ljud: [[DOK('hej'), 0.9 + L(5)]],
    bild: 'Doktorn vinkar och ler (stetoskopet runt halsen)', ljudtext: '–', ansikte: 'doktorn glad' },
  { id: '3', d: 0.4 + L(6) + G + 1.0, plats: 'Närbild: kaninen', malin: [[6, 0.4]], ljud: [[KN('fragande'), 0.6 + L(6)]],
    bild: 'Öronen faller lite, blicken ner', ljudtext: 'frågande', ansikte: 'nyfiken → lite osäker' },
  { id: '4', d: 1.2 + L(7) + G + 1.0, plats: 'Närbild: kaninen', malin: [[7, 1.2]], ljud: [[DOK('mhm'), 0.1], [KN('trumpen'), 1.4 + L(7)]],
    bild: 'Kaninen tittar upp mot doktorn och ner igen. Malin efter blicken', ljudtext: 'trumpen (mjuk)', ansikte: 'lite osäker' },
  { id: '5', d: 0.6 + L(8) + 3.8 + L(9) + G, plats: 'Mottagningen, helbild', malin: [[8, 0.6], [9, 4.4 + L(8)]], ljud: [[KN('trumpen', 2), 1.1 + L(8)], [DOK('hmm'), 2.8 + L(8)]],
    bild: 'Doktorn pekar mot britsen. Kaninen vill inte: backar ett litet steg, skakar på huvudet, öronen faller (Sanna 2026-11-20). Sedan *"Hm … vad gör vi nu?"*', ljudtext: 'trumpen', ansikte: 'lite osäker → nej' },

  // --- Kritan ritar nallen ---
  { id: '6a', d: 0.3 + L(10) + 3.0, plats: 'Halvbild: kaninen', malin: [[10, 0.3]], ljud: [[RITA(2), 0.4]],
    bild: 'Kritan kommer in och ritar nallens kontur bredvid kaninen (4 s). Gisspaus 3 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '6b', d: 0.6 + L(50) + G, plats: 'Halvbild: kaninen', malin: [[50, 0.6]], ljud: [[GLITTER, 0.1]],
    bild: 'Nallen fylls i inifrån', ljudtext: '`glitter`', ansikte: 'glittriga ögon' },
  { id: '7', d: 0.3 + L(12) + 2.5, plats: 'Halvbild: kaninen', malin: [[12, 0.3]], ljud: [[K(5), 0.6 + L(12)]],
    bild: 'Kaninen tittar på nallen, öronen reser sig. Paus 2,5 s', ljudtext: 'nyfiken (5)', ansikte: 'nyfiken' },
  { id: '8', d: 0.5 + L(13) + G + 0.6, plats: 'Halvbild: kaninen', malin: [[13, 0.5]], ljud: [[KN('fortjust'), 0.7 + L(13)]],
    bild: 'Kaninen nickar direkt och kramar nallen', ljudtext: 'förtjust', ansikte: 'glad' },
  { id: '9', d: 0.4 + L(51) + G + 1.2, plats: 'Närbild: kaninen med nallen', malin: [[51, 0.4]], ljud: [[K(4), 0.6 + L(51)]],
    bild: 'Nallen i famnen, huvudet lutar mot nallen', ljudtext: 'mysig suck (4)', ansikte: 'blundar nöjt' },
  { id: '10', d: 0.3 + L(15) + G + 1.6, plats: 'Mottagningen, helbild', malin: [[15, 0.3]], ljud: [[HOPP(1), 0.3 + ORD.hopp15a], [HOPP(2), 0.3 + ORD.hopp15b], [DOK('bra'), 0.7 + L(15)]],
    bild: 'Kaninen skuttar upp på pallen (*"hopp"*), sedan på britsen (*"och hopp!"*), och sätter sig med nallen i famnen', ljudtext: 'hopp × 2', ansikte: 'glad' },

  // --- Kritan ritar stetoskopet (Sanna 2026-11-20), lyssna på magen ---
  { id: '11', d: 0.4 + L(16) + G + 0.4, plats: 'Sakbild: stetoskopet på rosa', malin: [[16, 0.4]], ljud: [[KN('fragande'), 0.6 + L(16)]],
    bild: 'Stetoskopet ensamt mitt i bild mot rosa bakgrund, gungar lite, gnistor när det nämns (Sanna 2026-11-20)', ljudtext: 'frågande', ansikte: 'doktorn glad' },
  { id: '11c', d: 1.6, plats: 'Halvbild: doktorn', bild: 'Doktorn sätter propparna i öronen och sträcker bröstdelen mot britsen', ljudtext: '–', ansikte: 'doktorn glad' },
  { id: '12', d: 0.4 + L(52) + G, plats: 'Närbild: nallens mage', malin: [[52, 0.4]], ljud: [...dunkar(0.4, 52, 2), [DOK('hmm'), 0.5 + L(52)]],
    bild: 'Bröstdelen mot nallens mage, två små ringar på *"dunk, dunk"*. Doktorn i bild', ljudtext: '`dunk` × 2 (lågt)', ansikte: '–' },
  { id: '13', d: R13.d, plats: 'Närbild: kaninens mage', malin: R13.malin, ljud: [...dunkar(0.4, 18, 3), [DOK('ooo'), 0.5 + L(18)], [KN('brr'), R13.brr], [KN('fniss'), R13.fniss]],
    bild: 'Bröstdelen mot kaninens mage, två små ringar. Doktorn i bild (Sanna: "place dr in frame"). Brr, kallt: kaninen huttrar. Det kittlas: kaninen fnissar och gungar (Sanna 2026-11-21)', ljudtext: '`dunk` × 2, brr, fniss', ansikte: 'fnissig' },
  { id: '14', d: R14.d, plats: 'Halvbild: doktorn', malin: R14.malin, ljud: [[DOK('mhm'), R14.mhm], [KN('ja'), R14.ja]],
    bild: 'Doktorn med stetoskopet i öronen nickar och ler', ljudtext: 'ja', ansikte: 'doktorn glad' },
  { id: '15', d: 0.3 + L(20) + 4.0 + L(21) + G, plats: 'Halvbild: kaninen', malin: [[20, 0.3], [21, 4.3 + L(20)]], ljud: [[KLAPP, 4.1 + L(20)]],
    bild: 'Paus 4 s: barnet visar magen. Kaninen klappar sig på magen, *"Där!"*', ljudtext: '`klapp`', ansikte: 'glad' },

  // --- Öronen: först barnets öron (Sanna 2026-11-20: "Var är dina öron?" före undersökningen), sedan lampan ---
  { id: '21', d: 0.3 + L(27) + 4.0 + L(28) + G + 0.6, plats: 'Halvbild: kaninen', malin: [[27, 0.3], [28, 4.3 + L(27)]], ljud: [[K(3), 4.5 + L(27) + L(28)]],
    bild: 'Paus 4 s: barnet visar öronen. Kaninen vickar på öronen', ljudtext: 'fniss (3)', ansikte: 'fnissig' },

  // --- Gapa ---
  { id: '16', d: 0.4 + L(22) + G, plats: 'Sakbild: öronlampan på rosa', malin: [[22, 0.4]], ljud: [[KLICK, 0.4 + ORD.klick22]],
    bild: 'Doktorn håller upp öronlampan, ljuset tänds', ljudtext: '`lampa-klick`', ansikte: 'doktorn nyfiken' },
  { id: '17', d: 0.4 + L(53) + G, plats: 'Närbild: nallens öra', malin: [[53, 0.4]], ljud: [[TINDRA, 0.4 + ORD.tindra53], [DOK('hmm'), 0.5 + L(53)]],
    bild: 'Lampan lyser på nallens öra. Doktorn i bild', ljudtext: '`tindra`', ansikte: '–' },
  { id: '18', d: 0.4 + L(24) + G + 1.4, plats: 'Närbild: kaninens öra', malin: [[24, 0.4]], ljud: [[DOK('ooo'), 0.5 + L(24)], [K(2), 1.6 + L(24)]],
    bild: 'Lampan lyser på kaninens långa öra, örat glöder. Doktorn i bild', ljudtext: 'förtjust (2)', ansikte: 'glad' },
  { id: '19', d: 0.8 + L(25) + G + 0.6, plats: 'Närbild: kaninens öra', malin: [[25, 0.8]], ljud: [[KN('fniss', 2), 1.0 + L(25)]],
    bild: 'Kaninens öra ramlar ner framför ögat (0,5 s). Malin efter', ljudtext: 'fniss', ansikte: 'fnissig' },
  { id: '20', d: 0.8 + L(26) + G + 2.6, plats: 'Närbild: kaninen', malin: [[26, 0.8]], ljud: [[DOK('fniss'), 0.9 + L(26)], [KN('ja', 2), 3.3 + L(26)]],
    bild: 'Kaninen lyfter upp örat med tassen', ljudtext: 'ja', ansikte: 'glad' },
  { id: '22', d: 0.4 + L(29) + G, plats: 'Mottagningen, helbild', malin: [[29, 0.4]],
    bild: 'Doktorn nickar', ljudtext: '–', ansikte: 'nyfiken' },
  { id: '23', d: 0.4 + L(54) + G + 0.6, plats: 'Närbild: nallen', malin: [[54, 0.4]], ljud: [[KN('fniss', 3), 0.6 + L(54)]],
    bild: 'Lampan framför leopardens mun. Kaninen gapar och visar på *"Gapa"*, leoparden gapar inte', ljudtext: 'fniss', ansikte: 'gapar → fnissig' },
  { id: '24', d: 1.5 + L(31) + G, plats: 'Närbild: kaninen', malin: [[31, 1.5]], ljud: [[DOK('aaa'), 0.1]],
    bild: 'Lampan framför kaninens mun, kaninen gapar stort (O-munnen) på *"aaa"* (bara Malins aaa)', ljudtext: '–', ansikte: 'gapar' },
  { id: '25', d: 0.4 + L(32) + 4.0 + L(33) + G + 1.6, plats: 'Halvbild: kaninen', malin: [[32, 0.4], [33, 4.4 + L(32)]], ljud: [[DOK('bra'), 0.6 + L(32) + 4.0 + L(33)], [KN('jippi'), 1.6 + L(32) + 4.0 + L(33)]],
    bild: 'Kaninen stänger munnen och ser stolt ut. Paus 4 s: barnet gapar', ljudtext: 'jippi', ansikte: 'stolt' },

  // --- Var är nallen? ---
  { id: '26', d: 2.7 + L(55) + G + 0.6, plats: 'Mottagningen, helbild', malin: [[55, 2.7]], ljud: [[KN('jippi', 2), 0.15], ['duns/duns-1', 1.4], [DOK('oj'), 1.8], [KN('fragande', 2), 2.9 + L(55)]],
    bild: 'Kaninen blir glad, ropar jippi och kastar armarna i luften (Sanna 2026-11-20): leoparden glider ur knät, ramlar ner från britsen, studsar mjukt (duns) och rullar in bakom pallen', ljudtext: 'jippi, `duns`, frågande', ansikte: 'förvånad' },
  { id: '27', d: 0.3 + L(56) + G + 1.0, plats: 'Halvbild: kaninen', malin: [[56, 0.3]], ljud: [[K(7), 0.5 + L(56)]],
    bild: 'Kaninen tittar åt vänster, sedan åt höger, öronen faller lite', ljudtext: 'frågande (7)', ansikte: 'nyfiken → osäker' },
  { id: '28', d: 0.3 + L(57) + 5.0, plats: 'Helbild → närbild på pallen', malin: [[57, 0.3]], ljud: [[TINDRA, 0.3 + L(57) + 3.0]],
    bild: 'Bred bild för frågan, efter 3 s klipp till närbild: nallens öra tittar fram över pallens kant och skimrar', ljudtext: 'tyst, sedan `tindra`', ansikte: 'nyfiken' },
  { id: '29', d: 0.3 + L(37) + G + 0.8, plats: 'Närbild: pallen', malin: [[37, 0.3]], ljud: [[KN('jippi', 2), 0.5 + L(37)]],
    bild: 'Örat skimrar tydligt', ljudtext: 'jippi', ansikte: 'jätteglad' },
  { id: '30', d: 1.2 + L(58) + G + 0.8, plats: 'Mottagningen, helbild', malin: [[58, 1.2]], ljud: [[HOPP(3), 0.3], [K('4b'), 1.4 + L(58)]],
    bild: 'Kaninen skuttar ner, tar nallen och kramar den. Malin efter kramen', ljudtext: 'hopp, mysig suck (4b)', ansikte: 'blundar nöjt' },

  // --- Kritan ritar stjärnan ---
  { id: '31a', d: 0.3 + L(39) + 3.0, plats: 'Halvbild: kaninen', malin: [[39, 0.3]], ljud: [[RITA(4), 0.4]],
    bild: 'Kritan ritar en stjärna i luften (konturen 2 s). Gisspaus 3 s', ljudtext: 'kritan ritar', ansikte: 'nyfiken' },
  { id: '31b', d: 0.6 + L(40) + G, plats: 'Halvbild: kaninen', malin: [[40, 0.6]], ljud: [[GLITTER, 0.1]],
    bild: 'Stjärnan fylls i gul', ljudtext: '`glitter`', ansikte: 'glittriga ögon' },
  { id: '32', d: 1.0 + L(41) + G + 1.6, plats: 'Halvbild: kaninen', malin: [[41, 1.0]], ljud: [[POP(1), 0.9], [DOK('bra'), 1.1 + L(41)], [K(2), 2.2 + L(41)]],
    bild: 'Stjärnan glider till kaninens mage och klistras fast (`pop`). Malin efter', ljudtext: '`pop`, förtjust (2)', ansikte: 'glad' },
  { id: '33', d: 1.0 + L(59) + G + 0.6, plats: 'Halvbild: kaninen', malin: [[59, 1.0]], ljud: [[POP(2), 0.9], [KN('fniss', 4), 1.2 + L(59)]],
    bild: 'En liten stjärna glider till nallen', ljudtext: '`pop`, fniss', ansikte: 'fnissig' },
  { id: '34', d: 0.8 + L(43) + G + 0.8, plats: 'Halvbild: kaninen', malin: [[43, 0.8]], ljud: [[KN('jippi'), 1.0 + L(43)]],
    bild: 'Kaninen tittar ner på stjärnan, glatt skutt', ljudtext: 'jippi', ansikte: 'stolt' },

  // --- Tack och hej då ---
  { id: '35', d: 0.6 + L(44) + 2.5 + L(45) + G, plats: 'Mottagningen, helbild', malin: [[44, 0.6], [45, 3.1 + L(44)]], ljud: [[KN('ja', 3), 0.9 + L(44)]],
    bild: 'Kaninen vänder sig mot doktorn och nickar, doktorn nickar tillbaka. Paus 2,5 s', ljudtext: 'ja', ansikte: 'glad' },
  { id: '36', d: 0.6 + L(46) + G, plats: 'Halvbild: doktorn', malin: [[46, 0.6]], ljud: [[DOK('hejda'), 0.7 + L(46)]],
    bild: 'Doktorn vinkar', ljudtext: '–', ansikte: 'doktorn glad' },
  { id: '37', d: 0.6 + L(60) + G + 1.4, plats: 'Halvbild: kaninen', malin: [[60, 0.6]], ljud: [[HEJDA, 0.8 + L(60)]],
    bild: 'Kaninen vinkar med nallen i andra tassen (armen bakom kroppen)', ljudtext: 'hej då', ansikte: 'jätteglad' },
  { id: '38', d: 0.3 + L(48) + 1.2, plats: 'Halvbild: kaninen', malin: [[48, 0.3]],
    bild: 'Samma, kaninen vinkar klart', ljudtext: '–', ansikte: 'glad' },
  { id: '39', d: 3.0, plats: 'Kritirisen', bild: 'Kritirisen runt kaninen och nallen, 0,6 s svart', ljudtext: '–', ansikte: '–' },
];

// Engelska (Sanna 4/12: "Shanny is overall a bit too fast. In between lines need pauses and time for reactions."): rösten saktas
// aldrig ner (minnet malin-taltempo). I stället PAUS_EN efter varje rad med en replik och ett reaktionsslag SLAG_EN (s) efter frågor och
// händelser, där kaninens svar, öronen, skutten eller doktorns nick hinner synas före nästa replik. Läggs sist i raden, så att allt inne i
// raden (ljuden, ORD, rörelserna) står kvar på sina tider. Inte i ritintrot (01a–01c). EN, PL och DE.
export const PAUS_EN = 0.6;
export const SLAG_EN = { '1': 0.4, '2': 0.4, '3': 0.6, '4': 0.6, '5': 0.6, '6b': 0.6, '8': 0.4, '9': 0.4, '10': 0.6, '11': 0.4, '12': 0.4,
  '13': 0.6, '14': 0.4, '15': 0.4, '21': 0.4, '16': 0.4, '17': 0.4, '18': 0.6, '19': 0.8, '20': 0.6, '23': 0.6, '24': 0.4, '25': 0.6,
  '26': 1.0, '27': 0.6, '29': 0.6, '30': 0.6, '31b': 0.6, '32': 0.4, '33': 0.4, '34': 0.6, '35': 0.4, '37': 0.6 };
if (EN || PL || DE) for (const r of RADER) if (r.malin && !['01a', '01b', '01c'].includes(r.id)) r.d += PAUS_EN + (SLAG_EN[r.id] || 0);
