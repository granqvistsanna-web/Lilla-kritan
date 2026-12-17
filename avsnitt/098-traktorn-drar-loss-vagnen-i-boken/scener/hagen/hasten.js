// 098: kopia av 090:s hasten.js (den filen ändras inte härifrån) med tre tillägg för vagnen: bukgjorden (sele), stora ögon (stora) och
// punkt(), som ger en punkt på kroppen eller huvudet i världen (selens ring, mulen), så att draglinan och äpplet sitter där de ska.
// 090: den riggade hästen (hast-fyra, som i 082 Traktorn kör i boken, Sanna 2026-12-17: "look at tractor song and motion of horse", "jag menar att hästen
// rör sig mer naturligt och kan springa i den videon"). Ritningen är 082:s (scener/landet/landet.js, ritaHast, benen, travet): delarna på en duk
// varje bildruta, benen i kod med böjda knän och hovar som står stilla på marken, skritt och trav i diagonala par, galopp. Riggen tittar åt vänster;
// flip −1 = åt höger, byts bara vid klipp (boken.js).
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { lerp, mjuk, bild, urklipp, djup, skugga } from '/produktion/three-rum/popupbok/uppslag.js';

const RQ = '/assets/rekvisita/', GR = Math.PI / 180;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };

// HH: hästens höjd i världen (870 px i riggen). Duken är 1224 × 1124 med riggen förskjuten (100, 100); hoven står på HFOT = 930
export async function hastRigg(scen, HH) {
  const HR = await (await fetch(RQ + 'hast-fyra/hast-rigg.json')).json();
  const HI = Object.fromEntries(await Promise.all(HR.lager.map(async d => [d, await bild(RQ + 'hast-fyra/' + (d === 'body' ? HR.kropp : HR.delar[d].fil))])));
  const HPX = HH / 870, HC = duk(1224, 1124), hq = HC.getContext('2d'), HT = tex(HC), HFOT = 930, [MX, MY, MW] = HR.mun;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1224 * HPX, 1124 * HPX).translate(0, (HFOT - 462) * HPX, 0), urklipp(HT)); skugga(mesh);
  Object.assign(mesh.material, { emissive: new THREE.Color('#fff'), emissiveMap: HT, emissiveIntensity: 0.2 }); mesh.customDepthMaterial = djup(HT); mesh.name = 'hästen'; scen.add(mesh);
  // kontaktskuggan under hovarna (som 082:s HSK)
  const sc = duk(256, 128), sq = sc.getContext('2d'), g = sq.createRadialGradient(128, 64, 0, 128, 64, 128); g.addColorStop(0, 'rgba(28,52,18,0.42)'); g.addColorStop(0.55, 'rgba(28,52,18,0.2)'); g.addColorStop(1, 'rgba(28,52,18,0)');
  sq.setTransform(1, 0, 0, 0.5, 0, 32); sq.fillStyle = g; sq.fillRect(0, 0, 256, 256);
  const SK = new THREE.Mesh(new THREE.PlaneGeometry(0.5 * HH / 0.46, 0.16 * HH / 0.46), new THREE.MeshBasicMaterial({ map: tex(sc), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  SK.rotation.x = -Math.PI / 2; SK.renderOrder = 1; scen.add(SK);

  const SELE = [548, 625];   // ringen på bukgjorden (riggens px)
  const hvrid = ([x, y], gr) => { hq.translate(x, y); hq.rotate(gr * GR); hq.translate(-x, -y); };
  const HOFTEN = 648, KMITT = [520, 600], VRIST = 896, LAR = 138, SKEN = 114, HOVN = ['ben-1', 'ben-3', 'ben-2', 'ben-4'], fram4 = d => d === 'ben-3' || d === 'ben-4', nara = d => d === 'ben-2' || d === 'ben-4';
  const BENFARG = [['#AC6A3C', '#B87546', '#9C5E34'], ['#C67F4C', '#D38D59', '#B8723F']].map(f => hq.createPattern(krit(512, 512, f, 0.5), 'repeat'));
  function benlinje(d, { x: dx, lyft, vrid }, dy, lut) {
    const hx = HR.delar[d].vridpunkt[0], HOFT = HOFTEN + (hx - KMITT[0]) * Math.tan(lut * GR), fx = hx + dx, fy = VRIST - lyft + dy, a = fx - hx, b = fy - HOFT, L0 = Math.hypot(a, b), l = Math.min(L0, LAR + SKEN - 0.5), ux = a / L0, uy = b / L0;
    const u = (LAR * LAR - SKEN * SKEN + l * l) / (2 * l), h = Math.sqrt(Math.max(0, LAR * LAR - u * u)) * (fram4(d) ? 1 : -1), K = [hx + ux * u - uy * h, HOFT + uy * u + ux * h], F = [hx + ux * l, HOFT + uy * l];
    const mot = (p, q, n) => { const m = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) / m * n, p[1] + (q[1] - p[1]) / m * n]; }, A = mot(K, [hx, HOFT], 46), B = mot(K, F, 46), S = [];
    const rad = v => v < 0.5 ? lerp(46, 33, mjuk(v * 2)) : lerp(33, 28, mjuk(v * 2 - 1));
    for (let i = 0; i <= 14; i++) S.push([lerp(hx, A[0], i / 14), lerp(HOFT, A[1], i / 14), rad(0.36 * i / 14)]);
    for (let i = 1; i <= 14; i++) { const t = i / 14, q = 1 - t; S.push([q * q * A[0] + 2 * q * t * K[0] + t * t * B[0], q * q * A[1] + 2 * q * t * K[1] + t * t * B[1], rad(lerp(0.36, 0.68, t))]); }
    for (let i = 1; i <= 10; i++) S.push([lerp(B[0], F[0], i / 10), lerp(B[1], F[1], i / 10), rad(lerp(0.68, 1, i / 10))]);
    return { S, F, v: vrid, nara: nara(d) };
  }
  const skivor = (S, e) => { hq.beginPath(); for (const [x, y, r] of S) { hq.moveTo(x + r + e, y); hq.arc(x, y, r + e, 0, 7); } hq.fill(); };
  const hoven = ({ F, v }, e, f) => { hq.save(); hq.translate(...F); hq.rotate(v * GR); hq.beginPath(); hq.moveTo(-27, -4); hq.lineTo(27, -4); hq.lineTo(34, 29); hq.lineTo(-34, 29); hq.closePath(); hq.fillStyle = hq.strokeStyle = f; hq.lineJoin = 'round'; hq.lineWidth = 2 * e; hq.fill(); hq.stroke(); hq.restore(); };
  function benen(hovar, dy, lut) {
    const B = HOVN.map(d => benlinje(d, hovar(d), dy, lut));
    for (const b of B) { hq.fillStyle = '#FFFDF8'; skivor(b.S, 15); hoven(b, 9, '#FFFDF8'); }   // tunnare vit kant under hoven (090: hästen svävade inte)
    for (const b of B) { hq.fillStyle = '#7E4A29'; skivor(b.S, 4); hoven(b, 5, '#3A261D'); hq.fillStyle = BENFARG[+b.nara]; hq.save(); hq.translate(b.F[0], b.F[1]); skivor(b.S.map(([x, y, r]) => [x - b.F[0], y - b.F[1], r]), 0); hq.restore(); hoven(b, 1.5, b.nara ? '#5E4032' : '#4E3428'); }
  }
  // stegen: c = fasen i stegcykler (boken.js räknar den ur farten, så att hovarna inte glider), fart = världens m/s, gar 0–1, G = galopp
  const LANDAR = { 'ben-1': 0, 'ben-2': 0.14, 'ben-3': 0.25, 'ben-4': 0.42 };
  const takt = fart => Math.max(0.8, Math.min(2.5, fart / 0.3));
  function travet(c, fart, gar, G) { const v = 2 * Math.PI * c, BAR = G ? 0.36 : 0.42;
    const A = Math.min(G ? 112 : 140, BAR / 2 * fart / takt(fart) / HPX) * gar;   // A: hoven går lika långt bakåt som marken
    const dy = gar * (G ? -4 - 14 * Math.cos(v - 2 * Math.PI * 0.38) : -16 - 11 * Math.cos(2 * v - 2 * Math.PI * BAR)) * (G ? 1 : 0.6), lut = G ? 4 * gar * Math.cos(v - 2 * Math.PI * 0.17) : 0;
    return { v, dy, lut, G, hov: d => { const f = ((c - (G ? LANDAR[d] : d === 'ben-1' || d === 'ben-4' ? 0 : 0.5)) % 1 + 1) % 1, fr = fram4(d); if (f < BAR) return { x: A * (2 * f / BAR - 1), lyft: 0, vrid: 0 };
      const u = (f - BAR) / (1 - BAR), b = Math.sin(Math.PI * u ** 0.8); return { x: A * Math.cos(Math.PI * u) + (G ? 46 * gar * Math.sin(2 * Math.PI * u) : 0), lyft: (G ? fr ? 96 : 62 : fr ? 62 : 46) * b * gar, vrid: (fr ? G ? -70 : -42 : G ? -40 : -26) * Math.sin(Math.PI * Math.min(1, u * 1.15) ** 0.7) * gar }; } }; }
  function rita({ trav, svans = 0, hg = 0, ned = 0, mu = 0, gl = 1, bl = 1, titt = 0, stora = 0, sele = false }) {
    hq.setTransform(1, 0, 0, 1, 0, 0); hq.clearRect(0, 0, 1224, 1124); hq.setTransform(1, 0, 0, 1, 100, 100 - (trav?.dy ?? 0));
    for (const d of HR.lager) { if (d.startsWith('ben')) { if (d === 'ben-1') benen(trav.hov, trav.dy, trav.lut); continue; }
      hq.save(); hvrid(KMITT, trav.lut);
      if (d === 'svans') { hq.translate(-45, 8); hvrid(HR.delar.svans.vridpunkt, svans); }
      else if (d === 'huvud') { hq.translate(0, ned); hvrid(HR.delar.huvud.vridpunkt, hg); }
      hq.drawImage(HI[d], 0, 0);
      if (d === 'body' && sele) {   // bukgjorden runt kroppen (098, som korten h-trav-sele), ringen där draglinan fäster
        for (const [w, c] of [[40, '#FFFDF6'], [28, '#B4472F'], [5, '#E79A6E']]) { hq.strokeStyle = c; hq.lineWidth = w; hq.beginPath(); hq.moveTo(566, 396); hq.quadraticCurveTo(526, 560, 560, 728); hq.stroke(); }
        hq.fillStyle = '#FFFDF6'; hq.beginPath(); hq.arc(...SELE, 19, 0, 7); hq.fill(); hq.fillStyle = '#E8B84A'; hq.beginPath(); hq.arc(...SELE, 13, 0, 7); hq.fill(); }
      if (d === 'huvud') {
        for (const [x, y, r] of HR.kinder) { const k = hq.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, HR.kind_farg + 'AA'); k.addColorStop(0.6, HR.kind_farg + '66'); k.addColorStop(1, HR.kind_farg + '00'); hq.fillStyle = k; hq.beginPath(); hq.ellipse(x, y, r, r * 0.78, 0, 0, 7); hq.fill(); }
        for (const [x0, y, r0] of HR.oga) { const x = x0 + 6 * titt, r = r0 * (1 + 0.22 * stora); hq.fillStyle = '#2B2523'; hq.beginPath(); hq.ellipse(x, y, r, Math.max(2, r * 1.12 * bl), 0, 0, 7); hq.fill(); if (bl > 0.5) { hq.fillStyle = 'rgba(255,255,255,.85)'; hq.beginPath(); hq.arc(x - r * 0.35, y - r * 0.4, r * 0.32, 0, 7); hq.fill(); } }
        hq.strokeStyle = hq.fillStyle = '#5A2E14'; hq.lineWidth = 5; hq.lineCap = hq.lineJoin = 'round'; hq.beginPath(); const w = MW * (1 + 0.25 * mu);
        if (mu > 0.05) { hq.moveTo(MX - w / 2, MY); hq.quadraticCurveTo(MX, MY + 42 * mu, MX + w / 2, MY); hq.closePath(); hq.fill(); } else { hq.moveTo(MX - w / 2, MY - 3); hq.quadraticCurveTo(MX, MY + 6 + 10 * gl, MX + w / 2, MY - 3); } hq.stroke(); }
      hq.restore(); }
    HT.needsUpdate = true;
  }
  // en punkt i riggen (px) i världen efter rita(): kroppens punkt, eller huvudets (huvud = true, med nedåt och vridningen)
  function punkt([x, y], { trav, hg = 0, ned = 0 }, huvud = false) {
    const m = new DOMMatrix().translate(100, 100 - (trav?.dy ?? 0)), v = (p, g) => m.translate(p[0], p[1]).rotateSelf(g).translateSelf(-p[0], -p[1]);
    let q = v(KMITT, trav?.lut ?? 0); if (huvud) q = q.translate(0, ned).translate(...HR.delar.huvud.vridpunkt).rotateSelf(hg).translateSelf(-HR.delar.huvud.vridpunkt[0], -HR.delar.huvud.vridpunkt[1]);
    const c = q.transformPoint(new DOMPoint(x, y)); return [mesh.position.x + (c.x - 612) * HPX * mesh.scale.x, mesh.position.y + (HFOT + 100 - c.y) * HPX]; }
  // i dörren: duken ritas in i dörrhålets duk (stallet.js DUK.hast), hoven på hålets underkant, huvudets mitt (px 418 i duken) vid mal
  function iDorr(c, k, hojd, mal, flip = 1) {
    const q = c.getContext('2d'), s = hojd * k / 870; q.clearRect(0, 0, c.width, c.height); q.save();
    q.translate(mal * k, c.height); q.scale(flip * s, s); q.translate(-418, -(HFOT + 100) + 6); q.drawImage(HC, 0, 0); q.restore(); }
  return { mesh, SK, HPX, HFOT, HC, HR, rita, travet, takt, iDorr, punkt, SELE, MUN: [(MX - 512) * HPX, (HFOT - MY) * HPX] };
}
