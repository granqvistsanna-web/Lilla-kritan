// Pappersdockan (utkast 1 av 101, 2026-12-19): Sannas rosa långhals på fyra ben ur lagren i
// assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/ (riggen rigg.html), som en modul med färg och poser.
// Lagerkoordinater 1344×756, figuren tittar åt vänster. Ansiktet ritas i kod (inga kinder), halsen står still, huvudet vrids,
// mjuk skugga mellan lagren och vit klistermärkeskant runt hela figuren (3 px + 1 % av höjden i bild). Fötterna står still medan de bär.
//
//   await ladda(mapp)                     lagren (en gång)
//   const f = figur({ hue, matt, ljus, horn, fro })   en färgad figur: hue = figurens nyans i grader (rosa 353 = oförändrad)
//   rita(ctx, f, pose, t, x, y, h, spegel)  fötterna i (x, y), figurens höjd h px, spegel = tittar åt höger
//   pose: { v (fart i px/s i bild, ger gången), huvud (grader, + = nosen upp), rop (0–1, o-mun), nick (0–1), skutt (px),
//           sank (0–1, sätter sig), lut (grader, hela figuren), mun ('le' | 'glad' | 'ledsen'), tugg (0–1), blick [dx, dy],
//           skaka (0–1, skakar på huvudet), vrid (0–1, vrider huvudet mot tittaren), stora (0–1, stora ögon), svans (grader), horn [a, b, c] (studs 0–1 per horn), blink (true/false/undefined = själv) }

const LAGER = ['kropp', 'huvud', 'svans', 'ben-bort-fram', 'ben-nara-bak', 'ben-nara-fram'];
export const FOT = [665, 670], HOJD = 600;   // fötternas mitt och figurens höjd i lagrets px (huvudets topp y 78)
const UT = [280, 0, 820, 740];               // utsnittet som ritas (x, y, b, h)
const PI = Math.PI;
const BEN = {
  'ben-bort-fram': { v: [532, 560], len: 96, fas: 0.5 },
  'kod-bort-bak': { v: [721, 566], len: 83, fas: 0.0, kod: { x0: 691, x1: 751, topp: 500, botten: 649 } },
  'ben-nara-fram': { v: [617, 560], len: 115, fas: 0.0 },
  'ben-nara-bak': { v: [787, 560], len: 108, fas: 0.5 } };
const SVANS = [850, 530], HUVUD = [505, 300];
const OGA = [[401, 175, 10, 14.5], [497, 198, 13, 18]], NOS = [[366, 214], [384, 218]];
const T = 0.95, BETA = 0.6, L = 34, LYFT = 9;
export const STEG = L / (BETA * T);          // fart i lagrets px/s när gången har full amplitud

const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = s; });
let BAS = null;
export async function ladda(mapp) {
  if (BAS) return; BAS = {};
  for (const n of LAGER) BAS[n] = await img(mapp + n + '.png');
}

// ---- färg: rosa (nyans ~353°) vrids till figurens nyans; magen och tårna (krämvita, nyans ~18°) står kvar ----
const ROSA = 353;
function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360 / 360; if (!s) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1;
    return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p); };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)]; }
