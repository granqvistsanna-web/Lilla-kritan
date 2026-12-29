// 092 v2 "Picknickkorgen" (Sanna 2026-12-18: "Ja, kör v2"; förslaget i ../forslag-v2.md). Version 1 ligger i ../v1/rader.mjs.
// En rad = ett skott (hårda klipp). d = längd i s. malin = [[replikens nr i ROST, s in i raden]]. ljud = [[fil under
// assets/ljud/effekter/ utan .m4a, s in i raden, volym (valfri, 0,7), längd (valfri)]]. vy = kamera och kaninens läge (scenen).
// ev = vad sakerna gör, s in i raden: ['rit', sak, t0, t1, sista streck (-1 = alla)] · ['fyll', sak, t0, fel färg|null]
// · ['flytt', sak, t0, d, dit, båge] · ['vanta', sak, t0] · ['ut', sak, t0] · ['nick', t0] (kritan nickar) · ['rulla', t0] (papperet rullas upp).
// Malins tagning v2 2026-12-18 (v4), fixtagning 1 för 10, 23, 32, 50, 75. 76–82 är de delade hmm-1…7 i roster/.
export const UPPSKATTAD = false;
// Språken (2026-12-24): ?en, ?de, ?pl i sidan, EN=1, DE=1, PL=1 i node (hamta.mjs --sprak de). Rösternas längder i rostdata-<språk>.mjs
// (verktyg/rostdata.mjs --mapp kritan-overraskar-med-farger, ur <språk>/rost.txt). Utan språk är allt som i den svenska filmen.
const pa = l => globalThis.process?.env[l.toUpperCase()] === '1' || new URLSearchParams(globalThis.location?.search).has(l);
export const SPRAK = ['en', 'de', 'pl'].find(pa) ?? null;
export const ROSTMAPP = SPRAK ? `kritan-overraskar-med-farger-${SPRAK}` : 'kritan-overraskar-med-farger-v2';
// orden som bilden väntar på, s in i ljudfilen: 38 = de två kulorna, 43 = två och tre. null = mäts när rösten är inspelad (2026-12-28)
const ORDTID = SPRAK ? { en: { kula: [2.62, 4.08], ring: [1.36, 2.1] }, de: { kula: [2.57, 3.84], ring: [1.06, 1.89] }, pl: { kula: [2.0, 3.79], ring: [1.28, 2.19] } }[SPRAK] : { kula: [1.8, 3.0], ring: [0.75, 1.5] };
if (!ORDTID) throw new Error(`092: ordtiderna för ${SPRAK} saknas (ORDTID i storyboard/rader.mjs)`);
const ROST_SV = [
  ['01-hej-kaninen', 4.00, 'Hej! Titta, där är kaninen. Hej, kaninen!'],
  ['02-en-korg', 2.53, 'Vad har du där, kaninen? En korg!'],
  ['03-picknick', 3.29, 'Kaninen ska ha picknick. Men korgen är tom.'],
  ['04-hjalpa-till', 1.71, 'Kritan, kan du hjälpa till?'],
  ['05-kritan-ritar', 2.00, 'Ja! Kritan ritar.'],
  ['06-vad-blir-det', 0.76, 'Vad blir det?'],
  ['07-ett-apple', 1.00, 'Ett äpple!'],
  ['08-farg-applet', 1.63, 'Vilken färg blir äpplet?'],
  ['09-rod', 0.72, 'Röd!'],
  ['10-rott-apple', 1.52, 'Ett rött äpple.'],
  ['11-ner-i-korgen', 1.10, 'Ner i korgen!'],
  ['12-ritar-igen', 1.35, 'Kritan ritar igen.'],
  ['13-en-banan', 1.04, 'En banan!'],
  ['14-farg-bananen', 1.68, 'Vilken färg blir bananen?'],
  ['15-bla-banan', 2.21, 'Oj! En blå banan?'],
  ['16-inte-bla', 5.03, 'Kaninen skakar på huvudet. Nej, bananer är inte blå!'],
  ['17-vilken-ska', 1.70, 'Vilken färg ska bananen ha?'],
  ['18-gul', 0.79, 'Gul!'],
  ['19-mycket-battre', 2.41, 'En gul banan. Mycket bättre!'],
  ['20-nagot-runt', 2.00, 'Nu ritar kritan något runt.'],
  ['21-en-boll', 2.81, 'Kaninen tror att det är en boll. Är det en boll?'],
  ['22-ogon-och-ben', 2.95, 'Nej! Den har ögon. Och ben!'],
  ['23-en-groda', 1.23, 'Det är en groda!'],
  ['24-farg-grodan', 1.72, 'Vilken färg blir grodan?'],
  ['25-gron', 0.79, 'Grön!'],
  ['26-grodan-picknick', 3.34, 'Hopp! Grodan vill också vara med på picknick.'],
  ['27-vet-redan', 3.88, 'Titta, kaninen vet redan! Vet du också?'],
  ['28-en-morot', 1.15, 'En morot!'],
  ['29-farg-moroten', 1.78, 'Vilken färg blir moroten?'],
  ['30-orange', 0.82, 'Orange!'],
  ['31-varsagod', 1.26, 'Varsågod, kaninen!'],
  ['32-knapra', 3.36, 'Knapra, knapra! Den åt kaninen upp.'],
  ['33-pa-golvet', 2.44, 'Oj! Nu ritar kritan på golvet!'],
  ['34-sma-bar', 1.55, 'Tre små bär!'],
  ['35-farg-baren', 1.76, 'Vilken färg blir bären?'],
  ['36-bla-blabar', 1.61, 'Blå! Blåbär!'],
  ['37-smakar-ett', 2.55, 'Kaninen smakar ett. Mums!'],
  ['38-strut-och-kula', 3.94, 'Kritan ritar en strut … och en kula … och en kula till!'],
  ['39-en-glass', 0.96, 'En glass!'],
  ['40-farg-glassen', 1.59, 'Vilken färg blir glassen?'],
  ['41-rosa', 0.80, 'Rosa!'],
  ['42-kall-och-god', 2.83, 'Mmm … en rosa glass.'],
  ['43-en-tva-tre', 2.27, 'En ring. Två. Tre!'],
  ['44-druvor', 1.00, 'Druvor!'],
  ['45-farg-druvorna', 1.61, 'Vilken färg blir druvorna?'],
  ['46-lila', 0.77, 'Lila!'],
  ['47-en-nalle', 0.92, 'En nalle!'],
  ['48-farg-nallen', 1.63, 'Vilken färg blir nallen?'],
  ['49-gron-nalle', 2.02, 'Oj! En grön nalle?'],
  ['50-kaninen-pekar', 4.74, 'Kaninen pekar på sin mage. Vilken färg ska nallen ha?'],
  ['51-brun', 2.12, 'Brun! Precis som kaninen.'],
  ['52-kram', 1.46, 'En stor kram.'],
  ['53-ett-agg', 0.88, 'Ett ägg!'],
  ['54-farg-agget', 1.58, 'Vilken färg blir ägget?'],
  ['55-vit', 0.80, 'Vit!'],
  ['56-forsiktigt', 2.90, 'Försiktigt, försiktigt … ner i korgen.'],
  ['57-korgen-full', 2.73, 'Korgen är full! Nu är det picknick.'],
  ['58-nagot-rott', 2.44, 'Vad tar kaninen upp? Något rött!'],
  ['59-det-roda', 1.44, 'Det röda äpplet!'],
  ['60-nagot-gult', 1.14, 'Och något gult …'],
  ['61-den-gula', 1.53, 'Den gula bananen!'],
  ['62-kvack', 3.68, 'Och vem säger kvack? Den gröna grodan!'],
  ['63-nagot-lila', 1.10, 'Något lila …'],
  ['64-de-lila', 1.32, 'De lila druvorna!'],
  ['65-nagot-rosa', 1.12, 'Något rosa …'],
  ['66-den-rosa', 2.39, 'Den rosa glassen! Mums.'],
  ['67-sista-sak', 5.25, 'Titta, kritan ritar en sista sak. En stor båge, över hela väggen!'],
  ['68-vilken-farg', 1.40, 'Vilken färg blir den?'],
  ['69-alla-farger', 1.12, 'Alla färger!'],
  ['70-en-regnbage', 1.35, 'En regnbåge!'],
  ['71-tack-kritan', 2.14, 'Tack, kritan! Vad fint.'],
  ['72-ska-kritan', 3.23, 'Vad sa du, kaninen? Ska kritan också vara med på picknick?'],
  ['73-bra-ide', 1.50, 'Ja, bra idé!'],
  ['74-hej-da', 1.13, 'Då säger vi hej då.'],
  ['75-hej-da-kaninen', 3.21, 'Hej då, kritan! Och hej då, kaninen! Vi ses!'],
  ['../hmm-1', 0.70, 'Hmm …'], ['../hmm-2', 1.88, 'Hmm …'], ['../hmm-3', 1.46, 'Hmm …'], ['../hmm-4', 1.96, 'Hmm …'],
  ['../hmm-5', 2.24, 'Hmm …'], ['../hmm-6', 0.95, 'Hmm …'], ['../hmm-7', 0.60, 'Hmm …'],
];
// hmm finns per språk som 1, 3 och 4 (roster/<språk>/); bara 76, 78 och 80 används, 80 tar hmm-4
export const ROST = SPRAK ? (await import(`./rostdata-${SPRAK}.mjs`)).ROST.map(r => r[0].startsWith('../') ? [`../${SPRAK}/${{ 1: 'hmm-1', 3: 'hmm-3' }[r[0].slice(-1)] ?? 'hmm-4'}`, ...r.slice(1)] : r) : ROST_SV;
export const L = n => ROST[n - 1][1];
const GLES = 0.6, SVAR = 1.4, VAD = 3.0, FARG = 4.0;   // luft efter replik, kaninens svar, gisspauserna (vad, färg)
const NY = (n, o, v = 0.8) => ['kanin-ny/kanin-ny-' + n, o, v];
const RIT = (n, o, d) => ['krita-ritar/krita-ritar-' + n, o, 1.0, d];

