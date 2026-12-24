// Dinorna till introt: Rosie och lilla dinon ur Dinoland 1:s 3D-scen, ensamma på genomskinlig botten, hals och huvud i en bildföljd var
// (30 bilder/s, från att huvudet kommer upp till att det dykt). Scenen läses som den är; bara renderaren får alfa, i svaret från den här servern.
//   node dino.mjs            alla bilder till dino/rosa/ och dino/gul/ samt dino/data.js
//   node dino.mjs prov       var sjätte bild som kontaktark (dino/prov-rosa.jpg, dino/prov-gul.jpg), inget annat skrivs
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'; import { execFileSync } from 'node:child_process'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os'; import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), SCEN = '/produktion/da2/stenar-till-frukten/index.html', PROV = process.argv[2] === 'prov';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };

// tiderna är introts (index.html): rosa upp på slag 5, gul på slag 6, "Avsnitt 1" 2,76, båda dyker 4,02–4,26
const NER = 4.02, SLUT = 4.26, RG = Math.PI / 180, B = 800;
const kl = x => Math.min(1, Math.max(0, x)), lin = (t, a, b) => kl((t - a) / (b - a)), mjuk = x => x * x * (3 - 2 * x), steg = (t, a, b) => mjuk(lin(t, a, b));
// en dino: kameran (vinkel runt, sikte, bildens höjd i m, sida = kameran i sidled så att kroppen inte skärs av bildkanten ovanför taggarna), ankaret (halsens fot, hamnar på taggarnas kant), höjden i bild över ankaret (px i 1920),
// och rörelsen: titta (0 = mot kameran, 1 = upp mot titeln), glad (glada stängda ögon), blink, nick
const DINO = {
  rosa: { t0: 2.07, vinkel: 42, sikte: [0, 1.16, 0.5], ram: 1.3, sida: 0.2, ankare: [0, 0.8, 0.42], hojd: 400, mot: 40,
    titta: t => steg(t, 3.02, 3.34) - steg(t, 3.6, 3.86), glad: t => lin(t, 3.82, 3.97), blink: t => t > 2.56 && t < 2.68, nick: t => Math.sin(Math.PI * lin(t, 3.8, 4.1)) },
  gul: { t0: 2.60, vinkel: -42, sikte: [0, 1.06, 0.5], ram: 1.3, sida: -0.2, ankare: [0, 0.72, 0.4], hojd: 310, mot: -40,
    titta: t => steg(t, 3.14, 3.44) - steg(t, 3.64, 3.88), glad: t => lin(t, 3.85, 4.0), blink: t => t > 3.02 && t < 3.14, nick: t => Math.sin(Math.PI * lin(t, 3.83, 4.12)) },
};

const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); let d = await readFile(join(ROT, p));
  if (p === SCEN) { const f = d.toString(), ny = f.replace('antialias: true, preserveDrawingBuffer: true', 'antialias: true, preserveDrawingBuffer: true, alpha: true'); if (ny === f) throw new Error('hittar inte renderaren i scenen'); d = ny; }
  r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch (e) { r.writeHead(e.code === 'ENOENT' ? 404 : 500); r.end(String(e.message)); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: B, height: B } }); p.setDefaultTimeout(90000);
p.on('pageerror', e => { console.error('SIDFEL', e.message); process.exit(1); });
await p.goto(`http://localhost:${s.address().port}${SCEN}?film=hel&lang&kritig&utanintro`); await p.waitForFunction(() => window.DBG && window.seek, null, { polling: 300 }); await p.evaluate(() => window.ready); await p.evaluate(() => window.seek(0));
const dbg = x => p.evaluate(x => window.DBG(x), x);
await dbg(`window.__c = document.createElement('canvas'); __c.width = W; __c.height = H; scen.background = null; scen.fog = null; r.setClearColor(0x000000, 0); kam.clearViewOffset(); kam.zoom = 1; 0`);

