// Dinolands intro, Flygturen, på ett avsnitts början: flygklippet → titeln i himlen → kameran ner till avsnittet. Avsnittet börjar när kameran börjar gå ner (5,17 s).
//   bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <avsnitt.mp4> [-o ut.mp4] [--avsnitt "Avsnitt 2"]
//   bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <film.mp4> --har-intro [-o ut.mp4]   en film som redan har det gamla introt (Dinoland 1):
//       det nya läggs över på samma tider, filmens ljud (med jingeln från 0:00) och längd rörs inte
//   bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs                      prov: introt över en stillbild (dinoland-intro-prov.mp4)
//   … --flyg flyg/variant-b.mp4   ett annat färdigt flygklipp ur varianter.py (1920 × 1080, 30 bilder/s, redan i introts takt) i stället för flyg/flygturen-j5.mp4
// Flygklippet är J4 (Sanna 26/12: "Använd J4"; J3 putsad en gång till): från dammen i kvällssol, båda dinorna på stranden, trollsländan lågt över vattnet, flygödlan och tre kritmoln vid titeln.
// Görs om med: uv run rikare.py j5 -o flyg/flygturen-j5.mp4 (J4 ligger kvar som flyg/flygturen-j4.mp4). J3 ligger kvar som flyg/flygturen-j3.mp4 och variant F som flyg/flygturen.mp4 (--flyg flyg/flygturen.mp4)lygdino -o flyg/flygturen.mp4
// Avsnittet ska vara renderat utan egen titel (Dinoland 1: &utanintro) och ha sitt färdiga ljud. Raden under titeln: --avsnitt "Episode 2", "Folge 2", "Odcinek 2".
import { createServer } from 'node:http'; import { readFile, mkdtemp, rm } from 'node:fs/promises'; import { existsSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
import { join, extname, dirname, resolve } from 'node:path'; import { homedir, tmpdir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..');
const A = process.argv.slice(2), flagga = n => { const i = A.indexOf(n); return i >= 0 ? A.splice(i, 2)[1] : null; };
const HAR_INTRO = A.includes('--har-intro') && !!A.splice(A.indexOf('--har-intro'), 1), UT_ARG = flagga('-o'), UNDER = flagga('--avsnitt') ?? 'Avsnitt 1', FLYG_ARG = flagga('--flyg'), AVSNITT = A[0] ? resolve(A[0]) : null;
const UT = UT_ARG ? resolve(UT_ARG) : AVSNITT ? AVSNITT.replace(/\.mp4$/, '-med-intro.mp4') : join(HAR, 'dinoland-intro-prov.mp4');
const FLYG = resolve(FLYG_ARG ?? process.env.LK_FLYG ?? join(HAR, 'flyg/flygturen-j5.mp4')), JINGEL = join(ROT, 'assets/ljud/musik/dino/dino-jingel-b.m4a'), PROVBILD = join(HAR, 'avsnitt-prov.jpg');
for (const f of [FLYG, JINGEL, AVSNITT ?? PROVBILD]) if (!existsSync(f)) { console.error('saknas:', f); process.exit(1); }
if (HAR_INTRO && !AVSNITT) { console.error('--har-intro behöver en film'); process.exit(1); }
if (AVSNITT === UT) { console.error('ut-filen är samma som avsnittet'); process.exit(1); }
// skissens tider (index.html har samma): flygklippet är redan i introts takt (himmel från 3,9 s), kameran går ner 5,15–6,25 s. Avsnittet börjar på bildruta 155
const FPS = 30, START = HAR_INTRO ? 0 : 155, RULL = `(pow(clip((t-5.15)/1.1,0,1),2)*(3-2*clip((t-5.15)/1.1,0,1)))`;
const harLjud = AVSNITT && execFileSync('ffprobe', ['-v', '0', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', AVSNITT]).toString().trim() !== '';

// 1. titellagret som genomskinliga bilder, bara de bildrutor där det finns något
const TMP = await mkdtemp(join(tmpdir(), 'dinoland-intro-'));
const TYP = { '.html': 'text/html' }, s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(HAR, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => { console.error('SIDFEL', e.stack); process.exit(1); });
await p.goto(`http://localhost:${s.address().port}/index.html?ren&avsnitt=${encodeURIComponent(UNDER)}`); await p.waitForFunction(() => window.klar); await p.waitForLoadState('networkidle');
const [l0, l1] = await p.evaluate(() => window.LAGER), F0 = Math.floor(l0 * FPS), F1 = Math.ceil(l1 * FPS);
// samma flytt i sidan som i ffmpeg, annars glipar skarven
for (const t of [5.3, 5.7, 6.1]) { const sida = await p.evaluate(t => window.rull(t), t), u = Math.min(1, Math.max(0, (t - 5.15) / 1.1)), ff = Math.round(1080 * u * u * (3 - 2 * u)); if (sida !== ff) { console.error('flytten skiljer sig vid', t, sida, ff); process.exit(1); } }
for (let i = F0; i <= F1; i++) { await p.evaluate(t => window.seek(t), i / FPS); await p.screenshot({ path: join(TMP, String(i).padStart(3, '0') + '.png'), omitBackground: true }); }
await b.close(); s.close();

// 2. allt i ett ffmpeg: avsnittet (första bilden hålls tills kameran går ner) och flygklippet flyttas uppåt ihop, titellagret överst.
//    Jingeln på samma nivå som i det godkända Dinoland 1 (mätt 24/12: medel −24,8 dB de första 2,5 s; 0,38 och +9 dB som i scenkoden blev 8 dB för starkt; −6 dB ger −25 dB). Avsnittets färdiga ljud rörs inte.
const filter = [
  `[0:v]fps=${FPS},scale=1920:1080,setsar=1${START ? `,tpad=start=${START}:start_mode=clone` : ''}[e]`, `color=c=0xfdd5c0:s=1920x1080:r=${FPS}[bg]`,
  `[bg][e]overlay=y='round(1080*(1-${RULL}))':shortest=1[a]`,
  `[1:v]fps=${FPS},setsar=1,tpad=stop_mode=clone:stop_duration=3[f]`,
  `[a][f]overlay=y='-round(1080*${RULL})':eof_action=pass[b]`, `[b][2:v]overlay=eof_action=pass,format=yuv420p[v]`,
  ...(HAR_INTRO ? [] : [`[3:a]volume=-6dB,afade=t=out:st=6.2:d=0.6,aresample=48000[j]`,
    `[4:a]aresample=48000,adelay=${Math.round(START / FPS * 1000)}:all=1[ea]`, `[j][ea]amix=inputs=2:normalize=0:duration=longest[au]`]),
].join(';');
try {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error',
    ...(AVSNITT ? ['-i', AVSNITT] : ['-loop', '1', '-framerate', String(FPS), '-t', '3', '-i', PROVBILD]), '-i', FLYG,
    '-framerate', String(FPS), '-start_number', String(F0), '-itsoffset', String(F0 / FPS), '-i', join(TMP, '%03d.png'), '-i', JINGEL,
    ...(harLjud ? ['-i', AVSNITT] : ['-f', 'lavfi', '-t', '1', '-i', 'anullsrc=r=48000:cl=stereo']),
    '-filter_complex', filter, '-map', '[v]', ...(HAR_INTRO ? ['-map', '0:a', '-c:a', 'copy'] : ['-map', '[au]', '-c:a', 'aac', '-b:a', '192k']), '-r', String(FPS), '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', UT], { stdio: 'inherit' });
} finally { await rm(TMP, { recursive: true, force: true }); }
console.log('klar', UT, execFileSync('ffprobe', ['-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', UT]).toString().trim(), 's');
