// 071 Silversången: raketen på ritpapperet och hålet i papperet. Delas av kritan-ritar/ (ritintrot) och dammen-scenen (hålet, sångtid 0–HAL_T).
// Som 012:s papper.js. Linjen är en mörk ton av avsnittets färg (silver → mörkt blågrått), inte av raketens korallröda fenor.
const HAL_T = 0.9, HAL = [960, 560];
const RP = { f: '/assets/rekvisita/silverraketen/cut/raket.png', w: 608, h: 825, s: 0.9, mitt: [303.7, 445.9], fot: 812, x: 960, y: 560 };
const LINJE_SILVER = 'hsl(220 22% 30%)';
const raketLage = (dy = 0, v = 0) => `translate(${RP.x} ${(RP.y + (RP.fot - RP.mitt[1]) * RP.s + dy).toFixed(2)}) rotate(${v.toFixed(2)}) translate(0 ${(-(RP.fot - RP.mitt[1]) * RP.s).toFixed(2)}) scale(${RP.s}) translate(${-RP.mitt[0]} ${-RP.mitt[1]})`;
// på papperet är fönstret mellangrått (samma insida som i flykten), utan katten: katten kommer först på lekplatsen
const raketBild = (attr = '') => `<g ${attr}><circle cx="302.7" cy="399.1" r="119" fill="#868F9E"/><image href="${RP.f}" width="${RP.w}" height="${RP.h}"/></g>`;
// k 0–1: hålet växer från mitten med vaxig kant, papperet kommer närmare och raketen tonas ut (011:s papperHal, 012)
function papperHal(k) {
  if (k >= 1) return '';
  const e = k * k * (3 - 2 * k), z = 1 + 2.2 * k * k, o = 1;   // raketen bleknar inte till en genomskinlig spökbild, hålet tar den (granskningen, småsaker, 2026-12-02)
  return `<defs><filter id="halkant" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter>
    <mask id="halm" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><rect x="-2000" y="-2000" width="6000" height="5000" fill="#fff"/><circle cx="${HAL[0]}" cy="${HAL[1]}" r="${(1350 * e).toFixed(1)}" fill="#000" filter="url(#halkant)"/></mask></defs>
    <g mask="url(#halm)"><g transform="translate(${HAL[0]} ${HAL[1]}) scale(${z.toFixed(4)}) translate(${-HAL[0]} ${-HAL[1]})"><rect x="-500" y="-500" width="3000" height="2100" fill="#FDFBF4"/><g opacity="${o.toFixed(3)}"><g transform="${raketLage()}">${raketBild()}</g></g></g></g>`;
}
// introts silversvep, andra halvan (som 012): ut åt höger. Färgerna: silver #B9C2D0, dragen #7D889C.
const SVEPDEFS = `<pattern id="svep-korn" patternUnits="userSpaceOnUse" width="890" height="510" patternTransform="rotate(10) scale(1.45)"><image href="../kritsvep-korn.png" width="890" height="510"/></pattern>
<mask id="svep-m" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><rect x="-500" y="-500" width="2920" height="2080" fill="url(#svep-korn)"/></mask>
<filter id="svep-rand" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="31"/><feDisplacementMap in="SourceGraphic" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>`;
function svepUt(k) {
  if (k >= 1) { document.getElementById('svep').innerHTML = ''; return; }
  const u = Math.max(0, Math.min(1, (k - 0.52) / 0.48)), x0 = k < 0.52 ? -600 : -260 + 2560 * u * u * (3 - 2 * u), kant = [];
  for (let y = -120; y <= 1200; y += 40) kant.push([x0 + 30 * Math.sin(y * 0.013) + 14 * Math.sin(y * 0.07 + 1.3) + 6 * Math.sin(y * 0.31), y]);
  const yta = `M2400 -200 L${kant.map(p => p.join(' ')).join(' L')} L2400 1300Z`;
  const drag = Array.from({ length: 11 }, (_, i) => { const x = i * 250 - 380 + 30 * Math.sin(i * 2.7), w = 46 + 20 * Math.abs(Math.sin(i * 1.9)), o = 0.22 + 0.12 * Math.abs(Math.sin(i * 3.1)), b = 24 * Math.sin(i * 1.3);
    return `<path d="M${x.toFixed(0)} -100 Q${(x + 160 + b).toFixed(0)} 540 ${(x + 320).toFixed(0)} 1180" stroke-width="${w.toFixed(0)}" opacity="${o.toFixed(2)}"/>`; }).join('');
  const r = 'x="-400" y="-200" width="2800" height="1500"';
  document.getElementById('svep').innerHTML = `<defs><clipPath id="svep-yta"><path d="${yta}"/></clipPath></defs><g filter="url(#boil)"><g filter="url(#svep-rand)"><g clip-path="url(#svep-yta)"><rect ${r} fill="#FBF7EE"/><rect ${r} fill="#B9C2D0" opacity="0.35"/><rect ${r} fill="#B9C2D0" mask="url(#svep-m)"/><g fill="none" stroke="#7D889C" stroke-linecap="round" mask="url(#svep-m)">${drag}</g></g><path d="${yta}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="70 9 26 7" opacity="0.6"/></g></g>`;
}
