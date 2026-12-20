// 101 utkast 5 (manus 4, Brage): ljudspåret ur ../storyboard/rader-4.mjs, som utkast-3/bygg.mjs blandar det (Malin, effekterna, skogsmattan),
// plus introts musik i rad 01–02: Kritans boks melodi (E, Storybook Lullaby) som platshållare, tills Sanna valt (manus-3.md, öppna frågor).
// node avsnitt/101-var-ar-mamma/utkast-5/ljud.mjs  →  film/ljud.m4a
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { RADER, ROST, ROSTMAPP, MATTA } from '../storyboard/rader-4.mjs';
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/' + (ROSTMAPP ? ROSTMAPP + '/' : '');
let t = 0; for (const r of RADER) { r.t = t; t += r.d; } const LANGD = t;
const ljud = [], saknas = new Set();
const med = (f, s, v, x) => existsSync(f) ? ljud.push([f, s, v, x]) : saknas.add(f.replace(ROT, ''));
const TOPP = {}, jamn = f => existsSync(f) ? TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20) : 1;
// berättaren till samma ljudstyrka som Malin (-19 LUFS): Brages tagning ligger ca 10 dB lägre (Sanna 20/12: "soundtrack is way too big")
const LUFS = {}, rost = f => existsSync(f) ? LUFS[f] ??= 10 ** ((-19 - parseFloat(/I:\s+([-0-9.]+) LUFS\s*\n\s*Threshold/.exec(spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)?.[1] ?? -19)) / 20) : 1;
const MATT_SKALA = 0.7;   // djungelbädden lite lägre under berättaren
for (let s = 2, f = EFF + MATTA[0], l = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]); s < LANGD - 8; s += l) med(f, s, MATTA[1] * MATT_SKALA * jamn(f));
for (const r of RADER) {
  for (const [n, o] of r.malin || []) { const f = RÖST + ROST[n - 1][0] + '.m4a'; med(f, r.t + o, ROST[n - 1][0].startsWith('var-ar-mamma-4/') ? rost(f) : 1.0); }
  for (const [f, o, v, x] of r.ljud || []) if (f) med(EFF + f + '.m4a', r.t + o, (v ?? 0.6) * jamn(EFF + f + '.m4a'), x);
}
// musiken (../musik.md, Sanna 20/12: egen dinomusik, "more subtle", "b, 6.8 s"): jingeln från 0 s, bädden svagt från rad 03,
// tyst i "var är mamma?" (rad 24–26), tillbaka från rad 27 och ut före slutet, som börjar 10 s före rad 41 så att höjdpunkten (12–17 s in) blir återseendet
const MU = ROT + 'assets/ljud/musik/dino/', rad = id => RADER.find(r => r.id === id).t;
const BADD = 0.05, ut = rad('41') - 10;
med(MU + 'dino-jingel-b.m4a', 0, 0.08);   // introt var för stort (Sanna 20/12: "opening sound is too big"), förut 0.15
med(MU + 'dino-badd.m4a', rad('03'), BADD, { in: 3 });
med(MU + 'dino-badd.m4a', rad('03') + 90, BADD, { langd: rad('24') - rad('03') - 90, fade: 3 });
med(MU + 'dino-badd.m4a', rad('27'), BADD, { langd: ut + 2 - rad('27'), fade: 3, in: 3 });
med(MU + 'dino-slut.m4a', ut, 0.11);
if (saknas.size) console.log(`saknas (tyst): ${[...saknas].join(', ')}`);
const fil = ljud.map(([, s, v, x], i) => `[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,${x?.in ? `afade=t=in:d=${x.in},` : ''}${x?.langd ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - x.fade}:d=${x.fade},` : ''}adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
  + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,atrim=0:${LANGD}[ut]`;
mkdirSync(HÄR + '../film', { recursive: true });
const UT = HÄR + '../film/utkast-5-ljud.m4a';
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...ljud.flatMap(([f]) => ['-i', f]), '-filter_complex', fil, '-map', '[ut]', '-c:a', 'aac', '-b:a', '192k', '-t', String(LANGD), UT]);
console.log(`klar: ${UT} (${LANGD.toFixed(2)} s, ${ljud.length} ljud)`);
