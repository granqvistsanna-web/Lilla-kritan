// 093 grind 2: stillbilderna i Kritans bok (manus.md, prov P2 kvällsljuset i fem steg och P3 kritan släcker).
// Uppslaget är 075:s uppslag 6 (ladugården, traktorn till vänster, kon, grisen och lammet) utan hönan, med nattblå pärm.
// Lamporna är platshållare i kod tills Flow-lampan är vald (eller lampan.png i grind2/kort/ om den finns).
// Sovande djur: grind2/kort/<djur>-sover.png ur p1_sovande.py (liggande A).
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, mat, stall, ljuset, djupskarpa, BONDGARD } from '/produktion/three-rum/popupbok/uppslag.js';
import { DJUR, ALLA, byggUppslaget, LAD } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const HAR = new URL('./', import.meta.url).pathname, RQ = '/assets/rekvisita/';
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen, { farg: '#2F3A6B', figur: (await bild(RQ + 'manen/cut/manen.png')) });
const { kort, UPP, BAK, ALLADJUR, satt } = U;
satt(2);
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
for (const [n, ks] of Object.entries(UPP)) for (const k of ks) { +n === 6 ? stall(k, 1) : syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
for (const k of BAK) stall(k, 1);
for (const [n, k] of Object.entries(ALLADJUR)) n === 'hona' ? syns(k, 0) : stall(k, 1);
for (const k of Object.values(U.DJUREN)) syns(k, 0);
for (const k of [U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.KYCKLINGAR, ...U.KYCK6, ...U.ILADAN.map(i => i.k)]) syns(k, 0);
for (const k of Object.values(U.MAT || {})) if (k?.m) syns(k, 0);

// ---- sovande djur (liggande A), samma skala som de stående ----
const STAPX = { ko: 683, gris: 630, lamm: 780 };   // de stående kortens höjd i riggens px (075:s DJUR.h gäller den)
const SOVER = {};
for (const n of ['ko', 'gris', 'lamm']) { const t = await lad(HAR + `kort/${n}-sover.png`), h = DJUR[n].h * t.image.height / STAPX[n];
  const [x, z] = n === 'lamm' ? [ALLA.ko[0] + 0.17, ALLA.ko[1] + 0.13] : n === 'gris' ? [ALLA.gris[0] + 0.07, ALLA.gris[1]] : ALLA[n];   // lammet lägger sig framför, intill kon
  SOVER[n] = kort(t, h, x, z, { y: SIDA }); syns(SOVER[n], 0); }

// ---- lamporna: en stolpe med en lykta vid varje djur, traktorns lampor och ladugårdens fönster ----
let LAMPBILD = null; try { LAMPBILD = await lad(HAR + 'kort/lampan.png'); } catch {}
function glod(r = 0.09) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,226,150,0.85)'); g.addColorStop(0.35, 'rgba(255,205,120,0.35)'); g.addColorStop(1, 'rgba(255,200,110,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.set(r * 2, r * 2, 1); scen.add(s); return s; }
function lampa(x, z) {
  const H = 0.2; let gx = x + 0.04, gy = SIDA + H - 0.04, morkt;
  if (LAMPBILD) { kort(LAMPBILD, H, x, z); const w = H * LAMPBILD.image.width / LAMPBILD.image.height;
    gx = x + (655 / 854 - 0.5) * w; gy = SIDA + (1 - 760 / 1455) * H;   // glaset i lampa-stolpe.png (tagning 1)
    morkt = new THREE.Mesh(new THREE.CircleGeometry(0.019, 32), new THREE.MeshBasicMaterial({ color: '#2E3A6E', transparent: true, opacity: 0.8 })); morkt.scale.y = 1.25; morkt.position.set(gx, gy, z + 0.002); scen.add(morkt); }
  else { const post = new THREE.Mesh(new THREE.BoxGeometry(0.012, H, 0.012), mat(null, { color: '#9A6236' })); post.position.set(x, SIDA + H / 2, z); scen.add(post); }
  const ljus = new THREE.PointLight('#FFC97A', 0, 0.6, 1.6); ljus.position.set(gx, gy, z + 0.05); scen.add(ljus);
  const s = glod(); s.position.set(gx, gy, z + 0.02);
  return { gx, gy, z, tand: on => { s.visible = on; ljus.intensity = on ? 0.9 : 0; if (morkt) morkt.visible = !on; } };
}
const LAMPOR = { ko: lampa(ALLA.ko[0] - 0.24, ALLA.ko[1] - 0.1), gris: lampa(ALLA.gris[0] + 0.2, ALLA.gris[1] - 0.1), lamm: lampa(ALLA.lamm[0] + 0.19, ALLA.lamm[1] - 0.1) };   // bredvid djuret, inte bakom
// traktorn (075:s uppslag 6: x −1,02, z −0,42, h 0,36): två strålkastare fram, ett mjukt sken
const TRAKT = (() => { const s = glod(0.045); s.position.set(-0.85, SIDA + 0.16, -0.39); const l = new THREE.PointLight('#FFD08A', 0, 0.5, 1.6); l.position.set(-0.83, SIDA + 0.16, -0.3); scen.add(l);
  return { tand: on => { s.visible = on; l.intensity = on ? 0.7 : 0; } }; })();
