// 101 Var är mamma? – utkast 1 (2026-12-19): hela avsnittet med pappersdockan (dino-docka.js) i olika färger, i en enkel 2D-värld:
// krämpapper, gröna kullar, Vattenfallsberget långt borta, ormbunkar i lager med parallax. Raderna, tiderna och ljuden är storyboardens
// (../storyboard/rader.mjs, läses bara). Varje rad har en funktion ROW[id](u) som ger läget u sekunder in i raden; bild(T) ritar det.
// Kritan, kartan och teckningarna är SVG (verktyg/kritan-ritar.js) som ritas in i duken som bild.
import { ladda, figur, rita, huvudPos, NOSX, HOJD, FOT } from './dino-docka.js';
import { RADER } from '../storyboard/rader.mjs';

const Q = +(new URLSearchParams(location.search).get('q') || 1);
const CV = document.getElementById('bild'); CV.width = 1920 * Q; CV.height = 1080 * Q; CV.style.width = CV.width + 'px';
const X = CV.getContext('2d');
const PI = Math.PI, G = 900;   // marken (fötterna) i huvudlagret
const K_ = '/assets/karaktarer/', R_ = '/assets/rekvisita/';
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });
const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const kl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mjuk = t => (t = kl(t), t * t * (3 - 2 * t)), lerp = (a, b, t) => a + (b - a) * t;
// nyckelrutor: kf(u, [[t, v], …]) mjukt mellan rutorna, konstant utanför
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return lerp(k[i - 1][1], k[i][1], mjuk((u - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))); return k.at(-1)[1]; };
const bump = (u, t0, d) => (u < t0 || u > t0 + d) ? 0 : Math.sin(PI * (u - t0) / d);       // 0 → 1 → 0
const hall = (u, a, b, f = 0.25) => mjuk((u - a) / f) * (1 - mjuk((u - b) / f));          // 0 → 1, håll, → 0
const skaka = (u, a, b, amp = 6) => (u > a && u < b) ? amp * Math.sin(2 * PI * (u - a) / 0.36) * Math.sin(PI * (u - a) / (b - a)) : 0;
let SEED = 7; const rnd = () => (SEED = (SEED * 16807) % 2147483647) / 2147483647;

// ---- radernas tider ----
let T0 = 0; const START = {}; for (const r of RADER) { START[r.id] = T0; r.t = T0; T0 += r.d; }
const LANGD = T0, D = id => RADER.find(r => r.id === id).d;

// ---- figurerna: samma docka, olika färger. Hjälten rosa, mamma större, syskonen mindre ----
await ladda('/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/');
const FIG = {
  dinon: figur({ hue: 353, fro: 0 }),
  mamma: figur({ hue: 272, matt: 0.62, ljus: 0.06, fro: 1.3 }),
  s1: figur({ hue: 46, matt: 1.05, ljus: 0.1, fro: 0.6 }),
  s2: figur({ hue: 176, matt: 0.62, ljus: 0.05, fro: 2.1 }),
  s3: figur({ hue: 208, matt: 0.75, ljus: 0.08, fro: 2.9 }),
  tri: figur({ hue: 24, matt: 0.95, ljus: 0.02, horn: true, fro: 1.7 }),
};
const H = { dinon: 330, mamma: 520, s1: 225, s2: 215, s3: 220, tri: 430 };
// Hjälten ur den delade riggen (dino-docka.js: sitta, uttryck, gång; framvyn dino-fram.js när huvudet vrids mot oss).
// Familjen och triceratopsen är kvar i den färgade kopian (./dino-docka.js). Radernas pose-fält översätts här.
const RIGG = '/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/';
const [DOCKA, FRAMVY] = await Promise.all([DinoDocka.ladda(RIGG), DinoFram.ladda(RIGG + 'framvy/')]);
const { blanda: bl, pose: dp, POSER, ss: dss } = DinoDocka, STEG = 34 / (0.6 * 0.95);
function hjalte(ctx, p, T, x, y, h, spegel) {
  const k = h / HOJD, amp = Math.min(1, Math.abs(p.v || 0) / (STEG * k));
  let st = amp > 0.02 ? bl(dp('sta', T), dp('ga', T * Math.max(1, Math.abs(p.v || 0) / (STEG * k))), amp) : dp('sta', T);
  if (p.sank) st = bl(st, POSER.hukaHopp, Math.min(1, p.sank / 0.3));            // gunga i knäna inför ett hopp
  if (p.sitta) { st = bl(st, POSER.sitta, p.sitta); st.vik = dss(0.35, 0.9, p.sitta); }
  st.huvud += (p.huvud || 0) + (p.nick ? 7 * p.nick * Math.sin(T * 2 * PI / 0.6) : 0) + (p.skaka ? 5 * p.skaka * Math.sin(T * 2 * PI / 0.36) : 0);
  st.svans += p.svans || 0; st.rop = p.rop || 0; st.mun = p.tugg ? p.tugg * Math.max(0, Math.sin(T * 2 * PI / 0.5)) : 0;
  if (p.blick) { st.titt = 4 * p.blick[0]; st.tittY = 5 * p.blick[1]; }
  st.uttryck = p.mun === 'ledsen' ? 'ledsen' : (p.stora || 0) > 0.5 ? 'kawaii' : 'lugn';
  if (p.mun === 'glad') { st.skratt = 0.45; st.kind = 0.5; }
  const fram = kl(((p.vrid || 0) - 0.35) / 0.3);                                   // vrid 0–1: tonar över till framvyn
  ctx.save(); ctx.translate(x, y - (p.skutt || 0)); ctx.rotate((p.lut || 0) * PI / 180);
  if (fram < 1) { ctx.save(); ctx.globalAlpha = 1 - fram; ctx.scale(spegel ? -k : k, k); ctx.translate(-FOT[0], -FOT[1]);
    const info = DOCKA.rita(ctx, st, { markskugga: false, t: T });
    if (p.blad) { const [mx, my] = info.mun; ctx.translate(mx, my); ctx.rotate(info.munVinkel - 0.5); ctx.fillStyle = '#5BA64E'; ctx.strokeStyle = '#3A7A38'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-40, -22, -86, -6); ctx.quadraticCurveTo(-42, 10, 0, 0); ctx.fill(); ctx.stroke(); }
    ctx.restore(); }
  if (fram > 0) { const kf_ = h / 650; ctx.globalAlpha = fram; ctx.scale(kf_, kf_); ctx.translate(-DinoFram.FOT[0], -DinoFram.FOT[1]); FRAMVY.rita(ctx, T, { ga: 0, markskugga: false }); }
  ctx.restore();
}

// ---- sakerna ----
const BLD = {};
for (const [n, f] of Object.entries({ liten: R_ + 'stenar-dino/cut/sten-liten.png', stor: R_ + 'stenar-dino/cut/sten-stor.png', spar: R_ + 'fotspar-dino/cut/fotspar-dino.png',
  tkropp: R_ + 'trollslanda/cut/trollslanda-kropp.png', tvinge: R_ + 'trollslanda/cut/trollslanda-vinge.png' })) BLD[n] = await img(f);
const KONTUR = {}; for (const n of ['sten-liten', 'sten-stor']) KONTUR[n] = (await (await fetch(R_ + `stenar-dino/cut/${n}-kontur.json`)).json()).d;
KONTUR.spar = (await (await fetch(R_ + 'fotspar-dino/cut/fotspar-dino-kontur.json')).json()).d;
const STEN = { liten: { x: 640, h: 56 }, stor: { x: 840, h: 182 } };   // stenarnas plats och höjd i huvudlagret (top där man står: G - 0.9 h)
const dataURL = async src => { const b = await (await fetch(src)).blob(); return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); };
const KRITA_DATA = await dataURL(KRITAN.BILD), BLD_DATA = { 'sten-liten': await dataURL(R_ + 'stenar-dino/cut/sten-liten.png'), 'sten-stor': await dataURL(R_ + 'stenar-dino/cut/sten-stor.png'), spar: await dataURL(R_ + 'fotspar-dino/cut/fotspar-dino.png') };
await document.fonts.load('700 100px Fredoka');

