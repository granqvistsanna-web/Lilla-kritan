// 089 Båten guppar: Kritans musik (format/kritans-musik.md), sorten "vi åker". Havet rullar åt vänster och båten står nästan still i bild, som landet i 082/083 (spar.js är förlagan).
// Hela sången (2026-12-16): introt med titeln och Fia, bryggan, fiskarna, valen med fontänen, mellanspelets hopp och hem till bryggan.
// Sannas feedback på körprovet: tydligare öar, pandan blåser på "blåsa", flytande rörelse i takt (lk-figur 3c) och pandan en aning åt höger.
// Sanna 2026-12-17: "a bit more calm, and more minimal clean lines in bg. maybe wind is blowing sail not mouth", "maybe water can be improved": två rena kullinjer i stället för öar och tre lager,
// nytt vatten (toning, lugna stråk, få långa vågstreck, en vågkam i förgrunden), vindstreck som blåser in i seglet, lugnare kamera (tre bilder per refräng, mindre varv) och mindre gung.
// s = sångens tid, t = filmens tid = s + FORE.
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, v3, scenen, lad, bild, urklipp, djup, skugga, figurKort, renaOgon, ljuset, djupskarpa, kamera, starta, VB, DAGSLJUS, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { valenSida } from '../../storyboard/valen-sida.js';
import { FORE, SANG, ORD, SLAG } from '../../storyboard/takt.mjs';

const SC = scenen(), { scen, cam } = SC, P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', DURATION = SANG + FORE + 0.9;   // 0,9 s efter sången, så att slutringen hinner sluta sig
const slag = s => { const i = Math.max(0, Math.min(SLAG.length - 2, SLAG.findLastIndex(a => a <= s))); return i + (s - SLAG[i]) / (SLAG[i + 1] - SLAG[i]); };
const gunga = (s, n = 2, f = 0) => Math.sin(Math.PI * (slag(s) / n + f)), ner = s => Math.abs(Math.cos(Math.PI * slag(s)));
const vikt = x => Math.sin(Math.PI / 2 * Math.cos(Math.PI * x));   // lk-figur 3c: ±1 på slaget, tyngden landar där
const REF = [ORD.refr1, ORD.refr2, ORD.refr3], SL = i => SLAG[i];
const pa = (lista, s, fore, efter, r) => Math.max(0, ...lista.map(a => bump(a - fore, a + efter, s, r)));   // 0–1 runt varje ord i listan
const inom = (s, a, b) => s >= a && s < b;

// ---- farten: båten ligger vid bryggan i introt, seglar ut på "ut på havet" och lägger till vid bryggan igen på "Hem till bryggan, segla in" ----
const FART = 0.32, F0 = 19.6, F1 = 92.9, fart = s => FART * (mjuk((s - F0) / 2.2) - mjuk((s - F1) / 3.6)), kor = s => fart(s) / FART;
const VAG = [0]; for (let i = 1; i <= 1300; i++) VAG.push(VAG[i - 1] + 0.1 * fart(i * 0.1 - 0.05));
const vag = s => { const q = Math.max(0, Math.min(1299.999, s / 0.1)), i = Math.floor(q); return lerp(VAG[i], VAG[i + 1], q - i); };

// ---- havet: remsor som rullar och speglas i varje skarv (MirroredRepeat), som landet i 082/083 ----
const BRED = 14, remsor = [], TZ = 0.03;
const krit = (w, h, f, n = 0.7) => { const c = duk(w, h); kritYta(c.getContext('2d'), w, h, ...f, n); return c; };
const remsa = (c, rutaB, djupB, o = {}) => { const m = tex(c); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = BRED / rutaB; remsor.push({ m, rutaB, k: o.k ?? 1 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(BRED, djupB), o.kort ? urklipp(m) : new THREE.MeshLambertMaterial({ map: m })); scen.add(p); return p; };
// vattenytan (Sanna 2026-12-17: "maybe water can be improved"): djupare blått nära och ljusare bort mot horisonten, breda lugna stråk i två blå toner och få, långa vita vågstreck i jämna rader.
// Inga vita streck längst bort, där blev de ett tätt raster. Stråken är jämna cosinus, så att spegelskarven inte syns
{ const W = 2048, H = 1400, c = krit(W, H, ['#2496DA', '#3BA6E4', '#1B84C8'], 0.35), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(125,205,247,.55)'); g.addColorStop(0.5, 'rgba(125,205,247,0)'); g.addColorStop(1, 'rgba(8,84,165,.24)'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.lineCap = 'round';
  for (let r = 0; r < 4; r++) { const cy = H * (0.16 + 0.23 * r), n = 1 + r % 2, y0 = cy / H, tk = r % 2 ? -1 : 1;   // stråken: ett ljust och ett mörkare under, fyra breda, ljusa stråk i långa kurvor, inga små krusningar (Sanna 2026-12-17: "make water a bit more calm lines", "less lines too", "a bit too much going on", "water can be curved but less small curves waves")
    for (const [farg, dy, b] of [['rgba(150,216,250,.2)', 0, 22 + 36 * y0]]) { x.strokeStyle = farg; x.lineWidth = b; x.beginPath(); for (let i = 0; i <= W; i += 16) x.lineTo(i, cy + dy + tk * (9 + 15 * y0) * Math.cos(2 * Math.PI * n * i / W)); x.stroke(); } }
  x.strokeStyle = 'rgba(255,253,246,.8)';
  for (let r = 0; r < 3; r++) { const cy = H * (0.44 + 0.2 * r), n = 1 + r % 2, y0 = cy / H;   // vågstrecken: bara fyra per ruta, långa och flacka, en svag båge var
    for (let k = 0; k < n; k++) { const b = 230 + 80 * ((r + k) % 2), cx = W * (k + 0.5) / n + 46 * Math.sin(3 * r + 2 * k); x.lineWidth = 5 + 5 * y0; x.beginPath(); for (let u = 0; u <= 1.001; u += 0.04) x.lineTo(cx + b * (u - 0.5), cy - (7 + 7 * y0) * Math.sin(Math.PI * u)); x.stroke(); } }
  const m = remsa(c, 2.6, 3.9); m.rotation.x = -Math.PI / 2; m.position.set(0, SIDA, -0.35); m.name = 'havet'; }
// vågkammar: ett upprätt kort med vågig överkant, så att skrovet och valen sitter i vattnet. Cosinus med jämnt antal halvvågor: mjuk spegelskarv
const kamDuk = (farg, kant, n = 2) => { const W = 2048, H = 160, c = duk(W, H), x = c.getContext('2d'), y = i => 42 - 26 * Math.cos(2 * Math.PI * n * i / W);   // en lång, mjuk dyning, två vågor per ruta (förut tio små uddiga bågar)
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) - e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = kant; form(10); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); x.restore(); return c; };
const KAM_H = 0.05, KAMC = kamDuk(['#3AA6E3', '#56B9EC', '#2A93D3'], '#FFFDF6');
const KAM_B = 2.1, KAM = remsa(KAMC, KAM_B, KAM_H, { kort: true }); KAM.position.set(0, SIDA + KAM_H / 2 - 0.014, TZ + 0.05); KAM.name = 'vagkammen';
// en vågkam till i förgrunden, så att havet får djup: ton i ton, djupare blå utan kantlinje, så att det inte blir fler linjer. Den ligger framför stranden och fiskarna, och kameran ser alltid över den
const KAM2_H = 0.062, KAM2 = remsa(kamDuk(['#1C8BD3', '#2F9CDF', '#157CC4'], '#2796DC'), 3.1, KAM2_H, { kort: true }); KAM2.position.set(0, SIDA + KAM2_H / 2 - 0.016, TZ + 0.45); KAM2.name = 'vagkammen-2';
const liten = (w, namn) => { const m = tex(KAMC); m.wrapS = THREE.MirroredRepeatWrapping; m.repeat.x = w / KAM_B; const o = new THREE.Mesh(new THREE.PlaneGeometry(w, KAM_H), urklipp(m)); o.name = namn; scen.add(o); return o; };
// horisonten: två rena rader kullar i långa, lugna linjer, den bortre ljusare. Inga öar och inga korsande kanter (Sanna 2026-12-17: "more minimal clean lines in bg", sedan "bg hill should be a bit higher": 0,52 och 0,29 höga, förut 0,36 och 0,21)
for (const [farg, hojd, rutaB, k, z, [a, b, tk]] of [[['#93D391', '#9EDA9B', '#88CA86'], 0.52, 6.0, 0.05, -2.1, [1, 2, 1]], [['#5DB852', '#69C25D', '#52AB47'], 0.29, 4.6, 0.08, -1.95, [1, 3, -1]]]) {
  const W = 2048, H = Math.round(W * hojd / rutaB), c = duk(W, H), x = c.getContext('2d'), y = i => { const u = Math.PI * i / W; return H * (0.32 - tk * 0.15 * Math.cos(2 * a * u) - 0.07 * Math.cos(2 * b * u)); };   // jämna cosinus: skarven speglas mjukt. tk −1: toppen där den bortre raden har sin dal
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, y(i) + 7 - e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(5); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, farg, 0.4), 0, 0); x.restore();
  const m = remsa(c, rutaB, hojd, { kort: true, k }); m.position.set(0, SIDA + hojd / 2 - 0.03, z); m.name = 'kullarna'; }
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 6), new THREE.MeshLambertMaterial({ map: tex(krit(2048, 878, ['#4DB2EE', '#5CBBF1', '#45ABEA'], 0.15)), emissive: '#4DB2EE', emissiveIntensity: 0.12 })); h.position.set(0, 2.4, -2.35); scen.add(h); }   // slät klarblå himmel, nästan ingen krita (087: "odd texture to blue sky")
const [MOLN1, MOLN2, SOL] = await Promise.all([P + 'moln-mellan.png', P + 'moln-liten.png', P + 'sol-bok.png'].map(lad));
const himlen = (m, h, x, y, z, k = 0) => { const w = h * m.image.width / m.image.height, o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(m)); o.position.set(x, y, z); scen.add(o); return { o, x, k }; };
// solen driver med molnen, så att inget moln glider in framför den (förut låg ett moln över solen från 1:00)
const MOLNEN = [himlen(MOLN1, 0.24, -1.0, 1.05, -2.28, 0.02), himlen(MOLN2, 0.16, 0.1, 1.2, -2.29, 0.02), himlen(MOLN1, 0.2, 1.78, 1.02, -2.28, 0.02), himlen(SOL, 0.32, 0.95, 1.12, -2.3, 0.02)], SOLEN = MOLNEN[3].o;
const INTROMOLN = [[MOLN1, 0.26, 0.98, 1.96, -1.3], [MOLN2, 0.2, -0.9, 1.95, -1.0]].map(a => himlen(...a));   // två moln under titeln. Ovanför flyger fjärilen, så där är himlen tom; inget bakom bokstäverna och inget avskuret i kanten

