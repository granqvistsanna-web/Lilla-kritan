// Ljudnivåerna (som 100): varje effektfils förstärkning till −6 dBFS topp, så att vol betyder samma sak i filmen som i animatiken.
// Radernas ljud, mattan och scenens egna rörelseljud (boken.js EXTRA). Kör om när ett nytt ljud läggs till.
//   node avsnitt/099-dinon-och-agget-i-boken/scener/boken/nivaer.mjs   → nivaer.json { fil: förstärkning }
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { RADER, MATTA } from './rader.mjs';
const EFF = new URL('../../../../assets/ljud/effekter/', import.meta.url).pathname, ut = {};
const EGNA = ['hopp-mjuk/hopp-mjuk-1', 'hopp-mjuk/hopp-mjuk-2', 'hopp-mjuk/hopp-mjuk-3', 'rar-hej/rar-hej-1', 'rull/rull-1', 'rull/rull-2', 'tra-knarr/tra-knarr-1', 'tra-knarr/tra-knarr-2',
  'duns/duns-1', 'pip-dino/pip-dino-1', 'pip-dino/pip-dino-2', 'pip-dino/pip-dino-3', 'pop/pop-1', 'pop/pop-2', 'pop/pop-3', 'pop/pop-4'];
for (const f of new Set([MATTA[0].replace(/\.m4a$/, ''), ...EGNA, ...RADER.flatMap(r => (r.ljud || []).map(l => l[0]))])) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', EFF + f + '.m4a', '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const m = /max_volume: ([-0-9.]+)/.exec(s); if (!m) { console.log('saknas:', f); continue; }
  ut[f] = +(10 ** ((-6 - parseFloat(m[1])) / 20)).toFixed(3); }
writeFileSync(new URL('nivaer.json', import.meta.url), JSON.stringify(ut, null, 1)); console.log(Object.keys(ut).length, 'filer');
