// 112 Vad gör kaninen?: radernas tider, rösten och musiken → src/rader.json (läses av src/rader.rs). Samma sätt som 115.
//   node avsnitt/112-vad-gor-kaninen/fframes/bygg-rader.mjs
// Rösten: finns assets/ljud/roster/vad-gor-kaninen/<NN-namn>.m4a mäts filen och läggs in. Annars uppskattas längden ur texten
// (0,73 s + 0,0405 s per tecken + 0,254 s per paus: Malins 60 filer i 109) och raden är tyst. Alla rörelser hänger på radernas början och hålls
// till radens slut, så med riktiga tider räcker det att spela in, köra om det här skriptet och rendera.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, MAPP = 'assets/ljud/roster/vad-gor-kaninen/';
const probe = f => +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', ROT + f], { encoding: 'utf8' }).stdout;
// när ordet börjar i "Jag vet! Tvättar sig!": slutet på filens första paus (ett knäpp under 60 ms mitt i pausen räknas inte som ord), annars 0,86 s (109:s medel)
const ordet = (s, fil) => { if (!/^Jag vet/.test(s)) return 0; if (!fil) return 0.86;
  const p = [...spawnSync('ffmpeg', ['-hide_banner', '-ss', '0.25', '-i', ROT + fil, '-af', 'silencedetect=n=-35dB:d=0.12', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.matchAll(/silence_start: ([-\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map(m => [+m[1], +m[2]]).filter(m => m[0] > 0.05);
  let k = 0; while (p[k + 1] && p[k + 1][0] - p[k][1] < 0.06) k++;
  return (p[k]?.[1] ?? 0.61) + 0.25; };
const ROST = Object.fromEntries(readFileSync(HAR + '../rost.txt', 'utf8').trim().split('\n').map(l => { const [, n, s] = /^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)$/.exec(l);
  const fil = existsSync(`${ROT}${MAPP}${n}.m4a`) ? `${MAPP}${n}.m4a` : null;
  return [n.split('-')[0], { text: s, fil, l: fil ? probe(fil) : 0.726 + 0.0405 * s.length + 0.254 * (s.match(/[!.,?…]+ (?=\S)/g) || []).length, ord: ordet(s, fil) }]; }));
// musiken: gissa-glad-piano (filtpiano, gitarr, kontrabas, 86 slag/min, C-dur; 3:43, -20,1 LUFS) lågt, ca -35,5 LUFS i filmen som förut
// (Sanna 2027-01-01 om Landet: "music is too boring, we need something more happy but not too hectic"). DEL = 8 takter, tio delar i filen
const MUSIK = 'assets/ljud/musik/gissa-ljudet/glad/gissa-glad-piano.m4a', MUSIKVOL = 0.17, MUSIKLANGD = 223.256, DEL = MUSIKLANGD / 10, FRAGA = 2.5;
// [rad, Malin börjar (s in, efter handlingen), paus efter repliken, radens minsta längd för rörelsen]
const RADER = [
  ['00', null, 0, 0.8], ['01', 2.3, 1.0, 6.4], ['02', 0.5, 0.8, 0], ['02s', null, 0, 3.6],
  ['03', 2.2, FRAGA, 0], ['04', 0.2, 0.9, 0], ['05', 0.4, 0.9, 0], ['06', 1.0, 0.9, 3.9], ['06s', null, 0, 4.8],
  ['07', 2.5, FRAGA, 0], ['08', 0.2, 0.9, 0], ['09', 0.4, 0.9, 0], ['10', 1.0, 0.9, 3.2], ['10s', null, 0, 4.0],
  ['11', 2.7, FRAGA, 0], ['12', 0.3, 0.8, 0], ['13', 0.4, 0.3, 1.7], ['14', 1.3, 1.1, 3.0], ['15', 0.4, 0.9, 0], ['16', 0.7, 0.9, 3.0],
  ['17', 1.8, FRAGA, 0], ['18', 0.2, 0.9, 0], ['19', 0.5, 0.9, 2.7], ['20', 1.4, 1.1, 0], ['20s', null, 0, 4.5],
  ['21', 2.2, FRAGA, 0], ['22', 0.2, 0.9, 0], ['23', 0.7, 0.9, 2.7], ['24', 0.9, 0.9, 5.2], ['24s', null, 0, 7.0],
  ['25', 2.2, FRAGA, 0], ['26', 0.5, 0.9, 0], ['27', 0.4, 0.3, 1.6], ['28', 0.5, 1.1, 2.6], ['29', 0.4, 0.9, 0], ['30', 0.6, 0.9, 0], ['30s', null, 0, 2.7],
  ['31', 5.4, FRAGA, 0], ['32', 0.2, 0.9, 0], ['33', 0.5, 0.9, 0], ['34', 0.5, 0.9, 0], ['34s', null, 0, 4.6],
  ['35', 0.6, 0.9, 3.8], ['36', 1.2, FRAGA, 0], ['37', 0.5, 0.8, 0], ['38', 0.4, 0.4, 1.9], ['39', 0.5, 1.1, 2.6], ['40', 0.5, 0.9, 0], ['41', 3.3, 1.0, 5.4], ['42', 0.6, 1.2, 0],
  ['43', 4.6, 1.0, 7.2],
  ['44', 1.5, FRAGA + 0.4, 0], ['45', 0.3, 1.1, 0], ['46', 0.6, 1.1, 2.9], ['47', 3.7, 1.4, 0],
  ['48', 1.6, 0.6, 4.2], ...['49', '50', '51', '52', '53', '54', '55'].map(n => [n, 0.35, 0.6, 2.4]), ['56', 0.4, 0.7, 2.5], ['57', 0.4, 0.9, 2.7],
  ['58', 2.5, 2.2, 0],
];
const LJUD = [], ut = []; let t = 0;
for (const [id, malin, efter, min] of RADER) {
  const q = malin == null ? null : ROST[id], d = +Math.max(min, q ? malin + q.l + efter : 0).toFixed(3);
  if (q?.fil) LJUD.push({ fil: q.fil, t: +(t + malin).toFixed(3), vol: 2.5 });   // ljud::las lägger på 0,4
  ut.push({ id, t: +t.toFixed(3), d, malin, l: q ? +q.l.toFixed(3) : 0, ord: q ? +(malin + q.ord).toFixed(3) : 0, text: q ? q.text : '', tyst: !!q && !q.fil });
  t += d; }
if (ut.filter(r => r.text).length !== Object.keys(ROST).length) throw new Error('rader utan replik eller repliker utan rad');
const LANGD = +t.toFixed(3), tid = id => ut.find(r => r.id === id).t;
// musiken från 0, halverad från sängen (samma ställe i filen); bitarna går 0,6 s i varandra. Är filmen längre än filen går den fyra delar
// (32 takter) bakåt vid arket, så att takten håller
const ark = tid('48'), lang = LANGD > MUSIKLANGD;
for (const [a, b, k, ss, sist] of [[0, tid('44'), 1, 0, false], ...(lang ? [[tid('44'), ark, 0.5, tid('44'), false], [ark, LANGD, 0.5, +(ark - 4 * DEL).toFixed(3), true]] : [[tid('44'), LANGD, 0.5, tid('44'), true]])])
  LJUD.push({ fil: MUSIK, t: a, ss, langd: +(b - a + (sist ? 0 : 0.6)).toFixed(3), vol: +(MUSIKVOL * k / 0.4).toFixed(3), fadeIn: a ? 0.6 : 1.5, fade: sist ? 2.5 : 0.6 });
writeFileSync(HAR + 'src/rader.json', JSON.stringify({ LANGD, RADER: ut, LJUD }, null, 1));
console.log(`${ut.length} rader, ${ut.filter(r => r.tyst).length} tysta (uppskattade), ${Math.floor(LANGD / 60)}:${(LANGD % 60).toFixed(1).padStart(4, '0')}, sängen ${tid('44')} s`);