// ---- ormbunkar: några buskar ritade en gång (blad med småblad), sedan bara utplacerade ----
function ormbunke(seed, w, h, ton) {
  SEED = seed; const c = duk(w, h), x = c.getContext('2d'), n = 7 + Math.floor(rnd() * 3);
  const blad = []; for (let i = 0; i < n; i++) blad.push({ a: lerp(-68, 68, (i + rnd() * 0.6) / n) * PI / 180, l: h * lerp(0.72, 0.98, rnd()), f: rnd() });
  blad.sort((a, b) => a.f - b.f);
  for (const b of blad) {
    const col = b.f < 0.5 ? ton[0] : ton[1], [bx, by] = [w / 2, h - 4];
    const ex = bx + Math.sin(b.a) * b.l * 0.62, ey = by - Math.cos(b.a) * b.l, cx = bx + Math.sin(b.a) * b.l * 0.15, cy = by - b.l * 0.7;
    const P = s => [(1 - s) ** 2 * bx + 2 * (1 - s) * s * cx + s * s * ex, (1 - s) ** 2 * by + 2 * (1 - s) * s * cy + s * s * ey];
    x.fillStyle = col;
    for (let s = 0.12; s < 0.97; s += 0.06) {          // småbladen, mindre mot toppen
      const [px, py] = P(s), [qx, qy] = P(s + 0.01), ang = Math.atan2(qy - py, qx - px), L = w * 0.16 * (1 - s * 0.85) + 4;
      for (const sid of [-1, 1]) { x.save(); x.translate(px, py); x.rotate(ang + sid * 1.05); x.beginPath(); x.ellipse(L * 0.55, 0, L * 0.6, L * 0.2 + 2, 0, 0, 2 * PI); x.fill(); x.restore(); }
    }
    x.strokeStyle = ton[2]; x.lineWidth = Math.max(2, w * 0.012); x.lineCap = 'round'; x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(cx, cy, ex, ey); x.stroke();
  }
  // kritkorn: ljusa strimmor
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,255,240,0.12)';
  for (let i = 0; i < w * h / 900; i++) x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 6 + rnd() * 10);
  x.fillStyle = 'rgba(30,60,30,0.1)'; for (let i = 0; i < w * h / 1400; i++) x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 4 + rnd() * 8);
  return c;
}
const TON = { nara: ['#4E9A4A', '#62B058', '#3A7A38'], mitt: ['#5FA557', '#76BC67', '#4A8C45'], fjarr: ['#8EC47C', '#A2D08E', '#7AB26A'] };
const SPR = {}; for (const [n, t] of Object.entries(TON)) SPR[n] = [0, 1, 2, 3].map(i => ormbunke(11 + i * 31 + n.length, 420, 520, t));
function palm(w, h) { const c = duk(w, h), x = c.getContext('2d'); x.fillStyle = '#B98552'; x.beginPath(); x.roundRect(w / 2 - 10, h * 0.42, 20, h * 0.58, 9); x.fill();
  x.fillStyle = '#9C6E42'; for (let y = h * 0.46; y < h; y += 16) x.fillRect(w / 2 - 10, y, 20, 4);
  for (const a of [-150, -120, -95, -70, -40, -15, -165]) { x.save(); x.translate(w / 2, h * 0.44); x.rotate(a * PI / 180); x.fillStyle = a % 2 ? '#5FAE58' : '#4F9C4B'; x.beginPath(); x.ellipse(w * 0.27, 0, w * 0.28, 12, 0, 0, 2 * PI); x.fill(); x.restore(); }
  return c; }
const PALM = palm(240, 300);
// kornet över hela bilden (papper) och en svag varm vinjett
const KORN = (() => { SEED = 99; const c = duk(960, 540), x = c.getContext('2d'); const d = x.createImageData(960, 540);
  for (let i = 0; i < d.data.length; i += 4) { const v = 236 + rnd() * 19; d.data[i] = v; d.data[i + 1] = v - 2; d.data[i + 2] = v - 8; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return c; })();

// ---- världen i lager: p = parallax (0 = himlen står still, 1 = figurernas lager) ----
let CAM = { x: 760, y: 540, z: 1 };
const lag = p => { const z = Math.pow(CAM.z, p), cx = CAM.x * p, cy = 540 + (CAM.y - 540) * p; return { z, X: wx => 960 + (wx - cx) * z, Y: wy => 540 + (wy - cy) * z }; };
const BERG = { x: 700, y: 620, b: 300, h: 210 };   // Vattenfallsberget i lagret p = 0,12
function himmel() { const g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#FBF6E8'); g.addColorStop(0.55, '#F5F1DF'); g.addColorStop(1, '#E9F0D6'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
  const l = lag(0.05); X.fillStyle = 'rgba(255,255,255,0.85)'; X.strokeStyle = '#C9DCE6'; X.lineWidth = 5;
  for (const [mx, my, s] of [[-300, 170, 1], [500, 120, 0.8], [1300, 210, 1.1], [2100, 140, 0.9]]) { const x = l.X(mx), y = l.Y(my);
    X.beginPath(); X.ellipse(x, y, 110 * s * l.z, 34 * s * l.z, 0, 0, 2 * PI); X.ellipse(x + 50 * s, y - 26 * s, 60 * s * l.z, 40 * s * l.z, 0, 0, 2 * PI); X.fill(); } }
function berg(l, sk = 1) {
  const x = l.X(BERG.x), y = l.Y(BERG.y), b = BERG.b * l.z * sk, h = BERG.h * l.z * sk;
  X.fillStyle = '#B49CDC'; X.beginPath(); X.moveTo(x - b / 2, y); X.bezierCurveTo(x - b * 0.25, y - h * 0.5, x - b * 0.12, y - h, x, y - h); X.bezierCurveTo(x + b * 0.12, y - h, x + b * 0.25, y - h * 0.5, x + b / 2, y); X.fill();
  X.fillStyle = '#9C84CE'; X.beginPath(); X.moveTo(x, y - h); X.bezierCurveTo(x + b * 0.12, y - h, x + b * 0.25, y - h * 0.5, x + b / 2, y); X.lineTo(x + b * 0.1, y); X.fill();
  X.strokeStyle = '#FFFFFF'; X.lineWidth = 0.05 * b; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - b * 0.03, y - h * 0.72); X.bezierCurveTo(x - b * 0.01, y - h * 0.45, x - b * 0.04, y - h * 0.25, x - b * 0.02, y - h * 0.04); X.stroke();
  X.fillStyle = '#97D6E8'; X.beginPath(); X.ellipse(x - b * 0.02, y - h * 0.02, b * 0.18, b * 0.04, 0, 0, 2 * PI); X.fill();
  return [x - b * 0.02, y - h * 0.4, b];
}
function kullar(p, y0, amp, farg, fas) { const l = lag(p); X.fillStyle = farg; X.beginPath(); X.moveTo(0, 1080);
  for (let sx = 0; sx <= 1920; sx += 24) { const wx = (sx - 960) / l.z + CAM.x * p; X.lineTo(sx, l.Y(y0 - amp * (0.6 + 0.4 * Math.sin(wx / 260 + fas)) - amp * 0.3 * Math.sin(wx / 97 + fas * 2))); }
  X.lineTo(1920, 1080); X.fill(); }
// en rad ormbunkar: steg = avstånd i lagret, h = höjd, glest = från vilket x de glesnar
function rad(p, y0, steg, h, sprites, t, o = {}) {
  const l = lag(p), w0 = (-960 / l.z + CAM.x * p) - 300, w1 = (960 / l.z + CAM.x * p) + 300;
  for (let i = Math.floor(w0 / steg); i * steg < w1; i++) {
    SEED = (((i * 7919 + Math.round(p * 1000)) % 2147483646) + 2147483646) % 2147483646 + 1; const jx = (rnd() - 0.5) * steg * 0.5, hh = h * lerp(0.82, 1.12, rnd()), sp = sprites[Math.floor(rnd() * sprites.length)];
    let wx = i * steg + jx; if (o.glest && wx > o.glest[0] && rnd() < kl((wx - o.glest[0]) / (o.glest[1] - o.glest[0]))) continue;
    if (o.hal && o.hal.some(([a, b]) => wx > a && wx < b)) continue;
    let svaj = 0.025 * Math.sin(t * 1.3 + i * 1.7);
    if (o.svaj && wx > o.svaj[0] && wx < o.svaj[1]) { svaj += o.svaj[2] * Math.sin(t * 9 + i); wx += o.svaj[3] ? o.svaj[3] * Math.sign(wx - (o.svaj[0] + o.svaj[1]) / 2) : 0; }
    const x = l.X(wx), y = l.Y(y0 + (rnd() - 0.5) * 16), sw = hh * 0.8 * l.z, sh = hh * l.z;
    if (x < -sw || x > 1920 + sw) continue;
    X.save(); X.translate(x, y); X.rotate(svaj); X.drawImage(sp, -sw / 2, -sh, sw, sh); X.restore();
  }
}
function palmer(t) { const l = lag(0.5); for (let i = -6; i < 14; i++) { const wx = i * 760 + (i % 3) * 120, x = l.X(wx), y = l.Y(690); const s = (0.8 + (i % 2) * 0.25) * l.z;
  if (x < -200 || x > 2120) continue; X.drawImage(PALM, x - 120 * s, y - 300 * s, 240 * s, 300 * s); } }
function mark() { const l = lag(1), y = l.Y(G - 30); const g = X.createLinearGradient(0, y, 0, 1080); g.addColorStop(0, '#B9D99A'); g.addColorStop(1, '#A7CE88'); X.fillStyle = g; X.fillRect(0, y, 1920, 1080 - y + 2); }

