// 091 grind 2: stillbilderna i Kritans bok (manus.md, prov P1–P3) på bondgårdens uppslag ur 075, utan ladugård och traktor:
// himlen, kullarna och staketet längst bak, gräsplätten i mitten. Fordonen läggs ihop ur sina delar (assets/rekvisita/<f>/<f>-rigg.json,
// klippta med verktyg/klipp_fordon.py) i den pose bilden behöver. Ögon och mun i kod kommer i grind 3.
// node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/grind2/p.mjs (från repots rot)
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, mat, stall, ljuset, djupskarpa, kontur } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, MW, LEOH, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), { kort } = U;
for (const r of [SC.R, SC.renderer, SC.komp?.renderer]) if (r) r.localClippingEnabled = true;
const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h }); stall(k, 1); return k; };
const av = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
const flytta = (k, x, z) => { const d = x - k.x; k.m.position.x = x; k.m.position.z = z; if (k.flik) { k.flik.position.x += d; k.flik.position.z = z + 0.004; } k.x = x; k.z = z; };
U.satt(2);

// ---- uppslag 1 utan ladugård, traktor, halmbal, hink och buske; staketet dras ut längs hela baksidan ----
for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) av(k);
for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 1 ? stall(k, 1) : av(k); for (const m of ks.plattor || []) m.visible = false; }
for (const k of U.BAK) stall(k, 1);
const [LADA, , ST1, ST2, , TRAD2, TRAKTOR, HALMBAL, HINK] = U.UPP[1];
for (const k of [LADA, TRAD2, TRAKTOR, HALMBAL, HINK, U.UPP[1][9]]) av(k);
U.UPP[1].slice(10).forEach(av);
const STAKET = ST1.m.material.map, STZ = -0.31;
for (let x = -0.32; x < 1.05; x += 0.231) K(STAKET, 0.14, x, STZ);

