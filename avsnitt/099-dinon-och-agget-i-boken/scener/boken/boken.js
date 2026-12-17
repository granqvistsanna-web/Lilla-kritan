// 099 Dinon och ägget, grind 6: hela scenen i dinodalen (dalen.js, oförändrad), utan bok, som 100: titeln i himlen och kameran ner (rad 01–02),
// kritringen runt lila dinon sist (rad 33). Raderna, vyerna, läget (LAGE) och ljuset är storyboardens (../../storyboard/rader.mjs och scen.js).
// Lila dinon är v2-riggen (dinon-disa) på sitt kort (figurKort). Ägget, de nio andra äggen, skalen och de tio små dinosaurierna är egna kort
// (färgerna och äggets prickar som storyboardens kort.html). Allt är handtajmat och räknas ur t, så seek(t) ger samma bild var filmen än börjar.
// Inget går genom något: ägget rullar på marken och på bron (yta()), lila dinon går bara på gräset och på bron, de små hoppar över boets kant
// och över varandra (bågarna räknade så att foten är över kanten där de passerar), och ordningen ut ur och in i boet går bakifrån.
//   node avsnitt/099-dinon-och-agget-i-boken/scener/render.mjs avsnitt/099-dinon-och-agget-i-boken/scener/boken 30 56 70
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, kortmotor, figurKort, renaOgon, kritan,
  urklipp, djup, skugga, ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { titeln } from '/avsnitt/081-lilla-morot-i-boken/storyboard/flykt.js';
import { dalen } from './dalen.js';
import { smadjur } from './smadjur.js';

const RM = await import('./rader.mjs'), NIV = await (await fetch(new URL('./nivaer.json', import.meta.url))).json();
const RD = rader(RM), { RAD, RR, S, DURATION, ROSTMAPP } = RD, { MATTA, LAGE, ROST } = RM;
const MS = id => S(id) + RR[id].malin[0][1], ME = id => MS(id) + ROST[RR[id].malin[0][0] - 1][1];   // radens replik: början, slut
const PI = Math.PI, SC = scenen(), { scen, cam } = SC, R_ = '/assets/rekvisita/', Y0 = SIDA;
const { BRO: BL, BO, DINO } = LAGE;
const ease = u => (u = k01(u), 0.6 * u + 0.4 * mjuk(u));   // jämn fart med mjuka ändar (gång, puttandet)

// ---- världen (dalen.js) och titeln i himlen ----
const { kort, KSKUGGA } = kortmotor(scen, null, { kskugga: ['16,62,44', 0.42, 0.16], mjuk: true });
const DAL = await dalen(scen, kort);
const TITEL = await titeln(scen, 'Dinon och ägget', 0.5, '#7A4FB5', 3); TITEL.G.position.set(0, Y0 + 3.0, -3.0);

// ---- korten: plan(bild, höjd, dy) med origo i dy (h/2 = foten, 0 = mitten), en kontaktskugga som följer med ----
function plan(map, h, dy, namn) { const g = new THREE.PlaneGeometry(h * map.image.width / map.image.height, h); g.translate(0, dy, 0);
  const m = skugga(new THREE.Mesh(g, urklipp(map))); m.customDepthMaterial = djup(map); m.name = namn; m.visible = false; scen.add(m); return m; }
const byt = (m, map) => { if (m.material.map !== map) { m.material.map = map; m.customDepthMaterial.map = map; } };
function fotskugga(w) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.35, Math.min(0.09, 0.035 + w * 0.22)), KSKUGGA); f.rotation.x = -PI / 2; f.renderOrder = 1; f.visible = false; scen.add(f); return f; }
const skuggaVid = (f, syns, x, z, h = 0) => { f.visible = syns && h < 0.05; if (f.visible) { f.position.set(x, Y0 + 0.0009, z + 0.004); f.scale.setScalar(1 - h * 8); } };
const ljus = (h, k) => `rgb(${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).map(v => Math.round(v + (255 - v) * k)).join(',')})`;

// ---- bron (kritans teckning 2): kortet som storyboarden, däcket (bågens ovansida) som 100:s bana.mjs ----
const BROIMG = await bild(R_ + 'bro-tra/cut/bro-tra.png'), BROT = tex(trim(BROIMG));
const BH = BL.w * 751 / 1672, BROK = kort(BROT, BH, BL.x, BL.z); BROK.m.name = 'bron';
const DACK = (752 - 337) * BH / 751, BRO0 = BL.x - BROK.w / 2, BRO1 = BL.x + BROK.w / 2;
const dackPx = x => 753 - 415 * Math.sin(PI * (x - 1) / 1672) ** 0.7;
// fötterna på bron (z ≈ BL.z + 0,03): plankornas ovansida, 0,032 under bågens topp i mitten och 0 vid ändarna
const yta = x => { const px = (x - BRO0) / BROK.w * 1673; return px <= 1 || px >= 1673 ? 0 : Math.max(0, (753 - dackPx(px)) * BH / 751) * (1 - 0.032 / DACK); };

// ---- boet: bakre kortet och den främre kanten (storyboardens bo(): boet framför det som ligger i det) ----
const BOIMG = await bild(R_ + 'dinobo/cut/dinobo.png'), BOT = tex(trim(BOIMG)), BOH = 0.54 * BOT.image.height / BOT.image.width;
const BOK = kort(BOT, BOH, BO.x, BO.z); BOK.m.name = 'boet';
const BOFRAM = (() => { const i = BOT.image, c = duk(i.width, i.height), x = c.getContext('2d'), W = i.width;
  x.beginPath(); x.moveTo(-28, 0.45 * 1086 - 28); x.quadraticCurveTo(W / 2, 0.8 * 1086 - 28, W + 28, 0.45 * 1086 - 28); x.lineTo(W, i.height); x.lineTo(0, i.height); x.closePath(); x.clip(); x.drawImage(i, 0, 0); return tex(c); })();
const BOF = kort(BOFRAM, BOH, BO.x, BO.z + 0.05, { flik: false }); BOF.m.name = 'boets kant';
// ---- hur många små: ANTAL styr äggen i boet, raderna, ledet, sovplatserna och räkningen (Sanna 2026-12-17: "maybe we should do 5 max").
// SH: de smås höjd (huvudsessionen 2026-12-17: ca 0,11, förut 0,085). Avstånden räknas ur SH.
const ANTAL = 5, SH = 0.11, SMHOJD = SH;
// platserna i boet [dx, äggets botten]. 10: kort.html IBO (bakre raden 0–4, främre 5–9); 5: tre bak, två fram. z: varje plats sitt eget djup
const IBO = ANTAL === 10 ? [[-0.173, 0.173], [-0.087, 0.18], [0.0, 0.183], [0.087, 0.18], [0.173, 0.173], [-0.135, 0.128], [-0.045, 0.132], [0.045, 0.132], [0.135, 0.128], [0.0, 0.105]]
  : [[-0.15, 0.172], [0.0, 0.182], [0.15, 0.172], [-0.075, 0.122], [0.075, 0.122]];
