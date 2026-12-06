// Kritan ritar – samma ritande i alla avsnitt (skillen kritan-ritar, format/ritintro.md).
// Bygger på ritintrot (011/045) och 046 Kaninen går till doktorn. Allt är SVG-strängar i scenens 1920×1080-koordinater.
// Ladda med <script src="/verktyg/kritan-ritar.js"></script>. Kräver att kritans bild finns (KRITAN.BILD).
//
//   kritaBild(x, y, {s, v, bak})   kritan med spetsen i (x, y), vriden v grader, skala s; bak: vänd, baksidan i (x, y) (kritan suddar)
//   kritaSkala(zoom)              kritans skala i en scen med kamerazoom (lika stor i bild hur nära kameran än går)
//   ritBana(drag, k, {vikt, vila, attr, farg, t}) linjen ritas streck för streck fram till k (0–1); kritan glider mellan strecken i en liten båge.
//                                 Linjen är alltid vaxkrita (kritKorn inbyggt, kornet räknat mot linjens egen bredd, så det ser likadant ut
//                                 i alla skalor och zoomar). farg: linjens färg (linjeFarg/linjeFargAv, ersätter stroke i attr). t: sekunder,
//                                 kornet byts 6 gånger/s som boilen (utan t står kornet still på teckningen).
//                                 Varje streck börjar och slutar mjukt (ingen tvärstopp före glidningen). vila[i]: kritan står still
//                                 i strecket i:s slut (vikt som i vikt), t.ex. mellan konturen och detaljerna.
//                                 Ger { html, spets, start, slut }. Ett drag (en kontur) = ett streck. Lägg kontur + detaljer i SAMMA anrop.
//                                 rund: mindre hörnradie (t.ex. 0.012) när en stor kontur har små delar som annars rundas bort (012: skorstenen, hjulen).
//                                 under: { farg, k, op, blur } ett mjukt ljust underlag bakom linjen (k × linjens bredd, oskärpa blur × bredden),
//                                 när teckningen ritas på mörk botten (073: månen och stjärnan på kvällshimlen). Utan under ser linjen ut som förut.
//   kritaFas(t, T, {…, fran})     var kritan är under hela förloppet: in, ritar, glider till väntplatsen, svajar, flyger ut.
//                                 Ger { x, y, v } eller null (kritan är borta).
//   ritfart(k)                    jämn fart med mjuk start (0,6 linjär + 0,4 mjuk)
//   fyllMask(id, cx, cy, R, f)    cirkeln som fyller den riktiga bilden inifrån (f 0–1)
//   linjeOpacitet(f)              linjen tonas bort medan bilden fylls
//   gnistor(cx, cy, R, t, n, stor) krit-gnistorna på svaret (stor: gnistans radie, standard 44 px)
//   kritKorn(id, t, w, ruta)      vaxfiltret som ritBana lägger på själv (ojämn kant, korn och luckor); w = linjens bredd i samma enheter som ruta
//   linjeFarg(bild)               linjens färg: en mörk ton av sakens egen färg (bild = img/canvas med saken), så att teckningen är lättare att gissa
//   linjeFargAv(url)              samma ur en bildfil (async, anropa före window.ready): const FARG = await linjeFargAv('/assets/…/cut/sak.png')
//
// Siffrorna nedan är godkända av Sanna. Ändra dem här, inte i avsnitten.

const KRITAN = {
  BILD: '/assets/rekvisita/krita-rod/cut/krita-rod-tunn.png', WH: [755, 265], SPETS: [742, 132], BAK: [16, 132],   // tunn kant: följer vita-kanter-regeln (Sanna 2026-11-25)
  LINJE: '#3a2c28',          // mörk kritlinje när saken saknar bild (annars linjeFarg: en mörk ton av sakens färg, Kritans bok 2026-11-28)
  BRED_BOK: 14,              // Kritans bok: linjens bredd i bild (skärmens px), kornet äter lite av den
  BRED: 12,                  // linjens bredd i helbild (ca 3 % av sakens höjd); dela med sakens skala om linjen ritas i bildens pixlar
  VINKEL_RITAR: 125, VINKEL_VANTAR: 140,
  SKALA_PAPPER: 0.42,        // på ritpapperet (ritintrot)
  SKALA_SCEN: 0.33,          // i en scen, delas med √zoom
  SVAJ: { ax: 5, ay: 4, fx: 1.2, fy: 1.7, av: 1.5, fv: 1.0 },   // lugnt (Sanna 2026-11-21: "a bit less wobbly crayon")
  RESA: { bas: 0.4, perPx: 1 / 700, bage: 40 },    // glidningen mellan två streck: vikt och båge (lugn, inte snabbare än ritandet; 2026-11-26)
  RAMP: 0.12, RAMP_MIN: 0.3, // varje streck: mjuk start och mjukt slut på 12 % av strecket (minst vikt 0,3, så korta detaljstreck också), jämn fart däremellan (Sanna 2026-11-26: "smooth")
  MJUK: { rund: 0.045, darr: 0.006 },   // varje drag rundas (hörnradie ≈ rund × kortsidan) och darrar lite (darr × långsidan), så att linjen ser handritad ut
};

