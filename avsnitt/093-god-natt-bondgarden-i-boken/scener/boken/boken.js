// 093 God natt, bondgården i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget är 075:s uppslag 6
// med nattblå pärm och månen (som storyboardens scen.js) och raderna i ../../storyboard/rader.mjs. Ett uppslag, inga sidvändningar.
// Kvällen blir ett steg mörkare vid varje god natt (steg 0–5, aldrig svart). Kritan färgar varje sken nattblått (kritan-ritar.js: en ring kring
// skenet och en nattblå fyllning inifrån och ut), en stjärna poppar upp på himlen. Djuren är bildrutor ur riggarna (djurkort.py): de blinkar,
// gäspar och lägger sig med benen vikta under kroppen (Sanna 2026-12-17: "improve legs look for animation sleeping animal poses").
// Ljuset är mjukt (Sanna 2026-12-17: "soften light"): små varma sken med låg styrka, och de tonas ut i stället för att slockna.
// Scenens t = 0 är rad 01.
//   node avsnitt/093-god-natt-bondgarden-i-boken/scener/render.mjs avsnitt/093-god-natt-bondgarden-i-boken/scener/boken 3 12 40
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, vik, SLUTET, fallning, kritan, ljuset, BONDGARD, djupskarpa,
  kamera, starta, mat, BOKVYER } from '/produktion/three-rum/popupbok/uppslag.js';
import { DJUR, ALLA, byggUppslaget, LAD, VAND6 } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, ROSTMAPP } = RD, N = RM.N, L_ = RM.L, { TAL, MATTA } = RM;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const PI = Math.PI, RQ = '/assets/rekvisita/', HAR = new URL('./', import.meta.url).pathname, G2 = new URL('../../grind2/', import.meta.url).pathname;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen, { farg: '#2F3A6B', figur: (() => {   // pärmen: en månskära (en hel måne blev ett svart hål i medaljongen)
  const c = duk(512, 512), q = c.getContext('2d'); q.fillStyle = '#000'; q.beginPath(); q.arc(256, 256, 230, 0, 7); q.fill();
  q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(366, 196, 200, 0, 7); q.fill(); return c; })() });
const { kort, UPP, BAK, ALLADJUR, pa, SOLMOLN, insida } = U;
const DOF = djupskarpa(SC), KR = kritan(cam), { skarm } = KR;
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v && k.m.rotation.x < 0.6; };

// ---- bara uppslag 6, utan hönan, leoparden och kärran (som storyboarden) ----
for (const [n, ks] of Object.entries(UPP)) if (+n !== 6) { for (const k of ks) syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
for (const k of [...Object.values(U.DJUREN), ...Object.values(ALLADJUR), U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.KYCKLINGAR, ...U.KYCK6, ...U.ILADAN.map(i => i.k)]) syns(k, 0);
for (const k of Object.values(U.MAT || {})) if (k?.m) syns(k, 0);
if (U.LERPOLEN) U.LERPOLEN.visible = false;
const TRAKTOR = UPP[6].find(k => Math.abs(k.x + 1.02) < 0.01 && Math.abs(k.z + 0.42) < 0.01);

// ---- djuren: bildrutor ur riggarna, alla i samma ruta (foten står still när rutan byts) ----
const DK = {};
for (const n of ['ko', 'gris', 'lamm']) {
  const info = await (await fetch(`${HAR}kort/${n}.json`)).json(), T = {};
  for (const l of info.lagen) { const t = tex(await bild(`${HAR}kort/${n}-${l}.png`)); T[l] = t; }
  const h = DJUR[n].h * info.H / info.star, [x, z] = ALLA[n], k = kort(T.star, h, x, z, { y: SIDA - info.sank * h });
  if (VAND6.includes(n)) k.m.scale.x = -1;
  DK[n] = { k, T, h, x0: x, z0: z, nu: 'star', fdx: k.flik ? k.flik.position.x - x : 0, fdz: k.flik ? k.flik.position.z - z : 0 };
}
function ruta_(n, l) { const d = DK[n]; if (d.nu === l) return; d.nu = l; d.k.m.material.map = d.T[l]; d.k.m.customDepthMaterial.map = d.T[l]; d.k.m.material.needsUpdate = d.k.m.customDepthMaterial.needsUpdate = true; }
// var lammet lägger sig: framför och intill kon (som grind 2), och vägen dit framför grisen (inget går genom något)
const LAMMLIGG = [ALLA.ko[0] + 0.19, ALLA.ko[1] + 0.21], LAMMVAG = [ALLA.lamm, [ALLA.lamm[0] - 0.12, 0.29], [-0.42, 0.29], LAMMLIGG];
const LIGG = ['ligg-1', 'ligg-2', 'ligg-3', 'ligg-4', 'ligg-5'];
// [när det lägger sig, hur länge]; gäspet [start, längd]; lammets promenad [start, slut]
const LAGGER = { ko: [S('12') + 0.2, 1.4], gris: [S('15') + 0.2, 1.5], lamm: [S('19') + 2.1, 1.1] };
const GASP = { ko: [S('11') + 0.15, 1.6], lamm: [S('18') + 0.15, 1.2] }, GA = [S('19') + 0.1, S('19') + 2.0];
const SOMNAT = { ko: S('13'), gris: S('16'), lamm: S('20') };   // efter god natt: zzz
const blink = (t, i) => ((t + 1.3 * i) % (3.7 + 0.8 * i)) < 0.14;
const andas = t => 1 + 0.012 * Math.sin(2 * PI * t / 4);   // period 4 s (manus)
function lagvag(t) {   // lammets plats på vägen (jämn fart, mjuk start och stopp)
  const u = mjuk(k01((t - GA[0]) / (GA[1] - GA[0]))), seg = LAMMVAG.slice(1).map((p, i) => Math.hypot(p[0] - LAMMVAG[i][0], p[1] - LAMMVAG[i][1])), tot = seg.reduce((a, b) => a + b);
  let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const f = d / seg[i], a = LAMMVAG[i], b = LAMMVAG[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; } d -= seg[i]; }
  return LAMMLIGG; }
