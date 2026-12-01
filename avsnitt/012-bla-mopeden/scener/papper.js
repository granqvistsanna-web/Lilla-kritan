// 012 Blå sången: loket på ritpapperet och hålet i papperet. Delas av kritan-ritar/ (ritintrot) och ralsen/ (hålet, sångtid 0–HAL_T).
const HAL_T = 0.9, HAL = [960, 560], LOK = { f: '/assets/rekvisita/taget-blatt/cut/lok-hel.png', s: 0.5, mitt: [1025, 1040], x: 960, y: 575 };
const lokLage = (dy = 0, v = 0) => `translate(${LOK.x} ${(LOK.y + 335 + dy).toFixed(2)}) rotate(${v.toFixed(2)}) translate(0 -335) scale(${LOK.s}) translate(${-LOK.mitt[0]} ${-LOK.mitt[1]})`;
const lokBild = (attr = '') => `<image href="${LOK.f}" width="2048" height="2048" ${attr}/>`;
// k 0–1: hålet växer från mitten med vaxig kant, papperet kommer närmare och loket tonas ut (011:s papperHal)
function papperHal(k) {
  if (k >= 1) return '';
  const e = k * k * (3 - 2 * k), z = 1 + 2.2 * k * k, o = 1 - Math.max(0, Math.min(1, (k - 0.05) / 0.3));
  return `<defs><filter id="halkant" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter>
    <mask id="halm" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="5000"><rect x="-2000" y="-2000" width="6000" height="5000" fill="#fff"/><circle cx="${HAL[0]}" cy="${HAL[1]}" r="${(1350 * e).toFixed(1)}" fill="#000" filter="url(#halkant)"/></mask></defs>
    <g mask="url(#halm)"><g transform="translate(${HAL[0]} ${HAL[1]}) scale(${z.toFixed(4)}) translate(${-HAL[0]} ${-HAL[1]})"><rect x="-500" y="-500" width="3000" height="2100" fill="#FDFBF4"/><g opacity="${o.toFixed(3)}"><g transform="${lokLage()}">${lokBild()}</g></g></g></g>`;
}
