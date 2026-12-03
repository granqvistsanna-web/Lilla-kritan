// Dansmärket uppe till höger (008:s dansmarke.js, samma klistermärke): slås upp på radens första ord, visar rörelsen i takt och dras av
// när raden slutar. Ingen text, inga pilar. Skivan i klistermärkenas ljusa guld, i den en liten svart katt (Sanna 2026-12-02: "en liten katt").
// På "Snurra runt!" snurrar hela märket (2D-figurerna snurrar aldrig, märket får). Tiderna är sångtid (../../rader.txt).
const DMARKE = [[86.4, 89.3, 'noter'], [89.3, 91.4, 'klappa'], [91.4, 93.56, 'vinka'], [93.56, 95.54, 'klappa'], [95.54, 98.6, 'vinka'],
  [98.6, 100.6, 'klappa'], [100.6, 102.54, 'vicka'], [102.54, 104.83, 'klappa'], [104.83, 106.0, 'vinka']];   // vinka dras av före hoppet 110,7 (ny sångtid, slutade 106,4)   // Silverracet (2026-12-03): klappa och vinka, nytt märke på varje rad
const MSVART = '#2b2630', MROSA = '#E9A3B4', MPLATTA = '#ECEAE5', MLJUS = '#5E6472',   // neutral ljus platta och skiffergrå motiv (Sanna 2026-12-03 2:01 "neutral color in the stickers bg", som 012:s ljusa platta); förut kobolt platta som kontrast mot silvret, ljusa linjer och noter (Sanna 2026-12-03; förut ljust guld #FBE7B2)
      MX = 1735, MY = 160, MR = 104, MFALL = 0.18;