function djuren(t) {
  for (const [i, n] of ['ko', 'gris', 'lamm'].entries()) {
    const d = DK[n], m = d.k.m, [l0, ld] = LAGGER[n], g = GASP[n];
    let l = 'star', sy = 1, sx = 1, x = d.x0, z = d.z0, y = 0;
    if (t >= l0) { const u = k01((t - l0) / ld); l = u < 1 ? LIGG[Math.min(4, Math.floor(u * 5))] : 'sover'; if (u >= 1) sy = andas(t + i); }
    else if (g && t >= g[0] && t < g[0] + g[1]) { l = 'gasp'; sy = 1 + 0.025 * bump(g[0], g[0] + g[1], t, 0.35); }
    else if (blink(t, i)) l = 'blunda';
    if (n === 'ko' && t > S('19') + 3.3 && t < S('19') + 4.4) l = 'sover-oga';   // kon öppnar ena ögat när lammet har lagt sig, och blundar igen
    if (n === 'gris' && t >= l0) { const u = mjuk((t - l0 - 0.6) / 1.2); sx = 1 - 0.03 * u; sy *= 1 + 0.02 * u; }   // grisen drar ihop sig till en rundare boll
    if (n === 'lamm') {
      if (t >= GA[0]) [x, z] = lagvag(t);
      if (t >= GA[0] && t < GA[1]) { const fas = (t - GA[0]) * 3.2; l = Math.floor(fas) % 2 ? 'ga-1' : 'ga-2'; y = 0.004 * Math.abs(Math.sin(PI * fas)) * bump(GA[0], GA[1], t, 0.25); }   // små steg, inga hopp
    }
    ruta_(n, l); m.scale.set((VAND6.includes(n) ? -1 : 1) * sx, sy, 1);
    m.position.x = x; m.position.z = z; m.position.y = d.k.y + y; if (d.k.flik) { d.k.flik.position.x = x + d.fdx; d.k.flik.position.z = z + d.fdz; }
  }
}

