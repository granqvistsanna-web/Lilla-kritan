// KOPIA av produktion/three-rum/render.mjs för språkens shorts (2026-12-26). Skillnad: Chromiums sidprocess kraschar ibland (SIGTRAP, sex gånger natten 25–26/12), och då väntar originalet för evigt.
// Här avslutas filmen med de rutor som hunnit skickas och koden 9, och gor.py fortsätter därifrån. SPRAK_CHROME=sökväg kör en annan webbläsare.
// Renderar en three.js-scen i produktion/three-rum/ till 1920×1080, 30 fps (samma upplägg som avsnittens render.mjs, utan sång; ljudet ur window.LJUD).
//   node render.mjs <scenmapp>                         -> <scenmapp>/<scen>.mp4
//   node render.mjs <scenmapp> 0 5 9.5                  -> <scenmapp>/stills/<t>.jpg + stills/sheet.jpg
//   node render.mjs <scenmapp> --kontroll [--steg 0.2] [--fran 2 --till 4]  -> inget går genom något, räknat i 3D (verktyg/qa-3d.js), var 0,2 s; listar tider med fel
//   node render.mjs <scenmapp> --facit [--steg 0.1] [--fran a --till b] [--ut f.json]  -> sidans window.FACIT_LAGE() per tid (facit för en Rust-port)
//   node render.mjs <scenmapp> --krita                  -> <scenmapp>/stills/krita/<teckning>.jpg: 9 bilder per teckning kritan ritar (in, 20–100 %, gisspausen, fyllningen)
//   node render.mjs <scenmapp> --snabb                  -> förhandsvisning 960×540, 15 fps (LK_FPS=30 före kommandot ger 30 fps, när en dans ska bedömas)
//   node render.mjs <scenmapp> --en                     -> engelska: sidan får ?en, filerna -en (<scen>-en.mp4, -en-effekter.wav, stills-en/)
//   node render.mjs <scenmapp> --fran 2 --till 4 [--ut fil.mp4] [--langd] [--bara-ljud] [--tider] [--fraga 'lucka=5&del=slut']   (för verktyg/render-delat.mjs)
//   LK_KODA=1 node render.mjs …                         -> filmen kodas inne i sidan (koda-i-sidan.js), utan en skärmbild per ruta: hela filmer ca 3× fortare på Macen, samma bild. Av från början.
// Sidan sätter window.ready (promise), window.seek(t) (promise, ritar bildrutan för tiden t) och window.DURATION.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { spawn, execFileSync } from 'node:child_process';
import { resolve, join, relative, basename, extname, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../../..');
const args = process.argv.slice(2), dir = resolve(args.shift());
const flagga = n => { const i = args.indexOf(n); return i < 0 ? undefined : +args.splice(i, 2)[1]; };
const ta = n => args.includes(n) && !!args.splice(args.indexOf(n), 1);
const SPRAK = ta('--en') ? 'en' : ta('--de') ? 'de' : ta('--pl') ? 'pl' : '', X = SPRAK && `-${SPRAK}`;   // --de: tyska (077, 2026-12-12), samma sak med -de
// --en: engelska versionen (Kritans bok, plan-alla-avsnitt.md fas 0, 2026-12-04)
const KONTROLL = args.includes('--kontroll') && (args.splice(args.indexOf('--kontroll'), 1), flagga('--steg') ?? 0.2);
const FACIT = args.includes('--facit') && (args.splice(args.indexOf('--facit'), 1), flagga('--steg') ?? 0.1);   // --facit [--steg 0.1]: sidans window.FACIT_LAGE() var 0,1 s som json (facit för en Rust-port)
const KRITA = ta('--krita'), baraLjud = ta('--bara-ljud'), snabb = ta('--snabb'), LANGD = ta('--langd'), TIDER = ta('--tider');   // --tider: sidans window.TIDER som json
const UT = args.includes('--ut') ? resolve(args.splice(args.indexOf('--ut'), 2)[1]) : undefined;
const FRAGA = args.includes('--fraga') ? args.splice(args.indexOf('--fraga'), 2)[1] : '';   // extra sidfråga, t.ex. armar=b
const SIDA = args.includes('--sida') ? args.splice(args.indexOf('--sida'), 2)[1] : 'index.html';   // annan sida i scenmappen (da4-stilprov/kollage.html); stillbilderna i stills/<sida>/
const fran = flagga('--fran') ?? 0, tillArg = flagga('--till'), ts = args;
const FPS = +process.env.LK_FPS || (snabb ? 15 : 30), VY = /\bshort\b/.test(FRAGA) ? { width: 1080, height: 1920 } : snabb ? { width: 960, height: 540 } : { width: 1920, height: 1080 };   // ?short: stående (julkalender-intro)
const KOD = snabb ? ['-preset', 'veryfast', '-crf', '23'] : ['-preset', 'medium', '-crf', '18'];
const VIDEO = process.platform === 'darwin' ? ['-c:v', 'h264_videotoolbox', '-b:v', snabb ? '4M' : '14M'] : ['-c:v', 'libx264', ...KOD];   // Macens hårdvarukodare, ca 2× fortare (prov på 006, 2026-12-05); molnet (Linux) kör x264

let tagEmot;   // LK_KODA=1: tar emot den kodade filmen från sidan
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  if (req.method === 'POST' && tagEmot) { const hel = []; try { for await (const d of req) hel.push(d); } catch { return; } if (req.complete) { await tagEmot(Buffer.concat(hel)); res.end(); } return; }   // bara hela block: vid en krasch mitt i sändningen kastas det halva
    // LK_KODA: de kodade rutorna
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), data = await readFile(fil);
    res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(data); }
  catch { console.error('saknas:', req.url); res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/${relative(ROT, dir)}/${SIDA}?${[snabb ? 'snabb' : '', SPRAK, FRAGA].filter(Boolean).join('&')}`;

// KRITA_GL: grafikläge, t.ex. swiftshader (CPU, som molnet utan GPU) eller vulkan/gl-egl (Linux med GPU); standard metal (Mac)
const b = await chromium.launch({ executablePath: process.env.SPRAK_CHROME || undefined, channel: process.env.KRITA_KANAL || undefined, args: [`--use-angle=${process.env.KRITA_GL || 'metal'}`, '--enable-gpu', '--ignore-gpu-blocklist'] });   // KRITA_KANAL=chromium: hela Chromium (GPU i Linux) i stället för headless shell
const p = await b.newPage({ viewport: VY });
let avsluta;   // sätts när ffmpeg är igång
p.on('crash', async () => { console.error('SIDAN KRASCHADE'); await avsluta?.(); process.exit(9); });
p.setDefaultTimeout(180000);   // molnet utan GPU laddar tunga scener långsamt (073 föll på 30 s)
p.on('pageerror', e => console.error('sidfel:', e.message));
p.on('console', m => { if (m.type() === 'error') console.error('konsol:', m.text()); });
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
await p.evaluate(() => window.ready);
const seek = t => p.evaluate(t => window.seek(t), t);
const DURATION = await p.evaluate(() => window.DURATION);
const till = tillArg ?? DURATION, ut = UT ?? join(dir, `${basename(dir)}${X}${fran || tillArg ? `-${fran}-${till}` : ''}.mp4`);

// Ljudet: sidans window.LJUD = [{ t, fil, vol }], varje fil fördröjd till sin tid, vol × 0,4 (som avsnittens render.mjs),
// blandat till <scen>-effekter.wav i scenens hela längd. Filmen får den (avklippt till --fran/--till); render-delat.mjs lägger på samma wav.
async function effektWav() {
  const ljud = await p.evaluate(() => window.LJUD || []), ing = ['-f', 'lavfi', '-t', DURATION, '-i', 'anullsrc=r=48000:cl=stereo'], ked = [], nmn = ['[0:a]'];
  ljud.forEach((c, i) => { if (c.loop) ing.push('-stream_loop', -1); ing.push('-i', join(ROT, c.fil));   // loop, langd, fade och fadeIn som i avsnittens render.mjs (055): utan dem tog mattan slut efter ett varv
    let f = `[${i + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo${c.fran ? `,atrim=start=${c.fran.toFixed(3)},asetpts=PTS-STARTPTS` : ''},afade=t=in:d=${c.fadeIn ?? 0.02}`;   // fran: börja så långt in i filen (en replik som delas i sin paus)
    if (c.langd != null) { const fade = c.fade ?? 0.3; f += `,atrim=0:${c.langd.toFixed(3)},afade=t=out:st=${Math.max(0, c.langd - fade).toFixed(3)}:d=${(+fade).toFixed(3)}`; }   // toFixed: 5.55e-15 får ffmpeg att fela
    ked.push(f + `,volume=${(c.vol * 0.4).toFixed(3)},adelay=${Math.round(c.t * 1000)}:all=1[e${i}]`); nmn.push(`[e${i}]`); });
  const wav = join(dir, `${basename(dir)}${X}-effekter.wav`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ing, '-filter_complex', [...ked, `${nmn.join('')}amix=inputs=${nmn.length}:normalize=0:duration=first,alimiter=limit=0.95[a]`].join(';'),
    '-map', '[a]', '-t', DURATION, '-c:a', 'pcm_s16le', wav].map(String));
  return wav;
}
if (KONTROLL) {   // fel som håller i sig slås ihop till tidsspann
  if (!await p.evaluate(() => !!window.QA3D)) throw new Error('sidan saknar window.QA3D = { scen, cam, THREE } (bokens scenen() sätter den)');
  const spann = new Map(), ut = [], tid = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  const n0 = Math.round(fran / KONTROLL), n1 = Math.floor(till / KONTROLL);
  for (let n = n0; n <= n1; n++) { const t = +(n * KONTROLL).toFixed(3); await seek(t);
    const fel = new Set(await p.evaluate(t => import('/verktyg/qa-3d.js').then(m => m.kolla(window.QA3D, t)), t));
    for (const f of fel) spann.has(f) ? spann.get(f)[1] = t : spann.set(f, [t, t]);
    for (const [f, [a, b]] of spann) if (!fel.has(f)) { ut.push([a, b, f]); spann.delete(f); } }
  for (const [f, [a, b]] of spann) ut.push([a, b, f]);
  ut.sort((x, y) => x[0] - y[0]);
  for (const [a, b, f] of ut) console.log(`${tid(a)}${b > a ? '–' + tid(b) : '     '}  ${f}`);
  console.log(`kontroll 3d: ${ut.length ? ut.length + ' fel' : 'inga fel'} (${tid(n0 * KONTROLL)}–${tid(n1 * KONTROLL)}, var ${KONTROLL} s)`);
} else if (FACIT) { const { writeFile } = await import('node:fs/promises'), poster = [], ut2 = UT ?? join(dir, 'facit.json');
  // i tidsordning från 0: sidans läge kan bero på tidigare bildrutor (Stenar till frukten: kameran), så ett hopp direkt dit kan ge en annan bild
  for (let t = fran; t < till - 1e-9; t += FACIT) { const tt = +t.toFixed(4); await seek(tt).catch(e => { throw new Error(`seek(${tt}): ${e.message}`); }); poster.push({ t: tt, ...await p.evaluate(() => window.FACIT_LAGE()) }); }
  await writeFile(ut2, JSON.stringify({ DURATION, LJUD: await p.evaluate(() => window.LJUD || []), poster })); console.log(`${ut2}: ${poster.length} tider`);
  for (const [n, d] of Object.entries(await p.evaluate(() => window.FACIT_BILDER?.() ?? {}))) if (d) { await writeFile(join(dirname(ut2), n), Buffer.from(d.split(',')[1], 'base64')); console.log(join(dirname(ut2), n)); }
} else if (TIDER) { console.log(JSON.stringify(await p.evaluate(() => ({ ...window.TIDER, LJUD_NYA: window.LJUD_NYA || [], LJUD_SLUT: window.LJUD_SLUT || [] })))); }
else if (LANGD) { console.log(JSON.stringify({ langd: till - fran, fps: FPS, ut })); }
else if (baraLjud) { console.log(await effektWav());
} else if (KRITA) {   // kritans teckningar (window.KRITA_RIT ur uppslag.js kritan()): ett ark per teckning, att godkänna innan scenen renderas om
  const UTK = join(dir, `stills${X}`, 'krita'); await mkdir(UTK, { recursive: true });
  for (const { namn, T, fyll: [f0, f1] } of await p.evaluate(() => (window.KRITA_RIT || []).map(({ namn, T, fyll }) => ({ namn, T, fyll })))) {
    const rit = k => T.rit[0] + k * (T.rit[1] - T.rit[0]), tider = [T.in[1], rit(0.2), rit(0.4), rit(0.6), rit(0.8), rit(1), (T.vanta[1] + T.ut[0]) / 2, (f0 + f1) / 2, f1 + 0.3];
    const files = [];
    for (const [i, t] of tider.entries()) { await seek(t); files.push(join(UTK, `${namn}-${i + 1}.jpg`)); await p.screenshot({ path: files.at(-1), type: 'jpeg', quality: 90 }); }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...files.flatMap(f => ['-i', f]), '-filter_complex',
      files.map((_, i) => `[${i}:v]scale=640:360[v${i}];`).join('') + files.map((_, i) => `[v${i}]`).join('') + 'xstack=inputs=9:grid=3x3',
      '-frames:v', '1', join(UTK, `${namn}.jpg`)]);
    console.log(join(UTK, `${namn}.jpg`), JSON.stringify({ rit: T.rit, fyll: [f0, f1] }));
  }
} else if (ts.length) {
  const STILLS = join(dir, `stills${X}`, SIDA === 'index.html' ? '' : basename(SIDA, '.html')); await mkdir(STILLS, { recursive: true });
  const files = [];
  for (const t of ts) { await seek(+t); files.push(join(STILLS, `${t}.jpg`)); await p.screenshot({ path: files.at(-1), type: 'jpeg', quality: 92 }); }
  if (files.length > 1) {
    const cols = Math.min(3, files.length), rows = Math.ceil(files.length / cols), n = cols * rows;
    const pads = Array.from({ length: n - files.length }, () => ['-f', 'lavfi', '-i', 'color=black:s=1920x1080:d=1']).flat();
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...files.flatMap(f => ['-i', f]), ...pads, '-filter_complex',
      Array.from({ length: n }, (_, i) => `[${i}:v]scale=640:360[v${i}];`).join('') + Array.from({ length: n }, (_, i) => `[v${i}]`).join('') + `xstack=inputs=${n}:grid=${cols}x${rows}`,
      '-frames:v', '1', join(STILLS, 'sheet.jpg')]);
  }
  console.log(files.length > 1 ? join(STILLS, 'sheet.jpg') : files[0]);
} else {
  const ljudIn = UT ? ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'] : ['-ss', fran, '-i', await effektWav()];   // bitarna (--ut) är stumma: render-delat lägger på wav:en
  const KODA = process.env.LK_KODA === '1';
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...(KODA ? ['-f', 'h264', '-r', FPS] : ['-f', 'image2pipe', '-framerate', FPS]), '-i', '-',   // -r: -framerate räcker inte för rå h264
   
    ...ljudIn, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '128k', '-t', till - fran,
    ...(KODA ? ['-c:v', 'copy'] : [...VIDEO, '-pix_fmt', 'yuv420p']), '-movflags', '+faststart', ut].map(String), { stdio: ['pipe', 'inherit', 'inherit'] });
  const n0 = Math.round(fran * FPS), n1 = Math.round(till * FPS), t0 = Date.now();
  await seek(n0 / FPS); await p.waitForTimeout(300);   // uppvärmning: texturer och shaders klara före första rutan
  const skriv = d => ff.stdin.write(d) || new Promise(r => ff.stdin.once('drain', r));
  avsluta = () => { ff.stdin.end(); return new Promise(r => ff.on('close', r)); };
  if (KODA) { tagEmot = skriv;
    // de stillastående div:arna (vinjett, papper) en gång, var för sig på genomskinligt; blandningen läggs på i koda-i-sidan.js
    const fast = {}, antal = await p.evaluate(() => [...document.body.children].filter(e => e.tagName === 'DIV').map((e, i) => e.dataset.koda = i + 1).length);
    for (let k = 1; k <= antal; k++) { const s = await p.addStyleTag({ content: `html, body { background: transparent !important } body > * { visibility: hidden !important } body > [data-koda="${k}"] { visibility: visible !important; mix-blend-mode: normal !important }` });
      fast[k] = 'data:image/png;base64,' + (await p.screenshot({ omitBackground: true })).toString('base64'); await s.evaluate(e => e.remove()); }
    await p.exposeFunction('__skarm', async () => 'data:image/png;base64,' + (await p.screenshot()).toString('base64'));
    const varst = await p.evaluate(a => import('/produktion/youtube/shorts/sprak/koda-bok.js').then(m => m.koda(a)), { fast, n0, n1, fps: FPS, bitrate: snabb ? 4e6 : 14e6 });
    console.error(`kodat i sidan: ${n1 - n0} rutor på ${((Date.now() - t0) / 1000).toFixed(1)} s, största medelfel mot skärmbild ${varst.toFixed(2)}/255`);
  } else for (let f = n0; f < n1; f++) {
    await seek(f / FPS); const bild = await p.screenshot({ type: 'jpeg', quality: snabb ? 85 : 93 });
    await skriv(bild);
    if ((f - n0) % 60 === 0) console.error(`ruta ${f - n0}/${n1 - n0}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  if (KODA) { const [antal, langd] = execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets,duration', '-of', 'default=nk=1:nw=1', ut], { encoding: 'utf8' }).trim().split('\n').map(Number).sort((x, y) => y - x);
    if (antal !== n1 - n0 || Math.abs(langd - antal / FPS) > 0.05) throw new Error(`LK_KODA: ${antal} rutor, ${langd} s, väntade ${n1 - n0} rutor. Rendera utan LK_KODA`); }
  console.log(`${ut}, ${(n1 - n0) / FPS} s`);
}
await b.close();
server.close();
