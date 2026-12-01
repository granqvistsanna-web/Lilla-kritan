// Dansmärket i övre högra hörnet, samma som i röda (013 symbol) och orange sången (006 v2): slås upp på radens första ord, visar
// rörelsen i takt och dras av när raden slutar. Ingen text, inga pilar. Skivan i klistermärkenas ljusa guld, hunden hoppar och gungar.
const DMARKE = [[141.2, 142.6, 'noter'], [142.6, 144.7, 'trampa'], [144.7, 146.8, 'gunga'], [146.8, 148.4, 'klappa'], [148.4, 151.2, 'hoppa'], [151.2, 159.5, 'noter'],
  [159.5, 161.5, 'trampa'], [161.5, 163.6, 'gunga'], [163.6, 165.3, 'klappa'], [165.3, 168.5, 'hoppa']];
const MBRUN = '#8A5A3B', MX = 1735, MY = 160, MR = 104, MFALL = 0.18;
function slagUpp(q) {
  let dy = 0, rot = 0, sx = 1, sy = 1;
  if (q < 0) { const k = klm(1 + q / MFALL); dy = -46 * (1 - k * k); rot += 10 * (1 - k); sx = sy = 1.15 - 0.15 * k; }
  else { const s = Math.exp(-q * 9) * Math.cos(q * 28); sx = 1 + 0.12 * s; sy = 1 - 0.14 * s; rot += 5 * Math.exp(-q * 6) * Math.sin(q * 26); }
  return { dy, rot, sx, sy };
}
const mTass = (x, y, rx, ry, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${MBRUN}" stroke="#fff" stroke-width="5"/><ellipse cy="${ry * 0.25}" rx="${rx * 0.45}" ry="${ry * 0.32}" fill="#E9B9A4"/>${[-0.5, 0, 0.5].map(k => `<circle cx="${k * rx * 0.9}" cy="${-ry * 0.42 + Math.abs(k) * ry * 0.12}" r="${rx * 0.17}" fill="#E9B9A4"/>`).join('')}</g>`;
const mNot = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#7A38BE" stroke="#7A38BE" stroke-width="7" stroke-linecap="round"><ellipse rx="14" ry="10" transform="rotate(-22)" stroke="none"/><path d="M12 -4V-64" fill="none"/><path d="M12 -64Q16 -48 34 -42" fill="none"/></g>`;
// en liten hund med lila hjälm, foten i (0, 0)
const mHund = `<g><g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"><ellipse cy="-30" rx="32" ry="30"/><path d="M-30 -42A30 26 0 0 1 30 -42Z"/><ellipse cx="-30" cy="-30" rx="9" ry="17"/><ellipse cx="30" cy="-30" rx="9" ry="17"/></g><ellipse cy="-30" rx="32" ry="30" fill="#EBA540"/><ellipse cx="-30" cy="-30" rx="9" ry="17" fill="#8A5428"/><ellipse cx="30" cy="-30" rx="9" ry="17" fill="#8A5428"/><path d="M-30 -42A30 26 0 0 1 30 -42Q0 -50 -30 -42Z" fill="#9D5BD0"/><path d="M0 -62V-54M-14 -59L-10 -52M14 -59L10 -52" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/><circle cx="-11" cy="-34" r="4" fill="#2b2b2b"/><circle cx="11" cy="-34" r="4" fill="#2b2b2b"/><ellipse cy="-26" rx="9" ry="7" fill="#F6E7CC"/><ellipse cy="-28" rx="4" ry="3" fill="#2b2b2b"/><path d="M-5 -22Q0 -18 5 -22" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/></g>`;
const mLinje = `<path d="M-60 44H60" stroke="${MBRUN}" stroke-width="6" stroke-linecap="round"/>`;
function markMotiv(typ, t) {
  const x = takt(t), n = Math.floor(x), p = x - n, s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), sm = Math.sin(Math.PI * x);
  if (typ === 'trampa') { const h = Math.sin(Math.PI * p) ** 2; return `<path d="M-46 36H46" stroke="${MBRUN}" stroke-width="7" stroke-linecap="round"/>` + mTass((n & 1 ? 1 : -1) * 18 * h, 18 - 34 * h, 26, 17, (n & 1 ? 1 : -1) * 10 * h); }   // en fot lyfts och sätts ner på slaget
  if (typ === 'gunga') return `<path d="M-62 -18Q0 -70 62 -18" fill="none" stroke="#C9A6E8" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15"/>${mLinje}<g transform="translate(${7 * s} 42) rotate(${14 * s}) scale(0.92)">${mHund}</g>`;
  if (typ === 'hoppa') { const h = Math.sin(Math.PI * p), q = klm(1 - Math.min(p, 1 - p) / 0.1); return `<ellipse cy="44" rx="${32 - 14 * h}" ry="6" fill="#4a2a6a" opacity="0.22"/>${mLinje}<g transform="translate(0 ${42 - 46 * h}) scale(${1 + 0.14 * q} ${1 - 0.14 * q})">${mHund}</g>`; }
  if (typ === 'klappa') { const g = 8 + 30 * Math.sin(Math.PI * p) ** 1.2; return mTass(-g - 14, 0, 20, 30, 12) + mTass(g + 14, 0, 20, 30, -12); }
  return mNot(-22, 30 - 6 * sm, 0.85) + mNot(26, 22 + 6 * sm, 0.7);
}
function dansmarke(t) {
  return DMARKE.map(([a, b, typ]) => { if (t < a - MFALL || t >= b) return '';
    let { dy, rot, sx, sy } = slagUpp(t - a), sk = 1; if (t > b - 0.2) { const k = (b - t) / 0.2; sk = ease(k); rot += 12 * Math.sin((1 - k) * 9); }
    return `<g transform="translate(${MX} ${MY + dy}) rotate(${rot}) scale(${sk}) translate(0 ${MR}) scale(${sx} ${sy}) translate(0 ${-MR})"><circle cx="5" cy="9" r="${MR}" fill="#3a1d5c" opacity="0.28" filter="url(#dekalskugga)"/><circle r="${MR}" fill="#fff" filter="url(#ikonkant)"/><circle r="${MR - 14}" fill="#FBE7B2"/><g filter="url(#markkorn)" transform="scale(1.3)">${markMotiv(typ, t)}</g></g>`; }).join('');
}