// ---- lamporna: lyktan på stolpen vid varje djur, traktorns strålkastare och ladugårdens fönster. Mjukt sken (Sanna: "soften light") ----
const LAMPBILD = await lad(G2 + 'kort/lampan.png');
function glod(r, a = 0.42) { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, `rgba(255,222,160,${a})`); g.addColorStop(0.3, `rgba(255,205,140,${a * 0.45})`); g.addColorStop(0.65, `rgba(255,200,130,${a * 0.12})`); g.addColorStop(1, 'rgba(255,200,130,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.set(r * 2, r * 2, 1); scen.add(s); return s; }
const LAMPKORT = [];
function lampa(x, z, av) {
  const H = 0.2, k = kort(LAMPBILD, H, x, z); LAMPKORT.push(k); const w = H * LAMPBILD.image.width / LAMPBILD.image.height;
  const gx = x + (655 / 854 - 0.5) * w, gy = SIDA + (1 - 760 / 1455) * H;
  const morkt = new THREE.Mesh(new THREE.CircleGeometry(0.019, 32), new THREE.MeshBasicMaterial({ color: '#2E3A6E', transparent: true, opacity: 0 })); morkt.scale.y = 1.25; morkt.position.set(gx, gy, z + 0.002); scen.add(morkt);
  const ljus = new THREE.PointLight('#FFD2A0', 0, 0.32, 2); ljus.position.set(gx, gy, z + 0.05); scen.add(ljus);
  const s = glod(0.075);
  return { gx, gy, z, k, av, satt(e, upp) { const p = k.m.position; s.position.set(gx, SIDA + (gy - SIDA) * upp, z + 0.02); morkt.position.y = s.position.y;
    s.material.opacity = e * upp; ljus.intensity = 0.16 * e * upp; morkt.material.opacity = 0.8 * (1 - e) * (upp > 0.95 ? 1 : 0); } };
}
// släcks när kritans fyllning är klar (rad …b börjar), tonas ut på 0,4 s
const LAMPOR = { ko: lampa(ALLA.ko[0] - 0.24, ALLA.ko[1] - 0.1, S('13b')), gris: lampa(ALLA.gris[0] + 0.2, ALLA.gris[1] - 0.1, S('16b')), lamm: lampa(ALLA.lamm[0] + 0.19, ALLA.lamm[1] - 0.1, S('20b')) };
const TRAKT = { s: glod(0.03, 0.4), l: new THREE.PointLight('#FFE2B8', 0, 0.22, 2), av: S('08b') }; scen.add(TRAKT.l);
const FONSTER = (() => { const lw = LAD[2] * 890 / 874, x = LAD[0] + (443 / 890 - 0.5) * lw, y = SIDA + (1 - 283 / 874) * LAD[2] - 0.01;
  const c = duk(128, 128), q = c.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, '#FFE6A6'); g.addColorStop(0.8, '#F8CF78'); g.addColorStop(1, '#E9B762');
  q.fillStyle = g; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill();
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.068, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true })); m.position.set(x, y, LAD[1] + 0.004); scen.add(m);
  const s = glod(0.11, 0.38); s.position.set(x, y, LAD[1] + 0.01);
  return { gx: x, gy: y, z: LAD[1], av: S('22b'), satt(e, upp) { m.visible = upp > 0.95; m.material.opacity = 0.15 + 0.85 * e; s.material.opacity = e * (upp > 0.95 ? 1 : 0); } }; })();
const tand = (t, av) => 1 - mjuk((t - av) / 0.4);

// ---- himlen: solen sjunker (rad 02–03), månen poppar fram (rad 04) och lyser starkare för varje steg, fem stjärnor i en båge ----
const SOLEN = SOLMOLN[SOLMOLN.length - 1], SOLZ = SOLEN.position.z;
const MANEN = pa(await lad(RQ + 'manen/cut/manen.png'), 0.26, 0.62, 1.12, 0.03);
const MANGLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,244,205,0.6)'); g.addColorStop(0.4, 'rgba(255,236,180,0.2)'); g.addColorStop(1, 'rgba(255,236,180,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.position.copy(MANEN.position); m.position.y += 0.002; m.rotation.copy(MANEN.rotation); MANEN.parent.add(m); return m; })();
function stjarna() { const c = duk(160, 160), q = c.getContext('2d'), p = (r1, r2) => { q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? r2 : r1, a = -PI / 2 + i * PI / 5; q.lineTo(80 + r * Math.cos(a), 84 + r * Math.sin(a)); } q.closePath(); };
  q.lineJoin = 'round'; p(70, 34); q.fillStyle = '#fff'; q.fill(); p(58, 26); q.fillStyle = '#F6D04D'; q.fill(); return tex(c); }
