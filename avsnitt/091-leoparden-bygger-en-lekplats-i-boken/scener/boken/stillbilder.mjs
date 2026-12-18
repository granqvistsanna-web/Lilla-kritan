// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a). Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const HAR = new URL('.', import.meta.url).pathname, NAR = { '01': 1, '02': 4.0, '03': 1.0, 'g2': 2.5, 'g3': 2.8, 'g5': 2.3, 'g6': 2.2, '19': 1.8, '05': 3.0, '10': 2.8, '13': 1.9, '13b': 1.9, '14': 1.6, '15': 2.6, '18': 2.8, '20': 1.6, '21': 1.2, '26': 2.8, '27': 3.0, '28': 1.6, '29': 1.2, '30': 1.8, '31': 2.5, '33': 2.4, '34': 1.6, '36': 1.6, '41': 2.6, '43': 4.5 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + (NAR[r.id] ?? 0.6 * r.d)).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
