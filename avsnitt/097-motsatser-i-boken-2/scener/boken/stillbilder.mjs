// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a), som 099. Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/097-motsatser-i-boken-2/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from './rader.mjs';
const HAR = new URL('.', import.meta.url).pathname;
const NAR = { '01': 1.0, '02': 4.0, '03': 2.4, '04': 2.6, '05': 2.3, '06': 1.0, '07': 5.5, '08': 1.6, '09': 1.6, '10': 1.6, '11': 3.0, '12': 3.95, '13': 1.8,
  '14': 2.4, '15': 0.8, '16': 1.5, '18': 3.9, '19': 2.2, '20': 3.9, '21': 1.0, '22b': 1.35, '24b': 2.4, '23': 1.5, '25': 3.0, '26': 2.0, '27': 1.2,
  '28': 1.5, '29': 1.3, '30': 0.6, '31': 2.0, '33': 2.2, '34': 2.0, '35': 1.2, '36': 2.0, '37': 1.2, '38': 1.5, '39': 1.0 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + (NAR[r.id] ?? 0.6 * r.d)).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
