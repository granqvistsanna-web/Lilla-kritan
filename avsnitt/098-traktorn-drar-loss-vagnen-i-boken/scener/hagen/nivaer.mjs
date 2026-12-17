// Ljudnivåerna (som 093): varje effektfils förstärkning till −6 dBFS topp, så att vol i rader.mjs betyder samma sak i filmen som i animatiken.
// Kör om när en rad får ett nytt ljud:   node avsnitt/098-traktorn-drar-loss-vagnen-i-boken/scener/hagen/nivaer.mjs   → nivaer.json { fil: förstärkning }
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { RADER, MATTA } from '../../storyboard/rader.mjs';
const EFF = new URL('../../../../assets/ljud/effekter/', import.meta.url).pathname, ut = {};
for (const f of new Set([MATTA[0], ...RADER.flatMap(r => (r.ljud || []).map(l => l[0]))])) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', EFF + f + (f === MATTA[0] ? '.mp3' : '.m4a'), '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  ut[f] = +(10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(s)[1])) / 20)).toFixed(3); }
writeFileSync(new URL('nivaer.json', import.meta.url), JSON.stringify(ut, null, 1)); console.log(Object.keys(ut).length, 'filer');
