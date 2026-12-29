// Städmixens teckningar (2026-12-29): former i bildens egna px, mätta ur assets/rekvisita/stader-mix/cut/ (och trafikljus-v2).
// Varje teckning är stad(namn, { w, h, former, hojd, streck(h), g(h) }); livet (liv.typ 'egen') finns i gissa.js.
import { forbered } from '../frukt-och-gronsaker/teckning.js';
import { visa } from '../frukt-och-gronsaker/bilder/nya-2026-12-02/bild.js';
const n1 = v => v.toFixed(1);
// mjuk kurva genom punkterna (Catmull-Rom), sluten eller öppen
export const kurva = (p, sluten = true) => {
  const N = p.length, a = i => sluten ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < (sluten ? N : N - 1); i++) {
    const [p0, p1, p2, p3] = [a(i - 1), a(i), a(i + 1), a(i + 2)];
    d += ` C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
export const linje = p => kurva(p, false);
export const oval = (cx, cy, rx, ry = rx) => kurva(Array.from({ length: 12 }, (_, i) => [cx + rx * Math.sin(i * Math.PI / 6), cy - ry * Math.cos(i * Math.PI / 6)]));
export const ruta = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0} L${x1 - r} ${y0} Q${x1} ${y0} ${x1} ${y0 + r} L${x1} ${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1} L${x0 + r} ${y1} Q${x0} ${y1} ${x0} ${y1 - r} L${x0} ${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0}`;
export const klamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mjukt = k => (k = klamp(k), k * k * (3 - 2 * k));
export const ROST = 'assets/ljud/roster/stader-mix/', effekt = (n, i = 1) => `assets/ljud/effekter/${n}/${n}-${i}.m4a`;
const bbox = d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); const b = p.getBBox(), t = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
  const x = t.map(q => q[0]), y = t.map(q => q[1]); return b.width ? [b.x, b.y, b.x + b.width, b.y + b.height] : [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };

export async function stad(namn, { fil, w, h, former, hojd = 620, g }) {
  const K = await (await fetch(`/produktion/youtube/shorts/gissa/stader/bilder/${namn}.json`)).json(), [x, y, bw, bh] = K.bbox;
  const B = { w, h, fil, bbox: [x, y, x + bw, y + bh], siluett: K.d, delar: Object.fromEntries(Object.entries(former).map(([k, d]) => [k, { d, bbox: bbox(d) }])) };
  const H = forbered(namn, hojd, { [namn]: B }), { R } = H;
  // drag: en linje eller ett brett drag i bildens px (bredden också i bildens px)
  H.drag = (id, d, farg, bredd, sek, klipp) => [id, R.pa(d), farg, bredd * R.f, sek, klipp];
  const G = g(H);
  Object.assign(G.liv, { typ: 'egen', px: R });
  await visa({ bild: H.bild, mjuk: true, klippD: Object.fromEntries(Object.entries(former).map(([k, d]) => [k, R.pa(d)])), ...G }, B);
}