// ladugårdens runda fönster (bildens px 443, 283 av 890 × 874)
const FONSTER = (() => { const lw = LAD[2] * 890 / 874, x = LAD[0] + (443 / 890 - 0.5) * lw, y = SIDA + (1 - 283 / 874) * LAD[2] - 0.01;
  const c = duk(128, 128), q = c.getContext('2d'); q.fillStyle = '#FFE08A'; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill();
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.068, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true })); m.position.set(x, y, LAD[1] + 0.004); scen.add(m);
  const s = glod(0.14); s.position.set(x, y, LAD[1] + 0.01);
  return { tand: on => { m.visible = on; s.visible = on; } }; })();

// ---- himlen (pärmens insida, som 075:s sol och moln): solen bort, månen på solens plats, fem stjärnor i en båge ----
const { pa, SOLMOLN, insida } = U;
SOLMOLN[SOLMOLN.length - 1].visible = false;   // solen har gått ner (rad 03)
const MANEN = pa(await lad(RQ + 'manen/cut/manen.png'), 0.26, 0.62, 1.12, 0.03);
function stjarna() { const c = duk(160, 160), q = c.getContext('2d'), p = (r1, r2) => { q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? r2 : r1, a = -Math.PI / 2 + i * Math.PI / 5; q.lineTo(80 + r * Math.cos(a), 84 + r * Math.sin(a)); } q.closePath(); };
  q.lineJoin = 'round'; p(70, 34); q.fillStyle = '#fff'; q.fill(); p(58, 26); q.fillStyle = '#F6D04D'; q.fill(); return tex(c); }
const ST = stjarna(), STJARNOR = [[-0.95, 1.2], [-0.55, 1.42], [-0.12, 1.5], [0.28, 1.4], [0.98, 1.25]].map(([x, y], i) => pa(ST, 0.09, x, y, 0.03 + 0.001 * i));
const HIMLAR = []; insida.traverse(o => { if (o.isMesh && o.material?.color && !STJARNOR.includes(o) && o !== MANEN) HIMLAR.push(o.material); });
const SKY = [new THREE.Color('#F7C9B4'), new THREE.Color('#3B4A8C')];
// ---- ljuset: steg 0 (kväll) till 5 (natt), aldrig svart ----
const { hemi, ljus } = ljuset(scen, BONDGARD);
const H0 = [new THREE.Color('#FFE6D2'), new THREE.Color('#B9A9A0'), 1.9], H5 = [new THREE.Color('#8C9CDC'), new THREE.Color('#2A3260'), 0.75];
const S0 = [new THREE.Color('#FFC38E'), 1.5], S5 = [new THREE.Color('#B9C8F2'), 0.3];
function steg(n) { const k = n / 5;
  hemi.color.copy(H0[0]).lerp(H5[0], k); hemi.groundColor.copy(H0[1]).lerp(H5[1], k); hemi.intensity = H0[2] + (H5[2] - H0[2]) * k;
  ljus.color.copy(S0[0]).lerp(S5[0], k); ljus.intensity = S0[1] + (S5[1] - S0[1]) * k;
  STJARNOR.forEach((s, i) => s.visible = i < n); const sky = SKY[0].clone().lerp(SKY[1], 0.25 + 0.75 * k); for (const m of HIMLAR) m.color.copy(sky);
  const t = TON[0].clone().lerp(TON[1], k); for (const [m, c0] of TONADE) m.color.copy(c0).multiply(t); }
