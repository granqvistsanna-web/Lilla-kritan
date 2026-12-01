// Ankungen i delar (067). rita(p) ger SVG i figurens 1024-ruta; vinklar i grader, + = medurs.
// p: { nabb 0–1 (öppen), vinge grader, huvud grader, ben [v, h] grader, blink 0–1, glad (båge uppåt), vatten (döljer benen) }
// Den vita kanten läggs runt hela figuren (filter på gruppen), inte per del.
const D = '/assets/rekvisita/ankunge-bok/cut/ankunge-';
export const VRID = { huvud: [598, 458], vinge: [556, 572], nabb: [728, 338], ben: [[430, 780], [562, 776]], fot: 930 };
const bild = n => `<image href="${D}${n}.png" width="1024" height="1024"/>`;
const vrid = (v, [x, y], s) => `<g transform="rotate(${v} ${x} ${y})">${s}</g>`;
export function rita({ nabb = 0, vinge = 0, huvud = 0, ben = [0, 0], blink = 0, glad = 0, vatten = false } = {}) {
  const oga = glad ? '<path d="M638 276 Q656 246 674 276" fill="none" stroke="#2a1d1a" stroke-width="9" stroke-linecap="round"/>' : blink > 0.5 ? '<path d="M640 268 Q656 280 672 268" fill="none" stroke="#2a1d1a" stroke-width="8" stroke-linecap="round"/>'
    : '<ellipse cx="656" cy="264" rx="17" ry="23" fill="#2a1d1a"/><circle cx="650" cy="256" r="6" fill="#fff"/>';
  return (vatten ? '' : vrid(ben[0], VRID.ben[0], bild('ben1')) + vrid(ben[1], VRID.ben[1], bild('ben2')))
    + bild('kropp') + '<ellipse cx="598" cy="452" rx="102" ry="70" fill="#F6C455"/><circle cx="520" cy="440" r="21" fill="#F6C455"/>'   // halsleden: rund kring vridpunkten, så att ingen glipa syns när huvudet vrids
    
    + vrid(huvud, VRID.huvud, bild('huvud') + '<ellipse cx="640" cy="324" rx="27" ry="17" fill="#ec8f72" opacity=".6"/>' + oga + (nabb > .05 ? `<path d="M724 338 L790 340 L${775 - 10 * nabb} ${352 + 14 * nabb} Z" fill="#C8601F"/>` : '')
      + vrid(-17 + 36 * nabb, VRID.nabb, bild('nabb-ned')) + vrid(4 - 11 * nabb, VRID.nabb, bild('nabb-upp')))
    + vrid(vinge, VRID.vinge, bild('vinge'));
}
