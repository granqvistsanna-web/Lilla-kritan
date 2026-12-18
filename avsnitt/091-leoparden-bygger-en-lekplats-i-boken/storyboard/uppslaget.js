// 091: uppslaget, byggt en gång för storyboarden (grind 5) och scenen (grind 6). Bondgårdens uppslag 1 ur 075 utan ladugård och traktor,
// staketet längs hela baksidan (som grind2/boken.js, stillbilderna Sanna godkände 2026-12-17). byggLekplatsen(SC) → korten, fordonen och vyerna.
// Fordonen läggs ihop ur sina delar (assets/rekvisita/<f>/<f>-rigg.json, verktyg/klipp_fordon.py) i radens pose, på en fast duk per fordon,
// med ögon och glad mun i kod (format/regler.md) i fönstret. Rutschkanan är v2 (097, tagning 3): stegen till höger, kanan ner till vänster i sandlådan.
// Grind 6 (Sanna 2026-12-17 "look at lekplats scene with mouse and elephant", "make it more visually stunning"): 097:s lekplats – vita staketet v2,
// träden bakom staketet, skuggträdet, blommor och en grästuva i förgrunden och solen med ansikte. Gungställningen och leksakerna är inte med (fordonen står vid staketet).
import * as THREE from 'three';
import { duk, tex, trim, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall, kontur, urklipp, djup, mat } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';
import { solAnsikte } from '/avsnitt/097-motsatser-i-boken-2/storyboard/uppslaget.js';
const P = '/produktion/three-rum/popupbok/bilder/', RV2 = RQ + 'rutschkana-gul-v2/cut/rutschkana-gul-v2';

// ---- platserna [x, z, höjd] ----
export const SL = [-0.5, 0.1, 0.15];          // sandlådan (och gropen); längre från rutschkanan, hunden står i luckan (Sanna 2026-12-18 0:30 "more space between sandlåda and rutschkana")
export const RK = [0.24, 0.08, 0.31];         // rutschkanan v2 på ritningen: stegen till höger; större och längre från sandlådan (Sanna 2026-12-18 "make rutchkana bigger", "more space between")
// rutschkanans punkter (x från kortets mitt, y över sidan): räckets topp där kroken håller, plattformen, stegens fot och kanan uppifrån och ner (v2-bildens px)
const RPX = ([px, py]) => [(px / 1863 - 0.5) * RK[2] * 1863 / 1158, (1 - py / 1158) * RK[2]];
export const RACKE = RPX([1570, 60]), PLATTFORM = RPX([1590, 250]), STEGE = RPX([1590, 1158]), KANAN = [[1300, 230], [1100, 320], [900, 560], [700, 860], [450, 1010], [120, 1040]].map(RPX);
export const RV = [0.66, 0.2];                // rutschkanan väntar på gräset till höger
export const HOGX = SL[0], HOGZ = -0.08;       // jordhögen bakom gropen
export const PX = 0.345 / 1130;               // världsenheter per px i fordonens 2048-filer (15 % större, Sanna 2026-12-18 "make fordon a bit larger")
// vid staketet: grävskopan längst till vänster och gaffeltrucken bredvid, så att gaffeltrucken kör in framför grävskopan utan att stå i den och syns bredvid sandlådan
export const STAKETPLATS = { gravskopa: [-1.15, -0.22], gaffeltruck: [-0.74, -0.25], tippbil: [-0.04, -0.21], kran: [0.82, -0.2] };
export const POSE0 = { gravskopa: { arm: 0, skopa: 0 }, gaffeltruck: { gafflar: 0 }, tippbil: { flak: 0 }, kran: { bom: 0, ned: 0 } };
// gaffeltruckens gafflar: överkanten 223 px över marken i vila, längst ner 154 px lägre (gafflarnas underkant mot marken)
export const GAFFEL = { topp: 223, ner: 154 };
// fönstret (krämvitt bakom karossen), ögonen och munnen, i 2048-filens px
const ANSIKTE = {
  gravskopa: { fonster: [500, 670, 835, 965], ogon: [[630, 805], [735, 805]], mun: [682, 1058] },
  tippbil: { fonster: [1255, 790, 1505, 990], ogon: [[1338, 885], [1428, 885]], mun: [1388, 1052] },
  kran: { fonster: null, ogon: [[1302, 1080], [1398, 1080]], mun: [1350, 1290] },
  gaffeltruck: { fonster: null, ogon: [[812, 850], [912, 850]], mun: [862, 958] },   // fönstret är krämvitt i bilden (661–1059, 690–1011)
};
const PAD = 900, DW = 2048 + 2 * PAD, DH = 2048 + PAD;
const vridP = (p, c, a) => { const r = -a * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };

