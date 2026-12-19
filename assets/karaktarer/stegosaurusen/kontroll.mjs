// Stegosaurusens kontroll:  node assets/karaktarer/stegosaurusen/kontroll.mjs      (inga rader under rubrikerna = rent)
// Går igenom dockans alla rörelser (RORELSER) och gångprovet (prov/gang.html, STALL) och letar efter:
//  1. ryck: ett tal i läget som ändras över 15 % av sitt omfång på en bildruta (60 fps) och 4 × grannarna (som hjältens ryck.mjs)
//  2. glidande fötter i gångprovet: en fot som bär (lyft 0) som flyttar sig i världen
//  3. i bild, var 0,1 s, figuren ritad ensam i 1024²:
//     - glipor: genomskinliga pixlar inuti figuren (som inte når kanten) ovanför magen; under magen är det marken mellan två ben som passerar varandra
//     - genom marken: figurens pixlar under marken (y 756)
//     - rötter som syns: benens rot (ovanför magen) eller plattornas rot (under ryggen) som inte täcks av kroppen, svansen eller huvudet
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => console.log('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/assets/karaktarer/stegosaurusen/prov/gang.html`); await p.waitForFunction(() => window.KLAR);
const ut = await p.evaluate(async () => {
  const { RORELSER, BEN, MARK } = StegoDocka, D = await StegoDocka.ladda('../'), J = await (await fetch('../lager.json')).json();
  const [MX, MY] = [J.mage.map(m => m[0]), J.mage.map(m => m[1])];
  const cy = x => { if (x <= MX[0]) return MY[0]; for (let i = 1; i < MX.length; i++) if (x <= MX[i]) return MY[i - 1] + (MY[i] - MY[i - 1]) * (x - MX[i - 1]) / (MX[i] - MX[i - 1]); return MY.at(-1); };
  const duk = () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; return c; };
  const pix = c => c.getContext('2d').getImageData(0, 0, 1024, 1024).data;
  // rötternas bilder: benets pixlar ovanför magen (y < magen + 3), plattans pixlar som ligger inne i kroppen i vila
  const kroppA = (() => { const c = duk(); c.getContext('2d').drawImage(D.bilder.kropp, 0, 0); return pix(c); })();
  const rotBild = (bild, f) => { const c = duk(), x = c.getContext('2d'); x.drawImage(bild, 0, 0); const d = x.getImageData(0, 0, 1024, 1024);
    for (let y = 0; y < 1024; y++) for (let i = 0; i < 1024; i++) if (!f(i, y)) d.data[(y * 1024 + i) * 4 + 3] = 0; x.putImageData(d, 0, 0); return c; };
  // Rötterna är i delens egen färg, så en smal rand av dem får synas (den ser ut som benet eller plattan). Det som inte får synas är
  // rotens övre ände: benrot mer än 40 px ovanför benets egen topp, plattrot mer än 14 px inne i kroppen.
  const BENROT = {}; for (const k in BEN) BENROT[k] = rotBild(D.bilder[BEN[k].bild], (x, y) => y < cy(k[0] === 'B' ? x + (k === 'BF' ? 86 : 74) : x) + 3 - (k[0] === 'B' ? 25 : 0) - 40);
  const inne = (x, y) => kroppA[(y * 1024 + x) * 4 + 3] > 200;
  const PLROT = D.plattfot.map((_, i) => rotBild(D.bilder['platta-' + (i + 1)], (x, y) => y > 14 && inne(x, y) && inne(x, y - 14)));
  const TOM = duk(), orig = { ...D.bilder };
  const ritaUtan = (c, st, utan) => { for (const n of utan) D.bilder[n] = TOM; D.rita(c.getContext('2d'), st); Object.assign(D.bilder, orig); };
  const benNamn = Object.values(BEN).map(b => b.bild), plNamn = D.plattfot.map((_, i) => 'platta-' + (i + 1));
  function bildkoll(st) {
    const fel = [], A = duk(); D.rita(A.getContext('2d'), st); const a = pix(A);
    // glipor: fyll från kanten genom genomskinliga pixlar; genomskinliga pixlar som inte nås ligger inne i figuren
    const nad = new Uint8Array(1024 * 1024), ko = []; const tom = i => a[i * 4 + 3] < 128;
    for (let i = 0; i < 1024; i++) for (const j of [i, 1023 * 1024 + i, i * 1024, i * 1024 + 1023]) if (tom(j) && !nad[j]) { nad[j] = 1; ko.push(j); }
    while (ko.length) { const j = ko.pop(), x = j % 1024, y = (j - x) / 1024;
      for (const n of [x > 0 ? j - 1 : -1, x < 1023 ? j + 1 : -1, y > 0 ? j - 1024 : -1, y < 1023 ? j + 1024 : -1]) if (n >= 0 && !nad[n] && tom(n)) { nad[n] = 1; ko.push(n); } }
    let glipa = 0, under = 0, gx = [1e9, -1, 1e9, -1]; for (let j = 0; j < 1024 * 1024; j++) { if (tom(j) && !nad[j] && (j - j % 1024) / 1024 < cy(j % 1024) - 2 + (st.y || 0) + (st.sjunk || 0)) { glipa++; const x = j % 1024, y = (j - x) / 1024;
      gx = [Math.min(gx[0], x), Math.max(gx[1], x), Math.min(gx[2], y), Math.max(gx[3], y)]; } if (!tom(j) && j >= (MARK + 1) * 1024) under++; }
    if (glipa > 3) fel.push(`glipa ${glipa} px (x ${gx[0]}–${gx[1]}, y ${gx[2]}–${gx[3]})`); if (under > 0) fel.push(`genom marken ${under} px`);
    // rötter: ritas med samma läge, och det som kroppen, svansen och huvudet (och för benen plattorna) täcker suddas ut
    const g = D.geometri(st), R = duk(), r = R.getContext('2d');
    for (const k in BEN) { r.setTransform(g.ben[k].m); r.drawImage(BENROT[k], 0, 0); }
    const T1 = duk(); ritaUtan(T1, st, benNamn); r.setTransform(1, 0, 0, 1, 0, 0); r.globalCompositeOperation = 'destination-out'; r.drawImage(T1, 0, 0);
    let rot = 0; const rd = pix(R); for (let j = 3; j < rd.length; j += 4) if (rd[j] > 90) rot++; if (rot > 6) fel.push(`benrot syns ${rot} px`);
    const P = duk(), q = P.getContext('2d'); g.Mp.forEach((m, i) => { q.setTransform(m); q.drawImage(PLROT[i], 0, 0); });
    const T2 = duk(); ritaUtan(T2, st, [...benNamn, ...plNamn]); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-out'; q.drawImage(T2, 0, 0);
    let prot = 0; const pd = pix(P); for (let j = 3; j < pd.length; j += 4) if (pd[j] > 90) prot++; if (prot > 6) fel.push(`plattrot syns ${prot} px`);
    return fel;
  }
  const ryck = (namn, rows) => { const ut = [];
    for (const k of Object.keys(rows[0])) { const v = rows.map(r => r[k]), range = Math.max(...v) - Math.min(...v); if (range < 1e-3) continue;
      const d = v.map((x, i) => i ? Math.abs(x - v[i - 1]) : 0);
      for (let i = 2; i < d.length - 2; i++) { const nb = Math.max(d[i - 2], d[i - 1], d[i + 1], d[i + 2]);
        if (d[i] > 0.15 * range && d[i] > 4 * nb + 1e-3) ut.push(`${namn} ${(i / 60).toFixed(2)} s ${k} Δ${d[i].toFixed(2)} (omfång ${range.toFixed(1)})`); } }
    return ut; };
  const platt = st => { const r = {}; for (const k in st) if (typeof st[k] === 'number') r[k] = st[k]; if (st.fot) for (const n in st.fot) { r[n + '.dx'] = st.fot[n][0]; r[n + '.lyft'] = st.fot[n][1]; } return r; };
  const LANGD = { sta: 6, ga: 4.6, beta: 5, nicka: 1.8, glad: 2.4, sova: 6 }, res = { ryck: [], glid: [], bild: [] };
  const fall = [...Object.entries(LANGD).map(([n, d]) => [n, d, t => RORELSER[n](t)]), ['gångprovet', window.LANGD, t => window.STALL(t)]];
  for (const [namn, d, f] of fall) {
    const rows = []; for (let i = 0; i <= d * 60; i++) rows.push(platt(f(i / 60))); res.ryck.push(...ryck(namn, rows));
    for (let i = 0; i <= d * 10; i++) { const t = i / 10, fel = bildkoll(f(t)); if (fel.length) res.bild.push(`${namn} ${t.toFixed(1)} s: ${fel.join(', ')}`); }
  }
  // glidande fötter i gångprovet
  let fore = null;
  for (let i = 0; i <= window.LANGD * 60; i++) { const nu = window.FOTW(i / 60);
    if (fore) nu.forEach(([n, w, l], j) => { if (l === 0 && fore[j][2] === 0 && Math.abs(w - fore[j][1]) > 0.05) res.glid.push(`${(i / 60).toFixed(2)} s ${n} glider ${(w - fore[j][1]).toFixed(2)} px`); });
    fore = nu; }
  return res;
});
for (const [rubrik, k] of [['Ryck', 'ryck'], ['Fötter som glider (gångprovet)', 'glid'], ['I bild (glipor, marken, rötter)', 'bild']]) {
  console.log(`${rubrik}: ${ut[k].length ? '' : 'inga'}`); for (const r of ut[k].slice(0, 40)) console.log('  ' + r); if (ut[k].length > 40) console.log(`  … ${ut[k].length - 40} till`); }
await b.close(); srv.close();
