// Sparar en hel three.js-scen (scener/<namn>/index.html, med window.SCEN = scen) som GLB + JSON till fframes, för världar utan bok
// (099 dinodalen). Allt som ritas på canvas i JS (marken, vattnet, äggen) följer med som bilder. Det som rör sig ställs i Rust efter namn.
//   node produktion/fframes-bok/exportera-scen.mjs avsnitt/099-dinon-och-agget-i-boken/scener/boken avsnitt/099-dinon-och-agget-i-boken/fframes/data [--t 0] [--bort "lila dinon,lilla dinon 1"]
// Ut: scen.glb (utan ljusen), scen.json: bakgrunden, ljusen, de noder som var dolda vid t (glTF har ingen synlighet), texturernas förskjutning,
// de maskade (alphaMap) och scenens FF_BILDER, med bilderna i bilder/N.png. ShaderMaterial-plattor (himlen) blir bilder.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), [SCEN, UT] = process.argv.slice(2).map(a => a?.replace(/\/$/, ''));
if (!SCEN || !UT) { console.error('node produktion/fframes-bok/exportera-scen.mjs <scenmapp> <utmapp> [--t 0] [--bort namn,namn]'); process.exit(1); }
const arg = (n, d) => process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d;
const T = +arg('--t', 0), BORT = arg('--bort', '').split(',').filter(Boolean);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), b = await readFile(fil); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(b); }   // läs först: en fil som saknas ger 404 i stället för att krascha servern
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${server.address().port}/${SCEN}/index.html`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
await p.evaluate(() => window.ready);
await p.evaluate(t => window.seek(t), T);
const { glb, json, bilder } = await p.evaluate(async ({ BORT }) => {
  const THREE = await import('three');
  const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
  const { forbered } = await import('/produktion/fframes-bok/export/forbered.js');
  const scen = window.SCEN; if (!scen) throw new Error('scenen saknar window.SCEN = scen');
  const ljus = [], dolda = [], forskjutning = {}, namn = new Map();
  scen.updateMatrixWorld(true);
  scen.traverse(o => { if (!o.isLight) return; const l = { typ: o.type, farg: '#' + o.color.getHexString(), styrka: o.intensity };
    if (o.isHemisphereLight) l.mark = '#' + o.groundColor.getHexString();
    if (o.isDirectionalLight) { l.fran = o.position.toArray(); l.mal = o.target.position.toArray(); l.skugga = o.castShadow; }
    ljus.push(l); });
  const bort = []; scen.traverse(o => { if (o.isLight || BORT.includes(o.name)) bort.push(o); }); for (const o of bort) o.parent?.remove(o);
  // namn: unika, så att Rust hittar varje nod (tomma namn får typ + nummer)
  let i = 0; scen.traverse(o => { if (o === scen) return; let n = o.name || `${o.type.toLowerCase()}-${i++}`; while (namn.has(n)) n += '+'; namn.set(n, o); o.name = n;
    if (!o.visible) { dolda.push(n); o.visible = true; }
    const m = o.material && !Array.isArray(o.material) && o.material.map; if (m && (m.offset.x || m.offset.y)) forskjutning[n] = m.offset.toArray(); });
  // bilder som följer med som PNG (data/bilder/N.png): maskernas delar och scenens FF_BILDER (t.ex. långhalsen blundar)
  const bilder = [], png = img => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); bilder.push(c.toDataURL('image/png')); return `bilder/${bilder.length - 1}.png`; };
  const extra = Object.fromEntries(Object.entries(window.FF_BILDER ?? {}).map(([n, t]) => [n, png(t.image)]));
  // himlar i ShaderMaterial (glTF bär ingen shader): plattan ritas med en ortografisk kamera till en bild, som sedan är plattans karta
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.outputColorSpace = THREE.SRGBColorSpace;
  scen.traverse(o => { if (!o.isMesh || !o.material?.isShaderMaterial || o.geometry.type !== 'PlaneGeometry') return;
    const { width: w, height: h } = o.geometry.parameters, W = 2048, H = Math.round(W * h / w); r.setSize(W, H, false);
    const k = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 10), en = new THREE.Scene(), kopia = o.clone();
    kopia.matrixAutoUpdate = false; kopia.matrix.copy(o.matrixWorld); en.add(kopia); k.position.setFromMatrixPosition(o.matrixWorld).add(new THREE.Vector3(0, 0, 1)); k.updateMatrixWorld();
    r.render(en, k); const c = document.createElement('canvas'); c.width = W; c.height = H; const cx = c.getContext('2d'); cx.drawImage(r.domElement, 0, 0);
    // scenerna ritas genom en efterbehandling (OutputPass) som gör sRGB av shaderns linjära värden: samma här
    const d = cx.getImageData(0, 0, W, H), srgb = v => { v /= 255; return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); };
    for (let j = 0; j < d.data.length; j += 4) for (let q = 0; q < 3; q++) d.data[j + q] = srgb(d.data[j + q]); cx.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; o.material = new THREE.MeshBasicMaterial({ map: t, depthWrite: false }); });
  r.dispose();
  // alphaMap (glTF har ingen): kartan, upprepad och förskjuten som i three.js, klipps med masken (grön kanal) i maskens storlek.
  // De rörliga (vattnet som glider) görs om varje bildruta i Rust ur karta + mask + förskjutning (maskade i scen.json)
  const maskade = {};
  scen.traverse(o => { const M = o.isMesh && o.material; if (!M?.alphaMap || !M.map) return; const K = M.map, A = M.alphaMap.image, W = A.width, H = A.height;
    maskade[o.name] = { karta: png(K.image), mask: png(A), repeat: K.repeat.toArray(), offset: K.offset.toArray() };
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), tw = K.image.width, th = K.image.height, [rx, ry] = K.repeat.toArray(), [ox, oy] = K.offset.toArray();
    const mon = x.createPattern(K.image, 'repeat'); mon.setTransform(new DOMMatrix([W / (rx * tw), 0, 0, H / (ry * th), -ox * W / rx, (oy + ry) * H / ry])); x.fillStyle = mon; x.fillRect(0, 0, W, H);
    const g = document.createElement('canvas'); g.width = W; g.height = H; const gx = g.getContext('2d'); gx.drawImage(A, 0, 0); const d = gx.getImageData(0, 0, W, H); for (let j = 0; j < d.data.length; j += 4) d.data[j + 3] = d.data[j + 1] * d.data[j + 3] / 255; gx.putImageData(d, 0, 0);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(g, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; M.map = t; M.alphaMap = null; M.transparent = M.transparent || !M.alphaTest; M.needsUpdate = true; });
  const bakgrund = scen.background?.isColor ? '#' + scen.background.getHexString() : null;
  const omatt = forbered(scen);
  const g = new Uint8Array(await new GLTFExporter().parseAsync(scen, { binary: true, onlyVisible: false }));
  let s = ''; for (let j = 0; j < g.length; j += 0x8000) s += String.fromCharCode(...g.subarray(j, j + 0x8000));
  return { glb: btoa(s), bilder, json: JSON.stringify({ bakgrund, ljus, dolda, forskjutning, maskade, extra, omatt }, null, 1) };
}, { BORT });
const ut = join(ROT, UT); await mkdir(ut, { recursive: true });
const buf = Buffer.from(glb, 'base64');
await writeFile(join(ut, 'scen.glb'), buf); await writeFile(join(ut, 'scen.json'), json);
await mkdir(join(ut, 'bilder'), { recursive: true });
for (const [i, d] of bilder.entries()) await writeFile(join(ut, 'bilder', `${i}.png`), Buffer.from(d.split(',')[1], 'base64'));
const jl = buf.readUInt32LE(12), J = JSON.parse(buf.subarray(20, 20 + jl).toString());
console.log('scen.glb', Math.round(buf.length / 1024), 'kB,', J.nodes.length, 'noder,', (J.images ?? []).length, 'bilder;', JSON.parse(json).ljus.length, 'ljus');
await b.close(); server.close();
