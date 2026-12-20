// 101 utkast 4 (3D): det Rust läser ur manus 2:s tidtabell, och bilderna med text.
//   node avsnitt/101-var-ar-mamma/fframes/forbered.mjs
// → src/rader.rs: radernas start och längd (s) och Malins repliker (start, längd), ur ../storyboard/rader-2.mjs (samma tider som utkast 3)
// → media/titel-N.png: titelns bokstäver i Fredoka 700 (fs 170, ormbunksgrön med krämvit kant, som utkast 3), en bild per bokstav,
//   alla 240 × 260 med baslinjen på y 200 och bokstavens mitt på x 120; bredderna i rader.rs (TITEL_W)
// → media/siffra-N.png: räknarens siffror 1–3 (Fredoka 700, fs 150, rosa #E2558C), 200 × 200 med siffrans mitt i mitten
import { writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { RADER, ROST } from '../storyboard/rader-4.mjs';
const HAR = dirname(fileURLToPath(import.meta.url));

let t = 0; for (const r of RADER) { r.t = t; t += r.d; }
const f = x => x.toFixed(3);
let rs = `// genererad av forbered.mjs ur ../storyboard/rader-4.mjs (manus 4, Brage), ändra inte för hand\n`;
rs += `pub const SCENLANGD: f64 = ${f(t)};\n`;
rs += `/// (id, start, längd)\npub const RADER: [(&str, f64, f64); ${RADER.length}] = [${RADER.map(r => `("${r.id}", ${f(r.t)}, ${f(r.d)})`).join(', ')}];\n`;
const M = RADER.flatMap(r => (r.malin || []).map(([n, o]) => [ROST[n - 1][0], r.t + o, ROST[n - 1][1]]));
rs += `/// Malins repliker: (fil, start, längd)\npub const MALIN: [(&str, f64, f64); ${M.length}] = [${M.map(([n, s, l]) => `("${n}", ${f(s)}, ${f(l)})`).join(', ')}];\n`;

const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const b = await chromium.launch(), p = await b.newPage();
await p.setContent(`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&display=block"></head><body></body></html>`, { waitUntil: 'networkidle' });
const bilder = await p.evaluate(async () => {
  await document.fonts.load('700 170px Fredoka');
  const ut = { titel: [], w: [], siffror: [] };
  const txt = 'Var är mamma?';
  for (const c of txt) {
    const k = document.createElement('canvas'); k.width = 240; k.height = 260; const x = k.getContext('2d');
    x.font = '700 170px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    x.lineWidth = 18; x.strokeStyle = '#FFFDF6'; x.strokeText(c, 120, 200); x.fillStyle = '#4E9A4A'; x.fillText(c, 120, 200);
    ut.titel.push(k.toDataURL('image/png')); ut.w.push(x.measureText(c).width);
  }
  for (const n of [1, 2, 3]) {
    const k = document.createElement('canvas'); k.width = 200; k.height = 200; const x = k.getContext('2d');
    x.font = '700 150px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#E2558C'; x.fillText(String(n), 100, 152);
    ut.siffror.push(k.toDataURL('image/png'));
  }
  return ut;
});
await b.close();
await mkdir(join(HAR, 'media'), { recursive: true });
for (const [i, d] of bilder.titel.entries()) await writeFile(join(HAR, `media/titel-${i}.png`), Buffer.from(d.split(',')[1], 'base64'));
for (const [i, d] of bilder.siffror.entries()) await writeFile(join(HAR, `media/siffra-${i + 1}.png`), Buffer.from(d.split(',')[1], 'base64'));
rs += `/// titelns bokstäver (media/titel-N.png) och deras bredd i px vid fs 170\npub const TITEL_W: [f64; ${bilder.w.length}] = [${bilder.w.map(f).join(', ')}];\n`;
await writeFile(join(HAR, 'src/rader.rs'), rs);
console.log(`rader.rs: ${RADER.length} rader, ${M.length} repliker, ${f(t)} s; ${bilder.titel.length} bokstäver, 3 siffror`);
