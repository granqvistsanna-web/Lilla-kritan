// Kritans bok: det som är gemensamt för bokavsnittens scener (062–065), se format/kritans-bok.md avsnitt 5.
// Kortmotorn, ordningen upp och ner, figuren på sitt kort, kritan på en 3D-yta, kameran som vyer, skärpedjupet, ljuset och ljudet.
// Avsnittets boken.js har kvar det som är temat: bilderna, uppslagets koordinater, vyerna, rörelserna per rad och effekterna.
// Här ligger bara det som minst två avsnitt gör likadant. Mallen: avsnitt/_mall-kritans-bok/.
// Sidan behöver (index.html): canvas#bild, svg#kort med defs#defs, #brus, #boilStyrka och g#figurer, svg#ov, och skripten
// blinka.js, kant.js, kritan-ritar.js och v2-rigg.js före modulen.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { kameraplan } from '/verktyg/kamera3d.mjs';
import { duk, kritYta, tex, trim, SIDA } from './bok-parm.js';

export const $ = id => document.getElementById(id);
export const kl = (a, b, x) => Math.min(b, Math.max(a, x)), k01 = x => kl(0, 1, x), lerp = (a, b, k) => a + (b - a) * k;
export const mjuk = k => (k = k01(k), k * k * (3 - 2 * k));
export const bump = (a, b, t, r = 0.3) => mjuk((t - a) / r) * mjuk((b - t) / r);   // 0 → 1 → 0
export const reser = k => { k = k01(k); const s = 0.9; return 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2; };   // fälls upp med en liten efterstudsning
export const v3 = (...a) => new THREE.Vector3(...a);
// ?short: stående bild 1080 × 1920 (Shorts i boken, räkna-shorten 2026-12-05). Utan den är bilden 1920 × 1080 som förut.
export const SHORT = typeof location !== 'undefined' && /[?&]short\b/.test(location.search), BW = SHORT ? 1080 : 1920, BH = SHORT ? 1920 : 1080;
// Ljuset och djupet från 076, i alla böcker (Sanna 2026-12-11 "move the light into uppslag.js for all books"), se format/kritans-bok.md.
// ?gammaltljus ger det gamla ljuset, för att jämföra.
const NYLJUS = typeof location !== 'undefined' && !location.search.includes('gammaltljus');
let TID = 0, FIGUR = null, FOTSKUGGA = null, FOTK = 1;   // tiden i window.seek, figurens kort { m, hojd }, kortens kontaktskuggmaterial
const BAKRE = [], FORE = [];   // korten längst bak { m, k: dis }, och det som räknas om före varje bild

// ---- raderna: rader.mjs → tider. Scenens t = 0 är första raden efter loggan (rad 00 läggs på i sammansättningen) ----
// EN (?en): Shanny är snabbare än Malin, så varje rad med en replik får PAUS_EN s extra i slutet (r.enPaus byter den), Sanna 2026-12-04
export const PAUS_EN = 0.6;
export function rader({ RADER, ROST, EN = false, ...ovrigt }) {
  let acc = 0;
  const RAD = RADER.filter(r => r.id !== '00').map(r => { const s = acc, d = r.d + (EN && r.malin?.length ? r.enPaus ?? PAUS_EN : 0); acc += d; return { ...r, d, st: r.s, s }; });
  const RR = Object.fromEntries(RAD.map(r => [r.id, r])), S = id => RR[id].s, LN = n => ROST[n - 1][1];
  const MAL = (id, n) => S(id) + RR[id].malin.find(m => m[0] === n)[1];   // när Malins replik n börjar
  return { ...ovrigt, EN, RAD, ROST, RR, S, LN, MAL, DURATION: acc, rad: t => RAD[Math.max(0, RAD.findLastIndex(r => r.s <= t))],
    SVAR: (id, n) => MAL(id, n) + LN(n) + 0.2 };   // figurens svar: 0,2 s efter repliken
}

// ---- renderaren, scenen och kameran ----
export function scenen() {
  if (SHORT) document.getElementById('ov')?.setAttribute('viewBox', `0 0 ${BW} ${BH}`);   // #ov följer skarm() (084, 2026-12-18: annars blir siffrorna fel och hoptryckta)
  const SNABB = location.search.includes('snabb'), W = SHORT ? BW : SNABB ? 960 : 1920, H = SHORT ? BH : SNABB ? 540 : 1080, PR = SNABB ? 1 : 1.5;
  const R = new THREE.WebGLRenderer({ canvas: $('bild'), antialias: true, preserveDrawingBuffer: true });
  R.setPixelRatio(PR); R.setSize(W, H, false);
  R.shadowMap.enabled = true; R.shadowMap.type = NYLJUS ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;   // PCF: radien gör kanten mjuk och skuggan sitter kvar vid foten (VSM tappade den)
  const scen = new THREE.Scene(); scen.background = new THREE.Color('#E9D9C2');
  scen.onBeforeRender = () => FORE.forEach(f => f());
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 40);
  window.QA3D = { scen, cam, THREE };   // verktyg/qa-3d.js (render.mjs --kontroll)
  return { SNABB, W, H, PR, R, scen, cam };
}

// ---- bilderna ----
export const bild = src => new THREE.ImageLoader().loadAsync(src);
export const lad = src => bild(src).then(i => tex(trim(i)));
export function ruta(i) {   // bildens synliga ruta (som trim): kritans kontur (bildens egna px) läggs på den beskurna bilden
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  const a = x.getImageData(0, 0, c.width, c.height).data; let y0 = c.height, y1 = 0, x0 = c.width, x1 = 0;
  for (let y = 0; y < c.height; y++) for (let u = 0; u < c.width; u++) if (a[(y * c.width + u) * 4 + 3] > 128) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, u); x1 = Math.max(x1, u); }
  return { ox: x0 - 1, oy: y0 - 1, w: x1 - x0 + 3, h: y1 - y0 + 3, W: i.width, H: i.height };
}
export const dataUrl = async src => { const b = await (await fetch(src)).blob(); return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); };
export const kontur = async src => { const j = await (await fetch(src)).json(); return [j.d, ...(j.detaljer || [])]; };   // kontur.json → konturen + detaljstrecken
export function bredareC(i, bredd) {   // drar ut mitten av en bild (kullar, himmel) till bredd × höjden, kanterna orörda
  const h = i.height, w = Math.round(h * bredd), s = Math.round(i.width * 0.3), c = duk(w, h), x = c.getContext('2d');
  x.drawImage(i, 0, 0, s, h, 0, 0, s, h); x.drawImage(i, i.width - s, 0, s, h, w - s, 0, s, h);
  x.drawImage(i, s, 0, i.width - 2 * s, h, s, 0, w - 2 * s, h); return c;
}
export const bredare = (map, bredd) => tex(bredareC(map.image, bredd));
export const mat = (map, o = {}) => new THREE.MeshLambertMaterial({ map, ...o });
export const urklipp = map => mat(map, { alphaTest: 0.5, alphaToCoverage: true, shadowSide: THREE.DoubleSide });
export function baksida(map) {   // kortets baksida: vitt papper i bildens form
  const i = map.image, c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F4ECDD'; x.fillRect(0, 0, c.width, c.height);
  return mat(tex(c), { alphaTest: 0.5, alphaToCoverage: true, side: THREE.BackSide });
}
export const djup = map => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, blending: THREE.NoBlending, map, alphaTest: 0.5, side: THREE.DoubleSide });
export const skugga = m => { m.castShadow = m.receiveShadow = true; return m; };
// markarket: ett kritark med rundade hörn och vit kant. rita(x, Wc, D) ritar temats eget ovanpå kritan (065:s prickblommor)
export function mark(farg, ljus, mork, rita) {
  const Wc = 2048, D = 1440, c = duk(Wc, D), x = c.getContext('2d'), form = (p, r) => { x.beginPath(); x.roundRect(p, p, Wc - 2 * p, D - 2 * p, r); };
  x.fillStyle = '#FFF'; form(8, 90); x.fill();
  const g = duk(Wc, D); kritYta(g.getContext('2d'), Wc, D, farg, ljus, mork, 0.7);
  x.save(); form(30, 70); x.clip(); x.drawImage(g, 0, 0); rita?.(x, Wc, D); x.restore(); return c;
}