const BAK = ANTAL === 10 ? 5 : 3;   // platserna 0 … BAK − 1 är bakre raden
const zs = s => BO.z + 0.004 + 0.0022 * s;
const CS = ANTAL === 10 ? 5 : 3, TVA = ANTAL === 10 ? 2 : 1;   // det burna ägget (främre raden, närmast lila dinon) och det som kläcks som nummer två
// färgerna (kort.html): det burna ägget är turkost (0), nummer två gult (1), de andra i tur och ordning
const FARG = (ANTAL === 10 ? ['#2FB5A8', '#F2CB4E', '#F28DB2', '#F29A4A', '#A98BE0', '#6CC04A', '#4F8FE0', '#E8584B', '#C49A6C', '#8ED9C0'] : ['#2FB5A8', '#F2CB4E', '#F28DB2', '#F29A4A', '#4F8FE0']);
const FARGI = (() => { const f = Array(ANTAL), r = [...Array(ANTAL).keys()].slice(2); f[CS] = 0; f[TVA] = 1; for (let s = 0; s < ANTAL; s++) if (f[s] == null) f[s] = r.shift(); return f; })();

// ---- äggen: agg-abc med en svag ton av dinon inuti och prickar i dess färg (kort.html), spricka och skalhalvor i kod ----
const AGGI = await bild(R_ + 'agg-abc/cut/agg-abc.png'), AH = 0.1, BAH = ANTAL === 10 ? 0.084 : AH, AK = BAH / AH;   // med fem får äggen i boet sin hela storlek (de små är 0,11)
const PRICKAR = [[230, 260, 34], [400, 210, 26], [330, 420, 40], [180, 520, 28], [450, 540, 32], [300, 650, 26], [470, 360, 22]];
const ZZ = [[0, 470], [40, 470], [120, 420], [190, 480], [270, 410], [350, 480], [430, 415], [510, 475], [585, 430], [620, 430]];
function aggDuk(c, spricka) { const d = duk(620, 834), x = d.getContext('2d'); x.drawImage(AGGI, 0, 0);
  x.save(); x.beginPath(); x.ellipse(310, 440, 292, 392, 0, 0, 7); x.clip(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.85; x.fillStyle = ljus(FARG[c], 0.4); x.fillRect(0, 0, 620, 834); x.restore();
  x.fillStyle = FARG[c]; x.globalAlpha = 0.95; for (const [u, v, r] of PRICKAR) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); } x.globalAlpha = 1;
  if (spricka) { x.strokeStyle = '#3a2a20'; x.lineWidth = 16; x.lineJoin = 'round'; x.beginPath(); ZZ.slice(1, -1).forEach(([u, v]) => x.lineTo(u, v)); x.stroke(); }
  x.globalCompositeOperation = 'destination-in'; x.drawImage(AGGI, 0, 0); return d; }
function halva(src, upp) { const d = duk(620, 834), x = d.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'destination-in';
  x.beginPath(); ZZ.forEach(([u, v]) => x.lineTo(u, v)); if (upp) { x.lineTo(620, 0); x.lineTo(0, 0); } else { x.lineTo(620, 834); x.lineTo(0, 834); } x.fill();
  x.globalCompositeOperation = 'source-atop'; x.strokeStyle = '#FFFDF6'; x.lineWidth = 24; x.lineJoin = 'round'; x.beginPath(); ZZ.slice(1, -1).forEach(([u, v]) => x.lineTo(u, v)); x.stroke(); return d; }
const AGGT = FARG.map((_, c) => { const d = aggDuk(c); return { duk: d, hel: tex(d), spr: tex(aggDuk(c, true)), topp: tex(halva(d, true)), botten: tex(halva(d, false)) }; });
const AGG = IBO.map((_, s) => { const c = AGGT[FARGI[s]]; return { egg: plan(c.hel, AH, 0, 'ägg ' + s), topp: plan(c.topp, AH, 0, 'skal ' + s), botten: plan(c.botten, AH, 0, 'skalbotten ' + s) }; });
const EA = AH / 2 * 620 / 834, EB = AH / 2;   // äggets halva bredd och höjd i världen
const stod = (th, k = 1) => k * Math.hypot(EA * Math.sin(th), EB * Math.cos(th));   // ellipsens mitt över marken när den ligger vriden th
const AGGSKUGGA = fotskugga(2 * EA);

// ---- de små: på fyra ben (smadjur.js, mus-fyra-riggen ur verktyg/djur_rund.py), en bild i ANTAL färger. Riggen: dino-fyra när huvudsessionens
// konst finns (assets/rekvisita/dino-fyra/dino-rigg.json), annars mus-fyra som platshållare. Vända åt vänster, mot lila dinon; speglas aldrig
const SMN = (await fetch('/assets/rekvisita/dino-fyra/dino-rigg.json', { method: 'HEAD' })).ok ? 'dino' : 'mus';
const SMA = await Promise.all(FARG.map(farg => smadjur(scen, SMN, SH, KSKUGGA, { farg })));
SMA.forEach((D, i) => { D.m.name = 'lilla dinon ' + (i + 1); });
const SB = Math.max(...SMA.map(D => D.bredd));   // de smås bredd: raden och ledet räknas ur den (de är bredare än höga)
const slotAv = i => FARGI.indexOf(i);   // den lilla dinon i (färg i) kläcks på platsen slotAv(i)

// ---- lila dinon: v2-riggen på sitt kort (090) ----
const L = await v2rigg('dinon-disa'), FOT = L.FOTTER, G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: 161, hojd: 0.26 }), { m: DISA, BL: BLINK, nick } = FIG; DISA.name = 'lila dinon';
// vinkar som storyboardens d-hej (armar [80, 8]) och 033:s lila: armen bakom kroppen men högt, 80° ± 10° plus uttryckets 16–20° ≈ 95–100° i bild,
// 1 sväng/s. Högre gömmer den korta armen bakom taggarna (033: "flying"), engine-vink() (100 ± 14) gav bara en stump
const vinka = (f, p, tl, d, stor = false) => { if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.45, (d - tl) / 0.45)), s = Math.sin(2 * PI * Math.max(0, tl - 0.35));
  return [f, { ...p, armar: [p.armar[0] + upp * ((stor ? 86 : 80) + 10 * s), p.armar[1]], luta: (p.luta || 0) + upp * (1.2 + 0.8 * s) }]; };