const _kl = x => Math.max(0, Math.min(1, x)), _lerp = (a, b, t) => a + (b - a) * t, _mjuk = t => (t = _kl(t), t * t * (3 - 2 * t));
const _f1 = x => (+x).toFixed(1);
// Läge längs ett streck med mjuk start och mjukt slut (trapetsformad fart): farten går från 0 upp till jämn och ner till 0 igen.
const _ramp = (u, r = KRITAN.RAMP) => { u = _kl(u); const v = 1 / (1 - r);
  return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) * (1 - u) / (2 * r) : v * (u - r / 2); };

function kritaBild(x, y, { s = KRITAN.SKALA_PAPPER, v = KRITAN.VINKEL_RITAR, bak = false } = {}) {
  const [ax, ay] = bak ? KRITAN.BAK : KRITAN.SPETS;   // suddar: kritan vänd, baksidan mot linjen (Sanna 2026-11-25: "kritan suddar med baksidan")
  return `<image class="krita" href="${KRITAN.BILD}" width="${KRITAN.WH[0]}" height="${KRITAN.WH[1]}" transform="translate(${_f1(x)} ${_f1(y)}) rotate(${_f1(bak ? v + 180 : v)}) scale(${s.toFixed(3)}) translate(${-ax} ${-ay})"/>`;
}
const kritaSkala = (zoom = 1) => KRITAN.SKALA_SCEN / Math.sqrt(zoom);
const ritfart = k => (k = _kl(k), 0.6 * k + 0.4 * _mjuk(k));

// Ett drag görs handritat: lagt om i jämna punkter, hörnen rundade (glättning längs linjen), en svag buktning,
// och skrivet som en mjuk kurva. Slutna drag (start = slut) förblir slutna, öppna behåller sina ändpunkter.
function _mjukD(e, L, rund = KRITAN.MJUK.rund) {
  const n = Math.max(16, Math.round(L / 4)), slut = (() => { const a = e.getPointAtLength(0), b = e.getPointAtLength(L); return Math.hypot(a.x - b.x, a.y - b.y) < 2; })();
  const P = Array.from({ length: slut ? n : n + 1 }, (_, i) => { const q = e.getPointAtLength(L * i / n); return [q.x, q.y]; });
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), kort = Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)),
    lang = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), m = P.length;
  const sig = Math.max(1, (slut ? kort : Math.min(kort || lang, lang) ) * rund / (L / n)), R = Math.ceil(3 * sig);
  const at = i => slut ? P[((i % m) + m) % m] : P[Math.max(0, Math.min(m - 1, i))];
  let Q = P.map((_, i) => { if (!slut && (i === 0 || i === m - 1)) return P[i]; let sx = 0, sy = 0, sw = 0;
    for (let j = -R; j <= R; j++) { const w = Math.exp(-j * j / (2 * sig * sig)), p = at(i + j); sx += w * p[0]; sy += w * p[1]; sw += w; } return [sx / sw, sy / sw]; });
  const A = lang * KRITAN.MJUK.darr;
  Q = Q.map((p, i) => { const a = Q[slut ? (i + 1) % m : Math.min(m - 1, i + 1)], b = Q[slut ? (i - 1 + m) % m : Math.max(0, i - 1)], tx = a[0] - b[0], ty = a[1] - b[1], tl = Math.hypot(tx, ty) || 1, u = i / (slut ? m : m - 1);
    const o = slut ? A * (0.65 * Math.sin(6 * Math.PI * u + 1.3) + 0.35 * Math.sin(14 * Math.PI * u + 4.1)) : A * Math.sin(Math.PI * u) * (0.8 + 0.2 * Math.sin(5 * Math.PI * u));
    return [p[0] + o * ty / tl, p[1] - o * tx / tl]; });
  const pt = i => slut ? Q[((i % m) + m) % m] : Q[Math.max(0, Math.min(m - 1, i))];
  let d = `M${_f1(Q[0][0])} ${_f1(Q[0][1])}`;
  for (let i = 0; i < (slut ? m : m - 1); i++) { const p0 = pt(i - 1), p1 = pt(i), p2 = pt(i + 1), p3 = pt(i + 2);
    d += ` C${_f1(p1[0] + (p2[0] - p0[0]) / 6)} ${_f1(p1[1] + (p2[1] - p0[1]) / 6)} ${_f1(p2[0] - (p3[0] - p1[0]) / 6)} ${_f1(p2[1] - (p3[1] - p1[1]) / 6)} ${_f1(p2[0])} ${_f1(p2[1])}`; }
  return slut ? d + 'Z' : d;
}