// bara ?short: marken fortsätter framför och bredvid sidan, över bokens kant och skrivbordet, så att de inte syns som ett band nederst i den
// stående bilden (2026-12-25). Samma färger som mark(), B × D = sidans mått. Bakkanten tonas in över sidans vita kant.
export function markUt(scen, B, D, farger) {
  if (!SHORT) return;
  const w = 3072, h = 1672, c = duk(w, h), x = c.getContext('2d'), z0 = D / 2 - 0.12, W = B * 1.5, L = W * h / w; kritYta(x, w, h, ...farger, 0.7);
  const g = x.createLinearGradient(0, 0, 0, h * 0.08 / L); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, w, h);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, L), mat(tex(c), { transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, SIDA + 0.0007, z0 + L / 2); m.receiveShadow = true; m.name = 'marken-ut'; scen.add(m);
}

// ---- kortmotorn ----
// kskugga: kontaktskuggans färg och täckning vid kortets fot, ['28,52,18', 0,42, 0,16] (mitten, 55 % ut).
// paSkuggsida: true ger korten på pärmen (pa) samma material som de stående korten, så att de kastar skugga på himlen (062, 065);
// utan den kastar de ingen, och pa kan ta en färgton (063, 064).
// mjuk (065, Sanna 28/11 "polish shadows"): skuggan är en hel ellips som tonar ut åt alla håll (den gamla är klippt rakt av fram och bak),
// mörkast tätt under foten, och så bred som kortets fot i bilden (inte som hela kronan).
export const vik = (k, e) => { k.m.rotation.x = Math.PI / 2 * (1 - e); k.m.position.y = k.y + k.hog * (1 - k01(e * 4)); };   // e 0 = nedfälld framåt, 1 = står
export const stall = (k, e) => { vik(k, e); if (k.flik) k.flik.visible = e > 0.6; };   // kontaktskuggan bara när kortet står
export function fotbredd(i) {   // fotens [vänster, höger] (0–1) i bildens nedersta 5 %
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  const n = Math.max(2, Math.round(i.height * 0.05)), a = x.getImageData(0, i.height - n, i.width, n).data; let x0 = i.width, x1 = 0;
  for (let k = 0; k < i.width * n; k++) if (a[k * 4 + 3] > 128) { x0 = Math.min(x0, k % i.width); x1 = Math.max(x1, k % i.width); }
  return x1 > x0 ? [x0 / i.width, (x1 + 1) / i.width] : [0, 1];
}
export function kortmotor(scen, insida, { kskugga: [rgb, a0, a1], paSkuggsida = false, mjuk: MJUK = false }) {
  const KSKUGGA = (() => { if (MJUK) { const c = duk(256, 128), x = c.getContext('2d'), d = x.createImageData(256, 128);
      const [r, g, b] = rgb.split(',').map(Number);
      for (let y = 0; y < 128; y++) for (let u = 0; u < 256; u++) { const e = Math.hypot((u - 127.5) / 127, (y - 63.5) / 63), i = (y * 256 + u) * 4;
        d.data.set([r, g, b, 255 * (a1 * mjuk(1 - e) + (a0 - a1) * mjuk(1 - e * 1.7))], i); }
      x.putImageData(d, 0, 0); return new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); }
    const c = duk(256, 64), x = c.getContext('2d'), g = x.createRadialGradient(128, 32, 0, 128, 32, 128);
    g.addColorStop(0, `rgba(${rgb},${a0})`); g.addColorStop(0.55, `rgba(${rgb},${a1})`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 256, 64); return new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); })();
  FOTSKUGGA = KSKUGGA; if (NYLJUS) KSKUGGA.opacity = 1.7 * FOTK;
  // kort: står på sidan med foten i (x, z). o: y, flik: false (ingen kontaktskugga), vaj (vajar, fas), dx (flyttar bilden i sidled)
  function kort(map, h, x, z, o = {}) {
    const w = h * map.image.width / map.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(o.dx ?? 0, h / 2, 0);
    const m = skugga(new THREE.Mesh(g, urklipp(map))); m.customDepthMaterial = djup(map);
    m.add(new THREE.Mesh(g, baksida(map)));
    m.position.set(x, o.y ?? SIDA, z); scen.add(m);
    if (w > 2 && z < -0.4) BAKRE.push({ m, k: z > -0.55 ? 0.1 : h > 0.5 ? 0.14 : 0.2 });   // kullarna och fälten: dis i ljuset()
    const k = { m, x, y: m.position.y, z, h, w, hog: 0.002, vaj: o.vaj };
    if (o.flik !== false) { const [f0, f1] = MJUK ? fotbredd(map.image) : [0, 1], fb = (f1 - f0) * w;
      const f = new THREE.Mesh(MJUK ? new THREE.PlaneGeometry(fb * 1.35, Math.min(0.09, 0.035 + fb * 0.22)) : new THREE.PlaneGeometry(w * 0.9, 0.07), KSKUGGA); f.rotation.x = -Math.PI / 2;
      f.position.set(MJUK ? x + (o.dx ?? 0) + ((f0 + f1) / 2 - 0.5) * w : x, SIDA + 0.0009, z + (MJUK ? 0.004 : 0.012)); f.renderOrder = 1; scen.add(f); k.flik = f; }
    return k;
  }
  function platt(map, w, x, z, d = w * map.image.height / map.image.width, y = SIDA + 0.001) {   // ligger på sidan
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 24, 16), urklipp(map)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; scen.add(m); return m;
  }
  function pa(map, h, x, upp, ut = 0.01, w = h * map.image.width / map.image.height, farg) {   // på pärmens insida (himlen, molnen)
    const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), paSkuggsida ? urklipp(map) : mat(map, { alphaTest: 0.5, alphaToCoverage: true, ...(farg && { color: farg }) })));
    m.customDepthMaterial = djup(map); m.rotation.x = Math.PI / 2; m.position.set(x, -ut, upp); insida.add(m); return m;
  }
  return { kort, platt, pa, KSKUGGA };
}

// ---- ordningen: korten upp bakifrån och fram när pärmen slås upp, ner framifrån när boken stängs ----
export const PARM = [0.5, 1.4];   // pärmens vinkel stängd och öppen (skapaBok oppna)
// stang: { ner: [start, spann], parm: [a, b] } efter STANG. Standard: korten 0,3–0,8, pärmen 1,05–1,75 (065 fixen B: korten efter att kameran är ute).
// parmLinjar: pärmen matas linjärt, så att bara satt():s egen kurva verkar (annars mjuk ovanpå den: pärmen slår igen på ca 0,2 s, 063)
// slag (SLUTET, Sanna 28/11 "more snappy"): pärmen faller allt fortare och slår igen, med en liten studs när den landar
const slaInv = v => v < 0.5 ? Math.cbrt(v / 4) : 1 - Math.cbrt(2 * (1 - v)) / 2;   // bok-parm.js slaUpp baklänges: pärmens öppning → satt():s tid
export function fallning(satt, OPPNA, STANG, { ner: [n0, nd] = [0.3, 0.5], parm = [1.05, 1.75], parmLinjar = false, slag = false } = {}) {
  const PARM_NER = [STANG + parm[0], STANG + parm[1]];
  if (slag) return { ...fallning(satt, OPPNA, STANG, { ner: [n0, nd], parm }),
    parm(t) { if (t < STANG) return satt(PARM[0] + (PARM[1] - PARM[0]) * k01((t - OPPNA) / 0.9));
      const k = (t - PARM_NER[0]) / (PARM_NER[1] - PARM_NER[0]), o = k < 1 ? 1 - k01(k) ** 2 : 0.035 * Math.sin(Math.PI * k01((t - PARM_NER[1]) / 0.2));
      satt(PARM[0] + (PARM[1] - PARM[0]) * slaInv(o)); } };
  return {
    upp(korten) { const a = [...korten].sort((p, q) => p.z - q.z); a.forEach((k, i) => { k.upp = OPPNA + 0.6 + i * 0.8 / (a.length - 1); k.hog = 0.004 + 0.001 * (a.length - i); }); return a; },
    ner(korten) { const a = [...korten].sort((p, q) => q.z - p.z); a.forEach((k, i) => k.ner = STANG + n0 + i * nd / (a.length - 1)); return a; },
    // hur uppfällt kortet är vid t (0–1 med efterstudsning); upp = egen uppfällning i stället för k.upp
    e(k, t, upp = k.upp != null ? reser((t - k.upp) / 0.45) : 0) { return k.ner != null ? upp * (1 - mjuk((t - k.ner) / 0.35)) : upp; },
    parm(t) { satt(PARM[0] + (PARM[1] - PARM[0]) * (t < STANG ? k01((t - OPPNA) / 0.9) : 1 - (parmLinjar ? k01 : mjuk)((t - PARM_NER[0]) / (PARM_NER[1] - PARM_NER[0])))); },
  };
}