// ================= tiderna =================
const XE0 = DINO.x + 0.2, ZE = DINO.z + 0.01;          // ägget ritas här (rad 03)
const RULL = [S('07') + 0.6, S('07') + 1.75], RULLS = 0.205, RULLR = RULLS / (1.5 * PI);   // rullar 3/4 varv och lägger sig på sidan
const XL = XE0 + RULLS;                                // där ägget ligger efter rullningen
const XT = XL - 0.015;                                 // där lila dinon tar upp det (rad 08)
const TA = [S('08') + 1.0, S('08') + 1.5];             // hon tar upp ägget
const NED = [S('09') + 2.0, S('09') + 2.5], XN = -0.32; // hon ställer ner det på stranden (utanför bild, kameran är vid boet)
const XST = -0.14;                                     // stranden (storyboardens STRAND): tån i vattnet (rad 10), hon står där medan bron ritas, fri från brons vänstra ände
const PUTT = [S('14') + 0.5, S('15') + 1.0], XP0 = XN - 0.17, XP1 = 0.74, GRIPP = 0.17;
const LYFT = [S('15') + 1.25, S('15') + 2.15];          // hon lyfter ägget över boets kant och lägger det på plats CS
const DV = [BO.x - 0.42, BO.z + 0.32];   // lila dinon vid de små (rad 22–33, storyboardens DV)
const zPutt = x => x < XP0 ? ZE - 0.01 : x < -0.2 ? lerp(DINO.z, 0.18, mjuk((x - XP0) / (-0.2 - XP0))) : x < 0.7 ? 0.18 : lerp(0.18, 0, mjuk((x - 0.7) / (XP1 - 0.7)));
const xPutt = t => lerp(XP0, XP1, ease((t - PUTT[0]) / (PUTT[1] - PUTT[0])));
// kläckningen: [sprickan, skalet av] per plats. 19: det burna, 20: nummer två, 21b: de andra i en våg från vänster, 0,3 s mellan
const KLACK = Array(ANTAL), VAG = [...Array(ANTAL).keys()].filter(s => s !== CS && s !== TVA).sort((a, b) => IBO[a][0] - IBO[b][0]);
KLACK[CS] = [S('19'), S('19') + 0.6]; KLACK[TVA] = [S('20'), S('20') + 0.4];
VAG.forEach((s, j) => { const h = S('21b') + 0.3 + j * (ANTAL === 10 ? 0.3 : 0.55); KLACK[s] = [h, h + 0.2]; });
const PIP = [S('19') + 0.9, S('20') + 0.6, ...VAG.map(s => KLACK[s][1] + 0.25)];
// räkningen: de tio orden i 24-tio-sma.m4a (whisper och ljudets energi, 2026-12-17), s in i repliken
// med fem: de fem första orden (tills Malin har en ny tagning som slutar på fem)
const TAL = [0.03, 0.62, 1.31, 1.98, 2.63, 3.18, 3.88, 4.52, 5.06, 5.72].slice(0, ANTAL).map(o => MS('24a') + o);
// de små framför boet: tio i två rader (kort.html RADER2, 1–5 bak, 6–10 fram), fem i en rad. Avståndet ur SH
// fem: en rad framför boet i samma ordning som platserna i boet (skutten ut går framåt, nästan inte bakåt), avståndet ur deras bredd
const RANG = i => [...Array(ANTAL).keys()].sort((a, b) => IBO[slotAv(a)][0] - IBO[slotAv(b)][0]).indexOf(i);
const RAD2 = i => ANTAL === 10 ? [BO.x + 0.02 + (i % 5 - 2) * SB * 1.1 + (i < 5 ? -0.03 : 0.03), i < 5 ? BO.z + 0.2 : BO.z + 0.46] : [BO.x + 0.2 + (RANG(i) - (ANTAL - 1) / 2) * SB * 1.15, BO.z + 0.46];
const UT = i => S('22') + 0.05 + i * (ANTAL === 10 ? 0.13 : 0.22);   // hoppar ur boet (rad 22)
// promenaden (rad 25–26): lila dinon först längs en båge mellan raderna och runt, de små hoppar in i ledet när hon går förbi (andungar)
// Lila dinon går bakom raden åt höger, runt och tillbaka åt vänster framför den. De små kliver in i ledet när hon går förbi (den längst till höger
// först) och rör sig sedan bara åt vänster och inåt, dit de tittar (de speglas aldrig). Hon stannar vid SLUT och går sedan till DV
const SLUT = [0.84, 0.58];   // på gräset, ån är strax till vänster
const BANA = new THREE.CatmullRomCurve3([DV, [1.0, 0.24], [1.75, 0.26], [1.95, 0.44], [1.72, 0.62], [1.2, 0.62], [1.0, 0.6], SLUT].map(([x, z]) => v3(x, 0, z)));
const BL_ = BANA.getLength(), BANT = [S('25') + 0.2, S('26') + 3.0], LUCKA = SB * 1.15;   // samma avstånd som i raden: de som redan gått in står still medan nästa kliver in
const bana = s => BANA.getPointAt(k01(s / BL_));
const sL = t => BL_ * ease((t - BANT[0]) / (BANT[1] - BANT[0]));
// ledets ordning: den längst till vänster närmast henne. Hon går åt vänster framför raden; var och en kliver in framför dem hon redan gått förbi
const LED = [...Array(ANTAL).keys()].sort((a, b) => RAD2(a)[0] - RAD2(b)[0]);
// var och när den kliver in: där banan går närmast dess plats i raden (på vägen tillbaka framför raden), när hon är en lucka förbi
const IN = LED.map((i, j) => { const [x, z] = RAD2(i); let best = 0, bd = 9; for (let s = BL_ * 0.45; s < BL_; s += 0.002) { const p = bana(s), d = p.z > 0.56 ? Math.abs(p.x - x) : 9; if (d < bd) { bd = d; best = s; } }   // bara på raka biten framför raden
  let t = BANT[0]; while (sL(t) < best + LUCKA + 0.1 && t < BANT[1]) t += 0.005; return { s: best, t }; });
// platsen i ledet: en lucka bakom henne för var och en som redan klivit in framför (de till vänster, LED-ordningen), mjukt när någon kliver in
const sJ = (j, t) => sL(t) - (1 + LED.slice(0, j).reduce((n, _, k) => n + mjuk((t - IN[k].t + 0.25) / 0.9), 0)) * LUCKA - 0.1;
// in i boet och sova (rad 28): de som står längst bak hoppar först, så att ingen hoppar genom någon
// sovplatserna i boet [x, golvets höjd, z, bakre raden]: bakre raden högre upp, främre lägre, z bakom boets kant (BO.z + 0,05).
// Den i ledet j får platsen j i x-ordning (ingen korsar någon), bakre radens platser hoppar först
const SOVP = (ANTAL === 10 ? [...Array(10).keys()].map(k => [((k % 5) - 2) * (k < 5 ? 0.083 : 0.068), k < 5 ? 0.176 : 0.128, k < 5])
  : [[-0.15, 0.176, 1], [-0.08, 0.128, 0], [0, 0.182, 1], [0.08, 0.128, 0], [0.15, 0.176, 1]]).sort((a, b) => a[0] - b[0]);
const SOVPL = i => { const j = LED.indexOf(i), [dx, y, bak] = SOVP[j]; return [BO.x + dx, y, BO.z + (bak ? 0.026 : 0.036) + 0.0008 * j, bak]; };
const SOVORD = [...Array(ANTAL).keys()].sort((a, b) => (SOVPL(b)[3] - SOVPL(a)[3]) || (LED.indexOf(a) - LED.indexOf(b)));
const SOV = i => S('28') + 0.05 + SOVORD.indexOf(i) * (ANTAL === 10 ? 0.16 : 0.3);
const VINKSOV = LED[Math.floor(ANTAL / 2)];   // den som viftar i sömnen (rad 31)

