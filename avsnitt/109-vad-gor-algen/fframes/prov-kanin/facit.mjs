// Kaninprovet, JS-sidan: bildrutor ur data/lagen.json ritade av riggsidan själv, med spaden inlagd som i scener/papperet/kanin.js.
// Kopierar också bilderna till media/. → js/NN-namn.png och fall.json (f, p och spade per fall)
//   node avsnitt/109-vad-gor-algen/fframes/prov-kanin/facit.mjs   (från repots rot, sedan i den här mappen:)
//   cargo run --release -- frame $(seq -s, 0 36 | sed 's/,$//') -o rust; python3 jamfor.py
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..'), RIGG = 'assets/karaktarer/kaninen-kanel/premium', SPADE = 'assets/rekvisita/spade-rod/cut/spade-rod-tunn.png';
// [namn, rad, sekunder in i raden]
const FALL = [['graver-1', '25s', 0.05], ['graver-2', '25s', 0.4], ['graver-3', '25s', 0.65], ['graver-4', '25s', 0.85], ['graver-5', '25s', 1.1], ['graver-6', '25s', 3.0],
  ['vink-innan', '26', 1.8], ['vink-vander', '26', 1.95], ['vink-upp', '26', 2.7], ['vink-1', '26', 3.1], ['vink-2', '26', 3.35], ['vink-3', '26', 3.6], ['vink-ner', '26', 4.3],
  ['stannar-1', '28', 0.1], ['stannar-2', '28', 0.6], ['stannar-3', '28', 1.8],
  ['ruskar-1', '29', 0.15], ['ruskar-2', '29', 0.35], ['ruskar-3', '29', 0.6], ['ruskar-4', '29', 0.85], ['ruskar-5', '29', 1.1], ['graver-jatteglad', '29', 2.8],
  ['tittar', '32', 1.5], ['tittar-varandra', '33s', 1.0],
  ['bredvid-1', '34', 1.0], ['bredvid-2', '34', 3.0], ['bredvid-jatteglad', '35', 1.8], ['bredvid-3', '36', 1.2],
  ['hopp-1', '37', 0.45], ['hopp-2', '37', 0.8], ['hopp-3', '37', 1.1], ['hopp-4', '37', 1.4], ['hopp-5', '37', 1.75], ['hopp-6', '37', 3.0],
  ['hejda-upp', '38', 0.65], ['hejda-1', '38', 1.2], ['hejda-2', '38', 1.7]];
const { fps, rader, rutor } = JSON.parse(await readFile(join(HAR, '../data/lagen.json')));
const fall = FALL.map(([n, rad, s]) => { const ruta = Math.round((rader.find(r => r.id === rad).t + s) * fps), { syns, f, p, spade } = rutor[ruta].kanin;
  if (!syns) throw new Error('kaninen syns inte: ' + n); return { n, ruta, f, p, spade }; });

await mkdir(join(HAR, 'media'), { recursive: true }); await rm(join(HAR, 'js'), { recursive: true, force: true }); await mkdir(join(HAR, 'js'));
for (const n of ['ear-l', 'ear-r', 'tail', 'leg-l', 'leg-r', 'arm-l', 'arm-r', 'body-tom', 'mage', 'nos']) await copyFile(join(ROT, RIGG, `cut-tunn/kanel-${n}.png`), join(HAR, `media/kanel-${n}.png`));
await copyFile(join(ROT, SPADE), join(HAR, 'media/spade-rod-tunn.png'));

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer(async (req, res) => { try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(await readFile(fil)); } catch { res.writeHead(404); res.end(); } }).listen(0);
const b = await chromium.launch(), sida = await b.newPage({ viewport: { width: 1050, height: 975 } });
sida.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
await sida.goto(`http://localhost:${server.address().port}/${RIGG}/uttryck.html?bara=neutral&pose=neutral`);
await sida.evaluate(async spade => {   // som kanin.js, men utan boil och med figurens <g> i riggens egen ruta
  window.stilla = true; const $ = s => document.querySelector(s), svg = $('svg');
  document.documentElement.style.background = 'transparent'; document.body.style.cssText = 'margin:0;background:transparent;display:block;overflow:hidden';
  svg.style.cssText = 'display:block;width:100vw;height:100vh'; svg.setAttribute('viewBox', '-150 -250 1400 1300');
  svg.querySelector(':scope > rect').remove(); $('#etiketter').remove(); $('#figurer').innerHTML = ''; $('#figurer').removeAttribute('filter');
  const fig = window.fig = figur(960, 1000, 0.7); fig.removeAttribute('transform');
  fig.querySelector('.kropp').parentNode.insertAdjacentHTML('beforeend', `<image class="egen" href="${spade}" width="1024" height="1024"/>`);
  await Promise.all([...fig.querySelectorAll('image')].map(i => { const im = new Image(); im.src = new URL(i.getAttribute('href'), document.baseURI); return im.decode(); }));
}, '/' + SPADE);
for (const [i, c] of fall.entries()) {
  await sida.evaluate(({ f, p, spade }) => { const e = window.fig.querySelector('.egen'); e.setAttribute('display', spade ? 'inline' : 'none'); if (spade) e.setAttribute('transform', spade);
    rita(window.fig, f, p); return new Promise(k => requestAnimationFrame(() => requestAnimationFrame(k))); }, c);
  await sida.screenshot({ path: join(HAR, `js/${String(i).padStart(2, '0')}-${c.n}.png`), omitBackground: true });
}
await writeFile(join(HAR, 'fall.json'), JSON.stringify(fall, null, 1));
console.log(fall.length, 'fall', fall.map(c => `${c.n} (ruta ${c.ruta}, lyft ${c.p.lyft.toFixed(0)}, armar ${c.p.armar.map(a => a.toFixed(0))}, spade ${c.spade ? 'ja' : 'nej'})`).join('\n'));
await b.close(); server.close();
