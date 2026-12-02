// 071 Silversången: det som scenerna delar – hjälparna, takten, riggarna, silverraketen med katten i fönstret, remsan (refrängens
// himmel), kameran, molnen och glansen. Kopierat och omskrivet från 012:s varld.js. Allt räknas ur sångtiden (NU).
const $ = id => document.getElementById(id), A = '/assets/', NS = 'http://www.w3.org/2000/svg';
const kl = (k, a = 0, b = 1) => Math.max(a, Math.min(b, k)), lerp = (a, b, k) => a + (b - a) * k;
const sm = k => (k = kl(k), k * k * (3 - 2 * k)), del = (a, b, t) => sm((t - a) / (b - a)), f1 = v => (+v).toFixed(2);
const bump = (a, b, t) => (t <= a || t >= b) ? 0 : Math.sin(Math.PI * (t - a) / (b - a));
const puls = (a, b, c, d, t) => del(a, b, t) * (1 - del(c, d, t));           // upp a–b, ner c–d
const slump = x => { const v = Math.sin(x * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const grupp = (p, h = '', id) => { const g = document.createElementNS(NS, 'g'); if (id) g.id = id; g.innerHTML = h; p.appendChild(g); return g; };
// takten ur librosa (../rader.txt): ca 108 bpm; de första 60 s ligger slagen på 2,206 + n × 0,5555
const BEAT = 0.5555, TAKT0 = 0.539; let NU = 0;

// --- riggarna (v2, ur figurens uttryck.html) ------------------------------------------------------------------------------------
const RIGG = {}, RIGGAR = { katt: 'katten-kaj', hund: 'hunden-hugo', uggla: 'ugglan-ulla' };   // ugglan: premium/uttryck.html (låst, ✅)
const laddaRiggar = async (namn = Object.keys(RIGGAR)) => { for (const k of namn) RIGG[k] = await v2rigg(RIGGAR[k]); };
function ny(namn, p, { kant = true } = {}) {   // en figur: .stall(x, y, skala) och .rita(f, pose, ben)
  const L = RIGG[namn], g = L.figur(512, L.FOTTER, 1, p), blink = skapaBlinka({ katt: 11, hund: 23, uggla: 37 }[namn]);
  if (kant) window.kant?.lagg(g.querySelector('.figuren') || g);
  return { L, g, vis: on => { g.style.display = on ? '' : 'none'; },
    stall: (x, y, k) => g.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(4)}) translate(-512 ${-L.FOTTER})`),
    rita: (f, pose, ben = true) => { L.rita(g, blink(f, NU), pose);
      g.querySelectorAll('.leg-l, .leg-r, .skugga').forEach(e => ben ? e.removeAttribute('display') : e.setAttribute('display', 'none')); } };
}
const ans = (L, a, b, k) => { k = kl(k); const f = L.blanda(a, b, k), o = L.blanda(a, b, sm((k - 0.4) / 0.2)); return { ...f, glad: o.glad, lock: o.lock, armar: [0, 0] }; };
// kawaiiögon (högst tre gånger i avsnittet): större ögonfläckar och en glimt
const kawaii = (f, k) => k < 0.01 ? f : { ...f, ogonS: f.ogonS.map(v => v * (1 + 0.22 * k)), glad: f.glad.map(v => v * (1 - k)), glimt: k };
// sittande liv i takt (lk-figur 3c, dämpat): tyngden på slaget, huvud och svans senare
function liv(k = 1) { const x = (NU - TAKT0) / BEAT / 2, g = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), e = Math.cos(Math.PI * (x - 0.22)), ee = Math.cos(Math.PI * (x - 0.4)), n = (1 + Math.cos(2 * Math.PI * x)) / 2;
  return { x: 9 * g * k, luta: 1.8 * g * k, strack: (0.01 - 0.026 * n) * k, bred: 0.014 * n * k, rikt: 0.08 * e * k, svans: 5 * ee * k }; }
const pos = (L, o, l = {}) => { const r = { armar: [8, 8], ...o }; for (const k of Object.keys(l)) r[k] = (r[k] || 0) + l[k]; return { ...L.POSE0, ...r }; };
// vinkande arm (som 012): upp a–a+0,35, ner b–b+0,35, 84° ± 12° i takt
const vink = (a, b, f = 0) => puls(a + f, a + f + 0.35, b, b + 0.35, NU) * (84 + 12 * Math.sin(2 * Math.PI * (NU - a - f) / 0.6));

// --- silverraketen ------------------------------------------------------------------------------------------------------------------
// Bilden: ../lager/raket.py (Sannas raket B, kant 8 px = 1 % av höjden, fönstret genomskinligt). Mått i bildens pixlar.
const RAKET = { f: A + 'rekvisita/silverraketen/cut/raket.png', w: 612, h: 825, mitt: [305.5, 451.4], fonster: [304.4, 403.0], fonsterR: 117.2, fot: 812, munstycke: [306, 790] };
const INSIDA = '#868F9E';   // fönstrets insida: mellangrå silver (Sanna 2026-12-02, förut solgul)
// katten i fönstret: ansiktets mitt (510, 420) lite under fönstrets mitt, öronen strax under ringens överkant
const KATT_I = { k: 0.3, dx: 4, dy: 12 };   // mindre (Sanna 2026-12-02): axlarna inne i öppningen, så att vinkarmen går ut över kanten
function byggRaket(p) {
  const r = { g: grupp(p, '', null) }, [fx, fy] = RAKET.fonster, R = RAKET.fonsterR;
  r.g.innerHTML = `<defs><clipPath id="fonsterklipp"><circle cx="${fx}" cy="${fy}" r="${R + 6}"/></clipPath>
    <filter id="alfavit" x="0" y="0" width="1" height="1"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
    <mask id="raketmask" maskUnits="userSpaceOnUse" x="0" y="0" width="${RAKET.w}" height="${RAKET.h}"><image href="${RAKET.f}" width="${RAKET.w}" height="${RAKET.h}" filter="url(#alfavit)"/></mask>
    <linearGradient id="glansband" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.75"/><stop offset="0.55" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <circle cx="${fx}" cy="${fy}" r="${R + 6}" fill="${INSIDA}"/>
    <g class="inne" clip-path="url(#fonsterklipp)"></g>
    <g class="kropp"><image href="${RAKET.f}" width="${RAKET.w}" height="${RAKET.h}"/></g>
    <g class="glans" mask="url(#raketmask)"></g><g class="glimt"></g><g class="over"></g>`;
  r.inne = r.g.querySelector('.inne'); r.glansG = r.g.querySelector('.glans'); r.over = r.g.querySelector('.over'); r.glimt = r.g.querySelector('.glimt');
  window.kant?.lagg(r.g.querySelector('.kropp'));
  return r;
}
// x, y: fotens mitt i världen; v: lutning i grader; s: skala. Ger transformen och en funktion som räknar raketens pixlar till världen.
function stallRaket(r, x, y, v, s, sy = 1) {   // sy: hukar (< 1) och sträcker (> 1) sig från foten
  const tr = `translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${s.toFixed(4)} ${(s * sy).toFixed(4)}) translate(${-RAKET.mitt[0]} ${-RAKET.fot})`;
  r.g.setAttribute('transform', tr);
  const c = Math.cos(v * Math.PI / 180), si = Math.sin(v * Math.PI / 180);
  r.tillVarld = ([px, py]) => { const dx = (px - RAKET.mitt[0]) * s, dy = (py - RAKET.fot) * s * sy; return [x + dx * c - dy * si, y + dx * si + dy * c]; };
  return tr;
}
// motorns låga i kritfärg: en droppe nedåt ur munstycket (x, y i världen, v lutning), len lång, fladdrar med t. Gul ytterst, krämvit inuti.
function laga(x, y, v, len, t) { if (len < 2) return '';
  const L = len * (1 + 0.12 * Math.sin(t * 41) + 0.06 * Math.sin(t * 67)), w = 46 + 0.1 * len, d = (l, b) => `M${f1(-b)} 0 Q${f1(-b * 1.15)} ${f1(l * 0.45)} 0 ${f1(l)} Q${f1(b * 1.15)} ${f1(l * 0.45)} ${f1(b)} 0 Z`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)})"><path d="${d(L, w)}" fill="#FFC93C"/><path d="${d(L * 0.68, w * 0.66)}" fill="#FFE68A"/><path d="${d(L * 0.36, w * 0.38)}" fill="#FFF8E2"/></g>`; }