// ---- figurer, saker och skuggor i huvudlagret ----
function skugga(x, w) { const l = lag(1); X.fillStyle = 'rgba(60,90,50,0.16)'; X.beginPath(); X.ellipse(l.X(x), l.Y(G + 4), w * l.z, 10 * l.z, 0, 0, 2 * PI); X.fill(); }
function ritaFig(f, T) {
  const l = lag(1), h = (f.h || H[f.f]), x = l.X(f.x), y = l.Y(f.y ?? G);
  if ((f.y ?? G) >= G - 1 && !f.ingenSkugga) skugga(f.x, h * 0.62 * (1 - 0.3 * kl((f.pose?.skutt || 0) / 60)));
  (f.f === 'dinon' ? hjalte : (c, p, ...r) => rita(c, FIG[f.f], p, ...r))(X, f.pose || {}, T, x, y, h * l.z, !!f.spegel);
}
function ritaSten(n, s, T) {   // s = { x, f (fyllnad 0–1), d } – fylls inifrån när kritan ritat konturen
  const l = lag(1), b = BLD[n], h = STEN[n].h * l.z * (b.height / (b.height - 30)), w = h * b.width / b.height, x = l.X(s.x), y = l.Y(G + 6);
  X.fillStyle = 'rgba(60,90,50,0.18)'; X.beginPath(); X.ellipse(x, y - 4 * l.z, w * 0.42 * kl(s.f ?? 1), 9 * l.z, 0, 0, 2 * PI); X.fill();
  X.save(); if ((s.f ?? 1) < 1) { X.beginPath(); X.arc(x, y - h * 0.45, Math.max(w, h) * 0.75 * Math.pow(mjuk(s.f), 1.2), 0, 2 * PI); X.clip(); }
  X.drawImage(b, x - w / 2, y - h, w, h); X.restore();
}
function trollslanda(x, y, s, T, spegel) {   // kroppen och två vingar som slår
  const l = lag(1), sx = l.X(x), sy = l.Y(y), z = s * l.z, w = 170 * z, hh = w * BLD.tkropp.height / BLD.tkropp.width;
  X.save(); X.translate(sx, sy); if (spegel) X.scale(-1, 1);
  for (const [a, o] of [[-62, 0], [-32, 0.5]]) { X.save(); X.translate(-w * 0.08, -hh * 0.05); X.rotate((a + 10 * Math.sin(T * 60 + o * 3)) * PI / 180); X.globalAlpha = 0.85; X.drawImage(BLD.tvinge, -w * 0.03, -w * 0.15, w * 0.5, w * 0.21); X.restore(); }
  X.globalAlpha = 1; X.drawImage(BLD.tkropp, -w * 0.42, -hh / 2, w, hh); X.restore();
}
function glimt(x, y, r, a = 1) { if (a <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,246,200,${0.9 * a})`); g.addColorStop(0.35, `rgba(255,232,150,${0.45 * a})`); g.addColorStop(1, 'rgba(255,230,150,0)');
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }
// en punkt i en figurs lager (lagrets px) i världen
const lagerPos = (f, lx, ly) => { const k = (f.h || H[f.f]) / HOJD; return [f.x + (lx - FOT[0]) * k * (f.spegel ? -1 : 1), (f.y ?? G) + (ly - FOT[1]) * k - (f.pose?.skutt || 0)]; };
const varld = ([wx, wy]) => { const l = lag(1); return [l.X(wx), l.Y(wy)]; };

// ---- titeln i himlen (rad 01) ----
function titel(u) { const l = lag(0.3), txt = 'Var är mamma?', y = l.Y(-77), fs = 170; X.font = `700 ${fs}px Fredoka`; X.textBaseline = 'alphabetic';
  const W = X.measureText(txt).width; let x = 960 - W / 2;
  for (let i = 0; i < txt.length; i++) { const c = txt[i], w = X.measureText(c).width, a = kl((u - 0.5 - i * 0.16) / 0.3), s = a ? 1 + 0.25 * bump(u, 0.5 + i * 0.16, 0.45) : 0;
    if (s > 0) { X.save(); X.translate(x + w / 2, y); X.scale(s, s); X.lineJoin = 'round'; X.lineWidth = 18; X.strokeStyle = '#FFFDF6'; X.strokeText(c, -w / 2, 0); X.fillStyle = '#4E9A4A'; X.fillText(c, -w / 2, 0); X.restore(); }
    x += w; } }

// ---- SVG-lagret (kritan, kartan, teckningar) ritas in som bild ----
async function svg(inre) { if (!inre) return; const s = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1920" height="1080" viewBox="0 0 1920 1080">${inre}</svg>`;
  const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replaceAll(KRITAN.BILD, KRITA_DATA)); await i.decode(); X.drawImage(i, 0, 0, 1920, 1080); }
const krita = (x, y, v = 125, s = KRITAN.SKALA_SCEN * 1.25) => kritaBild(x, y, { s, v });
const VANTA = [1640, 300];
const svajPos = T => [VANTA[0] + 5 * Math.sin(T * 1.2), VANTA[1] + 4 * Math.sin(T * 1.7)];
// en teckning: bilden (data) med konturen d i bildens px, sätts med nedre mitten i (x, y) och höjden h; k = hur långt kritan ritat, f = fyllnad
function teckning(namn, x, y, h, k, f, T) {
  const b = namn === 'spar' ? BLD.spar : BLD[namn.slice(5)], s = h / b.height, ox = x - b.width * s / 2, oy = y - b.height * s;
  const r = ritBana([KONTUR[namn]], k, { attr: `fill="none" stroke="${KRITAN.LINJE}" stroke-width="${(KRITAN.BRED_BOK / s).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"`, t: T });
  const id = 'fy' + namn.replace(/\W/g, '');
  let html = '';
  if (f > 0) html += `<defs>${fyllMask(id, b.width / 2, b.height / 2, Math.max(b.width, b.height) * 0.72, f)}</defs><image href="${BLD_DATA[namn]}" width="${b.width}" height="${b.height}" clip-path="url(#${id})"/>`;
  html += `<g opacity="${linjeOpacitet(f).toFixed(3)}">${r.html}</g>`;
  return { html: `<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${s.toFixed(4)})">${html}</g>`, spets: [ox + r.spets[0] * s, oy + r.spets[1] * s] };
}

// ---- kartan (rad 14 och 36): kritans karta på papper, kopia av storyboardens (scen.js), dinons märke är pappersdockan ----
const VAGEN = 'M430 860 C560 840 640 790 720 760 S880 690 980 680 S1180 640 1270 590 S1380 500 1440 478';
const DINOP = [430, 870], MAMMAP = [1440, 448], SPARP = [600, 800];
const KAM = 'M-30 18 C-34 -30 0 -62 44 -60 C70 -58 74 -36 58 -30 C28 -40 4 -20 4 18Z';
const kritfyll = (id, w = 34) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="${w}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" result="d"/>`
  + `<feTurbulence type="fractalNoise" baseFrequency="0.05 0.32" numOctaves="2" seed="${w + 7}" result="s"/><feColorMatrix in="s" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.94  2.4 0 0 0 -1.35" result="w"/><feComposite in="w" in2="d" operator="in" result="w2"/><feMerge><feMergeNode in="d"/><feMergeNode in="w2"/></feMerge></filter>`;
