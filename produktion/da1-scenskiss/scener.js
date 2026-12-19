// DA-1 scenskiss (Sanna 2026-12-19): åtta nya platser och ögonblick i bildstilen Dis och motljus (format/dinoaventyr-bildstil.md).
// En nyckelbild per scen. scen.html?s=1 … 8 ritar en scen, window.bild(T) ritar bildrutan vid tiden T.
// Världen är 101:s varld.js, oförändrad (himmel, berg, äng, palmer, ljus, dis, skuggor, förgrund, papper). Här ligger bara det platserna
// har som ängen inte har: vattnet, skogen av trädormbunkar, stranden, grottan, kvällen, regnet och regnbågen, boet, utsikten från berget.
// Figurerna går samma väg som i 101 (iBild: tunn pappersvit kant med kritkorn, ljuskant mot solen, line boil 2,5 px). Stegosaurusen och
// flygödlan är enkla platshållare ur sina lager (assets/karaktarer/stegosaurusen/, flygodlan/) tills riggarna är klara.
// Rör inte 101: varld.js och dockorna läses bara. En scen med eget ljus (kväll, regn, morgon) ändrar paletten innan världen byggs om.
import { byggVarld, kam, lag, G, duk, kl, mjuk, lerp } from '/avsnitt/101-var-ar-mamma/utkast-2/varld.js';
import { ladda, figur, rita, huvudPos, HOJD, FOT } from '/avsnitt/101-var-ar-mamma/utkast-1/dino-docka.js';

const SID = new URLSearchParams(location.search).get('s') || '1';
const CV = document.getElementById('bild'); CV.width = 1920; CV.height = 1080; CV.style.width = '1920px';
const X = CV.getContext('2d');
const PI = Math.PI;
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });
// Sannas Flow-bilder (19/12): grottans vägg och insida, äggen; boet är jordboet ur 099 (rekvisita/dinobo.md, dinobo-4 utan vit kant). saker/klipp.py
const SAK = '/produktion/da1-scenskiss/saker/';
const [VAGG, OPPN, INSIDA, BO, ...AGG] = await Promise.all([SAK + 'grotta-vagg.png', SAK + 'grotta-oppning.png', SAK + 'original/insida-sanna-1.jpg',
  '/assets/rekvisita/dinobo/original/dinobo-4-klipp.png', SAK + 'agg-1.png', SAK + 'agg-2.png', SAK + 'agg-3.png'].map(img));
const BOFRAM = (() => { const c = duk(BO.width, BO.height), x = c.getContext('2d'); x.drawImage(BO, 0, 0); x.globalCompositeOperation = 'destination-out';   // boets främre kant: allt utanför gropen och under dess mitt
  x.fillRect(0, 0, BO.width, 345); x.beginPath(); x.ellipse(1160, 345, 690, 190, 0, 0, 2 * Math.PI); x.fill(); return c; })();
const hash = (i, k = 0) => { let h = Math.imul(Math.round(i) ^ Math.imul(k + 1, 0x9E3779B1), 0x85EBCA6B); h ^= h >>> 15; h = Math.imul(h, 0xC2B2AE35); h ^= h >>> 13; h = Math.imul(h, 0x27D4EB2F); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const brus = (x, k = 0) => { const i = Math.floor(x); return lerp(hash(i, k), hash(i + 1, k), mjuk(x - i)); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ha = (h, a) => `rgba(${rgb(h).join(',')},${a})`;
const bland = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const bana = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
const rund = (x, y, r, farg, a, sy = 1) => { X.save(); X.translate(x, y); X.scale(1, sy); const g = X.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, ha(farg, a)); g.addColorStop(0.5, ha(farg, a * 0.55)); g.addColorStop(1, ha(farg, 0)); X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); X.restore(); };
const stjarna = (x, y, r, a) => { if (a <= 0.02) return; X.fillStyle = `rgba(255,255,255,${a})`; X.beginPath(); X.moveTo(x, y - r); X.quadraticCurveTo(x + r * 0.16, y - r * 0.16, x + r, y); X.quadraticCurveTo(x + r * 0.16, y + r * 0.16, x, y + r); X.quadraticCurveTo(x - r * 0.16, y + r * 0.16, x - r, y); X.quadraticCurveTo(x - r * 0.16, y - r * 0.16, x, y - r); X.fill(); };

// ---- paletter för scenerna med eget ljus. Ändrar riktning c (Dis och motljus) bara i den här sidan, innan världen byggs om ----
const varm = (arr, t, mot) => arr.map(f => bland(f, mot, t));
const PAL = {
  // 5 kvällen: persika och rosa himmel, lila berg, gräset en aning varmare och mörkare; skuggorna blåare
  5: P => ({ himmel: ['#B4B2D8', '#F3C6B6', '#FFD39E'], sol: '#FFC88A', solA: 1.25, moln: ['#FFEBDD', '#F2B4A6'], fjall: ['#D7C3DA', '#F0CABF'],
    berg: ['#D6BEE2', '#BBA2D8', '#9D85C6'], dis: '#FBDCC8', vatten: '#F6D9DC', kulle: [['#DDD3BC', '#D2C8B2'], ['#B9C8A4', '#A6BA98']],
    band: { fjarr: ['#BBC8A2', '#A9BB98'], mitt: ['#8AAE8C', '#7AA082'] }, mark: ['#D8D4A2', '#A9BE90'], ljus: '#FFD8A0', stig: '#F2D9AA', skugga: '#2B3456',
    gras: { fjarr: varm(P.gras.fjarr, 0.16, '#E8A07A'), mitt: varm(P.gras.mitt, 0.14, '#D88A64'), bak: varm(P.gras.bak, 0.1, '#B0705A'), fram: varm(P.gras.fram, 0.08, '#8A5A58'), sudd: varm(P.gras.sudd, 0.1, '#5A3E50') } }),
  // 6 regnet går förbi: sval grå-blå himmel som ljusnar, blekare sol, mer dis; gräset blankt av vatten
  6: P => ({ himmel: ['#A7BDD0', '#D7E1E4', '#EEEADF'], sol: '#FFF4DC', solA: 0.55, moln: ['#F6F8FA', '#C7D1DB'], fjall: ['#D3D9E3', '#E6E9E6'],
    berg: ['#CFCCE6', '#B3B0D8', '#9A96C8'], dis: '#EEF2F1', disA: 1.6, ljus: '#F2F4DC', stral: 0.9 }),
  // 7 morgonen: kall klar himmel, ljus dis, solen blekare och gulare
  7: P => ({ himmel: ['#C3E1EA', '#F2F1E0', '#FCEDD2'], sol: '#FFF0C6', moln: ['#FFFFFF', '#EEE6DA'], dis: '#F8F5EC', ljus: '#FFF6C6' }),
};
const djup = (P, o) => { for (const [k, v] of Object.entries(o)) { if (v && typeof v === 'object' && !Array.isArray(v) && P[k] && typeof P[k] === 'object') Object.assign(P[k], v); else P[k] = v; } };

