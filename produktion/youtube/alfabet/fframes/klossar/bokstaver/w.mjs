// W-filmens klossar, samma form som q.mjs. W:et är två V bredvid varandra, först det ena (ner, upp), sedan det andra.
const lerp = (a, b, k) => a + (b - a) * k;
const bit = (a, b, n) => Array.from({ length: n }, (_, i) => [i, i + 1].map(k => [0, 1].map(j => lerp(a[j], b[j], k / n))));
const zick = (p, n) => p.slice(1).flatMap((q, i) => bit(p[i], q, n));

const farg = '#5F7A8C', drag = zick([[-240, -245], [-120, 245], [0, -245], [120, 245], [240, -245]], 7);
const bild = (platta, bakgrund) => ({ platta, bakgrund, rund: 0.12, tra: 'mer' });
export default [
  { fram: 'W', farg, drag, rund: 0.12, platta: farg, skala: 0.72, klister: true, bubbla: true, djup: 0.02 },
  bild('#9ED6B8'),              // wienerbrödet
  bild('#F2C53D'),              // woken
  bild('#B9A8E6'),              // walkie-talkien
  bild('#7FB8E0', '#FFF1D6'),   // vanten
];
