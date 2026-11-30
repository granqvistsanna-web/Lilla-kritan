// Bild och ritstreck använder samma koordinater, så att avslöjandet ligger still.
import bilder from './bilder/konturer.js';
const { ruta, sick, FARG: F } = gissa;
export function forbered(namn, hojd = 620) {
  const B = bilder[namn], R = ruta(B.w, B.h, B.bbox, hojd);
  return {
    R, F,
    bild: { fil: `produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/${namn}.png`, x: R.x, y: R.y, skala: R.skala },
    kontur: (id, sek, farg = F.svart, bredd = 13) => [id, R.pa(B.delar[id].d), farg, bredd, sek],
    fyll: (id, klipp, farg, sek) => {
      const [x0, y0, x1, y1] = B.delar[klipp].bbox;
      // Tätare drag täcker ytan ända fram till konturen utan vita sicksackkilar.
      return [id, R.pa(sick(x0-8, x1+8, y0-8, y1+8, 10/R.f)), farg, 28, sek, klipp];
    },
  };
}
