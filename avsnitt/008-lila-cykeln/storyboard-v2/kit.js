// 008 Lila sången: det som storyboarden och scenerna delar. Vägen, Ängen, discot, hunden på cykeln (måtten ur cykelprov/film.mjs,
// godkänt av Sanna 2026-11-30), fjärilen, sakerna. Laddas efter verktyg/blinka.js, godnatt/v2-rigg.js, utsnitt.js och kritan-ritar.js.
const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id);
const CY = '/assets/rekvisita/cykel-lila/cut/cykel-lila-a-', TULPAN = '/assets/rekvisita/tulpan-lila/cut/tulpan-lila.png',
  BOLL = '/assets/rekvisita/boll-lila/cut/boll-lila.png', HJALM = '/assets/rekvisita/hjalm-lila/cut/hjalm-lila.png', SLAG = 60 / 132;
let nr = 0, L = {};
const grupp = (parent, html = '', attr = {}) => { const g = document.createElementNS(NS, 'g'); g.innerHTML = html; for (const k in attr) g.setAttribute(k, attr[k]); parent.appendChild(g); return g; };
const bild = (href, w, h, extra = '') => `<image href="${href}" width="${w}" height="${h}" ${extra}/>`;
async function laddaKit() { for (const [k, m] of [['hund', 'hunden-hugo'], ['fia', 'fjarilen-fia'], ['kanin', 'kaninen-kanel'], ['rav', 'raven-rut']]) L[k] = await v2rigg(m); }

// --- platserna (plattan 1920 × 1080) ---
function vagen(p, d = 0) { const BW = 1935; return grupp(p, [0, 1, 2].map(i => bild('/assets/stiltest-premium/vaggar/gul-vag.png', BW + 1, 1080, `preserveAspectRatio="none" transform="${i % 2 ? `translate(${BW * (i + 1)} 0) scale(-1 1)` : `translate(${BW * i} 0)`}"`)).join(''), { transform: `translate(${-(d % (2 * BW))} 0)` }); }
const angen = p => grupp(p, bild('/assets/bakgrunder/angen/angen-v4.png', 1935, 1080, 'preserveAspectRatio="none"'));
const discot = (p, kula = true) => grupp(p, bild('lager/disco-lila.png', 1920, 1080) + (kula ? bild('lager/discokula-lila.png', 190, 248, 'x="865" y="-30"') : ''));

const halvor = (xv, xh, S = 4.2) => [['kv', xv, 'M300 60H436Q505 220 516 300Q528 390 506 470V1024H300Z'], ['kh', xh, 'M724 60H586Q518 222 515 296Q528 390 506 470V1024H724Z']].map(([id, x, d]) => `<defs><clipPath id="${id}${++nr}"><path d="${d}"/></clipPath></defs><g transform="translate(${x} 540) scale(${S}) translate(-512 -290)"><g clip-path="url(#${id}${nr})">${bild(TULPAN, 1024, 1024)}</g></g>`).join('');
// inne i blomman: golvet ca y 835–1080, mellan kronbladen x 300–1620
const blomman = p => grupp(p, bild('/assets/bakgrunder/blomman-inuti/blomman-inuti.jpg', 1935, 1080, 'preserveAspectRatio="none"'));

// --- sakerna: (x, y) = foten/underkanten, h = höjden i plattan ---
const skugga = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .1}" fill="#000" opacity=".11"/>`;
const tulpan = (p, x, y, h, { k = 1, v = 0 } = {}) => { const s = h / 876 * k; return grupp(p, bild(TULPAN, 1024, 1024), { transform: `translate(${x} ${y}) rotate(${v}) scale(${s}) translate(-512 -949)` }); };
const boll = (p, x, y, h, v = 0, golv = y) => { const s = h / 700; return grupp(p, skugga(x, golv, h * .42) + `<g transform="translate(${x} ${y - h / 2}) rotate(${v}) scale(${s}) translate(-512 -512)">${bild(BOLL, 1024, 1024)}</g>`); };
const ramp = (p, x, y, w) => grupp(p, skugga(x + w * .5, y - 2, w * .55) + `<g transform="translate(${x} ${y}) scale(${w / 910}) translate(-55 -792)">${bild('/assets/rekvisita/ramp/cut/ramp.png', 1024, 1024)}</g>`);
const hjalm = (p, x, y, w, v = 0) => grupp(p, bild(HJALM, 1024, 1024), { transform: `translate(${x} ${y}) rotate(${v}) scale(${w / 906}) translate(-512 -723)` });

// hjälmen på hunden: överst i kroppen. k.ner 0–1 glider ner över ögonen, k.lyft px uppåt, k.v grader
function hjalmPa(fig, { rikt = 0, ner = 0, lyft = 0, v = 0, dy = 0 } = {}) {
  const kr = fig.querySelector('.kropp'); let h = kr.querySelector('.hjalm');
  if (!h) { h = grupp(kr, `<image href="${HJALM}" width="1024" height="1024" transform="translate(512 284) scale(0.46 0.375) translate(-512 -723)"/>`, { class: 'hjalm' }); }
  kr.appendChild(h); h.setAttribute('transform', `translate(${20 * rikt} ${130 * ner - lyft + dy}) rotate(${3.5 * rikt + 4 * ner + v} 512 290)`);
}
const pose = (l, o = {}) => ({ ...l.POSE0, ...(typeof o.pose === 'string' ? l.POSER[o.pose] : {}), ...o });
// figuren: s = skala (hunden 0,6 = 430 px kroppshöjd), (x, y) fötterna
function djur(p, l, x, y, s, u = 'glad', o = {}) {
  const g = L[l].figur(x, y, s, p), f = { ...L[l].param(u), ...(o.f || {}) };
  if (o.armar0) f.armar = [0, 0];
  L[l].rita(g, f, pose(L[l], o)); if (o.hjalm) hjalmPa(g, { rikt: o.rikt || 0, ...o.hjalm }); return g;
}
const fjaril = (p, x, y, s = 0.3, u = 'glad', o = {}) => { const g = L.fia.figur(x, y, s, p); L.fia.rita(g, L.fia.param(u), { ...L.fia.POSE0, ...o }); const sk = g.querySelector('.skugga'); if (sk && !o.skugga) sk.style.display = 'none'; return g; };

