// Jämför Rust mot klossar.js:   node jamfor.mjs [q]   (kör exportera.mjs först)
// Ritar samma lägen med båda över golvfärgen, skriver medelfelet (0–255) i klossarnas yta och i hela bilden,
// största felet i skarm (px) och ut/prov/<i>.png = three.js | Rust | skillnaden × 8.
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { oppna, HAR, ROT } from './sida.mjs';
const namn = process.argv[2] ?? 'q', ut = join(HAR, 'ut/prov'), URL_UT = '/' + ut.slice(ROT.length + 1);
await mkdir(ut, { recursive: true });

// lägen ur Q-scenen: plats 0 = bokstavsmärket, 1–4 = bildklossarna
const RX = 0.2, RY = -0.22, GOMD = { syns: false };
const marke = o => [{ x: 960, y: 500, s: 560, ...o }];
const rad = (lage) => [GOMD, ...lage];
const mur = [[610, 630], [960, 630], [1310, 630], [960, 337]].map(([x, y]) => ({ x, y, s: 290, rx: RX, ry: RY }));
const lagen = [
  { namn: 'snurr 0,6', klossar: marke({ tra: 1, form: 0, k: 0, ry: 0.6, rx: 0.15 }) },
  { namn: 'snurr 2,2', klossar: marke({ tra: 1, form: 0, k: 0, ry: 2.2, rx: -0.2, rz: 0.1 }) },
  { namn: 'snurr 4,4, halvt trä', klossar: marke({ tra: 0.5, form: 0, k: 0, ry: -0.9, rx: 0.3 }) },
  { namn: 'k 0,3', klossar: marke({ tra: 1, form: 0, k: 0.3, ry: -0.18, rx: 0.08 }) },
  { namn: 'k 0,7', klossar: marke({ tra: 1, form: 0, k: 0.7, ry: -0.18, rx: 0.08 }) },
  { namn: 'k 1, fyrkantigt märke', klossar: marke({ form: 0, k: 1 }) },
  { namn: 'halvvägs till runt', klossar: marke({ form: 0.5, tra: 0.4, x: 620, y: 380, s: 420, ry: -0.3 }) },
  { namn: 'runt i hörnet', klossar: marke({ x: 190, y: 190, s: 260, rz: -0.08 }) },
  { namn: 'muren', klossar: rad(mur) },
  { namn: 'rad på golvet + märke', klossar: [{ x: 190, y: 190, s: 260 }, ...[175, 375, 575, 1500].map((x, i) => ({ x, y: 755, s: 240, rx: RX, ry: RY * (i % 2 ? -2 : 1) }))] },
  { namn: 'zoom 1,45', kam: { x: 760, y: 640, zoom: 1.45 }, klossar: rad(mur) },
  { namn: 'zoom 1,8, hopp och tryck', kam: { x: 900, y: 620, zoom: 1.8 }, klossar: rad([{ x: 700, y: 640, s: 300, sx: 1.15, sy: 0.82, rx: RX, ry: RY }, { x: 1060, y: 520, z: 180, s: 300, rx: 0.5, ry: 1.3, rz: 0.4 }]) },
  { namn: 'klossar bakom varandra', klossar: rad([{ x: 820, y: 620, z: 0, s: 320, ry: 0.5, rx: RX }, { x: 1000, y: 560, z: -260, s: 320, ry: -0.4 }, { x: 1150, y: 700, z: 200, s: 240, ry: 3.4, rx: -0.3 }, { x: 560, y: 420, s: 260, ry: 1.57, rx: 1.0 }]) },
];
const punkter = [[0, 0], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5], [0.3, -0.2]];
await writeFile(join(ut, 'lagen.json'), JSON.stringify({ punkter, lagen }));
execFileSync(join(homedir(), '.cargo/bin/cargo'), ['run', '--release', '-j', '4', '--bin', 'prov', '--', namn], { cwd: HAR, stdio: 'inherit' });
const rsSkarm = JSON.parse(await readFile(join(ut, 'rs-skarm.json')));

const { p, stang } = await oppna(namn);
let sumK = 0, sumH = 0, maxS = 0, varst = 0;
for (const [i, l] of lagen.entries()) {
  const r = await p.evaluate(async ({ l, i, punkter, url }) => {
    const kam = { x: 960, y: 540, zoom: 1, ...l.kam };
    K.rita({ klossar: DEF.map((_, j) => l.klossar[j] ?? { syns: false, x: 0, y: 0, s: 1 }), kam });
    const skarm = l.klossar.map((_, j) => punkter.map(q => K.skarm(j, ...q)));
    const bild = src => new Promise((ok, nej) => { const b = new Image(); b.onload = () => ok(b); b.onerror = nej; b.src = src; });
    const pa = b => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d', { willReadFrequently: true });
      g.fillStyle = '#EAD5B2'; g.fillRect(0, 0, 1920, 1080); g.drawImage(b, 0, 0); return [c, g.getImageData(0, 0, 1920, 1080).data]; };
    const js = await bild(document.getElementById('c').toDataURL()), rs = await bild(`${url}/rs-${i}.png?${Date.now()}`);
    const [a, da] = pa(js), [b, db] = pa(rs);
    const diff = new ImageData(1920, 1080); let k = 0, n = 0, h = 0;
    for (let q = 0; q < da.length; q += 4) { let e = 0, syns = false;
      for (let c = 0; c < 3; c++) { const d = Math.abs(da[q + c] - db[q + c]); e += d / 3; diff.data[q + c] = Math.min(255, d * 8);
        if (Math.abs(da[q + c] - [234, 213, 178][c]) > 2 || Math.abs(db[q + c] - [234, 213, 178][c]) > 2) syns = true; }
      diff.data[q + 3] = 255; h += e; if (syns) { k += e; n++; } }
    const s = document.createElement('canvas'); s.width = 1920 * 3; s.height = 1080; const g = s.getContext('2d');
    g.drawImage(a, 0, 0); g.drawImage(b, 1920, 0); g.putImageData(diff, 3840, 0);
    return { kloss: k / n, hel: h / (1920 * 1080), skarm, ark: s.toDataURL(), js: a.toDataURL() };
  }, { l, i, punkter, url: URL_UT });
  const s = Math.max(...r.skarm.flatMap((q, j) => q.flatMap((pt, m) => l.klossar[j].syns === false ? [0] : [Math.hypot(pt[0] - rsSkarm[i][j][m][0], pt[1] - rsSkarm[i][j][m][1])])));
  await writeFile(join(ut, `${i}.png`), Buffer.from(r.ark.split(',')[1], 'base64'));
  await writeFile(join(ut, `js-${i}.png`), Buffer.from(r.js.split(',')[1], 'base64'));
  console.log(`${String(i).padStart(2)} ${l.namn.padEnd(26)} klossar ${r.kloss.toFixed(2)}   hela ${r.hel.toFixed(3)}   skarm ${s.toFixed(3)} px`);
  sumK += r.kloss; sumH += r.hel; maxS = Math.max(maxS, s); varst = Math.max(varst, r.kloss);
}
console.log(`medel: klossar ${(sumK / lagen.length).toFixed(2)} (värst ${varst.toFixed(2)}), hela ${(sumH / lagen.length).toFixed(3)}; skarm max ${maxS.toFixed(3)} px`);
await stang();
