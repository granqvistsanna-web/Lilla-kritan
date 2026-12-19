// dino-fram.js – framvyn av DA-1-dinon (Sannas framvy klippt i lager med klipp-fram.py), delad av rigg-fram.html och avsnitten.
// Laddas som vanligt skript: <script src="dino-fram.js"></script>, sedan
//   const d = await DinoFram.ladda('mapp/');   // lagren svans, bak-v, bak-h, ben-v, ben-h, kropp, hals, huvud
//   d.rita(ctx, t, { ga, markskugga })          // ritar i lagrens koordinater (1376×768), fötterna i FOT; ga = 0–1 (står → går mot kameran)
// Gången: frambenen och bakfötterna kliver i tur och ordning, kroppen gungar ner på varje steg och väger över mot benet som står,
// halsen och huvudet följer efter, svansspetsen viftar. Ansiktet i kod (som profilriggen).
(function () {
const PI = Math.PI, rad = d => d * PI / 180, W = 1376, H = 768, TAK = 300, T0 = 0.95, FOT = [690, 716];
const NAMN = ['svans', 'bak-v', 'bak-h', 'ben-v', 'ben-h', 'kropp', 'hals', 'huvud'];
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });
const M = () => new DOMMatrix();
const vrid = (m, [x, y], v) => m.translate(x, y).rotate(v).translate(-x, -y);

function lage(t, ga = 1) {   // gången: fas 0–1 per steg-par; ga = 0 står still (andas bara)
  const f = (t / T0) % 1, steg = p => { const q = ((f - p) % 1 + 1) % 1; return q < 0.45 ? Math.sin(PI * q / 0.45) : 0; };   // lyft 0–1
  const gung = Math.cos(4 * PI * f), vag = Math.sin(2 * PI * f), andas = Math.sin(t * 2 * PI / 2.6);
  return { lv: ga * steg(0), lh: ga * steg(0.5), bv: ga * steg(0.5), bh: ga * steg(0), sjunk: ga * (3 + 3 * gung) + (1 - ga) * 1.5 * andas, sving: ga * 1.6 * vag,
    hals: ga * -2.2 * Math.sin(2 * PI * f - 0.7), huvud: ga * 1.6 * Math.sin(2 * PI * f - 1.3), hy: ga * 2 * Math.cos(4 * PI * f - 0.8),
    svans: 5 * Math.sin(2 * PI * (ga ? f : t / 1.9) + 0.4) };
}
function geometri(s) {
  const bas = M().translate(0, TAK);
  const Mk = vrid(bas.translate(0, s.sjunk), [690, 700], s.sving);   // kroppen väger kring mitten av fötterna
  return { kropp: Mk, hals: vrid(Mk, [690, 430], s.hals), huvud: vrid(vrid(Mk, [690, 430], s.hals).translate(0, s.hy), [690, 290], s.huvud),
    svans: vrid(Mk, [836, 565], s.svans),
    'ben-v': bas.translate(0, -10 * s.lv), 'ben-h': bas.translate(0, -10 * s.lh), 'bak-v': bas.translate(0, -5 * s.bv), 'bak-h': bas.translate(0, -5 * s.bh) };
}
function ansikte(c, t) {   // ögon, nos och mun i framvyn
  const blund = ((t % 3.4) > 3.25) ? 1 : 0;
  for (const [x, y] of [[648, 188], [732, 188]]) {
    if (blund) { c.strokeStyle = 'rgb(55,30,34)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 13, y + 2); c.quadraticCurveTo(x, y + 10, x + 13, y + 2); c.stroke(); continue; }
    c.fillStyle = 'rgb(55,30,34)'; c.beginPath(); c.ellipse(x, y, 13, 18, 0, 0, 2 * PI); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + 4, y - 7, 5, 4.5, 0, 0, 2 * PI); c.fill(); c.beginPath(); c.arc(x - 4, y + 6, 2.2, 0, 2 * PI); c.fill(); }
  c.fillStyle = 'rgba(232,110,130,0.35)'; for (const x of [618, 762]) { c.beginPath(); c.ellipse(x, 222, 16, 9, 0, 0, 2 * PI); c.fill(); }
  c.fillStyle = 'rgba(150,50,70,0.75)'; for (const x of [678, 702]) { c.beginPath(); c.ellipse(x, 230, 3.6, 2.8, 0, 0, 2 * PI); c.fill(); }
  c.strokeStyle = 'rgb(110,40,55)'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(672, 250); c.quadraticCurveTo(690, 262, 708, 250); c.stroke();
}

async function ladda(mapp = '') {
  const B = {}; for (const n of NAMN) B[n] = await img(mapp + n + '.png');
  const F = document.createElement('canvas'), Mk = document.createElement('canvas'), R = document.createElement('canvas');
  for (const c of [F, Mk, R]) { c.width = W; c.height = H + TAK; }
  const lagg = (f, g, t) => { for (const n of NAMN) { f.setTransform(g[n]); f.drawImage(B[n], 0, 0); if (n === 'huvud') ansikte(f, t); } f.setTransform(1, 0, 0, 1, 0, 0); };
  function rita(ctx, t = 0, opt = {}) {
    const g = geometri(lage(t, opt.ga ?? 1)), f = F.getContext('2d'), m = Mk.getContext('2d'), r = R.getContext('2d');
    f.clearRect(0, 0, W, H + TAK); m.clearRect(0, 0, W, H + TAK); r.clearRect(0, 0, W, H + TAK); r.globalCompositeOperation = 'source-over';
    lagg(f, g, t); lagg(m, g, t);
    for (let a = 0; a < 360; a += 15) r.drawImage(Mk, 8 * Math.cos(rad(a)), 8 * Math.sin(rad(a)));
    r.globalCompositeOperation = 'source-in'; r.fillStyle = '#fcfbf7'; r.fillRect(0, 0, W, H + TAK); r.globalCompositeOperation = 'source-over';
    ctx.save();
    if (opt.markskugga !== false) { ctx.fillStyle = 'rgba(60,90,50,0.18)'; ctx.beginPath(); ctx.ellipse(FOT[0], FOT[1], 190, 12, 0, 0, 2 * PI); ctx.fill(); }
    ctx.shadowColor = 'rgba(40,60,30,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; ctx.drawImage(R, 0, -TAK); ctx.shadowColor = 'transparent';
    ctx.drawImage(F, 0, -TAK); ctx.restore();
  }
  return { rita };
}
window.DinoFram = { ladda, lage, FOT, W, H, T0 };
})();
