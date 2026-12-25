// Kopia av avsnitt 2:s kontroll, kör mot det här avsnittet. En dold dino ligger kvar där den var, så bara synliga dinor räknas (lv, rv).
// Avsnitt 1:s glidkoll och huvudkoll för den här filmen (samma mått, samma python-delar). Renderar inget, tar ca 1 min. Kör:
//   node rorelsekoll.mjs /tmp/koll && uv run --with numpy python ../stenar-till-frukten/glidkoll.py /tmp/koll-glid.json; uv run --with numpy python ../stenar-till-frukten/huvudkoll.py /tmp/koll-huvud.json x
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = join(dirname(fileURLToPath(import.meta.url)), '../../..'), TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] }), N = 4;
const del = async i => { const p = await b.newPage(); p.setDefaultTimeout(180000); p.on('pageerror', e => console.error('SIDFEL', e.message));
  await p.goto(`http://localhost:${s.address().port}/produktion/da2/dinon-gommer-sig/index.html?snabb${process.env.FRAGA ?? ""}`); await p.waitForFunction(() => window.FILM, null, { polling: 200 });
  return p.evaluate(([i, N]) => window.DBG(`(() => { const i = ${i}, N = ${N}; const F = window.FILM, n = Math.floor(window.DURATION * 30), glid = [], huvud = [], q = new THREE.Quaternion(), W = o => { o.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); };
    const J = bs => bs.map(b => { const v = W(b), s = v.clone().project(kam); return [v.x, v.y, v.z, s.x, s.y]; }), px = v => { const s = v.project(kam); return [s.x * 960 + 960, 540 - s.y * 540]; };
    for (let j = Math.floor(n * i / N); j < Math.floor(n * (i + 1) / N); j++) { F.figurer(j / 30); hel.updateMatrixWorld(true); const o = [j / 30];
      for (const B of [BEN, LILLA.B]) { const v = W(B.head); B.head.getWorldQuaternion(q); o.push(q.toArray(), v.toArray(), px(v.clone())); } o.push(px(nosen()), px(lillaNos()), kam.position.toArray()); huvud.push(o);
      if (j % 2 === 0) glid.push({ t: j / 30, ry: hel.rotation.y, rf: J(BENEN.map(x => BEN[x[2]])), rh: J([BEN.head]), lv: LILLA.grp.visible, rv: hel.visible, ly: LILLA.grp.rotation.y, lf: J(LILLA.BEN_L.map(x => LILLA.B[x[2]])), lh: J([LILLA.B.neck1]), kam: kam.position.toArray() }); }
    return { glid, huvud }; })()`), [i, N]); };
const R = await Promise.all(Array.from({ length: N }, (_, i) => del(i))), ut = process.argv[2] ?? '/tmp/koll';
await writeFile(`${ut}-glid.json`, JSON.stringify({ ut: R.flatMap(x => x.glid), k: {} })); await writeFile(`${ut}-huvud.json`, JSON.stringify({ ut: R.flatMap(x => x.huvud), k: { INTRO: 4.2 } })); await b.close(); s.close();
