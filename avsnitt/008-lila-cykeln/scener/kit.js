// 008 Lila sången, scenernas byggsats. Samma platser, saker och mått som storyboard-v2/kit.js, men varje sak byggs en gång och
// flyttas sedan (nod), så att bilder aldrig laddas om mellan bildrutor. All tid är sångtid i sekunder.
// Laddas efter verktyg/blinka.js, godnatt/v2-rigg.js och verktyg/kritan-ritar.js.
const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id);
const klm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => (k = klm(k), k * k * (3 - 2 * k));
const del = (a, b, t) => ease((t - a) / (b - a)), slagNr = s => { let i = klm(Math.floor((s - SLAGEN[0]) / 0.54), 0, SLAGEN.length - 2); while (i > 0 && SLAGEN[i] > s) i--; while (i < SLAGEN.length - 2 && SLAGEN[i + 1] <= s) i++; return i + (s - SLAGEN[i]) / (SLAGEN[i + 1] - SLAGEN[i]); };
const slagTid = n => { const i = klm(Math.floor(n), 0, SLAGEN.length - 2); return SLAGEN[i] + (n - i) * (SLAGEN[i + 1] - SLAGEN[i]); };
// Två tider: NU = sångtid i tagning 3. Bilderna från tagning 2 räknar kvar i sin egen tid t, och BILDER i film.js säger [[sångtid, t], …] för varje bild.
// takt(t) och tid(n) räknar alltid om till tagning 3:s slag (slag.js), så allt som går i takt går i takt med den nya sången.
let NU = 0, VARP = [[0, 0], [1, 1]];
const varp = (x, a, b) => { let i = 0; while (i < VARP.length - 2 && x >= VARP[i + 1][a]) i++; const p = VARP[i], q = VARP[i + 1]; return p[b] + (x - p[a]) * (q[b] - p[b]) / (q[a] - p[a]); };
const takt = t => slagNr(varp(t, 1, 0));     // heltal på slaget
const pop = k => { k = klm(k); return k === 0 ? 0 : 1 + 1.9 * (k - 1) ** 3 + 0.9 * (k - 1) ** 2; };   // växer fram, en liten översläng
const bula = (t, t0, d) => Math.sin(Math.PI * klm((t - t0) / d));                                    // 0 → 1 → 0
let L = {}, HJ = new Map(), RAK, SIST;
const P = () => $('plats'), F = () => $('fig'), O = () => $('over');

// --- noder: samma nyckel i samma ordning ger samma element, i ordningen de anropas. Oanvända göms efter bildrutan. ---
function nod(p, typ, bygg) {
  const k = typ + '#' + (RAK[typ] = (RAK[typ] || 0) + 1); let e = HJ.get(k);
  if (!e) { const g = document.createElementNS(NS, 'g'); e = { g }; bygg(g, e); HJ.set(k, e); }
  const efter = SIST.get(p), plats = efter ? efter.nextSibling : p.firstChild;
  if (plats !== e.g) p.insertBefore(e.g, plats);
  SIST.set(p, e.g); e.g.style.display = ''; e.anv = true; return e;
}
const borja = () => { RAK = {}; SIST = new Map(); for (const e of HJ.values()) e.anv = false; };
const sluta = () => { for (const e of HJ.values()) if (!e.anv) e.g.style.display = 'none'; };
const satt = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); return e; };
const tr = (e, s) => e.g.setAttribute('transform', s);
const bild = (href, w, h, extra = '') => `<image href="${href}" width="${w}" height="${h}" ${extra}/>`;
const stilla = (p, typ, html, trf = '', op = 1) => { const e = nod(p, typ, g => g.innerHTML = html); tr(e, trf); e.g.setAttribute('opacity', op); return e; };   // fast innehåll, flyttas
const form = (p, typ, attr) => { const e = nod(p, typ, (g, e) => { e.f = document.createElementNS(NS, 'path'); g.appendChild(e.f); }); satt(e.f, attr); return e; };

