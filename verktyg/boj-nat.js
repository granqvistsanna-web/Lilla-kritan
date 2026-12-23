// Böjer målade bilder i ett nät (2026-12-23, efter taxens rigg i Kritans ABC X). Används av assets/rekvisita/katt-fyra/mesh-prov/katt.html.
//   const lager = await bojLager('kropp.png', 16)      bilden delas i rutor om 16 px (bara de som har färg)
//   bojRita(ctx, lager, ([x, y]) => [x2, y2])           ritar bilden med varje hörn flyttat av funktionen
// Funktionen ska vara mjuk och räknas bara ur tiden. Ge den [x, y] tillbaka och bilden ritas exakt som den är.
const bojLager = (src, steg = 16) => new Promise((ok, fel) => { const im = new Image(); im.onerror = () => fel(new Error('saknas: ' + src)); im.onload = () => {
  const c = document.createElement('canvas'), w = c.width = im.width, h = c.height = im.height, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const a = x.getImageData(0, 0, w, h).data, rutor = [];
  for (let j = 0; j < h; j += steg) for (let i = 0; i < w; i += steg) { let fylld = false;
    for (let y = j; y < Math.min(h, j + steg) && !fylld; y++) for (let k = i; k < Math.min(w, i + steg); k++) if (a[(y * w + k) * 4 + 3]) { fylld = true; break; }
    if (fylld) rutor.push([i, j]); }
  ok({ c, steg, rutor }); }; im.src = src; });
const bojTri = (ctx, bild, [s0, s1, s2], [d0, d1, d2]) => {   // en triangel: klipp till målet (0,6 px större, inga sömmar) och avbilda bilden dit
  const cx = (d0[0] + d1[0] + d2[0]) / 3, cy = (d0[1] + d1[1] + d2[1]) / 3, ut = ([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x + 0.6 * (x - cx) / l, y + 0.6 * (y - cy) / l]; };
  const ux = s1[0] - s0[0], uy = s1[1] - s0[1], vx = s2[0] - s0[0], vy = s2[1] - s0[1], det = ux * vy - vx * uy;
  const [a, b] = [0, 1].map(i => ((d1[i] - d0[i]) * vy - (d2[i] - d0[i]) * uy) / det), [c, d] = [0, 1].map(i => ((d2[i] - d0[i]) * ux - (d1[i] - d0[i]) * vx) / det);
  ctx.save(); ctx.beginPath(); [d0, d1, d2].forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...ut(p))); ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, d, d0[0] - a * s0[0] - c * s0[1], d0[1] - b * s0[0] - d * s0[1]); ctx.drawImage(bild, 0, 0); ctx.restore(); };
const bojRita = (ctx, { c, steg: s, rutor }, F) => { const minne = new Map(), f = (x, y) => { const k = x * 1e5 + y; if (!minne.has(k)) minne.set(k, F([x, y])); return minne.get(k); };
  for (const [i, j] of rutor) { const S = [[i, j], [i + s, j], [i + s, j + s], [i, j + s]], M = S.map(p => f(...p));
    bojTri(ctx, c, [S[0], S[1], S[2]], [M[0], M[1], M[2]]); bojTri(ctx, c, [S[0], S[2], S[3]], [M[0], M[2], M[3]]); } };
