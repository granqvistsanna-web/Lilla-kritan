// 090: uppslaget med stallet, delat av storyboarden (scen.js, grind 5) och scenen (scener/boken/boken.js, grind 6), så att det Sanna godkänner
// ritas på samma ställe i båda (format/kritans-bok.md, "Uppslaget byggs en gång"). 076:s hage (uppslaget.js) utan höstacken, stallet 0,17 åt höger
// med de nedre halvdörrarna öppna, hästen och åsnan i dörrarna, det gamla höet, trågen, traktorn med släpet och höbalen.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall, urklipp, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, KORT as KORTMAPP, byggUppslaget, fotSank } from './uppslaget.js';

export async function byggStallet(scen) {
  const U = await byggUppslaget(scen), { kort } = U;
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o }); stall(k, 1); return k; };
  const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
  const flytta = (k, dx, dz = 0) => { k.m.position.x += dx; k.m.position.z += dz; if (k.flik) { k.flik.position.x += dx; k.flik.position.z += dz; } k.x += dx; };

  // ---- bara hagen (uppslag 4) utan höstacken ----
  const HAGEN = U.UPP[4].filter((k, i) => i !== 7);
  for (const [n, ks] of Object.entries(U.UPP)) { if (+n !== 4) ks.forEach(gom); for (const m of ks.plattor || []) m.visible = false; }
  gom(U.UPP[4][7]);
  for (const k of [U.STALL_1, U.STALLKONT.kontur, U.STALLKONT.detalj, U.LAD_1, U.LAD_2, U.KOJA, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN1,
    ...Object.values(U.DORR1), U.ASNAHUVUD, ...Object.values(U.FIG), U.PINNE, U.PINNKONTUR, U.STANK]) gom(k);
  const DX = 0.17; flytta(U.STALLOPPEN, DX);
  const STALLET = [U.STALLOPPEN];
  const SX = -0.62 + DX, SZ = -0.32, SH = 0.75, SB = SH * 1123 / 765;
  const sx = px => SX - SB / 2 + px / 1123 * SB, sy = py => (765 - py) / 765 * SH;
  const VDX = sx(325), HDX = sx(800), MITT = (VDX + HDX) / 2;

  // ---- stallets insida (Sanna 2026-12-17: "improve bg of stable opening"): mörka plankor, skugga uppifrån, halm på golvet och djupare mörker längst in,
  // ritat med krita på canvas (ojämna streck, korn), ett per dörr med eget frö så att de inte är likadana ----
  function stallInsida(w, h, fro) {
    const c = duk(w, h), q = c.getContext('2d'); let s = fro; const r = () => (s = s * 16807 % 2147483647) / 2147483647, ru = (a, b) => a + (b - a) * r();
    const golv = h * 0.83, U_ = w / 250;   // golvkanten; U_ = en px i stall.png
    const drag = (pts, bredd, farg, alfa, varv = 3) => {   // ett kritstreck: några ojämna drag ovanpå varandra
      q.lineCap = q.lineJoin = 'round'; q.strokeStyle = farg;
      for (let v = 0; v < varv; v++) { q.globalAlpha = alfa * ru(0.5, 1); q.lineWidth = bredd * ru(0.6, 1.1); q.beginPath();
        pts.forEach(([x, y], i) => { const jx = ru(-1, 1) * bredd * 0.35, jy = ru(-1, 1) * bredd * 0.35; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); }
      q.globalAlpha = 1; };
    // plankväggen längst in: fyra lodräta plankor i lite olika brunt
    const n = 4, pb = w / n;
    for (let i = 0; i < n; i++) { q.fillStyle = `hsl(${ru(19, 26)}, ${ru(26, 34)}%, ${ru(19, 24)}%)`; q.fillRect(i * pb, 0, pb + 1, golv); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) {   // ådringen: långa svaga streck längs plankan
      const x = i * pb + ru(0.12, 0.88) * pb, y0 = ru(-0.1, 0.6) * golv, l = ru(0.15, 0.4) * golv, pts = [];
      for (let k = 0; k <= 6; k++) pts.push([x + Math.sin(k * 0.9 + j) * U_ * ru(1, 3), y0 + l * k / 6]);
      drag(pts, U_ * ru(1.2, 2.2), r() < 0.5 ? '#6B4D39' : '#2C1E17', 0.22, 2); }
    for (let i = 1; i < n; i++) { const pts = []; for (let k = 0; k <= 12; k++) pts.push([i * pb + ru(-1.5, 1.5) * U_, golv * k / 12]); drag(pts, U_ * 3.2, '#22160F', 0.85); }   // fogarna
    for (const y of [golv * 0.38]) { q.fillStyle = 'rgba(30,20,14,0.5)'; q.fillRect(0, y, w, U_ * 14);   // en tvärslå
      drag([[0, y], [w * 0.5, y + U_], [w, y - U_]], U_ * 2.6, '#1E140E', 0.7); drag([[0, y + U_ * 14], [w, y + U_ * 15]], U_ * 2.4, '#7A5A42', 0.35); }
    // golvet: mörk jord och trä, ljusare framme där solen faller in genom dörren
    const g0 = q.createLinearGradient(0, golv, 0, h); g0.addColorStop(0, '#3A2A1F'); g0.addColorStop(1, '#6E5236'); q.fillStyle = g0; q.fillRect(0, golv, w, h - golv);
    drag([[0, golv], [w * 0.35, golv + U_ * 1.5], [w * 0.7, golv - U_], [w, golv + U_]], U_ * 3, '#1E140E', 0.8);
    // halmen: strån i gult och guld, flest längs golvkanten och framme, några som lutar mot väggen
    const HALM = ['#D9B25A', '#E8C874', '#C99A42', '#F0D890', '#B8863A', '#A87A34'];
    for (let i = 0; i < 260; i++) {
      const y = golv + (h - golv) * Math.pow(r(), 0.8) - (r() < 0.18 ? ru(0, 0.05) * h : 0), x = ru(-0.05, 1.05) * w, l = ru(10, 28) * U_, a = ru(-0.45, 0.45) + (r() < 0.12 ? -0.9 : 0);
      const ljus = (y - golv) / (h - golv), farg = HALM[(r() * HALM.length) | 0];
      drag([[x, y], [x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5 + ru(-1, 1) * U_], [x + Math.cos(a) * l, y + Math.sin(a) * l]], U_ * ru(1.6, 2.8), farg, 0.45 + 0.45 * ljus, 1); }
    // skuggan uppifrån och mörkret längst in (allt utom golvet framme blir mörkare)
    const g1 = q.createLinearGradient(0, 0, 0, h); g1.addColorStop(0, 'rgba(12,7,4,0.82)'); g1.addColorStop(0.45, 'rgba(12,7,4,0.35)'); g1.addColorStop(0.8, 'rgba(12,7,4,0.1)'); g1.addColorStop(1, 'rgba(12,7,4,0)');
    q.fillStyle = g1; q.fillRect(0, 0, w, h);
    const g2 = q.createRadialGradient(w * 0.5, h * 1.05, h * 0.12, w * 0.5, h * 0.75, h * 0.85); g2.addColorStop(0, 'rgba(10,6,3,0)'); g2.addColorStop(1, 'rgba(10,6,3,0.55)');
    q.fillStyle = g2; q.fillRect(0, 0, w, h);
    for (const [x0, x1] of [[0, w * 0.14], [w, w * 0.86]]) { const g3 = q.createLinearGradient(x0, 0, x1, 0); g3.addColorStop(0, 'rgba(10,6,3,0.55)'); g3.addColorStop(1, 'rgba(10,6,3,0)'); q.fillStyle = g3; q.fillRect(0, 0, w, h); }   // karmens skugga på sidorna
    // kritkornet: små ljusa och mörka prickar över allt
    for (let i = 0; i < w * h / 90; i++) { q.fillStyle = r() < 0.5 ? 'rgba(255,235,200,0.05)' : 'rgba(0,0,0,0.08)'; q.fillRect(ru(0, w), ru(0, h), ru(1, 3) * U_ * 0.5, ru(1, 3) * U_ * 0.5); }
    return c; }

  // ---- djuren i de öppna dörrarna (Sanna 2026-12-17: "i would like to see more of the horse", "polish donkey"): hela djuret ritat i ett kort lika
  // stort som dörrhålet, med stallets insida bakom, så att kroppen försvinner in bakom dörrkarmen. Djurens bilder är 076:s kort ----
  const HBILD = await bild(KORTMAPP + 'hast.png'), ABILD = await bild(KORTMAPP + 'asna.png');
  const DV = [201, 313, 450, 751], DH = [676, 313, 925, 751];   // dörrhålen i stall.png (px)
  const INSIDA = { v: stallInsida((DV[2] - DV[0]) * 4, (DV[3] - DV[1]) * 4, 4711), h: stallInsida((DH[2] - DH[0]) * 4, (DH[3] - DH[1]) * 4, 90210) };
  // im: djuret; D: dörrhålet; hojd: djurets höjd i hålets px; hx: huvudets mitt (0–1 av bilden); mal: var huvudets mitt hamnar i hålet (px); ned, rot: sänker huvudet mot tråget
  function dorrDjur(im, D, hojd, hx, mal, { ned = 0, rot = 0, tom = false, ram = true } = {}) {   // ram: false = bara djuret, genomskinligt runt (scenens rörliga djurkort)
    const k = 4, w = (D[2] - D[0]) * k, h = (D[3] - D[1]) * k, c = duk(w, h), q = c.getContext('2d');
    if (ram) q.drawImage(D === DV ? INSIDA.v : INSIDA.h, 0, 0, w, h); if (tom) return tex(c);
    const hh = hojd * k, hw = hh * im.width / im.height, x0 = mal * k - hx * hw;
    q.save(); q.translate(x0 + hw * 0.2, h + ned * k); q.rotate(rot); q.drawImage(im, -hw * 0.2, -hh, hw, hh); q.restore(); return tex(c); }
  const dorrKort = (map, D) => K(map, sy(D[1]) - sy(D[3]), sx((D[0] + D[2]) / 2), SZ + 0.003, { y: SIDA + sy(D[3]), flik: false });
  const HASTT = { dorr: dorrDjur(HBILD, DV, 428, 0.206, 120), ater: dorrDjur(HBILD, DV, 428, 0.206, 120, { ned: 40, rot: 0.12 }), tom: dorrDjur(HBILD, DV, 0, 0, 0, { tom: true }) };
  const ASNAT = { dorr: dorrDjur(ABILD, DH, 372, 0.25, 118), ater: dorrDjur(ABILD, DH, 372, 0.25, 118, { ned: 36, rot: 0.12 }),
    strack: dorrDjur(ABILD, DH, 430, 0.25, 190, { ned: 30, rot: -0.1 }), tom: dorrDjur(ABILD, DH, 0, 0, 0, { tom: true }) };   // strack: lutar sig ut mot gaffeln
  const HAST = dorrKort(HASTT.dorr, DV), ASNA = dorrKort(ASNAT.dorr, DH);

  // ---- djuren lever (Sanna 2026-12-17: "why is horse and donkey pulsing floating? looks odd. opt for more natural movement"): kroppen och fötterna
  // står still; huvudet är ett eget lager med mjuk mask, vridet kring halsen, med ett öra som vickar, och svansen viftar. Under huvudet och svansen
  // fylls kroppen i med pälsens färg, så att inget hål syns när de rör sig. Masker: ellipser [x, y, rx, ry, vinkel] och vridpunkter p i bildens px
  // (kort/hast.png 825 × 900, kort/asna.png 886 × 900), provade med 5° och 25 px innan de lades in ----
  const DELAR = {
    hast: { kropp: [[420, 560, 320, 170]], farg: [202, 135, 84],
      huvud: { e: [[180, 300, 190, 200], [180, 130, 135, 105], [62, 80, 62, 85, -0.25], [318, 76, 58, 85, 0.3]], p: [320, 440] },
      ora: { e: [[322, 66, 52, 85, 0.3]], p: [300, 150] }, svans: { e: [[745, 420, 85, 115]], p: [665, 335] } },
    asna: { kropp: [[560, 530, 330, 220]], farg: [193, 179, 162],
      huvud: { e: [[210, 400, 198, 222], [210, 220, 90, 80], [85, 130, 72, 140, -0.3], [375, 130, 70, 140, 0.35]], p: [330, 580] },
      ora: { e: [[85, 120, 70, 135, -0.3]], p: [120, 250] }, svans: { e: [[840, 540, 60, 165]], p: [800, 400] } } };
  const OGON = { h: [[126, 252], [245, 253], 22], a: [[155, 357], [287, 358], 26] };   // ögonens mitt och radie i kort/hast.png och kort/asna.png
  function blunda(im, [o1, o2, r]) { const c = duk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0);
    const p = q.getImageData((o1[0] + o2[0]) / 2 | 0, (o1[1] + o2[1]) / 2 | 0, 1, 1).data;   // pälsen mellan ögonen
    for (const [x, y] of [o1, o2]) { q.fillStyle = `rgb(${p[0]},${p[1]},${p[2]})`; q.beginPath(); q.ellipse(x, y, r * 1.35, r * 1.3, 0, 0, 2 * Math.PI); q.fill();
      q.strokeStyle = '#3A2A22'; q.lineWidth = r * 0.32; q.lineCap = 'round'; q.beginPath(); q.arc(x, y - r * 0.55, r, 0.18 * Math.PI, 0.82 * Math.PI); q.stroke(); }
    return c; }
  function mask(W, H, el, blur) { const c = duk(W, H), q = c.getContext('2d'); q.filter = `blur(${blur}px)`; q.fillStyle = '#fff';
    for (const [x, y, rx, ry, a = 0] of el) { q.beginPath(); q.ellipse(x, y, rx, ry, a, 0, 2 * Math.PI); q.fill(); }
    const d = q.getImageData(0, 0, W, H).data, m = new Float32Array(W * H); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] / 255; return m; }
  function lager(im, bl, D) {   // { kropp, huvud: [öppna, blundar], ora, svans }
    const W = im.width, H = im.height, kl = v => v < 0 ? 0 : v > 1 ? 1 : v, hard = m => kl((m - 0.3) / 0.3), mjukt = m => kl(2 * m);
    const las = i => { const c = duk(W, H), q = c.getContext('2d'); q.drawImage(i, 0, 0); return [c, q, q.getImageData(0, 0, W, H)]; };
    const mH = mask(W, H, D.huvud.e, 8), mO = mask(W, H, D.ora.e, 6), mS = mask(W, H, D.svans.e, 8), mZ = mask(W, H, D.kropp, 30);
    const [kc, kq, kd] = las(im), p = kd.data, F = D.farg;
    for (let i = 0; i < W * H; i++) for (const a of [hard(mH[i]), hard(mS[i])]) if (a > 0) { const z = mZ[i]; for (let j = 0; j < 3; j++) p[i * 4 + j] += (F[j] - p[i * 4 + j]) * a * z; p[i * 4 + 3] *= 1 - a * (1 - z); }
    kq.putImageData(kd, 0, 0);
    const del = (i, f) => { const [c, q, d] = las(i); for (let k = 0; k < W * H; k++) d.data[k * 4 + 3] *= f(k); q.putImageData(d, 0, 0); return c; };
    return { kropp: kc, huvud: [im, bl].map(i => del(i, k => mjukt(mH[k]) * (1 - hard(mO[k])))), ora: del(im, k => mjukt(mO[k])), svans: del(im, k => mjukt(mS[k])) }; }
  const LAGER = { hast: lager(HBILD, blunda(HBILD, OGON.h), DELAR.hast), asna: lager(ABILD, blunda(ABILD, OGON.a), DELAR.asna) };
  // p: { hr: huvudets vridning (rad), hx, hy: huvudets flytt (px), hs: huvudets höjd (1 = som bilden), or: örat (rad), sv: svansen (rad) }; b: 1 = blundar
  function ritaDjur(q, n, b, p = {}) {
    const L = LAGER[n], D = DELAR[n], vrid = (P, a, f) => { q.save(); q.translate(P[0], P[1]); q.rotate(a); q.translate(-P[0], -P[1]); f(); q.restore(); };
    q.drawImage(L.kropp, 0, 0); vrid(D.svans.p, p.sv || 0, () => q.drawImage(L.svans, 0, 0));
    q.save(); q.translate(p.hx || 0, p.hy || 0); const P = D.huvud.p; q.translate(P[0], P[1]); q.rotate(p.hr || 0); q.scale(1, p.hs || 1); q.translate(-P[0], -P[1]);
    q.drawImage(L.huvud[b], 0, 0); vrid(D.ora.p, p.or || 0, () => q.drawImage(L.ora, 0, 0)); q.restore(); }
  // i dörren: [hojd, hx, mal, ned, rot] som dorrDjur; åsnans 'strack' lutar sig ut mot gaffeln, boken.js tonar mellan lägena
  const DORRP = { hast: [428, 0.206, 120, 0, 0], asna: [372, 0.25, 118, 0, 0], strack: [430, 0.25, 190, 30, -0.1] };
  const KD = 3, DUK = { hast: duk((DV[2] - DV[0]) * KD, (DV[3] - DV[1]) * KD), asna: duk((DH[2] - DH[0]) * KD, (DH[3] - DH[1]) * KD), hastUte: duk(HBILD.width, HBILD.height), asnaUte: duk(ABILD.width, ABILD.height) };
  const DTEX = Object.fromEntries(Object.entries(DUK).map(([n, c]) => [n, tex(c)]));
  function ritaDorr(n, b, p, [hojd, hx, mal, ned, rot] = DORRP[n]) {
    const c = DUK[n], q = c.getContext('2d'), im = LAGER[n].kropp, hh = hojd * KD, hw = hh * im.width / im.height, x0 = mal * KD - hx * hw;
    q.clearRect(0, 0, c.width, c.height); q.save(); q.translate(x0 + hw * 0.2, c.height + ned * KD); q.rotate(rot); q.scale(hw / im.width, hh / im.height); q.translate(-0.2 * im.width, -im.height);
    ritaDjur(q, n, b, p); q.restore(); DTEX[n].needsUpdate = true; }
  function ritaUte(n, b, p) { const c = DUK[n + 'Ute'], q = c.getContext('2d'); q.clearRect(0, 0, c.width, c.height); ritaDjur(q, n, b, p); DTEX[n + 'Ute'].needsUpdate = true; }
  for (const n of ['hast', 'asna']) { ritaDorr(n, 0, {}); ritaUte(n, 0, {}); }
  const djurKort = (map, D) => { const k = K(map, sy(D[1]) - sy(D[3]), sx((D[0] + D[2]) / 2), SZ + 0.0042, { y: SIDA + sy(D[3]), flik: false }); k.m.visible = false; return k; };
  const HASTD = djurKort(DTEX.hast, DV), ASNAD = djurKort(DTEX.asna, DH);

  // ---- luckorna (Sanna 2026-12-17: "add reveal with luckor opening"): stallets halvdörrar är stängda tills djuret visas och svänger då upp på sina
  // gångjärn, utåt mot kameran och nästan in mot väggen (LUCKA_OPPEN), så att de inte når leoparden, djuren ute eller tråget. Kortet vrids kring
  // gångjärnet (geometrin flyttad dit), insidan av luckan är samma trä, lite mörkare ----
  const LUCKOR = Object.entries(U.DORR).map(([d, k]) => { flytta(k, DX); const g = k.gang + DX - k.m.position.x;
    k.m.geometry.translate(-g, d[1] === 'o' ? -0.006 : 0, d[1] === 'o' ? 0.0008 : 0); if (d[1] === 'o') { const G = k.m.geometry; G.computeBoundingBox(); const b = G.boundingBox, hh = b.max.y - b.min.y; G.translate(0, -b.min.y, 0); G.scale(1, (hh + 0.021) / hh, 1); G.translate(0, b.min.y, 0); }   // övre luckan 2 cm högre: ingen svart kant upptill
    k.m.position.x += g; k.x += g; k.sida = Math.sign(g); k.dorr = d;   // övre halvan når 6 mm ner över den nedre: ingen glipa
    const b = urklipp(k.m.material.map); b.side = 1; b.color?.set('#A88E7A'); k.m.children[0].material = b; return k; });   // 1 = THREE.BackSide
  const LUCKA_OPPEN = 155 * Math.PI / 180;
  const luckor = (v, h) => { for (const k of LUCKOR) k.m.rotation.y = k.sida * LUCKA_OPPEN * (k.dorr[0] === 'v' ? v : h); };   // 0 = stängd, 1 = öppen
  // ett tråg ute i hagen, inte ett vid varje dörr (Sanna 2026-12-17: "maybe there can be one food place outside", "and not two in front of each door").
  // Djuren kliver ut och äter där bredvid varandra ("maybe horse kan step outside and eat some hay"): hästens mule över trågets vänstra del, åsnans över den högra
  const TRX = MITT, TRZ = SZ + 0.26, TRB = 0.36, [TRAG, TRAGHO] = [await lad(P + 'trag.png'), await lad(P + 'tragho.png')];
  const TRAGET = { tom: K(TRAG, TRB * TRAG.image.height / TRAG.image.width, TRX, TRZ), full: K(TRAGHO, 1.3 * TRB * TRAG.image.height / TRAG.image.width, TRX, TRZ) };
  const UTEZ = TRZ - 0.12, HASTUTE = K(DTEX.hastUte, 0.4, TRX - 0.1 + 0.294 * 0.4 * HBILD.width / HBILD.height, UTEZ, { flik: false });
  const ASNAUTE = K(DTEX.asnaUte, 0.36, TRX + 0.1 + 0.25 * 0.36 * ABILD.width / ABILD.height, UTEZ + 0.01, { flik: false });
  const BAJSX = HASTUTE.x + 0.21 - 0.5, BAJSZ = UTEZ + 0.05;   // bakom hästen när den står ute (rad 20b); 0,5 åt vänster med hästen (feedback 1:40)
  const BAJS = K(await lad(RQ + 'bajshog/cut/bajshog.png'), 0.075, BAJSX, BAJSZ, { flik: false });   // tagning 1, vald av Sanna 2026-12-17
  const djuren = s => {   // s.hast, s.asna: 0 | 1 (i dörren) | 'ute' (vid tråget), åsnan också 'strack'; s.ater: mulen ner i tråget
    HAST.m.material.map = HASTT[s.hast === 1 ? (s.ater ? 'ater' : 'dorr') : 'tom']; ASNA.m.material.map = ASNAT[s.asna === 'strack' ? 'strack' : s.asna === 1 ? (s.ater ? 'ater' : 'dorr') : 'tom'];
    for (const [k, ute] of [[HASTUTE, s.hast === 'ute'], [ASNAUTE, s.asna === 'ute']]) k.m.visible = ute;   // kortet står still; i scenen doppar de mulen i höet (boken.js)
    luckor(+!!s.hast, +!!s.asna); };   // luckan är öppen när djuret har visats

  // ---- höet ----
  async function ho(gammalt, platt = 1) { const i = await bild(P + 'hostack.png'), c = duk(i.width, Math.round(i.height * platt)), q = c.getContext('2d');
    if (gammalt) q.filter = 'saturate(0.22) brightness(0.86) sepia(0.12)'; q.drawImage(i, 0, 0, i.width, c.height); return tex(c); }
  const GAMMALT = await ho(true, 0.55), NYTT = await ho(false, 0.62);   // NYTT: höet leoparden lägger på marken till djuren (rad 27, inget tråg)
  const HX = -0.2, HZ = -0.035,   // framför trågets djup (TRZ −0,06), annars blinkar de mot varandra (Sanna 2026-12-17)
    HOG = K(GAMMALT, 0.16, HX, HZ, { sank: 0.02 });   // 0,13 → 0,16: större hög (feedback 0:31)
  const TIPPHO = K(GAMMALT, 0.12, 1.0, -0.55, { y: SIDA + 0.42, flik: false });   // tipp: höet flyger upp bakom kullen till höger

  // ---- traktorn och släpet: dragstången slutar bakom bakhjulet (px 250, 786 i traktorns 1024-ruta; Sanna 2026-12-17 "connect cart better with tractor") ----
  // Sanna 2026-12-17: "need to polish how cart and tractor are atttached and wheels are aligned". Traktorns hjul (mörka däckets underkant px 878 i
  // traktor-fram.png) står nu på marken som släpets (fotSank), förut svävade de 0,03 över; dragstången når ett kopplingsjärn bakom bakhjulet
  // Sanna 2026-12-17 (feedback 0:25): större traktor (0,5 → 0,64; leoparden sitter i skala 1 i sätet, som förut i förhållande till traktorn), puffar ur
  // avgasröret och hjul som snurrar (boken.js). Taket (framsidans px över y 300) är ett eget kort bakom leoparden, som i 082, så att hon kan kliva rakt upp
  const T = '/assets/rekvisita/traktor-gron-v2/cut/', TH = 0.64, TX = 0.72, TZ = 0.1, TSANK = (1024 - 878) / 1024 + 0.003;
  const delY = (i, a, b) => { const c = duk(1024, 1024); c.getContext('2d').drawImage(i, 0, a, 1024, b - a, 0, a, 1024, b - a); return tex(c); };
  const tk = async (f, a = 0, b = 1024, flik = false) => { const k = kort(delY(await bild(T + f), a, b), TH, TX, TZ, { y: SIDA - TSANK * TH, flik }); stall(k, 1); return k; };
  const TBAK = await tk('traktor-bak.png', 0, 1024, true), TTAK = await tk('traktor-fram.png', 0, 300), TFRAM = await tk('traktor-fram.png', 300, 1024);
  flytta(TTAK, 0, 0.001); flytta(TFRAM, 0, 0.006);   // leoparden sitter på TZ + 0,003
  // hjulen: egna kort med klackar och bultar (082:s hjulC), barn till traktorns framsida och släpet, så att de fälls med korten; boken.js vrider dem
  const hjulC = (i, r) => { const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.translate(i.width / 2, i.height / 2);
    x.fillStyle = 'rgba(61,59,58,.75)'; for (let j = 0; j < 16; j++) { const v = j * Math.PI / 8; x.beginPath(); for (const [q, d] of [[0.8, -0.09], [0.955, -0.04], [0.955, 0.14], [0.8, 0.09]]) x.lineTo(q * r * Math.cos(v + d), q * r * Math.sin(v + d)); x.fill(); }
    const nav = r * 0.4; x.fillStyle = '#8E8E8A'; for (let j = 0; j < 5; j++) { const v = j * 2 * Math.PI / 5; x.beginPath(); x.arc(0.58 * nav * Math.cos(v), 0.58 * nav * Math.sin(v), nav * 0.12, 0, 7); x.fill(); } x.beginPath(); x.arc(0, 0, nav * 0.24, 0, 7); x.fill(); return c; };
  const klippR = (i, cx, cy, r) => { const c = duk(2 * r + 4, 2 * r + 4); c.getContext('2d').drawImage(i, r + 2 - cx, r + 2 - cy); return c; };
  const HJUL = [], hjulPa = (k, c, r, lx, ly, skala) => { const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(c.width * skala, c.height * skala), urklipp(map));
    m.customDepthMaterial = djup(map); m.castShadow = true; m.position.set(lx, ly, 0.0012); k.m.add(m); HJUL.push({ m, r: r * skala }); };
  for (const [n, cx, cy, r] of [['hjul-bak', 290.9, 690.5, 186.5], ['hjul-fram', 800.8, 753.9, 119.1]])
    hjulPa(TFRAM, hjulC(klippR(await bild(T + n + '.png'), cx, cy, Math.ceil(r) + 14), r), r, (cx / 1024 - 0.5) * TH, (1024 - cy) / 1024 * TH, TH / 1024);
  const tY = py => SIDA - TSANK * TH + (1024 - py) / 1024 * TH, tXp = px => TX - TH / 2 + px / 1024 * TH;
  // kopplingsjärnet: en kort grå stång ut bakom bakhjulet (vänsterkant px 105) i dragstångens höjd, med en ögla där dragstångens spets (slap.png
  // px 1760, 445) sitter; kortet står mellan traktorns bak- och framkort, så att bakhjulet täcker dess fäste
  const SLAPI = await lad(RQ + 'slap-rott/cut/slap.png'), SLAPH = 0.17, SLAPB = SLAPH * 1772 / 806, KROK = 70;   // KROK: öglans plats i traktorns px
  const DRAGY = SIDA - fotSank(SLAPI.image) * SLAPH + (806 - 445) / 806 * SLAPH;   // dragstångens höjd i världen
  const SLAP = K(SLAPI, SLAPH, tXp(KROK) - (1760 / 1772 - 0.5) * SLAPB, TZ - 0.004);
  const JARN = (() => { const w = 520, h = 96, c = duk(w, h), q = c.getContext('2d'), my = h / 2;
    const stang = (f, b) => { q.strokeStyle = f; q.lineWidth = b; q.lineCap = 'round'; q.beginPath(); q.moveTo(70, my + 2); q.lineTo(w - 20, my - 2); q.stroke(); };
    const ogla = (f, b) => { q.strokeStyle = f; q.lineWidth = b; q.beginPath(); q.ellipse(46, my, 26, 30, 0, 0, 2 * Math.PI); q.stroke(); };
    stang('#F7F1E6', 52); ogla('#F7F1E6', 30);   // vita kanten som på korten
    stang('#3E3E3C', 34); stang('#5E5E5A', 22); ogla('#3E3E3C', 16);
    q.strokeStyle = 'rgba(255,255,255,0.18)'; q.lineWidth = 5; q.beginPath(); q.moveTo(90, my - 6); q.lineTo(w - 40, my - 9); q.stroke();   // kritans ljusa drag
    const k = kort(tex(c), 0.026, (tXp(KROK - 24) + tXp(KROK - 24 + w / h * 0.026 / TH * 1024)) / 2, TZ + 0.002, { y: DRAGY - 0.013, flik: false }); stall(k, 1); return k; })();
  const LASS = [1, 2, 3].map(n => K(GAMMALT, 0.05 + 0.03 * n, SLAP.x - 0.02, SLAP.z - 0.002, { y: SIDA + 0.115, flik: false }));
  { const SR = await (await fetch(RQ + 'slap-rott/slap-rott-rigg.json')).json(), [SW_, SH_] = SR.storlek, hi = await bild(RQ + 'slap-rott/cut/slap-hjul.png');
    for (const [cx, cy, r] of SR.hjul) hjulPa(SLAP, hjulC(hi, r), r, (cx / SW_ - 0.5) * SLAPB, (SH_ - cy) / SH_ * SLAPH, SLAPH / SH_ * 1.0); }
  const FORDON = [TBAK, TTAK, JARN, TFRAM, SLAP];
  ['traktor-bak', 'traktor-tak', 'jarn', 'traktor-fram', 'slap'].forEach((n, i) => { FORDON[i].m.name = n; }); HJUL.forEach((h, i) => { h.m.name = 'hjul-' + i; });   // namn i kontrollen (qa-3d)

  // ---- höbalen (kritans andra teckning) ----
  const BX = MITT + 0.36, BZ = SZ + 0.3, HOBAL = K(await lad(P + 'halmbal.png'), 0.17, BX, BZ);

  // ---- vyerna: [kamerans plats, målet, fov]; x = leopardens plats ----
  const VY = {
    hel: () => [v3(-0.05, 0.5, 1.95), v3(-0.05, 0.33, -0.1), 33],
    ut: () => [v3(-0.05, 0.62, 2.4), v3(-0.05, 0.36, -0.25), 30],
    stall: () => [v3(MITT, 0.46, 1.35), v3(MITT, 0.32, SZ), 31],
    hast: () => [v3(VDX + 0.04, 0.33, 0.95), v3(VDX + 0.04, 0.23, SZ), 30],
    asna: () => [v3(HDX + 0.03, 0.33, 0.95), v3(HDX + 0.03, 0.23, SZ), 30],
    traktor: () => [v3(TX - 0.22, 0.4, 1.32), v3(TX - 0.22, 0.29, 0.05), 31],   // större traktor (feedback 0:25); −0,14 → −0,22: bokens kant och rummet syntes till höger
    ho: () => [v3(HX, 0.28, 0.72), v3(HX, 0.17, -0.12), 30],
    ho2: () => [v3(-0.42, 0.38, 1.1), v3(-0.42, 0.26, -0.15), 31],
    halv: x => [v3(x, 0.3, 0.95), v3(x, 0.22, 0.1), 30],
    nara: x => [v3(x, 0.33, 0.68), v3(x, 0.3, 0.13), 28],   // 3 cm högre: hattens topp var kapad (format/bildutsnitt.md)
    ritar: () => [v3(0.04, 0.36, 1.1), v3(0.04, 0.25, -0.02), 31],
    lyft: () => [v3(0.07, 0.36, 1.1), v3(0.07, 0.24, -0.05), 31],   // närmare (Sanna 2026-12-17), högen, leoparden och släpet i bild
    lyft2: () => [v3(-0.12, 0.38, 1.35), v3(-0.12, 0.24, -0.1), 31],   // rad 20d: bajset till vänster och släpet till höger, båda i bild (feedback 1:50)
    asna2: () => [v3(HDX + 0.08, 0.34, 0.85), v3(HDX + 0.08, 0.25, -0.1), 30],
    slap: () => [v3(SLAP.x, 0.3, 0.72), v3(SLAP.x, 0.2, 0.08), 30],
    slap2: () => [v3(0.12, 0.34, 1.0), v3(0.12, 0.22, 0.05), 30],
    dorrar: () => [v3(MITT, 0.38, 1.15), v3(MITT, 0.25, -0.15), 31],
    ater: () => [v3(TRX - 0.05, 0.32, 1.0), v3(TRX - 0.05, 0.2, UTEZ), 31],   // hästen står längre till vänster (feedback 1:40)
    bajs: () => [v3(-0.4, 0.36, 1.05), v3(-0.4, 0.21, UTEZ), 31],   // rad 20b: hästens dörr till vänster, bajset och hästen till höger (boken.js)
    hobal: () => [v3(BX + 0.24, 0.36, 1.1), v3(BX + 0.24, 0.22, 0.0), 30],   // balen till vänster och hela leoparden (0,38) till höger
  };
  return { U, K, flytta, HAGEN, STALLET, SX, SZ, sx, sy, VDX, HDX, MITT, HAST, ASNA, HASTT, ASNAT, HASTD, ASNAD, DORRP, ritaDorr, ritaUte, DUK, DTEX, KD, LUCKOR, luckor, HASTUTE, ASNAUTE, djuren, GAMMALT, NYTT, HX, HZ, HOG, TRAGET, TRX, TRZ, UTEZ, BAJSX, BAJSZ, BAJS, TIPPHO,
    TH, TX, TZ, TSANK, tY, tXp, TBAK, TTAK, TFRAM, HJUL, SLAP, LASS, FORDON, BX, BZ, HOBAL, VY };
}