// ---- collage (?c=1, prov 19/12): varje stort lager (kullar, markremsor, sand, klippor) blir ett eget pappersark.
// 1: eget papper per lager, förskjutet och vridet per ark (soft-light), 2: en mjuk skugga under arkets kant, som om arken ligger lösa på varandra.
// Görs genom att fånga X.fill() när fyllningen är en toning (så fylls lagren i varld.js och här); sprites, figurer och vatten berörs inte.
const COLLAGE = new URLSearchParams(location.search).get('c') === '1';
const PAPPER = await (async () => { const i = await img('/verktyg/papper-textur.png'), c = duk(i.width, i.height), x = c.getContext('2d'); x.filter = 'contrast(3.2)'; x.drawImage(i, 0, 0); return c; })();   // papperets fibrer, tydligare än i ytan
let ark = 0, collagePa = COLLAGE;
if (COLLAGE) { const fyll = X.fill.bind(X);
  X.fill = (...a) => { if (!collagePa || !(X.fillStyle instanceof CanvasGradient) || X.globalCompositeOperation !== 'source-over' || X.globalAlpha < 1) return fyll(...a);
    const n = ark++, p = a[0] instanceof Path2D ? a[0] : null;
    X.save(); X.shadowColor = 'rgba(40,52,60,0.3)'; X.shadowBlur = 12; X.shadowOffsetX = 4; X.shadowOffsetY = -3; fyll(...a); X.restore();   // 2: skuggan vid kanten
    X.save(); p ? X.clip(p) : X.clip(); X.globalCompositeOperation = 'soft-light'; X.globalAlpha = 0.7;   // 1: arkets eget papper
    X.translate(960 + 300 * Math.sin(n * 2.3), 540 + 200 * Math.cos(n * 1.7)); X.rotate(n * 0.9); X.drawImage(PAPPER, -1920, -1920, 3840, 3840); X.setTransform(1, 0, 0, 1, 0, 0);
    X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1; X.fillStyle = n % 2 ? 'rgba(255,248,232,0.05)' : 'rgba(70,60,50,0.025)'; X.fillRect(0, 0, 1920, 1080); X.restore(); }; }   // varje ark en aning egen ton

// ---- världen ----
const SPAR = await img('/assets/rekvisita/fotspar-dino/cut/fotspar-dino.png');
let V = await byggVarld(X, 'c', { spar: SPAR });
if (PAL[SID]) { djup(V.P, PAL[SID](V.P)); V = await byggVarld(X, 'c', { spar: SPAR }); }
const P = V.P;

// ---- figurerna: hjälten ur den delade riggen, triceratopsen ur 101:s färgade kopia, stegosaurusen och flygödlan ur sina lager ----
await ladda('/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/');
const TRI = figur({ hue: 24, matt: 0.95, ljus: 0.02, horn: true, fro: 1.7 });
const RIGG = '/assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/';
const [DOCKA, FRAMVY] = await Promise.all([DinoDocka.ladda(RIGG), DinoFram.ladda(RIGG + 'framvy/')]);
const { blanda: bl, pose: dp, POSER, ss: dss } = DinoDocka;
function hjalte(ctx, p, T, x, y, h, spegel) {   // samma som 101 utkast 2 (scen.js), utan gången
  const k = h / HOJD; let st = dp('sta', T);
  if (p.sitta) { st = bl(st, POSER.sitta, p.sitta); st.vik = dss(0.35, 0.9, p.sitta); }
  st.huvud += p.huvud || 0; st.svans += p.svans || 0; st.rop = p.rop || 0;
  if (p.blick) { st.titt = 4 * p.blick[0]; st.tittY = 5 * p.blick[1]; }
  st.uttryck = p.mun === 'ledsen' ? 'ledsen' : (p.stora || 0) > 0.5 ? 'kawaii' : 'lugn';
  if (p.mun === 'glad') { st.skratt = 0.45; st.kind = 0.5; }
  ctx.save(); ctx.translate(x, y - (p.skutt || 0)); ctx.scale(spegel ? -k : k, k); ctx.translate(-FOT[0], -FOT[1]);
  DOCKA.rita(ctx, st, { markskugga: false, t: T }); ctx.restore();
}
const TOM = duk(4, 4).getContext('2d');
function tri(c, pose, T, x, y, h, spegel) { const k = h / HOJD, pad = Math.ceil(Math.max(2, 8 * k) + 4), W = Math.ceil(820 * k) + 2 * pad, Hh = Math.ceil(740 * k) + 2 * pad;
  rita(TOM, TRI, pose, T, 0, 0, h, spegel);
  c.save(); c.translate(x, y - (pose.skutt || 0)); if (spegel) c.scale(-1, 1); c.drawImage(TRI.buf.F, 0, 0, W, Hh, -(FOT[0] - 280) * k - pad, -FOT[1] * k - pad, W, Hh); c.restore(); }
// platshållarna: lagren staplade, fötterna i (x, y). Flygödlans vinge vrids kring sin led (pose.vinge, grader)
async function lagerFigur(mapp, ordning, fot, hojd) { const j = await (await fetch(mapp + 'lager.json')).json(), B = {};
  for (const n of ordning) B[n] = await img(mapp + n + '.png');
  return (c, pose, T, x, y, h, spegel) => { const k = h / hojd; c.save(); c.translate(x, y - (pose.skutt || 0)); c.rotate((pose.lut || 0) * PI / 180); c.scale(spegel ? -k : k, k); c.translate(-fot[0], -fot[1]);
    for (const n of ordning) { const led = j.led?.[n]; c.save(); if (led && pose[n]) { c.translate(led[0], led[1]); c.rotate(pose[n] * PI / 180); c.translate(-led[0], -led[1]); } c.drawImage(B[n], 0, 0); c.restore(); }
    c.restore(); }; }
const STEGO = await lagerFigur('/assets/karaktarer/stegosaurusen/', ['platta-1', 'platta-2', 'platta-3', 'platta-4', 'platta-5', 'platta-6', 'svans', 'kropp', 'ben-nara-bak', 'ben-nara-fram', 'huvud'], [534, 752], 485);
const FLYG = await lagerFigur('/assets/karaktarer/flygodlan/', ['kropp', 'vinge', 'kake', 'huvud'], [560, 788], 554);
const RITARE = { dinon: hjalte, tri, stego: STEGO, flyg: FLYG };
const H = { dinon: 330, tri: 430, stego: 470, flyg: 260 };
const FOTTER = [-133, -48, 56, 122].map(v => v / HOJD);

// iBild: kopia av 101 utkast 2 (scen.js). b = halva buffertens bredd i figurhöjder (bredare saker, som boet)
const [FB, RB, EB, MB] = [0, 1, 2, 3].map(() => duk(1920, 1080)), [fb, rb, eb, mb] = [FB, RB, EB, MB].map(c => c.getContext('2d'));
const KORN = (() => { const c = duk(256, 256), x = c.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.lineCap = 'round'; for (let i = 0; i < 2600; i++) { const a = r() * 256, b = r() * 256, l = 1 + 5 * r() * r(); x.strokeStyle = `rgba(0,0,0,${0.25 + 0.75 * r()})`; x.lineWidth = 0.7 + 1.1 * r(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + l, b - l * 0.7); x.stroke(); }
  return X.createPattern(c, 'repeat'); })();
