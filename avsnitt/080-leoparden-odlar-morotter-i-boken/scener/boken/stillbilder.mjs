// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a). Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/080-leoparden-odlar-morotter-i-boken/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const HAR = new URL('.', import.meta.url).pathname, NAR = { '01': 1, '02': 3.6, '03': 2, '04': 2.5, '05': 2.5, '06': 2.2, '07': 3, '08': 2.5, '09': 2, '10': 2.2, '10b': 2.3, '11': 2.2, '12': 2, '13': 1.3, '14': 2.2, '15': 1.1, '15b': 2.25, '16': 1.2, '16b': 1.8, '16c': 1.9, '16d': 2, '17': 1.6, '18': 1.4, '18b': 1.2, '19': 1.6,
  '20': 2.9, '21': 2.6, '22': 1.6, '22b': 0.95, '23': 1.75, '24': 1.6, '25': 2.4, '26': 2.4, '27': 1, '28': 4.6, '28b': 3.2, '29': 3.9, '30': 1.2, '31': 1, '32': 1.45, '32b': 2.15, '32c1': 0.65, '32c2': 0.75, '32c3': 0.4, '33': 1.5, '34': 4.2, '35': 1, '36': 4.9, '37': 2.6, '38': 2, '39': 0.9, '40': 1.6, '41': 1.6, '42': 4.6 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + NAR[r.id]).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
