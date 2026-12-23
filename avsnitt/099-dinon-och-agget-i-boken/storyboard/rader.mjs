// 099 Dinon och ägget: storyboardens rader, en stillbild per rad i manus.md (01–33, 21b utan ord, 24 i två bilder: räkningen
// till fem och alla fem), en hel dinodal utan bok (Sanna 2026-12-17, ../scener/boken/dalen.js). Byggd ur 096:s rader.mjs: GLES, gisspauserna,
// hej då och slutet.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = bokens läge (scen.js), ärvs från raden före. s.k = [[kort, x, z, y]] (kort.html). s.bro: 0, 'kontur' eller 1. s.glimt: ['agg', 'bo', 'bro'].
export const TITEL = 'Dinon och ägget';
export const ROSTMAPP = 'dinon-och-agget-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-1.m4a', 0.12];   // skogen lågt under hela uppslaget (som 100)
export const EN = false;
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-17, godkänd)
export const ROST = [
  ['01-en-bok', 1.12, 'En bok!'], ['02-stora-blad', 2.95, 'Titta! Stora blad och en blå sjö.'], ['03-ritar-nagot-runt', 2.90, 'Kritan ritar något runt. Vad blir det?'],
  ['04-ett-agg', 3.04, 'Ett ägg! Ett stort, prickigt ägg.'], ['05-hej-lila-dinon', 3.25, 'Titta, där är lila dinon! Hej, lila dinon!'],
  ['06-hittat-ett-agg', 1.97, 'Har du hittat ett ägg, lila dinon?'], ['07-agget-rullar', 1.87, 'Oj! Ägget rullar!'], ['08-ser-du-ett-bo', 2.27, 'Var bor ägget? Ser du ett bo?'],
  ['09-dar-ar-boet', 2.78, 'Där! Ett bo, på andra sidan vattnet.'], ['10-over-vattnet', 2.82, 'Men hur ska lila dinon komma över vattnet?'],
  ['11-ritar-nagot-langt', 2.84, 'Kritan ritar något långt. Vad blir det?'], ['12-en-bro', 2.45, 'En bro! Varsågod, lila dinon.'], ['13-tack-kritan', 1.10, 'Tack, kritan!'],
  ['14-rulla-rulla', 2.69, 'Rulla, rulla … försiktigt …'], ['15-framme', 2.72, 'Framme! Nu är ägget hemma i boet.'], ['16-sa-manga-agg', 2.00, 'Oj! Så många ägg!'],
  ['17-agget-ror-sig', 2.00, 'Titta! Ägget rör sig!'], ['18-hor-du', 1.91, 'Hör du? Vem är det där inne?'], ['19-en-liten-dino', 2.52, 'En liten dino! Hej, lilla dino!'],
  ['20-en-till', 1.42, 'Oj! En till!'], ['21-alla-ror-sig', 2.37, 'Titta! Alla äggen rör sig!'], ['22-dinosaurieungar', 4.32, 'Åh, så många dinosaurieungar! Vad söta!'],
  ['23-hur-manga', 1.07, 'Hur många är de?'], ['24-fem-sma', 4.80, 'Ett, två, tre, fyra, fem! Fem små dinosaurier!'],
  ['25-foljer-lila-dinon', 2.78, 'Alla följer lila dinon. Hopp, hopp, hopp!'], ['26-mysig-dinodag', 2.34, 'Åh, vilken mysig dinodag!'],
  // matscenen (Sanna 2026-12-17: "lets add a scene where lila dino feed them"); längderna uppskattade tills tagningen finns
  ['26a-hungriga', 2.43, 'Är de små hungriga, lila dinon?'], ['26b-hamtar-blad', 3.23, 'Lila dinon hämtar ett stort, grönt blad.'],
  ['26c-mums', 3.59, 'Mums, mums! De små äter bladet.'], ['26d-matta', 2.74, 'Nu är alla mätta och glada!'],
  ['27-ska-ni-sova', 2.53, 'Vad sa du, lila dinon? Ska ni sova nu?'], ['28-bra-ide', 1.49, 'Ja, bra idé!'], ['29-da-sager-vi-hej-da', 1.11, 'Då säger vi hej då.'],
  ['30-hej-da-bron-boet', 2.16, 'Hej då, bron! Hej då, boet!'], ['31-hej-da-sma-dinosaurier', 1.70, 'Hej då, små dinosaurier!'], ['32-hej-da-lila-dinon', 2.51, 'Och hej då, lila dinon! Vi ses!'],
];
// --sprak i fframes/rader-v2.mjs lägger det språkets längder här innan filen läses; annars Malins
for (const r of ROST) r[1] = globalThis.SPRAKET?.langd[r[0]] ?? r[1];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// uppslaget: sjön från bakkanten och fram mitt på sidan, bron tvärs över den (z = BRO.z), lila dinon och ägget på vänstra stranden,
// boet på den högra. Läses av scen.js
export const LAGE = { BRO: { x: 0.3, z: 0.15, w: 0.7 }, BO: { x: 1.14, z: -0.06 }, DINO: { x: -0.42, z: 0.24 } };
const { BRO, BO, DINO } = LAGE;
const DACK = (752 - 337) / 751 * BRO.w * 751 / 1672;              // brons däck i mitten, mätt i 100
const D = n => [n, DINO.x, DINO.z], STRAND = n => [n, -0.14, DINO.z];   // lila dinon vid ägget / på stranden vid bron
const BOK = n => [n, BO.x, BO.z], SMA = n => [[n, BO.x + 0.02, BO.z + 0.26]], DV = n => [n, BO.x - 0.42, BO.z + 0.32];   // boet, de fem framför, lila dinon vid dem
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const KRITA = (i, t, l) => [FX('krita-ritar', i), t, 0.4, { langd: l, fade: 0.4 }];
export const KORTEN = ['agg-kontur', 'agg', 'd-hej', 'd-nosar', 'd-stoppar', 'd-haller', 'd-tan', 'd-glad', 'd-hurra', 'd-puttar',
  'bo', 'bo-4', 'bo-lagger', 'bo-5', 'bo-vick1', 'bo-knack', 'bo-klackt1', 'bo-klackt2', 'bo-vickalla', 'bo-alla',
  'd-glad0', 'd-tittar0', 'd-nick0', 'sma-gaspar', 'sma-rakna3', 'sma-rakna5', 'sma-rader', 'sma-tittar', 'bo-sover', 'bo-sover-vink', 'tag', 'd-hejda'];
