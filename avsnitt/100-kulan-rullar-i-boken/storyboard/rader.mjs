// 100 Kulan rullar i boken: storyboardens rader (grind 5), en stillbild per rad i manus.md (01–34), räkningen (18) och färgerna (27) en bild
// per ord. Ett uppslag, inga sidvändningar. d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]].
// ljud = [[fil under assets/ljud/effekter/ utan .m4a, s in, vol 0–1, { langd, fade }]]. s = scenens läge (scen.js), ärvs från raden före.
export const TITEL = 'Kulan rullar i boken';
export const ROSTMAPP = 'kulan-rullar-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['skog-lugn/skog-lugn-1', 0.12];   // mattan under hela banan, lågt (manus: Lugnt)
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, tagning 1, 06–08 omklippta 2026-12-17). 06 (Putt!) används två gånger
const ROST_SV = [
  ['01-en-bok', 1.01, 'En bok!'],
  ['02-en-lang-bana', 2.14, 'Titta, en lång bana!'],
  ['03-kritan-ritar-runt', 2.98, 'Kritan ritar något runt. Vad blir det?'],
  ['04-en-rod-kula', 2.42, 'En kula! En röd kula.'],
  ['05-var-ska-kulan-rulla', 1.42, 'Var ska kulan rulla?'],
  ['06-putt', 0.73, 'Putt!'],
  ['07-ner-for-rutschkanan', 2.40, 'Ner för rutschkanan. Wiii!'],
  ['08-stannade-vid-backen', 2.75, 'Oj! Kulan stannade vid bäcken.'],
  ['09-hur-kommer-den-over', 2.54, 'Hm … hur kommer kulan över?'],
  ['10-kritan-ritar-langt', 2.60, 'Titta! Kritan ritar något långt.'],
  ['11-en-bro', 0.99, 'En bro!'],
  ['12-tack-kritan', 1.24, 'Tack, kritan!'],
  ['13-over-bron', 1.81, 'Kulan rullar över bron.'],
  ['14-vad-hander-nu', 0.94, 'Vad händer nu?'],
  ['15-alla-ramlade', 1.88, 'Oj! Alla ramlade!'],
  ['16-ska-vi-rakna', 0.92, 'Ska vi räkna?'],
  ['17-ett-till-fem', 3.21, 'Ett, två, tre, fyra, fem!'],
  ['18-fem-brickor', 1.19, 'Fem brickor!'],
  ['19-bollen-flog', 1.78, 'Oj! Bollen flög!'],
  ['20-i-hinken', 1.73, 'Plopp! Rakt i hinken.'],
  ['21-hor-du', 0.66, 'Hör du?'],
  ['22-klockan-ringer', 2.06, 'Klockan ringer! Ding, ding!'],
  ['23-en-gang-till', 1.95, 'En gång till? Sakta …'],
  ['24-den-roda-kulan', 1.45, 'Den röda kulan.'],
  ['25-den-gula-rutschkanan', 1.70, 'Den gula rutschkanan.'],
  ['26-brickornas-farger', 3.69, 'Röd, orange, gul, grön … blå!'],
  ['27-den-bla-bollen', 1.38, 'Och den blå bollen.'],
  ['28-vilken-rolig-bana', 1.99, 'Åh, vilken rolig bana!'],
  ['29-hej-da', 1.14, 'Då säger vi hej då.'],
  ['30-hej-da-brickorna', 1.01, 'Hej då, brickorna!'],
  ['31-hej-da-bollen', 1.02, 'Hej då, bollen!'],
  ['32-hej-da-kulan', 2.12, 'Och hej då, kulan! Vi ses!'],
];
// EN: engelska (?en i sidan, EN=1 i node): Shannys längder i rostdata-en.mjs (verktyg/rostdata.mjs ur en/rost.txt), 2026-12-23
export const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const ROST = EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
// extra luft (s) efter replik n (platsen i ROST) på engelska: 0,6 där Shanny är kortare än Malin (som 077)
export const LUFT = n => EN && ROST[n - 1][1] < ROST_SV[n - 1][1] ? 0.6 : 0;
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
// orden (whisper -ml 1 och tystnaderna, 2026-12-17)
// EN: "One, two, three, four, five!" och "Red, orange, yellow, green… blue!" (whisper dtw + silencedetect, 2026-12-23)
export const TAL = EN ? [0.05, 0.87, 1.62, 2.33, 2.95] : [0.06, 0.64, 1.29, 1.85, 2.50], FARG = EN ? [0.06, 0.81, 1.51, 2.18, 3.05] : [0.07, 0.78, 1.55, 2.25, 3.03];
const GLES = 1.1, GISS = 3.0;   // manus: GLES 1,1 s, gisspaus 3 s
const K = n => [`knack/knack-${n % 3 + 1}`, 0, 0.5];

