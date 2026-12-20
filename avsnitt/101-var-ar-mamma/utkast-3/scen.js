// 101 Var är mamma? – utkast 3 (2026-12-19): manus 2 (../manus-2.md, ../storyboard/rader-2.mjs) i utkast 2:s bild. Nytt: rad 03b, 06b, 06c,
// mammas märke på kartan är en lila långhals och fotspåret är runt (ritat här i koden tills en riktig sak finns). utkast-2 är orört.
// Bara bilden är ny: världen ritas av varld.js (ljus, djup, berg, himmel, gräs i lager). Här ligger figurerna, sakerna, kritan, kartan, kameran och raderna.
// Varje rad har en funktion ROW[id](u) som ger läget u sekunder in i raden; bild(T) ritar det. ?r=a|b|c väljer riktning, ?q=0.5 halv storlek.
// Figurerna byts på ett ställe: blocket "figurerna" (ladda, FIG, H, FOTTER, hjalte) och RITARE/iBild. Resten av scenen vet bara namn, plats och pose.
import { ladda, figur, rita, huvudPos, HOJD, FOT } from '../utkast-1/dino-docka.js';
import { RADER } from '../storyboard/rader-2.mjs';
import { byggVarld, kam, lag, G, duk } from './varld.js';
import * as Tri from '../../../assets/karaktarer/triceratopsen/tri-docka.js';

const ARG = new URLSearchParams(location.search), Q = +(ARG.get('q') || 1);
const CV = document.getElementById('bild'); CV.width = 1920 * Q; CV.height = 1080 * Q; CV.style.width = CV.width + 'px';
const X = CV.getContext('2d');
const PI = Math.PI;
const K_ = '/assets/karaktarer/', R_ = '/assets/rekvisita/';
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });
const kl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mjuk = t => (t = kl(t), t * t * (3 - 2 * t)), lerp = (a, b, t) => a + (b - a) * t;
// nyckelrutor: kf(u, [[t, v], …]) mjukt mellan rutorna, konstant utanför
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return lerp(k[i - 1][1], k[i][1], mjuk((u - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))); return k.at(-1)[1]; };
const bump = (u, t0, d) => (u < t0 || u > t0 + d) ? 0 : Math.sin(PI * (u - t0) / d);       // 0 → 1 → 0
const hall = (u, a, b, f = 0.25) => mjuk((u - a) / f) * (1 - mjuk((u - b) / f));          // 0 → 1, håll, → 0
const skaka = (u, a, b, amp = 6) => (u > a && u < b) ? amp * Math.sin(2 * PI * (u - a) / 0.36) * Math.sin(PI * (u - a) / (b - a)) : 0;

// ---- radernas tider ----
let T0 = 0; const START = {}; for (const r of RADER) { START[r.id] = T0; r.t = T0; T0 += r.d; }
const LANGD = T0, D = id => RADER.find(r => r.id === id).d;

// ---- figurerna: samma docka, olika färger. Hjälten rosa, mamma större, syskonen mindre ----
await ladda('/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/');
const FIG = {
  dinon: figur({ hue: 353, fro: 0 }),
};
const H = { dinon: 330, mamma: 520, s1: 330, s3: 330, tri: 430 };   // syskonen lika stora som hjälten (Sanna 19/12)
// Hjälten ur den delade riggen (dino-docka.js: sitta, uttryck, gång; framvyn dino-fram.js när huvudet vrids mot oss).
// Familjen går genom samma rigg med egna lager och mått (figurer/<id>/, Sanna 19/12): mamma, s1 = syskon-1 (gul, rund), s3 = syskon-2 (blå, smal).
// Två syskon (Sanna 19/12: *"lets just keep 2 siblings"*, lika stora som hjälten). Triceratopsen ur sin egen rigg (tri-docka.js). Radernas pose-fält översätts här.
const RIGG = '/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/';
const [DOCKA, FRAMVY] = await Promise.all([DinoDocka.ladda(RIGG), DinoFram.ladda(RIGG + 'framvy/')]);
const egen = (f, m) => DinoDocka.ladda(RIGG, { ...DinoDocka.FAMILJ[f], lager: RIGG + 'figurer/' + m + '/' });
const FAM = { mamma: await egen('mamma', 'mamma'), s1: await egen('syskon1', 'syskon-1'), s3: await egen('syskon2', 'syskon-2') };
const { blanda: bl, pose: dp, POSER, ss: dss } = DinoDocka;
// stegets längd L och lyft H i riggens px per figur: ca en fjärdedel av kroppen (förut 34 och 9 för alla)
const GANG = new Map([[DOCKA, { L: 80, H: 14 }], [FAM.mamma, { L: 100, H: 16 }], [FAM.s1, { L: 74, H: 13 }], [FAM.s3, { L: 80, H: 14 }]]);
function hjalte(ctx, p, T, x, y, h, spegel, dok = DOCKA) {   // dok: hjälten eller en figur i familjen (framvyn finns bara för hjälten)
  // gången (Sanna 19/12: "why does walk look so tiny and fast"): riggens steg är 34 px för alla, ca en tiondel av kroppen, och scenen snabbade upp
  // stegcykeln för att hinna med (rad 37 fyra steg i sekunden). Nu: figurens eget, längre steg (GANG) och cykeln ur det. Går figuren långsammare än
  // ett lugnt steg (60 % av stegets fart) blir stegen kortare i stället för långsammare, så fötterna står still på marken.
  const k = h / HOJD, G_ = GANG.get(dok) || GANG.get(DOCKA), fart = G_.L / (0.6 * 0.95) * k, v = Math.abs(p.v || 0);
  const amp = Math.min(1, v / (0.6 * fart)), takt = Math.max(0.6, v / fart), steg = q => Object.assign(q, { stegL: G_.L, stegH: G_.H });
  let st = amp > 0.02 ? bl(steg(dp('sta', T)), steg(dp('ga', T * takt)), amp) : dp('sta', T);
  if (p.sank) st = bl(st, POSER.hukaHopp, Math.min(1, p.sank / 0.3));            // gunga i knäna inför ett hopp
  if (p.sitta) { st = bl(st, POSER.sitta, p.sitta); st.vik = dss(0.35, 0.9, p.sitta); }
  st.huvud += (p.huvud || 0) + (p.nick ? 7 * p.nick * Math.sin(T * 2 * PI / 0.6) : 0) + (p.skaka ? 5 * p.skaka * Math.sin(T * 2 * PI / 0.36) : 0);
  st.svans += p.svans || 0; st.rop = p.rop || 0; st.mun = p.tugg ? p.tugg * Math.max(0, Math.sin(T * 2 * PI / 0.5)) : 0;
  if (p.blick) { st.titt = 4 * p.blick[0]; st.tittY = 5 * p.blick[1]; }
  st.uttryck = p.mun === 'ledsen' ? 'ledsen' : (p.stora || 0) > 0.5 ? 'kawaii' : 'lugn';
  if (p.mun === 'glad') { st.skratt = 0.45; st.kind = 0.5; }
  const fram = 0;   // framvyn avstängd (Sanna 19/12: "transition dino from the front dont look good lets not use it yet"); förut tonade vrid 0–1 över till den
  ctx.save(); ctx.translate(x, y - (p.skutt || 0)); ctx.rotate((p.lut || 0) * PI / 180);
  if (fram < 1) { ctx.save(); ctx.globalAlpha = 1 - fram; ctx.scale(spegel ? -k : k, k); ctx.translate(-FOT[0], -FOT[1]);
    const info = dok.rita(ctx, st, { markskugga: false, t: T });
    if (p.blad) { const [mx, my] = info.mun; ctx.translate(mx, my); ctx.rotate(info.munVinkel - 0.5); ctx.fillStyle = '#5BA64E'; ctx.strokeStyle = '#3A7A38'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-40, -22, -86, -6); ctx.quadraticCurveTo(-42, 10, 0, 0); ctx.fill(); ctx.stroke(); }
    ctx.restore(); }
  if (fram > 0) { const kf_ = h / 650; ctx.globalAlpha = fram; ctx.scale(kf_, kf_); ctx.translate(-DinoFram.FOT[0], -DinoFram.FOT[1]); FRAMVY.rita(ctx, T, { ga: 0, markskugga: false }); }
  ctx.restore();
}
const FOTTER = [-133, -48, 56, 122].map(v => v / HOJD);   // fötternas x från figurens mitt, delat med höjden (dockan tittar åt vänster)
// Triceratopsen ur sin egen rigg (karaktarer/triceratopsen.md, 19/12): gången räknas ur sträckan hon gått (pose.wx), hornen räknas i rad 21.
const TRI = await Tri.ladda(), FOTTER_TRI = [386, 452, 608, 674].map(v => (v - Tri.FOT[0]) / Tri.HOJD);
function triceratops(c, p, T, x, y, h, spegel) {
  const k = h / Tri.HOJD; c.save(); c.translate(x, y - (p.skutt || 0)); c.rotate((p.lut || 0) * PI / 180); c.scale(spegel ? -k : k, k); c.translate(-Tri.FOT[0], -Tri.FOT[1]);
  TRI.rita(c, { ...p, k: h / lag(1).z / Tri.HOJD, spegel }, T); c.restore(); }