const tuva = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-38, 0.9], [0, 1.15], [34, 0.85]].map(([a, l]) => `<path d="M-6 0 C-12 ${-30 * l} -6 ${-58 * l} 4 ${-70 * l} C10 ${-54 * l} 12 ${-28 * l} 6 0Z" transform="rotate(${a})"/>`).join('')}</g>`;
const palmS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-58" width="18" height="60" rx="8" fill="#B98552"/>${[-150, -115, -90, -65, -30].map(a => `<ellipse cx="0" cy="-28" rx="34" ry="11" fill="#5FAE58" transform="translate(0 -58) rotate(${a}) translate(30 28)"/>`).join('')}</g>`;
let DINO_DATA = '';
const KARTA_BAS = (() => { let k = '';
  k += `<defs>${kritfyll('kk')}${kritfyll('kf', 20)}<radialGradient id="papp" cx="50%" cy="45%" r="75%"><stop offset="0.6" stop-color="#FBF4E3"/><stop offset="1" stop-color="#EFE2C4"/></radialGradient>
    <clipPath id="dinoc"><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66"/></clipPath><mask id="vagm" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">{MASK}</mask></defs>`;
  k += '<rect width="1920" height="1080" fill="url(#papp)"/>';
  k += `<g filter="url(#kk)"><circle cx="210" cy="170" r="62" fill="#F6D570"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * PI / 4; return `<path d="M${210 + 82 * Math.cos(a)} ${170 + 82 * Math.sin(a)} L${210 + 108 * Math.cos(a)} ${170 + 108 * Math.sin(a)}" stroke="#F2C24E" stroke-width="12" stroke-linecap="round"/>`; }).join('')
    + `<path d="M0 470 C300 380 520 430 760 400 S1250 330 1500 380 S1800 420 1920 390 L1920 640 L0 650Z" fill="#CFE4A6"/>`
    + `<path d="M0 600 C260 540 520 600 800 560 S1300 520 1600 560 S1850 590 1920 570 L1920 1080 L0 1080Z" fill="#B7DA96"/>`
    + `<path d="M1370 482 C1440 380 1500 210 1560 150 C1590 118 1630 118 1660 150 C1720 210 1780 380 1850 482Z" fill="#B49CDC"/><path d="M1660 150 C1720 210 1780 380 1850 482 L1700 482 C1680 360 1660 230 1630 140Z" fill="#9C84CE"/>`
    + `<path d="M1560 492 C1470 525 1505 565 1420 592 C1340 618 1385 655 1295 690" fill="none" stroke="#97D6E8" stroke-width="18" stroke-linecap="round"/><ellipse cx="1600" cy="482" rx="78" ry="20" fill="#97D6E8"/>`
    + `<path d="M40 1080 C30 880 170 720 430 705 C720 690 990 730 1190 830 C1330 900 1330 1050 1290 1080Z" fill="#7DBF4E"/></g>`;
  k += `<path d="M1606 190 C1612 280 1598 380 1604 472" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"/>`;
  k += `<g filter="url(#kf)" fill="#3F8E3E">${[[150, 940], [250, 830], [330, 1010], [560, 960], [700, 880], [820, 1010], [930, 900], [1080, 980], [1150, 880], [480, 760], [640, 1040], [240, 1040]].map(([x, y], i) => tuva(x, y, 0.9 + (i % 3) * 0.15)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[300, 520, 1], [880, 470, 0.85], [1190, 520, 0.9], [1860, 640, 1.1], [90, 640, 0.9]].map(([x, y, s]) => palmS(x, y, s)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[1020, 150], [1260, 210]].map(([x, y]) => `<path d="M${x} ${y} c-40 0 -44 -46 -6 -48 c6 -30 56 -30 64 -2 c34 -4 40 46 4 50z" fill="#FFFFFF" stroke="#A9CFE6" stroke-width="7"/>`).join('')}</g>`;
  return k; })();
// kartan: vag = hur långt vägen är ritad, kam = { k, f } kammärket, glimt = dinons märke, spar = fotspåret (s, x, y)
function karta(o, T) {
  const v = ritBana([VAGEN], o.vag, { attr: 'fill="none" stroke="#fff" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"', t: 0 });
  let k = KARTA_BAS.replace('{MASK}', v.html)
    + `<path d="${VAGEN}" fill="none" stroke="#C0631F" stroke-width="15" stroke-linecap="round" stroke-dasharray="0.1 30" mask="url(#vagm)" filter="url(#kf)"/>`
    + `<circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="74" fill="#FFFFFF"/><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66" fill="#F8D2CC"/>`
    + `<image href="${DINO_DATA}" x="${DINOP[0] - 167}" y="${DINOP[1] - 96}" width="200" height="200" clip-path="url(#dinoc)"/>`;
  let spets = v.spets;
  if (o.kam) { const r = ritBana([KAM], o.kam.k, { attr: `fill="none" stroke="#A2531A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`, t: T });
    k += `<g transform="translate(${MAMMAP[0]} ${MAMMAP[1]})"><path d="${KAM}" fill="#F29A3A" stroke="#fff" stroke-width="8" stroke-linejoin="round" opacity="${mjuk(o.kam.f).toFixed(3)}"/><g opacity="${linjeOpacitet(o.kam.f).toFixed(3)}">${r.html}</g></g>`;
    spets = [MAMMAP[0] + r.spets[0], MAMMAP[1] + r.spets[1]]; }
  if (o.spar) k += `<g transform="translate(${o.spar.x} ${o.spar.y}) scale(${o.spar.s}) translate(-268 -301)"><image href="${BLD_DATA.spar}" width="536" height="602"/></g>`;
  return { html: k, spets };
}

// ---- utsikten (rad 12, 33–35): ängen uppifrån, ormbunkstopparna, stigen och Vattenfallsberget. z, fx, fy = zoom mot en punkt ----
const STIG = [[260, 1110], [520, 940], [760, 860], [980, 760], [1150, 700], [1290, 640], [1380, 600]];
const SPAR = (() => { const s = []; for (let i = 0; i < 14; i++) { const u = i / 13, p = stigP(u); s.push({ u, x: p[0] + (i % 2 ? 16 : -16) * (1 - u), y: p[1], s: lerp(0.15, 0.03, u), stor: i % 3 !== 2 }); } return s; })();
function stigP(u) { const n = STIG.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i; return [lerp(STIG[i][0], STIG[i + 1][0], f), lerp(STIG[i][1], STIG[i + 1][1], f)]; }
function utsikt(o, T) {
  const { z = 1, fx = 960, fy = 540 } = o;
  X.save(); X.translate(fx, fy); X.scale(z, z); X.translate(-fx, -fy);
  const g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#FBF6E8'); g.addColorStop(1, '#EEF3DC'); X.fillStyle = g; X.fillRect(-400, -400, 2720, 1880);
  const sb = CAM; CAM = { x: 1100, y: 540, z: 1 };
  const [bx, by, bb] = berg({ z: 1.9, X: wx => 1380, Y: wy => 600 }); CAM = sb;
  // kullar och fält i rader mot horisonten
  X.fillStyle = '#CFE4A6'; X.beginPath(); X.moveTo(-400, 640); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 600 - 22 * Math.sin(x / 210)); X.lineTo(2400, 1500); X.lineTo(-400, 1500); X.fill();
  X.fillStyle = '#B7DA96'; X.beginPath(); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 650 - 16 * Math.sin(x / 150 + 1)); X.lineTo(2400, 1500); X.lineTo(-400, 1500); X.fill();
  for (const [y, s, n] of [[660, 0.16, 'fjarr'], [700, 0.22, 'fjarr'], [760, 0.3, 'mitt'], [840, 0.42, 'mitt'], [950, 0.58, 'nara'], [1090, 0.8, 'nara']]) {
    SEED = Math.round(y * 13); const steg = 420 * s * 0.55;
    for (let x = -300; x < 2300; x += steg) { const sp = SPR[n][Math.floor(rnd() * 4)], h = 520 * s * lerp(0.85, 1.1, rnd()), xx = x + rnd() * steg * 0.4;
      if (o.stig) { const d = Math.min(...STIG.map(([sx, sy], i) => Math.abs(sy - y) < 90 * s / 0.3 ? Math.abs(sx - xx) : 1e9)); if (d < 130 * s / 0.3) continue; }
      X.save(); X.translate(xx, y); X.rotate(0.02 * Math.sin(T * 1.3 + x)); X.drawImage(sp, -h * 0.4, -h, h * 0.8, h); X.restore(); } }
  if (o.stig) {   // den trampade stigen med stora och små fotspår
    X.strokeStyle = '#D9E6B3'; X.lineCap = X.lineJoin = 'round';
    for (let i = 0; i < STIG.length - 1; i++) { X.lineWidth = lerp(150, 26, i / (STIG.length - 1)); X.beginPath(); X.moveTo(...STIG[i]); X.lineTo(...STIG[i + 1]); X.stroke(); }
    for (const s of SPAR) { const w = BLD.spar.width * s.s * (s.stor ? 1 : 0.65), h = w * BLD.spar.height / BLD.spar.width; X.globalAlpha = 0.85; X.drawImage(BLD.spar, s.x - w / 2, s.y - h / 2, w, h); X.globalAlpha = 1;
      if (o.glimtSpar !== undefined) glimt(s.x, s.y, 120 * s.s / 0.1, hall(o.glimtSpar, s.u * 1.1, s.u * 1.1 + 0.35, 0.12)); }
  }
  if (o.glimtBerg) glimt(bx, by, bb * 0.3, o.glimtBerg);
  X.restore();
  if (o.dino) { const p = o.dino; hjalte(X, p.pose || {}, T, p.x, p.y, p.h, true); }
}

