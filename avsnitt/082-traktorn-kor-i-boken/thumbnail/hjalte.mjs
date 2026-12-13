// Hjältebilden till miniatyren: filmens scen (scener/landet/landet.js) vid vinken, med jubelansikte, utan träd och moln och med kameran flyttad.
//   node avsnitt/082-traktorn-kor-i-boken/thumbnail/hjalte.mjs  -> miniatyr-utan-text.png (1280 × 720)
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const H = dirname(fileURLToPath(import.meta.url)), L = join(H, '../scener/landet'), U = join(H, 'hjalte');
let s = readFileSync(join(L, 'landet.js'), 'utf8');
const byt = (a, b) => { if (s.split(a).length !== 2) throw new Error('hittar inte: ' + a); s = s.replace(a, () => b); };
byt("vinken: V(0.2, 0.36, 0.7, { dy: 0.05 })", "vinken: V(0.055, 0.335, 0.95, { dx: 0, dy: 0.05 })");
byt("return [renaOgon(BL, f, s + FORE), p];", "f = { ...f, ...L.blanda('glad', 'jatteglad', 1), titt: [0, 0] }; return [renaOgon(BL, f, s + FORE), p];");
byt("k.m.visible = Math.abs(x) < 4.5;", "if (k.flik) k.flik.scale.setScalar(k.vajar === 0.06 ? 1 : 0.001); k.m.visible = k.vajar === 0.06 && Math.abs(x) < 4.5;");   // bara blommorna
byt("m.position.set(0, SIDA + hojd / 2 - 0.02, z);", "m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.visible = k > 0.4;");   // bara den främsta kullen: traktorn mot himlen
byt("hast.visible = s > 55", "hast.visible = false && s > 55");
writeFileSync(join(U, 'landet.js'), s); copyFileSync(join(L, 'index.html'), join(U, 'index.html'));
execFileSync('node', [join(H, '../scener/render.mjs'), U, '69.9'], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', join(U, 'stills/69.9.jpg'), '-vf', 'scale=1280:720', join(H, 'miniatyr-utan-text.png')]);
