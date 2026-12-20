// 101 Var är mamma? MANUS 3 (manus-3.md, 20/12): kopia av rader-2.mjs. Öppningen (01–09) är omgjord men tar exakt lika lång tid (69,31 s) som manus 2:s, så att allt från rad 10 behåller sina tider i Rust.
// Radernas id är manus 2:s (Rust läser dem); manus 3:s nummer står i kommentaren. Rösterna: mapp/fil under assets/ljud/roster/.
// Förr: 101 Var är mamma? manus 2 (manus-2.md, 19/12): kopia av rader.mjs med manus 2:s röst och rader 03b, 06b, 06c. rader.mjs (manus 1) är orörd.
// Förr: storyboardens rader, en stillbild per rad i manus.md (01–41 och 13b, 42 = kritringen). Byggd ur 099:s rader.mjs.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = läget (scen.js), ärvs från raden före. s.k = [[kort, x, z, { y, sank, spegel, vrid }]]: dinon, mamma, syskon, tri, liten, stor, troll, kontur-liten, kontur-stor.
export const TITEL = 'Var är mamma?';
export const ROSTMAPP = '';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-1-sus.m4a', 0.12];
export const KORTEN = [];
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, manus 2 i en tagning 2026-12-19, godkänd: "Rösten OK")
export const ROST = [
  ['var-ar-mamma-2/02-hogt-gront-gras', 2.86, 'Titta! Högt, grönt gräs.'], ['var-ar-mamma-2/03-dar-ar-mamma', 2.43, 'Där är mamma. Och de små syskonen.'], ['var-ar-mamma-2/03b-lang-hals', 3.88, 'Mamma har en lång, lång hals. Och en lång svans!'],
  ['var-ar-mamma-2/04-hej-dinon', 2.14, 'Och där är dinon! Hej, dinon!'], ['var-ar-mamma-2/05-dinon-ropar', 2.83, 'Dinon ropar på mamma. Och mamma svarar!'], ['var-ar-mamma-2/06-brontosaurus', 1.97, 'Dinon är en brontosaurus!'],
  ['var-ar-mamma-2/06b-askodla', 4.99, 'Brontosaurus betyder åsködla. Mammas steg mullrar som åska!'], ['var-ar-mamma-2/06c-nar-hogt', 2.74, 'Med den långa halsen når mamma högt upp.'], ['var-ar-mamma-2/07-ser-du-trollslandan', 1.34, 'Ser du trollsländan?'],
  ['var-ar-mamma-2/08-vill-leka', 2.09, 'Dinon vill leka med trollsländan.'], ['var-ar-mamma-2/09-hej-da-trollslandan', 1.44, 'Hej då, trollsländan!'], ['var-ar-mamma-2/11-mamma-svarar', 1.81, 'Hör du? Mamma svarar!'],
  ['var-ar-mamma-2/12-vid-vattenfallet', 2.50, 'Mamma är där borta. Vid vattenfallet.'], ['var-ar-mamma-2/13-ska-du-ga-till-mamma', 1.57, 'Ska du gå till mamma, dinon?'], ['var-ar-mamma-2/13b-kritan-visar-vagen', 2.04, 'Ja! Kritan visar vägen.'],
  ['var-ar-mamma-2/14-har-ar-dinon', 2.14, 'Här är dinon. Och där är mamma!'], ['var-ar-mamma-2/15-kan-du-se-vattenfallet', 1.84, 'Kan du se vattenfallet, dinon?'], ['var-ar-mamma-2/16-hals-kort', 3.82, 'Nej. Gräset är för högt. Dinons hals är kort än.'],
  ['var-ar-mamma-2/17-hor-du', 0.65, 'Hör du?'], ['var-ar-mamma-2/18-vem-kommer-dar', 1.72, 'Titta! Vem kommer där?'], ['var-ar-mamma-2/19-en-triceratops', 2.84, 'En triceratops! Hej, triceratopsen!'],
  ['var-ar-mamma-2/20-hur-manga-horn', 1.98, 'Hur många horn har triceratopsen?'], ['var-ar-mamma-2/21-tre-horn', 3.29, 'Ett. Två. Tre. Tre horn!'], ['var-ar-mamma-2/22-ater-vaxter', 3.11, 'Triceratopsen äter växter. Precis som dinon.'],
  ['var-ar-mamma-2/23-kan-triceratopsen-se', 2.27, 'Kan du se vattenfallet, triceratopsen?'], ['var-ar-mamma-2/24-inte-heller', 2.61, 'Nej. Inte triceratopsen heller.'], ['var-ar-mamma-2/25-lite-ledsen', 2.53, 'Åh. Dinon blir lite ledsen.'],
  ['var-ar-mamma-2/26-trostar', 1.94, 'Triceratopsen tröstar dinon.'], ['var-ar-mamma-2/27-ritar-nagot-runt', 2.63, 'Kritan ritar något runt. Vad blir det?'], ['var-ar-mamma-2/28-en-sten', 0.90, 'En sten!'],
  ['var-ar-mamma-2/29-for-liten', 1.63, 'Oj! För liten!'], ['var-ar-mamma-2/30-en-stor-sten', 2.42, 'En stor sten! Varsågod, dinon.'], ['var-ar-mamma-2/31-tack-kritan', 1.01, 'Tack, kritan!'],
  ['var-ar-mamma-2/32-lagom-gras', 2.75, 'Lagom! Nu ser dinon över gräset.'], ['var-ar-mamma-2/33-ser-du-fotspar', 1.59, 'Ser du mammas fotspår?'], ['var-ar-mamma-2/34-mammas-fotspar', 1.90, 'Där! Mammas fotspår!'],
  ['var-ar-mamma-2/35-hela-vagen', 2.36, 'De går hela vägen till vattenfallet.'], ['var-ar-mamma-2/36-stort-och-runt', 3.88, 'Brontosaurusens fotspår är stort och runt. På kartan!'], ['var-ar-mamma-2/37-foljer-med', 2.00, 'Triceratopsen följer med en bit.'],
  ['var-ar-mamma-2/38-ska-du-stanna', 1.98, 'Ska du stanna här, triceratopsen?'], ['var-ar-mamma-2/39-gott-att-ata', 2.50, 'Ja, här finns mycket gott att äta!'], ['var-ar-mamma-2/40-hej-da-triceratopsen', 2.50, 'Hej då, triceratopsen! Tack för hjälpen!'],
  ['var-ar-mamma-2/41-lite-narmare', 2.56, 'Lite närmare mamma. Vi ses, dinon!'],
  // manus 3 (v4, en tagning 2026-12-20, Sanna: "Voices OK")
  ['var-ar-mamma-3/01-for-lange-sedan', 3.63, 'För länge, länge sedan levde dinosaurier här.'],
  ['var-ar-mamma-3/03-en-familj', 2.88, 'Titta! En familj med brontosaurusar.'],
  ['var-ar-mamma-3/04-mamma-och-tre-barn', 1.93, 'En mamma och tre barn.'],
  ['var-ar-mamma-3/05-den-minsta', 2.90, 'Och den minsta, det är dinon. Hej, dinon!'],
  ['var-ar-mamma-3/06-ater-vaxter', 2.36, 'De äter växter. Mums!'],
  ['var-ar-mamma-3/08-mamma-ropar', 2.70, 'Mamma ropar. Och alla barnen kommer!'],
  ['var-ar-mamma-3/09-en-trollslanda', 2.10, 'Titta! En trollslända.'],
  ['var-ar-mamma-3/10-leker', 2.01, 'Dinon leker med trollsländan.'],
  ['var-ar-mamma-3/12-var-tog-mamma-vagen', 1.94, 'Oj! Var tog mamma vägen?'],
  ['var-ar-mamma-3/20-ormbunkarna-for-hoga', 4.10, 'Nej. Ormbunkarna är för höga. Dinons hals är kort än.'],
  ['var-ar-mamma-3/36-over-ormbunkarna', 2.94, 'Lagom! Nu ser dinon över ormbunkarna.'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith('var-ar-mamma-2/' + nr + '-')) + 1;
const N3 = nr => ROST.findIndex(r => r[0] === 'var-ar-mamma-3/' + ROST.find(x => x[0].startsWith('var-ar-mamma-3/' + nr + '-'))?.[0].split('/')[1]) + 1;
const M3 = (nr, s) => [N3(nr), s], L3 = nr => ROST[N3(nr) - 1][1];
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
// var de står: dinon (D), triceratopsen (T) och stenen (S). angen.js håller ormbunkarna borta därifrån
export const LAGE = { D: { x: 0.12, z: 0.32 }, T: { x: 0.48, z: 0.3 }, S: { x: -0.3, z: 0.34 } };
const { D, T, S } = LAGE;
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const KRITA = (i, t, l) => [FX('krita-ritar', i), t, 0.4, { langd: l, fade: 0.4 }];
const dino = (o = {}, x = D.x, z = D.z) => ['dinon', x, z, o], tri = (o = {}, x = T.x, z = T.z) => ['tri', x, z, o];
const FAMILJ = [['mamma', -0.6, 0.52, { spegel: 1 }], ['syskon', -0.24, 0.56, { spegel: 1 }], ['syskon', -0.02, 0.58, { spegel: 1 }], ['syskon', 0.2, 0.56, { spegel: 1 }]];
// Ropen (manus 2: inget tut): dinon-rop och mamma-svar, ElevenLabs 2026-12-19 (Sanna: "Yes, make calls"). Långt borta och närmare ur samma tagning, lägre i mixen
const ROP = (t, v = 0.55, i = 1) => [FX('dinon-rop', i), t, v];
const SVAR = 'mamma-svar', SVAR_LANGT = 'mamma-svar-langt', SVAR_NARMARE = 'mamma-svar-narmare';
export const RADER = [
  // ---- manus 3: öppningen, 0–69,31 s (samma längd som manus 2:s 01–09) ----
  { id: '01', d: 10.0, plats: 'Introt: zoom ut (m3 01)', malin: [M3('01', 5.8)], ljud: [[FX('glimt'), 0.4, 0.35], [FX('prassel-buske'), 3.0, 0.2]], ljudtext: 'introts musik, glimt',
    bild: 'Närbild på vattenfallet som glittrar. Kameran drar ut och upp tills hela dalen syns. Rörelsen stannar före repliken', s: { vy: 'hel', titel: 0, k: [] } },
  { id: '02', d: 4.5, plats: 'Titeln (m3 02)', ljud: [[FX('pop'), 0.4, 0.3], [FX('pop', 2), 1.4, 0.3], [FX('glitter'), 2.6, 0.35]], ljudtext: 'pop på titeln',
    bild: 'Titeln *Var är mamma?* landar bokstav för bokstav i himlen', s: { titel: 1 } },
  { id: '03', d: 1.8 + L3('03') + 1.1 + 0.12, plats: 'Kranen ner till familjen (m3 03)', malin: [M3('03', 1.8)], ljud: [[FX('steg-stor'), 0.6, 0.35], [FX('prassel-buske'), 1.2, 0.25]], ljudtext: 'steg, prassel',
    bild: 'Kameran sänks ner till familjen. Mamma går först, tre små efter', s: { titel: 0 } },
  { id: '03b', d: 4.6, plats: 'På rad (m3 04)', malin: [M3('04', 1.6)], ljud: [[FX('dinon-glad'), 0.5, 0.3]], ljudtext: 'små läten',
    bild: 'De stannar. De tre små på rad, störst till minst', s: {} },
  { id: '04', d: 4.9, plats: 'Dinons höjd, dinon vinkar (m3 05)', malin: [M3('05', 0.8)], ljud: [[FX('dinon-hej'), 0.1, 0.55]], ljudtext: 'dinon *hej*',
    bild: 'Den minsta, rosa, tittar fram och vinkar till oss först', s: {} },
  { id: '05', d: 4.9, plats: 'Låg vinkel, alla äter (m3 06)', malin: [M3('06', 1.2)], ljud: [[FX('triceratops-tugg'), 0.5, 0.35], [FX('mums', 5), 2.8, 0.3]], ljudtext: 'tugg, mums',
    bild: 'Alla äter. De små nappar blad nere vid marken', s: {} },
  { id: '06', d: 5.84, plats: 'Kranen upp längs halsen (m3 07)', malin: [M('06c', 2.0)], ljud: [[FX('steg-stor'), 0.3, 0.35], [FX('prassel-buske'), 2.4, 0.35], [FX('triceratops-tugg'), 3.2, 0.35]], ljudtext: 'steg, prassel, tugg',
    bild: 'Mamma går till trädet och sträcker halsen upp till bladen högst upp', s: {} },
  { id: '06b', d: 7.3, plats: 'Mamma ropar, barnen kommer (m3 08)', malin: [M3('08', 3.4)], ljud: [[FX('mamma-svar'), 0.3, 0.45], [FX('hopp-mjuk'), 1.0, 0.3], [FX('hopp-mjuk', 2), 1.5, 0.3], [FX('dinon-fniss'), 2.2, 0.35]], ljudtext: 'mammas rop, små hopp',
    bild: 'Mamma lyfter nosen och ropar mjukt. Syskonen skuttar till henne, dinon kommer sist', s: {} },
  { id: '06c', d: 2.0, plats: 'Alla hos mamma', ljud: [], ljudtext: '–', bild: 'Syskonen hos mamma. Dinon på väg, sist', s: {} },
  { id: '07', d: 5.4, plats: 'Trollsländan (m3 09)', malin: [M3('09', 1.2)], ljud: [[FX('trollslanda-surr'), 0.0, 0.4, { langd: 3.0, fade: 0.6 }]], ljudtext: 'surr',
    bild: 'En blå trollslända stannar framför dinons nos', s: {} },
  { id: '08', d: 8.6, plats: 'Leken, familjen går (m3 10)', malin: [M3('10', 5.0)], ljud: [[FX('hopp-mjuk'), 0.8, 0.4], [FX('hopp-mjuk', 2), 1.6, 0.4], [FX('trollslanda-surr', 2), 0.3, 0.35, { langd: 4.0, fade: 0.8 }], [FX('dinon-fniss'), 3.2, 0.5]],
    ljudtext: 'hopp, surr, fniss', bild: 'Dinon skuttar efter trollsländan. Bakom går mamma och syskonen iväg. Inget sägs om det', s: {} },
  { id: '09', d: 5.37, plats: 'Hej då, trollsländan (m3 11)', malin: [M('09', 1.0)], ljud: [[FX('trollslanda-surr'), 0.0, 0.3, { langd: 2.0, fade: 1.2 }]], ljudtext: 'surr tonas bort',
    bild: 'Trollsländan flyger upp mot himlen. Dinon vinkar', s: {} },
  { id: '10', d: 3.0, plats: 'Dra ut och visa (m3 12)', malin: [M3('12', 0.6)], ljud: [[FX('prassel-buske'), 0.6, 0.2]], ljudtext: 'vind',
    bild: 'Dinon vänder sig om. Bara höga ormbunkar. Kameran glider in. Dinon lutar huvudet. Inga ord', s: { vy: 'runt', k: [dino({ vrid: 6 })] } },
  { id: '11', d: 4.6 + L('11') + GLES, plats: 'Dinon, halvnära', malin: [M('05', 4.6)], ljud: [ROP(0.3), [FX(SVAR_LANGT), 2.0, 0.4], [FX('hopp-mjuk', 3), 4.2, 0.35]], ljudtext: 'dinon *rop*, mamma *svar* (långt borta, eko)',
    bild: 'Dinon lyfter nosen och ropar. Tyst 1,2 s, dinon lyssnar. Långt borta: mammas låga svar. Dinon lyfter huvudet, ett glatt litet skutt. Sedan repliken', s: { vy: 'dino', k: [dino({ y: 0.02 })] } },
  { id: '12', d: 1.0 + L('12') + GLES, plats: 'Utsikten mot berget', malin: [M('12', 1.0)], ljud: [[FX('glimt'), 0.6, 0.4]], ljudtext: '`glimt-1`',
    bild: '**Utsikten:** kameran glider över ormbunkstopparna till Vattenfallsberget, vattenfallet glimtar', s: { vy: 'utsikt', k: [dino()], glimt: ['berg'] } },
  { id: '13', d: 0.5 + L('13') + 2.4, plats: 'Dinon', malin: [M('13', 0.5)], ljud: [ROP(0.5 + L('13') + 0.8, 0.4, 2)], ljudtext: 'dinon *rop* (litet) i pausen',
    bild: '✱ Dinon tittar mot berget. *Pausen:* dinon nickar och ropar ett litet läte', s: { vy: 'dino', glimt: [] } },
  { id: '13b', d: 0.6 + L('13b') + 0.6, plats: 'Dinon, kritan kommer', malin: [M('13b', 0.6)], ljud: [[FX('glimt', 2), 0.4, 0.35]], ljudtext: 'kritan kommer',
    bild: 'Dinon nickar igen. Kritan kommer in uppe till höger och svajar på sin väntplats', s: { kritan: 'vanta' } },
  { id: '14', d: 13.7, plats: '**Kartan**', malin: [M('14', 8.4)], ljud: [KRITA(2, 0.8, 4.0), [FX('glimt'), 8.6, 0.4], KRITA(3, 9.6, 1.6)], ljudtext: '`krita-ritar-2`, `krita-ritar-3`, `glimt-1`',
    bild: 'Kameran lyfter rakt upp och ängen blir kritans karta. Kritan ritar en prickig väg från ängen över kullarna till vattenfallet. På *"dinon"* glimtar dinons gula märke, på *"mamma"* ritar kritan en liten lila långhals vid vattenfallet. Kameran sänker sig ner i ängen igen',
    s: { karta: { vag: 1, mamma: 1 }, kritan: 'karta' } },
  { id: '15', d: 9.4, plats: 'Följet, sedan ormbunkar runt om', malin: [M('15', 3.2)], ljud: [[FX('hopp-mjuk'), 6.0, 0.4], [FX('hopp-mjuk', 3), 6.8, 0.4], [FX('prassel-buske'), 7.2, 0.3], [FX('dinon-undrar'), 8.2, 0.5]], ljudtext: '`hopp-mjuk-1`, `hopp-mjuk-3`, prassel, dinon *undrar*',
    bild: '✱ Dinon går några steg och stannar: ormbunkar åt alla håll. Frågan när dinon står still. *Pausen:* dinon ställer sig på tå, ser bara bladtoppar. Två små hopp, ett blad i ansiktet. Skakar på huvudet', s: { karta: null, kritan: null, vy: 'runt', k: [dino({ y: 0.025 })] } },
  { id: '16', d: 0.4 + L('16') + GLES, plats: 'Dinon tittar upp', malin: [M3('20', 0.4)], ljudtext: '–', bild: 'Dinon tittar upp på de höga bladen, sträcker halsen en gång till. Den räcker inte', s: { vy: 'dino', k: [dino()] } },
  { id: '17', d: 5.6, plats: 'Ljudet till höger', malin: [M('17', 1.8)], ljud: [[FX('triceratops-steg'), 0.1, 0.5], [FX('prassel-buske'), 0.6, 0.35], [FX('triceratops-tugg'), 1.1, 0.4], [FX('triceratops-steg', 2), 3.4, 0.5], [FX('triceratops-tugg', 2), 4.2, 0.4]],
    ljudtext: '`triceratops-steg`, prassel, tugg', bild: 'Ljudet **först**: tunga, lugna steg, prassel och tugg till höger. Dinon lyfter huvudet och tittar dit, ormbunkarna där gungar', s: { vy: 'ljud', k: [dino({ spegel: 1 })] } },
  { id: '18', d: 1.3 + L('18') + 3.5 + 0.5, plats: 'Hornen över ormbunkarna', malin: [M('18', 1.3)], ljud: [[FX('prassel-buske'), 0.2, 0.3]], ljudtext: 'prassel',
    bild: 'De två pannhornen sticker upp över ormbunkstopparna och vickar. **Gisspaus 3,5 s**', s: { k: [dino({ spegel: 1 }), tri({ y: 0.13, vrid: 4 }, 0.66, -0.02)] } },
  { id: '19', d: 2.2 + L('19') + 2.1, plats: 'Triceratopsen kliver ut', malin: [M('19', 2.2)], ljud: [[FX('triceratops-steg'), 0.3, 0.5], [FX('triceratops-hej'), 2.2 + L('19') + 0.3, 0.55]], ljudtext: '`triceratops-steg`, triceratopsen *hej*',
    bild: 'Ormbunkarna viker undan och triceratopsen kliver ut: stor krage, glatt ansikte. Står still 0,5 s **före** namnet. Dinon tittar upp med stora ögon. Efter repliken: *mmh*', s: { vy: 'tri', k: [dino({ spegel: 1 }), tri()] } },
  { id: '20', d: 0.5 + L('20') + GISS + 0.4, plats: 'Triceratopsens huvud, närbild', malin: [M('20', 0.5)], ljudtext: '–',
    bild: 'Klipp till närbild på triceratopsens huvud. Frågan **efter** klippet. **Gisspaus 3 s**', s: { vy: 'trinara' } },
  { id: '21', d: 0.2 + L('21') + 2.0, plats: 'Tre horn', malin: [M('21', 0.2)], ljud: [[FX('pop'), 0.3, 0.35], [FX('pop', 2), 1.2, 0.35], [FX('pop', 3), 2.0, 0.35], [FX('glitter'), 2.8, 0.4]], ljudtext: '`pop-1` per tal, `glitter-1`',
    bild: 'Ett ord i sekunden. Varje horn studsar och glimtar på sitt ord. Räknaren uppe till vänster visar 1, 2, 3', s: { raknare: 3, glimt: ['horn'] } },
  { id: '22', d: 1.4 + L('22') + GLES, plats: 'Båda tuggar', malin: [M('22', 1.4)], ljud: [[FX('triceratops-tugg'), 0.2, 0.45], [FX('mums', 5), 1.2, 0.35]], ljudtext: 'tugg, `mums-5`',
    bild: 'Triceratopsen biter av ett ormbunksblad och tuggar. Dinon gör likadant. Repliken när båda tuggar', s: { vy: 'tri', raknare: null, glimt: [] } },
  { id: '23', d: 0.6 + L('23') + 2.6, plats: 'Triceratopsen sträcker sig', malin: [M('23', 0.6)], ljud: [[FX('triceratops-hm'), 0.6 + L('23') + 1.6, 0.5]], ljudtext: 'triceratopsen *hm* i pausen',
    bild: '✱ Dinon tittar mot berget. *Pausen:* triceratopsen lyfter huvudet så högt det går men når inte över topparna. Skakar på huvudet', s: { k: [dino({ spegel: 1 }), tri({ vrid: -7 })] } },
  { id: '24', d: 0.2 + L('24') + 0.6, plats: 'Triceratopsen sänker huvudet', malin: [M('24', 0.2)], ljudtext: '–', bild: 'Triceratopsen sänker huvudet', s: { k: [dino({ spegel: 1 }), tri()] } },
  { id: '25', d: 3.0 + L('25') + 1.4, plats: 'Trycket in på dinon', malin: [M('25', 3.0)], ljud: [[FX('dinon-ledsen'), 2.2, 0.45]], ljudtext: 'dinon *ledsen* (litet)',
    bild: 'Dinons huvud hänger, munnen och blicken går ner. Dinon sätter sig bland ormbunkarna. Trycket in till närbild, står still. 1 s till **innan** repliken', s: { vy: 'nara', k: [dino({ pose: 'sitta', vrid: 3 }), tri()] } },
  { id: '26', d: 0.8 + L('26') + 2.0, plats: 'Triceratopsen tröstar', malin: [M('26', 0.8)], ljud: [[FX('triceratops-puff'), 0.3, 0.5]], ljudtext: 'puff',
    bild: 'Triceratopsen kommer nära och puffar mjukt på dinon med nosen. Dinon tittar upp, huvudet lyfts lite', s: { vy: 'tri', k: [dino({ pose: 'sitta' }), tri({}, T.x - 0.12, T.z)] } },
  { id: '27', d: 1.4 + L('27') + GISS + 2.0, plats: 'Kritan ritar en liten sten', malin: [M('27', 1.4)], ljud: [KRITA(2, 0.2, 3.2), [FX('glitter'), 1.4 + L('27') + GISS + 0.6, 0.4]], ljudtext: '`krita-ritar-2`, `glitter-1`',
    bild: 'Kritan ritar en liten rund form på marken bredvid dinon. Frågan medan konturen ritas. **Gisspaus 3 s.** Formen fylls i inifrån: en grå sten', s: { vy: 'sten', k: [dino(), tri(), ['kontur-liten', S.x, S.z]], kritan: 'sten' } },
  { id: '28', d: 0.3 + L('28') + 3.6, plats: 'Dinon på den lilla stenen', malin: [M('28', 0.3)], ljud: [[FX('glimt'), 0.0, 0.4], [FX('hopp-mjuk'), 1.8, 0.35], [FX('dinon-oj'), 2.7, 0.5]], ljudtext: '`glimt-1`, dinon *oj*',
    bild: 'Stenen glimtar. Dinon kliver upp: stenen är pytteliten, dinon kommer bara lite högre och vinglar, bladtopparna är kvar. Stora ögon, paus 1 s', s: { kritan: null, k: [tri(), ['liten', S.x, S.z], dino({ y: 0.04, vrid: -8 }, S.x, S.z - 0.005)], glimt: ['sten'] } },
  { id: '29', d: 0.3 + L('29') + 0.7, plats: 'Dinon kliver ner', malin: [M('29', 0.3)], ljud: [[FX('triceratops-fniss'), 0.3 + L('29') + 0.1, 0.5]], ljudtext: 'triceratopsen fniss',
    bild: 'Dinon kliver ner. Triceratopsen fnissar', s: { glimt: [], k: [tri(), ['liten', S.x, S.z], dino()] } },
  { id: '30', d: 3.0 + L('30') + 1.3, plats: 'Kritan ritar en stor sten', malin: [M('30', 3.0)], ljud: [KRITA(3, 0.1, 2.4), [FX('glitter', 2), 2.6, 0.4]], ljudtext: '`krita-ritar-3`, `glitter-1`',
    bild: 'Kritan ritar en mycket större rund form bredvid den lilla. Den fylls i: en stor, rund sten. Repliken när den glimtat', s: { k: [tri(), ['liten', S.x + 0.17, S.z + 0.04], ['stor', S.x, S.z], dino()], glimt: ['sten'] } },
  { id: '31', d: 0.2 + L('31') + 1.0, plats: 'Dinon skuttar', malin: [M('31', 0.2)], ljud: [[FX('dinon-glad'), 0.2 + L('31') + 0.1, 0.55]], ljudtext: 'dinon *glad*',
    bild: 'Dinon skuttar till av glädje', s: { glimt: [], k: [tri(), ['liten', S.x + 0.17, S.z + 0.04], ['stor', S.x, S.z], dino({ y: 0.03 })] } },
  { id: '32', d: 3.6 + L('32') + 0.8, plats: 'Dinon på den stora stenen', malin: [M3('36', 3.6)], ljud: [[FX('hopp-mjuk'), 1.8, 0.4], [FX('landa-mjuk'), 2.4, 0.4]], ljudtext: '`hopp-mjuk-1`, `landa-mjuk-1`',
    bild: 'Dinon gungar i knäna och hoppar upp. Landar och sträcker på halsen: huvudet är över ormbunkstopparna. Repliken när den står stadigt', s: { vy: 'stenupp', k: [tri(), ['liten', S.x + 0.17, S.z + 0.04], ['stor', S.x, S.z], dino({ y: 0.1 }, S.x, S.z - 0.01)] } },
  { id: '33', d: 0.6 + L('33') + 4.5 + 0.4, plats: '**Utsikten** över stigen', malin: [M('33', 0.6)], ljudtext: '–',
    bild: 'Kameran går en lugn båge bakom dinon och visar ängen uppifrån: en trampad stig med stora och små fotspår som går mot vattenfallet. Spåren står stilla. Frågan först. **Paus 4,5 s**', s: { vy: 'stig' } },
  { id: '34', d: 0.4 + L('34') + 1.8, plats: 'Spåren glimtar', malin: [M('34', 0.4)], ljud: [0, 0.3, 0.6, 0.9].map((t, i) => [FX('glimt', 1 + i % 2), t, 0.3]), ljudtext: '`glimt-1` i en rad',
    bild: 'Fotspåren glimtar ett i taget längs stigen mot vattenfallet. Dinon pekar och skuttar till på stenen', s: { glimt: ['spar'] } },
  { id: '35', d: 0.6 + L('35') + 1.5, plats: 'Längs stigen till vattenfallet', malin: [M('35', 0.6)], ljudtext: '–',
    bild: 'Kameran följer glimtarna längs stigen fram till vattenfallet', s: { vy: 'utsikt', glimt: ['berg'] } },
  { id: '36', d: 11.0, plats: 'Märket, sedan **Kartan**', malin: [M('36', 7.6)], ljud: [KRITA(2, 0.4, 3.2), [FX('pop'), 5.4, 0.4], [FX('glitter'), 6.6, 0.4]], ljudtext: '`krita-ritar-2`, `pop-1`, `glitter-1`',
    bild: 'Kritan ritar ett stort, runt fotspår platt i luften. Det växer, vänder sig och är en 3D-sak när det landar på kartan, på den prickiga vägen i ängen. Repliken när märket landat', s: { glimt: [], karta: { vag: 1, mamma: 1, spar: 'stor' }, kritan: 'spar' } },
  { id: '37', d: 3.0 + L('37') + 1.0, plats: 'Följet, dinon och triceratopsen', malin: [M('37', 3.0)], ljud: [[FX('landa-mjuk'), 0.3, 0.4], [FX('triceratops-steg'), 1.4, 0.45], [FX('triceratops-steg', 2), 2.6, 0.45]], ljudtext: '`landa-mjuk-1`, `triceratops-steg`',
    bild: 'Ner i ängen. Dinon hoppar ner från stenen och går längs fotspåren, triceratopsen bredvid', s: { karta: null, kritan: null, vy: 'bort', k: [dino({}, 0.55, 0.52), tri({ spegel: 1 }, 0.82, 0.5)] } },
  { id: '38', d: 0.6 + L('38') + 2.5, plats: 'Kanten av ängen', malin: [M('38', 0.6)], ljud: [[FX('triceratops-svar'), 0.6 + L('38') + 0.6, 0.55], [FX('triceratops-tugg'), 0.6 + L('38') + 1.6, 0.45]], ljudtext: 'triceratopsen *svar*, tugg',
    bild: '✱ Ormbunkarna glesnar och berget syns. Triceratopsen stannar och nosar på en stor ormbunke. *Pausen:* *mmh* och ett bett', s: { vy: 'kant', k: [dino({}, 0.88, 0.5), tri({}, 1.2, 0.46)] } },
  { id: '39', d: 0.3 + L('39') + 1.2, plats: 'Triceratopsen tuggar', malin: [M('39', 0.3)], ljud: [[FX('mums', 6), 0.6, 0.35]], ljudtext: '`mums-6`', bild: 'Triceratopsen tuggar nöjt', s: {} },
  { id: '40', d: 0.6 + L('40') + 1.3, plats: 'Hej då', malin: [M('40', 0.6)], ljud: [[FX('triceratops-hej', 2), 0.6 + L('40') + 0.3, 0.55]], ljudtext: 'triceratopsen *hej*',
    bild: 'Dinon vinkar **först** (armen bakom kroppen men högt). Triceratopsen nickar och viftar med svansen', s: { k: [dino({ vrid: -4 }, 0.88, 0.5), tri({ vrid: 3 }, 1.2, 0.46)] } },
  { id: '41', d: 6.8 + L('41') + 1.5, plats: 'Ropet, dinon mot berget', malin: [M('41', 6.8)], ljud: [ROP(1.6), [FX(SVAR_NARMARE), 3.2, 0.5], [FX('hopp-mjuk', 2), 5.6, 0.35], [FX('trollslanda-surr'), 5.4, 0.35, { langd: 2.0, fade: 0.6 }]],
    ljudtext: 'dinon *rop*, mamma *svar* (närmare), surr', bild: 'Dinon går några steg mot berget, stannar och ropar. Tyst 1 s. Mammas svar, lite närmare och starkare än på rad 11. Ett glatt skutt. Trollsländan surrar förbi runt huvudet. Sedan repliken',
    s: { vy: 'slut', k: [dino({ y: 0.02 }, 1.15, 0.5), ['troll', 1.03, 0.52, { y: 0.27 }]], glimt: ['berg'] } },
  { id: '42', d: 3.0, plats: 'Kritringen', ljud: [[FX('dinon-glad', 2), 0.4, 0.5]], ljudtext: 'dinon *glad*',
    bild: '**Kritringen** sluter sig runt dinons ansikte. Sedan prenumerera-kortet och outrot', s: { ring: 1, glimt: [] } },
];
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