// kaninens läten som är svenska ord: språkets tagning, eller ett läte utan ord (tack)
const LJUD_SPRAK = { 'kanin-ny/kanin-ny-hej-1': { en: 'kanin-ny-en/kanin-ny-hej-2', de: 'kanin-ny-de/kanin-ny-hej-2' },
  'kanin-gullig/kanin-hejda-1': { en: 'kanin-gullig-en/kanin-hejda-3', de: 'kanin-gullig-de/kanin-hejda-3', pl: 'kanin-gullig-pl/kanin-hejda-3' },
  'kanin-tack/kanin-tack-1': { en: 'kanin-ny/kanin-ny-fortjust-1', de: 'kanin-ny/kanin-ny-fortjust-1', pl: 'kanin-ny/kanin-ny-fortjust-1' } };
const avr = x => +x.toFixed(3);

// Färgerna i ordning (klickarna överst på väggen, i den ordning de fylls)
export const FARGER = [
  { id: 'rod', sak: 'applet', hex: '#D9412B' }, { id: 'gul', sak: 'banan', hex: '#F2C230' }, { id: 'gron', sak: 'groda', hex: '#5E9E3A' },
  { id: 'orange', sak: 'morot', hex: '#EE8A2B' }, { id: 'bla', sak: 'bar', hex: '#3C86D0' }, { id: 'rosa', sak: 'glass', hex: '#EE7FA6' },
  { id: 'lila', sak: 'druvor', hex: '#8A55B5' }, { id: 'brun', sak: 'nalle', hex: '#9A6237' }, { id: 'vit', sak: 'agg', hex: '#FFFFFF' },
];
const FEL = { banan: '#3C86D0', nalle: '#5E9E3A' };   // kritan skojar: blå banan, grön nalle