const STPOS = [[-0.95, 1.2], [-0.55, 1.42], [-0.12, 1.5], [0.28, 1.4], [0.98, 1.25]], ST = stjarna();
const STJARNOR = STPOS.map(([x, y], i) => pa(ST, 0.09, x, y, 0.03 + 0.001 * i));
for (const o of [MANEN, ...STJARNOR]) { const m = o.material; if (m?.emissive) { m.emissive.set('#FFFFFF'); m.emissiveMap = m.map; m.emissiveIntensity = 0.85; m.needsUpdate = true; } }   // lyser själva i natten
const STJTID = ['09', '13', '16', '20', '23'].map(id => S(id) + 0.2);   // stjärnan tänds på tindra-ljudet
const HIMLAR = []; insida.traverse(o => { if (o.isMesh && o.material?.color && !STJARNOR.includes(o) && o !== MANEN && o !== MANGLOD) HIMLAR.push(o.material); });
const SKY = [new THREE.Color('#F7C9B4'), new THREE.Color('#3B4A8C')];

// ---- ljuset: steg 0 (kväll) till 5 (natt), aldrig svart (grind 2, P2); ett steg tonas in på 2,5 s när stjärnan tänds ----
const { hemi, ljus } = ljuset(scen, { ...BONDGARD, moln: 0 });
const H0 = [new THREE.Color('#FFE6D2'), new THREE.Color('#B9A9A0'), 1.9], H5 = [new THREE.Color('#8C9CDC'), new THREE.Color('#2A3260'), 0.95];
const S0 = [new THREE.Color('#FFC38E'), 1.5], S5 = [new THREE.Color('#B9C8F2'), 0.3], TON = [new THREE.Color('#FFE6D4'), new THREE.Color('#7480BC')];
const TONADE = []; scen.traverse(o => { if (o.isMesh && o.material?.isMeshLambertMaterial && !HIMLAR.includes(o.material) && o !== MANEN && !STJARNOR.includes(o)) TONADE.push([o.material, o.material.color.clone()]); });
const stegVid = t => STJTID.reduce((s, a) => s + mjuk((t - a) / 2.5), 0);
function natten(t) { const k = stegVid(t) / 5;
  hemi.color.copy(H0[0]).lerp(H5[0], k); hemi.groundColor.copy(H0[1]).lerp(H5[1], k); hemi.intensity = H0[2] + (H5[2] - H0[2]) * k;
  ljus.color.copy(S0[0]).lerp(S5[0], k); ljus.intensity = S0[1] + (S5[1] - S0[1]) * k;
  const sky = SKY[0].clone().lerp(SKY[1], 0.25 + 0.75 * k); for (const m of HIMLAR) m.color.copy(sky);
  // rad 27–30: månskenet lyfter natten lite, så att de sovande syns (Sanna 2026-12-17: rad 27–30 för mörka)
  const lyft = mjuk((t - S('27')) / 3); hemi.intensity += 0.5 * lyft; hemi.color.lerp(new THREE.Color('#B4C0F0'), 0.3 * lyft); ljus.intensity += 0.15 * lyft;
  const ton = TON[0].clone().lerp(TON[1], k).lerp(new THREE.Color('#A8B2E0'), 0.4 * lyft); for (const [m, c0] of TONADE) m.color.copy(c0).multiply(ton);
  // solen sjunker bakom kullen på rad 03 (före repliken), månen kommer upp på rad 04
  const sol = t < S('03') ? 0.15 : 0.15 + 0.6 * mjuk((t - S('03') - 0.1) / 2.6); SOLEN.position.z = SOLZ - sol; SOLEN.visible = t < S('04') + 0.3;
  const mu = reser((t - S('04') - 0.2) / 0.5); MANEN.visible = mu > 0.01; MANEN.scale.setScalar(Math.max(0.01, mu));
  MANGLOD.visible = MANEN.visible; MANGLOD.material.opacity = mu * (0.3 + 0.08 * stegVid(t) + 0.35 * bump(S('28') + 0.3, slut('30v') + 2, t, 0.8)) * (1 + 0.04 * Math.sin(t * 2 * PI / 6));
  STJARNOR.forEach((s, i) => { const e = reser((t - STJTID[i]) / 0.4); s.visible = e > 0.01;
    const glimt = bump(STJTID[i] + 0.3, STJTID[i] + 0.9, t, 0.2) * 0.2 + bump(S('25a') + 0.3 + TAL[i] - 0.05, S('25a') + 0.3 + TAL[i] + 0.55, t, 0.15) * 0.35;
    s.scale.setScalar(Math.max(0.01, e) * (1 + glimt + 0.05 * Math.sin(t * 2 * PI / (i % 2 ? 12 : 10) + i))); });   // tindrar långsamt: 10 och 12 s
}
// ---- traktorn: fälls upp ur sidan till vänster på rad 06 och kör hem i gångfart, stannar med ett litet gupp och vilar 2 px lägre ----
const KOR = [S('06') + 0.45, S('07') + 0.4], TX0 = TRAKTOR.m.position.x, DX0 = -0.42;
const traktorDx = t => lerp(DX0, 0, 1 - (1 - k01((t - KOR[0]) / (KOR[1] - KOR[0]))) ** 2.2);
function traktorn(t) {
  const e = reser((t - S('06')) / 0.45), dx = traktorDx(t), kor = t > KOR[0] && t < KOR[1], tuff = (t - S('06')) * 3.19;
  const y = (kor ? 0.003 * Math.abs(Math.sin(PI * tuff)) ** 0.6 : 0) + 0.006 * Math.sin(PI * k01((t - KOR[1] + 0.05) / 0.3)) - 0.002 * mjuk((t - KOR[1] - 0.2) / 0.6);
  return { e, dx, y };
}