// --- kameran: (cx, cy) i plattan mitt i bild. backe: hela världen lutar, figuren vrids aldrig för sig. ---
const boil = z => $('flytt').setAttribute('scale', (2.5 / z).toFixed(3));
const kam = (z, cx, cy) => { $('kamera').setAttribute('transform', `translate(${klm(960 - cx * z, 1920 - 1920 * z, 0)} ${klm(540 - cy * z, 1080 - 1080 * z, 0)}) scale(${z})`); boil(z); };
const fri = (z, cx, cy, v = 0) => { $('kamera').setAttribute('transform', `translate(960 540) rotate(${v}) scale(${z}) translate(${-cx} ${-cy})`); boil(z); };   // utan gräns
const backe = (v, cx = 960) => fri(1.32, cx, 545, v);

// --- platserna (plattan 1920 × 1080) ---
const BW = 1935;
const vagen = (p, d = 0, y = 0) => { const n = Math.floor(d / (2 * BW));
  tr(nod(p, 'vagen', g => g.innerHTML = [0, 1, 2].map(i => bild('/assets/stiltest-premium/vaggar/gul-vag.png', BW + 1, 1080, `preserveAspectRatio="none" transform="${i % 2 ? `translate(${BW * (i + 1)} 0) scale(-1 1)` : `translate(${BW * i} 0)`}"`)).join('')), `translate(${n * 2 * BW - d} ${y})`); };
const platta = (p, typ, fil) => stilla(p, typ, bild(fil, BW, 1080, 'preserveAspectRatio="none"'));
const angen = p => platta(p, 'angen', '/assets/bakgrunder/angen/angen-v4.png'), blomman = p => platta(p, 'blomman', '/assets/bakgrunder/blomman-inuti/blomman-inuti.jpg');
const himmel = (p, x = 0, y = 0) => stilla(p, 'himmel', bild('/assets/bakgrunder/himlen-lila/himlen-lila.jpg', 1936, 1936, 'x="-8"'), `translate(${x} ${y})`);
const sol = (p, x, y, r, t) => stilla(p, 'sol', bild('/assets/rekvisita/sol-gul/cut/sol-gul.png', 866, 869, 'x="-433" y="-434"'), `translate(${x} ${y}) rotate(${4 * Math.sin(t * 1.4)}) scale(${r * 2.3 / 866})`);
const vitmoln = (p, x, y, r) => stilla(p, 'vitmoln', bild('/assets/rekvisita/moln/cut/moln-stor.png', 641, 366, 'x="-320" y="-183"'), `translate(${x} ${y}) scale(${r * 3 / 641})`);
const LAG = '/avsnitt/008-lila-cykeln/storyboard-v2/lager/';