// ---- sakerna ----
const BLD = {};
for (const [n, f] of Object.entries({ liten: R_ + 'stenar-dino/cut/sten-liten.png', stor: R_ + 'stenar-dino/cut/sten-stor.png',
  tkropp: R_ + 'trollslanda/cut/trollslanda-kropp.png', tvinge: R_ + 'trollslanda/cut/trollslanda-vinge.png' })) BLD[n] = await img(f);
const KONTUR = {}; for (const n of ['sten-liten', 'sten-stor']) KONTUR[n] = (await (await fetch(R_ + `stenar-dino/cut/${n}-kontur.json`)).json()).d;
// brontosaurusens fotspår (manus 2, rad 33–36): stort och runt, fyra trubbiga tår fram. Ritat här, 536 × 602 som fotspar-dino.png, tills en riktig sak görs
const SPAR_O = [268, 318, 236, 262];   // mitt x, y och radier
BLD.spar = (() => { const c = duk(536, 602), x = c.getContext('2d'), [cx, cy, rx, ry] = SPAR_O;
  const tar = [[-140, -212, 36], [-48, -250, 38], [48, -250, 38], [140, -212, 36]];
  const form = (u, f) => { x.beginPath(); x.ellipse(cx, cy + 14, rx + u, ry - 14 + u, 0, 0, 2 * PI); for (const [a, b, r] of tar) { x.moveTo(cx + a + r + u, cy + b * 0.92); x.arc(cx + a, cy + b * 0.92, r + u, 0, 2 * PI); } x.fillStyle = f; x.fill(); };
  form(0, '#FFFDF6'); form(-18, '#EF9837');
  x.beginPath(); x.ellipse(cx, cy + 40, rx - 70, ry - 80, 0, 0, 2 * PI); x.fillStyle = '#D9792A'; x.fill();
  return c; })();
KONTUR.spar = (() => { const [cx, cy, rx, ry] = SPAR_O, k = 0.5523, a = rx - 9, b = ry - 9, y = cy + 14;
  return `M${cx} ${y - b} C${cx + k * a} ${y - b} ${cx + a} ${y - k * b} ${cx + a} ${y} C${cx + a} ${y + k * b} ${cx + k * a} ${y + b} ${cx} ${y + b} C${cx - k * a} ${y + b} ${cx - a} ${y + k * b} ${cx - a} ${y} C${cx - a} ${y - k * b} ${cx - k * a} ${y - b} ${cx} ${y - b}`; })();
const STEN = { liten: { x: 640, h: 56 }, stor: { x: 840, h: 182 } };   // stenarnas plats och höjd i huvudlagret (top där man står: G - 0.9 h)
const dataURL = async src => { const b = await (await fetch(src)).blob(); return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); };
const KRITA_DATA = await dataURL(KRITAN.BILD), BLD_DATA = { 'sten-liten': await dataURL(R_ + 'stenar-dino/cut/sten-liten.png'), 'sten-stor': await dataURL(R_ + 'stenar-dino/cut/sten-stor.png'), spar: BLD.spar.toDataURL('image/png') };
await document.fonts.load('700 100px Fredoka');

// ---- världen (varld.js) ----
const V = await byggVarld(X, ARG.get('r') || 'c', { spar: BLD.spar });   // c = Dis och motljus (Sanna valde 3, 19/12)

// ---- figurer, saker och skuggor i huvudlagret ----
// Varje figur ritas först ensam och utan kant i en buffert. Sedan får alla samma sak, vilken docka de än kommer ur:
// en tunn pappersvit kant med kritkorn (1,2 px + 0,5 % av höjden i bild; Sanna 19/12: mindre klistermärke), ljus från solen uppe till vänster
// (varm ljuskant och varm kant mot solen, svalare på andra sidan, ett svagt sken bakom) och svag line boil (2,5 px i bild).
// Byta figur = byta rad i RITARE: en funktion (c, pose, T, x, y, h, spegel) som ritar figuren i c med fötterna i (x, y) och höjden h.
const TOM = duk(4, 4).getContext('2d');
const docka = n => (c, pose, T, x, y, h, spegel) => { const f = FIG[n], k = h / HOJD, pad = Math.ceil(Math.max(2, 8 * k) + 4), W = Math.ceil(820 * k) + 2 * pad, Hh = Math.ceil(740 * k) + 2 * pad;
  rita(TOM, f, pose, T, 0, 0, h, spegel);   // dockan ritar sig i sin egen buffert (buf.F, utan kant)
  c.save(); c.translate(x, y - (pose.skutt || 0)); c.rotate((pose.lut || 0) * PI / 180); if (spegel) c.scale(-1, 1); c.drawImage(f.buf.F, 0, 0, W, Hh, -(FOT[0] - 280) * k - pad, -FOT[1] * k - pad, W, Hh); c.restore(); };
const fam = n => (c, ...a) => hjalte(c, ...a, FAM[n]);
const RITARE = { dinon: hjalte, mamma: fam('mamma'), s1: fam('s1'), s3: fam('s3'), tri: triceratops };
const [FB, RB, EB, MB] = [0, 1, 2, 3].map(() => duk(CV.width, CV.height)), [fb, rb, eb, mb] = [FB, RB, EB, MB].map(c => c.getContext('2d'));
const KORN = (() => { const c = duk(256, 256), x = c.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;   // kritkorn: korta sneda streck, samma varje gång
  x.lineCap = 'round'; for (let i = 0; i < 2600; i++) { const a = r() * 256, b = r() * 256, l = 1 + 5 * r() * r(); x.strokeStyle = `rgba(0,0,0,${0.25 + 0.75 * r()})`; x.lineWidth = 0.7 + 1.1 * r(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + l, b - l * 0.7); x.stroke(); }
  return X.createPattern(c, 'repeat'); })();