// ögonen byter direkt mellan öppna och slutna (Sanna 2026-11-28, 062 3:26: "hint of dark eyes"): riggarnas sov tonas mot ögat, och locket visar
// en mörk strimma halvvägs. Blinkningen blir u-bågen i stället. Sist i figurens ansikte: return [renaOgon(BL, f, t), p]
export function renaOgon(BL, f, t, gladTonas = false) {   // gladTonas: riggar som tonar även bågen (musen, grodan)
  const skarp = k => +(k > 0.5), lista = Array.isArray(f.sov);
  f = { ...f, sov: lista ? f.sov.map(skarp) : skarp(f.sov || 0), glad: gladTonas ? f.glad.map(skarp) : f.glad };
  const g = BL(f, t), blink = g.lock.some((l, i) => l > f.lock[i] + 0.05 && l > 0.3);
  return { ...g, lock: f.lock, sov: blink ? (lista ? [1, 1] : 1) : f.sov };
}

// ---- figuren: v2-riggen ritad i #kort varje bildruta och lagd som textur på ett kort ----
// Avsnittet skapar riggen (L = await v2rigg(…), G = L.figur(512, fot, 1, $('figurer'))), lägger in sitt eget i G (saker i handen,
// kläder, masker) och anropar sedan figurKort. hojd: figurens höjd i världen från topp till fot (riggens px). Efteråt: L.rita(G, …).
export const VB = { x: -150, y: -200, w: 1324, h: 1200 };   // #kort:s viewBox
export async function figurKort(scen, cam, L, G, { fot, topp, hojd, blink = 62, hog = 0.001, mitt = hojd / 2, kontakt = true, kant = 3, tjock = 0, korn = 0, bojd = 0 }) {   // tjock: kortets papperstjocklek i världen (0 = platt som förut; prov 0,012 × hojd) · korn: svag papperskornighet som ljuset fångar (bumpScale, prov 0,6) · bojd: kortet böjs svagt bakåt mot sidorna, kanterna så långt bak i världen (prov 0,04 × hojd)   // kant: vita grundkanten i px i bild (081 har 1, den inbakade räcker nästan) · kontakt: false när avsnittet ritar sin egen kontaktskugga under figuren
  G.querySelector('.skugga')?.setAttribute('display', 'none');
  await Promise.all([...$('kort').querySelectorAll('image')].map(async im => { const h = im.getAttribute('href'); if (!h.startsWith('data:')) im.setAttribute('href', await dataUrl(h)); }));
  window.kant.lagg(G); const kantF = $('defs').lastElementChild;
  const BL = skapaBlinka(blink), ENHET = hojd / (fot - topp);
  const kortCanvas = duk(VB.w, VB.h), kortCtx = kortCanvas.getContext('2d'), kortTex = tex(kortCanvas);
  const gg = new THREE.PlaneGeometry(VB.w * ENHET, VB.h * ENHET, bojd ? 32 : 1, 1);
  gg.translate((VB.x + VB.w / 2 - 512) * ENHET, (fot - (VB.y + VB.h / 2)) * ENHET, 0);   // origo i fötterna
  if (bojd) {   // papperet är inte helt platt: en svag båge över kortet, så att ljuset faller lite olika på sidorna
    const P = gg.attributes.position, hb = 360 * ENHET;   // hb: ungefär halva figurens bredd
    for (let i = 0; i < P.count; i++) { const x = P.getX(i) / hb; P.setZ(i, -bojd * x * x); }
    gg.computeVertexNormals();
  }
  const m = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ map: kortTex, emissiveMap: kortTex, emissive: new THREE.Color(0.3, 0.3, 0.3), alphaTest: 0.5, side: THREE.FrontSide }));
  const bak = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ map: kortTex, color: 0x000000, emissive: '#F4ECDD', alphaTest: 0.5, side: THREE.BackSide }));   // baksidan: vitt papper
  bak.position.z = -tjock; m.add(bak);
  if (tjock) {   // kanten: lager i figurens form mellan fram- och baksidan, lite mörkare papper, syns bara när kameran ser kortet snett
    const kantM = new THREE.MeshLambertMaterial({ map: kortTex, color: 0x000000, emissive: '#E4D8C6', alphaTest: 0.5, side: THREE.DoubleSide });
    const n = Math.max(4, Math.ceil(tjock / 0.0006));
    for (let i = 1; i < n; i++) { const l = new THREE.Mesh(gg, kantM); l.position.z = -tjock * i / n; m.add(l); }
  }
  if (korn) {   // papperskorn: mjukt brus som bumpMap, upprepat så att kornet är lika fint oavsett figurens storlek
    const c = duk(256, 256), x = c.getContext('2d'), d = x.createImageData(256, 256);
    let r = 7; const slump = () => (r = (r * 16807) % 2147483647) / 2147483647;   // samma korn i varje renderbit
    for (let i = 0; i < d.data.length; i += 4) d.data[i] = d.data[i + 1] = d.data[i + 2] = 110 + slump() * 40, d.data[i + 3] = 255;
    x.putImageData(d, 0, 0); x.filter = 'blur(0.8px)'; x.drawImage(c, 0, 0);
    const b = new THREE.CanvasTexture(c); b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(5, 5 * VB.h / VB.w);
    m.material.bumpMap = b; m.material.bumpScale = korn; m.material.needsUpdate = true;
  }
  m.castShadow = m.receiveShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: kortTex, alphaTest: 0.5 });
  scen.add(m);
  const stillBild = new Image(); FIGUR = { m, hojd };
  if (NYLJUS && kontakt && FOTSKUGGA) {   // kontaktskuggan under fötterna: krymper och tonar när figuren hoppar, borta när kortet är nedfällt eller figuren är nere i något (vattnet)
    const s = hojd / 0.335, f = new THREE.Mesh(new THREE.PlaneGeometry(0.21 * s, 0.075 * s), FOTSKUGGA.clone()); f.rotation.x = -Math.PI / 2; f.renderOrder = 1; scen.add(f);
    FORE.push(() => { const y = m.position.y, golv = y < SIDA / 2 ? 0.002 : SIDA, h = y - golv, k = h < -0.01 ? 0 : 1 - k01((h - 0.002) / 0.08);   // golv 0,002: skrivbordet utanför boken
      f.visible = m.visible && m.rotation.x < 0.3 && k > 0.02; f.position.set(m.position.x, golv + 0.0009, m.position.z + 0.004);
      f.scale.setScalar(0.6 + 0.4 * k); f.material.opacity = 1.5 * k * FOTK; f.updateMatrixWorld(); });
  }
  return { m, y: SIDA + 0.004, hog, ENHET, BL,
    fig2varld: ([x, y], pos = m.position) => v3(pos.x + (x - 512) * ENHET, pos.y + (fot - y) * ENHET, pos.z + 0.01),   // riggens px → världen
    nick: (f, p, tl) => tl >= 0 && tl < 2 ? L.nicka(f, p, tl) : [f, p],
    // #kort → kortets textur. Boil 2,5 px och vit kant 3 px i bild, räknat mot kamerans avstånd; ny brusbild 6 gånger/s
    async textur(t) {
      const d = m.position.clone().add(v3(0, mitt, 0)).sub(cam.position).dot(cam.getWorldDirection(v3())) || 3;
      const s = BH / 2 / (d * Math.tan(cam.fov * Math.PI / 360)) * ENHET;
      $('brus').setAttribute('seed', Math.floor(t * 6) % 50 + 1); $('boilStyrka').setAttribute('scale', (2.5 / s).toFixed(2));
      const ru = kant / s;
      kantF.querySelector('feMorphology[result="d"]')?.setAttribute('radius', ru.toFixed(3));
      kantF.querySelector('feDisplacementMap')?.setAttribute('scale', (0.35 * ru).toFixed(3));
      const tu = kantF.querySelectorAll('feTurbulence'); tu[0]?.setAttribute('baseFrequency', (0.05 * s).toFixed(5)); tu[1]?.setAttribute('baseFrequency', (0.35 * s).toFixed(5));
      const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString($('kort'))], { type: 'image/svg+xml' }));
      stillBild.src = url; await stillBild.decode(); URL.revokeObjectURL(url);
      kortCtx.clearRect(0, 0, VB.w, VB.h); kortCtx.drawImage(stillBild, 0, 0, VB.w, VB.h); kortTex.needsUpdate = true;
    } };
}
// vinkar: armen bakom kroppen men högt, 86–133°, så att hela tassen och underarmen syns utanför kanten (Sanna 2026-12-05: inte framför kroppen,
// men aldrig helt gömd bakom den; 55° hamnade i riggarnas gömzon 26–80° och blev en stump); stor = hej då, högre och tydligare (063, 064)
export function vink(f, p, tl, d, stor = false) {
  if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.4, (d - tl) / 0.4)), s = Math.sin(2 * Math.PI * (stor ? 1.5 : 1.3) * tl), [a, b] = stor ? [115, 18] : [100, 14];
  return [f, { ...p, armar: [p.armar[0] + upp * (a + b * s), p.armar[1]], fram: [0, p.fram?.[1] || 0], luta: (p.luta || 0) + upp * (1.5 + 1.2 * s) }];
}
// går i riktningsposen (speglas aldrig): GA = [[start, slut, från [x, z], till [x, z]], …] → rikt −1…1, 0 när figuren står
export const gaRikt = (GA, t, styrka = 1) => { for (const [a, b, f, g] of GA) if (Math.abs(g[0] - f[0]) > 0.1 && t > a - 0.3 && t < b + 0.3) return Math.sign(g[0] - f[0]) * styrka * bump(a - 0.3, b + 0.3, t, 0.3); return 0; };

