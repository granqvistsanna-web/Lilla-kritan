// stego-docka.js – pappersdockan av stegosaurusen (DA-1, 2026-12-19), lagren ur klipp.py och bortre-ben.py, 1024 × 1024, vänd åt vänster.
// Byggd som hjältens DinoDocka (assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/dino-docka.js), med samma API:
//   <script src=".../stego-docka.js"></script>
//   const d = await StegoDocka.ladda('/assets/karaktarer/stegosaurusen/');
//   const st = StegoDocka.pose('ga', t);              // läget vid tiden t i en rörelse, eller StegoDocka.POSER.beta (still)
//   const st2 = StegoDocka.blanda(a, b, k);           // alla tal blandas linjärt
//   const info = d.rita(ctx, st, { t });              // ritar i lagrens koordinater (1024²); skala ctx själv. info.mun = [x, y]
//   const ritare = StegoDocka.ritare(d);              // (c, pose, T, x, y, h, spegel) för DA-1-scenernas RITARE (fötterna i x, y, höjden h)
// Dockan ritar INGEN vit kant: i DA-1 lägger scenens iBild den tunna kanten (1,2 px + 0,5 % av höjden, format/dinoaventyr-bildstil.md).
// Lager bakifrån: bortre benen → närmre benen → plattorna → kroppen → svansen → huvudet → ansiktet (i kod).
// - Benen sitter bakom magen med lång rot (närmre: låret 60–85 px upp, bortre: 90 px i egen färg). Ett ben som står skjuvas från sulan,
//   så sulan ligger alltid plant och höften stannar under magen; ett ben i luften lyfts rakt upp. Benen vrids aldrig.
//   st.fot = { NF: [dx, lyft], … } styr fötterna direkt (gångprovets steg står still i världen); annars räknas de ur gang/fas som hos hjälten.
// - Huvud och svans sitter i runda leder (klipp.py) men vrids inte stelt där: halsen och svansroten böjs i smala remsor (BOJ, som hjältens
//   hals), vinkeln växer mjukt från 0 vid leden till hela vinkeln 65–70 px ut. Konturen ligger precis på ledens cirkel, så en stel vridning
//   gav en vit glipa i nacken redan vid 8°. Plattorna står på ryggen (lager.json plattfot) med rot
//   34 px in bakom kroppen och följer kroppen; en lugn våg går längs dem (efter i fas, inga fjädrar).
// - Ansiktet i kod: ett öga, munnen, kinden; uttrycken är tal som blandas (glad, ledsen, forvanad, lock, blund, mun, rop).
(function () {
const PI = Math.PI, rad = d => d * PI / 180;
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, t) => { t = kl((t - a) / (b - a)); return t * t * (3 - 2 * t); };
const puls = (t, a, b, in_ = 0.35, ut = 0.35) => ss(a, a + in_, t) * (1 - ss(b - ut, b, t));
// ---- mått (lagrens px) ----
const HOJD = 487, FOT = [505, 755], MARK = 755;          // plattans topp (268) till sulan; fötternas mitt; marken under de närmre fötterna
const HUVUD = [306, 556], SVANS = [770, 582], PIV = [540, 690];   // ledernas mitt (klipp.py) och kroppens vridpunkt (mitt på magen)
const OGA = [198, 519, 11, 16], KIND = [223, 552], MUNP = [150, 592];
const BOJ = { huvud: [306, 240], svans: [770, 838] };   // böjzonen: från leden (vinkel 0) till där hela vinkeln gäller
const SMIL = [[123, 584], [158, 598], [178, 568]], SMILTAG = [[173, 565], [180, 566], [186, 572]];   // munnen i Sannas bild (bortmålad ur huvud.png)
// ben: bild, sulans mitt (fot), höften (skjuvningens topp, ca 25 px upp bakom magen), fas i gången. Diagonala par: NF + BB, BF + NB.
const BEN = {
  BF: { bild: 'ben-bort-fram', fot: [347, 729], hoft: 625, fas: 0.5, kalla: [-86, -25] },   // kalla: förskjutningen från det närmre benet (ben-rot.py)
  BB: { bild: 'ben-bort-bak',  fot: [588, 728], hoft: 620, fas: 0.0, kalla: [-74, -24] },
  NF: { bild: 'ben-nara-fram', fot: [430, 754], hoft: 655, fas: 0.0 },
  NB: { bild: 'ben-nara-bak',  fot: [662, 752], hoft: 640, fas: 0.5 } };
const T0 = 1.15, BETA = 0.6, STEGL = 64;                  // ett stegvarv (s), andel av varvet en fot bär, steglängd (px)
const FART = STEGL / (BETA * T0);                         // kroppens fart (px/s) då fötterna står still i marken
const MORK = 'rgb(43,30,30)', LINJE = 'rgb(152,66,50)', MUNFARG = 'rgb(122,40,40)', TUNGA = 'rgb(236,120,120)', BRYN = 'rgb(170,82,64)';

const NOLL = { x: 0, y: 0, rot: 0, sjunk: 0, huvud: 0, svans: 0, plattor: 0, plattVag: 0, plattFas: 0,
  gang: 0, fas: 0, stegL: STEGL, stegH: 10, kNF: 0, kNB: 0, kBF: 0, kBB: 0,
  blund: 0, glad: 0, ledsen: 0, forvanad: 0, lock: 0, mun: 0, rop: 0, kind: 0, titt: 0, tittY: 0 };
const L = s => ({ ...NOLL, ...s });
const blanda = (a, b, k) => { const o = {}; for (const n in NOLL) o[n] = (a[n] ?? NOLL[n]) * (1 - k) + (b[n] ?? NOLL[n]) * k;
  if (a.fot || b.fot) { o.fot = {}; for (const n in BEN) { const p = a.fot?.[n] || [0, 0], q = b.fot?.[n] || [0, 0]; o.fot[n] = [p[0] * (1 - k) + q[0] * k, p[1] * (1 - k) + q[1] * k]; } }
  return o; };
// uttrycken: tal som läggs ovanpå en pose (UTTRYCK.glad osv.); blanda dem som allt annat
const UTTRYCK = { lugn: {}, glad: { glad: 1, kind: 1 }, ledsen: { ledsen: 1 }, forvanad: { forvanad: 1, rop: 0.45 }, somnig: { lock: 0.5 }, sover: { blund: 1 } };
const POSER = {
  sta: L({}),
  // betar: kroppen lutar fram och ner kring magen, huvudet ner mot marken (munnen ca 95 px över marken), svansen upp lite som motvikt
  beta: L({ rot: -5, sjunk: 4, huvud: -13, svans: -3 }),
  // tittar upp: huvudet upp, ögonen upp
  titta: L({ huvud: 9, tittY: -3, svans: 1 }),
  // ligger (sover): kroppen sänks (y) tills magen ligger på marken; benen står kvar på marken (de följer aldrig y), så fötterna vilar
  // synliga under magen och resten göms bakom den. Huvudet vilar mot marken. Sovande figurer ligger alltid (LK). kNF … = dra in benen helt.
  ligga: L({ y: 64, rot: 0, huvud: -12, svans: 3, blund: 1 }) };
const blink = (t, tider) => tider.reduce((m, b) => Math.max(m, puls(t, b - 0.08, b + 0.08, 0.06, 0.06)), 0);
const andas = t => Math.sin(t * 2 * PI / 3.2);
const RORELSER = {
  sta: t => L({ sjunk: 1.5 * andas(t), svans: 2 * Math.sin(t * 2 * PI / 3.7), plattVag: 0.8, plattFas: t * 2 * PI / 3.2, blund: blink(t % 5.2, [1.3, 4.4]) }),
  // går: diagonala par, kroppen sjunker 3 px när ett par landar, huvudet följer 0,1 varv senare, svansen pendlar, plattorna gungar efter i fas
  ga: t => { const f = t / T0, land = p => Math.pow(0.5 + 0.5 * Math.cos(4 * PI * (p - 0.04)), 2);
    return L({ gang: 1, fas: f, sjunk: 3 * land(f), rot: 0.5 * Math.sin(2 * PI * f), huvud: -1.2 * land(f - 0.1) + 0.6 * Math.sin(2 * PI * f - 0.6),
      svans: 4 * Math.sin(2 * PI * f - 1.1), plattVag: 1.4, plattFas: 4 * PI * f - 0.9, blund: blink(t % 5.2, [2.2]) }); },
  // betar (5 s): ögonen ner först, huvudet ner 0,2–1,0, bett vid 1,4 och 2,6, tugg till 3,9, upp 3,9–4,7
  beta: t => { const k = ss(0.2, 1.0, t) * (1 - ss(3.9, 4.7, t)), s = blanda(RORELSER.sta(t), POSER.beta, k);
    s.tittY = 3 * ss(0, 0.25, t) * (1 - ss(3.7, 4.0, t)); s.titt = -2 * s.tittY / 3;
    const bett = Math.max(puls(t, 1.25, 1.6, 0.1, 0.15), puls(t, 2.45, 2.8, 0.1, 0.15)), tugg = puls(t, 1.6, 3.9, 0.15, 0.3);
    s.mun = Math.max(bett, 0.55 * tugg * Math.max(0, Math.sin((t - 1.6) * 2 * PI * 2.2))); s.huvud += -2 * bett + 1.2 * tugg * Math.sin((t - 1.6) * 2 * PI * 2.2);
    s.glad = 0.3 * tugg; s.kind = 0.5 * tugg; return s; },
  // nickar (1,8 s): två lugna nickar, glad
  nicka: t => { const k = puls(t, 0, 1.8, 0.25, 0.4), s = RORELSER.sta(t);
    s.huvud += -6 * k * (0.5 - 0.5 * Math.cos((t - 0.1) * 2 * PI / 0.7)); s.sjunk += 1.2 * k * (0.5 - 0.5 * Math.cos((t - 0.1) * 2 * PI / 0.7));
    s.glad = k; s.kind = k; return s; },
  // glad (2,4 s): ^^-ögon, öppet leende, svansen viftar lugnt, en liten gungning i knäna (fötterna står kvar)
  glad: t => { const k = puls(t, 0, 2.4, 0.3, 0.45), s = RORELSER.sta(t);
    s.glad = k; s.kind = k; s.svans += 5 * k * Math.sin(t * 2 * PI / 0.8); s.sjunk += 2.5 * k * (0.5 - 0.5 * Math.cos(t * 2 * PI / 0.8)); s.huvud += 3 * k; return s; },
  // sover: lägger sig (0–1,6), blundar (0,8–1,4), andas lugnt (ett andetag var 4:e s)
  sova: t => { const k = ss(0, 1.6, t), and = (1 - Math.cos(2 * PI * Math.max(0, t - 1.6) / 4)) / 2, s = blanda(RORELSER.sta(t), POSER.ligga, k);
    s.blund = ss(0.8, 1.4, t); s.sjunk -= 2 * and; s.huvud += 1.2 * and; s.plattVag = 0.5; return s; } };
const pose = (namn, t = 0) => RORELSER[namn] ? RORELSER[namn](t) : POSER[namn];

// ---- ritning ----
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(s)); i.src = s; });
const M = () => new DOMMatrix();
const pt = (m, x, y) => { const p = m.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
function gangBen(b, st) {   // fotens förskjutning (px, + bakåt) och lyft ur gang/fas (som hjälten)
  if (!st.gang) return [0, 0];
  const p = ((st.fas + b.fas) % 1 + 1) % 1; let dx, ly = 0;
  if (p < BETA) dx = st.stegL * (0.5 - p / BETA);
  else { const q = (p - BETA) / (1 - BETA), e = q * q * (3 - 2 * q); dx = st.stegL * (-0.5 + e); ly = st.stegH * Math.sin(PI * q); }
  return [dx * st.gang, ly * st.gang];
}
// lagrets kant: översta och nedersta synliga punkten var 6:e kolumn (för kontrollen och marken)
function profil(bild) {
  const c = document.createElement('canvas'); c.width = bild.width; c.height = bild.height; const x = c.getContext('2d'); x.drawImage(bild, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, topp = [], botten = [];
  for (let i = 0; i < c.width; i += 6) { let a = -1, b = -1; for (let j = 0; j < c.height; j++) if (d[(j * c.width + i) * 4 + 3] > 128) { if (a < 0) a = j; b = j; }
    if (a >= 0) { topp.push([i, a]); botten.push([i, b]); } }
  return { topp, botten, alfa: (px, py) => (px < 0 || py < 0 || px >= c.width || py >= c.height) ? 0 : d[(Math.floor(py) * c.width + Math.floor(px)) * 4 + 3] / 255 };
}
async function ladda(mapp = '') {
  const J = await (await fetch(mapp + 'lager.json')).json(), B = {}, P = {};
  const namn = ['kropp', 'huvud', 'svans', ...Object.values(BEN).map(b => b.bild), ...J.plattfot.map((_, i) => 'platta-' + (i + 1))];
  await Promise.all(namn.map(async n => { B[n] = await img(mapp + n + '.png'); P[n] = profil(B[n]); }));
  const PF = J.plattfot, MG = J.mage;   // magens underkant (klipp.py), för benens klippning
  const cy = x => { if (x <= MG[0][0]) return MG[0][1]; for (let i = 1; i < MG.length; i++) if (x <= MG[i][0]) return MG[i - 1][1] + (MG[i][1] - MG[i - 1][1]) * (x - MG[i - 1][0]) / (MG[i][0] - MG[i - 1][0]); return MG.at(-1)[1]; };
  function geometri(st) {
    st = { ...NOLL, ...st };
    const Mw = M().translate(st.x, st.y), M0 = Mw.translate(...PIV).rotate(st.rot).translate(-PIV[0], -PIV[1]), Mb = M0.translate(0, st.sjunk), ben = {};
    for (const k in BEN) {
      const b = BEN[k], [dx, ly] = st.fot?.[k] || gangBen(b, st), [fx, fy] = b.fot, len = fy - b.hoft;
      ben[k] = { m: M().translate(st.x, 0).translate(dx, -ly - st['k' + k]).translate(fx, fy).skewX(Math.atan2(dx, len) * 180 / PI).translate(-fx, -fy), dx, ly };
    }
    const Ms = Mb.translate(...SVANS).rotate(st.svans).translate(-SVANS[0], -SVANS[1]);
    const Mh = Mb.translate(...HUVUD).rotate(st.huvud).translate(-HUVUD[0], -HUVUD[1]);
    const Mp = PF.map(([x, y], i) => Mb.translate(x, y).rotate(st.plattor + st.plattVag * Math.sin(st.plattFas - 0.55 * i)).translate(-x, -y));
    return { Mw, M0, Mb, Ms, Mh, Mp, ben };
  }
  function ansikte(c, st) {
    const [x0, y0, rx, ry] = OGA, x = x0 + st.titt, y = y0 + st.tittY, sk = 1 + 0.22 * st.forvanad + 0.1 * st.ledsen, stang = Math.max(st.blund, st.glad);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (st.kind > 0.02) { c.fillStyle = `rgba(232,104,104,${0.32 * st.kind})`; c.beginPath(); c.ellipse(...KIND, 25, 16, -0.15, 0, 2 * PI); c.fill(); }
    // ögat: ^ när glad, en nedåtbåge när det blundar, annars rund med glans (locket täcker överdelen när den är sömnig, blinken klämmer ihop det)
    if (stang > 0.6) { c.strokeStyle = MORK; c.lineWidth = 4.2; c.beginPath();
      if (st.glad >= st.blund) { c.moveTo(x0 - rx * 1.15, y0 + 4); c.quadraticCurveTo(x0, y0 - ry * 1.15, x0 + rx * 1.15, y0 + 4); }
      else { c.moveTo(x0 - rx * 1.1, y0 + 2); c.quadraticCurveTo(x0, y0 + 11, x0 + rx * 1.1, y0 + 2); }
      c.stroke(); }
    else { const ex = rx * sk, ey = ry * sk * (1 - stang * 1.2), lock = st.lock;
      c.save(); if (lock > 0.01) { c.beginPath(); c.rect(x - 40, y - ey + 2 * ey * lock, 80, 80); c.clip(); }
      c.fillStyle = MORK; c.beginPath(); c.ellipse(x, y, ex, Math.max(1.5, ey), 0, 0, 2 * PI); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + ex * 0.28, y - ey * 0.38, ex * 0.34, Math.max(0.5, ey * 0.26), 0, 0, 2 * PI); c.fill();
      if (st.ledsen > 0.3) { c.globalAlpha = st.ledsen; c.beginPath(); c.ellipse(x, y + ey * 0.55, ex * 0.62, ey * 0.22, 0, 0, 2 * PI); c.fill(); c.globalAlpha = 1; }
      c.restore();
      if (lock > 0.01) { c.strokeStyle = MORK; c.lineWidth = 3; const ly = y - ey + 2 * ey * lock; c.beginPath(); c.moveTo(x - ex * 1.15, ly - 2); c.quadraticCurveTo(x, ly + 4, x + ex * 1.15, ly - 2); c.stroke(); } }
    // ögonbrynet: syns bara när ledsen eller förvånad (inre änden upp när ledsen)
    const bryn = Math.max(st.ledsen, st.forvanad);
    if (bryn > 0.05) { c.save(); c.globalAlpha = kl(bryn * 1.5); c.translate(x0 + 2, y0 - ry * sk - 10 - 6 * st.forvanad); c.rotate(-0.35 * st.ledsen);
      c.strokeStyle = BRYN; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-rx, 2); c.quadraticCurveTo(0, -3, rx, 2); c.stroke(); c.restore(); }
    // munnen
    c.strokeStyle = LINJE; c.lineWidth = 4;
    const oppen = Math.max(st.mun, st.rop), le = st.glad * (1 - st.ledsen);
    if (st.rop > 0.05 && st.rop >= st.mun) {   // rop, förvånad: ett litet o framme vid munnen
      c.fillStyle = MUNFARG; c.beginPath(); c.ellipse(MUNP[0], MUNP[1], 6 + 4 * st.rop, 3 + 9 * st.rop, -0.1, 0, 2 * PI); c.fill(); c.stroke(); }
    else if (oppen > 0.05) {   // tugg och bett: käken öppnas längs leendet
      const p = new Path2D(); p.moveTo(...SMIL[0]); p.quadraticCurveTo(SMIL[1][0], SMIL[1][1] - 4, SMIL[2][0] - 4, SMIL[2][1] + 6); p.quadraticCurveTo(SMIL[1][0] + 4, SMIL[1][1] + 4 + 18 * oppen, ...SMIL[0]);
      c.fillStyle = MUNFARG; c.fill(p); c.stroke(p); }
    else if (le > 0.05) {   // glad: leendet öppnas med tunga
      const p = new Path2D(); p.moveTo(...SMIL[0]); p.quadraticCurveTo(SMIL[1][0], SMIL[1][1] + 14 * le, SMIL[2][0], SMIL[2][1]); p.quadraticCurveTo(SMIL[1][0] + 4, SMIL[1][1] - 6, ...SMIL[0]);
      c.fillStyle = MUNFARG; c.fill(p); c.save(); c.clip(p); c.fillStyle = TUNGA; c.beginPath(); c.ellipse(SMIL[1][0] + 2, SMIL[1][1] + 10 * le, 14, 7 * le + 2, 0, 0, 2 * PI); c.fill(); c.restore(); c.stroke(p); }
    else { c.beginPath(); c.moveTo(...SMIL[0]); c.quadraticCurveTo(SMIL[1][0], SMIL[1][1] - 26 * st.ledsen, SMIL[2][0], SMIL[2][1] + 14 * st.ledsen); c.stroke(); }
    if (oppen < 0.05 && st.ledsen < 0.5) { c.beginPath(); c.moveTo(...SMILTAG[0]); c.quadraticCurveTo(...SMILTAG[1], ...SMILTAG[2]); c.stroke(); }
  }
  function rita(ctx, st, opt = {}) {
    st = { ...NOLL, ...st }; const g = geometri(st);
    const bas = ctx.getTransform(), lagg = (m, n) => { ctx.save(); ctx.setTransform(bas.multiply(m)); ctx.drawImage(B[n], 0, 0); ctx.restore(); };
    // en del som böjs: remsor 3 px (ritade 8 px breda, så skarvarna täcks), vinkeln mjukt från 0 vid leden (x0) till hela vid x1; resten med hela vinkeln
    const bojd = (Mb, n, [px, py], th, [x0, x1]) => {
      const rot = a => bas.multiply(Mb).translate(px, py).rotate(a).translate(-px, -py), dir = Math.sign(x1 - x0), N = Math.ceil(Math.abs(x1 - x0) / 3);
      const del = (m, xa, xb) => { const a = Math.min(xa, xb), b = Math.max(xa, xb); ctx.save(); ctx.setTransform(m); ctx.beginPath(); ctx.rect(a, -2000, b - a, 5000); ctx.clip(); ctx.drawImage(B[n], 0, 0); ctx.restore(); };
      del(rot(0), x0 - dir * 2000, x0);
      for (let i = 0; i < N; i++) { const xa = x0 + dir * i * 3; del(rot(th * ss(0, 1, (i + 0.5) / N)), xa - dir * 2.5, xa + dir * 5.5); }
      del(rot(th), x1, x1 + dir * 2000); };
    // benen klipps i sin egen bild ovanför sin egen topp (magen + 3 px) minus roten r: hela roten (44 px) när figuren står, kortare när
    // benet dras in eller kroppen sänks (ligga), så rotens ände aldrig sticker upp ovanför ryggen (som hjältens benKlipp)
    for (const k of ['BF', 'BB', 'NF', 'NB']) { const [kx, ky] = BEN[k].kalla || [0, 0], r = 4 + 40 * (1 - kl((st['k' + k] + Math.max(0, st.y)) / 60)), p = new Path2D();
      for (let x = 200; x <= 800; x += 10) { const y = cy(x - kx) + 3 + ky - r; x === 200 ? p.moveTo(x, y) : p.lineTo(x, y); }
      p.lineTo(800, 1100); p.lineTo(200, 1100); p.closePath();
      ctx.save(); ctx.setTransform(bas.multiply(g.ben[k].m)); ctx.clip(p); ctx.drawImage(B[BEN[k].bild], 0, 0); ctx.restore(); }
    PF.forEach((_, i) => lagg(g.Mp[i], 'platta-' + (i + 1)));
    lagg(g.Mb, 'kropp'); bojd(g.Mb, 'svans', SVANS, st.svans, BOJ.svans); bojd(g.Mb, 'huvud', HUVUD, st.huvud, BOJ.huvud);
    ctx.save(); ctx.setTransform(ctx.getTransform().multiply(g.Mh)); ansikte(ctx, st); ctx.restore();
    return { mun: pt(g.Mh, ...MUNP), g };
  }
  return { rita, geometri, bilder: B, profil: P, plattfot: PF };
}
// för DA-1-scenernas RITARE: (c, pose, T, x, y, h, spegel), fötterna i (x, y), höjden h. pose: v (fart i bild, px/s), huvud, nick, tugg,
// blick [x, y], mun ('glad' | 'ledsen'), sova (0–1)
function ritare(d) {
  return (c, p, T, x, y, h, spegel) => {
    const k = h / HOJD, amp = Math.min(1, Math.abs(p.v || 0) / (FART * k));
    let st = amp > 0.02 ? blanda(pose('sta', T), pose('ga', T * Math.max(1, Math.abs(p.v || 0) / (FART * k))), amp) : pose('sta', T);
    if (p.sova) st = blanda(st, pose('sova', 2 + T), p.sova);
    st.huvud += (p.huvud || 0) + (p.nick ? -6 * p.nick * (0.5 - 0.5 * Math.cos(T * 2 * PI / 0.7)) : 0);
    if (p.tugg) st.mun = p.tugg * Math.max(0, Math.sin(T * 2 * PI * 2.2)) * 0.55;
    if (p.blick) { st.titt = 3 * p.blick[0]; st.tittY = 3 * p.blick[1]; }
    if (p.mun === 'glad') { st.glad = 1; st.kind = 1; } else if (p.mun === 'ledsen') st.ledsen = 1;
    c.save(); c.translate(x, y); c.scale(spegel ? -k : k, k); c.translate(-FOT[0], -FOT[1]); d.rita(c, st, { t: T }); c.restore();
  };
}
window.StegoDocka = { ladda, pose, blanda, ritare, POSER, RORELSER, UTTRYCK, NOLL, BEN, HOJD, FOT, MARK, FART, T0, BETA, STEGL, HUVUD, SVANS, puls, ss };
})();
