// En stillbild per rad ur den riktiga scenen, i ett kontaktark med radnumren (grind 6a). Tiderna: s in i raden, när det viktigaste syns.
//   node avsnitt/090-leoparden-stadar-stallet-i-boken/scener/boken/stillbilder.mjs [rad …]   → stills/rad-*.jpg och ../../stillbilder-6a.jpg (alla rader)
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { RADER } from '../../storyboard/rader.mjs';
const HAR = new URL('.', import.meta.url).pathname, NAR = { '01': 1, '02': 3.6, '11': 4.5, '12': 2.2, '14': 3.0, '14b': 3.0, '15': 2.0, '16x': 2.5, '18': 3.0, '20b': 1.4, '20c': 1.6, '20d': 3.0, '21': 3.2, '24': 4.5, '25': 1.6, '36': 6.0 };
const vill = process.argv.slice(2), lista = []; let t = 0;
for (const r of RADER) { if (!vill.length || vill.includes(r.id)) lista.push([r.id, +(t + (NAR[r.id] ?? 0.6 * r.d)).toFixed(2)]); t += r.d; }
execFileSync('node', [HAR + '../render.mjs', HAR, ...lista.map(l => l[1])], { stdio: 'inherit' });
for (const [id, s] of lista) renameSync(`${HAR}stills/${s}.jpg`, `${HAR}stills/rad-${id}.jpg`);
const alla = RADER.map(r => r.id), ark = (ids, ut, kol) => execFileSync('python3', [HAR + 'ark.py', ut, kol, ...ids.map(id => `${HAR}stills/rad-${id}.jpg`)].map(String));
if (vill.length) ark(lista.map(l => l[0]), HAR + 'stills/urval.jpg', 3); else { ark(alla, HAR + '../../stillbilder-6a.jpg', 6); for (let i = 0; i < alla.length; i += 9) ark(alla.slice(i, i + 9), `${HAR}stills/del-${i / 9}.jpg`, 3); }