// ---- kritan ritar på en 3D-yta (verktyg/kritan-ritar.js): konturen läggs på ytan med en affin avbildning ur kamerans projektion ----
export function kritan(cam) {
  const skarm = p => { const q = p.clone().project(cam); return [(q.x + 1) * BW / 2, (1 - q.y) * BH / 2]; };   // världen → #ov (1920 × 1080, ?short 1080 × 1920)
  function affin(mesh, r) {   // bildens px (hela png:n) → skärmen
    mesh.updateMatrixWorld(true); const g = mesh.geometry; g.computeBoundingBox(); const b = g.boundingBox;
    const varld = (ix, iy) => mesh.localToWorld(v3(lerp(b.min.x, b.max.x, (ix - r.ox) / r.w), lerp(b.max.y, b.min.y, (iy - r.oy) / r.h), 0));
    const cx = r.W / 2, cy = r.H / 2, d = r.W / 4, [x0, y0] = skarm(varld(cx, cy)), [x1, y1] = skarm(varld(cx + d, cy)), [x2, y2] = skarm(varld(cx, cy + d));
    const a = (x1 - x0) / d, b2 = (y1 - y0) / d, c = (x2 - x0) / d, e = (y2 - y0) / d;
    return { m: [a, b2, c, e, x0 - a * cx - c * cy, y0 - b2 * cx - e * cy], p: ([x, y]) => [a * x + c * y + x0 - a * cx - c * cy, b2 * x + e * y + y0 - b2 * cx - e * cy] };
  }
  const RIT = [], KS = KRITAN.SKALA_SCEN * 1.25;   // kritan i närbild
  // drag: konturen ur kontur(); r: ruta(bilden); mesh: ytan (eller t => ytan); T: { in, rit, vanta, ut }; fyll: [start, slut]; vanta: [dx, dy] i bild
  // o.tona: hur länge den ifyllda bilden tonas över i 3D-ytan (s, standard 0,2; 062:s glass 0,6, så att ljusets färgskillnad inte hoppar)
  // o.fran: var kritan kommer ifrån ([x, y] i bild, eller () => [x, y]), t.ex. förra teckningens sista spets när kritan ritar flera små saker i rad
  // o.under: ljust underlag bakom linjen på mörk botten (ritBana under, 073 Fix 6), o.bred: linjens bredd × BRED_BOK (standard 1)
  // o.gnista: krit-gnistornas radie i px när fyllningen kommer (standard 44; 073 Fix 7: mindre vid stjärnan)
  const teckning = (namn, href, drag, r, mesh, T, fyll, vanta, o = {}) => RIT.push({ namn, href, drag, r, mesh, T, fyll, vanta, tona: o.tona ?? 0.2, fran: o.fran, under: o.under, bred: o.bred ?? 1, gnista: o.gnista ?? 44 });
  if (typeof window !== 'undefined') window.KRITA_RIT = RIT;   // render.mjs --krita läser tiderna (stillbilder av kritan före en omrendering)
  // Kritan ritar alltid på ett stående plan mot kameran (Sanna 2026-11-28: saker som ritades liggande i boken fick en konstig vinkel):
  // teckningen står på sakens fotpunkt i sakens storlek (bildens bredd på ytan), utan lutning, och ingen tagning ritar på en liggande yta.
  function staende(mesh, r) {
    const A = affin(mesh, r), [a, b] = A.m, s = Math.hypot(a, b), fx = r.ox + r.w / 2, fy = r.oy + r.h, [Fx, Fy] = A.p([fx, fy]);
    const m = [s, 0, 0, s, Fx - s * fx, Fy - s * fy];
    return { m, s, p: ([x, y]) => [s * x + m[4], s * y + m[5]] };
  }
  function rita(t) {
    let h = '';
    for (const D of RIT) {
      const { T, fyll: [f0, f1], r } = D;
      if (t < T.in[0] || t > Math.max(T.ut[1], f1 + Math.max(0.5, D.tona))) continue;
      const mesh = typeof D.mesh === 'function' ? D.mesh(t) : D.mesh;
      D.farg ??= linjeFarg(mesh.material?.map?.image ?? mesh.children?.find(c => c.material?.map)?.material.map.image);
      const A = staende(mesh, r), f = k01((t - f0) / (f1 - f0)), k = ritfart((t - T.rit[0]) / (T.rit[1] - T.rit[0]));
      // linjens bredd i bildens px (inte non-scaling-stroke: då räknas strecket i skärmens px och linjen springer före kritan)
      const Rb = ritBana(D.drag, k, { t, farg: D.farg, under: D.under, attr: `fill="none" stroke="${D.farg}" stroke-width="${(KRITAN.BRED_BOK * D.bred / A.s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"` });
      const cx = r.W / 2, cy = r.H / 2, op = 1 - k01((t - f1) / D.tona), M = `matrix(${A.m.map(x => x.toFixed(4)).join(' ')})`;
      if (f > 0 && op > 0) h += `<g transform="${M}">` + fyllMask('fy' + D.namn, cx, cy, Math.hypot(r.W, r.H) / 2, f) + `<image href="${D.href}" width="${r.W}" height="${r.H}" opacity="${op.toFixed(3)}" ${f < 1 ? `clip-path="url(#fy${D.namn})"` : ''}/></g>`;
      if (k > 0 && f < 1) h += `<g opacity="${linjeOpacitet(f).toFixed(2)}"><g transform="${M}">${Rb.html}</g></g>`;   // vaxkornet lägger ritBana själv
      const [sx, sy] = A.p([cx, cy]), kr = kritaFas(t, T, { start: A.p(Rb.start), spets: A.p(Rb.spets), slut: A.p(Rb.slut), vanta: [sx + D.vanta[0], sy + D.vanta[1]], s: KS, ...(D.fran && { fran: typeof D.fran === 'function' ? D.fran() : D.fran }) });
      D.spets = A.p(Rb.slut);   // sista spetsen i bild (till nästa teckning: o.fran)
      if (kr) h += kritaBild(kr.x, kr.y, kr);
      if (f > 0) h += gnistor(sx, sy, A.s * (r.w + r.h) / 4 * 1.1, t - f0, 5, D.gnista);
    }
    return h;
  }
  // krit-gnistor vid en punkt i världen, 1,2 s från t0 (saker som studsar och glimtar på sitt ord)
  const glimt = (t, t0, p, r = 90, n = 4, stor = 44) => { if (t < t0 || t > t0 + 1.2) return ''; const [x, y] = skarm(p); return gnistor(x, y, r, t - t0, n, stor); };
  return { skarm, affin, teckning, rita, glimt, RIT };
}

