// Renderar en kodscen till 1920×1080, 30 fps. (Kopierad från 041 för 054.) Ingen sång: window.SANG sätts inte.
//   node render.mjs <scenmapp>              -> <scenmapp>/<scen>.mp4 (med sångbiten om scenen sätter window.SANG)
//   node render.mjs <scenmapp> 2 7.5 12     -> <scenmapp>/stills/<t>.jpg + stills/sheet.jpg
//   node render.mjs <scenmapp> --fran 30 --till 40   -> bara en del av scenen (snabbtest)
//   node render.mjs <scenmapp> --bara-ljud            -> bara <scen>-effekter.wav (skrivs också efter varje hel rendering)
//   node render.mjs <scenmapp> --snabb                -> förhandsvisning: 960×540, 15 fps, snabbare kodning (ca 4–8× fortare).
//                                                       Samma filnamn, så grovklippet tar den; slutrenderingen körs utan --snabb.
//   --de: tyska versionen, samma sak med -de (2026-12-13)
//   --pl: polska versionen, samma sak med -pl (2026-12-23)
//   --en (var som helst): engelska versionen, tajmad till ../en/sang.m4a via ../en/rader.txt (kit.js ?en);
//        filerna får -en: <scen>-en.mp4, <scen>-en-effekter.wav, stills-en/. Utan --en är allt som förut.
// Sidan hämtas via en liten lokal server från repots rot, så att kit.js kan läsa riggarnas json.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { rmSync } from 'node:fs';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { resolve, join, relative, basename, extname, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..'), SANG = join(HAR, '../sang-v5.m4a');
const args = process.argv.slice(2), PL = args.includes('--pl') && !!args.splice(args.indexOf('--pl'), 1), DE = args.includes('--de') && !!args.splice(args.indexOf('--de'), 1), EN = args.includes('--en') && !!args.splice(args.indexOf('--en'), 1), dir = resolve(args.shift());
const SANG_FIL = EN ? join(HAR, '../en/sang.m4a') : SANG, X = PL ? '-pl' : DE ? '-de' : EN ? '-en' : '', STILLS = join(dir, `stills${X}`);
const flagga = n => { const i = args.indexOf(n); return i < 0 ? undefined : +args.splice(i, 2)[1]; };
const baraLjud = args.includes('--bara-ljud') && !!args.splice(args.indexOf('--bara-ljud'), 1);
const snabb = args.includes('--snabb') && !!args.splice(args.indexOf('--snabb'), 1);
const fran = flagga('--fran') ?? 0, tillArg = flagga('--till'), ts = args;
const FPS = snabb ? 15 : 30, VY = snabb ? { width: 960, height: 540 } : { width: 1920, height: 1080 };
const KOD = snabb ? ['-preset', 'veryfast', '-crf', '23'] : ['-preset', 'medium', '-crf', '18'];
const VIDEO = process.platform === 'darwin' ? ['-c:v', 'h264_videotoolbox', '-b:v', snabb ? '4M' : '14M'] : ['-c:v', 'libx264', ...KOD];   // Macens hårdvarukodare, ca 2× fortare (prov på 006, 2026-12-05); molnet (Linux) kör x264