// Streckens längd, start och slut mäts en gång per uppsättning drag (kräver en <svg> i dokumentet).
const _matt = new Map();
function _mat(drag, rund = KRITAN.MJUK.rund) {
  const key = rund + '|' + drag.join('|'); if (_matt.has(key)) return _matt.get(key);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('style', 'position:absolute;width:0;height:0');
  document.body.appendChild(svg);
  const m = drag.map(d0 => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d0); svg.appendChild(e);
    const d = _mjukD(e, e.getTotalLength(), rund); e.setAttribute('d', d);
    const L = e.getTotalLength(), a = e.getPointAtLength(0), b = e.getPointAtLength(L); return { e, d, L, a: [a.x, a.y], b: [b.x, b.y] }; });
  const bb = m.map(x => x.e.getBBox()); m.ruta = [Math.min(...bb.map(b => b.x)), Math.min(...bb.map(b => b.y)), Math.max(...bb.map(b => b.x + b.width)), Math.max(...bb.map(b => b.y + b.height))];
  m.id = 'kk' + (_matt.size + 1);
  _matt.set(key, m); return m;
}

function ritBana(drag, k, { vikt = null, vila = null, attr = '', farg = null, t = 0, rund, under = null } = {}) {
  const M = _mat(drag, rund), steg = [], R = KRITAN.RESA;
  let st = attr || `fill="none" stroke="${KRITAN.LINJE}" stroke-width="${KRITAN.BRED}" stroke-linecap="round" stroke-linejoin="round"`;
  if (farg) st = st.replace(/stroke="[^"]*"/, `stroke="${farg}"`);
  drag.forEach((d, i) => {
    if (i) { const [x0, y0] = M[i - 1].b, [x1, y1] = M[i].a, dist = Math.hypot(x1 - x0, y1 - y0); if (dist > 4) steg.push({ resa: i, w: R.bas + dist * R.perPx }); }
    steg.push({ rita: i, w: vikt ? vikt[i] : M[i].L / 300 });
    if (vila && vila[i] > 0) steg.push({ vila: i, w: vila[i] });
  });
  const sum = steg.reduce((a, x) => a + x.w, 0); let acc = 0, html = '', uhtml = '', spets = M.at(-1).b;
  for (const s of steg) {
    const a = acc / sum, b = (acc += s.w) / sum, u = s.rita != null ? _ramp((k - a) / (b - a), Math.min(0.45, Math.max(KRITAN.RAMP, KRITAN.RAMP_MIN / s.w))) : _kl((k - a) / (b - a));
    if (s.rita != null && u > 0) html += `<path d="${M[s.rita].d}" pathLength="1" ${st} stroke-dasharray="1 1" stroke-dashoffset="${(1 - u).toFixed(4)}"/>`;
    if (under && s.rita != null && u > 0) uhtml += `<path d="${M[s.rita].d}" pathLength="1" fill="none" stroke="${under.farg}" stroke-width="{UW}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="${(1 - u).toFixed(4)}"/>`;
    if (k >= a && k < b) {
      if (s.rita != null) { const q = M[s.rita].e.getPointAtLength(M[s.rita].L * u); spets = [q.x, q.y]; }
      else if (s.vila != null) spets = M[s.vila].b;
      else { const P0 = M[s.resa - 1].b, P1 = M[s.resa].a, m = _mjuk(u); spets = [_lerp(P0[0], P1[0], m), _lerp(P0[1], P1[1], m) - R.bage * Math.sin(Math.PI * m)]; }
    }
  }
  if (html) {   // vaxkritan: filtret i linjens egna enheter, ytan runt hela teckningen (Sanna 2026-11-28: samma krita överallt)
    const w = +(st.match(/stroke-width="([\d.]+)"/)?.[1] || KRITAN.BRED), p = 2 * w, [x0, y0, x1, y1] = M.ruta, id = `${M.id}-${Math.floor(t * 6) % 97}`;
    let u = '';
    if (under) { const uw = w * (under.k ?? 2.4), up = uw + 3 * w * (under.blur ?? 0.4);   // underlaget: samma streck, bredare, mjukt, under vaxlinjen
      u = `<filter id="${id}u" filterUnits="userSpaceOnUse" x="${_f1(x0 - up)}" y="${_f1(y0 - up)}" width="${_f1(x1 - x0 + 2 * up)}" height="${_f1(y1 - y0 + 2 * up)}"><feGaussianBlur stdDeviation="${_f1(w * (under.blur ?? 0.4))}"/></filter>`;
      uhtml = `<g filter="url(#${id}u)" opacity="${under.op ?? 0.6}">${uhtml.replaceAll('{UW}', _f1(uw))}</g>`; }
    html = `<defs>${kritKorn(id, t, w, [x0 - p, y0 - p, x1 - x0 + 2 * p, y1 - y0 + 2 * p])}${u}</defs>${under ? uhtml : ''}<g filter="url(#${id})">${html}</g>`;
  }
  return { html, spets, start: M[0].a, slut: M.at(-1).b };
}