const klmM = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), easeM = k => (k = klmM(k), k * k * (3 - 2 * k));
function slagUpp(q) {
  let dy = 0, rot = 0, sx = 1, sy = 1;
  if (q < 0) { const k = klmM(1 + q / MFALL); dy = -46 * (1 - k * k); rot += 10 * (1 - k); sx = sy = 1.15 - 0.15 * k; }
  else { const s = Math.exp(-q * 9) * Math.cos(q * 28); sx = 1 + 0.12 * s; sy = 1 - 0.14 * s; rot += 5 * Math.exp(-q * 6) * Math.sin(q * 26); }
  return { dy, rot, sx, sy };
}
const mTass = (x, y, rx, ry, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${MSVART}" stroke="#fff" stroke-width="5"/><ellipse cy="${ry * 0.25}" rx="${rx * 0.45}" ry="${ry * 0.32}" fill="${MROSA}"/>${[-0.5, 0, 0.5].map(k => `<circle cx="${k * rx * 0.9}" cy="${-ry * 0.42 + Math.abs(k) * ry * 0.12}" r="${rx * 0.17}" fill="${MROSA}"/>`).join('')}</g>`;
const mNot = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${MLJUS}" stroke="${MLJUS}" stroke-width="7" stroke-linecap="round"><ellipse rx="14" ry="10" transform="rotate(-22)" stroke="none"/><path d="M12 -4V-64" fill="none"/><path d="M12 -64Q16 -48 34 -42" fill="none"/></g>`;
// en liten svart katt, foten i (0, 0): huvud med två spetsiga öron, krämvita ögon, rosa nos; vink = höger tass upp (0–1)
const mKatt = (vink = 0, v = 0) => `<g><g fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"><ellipse cy="-30" rx="32" ry="29"/><path d="M-30 -42L-24 -74L-6 -56Z M30 -42L24 -74L6 -56Z"/></g>
  ${vink > 0 ? `<g transform="translate(26 -22) rotate(${-30 - 90 * vink + v})"><ellipse cx="0" cy="-20" rx="9" ry="20" fill="${MSVART}" stroke="#fff" stroke-width="5"/></g>` : ''}
  <ellipse cy="-30" rx="32" ry="29" fill="${MSVART}"/><path d="M-30 -42L-24 -74L-6 -56Z M30 -42L24 -74L6 -56Z" fill="${MSVART}"/><path d="M-24 -48L-22 -64L-13 -54Z M24 -48L22 -64L13 -54Z" fill="${MROSA}"/>
  <ellipse cx="-12" cy="-34" rx="7" ry="8" fill="#FBF8F0"/><ellipse cx="12" cy="-34" rx="7" ry="8" fill="#FBF8F0"/><circle cx="-11" cy="-33" r="3.6" fill="#2a1d1a"/><circle cx="11" cy="-33" r="3.6" fill="#2a1d1a"/>
  <path d="M-3 -24L3 -24L0 -20Z" fill="${MROSA}"/><path d="M-6 -18Q0 -14 6 -18" fill="none" stroke="#efe6d2" stroke-width="2.5" stroke-linecap="round"/></g>`;
// QA 2026-12-03 design 2: de mörka tassavtrycken lästes som två ögon. Nu stora ljusa tassar (MLJUS) med blå trampdynor som möts i mitten
// med en liten stjärna på klappen, och vinkmärket är en ljus vinkande tass på en arm (i stället för kattens ansikte).
const tassLjus = (x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse cy="8" rx="30" ry="27" fill="${MLJUS}"/>${[-1, 0, 1].map(k => `<circle cx="${k * 21}" cy="${-22 + Math.abs(k) * 7}" r="12" fill="${MLJUS}"/>`).join('')}<ellipse cy="12" rx="14" ry="11" fill="${MPLATTA}" opacity="0.5"/>${[-1, 0, 1].map(k => `<circle cx="${k * 21}" cy="${-22 + Math.abs(k) * 7}" r="5.5" fill="${MPLATTA}" opacity="0.5"/>`).join('')}</g>`;   // handflata och tre tår som sticker ut, blå trampdynor
const mLinje = `<path d="M-60 44H60" stroke="${MLJUS}" stroke-width="6" stroke-linecap="round"/>`;
function markMotiv(typ, t) {
  const x = takt(t), n = Math.floor(x), p = x - n, s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), sm = Math.sin(Math.PI * x);
  if (typ === 'stampa') { const h = Math.sin(Math.PI * p) ** 2; return `<path d="M-46 36H46" stroke="${MLJUS}" stroke-width="7" stroke-linecap="round"/>` + mTass((n & 1 ? 1 : -1) * 18 * h, 18 - 34 * h, 26, 17, (n & 1 ? 1 : -1) * 10 * h); }   // en fot lyfts och stampar ner på slaget
  if (typ === 'vicka') return `${mLinje}<g transform="translate(${10 * s} 42) rotate(${12 * s} 0 -30) scale(0.95)">${mKatt()}</g>`;
  if (typ === 'hoppa') { const h = Math.sin(Math.PI * p), q = klmM(1 - Math.min(p, 1 - p) / 0.1); return `<ellipse cy="44" rx="${32 - 14 * h}" ry="6" fill="#101640" opacity="0.3"/>${mLinje}<g transform="translate(0 ${42 - 46 * h}) scale(${1 + 0.14 * q} ${1 - 0.14 * q})">${mKatt()}</g>`; }
  if (typ === 'klappa') {   // tassarna möts mitt i märket på slaget, en liten stjärna där de möts
    const g = 2 + 10 * Math.sin(Math.PI * p) ** 1.2, st = Math.max(0, 1 - Math.min(p, 1 - p) / 0.18);
    return tassLjus(-g - 28, 8, 0.92, 14) + tassLjus(g + 28, 8, 0.92, -14) + (st > 0.02 ? `<path d="${stjFyra(16)}" fill="#FFE08A" transform="translate(0 -46) scale(${(0.4 + 0.6 * st).toFixed(2)})" opacity="${st.toFixed(2)}"/>` : ''); }
  if (typ === 'vinka') {   // en ljus tass på en arm som vinkar lugnt i takt (sinus, längst ut på slaget), två små rörelsestreck
    const v = 20 * Math.sin(Math.PI * (x - 0.5));
    return `<g transform="rotate(${v.toFixed(1)} 0 54)"><path d="M0 56L0 24" stroke="${MLJUS}" stroke-width="30" stroke-linecap="round"/>${tassLjus(0, -6, 1.05)}</g>`
      + [-1, 1].map(k => `<path d="M${k * 46} -40Q${k * 58} -14 ${k * 46} 12" fill="none" stroke="${MLJUS}" stroke-width="5" stroke-linecap="round" opacity="${(0.35 + 0.45 * Math.max(0, k * v / 20)).toFixed(2)}"/>`).join(''); }
  if (typ === 'snurra') return `${mLinje}<g transform="translate(0 42) scale(0.95)">${mKatt()}</g>`;
  return mNot(-22, 30 - 6 * sm, 0.85) + mNot(26, 22 + 6 * sm, 0.7);
}
function dansmarke(t) {
  return DMARKE.map(([a, b, typ]) => { if (t < a - MFALL || t >= b || (typ === 'noter' && OFF > 10)) return '';   // efter hoppet 110,7 (OFF 22,1): inget noter-märke mitt i raden, klappa slås upp på sin rad
    let { dy, rot, sx, sy } = slagUpp(t - a), sk = 1; if (t > b - 0.2) { const k = (b - t) / 0.2; sk = easeM(k); rot += 12 * Math.sin((1 - k) * 9); }
    if (typ === 'snurra') rot += 360 * easeM((t - a - 0.15) / 1.3);   // ett helt varv på "Snurra runt!"
    return `<g transform="translate(${MX} ${MY + dy}) rotate(${rot}) scale(${sk}) translate(0 ${MR}) scale(${sx} ${sy}) translate(0 ${-MR})"><circle cx="5" cy="9" r="${MR}" fill="#101640" opacity="0.28" filter="url(#dekalskugga)"/><circle r="${MR}" fill="#fff" filter="url(#ikonkant)"/><circle r="${MR - 14}" fill="${MPLATTA}"/><g filter="url(#markkorn)" transform="scale(1.3)">${markMotiv(typ, t)}</g></g>`; }).join('');
}