// ---- kritan färgar skenet: en ring kring skenet och en nattblå fyllning inifrån och ut (kritan-ritar.js), på lampans plats ----
const SKIVA = (() => { const c = duk(240, 240), q = c.getContext('2d'), g = q.createRadialGradient(120, 120, 0, 120, 120, 112);
  g.addColorStop(0, 'rgba(38,48,104,0.95)'); g.addColorStop(0.6, 'rgba(46,58,118,0.75)'); g.addColorStop(1, 'rgba(52,64,128,0)'); q.fillStyle = g; q.fillRect(0, 0, 240, 240);
  for (let i = 0; i < 260; i++) { const a = i * 2.39996, r = 100 * Math.sqrt((i * 0.618) % 1); q.fillStyle = `rgba(${i % 2 ? '70,84,150' : '30,38,90'},0.35)`; q.fillRect(120 + r * Math.cos(a), 120 + r * Math.sin(a), 3, 2); }   // vaxkorn
  return c.toDataURL(); })();
const SKIVAIMG = await bild(SKIVA), SKIVARUTA = ruta(SKIVAIMG);
const RING = ['M' + Array.from({ length: 33 }, (_, i) => { const a = -PI / 2 + i * 2 * PI / 32 * 1.04, r = 86 + 4 * Math.sin(i * 1.7); return `${(120 + r * Math.cos(a)).toFixed(1)} ${(120 + r * Math.sin(a)).toFixed(1)}`; }).join(' L')];
const SKIVATEX = tex(SKIVAIMG);
function skivYta(gx, gy, z, d = 0.14) { const m = new THREE.Mesh(new THREE.PlaneGeometry(d, d), new THREE.MeshBasicMaterial({ map: SKIVATEX, transparent: true, opacity: 0, depthWrite: false })); m.position.set(gx, gy - d / 2, z + 0.03); m.geometry.translate(0, d / 2, 0); scen.add(m); return m; }
const KRITLAMPOR = [['t', '08', '08b', () => [TX0 + 0.17, SIDA + 0.16, -0.39]], ['ko', '13a', '13b'], ['gris', '16a', '16b'], ['lamm', '20a', '20b'], ['f', '22', '22b']];
for (const [n, a, b, pos] of KRITLAMPOR) {
  const L = n === 'f' ? FONSTER : LAMPOR[n], [gx, gy, z] = pos ? pos() : [L.gx, L.gy, L.z], ta = S(a), tb = S(b);
  KR.teckning('slack-' + n, SKIVA, RING, SKIVARUTA, skivYta(gx, gy, z, n === 'f' ? 0.2 : 0.13),
    { in: [ta + 0.05, ta + 0.45], rit: [ta + 0.5, ta + 1.05], vanta: [ta + 1.1, ta + 1.2], ut: [tb + 0.5, tb + 1.3] }, [ta + 1.1, tb], [140, -90], { tona: 0.4, gnista: 26 });
}
// rad 04: kritan flyger in, svajar mitt i uppslaget och flyger ut (ritar inget)
const K04 = S('04') + 0.2, T04 = { in: [K04, K04 + 0.7], rit: [K04 + 0.7, K04 + 0.7], vanta: [K04 + 0.7, K04 + 0.9], ut: [S('04') + 1.5 + L_('04') + 0.2, S('04') + 1.5 + L_('04') + 1.0] };

