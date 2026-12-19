// flygodla-docka.js – pappersdockan av flygödlan (lagren kropp/huvud/kake/vinge.png i ../, klippta av klipp.py).
// Vanligt skript (file:// tillåter inte moduler), efter skrog.js:
//   <script src="skrog.js"></script><script src="flygodla-docka.js"></script>
//   const d = await FlygodlaDocka.ladda('../');     // lagren
//   const st = FlygodlaDocka.L({ vinge: 10, kake: 0.5 });   // ett läge (saknade tal = NOLL)
//   d.rita(ctx, st, { kant: 9 });                    // ritar i riggens koordinater (1024²); skala och flytta ctx själv. kant = vit kant i riggens px
//   d.lagst(st)                                      // lägsta punkten (riggens y) av alla delar i läget, för marken: ingen del får gå under den
//   d.fotter(st)                                     // de två fötternas lägsta punkter [[x, y], [x, y]]
// Delarna (bak → fram): bortre vingen (närmre vingen spegelvänd, mindre och mörkare), fötterna (flyg) eller de stående benen, svansen, kroppen,
// närmre vingen (eller det hopvikta lagret vinge-vikt.png, ur Sannas Flow-tagning, klipp-sta.py),
// munnen (mörk kil som syns när käken öppnas), käken, huvudet; ögat, brynet, munvrån, kinden och tåren i kod.
// Vinklar i grader; + = medsols i bild. För kropp och huvud betyder + att nosen (till vänster) går UPP; för vingen att den slår NER.
// Alla leder är runda (klipp.py): delen och kroppen delar en cirkel runt vridpunkten, så inget glipar när delen vrids.
(() => {
const PI = Math.PI, rad = d => d * PI / 180;
const SVANS = [683, 650], MUNVRA = [347, 507];   // svansens led (klipp-svans.py), munnens vrå där näbbens linje slutar (klipp-mun.py)
const NACKE = [454, 523], AXEL = [526.5, 531.5], BORT = [482, 508], KAKLED = [394, 517], MITT = [560, 600], FOT = [600, 786];
const OGA = [396, 439, 17, 24], KIND = [432, 486, 22, 13];
const VAXEL = Math.atan2(320 - AXEL[1], 929 - AXEL[0]);   // vingens längdaxel (axeln → spetsen), för vikningen
const BORT_SK = 0.9, VIKT = 0.6;   // VIKT: där vingen byts till det hopvikta lagret (vinge-vikt.png, mitt i vikningen)                                     // bortre vingen är lite mindre (längre bort)
const MORK = 'rgb(52,30,26)', MUNFARG = 'rgb(122,46,40)', TUNGA = 'rgb(236,128,118)', LOCK = 'rgb(243,174,120)', LINJE = 'rgb(140,72,44)';

// Läget. Alla tal blandas linjärt (blanda).
//   x, y: flytt (riggens px). rot: kroppens lutning kring MITT. sy: hopsjunkning kring fötterna (1 = ingen).
//   vinge: vingslag (+ = ner). bortVinge: extra för bortre vingen (följer efter lite). fall: vingarna vikta 0–1. vingeS: vingen sedd snett (0–1, kortare bredd).
//   sta: 0 = flygfötterna, 1 = stående benen (byts vid 0,5, i landningsögonblicket). Vingen byts till det hopvikta lagret när fall ≥ VIKT.
//   svans: vickning (+ = spetsen ner). huvud: nicka (+ = nosen upp). kake: munnen öppen 0–1. blund, glad (^^), lock (sömnig), stor (ögats storlek),
//   titt/tittY (blicken, px), kind 0–1, bryn (0–1 hur mycket brynet syns), brynV (+ = främre änden upp: orolig, ledsen; − = arg), brynY (+ = högre), tar (en tår 0–1).
//   Text (byts mitt i en blandning): oga = rund | kawaii | ledsen, mun = smil | stort | rak | ledsen | arg | orolig | o.
const NOLL = { x: 0, y: 0, rot: 0, sy: 1, sta: 0, vinge: 0, bortVinge: 0, fall: 0, vingeS: 0, svans: 0, huvud: 0, kake: 0,
  blund: 0, glad: 0, lock: 0, stor: 1, titt: 0, tittY: 0, kind: 0.55, bryn: 0, brynV: 0, brynY: 0, tar: 0 };
const TEXT0 = { oga: 'rund', mun: 'smil' };
const L = s => ({ ...NOLL, ...TEXT0, ...s });
const blanda = (a, b, k) => { const o = {}; for (const n in NOLL) o[n] = (a[n] ?? NOLL[n]) * (1 - k) + (b[n] ?? NOLL[n]) * k;
  for (const n in TEXT0) o[n] = (k < 0.5 ? a[n] : b[n]) ?? TEXT0[n]; return o; };

const UTTRYCK = {   // ansiktena: lägg på med { ...st, ...UTTRYCK.glad } eller blanda(st, { ...st, ...UTTRYCK.ledsen }, k). Alla nycklar finns i varje uttryck, så de blandas rent.
  lugn:      { oga: 'rund',   mun: 'smil',   glad: 0, stor: 1,    lock: 0,    kind: 0.55, kake: 0,    bryn: 0, brynV: 0,   brynY: 0,  tar: 0, titt: 0, tittY: 0 },
  glad:      { oga: 'rund',   mun: 'smil',   glad: 1, stor: 1,    lock: 0,    kind: 1,    kake: 0,    bryn: 0, brynV: 0,   brynY: 0,  tar: 0, titt: 0, tittY: 0 },
  jatteglad: { oga: 'rund',   mun: 'stort',  glad: 1, stor: 1,    lock: 0,    kind: 1,    kake: 0.55, bryn: 1, brynV: -4,  brynY: 6,  tar: 0, titt: 0, tittY: 0 },
  kawaii:    { oga: 'kawaii', mun: 'smil',   glad: 0, stor: 1.35, lock: 0,    kind: 1,    kake: 0,    bryn: 0, brynV: 0,   brynY: 0,  tar: 0, titt: 1, tittY: 1 },
  forvanad:  { oga: 'rund',   mun: 'o',      glad: 0, stor: 1.28, lock: 0,    kind: 0.5,  kake: 0.6,  bryn: 1, brynV: 4,   brynY: 12, tar: 0, titt: 0, tittY: -2 },
  orolig:    { oga: 'rund',   mun: 'orolig', glad: 0, stor: 1.1,  lock: 0,    kind: 0.4,  kake: 0,    bryn: 1, brynV: 22,  brynY: 4,  tar: 0, titt: -3, tittY: 2 },
  ledsen:    { oga: 'ledsen', mun: 'ledsen', glad: 0, stor: 1.18, lock: 0.12, kind: 0.35, kake: 0,    bryn: 1, brynV: 26,  brynY: 2,  tar: 1, titt: 0, tittY: 3 },
  arg:       { oga: 'rund',   mun: 'arg',    glad: 0, stor: 0.95, lock: 0.28, kind: 0.7,  kake: 0,    bryn: 1, brynV: -24, brynY: -4, tar: 0, titt: -2, tittY: 0 },
  nyfiken:   { oga: 'rund',   mun: 'rak',    glad: 0, stor: 1.12, lock: 0,    kind: 0.6,  kake: 0,    bryn: 1, brynV: 8,   brynY: 8,  tar: 0, titt: 4, tittY: -3 },
  somnig:    { oga: 'rund',   mun: 'rak',    glad: 0, stor: 1,    lock: 0.62, kind: 0.5,  kake: 0,    bryn: 0, brynV: 0,   brynY: 0,  tar: 0, titt: 0, tittY: 0 } };
// arg är surt, inte läskigt: tunga lock, bryn neråt fram, munnen rak och lite ner, rosiga kinder.

const M = () => new DOMMatrix();
const vrid = (m, [px, py], deg) => m.translate(px, py).rotate(deg).translate(-px, -py);
function geometri(st) {
  st = { ...NOLL, ...st };
  const kropp = vrid(M().translate(st.x, st.y), MITT, st.rot).translate(FOT[0], FOT[1]).scale(2 - st.sy, st.sy).translate(-FOT[0], -FOT[1]);
  // vingen: slag kring axeln, sedan vikning längs sin egen längdaxel (kortare och smalare), sedd snett (smalare)
  const vika = (m, a) => { const f = st.fall, ax = VAXEL * 180 / PI;
    return m.translate(...AXEL).rotate(a + 34 * f).rotate(ax).scale(1 - 0.5 * f, (1 - 0.3 * f) * (1 - 0.22 * st.vingeS)).rotate(-ax).translate(-AXEL[0], -AXEL[1]); };
  const vinge = vika(kropp, st.vinge);
  const bort = vika(kropp.translate(...BORT).scale(-BORT_SK, BORT_SK).translate(-AXEL[0], -AXEL[1]), st.vinge + st.bortVinge);
  const svans = vrid(kropp, SVANS, st.svans);
  const huvud = vrid(kropp, NACKE, st.huvud);
  const kake = vrid(huvud, KAKLED, -20 * st.kake);
  return { kropp, svans, vinge, bort, huvud, kake };
}
const pt = (m, x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
const delar = (st, g) => [['kropp', g.kropp], ['svans', g.svans], [st.sta >= 0.5 ? 'ben-sta' : 'fotter', g.kropp], ['huvud', g.huvud], ['kake', g.kake],
  ...(st.fall >= VIKT ? [['vinge-vikt', g.kropp]] : [['vinge', g.vinge], ['vinge', g.bort]])];
function lagst(st) { st = { ...NOLL, ...st }; const g = geometri(st); let y = -1e9;
  for (const [del, m] of delar(st, g))
    for (const [px, py] of SKROG[del]) y = Math.max(y, pt(m, px, py)[1]);
  return y; }
const FOTPKT = { flyg: [SKROG.fotter.filter(([x]) => x < 640), SKROG.fotter.filter(([x]) => x >= 640)],
  sta: [SKROG['ben-sta'].filter(([x]) => x < 590), SKROG['ben-sta'].filter(([x]) => x >= 590)] };
function fotter(st) { st = { ...NOLL, ...st }; const g = geometri(st);   // fötternas lägsta punkter (de stående benen när sta ≥ 0,5)
  return FOTPKT[st.sta >= 0.5 ? 'sta' : 'flyg'].map(p => p.map(([x, y]) => pt(g.kropp, x, y)).reduce((a, b) => b[1] > a[1] ? b : a)); }

const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = s; });
async function ladda(mapp = '../') {
  const B = {}; for (const n of ['kropp', 'svans', 'huvud', 'kake', 'vinge', 'vinge-vikt', 'ben-sta', 'fotter']) B[n] = await img(mapp + n + '.png');
  const O = 160, F = document.createElement('canvas'), R = document.createElement('canvas'), MO = document.createElement('canvas');
  for (const c of [F, R, MO]) { c.width = 1024 + 2 * O; c.height = 1024 + 2 * O; }

  function oga(c, x, y, rx, ry, st) {
    c.fillStyle = MORK; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); c.fill();
    if (st.oga === 'kawaii') {   // blankt, ljusare botten och tre glansfläckar
      const g = c.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0.45, 'rgba(120,60,50,0)'); g.addColorStop(1, 'rgba(240,150,120,0.75)');
      c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 2 * PI); c.fill(); c.fillStyle = '#fff';
      c.beginPath(); c.ellipse(x + rx * 0.25, y - ry * 0.36, rx * 0.42, ry * 0.3, -0.3, 0, 2 * PI); c.fill();
      c.beginPath(); c.arc(x - rx * 0.32, y + ry * 0.36, rx * 0.18, 0, 2 * PI); c.fill(); c.beginPath(); c.arc(x + rx * 0.4, y + ry * 0.18, rx * 0.09, 0, 2 * PI); c.fill(); return; }
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + rx * 0.3, y - ry * 0.38, rx * 0.34, ry * 0.26, 0, 0, 2 * PI); c.fill();
    c.beginPath(); c.arc(x - rx * 0.28, y + ry * 0.32, rx * 0.13, 0, 2 * PI); c.fill();
    if (st.oga === 'ledsen') { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.ellipse(x, y + ry * 0.58, rx * 0.62, ry * 0.22, 0, 0, 2 * PI); c.fill(); }   // fuktig glans nertill
  }
  function ansikte(c, st) {
    const [x0, y0, rx0, ry0] = OGA, rx = rx0 * st.stor, ry = ry0 * st.stor, x = x0 + st.titt, y = y0 + st.tittY, stang = Math.max(st.blund, st.glad), t = st.t || 0;
    if (st.kind > 0.02) { c.fillStyle = `rgba(238,120,118,${0.42 * st.kind})`; c.beginPath(); c.ellipse(KIND[0], KIND[1], KIND[2], KIND[3], -0.15, 0, 2 * PI); c.fill(); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    // munvrån (näbbens linje slutar i MUNVRA; vrån ritas härifrån)
    const [mx, my] = MUNVRA; c.strokeStyle = 'rgb(118,62,34)'; c.lineWidth = 5.5; c.beginPath(); c.moveTo(mx - 2, my + 0.5);
    if (st.mun === 'smil' || st.mun === 'stort') { c.quadraticCurveTo(mx + 14, my - 1, mx + 20, my - 15); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(mx + 15, my - 17); c.lineTo(mx + 24, my - 13); }   // som Sannas leende, med liten krok
    else if (st.mun === 'ledsen') c.quadraticCurveTo(mx + 12, my + 1, mx + 18, my + 12);
    else if (st.mun === 'arg') c.quadraticCurveTo(mx + 10, my + 1, mx + 17, my + 6);
    else if (st.mun === 'orolig') { c.quadraticCurveTo(mx + 5, my - 5, mx + 10, my); c.quadraticCurveTo(mx + 15, my + 5, mx + 20, my - 1); }
    else if (st.mun === 'rak') c.lineTo(mx + 13, my - 2);
    c.stroke();
    if (st.bryn > 0.02) {   // brynet: + brynV = främre änden (mot näbben) upp
      const by = y0 - ry0 * Math.max(1, st.stor) - 12 - st.brynY; c.save(); c.globalAlpha = Math.min(1, st.bryn); c.translate(x0 + 2, by); c.rotate(rad(st.brynV));
      c.strokeStyle = 'rgb(132,66,36)'; c.lineWidth = 5.5; c.beginPath(); c.moveTo(-rx0 * 1.05, 2); c.quadraticCurveTo(0, -4, rx0 * 1.05, 2); c.stroke(); c.restore(); }
    if (stang > 0.6) { c.strokeStyle = MORK; c.lineWidth = 5; c.beginPath();
      if (st.glad >= st.blund) { c.moveTo(x0 - rx0 * 1.15, y0 + 4); c.quadraticCurveTo(x0, y0 - ry0 * 1.2, x0 + rx0 * 1.15, y0 + 4); }   // ^ glad
      else { c.moveTo(x0 - rx0 * 1.05, y0 + 2); c.quadraticCurveTo(x0, y0 + 12, x0 + rx0 * 1.05, y0 + 2); }                         // blundar
      c.stroke(); }
    else {
      c.save(); c.translate(x, y); c.scale(1, 1 - stang * 1.2); c.translate(-x, -y); oga(c, x, y, rx, ry, st); c.restore();
      if (st.lock > 0.02) {   // ögonlock i huvudets färg ovanifrån, med mörk kant (sömnig, arg)
        const ly = y - ry + 2 * ry * st.lock; c.save(); c.beginPath(); c.ellipse(x, y, rx + 3, ry + 3, 0, 0, 2 * PI); c.clip();
        c.fillStyle = LOCK; c.fillRect(x - rx - 4, y - ry - 4, 2 * rx + 8, ly - (y - ry) + 4); c.restore();
        c.strokeStyle = MORK; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x - rx * 1.05, ly); c.quadraticCurveTo(x, ly + 4, x + rx * 1.05, ly); c.stroke(); } }
    if (st.tar > 0.02) {   // en tår i bakre ögonvrån som sakta rinner ner
      const tx = x0 + rx0 * 0.9, ty = y0 + ry0 * 0.9 + ((t * 0.6) % 1) * 8; c.globalAlpha = Math.min(1, st.tar);
      c.fillStyle = 'rgba(170,220,245,0.95)'; c.strokeStyle = 'rgba(90,150,190,0.8)'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(tx, ty - 8); c.quadraticCurveTo(tx + 6, ty + 2, tx, ty + 6); c.quadraticCurveTo(tx - 6, ty + 2, tx, ty - 8); c.fill(); c.stroke(); c.globalAlpha = 1; }
  }
  function munnen(c, st) {   // mörk kil mellan övernäbben och käken (syns bara där käken lämnat plats), tunga nertill
    if (st.kake < 0.01) return; const a = rad(-20 * st.kake), tip = [201, 552], dx = tip[0] - KAKLED[0], dy = tip[1] - KAKLED[1];
    const vr = ([x, y]) => [KAKLED[0] + (x - KAKLED[0]) * Math.cos(a) - (y - KAKLED[1]) * Math.sin(a), KAKLED[1] + (x - KAKLED[0]) * Math.sin(a) + (y - KAKLED[1]) * Math.cos(a)];
    const ned = vr(tip), vra = vr([MUNVRA[0] - 4, MUNVRA[1] + 6]);   // kilen går in bakom mungipan och ner till käkens vridna överkant, så att ingen glipa syns
    const p = new Path2D(); p.moveTo(KAKLED[0], KAKLED[1] + 18); p.lineTo(MUNVRA[0], MUNVRA[1] - 3); p.lineTo(tip[0] + 6, tip[1] - 6); p.lineTo(ned[0] + 6, ned[1]); p.lineTo(vra[0], vra[1]); p.closePath();
    c.fillStyle = MUNFARG; c.fill(p); c.save(); c.clip(p); c.fillStyle = TUNGA;
    c.beginPath(); c.ellipse(KAKLED[0] - 70, KAKLED[1] + 34 * st.kake + 14, 60, 16, a * 0.6, 0, 2 * PI); c.fill(); c.restore();
  }
  function lager(c, st, g, bara) {   // bara = siluett (allt i samma färg) för kanten
    const bild = (m, b, filt) => { c.save(); c.transform(m.a, m.b, m.c, m.d, m.e, m.f); if (filt && !bara) c.filter = filt; c.drawImage(B[b], 0, 0); c.restore(); };
    const vikt = st.fall >= VIKT;
    if (!vikt) bild(g.bort, 'vinge', 'brightness(0.9) saturate(1.12) sepia(0.08)');   // hopvikt ligger bortre vingen gömd bakom kroppen
    bild(g.kropp, st.sta >= 0.5 ? 'ben-sta' : 'fotter'); bild(g.svans, 'svans'); bild(g.kropp, 'kropp');
    bild(vikt ? g.kropp : g.vinge, vikt ? 'vinge-vikt' : 'vinge');
    c.save(); c.transform(g.huvud.a, g.huvud.b, g.huvud.c, g.huvud.d, g.huvud.e, g.huvud.f); munnen(c, st); c.restore();
    bild(g.kake, 'kake'); bild(g.huvud, 'huvud');
    if (!bara) { c.save(); c.transform(g.huvud.a, g.huvud.b, g.huvud.c, g.huvud.d, g.huvud.e, g.huvud.f); ansikte(c, st); c.restore(); }
  }
  function rita(ctx, st, { kant = 9, skugga = true } = {}) {
    st = { ...NOLL, ...TEXT0, ...st }; const g0 = geometri({ ...st, x: 0, y: 0 });
    const f = F.getContext('2d'), m = MO.getContext('2d'), r = R.getContext('2d');
    for (const c of [f, m, r]) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, F.width, F.height); c.setTransform(1, 0, 0, 1, O, O); }
    lager(f, st, g0, false); lager(m, st, g0, true);
    r.setTransform(1, 0, 0, 1, 0, 0);
    for (let a = 0; a < 360; a += 15) r.drawImage(MO, kant * Math.cos(rad(a)), kant * Math.sin(rad(a)));
    r.drawImage(MO, 0, 0); r.globalCompositeOperation = 'source-in'; r.fillStyle = '#fcfbf7'; r.fillRect(0, 0, R.width, R.height); r.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.translate(st.x - O, st.y - O);
    if (skugga && !window.utanSkugga) { ctx.shadowColor = 'rgba(21,71,63,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; }
    ctx.drawImage(R, 0, 0); ctx.shadowColor = 'transparent'; ctx.drawImage(F, 0, 0); ctx.restore();
  }
  return { rita, lagst, fotter, geometri, B };
}
window.FlygodlaDocka = { ladda, L, NOLL, TEXT0, SVANS, MUNVRA, blanda, UTTRYCK, lagst, fotter, geometri, AXEL, NACKE, KAKLED, OGA, BORT };
})();