const UNDANTAG = new Set([...HIMLAR]), TONADE = [];
scen.traverse(o => { if (o.isMesh && o.material?.isMeshLambertMaterial && !UNDANTAG.has(o.material) && o !== MANEN && !STJARNOR.includes(o)) TONADE.push([o.material, o.material.color.clone()]); });
const TON = [new THREE.Color('#FFE6D4'), new THREE.Color('#7480BC')];   // natten ska gå att läsa (aldrig svart)
const DOF = djupskarpa(SC);

// kritan: samma markering som i 075/080/090
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.0975; sp.rotation.x = Math.PI; kr.add(sp); kritan.add(kr); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }

// ---- bilderna ----
const HEL = [v3(-0.1, 0.62, 2.25), v3(-0.1, 0.42, -0.2), 34];
const halv = ([x, z]) => [v3(x - 0.02, 0.42, z + 1.25), v3(x - 0.02, 0.2, z - 0.1), 30];
const TRAKTV = [v3(-1.25, 0.46, 0.85), v3(-0.98, 0.2, -0.4), 30];
const BILDER = {
  '1-kvall': { rad: '02–04, steg 0', vy: HEL, steg: 0, tand: ['t', 'ko', 'gris', 'lamm', 'f'] },
  '2-traktorn': { rad: '06, steg 0', vy: TRAKTV, steg: 0, tand: ['t', 'ko', 'gris', 'lamm', 'f'] },
  '3-traktorn-slackt': { rad: '09, steg 1', vy: TRAKTV, steg: 1, tand: ['ko', 'gris', 'lamm', 'f'] },
  '4-kon-ligger': { rad: '12, steg 1', vy: halv(ALLA.ko), steg: 1, sover: ['ko'], tand: ['ko', 'gris', 'lamm', 'f'] },
  '5-kritan-slacker': { rad: '13a (P3), steg 1', vy: halv(ALLA.ko), steg: 1, sover: ['ko'], tand: ['gris', 'lamm', 'f'], kritan: 'ko' },
  '6-grisen': { rad: '16, steg 3', vy: halv(ALLA.gris), steg: 3, sover: ['ko', 'gris'], tand: ['lamm', 'f'] },
  '7-lammet': { rad: '19–20, steg 4', vy: halv([ALLA.ko[0] + 0.13, ALLA.ko[1]]), steg: 4, sover: ['ko', 'gris', 'lamm'], tand: ['f'] },
  '8-ladugarden': { rad: '21, steg 4', vy: [v3(LAD[0], 0.6, 1.5), v3(LAD[0], 0.45, LAD[1]), 32], steg: 4, sover: ['ko', 'gris', 'lamm'], tand: ['f'] },
  '9-alla-sover': { rad: '24–30, steg 5', vy: HEL, steg: 5, sover: ['ko', 'gris', 'lamm'], tand: [] },
};
window.NAMN = Object.keys(BILDER);
window.visa = n => { const s = BILDER[n], sov = s.sover || [], t = s.tand;
  for (const d of ['ko', 'gris', 'lamm']) { syns(ALLADJUR[d], !sov.includes(d)); syns(SOVER[d], sov.includes(d)); LAMPOR[d].tand(t.includes(d)); }
  TRAKT.tand(t.includes('t')); FONSTER.tand(t.includes('f')); steg(s.steg);
  kritan.visible = !!s.kritan; if (s.kritan) { const L = LAMPOR[s.kritan]; kritan.position.set(L.gx + 0.04, L.gy + 0.09, L.z + 0.03); }
  const [pos, mal, fov] = s.vy; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render(); };
window.klar = true;