const vinkel = (a, b) => { const d = Math.abs(((a - b) % 360 + 540) % 360 - 180); return d; };
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
function tonFn({ hue = ROSA, matt = 1, ljus = 0 }) {
  return (r, g, b) => { const [h, s, l] = rgb2hsl(r, g, b), w = 1 - ss(12, 24, vinkel(h, ROSA));
    if (w <= 0 || hue === ROSA && matt === 1 && !ljus) return [r, g, b];
    return hsl2rgb(h + w * (hue - ROSA), Math.min(1, s * (1 + w * (matt - 1))), Math.min(0.97, l + w * ljus * (1 - l) * (l > 0.5 ? 1 : 0.6))); };
}
function tonaBild(bild, ton) {
  const c = document.createElement('canvas'); c.width = bild.width; c.height = bild.height;
  const x = c.getContext('2d'); x.drawImage(bild, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const [r, g, b] = ton(p[i], p[i + 1], p[i + 2]); p[i] = r; p[i + 1] = g; p[i + 2] = b; }
  x.putImageData(d, 0, 0); return c;
}
const css = a => `rgb(${a.map(v => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;

export function figur(o = {}) {
  const ton = tonFn(o), B = {};
  for (const n of LAGER) B[n] = tonaBild(BAS[n], ton);
  const f = c => css(ton(...c));
  return { B, o, horn: !!o.horn, fro: o.fro ?? 0, buf: null,
    FARG: { ben: ton(196, 90, 110), kant: f([160, 52, 74]), mun: f([110, 40, 55]), nos: f([150, 50, 70]), rop: f([120, 40, 58]), skugga: ton(120, 35, 55) } };
}

// ---- gången: fotens x-förskjutning och lyft (rigg.html) ----
function fot(b, t, amp) {
  let p = ((t / T + b.fas) % 1 + 1) % 1, dx, lyft = 0;
  if (p < BETA) dx = L * (0.5 - p / BETA);
  else { const q = (p - BETA) / (1 - BETA), e = q * q * (3 - 2 * q); dx = L * (-0.5 + e); lyft = LYFT * Math.sin(PI * q); }
  return [-dx * amp, lyft * amp];   // foten som bär glider bakåt (mot svansen), figuren går framåt (mot nosen)
}
function kodben(c, k, F) {
  const { x0, x1, topp, botten } = k, farg = F.ben, w = x1 - x0, r = w / 2, rb = w * 0.28;
  const p = new Path2D(); p.moveTo(x0, topp + r); p.arc(x0 + r, topp + r, r, PI, 0); p.lineTo(x1, botten - rb);
  p.quadraticCurveTo(x1, botten, x1 - rb, botten); p.lineTo(x0 + rb, botten); p.quadraticCurveTo(x0 - 3, botten, x0 - 2, botten - rb); p.closePath();
  const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, css(farg.map(v => v + 10))); g.addColorStop(1, css(farg.map(v => v - 14)));
  c.fillStyle = g; c.fill(p);
  c.save(); c.clip(p); c.fillStyle = 'rgb(250,218,205)'; c.strokeStyle = F.kant; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const tx = x0 + w * (0.25 + i * 0.25); c.beginPath(); c.ellipse(tx, botten, w * 0.1, w * 0.13, 0, PI, 2 * PI); c.fill(); c.stroke(); }
  c.restore(); c.strokeStyle = F.kant; c.lineWidth = 3.2; c.stroke(p);
}
function ben(c, f, namn, t, st) {
  const b = BEN[namn], [dx, ly] = fot(b, t, st.amp), sq = 1 - 0.38 * st.sank;
  c.save(); c.translate(b.v[0], b.v[1] - ly); c.rotate(-Math.atan2(dx, b.len)); c.scale(1, sq); c.translate(-b.v[0], -b.v[1]);
  if (b.kod) kodben(c, b.kod, f.FARG); else c.drawImage(f.B[namn], 0, 0); c.restore();
}
// tre horn (triceratopsen i utkast 1): två pannhorn på hjässan och ett på nosen, bakom huvudet så att roten göms
const HORN = [[432, 96, -18, 44], [478, 104, 8, 40], [362, 168, -42, 34]];
function horn(c, f, st) {
  for (let i = 0; i < 3; i++) { const [x, y, v, l] = HORN[i], s = st.horn?.[i] ?? 0, ll = l * (1 + 0.35 * s);
    c.save(); c.translate(x, y + 26); c.rotate(v * PI / 180); c.translate(0, -6 * s);
    c.beginPath(); c.moveTo(-15, 0); c.quadraticCurveTo(-11, -ll * 0.7, -2, -ll - 16); c.quadraticCurveTo(9, -ll * 0.6, 15, 0); c.closePath();
    c.fillStyle = 'rgb(250,232,212)'; c.fill(); c.strokeStyle = f.FARG.kant; c.lineWidth = 3.4; c.stroke(); c.restore(); }
}
function ansikte(c, f, st) {
  const F = f.FARG, [bx, by] = st.blick, st2 = 1 + 0.22 * st.stora;
  for (const [x, y, rx0, ry0] of OGA) {
    const rx = rx0 * st2, ry = ry0 * st2;
    if (st.blink) { c.strokeStyle = 'rgb(70,35,40)'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - rx, y + 3); c.quadraticCurveTo(x, y + 10, x + rx, y + 3); c.stroke(); continue; }
    const ox = x + bx * rx0 * 0.35, oy = y + by * ry0 * 0.3;
    c.fillStyle = 'rgb(62,34,36)'; c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 2 * PI); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ox + rx * 0.3, oy - ry * 0.4, rx * 0.32, ry * 0.26, 0, 0, 2 * PI); c.fill();
    c.beginPath(); c.arc(ox - rx * 0.25, oy + ry * 0.3, rx * 0.13, 0, 2 * PI); c.fill();
  }
  c.fillStyle = F.nos; c.globalAlpha = 0.75; for (const [x, y] of NOS) { c.beginPath(); c.ellipse(x, y, 3.6, 2.8, 0.2, 0, 2 * PI); c.fill(); } c.globalAlpha = 1;
  c.strokeStyle = F.mun; c.lineWidth = 3.4; c.lineCap = 'round';
  if (st.blad) { c.save(); c.translate(392, 268); c.rotate(-0.5); c.fillStyle = '#5BA64E'; c.strokeStyle = '#3A7A38'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-40, -22, -86, -6); c.quadraticCurveTo(-42, 10, 0, 0); c.fill(); c.stroke(); c.restore(); }
  const oppen = Math.max(st.rop, st.tugg * 0.55);
  if (oppen > 0.05) { c.fillStyle = F.rop; c.beginPath(); c.ellipse(405, 266, 6 + 4 * oppen, 4 + 8 * oppen, 0, 0, 2 * PI); c.fill(); return; }
  c.beginPath();
  if (st.mun === 'ledsen') { c.moveTo(382, 266); c.quadraticCurveTo(404, 254, 426, 266); }
  else if (st.mun === 'glad') { c.moveTo(374, 254); c.quadraticCurveTo(404, 280, 436, 254); }
  else { c.moveTo(378, 256); c.quadraticCurveTo(404, 270, 432, 258); }
  c.stroke();
}
function lagg(c, f, t, st, skugga) {
  const sk = on => { c.shadowColor = on && skugga ? `rgba(${f.FARG.skugga.map(Math.round).join(',')},0.32)` : 'transparent'; c.shadowBlur = 9 * st.k; c.shadowOffsetX = -2 * st.k; c.shadowOffsetY = 3 * st.k; };
  const sjunk = 2 * st.andas - st.studs + 40 * st.sank;   // andning, en liten studs per steg, sitter
  sk(false); c.save(); c.translate(...SVANS); c.rotate(st.svans * PI / 180); c.translate(-SVANS[0], -SVANS[1]); c.translate(0, sjunk); c.drawImage(f.B.svans, 0, 0); c.restore();
  ben(c, f, 'ben-bort-fram', t, st); ben(c, f, 'kod-bort-bak', t, st);
  sk(true); ben(c, f, 'ben-nara-fram', t, st); ben(c, f, 'ben-nara-bak', t, st);
  c.save(); c.translate(0, sjunk); sk(true); c.drawImage(f.B.kropp, 0, 0);
  c.save(); c.translate(...HUVUD); c.rotate(st.huvud * PI / 180);
  // vrida huvudet mot tittaren (vrid 0–1): huvudet blir smalare kring halsen och ögonen tittar ut; skaka: huvudet smalnar och vidgas i takt
  c.scale(1 - 0.16 * st.vrid - 0.07 * Math.abs(st.skak), 1); c.rotate(4 * st.skak * PI / 180); c.translate(-HUVUD[0], -HUVUD[1]);
  if (st.vrid) st.blick = [st.blick[0] - 0.7 * st.vrid, st.blick[1] + 0.2 * st.vrid];
  if (f.horn) { sk(false); horn(c, f, st); }
  sk(true); c.drawImage(f.B.huvud, 0, 0); sk(false); ansikte(c, f, st); c.restore(); c.restore(); sk(false);
}
const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

export function rita(ctx, f, pose, t, x, y, h, spegel = false) {
  const k = h / HOJD, kant = Math.max(2, 8 * k),   // vit kant 8 px i lagret (Sanna 2026-12-19: "a bit thinner white rim")
    pad = Math.ceil(kant + 4), W = Math.ceil(UT[2] * k) + 2 * pad, H = Math.ceil(UT[3] * k) + 2 * pad;
  if (!f.buf || f.buf.W < W || f.buf.H < H) f.buf = { W: Math.max(W, f.buf?.W || 0), H: Math.max(H, f.buf?.H || 0) }, ['F', 'M', 'R'].forEach(n => f.buf[n] = duk(f.buf.W, f.buf.H));
  const { F, M, R } = f.buf, tt = t + f.fro;
  const blink = pose.blink ?? ((tt % 3.9) < 0.12);
  const behov = Math.abs(pose.v || 0) / (STEG * k), amp = Math.min(1.2, behov), takt = behov > 1.2 ? behov / 1.2 : 1;   // små figurer tar fler steg
  const nick = pose.nick ? pose.nick * Math.sin(tt * 2 * PI / 0.6) : 0;                       // nicka: upp och ner
  const skak = pose.skaka ? pose.skaka * Math.sin(tt * 2 * PI / 0.36) : 0;                   // skaka på huvudet: snabb vridning fram och tillbaka
  const st = { k, amp, blink, andas: Math.sin(tt * 2 * PI / 2.6), sank: pose.sank || 0, rop: pose.rop || 0, tugg: pose.tugg ? Math.max(0, Math.sin(tt * 2 * PI / 0.5)) * pose.tugg : 0,
    huvud: (pose.huvud || 0) + 7 * nick, skak, vrid: pose.vrid || 0, svans: (pose.svans || 0) + 2 * Math.sin(tt * 2 * PI / 1.9) + 3 * amp * Math.sin(tt * 2 * PI / T),
    mun: pose.mun || 'le', blad: pose.blad, blick: pose.blick || [0, 0], stora: pose.stora || 0, horn: pose.horn };
  // gångfasen: fötterna står still medan de bär, så fasen räknas på tiden (rörelsen i bild kommer ur pose.v)
  const vt = ((pose.v || 0) * (spegel ? 1 : -1) < 0 ? -tt : tt) * takt;   // backar: gången baklänges
  st.studs = amp * 4 * (0.5 - 0.5 * Math.cos(4 * PI * vt / T));
  for (const [C, sk] of [[F, true], [M, false]]) { const c = C.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, C.width, C.height);
    c.translate(pad, pad); c.scale(k, k); c.translate(-UT[0], -UT[1]); lagg(c, f, vt, st, sk); }
  const fc = F.getContext('2d'); fc.setTransform(1, 0, 0, 1, 0, 0); fc.globalCompositeOperation = 'destination-in'; fc.drawImage(M, 0, 0); fc.globalCompositeOperation = 'source-over';
  const r = R.getContext('2d'); r.setTransform(1, 0, 0, 1, 0, 0); r.clearRect(0, 0, R.width, R.height);
  for (let a = 0; a < 360; a += 22.5) r.drawImage(M, kant * Math.cos(a * PI / 180), kant * Math.sin(a * PI / 180));
  r.globalCompositeOperation = 'source-in'; r.fillStyle = '#fcfbf7'; r.fillRect(0, 0, R.width, R.height); r.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.translate(x, y - (pose.skutt || 0)); ctx.rotate((pose.lut || 0) * PI / 180); if (spegel) ctx.scale(-1, 1);
  const ox = -(FOT[0] - UT[0]) * k - pad, oy = -(FOT[1] - UT[1]) * k - pad;
  ctx.shadowColor = 'rgba(40,60,30,0.22)'; ctx.shadowBlur = 0.03 * h; ctx.shadowOffsetY = 0.012 * h;
  ctx.drawImage(R, 0, 0, W, H, ox, oy, W, H); ctx.shadowColor = 'transparent';
  ctx.drawImage(F, 0, 0, W, H, ox, oy, W, H); ctx.restore();
}
// var huvudet är i bild (för kameran, glimtar och kritringen): mitten av huvudet
export function huvudPos(x, y, h, spegel = false, pose = {}) {
  const k = h / HOJD, dx = (470 - FOT[0]) * k, dy = (200 - FOT[1]) * k + 40 * (pose.sank || 0) * k - (pose.skutt || 0);
  return [x + (spegel ? -dx : dx), y + dy];
}
// nosens spets (för kontakt med andra figurer)
export const NOSX = (339 - FOT[0]) / HOJD, BAKX = (1004 - FOT[0]) / HOJD;
