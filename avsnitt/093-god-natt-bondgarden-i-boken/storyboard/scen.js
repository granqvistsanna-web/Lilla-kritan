// 093: stillbilderna till storyboarden (grind 5) i three.js-boken. Samma bok som stillbilderna i grind 2 (../grind2/boken.js, godkända 2026-12-17):
// 075:s uppslag 6 utan hönan, nattblå pärm med månen, lyktorna (lampa-stolpe tagning 1), sovläge A, kvällsljuset i fem steg.
// window.rad(s) ställer boken i radens läge (s ur rader.mjs). Rörelserna (gäspningar, traktorn som kör, kritan som färgar) kommer i grind 6.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, mat, stall, ljuset, djupskarpa, BONDGARD, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { DJUR, ALLA, byggUppslaget, LAD } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const G2 = new URL('../grind2/', import.meta.url).pathname, RQ = '/assets/rekvisita/';
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen, { farg: '#2F3A6B', figur: (await bild(RQ + 'manen/cut/manen.png')) });
const { kort, UPP, BAK, ALLADJUR, satt, pa, SOLMOLN, insida } = U;
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
for (const [n, ks] of Object.entries(UPP)) for (const k of ks) { if (+n !== 6) syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
for (const k of Object.values(U.DJUREN)) syns(k, 0);
for (const k of [U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.KYCKLINGAR, ...U.KYCK6, ...U.ILADAN.map(i => i.k)]) syns(k, 0);
for (const k of Object.values(U.MAT || {})) if (k?.m) syns(k, 0);
syns(ALLADJUR.hona, 0);
const TRAKTOR = UPP[6].find(k => Math.abs(k.x + 1.02) < 0.01 && Math.abs(k.z + 0.42) < 0.01);   // uppslag-layout.json: traktorn x −1,02, z −0,42

// ---- sovande djur (liggande A), samma skala som de stående ----
const STAPX = { ko: 683, gris: 630, lamm: 780 };
const SOVER = {};
for (const n of ['ko', 'gris', 'lamm']) { const t = await lad(G2 + `kort/${n}-sover.png`), h = DJUR[n].h * t.image.height / STAPX[n];
  const [x, z] = n === 'lamm' ? [ALLA.ko[0] + 0.17, ALLA.ko[1] + 0.13] : n === 'gris' ? [ALLA.gris[0] + 0.07, ALLA.gris[1]] : ALLA[n];
  SOVER[n] = kort(t, h, x, z, { y: SIDA }); syns(SOVER[n], 0); }

// ---- lamporna (som grind 2) ----
const LAMPBILD = await lad(G2 + 'kort/lampan.png');
function glod(r = 0.09) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,226,150,0.85)'); g.addColorStop(0.35, 'rgba(255,205,120,0.35)'); g.addColorStop(1, 'rgba(255,200,110,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.set(r * 2, r * 2, 1); scen.add(s); return s; }
function lampa(x, z) {
  const H = 0.2; kort(LAMPBILD, H, x, z); const w = H * LAMPBILD.image.width / LAMPBILD.image.height;
  const gx = x + (655 / 854 - 0.5) * w, gy = SIDA + (1 - 760 / 1455) * H;
  const morkt = new THREE.Mesh(new THREE.CircleGeometry(0.019, 32), new THREE.MeshBasicMaterial({ color: '#2E3A6E', transparent: true, opacity: 0.8 })); morkt.scale.y = 1.25; morkt.position.set(gx, gy, z + 0.002); scen.add(morkt);
  const ljus = new THREE.PointLight('#FFC97A', 0, 0.6, 1.6); ljus.position.set(gx, gy, z + 0.05); scen.add(ljus);
  const s = glod(); s.position.set(gx, gy, z + 0.02);
  return { gx, gy, z, tand: on => { s.visible = on; ljus.intensity = on ? 0.9 : 0; morkt.visible = !on; } };
}
const LAMPOR = { ko: lampa(ALLA.ko[0] - 0.24, ALLA.ko[1] - 0.1), gris: lampa(ALLA.gris[0] + 0.2, ALLA.gris[1] - 0.1), lamm: lampa(ALLA.lamm[0] + 0.19, ALLA.lamm[1] - 0.1) };
// traktorns två strålkastare; dx flyttar traktorn (den kör in från vänster)
const TRAKT = (() => { const s = glod(0.045), l = new THREE.PointLight('#FFD08A', 0, 0.5, 1.6); scen.add(l);
  const X0 = TRAKTOR.m.position.x, F0 = TRAKTOR.flik?.position.x;
  return { gx: -0.85, gy: SIDA + 0.16, z: -0.39,
    satt(dx, on, syn = true) { TRAKTOR.m.position.x = X0 + dx; if (TRAKTOR.flik) TRAKTOR.flik.position.x = F0 + dx; syns(TRAKTOR, syn);
      s.position.set(-0.85 + dx, SIDA + 0.16, -0.39); l.position.set(-0.83 + dx, SIDA + 0.16, -0.3); s.visible = on && syn; l.intensity = on && syn ? 0.7 : 0; } }; })();
