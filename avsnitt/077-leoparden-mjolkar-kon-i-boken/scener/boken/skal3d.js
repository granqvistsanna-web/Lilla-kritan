// Skålarna i kod (Sanna 2026-12-12, 077-en 3:57: "create a new code bowl that sits flat on the ground"): en rund skål i 3D som står plant på
// sidan. Katternas huvuden är kort som står inne i skålen, så framkanten och mjölkytan döljer nosen av sig själva (inget klipps).
//   const s = skal3d({ r, rk, h, farg, kant, inne, fisk })   → kort-likt { m, h, d3, mjolk(niva 0–1, ringar), kontur(skarm) }
// r: bottnens radie, rk: kantens radie, h: höjden (världen). m:s origo är bottnens mitt.
import * as THREE from 'three';
import { duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3 } from '/produktion/three-rum/popupbok/uppslag.js';

const PI = Math.PI, TW = 2048, TH = 192;
// fisken på framsidan, i andelar av skålens höjd kring [0, 0.46]: kroppen och stjärten som ett drag
const FISK = (() => { const p = []; for (let i = 0; i <= 24; i++) { const a = PI - i / 24 * (PI - 0.35); p.push([-0.12 + 0.36 * Math.cos(a), 0.2 * Math.sin(a)]); }
  p.push([0.42, 0.2], [0.47, 0.16], [0.4, 0], [0.47, -0.16], [0.42, -0.2]); for (let i = 24; i >= 0; i--) { const a = PI - i / 24 * (PI - 0.35); p.push([-0.12 + 0.36 * Math.cos(a), -0.2 * Math.sin(a)]); } return p; })();

