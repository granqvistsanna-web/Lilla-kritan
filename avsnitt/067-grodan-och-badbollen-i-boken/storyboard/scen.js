// 067: stillbilderna till storyboarden (grind 5), samma uppslag som scenen. window.rad(s) ställer boken i radens läge och ritar.
// Grodan är den riktiga riggen här (blåsa, kasta och strået är det osäkra och ska prövas före rörelsen).
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, scenen, kontur, vik, stall, ljuset, djupskarpa, figurKort, kritan, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { HUVUDSAK, FH, BOLL, BOLLPOS, DAMM, STRAPOS, STRAL, byggUppslaget } from './uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), VY = { ...BOKVYER, ...U.VY };
window.HAND = { l: [180, 668], r: [838, 665], kant: 8, mun: [514, 392] };
const L = await v2rigg('grodan-gurra'), FOT = 926, G = L.figur(512, FOT, 1, $('figurer'));
// blåsa: kinderna rundas ut (kroppens gröna, ljusare mitt) och blir rosigare; ritas bakom de rosa kinderna
G.querySelector('.drag').insertAdjacentHTML('afterbegin', ['0', '1'].map(i => `<ellipse class="puff" rx="100" ry="82" fill="url(#puffg)"/>`).join('')
  + '<radialGradient id="puffg"><stop offset="0" stop-color="#8DBE65"/><stop offset=".6" stop-color="#86B75E"/><stop offset="1" stop-color="#80B058"/></radialGradient>');
const puffa = k => { [[300, 388], [724, 388]].forEach(([x, y], i) => { const e = G.querySelectorAll('.puff')[i]; e.setAttribute('cx', x); e.setAttribute('cy', y); e.setAttribute('transform', `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`); e.setAttribute('opacity', k > 0.05 ? 1 : 0); });
  G.querySelectorAll('.kind').forEach(e => { e.setAttribute('rx', 34 + 14 * k); e.setAttribute('ry', 20 + 12 * k); }); };
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 168, hojd: FH }), groda = FIG.m;
const KR = kritan(cam), DRAG = await kontur(HUVUDSAK + '-kontur.json');
ljuset(scen); const DOF = djupskarpa(SC);
const STAR = [...U.BAK, ...U.SKOG, ...U.VASSEN, U.NACK, U.PL_K].sort((a, b) => a.z - b.z);
STAR.forEach((k, i, a) => k.hog = 0.004 + 0.001 * (a.length - i));

const P = o => ({ ...L.POSE0, ...o, armar: o.armar || [0, 0], fram: [0, 0] });
// strået: i handen (höger i bild, lodrätt), sträckt mot oss, eller platt linje i luften
const straPos = (s, f) => { const g = v3(f.p[0], SIDA, f.p[1]);
  if (s === 'hand') return { p: g.add(v3(0.15, 0.16, 0.012)), r: Math.PI / 2 - 0.06, k: 1 };
  if (s === 'dig') return { p: g.add(v3(0.1, 0.1, 0.3)), r: Math.PI / 2 - 0.22, k: 1.2 };
  return { p: v3(STRAPOS[0], SIDA + 0.1, STRAPOS[1]), r: 0.1, k: 1 }; };