// ---- båten (segelbat-gul): skrov, mast och segel ur samma 2048-ruta. Masten och seglet 250 px framåt (Sanna: den större pandan) ----
const BA = RQ + 'segelbat-gul/cut/segelbat-gul-', PXB = 2250, YW = 1640, MDX = 250;   // px per enhet, vattenlinjen i bilden
const bx = x => (x - 1024) / PXB, by = y => (YW - y) / PXB;
const BAT = new THREE.Group(); BAT.name = 'baten'; scen.add(BAT);
const del = (G, map, x, y, z, w = 2048 / PXB, h = 2048 / PXB) => { const m = skugga(new THREE.Mesh(new THREE.PlaneGeometry(w, h), urklipp(map))); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: map, emissiveIntensity: 0.13 }); m.customDepthMaterial = djup(map); m.position.set(x, y, z); G.add(m); return m; };
const [SKROV, MAST, SEGEL] = await Promise.all(['skrov', 'mast', 'segel'].map(n => bild(BA + n + '.png').then(tex)));
del(BAT, MAST, bx(1024 + MDX), by(1024), -0.004).name = 'masten';
const SEGLET = new THREE.Group(); SEGLET.position.set(bx(955 + MDX), by(1246), -0.008); BAT.add(SEGLET);   // vridpunkt i mastens kant och seglets underkant: buktar ut åt höger, hissas uppåt
del(SEGLET, SEGEL, bx(1024) - bx(955), by(1024) - by(1246), 0).name = 'seglet';
del(BAT, SKROV, 0, by(1024), 0.012).name = 'skrovet';

// ---- bryggorna (bryggan-v2, 006 v2): en där vi åker ifrån, en där vi lägger till. Pålarna står i vattnet ----
const PXP = 1500, BRY = tex(await bild(RQ + 'bryggan-v2/cut/bryggan-v2.png')), BW = 1242 / PXP, BH = 400 / PXP, BY = SIDA + (330 - 200) / PXP, DACK = SIDA + (330 - 125) / PXP;
const BRYGGOR = [0, 1].map(i => { const m = del(scen, BRY, 0, BY, TZ - 0.03, BW, BH); m.name = 'bryggan-' + (i + 1); return m; });
const STOPP = vag(200), BRX = [-0.78, STOPP + 0.8];   // bryggornas plats i havet (x när båten inte seglat än)
// land vid varje brygga, så att den sitter ihop med stranden (Sanna 2026-12-16 0:10, 1:35: "connected to something and not an island"): en gräsbacke med sandkant
// framför bryggans ände, en kulle med ett rött hus och träd bakom. Ritat för den vänstra stranden (x = 0 är strandkanten), den högra är spegelvänd
const LANDB = 3.2, strand = (H, kant, farg, sand) => { const W = 2048, c = duk(W, H), x = c.getContext('2d');   // kant(u): höjd 0–1, u = 0 strandkanten, 1 längst in
  const form = e => { x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 8) x.lineTo(i, H - (H - 18) * kant(1 - i / W) - e); x.lineTo(W, H); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(9); x.fill(); x.save(); form(0); x.clip(); x.drawImage(krit(W, H, farg), 0, 0); if (sand) { x.save(); x.translate(0, 0.42 * H); form(0); x.clip(); x.drawImage(krit(W, H, ['#F3DCA6', '#F7E4B5', '#EACF92']), 0, -0.42 * H); x.restore(); } x.restore(); return tex(c); };
const BACKE = strand(230, u => Math.min(1, 1.02 * Math.sin(Math.PI / 2 * Math.min(1, u * 3.4)) ** 0.8), ['#58B845', '#66C552', '#4BA83A'], true), KULLE = strand(620, u => Math.sin(Math.PI / 2 * Math.min(1, u * 1.7)) ** 0.75, ['#47A637', '#54B443', '#3B962E']);
// marken från ovan: sand ytterst och gräs innanför, platt på vattnet. Den slutar bakom vågkammen (z 0,03), annars står kammen tvärs över sanden
const MARK = (() => { const W = 1024, H = 512, c = duk(W, H), x = c.getContext('2d'), form = e => { x.beginPath(); x.moveTo(0, -20); x.lineTo(W - 190 - e, -20); x.bezierCurveTo(W - 20 - e, 90, W - 30 - e, 330, W - 150 - e, H - 24 - e); x.lineTo(0, H - 10 - e); x.closePath(); };
  x.fillStyle = '#FFFDF6'; form(0); x.fill(); x.save(); form(9); x.clip(); x.drawImage(krit(W, H, ['#F3DCA6', '#F7E4B5', '#EACF92']), 0, 0); x.restore(); x.save(); form(70); x.clip(); x.drawImage(krit(W, H, ['#58B845', '#66C552', '#4BA83A']), 0, 0); x.restore(); return tex(c); })();
const [HUSB, TRAD1] = await Promise.all([RQ + 'byhus/cut/byhus-1-rod.png', P + 'trad-var-2.png'].map(lad));   // ett hus och ett träd räcker
const LAND = [0, 1].map(i => { const G = new THREE.Group(); G.name = 'landet-' + (i + 1); scen.add(G); const sp = i ? -1 : 1;
  const kort = (map, w, h, x, y, z, spegel = true) => { const m = del(G, map, sp * x, y, z, w, h); if (i && spegel) m.scale.x = -1; m.material.side = THREE.DoubleSide; return m; };
  kort(BACKE, LANDB, LANDB * 230 / 2048 * 0.62, -LANDB / 2, SIDA + LANDB * 230 / 2048 * 0.31 - 0.012, TZ + 0.035).name = 'stranden';
  kort(KULLE, LANDB, LANDB * 620 / 2048 * 0.62, -LANDB / 2 - 0.1, SIDA + LANDB * 620 / 2048 * 0.31 - 0.01, -0.75).name = 'kullen';
  const sak = (map, h, x, y, z) => kort(map, h * map.image.width / map.image.height, h, x, y + h / 2, z, false);
  sak(TRAD1, 0.5, -0.36, SIDA + 0.03, -0.5); sak(HUSB, 0.46, -0.86, SIDA + 0.06, -0.42).name = 'huset';
  const g = new THREE.Mesh(new THREE.PlaneGeometry(LANDB, 1.3), urklipp(MARK)); g.rotation.x = -Math.PI / 2; g.material.side = THREE.DoubleSide; g.position.set(-sp * (LANDB / 2 - 0.06), SIDA + 0.004, -0.62); if (i) g.scale.x = -1; g.name = 'marken'; G.add(g); return G; });
const POLE = (1090 - 621) / PXP, POLY = SIDA + (330 - 245) / PXP;   // pålen närmast båten, där repet sitter
// repet: från aktern till en ögla runt pålen
const REP = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ color: '#D9A566', emissive: '#8A5A2C', emissiveIntensity: 0.25 })), OGLA = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.0062, 8, 28), REP.material); REP.name = 'repet'; OGLA.name = 'öglan'; scen.add(REP, OGLA);
const REPUT = [ORD.ettTvaTre[2] + 0.04, ORD.ettTvaTre[2] + 1.15];   // öglan släpper pålen på "tre" och repet dras in i båten (Sanna 2026-12-16 0:19: "go in inside boat")

// ---- fiskarna (fisk-orange-v2), ansiktet ritas här: öga, kind och leende i den tomma högra halvan ----
const FISKB = await bild(RQ + 'fisk-orange-v2/cut/fisk-orange-v2.png'), FISKC = duk(FISKB.width, FISKB.height);
{ const x = FISKC.getContext('2d'); x.drawImage(FISKB, 0, 0); x.lineCap = 'round';
  x.fillStyle = 'rgba(240,120,120,.55)'; x.beginPath(); x.ellipse(612, 352, 24, 15, 0, 0, 7); x.fill();
  x.fillStyle = '#2B2523'; x.beginPath(); x.ellipse(604, 282, 25, 30, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(613, 270, 9, 10, 0, 0, 7); x.fill();
  x.strokeStyle = '#7A3B16'; x.lineWidth = 9; x.beginPath(); x.moveTo(648, 352); x.quadraticCurveTo(675, 378, 704, 348); x.stroke(); }
const FISKT = tex(FISKC), FISKH = 0.1, FISKAR = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(FISKH * FISKB.width / FISKB.height, FISKH), urklipp(FISKT)); m.name = 'fisken-' + (i + 1); scen.add(m); return m; });
// hopp: [start, slut, x0, x1, höjd], framför båten. "en" och "två": var sitt litet hopp, "hoppar över vågen blå": båda i en stor båge och ner
const FHOPP = [[[38.72, 39.5, 0.05, 0.42, 0.13], [40.05, 41.6, 0.0, 0.78, 0.27]], [[39.0, 39.78, 0.3, 0.66, 0.13], [40.3, 41.95, 0.24, 1.02, 0.27]]], FZ = TZ + 0.16;

