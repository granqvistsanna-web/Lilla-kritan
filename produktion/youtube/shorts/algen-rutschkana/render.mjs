// Shorten "Vad gör älgen? Rutschkanan", stående 1080×1920. Kör från repots rot, genom verktyg/rendera-plats.sh:
//   node …/render.mjs --snabb            förhandsvisning 540×960 med ljud        (utan flagga: 1080×1920, 30 b/s)
//   node …/render.mjs --ark 2,6,15       bara stillbilder vid de tiderna → kontaktark.jpg
import { createServer } from 'node:http'; import { readFile, mkdtemp, rm } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir, tmpdir } from 'node:os'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../../', import.meta.url).pathname, arg = process.argv, SNABB = arg.includes('--snabb'), ARK = arg.includes('--ark') && arg[arg.indexOf('--ark') + 1].split(',').map(Number);
const TYP = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json', '.jpeg': 'image/jpeg' }, FPS = 30, ARBETARE = 4;
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)), d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } });
await new Promise(k => srv.listen(0, k));
const tmp = await mkdtemp(join(tmpdir(), 'alg-')), b = await chromium.launch(), scen = await readFile(HAR + 'scen.js', 'utf8'); let fel = 0;
const sida = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: SNABB || ARK ? 0.5 : 1 }); p.on('pageerror', x => { fel++; console.error('sidfel:', x.message); });
  await p.goto(`http://localhost:${srv.address().port}/assets/karaktarer/algen-ella/premium/uttryck.html?rorelse=rutschkana`); await p.evaluate(() => { window.stilla = true; }); await p.addScriptTag({ content: scen });
  await p.evaluate(() => Promise.all([...document.querySelectorAll('image')].map(i => { const m = new Image(); m.src = i.getAttribute('href'); return m.decode(); }))); return p; };
const p0 = await sida(), LANGD = await p0.evaluate(() => window.LANGD), tider = ARK || Array.from({ length: Math.round(LANGD * FPS) }, (_, i) => i / FPS);
let n = 0; const jobba = async p => { for (let i; (i = n++) < tider.length;) { await p.evaluate(t => window.bild(t), tider[i]); await p.screenshot({ path: `${tmp}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); } };
await Promise.all([p0, ...await Promise.all(Array.from({ length: ARK ? 0 : ARBETARE - 1 }, sida))].map(jobba)); await b.close(); srv.close();
if (fel) throw new Error(`${fel} sidfel`);
const ff = a => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
if (ARK) ff(['-i', `${tmp}/%04d.jpg`, '-vf', `scale=360:-1,tile=${Math.min(6, tider.length)}x${Math.ceil(tider.length / 6)}:padding=10:color=gray`, '-frames:v', '1', HAR + 'kontaktark.jpg']);
else { const R = n => `assets/ljud/roster/vad-gor-algen/${n}.m4a`, E = n => `assets/ljud/effekter/${n}.m4a`;
  const ljud = [[R('11-vad-gor-algen-3'), 0.6, 1], [R('12-ater-algen'), 4.3, 1], [R('13-nej-1'), 6, 1], [R('14-klattrar'), 8.3, 1], [R('16-klattrar-upp'), 9.8, 1], [R('17-vad-gor-algen-4'), 16.5, 1], [R('18-aker'), 20.1, 1], [R('20-aker-rutschkana'), 22.3, 1], [R('21-aker-igen'), 25.5, 1],
    [E('tra-knarr/tra-knarr-1'), 0.3, 0.12], [E('tra-knarr/tra-knarr-2'), 2.3, 0.12], [E('tra-knarr/tra-knarr-1'), 8, 0.12], [E('tra-knarr/tra-knarr-2'), 9.6, 0.12], [E('brum-fniss/brum-fniss-1'), 6.95, 0.3],
    [E('wiii/wiii-1'), 13.9, 0.3], [E('landa-mjuk/landa-mjuk-2'), 16, 0.3], [E('wiii/wiii-2'), 25, 0.22], [E('landa-mjuk/landa-mjuk-4'), 27.3, 0.3]];
  const fk = ljud.map(([, t, v], i) => `[${i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(t * 1000)}:all=1,volume=${v}[a${i}]`).join(';') + `;[${ljud.length + 1}:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.12,afade=t=in:d=0.4,afade=t=out:st=${LANGD - 0.6}:d=0.6[m];${ljud.map((_, i) => `[a${i}]`).join('')}[m]amix=inputs=${ljud.length + 1}:normalize=0:duration=longest,atrim=0:${LANGD},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]`;
  ff(['-framerate', FPS, '-i', `${tmp}/%04d.jpg`, ...ljud.flatMap(([f]) => ['-i', ROT + f]), '-stream_loop', '-1', '-i', ROT + 'assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a', '-filter_complex', fk, '-map', '0:v', '-map', '[a]', '-t', LANGD, '-c:v', 'libx264', '-crf', SNABB ? 21 : 17, '-preset', SNABB ? 'veryfast' : 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', `${HAR}algen-rutschkana${SNABB ? '-forhandsvisning' : ''}.mp4`].map(String)); }
await rm(tmp, { recursive: true });