export const RADER = [
  { id: '01', d: 4.6, plats: 'Himlen, kameran åker ner', ljud: [[FX('glimt'), 0.2, 0.4], [FX('pop'), 0.7, 0.3], [FX('pop', 2), 1.2, 0.3]], ljudtext: 'glimt, pop på bokstäverna, musik E',
    bild: 'Titeln *Dinon och ägget* kommer bokstav för bokstav i himlen, kameran åker ner i dinodalen. Ingen bok (Sanna 2026-12-17); *"En bok!"* utgår', s: { vy: 'himmel', titel: 1, k: [], bro: 0 } },
  { id: '02', d: 1.0 + L('02') + 1.6, plats: 'Dalen, helbild', malin: [M('02', 1.0)], ljudtext: 'skogen lågt, vattenfallet svagt',
    bild: 'Hela dinodalen: vulkanen i dis, långhalsen långt borta, vattenfallet, sjön, palmerna och boet', s: { vy: 'hel', titel: 0, k: [BOK('bo-4')] } },
  { id: '03', d: 0.8 + L('03') + GISS, plats: 'Gräset, halvbild', malin: [M('03', 0.8)], ljud: [KRITA(2, 0, 3.2), KRITA(3, 3.0, 2.5)], ljudtext: 'krita-ritar-2, krita-ritar-3',
    bild: 'Kritan kommer och ritar en stor rund form på gräset, sedan prickarna. **Gisspaus 3 s**', s: { vy: 'agg', k: [BOK('bo-4'), ['agg-kontur', DINO.x + 0.2, DINO.z]], kritan: 'agg' } },
  { id: '04', d: 0.4 + L('04') + GLES, plats: 'Ägget', malin: [M('04', 0.4)], ljud: [[FX('glitter'), 0.1, 0.45]], ljudtext: 'glitter-1',
    bild: 'Ägget fylls i och glimtar till', s: { k: [BOK('bo-4'), ['agg', DINO.x + 0.2, DINO.z]], kritan: null, glimt: ['agg'] } },
  { id: '05', d: 0.8 + L('05') + GLES, plats: 'Lila dinon och ägget, halvbild', malin: [M('05', 0.8)], ljud: [[FX('hopp-mjuk'), 0.1, 0.4], [FX('rar-hej'), 0.5, 0.55]], ljudtext: 'hopp-mjuk-1, rar-hej-1',
    bild: 'Lila dinon skuttar upp på sitt kort bredvid ägget och vinkar **först**', s: { vy: 'dino', k: [BOK('bo-4'), D('d-hej')], glimt: [] } },
  { id: '06', d: 1.0 + L('06') + 1.6, plats: 'Lila dinon och ägget', malin: [M('06', 1.0)], ljud: [[FX('rar-svar'), 1.0 + L('06') + 0.3, 0.55]], ljudtext: 'rar-svar-1 i pausen',
    bild: '✱ Lila dinon nosar på ägget **först** och tittar på oss. *Pausen:* nick och ett litet rar', s: { k: [BOK('bo-4'), D('d-nosar')] } },
  { id: '07', d: 0.9 + L('07') + GLES + 1.0, plats: 'Lila dinon och ägget', malin: [M('07', 0.9)], ljud: [[FX('rull'), 0.0, 0.45, { langd: 1.2, fade: 0.3 }], [FX('rar-oj'), 0.7, 0.55]], ljudtext: 'rull-1, rar-oj-1',
    bild: 'Ägget gungar två gånger, rullar mot sjön. Lila dinon kliver efter och stoppar det. Stora ögon, paus 1 s', s: { k: [BOK('bo-4'), D('d-stoppar')] } },
  { id: '08', d: 0.6 + L('08') + GISS, plats: 'Kameran glider ut så att boet syns', malin: [M('08', 0.6)], ljudtext: '–',
    bild: 'Lila dinon tittar sig omkring med ägget i tassarna. Kameran glider sakta ut så att boet syns. **Gisspaus 3 s**', s: { vy: 'glid', k: [BOK('bo-4'), D('d-haller')] } },
  { id: '09', d: 0.6 + L('09') + GLES, plats: 'Boet', malin: [M('09', 0.6)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt-1',
    bild: 'Boet glimtar till och kameran glider dit', s: { vy: 'bo', glimt: ['bo'] } },
  { id: '10', d: 1.0 + L('10') + GLES, plats: 'Sjökanten', malin: [M('10', 1.0)], ljud: [[FX('plask'), 0.2, 0.45], [FX('rar-undrar'), 0.6 + L('10') + 0.1, 0.55]], ljudtext: 'plask-1, rar-undrar-1',
    bild: 'Lila dinon doppar tån i vattnet **först**, drar tillbaka den, ringar på vattnet', s: { vy: 'vatten', k: [BOK('bo-4'), STRAND('d-tan')], ringar: 1, glimt: [] } },
  { id: '11', d: 0.8 + L('11') + GISS, plats: 'Sjön, bron ritas', malin: [M('11', 0.8)], ljud: [KRITA(2, 0, 3.2), KRITA(3, 3.0, 2.5)], ljudtext: 'krita-ritar-2, krita-ritar-3',
    bild: 'Kritan kommer och ritar en lång båge över sjön, sedan plankorna. **Gisspaus 3 s**', s: { vy: 'bron', k: [BOK('bo-4'), STRAND('d-tan')], ringar: 0, bro: 'kontur', kritan: 'bro' } },
  { id: '12', d: 0.4 + L('12') + GLES, plats: 'Bron', malin: [M('12', 0.4)], ljud: [[FX('glitter'), 0.1, 0.45]], ljudtext: 'glitter-1',
    bild: 'Bron fylls i och glimtar', s: { bro: 1, kritan: null, glimt: ['bro'], k: [BOK('bo-4'), STRAND('d-glad')] } },
  { id: '13', d: 0.3 + L('13') + GLES, plats: 'Lila dinon vid bron', malin: [M('13', 0.3)], ljud: [[FX('rar-glad'), 0.3 + L('13') + 0.1, 0.55]], ljudtext: 'rar-glad-1',
    bild: 'Lila dinon skuttar till av glädje', s: { glimt: [], k: [BOK('bo-4'), STRAND('d-hurra')] } },
  { id: '14', d: 0.6 + L('14') + GLES + 0.8, plats: 'Bron', malin: [M('14', 0.6)], ljud: [[FX('rull', 2), 0.2, 0.4, { langd: 2.6, fade: 0.5 }], [FX('tra-knarr'), 1.4, 0.35]], ljudtext: 'rull-2, tra-knarr-1',
    bild: 'Lila dinon puttar ägget framför sig ut på bron, små steg, bron gungar lite', s: { k: [BOK('bo-4'), ['d-puttar', BRO.x, BRO.z + 0.03, DACK - 0.032]] } },
  { id: '15', d: 1.0 + L('15') + GLES, plats: 'Boet', malin: [M('15', 1.0)], ljud: [[FX('duns'), 0.7, 0.35]], ljudtext: 'duns-1',
    bild: 'Hon kommer över, lyfter ägget och lägger det i boet', s: { vy: 'bo', k: [BOK('bo-lagger')] } },
  // ---- kläckningen ----
  { id: '16', d: 0.6 + L('16') + GLES, plats: 'Boet, nära', malin: [M('16', 0.6)], ljud: [[FX('glimt', 2), 0.1, 0.4]], ljudtext: 'glimt-2',
    bild: 'Kameran glider in över boet: fyra ägg till, i olika färger', s: { vy: 'bonara', k: [BOK('bo-5')] } },
  { id: '17', d: 1.0 + L('17') + GLES, plats: 'Boet, nära', malin: [M('17', 1.0)], ljudtext: '–',
    bild: 'Ägget vi bar dit vickar **först**, en paus, vickar igen', s: { k: [BOK('bo-vick1')] } },
  { id: '18', d: 1.0 + L('18') + GISS, plats: 'Boet, nära', malin: [M('18', 1.0)], ljud: [[FX('knack'), 0.2, 0.5]], ljudtext: 'knack-1',
    bild: 'Stilla. Ett knack inifrån **först**. Lila dinon lutar sig närmare. **Gisspaus 3 s**', s: { k: [BOK('bo-knack')] } },
  { id: '19', d: 1.2 + L('19') + GLES, plats: 'Boet, nära', malin: [M('19', 1.2)], ljud: [[FX('knack', 3), 0.0, 0.5], [FX('pop'), 0.6, 0.4], [FX('pip-dino'), 0.9, 0.5]], ljudtext: 'knack-3, pop-1, pip-dino-1',
    bild: 'Sprickan, skalet öppnas, en liten turkos dino sträcker på sig med skalet som hatt. Paus 0,8 s', s: { k: [BOK('bo-klackt1')] } },
  { id: '20', d: 0.8 + L('20') + GLES, plats: 'Boet, nära', malin: [M('20', 0.8)], ljud: [[FX('knack', 3), 0.0, 0.5], [FX('pop', 2), 0.4, 0.4], [FX('pip-dino', 2), 0.6, 0.5]], ljudtext: 'knack-3, pop-2, pip-dino-2',
    bild: 'Ett ägg till kläcks, en liten gul dino', s: { k: [BOK('bo-klackt2')] } },
  { id: '21', d: 0.6 + L('21') + GLES, plats: 'Boet', malin: [M('21', 0.6)], ljud: [[FX('knack'), 0.0, 0.45], [FX('knack', 2), 0.5, 0.45]], ljudtext: 'knack-1, knack-2',
    bild: 'Alla de andra äggen vickar samtidigt, kameran glider ut lite. Lila dinon tittar med stora ögon', s: { vy: 'bo', k: [BOK('bo-vickalla')] } },
  { id: '21b', d: 4.4, plats: 'Boet', ljud: [[FX('knack', 3), 0.0, 0.4], [FX('pip-dino'), 0.5, 0.45], [FX('pip-dino', 2), 0.9, 0.45], [FX('pip-dino', 3), 1.3, 0.45], [FX('pip-dino'), 1.7, 0.45], [FX('pip-dino', 3), 2.1, 0.45], [FX('rar-glad'), 3.15, 0.5]],
    ljudtext: 'knack-3, pip-dino-1–3', bild: '**Utan ord:** lila dinon hukar och väntar, äggen kläcks ett i taget i en våg, pip, pip, pip; hon studsar till vid varje och hoppar av glädje sist (Sanna 2026-12-17: *"more anticipation and reactions"*)', s: { k: [BOK('bo-alla')] } },
  { id: '22', d: 0.6 + L('22') + GLES, plats: 'De fem och lila dinon', malin: [M('22', 0.6)], ljud: [[FX('rar-glad', 2), 0.1, 0.5]], ljudtext: 'rar-glad-2',
    bild: 'Alla fem skuttar ur boet och tittar upp på lila dinon, som tittar tillbaka. *"Dinosaurieungar"* (Sanna 2026-12-17)', s: { k: [BOK('bo'), ...SMA('sma-tittar'), DV('d-glad0')] } },
  // ---- räkningen ----
  { id: '23', d: 0.5 + L('23') + GLES, plats: 'De fem i en rad', malin: [M('23', 0.5)], ljudtext: '–',
    bild: 'Kameran glider till de små i en rad', s: { vy: 'rader', k: [BOK('bo'), ...SMA('sma-rader'), DV('d-tittar0')] } },
  { id: '24a', d: 0.4 + 3.1, plats: 'De fem, en i taget', malin: [M('24', 0.4)], ljud: [0.06, 0.57, 1.17, 1.88, 2.54].map(t => 0.4 + t).map((t, i) => [FX('pop', 1 + i % 4), t, 0.35]), ljudtext: 'pop per tal',
    bild: 'De små skuttar fram en i taget på sitt tal, en siffra poppar upp ovanför varje: ett till fem', s: { k: [BOK('bo'), ...SMA('sma-rakna3'), DV('d-tittar0')] } },
  { id: '24b', d: 1.9 + GLES + 0.4, plats: 'De fem', ljud: [[FX('jippi', 4), 1.6, 0.45]], ljudtext: 'jippi-4',
    bild: 'Alla fem med sina siffror: *"Fem små dinosaurier!"*', s: { k: [BOK('bo'), ...SMA('sma-rakna5'), DV('d-glad0')] } },
  { id: '25', d: 0.6 + L('25') + GLES, plats: 'Längs sjön', malin: [M('25', 0.6)], ljud: [[FX('hopp-mjuk'), 1.6, 0.4], [FX('hopp-mjuk', 2), 2.1, 0.4], [FX('hopp-mjuk', 3), 2.6, 0.4]], ljudtext: 'hopp-mjuk-1–3',
    bild: 'Lila dinon går längs sjön, de små skuttar efter i en rad', s: { vy: 'tag', k: [BOK('bo'), ['tag', 1.42, 0.62]] } },
  { id: '26', d: 0.6 + L('26') + GLES, plats: 'Helbild', malin: [M('26', 0.6)], ljudtext: '–', bild: 'Hela dalen i solen, alla är tillbaka vid boet', s: { vy: 'hel', k: [BOK('bo'), ...SMA('sma-rader'), DV('d-glad0')] } },
  // ---- matscenen (Sanna 2026-12-17: "lets add a scene where lila dino feed them to make this a bit longer"): lila dinon plockar ett stort
  // palmblad (palmblad-abc) vid boets ormbunke och lägger det framför de små, som äter. Före sovandet: leka, äta, sova ----
  { id: '26a', d: 1.0 + L('26a') + 1.6, plats: 'De fem i en rad', malin: [M('26a', 1.0)], ljud: [[FX('pip-dino'), 0.15, 0.45], [FX('pip-dino', 2), 0.4, 0.45], [FX('pip-dino', 3), 0.65, 0.45], [FX('rar-svar'), 1.0 + L('26a') + 0.3, 0.55]],
    ljudtext: 'pip-dino-1–3, rar-svar-1 i pausen', bild: '✱ De små piper och gapar **först** och tittar på lila dinon. *Pausen:* lila dinon nickar och säger ett litet rar', s: { vy: 'rader', k: [BOK('bo'), ...SMA('sma-rader'), DV('d-nick0')] } },
  { id: '26b', d: 3.0 + L('26b') + 0.8, plats: 'Boets ormbunke', malin: [M('26b', 3.0)], ljud: [[FX('prassel-buske'), 1.25, 0.35]], ljudtext: 'prassel-buske-1',
    bild: 'Lila dinon går till ormbunken vid boet, sträcker sig och plockar ett stort grönt blad, kommer tillbaka och visar det', s: { k: [BOK('bo'), ...SMA('sma-rader'), DV('d-glad0')] } },
  { id: '26c', d: 2.3 + L('26c') + 1.4, plats: 'Bladet framför de små', malin: [M('26c', 2.3)], ljud: [2.0, 2.8, 3.6, 4.4].map((t, i) => [FX('mums', 5 + i), t, 0.35]), ljudtext: 'mums-5–8',
    bild: 'Hon lägger bladet på marken framför de små och kliver undan. De små böjer sig ner och äter, bladet blir mindre tugga för tugga', s: { k: [BOK('bo'), ...SMA('sma-rader'), DV('d-glad0')] } },
  { id: '26d', d: 0.6 + L('26d') + GLES, plats: 'De fem och lila dinon', malin: [M('26d', 0.6)], ljud: [[FX('pip-dino'), 0.15, 0.4], [FX('pip-dino', 2), 0.35, 0.4], [FX('rar-glad', 2), 0.6 + L('26d') + 0.1, 0.5]], ljudtext: 'pip-dino-1–2, rar-glad-2',
    bild: 'Bladet är borta. De små skuttar till och piper, lila dinon klappar sig på magen', s: { k: [BOK('bo'), ...SMA('sma-rader'), DV('d-glad0')] } },
  // ---- hej då ----
  { id: '27', d: 1.4 + L('27') + 1.6, plats: 'Boet, de små gäspar', malin: [M('27', 1.4)], ljud: [[FX('gaspning'), 0.1, 0.4], [FX('pip-dino-trott'), 0.8, 0.45], [FX('rar-svar', 2), 1.4 + L('27') + 0.3, 0.55]], ljudtext: 'gaspning-1, pip-dino-trott-1, rar-svar-2 i pausen',
    bild: '✱ De små gäspar **först**. *Pausen:* lila dinon nickar och säger ett litet rar', s: { vy: 'bo', k: [BOK('bo'), ...SMA('sma-gaspar'), DV('d-nick0')] } },
  { id: '28', d: 0.6 + L('28') + GLES, plats: 'Boet', malin: [M('28', 0.6)], ljud: [[FX('pip-dino-trott', 2), 0.1, 0.4]], ljudtext: 'pip-dino-trott-2',
    bild: 'De små kryper ner i boet, blundar och lägger sig på sidan', s: { k: [BOK('bo-sover')] } },
  { id: '29', d: 0.5 + L('29') + 0.8, plats: 'Kameran glider ut', malin: [M('29', 0.5)], ljudtext: '–', bild: 'Hela dalen, kameran glider ut', s: { vy: 'ut' } },
  { id: '30', d: 0.3 + L('30') + 1.2, plats: 'Bron och boet', malin: [M('30', 0.3)], ljud: [[FX('tra-knarr', 2), 0.3, 0.3], [FX('glimt'), 1.3, 0.4]], ljudtext: 'tra-knarr-2, glimt-1',
    bild: 'Bron gungar lite, boet glimtar', s: { vy: 'saker', glimt: ['bro', 'bo'] } },
  { id: '31', d: 0.3 + L('31') + GLES, plats: 'Boet, nära', malin: [M('31', 0.3)], ljudtext: '–', bild: 'De små sover hoprullade i boet', s: { vy: 'bonara', glimt: [], k: [BOK('bo-sover-vink')] } },
  { id: '32', d: 0.6 + L('32') + 2.4, plats: 'Lila dinon', malin: [M('32', 0.6)], ljud: [[FX('rar-glad'), 0.6 + L('32') + 0.2, 0.55]], ljudtext: 'rar-glad-1',
    bild: 'Lila dinon vinkar (armen bakom kroppen men högt)', s: { vy: 'bo', k: [BOK('bo-sover-vink'), DV('d-hejda')] } },
  { id: '33', d: 4.5, plats: 'Lila dinon, halvbild', ljud: [[FX('hopp-mjuk'), 0.5, 0.35], [FX('rar-glad', 2), 1.2, 0.5]],
    ljudtext: 'hopp-mjuk-1, rar-glad-2, musik E', bild: 'Lila dinon vinkar, kritringen sluter sig runt henne (som 100 och Kritans musik, i stället för boken som stängs)', s: { vy: 'slut', ring: 1 } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
