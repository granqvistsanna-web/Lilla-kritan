// 115 Älgens vecka: radernas tider, rösten, sången och musiken → src/rader.json (läses av src/rader.rs).
//   node avsnitt/115-algens-vecka/fframes/bygg-rader.mjs
// Rösten: finns assets/ljud/roster/veckodagar/ eller algens-vecka/<NN-namn>.m4a mäts filen och läggs in. Annars uppskattas längden ur texten
// (0,73 s + 0,0405 s per tecken + 0,254 s per paus inne i repliken: anpassat till Malins 60 filer i 109, medelfel 0,17 s) och raden är tyst.
// Filmen är alltså klar att byta till riktiga tider: spela in, kör om det här skriptet, rendera.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, EFF = 'assets/ljud/effekter/';
const MAPPAR = ['algens-vecka', 'veckodagar'].map(m => `assets/ljud/roster/${m}/`);
const probe = f => +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ROT + f], { encoding: 'utf8' }).stdout;
// rost-nya.txt: förslag som inte är godkända än och inte ligger i inspelningskön; samma nummer som i rost.txt ersätter den raden här.
// 2026-12-26: berättelsen (06k, 06h, raderna NNs och söndagens slut, 43) godkändes samma dag och ligger i rost.txt
const ROST = Object.fromEntries(['rost.txt', 'rost-nya.txt'].filter(f => existsSync(HAR + '../' + f)).flatMap(f => readFileSync(HAR + '../' + f, 'utf8').trim().split('\n')).map(l => { const [, n, s] = /^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)$/.exec(l);
  const fil = MAPPAR.map(m => `${m}${n}.m4a`).find(f => existsSync(ROT + f));
  return [n.split('-')[0], { text: s, fil, l: fil ? probe(fil) : 0.726 + 0.0405 * s.length + 0.254 * (s.match(/[!.,?…]+ (?=\S)/g) || []).length }]; }));
const SANG = 'assets/ljud/musik/veckodagar/det-blir-sju.m4a', MUSIK = 'assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a', MUSIKVOL = 0.2, SANGVOL = 0.5;   // sången −14 LUFS, Malin ca −21
const RADIO = 'assets/ljud/musik/stada-radion.m4a', RADIO_PA = 3.75, RADIOVOL = 0.21;   // fredagens radio: ska höras lite mer än bädden (uppmätt: 0,13 låg 2 dB under); klicket s in i rad 28 (RADIO_PA i veckan.rs)
const FRAGA = 2.5, ORDNING = 2;   // pauserna
// Dagens namn: [Malin börjar, radens längd]. Älgen står framför namnet ANK s in (veckan.rs), Malin säger det ANK − 1,7 s in (då är hon 280 px
// in på den nya väggen) och raden är ANK + 0,8 (söndagen + 2,0: gäspningen). Måndagen är som förut (väggen får inte synas bakom titeln).
const NAMN = { '03': [1.4, 5.2], '08': [1.0, 3.5], '13': [1.7, 4.2], '22': [0.3, 2.8], '27': [0.5, 3.0], '32': [0.3, 2.8], '39': [0.6, 4.3] };
// När älgen ser saken: [rad, replik, s in i raden]. Ligger inne i raden före frågan och flyttar ingen tid (kollas nedan)
const SER = [['04', '03t', 0.3], ['09', '08t', 0.8], ['23', '22t', 1.0], ['28', '27t', 1.1], ['33', '32t', 0.8], ['40', '39t', 1.6]];
// [rad, Malin börjar (s in), paus efter repliken, radens minsta längd för rörelsen]. Rader utan replik slutar på en bokstav. Svarsraderna (NNs) har
// berättelsens mening: den börjar efter älgens ljud (lördagen efter att hon skakat av sig vattnet, tisdagen före torkningen).
const RADER = [
  ['00', null, 0, 3.2], ['01', 3.4, 1.4, 6.3], ['02', 0.4, 0.9, 0], ['02s', null, 0, 1.6],
  ['03', ...NAMN['03']], ['04', 2.7, FRAGA, 0], ['05', 0.2, 0.9, 0], ['06', 3.0, 0.7, 5.4], ['06s', null, 0, 2.0], ['06k', 0.7, 0.6, 0], ['06h', 0.5, 0.9, 3.3], ['07', 0.5, 0.9, 4.6],
  ['08', ...NAMN['08']], ['09', 5.2, FRAGA, 0], ['10', 0.2, 0.9, 0], ['11', 1.7, 0.7, 5.4], ['11s', 0.15, 0.3, 4.0], ['12', 1.5, 1.0, 5.0],
  ['13', ...NAMN['13']], ['14', 3.4, 1.0, 6.6], ['15', 1.1, FRAGA, 0], ['16', 0.6, 0.7, 0], ['17', 0.9, 1.0, 2.9], ['18', 0.4, 1.1, 0], ['19', 0.7, 1.2, 4.6], ['19s', 0.8, 0.6, 2.0], ['20', 0.7, 1.1, 3.0], ['21', 0.7, ORDNING, 0],
  ['22', ...NAMN['22']], ['23', 5.2, FRAGA, 0], ['24', 0.2, 0.9, 0], ['25', 1.6, 0.8, 5.6], ['25s', 0.8, 0.6, 2.6], ['26', 0.7, ORDNING, 0],
  ['27', ...NAMN['27']], ['28', 5.0, FRAGA, 0], ['29', 0.2, 0.9, 0], ['30', 0.5, 0.9, 4.0], ['30m', 1.7, 0.9, 0], ['30s', 1.1, 0.6, 2.2], ['31', 2.3, ORDNING, 0],
  ['32', ...NAMN['32']], ['33', 4.4, FRAGA, 0], ['34', 0.6, 0.7, 0], ['35', 0.9, 1.0, 2.9], ['36', 0.4, 1.1, 0], ['37', 1.5, 0.9, 5.0], ['37s', 3.0, 0.6, 4.0], ['38', 0.7, ORDNING, 0],
  ['39', ...NAMN['39']], ['40', 7.2, FRAGA, 0], ['41', 0.3, 1.2, 0], ['42', 0.6, 1.2, 0], ['43', 0.8, 1.2, 0],
  ['44', 2.4, 0.5, 3.9], ...['45', '46', '47', '48', '49'].map(n => [n, 0.3, 0.4, 2.4]), ['50', 0.3, 0.5, 2.7], ['51', 0.3, 0.6, 2.9],
  ['52', 0.4, FRAGA, 0], ['53', 0.2, 1.0, 0], ['54', 0.4, FRAGA, 0], ['55', 0.2, 1.0, 0], ['56', 0.3, 0.8, 0],
  ['56s', null, 0, 38.4],   // sången, hela, en gång
  ['57', 1.3, 2.4, 0],
];
const LJUD = [], ut = []; let t = 0;
for (const [id, a, b, c] of RADER) {
  const [malin, efter, min] = NAMN[id] ? [a, 0.8, b] : [a, b, c];
  const q = malin == null ? null : ROST[id], d = +Math.max(min, q ? malin + q.l + efter : 0).toFixed(3);
  if (q?.fil) LJUD.push({ fil: q.fil, t: +(t + malin).toFixed(3), vol: 2.5 });   // ljud::las lägger på 0,4
  ut.push({ id, t: +t.toFixed(3), d, malin, l: q ? +q.l.toFixed(3) : 0, text: q ? q.text : '', tyst: !!q && !q.fil });
  for (const [, n, s] of SER.filter(x => x[0] === id)) { const e = ROST[n]; if (!e) continue;
    if (s + e.l + 0.5 > malin) throw new Error(`rad ${id}: "${e.text}" hinner inte före frågan`);
    if (e.fil) LJUD.push({ fil: e.fil, t: +(t + s).toFixed(3), vol: 2.5 });
    ut.at(-1).ser = { t: +(t + s).toFixed(3), l: +e.l.toFixed(3), text: e.text, tyst: !e.fil }; }
  t += d; }
