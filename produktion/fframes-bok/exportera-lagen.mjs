// Sparar en färdig three.js-bok bildruta för bildruta, så att fframes (Rust) kan rita den utan att rörelserna skrivs om: scenens egen kod räknar
// varje läge (window.seek), men ritar inget. Provat på 077 (fframes/src/). Scenen och dess filer rörs inte.
//   node produktion/fframes-bok/exportera-lagen.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/data [--fran 0 --till 10] [--fraga en]
// Ut (allt genererat, checkas inte in):
//   fast.json     bakgrund, ljus, geometrier (geo.bin), material, noder, DURATION, FPS
//   geo.bin       punkter, normaler, uv (f32) och index (u32)
//   lagen.jsonl   en rad per bildruta: kameran, skärpan, det som ändrats sedan förra rutan, överlägget (#ov, #slutiris) och ritade texturer som SVG
//   (var del i sin mapp del-N/; standard fyra webbläsare samtidigt, --delar 1 för en)
//   bilder/<hash>.png  alla bilder, delade mellan delarna
//   ljud.json     window.LJUD
// --rutor 1.5,20,…  bara de tiderna, i en webbläsare, och three.js egna bilder av dem i facit/<ruta>.png (att jämföra med, jamfor.py)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { resolve, join, dirname, extname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MJS ?? join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
import { spawn } from 'node:child_process';
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), [SCEN, UT] = process.argv.slice(2).map(a => a.replace(/\/$/, ''));
const arg = (n, d) => process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d, FPS = 30;
const RUTOR = arg('--rutor')?.split(',').map(t => Math.round(+t * 30)).sort((a, b) => a - b), DELAR = RUTOR ? 1 : +arg('--delar', 4), DEL = arg('--del');
if (DEL == null) {   // föräldern: en process per del
  const ut = resolve(ROT, UT), t0 = Date.now(); await rm(join(ut, 'bilder'), { recursive: true, force: true }); await mkdir(join(ut, 'bilder'), { recursive: true });
  for (let i = 0; i < 16; i++) await rm(join(ut, `del-${i}`), { recursive: true, force: true });
  const kod = await Promise.all(Array.from({ length: DELAR }, (_, i) => new Promise(r => spawn(process.execPath, [...process.argv.slice(1), '--del', i], { stdio: 'inherit' }).on('close', r))));
  if (kod.some(Boolean)) { console.error('en del föll:', kod); process.exit(1); }
  console.log(`klart på ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(0);
}
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try { const fil = join(ROT, decodeURIComponent(new URL(req.url, 'http://x').pathname)), b = await readFile(fil); res.writeHead(200, { 'Content-Type': TYP[extname(fil)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.setDefaultTimeout(180000);
p.on('pageerror', e => { console.error('sidfel:', e.message); process.exitCode = 1; });
p.on('console', m => { if (m.type() === 'warning' && m.text().startsWith('LAGEN')) console.error(m.text()); });

// ---- dukarna antecknar vad som ritas, som SVG (djurens riggar, mjölkens ringar) ----
await p.addInitScript(() => {
  const P2 = window.Path2D, C = CanvasRenderingContext2D.prototype, f = v => +(+v).toFixed(2);
  const bage = (x, y, rx, ry, rot, a, e, ccw, borjan) => { let s = e - a; if (ccw) s = s > 0 ? s - 2 * Math.PI * Math.ceil(s / 2 / Math.PI) : s; s = Math.max(-2 * Math.PI, Math.min(2 * Math.PI, s));
    const pt = q => [f(x + rx * Math.cos(q) * Math.cos(rot) - ry * Math.sin(q) * Math.sin(rot)), f(y + rx * Math.cos(q) * Math.sin(rot) + ry * Math.sin(q) * Math.cos(rot))].join(' ');
    const A = q => `A${f(rx)} ${f(ry)} ${f(rot * 180 / Math.PI)} 0 ${s > 0 ? 1 : 0} ${pt(q)}`;
    return `${borjan ? 'M' : 'L'}${pt(a)}${A(a + s / 3)}${A(a + 2 * s / 3)}${A(a + s)}`; };
  const ORD = { moveTo: (x, y) => `M${f(x)} ${f(y)}`, lineTo: (x, y) => `L${f(x)} ${f(y)}`, quadraticCurveTo: (...a) => 'Q' + a.map(f).join(' '), bezierCurveTo: (...a) => 'C' + a.map(f).join(' '), closePath: () => 'Z',
    rect: (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z` };
  const mon = (proto, fa) => { for (const [n, g] of Object.entries(ORD)) { const o = proto[n]; proto[n] = function (...a) { fa(this, g(...a)); return o.apply(this, a); }; }
    for (const n of ['arc', 'ellipse']) { const o = proto[n]; proto[n] = function (...a) { const [x, y, rx, ...r] = a, [ry, rot, s, e, ccw] = n === 'arc' ? [rx, 0, ...r] : r; fa(this, d => bage(x, y, rx, ry, rot, s, e, ccw, !d)); return o.apply(this, a); }; } };
  const lagg = (o, s) => { o.__d = (o.__d || '') + (typeof s === 'function' ? s(o.__d) : s); };
  window.Path2D = class extends P2 { constructor(a) { super(a); this.__d = typeof a === 'string' ? a : a?.__d || ''; } };
  mon(P2.prototype, lagg); mon(C, lagg);
  const L = c => c.__logg ??= { ut: [], klipp: [], stack: [], n: 0 }, tomma = c => { const l = L(c); l.ut = []; l.n = 0; };
  const linda = (n, fore, efter) => { const o = C[n]; C[n] = function (...a) { fore?.(this, a); const r = o.apply(this, a); efter?.(this, a, r); return r; }; };
  linda('beginPath', c => { c.__d = ''; });
  linda('save', c => { const l = L(c); l.stack.push(l.klipp); });
  linda('restore', c => { const l = L(c); if (l.stack.length) l.klipp = l.stack.pop(); });
  const M = c => { const m = c.getTransform(); return `matrix(${[m.a, m.b, m.c, m.d].map(v => +v.toFixed(5)).join(' ')} ${f(m.e)} ${f(m.f)})`; };
  const farg = s => { if (s[0] === '#') return [s, 1]; const v = s.match(/[\d.]+/g).map(Number); return ['#' + v.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join(''), v[3] ?? 1]; };
  const ctx1 = document.createElement('canvas').getContext('2d'), norm = s => { ctx1.fillStyle = '#000'; ctx1.fillStyle = s; return farg(ctx1.fillStyle); };
  for (const n of ['createLinearGradient', 'createRadialGradient']) linda(n, null, (c, a, g) => { g.__g = { n, a, s: [] }; });
  const ac = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, s) { this.__g?.s.push([o, ...norm(s)]); return ac.call(this, o, s); };
  const fyll = (l, s, vad, a) => { if (typeof s === 'string') { const [h, o] = farg(s); return `${vad}="${h}" ${vad}-opacity="${+(o * a).toFixed(3)}"`; }
    const g = s.__g, id = `g${l.n++}`, k = g.a.map(f), st = g.s.map(([o, h, al]) => `<stop offset="${o}" stop-color="${h}" stop-opacity="${+(al).toFixed(3)}"/>`).join('');
    l.ut.push(g.n === 'createLinearGradient' ? `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${k[0]}" y1="${k[1]}" x2="${k[2]}" y2="${k[3]}">${st}</linearGradient>`
      : `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" fx="${k[0]}" fy="${k[1]}" cx="${k[3]}" cy="${k[4]}" r="${k[5]}">${st}</radialGradient>`);
    return `${vad}="url(#${id})" ${vad}-opacity="${a}"`; };
  const skriv = (c, s) => { const l = L(c); if (l.ut.length > 900) return; if (c.globalCompositeOperation !== 'source-over') l.svart = true; l.ut.push(l.klipp.reduceRight((h, k) => `<g clip-path="url(#${k})">${h}</g>`, s)); };
  linda('clip', (c, a) => { const l = L(c), id = `k${l.n++}`, d = a[0]?.__d ?? c.__d; l.ut.push(`<clipPath id="${id}"><path transform="${M(c)}" d="${d}"/></clipPath>`); l.klipp = [...l.klipp, id]; });
  linda('fill', (c, a) => { const d = a[0]?.__d ?? c.__d; if (d) skriv(c, `<path transform="${M(c)}" d="${d}" ${fyll(L(c), c.fillStyle, 'fill', c.globalAlpha)}/>`); });
  linda('stroke', (c, a) => { const d = a[0]?.__d ?? c.__d; if (d) skriv(c, `<path transform="${M(c)}" d="${d}" fill="none" ${fyll(L(c), c.strokeStyle, 'stroke', c.globalAlpha)} stroke-width="${f(c.lineWidth)}" stroke-linecap="${c.lineCap}" stroke-linejoin="${c.lineJoin}"/>`); });
  const hel = (c, [x, y, w, h]) => { const m = c.getTransform(); return m.a === 1 && m.d === 1 && !m.b && x <= 0 && y <= 0 && w >= c.canvas.width && h >= c.canvas.height; };
  linda('clearRect', (c, a) => { if (hel(c, a)) { tomma(c); L(c).svart = false; } else L(c).svart = true; });
  linda('fillRect', (c, a) => { if (hel(c, a) && !L(c).klipp.length) { tomma(c); L(c).svart = false; } skriv(c, `<path transform="${M(c)}" d="${ORD.rect(...a)}" ${fyll(L(c), c.fillStyle, 'fill', c.globalAlpha)}/>`); });
  linda('putImageData', c => { L(c).svart = true; });
  linda('drawImage', (c, a) => { const i = a[0], l = L(c); if (a.length > 5) { l.svart = true; return; }
    const [x, y, w = i.width, h = i.height] = a.slice(1); (l.src ??= []).push(i); if (l.ut.length < 900) skriv(c, { i, m: M(c), x, y, w, h, o: c.globalAlpha }); if (typeof l.ut.at(-1) === 'string' && l.klipp.length) { l.ut.pop();
      const n = `<!--${l.src.length - 1}-->`; l.ut.push(l.klipp.reduceRight((q, k) => `<g clip-path="url(#${k})">${q}</g>`, n)); (l.bild ??= new Map()).set(l.ut.length - 1, [n, { i, m: M(c), x, y, w, h, o: c.globalAlpha }]); } });
});
await p.goto(`http://localhost:${server.address().port}/${SCEN}/index.html?${arg('--fraga', '')}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready);
await p.evaluate(() => window.ready);
if (RUTOR) { const fd = join(resolve(ROT, UT), 'facit'); await mkdir(fd, { recursive: true });
  for (const f of RUTOR) { await p.evaluate(t => window.seek(t), f / FPS); await p.screenshot({ path: join(fd, `${f}.png`) }); } }
const fast = await p.evaluate(async FPS => {
  const THREE = await import('three'), { EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js');
  const { scen, cam } = window.QA3D, r = v => +v.toFixed(5);
  // ---- bilderna: samma innehåll = samma fil (namnet är innehållets hash), så delarna delar bilder ----
  const BILD = [], AV = new Set(), kalla = new WeakMap();
  const nyckel = s => { let a = 0xdeadbeef, c = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const k = s.charCodeAt(i); a = Math.imul(a ^ k, 2654435761); c = Math.imul(c ^ k, 1597334677); } return (a >>> 0).toString(16).padStart(8, '0') + (c >>> 0).toString(16).padStart(8, '0'); };
  const spara = i => { let c = i; if (!i.getContext) { c = document.createElement('canvas'); c.width = i.naturalWidth || i.width; c.height = i.naturalHeight || i.height; c.getContext('2d').drawImage(i, 0, 0); }
    const url = c.toDataURL('image/png'), n = nyckel(url); if (!AV.has(n)) { AV.add(n); BILD.push([n, url]); } return n; };
  const bild = i => { if (!kalla.has(i)) kalla.set(i, spara(i)); return kalla.get(i); };   // en bild som inte ändras
  // data:-bilderna i #kort och överlägget
  const DATA = new Map(), ladda = async u => { if (DATA.has(u)) return; const i = new Image(); i.src = u; await i.decode(); DATA.set(u, `bild:${spara(i)}`); };
  const byt = async s => { const us = new Set(); for (const m of s.matchAll(/href="([^"]+\.(?:png|jpg)[^"]*|data:[^"]+)"/g)) us.add(m[1]); for (const u of us) { await ladda(u); s = s.replaceAll(`href="${u}"`, `href="${DATA.get(u)}"`); } return s; };
  // ---- leopardens kort: #kort som SVG i stället för en avkodad bild ----
  let KORT = null; const ser = XMLSerializer.prototype.serializeToString;
  XMLSerializer.prototype.serializeToString = function (e) { if (e.id !== 'kort') return ser.call(this, e); KORT = e; return '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'; };
  const kortImg = async () => { for (const im of KORT.querySelectorAll('image')) { const h = im.getAttribute('href') ?? im.getAttributeNS('http://www.w3.org/1999/xlink', 'href'); if (h && !h.startsWith('bild:')) { await ladda(h); im.removeAttributeNS('http://www.w3.org/1999/xlink', 'href'); im.setAttribute('href', DATA.get(h)); } } return ser.call(new XMLSerializer(), KORT); };
  // ---- geometrier, material, texturer ----
  const GEO = [], geoAv = new Map(), bin = []; let langd = 0; const lagg = a => { bin.push(new Uint8Array(a.buffer.slice(a.byteOffset, a.byteOffset + a.byteLength))); const o = langd; langd += a.byteLength; return o; };
  const geo = (g, m, gr) => { const map = m.map ?? m.emissiveMap, rp = map ? [...map.repeat.toArray(), ...map.offset.toArray(), +map.flipY] : [1, 1, 0, 0, 1], key = [g.uuid, g.attributes.position.version, rp, gr && [gr.start, gr.count]].join(); if (geoAv.has(key)) return geoAv.get(key);
    const P = g.attributes.position, n = P.count, uv = new Float32Array(2 * n); if (g.attributes.uv) for (let i = 0; i < n; i++) { const v = g.attributes.uv.getY(i) * rp[1] + rp[3]; uv[2 * i] = g.attributes.uv.getX(i) * rp[0] + rp[2]; uv[2 * i + 1] = rp[4] ? 1 - v : v; }
    const alla = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, i) => i), ix = gr ? alla.slice(gr.start, gr.start + gr.count) : alla;
    if (!g.attributes.normal) g.computeVertexNormals();
    GEO.push({ n, i: ix.length, p: lagg(Float32Array.from(P.array)), nm: lagg(Float32Array.from(g.attributes.normal.array)), uv: lagg(uv), ix: lagg(ix) }); geoAv.set(key, GEO.length - 1); return GEO.length - 1; };
  const TEX = [], texNr = new Map(), tex = t => { if (!t?.image) return -1; if (!texNr.has(t.source.uuid)) { texNr.set(t.source.uuid, TEX.length); TEX.push({ t, v: -1, sen: null }); } const n = texNr.get(t.source.uuid); if (t.version > TEX[n].t.version) TEX[n].t = t; return n; };
  const MAT = [], matAv = new Map(), hex = c => [c.r, c.g, c.b].map(r);   // three.js färger är linjära
  const mat = m => { const o = { typ: m.type, farg: m.color ? hex(m.color) : [1, 1, 1], emissive: m.emissive ? hex(m.emissive).map(v => r(v * m.emissiveIntensity)) : [0, 0, 0], sida: m.side, genom: m.transparent, djup: m.depthWrite, alfa: m.alphaTest, map: tex(m.map), emap: tex(m.emissiveMap) }, k = JSON.stringify(o);
    if (!matAv.has(k)) { matAv.set(k, MAT.length); MAT.push(o); } return matAv.get(k); };
  const NOD = [], nodNr = new Map(), P3 = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), PROV = new THREE.Matrix4(); let skev = 0;
  // three.js ritar skuggan av en ensidig yta med dess baksida: ett plant kort (leoparden) kastar ingen när det vetter mot solen
  const SOL = new THREE.Vector3(); scen.traverse(o => { if (o.isDirectionalLight) SOL.copy(o.position).sub(o.target.position); });
  const kastar = (o, m) => o.castShadow && (m.side !== THREE.FrontSide || m.shadowSide != null || o.geometry.attributes.position.count > 200 || P3b.setFromMatrixColumn(o.matrixWorld, 2).dot(SOL) < 0), P3b = new THREE.Vector3();
  const sen = new Map(), DELAR = new Map(); let SOV = '', SIRIS = '';
  // en ritad textur som SVG; null = går inte (sammansatt ritning): då sparas den som bild
  const somSvg = im => { const l = im.getContext?.('2d')?.__logg; if (!l || l.svart || !l.ut.length || l.ut.length > 900 || im.width >= 2000) return null;
    const bildTag = o => { return `<image href="bild:${bild(o.i)}" transform="${o.m}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" opacity="${o.o}"/>`; };
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${im.width}" height="${im.height}">` + l.ut.map((s, i) => typeof s !== 'string' ? bildTag(s) : l.bild?.has(i) && s.includes(l.bild.get(i)[0]) ? s.replace(l.bild.get(i)[0], bildTag(l.bild.get(i)[1])) : s).join('') + '</svg>'; };
  let RUTA = null, BK = null;
  EffectComposer.prototype.render = function () { BK ??= this.passes.find(q => q.uniforms?.focus).uniforms; RUTA = true; };   // inget ritas
  window.LAGE = async (f, FPS) => { const t = f / FPS;
    RUTA = null; await window.seek(t); if (!RUTA) throw new Error('scenen ritade inte ' + t);
    scen.updateMatrixWorld(true); scen.onBeforeRender(); cam.updateMatrixWorld();
    const u = { f, c: [...cam.position.toArray().map(r), ...cam.getWorldDirection(P3).toArray().map(r), +cam.fov.toFixed(4)], b: ['focus', 'aperture', 'maxblur'].map(k => r(BK[k].value)), n: [], x: [] };
    // en mesh med flera material (pärmen, sidorna) blir en del per grupp
    const delar = o => DELAR.get(o) ?? (DELAR.set(o, Array.isArray(o.material) ? o.geometry.groups.map(gr => ({ o, gr })) : [{ o }]), DELAR.get(o));
    const syns = new Set(), aktiva = new Set();
    const ga = o => { if (!o.visible) return; if (o.isMesh) for (const d of delar(o)) syns.add(d); for (const c of o.children) ga(c); }; ga(scen);
    for (const d of syns) { const { o, gr } = d;
      if (!nodNr.has(d)) { nodNr.set(d, NOD.length); NOD.push({ namn: o.name || o.geometry.type, ordn: o.renderOrder }); }
      const m = gr ? o.material[gr.materialIndex] : o.material; o.matrixWorld.decompose(P3, Q, S); PROV.compose(P3, Q, S); skev = Math.max(skev, ...PROV.elements.map((v, i) => Math.abs(v - o.matrixWorld.elements[i])));
      const M = mat(m); if (MAT[M].map >= 0) aktiva.add(MAT[M].map); if (MAT[M].emap >= 0) aktiva.add(MAT[M].emap);
      const l = [nodNr.get(d), geo(o.geometry, m, gr), M, r(m.opacity), +kastar(o, m), +o.receiveShadow, ...P3.toArray().map(r), ...Q.toArray().map(r), ...S.toArray().map(r)], k = l.join(); if (sen.get(d) !== k) { sen.set(d, k); u.n.push(l); } }
    for (const [o] of sen) if (!syns.has(o)) { sen.delete(o); u.n.push([nodNr.get(o)]); }
    for (const n of aktiva) { const T = TEX[n]; if (T.v === T.t.version) continue; T.v = T.t.version; const im = T.t.image;
      let s; if (KORT && im.width === +KORT.getAttribute('width') && im.height === +KORT.getAttribute('height')) s = await kortImg(); else s = (T.sen != null ? somSvg(im) : null) ?? 'bild:' + spara(im);
      if (s !== T.sen) { T.sen = s; u.x.push([n, s, im.width, im.height]); } }
    const ov = await byt(document.getElementById('ov').innerHTML); if (ov !== SOV) u.ov = SOV = ov;
    const ir = document.getElementById('slutiris')?.innerHTML ?? ''; if (ir !== SIRIS) u.ir = SIRIS = ir;
    return JSON.stringify(u); };
  window.HAMTA = () => { const bilder = BILD.splice(0); const g = bin.splice(0); let s = ''; for (const a of g) for (let j = 0; j < a.length; j += 0x8000) s += String.fromCharCode(...a.subarray(j, j + 0x8000)); return { bilder, geo: btoa(s) }; };
  window.SLUT = () => ({ GEO, MAT, NOD, TEX: TEX.length, skev });
  const ljus = []; scen.traverse(o => { if (o.isLight) ljus.push({ typ: o.type, farg: '#' + o.color.getHexString(), styrka: o.intensity, mark: o.groundColor && '#' + o.groundColor.getHexString(), fran: o.position.toArray(), skugga: !!o.castShadow }); });
  return { DURATION: window.DURATION, FPS, bakgrund: '#' + scen.background.getHexString(), ljus, LJUD: window.LJUD };
}, FPS);
const bas = resolve(ROT, UT), ut = join(bas, `del-${DEL}`); await mkdir(ut, { recursive: true });
const { LJUD, ...resten } = fast; if (DEL === '0') await writeFile(join(bas, 'ljud.json'), JSON.stringify(LJUD, null, 1));
const A = Math.round(+arg('--fran', 0) * FPS), B = Math.min(Math.round(fast.DURATION * FPS), arg('--till') ? Math.round(+arg('--till') * FPS) : 1e9), gr = i => A + Math.round((B - A) * i / DELAR), n0 = RUTOR?.[0] ?? gr(+DEL), n1 = RUTOR ? RUTOR.at(-1) + 1 : gr(+DEL + 1), alla = RUTOR ?? Array.from({ length: n1 - n0 }, (_, i) => n0 + i), t0 = Date.now();
const rader = createWriteStream(join(ut, 'lagen.jsonl')), geoUt = createWriteStream(join(ut, 'geo.bin')); let nb = 0, byte = 0;
for (let a = 0; a < alla.length; a += 60) {
  const s = await p.evaluate(async ({ fs, FPS }) => { const ut = []; for (const f of fs) ut.push(await window.LAGE(f, FPS)); return ut.join('\n') + '\n'; }, { fs: alla.slice(a, a + 60), FPS });
  rader.write(s); byte += s.length; const h = await p.evaluate(() => window.HAMTA()); geoUt.write(Buffer.from(h.geo, 'base64'));
  for (const [n, u] of h.bilder) { nb++; await writeFile(join(bas, 'bilder', `${n}.png`), Buffer.from(u.split(',')[1], 'base64')); }
  if (a % 900 === 0) console.error(`del ${DEL}: ruta ${a}/${alla.length}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await Promise.all([rader, geoUt].map(s => new Promise(r => s.end(r))));
const slut = await p.evaluate(() => window.SLUT()); await writeFile(join(ut, 'fast.json'), JSON.stringify({ ...resten, n0, n1, ...slut }));
console.log(`del ${DEL}: ${alla.length} rutor på ${((Date.now() - t0) / 1000).toFixed(0)} s, ${(byte / 1e6).toFixed(0)} MB lägen, ${slut.NOD.length} noder, ${slut.GEO.length} geometrier, ${slut.MAT.length} material, ${slut.TEX} texturer, ${nb} bilder, skevhet ${slut.skev.toFixed(5)}`);
await b.close(); server.close();
