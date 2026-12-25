// 099 v2 (manus-v2-forslag.md, godkänt av Sanna 2026-12-18): raderna finns bara här, i fframes. three.js-scenen och dess rader
// (storyboard/rader.mjs) är kvar som v1. Raderna som är "som förut" tas ur v1, de nya och ändrade står nedan.
//   node avsnitt/099-dinon-och-agget-i-boken/fframes/rader-v2.mjs
//   → data/rader.json (rader() i uppslag.js: s, d, malin, ljud, vy), data/mal.json (mal-v1.json med kritans tider flyttade till v2:s rader),
//     data/nivaer.json (varje effektljuds förstärkning till −6 dBFS topp, som scener/boken/nivaer.mjs)
// Röstfilerna heter som i ../rost.txt och mäts med ffprobe. d = bildens längd i s, malin = [[replik, s in]], ljud = [[fil, s in, vol]].
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const langd = f => +(+spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout).toFixed(2);

// Malins repliker i v2 (rost.txt), längderna mätta
// --sprak en: det språkets rost.txt, röster (<ROSTMAPP>-en) och ordtider → data/*-en.json. Utan flaggan skrivs den svenska filmens filer
const SPRAK = process.argv.includes('--sprak') ? process.argv[process.argv.indexOf('--sprak') + 1] : null, X = SPRAK ? `-${SPRAK}` : '';
const ROSTMAPP = 'dinon-och-agget-i-boken';
// orden som bilden väntar på, s in i ljudfilen (whisper + ansatserna, 2026-12-23): ett–fem (24), hopp (25), boet (30)
const ORDTID = { en: { tal: [0.06, 0.80, 1.58, 2.27, 2.83], hopp: [1.84, 2.19, 2.50], bo: 1.5 },
  // Mama och Julia: silencedetect −35 dB, whisper och tonande/tonlöst per 30 ms, 2026-12-24
  de: { tal: [0.07, 0.85, 1.76, 2.45, 3.20], hopp: [1.44, 1.86, 2.26], bo: 1.49 }, pl: { tal: [0.07, 0.75, 1.44, 2.07, 2.73], hopp: [1.93, 2.23, 2.50], bo: 1.40 } };
const ROST = readFileSync(HAR + (SPRAK ? `../${SPRAK}/rost.txt` : '../rost.txt'), 'utf8').split('\n').filter(r => r.trim()).map(r => {
  const [fil, ...t] = r.trim().split(/\s+/); return [fil, langd(`${ROT}assets/ljud/roster/${ROSTMAPP}${X}/${fil}.m4a`), t.join(' ').replace(/^\[[a-z]+\] /, '')]; });
if (SPRAK && !ORDTID[SPRAK]) throw new Error('ordtider saknas för ' + SPRAK);
globalThis.SPRAKET = SPRAK ? { langd: Object.fromEntries(ROST.map(r => [r[0], r[1]])), ...ORDTID[SPRAK] } : undefined;
const { RADER: V1, ROST: V1ROST, MATTA } = await import('../storyboard/rader.mjs');
const N = nr => { const i = ROST.findIndex(r => r[0].startsWith(nr + '-')); if (i < 0) throw new Error('ingen replik ' + nr); return i + 1; };
const L = nr => ROST[N(nr) - 1][1], M = (nr, s) => [N(nr), s];
const GLES = 1.1, GISS = 3.0, FX = (n, i = 1) => `${n}/${n}-${i}`;
// v1:s replik n → samma fil i v2 (filer som bytts ut har nya rader nedan)
const v1 = id => { const r = V1.find(r => r.id === id); return { id, d: r.d, malin: (r.malin || []).map(([n, s]) => [ROST.findIndex(q => q[0] === V1ROST[n - 1][0]) + 1, s]), ljud: r.ljud || [], vy: r.s.vy }; };
// en rad som förut men med ny längd, replik och ljud där v2 säger det
const rad = (id, d, s, ljud = [], vy) => ({ id, d, malin: s == null ? [] : [M(id, s)], ljud, vy });

// 24a och 24b på ett annat språk: klippet 0,3 s efter "five", jublet när repliken är slut (svenskan har fasta tal i storyboarden)
const rakna = () => { const a = v1('24a'), b = v1('24b'), d = 0.4 + ORDTID[SPRAK].tal[4] + 0.65, slut = 0.4 + L('24') - d;
  return [{ ...a, d }, { ...b, d: slut + 0.2 + GLES + 0.4, ljud: b.ljud.map(([f, , v]) => [f, slut - 0.1, v]) }]; };

