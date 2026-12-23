// God natt-mixen (?mix, 2026-12-23): i gissa.js står teckningen helt still från att den är ritad tills den blir levande.
// Här andas den lugnt kring foten under tiden (högst 1,5 %, några px), och en nästan vit krita får samma tonade kontur
// som g.mjuk ger i gissa.js, så att den syns mot papperet. Tider och ljud är orörda, och utan ?mix händer inget.
//   await gissa.kor({ … }); andas();
window.andas = () => {
  if (!new URLSearchParams(location.search).has('mix')) return;
  const { g, T } = GISSA, forut = window.seek, ritning = document.getElementById('ritning');
  const farg = document.querySelector('#krita .farg'), kant = document.querySelector('#krita use'), x = (g.mitt ?? [603])[0], y = 1240;   // foten (gissa.ruta)
  window.seek = window.render = t => {
    forut(t);
    const u = Math.max(0, t - T.klar), s = 1 + 0.0075 * (1 - Math.cos(2 * Math.PI * u / 3.4));
    ritning.setAttribute('transform', `translate(${x} ${y}) scale(${s.toFixed(5)}) translate(${-x} ${-y}) ${ritning.getAttribute('transform')}`);
    const [r, gr, b] = farg.getAttribute('fill').match(/\w\w/g).map(h => parseInt(h, 16) / 255), ljus = 0.3 * r + 0.59 * gr + 0.11 * b > 0.87;
    farg.setAttribute('stroke', ljus ? `color-mix(in srgb, ${farg.getAttribute('fill')} 45%, ${r - b > 0.02 ? '#7A4E28' : '#4A5560'})` : 'none');
    kant.setAttribute('stroke-width', ljus ? 21 : 12);
  };
};