// glansen sveper över raketen: u 0–1 (ett vitt snett band från vänster till höger)
// t: silverglansen hela tiden (fasta blänk, svep var sjätte takt, glimtar; silverglans.js, Sanna 2026-12-02)
function glans(r, u, t) {
  const x = lerp(-260, RAKET.w + 260, sm(u)), stor = u > 0 && u < 1;
  r.glansG.innerHTML = (t === undefined ? '' : silverGlans(t, { svep: !stor })) + (stor ? `<rect x="${f1(x - 110)}" y="-200" width="220" height="${RAKET.h + 400}" fill="url(#glansband)" transform="rotate(18 ${f1(x)} ${RAKET.h / 2})" opacity="${f1(0.9 * Math.sin(Math.PI * u))}"/>` : '');
  r.glimt.innerHTML = t === undefined ? '' : silverGlimtar(t);
}
// katten i fönstret (rita med ny('katt', r.inne) och stallKatt). Armen över fönsterkanten: en andra katt i r.over med bara armen.
const stallKatt = (F, lyft = 0, dx = 0) => F.stall(RAKET.fonster[0] + KATT_I.dx + dx + 2 * KATT_I.k, RAKET.fonster[1] + KATT_I.dy + lyft + (RIGG.katt.FOTTER - 420) * KATT_I.k, KATT_I.k);