export async function byggLekplatsen(SC) {
  const { scen } = SC, n0 = scen.children.length, U = await byggUppslaget(scen, { farg: '#E3A92B', figur: (await bild(RV2 + '.png')) }), { kort, platt } = U;
  for (const r of [SC.R, SC.renderer]) if (r) r.localClippingEnabled = true;
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h }); stall(k, 1); return k; };
  const av = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
  U.satt(2);
  for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) av(k);
  for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 1 ? stall(k, 1) : av(k); for (const m of ks.plattor || []) m.visible = false; }
  const [LADA, FALT, ST1, ST2, TRAD1, TRAD2, TRAKTOR, HALMBAL, HINK] = U.UPP[1];
  for (const k of [LADA, TRAD2, TRAKTOR, HALMBAL, HINK, U.UPP[1][9]]) av(k);
  U.UPP[1].slice(10).forEach(av);
  av(ST1); av(ST2); av(FALT); av(TRAD1);
  // 097:s lekplats: det vita staketet v2 i ett kort, träden bakom staketet (rötterna i gräset), skuggträdet till höger bakom rutschkanan,
  // blommor och en grästuva i förgrunden långt från figurerna
  const [TV1, TV2, TV3, STV] = await Promise.all([P + 'trad-var-1.png', P + 'trad-var-2.png', P + 'trad-var-3.png', RQ + 'staket-v2/cut/staket-v2-vit.png'].map(lad));
  const trad = (m, h, x, z) => K(m, h, x, z, { sank: fotSank(m.image) + 0.05 });
  const STAKET = [K(STV, 0.14, 0.05, -0.31)];
  // två träd borttagna (Sanna 2026-12-18 "remove 2 trees from scene"): skuggträdet bakom rutschkanan och det lilla trädet bakom sandlådan
  const TRAD = [trad(TV1, 0.8, -1.02, -0.44), trad(TV2, 0.74, 1.08, -0.46), trad(TV3, 0.56, 0.78, -0.56)];
  const LEK = [];
  // förgrunden: samma vita blomma och samma grästuva överallt (Sanna 2026-12-18 "all same white flower + grass fg assets")
  const VITB = await lad(RQ + 'blomgrupper/cut/flack-vit.png'), TUVA = await lad(RQ + 'grastuvor/cut/tuva-bred.png');
  for (const [m, h, x, z] of [[VITB, 0.07, -0.78, 0.5], [TUVA, 0.055, -0.62, 0.56], [VITB, 0.06, -0.34, 0.66], [VITB, 0.07, 0.74, 0.52], [TUVA, 0.06, 0.6, 0.58], [VITB, 0.06, 1.05, 0.44], [TUVA, 0.05, -1.08, 0.42]]) LEK.push(K(m, h, x, z));
  const SOL = U.SOLMOLN.at(-1); SOL.material.map = tex(trim(solAnsikte(await bild(P + 'sol-bok.png')))); SOL.material.needsUpdate = true;
  const GARD = [...TRAD, ...LEK, ...STAKET];   // det som syns på uppslaget

  // ---- fordonen: en fast duk per fordon, ritas om i radens pose ----
  const FORDON = {};
  for (const namn of ['gravskopa', 'gaffeltruck', 'tippbil', 'kran']) {
    const mapp = `${RQ}${namn}/`, rigg = await (await fetch(`${mapp}${namn}-rigg.json`)).json(), I = {};
    for (const f of [rigg.fil_kaross, ...Object.values(rigg.delar).map(d => d.fil), ...rigg.hjul.map(h => h.fil)]) I[f] = await bild(mapp + f);
    const c = duk(DW, DH), q = c.getContext('2d'), map = tex(c), h = DH * PX;
    const fot = Math.max(...rigg.hjul.map(w => w.cy + w.r)) + rigg.kant_px;   // hjulens underkant (px)
    const k = kort(map, h, 0, 0, { flik: false, y: SIDA - (2048 - fot) * PX });
    stall(k, 1);
    const plan = new THREE.Plane(v3(1, 0, 0), 0); k.m.material.clippingPlanes = [];
    const lagg = (im, v, a, dit = v) => { q.save(); q.translate(dit[0] + PAD, dit[1] + PAD); q.rotate(-a * Math.PI / 180); q.drawImage(im, -v[0], -v[1]); q.restore(); };
    const D = rigg.delar, A = ANSIKTE[namn];
    function rita(pose) {
      q.clearRect(0, 0, DW, DH);
      if (A.fonster) { const [x0, y0, x1, y1] = A.fonster; q.fillStyle = '#FBF3E1'; q.fillRect(x0 + PAD, y0 + PAD, x1 - x0, y1 - y0); }
      q.drawImage(I[rigg.fil_kaross], PAD, PAD);
      // ansiktet: ögon med glans, rosa kinder, glad mun
      q.fillStyle = 'rgba(246,128,160,0.55)'; for (const s of [-1, 1]) { q.beginPath(); q.ellipse(A.mun[0] + s * 92, A.mun[1] - 28, 30, 16, 0, 0, 7); q.fill(); }
      for (const [x, y] of A.ogon) { if (pose.blunda) { q.strokeStyle = '#2a1d1a'; q.lineWidth = 11; q.lineCap = 'round'; q.beginPath(); q.arc(x + PAD, y + PAD - 12, 22, 0.2 * Math.PI, 0.8 * Math.PI); q.stroke(); continue; }   // blink
        q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x + PAD, y + PAD, 24, 30, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x + PAD - 8, y + PAD - 13, 8, 0, 7); q.fill(); }
      q.strokeStyle = '#3A2414'; q.lineWidth = 13; q.lineCap = 'round'; q.beginPath(); q.arc(A.mun[0] + PAD, A.mun[1] + PAD - 26, 42, 0.22 * Math.PI, 0.78 * Math.PI); q.stroke();
      if (namn === 'gravskopa') { const a = pose.arm, s = pose.skopa, sv = vridP(D.skopa.vrid, D.arm.vrid, a); lagg(I[D.arm.fil], D.arm.vrid, a); lagg(I[D.skopa.fil], D.skopa.vrid, a + s, sv);
        // jorden i skopan (Sanna 2026-12-18 1:04 "the animations need work"): en brun kulle i skopans öppning som följer skopan, och smulor som faller när den tömmer
        const jp = (p) => { const v = vridP(p, D.skopa.vrid, a + s); return [v[0] - D.skopa.vrid[0] + sv[0] + PAD, v[1] - D.skopa.vrid[1] + sv[1] + PAD]; };
        if (pose.jord > 0.02) { const [x, y] = jp([1500, 1120]), k = pose.jord; q.save(); q.translate(x, y); q.rotate(-(a + s) * Math.PI / 180);
          q.fillStyle = '#FFFDF6'; q.beginPath(); q.ellipse(0, 0, 112 * k + 14, 92 * k + 14, 0, 0, 7); q.fill(); q.fillStyle = '#7A4E2E'; q.beginPath(); q.ellipse(0, 0, 112 * k, 92 * k, 0, 0, 7); q.fill();
          q.fillStyle = '#946240'; q.beginPath(); q.ellipse(-30 * k, -32 * k, 44 * k, 24 * k, -0.4, 0, 7); q.fill(); q.restore(); }
        if (pose.smulor != null && pose.smulor < 1) { const u = pose.smulor, [x0, y0] = jp([1480, 1180]);
          for (let i = 0; i < 9; i++) { const d = (i * 0.07) % 0.35, w = Math.max(0, u - d) / (1 - d); if (w <= 0 || w >= 1) continue; const r = 18 + (i * 7) % 16;
            q.fillStyle = i % 3 ? '#7A4E2E' : '#946240'; q.globalAlpha = 1 - w * w; q.beginPath(); q.arc(x0 + (i - 4) * 26 + 40 * w * ((i % 2) - 0.5), y0 + 900 * w * w + 40 * w, r, 0, 7); q.fill(); } q.globalAlpha = 1; } }
      if (namn === 'gaffeltruck') lagg(I[D.gafflar.fil], D.gafflar.vrid, 0, [D.gafflar.vrid[0], D.gafflar.vrid[1] - (pose.gafflar || 0)]);   // gafflar: px uppåt längs masten
      if (namn === 'tippbil') {
        const fv = D.flak.vrid, a = pose.flak;
        if (a > 0.5) { const fast = [fv[0] + 640, fv[1] + 40], under = vridP([fv[0] + 600, fv[1] - 60], fv, a); q.strokeStyle = '#5a5a58'; q.lineWidth = 40; q.beginPath(); q.moveTo(fast[0] + PAD, fast[1] + PAD); q.lineTo(under[0] + PAD, under[1] + PAD); q.stroke(); }
        if (pose.sand > 0.02) {   // sanden rinner ur flakets bakkant i en stråle (bredare när den rinner som mest) ner i ramen, med korn som faller (pose.tid)
          const kant = vridP([fv[0] - 20, fv[1] - 260], fv, a), k = pose.sand, X = kant[0] + PAD, Y = kant[1] + PAD, B = fot + PAD - 30, w = 250 * k;
          q.fillStyle = '#E8C77E'; q.beginPath(); q.moveTo(X + 20, Y); q.quadraticCurveTo(X - 120, Y + 200, X - 80 - 0.2 * w, B); q.lineTo(X - 80 - w, B); q.quadraticCurveTo(X - 40 - 0.6 * w, Y + 120, X - 40, Y - 40); q.fill();
          q.fillStyle = '#F2D69A'; q.beginPath(); q.moveTo(X + 4, Y - 10); q.quadraticCurveTo(X - 90, Y + 190, X - 90 - 0.3 * w, B); q.lineTo(X - 90 - 0.45 * w, B); q.quadraticCurveTo(X - 40 - 0.3 * w, Y + 120, X - 26, Y - 26); q.fill();
          for (let i = 0; i < 14; i++) { const f = ((pose.tid || 0) * 1.7 + i / 14) % 1, x = X - 30 - (i % 4) * 0.28 * w - 140 * f, y = Y + f * (B - Y);
            q.fillStyle = i % 3 ? '#D9B66A' : '#F2D69A'; q.globalAlpha = k; q.beginPath(); q.arc(x, y, 10 + (i % 3) * 5, 0, 7); q.fill(); } q.globalAlpha = 1; }
        lagg(I[D.flak.fil], fv, a);
      }
      if (namn === 'kran') {
        const a = pose.bom, topp = vridP(rigg.rep.fran, D.bom.vrid, a), krok = [topp[0], topp[1] + (D.krok.vrid[1] - rigg.rep.fran[1]) + pose.ned];
        lagg(I[D.bom.fil], D.bom.vrid, a);
        q.strokeStyle = rigg.rep.farg; q.lineWidth = rigg.rep.bredd; q.lineCap = 'round'; q.beginPath(); q.moveTo(topp[0] + PAD, topp[1] + PAD); q.lineTo(krok[0] + PAD, krok[1] + PAD + 12); q.stroke();
        lagg(I[D.krok.fil], D.krok.vrid, 0, krok);
      }
      for (const w of rigg.hjul) { q.save(); q.translate(w.cx + PAD, w.cy + PAD); q.rotate(pose.hjul || 0); q.drawImage(I[w.fil], -w.cx, -w.cy); q.restore(); }   // hjulen rullar: pose.hjul = sträckan / radien
      map.needsUpdate = true;
    }
    // världens punkt för en px i filen, när fordonet står i x
    const varld = (x, [px, py]) => [x + (px - 1024) * PX, SIDA + (fot - py) * PX];
    // krokens underkant (kranen): x, y i världen
    const krok = (x, pose) => { const t = vridP(rigg.rep.fran, D.bom.vrid, pose.bom); return varld(x, [t[0], t[1] + (D.krok.vrid[1] - rigg.rep.fran[1]) + pose.ned + 110]); };
    function satt(o) {   // o = null (borta) eller { x, z, pose, kant: 'v' | 'h' }
      k.m.visible = !!o; if (!o) return;
      rita({ ...POSE0[namn], ...o.pose }); k.m.position.x = o.x; k.m.position.z = o.z; k.x = o.x; k.z = o.z;
      if (o.kant) { plan.normal.set(o.kant === 'v' ? 1 : -1, 0, 0); plan.constant = MW / 2 - 0.02; k.m.material.clippingPlanes = [plan]; } else k.m.material.clippingPlanes = [];
      k.m.material.needsUpdate = true;
    }
    FORDON[namn] = { k, satt, varld, krok, rigg, R: rigg.hjul[0].r * PX, fot };
  }

  // ---- sandlådan, gropen, jordhögen, rutschkanan och ritningen ----
  async function teckning(fil, spegel) { const d = await kontur(fil + '-kontur.json'), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
    if (spegel) { q.translate(i.width, 0); q.scale(-1, 1); }
    q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 62; q.lineCap = q.lineJoin = 'round'; for (const s of d) q.stroke(new Path2D(s)); return tex(trim(c)); }
  const SANDB = await lad(RQ + 'sandlada/cut/sandlada.png'), SAND = K(SANDB, SL[2], SL[0], SL[1]);
  // ramen (Sanna 2026-12-18 0:54 "a forklift should come with the frame of the sandlåda"): sandlådan med jord i stället för sand (gropen syns i den),
  // som gaffeltrucken bär in; sanden växer fram i den när lastbilen tippar (RAM.fyll(f), f 0–1, från höger där flaket tippar)
  const RAM = await (async () => { const I = SANDB.image, TOM = (await lad(RQ + 'sandlada/cut/sandlada-ram.png')).image, w = I.width, h = I.height, c = duk(w, h), q = c.getContext('2d');
    const x0 = 11, x1 = 914, y0 = 11, y1 = 161, map = tex(c), k = K(map, SL[2], SL[0], SL[1]);   // sandytan i den trimmade bilden (sandlada-ram.png: jorden i stället för sanden)
    k.fyll = f => { q.clearRect(0, 0, w, h); q.drawImage(TOM, 0, 0); if (f > 0) { q.save(); q.beginPath(); q.ellipse(x1 - 0.1 * (x1 - x0), (y0 + y1) / 2, 1.15 * f * (x1 - x0), 1.4 * f * (y1 - y0), 0, 0, 7); q.clip(); q.drawImage(I, 0, 0); q.restore(); } map.needsUpdate = true; };
    k.fyll(0); k.y0 = k.m.position.y; k.w = SL[2] * w / h; return k; })();   // k.w: ramens bredd i världen (gaffeltrucken bär den i vänstra änden)
  const RUTSCH_B = await lad(RV2 + '.png');
  const RUTSCH = K(RUTSCH_B, RK[2], RK[0], RK[1]);
  const LYFT = kort(RUTSCH_B, RK[2], RV[0], RV[1], { flik: false, y: SIDA });   // rutschkanan i kroken (och på gräset innan)
  const SANDK = K(await teckning(RQ + 'sandlada/cut/sandlada'), SL[2], SL[0], SL[1], { flik: false });
  const RUTSCHK = K(await teckning(RV2), RK[2], RK[0], RK[1] - 0.004, { flik: false });
  // gropen: en mörk jordfläck på sidan, större för varje grävtag
  function jordfalt(m) { const w = 600, h = 260, c = duk(w, h), q = c.getContext('2d'), t = duk(w, h); kritYta(t.getContext('2d'), w, h, ...m, 0.8);
    q.fillStyle = '#fff'; q.beginPath(); q.ellipse(w / 2, h / 2, w / 2 - 6, h / 2 - 6, 0, 0, 7); q.fill(); q.globalCompositeOperation = 'source-in'; q.drawImage(t, 0, 0); return tex(c); }
  const GROP = [1, 2, 3].map(n => platt(jordfalt(['#6B4428', '#80553A', '#4E301D']), 0.12 + 0.08 * n, SL[0], SL[1] - 0.02, (0.05 + 0.035 * n), SIDA + 0.0012 + 0.0002 * n));
  // jordhögen: en rund kulle i brun krita
  function hog() { const w = 600, h = 300, c = duk(w, h), q = c.getContext('2d'), t = duk(w, h); kritYta(t.getContext('2d'), w, h, '#8A5A36', '#A0704A', '#70472B', 0.8);
    const b = () => { q.beginPath(); q.moveTo(20, 290); q.bezierCurveTo(60, 120, 200, 20, 300, 20); q.bezierCurveTo(400, 20, 540, 120, 580, 290); q.closePath(); };
    b(); q.lineJoin = 'round'; q.strokeStyle = q.fillStyle = '#FFFDF6'; q.lineWidth = 16; q.stroke(); q.fill(); q.save(); b(); q.clip(); q.drawImage(t, 0, 0); q.restore(); return tex(c); }
  const HOG = [1, 2, 3].map(n => K(hog(), 0.035 + 0.025 * n, HOGX, HOGZ, { flik: false, sank: 0.02 }));
  // jordklumpen på hatten
  const KLUMP = (() => { const c = duk(200, 160), q = c.getContext('2d'); q.fillStyle = '#FFFDF6'; q.beginPath(); q.ellipse(100, 84, 92, 70, 0, 0, 7); q.fill(); q.fillStyle = '#7A4E2E'; q.beginPath(); q.ellipse(100, 84, 80, 58, 0, 0, 7); q.fill();
    q.fillStyle = '#946240'; q.beginPath(); q.ellipse(80, 66, 30, 18, -0.3, 0, 7); q.fill(); return kort(tex(c), 0.05, 0, 0, { flik: false }); })();

  // vyerna [plats, mål, fov]; g = hundens x (halv, nara)
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    halv: g => [v3(g, 0.4, 1.35), v3(g, 0.28, 0.1), 27],
    nara: g => [v3(g, 0.34, 1.0), v3(g, 0.27, 0.15), 25],
    ritar: () => [v3(-0.06, 0.42, 1.5), v3(-0.06, 0.22, 0.05), 31],
    ritning: () => [v3(0.0, 0.44, 1.7), v3(0.0, 0.24, 0.05), 31],
    // utan bok (2026-12-18) kikar fordonen in från bildens kant: vyerna flyttade inåt så att bildkanten ligger där sidans kant låg
    vanster: () => [v3(-0.74, 0.4, 1.45), v3(-0.74, 0.27, 0.0), 31],      // grävskopan kikar in från vänster kant (P1a)
    hoger: () => [v3(0.74, 0.4, 1.45), v3(0.74, 0.27, 0.0), 31],         // tippbilen (P1b)
    hogerhog: () => [v3(0.69, 0.44, 1.55), v3(0.69, 0.3, 0.0), 31],      // kranen (P1c)
    titel: () => [v3(0.0, 1.78, 2.1), v3(0.0, 1.92, 0.0), 32],           // himlen med titeln (utan bok)
    grav: () => [v3(-0.55, 0.42, 1.45), v3(-0.55, 0.24, 0.0), 30],
    gaffel: () => [v3(-0.6, 0.42, 1.45), v3(-0.6, 0.24, 0.0), 30],
    gropen: () => [v3(SL[0] + 0.08, 0.32, 0.98), v3(SL[0] + 0.08, 0.14, 0.05), 29],
    tipp: () => [v3(-0.12, 0.42, 1.55), v3(-0.12, 0.24, 0.0), 30],
    kran: () => [v3(0.5, 0.5, 1.75), v3(0.5, 0.3, 0.0), 30],
    kranlyft: () => [v3(0.35, 0.5, 1.7), v3(0.35, 0.3, 0.0), 30],
    rutsch: () => [v3(-0.1, 0.44, 1.6), v3(-0.1, 0.27, 0.08), 30],   // vidare och högre: rutschkanan, hunden på toppen och sandlådan får plats (2026-12-18)
    staket: () => [v3(-0.17, 0.47, 2.45), v3(-0.17, 0.3, -0.2), 34],   // fyra fordon längs staketet
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  // skrivbordet, kritorna och boken (skrivbord() och skapaBok() i byggUppslaget): letas upp efter innehåll
  const BOKEN = scen.children.slice(n0).filter(o => o.getObjectByName?.('parmen') || o.geometry?.parameters?.width === 14 || (o.isGroup && o.children.some(c => c.geometry?.type === 'CylinderGeometry')));
  console.log('091 utan bok: gömmer', BOKEN.length, 'av', scen.children.length - n0);
  return { ...U, BOKEN, K, GARD, FORDON, SAND, RAM, RUTSCH, LYFT, SANDK, RUTSCHK, GROP, HOG, KLUMP, VY };
}