const R = [
  { id: '01', d: 0.5 + L('01') + GLES, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [['glimt/glimt-1', 0, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda röda boken med kulan i siluett på pärmen', s: { vy: 'bord', parm: 0, kula: null, brickor: 'star', tilt: 1, boll: 'planka', bro: 0, kritan: null, glimt: [], siffror: 0 } },
  { id: '02', d: 2.2 + L('02') + GLES, plats: 'Uppslaget, kameran glider längs banan', malin: [M('02', 2.2)], ljud: [['prassel-tyg/prassel-tyg-1', 0, 0.6], ['pop/pop-1', 0.9, 0.5]], ljudtext: 'prassel-tyg, pop',
    bild: 'Pärmen slås upp, korten fälls upp. Kameran glider från rutschkanan till klockan: bäcken, brickorna, gungbrädan med bollen, hinken och klockan. Ingen kula än', s: { vy: 'hel', parm: 1 } },
  { id: '03', d: 0.3 + L('03') + GISS, plats: 'Rutschkanans topp, halvbild', malin: [M('03', 0.3)], ljud: [['krita-ritar/krita-ritar-1', 0, 0.5]], ljudtext: 'krita-ritar',
    bild: `Kritan ritar en cirkel på toppen (konturen i ett drag). **Gisspaus ${GISS} s**`, s: { vy: 'topp', kula: 'kontur', kritan: 'topp' } },
  { id: '04', d: 0.5 + L('04') + GLES, plats: 'Rutschkanans topp', malin: [M('04', 0.5)], ljud: [['glitter/glitter-1', 0, 0.5]], ljudtext: 'glitter',
    bild: 'Kulan fylls i inifrån **först** och glimtar, kritan flyger ut uppe till höger', s: { kula: 'topp', kritan: null, glimt: ['kula'] } },
  { id: '05', d: L('05') + GLES, plats: 'Rutschkanans topp', malin: [M('05', 0)], ljudtext: '–',
    bild: 'Kulan står stilla på toppen och vickar lite', s: { glimt: [] } },
  { id: '06', d: 0.8 + L('06') + 0.4, plats: 'Rutschkanans topp', malin: [M('06', 0.8)], ljud: [['knack/knack-1', 0.6, 0.3]], ljudtext: 'knack lågt',
    bild: 'Kritan kommer in från höger och nuddar kulan **först** (0,3 s), sedan *"Putt!"*', s: { kritan: 'putt' } },
  { id: '07', d: 0.6 + L('07') + 0.3, plats: 'Kameran glider med ner för rutschkanan', malin: [M('07', 0.6)], ljud: [['glid/glid-1', 0, 0.5], ['rull/rull-1', 0, 0.5, { langd: 3.3, fade: 0.3 }]], ljudtext: 'glid, rull',
    bild: 'Kulan rullar ner för rutschkanan, fortare nedåt. *"Wiii!"* när den är längst ner', s: { vy: 'rutsch', kula: 'mitt', kritan: null } },
  { id: '08', d: 1.4 + L('08') + 1.0, plats: 'Bäcken, halvbild', malin: [M('08', 1.4)], ljud: [['porl/porl-1', 0, 0.25, { langd: 5, fade: 1 }]], ljudtext: 'porl lågt',
    bild: 'Kulan rullar ut på gräset, saktar in och stannar en bit före vattnet **först**, vickar en gång. **Paus 1 s**', s: { vy: 'backen', kula: 'backen' } },
  { id: '09', d: L('09') + GLES, plats: 'Kulan och vattnet, närbild', malin: [M('09', 0)], ljud: [['porl/porl-1', 0, 0.25, { langd: 3.6, fade: 1 }]], ljudtext: 'porl lågt',
    bild: 'Kulan vid kanten, vattnet glittrar', s: { vy: 'nara' } },
  { id: '10', d: 0.3 + L('10') + GISS, plats: 'Bäcken, halvbild', malin: [M('10', 0.3)], ljud: [['krita-ritar/krita-ritar-2', 0, 0.5]], ljudtext: 'krita-ritar',
    bild: `Kritan ritar bron över vattnet: bågens kontur i ett drag och plankstrecken. **Gisspaus ${GISS} s**`, s: { vy: 'backen', bro: 'kontur', kritan: 'bro' } },
  { id: '11', d: 0.5 + L('11') + GLES, plats: 'Bäcken, halvbild', malin: [M('11', 0.5)], ljud: [['glitter/glitter-1', 0, 0.5], ['pop/pop-1', 0.3, 0.5]], ljudtext: 'glitter, pop',
    bild: 'Bron fylls i inifrån och fälls ner på plats **först**, glimtar', s: { bro: 1, glimt: ['bro'] } },
  { id: '12', d: 0.4 + L('12') + GLES, plats: 'Bäcken, halvbild', malin: [M('12', 0.4)], ljudtext: '–',
    bild: 'Kritan svajar ett tack och flyger ut uppe till höger', s: { glimt: [], kritan: 'ut' } },
  { id: '13', d: 0.8 + L('06') + 0.4, plats: 'Bäcken, halvbild', malin: [M('06', 0.8)], ljud: [['knack/knack-1', 0.6, 0.3]], ljudtext: 'knack lågt',
    bild: 'Kritan kommer tillbaka och nuddar kulan **först**, sedan *"Putt!"*', s: { kritan: 'putt2' } },
  { id: '14', d: 0.8 + L('13') + 0.6, plats: 'Kameran följer kulan över bron', malin: [M('13', 0.8)], ljud: [['rull/rull-1', 0, 0.5, { langd: 3.2, fade: 0.3 }], ['tra-knarr/tra-knarr-1', 0.5, 0.2]], ljudtext: 'rull, träknarr lågt',
    bild: 'Kulan rullar upp på bron, över bågen och ner på andra sidan', s: { vy: 'bron', kula: 'bron', kritan: null } },
  { id: '15', d: 0.4 + L('14') + GISS, plats: 'Brickorna, halvbild, kameran står still', malin: [M('14', 0.4)], ljud: [['rull/rull-1', 0, 0.45, { langd: 4.3, fade: 0.2 }]], ljudtext: 'rull',
    bild: `Kulan rullar mot den röda brickan. **Gisspaus ${GISS} s** medan den närmar sig`, s: { vy: 'brickor', kula: 'fore' } },
  { id: '16a', d: 1.0, plats: 'Brickorna, halvbild', ljud: [K(0), ['knack/knack-2', 0.3, 0.5], ['knack/knack-3', 0.6, 0.5]], ljudtext: 'knack (en per bricka)',
    bild: 'Kulan slår till den röda brickan och studsar tillbaka en aning. Brickorna välter en i taget, ca 0,3 s isär, ingen röst', s: { kula: 'vid', brickor: 'halv' } },
  { id: '16b', d: 1.0 + L('15') + GLES, plats: 'Brickorna, halvbild', malin: [M('15', 1.0)], ljud: [['knack/knack-1', 0, 0.5]], ljudtext: 'knack',
    bild: 'Den blå brickan lägger sig mot gungbrädan, alla fem lutar mot varandra. **Paus 1 s**, sedan repliken', s: { brickor: 'nere', tilt: 1 } },
  { id: '17', d: L('16') + 0.9, plats: 'Kameran åker tillbaka till den röda brickan', malin: [M('16', 0)], ljudtext: '–',
    bild: 'Den röda brickan i halvbild, de andra bakom', s: { vy: 'rakna' } },
  ...[0, 1, 2, 3, 4].map(i => ({ id: '18' + 'abcde'[i], d: i < 4 ? TAL[i + 1] - TAL[i] : L('17') - TAL[4] + 0.6, plats: 'Brickorna, en i taget',
    malin: i ? [] : [M('17', TAL[0])], ljud: [['xylofon/xylofon-' + 'cdefg'[i], i ? 0 : TAL[0], 0.45]], ljudtext: `xylofon ${'CDEFG'[i]}`,
    bild: `Bricka ${i + 1} glimtar på *"${['ett', 'två', 'tre', 'fyra', 'fem'][i]}"*, siffran ${i + 1} i krita ovanför`, s: { glimt: ['b' + i], siffror: i + 1 } })),
  { id: '19', d: L('18') + GLES, plats: 'Brickorna, halvbild', malin: [M('18', 0)], ljud: [['glitter/glitter-1', 0, 0.4]], ljudtext: 'glitter',
    bild: 'Alla fem glimtar, siffrorna tonar bort', s: { glimt: ['b0', 'b1', 'b2', 'b3', 'b4'], siffror: 5 } },
  { id: '20', d: 2.0 + L('19') + 1.0, plats: 'Gungbrädan och hinken, halvbild', malin: [M('19', 2.0)], ljud: [['klonk/klonk-1', 0, 0.6], ['boing/boing-1', 0.2, 0.4]], ljudtext: 'klonk, boing',
    bild: 'Gungbrädan har slagit ner, bollen flyger i en båge mot hinken. Bollen har landat **före** repliken. **Paus 1 s**', s: { vy: 'flyg', glimt: [], siffror: 0, tilt: -1, boll: 'luft' } },
  { id: '21', d: 0.4 + L('20') + GLES, plats: 'Hinken, halvbild', malin: [M('20', 0.4)], ljud: [['plopp/plopp-1', 0, 0.6]], ljudtext: 'plopp',
    bild: 'Bollen ner i hinken, bakom hinkens framkant', s: { vy: 'hink', boll: 'hink' } },
  { id: '22', d: 1.2 + L('21') + 0.6, plats: 'Hinken och klockan', malin: [M('21', 1.2)], ljud: [['ringklocka/ringklocka-1', 0.2, 0.5, { langd: 1.5, fade: 0.5 }]], ljudtext: 'ringklocka',
    bild: 'Hinken vickar till (6°) och stöter i ringklockan. Klockan ringer **först**', s: { vy: 'klocka', vick: 1 } },
  { id: '23', d: L('22') + GLES, plats: 'Klockan, närbild', malin: [M('22', 0)], ljud: [['ringklocka/ringklocka-1', 0, 0.4, { langd: 1.5, fade: 0.5 }]], ljudtext: 'ringklocka',
    bild: 'Klockan skakar ±4° och ringer', s: { vy: 'klocka2' } },
  { id: '24', d: 1.6 + L('23') + GLES, plats: 'Helbild', malin: [M('23', 1.6)], ljud: [['skrrrrt-kort/skrrrrt-kort-1', 0, 0.5]], ljudtext: 'skrrrrt (kritsvepet)',
    bild: 'Ett kritsvep över uppslaget (1,6 s) och allt står på sin plats igen: kulan på toppen, brickorna uppe, bollen på plankan', s: { vy: 'hel', vick: 0, svep: 1, kula: 'topp', brickor: 'star', tilt: 1, boll: 'planka' } },
  { id: '25', d: 0.8 + L('24') + 0.6, plats: 'Kameran lågt i sidled, följer kulan (halv fart)', malin: [M('24', 0.8)], ljud: [['rull/rull-1', 0, 0.3, { langd: 2.9, fade: 0.4 }]], ljudtext: 'rull lågt',
    bild: 'Kulan rullar sakta ner för rutschkanan och glimtar', s: { vy: 'rutsch', svep: 0, kula: 'mitt', glimt: ['kula'] } },
  { id: '26', d: 0.3 + L('25') + 0.8, plats: 'Rutschkanans fot', malin: [M('25', 0.3)], ljudtext: '–',
    bild: 'Rutschkanan glimtar när kulan lämnar den', s: { kula: 'fot', glimt: ['rutsch'] } },
  ...[0, 1, 2, 3, 4].map(i => ({ id: '27' + 'abcde'[i], d: i < 4 ? FARG[i + 1] - FARG[i] : L('26') - FARG[4] + 0.8, plats: 'Kameran lågt längs brickorna',
    malin: i ? [] : [M('26', FARG[0])], ljud: [['knack/knack-' + (i % 3 + 1), i ? 0 : FARG[0], 0.3]], ljudtext: 'knack lågt',
    bild: `Över bron och in i brickorna, som välter sakta. Bricka ${i + 1} glimtar på *"${['röd', 'orange', 'gul', 'grön', 'blå'][i]}"*`, s: { vy: 'farg', kula: 'vid', brickor: i < 4 ? 'halv' : 'nere', glimt: ['b' + i] } })),
  { id: '28', d: 0.9 + L('27') + GLES, plats: 'Gungbrädan och hinken', malin: [M('27', 0.9)], ljud: [['boing/boing-1', 0, 0.35], ['plopp/plopp-1', 0.8, 0.5]], ljudtext: 'boing, plopp',
    bild: 'Bollen flyger sakta och landar i hinken, glimtar', s: { vy: 'flyg', tilt: -1, boll: 'hink', glimt: ['boll'] } },
  { id: '29', d: 0.6 + L('28') + GLES, plats: 'Helbild', malin: [M('28', 0.6)], ljud: [['ringklocka/ringklocka-1', 0, 0.35, { langd: 0.8, fade: 0.4 }]], ljudtext: 'ringklocka kort',
    bild: 'Hela uppslaget, klockan ringer kort', s: { vy: 'hel', glimt: [], vick: 1 } },
  { id: '30', d: L('29') + GLES, plats: 'Kameran lugnt ut till hela banan', malin: [M('29', 0)], ljudtext: '–',
    bild: 'Hela banan, allt stilla', s: { vy: 'hel2', vick: 0 } },
  { id: '31', d: 0.3 + L('30') + GLES, plats: 'Helbild', malin: [M('30', 0.3)], ljud: [['glimt/glimt-1', 0, 0.35]], ljudtext: 'glimt',
    bild: 'Brickorna glimtar', s: { glimt: ['b0', 'b1', 'b2', 'b3', 'b4'] } },
  { id: '32', d: 0.3 + L('31') + GLES, plats: 'Helbild', malin: [M('31', 0.3)], ljud: [['glimt/glimt-1', 0, 0.35]], ljudtext: 'glimt',
    bild: 'Bollen glimtar i hinken', s: { glimt: ['boll'] } },
  { id: '33', d: 0.3 + L('32') + GLES, plats: 'Helbild', malin: [M('32', 0.3)], ljud: [['glimt/glimt-1', 0, 0.35]], ljudtext: 'glimt',
    bild: 'Kulan glimtar och vickar en gång', s: { glimt: ['kula'] } },
  { id: '34', d: 3.0, plats: 'Boken stängs (SLUTET)', ljud: [['prassel-tyg/prassel-tyg-1', 0, 0.6], ['landa-mjuk/landa-mjuk-1', 1.2, 0.6]], ljudtext: 'prassel-tyg, landa-mjuk',
    bild: 'Boken stängs', s: { vy: 'bord', parm: 0, glimt: [] } },
];
// s ärvs från raden före
let s0 = {}; for (const r of R) r.s = s0 = { ...s0, ...r.s };
export const RADER = R;