// ================= lila dinon =================
// segmenten: [start, slut, från [x, z], till [x, z], typ]. ga = går (riktningsposen), hopp = skutt (antal), putt = puttar ägget
const SEG = [
  [S('05') - 0.3, S('05') + 0.12, [-0.86, DINO.z], [-0.64, DINO.z], 'hopp'], [S('05') + 0.2, S('05') + 0.62, [-0.64, DINO.z], [DINO.x, DINO.z], 'hopp'],
  [RULL[0] + 0.3, RULL[1], [DINO.x, DINO.z], [XL - 0.21, DINO.z], 'ga'],
  [S('08') + 0.15, TA[0] - 0.05, [XL - 0.21, DINO.z], [XT, DINO.z], 'ga'],
  [S('09') + 1.4, NED[0] - 0.05, [XT, DINO.z], [XN, DINO.z], 'ga'], [NED[1] + 0.2, NED[1] + 1.2, [XN, DINO.z], [XST, DINO.z], 'ga'],
  [S('13'), S('13') + 0.4, [XST, DINO.z], [XST, DINO.z], 'hopp'], [S('13') + 0.45, S('13') + 0.85, [XST, DINO.z], [XST, DINO.z], 'hopp'],
  [S('13') + 1.15, S('13') + 2.2, [XST, DINO.z], [XN, 0.14], 'ga'], [S('13') + 2.2, PUTT[0] - 0.1, [XN, 0.14], [XP0, DINO.z], 'ga'],   // bakom ägget, aldrig genom det
  [PUTT[0], PUTT[1], [XP0, DINO.z], [XP1, 0], 'putt'],
  [S('21b') + 2.3, S('22') + 0.4, [XP1, 0], DV, 'ga'],
  [BANT[0], BANT[1], DV, SLUT, 'bana'], [S('28') + 0.05 + ANTAL * 0.3 + 0.4, S('28') + 0.05 + ANTAL * 0.3 + 1.6, SLUT, DV, 'ga'],   // när alla ligger i boet
  [S('33') + 0.35, S('33') + 0.8, DV, DV, 'hopp'],
];
const HOPPLAND = SEG.filter(s => s[4] === 'hopp').map(s => s[1]);
// [x, y över marken, z, gång { k, rikt, fas } | null]
function disaPlats(t) {
  if (t < SEG[0][0]) return [-0.86, 0, DINO.z, null];
  let i = SEG.findLastIndex(s => s[0] <= t); const [a, b, f, g, typ] = SEG[i], u = k01((t - a) / (b - a));
  if (t > b) return [g[0], typ === 'putt' ? 0 : 0, g[1], null];
  if (typ === 'hopp') { const x = lerp(f[0], g[0], u), z = lerp(f[1], g[1], u); return [x, 0.05 * Math.sin(PI * u), z, null]; }
  if (typ === 'putt') { const x = xPutt(t), z = zPutt(x); return [x, 0, z, { k: bump(a, b, t, 0.3), rikt: 1, fas: (x - XP0) / 0.15 }]; }
  if (typ === 'bana') { const s = sL(t), p = bana(s), q = bana(s + 0.01), d = Math.hypot(q.x - p.x, q.z - p.z) || 1;
    return [p.x, 0, p.z, { k: bump(a, b, t, 0.35), rikt: (q.x - p.x) / d, fas: s / 0.17 }]; }
  const e = ease(u), d = Math.hypot(g[0] - f[0], g[1] - f[1]);
  return [lerp(f[0], g[0], e), 0, lerp(f[1], g[1], e), { k: bump(a, b, t, 0.18), rikt: Math.abs(g[0] - f[0]) > 0.02 ? Math.sign(g[0] - f[0]) : 0, fas: d * e / 0.17 }];
}
// uttrycket och posen
function disaFP(t, r, gang) {
  const id = r.id, tl = t - r.s;
  let f = L.blanda('neutral', 'glad', 0.6), p = { ...L.POSE0 };
  [f, p] = L.vila(f, p, t);
  p = { ...p, armar: [...(p.armar || [0, 0])], strack: (p.strack || 0) + 0.006 * Math.sin(2 * PI * t / 3.2) };
  const min = (n, k) => { if (k > 0.001) f = L.blanda(f, n, /jatteglad|sover/.test(n) ? mjuk(k * 2 - 0.5) : k); };
  const titt = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const posen = (n, k, mer = {}) => { const q = { ...L.POSER[n], ...mer }; for (const [nyck, v] of Object.entries(q)) { if (nyck === 'namn') continue;
    p[nyck] = Array.isArray(v) ? v.map((w, j) => lerp(p[nyck]?.[j] || 0, w, k)) : lerp(p[nyck] || 0, v, k); } };
  const i = (a, b, r_ = 0.25) => bump(a, b, t, r_);
  // ---- per rad ----
  if (t < S('06')) { min('jatteglad', i(S('05') + 0.5, S('05') + 3.6)); [f, p] = vinka(f, p, t - S('05') - 0.65, 2.6); }
  else if (id === '06') { const nos = i(S('06') + 0.1, S('06') + 0.95, 0.2); posen('nar', nos, { armar: [0, 40] }); min('nyfiken', 1); titt(14, 8, nos);
    const svar = ME('06') + 0.2; min('jatteglad', i(svar, svar + 1.3, 0.2)); [f, p] = nick(f, p, t - svar); }
  else if (id === '07') { min('forvanad', mjuk((tl - 0.55) / 0.2)); titt(12, 4, mjuk((tl - 0.6) / 0.3)); posen('nar', i(RULL[1] - 0.25, r.s + r.d + 0.6, 0.25), { armar: [0, 40] }); }
  else if (id === '08') { posen('ner', i(TA[0] - 0.15, TA[0] + 0.45, 0.15)); posen('magen', mjuk((t - TA[0] - 0.3) / 0.25), { upp: 0.4 }); min('nyfiken', 1);
    const o = mjuk((t - MS('08') - 0.5) / 0.4); titt(12 * Math.sin((t - MS('08')) * 1.3), -6, o); p.rikt += 0.35 * o * Math.sin((t - MS('08')) * 1.3); }
  else if (id === '09') { if (t < NED[1] + 0.1) posen('magen', 1 - mjuk((t - NED[0] - 0.2) / 0.3), { upp: 0.4 }); posen('ner', i(NED[0], NED[1] + 0.1, 0.15)); }
  else if (id === '10') { const tan = i(S('10') + 0.1, S('10') + 0.95, 0.2); posen('hoger', tan, { ben: [0, -30], luta: -1.5 }); min('forvanad', i(S('10') + 0.35, S('10') + 1.4, 0.2));
    min('nyfiken', mjuk((tl - 1.2) / 0.4)); titt(12, 6, tan); p.luta += 3 * mjuk((tl - 1.2) / 0.4); }
  else if (id === '11') { min('nyfiken', 1); titt(14, -6, i(S('11') + 0.3, S('11') + 3.7)); }
  else if (id === '12') { min('jatteglad', mjuk((tl - 0.1) / 0.3)); titt(12, -4, 0.6); }
  else if (id === '13') { min('jatteglad', 1); posen('hurra', i(S('13'), S('13') + 0.9, 0.15)); }
  else if (id === '14' || (id === '15' && t < PUTT[1] + 0.1)) { min('glad', 1); titt(12, 8, 0.8); posen('nar', i(PUTT[0] - 0.2, PUTT[1] + 0.1, 0.3), { armar: [0, 34], upp: -0.3 }); }
  else if (id === '15') { posen('nar', i(LYFT[0] - 0.15, LYFT[1] + 0.2, 0.25), { armar: [0, 92] }); titt(14, -4, 1); min('jatteglad', mjuk((t - LYFT[1]) / 0.3)); }
  else if (id === '16') { min('jatteglad', 1); titt(14, 0, 1); }
  else if (id === '17') { min('nyfiken', 1); titt(14, 2, 1); }
  else if (id === '18') { min('nyfiken', 1); titt(14, 4, 1); posen('lyssnar', mjuk((tl - 0.4) / 0.6), { luta: 2.5 }); }
  else if (id === '19' || id === '20') { min('jatteglad', mjuk((t - KLACK[id === '19' ? CS : TVA][1] - 0.2) / 0.3)); titt(14, 2, 1); if (id === '19') posen('lyssnar', 1 - mjuk(tl / 0.6), { luta: 2.5 }); }
  else if (id === '21') { min('forvanad', mjuk((tl - 0.1) / 0.2)); titt(14, 0, 1); }
  else if (id === '21b') { min('jatteglad', mjuk((tl - 0.6) / 0.3)); titt(14, 0, 1); }
  else if (id === '22') { min('jatteglad', mjuk((tl - 0.4) / 0.3)); titt(10, 10, mjuk((tl - 0.5) / 0.4)); }
  else if (id === '23' || id === '24a' || id === '24b') { min('glad', 1); min('jatteglad', i(TAL.at(-1) + 0.2, S('25'))); titt(12, 10, 1); }
  else if (id === '25' || id === '26') { min('jatteglad', 0.8); }
  else if (id === '27') { min('glad', 1); titt(12, 6, 1); const svar = ME('27') + 0.2; min('jatteglad', i(svar, svar + 1.4, 0.2)); [f, p] = nick(f, p, t - svar); }
  else if (id === '28' || id === '29' || id === '30' || id === '31') { min('glad', 1); titt(12, 4, 1); }
  else if (id === '32') { min('jatteglad', i(S('32') + 0.2, S('32') + 5.0)); [f, p] = vinka(f, p, t - S('32') - 0.3, 4.3, true); }
  else if (id === '33') { min('jatteglad', 1); [f, p] = vinka(f, p, t - S('33') - 1.0, 3.4, true); }
  // gången: riktningsposen och stegen (steg i verktyg/rigg-motor.js), aldrig speglad
  if (gang && gang.k > 0.01) { const [, ps] = L.steg(gang.fas, 1.0 * gang.k, gang.rikt * gang.k); p = { ...p, ben: ps.ben, benY: ps.benY, lyft: ps.lyft, luta: (p.luta || 0) + (ps.luta || 0) * 0.5, rikt: (p.rikt || 0) + 0.35 * gang.rikt * gang.k }; }
  if (Math.max(...p.armar) > 25) p.vink = 1;   // den lyfta armen sitter kvar i kroppen (033, kort.html)
  return [renaOgon(BLINK, f, t), p];
}