// --- cykeln och hunden på den. (x, y) = marken mitt under cykeln, s = skala (0,62 = hunden 430 px). ---
// o: hund (false = bara cykeln), hjalmPaStyret, fas (grader på veven), rull (px), tit 0–1, tryck, luta, ansikte, hjalm, vink (tassen upp)
const VEV = [433, 747], VR = 44, HS = 0.97, HX = 312, HY = 765, BEN = 36;
function cykel(p, x, y, s = 0.62, o = {}) {
  const n = nr++, fas = (o.fas ?? 20) * Math.PI / 180, ped = [0, Math.PI].map(a => [VEV[0] + VR * Math.cos(fas + a), VEV[1] + VR * Math.sin(fas + a)]);
  const im = d => bild(CY + d + '.png', 1024, 1024);
  const pedal = ([a, b]) => `<line x1="${VEV[0]}" y1="${VEV[1]}" x2="${a}" y2="${b}" stroke="#fff" stroke-width="34" stroke-linecap="round"/><line x1="${VEV[0]}" y1="${VEV[1]}" x2="${a}" y2="${b}" stroke="#8f949a" stroke-width="17" stroke-linecap="round"/><rect x="${a - 40}" y="${b - 15}" width="80" height="30" rx="15" fill="#f2b13a" stroke="#fff" stroke-width="9" paint-order="stroke"/>`;
  const hjul = (d, cx, cy, r) => `<g transform="rotate(${(o.rull || 0) / (r * s) * 180 / Math.PI} ${cx} ${cy})">${im(d)}</g>`;
  grupp(p, skugga(x, y - 4, 390 * s));
  const C = grupp(p, '', { transform: `translate(${x} ${y}) scale(${s}) translate(-490 -925)` }), ner = o.hund === false && o.sadelUpp ? 0 : 110;
  C.innerHTML = `<defs><clipPath id="sa${n}"><rect x="180" y="420" width="310" height="125"/></clipPath><clipPath id="ra${n}"><path clip-rule="evenodd" d="M0 0H1024V1024H0Z M180 420H490V${ner ? 585 : 545}H180Z"/></clipPath></defs>
    ${pedal(ped[1])}<g class="bort"></g>${hjul('hjul-bak', 186, 780, 143)}${hjul('hjul-fram', 791, 735, 188)}${im('styre-kort')}
    <g clip-path="url(#ra${n})">${im('ram-kort')}</g><g transform="translate(0 ${ner})"><g clip-path="url(#sa${n})">${im('ram-kort')}</g></g>${pedal(ped[0])}`;
  if (o.hund === false) { if (o.hjalmPaStyret) hjalm(C, 690, 395, 300, -10); return C; }
  const tit = o.tit || 0, l = L.hund, fig = l.figur(0, 0, 1, C), bas = `translate(${HX} ${HY}) scale(${HS}) translate(-512 ${-l.FOTTER})`;
  fig.setAttribute('transform', bas); fig.querySelector('.skugga').style.display = 'none';
  const bort = C.querySelector('.bort'); bort.setAttribute('transform', bas);
  const rikt = 1 - 0.55 * tit, P = pose(l, { rikt, bada: o.vink ? 0 : 1, armar: o.vink ? [72, 52] : [0, 66], armY: o.vink ? -50 : -34, luta: (o.luta ?? 1.2), sank: o.sank || 0, oron: o.oron || [3, 6], svans: o.svans || 0 });
  l.rita(fig, { ...l.param(o.u || 'glad'), armar: [0, 0], ...(o.f || {}) }, P);
  if (!o.vink) fig.querySelector('.arm-r2').setAttribute('transform', 'translate(-4 42) ' + fig.querySelector('.arm-r').getAttribute('transform'));
  const sv = fig.querySelector('.tail'); sv.setAttribute('transform', 'translate(1024 0) scale(-1 1) ' + sv.getAttribute('transform'));
  bort.appendChild(fig.querySelector('.leg-l'));
  ['l', 'r'].forEach((m, i) => { const [lx, ly] = l.RIGG['leg-' + m], q = ped[i ? 0 : 1], v0 = BEN + 7 * Math.cos(fas + (i ? 0 : Math.PI)), v = -v0 * Math.PI / 180;
    const tx = 512 + (q[0] - 6 - HX) / HS - (lx - 78 * Math.sin(v)), ty = l.FOTTER + (q[1] - 16 - HY) / HS - (ly + 78 * Math.cos(v));
    [...C.querySelectorAll('.leg-' + m)].forEach(e => e.setAttribute('transform', `translate(${tx} ${ty}) rotate(${-v0} ${lx} ${ly})`)); });
  if (o.hjalm !== false) hjalmPa(fig, { rikt, ...(o.hjalm || {}) });
  return C;
}
// punkter på cykeln i plattan: styret, hjälmens topp, vevens mitt, hundens huvud
const punkt = (x, y, s, [px, py]) => [x + (px - 490) * s, y + (py - 925) * s];
const STYRE = [690, 300], HJALMTOPP = [325, 15], HUVUD = [330, 300];
