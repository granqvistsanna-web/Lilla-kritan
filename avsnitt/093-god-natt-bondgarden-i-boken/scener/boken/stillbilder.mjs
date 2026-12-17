// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a, som 090). Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/093-god-natt-bondgarden-i-boken/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const HAR = new URL('.', import.meta.url).pathname;
// lägena: djuret halvvägs ner (12, 15), lammet på väg (19), kritan som fyller (…a), stjärnan nyss tänd, vilorna mitt i
const NAR = { '01': 1, '02': 4.5, '03': 3.0, '04': 1.4, '05': 4.5, '06': 2.6, '07': 2.0, '08': 1.45, '13a': 1.45, '16a': 1.45, '20a': 1.45, '22': 1.45, '11': 0.9, '12': 1.0, '15': 1.1, '19': 1.3, '25a': 0.9, '31': 1.2 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + (NAR[r.id] ?? Math.min(0.6 * r.d, 6))).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
