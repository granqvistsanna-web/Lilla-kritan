// Små hjälpare för omgång D. Punkterna är lästa i bildens egna px (1200 × 1200).
// En mjuk linje genom punkterna (böjarna möts mitt emellan dem).
export const mjuk = (...p) => {
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const s = i === p.length - 2 ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
    d += ` Q${p[i][0]} ${p[i][1]} ${s[0]} ${s[1]}`;
  }
  return p.length === 2 ? `${d} L${p[1][0]} ${p[1][1]}` : d;
};
export const spegla = p => p.map(([x, y]) => [1200 - x, y]);
// Korta streck längs uppmätta prickar (ellipser).
export const prickstreck = p => p.map(([x, y, rx, ry, v]) => {
  const a = (v + 90) * Math.PI / 180, l = Math.max(4, ry - rx);
  return `M${(x - Math.cos(a) * l).toFixed(1)} ${(y - Math.sin(a) * l).toFixed(1)} L${(x + Math.cos(a) * l).toFixed(1)} ${(y + Math.sin(a) * l).toFixed(1)}`;
}).join(' ');