// ---- plask: en krona av vita droppar som poppar upp och ringar på vattnet ----
const KRONA = (() => { const c = duk(512, 300), x = c.getContext('2d'), d = (cx, cy, r) => { x.beginPath(); x.ellipse(cx, cy, r, r * 1.25, 0, 0, 7); x.fill(); };
  for (const [f, e] of [['#FFFDF6', 12], ['#BFE6FA', 0]]) { x.fillStyle = f; x.beginPath(); x.moveTo(40, 300); for (let u = 0; u <= 1.001; u += 0.05) x.lineTo(40 + 432 * u, 300 - (60 + 120 * Math.abs(Math.sin(Math.PI * 3 * u)) ** 0.6) * Math.sin(Math.PI * u) - e); x.lineTo(472, 300); x.closePath(); x.fill();
    for (const [cx, cy, r] of [[90, 90, 22], [190, 40, 20], [300, 52, 24], [410, 96, 20], [250, 120, 14]]) d(cx, cy, r + e / 2); }
  return tex(c); })();
const KRONOR = Array.from({ length: 4 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3 * 300 / 512), urklipp(KRONA)); m.geometry.translate(0, 0.3 * 150 / 512, 0); m.name = 'plasket-' + i; scen.add(m); return m; });
const RINGAR = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({ color: '#FFFDF6', transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.scale.z = 1; scen.add(m); return m; });

// ---- fontänen ur valens blåshål: en avsmalnande stråle med en krona av droppar ----
const FONT = (() => { const W = 300, H = 900, c = duk(W, H), x = c.getContext('2d');
  for (const [f, e] of [['#FFFDF6', 14], ['#A9DDF8', 0]]) { x.fillStyle = f; x.beginPath(); x.moveTo(W / 2 - 22 - e, H); x.bezierCurveTo(W / 2 - 18 - e, 500, W / 2 - 40 - e, 260, 40 - e, 170); x.quadraticCurveTo(W / 2, 60 - e, W - 40 + e, 170); x.bezierCurveTo(W / 2 + 40 + e, 260, W / 2 + 18 + e, 500, W / 2 + 22 + e, H); x.closePath(); x.fill();
    for (const [cx, cy, r] of [[50, 110, 22], [120, 50, 24], [200, 58, 22], [262, 118, 20], [26, 210, 16], [276, 218, 16]]) { x.beginPath(); x.ellipse(cx, cy, r + e / 2, (r + e / 2) * 1.25, 0, 0, 7); x.fill(); } }
  x.strokeStyle = 'rgba(255,253,246,.9)'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(W / 2 - 4, H - 40); x.bezierCurveTo(W / 2 - 4, 500, W / 2 - 20, 300, 90, 190); x.stroke();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.51), urklipp(tex(c))); m.geometry.translate(0, 0.255, 0); m.name = 'fontanen'; scen.add(m); return m; })();
const DROPPE = (() => { const c = duk(120, 160), x = c.getContext('2d'); for (const [f, e] of [['#FFFDF6', 10], ['#8FD0F4', 0]]) { x.fillStyle = f; x.beginPath(); x.moveTo(60, 14 - e); x.bezierCurveTo(78 + e, 60, 100 + e, 90, 100 + e, 112); x.arc(60, 112, 40 + e, 0, Math.PI); x.bezierCurveTo(20 - e, 90, 42 - e, 60, 60, 14 - e); x.fill(); }
  x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(46, 108, 9, 13, -0.3, 0, 7); x.fill(); return tex(c); })();
const DROPPAR = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.04), urklipp(DROPPE)); m.name = 'droppen-' + i; scen.add(m); return m; });
// valens rygg under ytan på "Något stort och blått": en mörk skugga som glider förbi framför båten
const RYGG = await (async () => { const b = await bild('/assets/karaktarer/valen-vilma/sida/cut/valen-sida-b.png'), c = duk(1024, Math.round(1024 * b.height / b.width)), x = c.getContext('2d'); x.filter = 'blur(9px)'; x.drawImage(b, 30, 30, c.width - 60, c.height - 60); x.filter = 'none'; x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0E4E86'; x.fillRect(0, 0, c.width, c.height);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5 * c.height / c.width), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0.5, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = SIDA + 0.002; scen.add(m); return m; })();   // valens egen form, nosen åt höger (Sanna 0:47: "shadow of whale is backwards")
// vinden (Sanna 2026-12-17: "maybe wind is blowing sail not mouth"): vita kritstreck med en lock i änden, som kommer bakifrån och blåser in bakom seglet på varje "blåsa". [höjd över vattnet, hur långt efter det första]
const VINDT = (() => { const c = duk(512, 160), x = c.getContext('2d'); x.strokeStyle = '#FFFDF6'; x.lineWidth = 13; x.lineCap = x.lineJoin = 'round';
  x.beginPath(); x.moveTo(16, 104); x.bezierCurveTo(130, 84, 230, 124, 372, 100); x.bezierCurveTo(440, 88, 486, 60, 462, 34); x.bezierCurveTo(440, 12, 404, 40, 428, 62); x.stroke(); return tex(c); })();
const VINDAR = [[0.55, 0], [0.44, 0.14]].map(([y, d], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.15), urklipp(VINDT)); m.geometry.translate(-0.24, 0, 0); m.name = 'vinden-' + i; scen.add(m); return { m, y, d }; });   // origo i lockens ände

// ---- titeln i himlen (en färg, mitt i bild) och Fia fjäril som leder kameran ner till bryggan (082) ----
const TITEL = await titeln(scen, 'Båten guppar', 0.13, '#F5B82E', 20), studs = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; TITEL.G.position.set(0, 2.36, 0);   // så högt att solen och havets moln inte sticker upp i underkanten
function ritaTitel(s) { TITEL.G.visible = s < 9; if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = studs((s - 0.35 - 0.07 * i) / 0.4); o.visible = e > 0.01; o.position.y = 0.008 * Math.sin(Math.PI * (slag(s) - 0.18 * i)); o.rotation.z = 0.035 * Math.sin(Math.PI * (slag(s) / 2 - 0.2 * i)); o.scale.setScalar(Math.max(0.01, e)); } }
const FIAD = '/assets/karaktarer/fjarilen-fia/premium/cut-slat/', [FV, FH, FK] = await Promise.all(['fia-wing-l', 'fia-wing-r', 'fia-body-ljus'].map(n => bild(FIAD + n + '.png')));
const FIAC = duk(1024, 1024), fq = FIAC.getContext('2d'), FT = tex(FIAC), FIAH = 0.17;
const rand = i => { const c = duk(1024, 1024), x = c.getContext('2d'); for (let k = 0; k < 24; k++) x.drawImage(i, 14 * Math.cos(k * Math.PI / 12), 14 * Math.sin(k * Math.PI / 12)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, 1024, 1024); x.globalCompositeOperation = 'source-over'; x.drawImage(i, 0, 0); return c; };
const FDEL = { v: rand(FV), h: rand(FH), k: rand(FK) };
{ const x = FDEL.k.getContext('2d'); x.lineCap = 'round';   // ansiktet: ögon, kinder och leende (082)
  for (const sx of [-1, 1]) { x.fillStyle = 'rgba(240,130,150,.75)'; x.beginPath(); x.ellipse(512 + sx * 76, 452, 24, 17, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(512 + sx * 46, 405, 25, 29, 0, 0, 7); x.fill(); x.fillStyle = '#2B2523'; x.beginPath(); x.ellipse(512 + sx * 45, 409, 17, 21, 0, 0, 7); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.ellipse(512 + sx * 50, 401, 6, 7, 0, 0, 7); x.fill(); }
  x.strokeStyle = '#FFE9DC'; x.lineWidth = 8; x.beginPath(); x.moveTo(488, 455); x.quadraticCurveTo(512, 482, 536, 455); x.stroke(); }
const FIA = new THREE.Mesh(new THREE.PlaneGeometry(FIAH * 1.6, FIAH * 1.6), urklipp(FT)); FIA.name = 'fjärilen'; scen.add(FIA);
// flykten: [tid, x, y], en mjuk kurva (Catmull-Rom) över titeln och ner till bryggan, sedan ut till höger
// Hon flyger över titeln från höger och ner utanför dess vänstra ände, aldrig framför bokstäverna (förut korsade hon "guppar" vid 0:04)
const FLYKT = [[0.6, 0.85, 2.62], [1.6, 0.45, 2.64], [2.6, 0.02, 2.6], [3.6, -0.36, 2.62], [4.6, -0.71, 2.58], [5.6, -0.84, 1.75], [6.6, -0.62, 1.15], [7.6, -0.48, 0.82], [8.6, -0.4, 0.66], [9.6, -0.3, 0.6], [10.6, -0.2, 0.66], [11.6, 0.9, 1.0], [12.6, 1.9, 1.2]];   // 8,6–10,6: stannar till bredvid pandans huvud medan pandan vinkar (förut var hon ute ur bild vid 0:10)
function fiaPlats(s) { const q = Math.max(0, Math.min(FLYKT.length - 1.001, (s - FLYKT[0][0]) / 1.0)), i = Math.floor(q), u = q - i, Pp = n => FLYKT[Math.max(0, Math.min(FLYKT.length - 1, i + n))];
  const c = k => { const [a, b, d, e] = [-1, 0, 1, 2].map(n => Pp(n)[k]); return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); }; return { x: c(1), y: c(2) }; }
