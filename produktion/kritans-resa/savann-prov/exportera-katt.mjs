// Meshy-katten (produktion/meshy-prov/katt/index.html) till fframes: katten i vila med öron- och svansbenen (katt-ben.json),
// den platta texturen med rosa öron inbakade, utan tröja (Sanna 21/12: "remove shirt from cat"), ansiktets punkter i huvudbenets rum och ledernas tecken.
//   node produktion/kritans-resa/savann-prov/exportera-katt.mjs
// Ut: fframes/data/katt.glb, fframes/data/katt.json
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const UT = process.argv[2] === 'nalle' ? 'nalle' : 'katt';   // node exportera-katt.mjs nalle: nallen (Sanna 21/12) till data/nalle.*
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = resolve(HAR, '../../..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), b = await readFile(fil); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('console', m => /öar|tröjan/.test(m.text()) && console.log(m.text())); p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/produktion/meshy-prov/katt/index.html?t=0&pastell=0&troja=0${process.argv[2] === 'nalle' ? '&figur=nalle' : process.argv[2] ? '&modell=' + process.argv[2] : ''}${process.env.EXTRA_Q ? '&' + process.env.EXTRA_Q : ''}`);
await p.waitForFunction(() => window.KATT && window.ANSIKTE, null, { timeout: 60000 });
const { glb, json } = await p.evaluate(async () => {
  const THREE = await import('three');
  const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
  const { katt, kropp, KARTA, vila, tecken } = window.KATT, A = window.ANSIKTE;
  vila();
  for (const c of [...kropp.children]) kropp.remove(c);   // konturskal, tröjskal, ID-kopior: fframes gör sina egna
  KARTA.flipY = false;
  kropp.material = new THREE.MeshBasicMaterial({ map: KARTA });
  const fore = katt.parent; fore?.remove(katt);
  const ab = await new GLTFExporter().parseAsync(katt, { binary: true });
  const pk = k => k && { p: k.p.toArray(), n: k.n.toArray() };
  return { glb: Array.from(new Uint8Array(ab)), json: { tecken, HB: A.HB, ogon: A.OGON.map(pk), nos: pk(A.NOS), kinder: A.KINDER.map(pk) } };
});
await writeFile(join(HAR, `fframes/data/${UT}.glb`), Buffer.from(glb));
await writeFile(join(HAR, `fframes/data/${UT}.json`), JSON.stringify(json, null, 1));
console.log('katt.glb', glb.length, 'byte');
await b.close(); server.close();