const LANGD = +t.toFixed(3), tid = id => ut.find(r => r.id === id).t, slut = id => tid(id) + ut.find(r => r.id === id).d;
LJUD.push({ fil: SANG, t: tid('56s'), vol: SANGVOL / 0.4 });
// gissa-glad-plockig under allt utom sången, halverad på söndagen och efter sången; bitarna går 0,6 s i varandra. Filen är 252 s: arket börjar om från början
for (const [a, b, k, ut_, ss] of [[0, tid('28') + RADIO_PA, 1, 0.3, 0], [tid('31') - 0.3, tid('39'), 1, 0.6, tid('31') - 0.3], [tid('39'), tid('44'), 0.5, 0.6, tid('39')], [tid('44'), tid('56s'), 1, 0.8, 0], [slut('56s'), LANGD, 0.5, 2.5, 0]])
  LJUD.push({ fil: MUSIK, t: a, ss, langd: +(b - a + (ut_ === 0.6 ? 0.6 : 0)).toFixed(3), vol: +(MUSIKVOL * k / 0.4).toFixed(3), fadeIn: a ? 0.6 : 1.5, fade: ut_ });
// radion: från klicket, halverad under filten
for (const [a, b, k, ut_] of [[tid('28') + RADIO_PA, tid('30m'), 1, 0.6], [tid('30m'), tid('31'), 0.45, 0.8]])
  LJUD.push({ fil: RADIO, t: a, ss: +(a - tid('28') - RADIO_PA).toFixed(3), langd: +(b - a + (ut_ === 0.6 ? 0.6 : 0)).toFixed(3), vol: +(RADIOVOL * k / 0.4).toFixed(3), fadeIn: k === 1 ? 0.05 : 0.6, fade: ut_ });
// effekternas förstärkning: toppen till −6 dBFS, som i 109
const TOPP = {}; for (const m of ['steg', 'landa-mjuk', 'hopp-mjuk', 'pop', 'glimt', 'krita-ritar', 'pensel', 'brum-glad', 'brum-fniss', 'brum-gullig', 'kanin-gullig', 'ba-gullig', 'sand', 'grav', 'mums', 'bett-mjukt', 'prassel-tyg', 'plask', 'badanka-pip', 'skaka-vatten', 'gaspning', 'lagga-sig', 'lampa-klick', 'alg-hmm', 'alg-hihi', 'alg-suck'])
  if (existsSync(`${ROT}${EFF}${m}`)) for (const f of readdirSync(`${ROT}${EFF}${m}`)) if (f.endsWith('.m4a')) TOPP[`${m}/${f.slice(0, -4)}`] = f;
await Promise.all(Object.keys(TOPP).map(async k => { const { stderr } = spawnSync('ffmpeg', ['-hide_banner', '-i', `${ROT}${EFF}${k}.m4a`, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }); TOPP[k] = +(10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(stderr)[1])) / 20)).toFixed(4); }));
writeFileSync(HAR + 'src/rader.json', JSON.stringify({ LANGD, RADER: ut, LJUD, TOPP }, null, 1));
console.log(`${ut.length} rader, ${ut.filter(r => r.tyst).length} tysta (uppskattade), ${Math.floor(LANGD / 60)}:${(LANGD % 60).toFixed(1).padStart(4, '0')}, sången ${tid('56s')} s`);
