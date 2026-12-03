// Dansmärket uppe till höger (storyboard-v3 bild 24–28), samma märke som Lila (008 scener/dansmarke.js), Röda och Orange: slås upp på radens
// första ord (här: bildens klipp), visar rörelsen i takt och dras av när raden slutar. Ingen text, inga pilar. Skivan i klistermärkenas
// ljusa guld. Symbolerna för 070: simtag (två tassar), hopp, en bubbla som växer och klapp (två tassar som möts)
// (huka, snurra och vicka finns kvar i markMotiv men används inte i nya sången). Använder takt/klm/ease ur scen.js.
// storyboard-v3: ett märke per rad (bild 24–28); det sista sitter kvar in i kritsvepet efter scenen
// v4: ett märke per rad, slås upp på bildens klipp eller radens första ord (sångtid)
const DMARKE = [[104.65, 106.45, 'simma'], [106.45, 108.35, 'bubbla'], [108.35, 110.15, 'hoppa'], [110.15, 112.6, 'simma'], [112.6, 114.0, 'bubbla'], [114.0, 114.75, 'hoppa'],
  [114.75, 116.7, 'klappa'], [116.7, 118.2, 'bubbla'], [118.2, 120.5, 'hoppa']];
const MBRUN = '#8A5A3B', MTURK = '#33CBBC', MX = 1735, MY = 160, MR = 104, MFALL = 0.18;
function slagUpp(q) {
  let dy = 0, rot = 0, sx = 1, sy = 1;
  if (q < 0) { const k = klm(1 + q / MFALL); dy = -46 * (1 - k * k); rot += 10 * (1 - k); sx = sy = 1.15 - 0.15 * k; }
  else { const s = Math.exp(-q * 9) * Math.cos(q * 28); sx = 1 + 0.12 * s; sy = 1 - 0.14 * s; rot += 5 * Math.exp(-q * 6) * Math.sin(q * 26); }
  return { dy, rot, sx, sy };
}
const mTass = (x, y, rx, ry, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><ellipse rx="${rx}" ry="${ry}" fill="${MBRUN}" stroke="#fff" stroke-width="5"/><ellipse cy="${ry * 0.25}" rx="${rx * 0.45}" ry="${ry * 0.32}" fill="#E9B9A4"/>${[-0.5, 0, 0.5].map(k => `<circle cx="${k * rx * 0.9}" cy="${-ry * 0.42 + Math.abs(k) * ry * 0.12}" r="${rx * 0.17}" fill="#E9B9A4"/>`).join('')}</g>`;
// en liten turkos kula med ansikte, foten i (0, 0); sx/sy trycker ihop den kring foten
const mKula = (x, y, sx = 1, sy = 1, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})"><circle cy="-28" r="28" fill="${MTURK}" stroke="#fff" stroke-width="6"/><circle cx="-9" cy="-32" r="4" fill="#2b2b2b"/><circle cx="9" cy="-32" r="4" fill="#2b2b2b"/><path d="M-6 -21Q0 -16 6 -21" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/></g>`;
const mLinje = `<path d="M-60 44H60" stroke="${MBRUN}" stroke-width="6" stroke-linecap="round"/>`;
// såpbubblan i märket: samma som i scenen (bubbla i scen.js), på guldskivan med en mörkare turkos kant så att den syns
const mBubbla = (x, y, r) => bubbla(x, y, r, 1, 0) + `<circle cx="${x}" cy="${y.toFixed(1)}" r="${(r + 1.5).toFixed(1)}" fill="none" stroke="#2BB3A5" stroke-width="3.5" opacity="0.9"/>`;
function markMotiv(typ, t) {
  const x = PULS(t), n = Math.floor(x), p = x - n, s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x));
  // simtag: en tass i taget högst upp på slaget, över en våg
  if (typ === 'simma') { const c = (1 + Math.cos(Math.PI * (x - 201))) / 2;
    return `<path d="M-62 30Q-46 18 -31 30T0 30T31 30T62 30" fill="none" stroke="${MTURK}" stroke-width="7" stroke-linecap="round"/>` + [c, 1 - c].map((h, i) => mTass((i ? 1 : -1) * (30 - 8 * h), 22 - 62 * h, 20, 26, (i ? 1 : -1) * (24 - 30 * h))).join(''); }
  // klappa: två tassar möts mitt på skivan på varje "Klappa" (KLAPP i scen.js), små streck ut där de möts
  if (typ === 'klappa') { const m = Math.max(...KLAPP.map(c => klm(1 - Math.abs(t - c) / 0.2))), o = 1 - m * m * (3 - 2 * m), sm = KLAPP.some(c => t >= c && t < c + 0.25) ? 1 : 0;
    return [-1, 1].map(sd => mTass(sd * (14 + 26 * o), 8, 20, 26, sd * (-14 + 22 * o))).join('') + (sm ? [-1, 1].map(sd => `<path d="M${sd * 8} -34L${sd * 16} -52M${sd * 26} -20L${sd * 44} -30" stroke="${MBRUN}" stroke-width="5" stroke-linecap="round"/>`).join('') : ''); }
  // huka: kulan trycks ner på slaget, ner mest på jämna slag ("ner")
  if (typ === 'huka') { const h = Math.exp(-4 * p) * (1 - Math.exp(-p * 30)); return mLinje + mKula(0, 42, 1 + 0.25 * h, 1 - 0.42 * h); }
  // hoppa: kulan hoppar, högst upp mellan slagen, landar på slaget
  if (typ === 'hoppa') { const h = Math.sin(Math.PI * p), q = klm(1 - Math.min(p, 1 - p) / 0.1); return `<ellipse cy="44" rx="${(32 - 14 * h).toFixed(1)}" ry="6" fill="${MBRUN}" opacity="0.22"/>${mLinje}${mKula(0, 42 - 46 * h, 1 + 0.14 * q, 1 - 0.14 * q)}`; }
  // bubbla: växer ett puff per slag, släpps var fjärde slag och börjar om
  if (typ === 'bubbla') { const u = ((x % 4) + 4) % 4, st = Math.floor(u) + ease(klm((u % 1) / 0.45)), r = 10 + 9 * st; return mBubbla(0, 4 - 0.4 * r, r); }
  // snurra: kulan hoppar ett steg per slag runt en liten ring, ansiktet framåt
  if (typ === 'snurra') { const steg = n + ease(klm((p - 0.15) / 0.7)), v = Math.PI / 3 * steg, h = Math.sin(Math.PI * p);
    return `<ellipse cy="30" rx="52" ry="16" fill="none" stroke="${MBRUN}" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>` + mKula(46 * Math.sin(v), 30 + 14 * Math.cos(v) - 22 * h, 0.9, 0.9); }
  // vicka: kulan vickar från sida till sida kring foten
  return `<path d="M-62 -18Q0 -70 62 -18" fill="none" stroke="#9FE3DA" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15"/>${mLinje}${mKula(7 * s, 42, 1, 1, 16 * s)}`;
}
function dansmarke(t) {
  return DMARKE.map(([a, b, typ]) => { if (t < a - MFALL || t >= b) return '';
    let { dy, rot, sx, sy } = slagUpp(t - a), sk = 1; if (t > b - 0.2) { const k = (b - t) / 0.2; sk = ease(k); rot += 12 * Math.sin((1 - k) * 9); }
    return `<g transform="translate(${MX} ${(MY + dy).toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${sk.toFixed(3)}) translate(0 ${MR}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(0 ${-MR})"><circle cx="5" cy="9" r="${MR}" fill="#0E4A46" opacity="0.28" filter="url(#dekalskugga)"/><circle r="${MR}" fill="#fff" filter="url(#ikonkant)"/><circle r="${MR - 14}" fill="#FBE7B2"/><g filter="url(#markkorn)" transform="scale(1.3)">${markMotiv(typ, t)}</g></g>`; }).join('');
}