// ================= ägget vi bär =================
// [x, mitten över marken, z, vinkel, skala]
function burna(t) {
  const w = (a, b, amp) => amp * Math.sin(2 * PI * 2.2 * (t - a)) * bump(a, b, t, 0.15);
  if (t < RULL[0]) { const th = w(S('07'), S('07') + 0.6, 0.17); return [XE0 - EB * Math.sin(th), EB * Math.cos(th), ZE, th, 1]; }   // gungar runt botten
  if (t < RULL[1]) { const s = RULLS * mjuk((t - RULL[0]) / (RULL[1] - RULL[0])), th = -s / RULLR; return [XE0 + s, stod(th), ZE, th, 1]; }
  if (t < TA[0]) return [XL, stod(-1.5 * PI), ZE, -1.5 * PI, 1];
  const [hx, , hz] = disaPlats(t), hy = disaPlats(t)[1];
  if (t < TA[1]) { const u = mjuk((t - TA[0]) / (TA[1] - TA[0])); return [lerp(XL, hx, u), lerp(stod(-1.5 * PI), hy + 0.1, u), lerp(ZE, hz + 0.012, u), lerp(-1.5 * PI, -2 * PI, u), 1]; }
  if (t < NED[0]) return [hx, hy + 0.1, hz + 0.012, -2 * PI, 1];
  if (t < NED[1]) { const u = mjuk((t - NED[0]) / (NED[1] - NED[0])); return [XN, lerp(0.1, EB, u), lerp(hz + 0.012, ZE, u), 0, 1]; }
  if (t < PUTT[0]) return [XN, EB, ZE, 0, 1];
  if (t < PUTT[1] + 0.2) { const xd = xPutt(Math.min(t, PUTT[1])), x = xd + GRIPP, z = zPutt(xd) + 0.01, th = -(x - XN) / ((EA + EB) / 2); return [x, (z < 0.2 ? yta(x) : 0) + stod(th), z, th, 1]; }
  const x1 = XP1 + GRIPP, th1 = -(x1 - XN) / ((EA + EB) / 2), th2 = Math.round(th1 / (2 * PI)) * 2 * PI, [sx, sy] = IBO[CS], mal = [BO.x + sx, sy + BAH / 2, zs(CS)];
  if (t < LYFT[0]) return [x1, stod(th1), 0.01, th1, 1];
  if (t < LYFT[1]) { const u = (t - LYFT[0]) / (LYFT[1] - LYFT[0]), e = mjuk(u);
    return [lerp(x1, mal[0], e), lerp(stod(th1), mal[1], e) + 0.17 * Math.sin(PI * Math.min(1, u * 1.15)), lerp(0.01, mal[2], mjuk((u - 0.3) / 0.35)), lerp(th1, th2, mjuk(u * 1.6)), lerp(1, AK, e)]; }
  return null;   // i boet: som de andra äggen
}

// ================= äggen i boet, kläckningen och de små =================
// äggets vinkel runt sin botten i boet: det burna vickar (17), knacket (18), alla vickar (21)
function vick(s, t) { const w = (a, b, amp, hz = 2.2) => amp * Math.sin(2 * PI * hz * (t - a)) * bump(a, b, t, 0.15);
  if (s === CS) return w(S('17') + 0.1, S('17') + 0.8, 0.16) + w(S('17') + 1.35, S('17') + 2.0, 0.14) + w(S('18') + 0.2, S('18') + 0.55, 0.08, 3) + w(KLACK[CS][0], KLACK[CS][0] + 0.4, 0.06, 3);
  return w(S('21') + 0.1, S('21') + 2.9, s % 2 ? 0.1 : -0.1, 1.8) + w(KLACK[s][0], KLACK[s][0] + 0.25, 0.05, 3); }