function ritaFia(s) {
  FIA.visible = s > FLYKT[0][0] && s < 12.4; INTROMOLN.forEach(({ o, x }, i) => { o.visible = s < 9; o.position.x = x + (i % 2 ? -0.018 : 0.022) * (s + 3); }); if (!FIA.visible) return;
  const p = fiaPlats(s), q = fiaPlats(s + 0.08), slagv = Math.sin(2 * Math.PI * 3.1 * s), w = 0.66 + 0.34 * slagv;   // vingslag: tre i sekunden, mjukt
  fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, 1024, 1024);
  for (const [b, vx] of [['v', 440], ['h', 584]]) { fq.save(); fq.translate(vx, 0); fq.scale(w, 1); fq.translate(-vx, 0); fq.drawImage(FDEL[b], 0, 0); fq.restore(); } fq.drawImage(FDEL.k, 0, 0); FT.needsUpdate = true;
  FIA.position.set(p.x, p.y - 0.012 * slagv, lerp(0.05, 0.3, mjuk((s - 5.4) / 1.4)));   // i titelns plan så länge titeln syns FIA.rotation.z = -Math.max(-0.4, Math.min(0.4, (q.x - p.x) * 5));
}

// horisonten (himlen, molnen, solen, kullarna och öarna) vrids med kameran runt båten, så att den alltid är rak. Havet fortsätter bakom
const HORISONT = new THREE.Group(); scen.add(HORISONT); scen.children.filter(m => m.isMesh && m.position.z < -1.6 && m.name !== 'kullen').forEach(m => HORISONT.add(m));
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(BRED, 5), new THREE.MeshLambertMaterial({ map: tex(krit(1024, 400, ['#2E9BDB', '#45AEE6', '#1F86C9'])) })); h.rotation.x = -Math.PI / 2; h.position.set(0, SIDA - 0.002, -4.6); scen.add(h); }

// ---- figurerna: pandan i båten (och på bryggan i introt), valen i vattnet. Var sin textur ur samma #kort ----
VB.h = 1500;
const ny = async (mapp, topp, hojd, blink) => { const L = await v2rigg(mapp), G = L.figur(512, L.FOTTER, 1, $('figurer')), FIG = await figurKort(scen, cam, L, G, { fot: L.FOTTER, topp, hojd, blink, kontakt: false });
  L.rita(G, L.NEUTRAL, L.POSE0); G.remove(); return { L, G, FIG, m: FIG.m, BL: FIG.BL, E: hojd / (L.FOTTER - topp) }; };
const VAL = await valenSida(scen, 'b'), PAN = await ny('pandan-pim', 142, 0.4, 41); PAN.m.name = 'pandan';   // pandan sist: skärpan följer den
const SITS = v3(bx(660), by(1572), 0.006);   // en aning åt höger (Sanna: "more panda a tad to the right")
const PB = [-0.6, TZ - 0.012], HOPP = [12.76, 13.42];   // pandan på bryggan (x innan båten seglat, z), hoppet ner i båten landar på "hopp"
// Pandans armar syns alltid (Sanna 2026-12-16 0:23: "no arms dissapear on dance"). Riggen gömmer en arm mellan 26 och 80 grader och på bortre sidan i riktningsposen,
// så här läggs de om efter rita(): samma målade arm i en bit, bakom kroppen, hela vägen från vila till uppe. Roten skjuts in så att bara underarmen och tassen syns
const ARMLED = { l: [240, 575], r: [776, 575] };
function armarna(G, p, f) { ['l', 'r'].forEach((n, i) => { const d = i ? -1 : 1, A = f.armar[i] + p.armar[i], [x, y] = ARMLED[n], sx = 1 + p.bred, sy = f.strack + p.strack, upp = mjuk((A - 20) / 70);
  G.querySelectorAll('.arm-' + n).forEach((e, j) => { e.setAttribute('opacity', j ? 0 : 1); e.setAttribute('transform', `translate(${(sx - 1) * (x - 512) - d * 14 * upp} ${-(sy - 1) * (925 - y) + p.sank - 26 * upp}) rotate(${d * A} ${x} ${y})`); });
  G.querySelectorAll('.arm-' + n + '2').forEach(e => e.setAttribute('opacity', 0)); }); }
const NOS = () => PAN.m.localToWorld(v3(0, (925 - 447) * PAN.E, 0.01));

// rörelsens styrka (lk-figur 3c: 1 i refrängerna, mindre när pandan tittar eller gör något, 0 när den hoppar). livAt glider 0,8 s mellan värdena
const LIV = [[0, 0.5], [8.4, 0.3], [12.2, 0], [13.9, 0.6], [16.6, 0.3], [19.4, 0.7], [21.8, 1], [33.4, 0.7], [38.5, 0.45], [43.4, 0.25], [48.0, 1], [59.4, 0.45], [70.6, 0], [81.8, 1], [92.6, 0.8], [98.5, 0.5], [100.7, 0.8], [104.9, 0], [113.6, 0.5]];
const livAt = s => { let k = LIV[0][1]; for (const [t, v] of LIV) k = lerp(k, v, mjuk((s - t + 0.4) / 0.8)); return k; };
// dansen (083, lk-figur 3c): fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt. Pandan i mellanspelet och utklangen
const DANSER = [[32.95, 37.35], [71.1, 81.25], [105.3, 112.9]];   // även i musiken efter refräng 1 (Sanna 2026-12-16 0:33: "better panda dancing")
// fyra slag: hela pandan vaggar åt sidan på slaget med den armen högt, den andra ute. Fyra slag: båda uppe, ett skutt i båten per slag. Allt landar på slaget, huvudet och armarna följer 0,12–0,22 slag efter
function dansen(s) { const D = DANSER.find(([a, b]) => s > a - 0.5 && s < b + 0.5); if (!D) return { k: 0 };
  const k = bump(D[0] - 0.2, D[1], s, 0.4), x = slag(s), n = x - Math.ceil(slag(D[0]) - 0.15), S = vikt(x), E = vikt(x - 0.22), A = vikt(x - 0.12), nr = (1 + Math.cos(2 * Math.PI * x)) / 2, upp = mjuk(0.5 - 2.5 * Math.sin(Math.PI * n / 4)), skutt = upp * Math.abs(Math.sin(Math.PI * x)) ** 1.2;
  return { k, S, E, A, ner: nr, upp, skutt }; }
const ans = (L, a, b, k, titt = [4, 0]) => ({ ...L.blanda(a, b ?? a, k ?? 0), armar: [0, 0], oron: [0, 0], titt });
const vinka = (p, i, s, a, b, bas = 104) => { const k = bump(a, b, s, 0.4); if (!k) return 0; const w = bas + 16 * Math.sin(2 * Math.PI * 1.35 * (s - a)); p.armar[i] = lerp(p.armar[i], w, k); p.luta += (i ? -2.5 : 2.5) * k; return k; };

// ---- valen från sidan (form B, Sanna 2026-12-16), 1,95 lång, bakom båten. Hon simmar till vänster med nosen åt höger, eller till höger speglad med nosen mot pandan.
// Hon vänds bara under vattnet. Läge = { x, y, rot, boj, kraft, sida } till VAL.lage ----
const VZ = -0.42, VV = -1.12, VH = 1.2, YTA = SIDA + 0.2 * VAL.H;
const VJ = [[SL(106), SL(109), -1, 1.0], [SL(117), SL(120), -1, 1.12]];   // mellanspelets hopp: [upp ur vattnet, landar, riktning, höjd]. Två, inte tre (lugnare, 2026-12-17): mellan dem dansar pandan
const simma = (x, sida = 1) => ({ x, y: YTA, rot: 0, boj: 0, kraft: 0.34, sida }), STJART = { x: -0.62, y: SIDA - 0.72, rot: -1.32, boj: 0, kraft: 0.5, sida: 1 };   // STJART: nosen ner och stjärtfenan vinkar ovanför vattnet
const bland = (A, B, k) => Object.fromEntries(Object.keys(A).map(n => [n, n === 'sida' ? A.sida : lerp(A[n], B[n], k)]));
const valUpp = (x, sida, u) => { const k = mjuk(u); return { ...simma(x - sida * 0.35 * (1 - k), sida), y: YTA - 1.25 * (1 - k) ** 1.4 + 0.12 * Math.sin(Math.PI * k), rot: 0.85 * (1 - k), boj: -0.5 * Math.sin(Math.PI * k) }; };   // nosen först
const valNer = (x, sida, u) => { const k = mjuk(u); return { x: x + sida * 0.6 * k, y: YTA + 0.1 * Math.sin(Math.PI * k01(u * 2.2)) - 1.45 * u ** 1.9, rot: -1.0 * mjuk(u * 1.25), boj: -1.25 * mjuk(u * 1.8), kraft: 0.34 * (1 - k), sida }; };   // nosen först, ryggen i en båge och stjärten sist
function valLage(s) {   // → läget, eller null när hon är under vattnet
  const i = (a, b) => s >= a && s < b, U = (a, b) => (s - a) / (b - a);
  if (i(52.2, 54.9)) { const k = bump(52.3, 54.8, s, 0.6); return { ...simma(lerp(-0.75, 0.5, U(52.2, 54.9))), y: SIDA - VAL.H / 2 - 0.06 + 0.3 * k, kraft: 0.2, rygg: true }; }   // bara ryggen, bakom båten på "fler och fler"
  if (i(59.75, 60.9)) return valUpp(VV, 1, U(59.75, 60.9));   // "Upp kom valen"
  if (i(60.9, 63.05)) return bland(simma(VV), { x: VV, y: YTA + 0.06, rot: 0.1, boj: 0.95, kraft: 0.55, sida: 1 }, bump(61.6, 63.0, s, 0.4));   // "hej, min vän": nosen och stjärten upp, stjärten vinkar
  if (i(63.05, 64.2)) return valNer(VV, 1, U(63.05, 64.2));   // "Dyker ner"
  if (i(64.2, 65.2)) return valUpp(VH, -1, U(64.2, 65.2));   // "och upp igen", på andra sidan
  if (i(65.2, 70.5)) return { ...simma(VH, -1), boj: 0.18 * fontan(s) - 0.15 * bump(66.0, 66.4, s, 0.15) };   // "Vattnet sprutar högt"
  if (i(70.5, 71.75)) return valNer(VH, -1, U(70.5, 71.75));
  for (const [a, b, sida, h] of VJ) if (i(a, b)) { const u = U(a, b); return { x: sida * lerp(-1.35, 1.35, u), y: SIDA - 0.8 + (0.72 + h) * Math.sin(Math.PI * u) ** 0.9, rot: 1.02 * Math.cos(Math.PI * u), boj: -1.15 * Math.sin(Math.PI * u) ** 0.6, kraft: 0.2, sida, hopp: true, u }; }
  if (i(81.5, 82.4)) return valUpp(VV, 1, U(81.5, 82.4));
  if (i(82.4, 97.6)) { const R = ORD.refr3, up = bump(R.upp - 0.12, R.ner - 0.05, s, 0.12), ned = bump(R.ner - 0.05, R.ner + 0.42, s, 0.14), V = simma(VV);   // refräng 3: samma koreografi som pandan
    V.y += 0.06 * pa(R.guppa, s, 0.06, 0.34, 0.14) + 0.05 * up - 0.07 * ned; V.rot = 0.2 * up - 0.12 * ned; V.boj = 0.5 * up; V.kraft += 0.25 * bump(R.vagor[0] - 0.2, R.vagor[1] + 0.8, s, 0.3); V.x += 0.07 * pa(R.fort, s, 0.08, 0.3, 0.12); return V; }
  if (i(97.6, 105.3)) return bland(simma(VV), STJART, mjuk((s - 97.6) / 1.2));   // "Valen vinkar: hej då, du!": stjärtfenan vinkar
  if (i(105.3, 106.5)) return { ...STJART, y: STJART.y - 1.1 * mjuk((s - 105.3) / 1.1) };
  if (i(106.5, 107.6)) return valUpp(VV, 1, U(106.5, 107.6));   // kommer upp och dansar med
  if (i(107.6, 112.5)) return { ...simma(VV), boj: 0.3 * (1 + vikt(slag(s))) / 2, kraft: 0.45 };
  if (i(112.5, 113.9)) return valNer(VV, 1, U(112.5, 113.9));
  return null;
}