const BOIL = { brus: document.querySelector('#boil feTurbulence'), flytt: document.querySelector('#boil feDisplacementMap') };
function iBild(rita_, x, y, h, b = 1.15) {
  const bx = Math.max(0, Math.floor(x - b * h)), by = Math.max(0, Math.floor(y - 1.7 * h)), bw = Math.min(1920, Math.ceil(x + b * h)) - bx, bh = Math.min(1080, Math.ceil(y + 0.3 * h)) - by;
  if (bw <= 0 || bh <= 0) return; const R = [bx, by, bw, bh], kant = 1.2 + 0.005 * h, d = Math.max(2, 0.02 * h);
  for (const c of [fb, rb, eb, mb]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, 1920, 1080); }
  rita_(fb);
  mb.filter = 'url(#hard)'; mb.drawImage(FB, ...R, ...R); mb.filter = 'none';
  fb.globalCompositeOperation = 'destination-in'; fb.drawImage(MB, ...R, ...R);
  const sol = c => c.createLinearGradient(x - 0.5 * h, y - 1.0 * h, x + 0.55 * h, y - 0.05 * h);
  let g = sol(fb); g.addColorStop(0.4, 'rgba(70,62,96,0)'); g.addColorStop(1, 'rgba(70,62,96,0.13)'); fb.globalCompositeOperation = 'source-atop'; fb.fillStyle = g; fb.fillRect(...R);
  eb.drawImage(MB, ...R, ...R); eb.globalCompositeOperation = 'destination-out'; eb.drawImage(MB, ...R, bx + 0.85 * d, by + 0.5 * d, bw, bh); eb.globalCompositeOperation = 'source-in'; eb.fillStyle = '#FFF1C4'; eb.fillRect(...R);
  fb.globalCompositeOperation = 'source-atop'; fb.globalAlpha = 0.6 * P.motljus; fb.filter = `blur(${(d * 0.22).toFixed(1)}px)`; fb.drawImage(EB, ...R, ...R); fb.filter = 'none'; fb.globalAlpha = 1;
  for (let a = 0; a < 16; a++) rb.drawImage(MB, ...R, bx + kant * Math.cos(a * PI / 8), by + kant * Math.sin(a * PI / 8), bw, bh);
  g = sol(rb); g.addColorStop(0, '#FFF2D2'); g.addColorStop(0.5, '#FAF6EC'); g.addColorStop(1, '#DCDDE4'); rb.globalCompositeOperation = 'source-in'; rb.fillStyle = g; rb.fillRect(...R);
  KORN.setTransform(new DOMMatrix().translate(x, y).scale(1.6)); rb.globalCompositeOperation = 'destination-out'; rb.globalAlpha = 0.55; rb.fillStyle = KORN; rb.fillRect(...R); rb.globalAlpha = 1;
  rb.globalCompositeOperation = 'source-over'; rb.drawImage(FB, ...R, ...R);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 0.7 * P.motljus; X.filter = `blur(${(0.03 * h).toFixed(1)}px)`; X.drawImage(EB, ...R, bx - 0.9 * d, by - 0.5 * d, bw, bh);
  X.globalAlpha = 1; X.filter = 'url(#boil)'; X.drawImage(RB, ...R, ...R); X.restore();
}
// en figur i huvudlagret (världens koordinater, p = 1): f = { f, x, y, h, spegel, pose, skugga }
// Figurerna står närmare kameran än ängens gräsrad (Sanna 19/12: annars ser de ut att sväva): NARA lägre i bilden och STORRE gånger högre
const NARA = 70, STORRE = 1.1, FY = f => f.y ?? G + NARA, FH = f => (f.h || H[f.f]) * (f.y === undefined ? STORRE : 1);
const iLag = f => { const l = lag(1), h = FH(f) * l.z; return { x: l.X(f.x), y: l.Y(FY(f)), h, z: l.z }; };
function skuggaFig(f) { if (f.skugga === false) return; const h = FH(f);
  V.skugga(f.x, h, { y: FY(f), lyft: f.pose?.skutt || 0, bred: f.bred || 1, fotter: f.f === 'dinon' || f.f === 'tri' ? FOTTER.map(v => v * h * (f.spegel ? -1 : 1)) : [] }); }
function ritaFig(f, T) { const { x, y, h } = iLag(f); iBild(c => RITARE[f.f](c, f.pose || {}, T, x, y, h, !!f.spegel), x, y, h, f.f === 'flyg' ? 1.3 : 1.15); }
// spegelbilden i vattnet: figuren upp och ner kring ytan, blek och blåaktig, bara inne i vattnet (klipp)
function spegling(f, T, klipp, yta) { const { x, y, h } = iLag(f), c = duk(1920, 1080), cx = c.getContext('2d');
  RITARE[f.f](cx, f.pose || {}, T, x, y, h, !!f.spegel); cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = ha(P.vatten, 0.45); cx.fillRect(0, 0, 1920, 1080);
  X.save(); X.clip(klipp); X.globalAlpha = 0.42; X.translate(0, 2 * yta); X.scale(1, -1); X.filter = 'blur(1.5px)'; X.drawImage(c, 0, 0); X.restore(); }

// ---- egna lager för platserna. Samma ordförråd som varld.js: mjuka toningar, få stora former, dis mellan lagren, ljus från vänster ----
function molnbild(fro, W, H, farg = P.moln) { const c = duk(W, H), x = c.getContext('2d'), bas = H * 0.76; x.filter = 'blur(6px)'; x.fillStyle = farg[0];
  for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, r = H * (0.16 + 0.24 * Math.sin(PI * u) + 0.07 * hash(i, fro)); x.beginPath(); x.ellipse(W * (0.14 + 0.72 * u), bas - r * 0.8, r * 1.3, r, 0, 0, 2 * PI); x.fill(); }
  x.beginPath(); x.roundRect(W * 0.07, bas - H * 0.2, W * 0.86, H * 0.2, H * 0.1); x.fill(); x.filter = 'none';
  x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(0, H * 0.3, 0, bas); gr.addColorStop(0.3, ha(farg[1], 0)); gr.addColorStop(1, ha(farg[1], 1)); x.fillStyle = gr; x.fillRect(0, 0, W, H); return c; }
function himmel(T, { topp = -100, horisont = 700, sol = [160, 300], moln = [[-80, 150, 760, 230], [760, 70, 560, 180], [1500, 200, 680, 210]] } = {}) {
  const g = X.createLinearGradient(0, topp, 0, horisont); g.addColorStop(0, P.himmel[0]); g.addColorStop(0.62, P.himmel[1]); g.addColorStop(1, P.himmel[2]); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
  const sg = X.createRadialGradient(sol[0], sol[1], 0, sol[0], sol[1], 1250); sg.addColorStop(0, ha(P.sol, P.solA)); sg.addColorStop(0.1, ha(P.sol, P.solA * 0.7)); sg.addColorStop(0.4, ha(P.sol, P.solA * 0.28)); sg.addColorStop(1, ha(P.sol, 0)); X.fillStyle = sg; X.fillRect(0, 0, 1920, 1080);
  rund(sol[0], sol[1], 150, '#FFFCEC', 1);
  moln.forEach(([x, y, w, h], i) => X.drawImage(molnbild(3 + i * 2, w, h), x + T * 2.2, y));
}
function ras(y0, amp, vag, farger, k, { x0 = -20, x1 = 1948 } = {}) { X.beginPath(); X.moveTo(x0, 1100); let topp = 1e9;
  for (let sx = x0; sx <= x1; sx += 24) { const y = y0 - amp * brus(sx / vag, k) - amp * 0.22 * brus(sx / (vag * 0.37), k + 1); topp = Math.min(topp, y); X.lineTo(sx, y); }
  X.lineTo(x1, 1100); X.closePath(); const g = X.createLinearGradient(0, topp, 0, topp + 300); g.addColorStop(0, farger[0]); g.addColorStop(1, farger[1]); X.fillStyle = g; X.fill(); return topp; }
