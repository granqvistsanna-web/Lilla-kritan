// 071 Silversången: silverregnbågen bakom raketen (Sanna 2026-12-03, feedback 2:10: "ending of rocket is a silver rainbow … when it flies around").
// En mjuk båge av fem breda kritband i silver och pärlemor (mattade, inga neonfärger), med samma vaxkorn och handritade kant som silverspåret hem.
//   regnbagsspar(P, op): SVG i världens koordinater (lägg i #spar, under lågan och raketen).
//     P  = [[x, y, w], …] från munstycket och bakåt i tiden; w 0–1 = bandets bredd där (smalt ur munstycket, tunnas ut i slutet)
//     op = hela spårets opacitet (tonar bort)
(() => {
  const KORN = '/avsnitt/071-silverraketen/scener/kritsvep-korn.png';
  const BRED = 240;   // hela bågens bredd i världen (fem band)
  // utifrån och in: ljusrosa, ljust lila, silver i mitten, ljusblått, ljust mint; korn = samma färg lite mörkare, i vaxkornet ovanpå
  const BAND = [['#F2CCDA', '#D9A9BE'], ['#D9CDEF', '#B5A6D8'], ['#EEF1F5', '#AEB8C8'], ['#C8DEF2', '#9DBBDA'], ['#CBEADB', '#9FCDB6']];
  const DEFS = `<defs><filter id="rb-kant" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="17"/><feDisplacementMap in="SourceGraphic" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>
    <pattern id="rb-korn" patternUnits="userSpaceOnUse" width="890" height="510" patternTransform="rotate(-8) scale(1.3)"><image href="${KORN}" width="890" height="510"/></pattern>
    <mask id="rb-mask" maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000"><rect x="-20000" y="-20000" width="40000" height="40000" fill="url(#rb-korn)"/></mask></defs>`;
  const f = v => (+v).toFixed(1);
  window.regnbagsspar = (P, op = 1) => {
    if (P.length < 3 || op < 0.01) return '';
    // normalen i varje punkt (mjukad över grannarna)
    const N = P.map((p, i) => { const a = P[Math.max(0, i - 2)], b = P[Math.min(P.length - 1, i + 2)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
    const kant = (o) => P.map((p, i) => [p[0] + N[i][0] * o * p[2], p[1] + N[i][1] * o * p[2]]);
    const n = BAND.length, bw = BRED / n;
    let bas = '', korn = '';
    BAND.forEach(([fg, mork], i) => {
      const a = kant(-BRED / 2 + i * bw - 3), b = kant(-BRED / 2 + (i + 1) * bw + 3).reverse();   // banden går in lite i varandra
      const d = 'M' + [...a, ...b].map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
      bas += `<path d="${d}" fill="${fg}"/>`; korn += `<path d="${d}" fill="${mork}"/>`;
    });
    return DEFS + `<g opacity="${f(op)}" filter="url(#rb-kant)">${bas}<g mask="url(#rb-mask)" opacity="0.6">${korn}</g></g>`;
  };
})();