// ---- plask och puffar ----
const PLASK = [[43.66, 0.62, -0.75, 1.1], [59.95, VV + 0.2, VZ, 2.0], [63.75, VV + 0.6, VZ, 1.7], [64.42, VH - 0.2, VZ, 2.0], [71.05, VH - 0.6, VZ, 1.5], [81.7, VV + 0.2, VZ, 1.6], [98.1, -0.5, VZ, 1.5], [106.7, VV + 0.2, VZ, 1.6], [113.1, VV + 0.6, VZ, 1.6],
  ...FHOPP.flat().flatMap(([a, b, x0, x1]) => [[a + 0.03, x0, FZ, 0.32], [b - 0.03, x1, FZ, 0.38]]),
  ...VJ.flatMap(([a, b, sida]) => [[a + 0.05, -1.1 * sida, VZ, 2.2], [b - 0.72, 1.0 * sida, VZ, 2.4], [b - 0.3, 0.75 * sida, VZ, 1.7]])];
const BLAS = REF.flatMap(r => r.blasa);
// fontänen: stora på "sprutar", små puffar på varje "fort" i refräng 3
const FONTAN = [[66.35, 68.2, 1], ...ORD.refr3.fort.map(a => [a - 0.08, a + 0.36, 0.32])];
const fontan = s => { for (const [a, b, h] of FONTAN) if (s > a && s < b) return h * Math.min(mjuk((s - a) / (h > 0.5 ? 0.55 : 0.12)), mjuk((b - s) / (h > 0.5 ? 0.45 : 0.16))); return 0; };

// ---- pandans spel: flytande rörelse i takt hela tiden (3c), refrängernas koreografi ovanpå, sedan det som händer i varje del ----
function pandaSpel(s) {
  const { L } = PAN, k = livAt(s), x = slag(s), S = vikt(x), E = vikt(x - 0.22), EE = vikt(x - 0.4), nr = (1 + Math.cos(2 * Math.PI * x)) / 2;
  let f = ans(L, 'glad'), p = { ...L.POSE0, armar: [3, 3], fram: [0, 0] }, dx = 0.005 * S * k, dy = 0, vind = 0;
  Object.assign(p, { luta: 2.5 * S * k, boj: 1.6 * E * k, strack: (0.012 - 0.034 * nr) * k, bred: 0.016 * nr * k, rikt: 0.1 * E * k, upp: 0.12 * (0.5 - nr) * k });
  const fri = 7 * EE * k; p.armar = p.armar.map((a, i) => a + (i ? -fri : fri));
  const R = REF.find(r => s > r.guppa[0] - 1 && s < r.fort[2] + 1);
  if (R) {
    const hopp = pa(R.guppa, s, 0.06, 0.34, 0.14), upp = bump(R.upp - 0.12, R.ner - 0.05, s, 0.12), hu = bump(R.ner - 0.05, R.ner + 0.42, s, 0.14);
    dy += 0.022 * hopp + 0.01 * upp - 0.016 * hu; p.strack += 0.03 * hopp + 0.05 * upp - 0.05 * hu;
    p.armar = p.armar.map(a => lerp(lerp(a, 70, hopp), 112, upp));
    if (upp > 0.3) f = ans(L, 'glad', 'jatteglad', upp, [0, -3]);
    R.vagor.forEach((v, i) => { const kk = bump(v - 0.12, v + 0.66, s, 0.16), w = 104 + 16 * Math.sin(2 * Math.PI * 1.5 * (s - v)); p.armar[i] = lerp(p.armar[i], w, kk); p.luta += (i ? 3 : -3) * kk; });   // armen bakom kroppen men högt, en våg per "vågor"
    // blåsa: vinden kommer bakifrån. Öronen blåser framåt, pandan lutar sig lite med vinden och tittar upp på seglet som buktar
    vind = pa(R.blasa, s, 0.2, 0.62, 0.2); p.luta += 2.5 * vind; p.rikt += 0.12 * vind; if (vind > 0.05) f = ans(L, 'glad', 'kawaii', vind, [9 * vind, -6 * vind]);
    const st = bump(R.stort - 0.12, R.stort + 0.8, s, 0.18); p.armar = p.armar.map(a => lerp(a, 96, st)); if (st > 0.3) f = ans(L, 'glad', 'jatteglad', st, [0, 0]);
    const fo = pa(R.fort, s, 0.06, 0.28, 0.1); p.luta += 4.5 * fo; p.rikt += 0.15 * fo; dy -= 0.006 * fo;
    if (R === ORD.refr3 && s > R.vagor[0] - 0.4 && s < R.vagor[1] + 0.8) f.titt = [-8, 0];   // tittar på valen som gör samma sak
    if (R === ORD.refr2 && inom(s, 52.4, 54.6)) f.titt = [-10, 0];   // tittar åt andra hållet när ryggen syns
  }
  // introt: står på bryggan, tittar på fjärilen och vinkar till den, tar sats och hoppar ner i båten på "hopp"
  if (s < HOPP[1] + 0.4) {
    const fia = fiaPlats(s); if (s > 6.8 && s < 11.6) f.titt = [Math.max(-12, Math.min(12, 40 * (fia.x - (PB[0] - vag(s))))), Math.max(-8, Math.min(6, -30 * (fia.y - 0.62)))];
    if (vinka(p, 1, s, 8.7, 10.7)) f = { ...ans(L, 'glad', 'jatteglad', bump(8.9, 10.5, s, 0.3)), titt: f.titt };
    const sats = bump(12.35, HOPP[0] + 0.04, s, 0.16), luft = inom(s, ...HOPP) ? Math.sin(Math.PI * (s - HOPP[0]) / (HOPP[1] - HOPP[0])) : 0, land = bump(HOPP[1] - 0.04, HOPP[1] + 0.3, s, 0.12);
    p.strack += -0.06 * sats + 0.04 * luft - 0.05 * land; p.armar = p.armar.map(a => lerp(a, 75, luft)); if (luft > 0.1 || land > 0.2) f = ans(L, 'glad', 'jatteglad', 1, [6, 0]);
  }
  // vers 1: tittar upp när seglet hissas, drar i repet på "ett, två, tre" (armen mot pålen)
  if (inom(s, 14.0, 16.6)) f = ans(L, 'glad', 'kawaii', bump(14.2, 16.4, s, 0.3), [3, -9 * bump(14.2, 16.4, s, 0.3)]);
  if (inom(s, 16.5, 20.2)) { const kk = bump(16.75, 19.4, s, 0.3), ryck = pa(ORD.ettTvaTre, s, 0.05, 0.22, 0.08); p.armar[0] = lerp(p.armar[0], 74 - 14 * ryck, kk); p.luta -= (3 + 3 * ryck) * kk; p.rikt -= 0.25 * kk;
    f = ans(L, 'glad', ryck > 0.3 ? 'kawaii' : 'glad', ryck > 0.3 ? 1 : 0, [-10 * kk, 3 * kk]); if (s > ORD.ettTvaTre[2] + 0.1) f = ans(L, 'glad', 'jatteglad', bump(ORD.ettTvaTre[2] + 0.1, 20.2, s, 0.2), [-6, 0]); }
  if (inom(s, 20.0, 21.9)) vinka(p, 1, s, 20.1, 21.8, 100);   // "ut på havet, kom och se": vinkar till barnet
  // vers 2: följer fiskarna med blicken, plasket bakom båten, ryggen under ytan
  if (inom(s, 38.5, 42.4)) { const fx = FISKAR[0].visible ? FISKAR[0].position.x : 0.5; f = ans(L, 'glad', 'kawaii', bump(38.6, 42.3, s, 0.3), [Math.max(-4, Math.min(12, 30 * (fx - PAN.m.position.x))), -4]);
    pa([39.5, 41.6], s, 0.05, 0.4, 0.12) > 0.3 && (f = ans(L, 'glad', 'jatteglad', 1, f.titt)); }
  if (inom(s, 43.5, 46.0)) { const kk = bump(43.62, 45.9, s, 0.15); f = ans(L, 'glad', s < 44.5 ? 'forvanad' : 'nyfiken', kk, [12 * kk, -5 * kk]); p.rikt += 0.3 * kk; p.luta -= 2 * kk; }
  if (inom(s, 46.0, 48.2)) { const kk = bump(46.1, 48.1, s, 0.2); f = ans(L, 'glad', 'forvanad', kk, [lerp(-8, 10, (s - 46) / 2.2) * kk, 8 * kk]); p.strack += 0.02 * kk; }
  // bryggan i sången: tittar på valen och vinkar tillbaka, jublar när fontänen sprutar, dropparna på nosen
  if (inom(s, 59.9, 63.9)) { f = ans(L, 'glad', 'jatteglad', bump(61.7, 63.2, s, 0.3), [-12, 0]); vinka(p, 0, s, 62.0, 63.3); }
  if (inom(s, 63.9, 66.4)) f = ans(L, 'glad', s < 64.9 ? 'nyfiken' : 'kawaii', 1, [s < 64.5 ? -6 : 12, 0]);
  if (inom(s, 66.3, 68.5)) { const hu = bump(67.55, 68.45, s, 0.2); f = ans(L, 'glad', hu > 0.3 ? 'jatteglad' : 'forvanad', hu > 0.3 ? 1 : bump(66.4, 67.6, s, 0.2), [10, -10]); p.armar = p.armar.map(a => lerp(a, 112 + 10 * Math.sin(2 * Math.PI * 1.4 * s), hu)); dy += 0.012 * hu; }
  if (inom(s, 68.5, 71.0)) { const tra = s > 69.32; f = tra ? ans(L, 'glad', 'skrattar', bump(69.32, 70.9, s, 0.1), [0, 0]) : ans(L, 'glad', 'forvanad', 1, [0, -10]); if (tra) { p.strack += 0.02 * Math.sin(2 * Math.PI * 3 * (s - 69.32)) * bump(69.32, 70.5, s, 0.2); p.luta += 3 * bump(69.32, 70.6, s, 0.3); } }
  // mellanspelet och utklangen: dansen, blicken på valen när den hoppar
  const D = dansen(s); if (D.k > 0) { const dn = D.k, q = (1 + D.A) / 2, w = 1 - q;   // åt höger: höger arm högt
    p.armar = [w, q].map((v, i) => lerp(p.armar[i], lerp(lerp(38, 112, v), 116 + (i ? 12 : -12) * D.A - 14 * D.ner, D.upp), dn));
    p.luta = lerp(p.luta, lerp(5, 3, D.upp) * D.S, dn); p.boj = lerp(p.boj, lerp(4, 2, D.upp) * D.E, dn); p.strack = lerp(p.strack, -0.04 * D.ner + 0.04 * D.skutt, dn); p.bred = lerp(p.bred, 0.035 * D.ner - 0.012 * D.skutt, dn); p.rikt = lerp(p.rikt, 0.22 * D.E, dn);
    dx += 0.011 * D.S * dn; dy += (0.019 * D.skutt + 0.004 * (1 - D.ner)) * dn; f = ans(L, 'glad', D.upp > 0.5 ? 'skrattar' : 'jatteglad', dn, f.titt);
    const V = valLage(s); if (V) f.titt = [Math.max(-12, Math.min(12, 25 * (V.x - PAN.m.position.x))), V.hopp ? -8 : 0]; }
  // slutet: valen vinkar till pandan, pandan tittar på den; "Vinka med oss": båda vinkar till barnet. Utklangen: ett sista skutt och vinka
  if (inom(s, 98.4, 100.7)) { f = ans(L, 'glad', 'jatteglad', bump(99.5, 100.6, s, 0.3), [-12, 0]); vinka(p, 0, s, 99.4, 100.7); }
  if (inom(s, 100.6, 105.2)) { vinka(p, 1, s, 100.7, 105.1, 108); f = ans(L, 'glad', 'jatteglad', bump(100.8, 105, s, 0.3), [0, 0]); }
  if (s > 113.0) { const sk = bump(113.35, 113.95, s, 0.2); dy += 0.03 * Math.sin(Math.PI * k01((s - 113.35) / 0.6)); p.strack += 0.04 * sk; p.armar = p.armar.map(a => lerp(a, 70, sk)); vinka(p, 1, s, 114.0, 120, 108); f = ans(L, 'glad', 'jatteglad', bump(113.3, 120, s, 0.3), [0, 0]); }
  p.oron = [-4 * EE * k - 3 * gunga(s) + 9 * vind, 4 * EE * k + 3 * gunga(s) + 9 * vind];
  return [renaOgon(PAN.BL, f, s + FORE), p, dx, dy];
}

