// 101 Var är mamma? manus 2 (manus-2.md, 19/12): kopia av rader.mjs med manus 2:s röst och rader 03b, 06b, 06c. rader.mjs (manus 1) är orörd.
// Förr: storyboardens rader, en stillbild per rad i manus.md (01–41 och 13b, 42 = kritringen). Byggd ur 099:s rader.mjs.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = läget (scen.js), ärvs från raden före. s.k = [[kort, x, z, { y, sank, spegel, vrid }]]: dinon, mamma, syskon, tri, liten, stor, troll, kontur-liten, kontur-stor.
export const TITEL = 'Var är mamma?';
export const ROSTMAPP = 'var-ar-mamma-2';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-1-sus.m4a', 0.12];
export const KORTEN = [];
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, manus 2 i en tagning 2026-12-19, godkänd: "Rösten OK")
export const ROST = [
  ['02-hogt-gront-gras', 2.86, 'Titta! Högt, grönt gräs.'], ['03-dar-ar-mamma', 2.43, 'Där är mamma. Och de små syskonen.'], ['03b-lang-hals', 3.88, 'Mamma har en lång, lång hals. Och en lång svans!'],
  ['04-hej-dinon', 2.14, 'Och där är dinon! Hej, dinon!'], ['05-dinon-ropar', 2.83, 'Dinon ropar på mamma. Och mamma svarar!'], ['06-brontosaurus', 1.97, 'Dinon är en brontosaurus!'],
  ['06b-askodla', 4.99, 'Brontosaurus betyder åsködla. Mammas steg mullrar som åska!'], ['06c-nar-hogt', 2.74, 'Med den långa halsen når mamma högt upp.'], ['07-ser-du-trollslandan', 1.34, 'Ser du trollsländan?'],
  ['08-vill-leka', 2.09, 'Dinon vill leka med trollsländan.'], ['09-hej-da-trollslandan', 1.44, 'Hej då, trollsländan!'], ['11-mamma-svarar', 1.81, 'Hör du? Mamma svarar!'],
  ['12-vid-vattenfallet', 2.50, 'Mamma är där borta. Vid vattenfallet.'], ['13-ska-du-ga-till-mamma', 1.57, 'Ska du gå till mamma, dinon?'], ['13b-kritan-visar-vagen', 2.04, 'Ja! Kritan visar vägen.'],
  ['14-har-ar-dinon', 2.14, 'Här är dinon. Och där är mamma!'], ['15-kan-du-se-vattenfallet', 1.84, 'Kan du se vattenfallet, dinon?'], ['16-hals-kort', 3.82, 'Nej. Gräset är för högt. Dinons hals är kort än.'],
  ['17-hor-du', 0.65, 'Hör du?'], ['18-vem-kommer-dar', 1.72, 'Titta! Vem kommer där?'], ['19-en-triceratops', 2.84, 'En triceratops! Hej, triceratopsen!'],
  ['20-hur-manga-horn', 1.98, 'Hur många horn har triceratopsen?'], ['21-tre-horn', 3.29, 'Ett. Två. Tre. Tre horn!'], ['22-ater-vaxter', 3.11, 'Triceratopsen äter växter. Precis som dinon.'],
  ['23-kan-triceratopsen-se', 2.27, 'Kan du se vattenfallet, triceratopsen?'], ['24-inte-heller', 2.61, 'Nej. Inte triceratopsen heller.'], ['25-lite-ledsen', 2.53, 'Åh. Dinon blir lite ledsen.'],
  ['26-trostar', 1.94, 'Triceratopsen tröstar dinon.'], ['27-ritar-nagot-runt', 2.63, 'Kritan ritar något runt. Vad blir det?'], ['28-en-sten', 0.90, 'En sten!'],
  ['29-for-liten', 1.63, 'Oj! För liten!'], ['30-en-stor-sten', 2.42, 'En stor sten! Varsågod, dinon.'], ['31-tack-kritan', 1.01, 'Tack, kritan!'],
  ['32-lagom-gras', 2.75, 'Lagom! Nu ser dinon över gräset.'], ['33-ser-du-fotspar', 1.59, 'Ser du mammas fotspår?'], ['34-mammas-fotspar', 1.90, 'Där! Mammas fotspår!'],
  ['35-hela-vagen', 2.36, 'De går hela vägen till vattenfallet.'], ['36-stort-och-runt', 3.88, 'Brontosaurusens fotspår är stort och runt. På kartan!'], ['37-foljer-med', 2.00, 'Triceratopsen följer med en bit.'],
  ['38-ska-du-stanna', 1.98, 'Ska du stanna här, triceratopsen?'], ['39-gott-att-ata', 2.50, 'Ja, här finns mycket gott att äta!'], ['40-hej-da-triceratopsen', 2.50, 'Hej då, triceratopsen! Tack för hjälpen!'],
  ['41-lite-narmare', 2.56, 'Lite närmare mamma. Vi ses, dinon!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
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
  { id: '01', d: 9.0, plats: 'Himlen, kameran åker ner', ljud: [[FX('glimt'), 0.2, 0.4], [FX('pop'), 0.7, 0.3], [FX('pop', 2), 1.2, 0.3], [FX('prassel-buske'), 6.5, 0.25]], ljudtext: 'glimt, pop på bokstäverna, vind och prassel',
    bild: 'Titeln *Var är mamma?* kommer bokstav för bokstav i himlen i ormbunksgrönt. Kameran åker ner förbi Vattenfallsberget till ängen', s: { vy: 'himmel', titel: 1, k: [] } },
  { id: '02', d: 1.5 + L('02') + GLES, plats: 'Genom bladen, helbild', malin: [M('02', 1.5)], ljud: [[FX('prassel-buske'), 0.2, 0.35]], ljudtext: 'prassel',
    bild: '**Genom bladen:** två ormbunksblad viker undan. Mamma går lugnt genom ängen, tre syskon i rad bakom henne med nosen i marken, sist dinon med nosen i vädret', s: { vy: 'hel', titel: 0, k: [...FAMILJ, dino({ pose: 'vanster' }, 0.45, 0.56)] } },
  { id: '03', d: 0.6 + L('03') + GLES, plats: 'Mamma, kameran glider dit', malin: [M('03', 0.6)], ljudtext: 'små pip',
    bild: 'Mamma vänder huvudet, glatt ansikte. Syskonen tittar upp ett i taget', s: { vy: 'familj' } },
  { id: '03b', d: 1.0 + L('03b') + GLES, plats: 'Mamma sträcker halsen', malin: [M('03b', 1.0)], ljud: [[FX('prassel-buske'), 0.3, 0.3], [FX('prassel-buske'), 3.4, 0.25]], ljudtext: 'prassel',
    bild: 'Mamma sträcker halsen upp, upp, högt över ormbunkarna. Svansen sveper långsamt genom bladen bakom henne', s: { vy: 'familj' } },
  { id: '04', d: 0.8 + L('04') + GLES, plats: 'Dinon, halvnära', malin: [M('04', 0.8)], ljud: [[FX('dinon-hej'), 0.1, 0.55]], ljudtext: 'dinon *hej*',
    bild: 'Dinon längst bak ser oss, ler och vinkar **först**', s: { vy: 'dinofam', k: [...FAMILJ, dino({ pose: 'fram' }, 0.45, 0.56)] } },
  { id: '05', d: 3.0 + L('05') + GLES, plats: 'Dinon och mamma', malin: [M('05', 3.0)], ljud: [ROP(0.2), [FX(SVAR), 1.0, 0.6], [FX('hopp-mjuk'), 2.6, 0.35]], ljudtext: 'dinon *rop*, mamma *svar* (nära)',
    bild: 'Dinon stannar, lyfter nosen och ropar ett ljust litet läte. Mamma vänder sig och svarar nära, lågt och mjukt. Dinon skuttar till. Allt **före** repliken', s: { vy: 'familj', k: [...FAMILJ, dino({ y: 0.02, pose: 'vanster' }, 0.45, 0.56)] } },
  { id: '06', d: 0.6 + L('06') + GLES, plats: 'Dinon, närbild', malin: [M('06', 0.6)], ljud: [[FX('dinon-glad'), 0.6 + L('06') + 0.1, 0.5]], ljudtext: 'dinon *glad*',
    bild: 'Närbild på dinon, stolt liten nick, svansen viftar', s: { vy: 'dinofam', k: [...FAMILJ, dino({ pose: 'vanster' }, 0.45, 0.56)] } },
  { id: '06b', d: 2.6 + L('06b') + GLES, plats: 'Mammas tunga steg', malin: [M('06b', 2.6)], ljud: [[FX('steg-stor'), 0.2, 0.6], [FX('triceratops-steg', 2), 1.1, 0.55], [FX('dinon-fniss'), 1.9, 0.45]], ljudtext: '`steg-stor-1`, tunga steg, syskonen fnissar',
    bild: 'Mamma tar några tunga steg. Marken skakar lite, bladen darrar, syskonen skuttar till och fnissar. Repliken när det lugnat sig', s: { vy: 'familj' } },
  { id: '06c', d: 2.0 + L('06c') + GLES, plats: 'Mamma når högt', malin: [M('06c', 2.0)], ljud: [[FX('prassel-buske'), 0.6, 0.35], [FX('triceratops-tugg'), 1.5, 0.4]], ljudtext: 'prassel, tugg',
    bild: 'Mamma sträcker upp halsen och plockar blad högst upp i en palm. Tuggar nöjt', s: { vy: 'familj' } },
  { id: '07', d: 1.2 + L('07') + 2.0, plats: 'Dinon och trollsländan', malin: [M('07', 1.2)], ljud: [[FX('trollslanda-surr'), 0.0, 0.4, { langd: 2.5, fade: 0.6 }]], ljudtext: 'surr',
    bild: 'En blå trollslända står still i luften framför dinons nos. Frågan när den står still, sedan 2 s där barnet tittar', s: { k: [...FAMILJ, dino({ pose: 'vanster' }, 0.45, 0.56), ['troll', 0.58, 0.6, { y: 0.2, spegel: 1 }]] } },
  { id: '08', d: 4.5 + L('08') + GLES, plats: 'Helbild, familjen går vidare', malin: [M('08', 4.5)], ljud: [[FX('hopp-mjuk'), 0.8, 0.4], [FX('hopp-mjuk', 2), 1.6, 0.4], [FX('trollslanda-surr', 2), 0.3, 0.35, { langd: 3.5, fade: 0.8 }], [FX('dinon-fniss'), 3.2, 0.5]],
    ljudtext: '`hopp-mjuk-1`, `hopp-mjuk-2`, surr, dinon fniss', bild: 'Dinon skuttar efter trollsländan, två små hopp. **Samtidigt i bakgrunden:** mamma och syskonen går lugnt vidare mot berget och försvinner bakom ormbunkarna. Ingen säger något om familjen',
    s: { vy: 'bort', k: [['mamma', 1.05, -0.05, { spegel: 1, y: 0.03 }], dino({ y: 0.04, vrid: -6, pose: 'vanster' }, 0.25, 0.55), ['troll', 0.05, 0.58, { y: 0.32 }]] } },
  { id: '09', d: 0.8 + L('09') + GLES, plats: 'Dinon tittar upp', malin: [M('09', 0.8)], ljud: [[FX('trollslanda-surr'), 0.0, 0.3, { langd: 2.0, fade: 1.2 }]], ljudtext: 'surr som tonas bort',
    bild: 'Trollsländan flyger högt bort mot himlen. Dinon vinkar efter den **först**', s: { vy: 'dino', k: [dino({ pose: 'vanster' }), ['troll', D.x - 0.12, D.z - 0.1, { y: 0.4 }]] } },
  { id: '10', d: 3.0, plats: 'Trycket in, halvnära', ljud: [[FX('prassel-buske'), 0.6, 0.2]], ljudtext: 'vind',
    bild: 'Dinon vänder sig om. Bara höga ormbunkar. Kameran glider in. Dinon lutar huvudet. Inga ord', s: { vy: 'runt', k: [dino({ vrid: 6 })] } },
  { id: '11', d: 4.6 + L('11') + GLES, plats: 'Dinon, halvnära', malin: [M('11', 4.6)], ljud: [ROP(0.3), [FX(SVAR_LANGT), 2.0, 0.4], [FX('hopp-mjuk', 3), 4.2, 0.35]], ljudtext: 'dinon *rop*, mamma *svar* (långt borta, eko)',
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
  { id: '16', d: 0.4 + L('16') + GLES, plats: 'Dinon tittar upp', malin: [M('16', 0.4)], ljudtext: '–', bild: 'Dinon tittar upp på de höga bladen, sträcker halsen en gång till. Den räcker inte', s: { vy: 'dino', k: [dino()] } },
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
  { id: '32', d: 3.6 + L('32') + 0.8, plats: 'Dinon på den stora stenen', malin: [M('32', 3.6)], ljud: [[FX('hopp-mjuk'), 1.8, 0.4], [FX('landa-mjuk'), 2.4, 0.4]], ljudtext: '`hopp-mjuk-1`, `landa-mjuk-1`',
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
