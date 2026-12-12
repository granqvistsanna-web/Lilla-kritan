// 006 engelska (funken): det som de engelska scenerna delar utöver ../scener/kit.js. Scenerna räknar i SÅNGTID (s i ../../en/sang.m4a),
// aldrig i den svenska tagningens tider: inget spelas i en annan fart än det är animerat för (Sanna 2026-12-12). Plan: ../storyboard-en.md.
// SLAGEN: uppmätta 2026-12-12 (spektralflöde + dynamisk slagföljning); jämnt nummer = bastrumman, n % 4 === 0 = taktens etta.
const SLAGEN = [
  0.17,0.68,1.18,1.68,2.19,2.70,3.20,3.71,4.21,4.73,5.24,5.74,6.23,6.74,7.25,7.74,8.21,8.71,9.22,9.76,
  10.28,10.78,11.28,11.77,12.27,12.78,13.29,13.79,14.29,14.79,15.29,15.79,16.29,16.78,17.29,17.80,18.30,18.80,19.29,19.79,
  20.28,20.80,21.30,21.79,22.30,22.80,23.30,23.79,24.30,24.80,25.30,25.80,26.30,26.80,27.30,27.79,28.29,28.80,29.30,29.79,
  30.30,30.80,31.29,31.79,32.30,32.80,33.30,33.79,34.29,34.79,35.26,35.76,36.26,36.76,37.24,37.74,38.26,38.75,39.25,39.75,
  40.25,40.75,41.25,41.74,42.25,42.74,43.24,43.74,44.23,44.72,45.22,45.71,46.22,46.72,47.22,47.72,48.22,48.71,49.21,49.71,
  50.21,50.71,51.21,51.71,52.20,52.70,53.20,53.70,54.20,54.69,55.19,55.69,56.18,56.68,57.18,57.68,58.17,58.67,59.17,59.67,
  60.17,60.68,61.18,61.67,62.16,62.66,63.15,63.66,64.17,64.67,65.17,65.66,66.14,66.64,67.14,67.63,68.13,68.62,69.12,69.61,
  70.11,70.61,71.11,71.61,72.10,72.57,73.07,73.57,74.05,74.55,75.04,75.54,76.05,76.55,77.05,77.55,78.05,78.54,79.04,79.54,
  80.04,80.53,81.03,81.53,82.03,82.53,83.02,83.51,84.01,84.51,85.01,85.50,86.00,86.50,86.99,87.49,87.99,88.48,88.98,89.48,
  89.98,90.47,90.94,91.44,91.94,92.43,92.91,93.41,93.92,94.42,94.92,95.41,95.91,96.41,96.90,97.40,97.89,98.39,98.89,99.39,
  99.88,100.37,100.87,101.36,101.87,102.36,102.86,103.36,103.85,104.35,104.85,105.34,105.84,106.34,106.84,107.33,107.83,108.33,108.82,109.31,
  109.81,110.30,110.80,111.27,111.78,112.27,112.78,113.26,113.74,114.25,114.76,115.24,115.72,116.21,116.70,117.19,117.70,118.20,118.68,119.16,
  119.65,120.14,120.63,121.14,121.63,122.13,122.63,123.12,123.62,124.12,124.61,125.11,125.61,126.10,126.60,127.09,127.58,128.07,128.56,129.05,
  129.54,130.03,130.52,131.01,131.50,131.99,132.49,132.97,133.45,133.95,134.44,134.93,135.42,135.91,136.40,136.90,137.38,137.88,138.37,138.86,
  139.35,139.84,140.33,140.82,141.30,141.80,142.28,142.77,143.26,143.75,144.24,144.73,145.22,145.72,146.20,146.69,147.18,147.67,148.16,148.65,
  149.14,149.63,150.11,150.60,151.09,151.59,152.08,152.56,153.05,153.54,154.03,154.52,155.01,155.50,155.99,156.48,156.97,157.46,157.95,158.44,
  158.93,159.42,159.91,160.39,160.88,161.37,161.86,162.35,162.84,163.33,163.82,164.31,164.80,165.29,165.78,166.26,166.76,167.25,167.73,168.22,
  168.71,169.21,169.70,170.18,170.67,171.16,171.65,172.14,172.62,173.11,173.60,174.09,174.58,175.07,175.55,176.03,176.54,177.03,177.52,178.02,
  178.50,178.99,179.48,179.98,180.46,180.95,181.44,181.94,182.42,182.91,183.40,183.90,184.38,184.87,185.36,185.85,186.34,186.84,187.32,187.81,
  188.30,188.79,189.28,189.77,190.26,190.75,191.24,191.73,192.22,192.71,193.19,193.68,194.17,194.66,195.15,195.64,196.13,196.62,197.11,197.60,
  198.09,198.58,199.07,199.55,200.04,200.53,201.02,201.51,202.00,202.49,202.98,203.47,203.96,204.45,204.93,205.42,205.91,206.40,206.89,207.38,
  207.86,208.35,208.85,209.34,209.83,210.32,210.81,211.31,211.79,212.28,212.78,213.27,213.77,214.26,214.74,215.24,215.74,216.23,216.72,217.22,
  217.71,218.21,218.69,219.19,219.68,220.17,220.66,221.15,221.64,222.13,222.62,223.11,223.60,224.10,224.58,225.07,225.57,226.06,226.55,227.03,
  227.53,228.02,228.51,229.00,229.49,229.98,230.47,230.96,231.45,231.94,232.43,232.92,233.41,233.91,234.40,234.89,235.38,235.87,236.36,236.85,
  237.34,237.84,238.34,238.83,239.36,239.86,240.35,240.86,241.35,241.86,242.34,242.85,243.34,243.85,244.34,244.84,245.33,245.82,246.30,246.82,
  247.32,247.83,248.32,248.82,249.31,249.82,250.31,250.82,251.31,251.81,252.31,252.82,253.31,253.82,254.33,254.83,255.38,255.87,256.36,256.85,
  257.34];