// Kritans hela förlopp. T = { in: [t0, t1], rit: [t0, t1], vanta: [t0, t1], ut: [t0, t1] } i sekunder (ut kan vara samma tid som svaret).
// start: där första strecket börjar. spets: ritBana(...).spets just nu. slut: ritBana(...).slut. vanta: väntplatsen [x, y].
// in: kritan kommer uppifrån höger. Den går aldrig över ett ansikte – lägg väntplatsen och ut-banan på fri yta.
function kritaFas(t, T, { start, spets, slut, vanta, s = KRITAN.SKALA_PAPPER, fran = [2100, 60] }) {   // fran: var kritan kommer in (standard uppe till höger); ett annat hörn när en figur står i vägen, så att kritan aldrig går över den (028, 2026-12-05)
  const SV = KRITAN.SVAJ, sv = [vanta[0] + SV.ax * Math.sin(t * SV.fx), vanta[1] + SV.ay * Math.sin(t * SV.fy)], vs = KRITAN.VINKEL_VANTAR + SV.av * Math.sin(t * SV.fv);
  const bit = (x, y, v) => ({ x, y, v, s });
  if (t < T.in[0]) return null;
  if (t < T.rit[0]) { const m = _mjuk((t - T.in[0]) / (T.in[1] - T.in[0])); return bit(_lerp(fran[0], start[0], m), _lerp(fran[1], start[1], m), KRITAN.VINKEL_RITAR); }
  if (t < T.vanta[0]) return bit(spets[0], spets[1], KRITAN.VINKEL_RITAR);             // ritar, eller står kvar i sista spetsen (inget flimmer)
  if (t < T.ut[0]) { const m = _mjuk((t - T.vanta[0]) / (T.vanta[1] - T.vanta[0]));       // glider i en båge till väntplatsen och svajar
    return bit(_lerp(slut[0], sv[0], m), _lerp(slut[1], sv[1], m) - 60 * Math.sin(Math.PI * m), _lerp(KRITAN.VINKEL_RITAR, vs, m)); }
  const m = _mjuk((t - T.ut[0]) / (T.ut[1] - T.ut[0]));                                   // flyger ut uppe till höger
  return m >= 1 ? null : bit(_lerp(sv[0], 2100, m), _lerp(sv[1], 60, m), vs);
}

const fyllMask = (id, cx, cy, R, f) => `<clipPath id="${id}"><circle cx="${_f1(cx)}" cy="${_f1(cy)}" r="${_f1(R * Math.pow(_mjuk(f), 1.2))}"/></clipPath>`;
const linjeOpacitet = f => 1 - _kl((f - 0.15) / 0.75);

