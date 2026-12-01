// introts blå svep, andra halvan (006/008): ut åt höger. Delas av kritan-ritar (svepUt) och outro (svepIn, första halvan).
const SVEPDEFS = `<pattern id="svep-korn" patternUnits="userSpaceOnUse" width="890" height="510" patternTransform="rotate(10) scale(1.45)"><image href="../kritsvep-korn.png" width="890" height="510"/></pattern>
<mask id="svep-m" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><rect x="-500" y="-500" width="2920" height="2080" fill="url(#svep-korn)"/></mask>
<filter id="svep-rand" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="31"/><feDisplacementMap in="SourceGraphic" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>`;
function svepUt(k) {   // introts blå svep (../../intro), andra halvan som 006 v2: ut åt höger med mjuk start och stopp
  if (k >= 1) { $('svep').innerHTML = ''; return; }
  const u = kl((k - 0.52) / 0.48), x0 = k < 0.52 ? -600 : lerp(-260, 2300, sm(u)), kant = [];
  for (let y = -120; y <= 1200; y += 40) kant.push([x0 + 30 * Math.sin(y * 0.013) + 14 * Math.sin(y * 0.07 + 1.3) + 6 * Math.sin(y * 0.31), y]);
  ritaSvep(`M2400 -200 L${kant.map(p => p.join(' ')).join(' L')} L2400 1300Z`, true);
}
function ritaSvep(yta, rand, over = '') {
  const drag = Array.from({ length: 11 }, (_, i) => { const x = i * 250 - 380 + 30 * Math.sin(i * 2.7), w = 46 + 20 * Math.abs(Math.sin(i * 1.9)), o = 0.22 + 0.12 * Math.abs(Math.sin(i * 3.1)), b = 24 * Math.sin(i * 1.3);
    return `<path d="M${x.toFixed(0)} -100 Q${(x + 160 + b).toFixed(0)} 540 ${(x + 320).toFixed(0)} 1180" stroke-width="${w.toFixed(0)}" opacity="${o.toFixed(2)}"/>`; }).join('');
  const r = 'x="-400" y="-200" width="2800" height="1500"';
  $('svep').innerHTML = `<defs><clipPath id="svep-yta"><path d="${yta}"/></clipPath></defs><g filter="url(#boil)"><g filter="url(#svep-rand)"><g clip-path="url(#svep-yta)"><rect ${r} fill="#FBF7EE"/><rect ${r} fill="#2f7fe0" opacity="0.3"/><rect ${r} fill="#2f7fe0" mask="url(#svep-m)"/><g fill="none" stroke="#1f56a8" stroke-linecap="round" mask="url(#svep-m)">${drag}</g></g><path d="${yta}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="70 9 26 7" opacity="${rand ? 0.6 : 0}"/></g></g>${over}`;
}
// första halvan (introts svepIn): kritan drar täcket in från vänster, k 0–0,46; sedan helt täckt
function svepInBla(k) {
  if (k <= 0) { $('svep').innerHTML = ''; return; }
  const inne = k >= 0.46, u = Math.min(1, k / 0.46), E = inne ? 2200 : lerp(-260, 2200, 1 - (1 - u) * (1 - u)), kant = [];
  for (let y = -120; y <= 1200; y += 40) kant.push([E + 30 * Math.sin(y * 0.013) + 14 * Math.sin(y * 0.07 + 1.3) + 6 * Math.sin(y * 0.31), y]);
  const y = 540 + 360 * Math.sin(u * Math.PI * 4), v = 28 + 8 * Math.cos(u * Math.PI * 4);
  ritaSvep(`M-400 -200 L${kant.map(p => p.join(' ')).join(' L')} L-400 1300Z`, !inne, inne ? '' : `<g filter="url(#boil)"><g transform="translate(${E} ${y}) rotate(${v}) scale(2.8)"><path d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z" fill="#2f7fe0" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/><path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#1f56a8"/></g></g>`);
}
