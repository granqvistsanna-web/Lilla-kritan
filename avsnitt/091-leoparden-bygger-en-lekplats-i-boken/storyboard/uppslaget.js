// 091: uppslaget, byggt en gång för storyboarden (grind 5) och scenen (grind 6). Bondgårdens uppslag 1 ur 075 utan ladugård och traktor,
// staketet längs hela baksidan (som grind2/boken.js, stillbilderna Sanna godkände 2026-12-17). byggLekplatsen(SC) → korten, fordonen och vyerna.
// Fordonen läggs ihop ur sina delar (assets/rekvisita/<f>/<f>-rigg.json, verktyg/klipp_fordon.py) i radens pose, på en fast duk per fordon,
// med ögon och glad mun i kod (format/regler.md) i fönstret. Rutschkanan är v2 (097, tagning 3): stegen till höger, kanan ner till vänster i sandlådan.
// Grind 6 (Sanna 2026-12-17 "look at lekplats scene with mouse and elephant", "make it more visually stunning"): 097:s lekplats – vita staketet v2,
// träden bakom staketet, skuggträdet, blommor och en grästuva i förgrunden och solen med ansikte. Gungställningen och leksakerna är inte med (fordonen står vid staketet).
import * as THREE from 'three';
import { duk, tex, trim, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, stall, kontur } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';
import { solAnsikte } from '/avsnitt/097-motsatser-i-boken-2/storyboard/uppslaget.js';
const P = '/produktion/three-rum/popupbok/bilder/', RV2 = RQ + 'rutschkana-gul-v2/cut/rutschkana-gul-v2';

// ---- platserna [x, z, höjd] ----
export const SL = [-0.3, 0.1, 0.15];          // sandlådan (och gropen)
export const RK = [0.04, 0.08, 0.26];         // rutschkanan v2 på ritningen: stegen till höger, kanan slutar i sandlådans högra del
// rutschkanans punkter (x från kortets mitt, y över sidan): räckets topp där kroken håller, plattformen, stegens fot och kanan uppifrån och ner (v2-bildens px)
const RPX = ([px, py]) => [(px / 1863 - 0.5) * RK[2] * 1863 / 1158, (1 - py / 1158) * RK[2]];
export const RACKE = RPX([1570, 60]), PLATTFORM = RPX([1590, 250]), STEGE = RPX([1590, 1158]), KANAN = [[1300, 230], [1100, 320], [900, 560], [700, 860], [450, 1010], [120, 1040]].map(RPX);
export const RV = [0.62, 0.2];                // rutschkanan väntar på gräset till höger
export const HOGX = -0.3, HOGZ = -0.08;       // jordhögen bakom gropen
export const LX = 0.34, LZ = 0.22;            // leopardens plats
export const PX = 0.3 / 1130;                 // världsenheter per px i fordonens 2048-filer
export const STAKETPLATS = { gravskopa: [-0.9, -0.2], tippbil: [-0.3, -0.22], kran: [0.86, -0.2] };
export const POSE0 = { gravskopa: { arm: 0, skopa: 0 }, tippbil: { flak: 0 }, kran: { bom: 0, ned: 0 } };
// fönstret (krämvitt bakom karossen), ögonen och munnen, i 2048-filens px
const ANSIKTE = {
  gravskopa: { fonster: [500, 670, 835, 965], ogon: [[630, 805], [735, 805]], mun: [682, 1058] },
  tippbil: { fonster: [1255, 790, 1505, 990], ogon: [[1338, 885], [1428, 885]], mun: [1388, 1052] },
  kran: { fonster: null, ogon: [[1302, 1080], [1398, 1080]], mun: [1350, 1290] },
};
const PAD = 900, DW = 2048 + 2 * PAD, DH = 2048 + PAD;
const vridP = (p, c, a) => { const r = -a * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };

