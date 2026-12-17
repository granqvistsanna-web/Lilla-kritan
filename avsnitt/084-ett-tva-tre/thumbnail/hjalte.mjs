// Hjältebilden till miniatyren: filmens scen (scener/angen/angen.js) vid 1:41,5 när grodan skrattar med armarna upp,
// med de tre kycklingarna flyttade fram bredvid grodan och kameran närmare. Bilden spegelvänds, så att grodan står till höger
// och kycklingarna mellan strimman och grodan (Sanna 2026-12-17: kycklingarna ska synas bredvid grodan).
//   node avsnitt/084-ett-tva-tre/thumbnail/hjalte.mjs  -> miniatyr-utan-text.png (1280 × 720)
//   KAM=x,y,avstand och KX=x0,steg ändrar kameran och kycklingarnas plats
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const H = dirname(fileURLToPath(import.meta.url)), L = join(H, '../scener/angen'), U = join(H, 'hjalte'), T = '101.5';
const [CX, CY, CD] = (process.env.KAM ?? '0.03,0.33,1.25').split(',').map(Number);
const [KX0, KSTEG] = (process.env.KX ?? '-0.08,0.095').split(',').map(Number);
let s = readFileSync(join(L, 'angen.js'), 'utf8');
const byt = (a, b) => { if (s.split(a).length !== 2) throw new Error('hittar inte: ' + a); s = s.replace(a, () => b); };
byt('ut: [NX - 0.2 + 0.2 * i, 0.27 + 0.012 * (i % 2)]', `ut: [${KX0} + ${KSTEG} * i, 0.24 + 0.012 * (i % 2)]`);   // kycklingarna bredvid grodan
byt("[99.0, 'refrK', 1.1]", "[99.0, 'hjalte']");
byt('const VY = { ', `const VY = { hjalte: V(${CX}, ${CY}, ${CD}, { dx: 0 }), `);
mkdirSync(U, { recursive: true });
writeFileSync(join(U, 'angen.js'), s); copyFileSync(join(L, 'index.html'), join(U, 'index.html'));
execFileSync('node', [join(H, '../scener/render.mjs'), U, T], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', join(U, `stills/${T}.jpg`), '-vf', 'hflip,scale=1280:720', process.env.UT ?? join(H, 'miniatyr-utan-text.png')]);