function boAgg(s, t) {   // sätter äggkortet, skalen. Ger den lilla dinons plats { x, y, z, rest } eller null
  const A = AGG[s], [dx, dy] = IBO[s], x = BO.x + dx, z = zs(s), [k0, k1] = KLACK[s];
  A.egg.visible = t < k1 && (s !== CS || t >= LYFT[1]); A.botten.visible = t >= k1; A.topp.visible = t >= k1;
  if (A.egg.visible) { const th = vick(s, t); byt(A.egg, t >= k0 ? AGGT[FARGI[s]].spr : AGGT[FARGI[s]].hel); A.egg.scale.setScalar(AK);
    A.egg.position.set(x - AK * EB * Math.sin(th), Y0 + dy + AK * EB * Math.cos(th), z); A.egg.rotation.z = th; }
  if (t < k1) return null;
  // skalen sjunker ner i halmen när den lilla har hoppat ur (storyboarden: boet är tomt i rad 22–27), bakom boets främre kant
  const sjunk = 0.13 * mjuk((t - UT(FARGI[s]) - 0.4) / 0.8);
  A.botten.scale.setScalar(AK); A.botten.position.set(x, Y0 + dy + AK * EB - sjunk, z + 0.0008); A.topp.scale.setScalar(AK);
  const u = (t - k1) / 0.3, rest = mjuk((t - k1) / 0.3);
  // skalets överdel: upp och snett, sedan ner bakom (de andra) eller på huvudet som en hatt (det burna, rad 19)
  if (s !== CS || t < k1 + 0.3) { const ut = k01(u), ner = mjuk((t - k1 - 0.3) / 0.35);
    A.topp.position.set(x + (s % 2 ? 0.02 : -0.02) * ut, Y0 + dy + AK * EB + 0.045 * Math.sin(PI / 2 * ut) - (s === CS ? 0 : 0.06 * ner + sjunk), z - 0.0014); A.topp.rotation.z = (s % 2 ? -1 : 1) * (0.5 * ut + 0.7 * ner); }
  return { x, y: dy + 0.028 - 0.05 * (1 - rest), z: z - 0.0007, stracka: bump(k1 + 0.1, k1 + 0.7, t, 0.2) };
}
const blinkar = (i, t) => ((t * 0.37 + i * 0.61) % 3.1) < 0.13;
// den lilla dinon i vid t: { x, y (fötterna), z, oga, mun, str (sträcker på sig ur ägget), gar (i ledet), ligg (0–1), viftar, hopp, inne } eller null
function lilla(i, t, inne) {
  const s = slotAv(i), [rx, rz] = RAD2(i), oga = blinkar(i, t) ? 'blund' : 'oppen', ut = UT(i), P = o => ({ oga: 'oppen', mun: 'le', str: 0, gar: false, ligg: 0, hopp: false, ...o });
  if (t < ut) return inne ? P({ x: inne.x, y: inne.y, z: inne.z, oga, str: inne.stracka, inne: true }) : null;
  // ut ur boet: upp, över kanten och fram till sin plats i raden (z börjar gå först när foten är över kanten)
  if (t < ut + 0.6) { const u = (t - ut) / 0.6, y0 = IBO[s][1] + 0.028; return P({ x: lerp(BO.x + IBO[s][0], rx, mjuk(u)), y: lerp(y0, 0, u) + 0.6 * u * (1 - u), z: lerp(zs(s), rz, mjuk((u - 0.2) / 0.8)), hopp: true }); }
  // räkningen: ett litet skutt på sitt ord
  const ord = TAL[RANG(i)], hopp = 0.035 * Math.max(0, Math.sin(PI * (t - ord + 0.12) / 0.42)) * (t > ord - 0.12 && t < ord + 0.3 ? 1 : 0);
  const j = LED.indexOf(i), inT = IN[j].t;
  if (t < inT - 0.25) return P({ x: rx, y: hopp, z: rz, oga: hopp > 0.005 ? 'glad' : oga, hopp: hopp > 0.004 });
  // in i ledet (ett skutt framåt) och promenaden åt vänster: små lugna hopp, ett per LUCKA
  const sj = s_ => Math.max(IN[j].s, sJ(j, s_)), led = s_ => bana(sj(s_));
  if (t < inT + 0.2) { const u = (t - inT + 0.25) / 0.45, p = led(inT + 0.2); return P({ x: lerp(rx, p.x, mjuk(u)), y: 0.06 * Math.sin(PI * u), z: lerp(rz, p.z, mjuk(u)), hopp: true }); }
  const sv = SOV(i);
  if (t < sv) { const sn = sj(Math.min(t, BANT[1])), p = bana(sn), gap = t > S('27') + 0.1 + 0.2 * j && t < S('27') + 1.0 + 0.2 * j;
    return P({ x: p.x, y: t < BANT[1] ? 0.02 * Math.abs(Math.sin(PI * (sn - IN[j].s) / LUCKA)) : 0, z: p.z, oga: gap ? 'blund' : oga, mun: gap ? 'gap' : 'le', gar: t < BANT[1] }); }
  // in i boet: en hög båge över kanten (z går nästan hela vägen före landningen), sedan lägger den sig: benen in, huvudet ner, ögonen stängda
  const [cx, cy, cz] = SOVPL(i), p0 = bana(sj(BANT[1]));
  if (t < sv + 0.6) { const u = (t - sv) / 0.6; return P({ x: lerp(p0.x, cx, mjuk(u)), y: lerp(0, cy, u) + 0.32 * u * (1 - u), z: lerp(p0.z, cz, mjuk(u / 0.8)), hopp: true }); }
  const viftar = i === VINKSOV ? bump(S('31') + 0.2, S('32') + 0.2, t, 0.4) : 0;
  return P({ x: cx, y: cy, z: cz, oga: t < sv + 1.1 ? 'oppen' : 'blund', ligg: mjuk((t - sv - 0.6) / 0.5) * (1 - 0.6 * viftar), viftar });
}