// =============================================================================================================================
// RADERNA. Varje funktion ger { cam, fig: [{ id, f, x, y, h, spegel, d, pose }], … } u sekunder in i raden.
// =============================================================================================================================
const F0 = { mamma: 1250, s1: 940, s2: 765, s3: 590, dinon: 330 };   // där familjen stannar (rad 03–07)
const E02 = START['02'] + D('02');
const glid = a => a > 1 ? a - 0.5 : a * a / 2;   // gången saktar in mjukt innan de stannar
function familj(Tg, o = {}) {   // familjen på väg (rad 01–02) eller stilla (rad 03–07)
  const back = 25 * glid(Math.max(0, E02 - Tg));
  return [
    { id: 'mamma', f: 'mamma', x: F0.mamma - back, spegel: true, d: -0.3, pose: { huvud: 4, ...(o.mamma || {}) } },
    { id: 's1', f: 's1', x: F0.s1 - back, spegel: true, d: -0.2, pose: { huvud: -14, ...(o.s1 || {}) } },
    { id: 's2', f: 's2', x: F0.s2 - back, spegel: true, d: -0.1, pose: { huvud: -14, ...(o.s2 || {}) } },
    { id: 's3', f: 's3', x: F0.s3 - back, spegel: true, d: 0, pose: { huvud: -14, ...(o.s3 || {}) } },
    { id: 'dinon', f: 'dinon', x: F0.dinon - back, spegel: true, d: 0.1, pose: { huvud: 12, ...(o.dinon || {}) } },
  ];
}
const dino = (x, pose = {}, o = {}) => ({ id: 'dinon', f: 'dinon', x, spegel: true, d: 1, pose, ...o });
const tri = (x, pose = {}, o = {}) => ({ id: 'tri', f: 'tri', x, spegel: false, d: 0, pose, ...o });
const DX = 360, DX2 = 520, TX = 1000, TXS = 1300;   // dinons och triceratopsens platser i ängen
const STENTOPP = n => G - 0.86 * STEN[n].h;
const ROW = {
  '01': u => ({ cam: { x: 760, y: kf(u, [[3.2, -1150], [8.7, 540]]), z: 1 }, titel: u, orm: 'lag', fig: familj(START['01'] + u) }),
  '02': u => ({ cam: { x: 760, y: 540, z: 1 }, blad: kf(u, [[0, 0], [1.4, 1]]), orm: 'lag', fig: familj(START['02'] + u) }),
  '03': u => ({ cam: { x: kf(u, [[0, 760], [1.5, 1080]]), y: kf(u, [[0, 540], [1.5, 640]]), z: kf(u, [[0, 1], [1.5, 1.35]]) }, orm: 'lag',
    fig: familj(E02, { mamma: { huvud: kf(u, [[0.2, 4], [0.8, 12]]), mun: u > 0.5 ? 'glad' : 'le' }, s1: { huvud: kf(u, [[0.6, -14], [0.9, 6]]) }, s2: { huvud: kf(u, [[1.0, -14], [1.3, 6]]) }, s3: { huvud: kf(u, [[1.4, -14], [1.7, 6]]) } }) }),
  '04': u => ({ cam: { x: 400, y: 740, z: 2.0 }, orm: 'lag', fig: familj(E02, { s1: { huvud: 4 }, s2: { huvud: 4 }, s3: { huvud: 4 },
    dinon: { huvud: 6, mun: 'glad', vrid: hall(u, 0, 2.6, 0.3), nick: 0.5 * hall(u, 0, 0.9, 0.15), skutt: 18 * bump(u, 0.05, 0.4), svans: 10 * Math.sin(u * 9) * hall(u, 0, 1.2) } }) }),
  '05': u => ({ cam: { x: 780, y: 650, z: 1.15 }, orm: 'lag', fig: familj(E02, { s1: { huvud: 4 }, s2: { huvud: 4 }, s3: { huvud: 4 },
    dinon: { huvud: kf(u, [[0, 6], [0.15, 18], [0.9, 18], [1.2, 6]]), rop: hall(u, 0.22, 0.6, 0.08), stora: hall(u, 1.0, 2.6), skutt: 26 * bump(u, 2.6, 0.42), mun: u > 2.6 ? 'glad' : 'le' },
    mamma: { huvud: kf(u, [[0.8, 4], [1.0, 14], [2.4, 14], [2.7, 6]]), rop: hall(u, 1.05, 2.1, 0.1), mun: 'glad' } }) }),
  '06': u => ({ cam: { x: 420, y: 670, z: 2.4 }, orm: 'lag', fig: familj(E02, { dinon: { huvud: 10, mun: 'glad', nick: 0.45 * hall(u, 0.5, 2.2, 0.2) } }) }),
  '07': u => ({ cam: { x: 490, y: 690, z: 1.8 }, orm: 'lag', troll: { x: kf(u, [[0, 1130], [1.1, 610]]), y: kf(u, [[0, 500], [1.1, 600]]) + 8 * Math.sin(u * 5), s: 1 },
    fig: familj(E02, { dinon: { huvud: kf(u, [[0.6, 6], [1.0, 12]]), blick: [1, -0.3], stora: hall(u, 0.9, 9) } }) }),
  '08': u => { const fa = kf(u, [[0.3, 0], [D('08'), 940]]);
    return { cam: { x: kf(u, [[0, 760], [6, 640]]), y: 540, z: 1 }, orm: 'lag', troll: { x: kf(u, [[0, 330], [3.0, 120], [D('08'), 40]]), y: 560 + 30 * Math.sin(u * 2.4), s: 0.6, spegel: false },
      fig: [
        { id: 'mamma', f: 'mamma', x: F0.mamma + fa, spegel: true, d: -0.3, pose: { huvud: 4 } },
        { id: 's1', f: 's1', x: F0.s1 + fa, spegel: true, d: -0.2, pose: { huvud: -14 } }, { id: 's2', f: 's2', x: F0.s2 + fa, spegel: true, d: -0.1, pose: { huvud: -14 } },
        { id: 's3', f: 's3', x: F0.s3 + fa, spegel: true, d: 0, pose: { huvud: -14 } },
        { id: 'dinon', f: 'dinon', x: kf(u, [[0.6, 330], [1.0, 305], [1.4, 305], [1.8, 280]]), spegel: false, d: 1,
          pose: { huvud: 14, skutt: 30 * bump(u, 0.6, 0.42) + 30 * bump(u, 1.4, 0.42), blick: [1, -0.6], mun: u > 3.1 ? 'glad' : 'le' } }] }; },
  '09': u => ({ cam: { x: 330, y: 690, z: 1.7 }, orm: 'hog', troll: { x: kf(u, [[0, 200], [2.6, -240]]), y: kf(u, [[0, 560], [2.6, 120]]), s: 0.6, spegel: false },
    fig: [dino(280, { huvud: kf(u, [[0, 14], [1.2, 22]]), blick: [1, -1], mun: 'glad', nick: 0.4 * hall(u, 0.1, 1.3), svans: 12 * Math.sin(u * 8) * hall(u, 0, 1.6) }, { spegel: false })] }),
  '10': u => ({ cam: { x: kf(u, [[0, 330], [3, 370]]), y: 700, z: kf(u, [[0, 1.35], [3, 1.75]]) }, orm: 'hog', fig: [dino(280, { huvud: kf(u, [[0.6, 0], [1.4, -7]]), vrid: hall(u, 0.2, 1.2, 0.3), blick: [0.5, 0] })] }),
  '11': u => ({ cam: { x: 370, y: 700, z: 1.75 }, orm: 'hog', fig: [dino(280, { huvud: kf(u, [[0.05, -4], [0.25, 18], [1.6, 18], [2.0, 10]]), rop: hall(u, 0.32, 0.72, 0.08), blick: [0.3, -0.5],
    stora: hall(u, 2.1, 4.1), skutt: 24 * bump(u, 4.2, 0.42), mun: u > 4.2 ? 'glad' : 'le' })] }),
  '12': u => ({ utsikt: { z: kf(u, [[0, 1], [D('12'), 1.35]]), fx: 1380, fy: 560, glimtBerg: hall(u, 0.6, 3.4) } }),
  '13': u => { const p = 0.5 + 1.54; return { cam: { x: 370, y: 700, z: 1.75 }, orm: 'hog', fig: [dino(280, { huvud: 6 + 6 * hall(u, p + 0.75, p + 1.2, 0.08), blick: [1, -0.5], nick: 0.6 * hall(u, p + 0.2, p + 0.7, 0.1), rop: hall(u, p + 0.82, p + 1.1, 0.06) })] }; },
  '13b': u => ({ cam: { x: 370, y: 700, z: 1.75 }, orm: 'hog', fig: [dino(280, { huvud: 6, nick: 0.6 * hall(u, 0.1, 0.8, 0.1), mun: 'glad' })],
    kritan: u < 0.3 ? null : (() => { const m = mjuk((u - 0.3) / 0.6), sv = svajPos(u); return [lerp(2100, sv[0], m), lerp(60, sv[1], m), 140]; })() }),
  '14': u => ({ cam: { x: 370, y: kf(u, [[0, 700], [0.6, 200], [12.9, 200], [13.7, 700]]), z: 1.75 }, orm: 'hog', fig: [dino(280, { huvud: 6 })],
    karta: { a: hall(u, 0.2, 13.1, 0.5), vag: ritfart((u - 0.8) / 4.0), kam: u > 9.6 ? { k: ritfart((u - 9.6) / 1.4), f: kl((u - 11.0) / 0.6) } : null, glimt: hall(u, 8.55, 9.4, 0.15) }, kritfas: u }),
  '15': u => { const x = kf(u, [[0.1, 280], [2.8, 440]]); return { cam: { x: x + 90, y: 700, z: 1.5 }, orm: 'hog',
    fig: [dino(x, { huvud: 6 + 14 * hall(u, 5.0, 5.9, 0.2), skaka: hall(u, 8.2, 8.9, 0.1), skutt: 12 * hall(u, 5.0, 5.9, 0.2) + 30 * bump(u, 6.0, 0.42) + 30 * bump(u, 6.8, 0.42), blick: [0.6, -0.6], stora: hall(u, 7.2, 8.2) })],
    lov: u > 7.1 && u < 7.9 ? (u - 7.1) / 0.8 : null }; },
  '16': u => ({ cam: { x: 470, y: 640, z: 1.5 }, orm: 'hog', fig: [dino(440, { huvud: kf(u, [[0, 6], [0.4, 22]]), blick: [0, -1] })] }),
  '17': u => ({ cam: { x: 700, y: 680, z: 1.25 }, orm: 'hog', svaj: [880, 1300, 0.09 * (hall(u, 0.1, 1.6) + hall(u, 3.4, 4.9))],
    fig: [dino(440, { huvud: kf(u, [[0.3, 4], [0.6, 10]]), stora: hall(u, 0.3, 9), blick: [1, -0.2] })] }),
  '18': u => ({ cam: { x: 700, y: 680, z: 1.25 }, orm: 'hog', svaj: [900, 1200, 0.05],
    fig: [dino(440, { huvud: 10, stora: 1, blick: [1, -0.6] }), tri(kf(u, [[1.8, 1080], [2.8, 1030]]), { huvud: 5 * Math.sin(u * 3.1), blick: [-1, 0] }, { y: G + kf(u, [[0, 200], [0.9, 32]]), d: -2, ingenSkugga: true })] }),
  '19': u => ({ cam: { x: 720, y: 640, z: 1.2 }, orm: 'hog', svaj: [960, 1250, 0.06 * hall(u, 0, 0.9), 40 * hall(u, 0, 1.6, 0.3)],
    fig: [dino(440, { huvud: 10, stora: hall(u, 1.2, 9), mun: u > 4.9 ? 'glad' : 'le' }), tri(kf(u, [[0.3, 1240], [1.6, TX]]), { huvud: 3, lut: 2.5 * Math.sin((u - 1.6) * 9) * hall(u, 1.6, 2.1, 0.1), nick: 0.5 * hall(u, 5.0, 5.8, 0.15), mun: u > 4.9 ? 'glad' : 'le' })] }),
  '20': u => ({ cam: { x: 870, y: 590, z: 2.5 }, orm: 'hog', fig: [dino(440, { huvud: 10, stora: 1 }), tri(TX, { huvud: 3 })] }),
  '21': u => { const h = [0.3, 1.2, 2.0].map(t => bump(u, t, 0.4) + bump(u, 2.8, 0.45));
    const T_ = tri(TX, { huvud: 3, horn: h, mun: 'glad' }); return { cam: { x: 870, y: 590, z: 2.5 }, orm: 'hog', fig: [dino(440, { huvud: 10, stora: 1 }), T_],
      raknare: u < 0.3 ? 0 : u < 1.2 ? 1 : u < 2.0 ? 2 : 3, raknStuds: bump(u, 0.3, 0.3) + bump(u, 1.2, 0.3) + bump(u, 2.0, 0.3) + bump(u, 2.8, 0.4),
      glimtar: [[418, 50, 0.3], [488, 62, 1.2], [330, 140, 2.0]].map(([lx, ly, t]) => [...lagerPos(T_, lx, ly), 80, hall(u, t, t + 0.5, 0.1) + hall(u, 2.8, 3.5, 0.15)]) }; },
  '22': u => ({ cam: { x: 740, y: 650, z: 1.3 }, orm: 'hog', fig: [
    dino(440, { huvud: kf(u, [[0.9, 10], [1.3, -8], [1.6, 2]]), tugg: u > 1.5 ? 1 : 0, blad: u > 1.4 }),
    tri(TX, { huvud: kf(u, [[0.1, 3], [0.5, -14], [0.9, 2]]), tugg: u > 0.8 ? 1 : 0, blad: u > 0.6 })] }),
  '23': u => { const p = 0.6 + 2.27; return { cam: { x: 760, y: 610, z: 1.22 }, orm: 'hog', fig: [dino(440, { huvud: 8, blick: [1, -0.6] }),
    tri(TX, { huvud: kf(u, [[p, 3], [p + 0.6, 24], [p + 1.3, 14]]), skaka: hall(u, p + 1.4, p + 2.3, 0.1), skutt: 14 * hall(u, p, p + 1.4, 0.4), blick: [0, -1] })] }; },
  '24': u => ({ cam: { x: 760, y: 610, z: 1.22 }, orm: 'hog', fig: [dino(440, { huvud: 8 }), tri(TX, { huvud: kf(u, [[0, 24], [0.6, -4]]), skutt: kf(u, [[0, 14], [0.6, 0]]) })] }),
  '25': u => ({ cam: { x: kf(u, [[1.0, 740], [2.8, 560]]), y: kf(u, [[1.0, 640], [2.8, 760]]), z: kf(u, [[1.0, 1.22], [2.8, 2.1]]) }, orm: 'hog',
    fig: [dino(440, { huvud: kf(u, [[0.3, 8], [1.0, -10]]), sitta: kf(u, [[0.6, 0], [1.6, 1]]), mun: u > 0.2 ? 'ledsen' : 'le', blick: [0.3, 1] }), tri(TX, { huvud: -4 })] }),
  '26': u => ({ cam: { x: 740, y: 680, z: 1.4 }, orm: 'hog',
    fig: [dino(440, { huvud: kf(u, [[0.9, -10], [1.5, 8]]), sitta: kf(u, [[0.9, 1], [1.6, 0.85]]), mun: u > 1.2 ? 'le' : 'ledsen', blick: [0.6, -0.5] }),
      tri(kf(u, [[0, TX], [0.7, 950]]) - 18 * bump(u, 0.8, 0.6), { huvud: kf(u, [[0.5, 0], [0.8, -12], [1.6, -12], [2.1, 0]]), mun: 'glad' }, { d: 0 })] }),
  '27': u => { const K = teckningsTid(u, 0.2, 3.4, 7.1); return { cam: { x: 660, y: 720, z: 1.4 }, orm: 'hog',
    fig: [dino(440, { sitta: kf(u, [[0.2, 0.85], [1.0, 0]]), huvud: 4, blick: [1, 0.6], stora: hall(u, 5.5, 9) }), tri(kf(u, [[0.2, 950], [1.8, TXS]]), { huvud: 0, blick: [-1, 0.5] })],
    sten: { liten: { x: STEN.liten.x, f: K.f, k: K.k } }, kritanSten: { n: 'liten', ...K, u } }; },
  '28': u => ({ cam: { x: 660, y: 720, z: 1.4 }, orm: 'hog', sten: { liten: { x: STEN.liten.x } }, glimtar: [[...varld([STEN.liten.x, G - 30]), 90, hall(u, 0, 0.8, 0.15)]],
    fig: [tri(TXS, { huvud: 0 }), dino(kf(u, [[1.0, 440], [1.8, STEN.liten.x]]), { huvud: kf(u, [[1.8, 4], [2.3, 14]]), stora: hall(u, 2.6, 9), lut: 4 * Math.sin((u - 1.8) * 9) * hall(u, 1.8, 3.6, 0.2), mun: u > 2.7 ? 'le' : 'le' },
      { y: kf(u, [[1.25, G], [1.8, STENTOPP('liten')]]), ingenSkugga: u > 1.3 })] }),
  '29': u => ({ cam: { x: 660, y: 720, z: 1.4 }, orm: 'hog', sten: { liten: { x: STEN.liten.x } },
    fig: [tri(TXS, { huvud: 2, skutt: 10 * bump(u, 1.9, 0.3) + 8 * bump(u, 2.2, 0.3), mun: 'glad' }), dino(kf(u, [[0.1, STEN.liten.x], [0.8, 440]]), { huvud: 4 }, { y: kf(u, [[0.1, STENTOPP('liten')], [0.5, G]]), ingenSkugga: u < 0.45 })] }),
  '30': u => { const K = teckningsTid(u, 0.1, 2.3, 2.3); return { cam: { x: 760, y: 700, z: 1.3 }, orm: 'hog',
    sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x, f: K.f, k: K.k } }, kritanSten: { n: 'stor', ...K, u, ut: [2.9, 3.5] },
    glimtar: [[...varld([STEN.stor.x, G - 100]), 160, hall(u, 2.5, 3.3, 0.15)]],
    fig: [tri(TXS, { huvud: 0 }), dino(440, { huvud: kf(u, [[0, 4], [0.6, 2]]), stora: hall(u, 2.4, 9), blick: [1, 0.4] })] }; },
  '31': u => ({ cam: { x: 760, y: 700, z: 1.3 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
    fig: [tri(TXS, { huvud: 0 }), dino(440, { huvud: 10, mun: 'glad', skutt: 30 * bump(u, 0.15, 0.45) })] }),
  '32': u => { const hopp = mjuk((u - 1.6) / 0.8);
    return { cam: { x: kf(u, [[1.4, 760], [2.8, 820]]), y: kf(u, [[1.4, 700], [2.8, 600]]), z: 1.3 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
      fig: [tri(TXS, { huvud: 0 }), dino(lerp(440, STEN.stor.x, hopp), { huvud: kf(u, [[0, 4], [0.4, -4], [1.5, -2], [2.8, 6], [3.4, 16]]), sank: 0.28 * (bump(u, 0.5, 0.4) + bump(u, 1.0, 0.4) + bump(u, 2.4, 0.4)),
        skutt: 70 * Math.sin(PI * kl((u - 1.6) / 0.8)) + 8 * hall(u, 3.0, 99, 0.4), mun: u > 3.2 ? 'glad' : 'le', blick: [1, -0.4] }, { y: lerp(G, STENTOPP('stor'), hopp), ingenSkugga: u > 1.7 })] }; },
  '33': u => ({ utsikt: { z: kf(u, [[0, 1.0], [D('33'), 1.06]]), fx: 900, fy: 700, stig: 1, dino: { x: 240, y: 1290, h: 640, pose: { huvud: 10, blick: [1, -0.4] } } } }),
  '34': u => ({ utsikt: { z: 1.06, fx: 900, fy: 700, stig: 1, glimtSpar: u - 0.1, dino: { x: 240, y: 1290, h: 640, pose: { huvud: 14, mun: 'glad', skutt: 36 * bump(u, 0.3, 0.45), nick: 0.5 * hall(u, 0.4, 1.4) } } } }),
  '35': u => ({ utsikt: { z: kf(u, [[0, 1.06], [D('35'), 1.9]]), fx: kf(u, [[0, 900], [D('35'), 1340]]), fy: kf(u, [[0, 700], [D('35'), 610]]), stig: 1, glimtSpar: 1.2 + 0.0 * u, glimtBerg: hall(u, 1.2, 9) } }),
  '36': u => ({ cam: { x: 820, y: 600, z: 1.3 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } }, fig: [tri(TXS, { huvud: 0 }), dino(STEN.stor.x, { huvud: 12 }, { y: STENTOPP('stor'), ingenSkugga: true })],
    spar: u, karta: { a: hall(u, 4.8, 10.6, 0.5), vag: 1, kam: { k: 1, f: 1 }, spar: u > 6.4 ? { x: SPARP[0], y: SPARP[1], s: 0.3 * (1 + 0.15 * bump(u, 6.4, 0.4) + 0.04 * Math.sin((u - 6.4) * 2.2)) } : null, glimtSpar: hall(u, 7.4, 10.2, 0.6) * (0.6 + 0.4 * Math.sin(u * 3)) } }),
  '37': u => { const ner = mjuk(u / 0.6), x = kf(u, [[0, STEN.stor.x], [0.6, 1000], [0.9, 1000], [D('37'), 1380]]);
    return { cam: { x: kf(u, [[0, 1000], [D('37'), 1300]]), y: 640, z: 1.15 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
      fig: [dino(x, { huvud: 6, sank: 0.3 * bump(u, 0.55, 0.3), skutt: 40 * Math.sin(PI * kl(u / 0.6)) }, { y: lerp(STENTOPP('stor'), G, ner), ingenSkugga: u < 0.55 }),
        { id: 'tri', f: 'tri', x: kf(u, [[0.3, 1440], [D('37'), 1800]]), spegel: true, d: 0.5, pose: { huvud: 2 } }] }; },
  '38': u => { const p = 0.6 + 2.01; return { cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520],
    fig: [dino(1730, { huvud: 6, blick: [1, 0] }), { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { huvud: kf(u, [[0, 2], [0.6, -8]]), nick: 0.5 * hall(u, p + 0.2, p + 0.9, 0.1), tugg: u > p + 1.6 ? 1 : 0, blad: u > p + 1.5 } }] }; },
  '39': u => ({ cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520], fig: [dino(1730, { huvud: 6 }), { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { huvud: -6, tugg: u < D('39') - 0.4 ? 1 : 0, blad: u < D('39') - 0.6, mun: 'glad' } }] }),
  '40': u => ({ cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520],
    fig: [dino(1730, { huvud: 10, mun: 'glad', nick: 0.6 * hall(u, 0, 1.0, 0.1), svans: 14 * Math.sin(u * 9) * hall(u, 0, 1.4), skutt: 16 * bump(u, 0.1, 0.4) }),
      { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { huvud: 2, nick: 0.5 * hall(u, 3.4, 4.3, 0.1), svans: 14 * Math.sin(u * 8) * hall(u, 3.4, 4.6), mun: 'glad' } }] }),
  '41': u => { const x = kf(u, [[0.2, 2620], [1.4, 2760]]), Dp = { huvud: kf(u, [[1.4, 6], [1.6, 18], [2.6, 18], [3.0, 10]]), rop: hall(u, 1.62, 2.0, 0.08), stora: hall(u, 3.2, 5.6), skutt: 28 * bump(u, 5.6, 0.42), mun: u > 5.6 ? 'glad' : 'le', blick: [0.6, -0.4] };
    const hp = huvudPos(x, G, H.dinon, true, Dp), a = (u - 5.4) * 2.6;
    return { cam: { x: 2900, y: 650, z: 1.3 }, orm: 'gles', glimtBerg: hall(u, 3.2, 5.0), fig: [dino(x, Dp)],
      troll: u > 5.2 && u < 8.2 ? { x: hp[0] + 120 * Math.cos(a) + lerp(400, 0, kl((u - 5.2) / 0.6)) + lerp(0, -700, kl((u - 7.4) / 0.8)), y: hp[1] - 90 + 40 * Math.sin(a), s: 0.55, spegel: Math.sin(a) > 0 } : null }; },
  '42': u => { const Dp = { huvud: 10, mun: 'glad' }; return { cam: { x: 2900, y: 650, z: 1.3 }, orm: 'gles', fig: [dino(2760, Dp)], ring: { u, hp: huvudPos(2760, G, H.dinon, true, Dp) } }; },
};
// kritan ritar en sten: kontur t0–t1, väntar, fyller vid tf
function teckningsTid(u, t0, t1, tf) { return { k: ritfart((u - t0) / (t1 - t0)), f: kl((u - tf) / 0.8), t0, t1, tf }; }
const blad = (s) => {   // två stora ormbunksblad i förgrunden som viker undan (rad 02, Genom bladen)
  for (const [sid, i] of [[-1, 0], [1, 1]]) { const sp = SPR.nara[i], h = 1500, w = h * 0.8, x = 960 + sid * (260 + 1100 * mjuk(s)), y = 1260;
    X.save(); X.translate(x, y); X.rotate(sid * (0.15 + 0.4 * mjuk(s))); X.drawImage(sp, -w / 2, -h, w, h); X.restore(); } };