export function skal3d({ r, rk, h, farg, mork, kant, inne, fisk = false }) {
  const ri = rk - 0.1 * rk, bred = 0.0018, L = (p, mat) => { const m = new THREE.Mesh(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 72, PI), mat); m.castShadow = m.receiveShadow = true; return m; };
  const om = 2 * PI * (r + rk) / 2, pxh = TH / h, pxb = TW / om;   // bildens px per världen
  const c = duk(TW, TH), q = c.getContext('2d'); q.fillStyle = farg; q.fillRect(0, 0, TW, TH);
  let f = 7; const sl = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  q.lineCap = 'round'; for (let i = 0; i < 420; i++) { const x = sl() * TW, y = sl() * TH; q.strokeStyle = sl() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(20,40,80,0.06)'; q.lineWidth = 1.5 + 2.5 * sl(); q.beginPath(); q.moveTo(x, y); q.lineTo(x + 30 * (sl() - 0.2), y + 26 * sl()); q.stroke(); }
  q.fillStyle = mork; q.fillRect(0, 0, TW, TH * 0.07); q.fillRect(0, TH * 0.95, TW, TH * 0.05);
  if (fisk) { const X = p => TW / 2 + p[0] * h * 1.35 * pxb, Y = p => TH * 0.54 - p[1] * h * 1.35 * pxh; q.fillStyle = '#F09A4A'; q.beginPath(); FISK.forEach((p, i) => q[i ? 'lineTo' : 'moveTo'](X(p), Y(p))); q.closePath(); q.fill();
    q.strokeStyle = farg; q.lineWidth = 5; q.beginPath(); q.moveTo(X([-0.2, 0.13]), Y([-0.2, 0.13])); q.quadraticCurveTo(X([-0.1, 0]), Y([-0.1, 0]), X([-0.2, -0.13]), Y([-0.2, -0.13])); q.stroke();
    q.fillStyle = farg; q.beginPath(); q.arc(X([-0.32, 0.03]), Y([-0.32, 0.03]), 6, 0, 7); q.fill(); }
  const lam = o => new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, ...o });
  const m = L([[r, 0], [rk, h]], lam({ map: tex(c) }));
  m.add(L([[rk, h], [(rk + ri) / 2, h + 0.0012], [ri, h]], lam({ color: kant })));                             // kanten
  m.add(L([[ri, h], [ri * 0.86, 0.14 * h], [0, 0.12 * h]], lam({ color: inne })));                              // insidan
  m.add(L([[0, 0.0006], [r + bred, 0.0006], [rk + bred, h + bred], [rk, h + bred]], new THREE.MeshBasicMaterial({ color: '#FBF7EC', side: THREE.BackSide })));   // vita kanten: ett skal bakom
  m.children.at(-1).castShadow = false;
  // mjölken: en rund yta som stiger, ringarna ritas i dess bild
  const mc = duk(512, 512), mq = mc.getContext('2d'), mt = tex(mc), mj = new THREE.Mesh(new THREE.CircleGeometry(1, 64), lam({ map: mt, emissive: '#FFFDF6', emissiveIntensity: 0.12 })); mj.rotation.x = -PI / 2; mj.receiveShadow = true; mj.visible = false; m.add(mj);
  const P = [[ri * 0.86, 0.14 * h], [ri, h]], rAv = y => P[0][0] + (P[1][0] - P[0][0]) * (y - P[0][1]) / (P[1][1] - P[0][1]);
  let forra = '';
  const S = { m, h, r, rk, ri, d3: true, yMjolk: 0.78 * h,
    // niva 0–1 (full = 78 % av höjden); ringar: [[x, z (världen från mitten), ålder 0–1], …]
    mjolk(niva, ringar = []) {
      mj.visible = niva > 0.01; if (!mj.visible) return; const y = (0.16 + 0.62 * niva) * h; mj.position.y = y; mj.scale.setScalar(rAv(y) + 0.0004); S.yMjolk = y;
      const key = JSON.stringify(ringar.map(a => a.map(v => +v.toFixed(3)))); if (key === forra) return; forra = key;
      mq.fillStyle = '#FFFDF6'; mq.fillRect(0, 0, 512, 512); mq.strokeStyle = 'rgba(214,204,182,0.55)'; mq.lineWidth = 12; mq.beginPath(); mq.arc(256, 256, 250, 0, 7); mq.stroke();
      for (const [x, z, a] of ringar) for (const d of [0, 0.35]) { const b = a - d; if (b <= 0) continue; mq.strokeStyle = `rgba(190,180,160,${(0.75 * (1 - b)).toFixed(2)})`; mq.lineWidth = 7; mq.beginPath(); mq.arc(256 + 256 * x / mj.scale.x, 256 + 256 * z / mj.scale.x, 24 + 130 * b, 0, 7); mq.stroke(); }
      mt.needsUpdate = true; },
    // kritans drag i bild-px (skarm: världen → bild): hela konturen, kantens framsida, öppningen, fisken
    kontur(skarm) {
      m.updateMatrixWorld(true); const W = (x, y, z) => skarm(m.localToWorld(v3(x, y, z))), cir = (R, y, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return W(R * Math.sin(a), y, R * Math.cos(a)); });
      const d = (p, z) => 'M' + p.map(a => a.map(v => v.toFixed(1)).join(' ')).join(' L') + (z ? 'Z' : '');
      const ut = d([...cir(rk, h, 1.5 * PI, 0.5 * PI), ...cir(r, 0, 0.5 * PI, -0.5 * PI)], true);   // bakkanten från vänster till höger, ner, bottnens framsida, upp
      const fi = FISK.map(([x, y]) => { const a = x * h * 1.35 / ((r + rk) / 2), yy = h * (0.46 + y * 1.35), R = r + (rk - r) * yy / h; return W(R * Math.sin(a), yy, R * Math.cos(a)); });
      return [ut, d(cir(rk, h, -0.5 * PI, 0.5 * PI)), d(cir(ri, h, -0.5 * PI, 1.5 * PI), true), ...(fisk ? [d(fi, true)] : [])]; },
  };
  return S;
}
