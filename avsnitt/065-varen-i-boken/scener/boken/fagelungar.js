// 065: fågelboet i lager (Sanna 28/11 3:24 "eggs hatch and small bird babies pop out", 3:32 "mother bird might feed baby birds a worm").
// Äggen satt fast i fagelbo.png. Här ritas boet på en egen duk: boets hålighet, äggskalen, ungarna och sist boets flätade framsida
// (bildens bruna pixlar), så att allt reser sig bakom kanten och inget går genom boet. Äggen och skalen i kritYta i bildens blå,
// ungens kropp är urklippet fagelunge-kropp.png, ansiktet i kod som de andra figurerna (ögon med glans, rosiga kinder, näbb).
//   const B = await fagelBo(bild);  B.rita(lagen)  → B.c; lagen = [{ vagg, spricka, oppen, upp, gap, blink, glad, titt: [x, y], luta, tryck, gnugg }, …] (vänster, mitten, höger)
// Måtten är i fagelbo.png:s px (404 × 293). B.ram = duken räknat i samma px.
import { duk, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { kl, k01, lerp, mjuk } from '/produktion/three-rum/popupbok/uppslag.js';

export const RAM = { x: -50, y: -90, w: 504, h: 383, S: 3 };   // boets bild plus luft för ungarna
const AGG = [{ x: 119, topp: 47, rx: 44, hojd: 122 }, { x: 288, topp: 46, rx: 43, hojd: 120 }, { x: 203, topp: 26, rx: 48, hojd: 140 }];   // ritordning: ytterst först, mitten framför
const NR = [0, 2, 1];                     // AGG-raden → vilken unge (vänster, mitten, höger)
const UNGE_H = [118, 126, 104], BAS = [148, 140, 142], SJUNK = [12, 22, 12];   // kroppens höjd, underkanten när den är uppe, hur mycket skalet sjunker ner i boet
const bas = (i, upp) => BAS[i] + (1 - upp) * 52;            // den högra är den lilla
const SPRICK = 38;                        // sprickans höjd under äggets topp
export const UNGE_X = [AGG[0].x, AGG[2].x, AGG[1].x];
// var ungens öppna näbb är (bildens px) när ungen är uppe
export const MUN = i => [UNGE_X[i], BAS[i] - 0.66 * UNGE_H[i] + 14 * UNGE_H[i] / 118 - 6];

export async function fagelBo(bo, kropp) {
  const { x: X0, y: Y0, w: W, h: H, S } = RAM, c = duk(W * S, H * S), x = c.getContext('2d');
  const krit = (w, h, f, l, m) => { const d = duk(w, h); kritYta(d.getContext('2d'), w, h, f, l, m, 1.1); return d; };
  // boets framsida: bildens bruna pixlar
  const fram = duk(bo.width, bo.height), fx = fram.getContext('2d'); fx.drawImage(bo, 0, 0);
  { const D = fx.getImageData(0, 0, bo.width, bo.height), a = D.data; for (let i = 0; i < a.length; i += 4) if (a[i + 2] > a[i] - 6 && (i / 4 / bo.width) < 130) a[i + 3] = 0; fx.putImageData(D, 0, 0); }
  // den vita klistermärkeskanten runt boet och håligheten
  const BLA = krit(380, 480, '#A0D6EC', '#BDE5F4', '#82C2DE'), INNE = krit(380, 480, '#F4F0E4', '#FFFDF4', '#E2DCCB'), HAL = krit(1200, 400, '#8A5526', '#A06A34', '#6F421B');
  const agg = A => { const p = new Path2D(), b = A.topp + A.hojd; p.moveTo(A.x, A.topp);
    p.bezierCurveTo(A.x + A.rx * 0.72, A.topp, A.x + A.rx, A.topp + A.hojd * 0.32, A.x + A.rx, A.topp + A.hojd * 0.56);
    p.bezierCurveTo(A.x + A.rx, b - A.hojd * 0.12, A.x + A.rx * 0.6, b, A.x, b);
    p.bezierCurveTo(A.x - A.rx * 0.6, b, A.x - A.rx, b - A.hojd * 0.12, A.x - A.rx, A.topp + A.hojd * 0.56);
    p.bezierCurveTo(A.x - A.rx, A.topp + A.hojd * 0.32, A.x - A.rx * 0.72, A.topp, A.x, A.topp); p.closePath(); return p; };
  // sprickan: en sicksack tvärs över ägget, v = 0 … 1 hur långt den hunnit (från mitten ut åt båda håll)
  const N = 8, sick = A => Array.from({ length: N + 1 }, (_, i) => [A.x - A.rx * 1.1 + (2.2 * A.rx) * i / N, A.topp + SPRICK + (i % 2 ? -7 : 6) + [0, 2, -1, 1, -2, 1, 2, -1, 0][i]]);
  const halva = (A, upp) => { const p = new Path2D(), s = sick(A), y = upp ? A.topp - 40 : A.topp + A.hojd + 40; p.moveTo(s[0][0], y); s.forEach(q => p.lineTo(...q)); p.lineTo(s.at(-1)[0], y); p.closePath(); return p; };
  const fyllAgg = (A, p) => { x.save(); x.clip(p); x.drawImage(BLA, A.x - 63, A.topp - 10, 126, 160);
    const g = x.createRadialGradient(A.x - 14, A.topp + 26, 4, A.x, A.topp + 50, A.rx * 1.25); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(40,110,150,0.13)');
    x.fillStyle = g; x.fillRect(A.x - 70, A.topp - 10, 140, 170); x.restore(); };
  // ungarna i lite olika rosa nyanser (Sanna 28/11: "slightly different shades of baby birds, more pinkish"): vänster rosa, mitten ljusrosa, höger persikorosa
  const KROPP = ['hue-rotate(-16deg) saturate(0.82) brightness(1.16)', 'hue-rotate(-26deg) saturate(0.66) brightness(1.3)', 'hue-rotate(-8deg) saturate(0.72) brightness(1.3)'].map(f => {
    const d = duk(kropp.width, kropp.height), y = d.getContext('2d'); y.filter = f; y.drawImage(kropp, 0, 0); return d; });
  const VIT = '#FFFDF6';
  const kant = (p, w = 5) => { x.strokeStyle = VIT; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(p); };
  // ett helt ägg (med sprickan), eller bara den övre skalhalvan
  function heltAgg(A, spricka) {
    const p = agg(A); kant(p); fyllAgg(A, p);
    if (spricka > 0) { const s = sick(A), m = N / 2, n = spricka * m; x.save(); x.clip(p); x.strokeStyle = '#4E8CAA'; x.lineWidth = 2.6; x.lineCap = x.lineJoin = 'round';
      for (const r of [-1, 1]) { x.beginPath(); x.moveTo(...s[m]); for (let i = 1; i <= Math.ceil(n); i++) { const a = s[m + r * (i - 1)], b = s[m + r * i], u = kl(0, 1, n - i + 1); x.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); } x.stroke(); }
      x.restore(); }
  }
  function lock(A, dx, dy, v, skala = 1) {   // den övre halvan, lyft och vriden kring sin mitt
    const p = agg(A), u = halva(A, true), cx = A.x, cy = A.topp + SPRICK;
    x.save(); x.translate(cx + dx, cy + dy); x.rotate(v); x.scale(skala, skala); x.translate(-cx, -cy);
    x.save(); x.beginPath(); x.ellipse(A.x, A.topp + SPRICK - 2, A.rx * 0.86, 9, 0, 0, 7); x.fillStyle = '#E2DCCB'; x.fill(); x.restore();
    x.save(); x.clip(u); kant(p); fyllAgg(A, p); x.restore();
    x.strokeStyle = VIT; x.lineWidth = 3.4; x.lineJoin = 'round'; x.save(); x.clip(p); x.beginPath(); sick(A).forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](...q)); x.stroke(); x.restore();
    x.restore();
  }
  function skalBak(A) {   // insidan av den nedre halvan (bakom ungen)
    x.save(); x.beginPath(); x.ellipse(A.x, A.topp + SPRICK + 4, A.rx * 0.94, 11, 0, 0, 7); x.clip(); x.drawImage(INNE, A.x - 63, A.topp, 126, 160); x.restore();
  }
  function skalFram(A) {   // den nedre halvans framsida med sicksackkanten (framför ungen)
    const p = agg(A), n = halva(A, false); x.save(); x.clip(n); kant(p); fyllAgg(A, p); x.restore();
    x.save(); x.clip(p); x.strokeStyle = VIT; x.lineWidth = 5; x.lineJoin = 'round'; x.beginPath(); sick(A).forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](...q)); x.stroke(); x.restore();
  }
  function unge(i, q) {   // fötterna (kroppens nederkant) i boet; upp 0 nere i ägget … 1 uppe
    const h = UNGE_H[i], w = h * kropp.width / kropp.height, ux = UNGE_X[i], H2 = h, W2 = w;
    x.save(); x.translate(ux, bas(i, q.upp)); x.rotate((q.luta || 0) * Math.PI / 180); x.scale(1 + 0.5 * (q.tryck || 0), 1 - (q.tryck || 0));
    x.drawImage(KROPP[i], -W2 / 2, -H2, W2, H2);
    // ansiktet: s = kroppens skala, (0, 0) mellan ögonen
    const s = h / 118, [tx, ty] = q.titt || [0, 0], gap = q.gap || 0, glad = q.glad || 0;
    x.translate(tx * 0.5 * s, -H2 * 0.66 + ty * 0.5 * s); x.scale(s, s); x.lineCap = x.lineJoin = 'round';
    x.fillStyle = 'rgba(240,92,110,0.5)'; for (const r of [-1, 1]) { x.beginPath(); x.ellipse(r * 25, 13, 8, 5.5, 0, 0, 7); x.fill(); }
    for (const r of [-1, 1]) {
      if (glad > 0.5) { x.strokeStyle = '#2B1A17'; x.lineWidth = 3.4; x.beginPath(); x.arc(r * 16, 3, 6.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
      else { x.fillStyle = '#2B1A17'; x.beginPath(); x.ellipse(r * 16 + tx * 0.25, ty * 0.25, 5.6, Math.max(0.9, 7 * (1 - (q.blink || 0))), 0, 0, 7); x.fill();
        if ((q.blink || 0) < 0.5) { x.fillStyle = '#FFF'; x.beginPath(); x.arc(r * 16 + 2 + tx * 0.25, -2.6 + ty * 0.25, 2, 0, 7); x.fill(); } } }
    // näbben: en liten gul ruta; gapar rakt fram (övre halvan går upp, undre ner, mjukt rosa gap emellan)
    const nb = 10 + 3 * gap, up = 6 + 7 * gap, ner = 6 + 10 * gap, y0 = 14;
    if (gap > 0.04) { x.fillStyle = '#C4513F'; x.beginPath(); x.moveTo(-nb, y0); x.quadraticCurveTo(0, y0 - up * 1.7, nb, y0); x.quadraticCurveTo(0, y0 + ner * 1.7, -nb, y0); x.fill();
      x.fillStyle = '#F08A80'; x.beginPath(); x.ellipse(0, y0 + ner * 0.35, nb * 0.5, ner * 0.3, 0, 0, 7); x.fill(); }
    x.strokeStyle = '#E99A1C'; x.lineWidth = 1.4;
    const bit = (yc, sp) => { x.fillStyle = '#FFC23C'; x.beginPath(); x.moveTo(-nb, y0); x.quadraticCurveTo(-nb * 0.4, yc, 0, sp); x.quadraticCurveTo(nb * 0.4, yc, nb, y0);
      const inn = gap * 0.55; x.quadraticCurveTo(0, lerp(y0, sp, inn), -nb, y0); x.fill(); x.stroke(); };
    bit(y0 - up * 0.9, y0 - up); bit(y0 + ner * 0.95, y0 + ner);
    x.restore();
  }
  function rita(L) {
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(S, 0, 0, S, -X0 * S, -Y0 * S);
    // håligheten: boets bortre kant, mörkare, bakom allt
    x.save(); x.beginPath(); x.moveTo(50, 124); x.quadraticCurveTo(60, 92, 120, 88); x.quadraticCurveTo(202, 82, 284, 88); x.quadraticCurveTo(346, 92, 354, 124); x.quadraticCurveTo(202, 160, 50, 124); x.closePath();
    x.strokeStyle = VIT; x.lineWidth = 6; x.stroke(); x.clip(); x.drawImage(HAL, 40, 70, 330, 110); x.restore();
    AGG.forEach((A, j) => { const q = L[NR[j]], vagg = q.vagg || 0;
      x.save(); x.translate(A.x, A.topp + A.hojd); x.rotate(vagg * Math.PI / 180); x.translate(-A.x, -A.topp - A.hojd);
      if (!q.oppen) { heltAgg(A, q.spricka || 0); x.restore(); return; }
      // locket: följer ungens huvud upp som en hatt, tippar sedan av utåt och lägger sig bakom ungen (mitten: ligger kvar som hatt)
      const i = NR[j], o = q.oppen, av = mjuk(q.av || 0), sida = [-1, 1, 1][i], upp = q.upp;
      const topp = bas(i, upp) - UNGE_H[i], lyft = Math.min(-6 * o, topp - 14 - A.topp);   // skalets topp 14 px över ungens huvud
      const sj = SJUNK[i] * mjuk(upp), skal = f => { x.save(); x.translate(0, sj); f(A); x.restore(); };
      skal(skalBak);
      const L0 = [lerp(0, sida * 30, av), lerp(lyft, 20, av) - 75 * Math.sin(Math.PI * av), lerp((q.hattV || 0) * Math.PI / 180, sida * 1.25, av), lerp(1, 0.86, av)];
      if (av > 0.5) lock(A, ...L0);
      x.save(); { const p = new Path2D(); p.rect(X0, Y0, W, A.topp + SPRICK + sj - 6 - Y0); p.addPath(agg({ ...A, rx: A.rx - 3 }), new DOMMatrix().translate(0, sj)); x.clip(p); } unge(i, q); x.restore();   // i skalet syns bara det som är inne i det
      skal(skalFram);
      if (av <= 0.5) lock(A, ...L0);
      x.restore(); });
    x.drawImage(fram, 0, 0);
    return c;
  }
  return { c, rita };
}

// maskarna: mjuka små rosa maskar som hänger i mammans näbb. lista = [{ v vinkel, l längd, ner: hur långt den släppts, klippY: allt under
// ungens mun göms }], mått i duken 60 × 60, spetsen i (30, 6)
export function maskDuk() { const c = duk(360, 360); return { c, rita(lista, t) {
  const x = c.getContext('2d'); x.setTransform(6, 0, 0, 6, 180, 36); x.clearRect(-30, -6, 60, 60);
  lista.forEach((m, j) => { x.save(); x.beginPath(); x.rect(-30, -6, 60, 6 + Math.max(0, m.klippY)); x.clip(); x.translate(m.dx || 0, m.ner); x.rotate(m.v);
    const pt = u => [2.6 * Math.sin(u * 5 + t * 5 + j * 2) * u, m.l * u], p = () => { x.beginPath(); for (let i = 0; i <= 16; i++) x[i ? 'lineTo' : 'moveTo'](...pt(i / 16)); };
    x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#FFFDF6'; x.lineWidth = 8.6; p(); x.stroke(); x.strokeStyle = '#EE9AA0'; x.lineWidth = 6.2; p(); x.stroke();
    x.strokeStyle = 'rgba(205,104,116,0.6)'; x.lineWidth = 0.9; for (const u of [0.3, 0.5, 0.7]) { const [px, py] = pt(u); x.beginPath(); x.moveTo(px - 2.5, py - 0.4); x.quadraticCurveTo(px, py + 1, px + 2.5, py - 0.4); x.stroke(); }
    x.restore(); }); } }; }