const BOIL = { brus: document.querySelector('#boil feTurbulence'), flytt: document.querySelector('#boil feDisplacementMap') };
function iBild(rita_, x, y, h) {   // x, y = fötterna och h = höjden i bild (1920 × 1080)
  const bx = Math.max(0, Math.floor((x - 1.15 * h) * Q)), by = Math.max(0, Math.floor((y - 1.7 * h) * Q)), bw = Math.min(CV.width, Math.ceil((x + 1.15 * h) * Q)) - bx, bh = Math.min(CV.height, Math.ceil((y + 0.3 * h) * Q)) - by;
  if (bw <= 0 || bh <= 0) return; const R = [bx, by, bw, bh], kant = (1.2 + 0.005 * h) * Q, d = Math.max(2, 0.02 * h) * Q, P = V.P;
  for (const c of [fb, rb, eb, mb]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, CV.width, CV.height); }
  fb.save(); fb.setTransform(Q, 0, 0, Q, 0, 0); rita_(fb); fb.restore(); fb.setTransform(1, 0, 0, 1, 0, 0);
  mb.filter = 'url(#hard)'; mb.drawImage(FB, ...R, ...R); mb.filter = 'none';   // figurens skarpa form: mjuka skuggor som sticker ut utanför dockan ska inte ge kant
  fb.globalCompositeOperation = 'destination-in'; fb.drawImage(MB, ...R, ...R);
  const sol = c => c.createLinearGradient((x - 0.5 * h) * Q, (y - 1.0 * h) * Q, (x + 0.55 * h) * Q, (y - 0.05 * h) * Q);
  // skuggsidan: figuren blir en aning mörkare och svalare bort från solen
  let g = sol(fb); g.addColorStop(0.4, 'rgba(70,62,96,0)'); g.addColorStop(1, 'rgba(70,62,96,0.13)'); fb.globalCompositeOperation = 'source-atop'; fb.fillStyle = g; fb.fillRect(...R);
  // ljuskanten: den smala rand av figuren som vetter mot solen
  eb.drawImage(MB, ...R, ...R); eb.globalCompositeOperation = 'destination-out'; eb.drawImage(MB, ...R, bx + 0.85 * d, by + 0.5 * d, bw, bh); eb.globalCompositeOperation = 'source-in'; eb.fillStyle = '#FFF1C4'; eb.fillRect(...R);
  fb.globalCompositeOperation = 'source-atop'; fb.globalAlpha = 0.6 * P.motljus; fb.filter = `blur(${(d * 0.22).toFixed(1)}px)`; fb.drawImage(EB, ...R, ...R); fb.filter = 'none'; fb.globalAlpha = 1;
  // kanten: tunn och pappersvit, varm mot solen och sval i skuggan, med kritkorn som följer figuren
  for (let a = 0; a < 16; a++) rb.drawImage(MB, ...R, bx + kant * Math.cos(a * PI / 8), by + kant * Math.sin(a * PI / 8), bw, bh);
  g = sol(rb); g.addColorStop(0, '#FFF2D2'); g.addColorStop(0.5, '#FAF6EC'); g.addColorStop(1, '#DCDDE4'); rb.globalCompositeOperation = 'source-in'; rb.fillStyle = g; rb.fillRect(...R);
  KORN.setTransform(new DOMMatrix().translate(x * Q, y * Q).scale(Q * 1.6)); rb.globalCompositeOperation = 'destination-out'; rb.globalAlpha = 0.55; rb.fillStyle = KORN; rb.fillRect(...R); rb.globalAlpha = 1;
  rb.globalCompositeOperation = 'source-over'; rb.drawImage(FB, ...R, ...R);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 0.7 * P.motljus; X.filter = `blur(${(0.03 * h * Q).toFixed(1)}px)`; X.drawImage(EB, ...R, bx - 0.9 * d, by - 0.5 * d, bw, bh);   // skenet bakom, på solsidan
  X.globalAlpha = 1; X.filter = 'url(#boil)'; X.drawImage(RB, ...R, ...R); X.restore();
}
const paMark = f => (f.y ?? G) >= G - 1 && !f.ingenSkugga;
const skuggaFig = f => { const h = f.h || H[f.f]; if (paMark(f)) V.skugga(f.x, h, { lyft: f.pose?.skutt || 0, fotter: (f.f === 'tri' ? FOTTER_TRI : FOTTER).map(v => v * h * (f.spegel ? -1 : 1)) }); };
function ritaFig(f, T) {
  const l = lag(1), h = (f.h || H[f.f]) * l.z, x = l.X(f.x), y = l.Y(f.y ?? G), pose = f.pose || {};
  iBild(c => RITARE[f.f](c, { ...pose, wx: f.x }, T, x, y, h, !!f.spegel), x, y, h);
}
function ritaSten(n, s, T) {   // s = { x, f (fyllnad 0–1), d } – fylls inifrån när kritan ritat konturen
  const l = lag(1), b = BLD[n], h = STEN[n].h * l.z * (b.height / (b.height - 30)), w = h * b.width / b.height, x = l.X(s.x), y = l.Y(G + 6);
  V.skugga(s.x, w / l.z * 0.8 * kl(s.f ?? 1), {});
  X.save(); if ((s.f ?? 1) < 1) { X.beginPath(); X.arc(x, y - h * 0.45, Math.max(w, h) * 0.75 * Math.pow(mjuk(s.f), 1.2), 0, 2 * PI); X.clip(); }
  X.drawImage(b, x - w / 2, y - h, w, h); X.restore();
}
function trollslanda(x, y, s, T, spegel) {   // kroppen och två vingar som slår, och en glimt i vingen då och då
  const l = lag(1), sx = l.X(x), sy = l.Y(y), z = s * l.z, w = 170 * z, hh = w * BLD.tkropp.height / BLD.tkropp.width;
  X.save(); X.translate(sx, sy); if (spegel) X.scale(-1, 1);
  for (const [a, o] of [[-62, 0], [-32, 0.5]]) { X.save(); X.translate(-w * 0.08, -hh * 0.05); X.rotate((a + 10 * Math.sin(T * 60 + o * 3)) * PI / 180); X.globalAlpha = 0.85; X.drawImage(BLD.tvinge, -w * 0.03, -w * 0.15, w * 0.5, w * 0.21); X.restore(); }
  X.globalAlpha = 1; X.drawImage(BLD.tkropp, -w * 0.42, -hh / 2, w, hh); X.restore();
  V.glimt(sx + (spegel ? -1 : 1) * w * 0.02, sy - w * 0.26, w * 0.3, Math.max(0, Math.sin(T * 2.6)) ** 6);
}
const glimt = V.glimt;
// en punkt i triceratopsens rigg (riggens px) i världen
const triPos = (f, [rx, ry]) => { const k = (f.h || H.tri) / Tri.HOJD; return [f.x + (rx - Tri.FOT[0]) * k * (f.spegel ? -1 : 1), (f.y ?? G) + (ry - Tri.FOT[1]) * k - (f.pose?.skutt || 0)]; };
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
// mammas märke: en liten lila långhals (manus 2), kropp, hals och huvud åt vänster, svansen åt höger, två ben
const KAM = 'M-56 2 C-60 -30 -64 -58 -50 -70 C-40 -78 -26 -76 -26 -66 C-30 -62 -38 -62 -40 -58 C-40 -40 -34 -22 -22 -16 C-4 -28 30 -28 46 -12 C58 -2 74 6 92 8 C70 16 52 12 40 8 C40 16 38 26 34 30 L22 30 L20 10 C6 12 -8 12 -16 10 L-18 30 L-30 30 C-32 20 -34 14 -34 6 C-44 4 -52 6 -56 2Z';
const kritfyll = (id, w = 34) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="${w}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" result="d"/>`
  + `<feTurbulence type="fractalNoise" baseFrequency="0.05 0.32" numOctaves="2" seed="${w + 7}" result="s"/><feColorMatrix in="s" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.94  2.4 0 0 0 -1.35" result="w"/><feComposite in="w" in2="d" operator="in" result="w2"/><feMerge><feMergeNode in="d"/><feMergeNode in="w2"/></feMerge></filter>`;
const tuva = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-38, 0.9], [0, 1.15], [34, 0.85]].map(([a, l]) => `<path d="M-6 0 C-12 ${-30 * l} -6 ${-58 * l} 4 ${-70 * l} C10 ${-54 * l} 12 ${-28 * l} 6 0Z" transform="rotate(${a})"/>`).join('')}</g>`;
const palmS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-58" width="18" height="60" rx="8" fill="#B98552"/>${[-150, -115, -90, -65, -30].map(a => `<ellipse cx="0" cy="-28" rx="34" ry="11" fill="#5FAE58" transform="translate(0 -58) rotate(${a}) translate(30 28)"/>`).join('')}</g>`;
let DINO_DATA = '';
// kartans berg har samma form och delar som i ängens bild gras-2-bred (Sanna 20/12: "Use b2", "make the waterfall mountain read more
// like a waterfall"): tre rundade kupoler med skuggsida åt höger (den stora i mitten, den vänstra lägst), en flod i skåran
// överst, en rak vit ridå framför en mörkare vägg, en turkos damm med skum och en sandstig från dammen.
// ?berg=0 (BAKGRUND=gras-1-bred.jpg i bygg.mjs): den gamla triangeln med det smala fallet
const KARTBERG = ARG.get('berg') !== '0';
const kupol = (cx, w, yt, yb = 482) => `M${cx - w} ${yb} C${cx - 0.8 * w} ${yb - 0.72 * (yb - yt)} ${cx - 0.52 * w} ${yt} ${cx} ${yt} C${cx + 0.52 * w} ${yt} ${cx + 0.8 * w} ${yb - 0.72 * (yb - yt)} ${cx + w} ${yb}Z`;
const kartBerg = () => [[1470, 118, 330], [1758, 130, 290], [1612, 150, 160]].map(([cx, w, yt], i) =>
  `<clipPath id="kb${i}"><rect x="${cx + 0.12 * w}" y="0" width="${w}" height="490"/></clipPath><path d="${kupol(cx, w, yt)}" fill="#B49CDC"/><path d="${kupol(cx, w, yt)}" fill="#9C84CE" clip-path="url(#kb${i})"/>`).join('')
  + `<path d="M1574 482 L1574 214 Q1574 196 1592 196 L1632 196 Q1650 196 1650 214 L1650 482Z" fill="#7E70BE"/>`
  + `<path d="M1584 176 Q1612 194 1640 176 L1640 190 Q1612 204 1584 190Z" fill="#8F86D2"/><ellipse cx="1612" cy="184" rx="27" ry="8" fill="#97D6E8"/>`;