// ---- ljuset ----
// DAGSLJUS: neutralt ljus för Kritans musik, ljuset(scen, DAGSLJUS). Bokens varma ljus gjorde vitt beige och landet gult (Sanna 2026-12-13 om 082: "looks a bit too yellow")
export const DAGSLJUS = { himmel: ['#FFFFFF', '#C3C8CC', 1.9], sol: ['#FFF8F0', 2.45] };
// BONDGARD: bondgårdsböckerna (075, 076, 077, 080). Varmt ljus gjorde vitt gult och skuggorna för hårda (Sanna 2026-12-15: "shadows might be too harsh
// and also a bit yellow tint"): nästan neutralt ljus, mer himmel och mindre sol (mjukare skuggor), svagare kontaktskugga och molnskugga
export const BONDGARD = { himmel: ['#FFFFFF', '#C6CBC4', 2.25], sol: ['#FFF6EA', 2.2], fotskugga: 0.65, moln: 0.25 };
export function ljuset(scen, { himmel = NYLJUS ? ['#FFF6E7', '#C8A37A', 1.9] : ['#FFFAF0', '#D8B892', 2.3], sol = NYLJUS ? ['#FFE3BE', 2.65] : ['#FFF0DC', 2.2], hojd = NYLJUS ? 3.4 : 4, fotskugga = 1, moln: molnA = 0.5 } = {}) {
  FOTK = fotskugga; if (FOTSKUGGA && NYLJUS) FOTSKUGGA.opacity = 1.7 * FOTK;
  const hemi = new THREE.HemisphereLight(...himmel); scen.add(hemi);
  const ljus = new THREE.DirectionalLight(...sol); ljus.position.set(-2.2, hojd, 3); ljus.castShadow = true;
  Object.assign(ljus.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 12 });
  ljus.shadow.mapSize.set(4096, 4096); ljus.shadow.bias = -0.0004; ljus.shadow.normalBias = 0.01; ljus.shadow.radius = NYLJUS ? 8 : 4; scen.add(ljus);
  if (NYLJUS && sol[1] > 2) {   // varmt dagsljus (inte natten i 073 eller vintern, sol 2,0: molnskuggan blev en grå fläck på snön): de bortre kullarna ljusare och blåare, och en molnskugga som driver långsamt över sidan
    for (const { m: { material: M }, k } of BAKRE) { M.emissive.set('#B8CCE6'); M.emissiveIntensity = k; M.color.lerp(new THREE.Color('#DDE6F2'), k * 0.8); }
    const c = duk(512, 256), q = c.getContext('2d');
    for (const [x, y, r] of [[170, 130, 80], [260, 110, 95], [350, 135, 75], [230, 150, 70]]) { const g = q.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(20,40,70,0.55)'); g.addColorStop(1, 'rgba(20,40,70,0)'); q.fillStyle = g; q.fillRect(0, 0, 512, 256); }
    const moln = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: molnA, depthWrite: false }));
    moln.rotation.x = -Math.PI / 2; moln.renderOrder = 1; moln.name = 'molnskugga'; scen.add(moln);
    FORE.push(() => { moln.position.set(0.5 * Math.sin(2 * Math.PI * TID / 70 + 0.6), SIDA + 0.0006, 0.05 + 0.25 * Math.sin(2 * Math.PI * TID / 110)); moln.updateMatrixWorld(); });
  }
  return { hemi, ljus };
}

// ---- skärpedjupet: BokehPass med kortens egna djupmaterial (urklippen har hål) ----
export function djupskarpa({ R, scen, cam, W, H, PR }) {
  const rt = new THREE.WebGLRenderTarget(W * PR, H * PR, { samples: 4, type: THREE.HalfFloatType });
  const komp = new EffectComposer(R, rt); komp.setPixelRatio(PR); komp.setSize(W, H);
  const bokeh = new BokehPass(scen, cam, { focus: 2, aperture: 0.002, maxblur: 0.006 });
  bokeh.materialDepth = null;
  const DJUP0 = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, blending: THREE.NoBlending }), bokehRender = bokeh.render.bind(bokeh);
  bokeh.render = (...a) => {
    const byt = []; scen.traverse(o => { if (o.isMesh) { byt.push([o, o.material]); o.material = o.customDepthMaterial ?? o.parent?.customDepthMaterial ?? DJUP0; } });   // kortens baksidor (barn) i kortets form: annars blev hela rektangeln skarp runt figuren (vand-prov, Sanna 2026-12-07: "jagged cut")
    const bg = scen.background; scen.background = null; bokehRender(...a); scen.background = bg;
    for (const [o, m] of byt) o.material = m;
  };
  komp.addPass(new RenderPass(scen, cam)); komp.addPass(bokeh); komp.addPass(new OutputPass());
  // fokus på vyns mål, mer oskärpa i närbilder (vyns blur)
  // figuren är skarp när hon syns i bild och står närmare än vyns mål, annars målet (Sanna 2026-12-11, 076 0:39 "focus looks a bit odd").
  // Räknat ur läget i bildrutan, tonat vid bildkanten och när de är ungefär lika långt bort, så att skärpan aldrig hoppar.
  const avstand = mal => { const dm = cam.position.distanceTo(mal); if (!NYLJUS || !FIGUR?.m.visible) return dm; cam.updateMatrixWorld();
    const p = FIGUR.m.position.clone().add(v3(0, FIGUR.hojd / 2, 0)), d = p.clone().sub(cam.position), dl = d.length();
    if (d.dot(cam.getWorldDirection(v3())) <= 0) return dm;
    const q = p.project(cam); return lerp(dm, dl, mjuk((0.98 - Math.max(Math.abs(q.x), Math.abs(q.y))) / 0.2) * mjuk((dm - dl) / 0.12 + 0.25)); };
  const fokus = v => { bokeh.uniforms.focus.value = avstand(v.mal); bokeh.uniforms.maxblur.value = v.blur * (NYLJUS ? 1.5 : 1); bokeh.uniforms.aperture.value = (v.ap ?? (v.blur > 0.003 ? 0.012 : 0.002)) * (NYLJUS ? 1.8 : 1); };
  return { komp, fokus };
}

