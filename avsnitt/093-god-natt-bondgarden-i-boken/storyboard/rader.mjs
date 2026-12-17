// 093 God natt, bondgården i boken: storyboardens rader (grind 5), en stillbild per rad i manus.md (01–31), där kritan släcker ett ljus
// i två bilder (kritan vid lampan, sedan släckt) och räkningen (25) i fem. Ett uppslag, inga sidvändningar, kameran glider mellan fem stopp.
// d = bildens längd i s. malin = [[replikens nr i ROST, s in i bilden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a (eller ett namn i SPEC
// i bygg.mjs), s in, vol 0–1, { langd, fade }]]. Ljuden är förslagen i grind 4 (ljud-effekter.md, A-valen). s = bokens läge (scen.js), ärvs från raden före.
export const TITEL = 'God natt, bondgården i boken';
export const ROSTMAPP = 'god-natt-bondgarden-i-boken';
export const UPPSKATTAD = false;
export const MATTA = ['syrsor/syrsor-1', 0.16];   // nattmattan från rad 03 (A, 142 s, är inte nedladdad än: syrsor-1 i loop så länge)
// Malins repliker: [fil, längd i s, text], uppmätta med ffprobe (v4, tagning 1, 23 och 29 ur tagning 2, godkänd av Sanna 2026-12-17). 08 används fyra gånger
export const ROST = [
  ['01-en-bok', 1.16, 'En bok!'],
  ['02-kvall-pa-garden', 2.58, 'Titta, det är kväll på bondgården.'],
  ['03-solen-gar-ner', 3.40, 'Solen går ner. Nu ska alla på gården sova.'],
  ['04-kritan-hjalper', 2.19, 'Kritan hjälper till att säga god natt.'],
  ['05-hor-du-brum', 2.36, 'Hör du? Brum, brum …'],
  ['06-traktorn-kor-hem', 2.46, 'Där är traktorn. Traktorn kör hem.'],
  ['07-motorn-tyst', 2.91, 'Traktorn stannar. Nu är motorn tyst.'],
  ['08-kritan-slacker', 2.36, 'Kritan släcker lampan. Klick.'],
  ['09-god-natt-traktorn', 1.22, 'God natt, traktorn.'],
  ['10-hej-kon', 1.88, 'Där är kon. Hej, kon.'],
  ['11-kon-gaspar', 3.18, 'Oj, vad kon gäspar. Kon är trött.'],
  ['12-kon-lagger-sig', 1.67, 'Kon lägger sig i halmen.'],
  ['13-god-natt-kon', 1.92, 'God natt, kon. Sov gott.'],
  ['14-hej-grisen', 2.11, 'Och där är grisen. Hej, grisen.'],
  ['15-grisen-boll', 3.22, 'Grisen rullar ihop sig i höet. Som en liten boll.'],
  ['16-god-natt-grisen', 2.04, 'God natt, grisen. Sov gott.'],
  ['17-hej-lammet', 2.16, 'Och där är lammet. Hej, lammet.'],
  ['18-lammet-gaspar', 2.79, 'Lammet gäspar. Ett litet gäsp.'],
  ['19-bredvid-kon', 3.13, 'Lammet vill sova bredvid kon. Så mysigt.'],
  ['20-god-natt-lammet', 2.02, 'God natt, lammet. Sov gott.'],
  ['21-bara-ladugarden', 1.99, 'Nu är det bara ladugården kvar.'],
  ['22-sista-lampan', 2.86, 'Kritan släcker den sista lampan. Klick.'],
  ['23-god-natt-ladugarden', 2.11, 'God natt, ladugården.'],
  ['24-titta-stjarnorna', 2.01, 'Titta, stjärnorna lyser.'],
  ['25-fem-stjarnor', 4.52, 'En, två, tre, fyra, fem. Fem stjärnor!'],
  ['26-en-for-var', 2.49, 'En stjärna för var och en som sover.'],
  ['27-alla-sover', 1.92, 'Nu sover alla på gården.'],
  ['28-manen-lyser', 2.35, 'Och månen lyser hela natten.'],
  ['29-god-natt-garden', 1.30, 'God natt, gården.'],
  ['30-sov-gott', 1.00, 'Sov gott.'],
];
export const N = nr => ROST.findIndex(r => r[0].startsWith(nr + '-')) + 1;
export const L = nr => ROST[N(nr) - 1][1];
const M = (nr, s) => [N(nr), s];
// orden (whisper -ml 1, 2026-12-17): "En, två, tre, fyra, fem" 0,07 0,69 1,04 1,62 2,31
export const TAL = [0.07, 0.69, 1.04, 1.62, 2.31];
const GLES = 1.7, GLID = 4.0, VILA = 20;   // GLES som 075; glidningen mellan stoppen; vilan efter varje god natt (manus 15–20 s, 25–30 s för 10 min)
const KLICK = ['lampa-klick/lampa-klick-1', 0, 0.5], TINDRA = ['tindra/tindra-2', 0.2, 0.4];
// ett ljus släcks i tre bilder: kritan färgar skenet (lampan tänd), klick och repliken 08, stjärnan och god natt
const slack = ([ia, ib, id], vad, plats, tand, nr, natt, stg, rep = '08', bild = '') => [
  { id: ia, d: 1.8, plats, ljud: [['glimt/glimt-2', 0, 0.25]], ljudtext: 'glimt (kritan flyger in)',
    bild: `Kritan kommer in uppe till höger och färgar ${vad} nattblått inifrån och ut (1,5 s)`, s: { kritan: plats.k } },
  { id: ib, d: 0.6 + L(rep) + 1.2, plats, malin: [M(rep, 0.6)], ljud: [KLICK], ljudtext: 'lampa-klick',
    bild: `Skenet är släckt **först**, sedan repliken. Kritan svajar och flyger ut`, s: { tand, kritan: plats.k } },
  { id, d: 1.0 + L(nr) + GLES, plats, malin: [M(nr, 1.0)], ljud: [TINDRA], ljudtext: 'tindra',
    bild: `Stjärna ${stg} tänds på himlen och himlen blir ett steg mörkare (steg ${stg})${bild}`, s: { steg: stg, kritan: null } },
];
const vila = (id, d, ljud = [], ljudtext = 'syrsor', bild = 'De som sover andas långsamt, zzz flyter upp, kameran driver några pixlar') =>
  ({ id: id + 'v', d, plats: 'Vila, nästan stilla', ljud, ljudtext, bild: `**Vila ${d} s, ingen replik.** ${bild}`, s: { zzz: 1 } });