const disband = (y, h, a) => { const g = X.createLinearGradient(0, y - h, 0, y + h * 0.7); g.addColorStop(0, ha(P.dis, 0)); g.addColorStop(0.6, ha(P.dis, kl(a * P.disA))); g.addColorStop(1, ha(P.dis, 0)); X.fillStyle = g; X.fillRect(-10, y - h, 1940, h * 1.7); };
const STRALE = (() => { const c = duk(1300, 200), x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, ha(P.sol, 0)); g.addColorStop(0.5, ha(P.sol, 1)); g.addColorStop(1, ha(P.sol, 0)); x.fillStyle = g; x.fillRect(0, 0, 1300, 200);
  g = x.createLinearGradient(0, 0, 1300, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.3, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, 1300, 200); return c; })();
function strale(x, y, w, l, vinkel, a) { X.save(); X.globalCompositeOperation = 'screen'; X.translate(x, y); X.rotate(vinkel); X.globalAlpha = a; X.drawImage(STRALE, -l, -w / 2, l, w); X.restore(); }
// ett brett blad längs en kvadratisk båge (p0 → p2, styrpunkt p1), bredast en bit ut, spetsigt i änden. Vänster sida i sol
function blad(x, p0, p1, p2, w, farg, ljus = 0.3) { const V_ = [], H_ = [], Pt = t => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
  for (let k = 0; k <= 24; k++) { const t = k / 24, [px, py] = Pt(t), [qx, qy] = Pt(Math.min(1, t + 0.02)), [rx, ry] = Pt(Math.max(0, t - 0.02)), an = Math.atan2(qy - ry, qx - rx) + PI / 2, b = w * Math.sin(PI * Math.min(1, 0.12 + t * 0.88)) * (1 - 0.3 * t) / 2;
    V_.push([px - Math.cos(an) * b, py - Math.sin(an) * b]); H_.push([px + Math.cos(an) * b, py + Math.sin(an) * b]); }
  const form = bana([...V_, ...[...H_].reverse()]); x.fillStyle = farg; x.fill(form);
  x.save(); x.clip(form); const g = x.createLinearGradient(Math.min(p0[0], p2[0]) - w, 0, Math.max(p0[0], p2[0]) + w, 0); g.addColorStop(0, ha(P.ljus, ljus)); g.addColorStop(0.5, ha(P.ljus, 0)); g.addColorStop(0.55, ha(P.skugga, 0)); g.addColorStop(1, ha(P.skugga, 0.2)); x.fillStyle = g; x.fillRect(-3000, -3000, 6000, 6000); x.restore(); }
// trädormbunken: en rak, lite böjd stam och en krona av åtta långa breda blad som böjer sig ner (inga småblad, enkla former)
function tradorm(fro, farger, stam) { const W = 1000, Hh = 1900, c = duk(W, Hh), x = c.getContext('2d'), lut = (hash(fro, 1) - 0.5) * 90, tx = W / 2 + lut, ty = 520;
  x.strokeStyle = stam; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(W / 2 - lut * 0.4, Hh + 20); x.quadraticCurveTo(W / 2 - lut * 0.6, (Hh + ty) / 2, tx, ty); x.stroke();
  x.strokeStyle = bland(stam, P.skugga, 0.25); x.lineWidth = 7; for (let y = ty + 90; y < Hh; y += 120) { const sx = lerp(tx, W / 2 - lut * 0.4, (y - ty) / (Hh - ty)); x.beginPath(); x.moveTo(sx - 20, y); x.quadraticCurveTo(sx, y + 12, sx + 22, y - 2); x.stroke(); }
  [[-176, 430], [-4, 430], [-150, 470], [-30, 470], [-122, 420], [-58, 420], [-100, 330], [-80, 330]].forEach(([a, l], i) => { const r = a * PI / 180, cx = Math.cos(r);
    blad(x, [tx, ty], [tx + cx * l * 0.55, ty + Math.sin(r) * l * 0.75 - 60], [tx + cx * l, ty + Math.sin(r) * l * 0.25 + Math.abs(cx) * l * 0.55], 88, farger[i % farger.length], 0.32); });
  return c; }
const TRADORM = { fjarr: [0, 1].map(i => tradorm(i, P.gras.fjarr.map(f => bland(f, P.gras.mitt[0], 0.3)), bland(P.stam, P.dis, 0.5))),
  mitt: [2, 3].map(i => tradorm(i, P.gras.mitt.map(f => bland(f, P.gras.bak[0], 0.35)), bland(P.stam, P.dis, 0.2))),
  nara: [4, 5].map(i => tradorm(i, P.gras.bak, bland(P.stam, P.skugga, 0.2))) };
function tradrad(n, p, y0, h, steg, T, k) { const l = lag(p), cx = kam.x * p;
  for (let i = Math.floor((cx - 960 / l.z - 600) / steg); i * steg < cx + 960 / l.z + 600; i++) { if (hash(i, k) < 0.22) continue;
    const wx = i * steg + (hash(i, k + 1) - 0.5) * steg * 0.6, sp = TRADORM[n][i & 1], hh = h * (0.85 + 0.25 * hash(i, k + 2)) * l.z;
    X.save(); X.translate(l.X(wx), l.Y(y0)); X.rotate(0.01 * Math.sin(T * 0.7 + i)); X.drawImage(sp, -hh * 0.263, -hh, hh * 0.526, hh); X.restore(); } }
// grästuvor som enstaka sprites (ur varld.js SPR), till platser utan ängens rader
const tuvaVid = (n, i, x, y, h, v = 0, spegel = false) => { const sp = V.SPR[n][i % V.SPR[n].length], w = h * sp.width / sp.height; X.save(); X.translate(x, y); X.rotate(v); if (spegel) X.scale(-1, 1); X.drawImage(sp, -w / 2, -h, w, h); X.restore(); };
const PALM = (n, i, x, y, h) => { const sp = V.SPR.palm[n][i & 1]; X.drawImage(sp, x - h * 0.21, y - h, h * 0.42, h); };
// vatten: ytan speglar himlen (ljust längst bort), mjuk strand runt, långa ljusa glimtar, ringar
function vatten(cx, cy, rx, ry, T, { ringar = [] } = {}) { const fore = collagePa; collagePa = false; const p = new Path2D(); p.ellipse(cx, cy, rx, ry, 0, 0, 2 * PI);
  X.save(); X.filter = 'blur(10px)'; X.fillStyle = ha(P.stig, 0.9); X.beginPath(); X.ellipse(cx, cy + 4, rx + 34, ry + 16, 0, 0, 2 * PI); X.fill(); X.restore();
  const g = X.createLinearGradient(0, cy - ry, 0, cy + ry); g.addColorStop(0, bland(P.himmel[2], P.vatten, 0.35)); g.addColorStop(0.35, bland(P.himmel[1], P.vatten, 0.55)); g.addColorStop(1, bland(P.vatten, '#7FBFC4', 0.45)); X.fillStyle = g; X.fill(p);
  X.save(); X.clip(p); X.strokeStyle = ha(P.skugga, 0.12); X.lineWidth = 16; X.filter = 'blur(6px)'; X.beginPath(); X.ellipse(cx, cy + 6, rx, ry, 0, PI * 1.05, PI * 1.95); X.stroke(); X.filter = 'none';
  for (let i = 0; i < 7; i++) { const y = cy - ry * 0.55 + i * ry * 0.2, w = rx * (0.25 + 0.3 * hash(i, 5)), x = cx - rx * 0.6 + rx * 1.2 * hash(i, 6) + 30 * Math.sin(T * 0.5 + i);
    X.strokeStyle = `rgba(255,255,255,${0.35 + 0.25 * hash(i, 7)})`; X.lineWidth = 3 + 2 * hash(i, 8); X.lineCap = 'round'; X.beginPath(); X.moveTo(x - w / 2, y); X.lineTo(x + w / 2, y); X.stroke(); }
  for (const [rx_, ry_] of ringar) for (let i = 0; i < 3; i++) { const u = (T * 0.3 + i / 3) % 1; X.strokeStyle = `rgba(255,255,255,${0.8 * Math.sin(PI * u)})`; X.lineWidth = 3; X.beginPath(); X.ellipse(rx_, ry_, 20 + 110 * u, 5 + 22 * u, 0, 0, 2 * PI); X.stroke(); }
  X.restore(); collagePa = fore; return p; }