export const RADER = [{ id: '00', vy: 'titel', d: 8.7, bild: 'Sångintrot och titelkortet' }];
const rad = (id, vy, d, o = {}) => RADER.push({ id, vy, d, ...o, ...(SPRAK && o.ljud ? { ljud: o.ljud.map(([f, ...x]) => [LJUD_SPRAK[f]?.[SPRAK] ?? f, ...x]) } : {}) });

// --- Hej: kaninen kommer med en tom korg, kritan hjälper till -----------------------------------------------------------------
rad('i1', 'hej', 0.4 + L(1) + 1.2, { malin: [[1, 0.4]], ljud: [['hopp-mjuk/hopp-mjuk-3', 0.5, 0.5], ['hopp-mjuk/hopp-mjuk-4', 1.0, 0.5], NY('hej-1', 0.5 + L(1))],
  bild: 'Helbild: kaninen skuttar in från vänster med korgen och vinkar' });
rad('i2', 'korg', 0.3 + L(2) + 1.6, { malin: [[2, 0.3]], ljud: [['korg/korg-1', 0.5 + L(2), 0.7]], bild: 'Halvnära: kaninen visar korgen och ställer ner den' });
rad('i3', 'tom', 0.3 + L(3) + 1.3, { malin: [[3, 0.3]], ljud: [NY('trumpen-1', 0.4 + L(3))], bild: 'Kaninen tittar ner i korgen: tom' });
rad('i4', 'kritan-kommer', 0.3 + L(4) + 1.4 + L(5) + GLES, { malin: [[4, 0.3], [5, 0.3 + L(4) + 1.4]], ev: [['nick', 0.3 + L(4) + 0.5]],
  ljud: [['swoosh/swoosh-1', 0.3 + L(4) - 0.4, 0.5], NY('jippi-2', 0.5 + L(4) + 1.4 + L(5))], bild: 'Kritan kommer in och nickar: ja! Kaninen jublar' });

