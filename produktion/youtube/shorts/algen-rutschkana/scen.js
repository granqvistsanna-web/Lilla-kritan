// Körs inne i algen-ella/premium/uttryck.html?rorelse=rutschkana (läggs in av render.mjs): stående bild, benvitt papper, skuggor.
// Filmtid → riggens tid T. Riggen och rörelsen är orörda, här finns bara pausen på stegen, ansiktena och kameran.
{ const $ = s => document.querySelector(s), svg = $('svg'), NS = 'http://www.w3.org/2000/svg', L = LEK, fig = $('#figurer > g');
  const e = (t, a, b) => mjuk(kl(0, 1, (t - a) / (b - a))), stund2 = (t, a, b, d = 0.2) => e(t, a, a + d) * (1 - e(t, b - d, b));
  const TID = [[0, 1.7], [4, 3.9], [7.9, 3.9], [11, 6.1], [13.6, 8.7], [16.6, 11.69], [24.5, 11.69]], OM = 24.5;   // OM: klipp till toppen, en gång till
  const rigT = t => { if (t >= OM) return Math.min(11.69, 8.3 + t - OM); const i = Math.min(TID.length - 2, TID.findIndex(([a], j) => t < (TID[j + 1]?.[0] ?? 1e9))), [a, A] = TID[i], [b, B] = TID[i + 1]; return A + (B - A) * kl(0, 1, (t - a) / (b - a)); };

  document.body.style.cssText = 'margin:0;display:block;overflow:hidden;background:#FAF8F2';
  svg.style.cssText = 'display:block;width:1080px;height:1920px;position:relative';
  document.body.insertAdjacentHTML('afterbegin', '<div style="position:absolute;inset:0;background:url(/verktyg/papper-textur.png) 0 0/1920px;opacity:.3;mix-blend-mode:soft-light"></div>');
  svg.querySelector(':scope > rect').remove(); $('#etiketter').remove(); $('#scen > rect').remove(); fig.querySelector('.skugga').style.display = 'none';
  // Skuggorna: varm brun, ljuset uppe till vänster. Mark = mjuka ovaler på papperet, kast = pappersskuggan snett ner till höger.
  const MORK = '#6B4A30', hela = `<image href="/assets/rekvisita/rutschkana-gul-v2/cut/rutschkana-gul-v2.png" width="1863" height="1158" transform="translate(${L.x + L.bredd * L.K} ${L.golv - L.fot * L.K}) scale(${-L.K} ${L.K})"/>`;
  const X = x => L.x + (L.bredd - x) * L.K, oval = (x, rx, ry, o, id = '') => `<ellipse ${id} cx="${x}" cy="${L.golv + 5}" rx="${rx}" ry="${ry}" fill="${MORK}" opacity="${o}" filter="url(#mjuk)"/>`;
  $('defs').insertAdjacentHTML('beforeend', `<filter id="mjuk" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="11 6"/></filter>
    <filter id="kast" x="-10%" y="-10%" width="130%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="11"/><feOffset dx="16" dy="18"/><feComponentTransfer result="s"><feFuncA type="linear" slope="0.2"/></feComponentTransfer><feFlood flood-color="${MORK}"/><feComposite in2="s" operator="in"/></filter>
    <filter id="kastfig" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="9" dy="11" stdDeviation="7" flood-color="${MORK}" flood-opacity="0.26"/></filter>`);
  $('#scen').insertAdjacentHTML('afterbegin', `<g filter="url(#kast)">${hela}</g>${oval(X(L.mitt) + 14, 175, 17, 0.3)}${oval(X(300) + 14, 215, 17, 0.3)}<g>${oval(0, 150, 15, 1, 'id="algskugga"')}</g>`);
  $('#figurer').insertAdjacentHTML('beforebegin', '<g id="figkast" filter="url(#kastfig)"></g>'); $('#figkast').append($('#figurer'));

  const plats = T => { const p = rutschSlinga(T)[1], [dx, dy, v] = rutschSlinga.flytt(T); return [L.start + dx, L.golv - L.S * (p.golv[0] + L.R) + dy, v, dx, dy, p.golv[0]]; };
  const kam = t => { if (t >= 22 && t < OM) return [L.x + 640, 660, 1440];   // helbild: hela rutschkanan
    const lo = t >= OM ? OM : 0, hi = t >= OM ? 99 : 22; let x = 0, y = 0; for (let i = 0; i < 15; i++) { const q = plats(rigT(kl(lo, hi, t + (i - 7) * 0.1))); x += q[0] / 15; y += q[1] / 15; }
    return t >= 5.4 && t < 7.9 ? [x + 4, y - 8, 470] : [x + 24, y + 36, 600]; };   // nejet: ett rakt klipp närmare

  window.LANGD = 28.5;
  window.bild = t => { const T = rigT(t); let [f, p] = ROR.rutschkana(T);
    const byt = (u, k) => { if (k > 0) f = { ...blanda(f, u, k), armar: f.armar, luta: f.luta, strack: f.strack }; };
    if (t < 9) byt({ ...param('glad'), titt: [0, 0] }, stund2(t, 3.9, 5.4));
    byt('skeptisk', stund2(t, 5.3, 6.95));
    if (t > 5.9 && t < 7.1) [f, p] = skakaHuvud(f, p, t - 5.9, 1.2, 1.5);
    byt('fnissig', stund2(t, 6.9, 7.9)); byt('jatteglad', stund2(t, 19.9, 23.9)); if (t > OM) byt('jatteglad', e(t, 27.6, 27.8));
    const andas = 0.008 * Math.sin(2 * Math.PI * t / 2.6) * (stund2(t, 4, 7.9, 0.4) + stund2(t, 16.6, OM, 0.4)), skratt = 0.014 * Math.sin(2 * Math.PI * 3 * t) * (stund2(t, 7, 7.8) + stund2(t, 20, 21.6, 0.4));
    p = { ...p, strack: p.strack + andas + skratt };
    f = blinka(f, t); rita(fig, f, p);
    const [px, py, v, dx, dy, H] = plats(T), y0 = L.golv - L.S * (H + L.R);
    fig.setAttribute('transform', `translate(${dx} ${dy}) rotate(${v} ${L.start} ${y0}) translate(${L.start} ${L.golv}) scale(${L.S}) translate(-512 ${-FOTTER})`);
    const hojd = kl(0, 1, (L.golv - L.S * L.R - py) / 480), sk = $('#algskugga'); sk.setAttribute('cx', px + 16 + 40 * hojd); sk.setAttribute('opacity', 0.3 - 0.2 * hojd); sk.setAttribute('rx', 150 - 40 * hojd);
    const [cx, cy, B] = kam(t), HB = B * 16 / 9; svg.setAttribute('viewBox', `${cx - B / 2} ${Math.min(cy - HB * 0.5, L.golv - HB * 0.74)} ${B} ${HB}`); boil(t, 1080 / B); }; }