const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), data = await readFile(fil);   // läs först, så att en saknad fil blir 404
    res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(data); }
  catch { console.error('saknas:', req.url); res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/${relative(ROT, dir)}/index.html${PL ? '?pl' : DE ? '?de' : EN ? '?en' : ''}`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: VY });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
await p.evaluate(() => window.ready);
const seek = t => p.evaluate(t => window.seek(t), t);
const LANGD = args.includes('--langd') && !!args.splice(args.indexOf('--langd'), 1), UT = args.includes('--ut') ? resolve(args.splice(args.indexOf('--ut'), 2)[1]) : undefined;   // för verktyg/render-delat.mjs

if (ts.length) {
  await mkdir(STILLS, { recursive: true });
  const files = [];
  for (const t of ts) { await seek(+t); files.push(join(STILLS, `${t}.jpg`)); await p.screenshot({ path: files.at(-1), type: 'jpeg' }); }
  if (files.length === 1) { console.log(files[0]); process.exit(0); }
  const cols = Math.min(3, files.length), rows = Math.ceil(files.length / cols), n = cols * rows;
  const pads = Array.from({ length: n - files.length }, () => ['-f', 'lavfi', '-i', 'color=black:s=1920x1080:d=1']).flat();
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...files.flatMap(f => ['-i', f]), ...pads, '-filter_complex',
    Array.from({ length: n }, (_, i) => `[${i}:v]scale=640:360[v${i}];`).join('') + Array.from({ length: n }, (_, i) => `[v${i}]`).join('') + `xstack=inputs=${n}:grid=${cols}x${rows}`,
    '-frames:v', '1', join(STILLS, 'sheet.jpg')]);
  console.log(join(STILLS, 'sheet.jpg'));
} else {
  const { DURATION, SANG: sang, LJUD: ljud = [] } = await p.evaluate(() => ({ DURATION: window.DURATION, SANG: window.SANG, LJUD: window.LJUD }));
  const till = tillArg ?? DURATION, ut = UT ?? join(dir, `${basename(dir)}${X}${fran || tillArg ? `-${fran}-${till}` : ''}.mp4`);
  if (LANGD) { console.log(JSON.stringify({ langd: till - fran, fps: FPS, ut })); process.exit(0); }
  // Ljud: sångbiten (scenens t = 0 är sångens sang[0], tonas ut vid sang[1], sedan tystnad) + effekterna ur kit.ljud,
  // var och en fördröjd till sin tid, −8 dB × vol, loopar kortade med uttoning. Tysta (saknade) effekter hoppas över.
  const effekter = ljud.filter(c => c.fil && c.t < till && c.t + (c.langd ?? 30) > fran);
  const effektKedja = (ingang, kedja, namn, forst) => {
    for (const c of effekter) {
      const i = namn.length + forst, borja = Math.max(0, fran - c.t), fade = c.fade ?? 0.3;
      if (c.loop) ingang.push('-stream_loop', -1);
      ingang.push('-ss', borja + (c.ss ?? 0), '-i', join(ROT, c.fil));   // ss: börja så långt in i filen (en del av en replik)
      let f = `[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d=${c.fadeIn ?? 0.02}`;
      if (c.langd != null) { const l = Math.max(0.05, c.langd - borja); f += `,atrim=0:${l.toFixed(3)},afade=t=out:st=${Math.max(0, l - fade).toFixed(3)}:d=${(+fade).toFixed(3)}`; }   // toFixed: 5.55e-15 får ffmpeg att fela
      f += `,volume=${(c.vol * 0.4).toFixed(3)},adelay=${Math.round(Math.max(0, c.t - fran) * 1000)}:all=1[e${i}]`;
      kedja.push(f); namn.push(`[e${i}]`);
    }
  };
  const ingang = [], kedja = [], namn = [];
  if (sang) {
    const a = sang[0] + fran, len = Math.max(0, sang[1] - a);
    ingang.push('-ss', a, '-t', len, '-i', SANG_FIL);
    kedja.push(`[1:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=out:st=${Math.max(0, len - 0.4)}:d=0.4,apad[s0]`); namn.push('[s0]');
  }
  effektKedja(ingang, kedja, namn, 1);
  const ljudArg = namn.length ? [...ingang, '-filter_complex',
    [...kedja, `${namn.join('')}amix=inputs=${namn.length}:normalize=0:duration=longest,alimiter=limit=0.95,apad[a]`].join(';'),
    '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', '-t', till - fran] : [];
  // Bara effekterna (ingen sång), exakt scenens längd: <scen>-effekter.wav, som sammanslagningen lägger under hela sången.
  const effektWav = () => {
    const ing = ['-f', 'lavfi', '-t', till - fran, '-i', 'anullsrc=r=48000:cl=stereo'], ked = [], nmn = ['[0:a]'];
    effektKedja(ing, ked, nmn, 0);
    const wav = join(dir, `${basename(dir)}${X}-effekter.wav`), ra = join(dir, `${basename(dir)}${X}-effekter-ra.wav`);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ing, '-filter_complex',
      [...ked, `${nmn.join('')}amix=inputs=${nmn.length}:normalize=0:duration=first,alimiter=limit=0.95[a]`].join(';'),
      '-map', '[a]', '-t', till - fran, '-c:a', 'pcm_s16le', ra].map(String));
    // mastring (QA 25/11: −18,4 LUFS var för tyst): mät, höj till −14 LUFS, limiter sist så att toppen hamnar under −1 dBFS
    const fel = spawnSync('ffmpeg', ['-hide_banner', '-i', ra, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const I = +fel.match(/"input_i"\s*:\s*"(-?[\d.]+)"/)[1];
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', ra, '-af', `volume=${(-14 - I).toFixed(2)}dB,alimiter=limit=0.85:level=false`, '-c:a', 'pcm_s16le', wav]);
    rmSync(ra);
    console.log(wav);
  };
  if (baraLjud) { effektWav(); await b.close(); server.close(); process.exit(0); }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-i', '-', ...ljudArg,
    ...VIDEO, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', ut].map(String), { stdio: ['pipe', 'inherit', 'inherit'] });
  const n0 = Math.round(fran * FPS), n1 = Math.round(till * FPS);
  // Uppvärmning (feedback 2026-11-15, blink vid bitskarven): en bit som börjar mitt i scenen fick en första bildruta innan bilderna
  // hunnit målas (vit vägg, tomt bord). Söker till startrutan, väntar två bildrutor och en kort stund och slänger en skärmbild först.
  await seek(n0 / FPS); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(400); await p.screenshot({ type: 'jpeg' });
  for (let f = n0; f < n1; f++) { await seek(f / FPS); ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: snabb ? 85 : 92 })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log(`${ut}, ${(n1 - n0) / FPS} s`);
  if (!fran && tillArg == null) effektWav();
}
await b.close();
server.close();
