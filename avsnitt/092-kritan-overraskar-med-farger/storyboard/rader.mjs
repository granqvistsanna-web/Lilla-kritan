// Storyboardens rader för 092 Kritan överraskar med färger (förlaga för filerna: 060). En stillbild per rad; bygg.mjs räknar
// starttiderna (summan av d), ritar stillbilderna ur scen.html, skriver storyboard.md, index.html och animatiken.
// d = radens längd i s. malin = [[replikens nr i ROST, s in i raden]]. ljud = [[fil under assets/ljud/effekter/ utan .m4a,
// s in i raden, volym (valfri, 0,7), längd (valfri)]]. vy = vad scen.html ska rita (se RAD där).
// Malins tagning 1 2026-12-17 (v4, grind 3 godkänd), längderna mätta ur filerna. 80–86 är de delade hmm-1…7 i roster/.
export const UPPSKATTAD = false;
export const ROST = [
  ['01-hej-titta', 2.94, 'Hej! Titta, kritan ritar.'],
  ['02-hej-kaninen', 2.66, 'Och där är kaninen! Hej, kaninen!'],
  ['03-vill-du-se', 2.04, 'Vill du också se vad kritan ritar?'],
  ['04-vi-tittar', 2.25, 'Ja! Vi tittar tillsammans.'],
  ['05-vad-blir-det', 1.00, 'Vad blir det?'],
  ['06-ett-apple', 1.22, 'Ett äpple!'],
  ['07-farg-applet', 1.67, 'Vilken färg blir äpplet?'],
  ['08-rod', 0.86, 'Röd!'],
  ['09-rott-apple', 1.43, 'Ett rött äpple!'],
  ['10-smaka', 1.35, 'Vill du smaka, kaninen?'],
  ['11-mums', 1.21, 'Mums!'],
  ['12-kritan-ritar-igen', 1.82, 'Kritan ritar igen.'],
  ['13-en-banan', 1.19, 'En banan!'],
  ['14-farg-bananen', 1.57, 'Vilken färg blir bananen?'],
  ['15-gul', 1.01, 'Gul!'],
  ['16-gul-banan', 1.48, 'En gul banan!'],
  ['17-bananen-vickar', 2.12, 'Oj! Bananen vickar!'],
  ['18-nagot-nytt', 2.16, 'Nu ritar kritan något nytt.'],
  ['19-en-groda', 1.54, 'En groda!'],
  ['20-farg-grodan', 1.66, 'Vilken färg blir grodan?'],
  ['21-gron', 0.94, 'Grön!'],
  ['22-gron-groda', 1.53, 'En grön groda!'],
  ['23-hopp-hopp', 2.44, 'Hopp, hopp! Och kaninen hoppar också!'],
  ['24-titta-igen', 1.97, 'Titta! Kritan ritar.'],
  ['25-en-morot', 0.82, 'En morot!'],
  ['26-farg-moroten', 2.20, 'Vilken färg blir moroten?'],
  ['27-orange', 0.90, 'Orange!'],
  ['28-orange-morot', 1.41, 'En orange morot!'],
  ['29-varsagod', 1.60, 'Varsågod, kaninen!'],
  ['30-tack-kritan', 0.91, 'Tack, kritan!'],
  ['31-knapra', 1.87, 'Knapra, knapra!'],
  ['32-kritan-ritar', 1.43, 'Kritan ritar …'],
  ['33-en-hink', 0.60, 'En hink!'],
  ['34-farg-hinken', 2.03, 'Vilken färg blir hinken?'],
  ['35-bla', 0.81, 'Blå!'],
  ['36-bla-hink', 1.26, 'En blå hink!'],
  ['37-dunk-dunk', 2.88, 'Dunk, dunk! Kaninen trummar på hinken.'],
  ['38-vad-nu', 1.52, 'Vad ritar kritan nu?'],
  ['39-en-glass', 0.89, 'En glass!'],
  ['40-farg-glassen', 1.83, 'Vilken färg blir glassen?'],
  ['41-rosa', 0.89, 'Rosa!'],
  ['42-rosa-glass', 1.48, 'En rosa glass!'],
  ['43-kall-och-god', 2.23, 'Mmm … kall och god.'],
  ['44-druvor', 1.05, 'Druvor!'],
  ['45-farg-druvorna', 1.72, 'Vilken färg blir druvorna?'],
  ['46-lila', 0.86, 'Lila!'],
  ['47-lila-druvor', 1.39, 'Lila druvor!'],
  ['48-en-tva-tre', 1.93, 'En, två, tre druvor!'],
  ['49-en-nalle', 1.08, 'En nalle!'],
  ['50-farg-nallen', 1.62, 'Vilken färg blir nallen?'],
  ['51-brun', 0.89, 'Brun!'],
  ['52-brun-nalle', 1.52, 'En brun nalle!'],
  ['53-som-kaninen', 2.59, 'Oj! Brun, precis som kaninen!'],
  ['54-kram', 1.61, 'En stor kram.'],
  ['55-ett-agg', 1.07, 'Ett ägg!'],
  ['56-farg-agget', 1.70, 'Vilken färg blir ägget?'],
  ['57-vit', 0.80, 'Vit!'],
  ['58-vitt-agg', 1.55, 'Ett vitt ägg!'],
  ['59-forsiktigt', 2.16, 'Försiktigt, försiktigt!'],
  ['60-minns-du', 2.81, 'Titta, så många färger! Minns du?'],
  ['61-vad-var-rott', 1.10, 'Vad var rött?'],
  ['62-vad-var-gult', 1.11, 'Vad var gult?'],
  ['63-vad-var-gront', 1.13, 'Vad var grönt?'],
  ['64-vad-var-orange', 1.26, 'Vad var orange?'],
  ['65-vad-var-blatt', 1.08, 'Vad var blått?'],
  ['66-vad-var-rosa', 1.07, 'Vad var rosa?'],
  ['67-vad-var-lila', 1.05, 'Vad var lila?'],
  ['68-vad-var-brunt', 1.20, 'Vad var brunt?'],
  ['69-vad-var-vitt', 1.04, 'Vad var vitt?'],
  ['70-en-sista-sak', 3.90, 'Nu ritar kritan en sista sak. En stor båge …'],
  ['71-vilken-farg', 1.51, 'Vilken färg blir den?'],
  ['72-alla-farger', 1.30, 'Alla färger!'],
  ['73-en-regnbage', 1.47, 'En regnbåge!'],
  ['74-tack-kritan-2', 2.16, 'Tack, kritan! Vad fint.'],
  ['75-manga-farger', 2.21, 'Åh, vad många fina färger!'],
  ['76-ska-du-rita', 2.42, 'Vad sa du, kaninen? Ska du rita också?'],
  ['77-bra-ide', 1.48, 'Ja, bra idé!'],
  ['78-hej-da', 1.26, 'Då säger vi hej då.'],
  ['79-hej-da-kaninen', 3.19, 'Hej då, kritan! Och hej då, kaninen! Vi ses!'],
  ['../hmm-1', 0.70, 'Hmm …'],
  ['../hmm-2', 1.88, 'Hmm …'],
  ['../hmm-3', 1.46, 'Hmm …'],
  ['../hmm-4', 1.96, 'Hmm …'],
  ['../hmm-5', 2.24, 'Hmm …'],
  ['../hmm-6', 0.95, 'Hmm …'],
  ['../hmm-7', 0.60, 'Hmm …'],];