// --- remsan -------------------------------------------------------------------------------------------------------------------------
// ../lager/remsa.py: 2800 × 5400, världens x −440…2360, y −5400…0. Nerifrån: kobolt (y > −1500), molnbandet (ca −1700),
// djupblått (−3100…−1900), rymd (över −3400). Under y 0: den gröna kullen (toppen ca y 800), samma bild.
const REMSA = { f: A + `bakgrunder/stjarnhimlen/remsa${new URLSearchParams(location.search).get('bg') === 'orange' ? '-orange' : ''}.jpg`, x: -440, y: -5400, w: 2800, h: 6472, band: -1700 };   // ner till y 1072: kullen
const PLATS = { f: A + 'bakgrunder/lekplatsen/lekplatsen.png', w: 1920, h: 1072, golv: 804 };   // lekplatsen (Sanna 2026-12-02: inte dammen)
const remsaBild = () => `<image href="${REMSA.f}" x="${REMSA.x}" y="${REMSA.y}" width="${REMSA.w}" height="${REMSA.h}"/>`;
// molnen vid skarven mellan lekplatsens vägg och himlen (delas med lekplatsens scen, så att skarven ser likadan ut)
const SKARV = [[-80, -10, 300], [200, 20, 360], [560, -20, 320], [880, 10, 380], [1220, -15, 330], [1540, 15, 370], [1880, -5, 330], [2100, 10, 300]];
const skarvMoln = () => `<g fill="#FAF3E0">${SKARV.map(([x, y, b]) => [0, 1, 2, 3, 4].map(i => { const f = i / 4, r = b * (0.16 + 0.10 * Math.sin(f * Math.PI)); return `<circle cx="${f1(x - b / 2 + f * b)}" cy="${f1(y - r * 0.55)}" r="${f1(r)}"/>`; }).join('') + `<rect x="${f1(x - b * .62)}" y="${f1(y - b * .1)}" width="${f1(b * 1.24)}" height="${f1(b * .17)}" rx="${f1(b * .09)}"/>`).join('')}</g>`;
// månen (ur Sannas ark, mane-stjarnor-ark.jpg, utklippt i ../lager/mane.py) med ett glatt ansikte i kod
const MANE = { f: A + 'bakgrunder/stjarnhimlen-saker/mane.png' };
function mane(x, y, r, { le = 1, blink = 0, titt = [0, 0], rot = 0, sken = 0 } = {}) {   // rot: kratrarna snurrar, ansiktet står upprätt; sken: ett mjukt silverljus runt
  const e = r * 0.16, oy = y - r * 0.08, ox = r * 0.3, ogon = [-1, 1].map(s => blink > 0.5 ? `<path d="M${f1(x + s * ox - e)} ${f1(oy)} Q${f1(x + s * ox)} ${f1(oy - e * 0.9)} ${f1(x + s * ox + e)} ${f1(oy)}" fill="none" stroke="#5b6478" stroke-width="${f1(r * 0.05)}" stroke-linecap="round"/>`
    : `<ellipse cx="${f1(x + s * ox + titt[0])}" cy="${f1(oy + titt[1])}" rx="${f1(e * 0.62)}" ry="${f1(e * 0.85)}" fill="#3c4254"/><circle cx="${f1(x + s * ox + titt[0] + e * 0.2)}" cy="${f1(oy + titt[1] - e * 0.3)}" r="${f1(e * 0.22)}" fill="#fff"/>`).join('');
  return `<g>${sken > 0.01 ? [1.55, 1.3, 1.12].map((k, i) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * k)}" fill="#EEF2F8" opacity="${f1(sken * [0.08, 0.12, 0.18][i])}"/>`).join('') : ''}<image href="${MANE.f}" x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})"/>${ogon}
    ${[-1, 1].map(s => `<ellipse cx="${f1(x + s * r * 0.48)}" cy="${f1(y + r * 0.12)}" rx="${f1(r * 0.11)}" ry="${f1(r * 0.065)}" fill="#e9a3b4" opacity="0.7"/>`).join('')}
    <path d="M${f1(x - r * 0.17)} ${f1(y + r * 0.14)} Q${f1(x)} ${f1(y + r * (0.14 + 0.18 * le))} ${f1(x + r * 0.17)} ${f1(y + r * 0.14)}" fill="none" stroke="#5b6478" stroke-width="${f1(r * 0.05)}" stroke-linecap="round"/></g>`;
}

// --- saker i kod --------------------------------------------------------------------------------------------------------------------
const stjarnaD = (x, y, r) => `M${f1(x)} ${f1(y - r)}Q${f1(x + r * .15)} ${f1(y - r * .15)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .15)} ${f1(y + r * .15)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .15)} ${f1(y + r * .15)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .15)} ${f1(y - r * .15)} ${f1(x)} ${f1(y - r)}Z`;
// krit-gnista i silver (vit med kall kant), som klistermärkenas
const silverGnista = (x, y, r, v = 0) => r < 0.5 ? '' : `<path d="${stjarnaD(x, y, r)}" fill="#fff" stroke="#c9d1dd" stroke-width="${f1(Math.max(2, r * 0.14))}" stroke-linejoin="round" paint-order="stroke" transform="rotate(${f1(v)} ${f1(x)} ${f1(y)})"/>`;
const puff = (x, y, r, o) => { const c = d => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + d)}"/><circle cx="${f1(x + r * .75)}" cy="${f1(y + r * .25)}" r="${f1(r * .72 + d)}"/><circle cx="${f1(x - r * .7)}" cy="${f1(y + r * .3)}" r="${f1(r * .6 + d)}"/>`; return o < 0.01 ? '' : `<g opacity="${f1(o)}"><g fill="#E9DFC8">${c(3)}</g><g fill="#FFFDF6">${c(0)}</g></g>`; };
// molnpassagen: k 0 = öppet, 1 = helt täckt. fran 'upp' = molnen kommer uppifrån (resan går ner), 'ner' = underifrån
const MOLN = [[130, 330], [460, 300], [800, 360], [1130, 340], [1480, 320], [1800, 350], [300, 340], [980, 310], [1650, 360]];
function moln(k, fran = 'upp') { if (k < 0.01) return ''; const s = fran === 'upp' ? 1 : -1; let h = '';
  for (const [i, [x, r]] of MOLN.entries()) { const rad = i < 6 ? 0 : 1, y0 = 540 - s * (1080 + r * 2.2 + rad * 300), y1 = 540 - s * (rad ? 230 : -300), y = lerp(y0, y1, sm(k * (rad ? 1 : 1.15)));
    h += `<g fill="${rad ? '#F3EAD3' : '#FFFBEF'}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 1.6)}" ry="${f1(r * .85)}"/><circle cx="${f1(x - r * .7)}" cy="${f1(y - s * 40)}" r="${f1(r * .7)}"/><circle cx="${f1(x + r * .6)}" cy="${f1(y - s * 60)}" r="${f1(r * .62)}"/><rect x="${f1(x - r * 1.6)}" y="${f1(s > 0 ? y - 3000 : y)}" width="${f1(r * 3.2)}" height="3000"/></g>`; }
  return h; }