// --- Byggstenar ---------------------------------------------------------------------------------------------------------------
let rn = 0;
const ritar = (s, d, o = {}) => { const t0 = o.t0 ?? 0.3, t1 = o.t1 ?? d - 0.3;
  rad(s + '-rit' + (rn++), o.vy || 'ritar', d, { sak: s, ...o, ev: [['rit', s, t0, t1, o.till ?? -1], ...(o.ev || [])], ljud: [RIT(1 + rn % 8, t0 - 0.1, t1 - t0 + 0.2), ...(o.ljud || [])] }); };
const vad = s => rad(s + '-vad', 'vanta', L(6) + VAD, { sak: s, malin: [[6, 0]], ev: [['vanta', s, 0]] });
const namn = (s, n, kanin) => rad(s + '-namn', 'namn', 0.2 + L(n) + SVAR, { sak: s, malin: [[n, 0.2]], ljud: [NY(kanin, 0.35 + L(n))] });
const fraga = (s, n, id = '-farg') => rad(s + id, 'fraga', L(n) + FARG, { sak: s, malin: [[n, 0]], ev: id === '-farg' ? [] : [['vanta', s, 0]] });
const fyll = (s, nn, o = {}) => { let x = 0.9; const malin = nn.map(n => { const m = [n, x]; x += L(n) + 0.3; return m; });
  rad(s + (o.id || '-fyll'), 'fyll', x + (o.efter ?? 0.6), { sak: s, malin, ev: [['fyll', s, 0.1, o.fel || null], ...(o.fel ? [] : [['ut', s, 0.9]])],
    ljud: [['pling/pling-1', 0.1, 1.0], ['klistra/klistra-1', 0.9]] }); };
const tillKorg = (s, n = 11, d = 0.75) => rad(s + '-korg', 'tillkorg', Math.max(2.4, 0.3 + L(n) + 1.0), { sak: s, malin: [[n, 0.3]], ev: [['flytt', s, 0.35, d, 'korg', 170]],
  ljud: [['swoosh/swoosh-2', 0.35, 0.45], ['landa-mjuk/landa-mjuk-2', 0.35 + d, 0.5], NY('fniss-' + (1 + RADER.length % 4), 0.55 + d)] });

