// Kon, grisen och lammet som levande riggar (Sanna 2026-12-17: "slight motion to animals so it looks more real"), i stället för fasta bildrutor.
// Delarna ur assets/rekvisita/<djur>-fyra/ ritas på en duk varje bildruta. Läggningen (benen viks in under kroppen) är djurkort.py:s, men mjuk.
//   const D = await djuret(scen, 'ko', 0.42, KSKUGGA);  D.satt({ x, z, y, hoger, k, huvud, oron: [a, b], svans, blund, ett, gap, tugg, andas, steg, luta })
//   k: 0 står, 1 ligger. steg: gångens fas i varv. D.punkt([x, y]) ger en punkt på huvudet i världen (nosen, pannan) efter satt(), D.kpunkt på kroppen.
//   Hönan (hona-fyra, inga öron): vinge vrider vingen (minus lyfter den), under(q) ritar något mellan kroppen och vingen (kycklingarna), i kroppens koordinater.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, urklipp, djup, v3 } from '/produktion/three-rum/popupbok/uppslag.js';
const GR = Math.PI / 180, OX = 140, OY = 60, W = 1304, H = 1144, STAPX = { ko: 683, gris: 630, lamm: 780, hona: 600 }, KNA = { ko: 1, gris: 1, lamm: 0.5, hona: 0.5 };   // KNA: benet kortas när det viks