// ---- fordonen: delarna ihop i en pose (vinklar i grader moturs, som i rörelseprovet) ----
const PX = 0.3 / 1130;   // världsenheter per px i 2048-filen: grävskopans kaross ca 0,3 hög, leoparden 0,34
async function fordon(namn, pose = {}) {
  const mapp = `${RQ}${namn}/`, rigg = await (await fetch(`${mapp}${namn}-rigg.json`)).json(), PAD = 900;
  const c = duk(2048 + 2 * PAD, 2048 + PAD), q = c.getContext('2d'), I = async f => bild(mapp + f);
  const vrid = (p, cc, a) => { const r = -a * Math.PI / 180, dx = p[0] - cc[0], dy = p[1] - cc[1]; return [cc[0] + dx * Math.cos(r) - dy * Math.sin(r), cc[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const lagg = (im, v, a, dit = v) => { q.save(); q.translate(dit[0] + PAD, dit[1] + PAD); q.rotate(-a * Math.PI / 180); q.drawImage(im, -v[0], -v[1]); q.restore(); };
  q.drawImage(await I(rigg.fil_kaross), PAD, PAD);
  const D = rigg.delar;
  if (namn === 'gravskopa') { const a = pose.arm ?? 0, s = pose.skopa ?? 0;
    lagg(await I(D.arm.fil), D.arm.vrid, a); lagg(await I(D.skopa.fil), D.skopa.vrid, a + s, vrid(D.skopa.vrid, D.arm.vrid, a)); }
  if (namn === 'tippbil') lagg(await I(D.flak.fil), D.flak.vrid, pose.flak ?? 0);
  if (namn === 'kran') { const a = pose.bom ?? 0, topp = vrid(rigg.rep.fran, D.bom.vrid, a), ned = pose.ned ?? 0;
    lagg(await I(D.bom.fil), D.bom.vrid, a);
    const krok = [topp[0], topp[1] + (D.krok.vrid[1] - rigg.rep.fran[1]) + ned];
    q.strokeStyle = rigg.rep.farg; q.lineWidth = rigg.rep.bredd; q.lineCap = 'round'; q.beginPath(); q.moveTo(topp[0] + PAD, topp[1] + PAD); q.lineTo(krok[0] + PAD, krok[1] + PAD + 12); q.stroke();
    lagg(await I(D.krok.fil), D.krok.vrid, 0, krok); }
  for (const h of rigg.hjul) q.drawImage(await I(h.fil), PAD, PAD);
  const t = trim(c); return { map: tex(t), h: t.height * PX };
}
// ett fordon som kort; kant = 'v' eller 'h' klipper bort allt utanför bokens vänstra/högra kant (bara delen sticker in)
async function fordonKort(namn, pose, x, z, kant) {
  const { map, h } = await fordon(namn, pose), k = K(map, h, x, z, { flik: !kant, sank: 0.012 });
  if (kant) k.m.material.clippingPlanes = [new THREE.Plane(v3(kant === 'v' ? 1 : -1, 0, 0), MW / 2 - 0.02)];
  return k;
}

// ---- sandlådan, rutschkanan och ritningen (kritans kontur av samma bilder) ----
async function teckning(fil) { const d = await kontur(fil + '-kontur.json'), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 62; q.lineCap = q.lineJoin = 'round'; for (const s of d) q.stroke(new Path2D(s)); return tex(trim(c)); }
const SL = [-0.36, 0.1, 0.15], RK = [0.3, 0.06, 0.34];   // [x, z, höjd]
const SAND = K(await lad(RQ + 'sandlada/cut/sandlada.png'), SL[2], SL[0], SL[1]);
const RUTSCH = K(await lad(RQ + 'rutschkana-gul/cut/rutschkana-gul.png'), RK[2], RK[0], RK[1]);
const SANDK = K(await teckning(RQ + 'sandlada/cut/sandlada'), SL[2], SL[0], SL[1], { flik: false });
const RUTSCHK = K(await teckning(RQ + 'rutschkana-gul/cut/rutschkana-gul'), RK[2], RK[0], RK[1], { flik: false });

// ---- fordonen i bilderna ----
const P1 = { grav: await fordonKort('gravskopa', { arm: -8, skopa: 10 }, -MW / 2 + 0.04, 0.05, 'v'),
  tipp: await fordonKort('tippbil', { flak: 0 }, MW / 2 + 0.02, 0.05, 'h'),
  kran: await fordonKort('kran', { bom: 100, ned: 120 }, MW / 2 + 0.06, 0.0, 'h') };
const HELA = { grav: await fordonKort('gravskopa', {}, -0.9, -0.2), tipp: await fordonKort('tippbil', {}, -0.3, -0.22), kran: await fordonKort('kran', {}, 0.86, -0.2) };
const FORDON = [...Object.values(P1), ...Object.values(HELA)];
const LEO = U.LEO;

// kritan: samma markering som i 075/080
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.0975; sp.rotation.x = Math.PI; kritan.add(kr, sp); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }
ljuset(scen); const DOF = djupskarpa(SC);

const HEL = [v3(0.0, 0.52, 2.15), v3(0.0, 0.34, -0.05), 33];
const BILDER = {
  'p1a-gravskopan-armen': { vy: [v3(-0.95, 0.4, 1.45), v3(-0.95, 0.27, 0.0), 31], fordon: [P1.grav], leo: [-0.42, 0.22], ritning: 1 },
  'p1b-tippbilen-flaket': { vy: [v3(0.95, 0.4, 1.45), v3(0.95, 0.27, 0.0), 31], fordon: [P1.tipp], leo: [0.4, 0.22], ritning: 1 },
  'p1c-kranen-kroken': { vy: [v3(0.92, 0.44, 1.55), v3(0.92, 0.3, 0.0), 31], fordon: [P1.kran], leo: [0.4, 0.22], ritning: 1 },
  'p2-lekplatsen-klar': { vy: HEL, fordon: Object.values(HELA), leo: [-0.04, 0.22], klar: 1 },
  'p3-ritningen': { vy: [v3(-0.03, 0.42, 1.55), v3(-0.03, 0.24, 0.05), 31], fordon: [], leo: [-0.04, 0.22], ritning: 1, kritan: 1 },
};
window.NAMN = Object.keys(BILDER);
window.visa = n => { const s = BILDER[n];
  for (const k of FORDON) syns(k, s.fordon.includes(k));
  syns(SAND, s.klar); syns(RUTSCH, s.klar); syns(SANDK, s.ritning); syns(RUTSCHK, s.ritning);
  flytta(LEO, ...s.leo); kritan.visible = !!s.kritan; kritan.position.set(RK[0] + 0.17, SIDA + 0.4, RK[1] + 0.06);
  const [pos, mal, fov] = s.vy; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render(); };
window.klar = true;