const data = {};
for (const [n, D] of Object.entries(DINO)) {
  const AV = 6, a = D.vinkel * RG, fov = 2 * Math.atan(D.ram / 2 / AV) / RG, antal = Math.round((SLUT - D.t0) * 30), sx = D.sikte[0] + D.sida * Math.cos(a), sz = D.sikte[2] - D.sida * Math.sin(a), mapp = join(HAR, 'dino', n);
  // kameran en gång, och var ankaret hamnar i bilden
  const ank = await dbg(`kam.fov = ${fov}; kam.updateProjectionMatrix(); kam.position.set(${sx + AV * Math.sin(a)}, ${D.sikte[1]}, ${sz + AV * Math.cos(a)}); kam.lookAt(${sx}, ${D.sikte[1]}, ${sz}); kam.updateMatrixWorld(true);
    (() => { const v = new THREE.Vector3(${D.ankare}).project(kam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; })()`);
  if (!PROV) { await rm(mapp, { recursive: true, force: true }); await mkdir(mapp, { recursive: true }); }
  const prov = [];
  for (let i = 0; i < antal; i++) {
    if (PROV && i % 6) continue;
    const t = D.t0 + i / 30, u = t - D.t0, ti = D.titta(t), g = D.glad(t), ni = D.nick(t);
    // upp ur taggarna: hakan lite upp och tillbaka (halsen följer efter), sedan en lugn andning. Mot kameran: huvudet vridet D.mot; mot titeln: rakt fram och uppåt
    const efter = -9 * (1 - steg(u, 0.05, 0.55)) + 4 * Math.sin(Math.PI * lin(u, 0.45, 0.9)), and = 1.2 * Math.sin(2 * Math.PI * u / 2.4);
    const gir = D.mot * (1 - 0.55 * ti), nick = efter + and - 17 * ti + 7 * ni   /* inte ända till profil: det bortre ögat ska synas helt */, lut = (D.mot > 0 ? 1 : -1) * (5 * g - 3 * ti);
    const pose = n === 'rosa'
      ? `vila(); for (const k in UT) UT[k] = 0; UT.leende = ${(0.5 + 0.5 * g).toFixed(3)}; UT.glad = ${g > 0.5 ? 1 : 0}; blink = ${D.blink(t) ? 1 : 0};
         vrid('neck1', ${0.4 * nick * RG}, ${0.4 * gir * RG}, ${0.4 * lut * RG}); vrid('head', ${0.6 * nick * RG}, ${0.6 * gir * RG}, ${0.6 * lut * RG}); const VEM = hel, RITA = ansikte;`
      : `for (const k in UTL) UTL[k] = 0; UTL.leende = ${(0.5 + 0.5 * g).toFixed(3)}; UTL.glad = ${g > 0.5 ? 1 : 0}; BLINK_L = ${D.blink(t) ? 1 : 0}; for (const bn in LILLA.B) LILLA.B[bn].quaternion.copy(LILLA.V[bn]);
         LILLA.grp.position.set(0, 0, 0); LILLA.grp.rotation.set(0, 0, 0); LILLA.grp.scale.setScalar(0.9); vridL('neck_01', ${0.4 * nick * RG}, ${0.4 * gir * RG}, ${0.4 * lut * RG}); vridL('neck1', ${0.6 * nick * RG}, ${0.6 * gir * RG}, ${0.6 * lut * RG});
         const VEM = LILLA.grp, RITA = () => { ctx.clearRect(0, 0, W, H); ansikteLilla(); };`;
    const url = await dbg(`{ ${pose} for (const o of scen.children) o.visible = o === VEM || !!o.isLight; scen.updateMatrixWorld(true); r.render(scen, kam); RITA();
      const g2 = __c.getContext('2d'); g2.clearRect(0, 0, W, H); g2.drawImage(r.domElement, 0, 0); g2.drawImage(lager2d, 0, 0); } __c.toDataURL('${PROV ? 'image/png' : 'image/webp'}', 0.93)`);
    const fil = PROV ? join(HAR, 'dino', `.prov-${n}-${String(prov.length).padStart(2, '0')}.png`) : join(mapp, String(i).padStart(3, '0') + '.webp');
    await mkdir(dirname(fil), { recursive: true }); await writeFile(fil, Buffer.from(url.split(',')[1], 'base64')); prov.push(fil);
  }
  if (PROV) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(HAR, 'dino', `.prov-${n}-%02d.png`), '-vf', `scale=300:-1,tile=${Math.ceil(prov.length / 2)}x2:color=0xF6BCD3`, '-frames:v', '1', join(HAR, 'dino', `prov-${n}.jpg`)]); for (const f of prov) await rm(f); }
  const sk = D.hojd / (D.ram ? B * ((D.sikte[1] + D.ram / 2 - D.ankare[1]) / D.ram) : 1);   // ponytail: höjden över ankaret räknas till bildens överkant, inte till hjässan; ändra hojd om huvudet ska bli större
  data[n] = { n: antal, w: +(B * sk).toFixed(1), h: +(B * sk).toFixed(1), ax: +(ank[0] * sk).toFixed(1), ay: +(ank[1] * sk).toFixed(1), upp: Math.round(ank[1] * sk + 70) };
  console.log(n, antal, 'bilder', JSON.stringify(data[n]));
}
if (!PROV) await writeFile(join(HAR, 'dino/data.js'), `// skrivs av dino.mjs: antal bilder, bildens storlek i introts 1920, ankaret (halsens fot) och hur långt dinon stiger\nwindow.DINO = ${JSON.stringify(data)};\n`);
await b.close(); s.close();
