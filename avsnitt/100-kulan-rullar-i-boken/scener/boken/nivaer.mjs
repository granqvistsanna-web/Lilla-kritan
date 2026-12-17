// Ljudnivåerna (som 093): varje effektfils förstärkning till −6 dBFS topp, så att vol betyder samma sak i filmen som i animatiken.
// Radernas ljud, mattan och scenens egna rörelseljud (boken.js EXTRA). Kör om när ett nytt ljud läggs till.
//   node avsnitt/100-kulan-rullar-i-boken/scener/boken/nivaer.mjs   → nivaer.json { fil: förstärkning }
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { RADER, MATTA } from './rader.mjs';
const EFF = new URL('../../../../assets/ljud/effekter/', import.meta.url).pathname, ut = {};
const EGNA = ['rull/rull-1', 'glid/glid-1', 'tra-knarr/tra-knarr-1', 'knack/knack-1', 'knack/knack-2', 'knack/knack-3', 'klonk/klonk-1', 'boing/boing-1', 'plopp/plopp-1', 'klockstolpe/klockstolpe-dong', 'klockstolpe/klockstolpe-ding', 'lampa-klick/lampa-klick-1', 'swoosh/swoosh-1'];
for (const f of new Set([MATTA[0], ...EGNA, ...RADER.flatMap(r => (r.ljud || []).map(l => l[0]))])) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', EFF + f + '.m4a', '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  ut[f] = +(10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(s)[1])) / 20)).toFixed(3); }
writeFileSync(new URL('nivaer.json', import.meta.url), JSON.stringify(ut, null, 1)); console.log(Object.keys(ut).length, 'filer');