export async function djuret(scen, n, h, KSKUGGA) {
  const bas = `/assets/rekvisita/${n}-fyra/`, rig = await (await fetch(`${bas}${n}-rigg.json`)).json(), P = rig.delar;
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(bas + (d === 'body' ? rig.kropp : P[d].fil))])));
  const botten = i => { const c = duk(1024, 1024), x = c.getContext('2d'); x.drawImage(i, 0, 0); const a = x.getImageData(0, 0, 1024, 1024).data; for (let y = 1023; y > 0; y--) for (let u = 0; u < 1024; u++) if (a[(y * 1024 + u) * 4 + 3] > 20) return y + 1; return 0; };
  const MARK = Math.max(...rig.lager.filter(d => d.startsWith('ben')).map(d => botten(IM[d]))), KB = botten(IM.body), MAGE = KB - 46, DY = MARK - KB - 3, S = h / STAPX[n];
  const C = duk(W, H), q = C.getContext('2d'), T = tex(C), g = new THREE.PlaneGeometry(W * S, H * S); g.translate((W / 2 - OX - 500) * S, (MARK + OY - H / 2) * S, 0);
  const m = new THREE.Mesh(g, urklipp(T)); m.material.side = THREE.DoubleSide; m.customDepthMaterial = djup(T); scen.add(m);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(h * 1.25, h * 0.36), KSKUGGA); sk.rotation.x = -Math.PI / 2; sk.renderOrder = 1; scen.add(sk);
  const vrid = (p, a) => { q.translate(p[0], p[1]); q.rotate(a * GR); q.translate(-p[0], -p[1]); };
  let HM = new DOMMatrix(), KM = new DOMMatrix();
  function satt({ x, z, y = 0, hoger = false, k = 0, huvud = 0, oron = [0, 0], svans = 0, blund = false, ett = false, gap = 0, tugg = 0, andas = 0, steg = null, luta = 0, vinge = 0, vingeSkala = 1, under = null }) {
    m.position.set(x, SIDA + y, z); m.scale.x = hoger ? -1 : 1; sk.position.set(x, SIDA + 0.0012, z + 0.01);
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H); q.setTransform(1, 0, 0, 1, OX, OY);
    const D = DY * k, hp = P.huvud.vridpunkt;
    // andningen: kroppen sväller från marken, huvudet och svansen följer med
    const kropp = () => { q.translate(0, D); vrid([512, KB], luta); q.translate(512, KB); q.scale(1 + andas * 0.4, 1 + andas); q.translate(-512, -KB); };
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') continue;
      q.save();
      if (d.startsWith('ben')) {
        if (k > 0) { q.beginPath(); q.rect(-OX, -OY, W, MARK + 2 + OY); q.clip(); }   // under marken syns inget
        const px = P[d].vridpunkt[0], f = 1 - (1 - KNA[n]) * k; q.translate(0, D); vrid([px, MAGE], 90 * k);
        if (steg != null) { const fas = 2 * Math.PI * (steg + (d === 'ben-1' || d === 'ben-4' ? 0 : 0.5)); q.translate(0, -16 * Math.max(0, Math.cos(fas))); vrid([px, MAGE], 13 * Math.sin(fas)); }
        q.translate(0, MAGE); q.scale(1, f); q.translate(0, -MAGE);
      } else { kropp(); if (d === 'svans') vrid(P.svans.vridpunkt, svans); if (d === 'vinge') { if (under) { q.save(); const T = q.getTransform(); q.setTransform(1, 0, 0, 1, OX, OY); q.beginPath(); q.rect(-OX, -OY, W, MARK + 2 + OY); q.clip(); q.setTransform(T); under(q); q.restore(); } vrid(P.vinge.vridpunkt, vinge); if (vingeSkala !== 1) { const [px, py] = P.vinge.vridpunkt; q.translate(px, py); q.scale(vingeSkala, vingeSkala); q.translate(-px, -py); } } }   // under(): kycklingarna, klippta vid marken; vingeSkala: vingen breder ut sig över dem
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    q.save(); kropp(); KM = q.getTransform(); q.restore();
    q.save(); kropp(); vrid(hp, -7 * k + huvud); HM = q.getTransform();
    for (const [i, d] of ['ora-1', 'ora-2'].entries()) { if (!P[d]) continue; q.save(); vrid(P[d].vridpunkt, oron[i] * (i ? 1 : -1) - (i ? -1 : 1) * 5 * k); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [a, b, r] of rig.kinder || []) { q.fillStyle = (rig.kind_farg || '#EE8C95') + '60'; q.beginPath(); q.ellipse(a, b, r, r * 0.7, 0, 0, 7); q.fill(); }
    for (const [j, [a, b, r]] of rig.oga.entries()) {
      if (blund && !(ett && j === 0)) { q.strokeStyle = '#2a1d1a'; q.lineCap = 'round'; q.lineWidth = Math.max(5, r * 0.42); q.beginPath(); q.ellipse(a, b, r * 1.1, r * 0.8, 0, 15 * GR, 165 * GR); q.stroke(); continue; }
      q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(a, b, r, r * 1.15, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(a + (hoger ? 1 : -1) * r * 0.35, b - r * 0.4, r * 0.35, 0, 7); q.fill(); }
    if (rig.mun) { const [a0, b, w] = rig.mun, a = a0 + 7 * Math.sin(tugg), b1 = b + 4 * (1 - Math.cos(tugg)) / 2;
      if (gap > 0.05) { q.fillStyle = '#5A2E24'; q.strokeStyle = '#4A2A1E'; q.lineWidth = 5; q.beginPath(); q.ellipse(a, b + 4, w * (0.24 + 0.16 * gap), w * (0.08 + 0.46 * gap), 0, 0, 7); q.fill(); q.stroke(); }
      else { q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.ellipse(a, b1, w / 2, w * 0.35, 0, 20 * GR, 160 * GR); q.stroke(); } }
    q.restore(); T.needsUpdate = true;
  }
  const punkt = ([a, b], M = HM) => { const p = M.transformPoint(new DOMPoint(a, b)); return v3(m.position.x + (p.x - OX - 500) * S * m.scale.x, m.position.y + (MARK + OY - p.y) * S, m.position.z + 0.02); };
  return { m, satt, punkt, kpunkt: p => punkt(p, KM), rig, S, h, MARK, DY };
}
