// 101 utkast 5 (manus 3): ljudspåret ur ../storyboard/rader-3.mjs, som utkast-3/bygg.mjs blandar det (Malin, effekterna, skogsmattan),
// plus introts musik i rad 01–02: Kritans boks melodi (E, Storybook Lullaby) som platshållare, tills Sanna valt (manus-3.md, öppna frågor).
// node avsnitt/101-var-ar-mamma/utkast-5/ljud.mjs  →  film/ljud.m4a
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { RADER, ROST, ROSTMAPP, MATTA } from '../storyboard/rader-3.mjs';
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/' + (ROSTMAPP ? ROSTMAPP + '/' : '');
let t = 0; for (const r of RADER) { r.t = t; t += r.d; } const LANGD = t;
const ljud = [], saknas = new Set();
const med = (f, s, v, x) => existsSync(f) ? ljud.push([f, s, v, x]) : saknas.add(f.replace(ROT, ''));
const TOPP = {}, jamn = f => existsSync(f) ? TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20) : 1;
for (let s = 2, f = EFF + MATTA[0], l = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]); s < LANGD - 8; s += l) med(f, s, MATTA[1] * jamn(f));
for (const r of RADER) {
  for (const [n, o] of r.malin || []) med(RÖST + ROST[n - 1][0] + '.m4a', r.t + o, 1.0);
  for (const [f, o, v, x] of r.ljud || []) if (f) med(EFF + f + '.m4a', r.t + o, (v ?? 0.6) * jamn(EFF + f + '.m4a'), x);
}
// introts musik: 0 s till titeln är klar, tonas ut in i rad 03; lägre medan Malin säger rad 01
const r03 = RADER.find(r => r.id === '03').t;
med(ROT + 'assets/ljud/musik/kritans-bok.m4a', 0, 0.35, { langd: r03 + 1.0, fade: 2.5 });
if (saknas.size) console.log(`saknas (tyst): ${[...saknas].join(', ')}`);
const fil = ljud.map(([, s, v, x], i) => `[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,${x ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - x.fade}:d=${x.fade},` : ''}adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
  + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,atrim=0:${LANGD}[ut]`;
mkdirSync(HÄR + '../film', { recursive: true });
const UT = HÄR + '../film/utkast-5-ljud.m4a';
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...ljud.flatMap(([f]) => ['-i', f]), '-filter_complex', fil, '-map', '[ut]', '-c:a', 'aac', '-b:a', '192k', '-t', String(LANGD), UT]);
console.log(`klar: ${UT} (${LANGD.toFixed(2)} s, ${ljud.length} ljud)`);
