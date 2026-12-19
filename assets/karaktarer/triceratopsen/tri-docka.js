// tri-docka.js – triceratopsens rigg (triceratops-rigg.json, cut/) ritad i canvas, för avsnittens scener (101 utkast 2).
// Samma rigg och samma gång som gang.html, men gången räknas ur sträckan hon gått (wx), inte ur en förberäknad tidslinje:
//   diagonala par (ben-1 + ben-4, ben-2 + ben-3), en fot som bär står still i världen, foten flyttas bara i luften (mjukare start och
//   landning), benet skevas från klöven upp till höften (y 790) så att klöven står platt; kroppen sjunker när ett par landar,
//   huvudet följer efter, svansen pendlar i takt, andning när hon står.
//   import * as Tri from '…/tri-docka.js'; const tri = await Tri.ladda();
//   tri.rita(ctx, pose, T)   ritar i riggens px (1024-rutan, fötterna i FOT). Vänd åt vänster; spegla själv.
// pose: v (fart i världens px/s), wx (världens x), k (världens px per rigg-px), spegel, huvud (grader, + = upp, − = ner mot marken),
//   nick (0–1: huvudet dippar ner och upp, 0,7 s per nick), lycklig (0–1: glada ögon ^^ och kinderna upp), skaka, svans, blick [x, y] (−x = framåt), mun 'glad' | 'le', tugg 0–1, blad (ett blad i munnen), horn [h1, h2, h3] (räkna hornen).
// info tillbaka: { mun, horn: [[x, y] × 3] } i riggens px efter posen.
const DIR = new URL('./', import.meta.url).href;
const PI = Math.PI, kl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mjukare = k => (k = kl(k), k * k * k * (k * (6 * k - 15) + 10));
export const FOT = [512, 960], HOJD = 688;            // fötternas mitt; huvudets topp (y 272) till fötterna, horn och krage oräknade
export const HORN = [[240, 245], [544, 245], [390, 515]];   // pannhornen (ora-2, en bit under spetsen, som syns i närbild) och noshornet (målat på huvudet)
const L = 190, BETA = 0.6, LYFT = 24, SANK = 6, HOFT = 790;
const PAR = [['ben-1', 'ben-4'], ['ben-2', 'ben-3']];
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });

export async function ladda() {
  const R = await (await fetch(DIR + 'triceratops-rigg.json')).json(), P = R.delar, B = {};
  await Promise.all(R.lager.map(async n => { B[n] = await img(DIR + (n === 'body' ? R.kropp : P[n].fil)); }));
  // huvudet i fler vinklar (huvuden/bygg.py ur Sannas Flow-ark 19/12): p.vy = 'tre' | 'profil' | 'ner', egen krage, pannhorn och ansiktets mått
  const V = await (await fetch(DIR + 'vyer.json')).json();
  await Promise.all(Object.values(V).map(async v => { for (const k of ['huvud', 'krage', 'pannhorn']) v[k + 'B'] = await img(DIR + v[k]); }));
  return { R, V, rita: (c, p, T) => rita(c, p, T, R, P, B, V[p.vy]) };
}

// ett benpar i gången: fas 0 = foten landar en halv ståfas framför höften, BETA = lyfter en halv ståfas bakom
function fot(fas) {
  if (fas < BETA) return { rel: L * (BETA / 2 - fas), lyft: 0 };
  const u = (fas - BETA) / (1 - BETA);
  return { rel: -L * BETA / 2 + L * mjukare(u) - L * (1 - BETA) * u, lyft: LYFT * Math.sin(PI * Math.pow(u, 0.8)) ** 1.2 };
}
const landat = fas => fas < 0.25 ? Math.sin(PI * fas / 0.25) ** 2 : 0;   // kroppen sjunker strax efter landningen

