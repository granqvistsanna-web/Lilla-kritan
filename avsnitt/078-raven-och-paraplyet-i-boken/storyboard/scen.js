// 078: stillbilderna till storyboarden (grind 5), samma uppslag som scenen. window.rad(s) ställer boken i radens läge och ritar. Räven är riggen.
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, scenen, kontur, stall, vik, ljuset, djupskarpa, figurKort, kritan, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, FOT, TOPP, HEM, KOJA, TASS, LUT, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
const L = await v2rigg('raven-rut'), G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), rav = FIG.m;
const KR = kritan(cam), DRAG = { paraply: await kontur('/assets/rekvisita/paraply/cut/paraply-bok-kontur.json'), koja: await kontur('/assets/rekvisita/koja/cut/koja-kontur.json') };
const LJ = ljuset(scen, { himmel: ['#FFF8EC', '#D8B892', 2.2], sol: ['#FFE8CC', 2.2] }), DOF = djupskarpa(SC);
const STAR = [...U.BAK, ...U.SKOG].sort((a, b) => a.z - b.z); STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i));

window.rad = async s => {
  U.satt(s.parm ? 2 : 0); for (const k of STAR) stall(k, s.kort ? 1 : 0);
  const pa = !!s.kort, f = s.fig; rav.visible = !!f && pa;
  let g = v3(0, SIDA, 0); if (f) { g = v3(f.p[0], SIDA, f.p[1]); rav.position.set(f.p[0], FIG.y + (f.p[2] || 0), f.p[1]); vik(FIG, 1); rav.position.y += f.p[2] || 0; }
  const [pos, mal, fov] = VY[s.vy](g); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); cam.updateMatrixWorld(true);
  if (f) { L.rita(G, L.blanda('neutral', f.e, 1), { ...L.POSE0, ...f.po, armar: f.po.armar || [0, 0], fram: [0, 0] }); await FIG.textur(1); }
  // himlen, ljuset, regnet
  U.GRA.material.opacity = s.gra; U.GRA.visible = s.gra > 0; U.SOLEN.visible = pa && s.sol; U.MOLNEN.forEach(({ m }) => { m.visible = pa; m.material.color.set('#FFFFFF').lerp(new THREE.Color('#B4BDC6'), s.gra); });
  LJ.ljus.intensity = 2.2 - 0.75 * s.gra; LJ.ljus.color.set('#FFE8CC').lerp(new THREE.Color('#DCE6EE'), s.gra);
  U.RBAGE.visible = pa && s.bage > 0; if (s.bage) { U.RBAGE.material.map = U.RBAGE.customDepthMaterial.map = U.BAGEN[s.bage]; U.RBAGE.material.needsUpdate = true; }
  // paraplyet: i tassen, i luften (kritan ritar) eller stående på kroken
  const p = s.para; U.para.visible = !!p && pa; U.KSK.visible = !!p?.star && pa;
  if (p) { U.para.position.set(p.p[0] + (p.star ? 0 : TASS[0]), SIDA + (p.star ? U.PARANER : TASS[1]), p.p[1] - 0.012); U.para.rotation.z = p.lut ?? LUT; if (p.star) U.KSK.position.set(p.p[0] - 0.015, SIDA + 0.001, p.p[1] - 0.01); }
  const kj = pa && s.koja; U.koja.m.visible = !!kj; if (U.koja.flik) U.koja.flik.visible = !!kj;
  // djuren och lövet
  U.mus.satt(pa && s.mus?.p, s.mus || {}); U.ig.satt(pa && s.ig?.p, s.ig || {});
  U.LOV.visible = pa && !!s.lov; if (s.lov) { U.LOV.position.set(s.lov[0], SIDA + s.lov[2], s.lov[1]); U.LOV.rotation.z = s.lov[3] || 0; }
  // regnet går aldrig genom duken, kojan eller djuren: dropparna framför dem tas bort
  const skydd = [...(p && !p.star ? [[p.p[0] - 0.33, p.p[0] + 0.14, p.p[1] - 0.06]] : []), ...(kj ? [[KOJA[0] - 0.44, KOJA[0] + 0.44, KOJA[1] - 0.05]] : []), ...(f ? [[f.p[0] - 0.13, f.p[0] + 0.2, f.p[1] - 0.04]] : []), ...[s.mus, s.ig].filter(Boolean).map(d => [d.p[0] - 0.1, d.p[0] + 0.1, d.p[1] - 0.03])];
  U.REGN.forEach((m, i) => { const { x, z } = m.position; m.visible = pa && i / U.REGN.length < s.regn && !skydd.some(([a, b, c]) => x > a && x < b && z > c); });
  U.RINGAR.forEach((m, i) => { const { x, z } = m.position; m.visible = pa && i / U.RINGAR.length < s.regn && !skydd.some(([a, b, c]) => x > a && x < b && z > c - 0.1); });
  U.DROPPAR.forEach((m, i) => { const d = s.droppar?.[i]; m.visible = !!d && pa; if (d) { m.position.set(d[0], SIDA + d[1], d[2]); m.rotation.z = d[3] || 0; } });
  scen.updateMatrixWorld(true);
  let h = '';
  if (s.kontur) { const y = U.YTA[s.kontur], syns = y.m.visible; y.m.visible = true; scen.updateMatrixWorld(true); const A = KR.affin(y.m, y.r); y.m.visible = false; U.KSK.visible = false; const k = Math.hypot(A.m[0], A.m[1]);
    h += `<g transform="matrix(${A.m.join(' ')})">${DRAG[s.kontur].slice(0, s.delar || 99).map(q => `<path d="${q}" fill="none" stroke="#4a3226" stroke-width="${8 / k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
    const [x, yy] = A.p(s.krita || [y.r.W * 0.8, y.r.H * 0.3]); h += kritaBild(x, yy, { s: KRITAN.SKALA_SCEN * 1.25, v: 140 }); }
  for (const [t, q] of s.siffra || []) { const [x, y] = KR.skarm(v3(...q)); h += `<text x="${x}" y="${y}" font-family="Fredoka, Arial Rounded MT Bold" font-weight="700" font-size="150" text-anchor="middle" fill="#E2463A" stroke="#fff" stroke-width="14" paint-order="stroke">${t}</text>`; }
  for (const q of s.glimt || []) { const [x, y] = KR.skarm(v3(...q)); h += `<path d="M${x} ${y - 46}Q${x + 6} ${y - 6} ${x + 46} ${y}Q${x + 6} ${y + 6} ${x} ${y + 46}Q${x - 6} ${y + 6} ${x - 46} ${y}Q${x - 6} ${y - 6} ${x} ${y - 46}Z" fill="#FFF3B0" stroke="#fff" stroke-width="5"/>`; }
  $('ov').innerHTML = h; DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