// =============================================================================================================================
function radVid(T) { let r = RADER[0]; for (const q of RADER) if (q.t <= T + 1e-6) r = q; return r; }
function lage(T) { const r = radVid(T), u = T - r.t; return { r, u, s: ROW[r.id](u) }; }
const ORM = { lag: 300, hog: 440, gles: 300 };
window.bild = async T => {
  const { r, u, s } = lage(T), s2 = ROW[r.id](u + 0.04);
  X.setTransform(Q, 0, 0, Q, 0, 0);
  if (s.utsikt) { utsikt(s.utsikt, T); return yta(s, T, r, u); }
  CAM = s.cam;
  himmel(); berg(lag(0.12)); if (s.glimtBerg) { const [bx, by, bb] = berg(lag(0.12)); glimt(bx, by, bb * 0.45, s.glimtBerg); }
  kullar(0.22, 650, 60, '#CFE4A6', 0.3); kullar(0.38, 700, 50, '#BFDE9F', 1.4); palmer(T);
  const gles = s.orm === 'gles' ? [1700, 2300] : null;
  rad(0.62, 780, 150, 260, SPR.fjarr, T, { glest: gles });
  mark();
  // mittraden bakom figurerna: hög i "hog", och figurer med d < -1 (triceratopsen bakom ormbunkarna, rad 18) ritas före den
  const figs = (s.fig || []).map(f => { const g = (s2.fig || []).find(q => q.id === f.id); return { ...f, pose: { ...f.pose, v: g ? (g.x - f.x) / 0.04 : 0 } }; }).sort((a, b) => (a.d ?? 0) - (b.d ?? 0));
  for (const f of figs.filter(f => (f.d ?? 0) < -1)) ritaFig(f, T);
  rad(0.9, 900, 210, ORM[s.orm] || 300, SPR.mitt, T, { glest: gles, svaj: s.svaj });
  if (s.stor) { const l = lag(1); X.save(); X.translate(l.X(s.stor[0]), l.Y(G + 6)); X.rotate(0.02 * Math.sin(T)); X.drawImage(SPR.nara[2], -s.stor[1] * 0.4 * l.z, -s.stor[1] * l.z, s.stor[1] * 0.8 * l.z, s.stor[1] * l.z); X.restore(); }
  if (s.sten) for (const [n, o] of Object.entries(s.sten)) if ((o.f ?? 1) > 0) ritaSten(n, o, T);
  for (const f of figs.filter(f => (f.d ?? 0) >= -1)) ritaFig(f, T);
  if (s.troll) trollslanda(s.troll.x, s.troll.y, s.troll.s, T, s.troll.spegel ?? true);
  // förgrunden: några låga ormbunkar längst fram (och den stora ormbunken familjen går in bakom, rad 08)
  if (r.t < START['09']) { const l = lag(1); X.save(); X.translate(l.X(1640), l.Y(G + 40)); X.drawImage(SPR.nara[1], -330 * l.z, -660 * l.z, 520 * l.z, 660 * l.z); X.restore(); }
  rad(1.3, 1150, 900, 300, SPR.nara, T, { hal: [[-2000, -200]] });
  for (const g of s.glimtar || []) glimt(g[0], g[1], g[2] * CAM.z, g[3]);
  if (s.blad !== undefined) blad(s.blad);
  if (s.titel !== undefined) titel(s.titel);
  return yta(s, T, r, u);
};
async function yta(s, T, r, u) {
  // papperskorn och svag vinjett över allt
  X.save(); X.globalCompositeOperation = 'multiply'; X.globalAlpha = 0.5; X.drawImage(KORN, 0, 0, 1920, 1080); X.restore();
  const vg = X.createRadialGradient(960, 540, 500, 960, 540, 1150); vg.addColorStop(0, 'rgba(90,70,40,0)'); vg.addColorStop(1, 'rgba(90,70,40,0.1)'); X.fillStyle = vg; X.fillRect(0, 0, 1920, 1080);
  let ov = '';
  if (s.kritan) ov += krita(...s.kritan.slice(0, 2), s.kritan[2]);
  if (s.lov !== null && s.lov !== undefined) { const l = lag(1), [hx, hy] = varld(huvudPos(s.fig[0].x, G, H.dinon, true, s.fig[0].pose)), a = s.lov;   // ett blad i ansiktet (rad 15)
    X.save(); X.translate(hx + 30 * l.z, hy - 160 * l.z * (1 - Math.sin(PI * a))); X.rotate(-0.8 + 1.2 * a); const sp = SPR.nara[0], hh = 300 * l.z; X.globalAlpha = Math.sin(PI * a); X.drawImage(sp, -hh * 0.4, -hh, hh * 0.8, hh); X.restore(); }
  if (s.kritanSten) { const k = s.kritanSten, st = STEN[k.n], l = lag(1), [sx, sy] = varld([s.sten[k.n].x, G + 6]), b = BLD[k.n], hh = st.h * l.z * (b.height / (b.height - 30));
    const te = teckning('sten-' + k.n, sx, sy, hh, k.k, 0, T); if (k.f < 1) ov += te.html;
    const ut = k.ut || [k.tf + 0.9, k.tf + 1.5];
    const p = kritaFas(k.u, { in: [Math.max(0, k.t0 - 0.6), k.t0], rit: [k.t0, k.t1], vanta: [k.t1, k.t1 + 0.6], ut }, { start: te.spets, spets: te.spets, slut: te.spets, vanta: VANTA, s: KRITAN.SKALA_SCEN * 1.25 });
    const p0 = k.u < k.t0 ? kritaFas(k.u, { in: [Math.max(0, k.t0 - 0.6), k.t0], rit: [k.t0, k.t1], vanta: [k.t1, k.t1 + 0.6], ut }, { start: teckning('sten-' + k.n, sx, sy, hh, 0.001, 0, T).spets, spets: te.spets, slut: te.spets, vanta: VANTA, s: KRITAN.SKALA_SCEN * 1.25 }) : p;
    if (p0) ov += kritaBild(p0.x, p0.y, { s: p0.s, v: p0.v }); }
  if (s.karta && s.karta.a > 0) { const kk = karta(s.karta, T);
    let inre = `<g opacity="${s.karta.a.toFixed(3)}">${kk.html}</g>`;
    if (s.karta.glimtSpar) inre += `<circle cx="${SPARP[0]}" cy="${SPARP[1]}" r="120" fill="#FFF1B0" opacity="${(0.4 * s.karta.glimtSpar).toFixed(3)}"/>`;
    if (s.karta.glimt) inre += `<circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="${90 + 30 * s.karta.glimt}" fill="#FFF1B0" opacity="${(0.5 * s.karta.glimt).toFixed(3)}"/>`;
    if (s.kritfas !== undefined) { const t = s.kritfas, rit = t < 9.6 ? kk.spets : kk.spets;
      const p = t < 6 ? kritaFas(t, { in: [0.3, 0.8], rit: [0.8, 4.8], vanta: [4.8, 5.4], ut: [99, 100] }, { start: [430, 860], spets: kk.spets, slut: kk.spets, vanta: VANTA, s: KRITAN.SKALA_PAPPER })
        : kritaFas(t - 6, { in: [-9, -8], rit: [-8, -7], vanta: [-7, -6.9], ut: [99, 100] }, { start: VANTA, spets: VANTA, slut: VANTA, vanta: VANTA, s: KRITAN.SKALA_PAPPER });
      let q = p; if (t > 9.1 && t < 11.0) q = { x: lerp(svajPos(t)[0], kk.spets[0], mjuk((t - 9.1) / 0.5)), y: lerp(svajPos(t)[1], kk.spets[1], mjuk((t - 9.1) / 0.5)), v: 125, s: KRITAN.SKALA_PAPPER };
      if (t >= 11.0) { const m = mjuk((t - 11.2) / 0.7); q = m >= 1 ? null : { x: lerp(kk.spets[0], 2100, m), y: lerp(kk.spets[1], 60, m), v: 140, s: KRITAN.SKALA_PAPPER }; }
      if (q && s.karta.a > 0.5) inre += kritaBild(q.x, q.y, { s: q.s, v: q.v }); }
    ov += inre; }
  if (s.spar !== undefined) ov += sparMarke(s.spar, T);
  await svg(ov);
  if (s.raknare) { const st = 1 + 0.18 * (s.raknStuds || 0); X.save(); X.translate(190, 180); X.scale(st, st); X.fillStyle = 'rgba(255,253,246,0.94)'; X.beginPath(); X.arc(0, 0, 110, 0, 2 * PI); X.fill();
    X.font = '700 150px Fredoka'; X.textAlign = 'center'; X.fillStyle = '#E2558C'; X.fillText(String(s.raknare), 0, 52); X.restore(); X.textAlign = 'left'; }
  if (s.ring) { const l = lag(1), [hx, hy] = varld(s.ring.hp), R = lerp(1500, 330, mjuk(s.ring.u / 1.2));
    X.fillStyle = '#1b1420'; X.beginPath(); X.rect(0, 0, 1920, 1080); X.arc(hx, hy + 40, R, 0, 2 * PI, true); X.fill('evenodd'); }
}
// fotspårsmärket (rad 36): kritan ritar det platt i luften, det fylls, växer, vänder sig som ett kort och landar på kartan
function sparMarke(u, T) {
  if (u > 6.5) return '';
  const k = ritfart((u - 0.4) / 3.0), f = kl((u - 3.5) / 0.8), cx = 960, cy = 620, h0 = 360;
  if (u < 4.4) { const te = teckning('spar', cx, cy, h0, k, f, T);
    const p = kritaFas(u, { in: [0, 0.4], rit: [0.4, 3.4], vanta: [3.4, 4.0], ut: [4.0, 4.6] }, { start: te.spets, spets: te.spets, slut: te.spets, vanta: VANTA, s: KRITAN.SKALA_SCEN * 1.25 });
    return `<rect width="1920" height="1080" fill="#FBF6E8" opacity="${(0.35 * hall(u, 0, 6, 0.4)).toFixed(3)}"/>` + te.html + (p ? kritaBild(p.x, p.y, { s: p.s, v: p.v }) : ''); }
  const m = mjuk((u - 4.4) / 0.6), vand = Math.cos(2 * PI * mjuk((u - 4.6) / 0.8)), fl = mjuk((u - 5.4) / 1.0);
  const s = lerp(lerp(1, 1.35, m), 0.3 * 602 / h0 * 1.0, fl), x = lerp(cx, SPARP[0], fl), y = lerp(cy - h0 / 2, SPARP[1], fl);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * vand * h0 / 602).toFixed(4)} ${(s * h0 / 602).toFixed(4)}) translate(-268 -301)"><image href="${BLD_DATA.spar}" width="536" height="602"/></g>`;
}

// dinons märke på kartan: pappersdockans huvud
{ const c = duk(400, 400), x = c.getContext('2d'); rita(x, FIG.dinon, { mun: 'glad' }, 0, 100, 760, 720, true); DINO_DATA = c.toDataURL('image/png'); }
window.LANGD = LANGD; window.RADER = RADER.map(({ id, t, d }) => ({ id, t, d }));
window.klar = true;
