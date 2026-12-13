// Musen och igelkotten (verktyg/djur_rund.py): riggen ritad på en duk. Efter 075:s djurRigg, plus nosen som egen del. Riggarna är vända åt vänster, hoger: true vänder dem.
//   const D = await djur(scen, 'mus', 0.115);  D.satt([x, z], { hoger, oga, mun, hg, ned, ben: [a, b], svans, nos, oron: [a, b] })
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, urklipp, djup, skugga } from '/produktion/three-rum/popupbok/uppslag.js';
const GR = Math.PI / 180, M = '#2B2523', MUN = '#5A2E14';

export async function djur(scen, n, h, KSKUGGA) {
  const bas = `/assets/rekvisita/${n}-fyra/`, rig = await (await fetch(`${bas}${n}-rigg.json`)).json(), P = rig.delar;
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(bas + (d === 'body' ? rig.kropp : P[d].fil))])));
  const C = duk(1200, 1100), q = C.getContext('2d'), T = tex(C), OX = 88, OY = 110;   // fötterna på y = 960 i riggen, luft för öronen och svansen
  let topp = 1024; for (const i of Object.values(IM)) { const c = duk(1024, 1024), x = c.getContext('2d'); x.drawImage(i, 0, 0); const a = x.getImageData(0, 0, 1024, 1024).data; let y = 0; while (y < topp && !Array.from({ length: 1024 }, (_, u) => a[(y * 1024 + u) * 4 + 3]).some(v => v > 128)) y++; topp = Math.min(topp, y); }
  const s = h / (960 - topp), mitt = 500, g = new THREE.PlaneGeometry(1200 * s, 1100 * s); g.translate((600 - OX - mitt) * s, (960 + OY - 550) * s, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(T))); m.customDepthMaterial = djup(T); m.visible = false; scen.add(m);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(h * 1.1, h * 0.32), KSKUGGA); sk.rotation.x = -Math.PI / 2; sk.position.y = 0.0012; sk.renderOrder = 1; m.add(sk);
  const ell = (x, y, a, b, f) => { q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); }, vrid = (p, v) => { q.translate(...p); q.rotate(v * GR); q.translate(-p[0], -p[1]); };
  function huvud({ oga = 'oppen', mun = 'le', hg = 0, ned = 0, nos = 0, oron = [0, 0] }) {
    q.save(); q.translate(0, ned); vrid(P.huvud.vridpunkt, hg);
    for (const d of ['ora-1', 'ora-2'].filter(d => P[d])) { q.save(); vrid(P[d].vridpunkt, oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [x, y, r] of rig.kinder) { const G = q.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, rig.kind_farg + 'AA'); G.addColorStop(0.6, rig.kind_farg + '66'); G.addColorStop(1, rig.kind_farg + '00'); ell(x, y, r, r * 0.78, G); }
    q.lineCap = q.lineJoin = 'round'; q.strokeStyle = M;
    for (const [x, y, r] of rig.oga) {
      if (oga === 'glad' || oga === 'blund') { q.lineWidth = r * 0.5; q.beginPath(); if (oga === 'glad') q.arc(x, y + r * 0.5, r, 1.12 * Math.PI, 1.88 * Math.PI); else q.arc(x, y - r * 0.4, r, 0.12 * Math.PI, 0.88 * Math.PI); q.stroke(); continue; }
      const k = oga === 'stor' ? 1.2 : 1; ell(x, y, r * k, r * 1.12 * k, M); ell(x + (m.scale.x < 0 ? 1 : -1) * r * 0.35, y - r * 0.4, r * 0.32 * k, r * 0.32 * k, 'rgba(255,255,255,0.9)'); }
    const [nx, ny, nr] = rig.nos, x = nx + nos, y = ny - Math.abs(nos) * 0.5;   // nosen vickar i sidled när djuret nosar
    ell(x, y, nr, nr * 0.8, rig.nos_farg); q.strokeStyle = 'rgba(70,20,20,0.28)'; q.lineWidth = 4; q.stroke(); ell(x - nr * 0.2, y - nr * 0.32, nr * 0.25, nr * 0.17, 'rgba(255,255,255,0.45)');
    const [mx, my, w] = rig.mun; q.strokeStyle = MUN; q.lineWidth = 6; q.beginPath();
    if (mun === 'o') ell(mx, my + 6, w * 0.2, w * 0.24, MUN);
    else if (mun === 'glad') { q.moveTo(mx - w / 2, my - 4); q.quadraticCurveTo(mx, my + w * 0.75, mx + w / 2, my - 4); q.closePath(); q.fillStyle = MUN; q.fill(); q.stroke(); }
    else { const b = mun === 'sur' ? -16 : 18; q.moveTo(mx - w / 2, my - b / 4); q.quadraticCurveTo(mx, my + b, mx + w / 2, my - b / 4); q.stroke(); }
    q.restore();
  }
  let forra = '';
  function satt(p, st = {}) {
    m.visible = !!p; if (!p) return; const [x, z, y = 0] = p; m.position.set(x, SIDA + y, z); m.scale.x = st.hoger === false ? 1 : -1;
    const nyckel = JSON.stringify([m.scale.x, st.oga, st.mun, st.hg, st.ned, st.ben, st.svans, st.nos, st.oron]); if (nyckel === forra) return; forra = nyckel;   // samma bild: rita inte om
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 1200, 1100); q.setTransform(1, 0, 0, 1, OX, OY); const ben = st.ben || [0, 0]; let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud(st); klar = true; } continue; }
      q.save(); if (d.startsWith('ben')) q.translate(0, -26 * (d === 'ben-1' || d === 'ben-4' ? ben[0] : ben[1])); else if (d === 'svans') vrid(P.svans.vridpunkt, st.svans || 0);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    T.needsUpdate = true;
  }
  return { m, satt, s };
}