// --- sakerna: (x, y) = foten/underkanten, h = höjden i plattan ---
const skugga = (p, x, y, rx, op = 1) => { const e = nod(p, 'skugga', g => g.innerHTML = '<ellipse fill="#000"/>'); satt(e.g.firstChild, { cx: x, cy: y, rx, ry: rx * 0.1, opacity: 0.11 * op }); tr(e, ''); };
const TULPAN = '/avsnitt/008-lila-cykeln/scener/lager/tulpan-slat.png';
const tulpan = (p, x, y, h, { k = 1, v = 0 } = {}) => stilla(p, 'tulpan', bild(TULPAN, 1024, 1024), `translate(${x} ${y}) rotate(${v}) scale(${h / 876 * k}) translate(-512 -949)`);
// tulpanen med ansikte i kod (röda sångens äpplen). tryck > 0 trycks ihop, < 0 sträcker på sig, foten står kvar. min: le, glad, skratt, o. huv = huvudets lutning mot stjälken, blad = [vänster, höger] utåt (grader)
const tulpanF = (p, x, y, h, { k = 1, v = 0, tryck = 0, min = 'le', blund = false, titt = [0, 0], huv = 0, blad = [0, 0] } = {}) => { const M = '#3a1d4a', del3 = ['tbv', 'tbh', 'tst', 'thu'].map(c => `<g clip-path="url(#${c})">${bild(TULPAN, 1024, 1024)}</g>`).join(''), e = stilla(p, 'tulpanF', del3 + `<g><g class="ki" fill="#F58BC0" opacity="0.8"><ellipse cx="396" cy="338" rx="34" ry="22"/><ellipse cx="628" cy="338" rx="34" ry="22"/></g>
  <g class="opp">${[438, 586].map(X => `<ellipse cx="${X}" cy="282" rx="24" ry="31" fill="${M}"/><circle cx="${X - 7}" cy="271" r="9" fill="#fff"/>`).join('')}</g><g class="glada" fill="none" stroke="${M}" stroke-width="14" stroke-linecap="round"><path d="M410 292Q438 250 466 292M558 292Q586 250 614 292"/></g><g class="lock" fill="none" stroke="${M}" stroke-width="13" stroke-linecap="round"><path d="M410 282Q438 304 466 282M558 282Q586 304 614 282"/></g>
  <path class="le" d="M474 330Q512 372 550 330" fill="none" stroke="${M}" stroke-width="14" stroke-linecap="round"/><path class="oppen" d="M468 328Q512 336 556 328Q552 398 512 400Q472 398 468 328Z" fill="#8c2f5a" stroke="${M}" stroke-width="10" stroke-linejoin="round"/><ellipse class="o" cx="512" cy="352" rx="22" ry="28" fill="#8c2f5a" stroke="${M}" stroke-width="10"/></g>`,
  `translate(${x} ${y}) rotate(${v * 0.6}) skewX(${-v * 0.5}) scale(${h / 876 * k * (1 + 0.5 * tryck)} ${h / 876 * k * (1 - tryck)}) translate(-512 -949)`), vis = (c, o) => e.g.querySelector('.' + c).style.display = o ? '' : 'none', gl = min === 'skratt' || min === 'glad';
  vis('lock', blund && !gl); vis('glada', gl); vis('opp', !blund && !gl); vis('le', min === 'le'); vis('oppen', gl); vis('o', min === 'o'); const hr = `rotate(${huv} 512 456)`, c = e.g.children;
  c[0].setAttribute('transform', `rotate(${-blad[0]} 506 940)`); c[1].setAttribute('transform', `rotate(${blad[1]} 518 940)`); c[3].setAttribute('transform', hr); c[4].setAttribute('transform', `${hr} translate(${22 * titt[0]} ${14 * titt[1]})`); };
const boll = (p, x, y, h, v = 0, golv = y, plattK = 0) => { if (golv < 2000) skugga(p, x, golv, h * 0.42 * klm(1 - (golv - y) / 900, 0.35, 1));
  stilla(p, 'boll', bild('/avsnitt/008-lila-cykeln/scener/lager/boll-slat.png', 1024, 1024), `translate(${x} ${y}) scale(${1 + plattK} ${1 - plattK}) translate(0 ${-h / 2}) rotate(${v}) scale(${h / 700}) translate(-512 -512)`); };
const HJALM = '/assets/rekvisita/hjalm-lila/cut/hjalm-lila.png';
const hjalm = (p, x, y, w, v = 0) => stilla(p, 'hjalm', bild(HJALM, 1024, 1024), `translate(${x} ${y}) rotate(${v}) scale(${w / 906}) translate(-512 -723)`);
const RAMPW = 460, ramp = (p, x, y, w = RAMPW) => { skugga(p, x + w * 0.5, y - 2, w * 0.55); stilla(p, 'ramp', bild('/assets/rekvisita/ramp/cut/ramp.png', 1024, 1024), `translate(${x} ${y}) scale(${w / 910}) translate(-55 -792)`); };
const puff = (p, x, y, k, farg = '#ffd23f') => { if (k > 0 && k < 1) form(p, 'puff', { d: 'M-60 0a24 24 0 1 1 46 -14a30 30 0 1 1 56 -2a24 24 0 1 1 22 34Z', fill: farg, opacity: 0.75 * (1 - k), transform: `translate(${x} ${y - 46 * k}) scale(${0.4 + 0.9 * k})`, filter: 'url(#vax)' }); };
const fartstreck = (p, x, y, n, t, Lg = 220) => { for (let i = 0; i < n; i++) { const q = ((t * 3.1 + i * 0.37) % 1), X = x - i % 2 * 40 - 240 * q; form(p, 'fart', { d: `M${X} ${y + i * 95}h${-Lg * Math.sin(Math.PI * q)}`, stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.95 * Math.sin(Math.PI * q), filter: 'url(#vaxi)' }); } };

