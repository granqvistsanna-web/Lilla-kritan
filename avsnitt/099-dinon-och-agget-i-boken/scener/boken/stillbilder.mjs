// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a), som 090. Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/099-dinon-och-agget-i-boken/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const HAR = new URL('.', import.meta.url).pathname;
const NAR = { '01': 2.2, '02': 4.0, '03': 4.5, '04': 1.2, '05': 1.4, '07': 1.6, '08': 3.5, '09': 2.0, '10': 0.6, '11': 3.4, '12': 1.2, '13': 0.2, '14': 3.0, '15': 1.7,
  '18': 1.5, '19': 1.4, '20': 1.0, '21': 1.5, '21b': 2.8, '22': 1.6, '24a': 2.6, '24b': 2.2, '25': 2.5, '26': 1.5, '27': 1.0, '28': 2.6, '31': 1.2, '32': 1.5, '33': 1.8 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + (NAR[r.id] ?? 0.6 * r.d)).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