// ---- valens spel: ett simtag på två slag, stort och lugnt. En våg ligger längs hela kroppen så att hon ligger i vattnet ----
const SKUM = liten(VAL.W * 1.02, 'skum-valen');
function valSpel(s, V) {
  VAL.m.visible = SKUM.visible = !!V; if (!V) return; const x = slag(s);
  const lugn = V.hopp || V.y < YTA - 0.1 ? 0 : 1; VAL.lage({ ...V, y: V.y + 0.02 * Math.sin(Math.PI * x) * lugn, z: VZ, rot: V.rot + 0.03 * Math.sin(Math.PI * x) * lugn, flax: V.hopp ? 1.1 * V.u : x / 2 });
  // vågen: hel när hon ligger still i ytan, smal runt stjärten när hon står på nosen, borta när hon dyker eller hoppar
  const st = s > 97.6 && s < 106.5 ? mjuk((s - 97.9) / 0.8) * (1 - mjuk((s - 105.7) / 0.5)) : 0, k = V.hopp || V.rygg ? 0 : Math.max(st, 1 - mjuk(Math.abs(V.rot) / 0.45));
  SKUM.visible = k > 0.02; SKUM.position.set(lerp(V.x - 0.12 * V.sida * VAL.W, -0.82, st), SIDA + KAM_H / 2 * k - 0.012, VZ + 0.03); SKUM.scale.set((0.86 + 0.14 * k) * lerp(1, 0.36, st), k, 1); SKUM.material.map.offset.x = 0.05 * s;
  const bl = (s + 0.4) % 3.1; VAL.ansikte(bl < 0.16 ? Math.sin(Math.PI * bl / 0.16) : 0, V.hopp || fontan(s) > 0.25 || inom(s, 61.6, 63.2) || inom(s, 83.4, 84));
}