export const L = n => ROST[n - 1][1];
export const ORD = {};
const GLES = 0.6;      // extra luft efter varje replik (format/bilderbok.md: glest tempo)
const SVAR = 1.4;      // kaninens svar i pausen efter Malin
const VAD = 3.0, FARG = 4.0;   // gisspauserna: vad det blir, vilken färg
const NY = (n, o, v = 0.8) => ['kanin-ny/kanin-ny-' + n, o, v];
const BADD = Array.from({ length: 12 }, (_, i) => ['../musik/abc-bad-lang', i * 62.39, 0.22]);   // bädden lågt under allt (läggs i första raden)

// Färgerna i ordning. in = inledningens replik (null = ingen), namn/fraga/ord/sak = replikerna, reakt = reaktionens repliker,
// ljud = sakens ljud i reaktionen, kanin = kaninens svar efter namnet, hmm = vilken hmm (80–86).
export const FARGER = [
  { id: 'rod', farg: 'röd', hex: '#D9412B', sak: 'applet', in: null, namn: 6, fraga: 7, ord: 8, sakord: 9, reakt: [10, 11], hmm: 80,
    ljud: [['nom/nom-1', 'efter:10'], NY('mmm-1', 'efter:11')], kanin: 'fortjust-1', text: 'kaninen tar en tugga ur äpplet' },
  { id: 'gul', farg: 'gul', hex: '#F2C230', sak: 'banan', in: 12, namn: 13, fraga: 14, ord: 15, sakord: 16, reakt: [17], hmm: 81,
    ljud: [['vick/vick-1', 0.2], NY('fniss-1', 1.6)], kanin: 'fortjust-2', text: 'bananen vickar på papperet' },
  { id: 'gron', farg: 'grön', hex: '#5E9E3A', sak: 'groda', in: 18, namn: 19, fraga: 20, ord: 21, sakord: 22, reakt: [23], hmm: 82,
    ljud: [['kvak/kvak-1', 0.1], ['hopp-mjuk/hopp-mjuk-1', 0.45, 0.5], ['hopp-mjuk/hopp-mjuk-2', 0.85, 0.5], NY('jippi-1', 'efter:23')], kanin: 'fortjust-1', text: 'grodan hoppar ner på golvet, kaninen hoppar efter' },
  { id: 'orange', farg: 'orange', hex: '#EE8A2B', sak: 'morot', in: 24, namn: 25, fraga: 26, ord: 27, sakord: 28, reakt: [29, 30, 31], hmm: 83,
    ljud: [['kanin-tack/kanin-tack-1', 'efter:29'], ['knaper-morot/knaper-morot-1', 'efter:30']], kanin: 'fortjust-2', text: 'moroten glider till kaninens tass: varsågod, tack, knapra' },
  { id: 'bla', farg: 'blå', hex: '#3C86D0', sak: 'hink', in: 32, namn: 33, fraga: 34, ord: 35, sakord: 36, reakt: [37], hmm: 84,
    ljud: [['hink-dunk/hink-dunk-1', 0.55], ['hink-dunk/hink-dunk-1', 0.95], NY('fniss-3', 'efter:37')], kanin: 'fortjust-1', text: 'kaninen trummar två gånger på hinken' },
  { id: 'rosa', farg: 'rosa', hex: '#EE7FA6', sak: 'glass', in: 38, namn: 39, fraga: 40, ord: 41, sakord: 42, reakt: [43], hmm: 85,
    ljud: [['slick/slick-1', 0.7], NY('mmm-2', 'efter:43')], kanin: 'fortjust-2', text: 'kaninen smakar på glassen, blundar av njutning' },
  { id: 'lila', farg: 'lila', hex: '#8A55B5', sak: 'druvor', in: 12, namn: 44, fraga: 45, ord: 46, sakord: 47, reakt: [48], hmm: 86,
    ljud: [['plopp/plopp-1', 0.85], ['plopp/plopp-1', 1.35], ['plopp/plopp-1', 1.85]], kanin: 'fortjust-1', text: 'tre druvor lyser upp en i taget, klistermärken 1–2–3' },
  { id: 'brun', farg: 'brun', hex: '#9A6237', sak: 'nalle', in: 24, namn: 49, fraga: 50, ord: 51, sakord: 52, reakt: [53, 54], hmm: 80,
    ljud: [NY('fniss-2', 'efter:53'), ['kanin-gullig/kanin-gullig-4', 'efter:54']], kanin: 'fortjust-2', text: 'kaninen kramar nallen (nya posen)' },
  { id: 'vit', farg: 'vit', hex: '#FFFFFF', sak: 'agg', in: 18, namn: 55, fraga: 56, ord: 57, sakord: 58, reakt: [59], hmm: 81,
    ljud: [['tass-klapp/tass-klapp-1', 0.5, 0.5], ['tass-klapp/tass-klapp-2', 1.0, 0.5], NY('fniss-1', 'efter:59')], kanin: 'fortjust-1', text: 'kaninen klappar ägget försiktigt' },
];