// ---- utan bok (Sanna 2026-12-18 "can we do this without book, seamless scene like kritans musik"): boken, bordet, kritorna och bokens kullar och himmel
// göms; i stället marken, tre långa kullar (082), en ren himmel med solens sken (098), solen med ansikte, några moln och fler träd utanför sidan ----
export async function utanBok(SC, O) {
  const { scen } = SC, PI = Math.PI, C3 = h => new THREE.Color(h);
  if (!O.BOKEN.some(o => o.getObjectByName?.('parmen'))) throw new Error('091 utan bok: hittar inte boken');
  const gom = () => { for (const o of O.BOKEN) o.traverse(c => { c.visible = false; }); }; gom();   // satt() kan visa sidorna igen: göms varje bildruta (liv)
  for (const k of O.BAK) { k.m.visible = false; k.av = true; if (k.flik) k.flik.visible = false; }
  const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
  // sidans gräs (med vägen och papperskanten) göms; vägen ritas om, samma form som 075:s vagen() men vidare åt båda hållen
  scen.getObjectByName('sidan').visible = false;
  { const X0 = -4, X1 = 4, Z0 = -0.4, Z1 = 0.6, k = 512, W = (X1 - X0) * k, D = (Z1 - Z0) * k, px = v => (v - X0) * k, pz = v => (v - Z0) * k;
    const v = duk(W, D), q = v.getContext('2d'); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#000'; q.lineWidth = 0.16 * k;
    q.beginPath(); q.moveTo(px(-4.2), pz(0.12)); q.bezierCurveTo(px(-2.8), pz(0.2), px(-2.2), pz(0.24), px(-1.6), pz(0.18)); q.bezierCurveTo(px(-0.8), pz(0.04), px(-0.3), pz(0.2), px(0.2), pz(0.12));
    q.bezierCurveTo(px(0.7), pz(0.04), px(1.1), pz(0.18), px(1.6), pz(0.1)); q.bezierCurveTo(px(2.3), pz(0.0), px(3.0), pz(0.06), px(4.2), pz(0.14)); q.stroke();
    q.globalCompositeOperation = 'source-in'; q.drawImage(krit(W, D, ['#D8B47C', '#E6C898', '#C49C64']), 0, 0);
    let f = 11; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280; q.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 100; i++) { q.fillStyle = r() < 0.5 ? '#B98F5C' : '#EBD3A6'; q.beginPath(); q.ellipse(r() * W, r() * D, 4 + r() * 4, 3 + r() * 3, r() * 3, 0, 7); q.fill(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0), mat(tex(v), { transparent: true, opacity: 0.9, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(0, SIDA + 0.0004, (Z0 + Z1) / 2); m.receiveShadow = true; scen.add(m); }
  { const t = tex(krit(2048, 1600, ['#7CCB4E', '#A2DE72', '#5DB040'])); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(16 / 3.2, 8 / 2.5);
    const g = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), mat(t)); g.rotation.x = -PI / 2; g.position.set(0, SIDA - 0.0004, 1.6); g.receiveShadow = true; scen.add(g); }
  for (const [farg, z, hojd, rutaB, a, b, dis] of [[['#A9CFA0', '#BBDCB2', '#98C18E'], -1.9, 1.0, 3.4, 0.17, 0.05, 0.08], [['#8FC07C', '#A3CF91', '#7DB16A'], -1.5, 0.74, 2.6, -0.12, 0.06, 0.04], [['#6FB556', '#85C76C', '#5CA245'], -1.1, 0.44, 2.1, 0.07, -0.04, 0]]) {
    const W = 1536, H = Math.round(W * hojd / rutaB), q = duk(W, H), x = q.getContext('2d'), px = W / rutaB, y = i => (0.02 + Math.abs(a) + Math.abs(b) + a * Math.cos(PI * i / W) + b * Math.cos(3 * PI * i / W)) * px;
    const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + e); x.lineTo(W, H); x.closePath(); };
    x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(0.016 * px); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore();
    // speglad i bilden själv (bild + spegelbild), så att vanlig upprepning räcker: Rust (fframes) läser inte MirroredRepeatWrapping
    const q2 = duk(2 * W, H), x2 = q2.getContext('2d'); x2.drawImage(q, 0, 0); x2.save(); x2.translate(2 * W, 0); x2.scale(-1, 1); x2.drawImage(q, 0, 0); x2.restore();
    const t = tex(q2); t.wrapS = THREE.RepeatWrapping; t.repeat.x = 16 / (2 * rutaB); const m = new THREE.Mesh(new THREE.PlaneGeometry(16, hojd), urklipp(t)); m.customDepthMaterial = djup(t);
    m.material.emissive.set('#B4E3F8'); m.material.emissiveIntensity = dis; m.position.set(0, SIDA + hojd / 2 - 0.02, z); m.receiveShadow = false; scen.add(m); }
  const SOLP = v3(0.95, 1.35, -2.4);
  const HM = new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: C3('#1E93DE') }, b: { value: C3('#5DBEF2') }, c: { value: C3('#B4E3F8') }, sol: { value: SOLP }, sken: { value: C3('#FFF6D2') } },
    vertexShader: 'varying vec3 p; void main() { vec4 w = modelMatrix * vec4(position, 1.0); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 a, b, c, sol, sken; varying vec3 p; void main() { float h = (p.y - 0.45) / 2.2; vec3 f = mix(c, b, smoothstep(0.0, 0.38, h)); f = mix(f, a, smoothstep(0.28, 1.0, h));
      float d = length(p.xy - sol.xy); f = mix(f, sken, 0.5 * exp(-d * d * 4.0) + 0.14 * exp(-d * 1.6)); gl_FragColor = vec4(f, 1.0); }` });
  const HIM = new THREE.Mesh(new THREE.PlaneGeometry(20, 9), HM); HIM.position.set(0, 3, -2.5); scen.add(HIM);
  const platta = (map, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * map.image.width / map.image.height, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true })); m.customDepthMaterial = djup(map); m.position.set(x, y, z); scen.add(m); return m; };
  const [M1, M2, M3] = await Promise.all(['moln-stor', 'moln-mellan', 'moln-liten'].map(n => lad(P + n + '.png')));
  const SOL = platta(tex(trim(solAnsikte(await bild(P + 'sol-bok.png')))), 0.42, ...SOLP.toArray());
  // de höga molnen ligger utanför titeln
  const MOLN = [[M1, 0.26, -1.05, 1.18], [M2, 0.19, -0.2, 1.32], [M3, 0.13, 1.6, 1.12], [M1, 0.3, -1.85, 2.95], [M2, 0.24, 1.7, 3.0], [M3, 0.16, 0.25, 3.1]].map(([b, h, x, y], i) => ({ m: platta(b, h, x, y, -2.3 - 0.01 * i), x, f: i % 2 ? 1 : -1 }));
  // fler träd utanför sidans kant, så att världen fortsätter åt båda hållen
  const [TV1, TV2, TV3] = await Promise.all(['trad-var-1', 'trad-var-2', 'trad-var-3'].map(n => lad(P + n + '.png')));
  const TRAD = [[TV2, 0.74, -1.55, -0.5], [TV1, 0.82, -2.0, -0.62], [TV3, 0.6, -2.45, -0.48], [TV3, 0.62, 1.5, -0.56], [TV1, 0.8, 1.95, -0.5], [TV2, 0.7, 2.45, -0.6]].map(([m, h, x, z]) => O.K(m, h, x, z, { sank: fotSank(m.image) + 0.05 }));
  SOL.name = 'solen'; MOLN.forEach(({ m }, i) => { m.name = 'moln ' + i; });   // fframes hittar dem på namnet
  function liv(t) { gom(); for (const { m, x, f } of MOLN) m.position.x = x + f * 0.004 * t; SOL.rotation.z = 0.04 * Math.sin(2 * PI * t / 9); }
  return { liv, TRAD };
}