// ---- bildrutan ----
ljuset(scen, DAGSLJUS); scen.children.at(-1).visible = false; const DOF = djupskarpa(SC);   // ingen molnskugga på vattnet
const RINGEN = v3(), SLUT = SANG - 1.5;
function plaska(s) {
  let n = 0; for (const [a, x, z, st] of PLASK) { const u = (s - a) / 0.75; if (u < 0 || u > 1 || n >= KRONOR.length) continue; const xx = x;
    const K = KRONOR[n], R = RINGAR[n]; n++; K.visible = R.visible = true; K.position.set(xx, SIDA - 0.006, z + 0.03); K.scale.set(st * (0.6 + 0.6 * u), st * Math.sin(Math.PI * Math.min(1, u * 1.3)) + 0.001, 1);
    R.position.set(xx, SIDA + 0.003, z); R.scale.setScalar(0.03 + 0.17 * st * u); R.material.opacity = 0.7 * (1 - u); }
  for (; n < KRONOR.length; n++) KRONOR[n].visible = RINGAR[n].visible = false;
}
async function figur(F, t, rita) {
  $('figurer').append(F.G); rita(); scen.updateMatrixWorld(true); await F.FIG.textur(t); F.G.remove();
}
async function bildruta(t) {
  const s = t - FORE, o = vag(s), kk = kor(s), FOK = kameran(s);
  for (const r of remsor) r.m.offset.x = (o * r.k) / r.rutaB - BRED / 2 / r.rutaB % 2;
  KAM.position.y = SIDA + KAM_H / 2 - 0.014 + 0.004 * Math.sin(2 * Math.PI * slag(s) / 2);
  MOLNEN.forEach(({ o: m, x, k }) => m.position.x = x - o * k - 0.003 * s); KAM2.position.y = SIDA + KAM2_H / 2 - 0.016 - 0.004 * Math.sin(2 * Math.PI * slag(s) / 2) - 1.2 * KAM2_H * bump(44.5, 48.9, s, 0.6);   // sjunker undan när valens skugga glider förbi där, sedd uppifrån SOLEN.rotation.z = 0.05 * gunga(s);
  ritaTitel(s); ritaFia(s);
  // båten guppar på vågorna i takt: sjunker en aning på slaget och lutar fram och tillbaka (vänds aldrig). Vid bryggan ligger den nästan still
  const x = slag(s), nr = (1 + Math.cos(2 * Math.PI * x)) / 2, R = REF.find(r => s > r.guppa[0] - 1 && s < r.ner + 1);
  const gupp = R ? 0.012 * pa(R.guppa, s, 0.02, 0.36, 0.14) + 0.008 * bump(R.upp - 0.1, R.ner, s, 0.12) - 0.01 * bump(R.ner, R.ner + 0.4, s, 0.14) : 0, landa = -0.012 * bump(HOPP[1] - 0.02, HOPP[1] + 0.5, s, 0.1);
  BAT.position.set(0.04 * Math.sin(0.5 * s) * kk, SIDA + 0.004 - 0.005 * nr * (0.4 + 0.6 * kk) + gupp + landa, TZ); BAT.rotation.z = (0.021 * vikt(x / 2) + 0.004 * vikt(x - 0.3)) * (0.35 + 0.65 * kk) * (1 + 0.2 * dansen(s).k) - 0.012 * kk + 0.03 * bump(HOPP[1] - 0.02, HOPP[1] + 0.6, s, 0.15);
  for (const [, b, sida] of VJ) { const u = s - b + 0.5; if (u > 0 && u < 2.2) { const w = Math.exp(-1.8 * u) * Math.sin(2 * Math.PI * 0.9 * u); BAT.rotation.z += 0.05 * sida * w; BAT.position.y += 0.012 * w; } }   // svallet när valen landar
  // seglet: nere vid bryggan, hissas på "Hissa seglet högt i topp", buktar på "blåsa" och "stort"
  const hiss = s < 14.2 ? 0 : mjuk((s - 14.3) / 1.8), Rb = REF.find(r => s > r.blasa[0] - 1 && s < r.stort + 1.5);
  SEGLET.scale.set(1 + 0.025 * Math.sin(1.3 * s) * hiss + (Rb ? 0.16 * pa(Rb.blasa.map(a => a + 0.12), s, 0.05, 0.5, 0.18) + 0.1 * bump(Rb.stort, Rb.stort + 0.9, s, 0.25) : 0), lerp(0.13, 1, hiss) + 0.03 * Math.sin(Math.PI * k01((s - 16.1) / 0.5)), 1);
  BAT.updateMatrixWorld(true);
  // bryggorna och repet
  BRYGGOR.forEach((m, i) => { m.position.x = BRX[i] - o; m.visible = Math.abs(m.position.x) < 3.5; LAND[i].position.x = m.position.x + (i ? 1 : -1) * 0.13; LAND[i].visible = Math.abs(LAND[i].position.x) < 5.5; });
  { const u = k01((s - REPUT[0]) / (REPUT[1] - REPUT[0])), lo = mjuk(u / 0.75), ner = mjuk((u - 0.62) / 0.38), A = BAT.localToWorld(v3(bx(345) + 0.03 * ner, by(1262) - 0.11 * ner, lerp(0.022, -0.014, mjuk((u - 0.35) / 0.25)))), P0 = v3(BRYGGOR[0].position.x + POLE, POLY, TZ + 0.004), ryck = u ? 0 : pa(ORD.ettTvaTre, s, 0.05, 0.2, 0.07);
    REP.visible = OGLA.visible = u < 0.985;
    if (REP.visible) { const B = v3(lerp(P0.x, A.x, lo), lerp(P0.y, A.y, lo) + 0.075 * Math.sin(Math.PI * lo), lerp(P0.z, A.z, lo)), L = A.distanceTo(B), hang = (0.045 - 0.04 * ryck) * Math.min(1, L / 0.12) * (1 - 0.5 * lo);   // dras i en låg båge över relingen och glider ner bakom den; slaket minskar, stramt när pandan rycker
      const C = new THREE.CatmullRomCurve3([A, v3(lerp(A.x, B.x, 0.33), lerp(A.y, B.y, 0.33) - hang, lerp(A.z, B.z, 0.33)), v3(lerp(A.x, B.x, 0.67), lerp(A.y, B.y, 0.67) - hang, lerp(A.z, B.z, 0.67)), B]);
      REP.geometry.dispose(); REP.geometry = new THREE.TubeGeometry(C, 32, 0.0062, 8); const r = 1 - 0.45 * mjuk((u - 0.5) / 0.4); OGLA.position.copy(B); OGLA.rotation.set(lerp(1.2, 0, lo), 0, 0.5 * Math.sin(Math.PI * lo)); OGLA.scale.setScalar(Math.max(0.01, r)); } }
  // fiskarna
  FISKAR.forEach((m, i) => { const h = FHOPP[i].find(([a, b]) => s >= a && s < b); m.visible = !!h; if (!h) return; const [a, b, x0, x1, hh] = h, u = (s - a) / (b - a);
    m.position.set(lerp(x0, x1, u), SIDA - 0.03 + (hh + 0.05) * Math.sin(Math.PI * u), FZ); m.rotation.z = 0.7 * Math.atan2(Math.PI * (hh + 0.05) * Math.cos(Math.PI * u), x1 - x0); });
  RYGG.visible = inom(s, 45.6, 48.4); if (RYGG.visible) { const u = (s - 45.6) / 2.8; RYGG.position.set(lerp(-1.5, 1.6, u), SIDA + 0.002, TZ + 0.38); RYGG.material.opacity = 0.5 * bump(0, 1, u, 0.2); }
  plaska(s);
  valSpel(s, valLage(s));
  // pandan: på bryggan, i hoppet eller i båten
  const [pf, pp, pdx, pdy] = pandaSpel(s), I = BAT.localToWorld(SITS.clone()), Pb = v3(PB[0] - o, DACK, PB[1]);
  let iBat = s >= HOPP[1];
  if (s < HOPP[0]) PAN.m.position.copy(Pb); else if (!iBat) { const w = (s - HOPP[0]) / (HOPP[1] - HOPP[0]), topp = SIDA + 0.33;   // upp över relingen, in ovanför båten och rakt ner mellan masten och skrovet (083)
    PAN.m.position.set(lerp(Pb.x, I.x, mjuk(w / 0.75)), w < 0.5 ? lerp(Pb.y, topp, Math.sin(w * Math.PI)) : lerp(topp, I.y, ((w - 0.5) / 0.5) ** 1.8), lerp(Pb.z, I.z, mjuk((w - 0.25) / 0.4))); iBat = w > 0.92; }
  else PAN.m.position.copy(I);
  PAN.m.position.x += pdx; PAN.m.position.y += pdy; PAN.m.rotation.z = s >= HOPP[1] ? BAT.rotation.z : 0;
  // vinden: strecken kommer in bakifrån, över och bakom pandan, och locken når seglet när det buktar ut. Svansen hinner ifatt bakom seglet
  VINDAR.forEach(({ m, y, d }) => { const a = BLAS.find(a => s > a - 0.45 + d && s < a + 0.4 + d); m.visible = a != null; if (!m.visible) return; const u = (s - a + 0.45 - d) / 0.85;
    const k = mjuk(u / 0.25) * (1 - mjuk((u - 0.68) / 0.32)); m.visible = k > 0.04; m.position.set(BAT.position.x + lerp(-0.42, 0.2, u), SIDA + y + 0.012 * Math.sin(2 * Math.PI * u), TZ - 0.03); m.scale.set(Math.max(0.04, k), 1, 1); });
  // fontänen och dropparna
  { const h = fontan(s), topp = VAL.blas().add(v3(0, -0.015, -0.004)); FONTAN_M(h, topp, s);
    DROPPAR.forEach((m, j) => { const a = 67.7 + 0.08 * j, nos = j < 3, b = nos ? [69.0, 69.15, 69.3][j] : 68.75 + 0.1 * j, u = (s - a) / (b - a); m.visible = u > 0 && u < 1; if (!m.visible) return;
      const A = v3(topp.x + 0.05 * (j - 3), topp.y + 0.72, VZ + 0.02), N = NOS(), B = nos ? v3(N.x + 0.008 * (j - 1), N.y + 0.01, N.z + 0.02) : v3(lerp(-0.1, 1.1, j / 6), SIDA, TZ + 0.12);
      m.position.set(lerp(A.x, B.x, u), lerp(A.y, B.y, u) + (nos ? 0.28 : 0.2) * Math.sin(Math.PI * u), lerp(A.z, B.z, u)); m.rotation.z = 0.4 * (B.x - A.x) * (1 - 2 * u); m.scale.setScalar(nos ? 1.2 : 1.8); }); }
  // ringens mitt: pandans ansikte
  RINGEN.copy(PAN.m.position); RINGEN.y += 0.22;
  await figur(PAN, t, () => { PAN.L.rita(PAN.G, pf, pp); armarna(PAN.G, pp, pf); PAN.G.querySelectorAll('.leg-l, .leg-r, .tail').forEach(e => iBat ? e.setAttribute('display', 'none') : e.removeAttribute('display')); });
  DOF.fokus(FOK); DOF.komp.render();
}
function FONTAN_M(h, topp, s) { FONT.visible = h > 0.01 && VAL.m.visible; if (!FONT.visible) return; FONT.position.copy(topp); const st = 1.5; FONT.scale.set((0.7 + 0.3 * h + 0.05 * Math.sin(17 * s)) * st, h * st, 1); }

// ---- kameran (som 087, Sanna 2026-12-16 0:53: "look at flygplan song and camera movements"): SK = [tid, glidning dit (0 = klipp på raden), s → [mål, varv°, höjd°, avstånd], oskärpa].
// Den åker alltid lite runt båten och byter höjd och avstånd på varje rad: nära ansiktet, högt över vågorna, nere vid vattnet, ut i helbild ----
const u = (s, a, b) => k01((s - a) / (b - a)), m3 = (x, y, z = 0) => v3(x, SIDA + y, z), PX = -0.16, G2 = Math.PI / 180, LUGN = 0.65;   // LUGN: alla varv runt båten är 65 % av förra omgången (Sanna 2026-12-17: "a bit more calm")
// refrängen: tre bilder i stället för fyra. "Blåsa" och "fort, fort, fort" är en enda lång glidning in mot pandan, vinden och seglet, utan ryck på varje "fort"
const refr = (R, sp) => { const [g, v, bl] = [R.guppa[0], R.vagor[0], R.blasa[0]].map(a => a - 0.25), slut = R.fort[2] + 0.5; return [
  [g, 0, s => [m3(PX + 0.03, 0.3), lerp(-15, 13, u(s, g, v)) * sp, lerp(4, 7, u(s, g, v)), lerp(1.36, 1.2, u(s, g, v))], 0.004],   // "guppa": nära pandan
  [v, 0, s => [m3(0.02, 0.2), lerp(13, 3, u(s, v, bl)) * sp, lerp(25, 19, u(s, v, bl)), lerp(2.5, 2.25, u(s, v, bl))]],   // "vågor": högt över vågorna
  [bl, 0, s => [m3(0.04, 0.34), lerp(-15, 6, u(s, bl, slut)) * sp, lerp(2, 4.5, u(s, bl, slut)), lerp(1.82, 1.5, u(s, bl, slut))]]]; };   // "blåsa … fort, fort, fort": pandan, vinden och seglet