const kartFall = () => `<path d="M1592 188 Q1612 200 1632 188 L1636 470 L1588 470Z" fill="#FFFFFF"/>`
  + [1600, 1614, 1626].map((x, i) => `<path d="M${x} ${214 + 30 * i} L${x + (i - 1) * 2} ${420 - 24 * i}" stroke="#A9DCE6" stroke-width="5" stroke-linecap="round"/>`).join('')
  + `<ellipse cx="1612" cy="486" rx="104" ry="22" fill="#7FD3D6"/>`
  + [[-30, 12], [-12, 15], [8, 16], [28, 12]].map(([dx, r]) => `<circle cx="${1612 + dx}" cy="${474 - (r - 12)}" r="${r}" fill="#FFFFFF"/>`).join('');
const KARTA_BAS = (() => { let k = '';
  k += `<defs>${kritfyll('kk')}${kritfyll('kf', 20)}<radialGradient id="papp" cx="50%" cy="45%" r="75%"><stop offset="0.6" stop-color="#FBF4E3"/><stop offset="1" stop-color="#EFE2C4"/></radialGradient>
    <clipPath id="dinoc"><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66"/></clipPath><mask id="vagm" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">{MASK}</mask></defs>`;
  k += '<rect width="1920" height="1080" fill="url(#papp)"/>';
  k += `<g filter="url(#kk)"><circle cx="210" cy="170" r="62" fill="#F6D570"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * PI / 4; return `<path d="M${210 + 82 * Math.cos(a)} ${170 + 82 * Math.sin(a)} L${210 + 108 * Math.cos(a)} ${170 + 108 * Math.sin(a)}" stroke="#F2C24E" stroke-width="12" stroke-linecap="round"/>`; }).join('')
    + `<path d="M0 470 C300 380 520 430 760 400 S1250 330 1500 380 S1800 420 1920 390 L1920 640 L0 650Z" fill="#CFE4A6"/>`
    + `<path d="M0 600 C260 540 520 600 800 560 S1300 520 1600 560 S1850 590 1920 570 L1920 1080 L0 1080Z" fill="#B7DA96"/>`
    + (KARTBERG ? kartBerg() : `<path d="M1370 482 C1440 380 1500 210 1560 150 C1590 118 1630 118 1660 150 C1720 210 1780 380 1850 482Z" fill="#B49CDC"/><path d="M1660 150 C1720 210 1780 380 1850 482 L1700 482 C1680 360 1660 230 1630 140Z" fill="#9C84CE"/>`)
    + (KARTBERG ? `<path d="M1596 506 C1500 530 1560 590 1460 620 C1380 644 1330 650 1300 700" fill="none" stroke="#E8CB98" stroke-width="30" stroke-linecap="round"/><path d="M1632 508 C1545 540 1600 610 1494 640 C1420 662 1372 672 1346 712" fill="none" stroke="#97D6E8" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M1560 492 C1470 525 1505 565 1420 592 C1340 618 1385 655 1295 690" fill="none" stroke="#97D6E8" stroke-width="18" stroke-linecap="round"/><ellipse cx="1600" cy="482" rx="78" ry="20" fill="#97D6E8"/>`)
    + `<path d="M40 1080 C30 880 170 720 430 705 C720 690 990 730 1190 830 C1330 900 1330 1050 1290 1080Z" fill="#7DBF4E"/></g>`;
  k += KARTBERG ? kartFall() : `<path d="M1606 190 C1612 280 1598 380 1604 472" fill="none" stroke="#FFFFFF" stroke-width="22" stroke-linecap="round"/>`;
  k += `<g filter="url(#kf)" fill="#3F8E3E">${[[150, 940], [250, 830], [330, 1010], [560, 960], [700, 880], [820, 1010], [930, 900], [1080, 980], [1150, 880], [480, 760], [640, 1040], [240, 1040]].map(([x, y], i) => tuva(x, y, 0.9 + (i % 3) * 0.15)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[300, 520, 1], [880, 470, 0.85], [1190, 520, 0.9], [1860, 640, 1.1], [90, 640, 0.9]].map(([x, y, s]) => palmS(x, y, s)).join('')}</g>`;
  k += `<g filter="url(#kf)">${[[1020, 150], [1260, 210]].map(([x, y]) => `<path d="M${x} ${y} c-40 0 -44 -46 -6 -48 c6 -30 56 -30 64 -2 c34 -4 40 46 4 50z" fill="#FFFFFF" stroke="#A9CFE6" stroke-width="7"/>`).join('')}</g>`;
  return k; })();
// kartan: vag = hur långt vägen är ritad, kam = { k, f } kammärket, glimt = dinons märke, spar = fotspåret (s, x, y)
function karta(o, T) {
  const v = ritBana([VAGEN], o.vag, { attr: 'fill="none" stroke="#fff" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"', t: 0 });
  let k = KARTA_BAS.replace('{MASK}', v.html)
    + `<path d="${VAGEN}" fill="none" stroke="#C0631F" stroke-width="15" stroke-linecap="round" stroke-dasharray="0.1 30" mask="url(#vagm)" filter="url(#kf)"/>`
    + `<circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="74" fill="#FFFFFF"/><circle cx="${DINOP[0]}" cy="${DINOP[1]}" r="66" fill="#F6DC94"/>`
    + `<image href="${DINO_DATA}" x="${DINOP[0] - 66}" y="${DINOP[1] - 66}" width="132" height="132" clip-path="url(#dinoc)"/>`;
  let spets = v.spets;
  if (o.kam) { const r = ritBana([KAM], o.kam.k, { attr: `fill="none" stroke="#6A4CA6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`, t: T });
    k += `<g transform="translate(${MAMMAP[0]} ${MAMMAP[1]})"><path d="${KAM}" fill="#B79CE0" stroke="#fff" stroke-width="8" stroke-linejoin="round" opacity="${mjuk(o.kam.f).toFixed(3)}"/><g opacity="${linjeOpacitet(o.kam.f).toFixed(3)}">${r.html}</g></g>`;
    spets = [MAMMAP[0] + r.spets[0], MAMMAP[1] + r.spets[1]]; }
  if (o.spar) k += `<g transform="translate(${o.spar.x} ${o.spar.y}) scale(${o.spar.s}) translate(-268 -301)"><image href="${BLD_DATA.spar}" width="536" height="602"/></g>`;
  return { html: k, spets };
}