// --- kameran och boilen -------------------------------------------------------------------------------------------------------------
function kamera(z, cx, cy) { $('kamera').setAttribute('transform', `translate(${f1(960 - cx * z)} ${f1(540 - cy * z)}) scale(${z.toFixed(4)})`);
  $('flytt').setAttribute('scale', (2.5 / z).toFixed(3)); return { z, cx, cy, skarm: ([x, y]) => [960 + (x - cx) * z, 540 + (y - cy) * z] }; }
const boil = s => $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1);
const DEFS = `<filter id="boil" filterUnits="userSpaceOnUse" x="-4000" y="-7000" width="11000" height="9000"><feTurbulence id="brus" type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="1"/><feDisplacementMap id="flytt" in="SourceGraphic" scale="2.5"/></filter>`;
document.querySelector('defs').innerHTML = DEFS;
const bilderKlara = () => Promise.all([...document.querySelectorAll('image')].map(async e => { for (let i = 0; i < 5; i++) { try { await e.decode(); return; } catch { const h = e.getAttribute('href'); e.setAttribute('href', ''); await new Promise(r => setTimeout(r, 300)); e.setAttribute('href', h); } } throw new Error('bilden laddades inte: ' + e.getAttribute('href')); }));
// kritirisen, samma som prenumerera-kortets: svart utanför, krämvit vinglig ring. r ≥ 1400 = öppet
function kritiris(r, cx, cy, t) { if (r >= 1400) return '';
  const ring = 'M' + Array.from({ length: 145 }, (_, j) => { const a = j / 144 * 2 * Math.PI, rr = r * (1 + 0.07 * Math.sin(9 * a + t * 0.8)); return `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; }).join('L') + 'Z';
  return `<path d="M-50 -50H1970V1130H-50Z ${r > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>${r > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, r / 4)}" stroke-linejoin="round"/>` : ''}`; }