// ladugårdens runda fönster
const FONSTER = (() => { const lw = LAD[2] * 890 / 874, x = LAD[0] + (443 / 890 - 0.5) * lw, y = SIDA + (1 - 283 / 874) * LAD[2] - 0.01;
  const c = duk(128, 128), q = c.getContext('2d'); q.fillStyle = '#FFE08A'; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill();
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.068, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true })); m.position.set(x, y, LAD[1] + 0.004); scen.add(m);
  const s = glod(0.14); s.position.set(x, y, LAD[1] + 0.01);
  return { gx: x, gy: y, z: LAD[1], tand: on => { m.visible = on; s.visible = on; } }; })();

// ---- himlen: solen sjunker (rad 02–03), månen och fem stjärnor i en båge ----
const SOLEN = SOLMOLN[SOLMOLN.length - 1], SOLY = SOLEN.position.z;
const MANEN = pa(await lad(RQ + 'manen/cut/manen.png'), 0.26, 0.62, 1.12, 0.03);
const MANGLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,244,200,0.9)'); g.addColorStop(0.4, 'rgba(255,236,170,0.3)'); g.addColorStop(1, 'rgba(255,236,170,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.position.copy(MANEN.position); m.position.z -= 0.002; MANEN.parent.add(m); return m; })();
function stjarna() { const c = duk(160, 160), q = c.getContext('2d'), p = (r1, r2) => { q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? r2 : r1, a = -Math.PI / 2 + i * Math.PI / 5; q.lineTo(80 + r * Math.cos(a), 84 + r * Math.sin(a)); } q.closePath(); };
  q.lineJoin = 'round'; p(70, 34); q.fillStyle = '#fff'; q.fill(); p(58, 26); q.fillStyle = '#F6D04D'; q.fill(); return tex(c); }
const STPOS = [[-0.95, 1.2], [-0.55, 1.42], [-0.12, 1.5], [0.28, 1.4], [0.98, 1.25]];
const ST = stjarna(), STJARNOR = STPOS.map(([x, y], i) => pa(ST, 0.09, x, y, 0.03 + 0.001 * i));
function siffra(n) { const c = duk(220, 260), x = c.getContext('2d'); x.font = 'bold 220px "Fredoka", "Comic Sans MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = '#FFF'; x.lineWidth = 26; x.strokeText(n, 110, 140); x.fillStyle = '#3a2a20'; x.fillText(n, 110, 140); return tex(c); }
const SIFFROR = STPOS.map(([x, y], i) => pa(siffra(String(i + 1)), 0.11, x, y - 0.13, 0.031 + 0.001 * i));
const HIMLAR = []; insida.traverse(o => { if (o.isMesh && o.material?.color && !STJARNOR.includes(o) && !SIFFROR.includes(o) && o !== MANEN && o !== MANGLOD) HIMLAR.push(o.material); });
const SKY = [new THREE.Color('#F7C9B4'), new THREE.Color('#3B4A8C')];

// ---- zzz över de sovande (bara i vilorna) ----
const ZT = (() => { const c = duk(200, 200), q = c.getContext('2d'); q.font = 'bold 110px "Fredoka", "Comic Sans MS", sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.lineJoin = 'round'; q.strokeStyle = '#fff'; q.lineWidth = 16; q.strokeText('z', 100, 100); q.fillStyle = '#6F7FC8'; q.fillText('z', 100, 100); return tex(c); })();
const ZZZ = Object.fromEntries(['ko', 'gris', 'lamm'].map(n => { const g = new THREE.Group(), [x, z] = n === 'lamm' ? [ALLA.ko[0] + 0.25, ALLA.ko[1] + 0.13] : ALLA[n];
  [[0, 0, 0.035], [0.04, 0.05, 0.045], [0.09, 0.11, 0.055]].forEach(([dx, dy, s]) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: ZT, transparent: true, depthWrite: false })); m.scale.set(s, s, 1); m.position.set(dx, dy, 0); g.add(m); });
  g.position.set(x + 0.06, SIDA + DJUR[n].h * 0.62, z + 0.03); g.visible = false; scen.add(g); return [n, g]; }));