const _gnistaD = (x, y, r) => `M${_f1(x)} ${_f1(y - r)} Q${_f1(x + r * 0.18)} ${_f1(y - r * 0.18)} ${_f1(x + r)} ${_f1(y)} Q${_f1(x + r * 0.18)} ${_f1(y + r * 0.18)} ${_f1(x)} ${_f1(y + r)} Q${_f1(x - r * 0.18)} ${_f1(y + r * 0.18)} ${_f1(x - r)} ${_f1(y)} Q${_f1(x - r * 0.18)} ${_f1(y - r * 0.18)} ${_f1(x)} ${_f1(y - r)}Z`;
function gnistor(cx, cy, R, t, n = 5, stor = 44) {   // stor: gnistans radie i px (073 Fix 7: mindre vid små saker som stjärnorna)
  return Array.from({ length: n }, (_, i) => { const u = (t - 0.25 * i) / 1.4; if (u < 0 || u > 1) return '';
    const a = -Math.PI / 2 + i * 2 * Math.PI / n + 0.4, x = cx + R * Math.cos(a), y = cy + R * 0.8 * Math.sin(a), r = stor * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - 0.3 * u);
    return r > 0.5 ? `<path d="${_gnistaD(x, y, r)}" fill="#ffd23f" stroke="#fff" stroke-width="${_f1(Math.max(3, 6 * stor / 44))}" stroke-linejoin="round" paint-order="stroke" transform="rotate(${_f1(20 * u)} ${_f1(x)} ${_f1(y)})"/>` : ''; }).join('');
}

// Vaxkritans linje (Sanna 2026-11-28: "no crayon texture"): kanten knaggas lite (displacement 2,5 px, samma som line boil) och kornet ger
// luckor på längden, som när kritan drar över papper. Kornet byts 6 gånger/s (som #boil), annars glider linjen under ett fast korn när kameran rör sig.
// Värdena är mätta på 14 px bred linje (Kritans bok, godkänt 2026-11-28) och skalas med linjens bredd w, så kornet är lika stort i förhållande
// till linjen var den än ritas. ruta [x, y, b, h]: filtrets yta i samma enheter (annars försvinner ett rakt streck: dess ruta har höjden 0).
function kritKorn(id, t = 0, w = 14, ruta = null) {
  const s = 1 + (Math.floor(t * 6) % 97), q = 14 / w, f = v => +(v * q).toPrecision(4);
  const yta = ruta ? `filterUnits="userSpaceOnUse" x="${_f1(ruta[0])}" y="${_f1(ruta[1])}" width="${_f1(ruta[2])}" height="${_f1(ruta[3])}"` : 'x="-10%" y="-10%" width="120%" height="120%"';
  return `<filter id="${id}" ${yta} color-interpolation-filters="sRGB">`
    + `<feTurbulence type="fractalNoise" baseFrequency="${f(0.08)}" numOctaves="2" seed="${s}" result="b"/>`
    + `<feDisplacementMap in="SourceGraphic" in2="b" scale="${+(2.5 / q).toPrecision(4)}" xChannelSelector="R" yChannelSelector="G" result="d"/>`
    + `<feTurbulence type="fractalNoise" baseFrequency="${f(0.22)} ${f(0.5)}" numOctaves="3" seed="${s + 50}" result="k"/>`
    + `<feColorMatrix in="k" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.15" result="m"/>`
    + `<feComposite in="d" in2="m" operator="in"/></filter>`;
}

// En mörk ton av sakens färg: medelfärgen av de mättade, synliga pixlarna, mörkad till ljushet 0,30 (färgsångernas linje, för alla saker).
function linjeFarg(bild) {
  try {
    const c = document.createElement('canvas'), w = c.width = 64, h = c.height = Math.max(1, Math.round(64 * (bild.height / bild.width))), x = c.getContext('2d');
    x.drawImage(bild, 0, 0, w, h); const a = x.getImageData(0, 0, w, h).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 200) continue; const mx = Math.max(a[i], a[i + 1], a[i + 2]), mn = Math.min(a[i], a[i + 1], a[i + 2]);
      const v = (mx - mn) / 255; if (mx > 245 && v < 0.1) continue; r += a[i] * v; g += a[i + 1] * v; b += a[i + 2] * v; n += v; }   // vit kant och vitt papper räknas inte
    if (n < 1) return KRITAN.LINJE;
    [r, g, b] = [r / n / 255, g / n / 255, b / n / 255];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let hu = 0, sa = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    if (d) hu = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hu *= 60; if (hu > 38 && hu < 75) hu = 30;   // gult mörkat blir olivgrönt: gula saker får en mörk orangebrun linje
    return `hsl(${Math.round(hu)} ${Math.round(Math.min(0.7, sa) * 100)}% 30%)`;
  } catch { return KRITAN.LINJE; }
}

const linjeFargAv = url => new Promise(r => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(linjeFarg(i)); i.onerror = () => r(KRITAN.LINJE); i.src = url; });

if (typeof window !== 'undefined') Object.assign(window, { KRITAN, kritaBild, kritaSkala, ritfart, ritBana, kritaFas, fyllMask, linjeOpacitet, gnistor, kritKorn, linjeFarg, linjeFargAv });