// --- figurerna ---
const blink = (f, t, skift = 0) => { const q = (t + skift) % 3.1; return q > 2.96 ? { ...f, lock: [1, 1] } : f; };
// Ögonen är helt öppna eller helt glada, aldrig halvt om halvt.
const rentOga = f => { if (!f.glad) return f; const m = Math.max(...f.glad); return m < 0.5 ? { ...f, glad: [0, 0], ogonS: [f.ogonS[0], f.ogonS[1] * (1 - m)] } : { ...f, glad: [1, 1] }; };
// mimik: [[tid, uttryck], …] byts mjukt på 0,25 s
const mim = (l, t, lista) => { let i = 0; while (i + 1 < lista.length && t >= lista[i + 1][0]) i++; const f = i ? rentOga(L[l].blanda(lista[i - 1][1], lista[i][1], del(lista[i][0], lista[i][0] + 0.25, t))) : L[l].param(lista[0][1]);
  return blink(f, NU, { hund: 0, kanin: 1.1, rav: 2, fia: 0.6 }[l]); };
function hjalmPa(e, fig, o, rikt) {
  const kr = fig.querySelector('.kropp');
  if (!e.hj) { e.hj = document.createElementNS(NS, 'g'); e.hj.innerHTML = `<image href="${HJALM}" width="1024" height="1024" transform="translate(512 284) scale(0.46 0.375) translate(-512 -723)"/>`; }
  if (kr.lastChild !== e.hj) kr.appendChild(e.hj);
  e.hj.style.display = o ? '' : 'none'; if (!o) return;
  const { ner = 0, lyft = 0, v = 0, dy = 0 } = o === true ? {} : o;
  e.hj.setAttribute('transform', `translate(${20 * rikt} ${130 * ner - lyft + dy}) rotate(${3.5 * rikt + 4 * ner + v} 512 290)`);
}
// Armarna i höjd (grader över vågrätt, utåt), räknat i figurens egna mått: h[i] höjden, k[i] hur mycket. Lägger sig ovanpå riggens arm,
// glider ut UTARM px längs sig själv så att tassen syns, roten kvar bakom kroppen. Går förbi rävens gömzon (armen gömdes mitt i vinkningen).
const VILA = { hund: -44, kanin: -44, rav: -51 }, UTARM = { hund: 24, kanin: 12, rav: 24 };
function armHojd(l, fig, f, p, { h = [0, 0], k = [0, 0] }) {
  const kr = fig.querySelector('.kropp').getAttribute('transform') || '', sy = +(kr.match(/scale\([-\d.e]+[ ,]+([-\d.e]+)/) || [0, 1])[1], sank = +(kr.match(/translate\(0[ ,]+([-\d.e]+)/) || [0, 0])[1], FT = L[l].FOTTER;
  ['l', 'r'].forEach((n, i) => { const kk = klm(k[i]); if (kk < 0.004) return; const [x, y] = L[l].RIGG['arm-' + n], s = i ? -1 : 1, A0 = (f.armar || [0, 0])[i] + (p.armar || [0, 0])[i], A = mix(A0, h[i] - VILA[l], k[i]), H = (A + VILA[l]) * Math.PI / 180, u = UTARM[l] * kk;
    const e = fig.querySelector('.arm-' + n); e.setAttribute('opacity', 1); e.setAttribute('transform', `translate(${-s * u * Math.cos(H)} ${(FT - y) * (1 - sy) + sank - u * Math.sin(H)}) rotate(${s * A} ${x} ${y})`); });
}
// vinkningen (006 v2:s, "improve waving"): liten dipp, lyft med översväng, svängar 1,25/s som saktar in i ändarna, kroppen gungar emot, huvudet lutar dit, ner mjukt
const svingV = u => { const x = Math.sin(2 * Math.PI * 1.25 * u); return Math.sign(x) * Math.abs(x) ** 0.8; };
function vinkV(u, W, { bas = 24, amp = 20, arm = 0 } = {}) {
  const upp = pop(klm((u - 0.1) / 0.6)) * (1 - del(W - 0.6, W, u)), env = del(0.4, 0.8, u) * (1 - del(W - 0.8, W - 0.35, u)), v = svingV(Math.max(0, u - 0.5)) * env, e = svingV(Math.max(0, u - 0.58)) * env, d = arm ? 1 : -1, par = x => arm ? [0, x] : [x, 0];
  return { hoj: { h: par(bas + amp * v), k: par(upp) }, luta: -d * (1.5 * upp + 1.8 * v), x: -d * 5 * v, rikt: d * 0.1 * upp, strack: 0.012 * upp * (1 - 0.5 * Math.abs(v)), oron: [3 * e, 3 * e], svans: 8 * e };
}
// figuren: s = skala (hunden 0,6 = 430 px kroppshöjd), (x, y) fötterna, f = ansikte (mim), o = pose + hjalm
function djur(p, l, x, y, s, f, o = {}) {
  const e = nod(p, 'djur-' + l, (g, e) => { e.fig = L[l].figur(0, 0, 1, g); });
  tr(e, `translate(${x} ${y}) scale(${s}) translate(-512 ${-L[l].FOTTER})`); e.fig.removeAttribute('transform');
  const { hjalm: h, hoj, ...po } = o, pp = { ...L[l].POSE0, ...po }; L[l].rita(e.fig, f, pp); if (hoj) armHojd(l, e.fig, f, pp, hoj);
  if (l === 'hund') hjalmPa(e, e.fig, h, po.rikt || 0); return e;
}
// fjärilen: land 0–1 = sitter (vingarna nästan stilla)
function fjaril(p, x, y, s, t, f = 'glad', o = {}) {
  const e = nod(p, 'fia', (g, e) => { e.fig = L.fia.figur(0, 0, 1, g); e.fig.querySelectorAll('image').forEach(i => i.setAttribute('href', i.getAttribute('href').replace('/cut/fia-body', '/cut-slat/fia-body-ljus').replace('/cut/', '/cut-slat/'))); const sk = e.fig.querySelector('.skugga'); if (sk) sk.style.display = 'none'; });
  tr(e, `translate(${x} ${y}) scale(${s}) translate(-512 ${-L.fia.FOTTER})`); e.fig.removeAttribute('transform');
  const { land = 0, ...po } = o, q = L.fia.ROR.flaxa(NU)[1], v = 0.16 + 0.1 * Math.sin(NU * 3);
  const Pq = { ...L.fia.POSE0, ...q, ...po, vingar: land ? [0, 0] : q.vingar, vinge: land ? [v, v] : q.vinge.map(w => Math.min(w, 0.2 + 0.45 * w)), lyft: (q.lyft || 0) * (1 - land) };
  L.fia.rita(e.fig, typeof f === 'string' ? mim('fia', t, [[0, f]]) : f, Pq); return e;
}

// --- cykeln, måtten ur cykelprov/film.mjs (godkänt 2026-11-30). (x, y) = marken mitt under cykeln, s 0,62 = hunden 430 px. ---
const CY = '/assets/rekvisita/cykel-lila/cut/cykel-lila-a-', VEV = [433, 747], VR = 44, HS = 0.97, HX = 312, HY = 765, BEN = 36;
const STYRE = [690, 300], HJALMTOPP = [325, 15], HUVUD = [330, 300], NAVB = [186, 780], NAVF = [791, 735];
const punkt = (x, y, s, [px, py]) => [x + (px - 490) * s, y + (py - 925) * s];
let cnr = 0;
// tramp: ett tramp per slag, kroppen följer (d = vägen i px)
function tramp(t, d = 300 * t, o = {}) { const x = takt(t), tryck = Math.cos(2 * Math.PI * x), sl = Math.cos(2 * Math.PI * (x - 0.16));
  return { fas: x * 180 - 90, rull: d, luta: 1.2 + 0.7 * Math.sin(Math.PI * x), sank: 5 * tryck, strack: -0.008 * tryck, bred: 0.006 * tryck, armTryck: 2 * tryck, svans: 10 * Math.sin(2 * Math.PI * (x / 2 - 0.1)), oron: [5 * sl + 2, 5 * sl + 5], skumpa: 1.1 * Math.sin(d / 61) + 0.7 * Math.sin(d / 23), hjdy: 2 * sl, ...o }; }
// rullar fritt: pedalerna stilla
const rulla = (t, d, o = {}) => ({ fas: 20, rull: d, luta: 1.2, svans: 6 * Math.sin(t * 5), oron: [3, 6], ...o });
// o.hund false = bara cykeln; o.vid = [px, py, X, Y, v]: punkten (px, py) på cykeln läggs i (X, Y) och allt vrids v grader (rampen, luften)
function cykel(p, x, y, s, o = {}) {
  const hund = o.hund !== false;
  if (!o.vid && !o.ingenSkugga) skugga(p, x, y - 4, 390 * s, o.skuggK ?? 1);
  const e = nod(p, hund ? 'cykelH' : 'cykelT', (g, e) => { const n = ++cnr, im = (d, c) => `<image class="${c || d}" href="${CY}${d}.png" width="1024" height="1024"/>`, ner = 110;
    const pe = c => `<g class="${c}"><line stroke="#fff" stroke-width="34" stroke-linecap="round"/><line stroke="#8f949a" stroke-width="17" stroke-linecap="round"/><rect width="80" height="30" rx="15" fill="#f2b13a" stroke="#fff" stroke-width="9" paint-order="stroke"/></g>`;
    g.innerHTML = `<defs><clipPath id="sa${n}"><rect x="180" y="420" width="310" height="125"/></clipPath><clipPath id="ra${n}"><path clip-rule="evenodd" d="M0 0H1024V1024H0Z M660 400H790V441H757L758 480L745 441H708L700 470L690 441H660Z${hund ? ' M180 420H490V585H180Z' : ''}"/></clipPath></defs>
      ${pe('p2')}<g class="bort"></g>${im('hjul-bak')}${im('hjul-fram')}${im('styre-kort')}${hund ? `<g clip-path="url(#ra${n})">${im('ram-kort')}</g><g transform="translate(0 ${ner})"><g clip-path="url(#sa${n})">${im('ram-kort')}</g></g>` : `<g clip-path="url(#ra${n})">${im('ram-kort')}</g>`}<clipPath id="st${n}"><path d="M705 418H738L750 462H716Z"/></clipPath><g clip-path="url(#st${n})">${im('styre-kort', 'stn')}</g>${pe('p1')}`;   // utan hund: hela ramen (sadeln sitter på sitt rör); styrröret över ramens vita kant
    e.q = c => g.querySelector('.' + c);
    if (hund) { const bas = `translate(${HX} ${HY}) scale(${HS}) translate(-512 ${-L.hund.FOTTER})`; e.fig = L.hund.figur(0, 0, 1, g); e.fig.setAttribute('transform', bas); e.fig.querySelector('.skugga').style.display = 'none';
      const b = e.q('bort'); b.setAttribute('transform', bas); b.appendChild(e.fig.querySelector('.leg-l')); e.fig.querySelector('.leg-l').remove(); } });
  if (o.vid) { const [px, py, X, Y, v] = o.vid; tr(e, `translate(${X} ${Y}) rotate(${v}) scale(${s}) translate(${-px} ${-py})`); } else tr(e, `translate(${x} ${y + (o.skumpa || 0) * s}) scale(${s}) translate(-490 -925)`);
  const fas = (o.fas ?? 20) * Math.PI / 180, ped = [0, Math.PI].map(a => [VEV[0] + VR * Math.cos(fas + a), VEV[1] + VR * Math.sin(fas + a)]);
  [['hjul-fram', ...NAVF, 188], ['hjul-bak', ...NAVB, 143]].forEach(([n, a, b, r]) => e.q(n).setAttribute('transform', `rotate(${(o.rull || 0) / (r * s) * 180 / Math.PI} ${a} ${b})`));
  ['p1', 'p2'].forEach((n, i) => { const g = e.q(n), [a, b] = ped[i]; g.querySelectorAll('line').forEach(l => satt(l, { x1: VEV[0], y1: VEV[1], x2: a, y2: b })); satt(g.querySelector('rect'), { x: a - 40, y: b - 15 }); });
  if (!hund) return e;
  const l = L.hund, tit = o.tit || 0, vink = o.vink || 0, rikt = 1 - 0.55 * tit, vk = o.vinkU === undefined ? { hoj: { h: [14 + 20 * svingV(NU), 0], k: [vink, 0] }, luta: 1.2 * svingV(NU) * vink, oron: [3 * svingV(NU - 0.1) * vink, 3 * svingV(NU - 0.1) * vink], svans: 6 * svingV(NU - 0.15) * vink } : vinkV(o.vinkU, o.vinkW, { bas: 14 });
  l.rita(e.fig, { ...(o.f || l.param('glad')), armar: [0, 0] }, { ...l.POSE0, rikt, upp: o.upp || 0, bada: vink > 0.5 ? 0 : 1, armar: [0, mix(66 + (o.armTryck || 0), 52, vink)], armY: mix(-34, -50, vink), luta: (o.luta ?? 1.2) + vink * vk.luta, sank: o.sank || 0, strack: o.strack || 0, bred: o.bred || 0, oron: (o.oron || [3, 6]).map((a, i) => a + vk.oron[i]), svans: (o.svans || 0) + vk.svans });
  if (vink > 0.01) armHojd('hund', e.fig, { armar: [0, 0] }, { armar: [0, 52], strack: o.strack || 0 }, { h: vk.hoj.h, k: [o.vinkU === undefined ? vink : vk.hoj.k[0], 0] });
  if (vink <= 0.5) e.fig.querySelector('.arm-r2').setAttribute('transform', 'translate(-4 42) ' + e.fig.querySelector('.arm-r').getAttribute('transform'));
  const sv = e.fig.querySelector('.tail'); sv.setAttribute('transform', 'translate(1024 0) scale(-1 1) ' + sv.getAttribute('transform'));
  ['l', 'r'].forEach((m, i) => { const [lx, ly] = l.RIGG['leg-' + m], q = ped[i ? 0 : 1], v0 = BEN + 7 * Math.cos(fas + (i ? 0 : Math.PI)), v = -v0 * Math.PI / 180;
    const tx = 512 + (q[0] - 6 - HX) / HS - (lx - 78 * Math.sin(v)), ty = l.FOTTER + (q[1] - 16 - HY) / HS - (ly + 78 * Math.cos(v));
    e.g.querySelectorAll('.leg-' + m).forEach(b => b.setAttribute('transform', `translate(${tx} ${ty}) rotate(${-v0} ${lx} ${ly})`)); });
  hjalmPa(e, e.fig, { dy: o.hjdy || 0, ...(o.hjalm || {}) }, rikt); return e;
}
// Rampen: bakhjulets nav i x (plattan) → var cykeln är. Båda hjulen rullar på marken eller rampen, inget går igenom.
function paRampen(xb, x0, golv, s = 0.62, w = RAMPW) { const k = w / 910, M = 0.602, W = 605 * s, yc = (x, r) => Math.min(golv - r, golv - 27 * k - 8 - M * (x - x0 - 5 * k) - r * 1.167), rb = 143 * s, rf = 188 * s, yb = yc(xb, rb); let v = 0;
  for (let i = 0; i < 8; i++) { const xf = xb + Math.sqrt(W * W + (45 * s) ** 2) * Math.cos(v), yf = yc(xf, rf); v = Math.atan2(yf - yb, xf - xb); }
  return [xb, yb, (v + Math.atan2(45, 605)) * 180 / Math.PI]; }

// --- övergångarna ---
// kritsvepet som cykeln eller fjärilen drar: från = bakre kanten, till = främre (px i bild)
const SVEPRAD = [[0, -50, -90], [150, 110, -30], [320, 290, -120], [490, 470, -10], [660, 650, -70], [830, 840, 0], [1000, 1010, -50], [1150, 1150, -140]];
function svep(fran, till) { if (till - fran < 40) return;
  for (const [i, farg, korn] of [[0, '#FBF7EE', 0], [1, '#9d5bd0', 1]]) { const e = nod(O(), 'svep' + i, (g, e) => { g.innerHTML = `<g ${korn ? 'mask="url(#kornmask)"' : ''}><path fill="none" stroke="${farg}" stroke-width="196" stroke-linecap="round" filter="url(#svepkant)"/></g>`; e.f = g.querySelector('path'); });
    e.f.setAttribute('d', SVEPRAD.map(([y0, y1, dx], j) => `M${fran + (j * 137 % 5) * 34} ${y0} L${till + dx} ${y1}`).join(' ')); } }
// molnen: hel täckning mellan −1100 och 0 (y = överkantens läge i bild); upp: undersidan
const molnvagg = (y, h = 2300) => stilla(O(), 'molnvagg', `<rect x="-100" y="330" width="2120" height="${h - 660}" fill="#f8f6ee"/>` + [0, 1, 2, 3].flatMap(k => [0, 1, 2].map(i => `<image href="/assets/rekvisita/moln/cut/moln-stor.png" width="1060" height="605" x="${i * 720 - 420 + (k % 2) * 330}" y="${k * 500 + (i % 2) * 90 + 10}"/>`)).join(''), `translate(0 ${y})`);
// kronbladens halvor (blomzoomen)
const halvor = (xv, xh, S) => [['kv', xv, 'M300 60H436Q505 220 516 300Q528 390 506 470V1024H300Z'], ['kh', xh, 'M724 60H586Q518 222 515 296Q528 390 506 470V1024H724Z']].forEach(([id, x, d]) => stilla(O(), id, `<defs><clipPath id="c${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#c${id})">${bild(TULPAN, 1024, 1024)}</g>`, `translate(${x} 540) scale(${S}) translate(-512 -290)`));
const iris = (x, y, r) => { form(O(), 'iris', { d: `M-20 -20H1940V1100H-20Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, 'fill-rule': 'evenodd', fill: '#3a1d5c', filter: 'url(#vaxi)' }); };
const BLAD = Array.from({ length: 44 }, (_, i) => { const r = n => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); }; return [r(1), r(2), r(3), r(4), r(5)]; });
// lila blomblad som dalar: tid t, n st, stopp = tiden de fryser
const blad = (p, n, t, op = 1, y0 = -80) => { for (let i = 0; i < n; i++) { const [a, b, c, d, e] = BLAD[i], y = y0 + ((b * 1300 + t * (70 + 60 * c)) % 1300); form(p, 'blad', { d: 'M0 -30Q26 -10 0 30Q-26 -10 0 -30Z', fill: e > 0.5 ? '#9d5bd0' : '#ead9fb', stroke: '#fff', 'stroke-width': 8, 'paint-order': 'stroke', opacity: op, transform: `translate(${a * 1920 + 40 * Math.sin(t * (0.8 + c) + d * 6)} ${y}) rotate(${d * 360 + 40 * Math.sin(t * 1.3 + c * 6)}) scale(${0.6 + 0.7 * c})` }); } };

async function laddaKit() { for (const [k, m] of [['hund', 'hunden-hugo'], ['fia', 'fjarilen-fia'], ['kanin', 'kaninen-kanel'], ['rav', 'raven-rut']]) L[k] = await v2rigg(m); }
