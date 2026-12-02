// 071 Silversången 10a → 10b: silverspåret hem (storyboard 10a), byggt som 008:s cykelsvep (svepT, SVEPRAD och kornmasken i 008:s kit.js).
// Delas av slutet (täcker) och kullen/landning (öppnar), så att skarven blir samma bild på båda sidor.
//   silverspar(u): SVG i skärmens px (lägg i #over). u = sångtid − 163,0 (bytet, landningens start).
//     u −0,8 … 0    spåret växer ur raketen (i bild, x 280) åt höger och bakåt och täcker hela bilden vid u = 0 (slutet ritar raketen i spetsen)
//     0 … 0,9       spåret öppnar sig från vänster, utan raket (landningen syns under)
(() => {
  const KORN = '/avsnitt/071-silverraketen/scener/kritsvep-korn.png';
  // u < 0 (slutet): spetsen följer raketen från x 280 (u −0,8, raketen står kvar i bild) till 2200, och spåret breder ut sig bakåt från raketen
// så att det täcker hela bilden vid u = 0 (granskningen 2026-12-02: spåret börjar medan raketen syns och åt samma håll som den åker).
// u ≥ 0 (landningen): som 008:s svepT, öppnar sig från vänster.
const svepT = u => u < 0 ? [Math.max(-400, 2200 + 2400 * u - 3250 * (u + 0.8)), 2200 + 2400 * u] : [3000 * Math.max(0, u - 0.08) - 400, 2200 + 3400 * u];
  const RAD = [[0, -50, -90], [150, 110, -30], [320, 290, -120], [490, 470, -10], [660, 650, -70], [830, 840, 0], [1000, 1010, -50], [1150, 1150, -140]];
  const DEFS = `<defs><filter id="ss-kant" filterUnits="userSpaceOnUse" x="-400" y="-200" width="2800" height="1480"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="31"/><feDisplacementMap in="SourceGraphic" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter>
    <pattern id="ss-korn" patternUnits="userSpaceOnUse" width="890" height="510" patternTransform="rotate(10) scale(1.45)"><image href="${KORN}" width="890" height="510"/></pattern>
    <mask id="ss-mask" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2920" height="2080"><rect x="-500" y="-500" width="2920" height="2080" fill="url(#ss-korn)"/></mask></defs>`;
  const f = v => (+v).toFixed(1);
  const stj = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x + r * .15)} ${f(y - r * .15)} ${f(x + r)} ${f(y)}Q${f(x + r * .15)} ${f(y + r * .15)} ${f(x)} ${f(y + r)}Q${f(x - r * .15)} ${f(y + r * .15)} ${f(x - r)} ${f(y)}Q${f(x - r * .15)} ${f(y - r * .15)} ${f(x)} ${f(y - r)}Z`;
  window.silverspar = u => {
    if (u < -0.8 || u > 0.92) return '';
    const [a, b] = svepT(u); if (b - a < 40) return '';
    const d = RAD.map(([y0, y1, dx], j) => `M${f(a + (j * 137 % 5) * 34)} ${y0} L${f(b + dx)} ${y1}`).join(' ');
    // ljust silver i botten, kallgrått vaxkorn ovanpå (som 008:s krämvitt + lila), vita stjärnglimtar längs framkanten
    let h = DEFS + `<path d="${d}" fill="none" stroke="#F3F5F9" stroke-width="196" stroke-linecap="round" filter="url(#ss-kant)"/>
      <g mask="url(#ss-mask)"><path d="${d}" fill="none" stroke="#AEB8C8" stroke-width="196" stroke-linecap="round" filter="url(#ss-kant)"/></g>`;
    if (u < 0) for (let i = 0; i < 5; i++) { const y = 140 + i * 200 + 30 * Math.sin(i * 2.7), x = b - 120 - 260 * ((i * 0.37) % 1), r = 11 + 6 * Math.abs(Math.sin(u * 9 + i));   // färre och mindre (Sanna 2026-12-02)
      if (x > -40 && x < 1960) h += `<path d="${stj(x, y, r)}" fill="#fff" stroke="#dfe6f0" stroke-width="3" paint-order="stroke" transform="rotate(${f(40 * u + i * 20)} ${f(x)} ${f(y)})"/>`; }
    return h;
  };
  // raketens fot (munstycket) i spåret: framkanten i mitten av bilden, där raden 490 → 470 går
  window.silversparSpets = u => [svepT(u)[1] - 10, 560];
})();