// reaktionsraden: rörelsen först (0,8 s), sedan replikerna med luft emellan; 'efter:N' = ljudet direkt efter replik N
function reaktion(f) {
  let s = 0.8; const malin = [], at = {};
  for (const n of f.reakt) { malin.push([n, s]); at[n] = s + L(n); s += L(n) + GLES + 0.4; }
  const ljud = f.ljud.map(([fil, o, v]) => [fil, typeof o === 'string' ? (o.startsWith('efter:') ? at[+o.slice(6)] + 0.1 : null) : o, v]).filter(l => l[1] !== null);
  return { malin, ljud, d: s + 0.4 };
}

export const RADER = [
  { id: '00', vy: 'titel', d: 8.7, plats: 'Sångintrot och titelkortet', bild: 'Sångintrot (8,7 s, hela jingeln) och titelkortet *Kritan överraskar med färger*', ljudtext: 'jingeln (inte med i animatiken)', ansikte: '–' },
  { id: '01', vy: 'hej-papper', d: 0.5 + L(1) + GLES, plats: 'Vardagsrummet, helbild', malin: [[1, 0.5]], ljud: [...BADD, ['hemmaljud/hemmaljud-1', 0, 0.12, 600]],
    bild: 'Vardagsrummet: det stora ritpapperet tejpat på den blå väggen, kritan kommer in uppe till höger', ljudtext: 'bädden, rummet', ansikte: '–' },
  { id: '02', vy: 'hej-kanin', d: 1.4 + L(2) + SVAR, plats: 'Helbild', malin: [[2, 1.4]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.3, 0.5], ['hopp-mjuk/hopp-mjuk-4', 0.8, 0.5], NY('hej-1', 1.5 + L(2))],
    bild: 'Kaninen skuttar in från vänster och ställer sig framför papperet, vinkar till oss', ljudtext: '`kanin-ny-hej-1`', ansikte: 'jätteglad' },
  { id: '03', vy: 'hej-nara', d: 0.3 + L(3) + SVAR + L(4) + GLES, plats: 'Närbild', malin: [[3, 0.3], [4, 0.3 + L(3) + SVAR]], ljud: [NY('ja-1', 0.4 + L(3))],
    bild: 'Kaninen nickar: ja! och vänder sig mot papperet', ljudtext: '`kanin-ny-ja-1`', ansikte: 'glad' },
];

