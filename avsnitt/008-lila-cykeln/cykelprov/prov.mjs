import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan/', [ut, konf] = process.argv.slice(2);
const K = JSON.parse(await readFile(konf, 'utf8'));
const T = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('FEL', e.message));
p.on('console', m => console.log(m.text()));
await p.goto(`http://localhost:${srv.address().port}/assets/karaktarer/hunden-hugo/premium/uttryck.html`); await p.waitForLoadState('networkidle');
await p.evaluate(K => {
  window.stilla = true; const svg = document.querySelector('svg'), F = document.getElementById('figurer'); F.innerHTML = '';
  const R = '../../../rekvisita/cykel-lila/cut/cykel-lila-';
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'image'); bg.setAttribute('href', '../../../stiltest-premium/vaggar/gul-vag.png');
  bg.setAttribute('width', 1935); bg.setAttribute('height', 1080); bg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  F.parentNode.insertBefore(bg, F);
  document.querySelectorAll('svg text').forEach(e => e.remove());
  K.forEach((k, n) => {
    const V = k.cy, M = k.mark;
    const im = (d, t = '', c = '') => `<image href="${R}${k.b}-${d}.png" width="1024" height="1024" transform="${t}" ${c}/>`;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', `translate(${k.px} ${k.py}) scale(${k.S})`);
    const [vx, vy] = k.vev, a = k.fas * Math.PI / 180, ped = [1, -1].map(s => [vx + s * k.vr * Math.cos(a), vy + s * k.vr * Math.sin(a)]);
    const vev = ([x, y]) => `<line x1="${vx}" y1="${vy}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="34" stroke-linecap="round"/><line x1="${vx}" y1="${vy}" x2="${x}" y2="${y}" stroke="#8f949a" stroke-width="17" stroke-linecap="round"/>
      <rect x="${x - 40}" y="${y - 15}" width="80" height="30" rx="15" fill="#f2b13a" stroke="#fff" stroke-width="9" paint-order="stroke"/>`;
    const [s0, s1, s2, s3] = k.sadelruta;
    g.innerHTML = `<defs><clipPath id="sd${n}"><rect x="${k.kl0}" width="${k.kl1 - k.kl0}" height="${k.klh || 1024}"/></clipPath><clipPath id="sb${n}"><rect x="${k.bar}" width="600" height="1024"/></clipPath><clipPath id="sc${n}"><rect width="${k.kapa}" height="1024"/></clipPath><clipPath id="st${n}"><rect width="1024" height="${k.stner}"/></clipPath><clipPath id="sa${n}"><rect x="${s0}" y="${s1}" width="${s2 - s0}" height="${s3 - s1}"/></clipPath>
      <clipPath id="ra${n}"><path clip-rule="evenodd" d="M0 0H1024V1024H0Z M${s0} ${s1}H${s2}V${s3}H${s0}Z ${k.ror ? `M520 0H1024V${k.ror}H520Z` : ''}"/></clipPath></defs>
      ${vev(ped[1])}${im('hjul-bak', `rotate(${k.rot || 0} ${k.bak})`)}${im('hjul-fram', `rotate(${k.rot || 0} ${k.fram})`)}
      <g clip-path="url(#st${n})"><g transform="translate(${k.sx} ${k.sy})"><g clip-path="url(#sb${n})">${im('styre')}</g><g transform="translate(${k.boll || 0} 0)"><g clip-path="url(#sc${n})">${im('styre')}</g></g><g transform="translate(${k.klocka} 0)"><g clip-path="url(#sd${n})">${im('styre')}</g></g></g></g>
      ${k.sadelner ? `<g transform="translate(${k.sadelx || 0} ${k.sadelner})">${im('ram', '', `clip-path="url(#sa${n})"`)}</g>` + im('ram', '', `clip-path="url(#ra${n})"`) : (k.ror ? im('ram', '', `clip-path="url(#ra${n})"`) : im('ram'))}
      ${vev(ped[0])}`;
    if (k.hojdhuv) g.innerHTML += '';
    F.appendChild(g);
    const fig = figur(0, 0, 1); g.appendChild(fig); document.querySelectorAll('#figurer text, svg > text').forEach(e => e.remove()); fig.setAttribute('transform', `translate(${k.x} ${k.y}) scale(${k.s}) translate(-512 ${-FOTTER})`);
    fig.querySelector('.skugga').setAttribute('display', 'none');
    const P = { ...POSE0, rikt: k.rikt ?? 1, bada: 1, armar: k.armar, luta: k.luta || 0, ben: k.ben, benY: k.benY, benS: k.benS, benFram: k.benFram || 0, svans: 0, armY: k.armY || 0, oron: [-4, -4] };
    rita(fig, { ...param(k.min || 'glad'), armar: [0, 0] }, P);

    const nara = fig.querySelector('.arm-r').getAttribute('transform'); fig.querySelector('.arm-r2').setAttribute('transform', `translate(-4 42) ` + nara);
    const sv = fig.querySelector('.tail'); sv.setAttribute('transform', 'translate(1024 0) scale(-1 1) ' + sv.getAttribute('transform'));
    ['l', 'r'].forEach((n, i) => { const [lx, ly] = RIGG['leg-' + n], v = -k.benv * Math.PI / 180, q = ped[i ? 0 : 1];
      const fx = lx - 78 * Math.sin(v), fy = ly + 78 * Math.cos(v), tx = 512 + (q[0] - 6 - k.x) / k.s, ty = FOTTER + (q[1] - 16 - k.y) / k.s;
      fig.querySelectorAll('.leg-' + n).forEach(e => e.setAttribute('transform', `translate(${tx - fx} ${ty - fy}) rotate(${-k.benv} ${lx} ${ly})`)); console.log(n, tx - fx, ty - fy); });
    if (k.hjalm) { const h = document.createElementNS('http://www.w3.org/2000/svg', 'g'), [dx, dy, v] = k.hjalm;
      h.innerHTML = `<path d="M318 292 Q318 138 512 132 Q706 138 706 292 Q512 246 318 292Z" fill="#9d5bd0" stroke="#fff" stroke-width="24" paint-order="stroke" stroke-linejoin="round"/>
        <path d="M318 292 Q318 138 512 132 Q706 138 706 292 Q512 246 318 292Z" fill="#9d5bd0" stroke="#7d41ae" stroke-width="7" stroke-linejoin="round"/>
        ${[[512, 158, 226], [425, 172, 232], [599, 172, 232]].map(([x, y0, y1]) => `<path d="M${x} ${y0} L${x + (x - 512) * .12} ${y1}" stroke="#f2b13a" stroke-width="30" stroke-linecap="round"/>`).join('')}`;
      h.setAttribute('transform', `translate(${dx} ${dy}) rotate(${v} 512 290)${k.ner ? " translate(512 290) scale(1.12 1.6) translate(-512 -290)" : ""}`); const kr = fig.querySelector('.kropp'); k.ner ? kr.appendChild(h) : kr.insertBefore(h, kr.querySelector('.ear-l')); }
  });
}, K);
await p.waitForTimeout(600); await (await p.$('svg')).screenshot({ path: ut }); await b.close(); srv.close();
