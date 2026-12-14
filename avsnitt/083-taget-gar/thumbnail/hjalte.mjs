// Hjältebilden till miniatyren: filmens scen (scener/spar/spar.js) när båda vinkar i tåget, med jubelansikten, utan träd, staket och moln och med kameran flyttad.
//   node avsnitt/083-taget-gar/thumbnail/hjalte.mjs  -> miniatyr-utan-text.png (1280 × 720)
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const H = dirname(fileURLToPath(import.meta.url)), L = join(H, '../scener/spar'), U = join(H, 'hjalte');
let s = readFileSync(join(L, 'spar.js'), 'utf8');
const byt = (a, b) => { if (s.split(a).length !== 2) throw new Error('hittar inte: ' + a); s = s.replace(a, () => b); };
byt("solros: V(0.16, 0.4, 1.75)", "solros: V(-0.253, 0.355, 1.7, { dx: 0, dy: 0.05 })");
byt("return [renaOgon(BL, f, s0 + FORE, true), p];", "f = { ...f, ...L.blanda('glad', 'jatteglad', 1), titt: [0, 0] }; return [renaOgon(BL, f, s0 + FORE, true), p];");
byt("k.m.visible = Math.abs(x) < 4.5;", "if (k.flik) k.flik.scale.setScalar(0.001); k.m.visible = false;");   // inget annat än tåget
byt("m.position.set(0, SIDA + hojd / 2 - 0.02, z); }", "m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.visible = k > 0.4; }");   // bara den främsta kullen: figurerna mot himlen
byt("MOLNEN.forEach(({ o: m, x, k }) => m.position.x =", "MOLNEN.forEach(({ o: m, x, k }) => m.position.x = 99 +");
const [SX, SS, SOLX] = (process.env.STN ?? '0.13,0.87,1.32').split(',').map(Number);
byt("STN.position.x = STOPP[s < 64 ? 0 : 1] - o; STN.visible = Math.abs(STN.position.x) < 4.5;", `STN.scale.setScalar(${SS}); STN.position.set(${SX} - HUSX * ${SS}, SIDA * (1 - ${SS}), 0); STN.visible = true; SOLEN.position.x = ${SOLX};`);   // stationen bakom tåget: mitten på husets x, storleken
byt('i === (s < 64 ? 0 : 1)', 'i === 0');   // trästationen (Sannas val till miniatyren), inte huset hemma
byt('tx(516), ty(635)', 'tx(597), ty(635)');   // lammet längre fram i vagnen, så att det går fritt från strimman
writeFileSync(join(U, 'spar.js'), s); copyFileSync(join(L, 'index.html'), join(U, 'index.html'));
execFileSync('node', [join(H, '../scener/render.mjs'), U, '77.3'], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', join(U, 'stills/77.3.jpg'), '-vf', 'scale=1280:720,eq=saturation=1.07', process.env.UT ?? join(H, 'miniatyr-utan-text.png')]);