const RADER = [
  v1('01'), v1('02'), v1('03'), v1('04'),
  // v3 (Sanna 2026-12-18, manus-v3-forslag.md): 05 hon skuttar in och vinkar medan Malin hälsar
  // v5 (Sanna 2026-12-18 0:23, "more anticipation of lila dino showing up … rustle in bushes, vem kommer? oj titta"): busken prasslar,
  // Malin frågar vem som kommer, det prasslar igen och lila dinon kikar fram (video.rs, tider.rs)
  rad('05a', 0.7 + L('05a') + 1.9, 0.7, [[FX('prassel-buske'), 0.15, 0.35], [FX('prassel-buske'), 0.7 + L('05a') + 0.35, 0.45]]),
  // 05: hon skuttar ut ur busken fram till ägget (fyra skutt); Malin "Oj, titta!" när hon är på väg
  rad('05', 0.7 + L('05') + GLES, 0.7),
  // 05b: hon ser ägget, hoppar till (rar-oj), stora ögon, kikar; Malin efter. 06 stryks
  rad('05b', 1.2 + L('05b') + GLES, 1.2, [[FX('rar-oj', 2), 0.2, 0.4]]),
  v1('07'),
  // 07b: hon kramar ägget och andas ut
  rad('07b', 1.3 + L('07b') + GLES, 1.3),
  // 07c ✱: hon håller ägget och tittar på oss. Pausen: hon nickar, rar-svar
  rad('07c', 0.3 + L('07c') + 1.6, 0.3, [[FX('rar-svar'), 0.3 + L('07c') + 0.3, 0.55]]),
  // 07d: hon kramar ägget
  rad('07d', 0.4 + L('07d') + GLES, 0.4),
  rad('08', 0.6 + L('08') + GISS, 0.6, [], 'glid'),
  v1('09'),
  // 10 ✱ (v3): tån i vattnet, hon ryser; Malin frågar om hon kan simma. Pausen: hon skakar på huvudet, rar-undrar
  rad('10', 1.6 + L('10') + 2.4, 1.6, [[FX('plask'), 0.2, 0.45], [FX('rar-oj', 2), 1.0, 0.4], [FX('rar-undrar'), 1.6 + L('10') + 0.35, 0.55]], 'vatten'),
  // 10b: hon tittar ner i vattnet
  rad('10b', 0.3 + L('10b') + GLES, 0.3),
  // 10c ✱: Malin frågar; i pausen backar hon, tar sats och hoppar, landar vid kanten (hoppljudet i video.rs)
  // v5 (Sanna 1:22, "more anticipation to jump"): hon samlar sig längre före hoppet (rorelser::SATS_T0), pausen 0,65 s längre
  rad('10c', 0.3 + L('10c') + 3.05, 0.3),
  // 10d: hon tittar ner på tårna, sedan på boet långt borta
  rad('10d', 1.0 + L('10d') + GLES, 1.0),
  // 10e: hon sätter sig och tittar på oss. Gisspaus
  rad('10e', 0.9 + L('10e') + GISS, 0.9),
  v1('11'), v1('12'),
  // 13: hon provar bron med en fot, två knarr
  rad('13', 0.3 + L('13') + GLES + 2.6, 0.3, [[FX('rar-glad'), 0.3 + L('13') + 0.1, 0.55], [FX('tra-knarr'), 2.05, 0.25], [FX('tra-knarr', 2), 2.6, 0.22]]),
  v1('14'),
  // 14b: mitt på bron vickar ägget mot kanten, hon fångar det
  rad('14b', 1.3 + L('14b') + GLES, 1.3, [[FX('tra-knarr', 2), 0.15, 0.25], [FX('rar-oj'), 0.85, 0.5]]),
  v1('15'), v1('16'), v1('17'),
  // 18: knack, hon går fram och lägger örat mot ägget. Gisspaus
  rad('18', 1.5 + L('18') + GISS, 1.5, [[FX('knack'), 0.2, 0.5]]),
  // 18b: en spricka, stilla, ett litet hål och ett öga som blinkar
  rad('18b', 1.8 + L('18b') + GLES + 0.4, 1.8, [[FX('knack', 3), 0.2, 0.5], [FX('knack', 2), 0.95, 0.3]]),
  // 19: skalet öppnas, ungen sträcker på sig, piper; hon studsar bakåt och ler
  rad('19', 1.6 + L('19') + GLES, 1.6, [[FX('pop'), 0.4, 0.4], [FX('pip-dino'), 0.9, 0.5], [FX('rar-oj', 2), 1.05, 0.35]]),
  v1('20'), v1('21'), v1('21b'), v1('22'), v1('23'), ...(SPRAK ? rakna() : [v1('24a'), v1('24b')]),
  // 25: promenaden får plats i raden (förut gick den in i 26)
  { ...v1('25'), d: v1('25').d + 2.9, ...(SPRAK && { ljud: v1('25').ljud.map(([f, , v], i) => [f, 0.6 + ORDTID[SPRAK].hopp[i], v]) }) },
  // 25b: ✱ de små trycker sig mot henne och piper. Pausen: hon skakar på huvudet, litet rar
  rad('25b', 1.5 + L('25b') + 0.3 + 2.0, 1.5, [[FX('pip-dino'), 0.7, 0.4], [FX('pip-dino', 2), 0.95, 0.4], [FX('pip-dino', 3), 1.2, 0.4], [FX('rar-svar'), 1.5 + L('25b') + 0.3, 0.55]], 'rader'),
  rad('25c', 0.8 + L('25c') + GLES, 0.8, [[FX('pip-dino', 2), 0.6, 0.35]]),
  // 26a: de små gapar och piper; i gisspausen tittar hon åt vänster, åt höger och rycker på axlarna
  // v3-fix (Sanna 3:13, "make it more clear that dom små är hungriga"): först kurrar magarna (de tittar ner på magen), sedan gapar de stort och
  // piper som fågelungar, tre gånger var, mot lila dinon. Malin efter, när barnet sett det
  rad('26a', 2.6 + L('26a') + GISS, 2.6, [['kurr/kurr-1-ljus', 0.15, 0.55], ...[0.95, 1.2, 1.45, 1.75, 2.0, 2.25].map((t, i) => [FX('pip-dino', i % 3 + 1), t, 0.42]),
    [FX('rar-undrar'), 2.6 + L('26a') + 1.6, 0.5]]),
  // 26b: hon kommer med en sten, de små nosar och vänder bort huvudet; hon lägger ner stenen
  rad('26b', 3.5 + L('26b') + GLES + 0.4, 3.5, [[FX('sten-gras'), 3.5 + L('26b') + 0.75, 0.5]]),
  // 26c: hon tittar upp, kameran följer till bladen högt upp i palmen, hon pekar
  rad('26c', 1.4 + L('26c') + GLES, 1.4, [], 'tradet'),
  // 26d ✱ (v3): Malin frågar först; i pausen sträcker hon sig och skuttar två gånger, når inte, skakar på huvudet
  rad('26d', 0.3 + L('26d') + 4.6, 0.3, [[FX('rar-undrar', 2), 0.3 + L('26d') + 2.7, 0.45]], 'tradut'),
  // 26d2: hon kommer ner och tänker
  rad('26d2', 0.3 + L('26d2') + GLES, 0.3),
  // 26e (v2, mer förväntan): ett första, tyst steg långt bort när raden tar slut
  rad('26e', 1.2 + L('26e') + GLES + 0.4, 1.2, [[FX('steg-stor'), 1.2 + L('26e') + GLES + 0.4 - 0.7, 0.14]], 'rader'),
  // 26f: duns … duns, ringar på sjön, de små lyfter huvudet och piper glatt. Gisspaus (en tredje duns, närmare)
  // v2: stegen hörs starkare och närmare (samma tider som Tider::mammas_steg); de små och hon stannar och tittar upp, sedan ett glatt pip
  rad('26f', 2.4 + L('26f') + GISS, 2.4, [[FX('steg-stor'), 0.3, 0.26], [FX('steg-stor'), 1.2, 0.38], [FX('pip-dino'), 2.0, 0.4], [FX('pip-dino', 3), 2.2, 0.4], [FX('steg-stor'), 2.4 + L('26f') + 1.4, 0.5]]),
  // 26g: en stor rund fot kliver in bredvid boet
  // v2: skuggan glider in, foten saktar in och landar 0,9 s in (FOT_LAND) med ett dammoln; Malin efter
  // v3-fix (Sanna 3:53): tom bild först, de små tittar upp; foten kommer ner och landar 1,7 s in (FOT_LAND), Malin efter
  rad('26g', 2.3 + L('26g') + GLES, 2.3, [[FX('steg-stor'), 1.7, 0.6], [FX('pip-dino', 2), 2.05, 0.4]], 'foten'),
  // 26h: kameran glider sakta upp längs benet och halsen till ansiktet
  rad('26h', 3.2 + L('26h') + GLES + 0.4, 3.2, [], 'ansikte'),
  // 26i: de små skuttar mot henne, hon sträcker halsen upp i palmen, plockar ett blad och sänker det
  rad('26i', 2.4 + L('26i') + GLES + 0.9, 2.4, [[FX('hopp-mjuk'), 0.45, 0.3], [FX('hopp-mjuk', 2), 0.65, 0.3], [FX('prassel-buske'), 1.95, 0.35]], 'mammahel'),
  rad('26j', 2.0 + L('26j') + GLES + 0.6, 2.0, [0.8, 1.6, 2.4, 3.2].map((t, i) => [FX('mums', 5 + i), t, SPRAK === 'pl' && t > 2 ? (t > 3 ? 0 : 0.14) : 0.35]), 'rader'),   // pl: det fjärde ligger över "listki" (whisper hörde "mistki"), tyst; det tredje lägre
  // 26k: mamma böjer sig ner och puffar lila dinon med nosen; lila dinon skuttar till, glatt rar
  rad('26k', 1.9 + L('26k') + GLES, 1.9, [[FX('rar-glad'), 1.3, 0.55]], 'puff'),
  // 27: de små gäspar först; i pausen nickar mamma
  rad('27', 1.4 + L('27') + 1.6, 1.4, [[FX('gaspning'), 0.1, 0.4], [FX('pip-dino-trott'), 0.8, 0.45]], 'mammabo'),
  // 28: mamma lägger sig runt boet, de små kryper in mot henne och somnar på sidan
  rad('28', 0.6 + L('28') + GLES + 1.6, 0.6, [[FX('duns', 2), 1.45, 0.2], [FX('pip-dino-trott', 2), 1.6, 0.4]]),
  v1('29'), SPRAK ? { ...v1('30'), ljud: v1('30').ljud.map(([f, t, v]) => [f, f.startsWith('glimt') ? 0.3 + ORDTID[SPRAK].bo : t, v]) } : v1('30'), v1('31'),
  // 31b: mamma blinkar sömnigt
  rad('31b', 0.6 + L('31b') + GLES + 0.3, 0.6, [], 'mammasover'),
  v1('32'), v1('33'),
];
// vyn ärvs från raden före (storyboardens arv)
let vy = null; for (const r of RADER) { r.vy = r.vy ?? vy; vy = r.vy; }
let acc = 0; const RAD = RADER.map(r => { const s = acc; acc += r.d; return { ...r, s }; });
const DURATION = acc;
writeFileSync(HAR + `data/rader${X}.json`, JSON.stringify({ RAD, ROST, ORD: {}, ROSTMAPP, MATTA, DURATION, ...(SPRAK && { ORDTID: ORDTID[SPRAK] }) }));