// --- 1 Äpplet: leken en gång, rakt -------------------------------------------------------------------------------------------
ritar('applet', 6.6, { malin: [[76, 1.8]] });
vad('applet'); namn('applet', 7, 'fortjust-1'); fraga('applet', 8); fyll('applet', [9, 10]); tillKorg('applet');

// --- 2 Bananen: fel färg! ----------------------------------------------------------------------------------------------------
rad('banan-in', 'in', 0.4 + L(12) + GLES, { sak: 'banan', malin: [[12, 0.4]] });
ritar('banan', 6.2); vad('banan'); namn('banan', 13, 'fortjust-2'); fraga('banan', 14);
rad('banan-fel', 'fel', 1.0 + L(15) + 0.3, { sak: 'banan', malin: [[15, 1.0]], ev: [['fyll', 'banan', 0.1, FEL.banan]], ljud: [['pling/pling-2', 0.1, 0.9]] });
rad('banan-nej', 'nej', 0.9 + L(16) + 0.5, { sak: 'banan', malin: [[16, 0.9]], ljud: [NY('trumpen-2', 0.3)] });
fraga('banan', 17, '-ska');
fyll('banan', [18, 19]); tillKorg('banan');

// --- 3 Grodan: kaninen gissar fel (en boll?) ---------------------------------------------------------------------------------
ritar('groda', Math.max(3.6, 0.6 + L(20)), { till: 0, malin: [[20, 0.3]] });
rad('groda-boll', 'boll', 1.2 + L(21) + 2.2, { sak: 'groda', malin: [[21, 1.2]], ljud: [NY('fragande-1', 0.2)] });
ritar('groda', 7.2, { vy: 'ritar-nara', t0: 0.2, malin: [[22, 1.0]] });
namn('groda', 23, 'fortjust-2'); fraga('groda', 24, '-farg2');
fyll('groda', [25], { efter: 0.4 });
rad('groda-hopp', 'groda-hopp', 1.8 + L(26) + 1.0, { sak: 'groda', malin: [[26, 1.8]], ev: [['flytt', 'groda', 0.3, 1.3, 'kant', 120]],
  ljud: [['kvak/kvak-1', 0.1], ['hopp-mjuk/hopp-mjuk-1', 0.9, 0.5], ['landa-mjuk/landa-mjuk-3', 1.6, 0.5], NY('fniss-2', 1.9 + L(26))] });

// --- 4 Moroten: kaninen vet redan ---------------------------------------------------------------------------------------------
ritar('morot', 2.4 + L(27) + 2.0, { vy: 'vet-redan', till: 2, t1: 1.9, malin: [[27, 2.4]], ljud: [NY('sniff-1', 1.7, 0.7), NY('jippi-1', 2.2, 0.6)] });
ritar('morot', 5.4, { t0: 0.2 });
namn('morot', 28, 'fortjust-1'); fraga('morot', 29, '-farg2'); fyll('morot', [30], { efter: 0.4 });
rad('morot-ge', 'ge', 0.4 + L(31) + 1.2, { sak: 'morot', malin: [[31, 0.4]], ev: [['flytt', 'morot', 0.2, 0.8, 'hand', 120]], ljud: [['kanin-tack/kanin-tack-1', 0.5 + L(31)]] });
// feedback 2:35 "improve eating animation" (2026-12-22): ätandet i en egen närbild. Kaninen håller moroten i tassen framför magen, fyra tuggor
// (BETT), tuggar emellan och blir jätteglad när den är slut. Första knaprandet före Malin.
export const BETT = [0.6, 1.7, 2.8, 3.9];
const MMM = Math.max(5.0, 1.3 + L(32));   // efter Malin
rad('morot-ata', 'ata', MMM + 1.6, { sak: 'morot', malin: [[32, 1.1]], ev: [['bett', 'morot', ...BETT]],
  ljud: [...BETT.map((t, i) => ['knaper-morot/knaper-morot-' + (1 + i % 3), t]), NY('mmm-2', MMM, 0.7)] });