for (const f of FARGER) {
  const r = reaktion(f), P = `${f.farg}: `;
  if (f.in) RADER.push({ id: f.id + '-a', vy: 'in', f: f.id, d: 0.4 + L(f.in) + GLES, plats: 'Helbild', malin: [[f.in, 0.4]],
    bild: P + 'kaninen tittar mot papperet, kritan kommer in', ljudtext: '–', ansikte: 'nyfiken' });
  RADER.push(
    { id: f.id + '-b', vy: 'ritar', f: f.id, d: 4.6, plats: 'Detalj: papperet', malin: [[f.hmm, 1.6]], ljud: [['krita-ritar/krita-ritar-' + (1 + FARGER.indexOf(f) % 8), 0.1, 1.0, 4.3]],
      bild: P + 'kritan ritar konturen i ett drag och sedan detaljstrecken (neutral linje)', ljudtext: 'kritan ritar', ansikte: '–' },
    { id: f.id + '-c', vy: 'vanta', f: f.id, d: L(5) + VAD, plats: 'Detalj, kryper in', malin: [[5, 0]],
      bild: P + 'konturen klar, kritan svajar på väntplatsen. **Gisspaus 3 s**', ljudtext: 'bara bädden', ansikte: '–' },
    { id: f.id + '-d', vy: 'namn', f: f.id, d: 0.2 + L(f.namn) + SVAR, plats: 'Närbild kaninen', malin: [[f.namn, 0.2]], ljud: [NY(f.kanin, 0.3 + L(f.namn))],
      bild: P + 'kaninen ser vad det är och blir glad (reaktionsslag)', ljudtext: '`kanin-ny-' + f.kanin + '`', ansikte: 'förtjust' },
    { id: f.id + '-e', vy: 'fraga', f: f.id, d: L(f.fraga) + FARG, plats: 'Detalj: papperet', malin: [[f.fraga, 0]],
      bild: P + 'konturen, kritan svajar. **Gisspaus 4 s**', ljudtext: 'bara bädden', ansikte: '–' },
    { id: f.id + '-f', vy: 'fyll', f: f.id, d: 0.9 + L(f.ord) + 0.3 + L(f.sakord) + GLES, plats: 'Detalj', malin: [[f.ord, 0.9], [f.sakord, 1.2 + L(f.ord)]],
      ljud: [['pling/pling-1', 0.1, 1.0], ['klistra/klistra-1', 0.9]],
      bild: P + 'bilden fylls i inifrån, gnistor; färgklicken slås upp som klistermärke på färgordet', ljudtext: '`pling`, `klistra`', ansikte: '–' },
    { id: f.id + '-g', vy: 'reakt', f: f.id, d: r.d, plats: 'Halvnära kaninen och saken', malin: r.malin, ljud: r.ljud,
      bild: P + f.text, ljudtext: f.ljud.map(l => '`' + l[0].split('/')[1] + '`').join(', '), ansikte: 'glad' },
    { id: f.id + '-h', vy: 'blad', f: f.id, d: 1.6, plats: 'Helbild', ljud: [['ritsch/ritsch-1', 0.6]],
      bild: P + 'klicken flyger upp i raden, bladet rivs av och ett nytt blad är under', ljudtext: '`ritsch`', ansikte: 'glad' });
}

