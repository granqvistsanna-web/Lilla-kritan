// Cykelprovet: hunden på lila cykeln (a, kort styre) i 132 bpm. Ett tramp per slag, vevhuset ett varv på två slag.
// node film.mjs <ut.mp4> [sekunder]         renderar filmen (30 bps, sången från 0:45.4, refräng 2)
// node film.mjs <ut.jpg> t1 t2 ...          kontaktark
import { createServer } from 'node:http'; import { readFile, mkdtemp } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir, tmpdir } from 'node:os'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../', import.meta.url).pathname, [ut, ...arg] = process.argv.slice(2), ark = ut.endsWith('.jpg');
const T = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('FEL', e.message));
await p.goto(`http://localhost:${srv.address().port}/assets/karaktarer/hunden-hugo/premium/uttryck.html`); await p.waitForLoadState('networkidle');
await p.evaluate(() => {
  window.stilla = true; const svg = document.querySelector('svg'), F = document.getElementById('figurer'); F.innerHTML = ''; svg.style.width = '1920px'; document.body.style.margin = 0;
  document.querySelectorAll('svg text').forEach(e => e.remove());
  document.querySelector('#boil feDisplacementMap').setAttribute('scale', 2.5);
  const R = '../../../rekvisita/cykel-lila/cut/cykel-lila-a-', NS = 'http://www.w3.org/2000/svg';
  const G = (far, fore) => { const g = document.createElementNS(NS, 'g'); fore ? far.insertBefore(g, fore) : far.appendChild(g); return g; };
  const bg = G(F.parentNode, F), BW = 1935;      // vägen rullar: varannan bild spegelvänd, så att skarven aldrig syns
  bg.innerHTML = [0, 1, 2].map(i => `<image href="../../../stiltest-premium/vaggar/gul-vag.png" width="${BW + 1}" height="1080" preserveAspectRatio="none" transform="${i % 2 ? `translate(${BW * (i + 1)} 0) scale(-1 1)` : `translate(${BW * i} 0)`}"/>`).join('');
  const im = (d, c = '') => `<image class="${c}" href="${R}${d}.png" width="1024" height="1024"/>`;
  const SK = 0.93, PX = 470, PY = 112, VEV = [433, 747], VR = 44, S = 0.97, X = 312, Y = 765, BEN = 36, SLAG = 60 / 132, V = 420;
  const skugga = G(F); skugga.innerHTML = `<ellipse cx="${PX + 490 * SK}" cy="${PY + 922 * SK}" rx="${390 * SK}" ry="26" fill="#000" opacity=".12"/>`;
  const C = G(F);
  const pedal = n => `<g class="${n}"><line stroke="#fff" stroke-width="34" stroke-linecap="round"/><line stroke="#8f949a" stroke-width="17" stroke-linecap="round"/><rect width="80" height="30" rx="15" fill="#f2b13a" stroke="#fff" stroke-width="9" paint-order="stroke"/></g>`;
  // bakifrån: bortre pedalen och foten, hjulen, styret, sadeln, ramen, närmre pedalen, hunden
  C.innerHTML = `<defs><clipPath id="sa"><rect x="180" y="420" width="310" height="125"/></clipPath><clipPath id="ra"><path clip-rule="evenodd" d="M0 0H1024V1024H0Z M180 420H490V545H180Z"/></clipPath></defs>
    ${pedal('p2')}<g class="bort"></g>${im('hjul-bak', 'hb')}${im('hjul-fram', 'hf')}${im('styre-kort')}<g transform="translate(0 110)"><g clip-path="url(#sa)">${im('ram-kort')}</g></g><g clip-path="url(#ra)">${im('ram-kort')}</g>${pedal('p1')}`;
  const fig = figur(0, 0, 1); C.appendChild(fig); fig.querySelector('.skugga').style.display = 'none';
  const bas = `translate(${X} ${Y}) scale(${S}) translate(-512 ${-FOTTER})`; fig.setAttribute('transform', bas);
  const bort = C.querySelector('.bort'); bort.setAttribute('transform', bas); bort.appendChild(fig.querySelector('.leg-l')); fig.querySelector('.leg-l').remove();
  const kr = fig.querySelector('.kropp'), hj = document.createElementNS(NS, 'g'); kr.appendChild(hj);
  hj.innerHTML = '<image href="../../../rekvisita/hjalm-lila/cut/hjalm-lila.png" width="1024" height="1024" transform="translate(512 HY) scale(0.46 0.375) translate(-512 -723)"/>'.replace('HY', 284);
  const ORD = n => [C, fig, bort].flatMap(e => [...e.querySelectorAll('.' + n)]);
  const ease = (t, a, b) => mjuk(kl(0, 1, (t - a) / (b - a)));
  window.cykel = t => {
    const fas = t / SLAG * Math.PI - Math.PI / 2, d = V * t;     // ett halvt varv per slag; närmre pedalen längst ner på slag 2, bortre på slag 1
    const ped = [0, Math.PI].map(o => [VEV[0] + VR * Math.cos(fas + o), VEV[1] + VR * Math.sin(fas + o)]);
    bg.setAttribute('transform', `translate(${-(d % (2 * BW))} 0)`);
    [['hf', 791, 735, 188], ['hb', 186, 780, 143]].forEach(([n, x, y, r]) => C.querySelector('.' + n).setAttribute('transform', `rotate(${d / (r * SK) * 180 / Math.PI} ${x} ${y})`));
    ['p1', 'p2'].forEach((n, i) => { const g = C.querySelector('.' + n), [x, y] = ped[i]; g.querySelectorAll('line').forEach(l => { l.setAttribute('x1', VEV[0]); l.setAttribute('y1', VEV[1]); l.setAttribute('x2', x); l.setAttribute('y2', y); });
      g.querySelector('rect').setAttribute('x', x - 40); g.querySelector('rect').setAttribute('y', y - 15); });
    const tryck = Math.cos(2 * Math.PI * t / SLAG), vagg = Math.sin(Math.PI * t / SLAG);      // tryck: ner på varje slag; vagg: sida till sida på två slag
    const sl = Math.cos(2 * Math.PI * (t / SLAG - 0.16)), tit = ease(t, 3.6, 4.1) * (1 - ease(t, 5.6, 6.1));     // sl: samma, lite efter
    const skumpa = 2.2 * Math.sin(d / 61) + 1.4 * Math.sin(d / 23);
    C.setAttribute('transform', `translate(${PX} ${PY + skumpa * .5}) scale(${SK})`);
    const P = { ...POSE0, rikt: 1 - 0.55 * tit, bada: 1, armar: [0, 66 + 2 * tryck], armY: -34, luta: 1.2 + 0.7 * vagg, sank: 5 * tryck, strack: -0.008 * tryck, bred: 0.006 * tryck,
      svans: 10 * Math.sin(2 * Math.PI * (t / SLAG / 2 - .1)), oron: [5 * sl + 2, 5 * sl + 5] };
    // missödet: hjälmen glider ner över ögonen (6,4 s) och åker upp igen (8,6 s), sedan skratt
    const ner = ease(t, 6.4, 6.75) * (1 - ease(t, 8.6, 9)), gungar = 3 * Math.sin((t - 6.75) * 14) * Math.exp(-5 * Math.max(0, t - 6.75)) * (t > 6.4 ? 1 : 0), skratt = ease(t, 8.9, 9.3);
    const f = t < 6.2 ? blanda('glad', 'jatteglad', tit) : t < 8.8 ? blanda('glad', 'forvanad', ease(t, 6.5, 6.8)) : blanda('forvanad', 'jatteglad', skratt);
    fig.riktning = 0; rita(fig, { ...f, armar: [0, 0], lock: (t % 3.1) > 2.9 && tit < .1 && ner < .1 && t < 8.8 ? [1, 1] : ner > .9 ? [.6, .6] : f.lock }, P);
    const nara = fig.querySelector('.arm-r').getAttribute('transform'); fig.querySelector('.arm-r2').setAttribute('transform', 'translate(-4 42) ' + nara);
    const sv = fig.querySelector('.tail'); sv.setAttribute('transform', 'translate(1024 0) scale(-1 1) ' + sv.getAttribute('transform'));
    hj.setAttribute('transform', `translate(${20 * P.rikt} ${2 * sl + 130 * ner - 8 * Math.sin(Math.PI * ease(t, 8.6, 9.2))}) rotate(${3.5 * P.rikt + 4 * ner + gungar} 512 290)`);
    ['l', 'r'].forEach((n, i) => { const [lx, ly] = RIGG['leg-' + n], q = ped[i ? 0 : 1], v0 = BEN + 7 * Math.cos(fas + (i ? 0 : Math.PI)), v = -v0 * Math.PI / 180;
      const tx = 512 + (q[0] - 6 - X) / S - (lx - 78 * Math.sin(v)), ty = FOTTER + (q[1] - 16 - Y) / S - (ly + 78 * Math.cos(v));
      ORD('leg-' + n).forEach(e => e.setAttribute('transform', `translate(${tx} ${ty}) rotate(${-v0} ${lx} ${ly})`)); });
    document.getElementById('brus').setAttribute('seed', Math.floor(t * 6) % 50 + 1);
  };
  cykel(0);
});
await p.waitForTimeout(1500);
const dir = await mkdtemp(join(tmpdir(), 'cykel-')), FPS = 30, L = ark ? arg.map(Number) : Array.from({ length: Math.round(+(arg[0] || 7.273) * FPS) }, (_, i) => i / FPS);
const s = await p.$('svg');
for (const [i, t] of L.entries()) { await p.evaluate(t => cykel(t), t); await p.screenshot({ path: join(dir, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: 1920, height: 1080 } }); }
await b.close(); srv.close();
if (ark) execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', join(dir, '%04d.jpg'), '-vf', `scale=640:-1,tile=3x${Math.ceil(L.length / 3)}`, '-frames:v', '1', ut]);
else execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', join(dir, '%04d.jpg'), '-ss', '45.52', '-t', String(L.length / FPS), '-i', join(ROT, 'avsnitt/008-lila-cykeln/sang.m4a'), '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', '-shortest', ut]);