// --- 5 Blåbären: tre små bär, kaninen smakar ett (Sanna 2026-12-22: "remove the blanket", "blueberries"). Namnet sägs först med färgen --
rad('bar-in', 'in', 0.4 + L(12) + GLES, { sak: 'bar', malin: [[12, 0.4]] });
ritar('bar', 7.4, { malin: [[78, 1.6]] });
vad('bar'); namn('bar', 34, 'fortjust-2'); fraga('bar', 35); fyll('bar', [36], { efter: 0.4 });
// SMAK: bäret flyger [från, till] in i munnen (s in i raden), sedan är två kvar på papperet
export const SMAK = [0.3, 1.1];
rad('bar-smaka', 'smaka', 1.5 + L(37) + 1.0, { sak: 'bar', malin: [[37, 1.5]], ev: [['smaka', 'bar', ...SMAK]],
  ljud: [['swoosh/swoosh-2', 0.3, 0.4], ['nom/nom-1', SMAK[1]], NY('mmm-2', 1.6 + L(37), 0.7)] });
tillKorg('bar');

// --- 6 Glassen: strut, kula, kula till ---------------------------------------------------------------------------------------
const [KU1, KU2] = ORDTID.kula.map(x => avr(0.3 + x));
rad('glass-rit', 'ritar-nara', 0.3 + L(38) + 3.0, { sak: 'glass', malin: [[38, 0.3]],
  ev: [['rit', 'glass', 0.4, avr(KU1 - 0.1), 2], ['rit', 'glass', KU1, avr(KU2 - 0.2), 3], ['rit', 'glass', KU2, avr(KU2 + 0.9), 4], ['rit', 'glass', avr(KU2 + 1.1), avr(KU2 + 3.3), -1]], ljud: [RIT(4, 0.3, avr(KU2 + 3.1))] });
namn('glass', 39, 'fortjust-2'); fraga('glass', 40, '-farg2'); fyll('glass', [41], { efter: 0.4 });
rad('glass-mmm', 'mmm', 0.3 + L(42) + 0.7, { sak: 'glass', malin: [[42, 0.3]], ljud: [['slick/slick-1', 0.4 + L(42)], NY('mmm-2', 0.9 + L(42), 0.7)] });
tillKorg('glass');

// --- 7 Druvorna: en ring, två, tre -------------------------------------------------------------------------------------------
const [RI2, RI3] = ORDTID.ring.map(x => avr(0.4 + x));
rad('druvor-rit', 'ritar-nara', 0.4 + L(43) + 6.4, { sak: 'druvor', malin: [[43, 0.4]],
  ev: [['rit', 'druvor', 0.4, avr(RI2 - 0.15), 0], ['rit', 'druvor', RI2, avr(RI3 - 0.15), 1], ['rit', 'druvor', RI3, avr(RI3 + 0.6), 2], ['rit', 'druvor', avr(RI3 + 1.1), avr(RI3 + 6.9), -1]], ljud: [RIT(6, 0.3, avr(RI3 + 6.7))] });
vad('druvor'); namn('druvor', 44, 'fortjust-1'); fraga('druvor', 45); fyll('druvor', [46], { efter: 0.4 }); tillKorg('druvor');

// --- 8 Nallen: grön? Nej, brun som kaninen -------------------------------------------------------------------------------------
ritar('nalle', 9.0, { malin: [[78, 1.8]] });
vad('nalle'); namn('nalle', 47, 'fortjust-2'); fraga('nalle', 48);
rad('nalle-fel', 'fel', 1.0 + L(49) + 0.3, { sak: 'nalle', malin: [[49, 1.0]], ev: [['fyll', 'nalle', 0.1, FEL.nalle]], ljud: [['pling/pling-2', 0.1, 0.9]] });
rad('nalle-pekar', 'pekar', 0.6 + L(50) + 3.0, { sak: 'nalle', malin: [[50, 0.6]], ljud: [NY('trumpen-3', 0.2)] });
fyll('nalle', [51]);
rad('nalle-kram', 'kram', 0.8 + L(52) + 2.0, { sak: 'nalle', malin: [[52, 0.8]], ev: [['flytt', 'nalle', 0.2, 0.7, 'famn', 110], ['flytt', 'nalle', 0.8 + L(52) + 0.8, 0.8, 'golv', 90]],
  ljud: [['kanin-gullig/kanin-gullig-4', 0.9 + L(52)], ['landa-mjuk/landa-mjuk-4', 0.8 + L(52) + 1.6, 0.5]] });