// sten och klippa: en mjuk form med solsida åt vänster och skuggsida åt höger, en färg (berget i serien är lila)
function klippa(form, f, { bx0 = 0, bx1 = 1920 } = {}) { const g = X.createLinearGradient(bx0, 0, bx1, 0); g.addColorStop(0, f[0]); g.addColorStop(1, f[1]); X.fillStyle = g; X.fill(form);
  X.save(); X.clip(form); X.globalCompositeOperation = 'source-atop'; const d = X.createLinearGradient(0, 300, 0, 1080); d.addColorStop(0, ha(P.dis, 0)); d.addColorStop(1, ha(P.skugga, 0.12)); X.fillStyle = d; X.fillRect(0, 0, 1920, 1080); X.restore(); }

// ---- scenerna ----
const ORM = { lag: 360, hog: 440, gles: 300 };
const kant = () => 920 - (((kam.x * 1.5) % 1840) + 1840) % 1840;   // förgrundens blad står vid bildkanterna (som FGDX i 101)
const halI = (p, sx0, sx1) => { const l = lag(p); return [[(sx0 - 960) / l.z + kam.x * p, (sx1 - 960) / l.z + kam.x * p]]; };   // en bit av bilden (skärmens x) där gräset i lagret p inte står
function ang(T, s, { fore, mellan, efter } = {}) {   // ängen som i 101, med krokar för platsens egna saker
  Object.assign(kam, s.kam); const B = V.bakgrund(T, { orm: s.orm || 'lag', glimtBerg: s.glimtBerg || 0 });
  fore?.(B);
  for (const f of (s.fig || []).filter(f => f.bakom)) { skuggaFig(f); ritaFig(f, T); }
  V.rad('bak', T, { h: s.h || ORM[s.orm || 'lag'], glanta: s.glanta, hal: s.hal, tat: s.tat });
  mellan?.(B);
  const fram = (s.fig || []).filter(f => !f.bakom); fram.forEach(skuggaFig); for (const f of fram) ritaFig(f, T);
  V.rad('fram', T, { glanta: s.framGlanta }); V.fron(T); if (s.fg !== false) V.forgrund(T, { dx: kant() });
  efter?.(B);
  V.yta();
}
const SCENER = {
  // 1 Vattenhålet: mitt på dagen, svalt och blått. Triceratopsen dricker, dinon ser sig själv i vattnet
  1: { namn: 'Vattenhålet', bild(T) {
    const s = { kam: { x: 900, y: 640, z: 1.15 }, orm: 'lag', glanta: 0.42,
      fig: [{ f: 'dinon', x: 700, spegel: true, pose: { huvud: -12, blick: [0.6, 1], stora: 1, mun: 'glad' } }, { f: 'tri', x: 1170, spegel: false, pose: { huvud: -32, mun: 'le' } }] };
    let klipp, yta;
    ang(T, s, { mellan: () => { const l = lag(1), [hx, hy] = huvudPos(1170, G + NARA, H.tri * STORRE, false, { huvud: -32 });
      yta = l.Y(G + NARA + 4); klipp = vatten(l.X(930), l.Y(G + NARA + 78), 640 * l.z, 76 * l.z, T, { ringar: [[l.X(hx - 150), yta + 22]] });
      for (const f of s.fig) spegling(f, T, klipp, yta); } });
  } },
  // 2 Ormbunksskogen: grön, sval skugga med solkatter. Höga trädormbunkar, ljusstrålar uppifrån. En rad plattor över buskarna: vem är det?
  2: { namn: 'Ormbunksskogen', bild(T) {
    Object.assign(kam, { x: 760, y: 540, z: 1 });
    const g = X.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#D3E6D8'); g.addColorStop(0.6, '#EDEFD8'); g.addColorStop(1, '#F6EAD0'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
    rund(150, 60, 900, P.sol, 1); rund(150, 60, 200, '#FFFCEC', 0.9);
    tradrad('fjarr', 0.25, 760, 640, 210, T, 3); disband(700, 320, 0.55);
    ras(760, 26, 700, P.band.fjarr, 4); V.rad('fjarr', T, { glanta: 0.4 });
    tradrad('mitt', 0.5, 830, 900, 330, T, 7); disband(780, 260, 0.3);
    ras(830, 18, 900, P.band.mitt, 6); V.rad('mitt', T, { glanta: 0.35, h: 300 });
    for (const [x, w, a] of [[330, 160, 0.42], [760, 110, 0.34], [1180, 190, 0.4], [1620, 130, 0.3]]) strale(x + 420, 1000, w, 1500, 1.15, a * P.stral * 0.8);
    const l = lag(1), mg = X.createLinearGradient(0, l.Y(G - 70), 0, 1080); mg.addColorStop(0, P.mark[0]); mg.addColorStop(1, P.mark[1]); X.fillStyle = mg; X.fillRect(0, l.Y(G - 60), 1920, 400);
    for (const [x, y, r] of [[380, 950, 300], [900, 905, 220], [1400, 980, 320]]) rund(x, y, r, P.ljus, 0.8, 0.14);
    const stego = { f: 'stego', x: 1230, y: G, spegel: false, pose: {} }; skuggaFig(stego); ritaFig(stego, T);
    V.rad('bak', T, { h: 300, tat: halI(0.9, 1180, 1720)[0], glanta: 0.3 });
    const d = { f: 'dinon', x: 470, spegel: true, pose: { huvud: 10, blick: [1, -0.5], stora: 1 } }; skuggaFig(d); ritaFig(d, T);
    // två stora trädormbunkar nära, vid kanterna
    for (const [x, hh, i] of [[-40, 1500, 0], [1990, 1650, 1]]) X.drawImage(TRADORM.nara[i], x - hh * 0.263, l.Y(G + 160) - hh, hh * 0.526, hh);
    V.rad('fram', T); V.fron(T); V.forgrund(T, { dx: kant() }); V.yta();
  } },
  // 3 Stranden: ljus förmiddag, turkost hav och varm sand. Spåren i sanden, vågorna kommer och går, flygödlan visar vägen
  3: { namn: 'Stranden', bild(T) {
    Object.assign(kam, { x: 960, y: 540, z: 1 });
    himmel(T, { horisont: 640 });
    const B = V.berg(T, 0.2, 1, { x: 1480, y: 640, s: 0.5 }); disband(640, 120, 0.6);
    const hav = X.createLinearGradient(0, 628, 0, 850); hav.addColorStop(0, '#D4ECEB'); hav.addColorStop(0.35, '#A9DCDA'); hav.addColorStop(1, '#7FC6C3'); X.fillStyle = hav; X.fillRect(0, 630, 1920, 260);
    disband(642, 40, 0.7);
    for (let i = 0; i < 26; i++) { const y = 650 + 180 * (i / 26) ** 1.4, x = 80 + 520 * hash(i, 3) + (y - 650) * 0.6; stjarna(x, y, 4 + 7 * (y - 650) / 180, 0.5 + 0.4 * Math.max(0, Math.sin(T * 2 + i * 1.7))); }
    X.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 690 + i * 26 + 4 * i * i, ph = T * 0.6 + i * 1.3; X.strokeStyle = `rgba(255,255,255,${0.32 + 0.06 * i})`; X.lineWidth = 3 + i;
      X.beginPath(); for (let x = -20; x <= 1940; x += 30) X.lineTo(x, y + (5 + i * 2) * Math.sin(x / (220 + 40 * i) + ph)); X.stroke(); }
    // udden till vänster med palmer
    X.beginPath(); X.moveTo(-20, 900); X.bezierCurveTo(120, 690, 420, 676, 640, 760); X.bezierCurveTo(720, 790, 760, 830, 780, 900); X.closePath();
    const ug = X.createLinearGradient(0, 680, 0, 900); ug.addColorStop(0, '#E9DDB4'); ug.addColorStop(1, '#D9CB9E'); X.fillStyle = ug; X.fill();
    PALM('mitt', 0, 120, 790, 760); PALM('mitt', 1, 360, 730, 640); PALM('fjarr', 0, 560, 760, 420);
    for (const [x, y, h, i] of [[60, 800, 220, 0], [250, 740, 180, 1], [470, 748, 160, 2], [640, 790, 150, 3]]) tuvaVid('mitt', i, x, y, h);
    // våt sand, skummet och torr sand
    const vs = X.createLinearGradient(0, 820, 0, 880); vs.addColorStop(0, '#D7CDA8'); vs.addColorStop(1, '#E8D9B4'); X.fillStyle = vs; X.fillRect(0, 822, 1920, 70);
    for (const [y0, a, f] of [[826, 0.9, 0], [848, 0.45, 2]]) { X.fillStyle = `rgba(255,255,255,${a})`; X.beginPath(); X.moveTo(-20, y0 + 30);
      for (let x = -20; x <= 1940; x += 24) X.lineTo(x, y0 - 6 - 7 * Math.sin(x / 140 + T * 0.8 + f) - 5 * brus(x / 90, 9 + f)); X.lineTo(1940, y0 + 10); X.bezierCurveTo(1200, y0 + 18, 600, y0 + 4, -20, y0 + 14); X.fill(); }
    X.beginPath(); X.moveTo(-20, 1100); for (let x = -20; x <= 1940; x += 24) X.lineTo(x, 872 + 10 * brus(x / 300, 4)); X.lineTo(1940, 1100); X.closePath();
    const ds = X.createLinearGradient(0, 860, 0, 1080); ds.addColorStop(0, '#F8EBCD'); ds.addColorStop(1, '#EEDAB2'); X.fillStyle = ds; X.fill();
    X.strokeStyle = 'rgba(205,180,140,0.35)'; X.lineWidth = 3; for (let i = 0; i < 6; i++) { const y = 930 + i * 26; X.beginPath(); for (let x = 1100; x <= 1940; x += 30) X.lineTo(x, y + 6 * Math.sin(x / 60 + i)); X.stroke(); }
    for (const [x, y, r] of [[500, 980, 260], [1300, 1010, 300]]) rund(x, y, r, P.ljus, 0.5, 0.15);
    // spåren i sanden: från nere till vänster fram till dinon
    for (let i = 0; i < 7; i++) { const u = i / 6, x = lerp(150, 760, u) + (i % 2 ? 18 : -18), y = lerp(1060, 920, u), w = lerp(78, 48, u), hh = w * SPAR.height / SPAR.width;
      X.save(); X.globalAlpha = 0.55; X.translate(x, y); X.rotate(-0.9); X.scale(1, 0.55); X.drawImage(SPAR, -w / 2, -hh / 2, w, hh); X.restore(); }
    const d = { f: 'dinon', x: 900, y: 930, spegel: true, pose: { huvud: 22, blick: [0.5, -1], stora: 1, mun: 'glad' } }; skuggaFig(d); ritaFig(d, T);
    ritaFig({ f: 'flyg', x: 1080, y: 430, h: 240, spegel: true, pose: { vinge: -8, lut: -6 } }, T);
    rund(1080, 960, 60, P.skugga, 0.25, 0.3);   // flygödlans skugga i sanden
    for (const [x, i] of [[1700, 0], [1830, 2]]) tuvaVid('fram', i, x, 1090, 230);
    V.fron(T); V.yta();
  } },
  // 4 Grottan: en rund öppning i en lila klippa, varmt ljus inifrån där solen faller genom ett hål i taket. Inte mörk: ljusare inne än i dörren
  4: { namn: 'Grottan med ljus inifrån', bild(T) {
    const s = { kam: { x: 760, y: 540, z: 1 }, orm: 'lag', hal: halI(0.9, 1130, 1600), fig: [{ f: 'dinon', x: 610, spegel: true, pose: { huvud: 4, blick: [1, 0], stora: 1, mun: 'le' } }] };
    // klippväggen (saker/grotta-vagg.png) med fötterna i (GX, GY), insidan syns bara genom öppningen; ljuset inne ritas i kod
    const k = 0.9, GX = 1360, GY = 935, x0 = GX - 574 * k, y0 = GY - 848 * k, [o0, o1, o2, o3] = [376, 422, 782, 823].map((v, i) => (i % 2 ? y0 : x0) + v * k);
    ang(T, s, { fore: () => {
      // bergväggen bakom grottan (Sanna 19/12: "cave should have wall berg behind it"): samma lila som klippan men ljusare och disigare, går ut ur bilden uppe till höger
      const vagg = new Path2D(); vagg.moveTo(680, 905); vagg.bezierCurveTo(670, 800, 720, 700, 830, 690); vagg.bezierCurveTo(850, 600, 930, 540, 1030, 540);   // runda block i trappsteg upp åt höger, slutar vid marken
      vagg.bezierCurveTo(1040, 420, 1130, 330, 1260, 320); vagg.bezierCurveTo(1290, 200, 1400, 120, 1540, 110); vagg.bezierCurveTo(1580, 20, 1660, -20, 1760, -40);
      vagg.lineTo(1960, -40); vagg.lineTo(1960, 905); vagg.closePath();
      X.save(); X.filter = 'blur(40px)'; X.fillStyle = ha(P.dis, 0.9); X.fill(vagg); X.restore();
      klippa(vagg, ['#DCD3EA', '#B9AED6'], { bx0: 700, bx1: 1900 });
      X.save(); X.clip(vagg); X.filter = 'blur(34px)';
      X.fillStyle = ha('#8F82B6', 0.3); X.beginPath(); X.ellipse(1840, 420, 220, 620, 0.15, 0, 2 * PI); X.fill();   // skuggsidan
      X.fillStyle = ha('#FFFFFF', 0.3); X.beginPath(); X.ellipse(1020, 470, 170, 280, 0.6, 0, 2 * PI); X.fill();   // solsidan
      X.filter = 'blur(1.2px)'; X.strokeStyle = ha('#8F82B6', 0.45); X.lineWidth = 4; X.lineCap = 'round';   // några mjuka sprickor och avsatser
      for (const [x, y, dx, dy] of [[1330, 360, 90, 60], [1580, 190, 110, 40], [1770, 300, -70, 110], [1010, 640, 60, 50], [840, 760, 50, 40]]) { X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + dx * 0.6, y + dy * 0.2, x + dx, y + dy); X.stroke(); }
      X.filter = 'none'; for (const [x, y, i] of [[845, 696, 0], [1045, 546, 1], [1275, 326, 2]]) { X.save(); X.translate(x, y + 8); tuvaVid('mitt', i, 0, 0, 46); X.restore(); }   // små tuvor på avsatserna
      X.restore();
      X.save(); X.filter = 'blur(40px)'; X.fillStyle = ha(P.dis, 0.55); X.fillRect(600, 830, 1400, 100); X.restore();   // dis vid foten
      const ib = duk(1920, 1080), ix = ib.getContext('2d'), iw = 1.25 * (o2 - o0), ih = iw * INSIDA.height / INSIDA.width, icx = (o0 + o2) / 2, iy = o3 + 30 - ih;
      ix.drawImage(INSIDA, icx - iw / 2, iy, iw, ih);
      const hx = icx, hy = iy + ih * 0.1;   // hålet i taket
      ix.globalCompositeOperation = 'soft-light'; ix.fillStyle = 'rgba(255,200,120,0.55)'; ix.fillRect(0, 0, 1920, 1080);   // varmt inne
      ix.globalCompositeOperation = 'screen'; ix.filter = 'blur(16px)';
      const sh = ix.createLinearGradient(hx, hy, hx - 60, o3); sh.addColorStop(0, 'rgba(255,248,220,0.85)'); sh.addColorStop(1, 'rgba(255,232,180,0.2)');
      ix.fillStyle = sh; ix.beginPath(); ix.moveTo(hx - 50, hy); ix.lineTo(hx + 50, hy); ix.lineTo(hx + 40, o3 - 20); ix.lineTo(hx - 150, o3 - 20); ix.closePath(); ix.fill(); ix.filter = 'none';
      const pool = ix.createRadialGradient(hx - 50, o3 - 40, 0, hx - 50, o3 - 40, 170); pool.addColorStop(0, 'rgba(255,240,200,0.8)'); pool.addColorStop(1, 'rgba(255,240,200,0)');
      ix.save(); ix.translate(0, (o3 - 40) * 0.65); ix.scale(1, 0.35); ix.fillStyle = pool; ix.fillRect(0, 0, 1920, 3200); ix.restore();
      ix.globalCompositeOperation = 'destination-in'; ix.drawImage(OPPN, x0, y0, OPPN.width * k, OPPN.height * k);
      X.drawImage(ib, 0, 0);
      [[hx - 70, hy + 120], [hx + 40, hy + 200], [hx - 20, hy + 70]].forEach(([x, y], i) => stjarna(x, y, 8 + 3 * (i % 2), 0.5 + 0.4 * Math.max(0, Math.sin(T * 2.2 + i * 1.8))));   // dammkorn i strålen
      iBild(c => c.drawImage(VAGG, x0, y0, VAGG.width * k, VAGG.height * k), GX, GY, 848 * k, 0.7);
      X.save(); X.globalCompositeOperation = 'screen'; rund(icx - 60, o3 + 20, 360, '#FFE1A0', 0.5, 0.25); X.restore();   // ljuset som rinner ut på marken
    } });
    void s;
  } },
  // 5 Kvällen: solen går ner bakom kullarna. Dinon och triceratopsen sitter och tittar, långa blå skuggor, varmt men lugnt
  5: { namn: 'Kvällen', bild(T) {
    const s = { kam: { x: 700, y: 520, z: 1.05 }, orm: 'lag', glanta: 0.36,
      fig: [{ f: 'dinon', x: 560, spegel: false, pose: { sitta: 1, huvud: 4, blick: [-1, -0.2], mun: 'le' } }, { f: 'tri', x: 860, spegel: false, pose: { huvud: 2, mun: 'glad' } }] };
    ang(T, s, { fore: () => { X.save(); X.globalCompositeOperation = 'screen'; rund(180, 600, 700, '#FFB98A', 0.6, 0.6); rund(190, 610, 150, '#FFF0C8', 1); X.restore(); },
      efter: () => {
        X.save(); X.globalCompositeOperation = 'soft-light'; X.fillStyle = 'rgba(255,170,120,0.35)'; X.fillRect(0, 0, 1920, 1080); X.restore();
        const m = X.createLinearGradient(0, 760, 0, 1080); m.addColorStop(0, 'rgba(110,100,160,0)'); m.addColorStop(1, 'rgba(110,100,160,0.22)'); X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = m; X.fillRect(0, 760, 1920, 320); X.restore();
        stjarna(1640, 120, 12, 0.85); V.glimt(1640, 120, 60, 0.4);   // den första stjärnan
      } });
  } },
  // 6 Regnet går förbi: sista dropparna, pölar, en regnbåge över Vattenfallsberget. Stegosaurusen och dinon tittar upp
  6: { namn: 'Regn och regnbåge', bild(T) {
    const s = { kam: { x: 760, y: 540, z: 1 }, orm: 'lag', glanta: 0.36,
      fig: [{ f: 'dinon', x: 520, spegel: true, pose: { huvud: 22, blick: [0.4, -1], stora: 1, mun: 'glad' } }, { f: 'stego', x: 1080, spegel: false, pose: {} }] };
    ang(T, s, {
      fore: B => { const c = duk(1920, 1080), x = c.getContext('2d'), cx = B[0] - 40, cy = 780, R = 640, F = ['#F2A3A8', '#F6C596', '#F4E39A', '#B4DBAE', '#A6CBE6', '#C2AEDE'];
        x.filter = 'blur(7px)'; F.forEach((f, i) => { x.strokeStyle = f; x.lineWidth = 26; x.beginPath(); x.arc(cx, cy, R - i * 24, PI, 2 * PI); x.stroke(); });
        x.filter = 'none'; x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(0, cy - R, 0, cy); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
        X.save(); X.globalAlpha = 0.62; X.drawImage(c, 0, 0); X.restore(); },
      mellan: () => { const l = lag(1);
        for (const [wx, wy, rx, ry] of [[780, G + NARA + 70, 190, 24], [1380, G + NARA + 120, 250, 30]]) { const p = vatten(l.X(wx), l.Y(wy), rx, ry, T, { ringar: [[l.X(wx) - rx * 0.3, l.Y(wy)], [l.X(wx) + rx * 0.35, l.Y(wy) + 4]] }); void p; } },
      efter: () => { X.save(); X.strokeStyle = 'rgba(255,255,255,0.55)'; X.lineCap = 'round';
        for (let i = 0; i < 260; i++) { const x = 1920 * hash(i, 31), y = (hash(i, 32) * 1300 + T * 900) % 1300 - 120, a = kl((x - 700) / 900) * 0.9 + 0.1, l = 34 + 26 * hash(i, 33);
          X.globalAlpha = a * (0.35 + 0.4 * hash(i, 34)); X.lineWidth = 1.5 + 1.5 * hash(i, 35); X.beginPath(); X.moveTo(x, y); X.lineTo(x - l * 0.18, y + l); X.stroke(); }
        X.restore(); for (let i = 0; i < 9; i++) stjarna(120 + 1700 * hash(i, 40), 930 + 120 * hash(i, 41), 6 + 4 * hash(i, 42), 0.6 * Math.max(0, Math.sin(T * 1.7 + i * 2.1)) + 0.2); } });
  } },
  // 7 Boet: tidig morgon. Tre ägg i ett bo av blad och kvistar i en glänta. Dinon tittar nära: räkna äggen, ett av dem gungar
  7: { namn: 'Boet med äggen', bild(T) {
    const s = { kam: { x: 760, y: 650, z: 1.35 }, orm: 'lag', glanta: 0.4,
      fig: [{ f: 'dinon', x: 590, spegel: true, pose: { huvud: -14, blick: [1, 0.8], stora: 1, mun: 'glad' } }] };
    ang(T, s, { mellan: () => { const l = lag(1), x = l.X(900), y = l.Y(G + NARA + 30), z = l.z * 1.4, rx = 175 * z, ry = 58 * z;
      V.skugga(900, 270, { y: G + NARA + 24, bred: 1.6 });
      const kb = 0.42 * z / 1.89, bx = x - 1160 * kb, by = y + 20 - 797 * kb, kantY = d => by + (345 + 190 * Math.sqrt(Math.max(0, 1 - (d / (690 * kb)) ** 2))) * kb;   // jordboet ur 099; kantY: gropens främre kant vid dx
      iBild(c => {
        c.drawImage(BO, bx, by, BO.width * kb, BO.height * kb);
        [[-150, 0], [0, 1], [150, 2]].forEach(([dx, i]) => { const e = AGG[i], ek = (i === 1 ? 185 : 160) * z / 1.89 / e.height, ex = x + dx * z / 1.89, ey = kantY(dx * z / 1.89) + 52 * z / 1.89;   // äggen, nedre tredjedelen bakom kanten
          c.save(); c.translate(ex, ey); c.rotate(i === 1 ? 0.09 * Math.sin(T * 5) : 0); c.drawImage(e, -e.width * ek / 2, -e.height * ek, e.width * ek, e.height * ek); c.restore(); });
        c.drawImage(BOFRAM, bx, by, BO.width * kb, BO.height * kb);
      }, x, y + 20, 797 * kb, 1.8);
      stjarna(x - 70 * z, y - 128 * z, 11, 0.8); V.glimt(x + 60 * z, y - 120 * z, 70 * z, 0.35);
      for (let i = 0; i < 7; i++) stjarna(120 + 1650 * hash(i, 50), 860 + 200 * hash(i, 51), 7 + 4 * hash(i, 52), 0.5 + 0.4 * Math.max(0, Math.sin(T * 1.3 + i * 2.4)));   // dagg
    } });
  } },
  // 8 Utsikten från berget: högt uppe på en lila klipphylla. Hela landet långt ner, molnen under oss, Vattenfallsberget nära. Flygödlan flyger förbi
  8: { namn: 'Utsikten från berget', bild(T) {
    Object.assign(kam, { x: 960, y: 540, z: 1 });
    himmel(T, { horisont: 560, sol: [140, 240], moln: [[-60, 90, 700, 210], [900, 40, 520, 160]] });
    ras(560, 110, 520, P.fjall, 3); disband(560, 120, 0.55);
    ras(610, 70, 700, P.kulle[0], 11); disband(615, 80, 0.4);
    const B = V.berg(T, 0.5, 1, { x: 1430, y: 700, s: 0.7 }); disband(B[4] + 4, 90, 0.5);
    X.beginPath(); X.moveTo(-20, 1100); for (let x = -20; x <= 1948; x += 24) X.lineTo(x, 640 - 24 * brus(x / 380, 7)); X.lineTo(1948, 1100); X.closePath();
    const dg = X.createLinearGradient(0, 640, 0, 1080); dg.addColorStop(0, P.band.fjarr[0]); dg.addColorStop(0.5, P.band.mitt[0]); dg.addColorStop(1, P.band.mitt[1]); X.fillStyle = dg; X.fill();
    for (let i = 0; i < 14; i++) rund(80 + 1300 * hash(i, 60), 720 + 300 * hash(i, 61), 90 + 120 * hash(i, 62), P.gras.mitt[i % 3], 0.5, 0.35);
    { const V_ = [], H_ = [], p0 = [B[3], B[4] + 6], c1 = [1200, 860], c2 = [520, 720], p3 = [1300, 1100];   // floden genom dalen, från dammen och ut ur bild
      for (let i = 0; i <= 40; i++) { const t = i / 40, u = 1 - t, x = u ** 3 * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * p3[0], y = u ** 3 * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * p3[1], w = lerp(10, 150, t * t) / 2; V_.push([x - w, y - w * 0.2]); H_.push([x + w, y + w * 0.2]); }
      X.fillStyle = bland(P.vatten, '#FFFFFF', 0.25); X.fill(bana([...V_, ...H_.reverse()])); }
    for (let i = 0; i < 10; i++) { const x = 60 + 1250 * hash(i, 70), y = 700 + 260 * hash(i, 71), h = 70 + 110 * (y - 700) / 260; PALM('fjarr', i, x, y, h); }
    for (let i = 0; i < 40; i++) { const y = 700 + 330 * hash(i, 80); tuvaVid('fjarr', i, 40 + 1400 * hash(i, 81), y, 40 + 70 * (y - 700) / 330); }
    disband(760, 160, 0.35);
    for (const [x, y, w, h, a] of [[-120, 610, 900, 220, 0.92], [520, 700, 760, 200, 0.85], [1250, 860, 900, 230, 0.8]]) { X.save(); X.globalAlpha = a; X.drawImage(molnbild(9 + x, w, h), x + T * 3, y); X.restore(); }   // molnen under oss
    for (const [x, w, a] of [[500, 160, 0.3], [1100, 220, 0.25]]) strale(x, 900, w, 1400, 0.55, a * P.stral);
    const hylla = new Path2D(); hylla.moveTo(-20, 1100); hylla.lineTo(-20, 880); hylla.bezierCurveTo(140, 830, 420, 836, 620, 850); hylla.bezierCurveTo(820, 862, 960, 900, 1080, 1000); hylla.lineTo(1120, 1100); hylla.closePath();
    klippa(hylla, ['#E5D9E6', '#B9A8CC'], { bx0: 0, bx1: 1120 });
    X.save(); X.clip(hylla); X.filter = 'blur(26px)'; X.fillStyle = ha('#8E7AA8', 0.45); X.beginPath(); X.ellipse(1060, 1060, 220, 260, -0.5, 0, 2 * PI); X.fill(); X.fillStyle = ha('#8E7AA8', 0.25); X.beginPath(); X.ellipse(500, 1120, 600, 140, 0, 0, 2 * PI); X.fill(); X.restore();
    X.save(); X.clip(hylla); const tg = X.createLinearGradient(0, 830, 0, 900); tg.addColorStop(0, 'rgba(255,248,232,0.6)'); tg.addColorStop(1, 'rgba(255,248,232,0)'); X.fillStyle = tg; X.fillRect(0, 820, 1200, 90); X.restore();
    for (const [x, y, h, i] of [[90, 880, 230, 0], [210, 858, 160, 1], [900, 935, 190, 2], [1010, 990, 240, 3]]) tuvaVid('bak', i, x, y, h, 0.03 * Math.sin(T + i));
    const d = { f: 'dinon', x: 520, y: 852, spegel: true, pose: { huvud: 12, blick: [1, -0.3], stora: 1, mun: 'glad' } }; skuggaFig(d); ritaFig(d, T);
    ritaFig({ f: 'flyg', x: 860, y: 400, h: 230, spegel: true, pose: { vinge: 6, lut: -4 } }, T);
    V.fron(T); V.forgrund(T, { dx: kant(), h: 0.8 }); V.yta();
  } },
};

window.SCENER = Object.fromEntries(Object.entries(SCENER).map(([k, v]) => [k, v.namn]));
window.bild = async T => { X.setTransform(1, 0, 0, 1, 0, 0); X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1; X.filter = 'none';
  BOIL.brus.setAttribute('seed', 1 + Math.floor(T * 6) % 89); BOIL.flytt.setAttribute('scale', 2.5);
  SCENER[SID].bild(T); };
window.klar = true;
