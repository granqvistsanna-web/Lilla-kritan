// Ljudnivåerna (som 090): varje effektfils förstärkning till −6 dBFS topp, så att vol i rader.mjs betyder samma sak i filmen som i animatiken.
// Gör också de tre bearbetade ljuden ur grind 4 (ljud/provlyssna-ljud.py) till filer i ../../ljud/bearbetade/. Kör om när en rad får ett nytt ljud.
//   node avsnitt/093-god-natt-bondgarden-i-boken/scener/boken/nivaer.mjs   → nivaer.json { fil: förstärkning }
import { spawnSync, execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { RADER, MATTA } from '../../storyboard/rader.mjs';
const ROT = new URL('../../../../', import.meta.url).pathname, EFF = ROT + 'assets/ljud/effekter/', BEA = new URL('../../ljud/bearbetade/', import.meta.url).pathname;
export const SPEC = { MOTORSTOPP: ['tuff-tuff/tuff-tuff-2', 'atrim=0:4,asetrate=44100*0.92,aresample=44100,lowpass=f=2500,afade=t=out:st=1.2:d=2.8', 'motorstopp'],
  GASP_KO: ['gaspning/gaspning-2', 'asetrate=44100*0.82,aresample=44100', 'gasp-ko'], GASP_LAMM: ['gaspning/gaspning-2', 'asetrate=44100*1.18,aresample=44100,atrim=0:1.3,afade=t=out:st=1.0:d=0.3', 'gasp-lamm'] };
mkdirSync(BEA, { recursive: true });
for (const [, [f, af, ut]] of Object.entries(SPEC)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', EFF + f + '.m4a', '-af', af, '-c:a', 'aac', '-b:a', '160k', BEA + ut + '.m4a']);
const fil = f => SPEC[f] ? BEA + SPEC[f][2] + '.m4a' : EFF + f + '.m4a', ut = {};
for (const f of new Set([MATTA[0], ...RADER.flatMap(r => (r.ljud || []).map(l => l[0]))])) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-i', fil(f), '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  ut[f] = +(10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(s)[1])) / 20)).toFixed(3); }
writeFileSync(new URL('nivaer.json', import.meta.url), JSON.stringify(ut, null, 1)); console.log(Object.keys(ut).length, 'filer');
