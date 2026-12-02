// Bild och ritstreck använder samma koordinater, så att avslöjandet ligger still.
import bilder from './bilder/konturer.js';
const { ruta, FARG: F } = gissa;
export function forbered(namn, hojd = 620, egnaBilder = bilder) {
  const B = egnaBilder[namn], R = ruta(B.w, B.h, B.bbox, hojd);
  return {
    R, F,
    bild: { fil: B.fil ?? `produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/${namn}.png`, x: R.x, y: R.y, skala: R.skala },
    kontur: (id, sek, farg = F.svart, bredd = 13) => [id, R.pa(B.delar[id].d), farg, bredd, sek],
    // Breda, lugna drag upp och ner i mjuka bågar. Varje drag vänder vid formens kant (mätt i konturen), så kritan stannar i ytan.
    fyll: (id, klipp, farg, sek) => {
      const [x0, y0, x1, y1] = B.delar[klipp].bbox, PERIOD = 92 / R.f, RAND = 6 / R.f;
      const form = new Path2D(B.delar[klipp].d), c = document.createElement('canvas').getContext('2d');
      const pelare = x => { const ys = []; for (let y = y0; y <= y1; y += 5) if (c.isPointInPath(form, x, y)) ys.push(y); return ys.length ? [ys[0], ys.at(-1)] : null; };
      const pkt = [], n = Math.ceil((x1 - x0) / 4);
      for (let i = 0; i <= n; i++) {
        const x = x0 + (x1 - x0) * i / n, p = pelare(x); if (!p) continue;
        const r = Math.min(RAND, (p[1] - p[0]) / 2), u = Math.cos(2 * Math.PI * (x - x0) / PERIOD);
        pkt.push(`${x.toFixed(1)} ${((p[0] + p[1]) / 2 - u * ((p[1] - p[0]) / 2 - r)).toFixed(1)}`);
      }
      return [id, R.pa('M' + pkt.join(' L')), farg, 140, sek, klipp];
    },
  };
}