export async function byggLekplatsen(SC) {
  const { scen } = SC, U = await byggUppslaget(scen, { farg: '#E3A92B', figur: (await bild(RV2 + '.png')) }), { kort, platt } = U;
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
  const TRAD = [trad(TV1, 0.8, -1.02, -0.44), trad(TV3, 0.62, -0.68, -0.52), trad(TV2, 0.74, 1.08, -0.46), trad(TV3, 0.56, 0.78, -0.56), trad(TV2, 0.7, 0.52, -0.14)];
  const LEK = [];
  for (const [f, h, x, z] of [['lag-gul', 0.1, -0.72, 0.5], ['flack-rosa', 0.07, -0.3, 0.66], ['flack-vit', 0.07, 0.72, 0.52]]) LEK.push(K(await lad(RQ + 'blomgrupper/cut/' + f + '.png'), h, x, z));
  LEK.push(K(await lad(RQ + 'grastuvor/cut/tuva-bred.png'), 0.06, 0.6, 0.58));
  const SOL = U.SOLMOLN.at(-1); SOL.material.map = tex(trim(solAnsikte(await bild(P + 'sol-bok.png')))); SOL.material.needsUpdate = true;
  const GARD = [...TRAD, ...LEK, ...STAKET];   // det som syns på uppslaget

  // ---- fordonen: en fast duk per fordon, ritas om i radens pose ----
  const FORDON = {};
  for (const namn of ['gravskopa', 'tippbil', 'kran']) {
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
      if (namn === 'gravskopa') { const a = pose.arm, s = pose.skopa; lagg(I[D.arm.fil], D.arm.vrid, a); lagg(I[D.skopa.fil], D.skopa.vrid, a + s, vridP(D.skopa.vrid, D.arm.vrid, a)); }
      if (namn === 'tippbil') {
        const fv = D.flak.vrid, a = pose.flak;
        if (a > 0.5) { const fast = [fv[0] + 640, fv[1] + 40], under = vridP([fv[0] + 600, fv[1] - 60], fv, a); q.strokeStyle = '#5a5a58'; q.lineWidth = 40; q.beginPath(); q.moveTo(fast[0] + PAD, fast[1] + PAD); q.lineTo(under[0] + PAD, under[1] + PAD); q.stroke(); }
        if (pose.sand) {   // sanden rinner ur flakets bakkant ner till marken
          const kant = vridP([fv[0] - 20, fv[1] - 260], fv, a); q.fillStyle = '#E8C77E'; q.beginPath(); q.moveTo(kant[0] + PAD + 20, kant[1] + PAD);
          q.quadraticCurveTo(kant[0] + PAD - 120, kant[1] + PAD + 200, kant[0] + PAD - 80, fot + PAD - 30); q.lineTo(kant[0] + PAD - 330, fot + PAD - 30); q.quadraticCurveTo(kant[0] + PAD - 200, kant[1] + PAD + 120, kant[0] + PAD - 40, kant[1] + PAD - 40); q.fill(); }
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
    FORDON[namn] = { k, satt, varld, krok, rigg, R: rigg.hjul[0].r * PX };
  }

  // ---- sandlådan, gropen, jordhögen, rutschkanan och ritningen ----
  async function teckning(fil, spegel) { const d = await kontur(fil + '-kontur.json'), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
    if (spegel) { q.translate(i.width, 0); q.scale(-1, 1); }
    q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 62; q.lineCap = q.lineJoin = 'round'; for (const s of d) q.stroke(new Path2D(s)); return tex(trim(c)); }
  const SAND = K(await lad(RQ + 'sandlada/cut/sandlada.png'), SL[2], SL[0], SL[1]);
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

  // vyerna [plats, mål, fov]; g = leopardens x
  const VY = {
    hel: () => [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33],
    halv: g => [v3(g, 0.4, 1.35), v3(g, 0.28, 0.1), 27],
    nara: g => [v3(g, 0.34, 1.0), v3(g, 0.27, 0.15), 25],
    ritar: () => [v3(-0.06, 0.42, 1.5), v3(-0.06, 0.22, 0.05), 31],
    ritning: () => [v3(0.0, 0.44, 1.7), v3(0.0, 0.24, 0.05), 31],
    vanster: () => [v3(-0.95, 0.4, 1.45), v3(-0.95, 0.27, 0.0), 31],      // grävskopan kikar in från vänster kant (P1a)
    hoger: () => [v3(0.95, 0.4, 1.45), v3(0.95, 0.27, 0.0), 31],         // tippbilen (P1b)
    hogerhog: () => [v3(0.92, 0.44, 1.55), v3(0.92, 0.3, 0.0), 31],      // kranen (P1c)
    grav: () => [v3(-0.38, 0.42, 1.45), v3(-0.38, 0.24, 0.0), 30],
    gropen: () => [v3(-0.3, 0.32, 0.95), v3(-0.3, 0.14, 0.05), 29],
    tipp: () => [v3(-0.1, 0.42, 1.5), v3(-0.1, 0.24, 0.0), 30],
    kran: () => [v3(0.5, 0.5, 1.75), v3(0.5, 0.3, 0.0), 30],
    kranlyft: () => [v3(0.35, 0.5, 1.7), v3(0.35, 0.3, 0.0), 30],
    rutsch: () => [v3(-0.12, 0.36, 1.2), v3(-0.12, 0.2, 0.08), 29],
    staket: () => [v3(0.0, 0.44, 1.95), v3(0.0, 0.3, -0.2), 33],
    ut: () => [v3(0.0, 0.58, 2.3), v3(0.0, 0.38, 0), 33],
  };
  return { ...U, K, GARD, FORDON, SAND, RUTSCH, LYFT, SANDK, RUTSCHK, GROP, HOG, KLUMP, VY };
}