const [R1, R2, R3] = REF, SK = [
  [0, 0, s => [v3(0, 2.37, 0), 0, -1.5, lerp(1.78, 1.6, u(s, 0, 4))]],
  [4.1, 2.9, s => [m3(-0.55, 0.34), lerp(16, 4, u(s, 4.5, 9)), 9, lerp(2.7, 2.45, u(s, 7, 9))]],   // ner till stranden: huset, bryggan och båten
  [8.5, 1.3, s => [m3(-0.58, 0.34), lerp(-8, 8, u(s, 8.5, 11.4)), 5, lerp(1.5, 1.38, u(s, 9.8, 11.4))], 0.004],   // pandan vinkar till fjärilen
  [11.3, 1.1, s => [m3(-0.34, 0.36), lerp(8, 2, u(s, 11.3, 14)), 8, 1.9]],   // hoppet
  [14.15, 0, s => [m3(0.08, lerp(0.3, 0.66, mjuk((s - 14.5) / 1.6))), lerp(-22, 12, u(s, 14.15, 16.5)), lerp(10, -2, u(s, 14.15, 16)), 1.45]],   // seglet upp, kameran med
  [16.55, 0, s => [m3(-0.34, 0.2), lerp(-20, 2, u(s, 16.5, 19.4)), 10, lerp(1.2, 1.02, u(s, 16.5, 18.5))], 0.003],   // repet
  [19.35, 2.0, s => [m3(lerp(-0.2, 0.02, u(s, 19.4, 22)), 0.26), lerp(16, 5, u(s, 19.4, 22)), lerp(20, 13, u(s, 19.4, 22)), 2.9]],   // ut på havet
  ...refr(R1, 1),
  [32.95, 0.9, s => [m3(PX + 0.1, 0.31), lerp(10, -12, u(s, 33, 37.3)), 6, lerp(1.75, 1.5, u(s, 33.4, 37.3))], 0.003],   // dansen i musiken
  [37.3, 0, s => [m3(0.38, 0.14, 0.1), lerp(-28, -8, u(s, 37.3, 43.2)), lerp(3, 10, u(s, 37.3, 43.2)), lerp(1.75, 1.55, u(s, 37.3, 40))]],   // fiskarna, nere vid vattnet
  [43.3, 0, s => [m3(0.28, 0.26), lerp(14, 6, u(s, 43.3, 45.4)), 12, lerp(2.2, 1.95, u(s, 43.3, 45.4))]],   // plask
  [45.2, 1.1, s => [m3(0.0, 0.14), lerp(4, -8, u(s, 45.2, 48.2)), 27, 2.75]],   // skuggan under båten, sedd uppifrån
  ...refr(R2, -1),
  [58.95, 1.2, s => [m3(-0.85, 0.38), lerp(-10, 6, u(s, 59, 63.2)), 7, lerp(3.1, 2.9, u(s, 59, 63))]],   // "Upp kom valen"
  [63.2, 1.3, s => [m3(0.5, 0.38), lerp(-8, 6, u(s, 63.2, 66)), 8, 3.0]],
  [66.0, 0.8, s => [m3(0.5, lerp(0.5, 0.68, u(s, 66.2, 67.2))), lerp(10, 0, u(s, 66, 68.4)), 2, 3.3]],   // fontänen
  [68.4, 0.9, s => [m3(PX + 0.02, 0.35), lerp(-10, 8, u(s, 68.4, 71)), 3, lerp(1.0, 0.86, u(s, 69, 70.6))], 0.004],   // dropparna på nosen
  [70.95, 0.9, s => [m3(0, 0.6), lerp(-12, 10, u(s, 71, 77)), 8, 3.45]],   // valens hopp
  [SL(110) + 0.1, 0, s => [m3(PX + 0.1, 0.31), lerp(14, -10, u(s, 74.6, 79.1)), 5, lerp(1.66, 1.42, u(s, 74.6, 79.1))], 0.003],   // pandan dansar medan valen är under vattnet
  [SL(117) - 0.1, 0, s => [m3(0, 0.62), lerp(8, -6, u(s, 79, 82)), 6, 3.5]],   // det största hoppet
  ...refr(R3, 1).map(([a, g, f, o], n) => [a, g, s => { const [m, v, e, d] = f(s); return [m3(m.x - [0.3, 0.45, 0.42][n], m.y - SIDA + [0.02, 0.06, 0.02][n]), v * 0.6, e, d + [0.65, 0.6, 0.72][n]]; }, n ? o : 0.002]),   // valen är med i bild i alla tre (förut stack hon in som en strimma i kanten på "blåsa")
  [92.75, 1.9, s => [m3(0.3, 0.32), lerp(-16, -3, u(s, 92.7, 98)), lerp(17, 9, u(s, 92.7, 98)), lerp(3.0, 2.6, u(s, 92.7, 98))]],   // hem: stranden, huset och bryggan till höger
  [97.5, 1.4, s => [m3(-0.45, 0.36), lerp(8, -4, u(s, 98, 100.6)), 6, 2.3]],   // valen vinkar med stjärten
  [100.5, 1.2, s => [m3(-0.42, 0.36), lerp(-6, 6, u(s, 100.5, 105)), 5, lerp(2.2, 2.0, u(s, 101, 105))]],
  [104.95, 1.3, s => [m3(-0.35, 0.36), lerp(14, -10, u(s, 105, 112)), lerp(10, 5, u(s, 105, 112)), lerp(2.7, 2.4, u(s, 105, 112))]],   // sista dansen
  [112.2, 1.3, s => [m3(PX - 0.06, 0.32), lerp(-8, 3, u(s, 112.2, 117)), 4, 1.2], 0.004]];   // så nära att bryggans hörn inte sticker in i kanten
// stående short (refrängen 11–37 s): det smala utsnittet skar pandans ansikte i båtbilderna. Vyns starttid → s → [dx, bak, dy]: målet flyttas i sidled (och ner) och kameran backar, så att ansiktet, seglet och båten syns
const KORT = { 8.5: () => [-0.1, 1.1], 11.3: s => [lerp(-0.15, 0.06, u(s, 12.6, 13.5)), 1.1], 14.15: s => [-0.12, lerp(1.2, 1.35, mjuk((s - 14.5) / 1.6)), -0.18 * mjuk((s - 14.5) / 1.6)], 16.55: () => [0.12, 1.25], 27.21: () => [-0.12, 1.15], 32.95: s => [lerp(-0.14, -0.04, u(s, 33, 37.3)), 1.15] };
const vyn = (i, s) => { const [m, a, e, d] = SK[i][2](s), [dx, bak, dy = 0] = (SHORT && KORT[+SK[i][0].toFixed(2)]?.(s)) || [0, 1]; return [m.x + dx, m.y + dy, m.z, a * LUGN, e, Math.log(d * bak), SK[i][3] ?? 0.0018]; };
function kameran(s) {
  const i = Math.max(0, SK.findLastIndex(a => a[0] <= s + 1e-6)), d = SK[i][1], k = d ? mjuk((s - SK[i][0]) / d) : 1, B = vyn(i, s), A = k < 1 ? vyn(i - 1, s) : B;
  const [x, y, z, a, e, ld, blur] = B.map((b, j) => lerp(A[j], b, k)), r = Math.exp(ld), M = v3(x, y, z);
  cam.fov = 30; cam.position.set(x + r * Math.sin(a * G2) * Math.cos(e * G2), y + r * Math.sin(e * G2), z + r * Math.cos(a * G2) * Math.cos(e * G2));
  HORISONT.rotation.y = a * G2; cam.lookAt(M); cam.rotation.z += 0.005 * Math.sin(0.45 * s); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return { mal: M, blur, ap: blur > 0.0025 ? 0.011 : 0.002 };
}
const KAMERA = kamera(cam, { x: () => [v3(0, 1, 3), v3(0, 1, 0), 30] }, { blur: () => 0.002 }); KAMERA.vy(0, 'x');   // bara för kritringen i slutet, kameran sätts i kameran()
KAMERA.irisVid(SLUT + FORE, RINGEN, 400, { iris: [0, 1.1, 1.45, 2.2], len: true });
const PLAN = KAMERA.plan(DURATION);
const E_ = 'assets/ljud/effekter/', ljud = [['fladder/fladder-1', 1.2, 0.15], ['hopp-mjuk/hopp-mjuk-2', HOPP[0], 0.3], ['landa-mjuk/landa-mjuk-2', HOPP[1] - 0.05, 0.3], ['flagg-fladder/flagg-fladder-1', 14.3, 0.3], ['ritsch/ritsch-1', ORD.ettTvaTre[2] + 0.02, 0.25],
  ...BLAS.map((a, i) => [`swoosh/swoosh-${i % 2 + 1}`, a - 0.3, 0.22]), ...PLASK.map(([a, , , st], i) => [st > 0.6 ? `plask-stor/plask-stor-${i % 4 + 1}` : `plask/plask-${i % 4 + 1}`, a, st > 0.6 ? 0.3 : 0.18]),
  ['blubb/blubb-1', 63.4, 0.25], ['slang-spruta/slang-spruta-1', 66.38, 0.35], ['droppar/droppar-1', 68.95, 0.3], ['jippi/jippi-4', 70.6, 0.3], ['blubb/blubb-2', 112.9, 0.25],
  ...ORD.refr3.fort.map(a => ['puff/puff-1', a - 0.05, 0.25])];
starta({ RAD: [{ id: 'sang', s: 0, d: DURATION }], ROST: [], DURATION }, PLAN, bildruta, { rost: '', vol: () => 1, matta: ['vagor/vagor-1', 0.06], RIT: [], extra: [{ t: FORE, fil: 'avsnitt/089-baten-guppar/sang.m4a', vol: 2.2 },
  ...ljud.map(([f, t, vol]) => ({ t: t + FORE, fil: `${E_}${f}.m4a`, vol }))] });