// ================= kritan ritar ägget (03) och bron (11) =================
const KR = kritan(cam), { skarm } = KR;
const AGGFYLL = [S('04') - 0.65, S('04') - 0.05];   // klar 0,45 s före "Ett ägg!"
const ADRAG = [...await kontur(R_ + 'agg-abc/cut/agg-abc-kontur.json'), ...[[330, 420, 40], [230, 260, 34], [450, 540, 32], [180, 520, 28]].map(([x, y, r]) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y - 0.5}`)];
const BURNA = AGG[CS].egg; BURNA.position.set(XE0, Y0 + EB, ZE); BURNA.updateMatrixWorld();
KR.teckning('agg', AGGT[0].duk.toDataURL(), ADRAG, ruta(AGGT[0].duk), BURNA,
  { in: [S('03') + 0.1, S('03') + 0.5], rit: [S('03') + 0.55, S('03') + 3.5], vanta: [S('03') + 3.65, AGGFYLL[0] - 0.05], ut: [S('04') + 0.3, S('04') + 1.1] }, AGGFYLL, [190, -150], { gnista: 30 });
const BROFYLL = [S('12') - 0.65, S('12') - 0.05];
const dPx = x => 753 - 415 * Math.sin(PI * (x - 1) / 1672) ** 0.7;
const BRODRAG = [...await kontur(R_ + 'bro-tra/cut/bro-tra-kontur.json'),
  'M' + Array.from({ length: 23 }, (_, i) => { const x = 560 + i * 25; return `${x} ${dPx(x).toFixed(0)}`; }).join(' L'),
  ...[700, 980].map(x => `M${x} ${(dPx(x) + 8).toFixed(0)} L${x - (x - 837) * 0.08} ${(dPx(x) + 140).toFixed(0)}`)];
KR.teckning('bro', R_ + 'bro-tra/cut/bro-tra.png', BRODRAG, ruta(BROIMG), BROK.m,
  { in: [S('11') + 0.1, S('11') + 0.5], rit: [S('11') + 0.55, S('11') + 3.6], vanta: [S('11') + 3.75, BROFYLL[0] - 0.05], ut: [S('12') + 0.3, S('12') + 1.1] }, BROFYLL, [230, -200]);

// 8, 9 och 10 finns inte i verktyg/klistermarke.js (1–7): egna kritdrag i samma 100 × 140-ruta, i 099 tills de är godkända
const SIFFROR = { 8: { drag: ['M52 68 C24 64 22 16 52 14 C82 16 80 64 52 68 C18 72 16 130 52 130 C88 130 86 72 52 68'], mitt: 52 },
  9: { drag: ['M82 48 C80 76 56 84 40 80 C18 74 16 36 34 22 C56 6 84 20 82 48 C80 90 70 118 36 128'], mitt: 52 },
  10: { drag: ['M10 34 L30 16 L30 128', 'M66 14 C44 14 38 50 38 72 C38 96 44 130 66 130 C88 130 94 96 94 72 C94 50 88 14 66 14'], mitt: 52 } };

// ---- glimtar: ett mjukt sken och krit-gnistor på ordet ----
const GLOD = (() => { const c = duk(256, 256), q = c.getContext('2d'), g = q.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,246,200,0.95)'); g.addColorStop(0.35, 'rgba(255,232,150,0.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); })();
const GLIMT = [['agg', AGGFYLL[1] + 0.05], ['bo', S('09') + 0.1], ['bro', BROFYLL[1] + 0.05], ['bo', S('16') + 0.1], ['bro', S('30') + 0.3], ['bo', S('30') + 1.3]];
const SKEN = Object.fromEntries(['agg', 'bo', 'bro'].map(n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOD, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  const r = n === 'agg' ? 0.3 : 0.42; s.scale.set(r, r, 1); scen.add(s); return [n, s]; }));
const GPLATS = { agg: () => v3(XE0, Y0 + EB, ZE + 0.02), bo: () => v3(BO.x, Y0 + 0.17, BO.z + 0.06), bro: () => v3(BL.x, Y0 + DACK * 0.6, BL.z + 0.02) };

// ---- ringar på vattnet där tån doppas (rad 10) ----
const RINGAR = [0, 0.35].map(d => { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1, 48), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false }));
  m.rotation.x = -PI / 2; m.position.set(0.1, Y0 + 0.0024, DINO.z + 0.04); m.renderOrder = 2; m.visible = false; scen.add(m); return { m, d }; });
const PLASK = S('10') + 0.3;

ljuset(scen, { himmel: ['#FFF9F0', '#A9CDB8', 2.0], sol: ['#FFEFD2', 2.5], moln: 0.22 });
const DOF = djupskarpa(SC);

// ================= en bildruta =================
async function bildruta(t) {
  const r = RD.rad(t);
  DAL.lev(t);
  TITEL.G.visible = t < S('02') + 2.6;
  if (TITEL.G.visible) for (const { o, i } of TITEL.lista) { const e = reser((t - 0.3 - i * 0.07) / 0.4); o.visible = e > 0.01; o.scale.setScalar(Math.max(0.01, e)); }
  // bron: syns när fyllningen är klar, gungar lite under lila dinons steg och på "Hej då, bron!"
  const [dx, dy, dz, gang] = disaPlats(t), paBron = dz < 0.2 && dx > BRO0 && dx < BRO1;
  BROK.m.visible = BROK.flik.visible = t >= BROFYLL[1];
  BROK.m.rotation.z = (paBron && gang ? 0.004 * Math.sin(PI * gang.fas * 2) * gang.k : 0) + 0.008 * Math.sin(2 * PI * 1.6 * (t - S('30') - 0.3)) * bump(S('30') + 0.3, S('30') + 1.6, t, 0.3);
  // ringarna
  for (const { m, d } of RINGAR) { const u = (t - PLASK - d) / 1.6; m.visible = u > 0 && u < 1; if (m.visible) { m.scale.setScalar(0.015 + 0.07 * u); m.material.opacity = 0.8 * (1 - u); } }
  // ägget vi bär
  const b = burna(t);
  if (b) { const [x, y, z, th, k] = b; BURNA.visible = t >= AGGFYLL[1]; byt(BURNA, AGGT[0].hel); BURNA.position.set(x, Y0 + y, z); BURNA.rotation.z = th; BURNA.scale.setScalar(k);
    const golv = z < 0.2 && x > BRO0 && x < BRO1 ? yta(x) : 0; skuggaVid(AGGSKUGGA, BURNA.visible && golv === 0, x, z, y - stod(th)); }
  else AGGSKUGGA.visible = false;
  // äggen i boet, skalen och de små
  const inne = IBO.map((_, s) => s === CS && b ? (AGG[CS].botten.visible = AGG[CS].topp.visible = false, null) : boAgg(s, t));
  if (!b) { /* det burna ägget sköts av boAgg när det ligger i boet */ }
  const SMPL = [];
  SMA.forEach((D, i) => { const st = lilla(i, t, inne[slotAv(i)]); if (!st) { D.satt(null); return; }
    const fi = i * 1.7, steg = st.gar ? Math.sin(2 * PI * 2.2 * t + fi) : 0;
    // benen i diagonala par (gång), in i hoppen, huvudet nickar högst 5°, svansen viftar (lugnt när de sover, mycket när en viftar i sömnen)
    D.satt([st.x, st.z, st.y], { oga: st.oga, mun: st.mun, ben: st.hopp ? [0.5, 0.5] : [0.7 * Math.max(0, steg), 0.7 * Math.max(0, -steg)],
      hg: st.gar ? 4 * Math.sin(2 * PI * 2.2 * t + fi) : st.ligg ? 3 : 2 * Math.sin(2 * PI * 0.4 * t + fi) - 5 * st.str,
      svans: st.viftar ? 14 * Math.sin(2 * PI * 2.2 * t) : st.ligg ? 2 * Math.sin(2 * PI * 0.3 * t + fi) : 8 * Math.sin(2 * PI * 1.6 * t + fi), ligg: st.ligg });
    const andas = 1 + (st.ligg ? 0.025 : 0.012) * Math.sin(2 * PI * (t / (st.ligg ? 3 : 2.2) + i * 0.37)), vaxt = lerp(0.6, 1, mjuk((t - KLACK[slotAv(i)][1]) / 0.7));   // växer ur ägget
    D.m.scale.set((D.m.scale.x < 0 ? -1 : 1) * vaxt * (1 - 0.05 * st.str), vaxt * (andas + 0.1 * st.str), 1);
    D.sk.visible = !st.inne && st.z > 0.1 && st.y < 0.03; D.sk.position.y = 0.0012 - st.y; SMPL[i] = st; });
  // hatten: det burna äggets överdel landar på den turkosa dinons huvud och sitter kvar
  { const k1 = KLACK[CS][1], T = AGG[CS].topp, st = SMPL[0], D = SMA[0];
    if (st && t >= k1 + 0.3) { const u = mjuk((t - k1 - 0.3) / 0.3), vx = D.m.scale.x, vy = D.m.scale.y, px = st.x + D.hatt[0] * Math.abs(vx), py = D.m.position.y - Y0 + (D.hatt[1] - 0.012) * vy;
      T.visible = true; T.scale.setScalar(lerp(AK, AK * 0.7, u));
      T.position.set(lerp(T.position.x, px, u), Y0 + lerp(T.position.y - Y0, py, u), st.z + 0.0015); T.rotation.z = lerp(T.rotation.z, 0.12, u); } }
  // lila dinon
  const syns = t >= SEG[0][0];
  DISA.visible = syns;
  if (syns) { DISA.position.set(dx, Y0 + 0.004 + (paBron ? yta(dx) : 0) + dy, dz); const [f, p] = disaFP(t, r, gang); L.rita(G, f, p); await FIG.textur(t); }
  // glimtarna
  for (const [n, s] of Object.entries(SKEN)) { const op = Math.max(0, ...GLIMT.filter(g => g[0] === n).map(([, t0]) => bump(t0, t0 + 0.9, t, 0.25))); s.visible = op > 0.01; if (s.visible) { s.position.copy(GPLATS[n]()); s.material.opacity = op * 0.8; } }
  scen.updateMatrixWorld(true);
  // överlägget: kritan, gnistorna och siffrorna (klistermärken på räkningens ord, rad 24)
  let ov = KR.rita(t);
  for (const [n, t0] of GLIMT) ov += KR.glimt(t, t0, GPLATS[n](), 70, 4, 30);
  for (const s of IBO.keys()) if (KLACK[s]) ov += KR.glimt(t, KLACK[s][1], v3(BO.x + IBO[s][0], Y0 + IBO[s][1] + 0.06, zs(s) + 0.05), 40, 3, 20);
  if (t > TAL[0] - 0.3 && t < S('25') + 0.2) SMA.forEach((_, i) => { const st = SMPL[i]; if (!st) return; const [sx, sy] = skarm(v3(st.x, Y0 + st.y + SMHOJD + 0.035, st.z));
    ov += klistermarke(t, { x: sx, y: sy, d: 78, t0: TAL[RANG(i)], t1: S('25') + 0.1, ...(SIFFROR[RANG(i) + 1] || { siffra: String(RANG(i) + 1) }), tilt: [-5, 4, -3, 5, -4][RANG(i) % 5] }); });
  $('ov').innerHTML = ov;
  DOF.fokus(KAM.aktiv(t)); DOF.komp.render();
}

// ================= kameran: storyboardens vyer, lugna glidningar =================
const vy = (x, y, avst, mx = x, my = y - 0.2, z = 0.2) => () => [v3(x, Y0 + y, z + avst), v3(mx, Y0 + my, z), 30];
const VY = {
  himmel: () => [v3(0, Y0 + 2.2, 3.4), v3(0, Y0 + 3.0, -3), 30],
  hel: () => [v3(0.1, Y0 + 0.62, 3.0), v3(0.1, Y0 + 0.5, -0.6), 34],
  ut: () => [v3(0.1, Y0 + 0.75, 3.35), v3(0.1, Y0 + 0.55, -0.6), 34],
  agg: vy(DINO.x + 0.16, 0.17, 0.66, DINO.x + 0.16, 0.085, DINO.z),
  dino: vy(DINO.x + 0.1, 0.24, 1.0, DINO.x + 0.1, 0.16, DINO.z),
  glid: vy(0.35, 0.42, 2.0, 0.35, 0.28, 0.1),
  bo: vy(BO.x - 0.14, 0.32, 1.3, BO.x - 0.14, 0.17, BO.z + 0.2),
  bonara: vy(BO.x - 0.1, 0.36, 0.95, BO.x - 0.1, 0.155, BO.z),
  sovnara: vy(BO.x + 0.06, 0.36, 0.95, BO.x + 0.06, 0.155, BO.z),   // rad 31: de som sover, lila dinon (vid DV) helt utanför bild i stället för halvt i kanten
  vatten: vy(0.05, 0.3, 1.05, 0.05, 0.14, DINO.z),
  bron: vy(BL.x, 0.36, 1.45, BL.x, 0.18, BL.z),
  rader: vy(BO.x + 0.08, 0.66, 1.45, BO.x + 0.08, 0.1, BO.z + 0.4),   // fem i en rad framför boet och lila dinon till vänster
  tag: vy(1.32, 0.38, 1.7, 1.32, 0.2, 0.45),
  ledet: vy(1.22, 0.6, 1.5, 1.22, 0.1, 0.34),   // 27–28: ledet framför boet och boet
  saker: vy(0.72, 0.4, 1.75, 0.72, 0.2, 0.05),
  slut: vy(DV[0], 0.24, 1.05, DV[0], 0.15, DV[1]),
};
const BLUR = { himmel: 0.001, hel: 0.002, ut: 0.002, glid: 0.003, bo: 0.003, rader: 0.0015, agg: 0.006, dino: 0.006, bonara: 0.006, sovnara: 0.006, vatten: 0.006, bron: 0.005, tag: 0.004, saker: 0.004, slut: 0.006 };
const KAM = kamera(cam, VY, { fovGlid: true, blur: n => BLUR[n] ?? 0.004 }), { glid } = KAM;
const GLIDER = { '02': [0.1, 3.2], '03': [-0.7, 1.4], '05': [-0.4, 1.4], '08': [0.9, 2.6], '09': [0, 1.4], '10': [-0.5, 1.4], '11': [-0.1, 1.4], '15': [-0.3, 1.7],
  '16': [0, 1.5], '21': [0.2, 1.6], '23': [0, 1.4], '25': [-0.1, 1.8], '26': [0.2, 1.8], '27': [-0.3, 1.8], '29': [0, 1.6], '30': [0, 1.5], '31': [0, 1.4], '32': [0, 1.5], '33': [0, 1.4] };
let forra = 'himmel';
for (const r of RAD) {
  if (r.id === '01') { KAM.vy(0, 'himmel'); continue; }
  // 22: raden får plats i bild, 27–28: ledet framför boet, 31: sovnara
  const namn = r.id === '31' ? 'sovnara' : r.id === '27' || r.id === '28' ? 'ledet' : r.id === '22' ? 'rader' : r.st?.vy; if (!namn || namn === forra) continue; forra = namn;
  const [o, d] = GLIDER[r.id] || [0, 1.5]; glid(r.s + o, d, namn);
}
KAM.irisVid(S('33') + 1.0, v3(DV[0], Y0 + 0.13, DV[1]), 250, { iris: [0, 1.1, 2.1, 3.0], len: true });

// ================= ljudet =================
// Radernas ljud ligger kvar utom de som följer rörelsen här (hopp, rull, knarr, duns, pip i vågen, pop på räkningens ord)
const VOL = f => 0.7 * (NIV[f] ?? 1) / 0.4, EF = 'assets/ljud/effekter/';
const e_ = (t, f, v, o = {}) => ({ t, fil: EF + f + '.m4a', vol: VOL(f) * v / 0.7, ...o });
const BORT = { '05': /^(hopp-mjuk|rar-hej)\//, '07': /^rull\//, '14': /^(rull|tra-knarr)\//, '15': /^duns\//, '21b': /^pip-dino\//, '24a': /^pop\//, '24b': /^pop\//, '33': /^hopp-mjuk\// };
const pa = (x0, t0, t1, f) => { for (let t = t0; t < t1; t += 0.01) if (f(t) >= x0) return t; return t1; };
const PABRO = pa(BRO0 + 0.04, PUTT[0], PUTT[1], t => xPutt(t) + GRIPP), MITTBRO = pa(BL.x, PUTT[0], PUTT[1], t => xPutt(t));
const EXTRA = [
  ...HOPPLAND.map((l, i) => e_(l, `hopp-mjuk/hopp-mjuk-${i % 3 + 1}`, 0.3)), e_(S('05') + 0.75, 'rar-hej/rar-hej-1', 0.55),
  e_(RULL[0], 'rull/rull-1', 0.45, { langd: RULL[1] - RULL[0] + 0.1, fade: 0.4 }),
  e_(PUTT[0], 'rull/rull-2', 0.3, { langd: PUTT[1] - PUTT[0], loop: true, fadeIn: 0.3, fade: 0.5 }), e_(PABRO, 'tra-knarr/tra-knarr-1', 0.3), e_(MITTBRO, 'tra-knarr/tra-knarr-2', 0.22),
  e_(LYFT[1] - 0.05, 'duns/duns-1', 0.3),
  ...PIP.slice(2).map((t, i) => e_(t, `pip-dino/pip-dino-${i % 3 + 1}`, 0.4)),
  ...TAL.map((t, i) => e_(t, `pop/pop-${i % 4 + 1}`, 0.3)),
  e_(S('02'), MATTA[0].replace(/\.m4a$/, ''), MATTA[1], { langd: DURATION - S('02'), loop: true, fadeIn: 2, fade: 2.5 }),
];
window.DINO099 = { ANTAL, SH, KLACK, TAL, PUTT, LYFT, RULL, BANT, IN: IN.map(x => +x.t.toFixed(2)), SOV: [...Array(ANTAL).keys()].map(i => +SOV(i).toFixed(2)) };
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: (r.ljud || []).filter(l => !(BORT[r.id] && BORT[r.id].test(l[0]))) })) }, KAM.plan(DURATION), bildruta,
  { rost: ROSTMAPP, vol: VOL, matta: [MATTA[0].replace(/\.m4a$/, ''), 0], RIT: KR.RIT, extra: EXTRA });
window.TIDER = { ...window.DINO099, LED, LUCKA: +LUCKA.toFixed(3), SB: +SB.toFixed(3), BL: +BL_.toFixed(3), INs: IN.map(x => +x.s.toFixed(3)), RAD: [...Array(ANTAL).keys()].map(i => RAD2(i).map(v => +v.toFixed(3))),
  P27: [...Array(ANTAL).keys()].map(i => { const st = lilla(i, S('27') + 1, []); return st && [+st.x.toFixed(3), +st.z.toFixed(3)]; }), S27: S('27'), BANT };   // DEBUG
