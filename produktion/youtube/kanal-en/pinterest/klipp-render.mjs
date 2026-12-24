// Gör Pinterest-klippen i klipp.html: klipp/klipp-NN.mp4 (1080×1920, H.264, filmens ljud), en stillbild per bit och klipp/granska.png.
//   node produktion/youtube/kanal-en/pinterest/klipp-render.mjs         -> alla
//   node produktion/youtube/kanal-en/pinterest/klipp-render.mjs 03 18   -> bara de här
// Filmens bitar beskärs till rutan, fogas ihop med raka klipp och får ramen ur klipp.html?klipp=NN ovanpå.
// Ett klipp i taget genom verktyg/rendera-plats.sh (högst två tunga jobb på datorn).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, dirname, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../../..'), K = join(HAR, 'klipp'), ids = process.argv.slice(2);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const data = await readFile(join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    res.writeHead(200, { 'content-type': TYP[extname(req.url.split('?')[0])] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const bas = `http://localhost:${server.address().port}/produktion/youtube/kanal-en/pinterest/klipp.html`;
const klar = async (p, url) => { await p.goto(url); await p.waitForSelector('body[data-klar]'); await p.waitForLoadState('networkidle'); };
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { cwd: ROT, stdio: 'inherit' });

// upp: bilden u px uppåt, och de nedersta raderna (golvet) utdragna i luckan under. ut (under 1): filmen mindre, så att mer får plats på bredden;
// luckan ovanför fylls med de översta raderna (väggen). Filmen är h hög, T = luckan ovanför (under 0: så mycket av filmens topp skärs bort).
const lager = (u = 0, h, i) => {
  const T = H - h - u; if (!u && !T) return '';
  const fyll = (n, y, hojd) => `[${n}${i}]crop=1080:4:0:${y},scale=1080:${hojd}:flags=bilinear,gblur=sigma=8[${n}f${i}];`, d = [T > 0 && 'a', 'o', u > 0 && 'n'].filter(Boolean);
  return `,split=${d.length}${d.map(n => `[${n}${i}]`).join('')};${T > 0 ? fyll('a', 0, T) : ''}[o${i}]${T < 0 ? `crop=1080:${h + T}:0:${-T}` : 'null'}[of${i}];${u > 0 ? fyll('n', h - 4, u) : ''}${d.map(n => `[${n}f${i}]`).join('')}vstack=${d.length}`;
};
await mkdir(K, { recursive: true });
const browser = await chromium.launch(), p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await klar(p, bas);
const H = Math.round(await p.evaluate('F') * 1080 * 1.08);   // filmens höjd i rutan, 1264
for (const k of (await p.evaluate('KLIPP')).filter(k => !ids.length || ids.includes(k.id))) {
  const ram = join(tmpdir(), `klipp-${k.id}-ram.png`), n = k.delar.length;
  await klar(p, `${bas}?klipp=${k.id}`);
  await p.screenshot({ path: ram, omitBackground: true });
  k.delar.forEach((d, i) => ff('-ss', d.start + d.langd / 2, '-i', k.film, '-frames:v', 1, '-vf', 'scale=960:-2', join(K, `klipp-${k.id}-${i + 1}.jpg`)));
  const h = Math.round(H * (k.ut || 1));
  const bitar = k.delar.map((d, i) => `[${i}:v]scale=-2:${h},crop=1080:${h}:${Math.round(d.x * h / 1080)}:0${lager(k.upp, h, i)},setsar=1,fps=30[v${i}];` +
    `[${i}:a]afade=t=in:d=0.15,afade=t=out:st=${(d.langd - 0.25).toFixed(2)}:d=0.25[a${i}];`).join('');
  execFileSync('bash', ['verktyg/rendera-plats.sh', 'ffmpeg', '-v', 'error', '-y', ...k.delar.flatMap(d => ['-ss', d.start, '-t', d.langd, '-i', k.film]), '-i', ram,
    '-filter_complex', `${bitar}${k.delar.map((_, i) => `[v${i}][a${i}]`).join('')}concat=n=${n}:v=1:a=1[v][a];[v]pad=1080:1920:0:0:color=${k.farg.replace('#', '0x')}[p];[p][${n}:v]overlay=0:0,format=yuv420p[ut]`,
    '-map', '[ut]', '-map', '[a]', '-c:v', 'libx264', '-crf', 18, '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', join(K, `klipp-${k.id}.mp4`)], { cwd: ROT, stdio: 'inherit' });
  console.log(`klipp-${k.id}.mp4`);
}
await p.setViewportSize({ width: 1470, height: 900 }); await klar(p, bas); await p.screenshot({ path: join(K, 'granska.png'), fullPage: true });
await browser.close(); server.close();
