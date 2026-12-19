// 102 Tittut i skogen: storyboardens rader, en stillbild per rad i manus.md (01–30 och 13b, 31 = kritringen). Byggd ur 101:s rader.mjs.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]].
// s = läget (scen.js), ärvs från raden före: vy, l (lammet: x, z, y, rot, f uttryck, pose, p, vink), f (fågeln: x, y, z, spegel, flax),
// para, kontur, regn, nos, bage, vick, glimt, raknare, kritan, titel, ring. null tar bort det som ärvts.
export const TITEL = 'Tittut i skogen';
export const ROSTMAPP = 'tittut-i-skogen';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-1-sus.m4a', 0.12];
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, en tagning 2026-12-18, godkänd 2026-12-19)
export const ROST = [
  ['02-vem-gommer-sig-bakom', 2.13, 'Vem gömmer sig bakom trädet?'], ['03-tittut-det-ar-lammet', 1.85, 'Tittut! Det är lammet!'], ['04-och-tittut', 1.31, 'Och … tittut!'],
  ['05-hej-lammet', 1.52, 'Hej, lammet!'], ['06-vem-ar-det-som', 1.43, 'Vem är det som piper?'], ['07-det-ar-en-liten', 1.50, 'Det är en liten fågel!'],
  ['08-fageln-vill-ocksa-leka', 1.78, 'Fågeln vill också leka.'], ['09-ett-trad-tva-trad', 3.08, 'Ett träd. Två träd. Tre träd!'], ['10-var-ar-fageln', 1.19, 'Var är fågeln?'],
  ['11-inte-dar', 1.05, 'Inte där!'], ['12-dar-tittut-fageln', 1.84, 'Där! Tittut, fågeln!'], ['13-ser-du-lammet', 1.11, 'Ser du lammet?'],
  ['13b-dar-ar-lammet-svansen', 2.38, 'Där är lammet! Svansen syntes!'], ['14-oj-det-regnar', 1.75, 'Oj. Det regnar.'], ['15-ar-du-blot-lammet', 1.40, 'Är du blöt, lammet?'],
  ['16-vad-ritar-kritan', 1.33, 'Vad ritar kritan?'], ['17-ett-paraply-tack-kritan', 2.15, 'Ett paraply! Tack, kritan!'], ['18-ska-fageln-ocksa-vara', 2.30, 'Ska fågeln också vara under paraplyet?'],
  ['19-lammet-delar-vad-snallt', 2.46, 'Lammet delar. Vad snällt!'], ['21-regnet-ar-slut-och', 2.53, 'Regnet är slut! Och kritan ritar …'], ['22-en-regnbage', 1.46, 'En regnbåge!'],
  ['23-ah-vilken-harlig-skogsdag', 2.26, 'Åh, vilken härlig skogsdag!'], ['24-vad-sa-du-lammet', 2.90, 'Vad sa du, lammet? Ska du leka tittut en gång till?'], ['25-ja-gor-det', 1.27, 'Ja, gör det!'],
  ['26-da-sager-vi-hej', 1.21, 'Då säger vi hej då.'], ['27-hej-da-fageln', 1.10, 'Hej då, fågeln!'], ['28-hej-da-regnbagen', 1.32, 'Hej då, regnbågen!'],
  ['29-hej-da-skogen', 1.34, 'Hej då, skogen!'], ['30-tittut-hej-da-lammet', 2.60, 'Tittut! Hej då, lammet! Vi ses!'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0;
const KVITTER = { langd: 6, fade: 2 };   // fågelkvittret är 25 s långt: bara en stund (grind 6, 19/12)
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const KRITA = (i, t, l) => [FX('krita-ritar', i), t, 0.4, { langd: l, fade: 0.4 }];
// lammet: gömt bakom det stora trädet, tittar fram till vänster, till höger, ute. Fågeln på svampklasen
const lamm = (x, o = {}) => ({ x, z: 0, f: 'glad', ...o });
const GOMD = 0.5, KIK = 0.36, FRAM = 0.12, HOGER = 0.78, UTE = -0.2;
const SVAMP = { x: -0.47, y: 0.115, z: 0.2 };
export const RADER = [
  { id: '01', d: 8.0, plats: 'Trädtopparna, kameran åker ner och in', ljud: [[FX('pop'), 0.7, 0.3], [FX('pop', 2), 1.3, 0.3], [FX('fagelkvitter', 2), 3.0, 0.25, KVITTER], [FX('prassel-lov'), 5.8, 0.25]], ljudtext: 'pop på bokstäverna, fågelkvitter långt bort, prassel',
    bild: 'Titeln *Tittut i skogen* kommer bokstav för bokstav i den ljusblå himlen, i lövgrönt. Kameran står bland trädtopparna och åker sedan ner och in mellan stammarna (provets `topp` → `inne`)', s: { vy: 'topp', titel: 1 } },
  { id: '02', d: 1.2 + L('02') + GISS, plats: 'Framför det stora trädet', malin: [M('02', 1.2)], ljud: [[FX('prassel-lov'), 0.2, 0.35]], ljudtext: 'prassel-lov',
    bild: 'Kameran landar framför det stora trädet. Ett vitt öra och en tass sticker ut bakom stammen och vickar. Frågan när öronen står stilla. **Gisspaus 3 s**', s: { vy: 'inne', titel: 0, l: lamm(KIK, { rot: 0.25, f: 'nyfiken' }) } },
  { id: '02b', d: 1.8, plats: 'Nästan!', ljud: [[FX('prassel-buske'), 0.1, 0.35], [FX('lamm-hihi', 3), 0.9, 0.45]], ljudtext: 'prassel-buske, lamm-hihi (fniss)',
    bild: 'Retas: lammet sticker ut halva huvudet till vänster, fnissar och drar sig snabbt tillbaka. Öronen vickar kvar', s: { l: lamm(0.24, { rot: 0.35, f: 'fnissig' }) } },
  { id: '03', d: 0.6 + L('03') + GLES, plats: 'Lammet tittar fram', malin: [M('03', 0.6)], ljud: [[FX('pop'), 0.0, 0.3], [FX('lamm-hihi'), 0.3, 0.6]], ljudtext: 'pop, lamm-hihi',
    bild: 'Lammet lutar sig ut från stammen (provets `fram1`), jätteglad, vinkar', s: { l: lamm(FRAM, { rot: 0.22, f: 'jatteglad', vink: 1 }) } },
  { id: '03b', d: 1.7, plats: 'Öronen till vänster igen', ljud: [[FX('prassel-lov'), 0.2, 0.35]], ljudtext: 'prassel-lov',
    bild: 'Retas: lammet gömmer sig (`in1`). Örat och tassen sticker ut till vänster igen och vickar, som om lammet ska komma där', s: { l: lamm(KIK, { rot: 0.25, f: 'fnissig' }) } },
  { id: '04', d: 1.0 + L('04') + GLES, plats: 'På andra sidan stammen', malin: [M('04', 1.0)], ljud: [[FX('pop', 2), 0.8, 0.3]], ljudtext: 'pop',
    bild: 'Örat försvinner, och lammet tittar fram på **andra** sidan om stammen i stället', s: { l: lamm(HOGER, { rot: -0.22, f: 'jatteglad' }) } },
  { id: '05', d: 1.6 + L('05') + GLES, plats: 'Lammet kliver ut, halvnära', malin: [M('05', 1.6)], ljud: [[FX('hopp-mjuk'), 0.2, 0.3], [FX('hopp-mjuk', 2), 0.7, 0.3], [FX('lamm-ja'), 1.6 + L('05') + 0.2, 0.5]], ljudtext: 'hopp-mjuk ×2, lamm-ja',
    bild: 'Lammet kliver ut med två små skutt och vinkar (`ut`, `vink`)', s: { vy: 'hej', l: lamm(UTE, { vink: 1 }) } },
  { id: '06', d: 1.4 + L('06') + GISS, plats: 'Lammet tittar upp', malin: [M('06', 1.4)], ljud: [[FX('fagel-pip'), 0.3, 0.5]], ljudtext: 'fagel-pip',
    bild: 'Ett pip uppifrån. Lammet tittar upp i kronan. Kameran står still. Frågan, sedan **gisspaus 3 s**', s: { l: lamm(UTE, { f: 'nyfiken', pose: 'upp' }) } },
  { id: '07', d: 1.0 + L('07') + GLES, plats: 'Kronan, kameran glider upp', malin: [M('07', 1.0)], ljud: [[FX('fagel-pip', 2), 0.3, 0.5]], ljudtext: 'fagel-pip',
    bild: 'En liten gul fågel hoppar ut på kanten av kronan och piper igen. Kameran glider upp till den', s: { vy: 'krona', f: { x: -0.1, y: 1.86, z: 0.2 } } },
  { id: '08', d: 2.4 + L('08') + GLES, plats: 'Fågeln på svampen bredvid lammet', malin: [M('08', 2.4)], ljud: [[FX('fagelkvitter'), 1.6, 0.35, KVITTER]], ljudtext: 'fagelkvitter',
    bild: 'Fågeln flyger ner och landar på en röd svamp bredvid lammet. Lammet böjer sig fram, fågeln piper', s: { vy: 'svamp', l: lamm(UTE, { f: 'glad', pose: 'lutaV' }), f: SVAMP } },
  { id: '09', d: 1.8 + L('09') + 1.0, plats: 'Helbild, de tre träden', malin: [M('09', 1.8)], ljud: [[FX('pop'), 1.9, 0.35], [FX('pop', 2), 2.9, 0.35], [FX('pop', 4), 3.9, 0.35]], ljudtext: 'pop ×3',
    bild: 'Lammet blundar (armarna når inte ögonen, så det blundar glatt). Fågeln flyger bort mellan de tre träden i mitten. Kameran glider ut till helbild. Varje träd vickar på sitt tal, räknaren visar 1, 2, 3', s: { vy: 'tre', l: lamm(-0.3, { z: 0.5, f: 'skrattar' }), f: { x: 0.0, y: 0.7, z: -0.05, flax: 1 }, vick: [6, 8, 9], glimt: [6, 8, 9], raknare: 3 } },
  { id: '10', d: 1.2 + L('10') + GISS, plats: 'Helbild, lammet letar', malin: [M('10', 1.2)], ljud: [[FX('fagel-pip', 3), 0.3, 0.5]], ljudtext: 'fagel-pip',
    bild: 'Ett pip bakom ett av träden. Lammet tittar upp och vrider på huvudet. Frågan, sedan **gisspaus 3 s**', s: { l: lamm(-0.3, { z: 0.5, f: 'nyfiken', pose: 'lyssnar' }), f: null, vick: [8], glimt: [], raknare: null } },
  { id: '11', d: 2.6 + L('11') + GLES, plats: 'Vid fel träd', malin: [M('11', 2.6)], ljud: [[FX('prassel-buske'), 0.6, 0.35]], ljudtext: 'prassel-buske',
    bild: 'Lammet går till fel träd och tittar bakom: där är bara en röd svamp. Lammet ser snopet ut, öronen åker ner och upp', s: { vy: 'fel', l: lamm(-0.72, { z: 0.42, f: 'forvanad', rot: -0.12 }), vick: [] } },
  { id: '12', d: 1.0 + L('12') + GLES, plats: 'Vid det låga trädet', malin: [M('12', 1.0)], ljud: [[FX('fagel-pip', 4), 0.2, 0.5], [FX('lamm-hihi', 2), 1.0 + L('12') + 0.1, 0.55]], ljudtext: 'fagel-pip, lamm-hihi',
    bild: 'Pip igen, bakom det låga trädet. Fågeln hoppar fram ur bladen. Lammet jätteglad', s: { vy: 'lagt', l: lamm(-0.68, { z: -0.1, f: 'jatteglad', pose: 'hoger' }), f: { x: -0.3, y: 0.33, z: -0.3 }, vick: [8] } },
  { id: '13', d: 1.8 + L('13') + 3.5, plats: 'Lammet gömmer sig, halvbild', malin: [M('13', 1.8)], ljud: [[FX('prassel-lov'), 0.6, 0.35]], ljudtext: 'prassel-lov',
    bild: 'Fågeln blundar med vingen. Lammet smyger bakom det stora trädet (i manus det låga, men bara det stora trädets stam är bredare än lammet), men svansen och ena örat sticker ut. Kameran står still i halvbild. Frågan, sedan **gisspaus 3,5 s**', s: { vy: 'inne', l: lamm(0.74, { f: 'fnissig', rot: -0.06 }), f: { x: -0.35, y: 0, z: 0.25, flax: 1 }, vick: [] } },
  { id: '13b', d: 1.6 + L('13b') + GLES, plats: 'Lammet hoppar fram', malin: [M('13b', 1.6)], ljud: [[FX('fagel-pip', 5), 0.2, 0.5], [FX('lamm-jippi'), 1.0, 0.55]], ljudtext: 'fagel-pip, lamm-jippi',
    bild: 'Svansen viftar. Fågeln flyger dit och piper. Lammet hoppar fram, jätteglad', s: { vy: 'hoger', l: lamm(0.98, { y: 0.05, f: 'jatteglad', pose: 'hurra' }), f: { x: 0.82, y: 0.5, z: 0.15, flax: 0.5 } } },
  { id: '14', d: 2.6 + L('14') + GLES, plats: 'Lammet, närbild, den första droppen', malin: [M('14', 2.6)], ljud: [[FX('regn-borjan'), 0.4, 0.4], [FX('droppar'), 1.6, 0.45]], ljudtext: 'regn-borjan, droppar',
    bild: 'En droppe faller (synlig 0,8 s) och landar på lammets nos. Lammet blinkar. Paus 1 s. Fler droppar, glest. Lammet skakar ullen, öronen hänger', s: { vy: 'nara', l: lamm(UTE, { f: 'forvanad', p: { oron: [18, 18] } }), f: SVAMP, nos: 1, regn: 0.35 } },
  { id: '15', d: 0.8 + L('15') + 1.6, plats: 'Lammet, lite blött', malin: [M('15', 0.8)], ljud: [[FX('regn-droppar'), 0.0, 0.35, { langd: 4.0, fade: 0.6 }], [FX('lamm-ooo'), 0.8 + L('15') + 0.3, 0.5]], ljudtext: 'regn-droppar, lamm-ooo (som ett ja)',
    bild: 'Lammet tittar upp mot regnet och sedan på oss, lite blött. Fågeln kurar på svampen', s: { vy: 'svamp', l: lamm(UTE, { f: 'ledsen' }), nos: 0, regn: 0.6 } },
  { id: '16', d: 1.6 + L('16') + GISS, plats: 'Kritan ritar ovanför lammet', malin: [M('16', 1.6)], ljud: [KRITA(2, 0.2, 5.0), [FX('regn-droppar', 2), 0.0, 0.3, { langd: 6.0, fade: 0.6 }]], ljudtext: 'krita-ritar-2, regn-droppar',
    bild: 'Kritan kommer in uppe till höger och ritar en kupol med uddar ovanför lammet. Frågan när konturen är halvklar, sedan **gisspaus 3 s** medan kritan ritar klart', s: { vy: 'paraply', l: lamm(UTE, { f: 'nyfiken', pose: 'upp' }), kontur: 0.55, kritan: 'kontur' } },
  { id: '17', d: 1.0 + L('17') + GLES, plats: 'Paraplyet i lammets tass', malin: [M('17', 1.0)], ljud: [[FX('pop'), 0.1, 0.4], [FX('regn-paraply'), 0.5, 0.4, { langd: 4.0, fade: 0.6 }]], ljudtext: 'pop, regn-paraply',
    bild: 'Bilden fylls inifrån, paraplyet landar i lammets tass. Dropparna rinner av duken', s: { kontur: null, kritan: null, l: lamm(UTE, { f: 'jatteglad' }), para: 1 } },
  { id: '18', d: 1.6 + L('18') + 2.0, plats: 'Fågeln i regnet', malin: [M('18', 1.6)], ljud: [[FX('regn-droppar', 3), 0.0, 0.35, { langd: 6.0, fade: 0.6 }]], ljudtext: 'regn-droppar',
    bild: 'Fågeln sitter kvar i regnet på svampen och skakar sig. Lammet ser den och tittar på oss. Frågan, sedan 2 s', s: { l: lamm(UTE, { f: 'nyfiken', pose: 'lutaV' }) } },
  { id: '19', d: 2.0 + L('19') + GLES, plats: 'Lammet delar', malin: [M('19', 2.0)], ljud: [[FX('hopp-mjuk', 3), 0.6, 0.3], [FX('fagelkvitter', 3), 1.2, 0.35, KVITTER], [FX('regn-paraply', 2), 0.0, 0.35, { langd: 5.0, fade: 0.6 }]], ljudtext: 'hopp-mjuk, fagelkvitter, regn-paraply',
    bild: 'Lammet tar två steg och håller paraplyet över fågeln också. Fågeln hoppar upp på lammets huvud mellan öronen och piper', s: { l: lamm(-0.38, { f: 'jatteglad' }), para: 1, f: { x: -0.4, y: 0.4, z: 0.08 } } },
  { id: '20', d: 3.0, plats: 'Halvnära under paraplyet', ljud: [[FX('regn-paraply'), 0.0, 0.4, { langd: 3.0, fade: 0.6 }]], ljudtext: 'regn-paraply',
    bild: 'De två under paraplyet, regnet trummar på duken. Lammet och fågeln tittar på varandra. 2 s tyst', s: { l: lamm(-0.38, { f: 'glad', pose: 'upp' }) } },
  { id: '21', d: 1.6 + L('21') + 2.0, plats: 'Regnbågen ritas', malin: [M('21', 1.6)], ljud: [KRITA(3, 1.6 + L('21') - 0.6, 2.8)], ljudtext: 'krita-ritar-3',
    bild: 'Regnet glesnar och slutar. Ljuset blir lite ljusare. Kritan ritar en båge över skogen, **färg för färg**', s: { vy: 'bage', regn: 0, bage: 3, kritan: 'bage' } },
  { id: '22', d: 0.4 + L('22') + GLES, plats: 'Regnbågen klar', malin: [M('22', 0.4)], ljud: [[FX('pop', 2), 0.1, 0.4], [FX('glitter'), 0.2, 0.35], [FX('lamm-jippi', 2), 0.4 + L('22') + 0.1, 0.55]], ljudtext: 'pop, glitter, lamm-jippi',
    bild: 'Regnbågen klar över trädtopparna. Lammet fäller ihop paraplyet, fågeln lyfter', s: { bage: 6, kritan: null, para: null, l: lamm(-0.38, { f: 'jatteglad', pose: 'hurra' }), f: { x: -0.2, y: 0.6, z: 0.05, flax: 0.6 } } },
  { id: '23', d: 0.4 + L('23') + GLES, plats: 'Helbild över skogen', malin: [M('23', 0.4)], ljudtext: 'skog-lugn',
    bild: 'Helbild över skogen med regnbågen', s: { vy: 'tre', l: lamm(-0.38, { f: 'glad' }), f: SVAMP } },
  { id: '24', d: 1.2 + L('24') + 1.4, plats: 'Lammet vid det stora trädet', malin: [M('24', 1.2)], ljud: [[FX('lamm-ja'), 1.2 + L('24') + 0.3, 0.5]], ljudtext: 'lamm-ja, nick',
    bild: 'Lammet tittar mot det stora trädet och sedan på oss. I pausen: *ja* och en nick', s: { vy: 'hej', l: lamm(UTE, { f: 'nyfiken', pose: 'hoger' }), f: null } },
  { id: '25', d: 0.8 + L('25') + 0.6, plats: 'Lammet skuttar bakom trädet', malin: [M('25', 0.8)], ljud: [[FX('hopp-mjuk', 4), 0.2, 0.3]], ljudtext: 'hopp-mjuk',
    bild: 'Lammet skuttar bakom det stora trädet (provets rörelse baklänges)', s: { l: lamm(0.3, { y: 0.05, f: 'jatteglad', rot: 0.1 }) } },
  { id: '26', d: 0.6 + L('26') + 0.6, plats: 'Helbild, öronen bakom stammen', malin: [M('26', 0.6)], ljudtext: 'skog-lugn',
    bild: 'Kameran glider ut till helbild över skogen, bara örat och tassen syns bakom stammen', s: { vy: 'inne', l: lamm(KIK, { rot: 0.25 }), f: { x: -0.35, y: 0.95, z: 0.4, flax: 0.6 } } },
  { id: '27', d: 0.6 + L('27') + 0.6, plats: 'Fågeln flyger upp i kronan', malin: [M('27', 0.6)], ljud: [[FX('fagel-pip', 6), 0.1, 0.5]], ljudtext: 'fagel-pip',
    bild: 'Fågeln flyger upp i kronan och piper', s: { vy: 'krona', f: { x: -0.1, y: 1.86, z: 0.2, spegel: 1, flax: 0.6 }, bage: 0 } },
  { id: '28', d: 0.4 + L('28') + 0.6, plats: 'Regnbågen glimtar', malin: [M('28', 0.4)], ljud: [[FX('glimt'), 0.1, 0.4]], ljudtext: 'glimt',
    bild: 'Regnbågen glimtar', s: { vy: 'bage', f: null, bage: 6, glimt: ['bage'] } },
  { id: '29', d: 0.4 + L('29') + 0.8, plats: 'Träden vajar', malin: [M('29', 0.4)], ljud: [[FX('prassel-lov'), 0.1, 0.35]], ljudtext: 'prassel-lov',
    bild: 'Träden vajar lite', s: { vy: 'tre', glimt: [], l: null } },
  { id: '30', d: 0.8 + L('30') + 1.0, plats: 'Lammet tittar fram en sista gång', malin: [M('30', 0.8)], ljud: [[FX('pop', 4), 0.2, 0.3], [FX('lamm-hihi', 3), 0.5, 0.55]], ljudtext: 'pop, lamm-hihi',
    bild: 'Lammet tittar fram bakom stammen en sista gång, jätteglad, och vinkar', s: { vy: 'hej', l: lamm(FRAM, { rot: 0.22, f: 'jatteglad', vink: 'stor' }) } },
  { id: '31', d: 3.0, plats: 'Kritringen', ljud: [[FX('lamm-hihi'), 0.4, 0.5]], ljudtext: 'lamm-hihi',
    bild: '**Kritringen** sluter sig runt lammets ansikte. Sedan prenumerera-kortet och outrot', s: { ring: 1 } },
];
// kamerarörelserna i 3D (kameraprovet, Sanna 19/12: "alla åtta"). Rörelsen går start → slut under raden; stillbilden visar slutet.
// vy = [x, y, d, { v, dy, mz, fov }] som V() i scen.js: kameran d framför (x, y, mz) i vinkeln v (+ = till höger), dy över målet.
// [namn, rad, start, slut, vad]. v: + = kameran till höger, dy: höjd över målet, d: avstånd
export const KAMERA = [
  ['Kranen ner', '02', [0.3, 1.5, 3.2, { v: -28, dy: 0.55, fov: 36 }], [0.12, 0.38, 1.8, { v: -6, dy: -0.1 }],
    'Rad 01→02: kameran sjunker ner från kronorna i en båge (−28° → −6°) och landar framför det stora trädet. Mer djup än rakt ner.'],
  ['Båge runt stammen', '04', [0.42, 0.38, 1.6, { v: -24, dy: -0.08 }], [0.55, 0.38, 1.6, { v: 24, dy: -0.08 }],
    'Rad 03b→04: när öronen syns till vänster glider kameran runt stammen (−24° → +24°), och lammet dyker upp på andra sidan. Stammen sveper förbi i förgrunden.'],
  ['Grodperspektiv', '06', [-0.2, 0.26, 1.15, { v: 12, dy: -0.2, fov: 44 }], [-0.2, 0.5, 1.15, { v: 6, dy: -0.32, fov: 44 }],
    'Rad 06: kameran nere i mossan och tittar upp förbi lammet mot kronan när det piper, och tiltar upp.'],
  ['Uppför stammen', '07', [0.45, 0.7, 1.4, { v: -14, dy: -0.32 }], [-0.05, 1.82, 1.5, { v: -22, dy: -0.45, mz: 0.2 }],
    'Rad 07: kameran åker uppför stammen och svänger in mot kronan där fågeln sitter.'],
  ['Sidled med fågeln', '09', [-0.65, 0.6, 1.7, { v: -16, dy: 0.05, mz: 0.1, fov: 40 }], [0.45, 0.6, 1.7, { v: 16, dy: 0.05, mz: 0.1, fov: 40 }],
    'Rad 09: kameran åker i sidled med fågeln förbi de tre träden, och de nära träden glider förbi snabbare (parallax).'],
  ['Genom träden', '10', [-0.3, 0.42, 3.4, { v: 4, dy: 0.02, mz: 0.5, fov: 34 }], [-0.3, 0.42, 1.5, { v: -4, dy: 0.02, mz: 0.5, fov: 34 }],
    'Rad 10: kameran smyger in mellan de nära stammarna mot lammet som letar, som om vi letar med.'],
  ['Från sidan', '13', [0.74, 0.35, 1.5, { v: 12, dy: -0.05 }], [0.74, 0.35, 1.3, { v: 38, dy: -0.06 }],
    'Rad 13: kameran glider åt sidan runt det stora trädet tills svansen och örat syns tydligt.'],
  ['Lyft till regnbågen', '21', [-0.3, 0.4, 1.5, { v: -14, dy: -0.06, mz: 0.08 }], [-0.4, 1.1, 3.0, { v: 4, dy: -0.5, fov: 38 }],
    'Rad 21→22: från paraplyet lyfter kameran bakåt och uppåt och svänger in (−14° → +4°) tills regnbågen står över kronorna.'],
];
// kamLerp(start, slut, k): vyn en bit k (0–1) in i rörelsen, mjuk i början och slutet (animatiken, grind 6)
export const kamLerp = (a, b, k) => { const o = {}; for (const n of new Set([...Object.keys(a[3]), ...Object.keys(b[3])])) { const x = a[3][n] ?? (n === 'fov' ? 30 : n === 'dy' ? 0.08 : 0), y = b[3][n] ?? (n === 'fov' ? 30 : n === 'dy' ? 0.08 : 0); o[n] = x + (y - x) * k; }
  return [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * k).concat([o]); };
export const STEG = 10, KAMTID = d => Math.min(2.2, 0.6 * d);   // animatiken: rörelsen i 10 steg under radens första 0,6 · d s (högst 2,2 s), sedan slutbilden
for (const [namn, id, start, slut, vad] of KAMERA) { const r = RADER.find(r => r.id === id); r.kam = { namn, start, slut }; r.s.vy = slut;
  r.plats += `, kamera: ${namn.toLowerCase()}`; r.bild += `. **Kameran:** ${vad.replace(/^Rad [^:]+: /, '')}`; }
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