// =============================================================================================================================
// RADERNA. Varje funktion ger { cam, fig: [{ id, f, x, y, h, spegel, d, pose }], … } u sekunder in i raden.
// =============================================================================================================================
const F0 = { mamma: 1230, s1: 900, s3: 620, dinon: 330 };   // där familjen stannar (rad 03–07)
const E02 = START['02'] + D('02');
const glid = a => a > 1 ? a - 0.5 : a * a / 2;   // gången saktar in mjukt innan de stannar
function familj(Tg, o = {}) {   // familjen på väg (rad 01–02) eller stilla (rad 03–07)
  const back = 25 * glid(Math.max(0, E02 - Tg));
  return [
    { id: 'mamma', f: 'mamma', x: F0.mamma - back, spegel: true, d: -0.3, pose: { huvud: 4, ...(o.mamma || {}) } },
    { id: 's1', f: 's1', x: F0.s1 - back, spegel: true, d: -0.2, pose: { huvud: -14, ...(o.s1 || {}) } },
    { id: 's3', f: 's3', x: F0.s3 - back, spegel: true, d: 0, pose: { huvud: -14, ...(o.s3 || {}) } },
    { id: 'dinon', f: 'dinon', x: F0.dinon - back, spegel: true, d: 0.1, pose: { huvud: 12, ...(o.dinon || {}) } },
  ];
}
const dino = (x, pose = {}, o = {}) => ({ id: 'dinon', f: 'dinon', x, spegel: true, d: 1, pose, ...o });
const tri = (x, pose = {}, o = {}) => ({ id: 'tri', f: 'tri', x, spegel: false, d: 0, pose, ...o });
const DX = 360, DX2 = 520, TX = 1000, TXS = 1300;   // dinons och triceratopsens platser i ängen
const STENTOPP = n => G - 0.86 * STEN[n].h;
const KAM41 = u => ({ x: kf(u, [[1.4, 3030], [7.5, 3100]]), y: 620, z: kf(u, [[1.4, 1.27], [7.5, 1.36]]) });
// kameran (kameraplanen i lage.md): närbild på hjälten, halvnära i rad 13–14, detalj på triceratopsen, tvåbild med stenarna
const NARA_D = { x: 290, y: 600, z: 3.76 }, HALV13 = { x: 378, y: 652, z: 1.96 }, TRI_D = { x: 1010, y: 640, z: 2.7 }, STEN_K = { x: 800, y: 660, z: 1.2 };
const ROW = {
  '01': u => ({ cam: { x: 760, y: kf(u, [[3.2, -1150], [8.7, 540]]), z: 1 }, titel: u, orm: 'lag', fig: familj(START['01'] + u) }),
  '02': u => ({ cam: { x: 760, y: 540, z: kf(u, [[0, 1], [D('02'), 1.05]]) }, blad: kf(u, [[0, 0], [1.4, 1]]), orm: 'lag', fig: familj(START['02'] + u) }),
  '03': u => ({ cam: { x: kf(u, [[0, 760], [3.0, 880]]), y: kf(u, [[0, 560], [3.0, 600]]), z: kf(u, [[0, 1.05], [3.0, 1.12]]) }, orm: 'lag',
    fig: familj(E02, { mamma: { huvud: kf(u, [[0.2, 4], [0.8, 12]]), mun: u > 0.5 ? 'glad' : 'le' }, s1: { huvud: kf(u, [[0.6, -14], [0.9, 6]]) }, s3: { huvud: kf(u, [[1.1, -14], [1.4, 6]]) } }) }),
  '03b': u => ({ cam: { x: kf(u, [[0, 880], [2.4, 1060]]), y: kf(u, [[0, 600], [2.4, 520]]), z: 1.12 }, orm: 'lag',
    fig: familj(E02, { mamma: { huvud: kf(u, [[0.1, 12], [1.2, 30], [D('03b') - 0.8, 30], [D('03b'), 14]]), mun: 'glad', svans: 16 * Math.sin(u * 1.6) * hall(u, 1.2, 9, 0.6) },
      s1: { huvud: kf(u, [[0.6, 6], [1.2, 18]]), blick: [0, -1] }, s3: { huvud: kf(u, [[0.8, 6], [1.4, 18]]), blick: [0, -1] }, dinon: { huvud: kf(u, [[1.0, 12], [1.6, 20]]), blick: [1, -1] } }) }),
  '04': u => ({ cam: NARA_D, orm: 'lag', fig: familj(E02, { s1: { huvud: 4 }, s3: { huvud: 4 },
    dinon: { huvud: 6, mun: 'glad', vrid: hall(u, 0, 2.6, 0.3), nick: 0.5 * hall(u, 0, 0.9, 0.15), skutt: 18 * bump(u, 0.05, 0.4), svans: 10 * Math.sin(u * 9) * hall(u, 0, 1.2) } }) }),
  '05': u => ({ cam: { x: 880, y: 600, z: kf(u, [[0, 1.1], [D('05'), 1.16]]) }, orm: 'lag', fig: familj(E02, { s1: { huvud: 4 }, s3: { huvud: 4 },
    dinon: { huvud: kf(u, [[0, 6], [0.15, 18], [0.9, 18], [1.2, 6]]), rop: hall(u, 0.22, 0.6, 0.08), stora: hall(u, 1.0, 2.6), skutt: 26 * bump(u, 2.6, 0.42), mun: u > 2.6 ? 'glad' : 'le' },
    mamma: { huvud: kf(u, [[0.8, 4], [1.0, 14], [2.4, 14], [2.7, 6]]), rop: hall(u, 1.05, 2.1, 0.1), mun: 'glad' } }) }),
  '06': u => ({ cam: NARA_D, orm: 'lag', fig: familj(E02, { dinon: { huvud: 10, mun: 'glad', nick: 0.45 * hall(u, 0.5, 2.2, 0.2) } }) }),
  '06b': u => { const steg = [0.2, 1.1], sk = steg.reduce((a, t) => a + 7 * Math.exp(-6 * Math.max(0, u - t)) * (u > t ? Math.sin((u - t) * 40) : 0), 0);
    const fa = kf(u, [[0.1, 0], [1.8, 70]]);
    return { cam: { x: 880, y: 600 + sk, z: 1.08 }, orm: 'lag', svaj: [500, 1400, 0.05 * (hall(u, 0.2, 0.8, 0.1) + hall(u, 1.1, 1.7, 0.1))], fig: familj(E02).map(f => f.id === 'mamma'
      ? { ...f, x: f.x + fa, pose: { ...f.pose, huvud: 8, mun: 'glad' } }
      : { ...f, pose: { ...f.pose, huvud: 6, mun: u > 1.6 ? 'glad' : 'le', stora: hall(u, 0.3, 1.8), skutt: 22 * bump(u, 0.3 + (f.id === 's3' ? 0.1 : f.id === 'dinon' ? 0.2 : 0), 0.4) + 18 * bump(u, 1.2 + (f.id === 's3' ? 0.1 : 0), 0.4) } }) }; },
  '06c': u => ({ cam: { x: kf(u, [[0, 1000], [1.4, 1080]]), y: kf(u, [[0, 560], [1.4, 470]]), z: 1.16 }, orm: 'lag',
    fig: familj(E02).map(f => f.id === 'mamma' ? { ...f, x: f.x + 70, pose: { ...f.pose, huvud: kf(u, [[0.2, 8], [1.2, 34], [D('06c') - 0.6, 34], [D('06c'), 12]]), tugg: u > 1.4 ? 1 : 0, blad: u > 1.3, mun: 'glad' } }
      : { ...f, pose: { ...f.pose, huvud: 12, blick: [0, -1] } }) }),
  '07': u => ({ cam: { x: 880, y: 600, z: 1.12 }, orm: 'lag', troll: { x: kf(u, [[0, 1130], [1.1, 610]]), y: kf(u, [[0, 500], [1.1, 600]]) + 8 * Math.sin(u * 5), s: 1 },
    fig: familj(E02, { dinon: { huvud: kf(u, [[0.6, 6], [1.0, 12]]), blick: [1, -0.3], stora: hall(u, 0.9, 9) } }) }),
  '08': u => { const fa = kf(u, [[0.3, 0], [D('08'), 940]]);
    return { cam: { x: kf(u, [[0, 760], [6, 640]]), y: 540, z: 1 }, orm: 'lag', troll: { x: kf(u, [[0, 330], [3.0, 120], [D('08'), 40]]), y: 560 + 30 * Math.sin(u * 2.4), s: 0.6, spegel: false },
      fig: [
        { id: 'mamma', f: 'mamma', x: F0.mamma + fa, spegel: true, d: -0.3, pose: { huvud: 4 } },
        { id: 's1', f: 's1', x: F0.s1 + fa, spegel: true, d: -0.2, pose: { huvud: -14 } },
        { id: 's3', f: 's3', x: F0.s3 + fa, spegel: true, d: 0, pose: { huvud: -14 } },
        { id: 'dinon', f: 'dinon', x: kf(u, [[0.6, 330], [1.0, 305], [1.4, 305], [1.8, 280]]), spegel: false, d: 1,
          pose: { huvud: 14, skutt: 30 * bump(u, 0.6, 0.42) + 30 * bump(u, 1.4, 0.42), blick: [1, -0.6], mun: u > 3.1 ? 'glad' : 'le' } }] }; },
  '09': u => ({ cam: { x: 182, y: 652, z: 1.96 }, orm: 'hog', troll: { x: kf(u, [[0, 200], [2.6, -240]]), y: kf(u, [[0, 560], [2.6, 120]]), s: 0.6, spegel: false },
    fig: [dino(280, { huvud: kf(u, [[0, 14], [1.2, 22]]), blick: [1, -1], mun: 'glad', nick: 0.4 * hall(u, 0.1, 1.3), svans: 12 * Math.sin(u * 8) * hall(u, 0, 1.6) }, { spegel: false })] }),
  '10': u => ({ cam: { x: 330, y: 620, z: kf(u, [[0, 1.31], [3, 1.45]]) }, orm: 'hog', fig: [dino(280, { huvud: kf(u, [[0.6, 0], [1.4, -7]]), vrid: hall(u, 0.2, 1.2, 0.3), blick: [0.5, 0] })] }),
  '11': u => ({ cam: { x: 378, y: 652, z: kf(u, [[0, 1.87], [D('11'), 2.0]]) }, orm: 'hog', fig: [dino(280, { huvud: kf(u, [[0.05, -4], [0.25, 18], [1.6, 18], [2.0, 10]]), rop: hall(u, 0.32, 0.72, 0.08), blick: [0.3, -0.5],
    stora: hall(u, 2.1, 4.1), skutt: 24 * bump(u, 4.2, 0.42), mun: u > 4.2 ? 'glad' : 'le' })] }),
  '12': u => ({ utsikt: { z: kf(u, [[0, 1], [D('12'), 1.35]]), fx: 1380, fy: 560, glimtBerg: hall(u, 0.6, 3.4) } }),
  '13': u => { const p = 0.5 + 1.54; return { cam: HALV13, orm: 'hog', fig: [dino(280, { huvud: 6 + 6 * hall(u, p + 0.75, p + 1.2, 0.08), blick: [1, -0.5], nick: 0.6 * hall(u, p + 0.2, p + 0.7, 0.1), rop: hall(u, p + 0.82, p + 1.1, 0.06) })] }; },
  '13b': u => ({ cam: HALV13, orm: 'hog', fig: [dino(280, { huvud: 6, nick: 0.6 * hall(u, 0.1, 0.8, 0.1), mun: 'glad' })],
    kritan: u < 0.3 ? null : (() => { const m = mjuk((u - 0.3) / 0.6), sv = svajPos(u); return [lerp(2100, sv[0], m), lerp(60, sv[1], m), 140]; })() }),
  '14': u => ({ cam: { x: 378, y: kf(u, [[0, 652], [0.6, 152], [12.9, 152], [13.7, 652]]), z: 1.96 }, orm: 'hog', fig: [dino(280, { huvud: 6 })],
    karta: { a: hall(u, 0.2, 13.1, 0.5), vag: ritfart((u - 0.8) / 4.0), kam: u > 9.6 ? { k: ritfart((u - 9.6) / 1.4), f: kl((u - 11.0) / 0.6) } : null, glimt: hall(u, 8.55, 9.4, 0.15) }, kritfas: u }),
  '15': u => { const x = kf(u, [[0.1, 280], [2.8, 440]]); return { cam: { x: x + 90, y: 620, z: 1.31 }, orm: 'hog',
    fig: [dino(x, { huvud: 6 + 14 * hall(u, 5.0, 5.9, 0.2), skaka: hall(u, 8.2, 8.9, 0.1), skutt: 12 * hall(u, 5.0, 5.9, 0.2) + 30 * bump(u, 6.0, 0.42) + 30 * bump(u, 6.8, 0.42), blick: [0.6, -0.6], stora: hall(u, 7.2, 8.2) })],
    lov: u > 7.1 && u < 7.9 ? (u - 7.1) / 0.8 : null }; },
  '16': u => ({ cam: { x: 538, y: 652, z: 1.96 }, orm: 'hog', fig: [dino(440, { huvud: kf(u, [[0, 6], [0.4, 22]]), blick: [0, -1] })] }),
  '17': u => ({ cam: { x: 720, y: 600, z: 1.22 }, orm: 'hog', svaj: [880, 1300, 0.09 * (hall(u, 0.1, 1.6) + hall(u, 3.4, 4.9))],
    fig: [dino(440, { huvud: kf(u, [[0.3, 4], [0.6, 10]]), stora: hall(u, 0.3, 9), blick: [1, -0.2] })] }),
  '18': u => ({ cam: { x: 1010, y: 520, z: kf(u, [[0, 2.5], [D('18'), 2.7]]) }, orm: 'hog', svaj: [900, 1200, 0.05],
    fig: [dino(440, { huvud: 10, stora: 1, blick: [1, -0.6] }), tri(kf(u, [[1.8, 1080], [2.8, 1030]]), { huvud: 5 * Math.sin(u * 3.1), blick: [-1, 0] }, { y: G + kf(u, [[0, 200], [0.9, 32]]), d: -2, ingenSkugga: true })] }),
  '19': u => ({ cam: { x: 740, y: 600, z: 1.22 }, orm: 'hog', svaj: [960, 1250, 0.06 * hall(u, 0, 0.9), 40 * hall(u, 0, 1.6, 0.3)],
    fig: [dino(440, { huvud: 10, stora: hall(u, 1.2, 9), mun: u > 4.9 ? 'glad' : 'le' }), tri(kf(u, [[0.3, 1240], [1.6, TX]]), { huvud: 3, lut: 2.5 * Math.sin((u - 1.6) * 9) * hall(u, 1.6, 2.1, 0.1), nick: 0.5 * hall(u, 5.0, 5.8, 0.15), lycklig: hall(u, 4.95, 5.9, 0.12), mun: u > 4.9 ? 'glad' : 'le' })] }),
  '20': u => ({ cam: TRI_D, orm: 'hog', fig: [dino(440, { huvud: 10, stora: 1 }), tri(TX, { huvud: 3 })] }),
  '21': u => { const h = [0.3, 1.2, 2.0].map(t => bump(u, t, 0.4) + bump(u, 2.8, 0.45));
    const T_ = tri(TX, { huvud: 3, horn: h, mun: 'glad', lycklig: hall(u, 2.8, 3.7, 0.1) }); return { cam: TRI_D, orm: 'hog', fig: [dino(440, { huvud: 10, stora: 1 }), T_],
      raknare: u < 0.3 ? 0 : u < 1.2 ? 1 : u < 2.0 ? 2 : 3, raknStuds: bump(u, 0.3, 0.3) + bump(u, 1.2, 0.3) + bump(u, 2.0, 0.3) + bump(u, 2.8, 0.4),
      glimtVarld: [[Tri.HORN[0], 0.3], [Tri.HORN[1], 1.2], [Tri.HORN[2], 2.0]].map(([p, t]) => [...triPos(T_, p), 80, hall(u, t, t + 0.5, 0.1) + hall(u, 2.8, 3.5, 0.15)]) }; },
  '22': u => ({ cam: { x: 740, y: 600, z: 1.25 }, orm: 'hog', fig: [
    dino(440, { huvud: kf(u, [[0.9, 10], [1.3, -8], [1.6, 2]]), tugg: u > 1.5 ? 1 : 0, blad: u > 1.4 }),
    tri(TX, { vy: 'ner', huvud: kf(u, [[0.1, 3], [0.5, -14], [0.9, 2]]), tugg: u > 0.8 ? 1 : 0, blad: u > 0.6 })] }),
  '23': u => { const p = 0.6 + 2.27; return { cam: { x: 756, y: 606, z: 1.22 }, orm: 'hog', fig: [dino(440, { huvud: 8, blick: [1, -0.6] }),
    tri(TX, { huvud: kf(u, [[p, 3], [p + 0.6, 24], [p + 1.3, 14]]), skaka: hall(u, p + 1.4, p + 2.3, 0.1), skutt: 14 * hall(u, p, p + 1.4, 0.4), blick: [0, -1] })] }; },
  '24': u => ({ cam: { x: 756, y: 606, z: 1.22 }, orm: 'hog', fig: [dino(440, { huvud: 8 }), tri(TX, { huvud: kf(u, [[0, 24], [0.6, -4]]), skutt: kf(u, [[0, 14], [0.6, 0]]) })] }),
  '25': u => ({ cam: { x: kf(u, [[1.0, 756], [3.4, 650]]), y: kf(u, [[1.0, 606], [3.4, 642]]), z: kf(u, [[1.0, 1.22], [3.4, 1.42]]) }, orm: 'hog',
    fig: [dino(440, { huvud: kf(u, [[0.3, 8], [1.0, -10]]), sitta: kf(u, [[0.6, 0], [1.6, 1]]), mun: u > 0.2 ? 'ledsen' : 'le', blick: [0.3, 1] }), tri(TX, { huvud: -4 })] }),
  '26': u => ({ cam: { x: 650, y: 642, z: 1.42 }, orm: 'hog',
    fig: [dino(440, { huvud: kf(u, [[0.9, -10], [1.5, 8]]), sitta: kf(u, [[0.9, 1], [1.6, 0.85]]), mun: u > 1.2 ? 'le' : 'ledsen', blick: [0.6, -0.5] }),
      tri(kf(u, [[0, TX], [0.7, 950]]) - 18 * bump(u, 0.8, 0.6), { huvud: kf(u, [[0.5, 0], [0.8, -12], [1.6, -12], [2.1, 0]]), mun: 'glad' }, { d: 0 })] }),
  '27': u => { const K = teckningsTid(u, 0.2, 3.4, 7.1); return { cam: { x: kf(u, [[0.2, 650], [1.8, 800]]), y: kf(u, [[0.2, 642], [1.8, 660]]), z: kf(u, [[0.2, 1.42], [1.8, 1.2]]) }, orm: 'hog',
    fig: [dino(440, { sitta: kf(u, [[0.2, 0.85], [1.0, 0]]), huvud: 4, blick: [1, 0.6], stora: hall(u, 5.5, 9) }), tri(kf(u, [[0.2, 950], [1.8, TXS]]), { huvud: 0, blick: [-1, 0.5] })],
    sten: { liten: { x: STEN.liten.x, f: K.f, k: K.k } }, kritanSten: { n: 'liten', ...K, u } }; },
  '28': u => ({ cam: STEN_K, orm: 'hog', sten: { liten: { x: STEN.liten.x } }, glimtar: [[...varld([STEN.liten.x, G - 30]), 90, hall(u, 0, 0.8, 0.15)]],
    fig: [tri(TXS, { huvud: 0 }), dino(kf(u, [[1.0, 440], [1.8, STEN.liten.x]]), { huvud: kf(u, [[1.8, 4], [2.3, 14]]), stora: hall(u, 2.6, 9), lut: 4 * Math.sin((u - 1.8) * 9) * hall(u, 1.8, 3.6, 0.2), mun: u > 2.7 ? 'le' : 'le' },
      { y: kf(u, [[1.25, G], [1.8, STENTOPP('liten')]]), ingenSkugga: u > 1.3 })] }),
  '29': u => ({ cam: STEN_K, orm: 'hog', sten: { liten: { x: STEN.liten.x } },
    fig: [tri(TXS, { huvud: 2, skutt: 10 * bump(u, 1.9, 0.3) + 8 * bump(u, 2.2, 0.3), lycklig: hall(u, 1.8, 2.7, 0.1), mun: 'glad' }), dino(kf(u, [[0.1, STEN.liten.x], [0.8, 440]]), { huvud: 4 }, { y: kf(u, [[0.1, STENTOPP('liten')], [0.5, G]]), ingenSkugga: u < 0.45 })] }),
  '30': u => { const K = teckningsTid(u, 0.1, 2.3, 2.3); return { cam: STEN_K, orm: 'hog',
    sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x, f: K.f, k: K.k } }, kritanSten: { n: 'stor', ...K, u, ut: [2.9, 3.5] },
    glimtar: [[...varld([STEN.stor.x, G - 100]), 160, hall(u, 2.5, 3.3, 0.15)]],
    fig: [tri(TXS, { huvud: 0 }), dino(440, { huvud: kf(u, [[0, 4], [0.6, 2]]), stora: hall(u, 2.4, 9), blick: [1, 0.4] })] }; },
  '31': u => ({ cam: STEN_K, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
    fig: [tri(TXS, { huvud: 0 }), dino(440, { huvud: 10, mun: 'glad', skutt: 30 * bump(u, 0.15, 0.45) })] }),
  '32': u => { const hopp = mjuk((u - 1.6) / 0.8);
    return { cam: { x: kf(u, [[1.4, 800], [2.8, 840]]), y: kf(u, [[1.4, 660], [2.8, 600]]), z: kf(u, [[1.4, 1.2], [2.8, 1.3]]) }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
      fig: [tri(TXS, { huvud: 0 }), dino(lerp(440, STEN.stor.x, hopp), { huvud: kf(u, [[0, 4], [0.4, -4], [1.5, -2], [2.8, 6], [3.4, 16]]), sank: 0.28 * (bump(u, 0.5, 0.4) + bump(u, 1.0, 0.4) + bump(u, 2.4, 0.4)),
        skutt: 70 * Math.sin(PI * kl((u - 1.6) / 0.8)) + 8 * hall(u, 3.0, 99, 0.4), mun: u > 3.2 ? 'glad' : 'le', blick: [1, -0.4] }, { y: lerp(G, STENTOPP('stor'), hopp), ingenSkugga: u > 1.7 })] }; },
  '33': u => ({ utsikt: { z: kf(u, [[0, 1.0], [D('33'), 1.06]]), fx: 900, fy: 700, stig: 1, dino: { x: 240, y: 1290, h: 640, pose: { huvud: 10, blick: [1, -0.4] } } } }),
  '34': u => ({ utsikt: { z: 1.06, fx: 900, fy: 700, stig: 1, glimtSpar: u - 0.1, dino: { x: 240, y: 1290, h: 640, pose: { huvud: 14, mun: 'glad', skutt: 36 * bump(u, 0.3, 0.45), nick: 0.5 * hall(u, 0.4, 1.4) } } } }),
  '35': u => ({ utsikt: { z: kf(u, [[0, 1.06], [D('35'), 1.9]]), fx: kf(u, [[0, 900], [D('35'), 1340]]), fy: kf(u, [[0, 700], [D('35'), 610]]), stig: 1, glimtSpar: 1.2 + 0.0 * u, glimtBerg: hall(u, 1.2, 9) } }),
  '36': u => ({ cam: { x: 840, y: 600, z: 1.3 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } }, fig: [tri(TXS, { huvud: 0 }), dino(STEN.stor.x, { huvud: 12 }, { y: STENTOPP('stor'), ingenSkugga: true })],
    spar: u, karta: { a: hall(u, 4.8, 10.6, 0.5), vag: 1, kam: { k: 1, f: 1 }, spar: u > 6.4 ? { x: SPARP[0], y: SPARP[1], s: 0.3 * (1 + 0.15 * bump(u, 6.4, 0.4) + 0.04 * Math.sin((u - 6.4) * 2.2)) } : null, glimtSpar: hall(u, 7.4, 10.2, 0.6) * (0.6 + 0.4 * Math.sin(u * 3)) } }),
  '37': u => { const ner = mjuk(u / 0.6), x = kf(u, [[0, STEN.stor.x], [0.6, 1000], [0.9, 1000], [D('37'), 1300]]);
    return { cam: { x: kf(u, [[0, 1000], [D('37'), 1300]]), y: 640, z: 1.15 }, orm: 'hog', sten: { liten: { x: STEN.liten.x }, stor: { x: STEN.stor.x } },
      fig: [dino(x, { huvud: 6, sank: 0.3 * bump(u, 0.55, 0.3), skutt: 40 * Math.sin(PI * kl(u / 0.6)) }, { y: lerp(STENTOPP('stor'), G, ner), ingenSkugga: u < 0.55 }),
        { id: 'tri', f: 'tri', x: kf(u, [[0.3, 1440], [D('37'), 1800]]), spegel: true, d: 0.5, pose: { vy: 'profil', huvud: 2 } }] }; },
  '38': u => { const p = 0.6 + 2.01; return { cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520],
    fig: [dino(1730, { huvud: 6, blick: [1, 0] }), { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { vy: 'ner', huvud: kf(u, [[0, 2], [0.6, -8]]), nick: 0.5 * hall(u, p + 0.2, p + 0.9, 0.1), tugg: u > p + 1.6 ? 1 : 0, blad: u > p + 1.5 } }] }; },
  '39': u => ({ cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520], fig: [dino(1730, { huvud: 6 }), { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { vy: 'ner', huvud: -6, tugg: u < D('39') - 0.4 ? 1 : 0, blad: u < D('39') - 0.6, mun: 'glad' } }] }),
  '40': u => ({ cam: { x: 2120, y: 620, z: 1.15 }, orm: 'gles', stor: [2500, 520],
    fig: [dino(1730, { huvud: 10, mun: 'glad', nick: 0.6 * hall(u, 0, 1.0, 0.1), svans: 14 * Math.sin(u * 9) * hall(u, 0, 1.4), skutt: 16 * bump(u, 0.1, 0.4) }),
      { id: 'tri', f: 'tri', x: 2190, spegel: true, d: 0.5, pose: { huvud: 2, nick: 0.5 * hall(u, 3.4, 4.3, 0.1), lycklig: hall(u, 3.35, 4.5, 0.1), svans: 14 * Math.sin(u * 8) * hall(u, 3.4, 4.6), mun: 'glad' } }] }),
  '41': u => { const x = kf(u, [[0.2, 2620], [1.4, 2760]]), Dp = { huvud: kf(u, [[1.4, 6], [1.6, 18], [2.6, 18], [3.0, 10]]), rop: hall(u, 1.62, 2.0, 0.08), stora: hall(u, 3.2, 5.6), skutt: 28 * bump(u, 5.6, 0.42), mun: u > 5.6 ? 'glad' : 'le', blick: [0.6, -0.4] };
    const hp = huvudPos(x, G, H.dinon, true, Dp), a = (u - 5.4) * 2.6;
    return { cam: KAM41(u), orm: 'gles', glimtBerg: hall(u, 3.2, 5.0), fig: [dino(x, Dp)],
      troll: u > 5.2 && u < 8.2 ? { x: hp[0] + 120 * Math.cos(a) + lerp(400, 0, kl((u - 5.2) / 0.6)) + lerp(0, -700, kl((u - 7.4) / 0.8)), y: hp[1] - 90 + 40 * Math.sin(a), s: 0.55, spegel: Math.sin(a) > 0 } : null }; },
  '42': u => { const Dp = { huvud: 10, mun: 'glad' }; return { cam: KAM41(99), orm: 'gles', fig: [dino(2760, Dp)], ring: { u, hp: huvudPos(2760, G, H.dinon, true, Dp) } }; },
};
// kritan ritar en sten: kontur t0–t1, väntar, fyller vid tf
function teckningsTid(u, t0, t1, tf) { return { k: ritfart((u - t0) / (t1 - t0)), f: kl((u - tf) / 0.8), t0, t1, tf }; }
// =============================================================================================================================
function radVid(T) { let r = RADER[0]; for (const q of RADER) if (q.t <= T + 1e-6) r = q; return r; }
function lage(T) { const r = radVid(T), u = T - r.t; return { r, u, s: ROW[r.id](u) }; }
const ORM = { lag: 360, hog: 440, gles: 300 };
const FGDX = {}; for (const r of RADER) { const c = ROW[r.id](r.d / 2).cam; if (c) FGDX[r.id] = 920 - ((c.x * 1.5) % 1840); }   // förgrundens blad står vid bildkanterna mitt i varje rad
window.bild = async T => {
  const { r, u, s } = lage(T), s2 = ROW[r.id](u + 0.04);
  X.setTransform(Q, 0, 0, Q, 0, 0);
  BOIL.brus.setAttribute('seed', 1 + Math.floor(T * 6) % 89); BOIL.brus.setAttribute('baseFrequency', 0.014 / Q); BOIL.flytt.setAttribute('scale', 2.5 / 1 * Q);
  if (s.utsikt) { V.utsikt(s.utsikt, T);
    if (s.utsikt.dino) { const p = s.utsikt.dino; iBild(c => hjalte(c, p.pose || {}, T, p.x, p.y, p.h, true), p.x, p.y, p.h); }
    V.fron(T); return yta(s, T, r, u); }
  Object.assign(kam, s.cam);
  V.bakgrund(T, s);
  // raden bakom figurerna: hög i "hog", och figurer med d < -1 (triceratopsen bakom gräset, rad 18) ritas före den
  const figs = (s.fig || []).map(f => { const g = (s2.fig || []).find(q => q.id === f.id); return { ...f, pose: { ...f.pose, v: g ? (g.x - f.x) / 0.04 : 0 } }; }).sort((a, b) => (a.d ?? 0) - (b.d ?? 0));
  for (const f of figs.filter(f => (f.d ?? 0) < -1)) ritaFig(f, T);
  V.rad('bak', T, { h: ORM[s.orm] || 300, glest: s.orm === 'gles' ? [1700, 2300] : null, svaj: s.svaj, tat: s.orm === 'hog' ? [-1e6, 1e6] : null });
  const stor = (wx, h, i) => { const l = lag(1), sp = V.SPR.bak[i]; X.save(); X.translate(l.X(wx), l.Y(G + 8)); X.rotate(0.02 * Math.sin(T)); X.drawImage(sp, -h * 0.45 * l.z, -h * l.z, h * 0.9 * l.z, h * l.z); X.restore(); };
  if (s.stor) stor(s.stor[0], s.stor[1], 2);
  if (s.sten) for (const [n, o] of Object.entries(s.sten)) if ((o.f ?? 1) > 0) ritaSten(n, o, T);
  const fram = figs.filter(f => (f.d ?? 0) >= -1); fram.forEach(skuggaFig); for (const f of fram) ritaFig(f, T);
  if (s.troll) trollslanda(s.troll.x, s.troll.y, s.troll.s, T, s.troll.spegel ?? true);
  // förgrunden: den stora tuvan familjen går in bakom (rad 08), låga tuvor längst fram, frön i ljuset och oskarpa blad nära kameran
  if (r.t < START['09']) stor(1640, 660, 1);
  V.rad('fram', T); V.fron(T); if (s.fg !== false) V.forgrund(T, { dx: FGDX[r.id], ...s.fg });
  for (const g of s.glimtar || []) glimt(g[0], g[1], g[2] * kam.z, g[3]);
  for (const g of s.glimtVarld || []) glimt(...varld(g), g[2] * kam.z, g[3]);   // i världen: räknas om när kameran är satt
  if (s.blad !== undefined) V.blad(s.blad);
  if (s.titel !== undefined) titel(s.titel);
  return yta(s, T, r, u);
};
async function yta(s, T, r, u) {
  V.yta();   // solvärme, vinjett och papper över allt
  let ov = '';
  if (s.kritan) ov += krita(...s.kritan.slice(0, 2), s.kritan[2]);
  if (s.lov !== null && s.lov !== undefined) { const l = lag(1), [hx, hy] = varld(huvudPos(s.fig[0].x, G, H.dinon, true, s.fig[0].pose)), a = s.lov;   // ett blad i ansiktet (rad 15)
    X.save(); X.translate(hx + 30 * l.z, hy - 160 * l.z * (1 - Math.sin(PI * a))); X.rotate(-0.8 + 1.2 * a); const sp = V.SPR.bak[0], hh = 300 * l.z; X.globalAlpha = Math.sin(PI * a); X.drawImage(sp, -hh * 0.4, -hh, hh * 0.8, hh); X.restore(); }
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

// dinons märke på kartan: hjältens huvud ur utkast 4 (3D, glad, 36,5 s) med egen vit kant på klistermärkets gyllene platta
// (skillen klistermarken). Pappersdockans huvud blev en rosa klump i den lilla cirkeln (granskningen 20/12)
DINO_DATA = await dataURL(new URL('hjalten-klister.png', location.href).pathname);
window.LANGD = LANGD; window.RADER = RADER.map(({ id, t, d }) => ({ id, t, d }));
window.klar = true;