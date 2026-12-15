// Hjältebilden till miniatyren: lekrummet (scener/angen/angen.js) med det färdiga huset, solen och musen, grisen jätteglad och vinkande
// till höger om huset, så att vänstra tredjedelen (strimman) bara har vägg. Kameran är en egen vy.
//   node avsnitt/085-fyrkant-trekant-cirkel/thumbnail/hjalte.mjs  -> miniatyr-utan-text.png (1280 × 720)
//   KAM=x,y,d GRIS=x MUS=x SOL=dx,dy T=tid ändrar utsnittet.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const H = dirname(fileURLToPath(import.meta.url)), L = join(H, '../scener/angen'), U = join(H, 'hjalte');
let s = readFileSync(join(L, 'angen.js'), 'utf8');
const byt = (a, b) => { if (s.split(a).length !== 2) throw new Error('hittar inte: ' + a); s = s.replace(a, () => b); };
const [KX, KY, KD] = (process.env.KAM ?? '0.38,0.4,1.9').split(',').map(Number), PX = process.env.GRIS ?? '0.78', MUX = process.env.MUS ?? '0.52', T = process.env.T ?? '133.2', SOL = (process.env.SOL ?? '-0.08,0.04').split(',').map(Number);
byt("const f0 = oj ? R('forvanad')", "const f0 = 1 ? R('jatteglad') : oj ? R('forvanad')");
byt("if (uppe) CIRK.position.y += 0.09 * hopp(2);", `if (uppe) CIRK.position.y += 0.09 * hopp(2); CIRK.position.x += ${SOL[0]}; CIRK.position.y += ${SOL[1]};`);   // solen lite bort från grisens öra
byt("const x = s > BYTE ? GX :", `const x = s > BYTE ? ${PX} :`);
byt("else stall(MUS, MX + 0.06 + o.dx,", `else stall(MUS, ${MUX} + o.dx,`);
byt("avsked: V(-0.12, 0.32, 1.3) };", `avsked: V(-0.12, 0.32, 1.3), mini: V(${KX}, ${KY}, ${KD}) };`);
byt("for (const [t, n, d] of KAMERA) if", "KAM.vy(0, 'mini'); for (const [t, n, d] of []) if");
writeFileSync(join(U, 'angen.js'), s); copyFileSync(join(L, 'index.html'), join(U, 'index.html'));
execFileSync('node', [join(H, '../scener/render.mjs'), U, T], { stdio: 'inherit' });
execFileSync('ffmpeg', ['-nostdin', '-loglevel', 'error', '-y', '-i', join(U, `stills/${T}.jpg`), '-vf', 'scale=1280:720', process.env.UT ?? join(H, 'miniatyr-utan-text.png')]);