// Minns du?
RADER.push({ id: 'm0', vy: 'minns', d: 0.4 + L(60) + GLES, plats: 'Klistermärkesraden', malin: [[60, 0.4]], bild: 'Kameran går upp till raden med nio färgklickar', ljudtext: '–', ansikte: '–' });
FARGER.forEach((f, i) => RADER.push({ id: 'm-' + f.id, vy: 'minns-sak', f: f.id, d: L(61 + i) + VAD + L(f.sakord) + 0.5, plats: 'Klicken → saken',
  malin: [[61 + i, 0], [f.sakord, L(61 + i) + VAD]], ljud: [['pling/pling-2', L(61 + i) + VAD - 0.1, 0.6]],
  bild: `${f.farg}: klicken lyser i raden, paus 3 s, sedan saken i närbild`, ljudtext: '`pling`', ansikte: '–' }));

// Regnbågen
RADER.push(
  { id: 'r1', vy: 'regn-ritar', d: 0.3 + L(70) + 1.4, plats: 'Detalj: papperet', malin: [[70, 0.3]], ljud: [['krita-ritar/krita-ritar-3', 0.2, 1.0, L(70) + 1.2]],
    bild: 'Kritan ritar en stor båge, fem band', ljudtext: 'kritan ritar', ansikte: '–' },
  { id: 'r2', vy: 'regn-vanta', d: L(71) + FARG, plats: 'Detalj', malin: [[71, 0]], bild: 'Bågen klar, kritan svajar. **Gisspaus 4 s**', ljudtext: 'bädden', ansikte: '–' },
  { id: 'r3', vy: 'regn-fyll', d: 0.8 + L(72) + 0.2 + L(73) + SVAR, plats: 'Detalj → helbild', malin: [[72, 0.8], [73, 1.0 + L(72)]],
    ljud: [['glitter/glitter-1', 0.1, 0.9], NY('jippi-2', 1.1 + L(72) + L(73))], bild: 'Bandet fylls ett i taget från vänster, glitter; kaninen hoppar jätteglad', ljudtext: '`glitter`, `kanin-ny-jippi-2`', ansikte: 'jätteglad' },
  { id: 'r4', vy: 'regn-tack', d: 0.3 + L(74) + GLES, plats: 'Halvnära', malin: [[74, 0.3]], bild: 'Kaninen vinkar till kritan som flyger ut', ljudtext: '–', ansikte: 'glad' });

// Hej då
RADER.push(
  { id: 'h1', vy: 'alla', d: 0.4 + L(75) + GLES, plats: 'Helbild, alla saker', malin: [[75, 0.4]], bild: 'Alla nio saker runt kaninen, regnbågen på papperet', ljudtext: '–', ansikte: 'glad' },
  { id: 'h2', vy: 'hejda-nara', d: 0.3 + L(76) + SVAR + L(77) + GLES, plats: 'Närbild', malin: [[76, 0.3], [77, 0.3 + L(76) + SVAR]], ljud: [NY('ja-2', 0.4 + L(76))],
    bild: 'Kaninen nickar: ja, rita också!', ljudtext: '`kanin-ny-ja-2`', ansikte: 'glad' },
  { id: 'h3', vy: 'hejda', d: 0.3 + L(78) + 0.3 + L(79) + SVAR + 1.2, plats: 'Helbild → kritirisen', malin: [[78, 0.3], [79, 0.6 + L(78)]], ljud: [['kanin-gullig/kanin-hejda-1', 0.7 + L(78) + L(79)]],
    bild: 'Kaninen vinkar hej då, kritirisen sluts runt kaninen', ljudtext: '`kanin-hejda-1`', ansikte: 'jätteglad' });