// ---- ljuset: steg 0 (kväll) till 5 (natt), aldrig svart (som grind 2) ----
const { hemi, ljus } = ljuset(scen, BONDGARD);
const H0 = [new THREE.Color('#FFE6D2'), new THREE.Color('#B9A9A0'), 1.9], H5 = [new THREE.Color('#8C9CDC'), new THREE.Color('#2A3260'), 0.75];
const S0 = [new THREE.Color('#FFC38E'), 1.5], S5 = [new THREE.Color('#B9C8F2'), 0.3];
const UNDANTAG = new Set([...HIMLAR]), TONADE = [];
scen.traverse(o => { if (o.isMesh && o.material?.isMeshLambertMaterial && !UNDANTAG.has(o.material) && o !== MANEN && !STJARNOR.includes(o) && !SIFFROR.includes(o)) TONADE.push([o.material, o.material.color.clone()]); });
const TON = [new THREE.Color('#FFE6D4'), new THREE.Color('#7480BC')];
function steg(n) { const k = n / 5;
  hemi.color.copy(H0[0]).lerp(H5[0], k); hemi.groundColor.copy(H0[1]).lerp(H5[1], k); hemi.intensity = H0[2] + (H5[2] - H0[2]) * k;
  ljus.color.copy(S0[0]).lerp(S5[0], k); ljus.intensity = S0[1] + (S5[1] - S0[1]) * k;
  STJARNOR.forEach((s, i) => s.visible = i < n); const sky = SKY[0].clone().lerp(SKY[1], 0.25 + 0.75 * k); for (const m of HIMLAR) m.color.copy(sky);
  const t = TON[0].clone().lerp(TON[1], k); for (const [m, c0] of TONADE) m.color.copy(c0).multiply(t); }
const DOF = djupskarpa(SC);

// kritan: samma markering som i 075/080/090
const kritan = new THREE.Group(); { const kr = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 20), mat(null, { color: '#F2C23A' })), sp = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 20), mat(null, { color: '#3a2a20' })); sp.position.y = -0.0975; sp.rotation.x = Math.PI; kr.add(sp); kritan.add(kr); kritan.rotation.set(0.3, 0, -0.6); scen.add(kritan); }

// ---- vyerna ----
const halv = ([x, z]) => () => [v3(x - 0.02, 0.42, z + 1.25), v3(x - 0.02, 0.2, z - 0.1), 30];
const VY = { ...BOKVYER,
  hel: () => [v3(-0.1, 0.62, 2.25), v3(-0.1, 0.42, -0.2), 34],
  trakt: () => [v3(-1.25, 0.46, 0.85), v3(-0.98, 0.2, -0.4), 30],
  ko: halv(ALLA.ko), gris: halv(ALLA.gris), lamm: halv(ALLA.lamm), lammko: halv([ALLA.ko[0] + 0.13, ALLA.ko[1]]),
  lykta: () => [v3(-0.22, 0.48, 1.75), v3(-0.22, 0.2, -0.05), 30],   // kon, lammet och lammets lykta (rad 20a–20)
  lad: () => [v3(LAD[0], 0.6, 1.5), v3(LAD[0], 0.45, LAD[1]), 32],
  sovande: () => [v3(-0.45, 0.45, 1.6), v3(-0.45, 0.2, -0.05), 30],
  himlen: () => [v3(-0.05, 0.95, 1.7), v3(-0.05, 1.05, -0.4), 30],   // stjärnorna och siffrorna (rad 25)
};
const KRITPOS = { ko: LAMPOR.ko, gris: LAMPOR.gris, lamm: LAMPOR.lamm, t: TRAKT, f: FONSTER };

window.rad = s => {
  const oppen = !!s.parm; satt(oppen ? 2 : 0);
  for (const k of BAK) stall(k, oppen ? 1 : 0);
  for (const k of UPP[6]) { syns(k, oppen); stall(k, oppen ? 1 : 0); }
  const sov = s.sover || [], t = s.tand || [];
  for (const d of ['ko', 'gris', 'lamm']) { syns(ALLADJUR[d], oppen && !sov.includes(d)); syns(SOVER[d], oppen && sov.includes(d)); LAMPOR[d].tand(oppen && t.includes(d)); ZZZ[d].visible = oppen && !!s.zzz && sov.includes(d); }
  TRAKT.satt(s.traktor === 'in' ? -0.25 : 0, t.includes('t'), oppen && !!s.traktor);
  FONSTER.tand(oppen && t.includes('f')); steg(s.steg || 0);
  SOLEN.visible = s.sol != null; if (s.sol != null) SOLEN.position.z = SOLY - s.sol;   // s.sol: så långt solen har sjunkit
  MANEN.visible = MANGLOD.visible = !!s.manen; MANGLOD.material.opacity = 0.25 + 0.1 * (s.steg || 0) + (s.manen === 'lyser' ? 0.35 : 0);
  SIFFROR.forEach((m, i) => m.visible = i < (s.siffror || 0));
  kritan.visible = !!s.kritan;
  if (s.kritan === 'mitt') kritan.position.set(-0.1, SIDA + 0.55, 0.3);
  else if (s.kritan) { const L = KRITPOS[s.kritan]; kritan.position.set(L.gx + 0.04, L.gy + 0.09, L.z + 0.03); }
  const [pos, mal, fov] = VY[s.vy](); cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render();
};
window.klar = true;
