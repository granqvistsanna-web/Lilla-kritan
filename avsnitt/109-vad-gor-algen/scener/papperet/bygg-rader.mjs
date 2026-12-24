// 109 Vad gör älgen?, grind 6: tiderna, rösten och musiken till scenen → rader.json (läses av index.html, alg.js, kanin.js och qa-scen.py).
//   node avsnitt/109-vad-gor-algen/scener/papperet/bygg-rader.mjs
// Allt kommer ur animatiken (../../storyboard/rader.mjs, godkänd 2026-12-23). ANDRA är det filmen ändrar: en rad som behöver längre tid
// för en riktig rörelse (d) eller en replik som flyttas (malin). Effekterna läggs i sidan: radernas listor är utgångsläget, alg.js flyttar dem dit rörelsen landar.
import { RADER, ROST, MUSIK, ROSTMAPP, MARKEN } from '../../storyboard/rader.mjs';
import { spawnSync } from 'node:child_process';
import { writeFileSync, existsSync, readdirSync } from 'node:fs';
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../../', import.meta.url).pathname, EFF = 'assets/ljud/effekter/';
const { ANDRA, MUSIKVOL } = await import("./andra.mjs");
const TOPP = {}, jamn = f => TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', ROT + f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20);   // topp −6 dBFS, som i animatiken
const nr = id => ROST.findIndex(q => q[0].startsWith(id + '-')) + 1, LJUD = [], ut = [];
let t = 0;
for (const r of RADER) { const a = ANDRA[r.id] || {}, d = a.d ?? r.d, ljud = r.ljud, malin = a.malin ?? r.malin;
  for (const [n, o] of malin) LJUD.push({ fil: `assets/ljud/roster/${ROSTMAPP}/${ROST[nr(n) - 1][0]}.m4a`, t: +(t + o).toFixed(3), vol: +(({ 46: 1.4, 57: 1.4, 58: 1.6 }[n] ?? 1) / 0.4).toFixed(3) });   // render.mjs lägger på 0,4
  for (const [f] of ljud) if (!existsSync(`${ROT}${EFF}${f}.m4a`)) throw new Error('saknas ' + f);
  ut.push({ id: r.id, t: +t.toFixed(3), d, bild: r.bild, malin: malin.map(([n, o]) => [nr(n), o]), ljud }); t += d; }
const LANGD = +t.toFixed(3), tid = id => ut.find(r => r.id === id).t;
// musiken lågt under hela filmen, halverad när älgen sover och efter hej då (som animatiken); bitarna går 0,6 s i varandra
const bitar = [[0, tid('43'), 1], [tid('43'), tid('49'), 0.5], [tid('49'), tid('59'), 1], [tid('59'), LANGD, 0.5]];
bitar.forEach(([a, b, k], i) => LJUD.push({ fil: MUSIK.fil, t: a, ss: a, langd: +(b - a + (i < 3 ? 0.6 : 0)).toFixed(3), vol: +(MUSIKVOL * k / 0.4).toFixed(3), fadeIn: i ? 0.6 : 1.5, fade: i < 3 ? 0.6 : 3 }));
// effekternas styrka: toppen jämnad till −6 dBFS för varje fil i mapparna som raderna (och alg.js) använder; sidan räknar vol × TOPP
const TOPPAR = {}; for (const m of new Set([...RADER.flatMap(r => r.ljud.map(l => l[0].split('/')[0])), 'steg', 'hopp-mjuk', 'landa-mjuk', 'sand', 'grav']))
  for (const f of readdirSync(`${ROT}${EFF}${m}`)) if (f.endsWith('.m4a')) TOPPAR[`${m}/${f.slice(0, -4)}`] = +jamn(`${EFF}${m}/${f}`).toFixed(4);
writeFileSync(HAR + 'rader.json', JSON.stringify({ LANGD, RADER: ut, ROST, LJUD, TOPP: TOPPAR, MARKEN: Object.fromEntries(Object.entries(MARKEN).map(([o, m]) => [o, { skiva: m.skiva, tilt: m.tilt }])) }));
console.log(`${ut.length} rader, ${LJUD.length} ljud, ${Math.floor(LANGD / 60)}:${(LANGD % 60).toFixed(1).padStart(4, '0')}`);