// kritans teckningar: tiderna i mal-v1.json gäller v1:s rader; flytta dem lika mycket som deras rad flyttats
const v1rad = JSON.parse(readFileSync(HAR + 'data/rader-v1.json', 'utf8')).RAD, mal = JSON.parse(readFileSync(HAR + 'data/mal-v1.json', 'utf8'));
const S2 = id => RAD.find(r => r.id === id).s, S1 = id => v1rad.find(r => r.id === id).s;
for (const d of mal.RIT) { const dt = S2(d.namn === 'agg' ? '03' : '11') - S1(d.namn === 'agg' ? '03' : '11');
  for (const k of Object.keys(d.T)) d.T[k] = d.T[k].map(x => x + dt); d.fyll = d.fyll.map(x => x + dt); }
for (const k of ['KLACK', 'TAL', 'PUTT', 'LYFT', 'RULL', 'BANT', 'SOV']) delete mal[k];   // v1:s tider, Rust räknar v2:s själv
writeFileSync(HAR + `data/mal${X}.json`, JSON.stringify(mal, null, 1));

// ljudnivåerna: radernas ljud, mattan och rörelseljuden i video.rs (EXTRA)
const EGNA = ['hopp-mjuk/hopp-mjuk-1', 'hopp-mjuk/hopp-mjuk-2', 'hopp-mjuk/hopp-mjuk-3', 'rar-hej/rar-hej-1', 'rull/rull-1', 'rull/rull-2', 'tra-knarr/tra-knarr-1', 'tra-knarr/tra-knarr-2',
  'duns/duns-1', 'pip-dino/pip-dino-1', 'pip-dino/pip-dino-2', 'pip-dino/pip-dino-3', 'pop/pop-1', 'pop/pop-2', 'pop/pop-3', 'pop/pop-4'];
const niv = {};
for (const f of new Set([MATTA[0].replace(/\.m4a$/, ''), ...EGNA, ...RADER.flatMap(r => r.ljud.map(l => l[0]))])) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', `${ROT}assets/ljud/effekter/${f}.m4a`, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const m = /max_volume: ([-0-9.]+)/.exec(s); if (!m) { console.log('saknas:', f); continue; }
  niv[f] = +(10 ** ((-6 - parseFloat(m[1])) / 20)).toFixed(3); }
writeFileSync(HAR + `data/nivaer${X}.json`, JSON.stringify(niv, null, 1));
const mm = Math.floor(DURATION / 60), ss = (DURATION % 60).toFixed(1);
console.log(`${RAD.length} rader, ${ROST.length} repliker, ${mm}:${ss.padStart(4, '0')}`);
for (const r of RAD) console.log(r.id.padEnd(4), r.s.toFixed(2).padStart(7), r.d.toFixed(2).padStart(6), r.vy ?? '', r.malin.map(m => ROST[m[0] - 1][0]).join(' '));