const P = (namn, k) => Object.assign(new String(namn), { k });   // platsens text och var kritan släcker
export const RADER = [
  // ---- öppningen ----
  { id: '01', d: 2.0, plats: 'Skrivbordet, helbild', malin: [M('01', 0.5)], ljud: [['glimt/glimt-1', 0.1, 0.4]], ljudtext: 'glimt, musik E',
    bild: 'Den stängda nattblå boken med månen i siluett på pärmen', s: { vy: 'bord', parm: 0, steg: 0, sol: 0.15, manen: 0, tand: ['ko', 'gris', 'lamm', 'f'], traktor: 0, sover: [], zzz: 0, siffror: 0, kritan: null } },
  { id: '02', d: 1.7 + L('02') + GLES, plats: 'Uppslaget, kameran glider in', malin: [M('02', 1.7)],
    ljud: [['prassel-tyg/prassel-tyg-1', 0, 0.5], ['pop/pop-1', 1.2, 0.4], ['fagelkvitter/fagelkvitter-1', 0.5, 0.12, { langd: 9, fade: 4 }]], ljudtext: 'prassel-tyg, pop, fågelkvitter lågt',
    bild: 'Pärmen slås upp, korten fälls upp i varmt kvällsljus: ladugården, kon, grisen, lammet och tre lyktor som lyser. Solen står lågt', s: { vy: 'hel', parm: 1 } },
  { id: '03', d: 2.0 + L('03') + GLES, plats: 'Helbild, himlen', malin: [M('03', 2.0)], ljud: [], ljudtext: 'fågelkvitter tonar ut, syrsor tonar in',
    bild: 'Solen sjunker bakom kullen **först**, sedan repliken', s: { sol: 0.5 } },
  { id: '04', d: 1.5 + L('04') + GLES, plats: 'Helbild', malin: [M('04', 1.5)], ljud: [['glimt/glimt-2', 0.2, 0.4]], ljudtext: 'glimt',
    bild: 'Solen är borta, månen syns. Kritan flyger in, svajar mitt i uppslaget och flyger ut', s: { sol: null, manen: 1, kritan: 'mitt' } },
  // ---- stopp 1 · traktorn ----
  { id: '05', d: GLID + 1.5 + L('05') + 1.2, plats: 'Kameran glider till vänster', malin: [M('05', GLID + 1.5)], ljud: [['tuff-tuff/tuff-tuff-1', GLID, 0.22, { langd: 5.3, fade: 0.6 }]], ljudtext: 'traktormotor långt bort',
    bild: `Glidningen (${GLID} s, bara syrsor). Vägen vid trädet är tom. Motorljudet långt bort **först**`, s: { vy: 'trakt', kritan: null } },
  { id: '06', d: 2.2 + L('06') + GLES, plats: 'Traktorn kör in, halvbild', malin: [M('06', 2.2)], ljud: [['tuff-tuff/tuff-tuff-2', 0, 0.35, { langd: 6.6, fade: 0.5 }]], ljudtext: 'traktormotor',
    bild: 'Traktorn kör in från vänster längs kullen i gångfart, strålkastarna lyser', s: { traktor: 'in', tand: ['t', 'ko', 'gris', 'lamm', 'f'] } },
  { id: '07', d: 2.4 + L('07') + GLES, plats: 'Traktorn vid trädet', malin: [M('07', 2.4)], ljud: [['MOTORSTOPP', 0, 0.4]], ljudtext: 'motorn saktar och tystnar',
    bild: 'Traktorn stannar, motorn tystnar **först** och traktorn sjunker 2 px som när den vilar', s: { traktor: 1 } },
  ...slack(['08', '08b', '09'], 'strålkastarna', P('Traktorns lampor', 't'), ['ko', 'gris', 'lamm', 'f'], '09', 'traktorn', 1),
  vila('09', 15, [], 'syrsor', 'Traktorn står mörk under trädet, månen lyser'),
  // ---- stopp 2 · kon ----
  { id: '10', d: GLID + 1.4 + L('10') + GLES, plats: 'Kameran glider till kon och stallampan', malin: [M('10', GLID + 1.4)], ljud: [['mu/mu-15', GLID, 0.35]], ljudtext: 'mu lågt',
    bild: `Glidningen (${GLID} s). Kon står i halmen bredvid sin lykta och säger mu lågt **först**`, s: { vy: 'ko', zzz: 0 } },
  { id: '11', d: 1.8 + L('11') + GLES, plats: 'Kon, halvbild', malin: [M('11', 1.8)], ljud: [['GASP_KO', 0.2, 0.45]], ljudtext: 'gäspning (lägre)',
    bild: 'Kon gäspar stort (O-mun) **först**', s: {} },
  { id: '12', d: 2.0 + L('12') + GLES, plats: 'Kon, halvbild', malin: [M('12', 2.0)], ljud: [['prassel-ho/prassel-ho-1', 0.3, 0.3]], ljudtext: 'prassel-ho lågt',
    bild: 'Kon lägger sig långsamt på sidan i halmen och blundar **först**', s: { sover: ['ko'] } },
  ...slack(['13a', '13b', '13'], 'stallampans sken', P('Kon och lyktan', 'ko'), ['gris', 'lamm', 'f'], '13', 'kon', 2),
  vila('13', VILA, [], 'syrsor', 'Kon andas långsamt, zzz flyter upp'),
  // ---- stopp 3 · grisen ----
  { id: '14', d: GLID + 1.4 + L('14') + GLES, plats: 'Kameran glider till grisen och tråget', malin: [M('14', GLID + 1.4)], ljud: [['noff-sot/noff-sot-1', GLID, 0.3]], ljudtext: 'nöff lågt',
    bild: `Glidningen (${GLID} s). Grisen står i höet vid sin lykta och nöffar lågt **först**`, s: { vy: 'gris', zzz: 0 } },
  { id: '15', d: 2.0 + L('15') + GLES, plats: 'Grisen, halvbild', malin: [M('15', 2.0)], ljud: [['prassel-gras/prassel-gras-1', 0.3, 0.3]], ljudtext: 'prassel-gras lågt',
    bild: 'Grisen lägger sig och drar ihop sig till en rund boll, svansen sist **först**', s: { sover: ['ko', 'gris'] } },
  ...slack(['16a', '16b', '16'], 'lampans sken', P('Grisen och lyktan', 'gris'), ['lamm', 'f'], '16', 'grisen', 3),
  vila('16', VILA, [['snark-pip/snark-pip-1', 3, 0.2], ['snark-pip/snark-pip-1', 11, 0.2]], 'grissnark lågt, syrsor', 'Grisen snarkar lågt, kon och grisen andas'),
  // ---- stopp 4 · lammet ----
  { id: '17', d: GLID + 1.2 + L('17') + GLES, plats: 'Kameran glider till staketet och lyktan', malin: [M('17', GLID + 1.2)], ljud: [['ba-gullig/ba-gullig-1', GLID, 0.3]], ljudtext: 'bä lågt',
    bild: `Glidningen (${GLID} s). Lammet står vid staketet bredvid sin lykta och bräker lågt **först**`, s: { vy: 'lamm', zzz: 0 } },
  { id: '18', d: 1.6 + L('18') + GLES, plats: 'Lammet, halvbild', malin: [M('18', 1.6)], ljud: [['GASP_LAMM', 0.2, 0.4]], ljudtext: 'gäspning (ljusare, kort)',
    bild: 'Lammet gäspar ett litet gäsp **först**', s: {} },
  { id: '19', d: 3.4 + L('19') + GLES, plats: 'Kameran följer lammet till kon', malin: [M('19', 3.4)], ljud: [['lamm-aah/lamm-aah-1', 2.6, 0.3]], ljudtext: 'små steg, lamm-aah',
    bild: 'Lammet går i små steg till kon, inga hopp, och lägger sig tätt intill henne **först**. Kon öppnar ena ögat och blundar igen', s: { vy: 'lammko', sover: ['ko', 'gris', 'lamm'] } },
  ...slack(['20a', '20b', '20'], 'lyktans sken', P('Kon, lammet och lammets lykta', 'lamm'), ['f'], '20', 'lammet', 4).map((r, i) => i ? r : { ...r, s: { ...r.s, vy: 'lykta' } }),
  vila('20', VILA, [['uggla/uggla-1', 8, 0.18]], 'syrsor, uggla långt bort', 'Kon och lammet andas tätt intill varandra'),
  // ---- stopp 5 · ladugården ----
  { id: '21', d: GLID + 0.6 + L('21') + GLES, plats: 'Kameran glider till ladugården', malin: [M('21', GLID + 0.6)], ljudtext: '–',
    bild: `Glidningen (${GLID} s). Ladugårdens runda fönster är det sista ljuset`, s: { vy: 'lad', zzz: 0 } },
  ...slack(['22', '22b', '23'], 'fönstret', P('Ladugården', 'f'), [], '23', 'ladugården', 5, '22', '. Nattblå, inte svart. Bara månen lyser nu'),
  // ---- stjärnorna ----
  { id: '24', d: GLID + 0.4 + L('24') + 1.4, plats: 'Kameran glider ut till helbild', malin: [M('24', GLID + 0.4)], ljudtext: 'syrsor',
    bild: 'Hela gården sover: traktorn, kon och lammet, grisen, den mörka ladugården. Fem stjärnor i en båge, månen', s: { vy: 'hel' } },
  ...TAL.map((t, i) => ({ id: '25' + 'abcde'[i], d: i < 4 ? TAL[i + 1] - t + (i ? 0 : 0.3 + t) : L('25') - t + GLES,
    plats: 'Himlen, stjärnorna', malin: i ? [] : [M('25', 0.3)], ljud: [['pop/pop-2', i ? 0 : 0.3 + t, 0.35]], ljudtext: 'pop (en per siffra)',
    bild: i < 4 ? `Stjärna ${i + 1} glimtar på *"${['en', 'två', 'tre', 'fyra'][i]}"*, siffran ${i + 1} som klistermärke under` : 'Stjärna 5 glimtar på *"fem"*, alla fem siffrorna', s: { vy: 'himlen', siffror: i + 1 } })),
  { id: '26', d: 0.3 + L('26') + GLES, plats: 'Helbild', malin: [M('26', 0.3)], ljudtext: '–',
    bild: 'Stjärnorna tindrar långsamt, siffrorna tonar bort', s: { vy: 'hel', siffror: 0 } },
  { id: '27', d: 3.0 + L('27') + GLES, plats: 'Kameran glider över de sovande', malin: [M('27', 3.0)], ljudtext: '–',
    bild: 'Långsam glidning över kon, lammet och grisen som sover', s: { vy: 'sovande', zzz: 1 } },
  { id: '28', d: 1.3 + L('28') + GLES, plats: 'Helbild, månen', malin: [M('28', 1.3)], ljud: [['tindra/tindra-1', 0.3, 0.35]], ljudtext: 'tindra',
    bild: 'Månen lyser upp lite **först**', s: { vy: 'hel', zzz: 0, manen: 'lyser' } },
  { id: '29', d: 0.5 + L('29') + GLES, plats: 'Helbild, stilla', malin: [M('29', 0.5)], ljudtext: '–', bild: 'Allt stilla', s: {} },
  { id: '30', d: 0.3 + L('30') + 2.0, plats: 'Helbild, stilla', malin: [M('30', 0.3)], ljudtext: '–', bild: 'Allt stilla', s: {} },
  vila('30', 25, [['uggla/uggla-1', 10, 0.15]], 'syrsor, uggla', 'Bara nattljud. Alla sover, månen lyser'),
  { id: '31', d: 3.1, plats: 'Boken stängs', ljud: [['prassel-tyg/prassel-tyg-1', 0.8, 0.5], ['landa-mjuk/landa-mjuk-1', 1.3, 0.35]], ljudtext: 'prassel-tyg, landa-mjuk, musik E',   // grind 6: bokens vanliga slut (SLUTET, 3,05 s), sedan prenumerera-kortet
    bild: 'Kameran glider ut, korten fälls ner, pärmen stängs, kritirisen. Ingen figur skuttar ut', s: { vy: 'bord', parm: 0, zzz: 0 } },
];
for (const r of RADER) r.plats = String(r.plats);
// arv: varje rad tar det förra lägets värden och ändrar bara sina egna
for (let i = 0, f = {}; i < RADER.length; i++) { RADER[i].s = f = { ...f, ...RADER[i].s }; }