// --- 9 Ägget: försiktigt, försiktigt --------------------------------------------------------------------------------------------
ritar('agg', 5.2, { malin: [[80, 1.6]] });
vad('agg'); namn('agg', 53, 'fortjust-1'); fraga('agg', 54); fyll('agg', [55], { efter: 0.4 });
tillKorg('agg', 56, 2.0);

// --- Picknick: kaninen plockar upp sakerna en i taget ------------------------------------------------------------------------
rad('p0', 'picknick', 0.4 + L(57) + 1.4, { malin: [[57, 0.4]], ev: [['rulla', 0.3]], ljud: [['ritsch/ritsch-1', 0.3], NY('jippi-1', 0.6 + L(57))] });
const plocka = (id, s, fr, sv, o = {}) => { const t1 = 0.3 + L(fr) + (o.paus ?? 2.5), tb = t1 + 0.7 + L(sv) + 0.4;
  rad(id, 'plocka', tb + 1.0, { sak: s, malin: [[fr, 0.3], [sv, t1 + 0.7]], ev: [['flytt', s, t1, 0.6, 'visa', 120], ['flytt', s, tb, 0.6, 'korg', 120]],
    ljud: [['swoosh/swoosh-4', t1, 0.4], ...(o.ljud ? o.ljud(t1 + 0.7 + L(sv)) : []), ['landa-mjuk/landa-mjuk-5', tb + 0.6, 0.45]] }); };
plocka('p-rod', 'applet', 58, 59, { ljud: t => [['nom/nom-1', t + 0.05]] });
plocka('p-gul', 'banan', 60, 61);
rad('p-gron', 'plocka-groda', 0.8 + L(62) + 1.0, { sak: 'groda', malin: [[62, 0.8]], ljud: [['kvak/kvak-2', 0.15], ['kvak/kvak-1', 0.8 + L(62) + 0.1]] });
plocka('p-lila', 'druvor', 63, 64);
plocka('p-rosa', 'glass', 65, 66, { ljud: t => [['slick/slick-1', t - 0.6]] });

// --- Regnbågen över hela väggen -----------------------------------------------------------------------------------------------
rad('r1', 'regn-ritar', 0.3 + L(67) + 1.6, { malin: [[67, 0.3]], ev: [['rit', 'regn', 0.6, 0.3 + L(67) + 1.3, -1]], ljud: [RIT(3, 0.5, L(67) + 1.2)] });
rad('r2', 'regn-vanta', L(68) + FARG, { malin: [[68, 0]], ev: [['vanta', 'regn', 0]] });
rad('r3', 'regn-fyll', 0.8 + L(69) + 0.2 + L(70) + SVAR, { malin: [[69, 0.8], [70, 1.0 + L(69)]], ev: [['fyll', 'regn', 0.8, null], ['ut', 'regn', 1.6 + L(69) + L(70)]],
  ljud: [['glitter/glitter-1', 0.8, 0.9], NY('jippi-2', 1.1 + L(69) + L(70))] });
rad('r4', 'regn-tack', 0.3 + L(71) + GLES, { malin: [[71, 0.3]] });

// --- Hej då: kritan får vara med på picknicken ------------------------------------------------------------------------------------
rad('h1', 'hejda-nara', 0.3 + L(72) + SVAR + L(73) + GLES, { malin: [[72, 0.3], [73, 0.3 + L(72) + SVAR]], ljud: [NY('ja-2', 0.4 + L(72))] });
rad('h2', 'hejda', 0.3 + L(74) + 0.3 + L(75) + SVAR + 1.4, { malin: [[74, 0.3], [75, 0.6 + L(74)]], ev: [['krita-filt', 0.2]],
  ljud: [['kanin-gullig/kanin-hejda-1', 0.7 + L(74) + L(75)]] });
