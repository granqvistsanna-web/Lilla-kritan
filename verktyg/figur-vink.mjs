// Djuret vinkar, som korta PNG-serier ur riggsidan (assets/karaktarer/<mapp>/premium/uttryck.html), för det engelska bilderboksintrot.
//   node verktyg/figur-vink.mjs <utmapp> <mapp> [<mapp> …]   → <utmapp>/<mapp>/00.png … 27.png + ruta.json
// 12 bildrutor där armen kommer upp (0,4 s), sedan 16 som går runt i en slinga (0,533 s per vink, 30 fps): rutorna 12–27 upprepas.
// Armens vinkel [bas, sving] som riggens egen filmHjalp (vinkArm), Kanel som i sin film (60 ± 14). Glad mun (inte jatteglad: den blundar), öronen vickar, lätt lutning.
// Alla rutor beskärs till samma ruta (unionen av alfa > 8), höjd 480 px. Gjord 2026-12-04.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('..', import.meta.url).pathname.replace(/\/$/, ''), UT = process.argv[2], DJUR = process.argv.slice(3);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mjs': 'text/javascript' };
const server = createServer(async (req, res) => { try { const f = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), d = await readFile(f); res.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); } }).listen(0);
const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const N_IN = 12, N_LOOP = 16;
for (const d of DJUR) {
  const html = await readFile(join(ROT, `assets/karaktarer/${d}/premium/uttryck.html`), 'utf8');
  const m = html.match(/vinkArm: \[(\d+), (\d+)\]/), V0 = d === 'kaninen-kanel' ? [70, 14] : m ? [+m[1], +m[2]] : [92, 12];
  const VA = [Math.max(62, V0[0]), Math.max(16, V0[1])];   // minst 62° ± 16°: syns tydligt i det lilla fönstret, armen göms aldrig bakom kroppen
  await pg.goto(`http://localhost:${server.address().port}/assets/karaktarer/${d}/premium/uttryck.html?bara=glad`);
  await pg.waitForTimeout(1500);
  await pg.evaluate(() => { window.stilla = true; document.body.style.background = 'transparent'; document.body.style.display = 'block';
    const s = document.querySelector('svg'); s.style.width = '1920px'; s.querySelector(':scope > rect')?.remove(); document.getElementById('etiketter')?.remove();
    document.getElementById('brus')?.setAttribute('seed', 3); });
  const dir = join(UT, d), tmp = join(UT, d, 'hel'); await mkdir(tmp, { recursive: true });
  for (let i = 0; i < N_IN + N_LOOP; i++) {
    await pg.evaluate(([i, va, vs, nIn, nLoop]) => {
      const tl = i / 30, w = 2 * Math.PI * 30 / nLoop, upp = mjuk(Math.min(1, i / nIn)), o = opt();
      const f = blanda('neutral', 'glad', 0.4 + 0.6 * upp);   // glad, ögonen öppna (jatteglad blundar); ingen blinkning, den skulle gå i slingan
      const p = P({ armar: [0, upp * (va + vs * Math.sin(w * tl))], luta: 2 * upp * Math.sin(w * tl - 0.6),
        ...oronen(o, [-3 * upp, 3 * upp * Math.sin(w * tl - 1.2)]) });
      const fig = document.querySelector('#figurer > g'); fig.ansikte = f; fig.pose = p; rita(fig, f, p);
    }, [i, VA[0], VA[1], N_IN, N_LOOP]);
    await pg.waitForTimeout(60);
    await pg.screenshot({ path: join(tmp, `${String(i).padStart(2, '0')}.png`), omitBackground: true });
  }
  // gemensam ruta för alla rutor, beskär och skala till 480 px höjd
  const ruta = execFileSync('python3', ['-c', `
import sys,glob,json
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/*.png')); bb=None
for f in fs:
  b=Image.open(f).getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
  bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
bb=(bb[0]-4,bb[1]-4,bb[2]+4,bb[3]+4); h=480; w=round((bb[2]-bb[0])*h/(bb[3]-bb[1]))
for f in fs: Image.open(f).crop(bb).resize((w,h),Image.LANCZOS).save(sys.argv[2]+'/'+f.split('/')[-1],optimize=True)
print(json.dumps({'w':w,'h':h,'rutor':len(fs),'in':${N_IN},'slinga':${N_LOOP}}))`, tmp, dir]).toString();
  await writeFile(join(dir, 'ruta.json'), ruta); execFileSync('rm', ['-r', tmp]);
  console.log(d, VA, ruta.trim());
}
await b.close(); server.close();