// b(n): slag n:s tid (n får vara 40,5). slagNr(s): slagnumret vid tiden s.
const b = n => { const i = Math.max(0, Math.min(SLAGEN.length - 2, Math.floor(n))); return SLAGEN[i] + (n - i) * (SLAGEN[i + 1] - SLAGEN[i]); };
function slagNr(s) { let lo = 0, hi = SLAGEN.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (SLAGEN[m] <= s) lo = m; else hi = m; }
  return lo + (s - SLAGEN[lo]) / (SLAGEN[lo + 1] - SLAGEN[lo]); }
const gungan = u => Math.sin(Math.PI / 2 * Math.cos(Math.PI * u));   // ±1, byter sida för varje helt u, stannar till i ändlägena
const pulsar = (s, ts, d = 0.3) => ts.reduce((a, t0) => a + (s >= t0 && s < t0 + d ? Math.sin(Math.PI * (s - t0) / d) : 0), 0);

// Ersätter kit.js batLiv (reggaens 104 slag/min): ett steg åt sidan per två slag, ett litet svikt på varje slag.
function batLiv(p, s, k) {
  if (!k) return p;
  const x = slagNr(s), g = gungan(x / 2), e = gungan(x / 2 - 0.14), ee = gungan(x / 2 - 0.26), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const ledig = i => (1 - kl(p.vink || 0)) * (1 - kl(p.fram[i])) * (1 - mjuk((Math.abs(p.armar[i]) - 4) / 10));
  return { ...p, x: (p.x || 0) + 18 * k * g, luta: (p.luta || 0) + 3.8 * k * g, strack: (p.strack || 0) + k * (0.012 - 0.03 * ner), bred: (p.bred || 0) + 0.014 * k * ner,
    rikt: (p.rikt || 0) + 0.1 * k * e, upp: (p.upp || 0) + 0.1 * k * (0.5 - ner), svans: (p.svans || 0) + 7 * k * ee,
    armar: p.armar.map((a, i) => a + 7 * k * ee * (i ? -1 : 1) * ledig(i)) };
}

