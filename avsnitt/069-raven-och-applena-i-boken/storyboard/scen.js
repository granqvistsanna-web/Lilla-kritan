// 069: stillbilderna till storyboarden (grind 5), samma uppslag som scenen. window.rad(s) ställer boken i radens läge och ritar. Räven är riggen.
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, scenen, kontur, stall, vik, ljuset, djupskarpa, figurKort, kritan, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, FOT, TOPP, E, SKK, AH, IGH, KRATTA, KARRA, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const L = await v2rigg('raven-rut'), G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), rav = FIG.m;
const KR = kritan(cam), DRAG = { karra: await kontur('/assets/rekvisita/skottkarra/cut/skottkarra-kontur.json'), kratta: await kontur('/assets/rekvisita/kratta/cut/kratta-kontur.json') };
ljuset(scen, { himmel: ['#FFF8EC', '#D8B892', 2.2], sol: ['#FFE8CC', 2.2] }); const DOF = djupskarpa(SC);
const STAR = [...U.BAK, ...U.SKOG, ...Object.values(U.trad), U.H1.b, U.H1.f, U.H2.b, U.H2.f].sort((a, b) => a.z - b.z);
STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i));

window.rad = async s => {
  U.satt(s.parm ? 2 : 0); for (const k of STAR) stall(k, s.kort ? 1 : 0);
  const pa = !!s.kort, f = s.fig; rav.visible = !!f && pa;
  let g = v3(0, SIDA, 0); if (f) { g = v3(f.p[0], SIDA, f.p[1]); rav.position.set(f.p[0], FIG.y, f.p[1]); vik(FIG, 1); }
  const [pos, mal, fov] = VY[s.vy](g); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); cam.updateMatrixWorld(true);
  if (f) { L.rita(G, L.blanda('neutral', f.e, 1), { ...L.POSE0, ...f.po, armar: f.po.armar || [0, 0], fram: [0, 0] }); await FIG.textur(1); }
  // träden: [5] borta när det har fallit i kärran, [4] på det röda när det har fallit på huvudet
  for (const [n, k] of Object.entries(U.trad)) { k.applen[5].visible = !s.plockat.includes(n); k.applen[4].visible = !(n === 'rott' && s.fjarde); k.m.rotation.z = s.skaka === n ? 0.02 : 0; }
  for (const [n, m] of Object.entries(U.LOST)) { const q = s.lost[n]; m.visible = !!q && pa; if (q) { m.position.set(...q); m.rotation.z = q[3] || 0; } }
  // skottkärran
  U.karra.visible = !!s.karra && pa;
  if (s.karra) { const { p, n = 0, lyft = 0, v = 0 } = s.karra; U.karra.position.set(p[0], SIDA, p[1]); U.vrid.rotation.z = lyft; U.hjul.rotation.z = v - lyft; U.LAST.forEach((a, i) => a.visible = i < n && !(s.atit && i === 0)); }
  // krattan
  U.kratta.visible = !!s.kratta && pa; if (s.kratta) { U.kratta.position.set(s.kratta[0], SIDA, s.kratta[1]); U.kratta.rotation.x = -(s.kratta[2] || 0); }
  // lövhögarna, igelkotten, löven
  U.H1.satt(pa ? s.hog1 : 0); U.H2.satt(pa ? s.hog2 : 0);
  const i = s.ig; U.ig.visible = !!i && pa; if (i) { U.ig.material.map = U.IGT[i.o]; U.ig.position.set(i.p[0], SIDA + IGH / 2 + (i.dy || 0), i.p[1]); U.ig.rotation.z = i.r || 0; }
  U.MARKLOV.forEach((m, k) => m.visible = pa && k < s.marklov); U.YRA.forEach(m => m.visible = pa && !!s.yra); U.VIND.visible = pa && !!s.yra;
  U.DRAG.forEach((m, k) => { m.visible = pa && !!s.drag; if (s.drag) m.position.set(s.drag[0] + 0.035 * (k % 3) - 0.05, SIDA + 0.022 + 0.026 * Math.floor(k / 3), s.drag[1] + 0.02 + 0.003 * k); });
  U.TACKE.forEach((m, k) => m.visible = pa && k < s.tacke);
  scen.updateMatrixWorld(true);
  let h = '';
  if (s.kontur) { const y = U.YTA[s.kontur]; y.m.visible = true; scen.updateMatrixWorld(true); const A = KR.affin(y.m, y.r); y.m.visible = false; const k = Math.hypot(A.m[0], A.m[1]);
    const d = DRAG[s.kontur], n = s.delar || d.length; h += `<g transform="matrix(${A.m.join(' ')})">${d.slice(0, n).map(p => `<path d="${p}" fill="none" stroke="#4a3226" stroke-width="${8 / k}" stroke-linecap="round"/>`).join('')}</g>`;
    const [x, yy] = KR.skarm(s.kontur === 'karra' ? v3(KARRA[0] + (n === 1 ? 0.13 : 0.3), SIDA + 0.15, KARRA[1]) : v3(KRATTA[0] + 0.08, SIDA + 0.2, KRATTA[1])); h += kritaBild(x, yy, { s: KRITAN.SKALA_SCEN * 1.25, v: 140 }); }
  for (const [t, q] of s.siffra || []) { const [x, y] = KR.skarm(v3(...q)); h += `<text x="${x}" y="${y}" font-family="Fredoka, Arial Rounded MT Bold" font-weight="700" font-size="150" text-anchor="middle" fill="#E2463A" stroke="#fff" stroke-width="14" paint-order="stroke">${t}</text>`; }
  if (s.glimt) for (const q of s.glimt) { const [x, y] = KR.skarm(v3(...q)); h += `<path d="M${x} ${y - 46}Q${x + 6} ${y - 6} ${x + 46} ${y}Q${x + 6} ${y + 6} ${x} ${y + 46}Q${x - 6} ${y + 6} ${x - 46} ${y}Q${x - 6} ${y - 6} ${x} ${y - 46}Z" fill="#FFF3B0" stroke="#fff" stroke-width="5"/>`; }
  if (s.zz) { const [x, y] = KR.skarm(v3(...s.zz)); [0, 1, 2].forEach(k => h += `<text x="${x + k * 46}" y="${y - k * 52}" font-family="Fredoka" font-weight="700" font-size="${50 + k * 16}" fill="#fff" stroke="#4a3226" stroke-width="8" paint-order="stroke">z</text>`); }
  $('ov').innerHTML = h; DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
