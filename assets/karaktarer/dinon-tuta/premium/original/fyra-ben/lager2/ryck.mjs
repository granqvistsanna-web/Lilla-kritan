// Samma ryckprov som lk-figur/scripts/ryck.mjs men för canvasriggen: värden i lage() och fot() varje ruta (60 fps),
// ett ryck = ändring över 15 % av värdets omfång och 4 × grannarna. Körs för varje storlek i familjen (olika T). Ingen rad = inga ryck.
import { join } from 'path'; import { homedir } from 'os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, b = await chromium.launch(), p = await b.newPage();
await p.goto('file://' + dir + 'rigg.html?render'); await p.waitForFunction(() => window.klar);
const res = await p.evaluate(() => { const ut = [];
  for (const Tk of [0.95, 0.59, 0.475, 0.52]) { T = Tk; const rows = [];
    for (let i = 0; i <= LANGD * 60; i++) { const t = i / 60, st = lage(t), r = {};
      for (const k in st) if (typeof st[k] === 'number') r[k] = st[k];
      for (const n in BEN) { const [dx, ly] = fot(BEN[n], t, st.amp); r[n + '.dx'] = dx; r[n + '.lyft'] = ly; } rows.push(r); }
    for (const k of Object.keys(rows[0])) { const v = rows.map(r => r[k]), range = Math.max(...v) - Math.min(...v); if (range < 1e-3) continue;
      const d = v.map((x, i) => i ? Math.abs(x - v[i - 1]) : 0);
      for (let i = 2; i < d.length - 2; i++) { const nb = Math.max(d[i - 2], d[i - 1], d[i + 1], d[i + 2]);
        if (d[i] > 0.15 * range && d[i] > 4 * nb + 1e-3) ut.push(`T=${Tk} ${(i / 60).toFixed(2)}s ${k} Δ${d[i].toFixed(2)} (omfång ${range.toFixed(1)})`); } } }
  T = 0.95; return ut; });
console.log(res.length ? res.join('\n') : 'inga ryck'); await b.close();