// --- Fågeln, apelsinen och fisken, som i ../scener/sjon (delas av sjon, bryggan, discot och hejda) ---
const FAGEL = '/assets/rekvisita/fagel-orange-v2/delar/';
const fagelSvg = (x, y, sk, sy, vand = -1, g = 0, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(vand * sk).toFixed(3)} ${sk.toFixed(3)}) translate(-511 -511)">
    <g transform="translate(0 613) scale(1 ${sy.toFixed(3)}) translate(0 -613)"><image href="${FAGEL}fagel-vinge.png" width="1024" height="1024"/></g>
    <image href="${FAGEL}fagel-kropp.png" width="1024" height="1024"/>
    <ellipse cx="838" cy="690" rx="20" ry="13" fill="#F07A6E" opacity="0.55"/>
    ${g > 0.5 ? '<path d="M797 662 Q818 634 839 662" fill="none" stroke="#2a1d1a" stroke-width="11" stroke-linecap="round"/>'
      : '<ellipse cx="818" cy="655" rx="15" ry="18" fill="#2a1d1a"/><circle cx="814" cy="648" r="5" fill="#fff"/>'}</g>`;
const flax = (E, fr = 2.5) => 0.65 + 0.35 * Math.cos(2 * Math.PI * fr * E);
const APELSIN = '/assets/rekvisita/apelsin-v2/cut/apelsin-v2.png';
function apelsinAnsikte(u) {
  const k = kl((u - 2.6) / 0.1) * (1 - kl((u - 4.2) / 0.1)), ry = 17 * (1 - k);
  const oga = (x, r) => `<ellipse cx="${x}" cy="-2" rx="14" ry="${r.toFixed(1)}" fill="#2a1d1a"/>${r > 10 ? `<circle cx="${x - 4}" cy="-8" r="5" fill="#fff"/>` : ''}`;
  return oga(-38, 17) + (ry > 4 ? oga(38, ry) : '<path d="M20 2 Q38 -18 56 2" fill="none" stroke="#2a1d1a" stroke-width="8" stroke-linecap="round"/>')
    + `<ellipse cx="-64" cy="28" rx="15" ry="10" fill="#F0605A" opacity="0.55"/><ellipse cx="64" cy="28" rx="15" ry="10" fill="#F0605A" opacity="0.55"/>
    <path d="M-20 26 Q0 ${(46 + 8 * k).toFixed(0)} 20 26" fill="none" stroke="#2a1d1a" stroke-width="8" stroke-linecap="round"/>`;
}
const FISK = '/assets/rekvisita/fisk-orange-v2/cut/fisk-orange-v2.png';
const fiskSvg = (x, y, v, speg = 1, fs = 0.4, sx = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${v.toFixed(1)}) scale(${(speg * fs * sx).toFixed(3)} ${fs})">
    <image href="${FISK}" x="-378" y="-287" width="756" height="574"/><ellipse cx="242" cy="-37" rx="24" ry="30" fill="#2a1d1a"/><circle cx="236" cy="-47" r="8" fill="#fff"/>
    <path d="M272 31 Q298 55 324 27" fill="none" stroke="#3a2a22" stroke-width="9" stroke-linecap="round"/></g>`;
const apelsinSvg = (x, y, r, u, sx = 1, sy = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(r / 107 * sx).toFixed(3)} ${(r / 107 * sy).toFixed(3)})"><image href="${APELSIN}" x="-117" y="-107" width="234" height="214"/>${apelsinAnsikte(u)}</g>`;

// En scen i sångtid: sätter det render.mjs läser (DURATION, SANG, LJUD, seek, ready) och spelar slingan i webbläsaren.
function scenEn({ E0, E1, rita, ljud, ladda }) {
  window.DURATION = +(E1 - E0).toFixed(4); window.SANG = [+E0.toFixed(4), +E1.toFixed(4)];
  window.seek = window.render = t => { window.stilla = true; rita(E0 + t); };
  let klar = false;
  window.ready = (async () => { await ladda(); window.LJUD = ljud().map(c => ({ ...c, t: +(c.t - E0).toFixed(3) }));
    const q = new URLSearchParams(location.search).get('t'); rita(q ? +q : E0); klar = !q; return true; })();
  const start = performance.now();
  (function loop() { if (!window.stilla && klar) rita(E0 + ((performance.now() - start) / 1000) % DURATION); requestAnimationFrame(loop); })();
}
