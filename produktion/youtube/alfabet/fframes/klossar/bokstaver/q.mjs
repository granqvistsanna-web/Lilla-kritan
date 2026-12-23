// Q-filmens klossar, samma data som i abc-q-recept-3/index.html. Kloss 0 = bokstavsmärket, 1–4 = bildklossarna.
// Ny bokstav: kopiera filen till bokstaver/<bokstav>.mjs och byt drag, färger och plattor.
const lerp = (a, b, k) => a + (b - a) * k;
const bit = (a, b, n) => Array.from({ length: n }, (_, i) => [i, i + 1].map(k => [0, 1].map(j => lerp(a[j], b[j], k / n))));
const ovalDrag = (cx, cy, rx, ry, n, a0 = -90, a1 = -455) => Array.from({ length: n }, (_, i) => [i, i + 1].map(k => { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }));

const farg = '#1F5F7A', drag = [...ovalDrag(0, 0, 205, 255, 26), ...bit([80, 95], [225, 262], 5)];
const bild = (platta, bakgrund) => ({ platta, bakgrund, rund: 0.12, tra: 'mer' });
export default [
  { fram: 'Q', farg, drag, rund: 0.12, platta: farg, skala: 0.72, klister: true, bubbla: true, djup: 0.02 },
  bild('#8CC7D6'),              // quokka
  bild('#B9A8E6'),              // quilt
  bild('#F4A7B9'),              // quetzal
  bild('#F2C53D', '#CFE6BC'),   // kudde
];