function rita(c, p, T, R, P, B, vy) {
  const k = p.k || 1, amp = kl(Math.abs(p.v || 0) / 40), d = (p.spegel ? 1 : -1) * (p.wx || 0) / k;   // sträckan framåt i riggens px
  const ben = {}; let sjunk = 0, sjunkH = 0;
  PAR.forEach((par, i) => { const fas = ((d / L + i / 2) % 1 + 1) % 1, f = fot(fas);
    for (const b of par) ben[b] = { dx: -f.rel * amp, lyft: f.lyft * amp };
    sjunk += amp * landat(fas); sjunkH += amp * landat(((fas - 0.07) % 1 + 1) % 1); });
  const andas = 0.011 * Math.sin(2 * PI * T / 3.1) * (1 - amp);
  const fasS = 2 * PI * d / L;
  // huvudet: + = nosen upp; nedåt sänks huvudet mot marken som när hon äter i gang.html (78 px, 7°)
  const nick = (p.nick || 0) * (1 - Math.cos(2 * PI * T / 0.7)) / 2;   // ett riktigt nick: ner och tillbaka, aldrig uppåt
  let hg = (p.huvud || 0) - 14 * nick + (p.skaka ? 5 * p.skaka * Math.sin(T * 2 * PI / 0.36) : 0);
  const ner = kl(-hg / 14), horn = p.horn || [0, 0, 0];
  hg = hg > 0 ? hg : -7 * ner + (hg + 14 * ner);
  hg += -1.4 * sjunkH + 2.5 * horn[2];
  const ned = 0.6 * SANK * sjunkH + 78 * ner + 30 * nick;
  const svans = (p.svans || 0) + 6 * Math.sin(fasS - 1.1) * amp + 2.5 * Math.sin(2 * PI * T / 3.7) * (1 - amp);
  const tugg = p.tugg || 0, tf = 2 * PI * 2.3 * T;
  const kropp = () => { c.translate(0, SANK * sjunk); c.rotate((0.5 * Math.sin(fasS) * amp) * PI / 180);
    c.translate(FOT[0], FOT[1]); c.scale(1 - 0.3 * andas, 1 + andas); c.translate(-FOT[0], -FOT[1]); };
  const vrid = (n, a) => { const [x, y] = P[n].vridpunkt; c.translate(x, y); c.rotate(a * PI / 180); c.translate(-x, -y); };
  // svansen
  c.save(); kropp(); vrid('svans', svans); c.drawImage(B.svans, 0, 0); c.restore();
  // en vinkels krage sitter bakom kroppen (ändarna hänger ner bakom axlarna)
  if (vy) { c.save(); kropp(); c.translate(0, ned); vrid('huvud', hg); vrid('ora-1', 1.5 * sjunkH + 1.2 * Math.sin(tf) * tugg * 0.5); c.drawImage(vy.krageB, 0, 0); c.restore(); }
  // benen, skevade från klöven upp till höften
  for (const b of ['ben-1', 'ben-3', 'ben-2', 'ben-4']) { const { dx, lyft } = ben[b], [px, py] = P[b].vridpunkt;
    c.save(); c.translate(dx, -lyft); c.translate(px, py); c.transform(1, 0, dx / (py - HOFT), 1, 0, 0); c.translate(-px, -py); c.drawImage(B[b], 0, 0); c.restore(); }
  // kroppen, kragen, pannhornen, huvudet och ansiktet
  c.save(); kropp(); c.drawImage(B.body, 0, 0);
  c.translate(0, ned); vrid('huvud', hg);
  const M = c.getTransform();
  if (vy) { c.drawImage(vy.huvudB, 0, 0); c.save(); c.translate(0, -8 * Math.max(horn[0], horn[1])); c.drawImage(vy.pannhornB, 0, 0); c.restore(); }
  else {
  c.save(); vrid('ora-1', 1.5 * sjunkH + 1.2 * Math.sin(tf) * tugg * 0.5); c.drawImage(B['ora-1'], 0, 0); c.restore();
  c.save(); vrid('ora-2', -1.0 * sjunkH + 6 * (horn[0] - horn[1])); c.translate(0, -8 * Math.max(horn[0], horn[1])); c.drawImage(B['ora-2'], 0, 0); c.restore();
  c.drawImage(B.huvud, 0, 0); }
  const A = vy || R;   // ansiktets mått: vinkelns eller framhuvudets
  A.kinder.forEach(([x, y, r]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, R.kind_farg + 'AA'); g.addColorStop(0.6, R.kind_farg + '66'); g.addColorStop(1, R.kind_farg + '00');
    c.save(); c.translate(x, y - 10 * kl(p.lycklig || 0)); c.scale(1, 0.78); c.translate(-x, -y); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 2 * PI); c.fill(); c.restore(); });
  // ögonen: blick, blinkar ungefär var fjärde sekund
  const bl = p.blick || [0, 0], fasB = ((T + 0.7) % 3.9) / 0.17, ly = kl(p.lycklig || 0);
  const sl = Math.min(fasB < 1 ? 1 - 0.95 * Math.sin(PI * fasB) : 1, 1 - 0.9 * kl(ly / 0.5)), glada = ly > 0.5;
  // ögonen (putsade 19/12, som hjältens målade ögon): lite mindre, varmt mörkbruna med en mjuk ljusare botten, en stor och en liten glans
  for (const [x, y, r0] of A.oga) { const r = r0 * 0.86, ex = x + bl[0] * r * 0.3, ey = y + 4 + bl[1] * r * 0.28;
    if (sl > 0.12) { const ry = Math.max(2, r * 1.12 * sl), g = c.createRadialGradient(ex, ey + ry * 0.45, r * 0.1, ex, ey, r * 1.1);
      g.addColorStop(0, '#5A3F33'); g.addColorStop(0.55, '#2E211D'); g.addColorStop(1, '#1C1513');
      c.fillStyle = g; c.beginPath(); c.ellipse(ex, ey, r, ry, 0, 0, 2 * PI); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.ellipse(ex - r * 0.32, ey - ry * 0.36, r * 0.3, r * 0.3 * sl, 0, 0, 2 * PI); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(ex + r * 0.3, ey + ry * 0.34, r * 0.12, r * 0.12 * sl, 0, 0, 2 * PI); c.fill(); }
    else if (glada) { c.strokeStyle = '#2B2523'; c.lineWidth = r * 0.4; c.lineCap = 'round'; c.beginPath(); c.arc(ex, ey + r * 0.45, r * 0.9, 1.15 * PI, 1.85 * PI); c.stroke(); }   // glada ögon ^^
    else { c.strokeStyle = '#2B2523'; c.lineWidth = r * 0.42; c.lineCap = 'round'; c.beginPath(); c.arc(ex, ey - r * 0.4, r, 0.12 * PI, 0.88 * PI); c.stroke(); } }
  // munnen: le (ett mjukt streck som smalnar mot mungiporna), glad (liten öppen mun med tunga, som hjältens), tugg (stängd, rör sig)
  const [mx, my, w] = A.mun, glad = p.mun === 'glad' && tugg < 0.5 ? 1 : 0;
  const a = mx + 6 * Math.sin(tf) * tugg, b = my + 4 * (1 - Math.cos(tf)) / 2 * tugg, ww = w * (1 + 0.15 * glad) * (1 - 0.25 * tugg);
  if (glad) { const d = 44, mun = new Path2D();
    mun.moveTo(a - ww / 2, b - 6); mun.quadraticCurveTo(a, b + 2, a + ww / 2, b - 6); mun.bezierCurveTo(a + ww * 0.42, b + d * 0.8, a - ww * 0.42, b + d * 0.8, a - ww / 2, b - 6); mun.closePath();
    c.fillStyle = '#5B2A2E'; c.fill(mun); c.save(); c.clip(mun); c.fillStyle = '#E58C96'; c.beginPath(); c.ellipse(a, b + d * 0.62, ww * 0.3, d * 0.28, 0, 0, 2 * PI); c.fill(); c.restore();
    c.strokeStyle = '#2B1D1D'; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke(mun); }
  else { c.fillStyle = '#2B1D1D'; const t = w * 0.09, mid = b + 16 - 8 * tugg;   // ett streck som fylls: tjockt i mitten, tunt i hörnen
    c.beginPath(); c.moveTo(a - ww / 2, b - 5); c.quadraticCurveTo(a, mid + t, a + ww / 2, b - 5); c.quadraticCurveTo(a, mid - t * 0.3, a - ww / 2, b - 5); c.fill();
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(a + sx * ww / 2, b - 5, t * 0.32, 0, 2 * PI); c.fill(); } }
  // bladet hon tuggar på: hänger ut ur munnens ena hörn, ner och framåt
  if (p.blad) { c.save(); c.translate(a - ww * 0.3, b + 4); c.rotate(-0.35 + 0.08 * Math.sin(tf) * tugg); c.fillStyle = '#5BA64E'; c.strokeStyle = '#3A7A38'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-60, 10, -140, 70); c.quadraticCurveTo(-56, 44, 0, 0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-8, 6); c.quadraticCurveTo(-60, 28, -120, 62); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 3; c.stroke(); c.restore(); }
  c.restore();
  // hornens spetsar efter posen (för glimtar): riggens px
  const ut = ([x, y], dy = 0) => { const q = M.transformPoint(new DOMPoint(x, y + dy)), I = c.getTransform().inverse().transformPoint(q); return [I.x, I.y]; };
  return { horn: [ut(HORN[0], -8 * Math.max(horn[0], horn[1])), ut(HORN[1], -8 * Math.max(horn[0], horn[1])), ut(HORN[2])], mun: ut([mx, my]) };
}
