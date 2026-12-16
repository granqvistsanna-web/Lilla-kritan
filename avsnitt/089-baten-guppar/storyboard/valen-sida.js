// Valen från sidan: EN hel bild som böjs längs en ryggrad (inga lösa delar, inga skarvar). Nätet är 60 × 12 rutor och ryggradens vinkel räknas ut
// i varje punkt, så att rörelsen är liten i huvudet och störst i stjärtfenan och kommer dit lite senare, som när en riktig val simmar.
// Ansiktet (öga, kind, leende) ritas i kod ovanpå bilden och följer med böjningen.
import * as THREE from 'three';
import { duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { k01, bild, urklipp, djup } from '/produktion/three-rum/popupbok/uppslag.js';

const MAPP = '/assets/karaktarer/valen-vilma/sida/cut/valen-sida-';
// mun: mungipan, blas: blåshålet, i originalets 2048-ruta. langd: valens längd i scenen
const FORM = { a: { mun: [1404, 1205], blas: [1298, 566], langd: 1.75 }, b: { mun: [1445, 1161], blas: [1428, 678], langd: 1.95 }, c: { mun: [1331, 965], blas: [1238, 411], langd: 1.5 } };
export async function valenSida(scen, namn) {
  const F = FORM[namn], B = await bild(`${MAPP}${namn}.png`), [ox, oy] = await fetch(`${MAPP}${namn}.json`).then(r => r.json());
  const W = F.langd, E = W / B.width, H = B.height * E, NX = 60, c = duk(B.width, B.height), q = c.getContext('2d'), T = tex(c);
  const g = new THREE.PlaneGeometry(W, H, NX, 12), P0 = g.attributes.position.array.slice(), P = g.attributes.position, m = new THREE.Mesh(g, urklipp(T));
  Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: T, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(T); m.name = 'valen'; m.frustumCulled = false; scen.add(m);
  let nyckel = null;
  function ansikte(blink, glad) {   // blink 0–1 (1 = stängt), glad: ögat blir en båge
    const ny = `${blink.toFixed(2)}${glad}`; if (ny === nyckel) return; nyckel = ny;
    const [x, y] = [F.mun[0] - ox, F.mun[1] - oy], e = (cx, cy, rx, ry, f) => { q.fillStyle = f; q.beginPath(); q.ellipse(cx, cy, rx, ry, 0, 0, 7); q.fill(); };
    q.clearRect(0, 0, c.width, c.height); q.drawImage(B, 0, 0); q.lineCap = 'round'; e(x - 66, y - 76, 60, 42, 'rgba(244,150,165,.85)');
    q.strokeStyle = '#1f2433'; q.lineWidth = 17;
    if (glad) { q.beginPath(); q.arc(x + 45, y - 168, 44, 1.12 * Math.PI, 1.88 * Math.PI); q.stroke(); }
    else { const o = Math.max(0.1, 1 - blink); e(x + 45, y - 190, 40, 56 * o, '#1f2433'); if (o > 0.5) e(x + 58, y - 190 - 22 * o, 14, 17 * o, '#fff'); }
    q.strokeStyle = '#233a5c'; q.lineWidth = 13; q.beginPath(); q.moveTo(x - 22, y - 34); q.quadraticCurveTo(x + 6, y + 14, x + 84, y + 24); q.stroke(); T.needsUpdate = true;
  }
  const X0 = 0.16 * W, RX = [], RY = [], RV = [], DX = W / NX;   // X0: kroppens tyngdpunkt, mitt i det tjocka. Där sitter valens plats
  // sida: −1 = speglad, nosen åt vänster
  // flax: var i simtaget (1 = ett helt tag), kraft: hur stort (rad i stjärten), boj: hela kroppen i en båge (rad, − = nos och stjärt nedåt)
  function lage({ x, y, z, rot = 0, flax = 0, kraft = 0, boj = 0, sida = 1 }) {
    const fas = u => { const a = 2 * Math.PI * (flax - 0.22 * u); return Math.sin(a + 0.45 * Math.sin(a)); };   // fortare ner än upp, och senare ju längre bak
    const vink = X => { const u = (X0 - X) / W; return rot + boj * (X - X0) / W + kraft * (u > 0 ? (u / 0.66) ** 1.5 * fas(u) : 0.22 * u * fas(0)); };
    const i0 = (X0 + W / 2) / DX; for (let i = 0; i <= NX; i++) RV[i] = vink(-W / 2 + i * DX);
    const a = Math.round(i0); RX[a] = (a - i0) * DX * Math.cos(rot); RY[a] = (a - i0) * DX * Math.sin(rot);
    for (let i = a + 1; i <= NX; i++) { const v = (RV[i] + RV[i - 1]) / 2; RX[i] = RX[i - 1] + DX * Math.cos(v); RY[i] = RY[i - 1] + DX * Math.sin(v); }
    for (let i = a - 1; i >= 0; i--) { const v = (RV[i] + RV[i + 1]) / 2; RX[i] = RX[i + 1] - DX * Math.cos(v); RY[i] = RY[i + 1] - DX * Math.sin(v); }
    for (let n = 0; n < P.count; n++) { const [px, py] = bojd(P0[3 * n], P0[3 * n + 1]); P.setXYZ(n, px, py, 0); } P.needsUpdate = true; m.position.set(x, y, z); m.scale.x = sida;
  }
  const bojd = (X, Y) => { const j = Math.max(0, Math.min(NX - 1e-6, (X + W / 2) / DX)), i = Math.floor(j), k = j - i, l = A => A[i] + (A[i + 1] - A[i]) * k, v = l(RV); return [l(RX) - Y * Math.sin(v), l(RY) + Y * Math.cos(v)]; };
  const punkt = ([px, py]) => { const [x, y] = bojd((px - ox - B.width / 2) * E, (B.height / 2 - (py - oy)) * E); return new THREE.Vector3(m.position.x + m.scale.x * x, m.position.y + y, m.position.z); };
  return { m, W, H, lage, ansikte, blas: () => punkt(F.blas) };
}