// ---- slutet: boken stängs snabbt, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11) ----
// Tider i s från stängningsradens början (rad 26). Avsnittet: fallning(…, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true }),
// KAM.slutet(r.s, insida) i stället för stangning, och stängningsraden d: SLUTET.langd med prassel-tyg vid SLUTET.ljud.prassel och landa-mjuk vid .landa.
export const SLUTET = {
  ut: 0.9,                  // kameran glider ut ur boken till slut-vyn
  ner: [0.35, 0.35],        // korten fälls ner (start, spann; 0,35 s var), när kameran är en bit ut
  parm: [0.85, 1.3],        // pärmen faller allt fortare och slår igen (slag), liten studs efter
  aka: [1.3, 2.6],          // kameran åker upp över den stängda boken mot medaljongen, i en liten båge
  vinkel: [0.17, 1.02],     // kamerans slutläge: 10° åt höger, 58° uppifrån
  avstand: 1.05,            // × pärmens djup
  medaljong: 0.04,          // medaljongens mitt från pärmens mitt, × djupet (mot framkanten)
  iris: [2.0, 2.5, 2.7, 2.95],   // kritirisen: helbild → runt medaljongen, står, → 0 (som prenumerera-kortets slut)
  ring: 300,                // irisens radie runt medaljongen (px i 1920 × 1080)
  langd: 3.05,              // svart sista 0,1 s, sedan prenumerera-kortet (som öppnar sig ur svart)
  ljud: { prassel: 0.8, landa: 1.3 },
};
// kritirisen (produktion/youtube/prenumerera, ur 020/034): svart utanför, krämvit vinglig ring med boil 2,5 px, ny brusbild 6 gånger/s
// o (082, Sanna 2026-12-13 "a bit jagged"): iris = egna tider, len = mjuk nästan rund ring med tät kurva och utan boil
function kritiris(e, C, cam, t, ring0 = SLUTET.ring, { iris = SLUTET.iris, len = false } = {}) {
  let ov = document.getElementById('slutiris');
  if (!ov) { ov = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ov.id = 'slutiris'; ov.setAttribute('viewBox', '0 0 1920 1080'); ov.setAttribute('preserveAspectRatio', 'none');
    ov.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:10'; document.body.appendChild(ov); }
  const [i0, i1, i2, i3] = iris, R0 = 1400, r = e < i0 ? R0 : e < i2 ? lerp(R0, ring0, mjuk((e - i0) / (i1 - i0))) : lerp(ring0, 0, mjuk((e - i2) / (i3 - i2)));
  if (r >= R0) { ov.innerHTML = ''; return; }
  const p = C.clone().project(cam), cx = (p.x + 1) * 960, cy = (1 - p.y) * 540;
  const N = len ? 720 : 144, ring = 'M' + Array.from({ length: N + 1 }, (_, j) => { const a = j / N * 2 * Math.PI, rr = r * (1 + (len ? 0.007 * Math.sin(3 * a + t * 0.5) + 0.008 * Math.sin(5 * a - t * 0.4) : 0.07 * Math.sin(9 * a + t * 0.8)));
    return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
  ov.innerHTML = `<defs><filter id="slutBoil" filterUnits="userSpaceOnUse" x="-100" y="-100" width="2120" height="1280"><feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="${Math.floor(t * 6) % 50 + 1}"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter></defs>
    <path d="M-50 -50H1970V1130H-50Z ${r > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>
    ${r > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, r / 4).toFixed(1)}" stroke-linejoin="round"${len ? '' : ' filter="url(#slutBoil)"'}/>` : ''}`;
}

// ---- kameran: vyer till verktyg/kamera3d.mjs ----
// VY: { namn: g => [kamerans plats, målet, fov] } (g = figurens plats). blur: namn → oskärpa (0,008 närbild, 0,006 halvbild, 0,003 helbild).
// lyft: (namn, glid) → hur mycket högre kameran står än vyns plats. Vyerna bord (den stängda boken) och slut läggs till här.
export const lage = (pos, mal, P) => [Math.atan2(pos.x - P[0], pos.z - P[2]) * 180 / Math.PI, Math.hypot(pos.x - P[0], pos.z - P[2]), pos.y - P[1], mal.x - P[0], mal.y - P[1]];
export const fran3 = (l, P) => { const a = l[0] * Math.PI / 180; return [v3(P[0] + l[1] * Math.sin(a), P[1] + l[2], P[2] + l[1] * Math.cos(a)), v3(P[0] + l[3], P[1] + l[4], P[2])]; };
export const skjut = l => [l[0] + 1.2, l[1] * 0.965, l[2] * 0.985, l[3], l[4]];   // svag push in i varje vy
// Ryck vid glidstart (065 fix A, 28/11). Planeraren tittar alltid på platsen + [x, y, 0], så blickpunkten flyttas längs blickens stråle
// till den nya platsens z-plan (paZ). Planeraren byter fov i första rutan, så en glidning behåller förra fov och flyttar kameran längs
// blicken så att målet ser lika stort ut (iFov). Fokus och oskärpa tonas över glidningen (aktiv).
export const paZ = (p, m, z) => { const k = (z - p.z) / (m.z - p.z); return k > 0 && isFinite(k) ? p.clone().lerp(m, k) : m; };
export const iFov = ([pos, mal, fov], ny) => !ny || ny === fov ? [pos, mal, fov]
  : [mal.clone().add(pos.clone().sub(mal).multiplyScalar(Math.tan(fov * Math.PI / 360) / Math.tan(ny * Math.PI / 360))), mal, ny];
export const BOKVYER = { bord: () => [v3(-0.3, 2.55, 4.1), v3(0, 0.25, -0.1), 32], slut: () => [v3(-0.15, 1.45, 2.45), v3(0, 0.2, -0.1), 32] };   // den stängda boken; boken stängs
// fovGlid: en glidning går mjukt över till nästa vys egen fov (dolly-zoom: kameran flyttas längs blicken så att målet behåller sin storlek,
// inget zoomhopp i första rutan). Utan den behåller nästa vy förra vyns fov hela vyn (063:s trädvy fov 21 blev 32).
export function kamera(cam, vyerna, { blur, lyft = () => 0, fovGlid = false, kort = {}, sikte = [] }) {
  const VY = { ...BOKVYER, ...vyerna };
  // kort: { vy: [dx, bak] } bara i ?short (stående): målet och kameran i sidled dx, och kameran bak × längre från målet, så att figuren och saken ryms (081, Sanna 2026-12-18)
  if (SHORT) for (const [n, [dx = 0, bak = 1]] of Object.entries(kort)) { const f = VY[n]; VY[n] = g => { const v = f(g); v[0].sub(v[1]).multiplyScalar(bak).add(v[1]); v[0].x += dx; v[1].x += dx; return v; }; }
  let LANGD = Infinity, IRIS = null; const platser = {}, VYER = [], P0 = [0, 0, -0.2], bordL = lage(...VY.bord().slice(0, 2), P0);
  function vy(t, namn, g, o = {}) {   // klipp till en vy; o: P (punkten kameran går runt), fran, till, mal, fov (behåll förra fov)
    const [pos, mal, fov] = iFov(VY[namn](g), o.fov), P = o.P || [mal.x, 0, mal.z], key = 'p' + VYER.length; platser[key] = P;
    if (!o.fran) pos.y += lyft(namn, false);
    const fran = o.fran || lage(pos, mal, P);
    VYER.push({ t, mot: key, fran, till: o.till || skjut(fran), fov, mal: o.mal || mal, blur: blur(namn) });
  }
  function glid(t0, d, namn, g) {   // kameran glider från förra vyns läge till nästa vy
    const f = VYER.at(-1); if (t0 - f.t < 1.5 && f.rorelse !== 'glid') f.till = f.fran;   // en kort vy före glidningen står still (annars hela pushen på en ruta)
    const [p0, m0] = fran3(f.till ?? f.fran, platser[f.mot]), V = VY[namn](g), egen = V[2], byt = fovGlid && egen !== f.fov;
    if (byt) V[0].y += lyft(namn, false);   // fovGlid: lyftet först, så att glidningen slutar exakt där nästa vy börjar
    const [pos, mal, fov] = iFov(V, f.fov); if (!byt) pos.y += lyft(namn, true);
    const P = [mal.x, 0, mal.z], key = 'p' + VYER.length; platser[key] = P;
    VYER.push({ t: t0, mot: key, fran: lage(p0, paZ(p0, m0, P[2]), P), till: lage(pos, mal, P), fov, mal, blur: blur(namn), rorelse: 'glid', ...(byt && { fovTill: egen, fovSlut: t0 + d }) });
    vy(t0 + d, namn, g, byt ? {} : { fov });
  }
  function fovJustera(t) {   // efter planerarens stall(): fov från glidningens till nästa vys, kameran längs blicken (avståndet × tan(fov/2) lika)
    const v = VYER[Math.max(0, VYER.findLastIndex(w => w.t <= t))];
    if (!v.fovTill || t >= v.fovSlut) return;
    const ny = lerp(v.fov, v.fovTill, mjuk((t - v.t) / (v.fovSlut - v.t))), dir = cam.getWorldDirection(v3()), d = v.mal.clone().sub(cam.position).dot(dir);
    cam.position.addScaledVector(dir, d * (1 - Math.tan(v.fov * Math.PI / 360) / Math.tan(ny * Math.PI / 360)));
    cam.fov = ny; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  // skärpan vid t (till djupskarpa().fokus): vyns mål och oskärpa, i en glidning tonade från förra vyns (annars ett skärpehopp i första rutan)
  function aktiv(t) {
    const i = Math.max(0, VYER.findLastIndex(w => w.t <= t)), v = VYER[i], fv = VYER[i - 1], ap = w => w.blur > 0.003 ? 0.012 : 0.002;
    if (v.rorelse !== 'glid' || !fv) return v;
    const e = 0.5 - 0.5 * Math.cos(Math.PI * k01((t - v.t) / ((VYER[i + 1]?.t ?? LANGD) - v.t)));
    return { mal: fv.mal.clone().lerp(v.mal, e), blur: lerp(fv.blur, v.blur, e), ap: lerp(ap(fv), ap(v), e) };
  }
  // sikte: [[filmtid, x, bak], …] bara i ?short (kräver fovGlid): det som ska stå mitt i den stående bilden, x = andel av 16:9-bildens bredd (0,5 = mitten,
  // läs av den i filmen), bak × längre från målet (den stående bilden visar 0,316 × bak av bredden). Mjukt mellan raderna, rakt byte där filmen klipper (075–078, 2026-12-23) och mellan två rader tätare än 0,02 s.
  // Ett fjärde tal, upp: allt i bild flyttas uppåt, andel av bildens höjd (figurens ansikte ovanför mitten, 2026-12-25).
  function sikta(t) {
    if (!SHORT || !sikte.length) return;
    const i = sikte.findLastIndex(r => r[0] <= t), a = sikte[Math.max(0, i)], b = sikte[i + 1] ?? a;
    const klipp = VYER.findLast((w, j) => w.t > a[0] && w.t <= b[0] && w.rorelse !== 'glid' && VYER[j - 1]?.rorelse !== 'glid');
    const e = b === a || i < 0 || b[0] - a[0] < 0.02 ? 0 : klipp ? +(t >= klipp.t) : mjuk((t - a[0]) / (b[0] - a[0])), x = lerp(a[1], b[1], e), bak = lerp(a[2], b[2], e), upp = lerp(a[3] ?? 0, b[3] ?? 0, e);
    const dir = cam.getWorldDirection(v3()), d = aktiv(t).mal.clone().sub(cam.position).dot(dir);   // målet tonas över glidningen (aktiv), annars hoppade bilden till på glidningens första ruta (075–077, 2026-12-26)
    cam.position.addScaledVector(v3().setFromMatrixColumn(cam.matrixWorld, 0), (x - 0.5) * 2 * d * Math.tan(cam.fov * Math.PI / 360) * 16 / 9).addScaledVector(dir, d * (1 - bak))
      .addScaledVector(v3().setFromMatrixColumn(cam.matrixWorld, 1), -upp * 2 * d * bak * Math.tan(cam.fov * Math.PI / 360));
    cam.updateMatrixWorld();
  }
  return { VY, VYER, platser, vy, glid, aktiv, P0,
    // öppningen: kameran driver lugnt mot den stängda boken från t0 och glider in i boken (vyn namn) från t1; ger vyns läge
    oppning(t0, t1, namn) {
      const fov = VY.bord()[2], [pos, mal] = iFov(VY[namn](), fov), inL = lage(pos, mal, P0);   // samma fov som bordet (iFov): inget zoomhopp när glidningen börjar
      vy(t0, 'bord', null, { P: P0, fran: [bordL[0] - 7, bordL[1] * 1.07, bordL[2] * 1.05, bordL[3], bordL[4]], till: bordL, mal: VY.bord()[1] });
      vy(t1, namn, null, { P: P0, fran: bordL, till: inL, mal, fov }); return inL;
    },
    // stängningen: ut ur boken från förra vyns slut, medan korten fälls ner och pärmen slås igen.
    // klar (065 fix B): kameran är ute vid klar och trycker sedan sakta in (push × 0,97) medan korten och pärmen fälls
    stangning(t, { klar } = {}) {
      const f = VYER.at(-1), [pos, mal] = fran3(f.till, platser[f.mot]), [p1, m1, fov] = iFov(VY.slut(), f.fov), slutL = lage(p1, m1, P0);
      VYER.push({ t, mot: 'pBord', fran: lage(pos, paZ(pos, mal, P0[2]), P0), till: slutL, fov, mal: m1, blur: 0.003, rorelse: 'glid' }); platser.pBord = P0;
      if (klar) VYER.push({ t: klar, mot: 'pBord', fran: slutL, till: [slutL[0], slutL[1] * 0.97, slutL[2] * 0.97, slutL[3], slutL[4]], fov, mal: m1, blur: 0.003, rorelse: 'push' });
    },
    // slutet (SLUTET, Sanna 28/11 "snappy closing, camera move on book, nicer transition to prenumerera"): ut ur boken till slut-vyn,
    // pärmen slår igen, kameran åker upp över den stängda boken mot medaljongen och kritirisen sluter sig runt den till svart.
    // Prenumerera-kortet öppnar sig ur svart med samma iris, så klippet dit syns inte. insida: skapaBok():s insida (pärmen är dess förälder).
    slutet(t, insida) {
      const S = SLUTET, parm = insida.parent, fram = parm.children[0], DJ = 2 * fram.position.z, r = parm.rotation.x;
      parm.rotation.x = 0; parm.updateMatrixWorld(true); const C = fram.localToWorld(v3(0, 0.02, S.medaljong * DJ)); parm.rotation.x = r; parm.updateMatrixWorld(true);
      this.stangning(t);
      const f = VYER.at(-1), slutL = f.till, [p0, m0] = fran3(slutL, P0), P = [C.x, 0, C.z], a = S.vinkel, R = S.avstand * DJ;
      VYER.push({ ...f, t: t + S.ut, fran: slutL, till: slutL, rorelse: 'hold' });
      const pos = C.clone().add(v3(R * Math.cos(a[1]) * Math.sin(a[0]), R * Math.sin(a[1]), R * Math.cos(a[1]) * Math.cos(a[0]))), omL = lage(pos, C, P);
      platser.pOmslag = P;
      VYER.push({ t: t + S.aka[0], mot: 'pOmslag', fran: lage(p0, paZ(p0, m0, C.z), P), till: omL, fov: f.fov, mal: C, blur: 0.003, rorelse: 'glid' });
      VYER.push({ t: t + S.aka[1], mot: 'pOmslag', fran: omL, till: [omL[0] + 1, omL[1] * 0.97, omL[2] * 0.97, omL[3], omL[4]], fov: f.fov, mal: C, blur: 0.003, rorelse: 'push' });
      IRIS = { t, C };
    },
    // kritirisen sluter sig runt C från t (prov ?slut=ut: figuren vinkar framför den stängda boken, Sanna 2026-12-06)
    irisVid(t, C, ring, o) { IRIS = { t: t - (o?.iris ?? SLUTET.iris)[0], C, ring, o }; },   // ring: radien, när två figurer ska få plats, o: egna tider och len ring (082)
    plan(langd) { LANGD = langd; VYER.sort((a, b) => a.t - b.t); const pk = kameraplan({ cam, canvas: $('bild'), platser, vyer: VYER, langd });
      const pk2 = fovGlid ? { ...pk, rita: (t, bild) => pk.rita(t, () => { fovJustera(t); sikta(t); return bild(); }) } : pk;
      return IRIS ? { ...pk2, rita: async (t, bild) => { const r = await pk2.rita(t, bild); kritiris(t - IRIS.t, IRIS.C, cam, t, IRIS.ring, IRIS.o); return r; } } : pk2; } };
}

// ---- ljudet och sidans gränssnitt mot render.mjs (window.seek, LJUD, DURATION, TIDER, ready) ----
// rost: mappen i assets/ljud/roster/ (eller n => hela mappen). vol: fil → volym. matta: [fil, volym] under hela scenen.
// RIT: kritans teckningar (ritljudet som slinga). extra: avsnittets egna ljud. Radernas ljud: [fil, tid, volym] (volym 0,7 = vol(fil)).
const EF = 'assets/ljud/effekter/';
// Djurljud som säger ett svenskt ord ("hej", "hej då", grodans "kvack") har engelska tagningar i <mapp>-en/ med samma filnamn
// (plan-alla-avsnitt.md fas 0). Med ?en byts mappen. Nya -en-tagningar för bokens djur läggs till här.
const LJUD_EN = { 'groda-fortjust-en': ['1', '2', '3'], 'groda-hej-en': ['1', '2'], 'groda-hejda-en': ['1', '2'], 'groda-nyfiken-en': ['1', '3'],
  'kanin-gullig-en': ['kanin-hej-1', 'kanin-hej-4', 'kanin-hejda-2', 'kanin-hejda-3'], 'kanin-ny-en': ['kanin-ny-hej-2'], 'mus-hej-en': ['1', '2', '3'],
  'mus-hejda-en': ['1', '3'], 'rav-gullig-en': ['1', '1b', '8', '8b', '8c'] };
const EN_FIL = Object.fromEntries(Object.entries(LJUD_EN).flatMap(([d, fs]) => fs.map(f => [/-/.test(f) ? f : d.replace(/-en$/, '') + '-' + f, d])));
// Tyska tagningar (Hallo! / Tschüss!, 2026-12-13), samma sak i <mapp>-de/. Djur utan tysk tagning får den engelska (077).
const DE_FIL = { 'kanin-hej-4': 'kanin-gullig-de', 'kanin-hejda-2': 'kanin-gullig-de', 'kanin-hejda-3': 'kanin-gullig-de', 'kanin-ny-hej-2': 'kanin-ny-de', 'mus-hej-1': 'mus-hej-de', 'mus-hejda-3': 'mus-hejda-de',
  'groda-hej-1': 'groda-hej-de', 'groda-hej-2': 'groda-hej-de', 'groda-hejda-1': 'groda-hejda-de', 'groda-hejda-2': 'groda-hejda-de',
  'groda-fortjust-1': 'groda-fortjust', 'groda-fortjust-2': 'groda-fortjust', 'groda-fortjust-3': 'groda-fortjust', 'groda-nyfiken-1': 'groda-nyfiken', 'groda-nyfiken-3': 'groda-nyfiken',   // svenska "kvack" = tyska "quak" (engelska säger "ribbit")
  'rav-gullig-1': 'rav-gullig-de', 'rav-gullig-1b': 'rav-gullig-de', 'rav-gullig-8': 'rav-gullig-de', 'rav-gullig-8b': 'rav-gullig-de', 'rav-gullig-8c': 'rav-gullig-de' };
const ljudDe = f => { const n = f.split('/').pop(); return DE_FIL[n] ? `${DE_FIL[n]}/${n}` : ljudEn(f); };
// Polska: "hej" är en polsk hälsning, så de svenska tagningarna gäller; bara "hej då" byts, mot "Pa, pa!" (2026-12-13).
// Musens hej då (065) säger "hej då": ett ordlöst glatt pip tills det finns en polsk tagning (2026-12-14).
// 066: kanin-hejda-2 är en kopia av polska hejda-3; 069: rävens "Pa, pa!" (rav-gullig-pl/, ElevenLabs SFX 2026-12-15).
const PL_FIL = { 'kanin-hejda-3': 'kanin-gullig-pl/kanin-hejda-3', 'kanin-hejda-2': 'kanin-gullig-pl/kanin-hejda-2', 'rav-gullig-8': 'rav-gullig-pl/rav-gullig-8', 'rav-gullig-8b': 'rav-gullig-pl/rav-gullig-8b', 'mus-hejda-3': 'mus-fortjust/mus-fortjust-1',
  'groda-hejda-1': 'groda-prat/groda-prat-3', 'groda-hejda-2': 'groda-prat/groda-prat-2', 'rav-gullig-8c': 'rav-gullig-pl/rav-gullig-8b' };   // 062, 067: ordlöst kväk; 063 (2026-12-24)
const ljudPl = f => PL_FIL[f.split('/').pop()] ?? f;
const ljudEn = f => { const n = f.split('/').pop(); return EN_FIL[n] ? `${EN_FIL[n]}/${n}` : f; };
export function starta({ RAD, ROST, DURATION }, plan, bildruta, { rost, vol, matta, RIT, extra = [] }) {
  const LJUD = [], hoppa = new RegExp(`^(krita-ritar|${matta[0].split('/')[0]})/`);   // ritljudet och mattan läggs på här, inte ur raderna
  const FR = new URLSearchParams(location.search), EN = FR.has('en') ? '-en' : FR.has('de') ? '-de' : FR.has('pl') ? '-pl' : '';   // ?de: tyska
  // ?en: Shannys filer i roster/<mapp>-en/ (render.mjs --en). Längd 0 = repliken är struken på det språket
  for (const r of RAD) {
    for (const [n, o] of r.malin || []) if (ROST[n - 1][1]) LJUD.push({ t: r.s + o, fil: `${typeof rost === 'function' ? rost(n) : 'assets/ljud/roster/' + rost}${EN}/${ROST[n - 1][0]}.m4a`, vol: 2.5 });
    for (const [f0, o, v] of r.ljud || []) { const f = EN === '-pl' ? ljudPl(f0) : EN === '-de' ? ljudDe(f0) : EN ? ljudEn(f0) : f0;
      if (!hoppa.test(f)) LJUD.push({ t: r.s + o, fil: EF + f + (/\.\w+$/.test(f) ? '' : '.m4a'), vol: vol(f) * (v != null ? v / 0.7 : 1) }); }
  }
  for (const [i, D] of RIT.entries()) LJUD.push({ t: D.T.rit[0], fil: EF + `krita-ritar/krita-ritar-${i + 1}.m4a`, vol: 1.2, langd: D.T.rit[1] - D.T.rit[0] + 0.3, loop: true, fade: 0.4 });
  LJUD.push({ t: 0, fil: EF + matta[0] + '.m4a', vol: matta[1], langd: DURATION, loop: true, fadeIn: 1.0, fade: 2.0 });
  LJUD.push(...extra, ...plan.ljud);
  window.LJUD = LJUD.filter(c => c.t < DURATION).sort((a, b) => a.t - b.t);
  window.DURATION = DURATION;
  window.TIDER = Object.fromEntries(RAD.map(r => [r.id, +r.s.toFixed(2)]));
  window.seek = t => { TID = t; return plan.rita(t, () => bildruta(t)); };
  window.ready = window.seek(+(new URLSearchParams(location.search).get('t') || 0)).then(() => true);
}