// ---- overlay: zzz över de som sover, siffrorna under stjärnorna (rad 25) ----
function zzz(t, n) {
  if (t < SOMNAT[n]) return ''; const d = DK[n], m = d.k.m, [x, y] = skarm(v3(m.position.x + (n === 'lamm' ? 0.02 : 0.06), m.position.y + d.h * 0.55, m.position.z + 0.02));
  const op0 = mjuk((t - SOMNAT[n]) / 1.5) * (1 - mjuk((t - S('31') - 0.2) / 0.4)), skala = 1.5 / cam.position.distanceTo(m.position);
  let h = '';
  for (let j = 0; j < 3; j++) { const u = (((t - SOMNAT[n] + j * 2) / 6) % 1 + 1) % 1, op = op0 * Math.sin(PI * u) ** 0.8; if (op < 0.02) continue;
    const s = (30 + 18 * u) * skala, zx = x + (14 + 34 * u + 6 * Math.sin(u * 7)) * skala, zy = y - 80 * u * skala;
    h += `<text x="${zx.toFixed(1)}" y="${zy.toFixed(1)}" font-family="Fredoka, 'Comic Sans MS', sans-serif" font-weight="700" font-size="${s.toFixed(1)}" fill="#8E9CE0" stroke="#fff" stroke-width="${(s * 0.14).toFixed(1)}" paint-order="stroke" opacity="${op.toFixed(2)}">z</text>`; }
  return h; }
function siffror(t) { let h = ''; if (t < S('25a') - 1 || t > S('26') + 1.6) return h;
  STJARNOR.forEach((s, i) => { const p = s.getWorldPosition(v3()), [x, y] = skarm(p);
    h += klistermarke(t, { x, y: y + 74, d: 66, t0: S('25a') + 0.3 + TAL[i], t1: S('26') + 1.2, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4][i] }); }); return h; }

