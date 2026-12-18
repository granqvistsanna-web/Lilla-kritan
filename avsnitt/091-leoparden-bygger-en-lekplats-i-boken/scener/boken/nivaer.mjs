// Räknar varje effektfils topp, så att vol i rader.mjs betyder samma sak i filmen som i animatiken (−6 dBFS vid vol 1). Kör om när en rad får ett nytt ljud.
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/boken/nivaer.mjs   → nivaer.json { fil: förstärkning }
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const ROT = new URL('../../../../', import.meta.url).pathname, ut = {};
for (const f of new Set(RADER.flatMap(r => (r.ljud || []).map(l => l[0])))) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', `${ROT}assets/ljud/effekter/${f}.m4a`, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  ut[f] = +(10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(s)[1])) / 20)).toFixed(3); }
writeFileSync(new URL('nivaer.json', import.meta.url), JSON.stringify(ut, null, 1)); console.log(Object.keys(ut).length, 'filer');
