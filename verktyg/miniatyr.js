// Färgstrimman: YouTube-miniatyrernas text och ram, samma i alla avsnitt (skill `miniatyrer`, Sanna 2026-11-07).
// En sned kritstrimma i avsnittets färg till vänster med vit klistermärkeskant och mjuk skugga, titeln i Fredoka på två rader,
// och en stor gul cirkel som klipps av hörnet uppe till vänster med videons ungefärliga längd ("4 min").
// Ingen glans. Bilden till höger (hjälten) ritar avsnittets miniatyr.js själv, med sin kit-scen, innan detta läggs ovanpå.
//
//   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600&display=block">
//   <script src="…/verktyg/miniatyr.js"></script>
//   await miniatyr.strimma(lager.overst, {
//     farg: '#3E9B35',               // avsnittets färg (strimman); kritstrukturen (miniatyr-textur.png) läggs ovanpå
//     titel: ['Gröna', 'sången'],    // två rader: färgordet stort, resten mindre (krymps om de är för breda); tre ord ger tre lika stora rader
//     kanal: '',                     // standard: inget kanalnamn (YouTube visar det under bilden); 'lilla kritan' om det ska stå
//     cirkel: ['4', 'min'],          // videons längd i hela minuter (miniatyr.html räknar fram den ur tid); [] = ingen cirkel
//   });
//
// Måtten är i en 1280×720-ruta som läggs över den synliga delen av scenen (duken skärs lite i sidorna, 1376×768 mot 16:9).
// Högra nedre hörnet lämnas åt bilden: där ligger YouTubes tidsbricka.
(() => {
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attr, parent) => { const e = document.createElementNS(NS, tag); for (const k in attr) e.setAttribute(k, attr[k]); parent?.appendChild(e); return e; };
const STRIMMA = 'M-40 -40 H560 L420 760 H-40 Z';   // överkanten x 560, nederkanten x 420: kanten lutar in mot hjälten
const MORK_TEXT = '#2a2516', GUL = '#f4d252';
const TEXTUR = new URL('miniatyr-textur.png', document.currentScript.src).href;   // kritstruktur ur OpenArt ("Drag 1", Sanna 2026-11-07)

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ljushet = h => { const [r, g, b] = hex(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

function defs(svg) {
  if (svg.querySelector('#mi-vax')) return;
  const d = svg.querySelector('defs') || el('defs', {}, svg);
  d.insertAdjacentHTML('beforeend', `
    <filter id="mi-vax" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak"/>
      <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix"/>
      <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand"/>
      <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant"/>
      <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="mi-vax-latt" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn"/>
      <feColorMatrix in="korn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.2 0 0 0 1.5" result="tand"/>
      <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant"/>
      <feDisplacementMap in="fyll" in2="kant" scale="4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="mi-sax" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="11" result="k"/>
      <feDisplacementMap in="SourceGraphic" in2="k" scale="16" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="mi-skugga" x="-20%" y="-20%" width="150%" height="150%">
      <feDropShadow dx="4" dy="8" stdDeviation="16" flood-color="#14321a" flood-opacity=".2"/>
    </filter>
    <filter id="mi-sken" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="mi-skugga-text" x="-10%" y="-20%" width="120%" height="150%">
      <feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#0f2a12" flood-opacity=".45"/>
    </filter>`);
}

// text med en största bredd (krymps efter mätning)
function text(s, x, y, size, max, fill, parent, attr = {}) {
  const t = el('text', { x, y, 'text-anchor': 'middle', 'font-size': size, 'font-family': 'Fredoka', 'font-weight': 600, fill, ...attr }, parent);
  // Fredoka saknar ś ć ź ń ż (och versalerna) och ą ę: bokstaven ritas som grundbokstav och accenten eller svansen läggs till (polska titlar)
  const AK = { ś: ['s', 'a'], ć: ['c', 'a'], ź: ['z', 'a'], ń: ['n', 'a'], ż: ['z', 'd'], Ś: ['S', 'a'], Ć: ['C', 'a'], Ź: ['Z', 'a'], Ń: ['N', 'a'], Ż: ['Z', 'd'], ą: ['a', 's'], ę: ['e', 's'] };
  t.textContent = [...s].map(c => AK[c] ? AK[c][0] : c).join('');
  const w = t.getComputedTextLength(); if (w > max) t.setAttribute('font-size', size * max / w);
  const fs = +t.getAttribute('font-size');
  [...s].forEach((c, i) => {
    if (!AK[c]) return;
    const e = t.getExtentOfChar(i), cx = e.x + e.width / 2, top = y - (AK[c][0] === AK[c][0].toUpperCase() ? .7 : .5) * fs;
    if (AK[c][1] === 's') { const x0 = cx + (c === 'ą' ? .17 : .05) * fs; el('path', { d: `M${x0} ${y - .04 * fs} q${-.13 * fs} ${.17 * fs} ${.05 * fs} ${.19 * fs}`, stroke: fill, 'stroke-width': .085 * fs, 'stroke-linecap': 'round', fill: 'none' }, parent); }
    else if (AK[c][1] === 'a') el('path', { d: `M${cx - .06 * fs} ${top - .04 * fs} L${cx + .07 * fs} ${top - .2 * fs}`, stroke: fill, 'stroke-width': .09 * fs, 'stroke-linecap': 'round', fill: 'none' }, parent);
    else el('circle', { cx, cy: top - .13 * fs, r: .06 * fs, fill }, parent);
  });
  return t;
}

// Julkalendern (Sanna 2026-11-14): luckmärket i stället för cirkeln, som kalenderluckan i filmernas ram (röd lucka, grön ram,
// vitt nummer, guldknopp, snö på taket), snöflingor på strimman och en ljusslinga längs kanten.
const SNOFLINGOR = [[70, 300, 22], [395, 70, 30], [470, 250, 16], [330, 655, 26], [60, 640, 18], [250, 250, 14], [435, 470, 20], [150, 700, 12], [300, 120, 12]];
const LAMPOR = ['#E8463A', '#F4C542', '#4FB06A', '#5B9BE0'];
function snoflinga(x, y, r, parent) {
  const g = el('g', { transform: `translate(${x} ${y}) rotate(${(x * 7) % 30})`, stroke: '#fff', 'stroke-width': Math.max(3, r * 0.2), 'stroke-linecap': 'round', fill: 'none', opacity: 0.9 }, parent);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, [c, s] = [Math.cos(a), Math.sin(a)], ux = c * r, uy = s * r, m = 0.55;
    el('path', { d: `M0 0 L${ux} ${uy} M${c * r * m} ${s * r * m} l${Math.cos(a + 0.9) * r * 0.32} ${Math.sin(a + 0.9) * r * 0.32} M${c * r * m} ${s * r * m} l${Math.cos(a - 0.9) * r * 0.32} ${Math.sin(a - 0.9) * r * 0.32}` }, g);
  }
}
function julpynt(g, lucka) {
  const sno = el('g', { filter: 'url(#mi-sax)' }, g);
  for (const [x, y, r] of SNOFLINGOR) snoflinga(x, y, r, sno);
  // ljusslingan längs strimmans kant (560, -40) → (420, 760), en mjuk båge mellan fästena
  const slinga = el('g', {}, g), P = t => [568 - 140 * t + Math.sin(t * Math.PI * 5) * 10, -30 + 780 * t];
  let d = ''; for (let i = 0; i <= 60; i++) { const [x, y] = P(i / 60); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }
  el('path', { d, stroke: '#2d3a2a', 'stroke-width': 4, fill: 'none', opacity: 0.85 }, slinga);
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11, [x, y] = P(t), farg = LAMPOR[i % 4];
    el('circle', { cx: x + 14, cy: y + 4, r: 26, fill: farg, opacity: 0.28, filter: 'url(#mi-sken)' }, slinga);
    const l = el('g', { transform: `translate(${x} ${y}) rotate(${-80 + (i % 2) * 20})` }, slinga);
    el('rect', { x: -5, y: -6, width: 10, height: 10, rx: 2, fill: '#3b4637' }, l);
    el('ellipse', { cx: 0, cy: 16, rx: 10, ry: 15, fill: farg, stroke: '#fff', 'stroke-width': 3 }, l);
    el('ellipse', { cx: -3, cy: 11, rx: 3, ry: 5, fill: '#fff', opacity: 0.55 }, l);
  }
  // luckmärket: som kalenderluckan i ramen
  const [x, y, w, h] = [36, 48, 214, 222], m = el('g', { transform: `rotate(-6 ${x + w / 2} ${y + h / 2})`, filter: 'url(#mi-skugga)' }, g);
  el('rect', { x: x - 12, y: y - 12, width: w + 24, height: h + 24, rx: 34, fill: '#fff' }, m);
  el('rect', { x, y, width: w, height: h, rx: 24, fill: '#2F7D4A', filter: 'url(#mi-vax-latt)' }, m);
  el('rect', { x: x + 16, y: y + 16, width: w - 32, height: h - 32, rx: 16, fill: '#D93A2F', filter: 'url(#mi-vax-latt)' }, m);
  el('rect', { x: x + 26, y: y + 26, width: w - 52, height: h - 52, rx: 12, fill: 'none', stroke: '#a82a22', 'stroke-width': 3, opacity: 0.6 }, m);
  // glans på luckan (Sanna 2026-11-15, bara julmärket): mjukt sken uppifrån, en sned ljusstrimma och blank guldknopp
  const svg = g.ownerSVGElement;
  if (!svg.querySelector('#mi-glans')) svg.querySelector('defs').insertAdjacentHTML('beforeend', `
    <linearGradient id="mi-glans" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="mi-knopp" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#F4C542"/><stop offset="1" stop-color="#c8901f"/></radialGradient>`);
  el('rect', { x: x + 16, y: y + 16, width: w - 32, height: (h - 32) * 0.55, rx: 16, fill: 'url(#mi-glans)' }, m);
  el('path', { d: `M${x + 30} ${y + h - 70} L${x + 92} ${y + 30} L${x + 120} ${y + 30} L${x + 58} ${y + h - 70} Z`, fill: '#fff', opacity: 0.22 }, m);
  el('path', { d: `M${x + 30} ${y + 52} Q${x + 34} ${y + 30} ${x + 60} ${y + 28}`, stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', opacity: 0.7 }, m);
  el('circle', { cx: x + w - 38, cy: y + h - 40, r: 11, fill: 'url(#mi-knopp)', stroke: '#fff', 'stroke-width': 3 }, m);
  el('circle', { cx: x + w - 41, cy: y + h - 44, r: 3.5, fill: '#fff', opacity: 0.9 }, m);
  // snö på taket
  el('path', { d: `M${x - 10} ${y + 6} Q${x - 8} ${y - 26} ${x + 30} ${y - 22} Q${x + 70} ${y - 34} ${x + 110} ${y - 22} Q${x + 160} ${y - 34} ${x + w + 4} ${y - 18} Q${x + w + 18} ${y} ${x + w - 4} ${y + 14} Q${x + w - 30} ${y + 28} ${x + w - 54} ${y + 12} Q${x + 120} ${y + 26} ${x + 80} ${y + 12} Q${x + 40} ${y + 30} ${x + 14} ${y + 18} Q${x - 12} ${y + 22} ${x - 10} ${y + 6} Z`, fill: '#fff' }, m);
  text('lucka', x + w / 2, y + 74, 40, w - 70, '#fff', m, { 'letter-spacing': 1 });
  text(String(lucka), x + w / 2 - 4, y + h - 38, 136, w - 76, '#fff', m);
}

// Kritans ABC (Sanna 2026-11-26): seriens märke är bokstavsklossen ur filmernas intro, en träkloss med krämvit sida,
// en ram i bokstavens färg och bokstaven stor, med "Kritans ABC" under. Den ersätter titeln; cirkeln med längden står kvar.
function abcKloss(g, farg, bokstav) {
  const [x, y, s] = [104, 262, 232], m = el('g', { transform: `rotate(-7 ${x + s / 2} ${y + s / 2})`, filter: 'url(#mi-skugga)' }, g);
  el('rect', { x: x - 12, y: y - 12, width: s + 40, height: s + 40, rx: 36, fill: '#fff' }, m);
  el('rect', { x: x + 16, y: y + 16, width: s, height: s, rx: 26, fill: '#b9814c', filter: 'url(#mi-vax-latt)' }, m);   // klossens sida, djupet
  el('rect', { x, y, width: s, height: s, rx: 26, fill: '#dba56c', filter: 'url(#mi-vax-latt)' }, m);
  el('rect', { x: x + 20, y: y + 20, width: s - 40, height: s - 40, rx: 16, fill: '#fbf4e4', stroke: farg, 'stroke-width': 12 }, m);
  text(bokstav, x + s / 2, y + s / 2 + (bokstav.length > 1 ? 24 : 58), 168, s - (bokstav.length > 1 ? 84 : 64), farg, m, { stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' });
}

// Del i en serie (Färgsånger 2, Sanna 2026-12-04): siffran som ett klistermärke (skillen klistermarken: vit kant, ljust gyllene
// platta, siffran i brun krita med samma bana som MARKE_SIFFROR i klistermarke.js), slaget snett över strimmans kant under titeln.
const DEL_SIFFROR = { 2: 'M20 46 C20 6 88 4 86 46 C84 78 40 96 18 128 L90 128', 3: 'M22 26 C44 4 90 12 82 44 C77 64 52 68 44 68 C62 68 92 76 86 102 C80 136 30 136 16 112' };
function delMarke(g, siffra) {
  const [x, y, r] = [318, 620, 90], m = el('g', { transform: `rotate(8 ${x} ${y})`, filter: 'url(#mi-skugga)' }, g);
  el('circle', { cx: x, cy: y, r: r + 10, fill: '#fff' }, m);
  el('circle', { cx: x, cy: y, r, fill: '#F6DC94', filter: 'url(#mi-vax-latt)' }, m);
  const s = r * 1.28 / 140;   // siffran ca 64 % av märket, banan i en 100 × 140-ruta
  el('path', { d: DEL_SIFFROR[siffra], transform: `translate(${x - 54 * s} ${y - 68 * s}) scale(${s})`, fill: 'none', stroke: '#6B3F1D',
    'stroke-width': 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', filter: 'url(#mi-vax-latt)' }, m);
}

// Sång (Kritans musik, Sanna 2026-12-14: det ska synas att det är en sång): en not som klistermärke under titeln.
// Röd på ljus strimma, gul på mörk, så att den syns i 168 px. Behöver ingen översättning.
function notMarke(g, ljus) {
  const f = ljus ? '#E8463A' : GUL, m = el('g', { transform: 'translate(326 612) rotate(8) scale(1.4) translate(-58 -52)', filter: 'url(#mi-skugga)' }, g);
  for (const a of [{ fill: '#fff', stroke: '#fff', 'stroke-width': 30, 'stroke-linejoin': 'round' }, { fill: f }]) {   // vita kanten först, sedan noten
    const n = el('g', a, m);
    for (const [x, y] of [[22, 90], [84, 78]]) el('ellipse', { cx: x, cy: y, rx: 21, ry: 16, transform: `rotate(-20 ${x} ${y})` }, n);
    el('path', { d: 'M31 20 L104 4 L104 78 L92 78 L92 32 L43 43 L43 90 L31 90 Z' }, n);
  }
}

// Vad man lär sig (Sanna 2026-12-17: miniatyrer med "Lär dig …" presterar bättre): en gul etikett som i Kritans bok
// (miniatyr-bok.html .lar), överst till höger om cirkeln, över strimmans kant. Den går fram till x ca 700, så att hjälten får plats.
function larEtikett(g, lar) {
  const m = el('g', { transform: 'rotate(-4 470 72)', filter: 'url(#mi-skugga)' }, g), r = el('rect', {}, m);
  const x0 = 270, t = text(lar, x0 + 30, 92, 54, 400, '#3A2414', m, { 'text-anchor': 'start' }), w = t.getComputedTextLength();   // texten på sin plats direkt: ą och ę får svansen ritad där bokstaven står (2027-01-01, förut hamnade den vid x 0)
  Object.entries({ x: x0, y: 34, width: w + 60, height: 78, rx: 39, fill: '#FFD43B', stroke: '#fff', 'stroke-width': 7 }).forEach(([k, v]) => r.setAttribute(k, v));
}

// Platsen som ett utbytbart klistermärke (Kritans resa, Sanna 2026-12-22: "savannen in a badge that can be swapped out for different
// videos"): titeln är alltid "Resa / till" och bara märkets ord och färg byts. En kritfärgad skylt med vit kant, över strimmans kant.
function platsMarke(g, { ord, farg }) {
  const m = el('g', { transform: 'translate(262 574) rotate(-7)', filter: 'url(#mi-skugga)' }, g), r = el('g', {}, m);
  const t = text(ord, 0, 33, 104, 400, ljushet(farg) > 0.4 ? MORK_TEXT : '#fff', m), w = Math.max(300, t.getComputedTextLength() + 72);
  el('rect', { x: -w / 2 - 11, y: -77, width: w + 22, height: 154, rx: 50, fill: '#fff' }, r);
  el('rect', { x: -w / 2, y: -66, width: w, height: 132, rx: 40, fill: farg, filter: 'url(#mi-vax-latt)' }, r);
}

async function strimma(parent, { farg, titel, kanal = '', cirkel = [], jul = null, abc = null, etikett = '', del = '', sang = false, cirkelHoger = false, lar = '', plats = null }) {
  if (jul) cirkel = [];
  const svg = parent.ownerSVGElement; defs(svg);
  await document.fonts.load('600 100px Fredoka', titel.join(' ') + (plats?.ord || '') + kanal + etikett + lar + '0123456789 min');
  const vb = svg.viewBox.baseVal, box = svg.getBoundingClientRect(), k = Math.max(box.width / vb.width, box.height / vb.height), w = box.width / k, h = box.height / k;
  const g = el('g', { transform: `translate(${(vb.width - w) / 2} ${(vb.height - h) / 2}) scale(${w / 1280})` }, parent);
  const ljus = ljushet(farg) > 0.4, fg = ljus ? MORK_TEXT : '#fff';   // ljusa färger (gult, vitt, rosa) får mörk text
  // strimman: vit kant, färgen och kritstrukturen ovanpå (soft-light, gråskala: fungerar för alla färger); saxad kant och mjuk skugga mot bilden
  const s = el('g', { filter: 'url(#mi-sax)' }, el('g', { filter: 'url(#mi-skugga)' }, g));
  el('path', { d: STRIMMA, fill: '#fff', stroke: '#fff', 'stroke-width': 28, 'stroke-linejoin': 'round' }, s);
  el('path', { d: STRIMMA, fill: farg }, s);
  if (!svg.querySelector('#mi-klipp')) el('path', { d: STRIMMA }, el('clipPath', { id: 'mi-klipp' }, svg.querySelector('defs')));
  el('image', { href: TEXTUR, x: -40, y: -40, width: 620, height: 820, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#mi-klipp)', style: 'mix-blend-mode:soft-light' }, s);

  // cirkeln: stor och gul, mitten nära hörnet så att bildkanten klipper den
  // cirkelHoger: uppe till höger i stället, där YouTubes "Ny"-märke inte täcker den (mix 8, Sanna 2026-12-10)
  if (cirkel.length) {
    const [x, y, r] = cirkelHoger ? [1184, 92, 120] : [104, 96, 120], c = el('g', { transform: `rotate(-8 ${x} ${y})` }, el('g', { filter: 'url(#mi-skugga)' }, g));
    el('circle', { cx: x, cy: y, r: r + 12, fill: '#fff' }, c);
    el('circle', { cx: x, cy: y, r, fill: ljus ? '#fdfbf4' : GUL, filter: 'url(#mi-vax)' }, c);   // på en ljus strimma blir cirkeln vit
    if (cirkel.length === 1) text(cirkel[0], x, y + r * 0.36, r * 1.02, r * 1.5, MORK_TEXT, c);
    else { text(cirkel[0], x + 6, y + 22, r * 0.86, r * 1.3, MORK_TEXT, c); text(cirkel[1], x + 6, y + 72, r * 0.4, r, MORK_TEXT, c); }
  }

  // titeln och kanalnamnet, lutade som strimmans kant (med cirkelHoger lite högre upp, där cirkeln annars står)
  const t = el('g', { transform: `translate(0 ${jul ? 36 : cirkelHoger ? -56 : 0}) rotate(-7 222 453)`, filter: ljus ? '' : 'url(#mi-skugga-text)' }, g);
  if (abc) {
    abcKloss(g, farg, abc.bokstav);
    text(titel[0], 222, 590, 64, 330, fg, t);   // "Kritans" mindre, "ABC" stort: seriens namn läses i 168 px
    if (titel[1]) text(titel[1], 222, 686, 112, 320, fg, t);
  } else if (titel.length === 3) {   // tre rader, alla stora: för långa titlar som annars blir små på andra raden (Sanna 2026-11-13)
    text(titel[0], 222, 352, 132, 370, fg, t);
    text(titel[1], 222, 476, 132, 350, fg, t);
    text(titel[2], 222, 600, 132, 330, fg, t);
  } else if (etikett) {   // "Mix" stort som titel, temat mindre under (mix 6 och 7, Sanna 2026-12-02: en gul etikett tävlade med cirkeln)
    text(etikett, 222, 414, 200, 380, fg, t);
    text(titel[0], 222, 522, 104, 350, fg, t);
    text(titel[1], 222, 622, 104, 340, fg, t);
  } else if (plats) {   // Kritans resa: två korta rader, platsen i märket under
    text(titel[0], 222, 354, 158, 370, fg, t);
    text(titel[1], 222, 474, 124, 333, fg, t);
  } else {
    text(titel[0], 222, 394, 172, 370, fg, t);
    if (titel[1]) text(titel[1], 222, 512, 110, 333, fg, t);   // en rad: "Julmix"
  }
  if (kanal) text(kanal, 196, 664, 40, 300, fg, g, { opacity: 0.95, transform: 'rotate(-7 196 664)' });
  if (jul) julpynt(g, jul.lucka);
  if (del) delMarke(cirkelHoger ? el('g', { transform: 'translate(0 -40)' }, g) : g, del);
  if (sang) notMarke(g, ljus);
  if (plats) platsMarke(g, plats);
  if (lar) larEtikett(g, lar);
  return g;
}

// Pinterest-pinnen (Tiny Crayon TV, 2026-12-24; verktyg/pin.html): färgstrimmans delar i en stående 1000×1500-ruta, så att pinnen
// och YouTube-miniatyren känns igen som samma kanal. Hjälten överst, bandet i avsnittets färg nederst med sned överkant,
// en gul etikett med åldern på kanten, titeln på två rader med en mindre rad under, cirkeln med längden uppe till vänster
// och "Tiny Crayon TV on YouTube" nederst. Bilden är hjältebilden (1280×720):
// hjalte = [skala, x i bilden som hamnar mitt i pinnen, pinnens y för bildens överkant]. Bakom ligger samma bild suddig, som fyller luckor.
const BAND = 'M-40 940 L1040 812 V1540 H-40 Z';
async function pin(svg, { bild, hjalte = [1.3, 870, 0], farg, titel, under = '', etikett = 'For toddlers, ages 1–4', cirkel = [], kanal = 'Tiny Crayon TV on YouTube' }) {
  defs(svg);
  await document.fonts.load('600 100px Fredoka', titel.join(' ') + under + etikett + kanal + '0123456789 min');
  const [s, cx, y0] = hjalte, ljus = ljushet(farg) > 0.4, fg = ljus ? MORK_TEXT : '#fff';
  el('image', { href: bild, x: -80, y: -80, width: 1160, height: 1160, preserveAspectRatio: 'none', style: 'filter:blur(40px)' }, svg);
  const x0 = Math.min(0, Math.max(1000 - 1280 * s, 500 - cx * s));   // aldrig en lucka i sidan
  el('image', { href: bild, x: x0, y: y0, width: 1280 * s, height: 720 * s }, svg);
  if (y0 > 0) el('image', { href: bild, width: 1280, height: 720 },   // bilden flyttad ner: de översta raderna (väggen) dras ut över luckan
    el('svg', { x: x0, y: 0, width: 1280 * s, height: y0 + 2, viewBox: '0 0 1280 6', preserveAspectRatio: 'none' }, svg));
  const b = el('g', { filter: 'url(#mi-sax)' }, el('g', { filter: 'url(#mi-skugga)' }, svg));
  el('path', { d: BAND, fill: '#fff', stroke: '#fff', 'stroke-width': 28, 'stroke-linejoin': 'round' }, b);
  el('path', { d: BAND, fill: farg }, b);
  el('path', { d: BAND }, el('clipPath', { id: 'mi-klipp-pin' }, svg.querySelector('defs')));
  el('image', { href: TEXTUR, x: -40, y: 780, width: 1080, height: 760, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#mi-klipp-pin)', style: 'mix-blend-mode:soft-light' }, b);
  if (cirkel.length) {   // som i strimman: stor och gul, klippt av hörnet
    const [x, y, r] = [128, 120, 150], c = el('g', { transform: `rotate(-8 ${x} ${y})` }, el('g', { filter: 'url(#mi-skugga)' }, svg));
    el('circle', { cx: x, cy: y, r: r + 14, fill: '#fff' }, c);
    el('circle', { cx: x, cy: y, r, fill: GUL, filter: 'url(#mi-vax)' }, c);
    text(cirkel[0], x + 6, y + 28, r * 0.86, r * 1.3, MORK_TEXT, c); text(cirkel[1], x + 6, y + 90, r * 0.4, r, MORK_TEXT, c);
  }
  // titeln (förälderns sökord) på två rader och en mindre rad under som säger vad just den här videon är
  const t = el('g', { transform: 'rotate(-7 500 1180)', filter: ljus ? '' : 'url(#mi-skugga-text)' }, svg);
  text(titel[0], 500, 1082, 150, 860, fg, t);
  if (titel[1]) text(titel[1], 500, 1226, 150, 840, fg, t);
  if (under) text(under, 500, 1322, 72, 780, fg, t, { opacity: 0.95 });
  if (etikett) {   // åldern, på bandets kant och lutad som kanten (Sanna 2026-12-24: åldersgruppen ska synas); vit på ett ljust band
    const m = el('g', { transform: 'rotate(-7 500 876)', filter: 'url(#mi-skugga)' }, svg), r = el('rect', {}, m);
    const w = text(etikett, 500, 897, 60, 700, '#3A2414', m).getComputedTextLength() + 84;
    Object.entries({ x: 500 - w / 2, y: 828, width: w, height: 96, rx: 48, fill: ljus ? '#fdfbf4' : '#FFD43B', stroke: '#fff', 'stroke-width': 8 }).forEach(([k, v]) => r.setAttribute(k, v));
  }
  if (kanal) {   // var videon finns, med en liten spela-knapp: pinnen sparas vidare utan kontots namn, och knappen säger att det är en video
    const f = el('g', { opacity: 0.95 }, svg), w = text(kanal, 530, 1452, 50, 760, fg, f).getComputedTextLength(), x = 530 - w / 2 - 48;
    el('circle', { cx: x, cy: 1434, r: 27, fill: fg }, f);
    el('path', { d: `M${x - 8} ${1434 - 13} L${x + 14} 1434 L${x - 8} ${1434 + 13} Z`, fill: farg }, f);
  }
}

// Pinnens andra stil, "sagoboksidan" (prov 2026-12-24, verktyg/pin.html ?stil=b). För föräldern som söker lugn skärmtid, rutiner och
// saker att göra: där är flödet dämpat och redaktionellt (ljust papper, serif, korta listor) och ser inte ut som YouTube-miniatyrer.
// Samma innehåll som pin(), men rubriken talar till föräldern: åldersetiketten överst, rubrik på två rader (raden `accent` kursiv i
// avsnittets färg), bilden som en inklistrad boksida med längden i den gula cirkeln, tre korta rader om vad som händer i videon
// och "Tiny Crayon TV on YouTube" nederst. b = { rubrik: [rad, rad], punkter: [tre rader], utsnitt: [mitt x, mitt y, bredd] i bilden (1280×720), standard hela höjden }.
// Cirkeln sitter på bildens vänstra hörn, där hjältebilderna är tomma (som i stil A); hoger: true flyttar den när något viktigt ligger där.
const BLACK = '#2E2A26', PAPPER = '#FBF3E4';
const blanda = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
async function pinB(svg, { bild, farg, b: { rubrik, punkter = [], utsnitt = [640, 360, 1196], hoger = false }, etikett = 'For toddlers, ages 1–4', cirkel = [], kanal = 'Tiny Crayon TV on YouTube' }) {
  defs(svg);
  if (!svg.querySelector('#mi-korn')) svg.querySelector('defs').insertAdjacentHTML('beforeend', `
    <filter id="mi-korn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.32  0 0 0 0 0.2  0 0 0 1.1 -0.5"/></filter>
    <radialGradient id="mi-ljus" cx="50%" cy="40%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#C39A5E" stop-opacity=".11"/></radialGradient>
    <filter id="mi-skugga-kort" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#5A3A1A" flood-opacity=".2"/><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#5A3A1A" flood-opacity=".22"/></filter>`);
  const alltext = rubrik.join(' ') + punkter.join(' ') + etikett + kanal + '0123456789 min';
  await Promise.all(['600 100px Fredoka', '500 100px Fredoka', '600 100px Fraunces', 'italic 600 100px Fraunces'].map(f => document.fonts.load(f, alltext)));
  const ton = ljushet(farg) > 0.22 ? blanda(farg, '#000000', 0.22) : farg;   // ljusa färger mörkare, så att de går att läsa på papperet
  // papperet: ljusare i mitten, varmare ut mot kanterna, med korn
  el('rect', { width: 1000, height: 1500, fill: PAPPER }, svg);
  el('rect', { width: 1000, height: 1500, fill: 'url(#mi-ljus)' }, svg);
  el('rect', { width: 1000, height: 1500, filter: 'url(#mi-korn)', style: 'mix-blend-mode:multiply' }, svg);
  el('image', { href: TEXTUR, width: 1000, height: 1500, preserveAspectRatio: 'xMidYMid slice', opacity: 0.35, style: 'mix-blend-mode:soft-light' }, svg);
  if (etikett) {
    const m = el('g', { transform: 'rotate(-2 500 100)', filter: 'url(#mi-skugga)' }, svg), r = el('rect', {}, m);
    const w = text(etikett, 500, 112, 44, 700, '#3A2414', m).getComputedTextLength() + 68;
    Object.entries({ x: 500 - w / 2, y: 60, width: w, height: 74, rx: 37, fill: '#FFD43B', stroke: '#fff', 'stroke-width': 7 }).forEach(([k, v]) => r.setAttribute(k, v));
  }
  // rubriken: första raden mindre, andra raden stor, kursiv och i färg, med ett kritstreck under
  const serif = { 'font-family': 'Fraunces', style: 'font-variation-settings:"SOFT" 100,"WONK" 0;letter-spacing:-0.012em' };
  text(rubrik[0], 500, 250, 96, 860, BLACK, svg, serif);
  const w2 = Math.min(text(rubrik[1], 500, 382, 130, 850, ton, svg, { ...serif, 'font-style': 'italic' }).getBBox().width * 0.6, 520);
  el('path', { d: `M${500 - w2 / 2} 426 q${w2 * 0.27} -15 ${w2 * 0.52} -5 t${w2 * 0.48} -3`, fill: 'none', stroke: ton, 'stroke-width': 11, 'stroke-linecap': 'round', opacity: 0.8, filter: 'url(#mi-vax-latt)' }, svg);
  // bilden: en vit boksida, lite sned, med ett tonat blad bakom
  el('rect', { x: 62, y: 482, width: 876, height: 540, rx: 44, fill: blanda(farg, PAPPER, 0.62), transform: 'rotate(2.6 500 752)', filter: 'url(#mi-skugga-kort)' }, svg);
  const k = el('g', { transform: 'rotate(-2 500 752)' }, svg);
  el('rect', { x: 62, y: 482, width: 876, height: 540, rx: 44, fill: '#fff', filter: 'url(#mi-skugga-kort)' }, k);
  el('rect', { x: 78, y: 498, width: 844, height: 508, rx: 30 }, el('clipPath', { id: 'mi-klipp-kort' }, svg.querySelector('defs')));
  const [ux, uy, ub] = utsnitt, uh = ub * 508 / 844;   // utsnittet ur bilden, räknat i en 1280×720-ruta: [mitt x, mitt y, bredd]
  el('image', { href: bild, width: 1280, height: 720, preserveAspectRatio: 'none' }, el('svg', { x: 78, y: 498, width: 844, height: 508,
    viewBox: `${Math.min(1280 - ub, Math.max(0, ux - ub / 2))} ${Math.min(720 - uh, Math.max(0, uy - uh / 2))} ${ub} ${uh}` }, el('g', { 'clip-path': 'url(#mi-klipp-kort)' }, k)));   // klippet på en egen grupp: på den inre svg:n räknas det i bildens mått
  if (cirkel.length) {
    const [x, y, r] = [hoger ? 884 : 116, 530, 96], c = el('g', { transform: `rotate(${hoger ? 8 : -8} ${x} ${y})` }, el('g', { filter: 'url(#mi-skugga)' }, svg));
    el('circle', { cx: x, cy: y, r: r + 10, fill: '#fff' }, c);
    el('circle', { cx: x, cy: y, r, fill: GUL, filter: 'url(#mi-vax)' }, c);
    text(cirkel[0], x + 3, y + 18, r * 0.86, r * 1.3, MORK_TEXT, c); text(cirkel[1], x + 3, y + 58, r * 0.4, r, MORK_TEXT, c);
  }
  // tre korta rader med kritbockar, hela blocket mitt i pinnen
  const rader = punkter.map((rad, i) => text(rad, 0, 1150 + i * 88, 56, 700, BLACK, svg, { 'text-anchor': 'start', 'font-weight': 500 }));
  const x0 = Math.max(90, 500 - (86 + Math.max(...rader.map(t => t.getComputedTextLength()))) / 2);
  rader.forEach((t, i) => {
    const y = 1150 + i * 88;
    t.setAttribute('x', x0 + 86);
    el('path', { d: `M${x0} ${y - 22} q10 8 20 22 q12 -26 38 -48`, fill: 'none', stroke: ton, 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', filter: 'url(#mi-vax-latt)' }, svg);
  });
  if (kanal) {
    el('path', { d: 'M360 1374 q70 -8 140 0 t140 -2', fill: 'none', stroke: ton, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.35, filter: 'url(#mi-vax-latt)' }, svg);
    const f = el('g', { opacity: 0.9 }, svg), w = text(kanal, 528, 1444, 44, 760, BLACK, f).getComputedTextLength(), x = 528 - w / 2 - 42;
    el('circle', { cx: x, cy: 1429, r: 24, fill: ton }, f);
    el('path', { d: `M${x - 7} ${1429 - 11} L${x + 12} 1429 L${x - 7} ${1429 + 11} Z`, fill: PAPPER }, f);
  }
}

window.miniatyr = { strimma, STRIMMA, pin, pinB };
})();
