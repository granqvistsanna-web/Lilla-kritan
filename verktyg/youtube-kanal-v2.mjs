// YouTube-banner (2560×1440) och profilbild (800×800) ur sångintro v2:s scen (produktion/youtube/sang-intro-v2/index.html).
//   node verktyg/youtube-kanal-v2.mjs <utmapp> [farg] [sv en de pl avatar]     (standard: rod, alla fem)
// Ger banner-<språk>.png och avatar.png. Introts fil ändras inte: servern byter några rader på vägen (stoppar om en rad saknas).
import { createRequire } from 'module'; const require = createRequire('/Users/sannagranqvist/.claude/skills/launch-video/scripts/node_modules/');
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { join, resolve, extname, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = require('playwright');
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), SCEN = '/produktion/youtube/sang-intro-v2/index.html';
const [UT, FARG = 'rod', ...val] = process.argv.slice(2), VILKA = val.length ? val : ['sv', 'en', 'de', 'pl', 'avatar'];
const NAMN = { sv: 'LILLA KRITAN', en: 'TINY CRAYON', de: 'KLEINE KREIDE', pl: 'MAŁA KREDKA', avatar: 'LILLA KRITAN' };
// bokstäverna som bara finns i fframes-porten (vers() i sang-intro-v2/fframes/src/lib.rs)
const EXTRA = `Ł: { d: 'M24 -168 Q20 -80 24 -4 Q58 -9 94 -2 M2 -66 Q28 -84 58 -106', b: 96, fx: 24 },
  E: { d: 'M14 -170 Q10 -84 14 -4 Q48 -9 84 -2 M16 -166 Q50 -172 84 -167 M16 -86 Q44 -92 72 -87', b: 86, fx: 48 },
  D: { d: 'M14 0 Q12 -86 14 -170 Q98 -172 98 -86 Q98 0 14 -2', b: 102, fx: 46 },
  M: { d: 'M10 0 Q12 -86 20 -170 Q40 -112 64 -58 Q88 -112 108 -170 Q115 -86 118 0', b: 128, fx: 20 },`;
const byt = (html, namn) => [
  ["ORD = EN ? 'TINY CRAYON TV' : 'LILLA KRITAN'", `ORD = '${namn}'`],
  ['const VERS = {', 'const VERS = {' + EXTRA],
  // kullarna högre upp, så att de syns i datorns smala remsa (y 381–698)
  ['x => 800 + 46', 'x => 622 + 40'], ['x => 930 - 30', 'x => 742 - 34'], ['M-40 1010 Q420 950 900 1004 T1960 985', 'M-40 868 Q420 808 900 866 T1960 850'],
].reduce((h, [a, b]) => { if (!h.includes(a)) throw new Error('introt har ändrats, saknar: ' + a); return h.replace(a, b); }, html);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try { const u = new URL(req.url, 'http://x'), v = decodeURIComponent(u.pathname); let data = await readFile(join(ROT, v));
    if (v === SCEN) data = byt(data.toString(), NAMN[u.searchParams.get('namn')]);
    res.writeHead(200, { 'Content-Type': TYP[extname(v)] || 'application/octet-stream' }); res.end(data); }
  catch (e) { if (!e.code) console.error(e.message); res.writeHead(404); res.end(); }
}).listen(0);
await mkdir(UT, { recursive: true });
const b = await chromium.launch();
await Promise.all(VILKA.map(async namn => {
  const av = namn === 'avatar', p = await b.newPage({ viewport: av ? { width: 800, height: 800 } : { width: 1920, height: 1080 }, deviceScaleFactor: av ? 1 : 4 / 3 });
  p.on('pageerror', e => console.error(namn, 'sidfel:', e.message));
  await p.addInitScript(() => { window.stilla = true; });   // ingen uppspelning medan sidan laddar: mycket snabbare
  await p.goto(`http://localhost:${server.address().port}${SCEN}?farg=${FARG}&namn=${namn}`);
  await p.evaluate(() => window.ready);
  await p.evaluate(([av, namn]) => {
    seek(6.95);   // namnet klart, Fia på sista bokstaven, blommorna uppe
    for (const id of ['L-himmel', 'L-bak', 'L-moln', 'L-fram', 'L-mitt', 'L-forgrund']) $(id).removeAttribute('transform');
    for (const id of ['titel', 'titel-under', 'smatt', 'rit', 'svep']) $(id).style.display = 'none';
    const krita = (x, y, s, v) => $('kritan').innerHTML = `<g filter="url(#sk-sak)"><g filter="url(#kritfarg)">${kritaBild(x, y, { s, v })}</g></g>`;
    const lagg = (i, x, y, s) => { const m = MOLN[i].e.querySelector('image'); m.setAttribute('x', x); m.setAttribute('y', y); const w = +m.getAttribute('width'), h = +m.getAttribute('height'); m.setAttribute('width', w * s); m.setAttribute('height', h * s); };
    const sol = $('sol').firstChild, satt = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
    satt($('dis'), { x: '-50%', y: '-50%', width: '200%', height: '220%' });   // annars klipps de disiga molnens skugga
    if (!av) {
      // säkra ytan (mobil) är x 380–1540, y 381–698; datorn visar hela bredden i samma höjd
      const k = 0.62;
      $('L-mitt').setAttribute('transform', `translate(875 538) scale(${k}) translate(-960 -330)`);
      if (namn === 'de') { const [x, y] = bokst.at(-2).topp; FIA({ x: x + 14, y: y - 80 }); }   // på D:et, annars döljer hon sista E:ets överkant
      krita(1735, 560, 0.52, 118);
      satt(sol, { x: -50, y: 300, width: 370, height: 371 }); satt($('solsken'), { cx: 0.07, cy: 0.45 });
      BLOMMOR.forEach((b, i) => { const [x, y, sk, rot] = [[1690, 800, 0.15, 5], [1800, 800, 0.115, -6], [330, 742, 0.115, -5]][i]; b.g.parentNode.setAttribute('transform', `translate(${x} ${y}) rotate(${rot}) scale(${sk / [0.15, 0.12, 0.1][i]})`); });
      lagg(0, 1010, 235, 1.1); lagg(1, 590, 120, 1.5); lagg(2, 1330, 110, 1.3); lagg(3, 1600, 405, 0.95); lagg(4, 1560, 50, 1.05); lagg(5, 150, 40, 0.8);
    } else {
      // 800-rutan visar x 420–1500; YouTube skär den till en cirkel
      $('logo').style.display = $('fia').style.display = $('blommor').style.display = $('L-forgrund').style.display = $('sol').style.display = 'none';
      $('L-bak').setAttribute('transform', 'translate(0 230)'); $('L-fram').setAttribute('transform', 'translate(0 215)');
      krita(675, 880, 1.16, 130);
      MOLN.forEach((m, i) => m.e.style.display = i === 4 || i === 3 ? '' : 'none'); lagg(4, 500, 170, 1.05); lagg(3, 1150, 640, 0.9);
    }
  }, [av, namn]);
  await p.screenshot({ path: join(UT, av ? 'avatar.png' : `banner-${namn}.png`) });
}));
await b.close(); server.close(); console.log('klart', VILKA.join(' '));