window.rad = async s => {
  U.satt(s.parm ? 2 : 0); for (const k of STAR) stall(k, s.kort ? 1 : 0);
  // grodan
  const f = s.fig; groda.visible = !!f && !!s.parm;
  let g = v3(0, SIDA, 0);
  if (f) { g = v3(f.p[0], SIDA, f.p[1]); groda.position.set(f.p[0], FIG.y, f.p[1]); vik(FIG, 1); }
  // kameran före texturen (kanten räknas mot avståndet)
  const [pos, mal, fov] = VY[s.vy](g); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); cam.updateMatrixWorld(true);
  if (f) { let a = L.blanda('neutral', f.e, 1);
    if (f.puff) a = { ...a, mun: [5.5, 10, 0, 464], streck: 0, kind: 1, ogonS: [1.04, 0.94], bryn: 0.6, brynY: [-4, -4] };
    if (f.kors) a = { ...a, mun: [5, 7, 0, 464], streck: 0 };
    L.rita(G, a, P(f.po));
    puffa(f.puff || 0);
    if (f.kors) [...G.querySelectorAll('.oga')].forEach((o, i) => { const m = o.getAttribute('transform'); o.setAttribute('transform', m.replace(/translate\(([-\d.]+) ([-\d.]+)\)/, (_, x, y) => `translate(${+x + (i ? -11 : 11)} ${+y - 13})`)); });
    await FIG.textur(1); }
  // bollen
  const b = s.boll; U.stallBoll(b || {}); U.bollSkugga.visible = false;
  if (b && b.p) { const v = Math.hypot((b.p[0] - DAMM.x) / DAMM.rx, (b.p[2] - DAMM.z) / DAMM.rz), hh = b.p[1] - SIDA - b.d * 0.45;
    if (hh < 0.02 && v > 1) { U.bollSkugga.visible = true; U.bollSkugga.position.set(b.p[0], SIDA + 0.001, b.p[2] + 0.004); U.bollSkugga.scale.setScalar(b.d * 0.9); } }
  U.boll.visible &&= !!s.parm;
  // ringar: bollen och ankungen i vattnet
  { const v = b?.p && Math.hypot((b.p[0] - DAMM.x) / DAMM.rx, (b.p[2] - DAMM.z) / DAMM.rz) < 0.95 && b.p[1] < SIDA + b.d * 0.5; U.ring(0, v ? b.p[0] : 0, v ? b.p[2] : 0, v ? b.d * 0.95 : 0); }
  { const a = s.anka?.sim && s.parm && s.vy !== 'vass0' && s.anka; U.ring(1, a ? a.p[0] - 0.012 : 0, a ? a.p[1] : 0, a ? 0.115 : 0); }
  // ankungen
  U.anka.visible = !!s.anka && !!s.parm;
  if (s.anka) { const { p, sim, pa } = s.anka; U.anka.position.set(p[0], SIDA + (sim ? -U.SIMSANK : 0.003), p[1]); await U.ritaAnka({ ...pa, vatten: !!sim }); }
  // strået och bären
  U.STRA.visible = s.stra === 'hand' || s.stra === 'dig';
  const st = U.STRA.visible && straPos(s.stra, f); if (st) { U.STRA.position.copy(st.p); U.STRA.rotation.z = st.r; U.STRA.scale.setScalar(st.k); }
  U.BAREN.forEach((m, i) => { const q = s.bar[i]; m.visible = q !== null && !!s.parm; m.rotation.z = 0; m.scale.setScalar(1);
    if (q === 'p') m.position.set(...U.barPa(i));
    else if (q === 'h') m.position.set(f.p[0] - 0.15 - 0.03 * (i - 1), SIDA + 0.155, f.p[1] + 0.008 + i * 0.002);
    else if (q === 'n') { m.position.copy(U.anka.position).add(U.ankaPx([800, 356])).add(v3(0, 0, 0.002)); m.rotation.z = -0.3; }
    else if (Array.isArray(q)) { m.position.set(q[0], SIDA + U.BH * 0.46, q[1]); m.rotation.z = 0.6 - i * 0.7; }
    else if (st) { const d = (s.stra === 'dig' ? 0.06 : -0.005) + q * 0.042; m.position.copy(st.p).add(v3(Math.cos(st.r), Math.sin(st.r), 0).multiplyScalar(d * st.k)).add(v3(0, 0, 0.003 + 0.001 * q)); m.rotation.z = st.r - Math.PI / 2; m.scale.setScalar(st.k); } });
  scen.updateMatrixWorld(true);
  // kritans streck och kritan (här färdigritat, i väntläget)
  let h = '';
  const [sx, sy] = [960, 540], linje = d => `<path d="${d}" fill="none" stroke="#4a3226" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (s.kontur) { U.BOLLKORT.m.visible = true; scen.updateMatrixWorld(true); const A = KR.affin(U.BOLLKORT.m, U.BOLL_R); U.BOLLKORT.m.visible = false;
    const k = Math.hypot(A.m[0], A.m[1]); h += `<g transform="matrix(${A.m.join(' ')})">${DRAG.map(d => `<path d="${d}" fill="none" stroke="#4a3226" stroke-width="${8 / k}" stroke-linecap="round"/>`).join('')}</g>`; }
  if (s.stra === 'kontur') { const c = v3(STRAPOS[0], SIDA + 0.1, STRAPOS[1]), [x0, y0] = KR.skarm(c.clone().add(v3(-STRAL / 2, 0, 0))), [x1, y1] = KR.skarm(c.clone().add(v3(STRAL / 2, 0.02, 0)));
    h += linje(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - 14} ${x1} ${y1}`); }
  if (s.kritan) { const [x, y] = s.kritan === 'boll' ? KR.skarm(v3(BOLLPOS[0] - 0.14, SIDA + 0.14, BOLLPOS[1])) : KR.skarm(v3(STRAPOS[0] + 0.02, SIDA + 0.19, STRAPOS[1]));
    h += kritaBild(x, y, { s: KRITAN.SKALA_SCEN * 1.25, v: 140 }); }
  if (s.siffra && st) { const q = st.p.clone().add(v3(0.1, 0.02 + (s.siffra - 1) * 0.042, 0)), [x, y] = KR.skarm(q); h += `<text x="${x}" y="${y + 44}" font-family="Fredoka, Arial Rounded MT Bold" font-weight="700" font-size="130" text-anchor="middle" fill="#E2463A" stroke="#fff" stroke-width="12" paint-order="stroke">${s.siffra}</text>`; }
  $('ov').innerHTML = h;
  DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
