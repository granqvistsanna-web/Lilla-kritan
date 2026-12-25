// anropas av skiss.py: nio stillbilder (kritan ritar, frågan, svaret) för de tre sakerna
import { homedir } from 'os'; import { join, dirname, extname } from 'path'; import { readFileSync } from 'fs'; import { fileURLToPath } from 'url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const H = dirname(fileURLToPath(import.meta.url)), ROT = join(H, '../../..'), A = '/avsnitt/120-bussen-till-havet/';
const S = [
  { n: '1-snackan', k: 'snacka', bild: A + 'fika/underlag/snacka.png', wh: [860, 676], s: 0.86, mitt: [1235, 500], botten: '#6CB8EE', platta: '#8CCBF5', plr: [560, 400], linje: 'hsl(355 45% 27%)', vanta: [420, -250] },
  { n: '2-sjograset', k: 'sjogras', bild: A + 'lager/sjogras-fika.png', wh: [430, 900], s: 0.8, mitt: [1235, 494], botten: '#EE6C5F', platta: '#F48B7E', plr: [540, 400], linje: 'hsl(125 45% 17%)', vanta: [360, -220] },
  { n: '3-korallen', k: 'korall', bild: A + 'lager/korall-orange.png', wh: [749, 548], s: 0.98, mitt: [1235, 498], botten: '#A78BD9', platta: '#BCA5E6', plr: [560, 400], linje: 'hsl(16 65% 24%)', vanta: [420, -240], fiskar: true },
].map(s => ({ ...s, kontur: JSON.parse(readFileSync(join(H, s.k + '-kontur.json'))) }));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.route('http://lk/**', r => { const u = decodeURIComponent(new URL(r.request().url()).pathname);
  u === '/' ? r.fulfill({ contentType: 'text/html', body: '<body style="margin:0"><script src="/verktyg/kritan-ritar.js"></script><div id=o></div>' })
    : r.fulfill({ body: readFileSync(join(ROT, u)), contentType: { '.js': 'text/javascript', '.png': 'image/png' }[extname(u)] }); });
await p.goto('http://lk/');
for (const s of S) for (const [lage, k] of [['ritar', 0.45], ['fragan', 1], ['svaret', 2]]) {
  await p.evaluate(async ([s, lage, k, A]) => {
    const [cx, cy] = s.mitt, [w, h] = s.wh, x0 = cx - s.s * w / 2, y0 = cy - s.s * h / 2, bred = 13 / s.s, svar = lage === 'svaret';
    const m = ritBana([s.kontur.d, ...s.kontur.detaljer], Math.min(k, 1), { attr: `fill="none" stroke="${s.linje}" stroke-width="${bred}" stroke-linecap="round" stroke-linejoin="round"`, t: 1, rund: 0.01 });
    const fisk = (f, x, y, b, v) => `<image href="${A}fika/underlag/fisk-${f}.png" x="${x}" y="${y}" width="${b}" transform="rotate(${v} ${x + b / 2} ${y + 40})"/>`;
    const krita = svar ? '' : lage === 'fragan' ? kritaBild(cx + s.vanta[0], cy + s.vanta[1], { v: KRITAN.VINKEL_VANTAR }) : kritaBild(x0 + s.s * m.spets[0], y0 + s.s * m.spets[1]);
    o.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="${s.botten}"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${s.plr[0]}" ry="${s.plr[1]}" fill="${s.platta}"/>
      ${svar && s.fiskar ? fisk('gul', cx - 465, cy + 20, 180, 0) + fisk('bla', cx - 330, cy - 235, 165, 0) : ''}
      <g transform="translate(${x0} ${y0}) scale(${s.s})">${svar ? `<image href="${s.bild}" width="${w}" height="${h}"/>` : m.html}</g>
      <image href="${A}fika/underlag/nalle-${svar ? 'glad' : 'tittar'}.png" width="1920" height="1080"/>${krita}</svg>`;
    await Promise.all([...document.querySelectorAll('image')].map(i => { const g = new Image(); g.src = i.getAttribute('href'); return g.decode(); }));
  }, [s, lage, k, A]);
  await p.waitForTimeout(150); await p.screenshot({ path: join(H, `${s.n}-${{ ritar: 1, fragan: 2, svaret: 3 }[lage]}-${lage}.jpg`), type: 'jpeg', quality: 90 });
}
await b.close();