// ---- boken: korten fälls upp när pärmen slås upp och ner när den stängs ----
const OPPNA = S('02'), STANG = S('31'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const BOKKORT = [...BAK, ...UPP[6].filter(k => k !== TRAKTOR), ...LAMPKORT, ...Object.values(DK).map(d => d.k)];
FALL.upp(BOKKORT); FALL.ner([...BOKKORT, TRAKTOR]); TRAKTOR.hog = 0.004;

async function bildruta(t) {
  FALL.parm(t);
  for (const k of BOKKORT) { const e = FALL.e(k, t); vik(k, e); if (k.flik) k.flik.visible = e > 0.6; }
  djuren(t); natten(t);
  // traktorn: fälls upp på rad 06, kör in, står sedan; fälls ner med de andra när boken stängs
  { const { e, dx, y } = traktorn(t), en = e * (t > TRAKTOR.ner ? 1 - mjuk((t - TRAKTOR.ner) / 0.35) : 1);
    TRAKTOR.m.position.x = TX0 + dx; vik(TRAKTOR, en); TRAKTOR.m.position.y += y; TRAKTOR.m.visible = en > 0.01; if (TRAKTOR.flik) { TRAKTOR.flik.position.x = TX0 + dx; TRAKTOR.flik.visible = en > 0.6; }
    const lt = tand(t, TRAKT.av) * en * (t > S('06') + 0.3 ? 1 : 0); TRAKT.s.position.set(TX0 + dx + 0.17, SIDA + 0.16 * en + y, -0.39); TRAKT.s.material.opacity = lt; TRAKT.l.position.set(TX0 + dx + 0.24, SIDA + 0.12, -0.22); TRAKT.l.intensity = 0.1 * lt; }
  for (const L of Object.values(LAMPOR)) L.satt(tand(t, L.av), FALL.e(L.k, t));
  FONSTER.satt(tand(t, FONSTER.av), FALL.e(UPP[6][0], t));
  scen.updateMatrixWorld(true);
  let ov = KR.rita(t);
  { const kr = kritaFas(t, T04, { start: [960, 380], spets: [960, 380], slut: [960, 380], vanta: [960, 380], s: KRITAN.SKALA_SCEN * 1.25 }); if (kr) ov += kritaBild(kr.x, kr.y, kr); }
  for (const n of ['ko', 'gris', 'lamm']) ov += zzz(t, n);
  ov += siffror(t);
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ---- kameran: storyboardens vyer, lugna glidningar mellan stoppen (aldrig klipp), stängningen som i alla böcker ----
const halv = ([x, z]) => () => [v3(x - 0.02, 0.42, z + 1.25), v3(x - 0.02, 0.2, z - 0.1), 30];
const VY = { hel: () => [v3(-0.1, 0.62, 2.25), v3(-0.1, 0.42, -0.2), 34], trakt: () => [v3(-1.25, 0.46, 0.85), v3(-0.98, 0.2, -0.4), 30],
  ko: halv(ALLA.ko), gris: halv(ALLA.gris), lamm: halv(ALLA.lamm), lammko: halv([ALLA.ko[0] + 0.13, ALLA.ko[1]]),
  lykta: () => [v3(-0.22, 0.48, 1.75), v3(-0.22, 0.2, -0.05), 30], lad: () => [v3(LAD[0], 0.6, 1.5), v3(LAD[0], 0.45, LAD[1]), 32],
  sovande: () => [v3(-0.45, 0.45, 1.6), v3(-0.45, 0.2, -0.05), 30], himlen: () => [v3(-0.05, 0.95, 1.7), v3(-0.05, 1.05, -0.4), 30] };
U.satt(2); scen.updateMatrixWorld(true);
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => /^(ko|gris|lamm|lammko)$/.test(n) ? 0.005 : 0.003 }), { vy, glid } = KAM;
// glidningar: [rad, s in, längd]; glidningen till ett stopp är storyboardens GLID (4 s), annars kortare
const GLIDER = { '05': [0, 4.0], '10': [0, 4.0], '14': [0, 4.0], '17': [0, 4.0], '19': [0.1, 2.6], '20a': [0, 1.4], '21': [0, 4.0], '24': [0, 4.0], '25a': [-0.6, 1.2], '26': [0, 1.6], '27': [0, 3.0], '28': [0, 1.4] };
let forra = 'hel';
for (const r of RAD) {
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'hel'); continue; }
  if (r.id === '31') { KAM.slutet(r.s, insida); continue; }
  const namn = r.st.vy; if (!namn || namn === forra || namn === 'bord') continue; forra = namn;
  const [o, d] = GLIDER[r.id] || [0, 1.5]; glid(r.s + o, d, namn);
}

// ---- ljudet: filerna jämnade som i animatiken (nivaer.json); de bearbetade ur ../../ljud/bearbetade/, radljud med { langd, fade } tonas ut ----
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, BEA = { MOTORSTOPP: 'motorstopp', GASP_KO: 'gasp-ko', GASP_LAMM: 'gasp-lamm' };
const EXTRA = RAD.flatMap(r => (r.ljud || []).filter(l => l[3] || BEA[l[0]]).map(([f, o, v, x]) => ({ t: r.s + o, fil: BEA[f] ? `avsnitt/093-god-natt-bondgarden-i-boken/ljud/bearbetade/${BEA[f]}.m4a` : `assets/ljud/effekter/${f}.m4a`, vol: VOL(f) * v / 0.7, ...x })));
// nattmattan från rad 03 (syrsor-1 i loop tills den långa inspelningen finns), tonad in på 3 s och ut i slutet
EXTRA.push({ t: S('03'), fil: `assets/ljud/effekter/${MATTA[0]}.m4a`, vol: VOL(MATTA[0]) * MATTA[1] / 0.7, langd: DURATION - S('03'), loop: true, fadeIn: 3, fade: 2.5 });
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !l[3] && !BEA[l[0]]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0], 0], RIT: KR.RIT, extra: EXTRA });
