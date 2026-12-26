// 073 Kaninen och stjärnorna i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/uppslaget.js
// (samma som storyboarden), raderna i ../../storyboard/rader.mjs. Scenens t = 0 är rad 01 (ingen logga, format/kritans-bok.md).
//   node avsnitt/073-kaninen-och-stjarnorna-i-boken/scener/render.mjs avsnitt/073-kaninen-och-stjarnorna-i-boken/scener/boken --snabb   (eller tider: 3 12 40)
// Kaninen: v2-riggen på ett kort när den står (rad 07–29). Liggande är den Flow-bilden kanin-ligger.png och under täcket kanin-tacke.png,
// samma ruta och samma läge (Sanna 2026-12-04 "match bunny laying down before and after cover, same position"). Vakna ögon: *-vaken.png
// (ogon_vaken.py, ögonen i kod). Sovande figurer ligger alltid ner, aldrig stående.
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, lad, bild, ruta, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { NY, MAN, STJ as STJ_P, MANE, STJARNA, TACKE, KANTACKE, KANLIGG, TACKEH, TACKPOS, TACKH, FALLBANA, FH, PLATS, FAGEL, EKORRE, SPAR, MW, MD, BO, BOPOS, BOUPP, BOTRAD, HAL, TRAD, STUBBE, byggUppslaget } from '/avsnitt/073-kaninen-och-stjarnorna-i-boken/storyboard/uppslaget.js';

const RM = await import('/avsnitt/073-kaninen-och-stjarnorna-i-boken/storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, LN, DURATION, rad, GLES, MATTA, ROSTMAPP, ANSATS, ORD, DE } = RD, N = RM.N, FALLTID = RM.FALL;
const M = (id, rid = id) => MAL(id, N(rid)), SV = (id, rid = id) => M(id, rid) + LN(N(rid)) + 0.2, slut = id => S(id) + RR[id].d;   // Malins replik i raden; djurets svar 0,2 s efter
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const { MANEN, MANE_R, STJARNOR, STJ_R, FALLSTJ, MARK, MARKEN, SPAREN, SPARLJUS, TRADET, STENEN, STUBBEN, FAGELN, EKORREN, TACKET, TACKE_R, BOET, BOFRAM, BO_R, HALET, HALT, HALO } = U;
// Fix 6, stillbildsprov (inte standard): ?prov=armar ger kaninen en vilopose med armarna 30° snett nedåt, lyfta bara i gesterna. Sanna väljer
const ARMPROV = new URLSearchParams(location.search).get('prov') === 'armar', VILA = -30;

// ---- kaninen: riggen på ett kort, och de två liggande bilderna (sover = slutna ögon, vaken = ögonen i kod) ----
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, TOPP = 31, G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: kanin, BL, nick } = FIG;
const KT = '/assets/karaktarer/kaninen-kanel/tacke/';
const [LIGG_S, LIGG_V, TACK_S, TACK_V, LIGG_T, LIGG_G, TACK_G] = await Promise.all([KANLIGG, KT + 'kanin-ligger-vaken.png', KANTACKE, KT + 'kanin-tacke-vaken.png',
  KT + 'kanin-ligger-titt.png', KT + 'kanin-ligger-glad.png', KT + 'kanin-tacke-glad.png'].map(lad));   // titt/glad: kod/kanin_uttryck.py (Fix 2 "improve bunny expression")
const LIGGER = U.kort(LIGG_S, TACKEH, ...PLATS.ligg), UNDER = U.kort(TACK_S, TACKEH, PLATS.ligg[0], PLATS.ligg[1] + 0.002);
for (const k of [LIGGER, UNDER, TACKET]) { k.m.material.transparent = true; k.m.children[0].material.transparent = true; }
// som riggens kort (figurKort: emissive 0,3): täcket och de liggande bilderna lika ljusa som kaninen, och täcket hoppar inte i ljus när fyllningen tar slut
for (const k of [LIGGER, UNDER, TACKET]) { Object.assign(k.m.material, { emissive: new THREE.Color(0.3, 0.3, 0.3), emissiveMap: k.m.material.map }); k.m.material.needsUpdate = true; }
const [MANE_OJ, MANE_GLAD] = await Promise.all(['-oj', '-glad'].map(x => lad(MANE + x + '.png'))), MANE_N = MANEN.material.map;   // månens reaktion (kod/ansikten.py)
// Månens ansikte i kod i närbilden när kritan ritar stjärnan (rad 12), Sanna 2026-12-12 073-en 1:09 "have moon blink and subtle motion like suprise,
// looking". Samma mått och färger som kod/ansikten.py, men blicken, blinkningen och förvåningen går mjukt (bilderna ovan byts rakt av).
// x, y: blicken (−1–1, hela ansiktet följer med, ögonen mest), blink 0–1, oj 0–1 (större ögon, rund mun)
const MANE_LIV = await (async () => {
  const raw = await bild(MANE.replace('-ansikte', '') + '.png'), { width: W, height: H } = MANE_N.image, c = duk(W, H), q = c.getContext('2d'), T = tex(c);
  const oval = (x, y, rx, ry, f) => { q.fillStyle = f; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); };
  let forra = '';
  return { T, rita({ x, y, blink, oj }) {
    const k = [x, y, blink, oj].map(v => v.toFixed(3)).join(); if (k === forra) return; forra = k;
    q.clearRect(0, 0, W, H); q.save(); q.translate(-MANE_R.ox, -MANE_R.oy); q.drawImage(raw, 0, 0);
    for (const cx of [292, 548]) oval(cx + 12 * x, 468 + 8 * y, 42, 25, 'rgba(236,143,150,0.59)');
    const rx = 26 + 5 * oj, ry = (34 + 6 * oj) * (1 - 0.82 * blink);
    for (const cx of [330, 505]) { const ex = cx + 30 * x, ey = 392 + 22 * y - 5 * oj + 8 * blink;
      if (blink > 0.6) { q.strokeStyle = '#2A1D1A'; q.lineWidth = 11; q.lineCap = 'round'; q.beginPath(); q.moveTo(ex - 27, ey - 4); q.quadraticCurveTo(ex, ey + 16, ex + 27, ey - 4); q.stroke(); continue; }   // Fix 11: blundar med en mjuk båge som kaninen
      oval(ex, ey, rx * (1 + 0.08 * blink), ry, '#2A1D1A');
      if (blink < 0.5) oval(ex - 14 + 16 * Math.max(0, x), ey - ry * 0.52, 5.5 + 2.5 * oj, 5.5 + 2.5 * oj, '#fff'); }
    q.translate(418 + 16 * x, 486 + 12 * y); q.strokeStyle = '#3A2A22'; q.lineWidth = 13; q.lineCap = q.lineJoin = 'round';
    const o = k01((oj - 0.35) / 0.65), b = 1 - k01(oj / 0.35);   // leendet drar ihop sig, sedan öppnas den runda munnen
    if (o > 0) { oval(0, 12, 10 + 19 * o, 7 + 28 * o, '#3A2A22'); if (o > 0.4) oval(0, 20, 18 * o, 20 * o, '#C45C5C'); }
    else { const w = 12 + 34 * b, d = 4 + 13 * b; q.beginPath(); q.moveTo(-w, -d); q.bezierCurveTo(-w * 0.5, d * 1.5, w * 0.5, d * 1.5, w, -d); q.stroke(); }
    q.restore(); T.needsUpdate = true; } };
})();
const FAGEL_SOVER = await lad('/assets/rekvisita/smafaglar/cut/fagel-rod-hel-sover.png'), FAGEL_VAKEN = FAGELN.m.material.map;   // kod/ansikten.py
// ---- Fix 7 (Sanna 2026-12-06 3:17 "polish bunny in sleeping position, make mouth animated and breathing animation and rig ears too") ----
// De liggande bilderna riggas utan nya bilder. Varje bildruta ritas uttrycksbilden på en duk, munnen täcks med nosens lapp
// (kod/ligg_mun.py) och ritas i kod: öppnas på kaninens ljud (brr, tack, hej då), bred på mmm, en liten andning när den sover.
// Öronen och andningen görs i materialet: bildens px förskjuts mjukt. Öronen vrids runt sin rot (roten står still, spetsen rör sig mest,
// huvudet, kroppen och täcket följer aldrig med) och kroppen/täcket höjs och sänks bakom huvudet. Mått i originalbildens px (1846 × 1333,
// samma i båda bilderna), provade i Python innan. Öronen vrids mest bakåt (medurs): uppåt klipps spetsen av bildens kant
const [RAW_L, RAW_T, LAPP_L, LAPP_T] = await Promise.all([KANLIGG, KANTACKE, KT + 'rigg/kanin-ligger-munlapp.png', KT + 'rigg/kanin-tacke-munlapp.png'].map(bild));
const LIGG_GLSL = (R, W, H) => `
uniform vec2 uOra; uniform float uAndas;
vec2 liggUv(vec2 uv) {
  vec2 p = vec2(uv.x * ${W}.0, (1.0 - uv.y) * ${H}.0) + vec2(${R.ox}.0, ${R.oy}.0);   // originalbildens px, y nedåt
  float fri = smoothstep(0.97, 1.05, length((p - vec2(385.0, 790.0)) / vec2(350.0, 352.0)));   // huvudet står still
  vec2 rA = vec2(310.0, 490.0), dA = normalize(vec2(330.0, -430.0)), rB = vec2(640.0, 500.0), dB = normalize(vec2(400.0, -320.0));
  vec2 qA = p - rA, qB = p - rB;
  float cA = qA.x * dA.y - qA.y * dA.x, cB = qB.x * dB.y - qB.y * dB.x;   // avståndet från örats axel (negativt: kroppens sida)
  float wA = smoothstep(0.05, 0.6, dot(qA, dA) / 542.0) * (1.0 - smoothstep(170.0, 260.0, abs(cA)));
  float wB = smoothstep(0.05, 0.6, dot(qB, dB) / 512.0) * (1.0 - smoothstep(170.0, 260.0, cB)) * smoothstep(-150.0, -115.0, cB);
  float val = smoothstep(-40.0, 40.0, abs(cB) - abs(cA)); wA *= val * fri; wB *= (1.0 - val) * fri;
  float vA = -uOra.x * wA, vB = -uOra.y * wB;
  vec2 s = p + (mat2(cos(vA), sin(vA), -sin(vA), cos(vA)) * qA - qA) + (mat2(cos(vB), sin(vB), -sin(vB), cos(vB)) * qB - qB);
  s.y += uAndas * smoothstep(650.0, 1050.0, p.x) * smoothstep(380.0, 480.0, p.y) * max(0.0, 1325.0 - p.y);   // kroppen andas
  return vec2((s.x - ${R.ox}.0) / ${W}.0, 1.0 - (s.y - ${R.oy}.0) / ${H}.0);
}`;
function ritaMun(q, R, { o = 0, w = 1, lyft = 0 }) {   // munnen i kod: stjälken från nosen, de två bågarna (ω) och en öppning under
  q.save(); q.translate(310 - R.ox, 1008 - R.oy); q.strokeStyle = q.fillStyle = '#2C1816'; q.lineWidth = 10; q.lineCap = q.lineJoin = 'round';
  if (o > 0.005) { const rx = 13 + 9 * o, ry = 2 + 20 * o, cy = 3 + ry; q.beginPath(); q.ellipse(2, cy, rx, ry, 0, 0, 7); q.fill();
    if (o > 0.15) { q.save(); q.clip(); q.fillStyle = '#E27882'; q.beginPath(); q.ellipse(2, cy + ry * 0.8, rx * 0.7, ry * 0.55, 0, 0, 7); q.fill(); q.restore(); } }
  const d = 1 - 0.4 * k01(o / 0.5);   // bågarna planare när munnen är öppen
  q.beginPath(); q.moveTo(0, -36); q.lineTo(0, 0); q.moveTo(-63 * w, -23 - lyft); q.quadraticCurveTo(-25 * w, 36 * d - lyft * 0.3, 0, 0);
  q.quadraticCurveTo(33.5 * w, 35.5 * d - lyft * 0.3, 73 * w, -3 - lyft); q.stroke(); q.restore();
}
function liggRigg(K, raw, lapp) {
  const R = ruta(raw), { width: W, height: H } = K.m.material.map.image, c = duk(W, H), q = c.getContext('2d'), T = tex(c);
  const u = { uOra: { value: new THREE.Vector2() }, uAndas: { value: 0 } }, mtl = K.m.material;
  mtl.map = mtl.emissiveMap = T;
  mtl.onBeforeCompile = sh => { Object.assign(sh.uniforms, u);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + LIGG_GLSL(R, W, H))
      .replace('#include <map_fragment>', 'vec2 lu = liggUv( vMapUv ); vec4 lc = texture2D( map, lu ); if (lu.x < 0.0 || lu.x > 1.0 || lu.y < 0.0 || lu.y > 1.0) lc.a = 0.0; diffuseColor *= lc;')   // Fix 8 (Sanna 2026-12-06 3:16 "odd white line sticking out from ear"): utanför bilden genomskinligt; förut upprepade kanten bildens översta rad (örats vita kontur) som ett streck
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= texture2D( emissiveMap, liggUv( vEmissiveMapUv ) ).rgb;'); };
  mtl.customProgramCacheKey = () => 'ligg' + W + 'x' + H; mtl.needsUpdate = true;
  let forra = '';
  return { u, rita(bildT, mun) { const k = bildT.uuid + [mun.o, mun.w, mun.lyft].map(x => (x || 0).toFixed(2)).join();
    if (k === forra) return; forra = k; q.clearRect(0, 0, W, H); q.drawImage(bildT.image, 0, 0); q.drawImage(lapp, 200 - R.ox, 950 - R.oy); ritaMun(q, R, mun); T.needsUpdate = true; } };
}
const RIGG_L = liggRigg(LIGGER, RAW_L, LAPP_L), RIGG_T = liggRigg(UNDER, RAW_T, LAPP_T);
const tona = (k, o) => { k.m.material.opacity = o; k.m.children[0].material.opacity = o; k.m.visible = o > 0.01; if (k.flik) k.flik.visible = o > 0.5; };

// ---- ljuset: kallt och svagt före månen, månsken efter ----
const { hemi, ljus } = ljuset(scen, { himmel: ['#B8C8F0', '#3A4670', 1.5], sol: ['#F2EEDC', 1.2] });
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- boken och korten ----
const OPPNA = S('02'), STANG = S('38'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...U.BAK, TRADET, STENEN, STUBBEN, FAGELN, EKORREN]);
FALL.ner([...ORDNING, FIG, LIGGER, UNDER, TACKET]);   // framifrån: kaninen först (boet sitter på trädkortet och fälls med det)

// ---- tiderna ----
const MANE_KLAR = S('06') + 0.5, STJ_KLAR = S('13') + 0.35, TACK_KLAR = slut('29b') - 0.5;
const MANSKEN = [S('06') + 0.4, S('06') + 1.6];                         // månskenet sveper över snön från vänster, klart före "Nu lyser snön" (1,8 s in)
// Fix 6 (förväntan, inget gömt): öronspetsarna reser sig bakom stubben med stubbens kort när boken öppnas (rad 02), vickar en gång när månskenet
// sveper över stubben (rad 06), och vickar igen i rad 07 före repliken
const ORON = [STUBBEN.upp + 0.25, STUBBEN.upp + 0.85], VICK = [S('07') + 0.3, S('07') + 0.8], VICK06 = [S('06') + 0.95, S('06') + 1.45];
const FRAM = [S('08') + 0.15, S('08') + 0.8];                           // skuttar fram bredvid stubben (pop 0,2, knarr 0,5)
const BLINK = [ANSATS + ORD.blink16 + S('16'), ANSATS + ORD.blink17 + S('17')];   // stjärna 2 och 3 tänds i hoppets topp, på "blink"
const HOPP = [], FLYG = [];   // [toppen, höjd]. Fix 4 (Sanna 2026-12-05 "doesnt make sense bunny jump and more stars appear"): ett litet hopp på första "hopp",
// ett stort med armarna upp på andra "hopp", och i toppen flyger ett litet ljus från öronen upp till stjärnans plats och blir stjärnan på "blink". FLYG: [start, framme, stjärna]
[['16', ORD.hopp16, BLINK[0], 1], ['17', ORD.hopp17, BLINK[1], 2]].forEach(([id, h, b, i]) => { const a = S(id) + ANSATS;
  HOPP.push([a + h[0] + 0.08, 0.018]); HOPP.push([a + h[1] + 0.12, 0.08]); FLYG.push([a + h[1] + 0.12, b, i]); });
const FALLA = [S('18') + ANSATS + 0.2, S('18') + ANSATS + 0.2 + FALLTID]; HOPP.push([S('18') + ANSATS + 0.15, 0.06]);   // ett hopp till: stjärnan lossnar
const SATS = ['16', '17', '18'].map(id => S(id) + 0.45);                // ansatsen: tittar upp (0–0,45), hukar och gungar (0,45–1,25)
HOPP.push([S('29') + 0.18, 0.025]);                                     // skuttar tillbaka till stubben (knarr 0,3)
const GASP = [S('29') + 1.2, S('29') + 2.05], HUK = [S('29') + 2.05, S('29') + 2.45], LAGG = [S('29') + 2.45, S('29') + 2.8];   // gäspar, hukar, tippar över på sidan: liggande bilden tar över i landningen (Sanna 2026-12-05 "improve transition to laying down")
const BRR = S('29') + RM.BRR29 + 0.1, MYS = SV('29c') - 0.1;   // Fix 6: brr hörs 0,4 s efter landningen, före Malins replik (visa, vänta, säg)
const GLID_T = [S('29c') + 0.3, S('29c') + 1.3];                        // täcket glider i en båge över kaninen (prassel 0,9)
const FAGEL_UT = [S('23') + 0.15, S('23') + 1.6], EKORRE_UT = [S('25') + 0.1, S('25') + 1.15];
const GISS22 = slut('22') - RM.GISS_SPAR, GISS24 = slut('24') - RM.GISS_SPAR;   // gisspausernas start (spåren, Fix 4)
// god natt (rad 28b–28e, Sanna 2026-12-05): kritan ritar boet uppe i trädet, fågeln flyger dit och somnar, ekorren skuttar upp i hålet i trädet,
// tittar ut och somnar (Fix 2: "fågelbo should be up in tree", "see face in tree"). "God natt" 1,61 s in i 28d och 2,81 s in i 28e (tystnaderna i röstfilerna)
const BO_KLAR = S('28d') + 0.35, FAGEL_BO = [S('28d') + 0.45, S('28d') + 1.45], FAGEL_SOV = M('28d') + ORD.natt28d;
const EKORRE_HAL = [S('28e') + 0.1, S('28e') + 1.3], EKORRE_TITT = EKORRE_HAL[1] + 0.05, EKORRE_SOV = M('28e') + ORD.natt28e;
const GASP28 = [S('28b') + 0.1, S('28b') + 1.75];   // gäspningen i 28b, lång (Fix 2 "longer yawn"): öppnar, håller, stänger, före repliken
const HEJ_FAGEL = M('36') + ORD.fageln, HEJ_EKORRE = M('36') + ORD.ekorren, BLUNDA = M('37') + LN(N('37')) + 0.7;

// ---- kritan: månen (rad 04–05), stjärnan (rad 12), täcket (rad 29b) ----
// Fix 7 (Sanna 2026-12-06 1:02 "make sparkles smaller"): gnistorna vid stjärnorna hälften så stora (22 px i stället för 44), stjärnan är liten
const GNISTA = 22;
// Fix 6: på kvällshimlen syntes den mörka kritlinjen knappt (kontrast ca 1,5:1). Samma linjefärg (Sannas beslut), men 1,25 × bredare och med ett
// mjukt krämvitt underlag bakom (kritan-ritar.js under), som klistermärkenas vita kant
const HIMMELKRITA = NY ? { under: { farg: '#FFF2D2', k: 2.5, op: 0.6, blur: 0.4 }, bred: 1.25 } : {};
{ const a = S('04'), c = S('05'), e = slut('05');
  KR.teckning('mane', MANE + '.png', await kontur(MANE + '-kontur.json'), MANE_R, MANEN,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, c + 0.15], vanta: [c + 0.25, e - 0.05], ut: [e + 0.05, e + 0.8] }, [e, MANE_KLAR], [330, 60], HIMMELKRITA);
  const s12 = S('12'), q = M('12') + ORD.fraga12, e12 = slut('12');   // ritar klart före "Vad blir det?" (Fix 8: nya tagningen, frågan 2,2 s in)
  KR.teckning('stjarna', STJARNA + '.png', await kontur(STJARNA + '-kontur.json'), STJ_R, STJARNOR[0],
    { in: [s12 + 0.05, s12 + 0.45], rit: [s12 + 0.5, q], vanta: [q + 0.1, e12 - 0.1], ut: [e12 + 0.05, e12 + 0.8] }, [e12 - 0.1, STJ_KLAR], [280, 40], { ...HIMMELKRITA, gnista: GNISTA });
  const s29 = S('29b'), q2 = M('29b') + ORD.fraga29b, e29 = slut('29b');
  KR.teckning('tacke', TACKE + '.png', await kontur(TACKE + '-kontur.json'), TACKE_R, TACKET.m,
    { in: [s29 + 0.05, s29 + 0.45], rit: [s29 + 0.5, q2], vanta: [q2 + 0.1, e29 - 0.95], ut: [e29 - 0.85, e29 - 0.1] }, [e29 - 0.95, TACK_KLAR], [-320, -120]);
  const sb = S('28c'), qb = M('28c') + LN(N('28c')) - 0.2, eb = slut('28c');   // fågelboet: ritar under repliken, fylls i när boet nämns (rad 28d)
  KR.teckning('bo', BO + '.png', await kontur(BO + '-kontur.json'), BO_R, BOET,
    { in: [sb + 0.05, sb + 0.45], rit: [sb + 0.5, qb], vanta: [qb + 0.1, eb - 0.1], ut: [eb + 0.05, eb + 0.8] }, [eb - 0.1, BO_KLAR], [300, 40], HIMMELKRITA); }   // täcket fyllt och kritan ute före klippet (aldrig över kaninens ansikte); linjen: kritans vanliga mörka ton av sakens färg (Sanna 2026-12-04 "use lilla kritan krita")

// ---- månskenet på snön: den ljusa marken sveper in från vänster (alphaMap som skjuts) ----
const SVEP = (() => { const c = duk(256, 4), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, '#fff'); g.addColorStop(0.44, '#fff'); g.addColorStop(0.56, '#000'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 4);
  const T = tex(c); T.wrapS = T.wrapT = THREE.ClampToEdgeWrapping; T.repeat.set(0.5, 1); return T; })();
const MANMARK = U.platt(MARK[1], MW, 0, 0, MD, SIDA + 0.0006);
Object.assign(MANMARK.material, { alphaMap: SVEP, transparent: true, alphaTest: 0.01, depthWrite: false }); MANMARK.material.needsUpdate = true; MANMARK.renderOrder = 0;
// stjärnfallets svans: en ljus strimma bakom stjärnan längs banan
const [[FX0, FY0], [FX1, FY1]] = FALLBANA, FDX = FX1 - FX0, FDY = FY1 - FY0, FL = Math.hypot(FDX, FDY), SVW = 0.42;   // svansens längsta längd
const SVANS = (() => { const c = duk(1024, 96), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 1024, 0);
  g.addColorStop(0, 'rgba(255,236,170,0)'); g.addColorStop(0.55, 'rgba(255,240,190,0.45)'); g.addColorStop(1, 'rgba(255,248,215,1)');
  q.filter = 'blur(5px)'; q.fillStyle = g; q.beginPath(); q.moveTo(0, 48); q.quadraticCurveTo(700, 30, 1010, 22); q.arc(1010, 48, 26, -Math.PI / 2, Math.PI / 2); q.quadraticCurveTo(700, 66, 0, 48); q.fill();
  const m = U.pa(tex(c), 0.05, FX0, FY0, 0.017, SVW); m.rotation.z = Math.atan2(FDY, FDX); Object.assign(m.material, { transparent: true, depthWrite: false, alphaTest: 0.01, alphaToCoverage: false });   // pa: kortet ligger med rotation.x, så det vrids i planet med rotation.z (förut .y: svansen stod snett ut och syntes inte) m.castShadow = false;
  Object.assign(m.material, { emissive: new THREE.Color(0.9, 0.85, 0.65), emissiveMap: m.material.map }); m.material.needsUpdate = true; return m; })();
FALLSTJ.castShadow = false; Object.assign(FALLSTJ.material, { transparent: true, alphaTest: 0.01, alphaToCoverage: false, depthWrite: false });   // tonas bort (Fix 8)
// månen och stjärnorna lyser själva (annars blev månen mörkbrun i kvällsljuset före månskenet)
for (const m of [MANEN, ...STJARNOR, FALLSTJ]) { Object.assign(m.material, { emissive: new THREE.Color(0.62, 0.6, 0.52), emissiveMap: m.material.map }); m.material.needsUpdate = true; }
// små stjärnor (Sanna 2026-12-04 "more small stars too in night sky"): tänds en och en när stjärnan faller, så att himlen är tom i rad 11
const SMA = (() => { const c = duk(64, 64), q = c.getContext('2d'); q.fillStyle = '#FFF3C4'; q.beginPath();
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI - Math.PI / 2, r = i % 2 ? 9 : 30; q[i ? 'lineTo' : 'moveTo'](32 + r * Math.cos(a), 32 + r * Math.sin(a)); } q.closePath(); q.fill();
  const T = tex(c); let fro = 7; const sl = () => (fro = (fro * 9301 + 49297) % 233280) / 233280, ut = [];
  const fritt = (x, y) => Math.hypot(x - MAN.x, y - MAN.upp) > MAN.h * 0.72 && !STJ_P.some(([a, b]) => Math.hypot(x - a, y - b) < 0.1) && Math.hypot(x - FX0, y - FY0) > 0.08;
  while (ut.length < 46) { const x = -1.25 + 2.5 * sl(), y = 0.8 + 0.6 * sl(); if (!fritt(x, y)) continue;
    const m = U.pa(T, 0.016 + 0.018 * sl(), x, y, 0.013); m.castShadow = false; Object.assign(m.material, { emissive: new THREE.Color(0.8, 0.78, 0.6), emissiveMap: T }); m.material.needsUpdate = true;
    m.userData = { fas: sl() * 6, fart: 1.2 + 1.5 * sl() }; ut.push(m); }
  return ut; })();

// ---- ljuset som flyger från kaninen till stjärnan (Fix 4): en varm ljusprick med en kort svans av mindre prickar, vänd mot kameran ----
const BOLL = (() => { const c = duk(64, 64), q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(0.3, 'rgba(255,238,170,0.9)'); g.addColorStop(1, 'rgba(255,220,130,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64);
  const T = tex(c); return [0, 1, 2, 3, 4].map(j => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05),
    new THREE.MeshBasicMaterial({ map: T, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.renderOrder = 6; m.visible = false; scen.add(m); return m; }); })();
function ljusboll(t) {
  BOLL.forEach(m => m.visible = false);
  for (const [a, b, i] of FLYG) { if (t < a || t > b + 0.05) continue;
    const fr = v3(kanin.position.x, kanin.position.y + FH * 0.92, kanin.position.z + 0.01), till = STJARNOR[i].getWorldPosition(v3());
    BOLL.forEach((m, j) => { const u = k01((t - a) / (b - a) - 0.07 * j); if (u <= 0 && j) return; const e = 1 - (1 - u) ** 2;
      m.position.copy(fr).lerp(till, e); m.position.x += 0.07 * Math.sin(Math.PI * e); m.quaternion.copy(cam.quaternion);
      const s = (1 - 0.17 * j) * (1 + 0.25 * mjuk((u - 0.85) / 0.15)); m.scale.setScalar(s); m.material.opacity = (1 - 0.2 * j) * (t > b ? 1 - (t - b) / 0.05 : 1); m.visible = true; }); }
}

// ---- kaninens plats: bakom stubben (öronen), skuttar fram, står vid stubben ----
function kaninPos(t) {
  const [bx, bz] = PLATS.bakom, [sx, sz] = PLATS.stubbe;
  let x = sx, z = sz, y = 0;
  if (t < FRAM[0]) { x = bx; z = bz; }
  else if (t < FRAM[1]) { const u = (t - FRAM[0]) / (FRAM[1] - FRAM[0]); x = lerp(bx, sx, mjuk(u / 0.65)); z = lerp(bz, sz, mjuk((u - 0.35) / 0.65)); y = 0.07 * Math.sin(Math.PI * u); }   // först åt sidan förbi stubben, sedan fram
  for (const [top, h] of HOPP) { const u = (t - top + 0.25) / 0.5; if (u > 0 && u < 1) y = Math.max(y, h * Math.sin(Math.PI * u)); }
  return [x, y, z];
}
const GOMARM = -50;
const SANK = 0.14 - (STUBBE[2] - 0.15);   // Fix 8: stubben 0,05 högre, kaninen sjunker lika mycket mindre så att öronspetsarna syns lika mycket
const sank = t => t < FRAM[0] ? lerp(SANK + 0.19, SANK, mjuk((t - ORON[0]) / (ORON[1] - ORON[0]))) : SANK * (1 - mjuk((t - FRAM[0]) / 0.35));   // under sidan bakom stubben: bara öronspetsarna syns

// ---- kaninen per rad (stående riggen) ----
// gäspar (Fix 11): munnen öppnas mjukt (g), ögonen blundar helt och snabbt (o). 'somnig' gav halvstängda ögon som såg arga ut
const gaspa = (g, o) => { const glad = L.blanda('neutral', 'glad', 1), m = L.blanda(glad, { ...glad, mun: L.blanda('neutral', 'forvanad', 1).mun, oron: L.blanda('neutral', 'somnig', 1).oron }, g);
  return L.blanda(m, { ...L.blanda('neutral', 'sover', 1), mun: m.mun, le: m.le, leBred: m.leBred, oron: m.oron, armar: m.armar, strack: m.strack }, o); };
const REAKTION = { '08': 'jatteglad', '09': 'glad', '10': 'kawaii', '13': 'jatteglad', '14': 'kawaii', '16': 'jatteglad', '17': 'jatteglad', '18c': 'jatteglad', '19': 'jatteglad', '25': 'glad', '27': 'skrattar' };
function kaninen(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const blick = (x, y) => { f = { ...f, titt: [x, y] }; };
  switch (id) {
    case '06': { const v = bump(VICK06[0], VICK06[1], t, 0.12); p.oron = [12 * v * Math.sin((t - VICK06[0]) * 14), -12 * v * Math.sin((t - VICK06[0]) * 14)]; break; }
    case '07': { const v = bump(VICK[0], VICK[1], t, 0.12); p.oron = [12 * v * Math.sin((t - VICK[0]) * 14), -12 * v * Math.sin((t - VICK[0]) * 14)]; f = B('nyfiken'); break; }
    case '08': { f = L.blanda(B('glad'), 'jatteglad', mjuk((t - FRAM[1]) / 0.15)); const w = bump(M('08') + 0.9, M('08') + 3.1, t, 0.4); f = { ...f, armar: [lerp(f.armar[0], 0, w), f.armar[1]] }; [f, p] = vink(f, p, t - M('08') - 0.9, 2.2, true); break; }   // jätteglad lyfter armen 40° till: tas bort under vinkningen, så att armen hamnar på 97–133° och tassen syns   // stor vinkning: armen bakom kroppen men högt (Sanna 2026-12-05 "better wave")
    case '09': { const g = bump(S('09') + 0.05, S('09') + 1.0, t, 0.25); f = gaspa(g, bump(S('09') + 0.1, S('09') + 0.95, t, 0.15)); p.strack = 0.02 * g;   // gäspar först
      [f, p] = nick(f, p, t - SV('09')); break; }
    case '28b': { const g = bump(GASP28[0], GASP28[1], t, 0.45), h = bump(GASP28[0] + 0.35, GASP28[1] - 0.3, t, 0.2);   // gäspar länge först: munnen upp, sträcker sig, öronen bakåt, blundar
      f = gaspa(g, bump(GASP28[0] + 0.1, GASP28[1] - 0.05, t, 0.15));
      p.strack = 0.035 * g; p.luta = (p.luta || 0) - 3 * h; p.oron = [-8 * h, 8 * h]; p.armar = [30 * h, 30 * h];
      [f, p] = nick(f, p, t - SV('28b')); break; }
    case '10': blick(-12, -13); p.rikt = -0.25; p.upp = 0.3; break;
    case '11': { const k = mjuk((tl - 0.2) / 1.4), m = mjuk((t - M('11') - LN(N('11'))) / 0.4); blick(lerp(lerp(-12, 12, k), 0, m), lerp(-13, 0, m)); p.upp = 0.3 * (1 - m); if (m > 0) f = L.blanda(f, 'nyfiken', m); break; }
    case '12': blick(10, -14); p.upp = 0.35; f = L.blanda(f, 'nyfiken', 0.7); break;
    case '13': { f = L.blanda({ ...B('nyfiken'), titt: [6, -14] }, { ...B('jatteglad'), titt: [6, -14] }, mjuk((t - STJ_KLAR + 0.1) / 0.15)); p.upp = 0.35; break; }
    case '14': [f, p] = nick({ ...f, titt: [0, 0] }, p, t - SV('14')); break;
    case '15b': { const k = mjuk((t - SV('15b') + 0.6) / 0.4); blick(lerp(4, 0, k), lerp(-14, 0, k)); p.upp = 0.35 * (1 - k); f = L.blanda(f, 'nyfiken', 0.6 * (1 - k));   // tittar på stjärnan, sedan på oss och nickar
      [f, p] = nick(f, p, t - SV('15b')); break; }
    case '16': case '17': case '18': {
      const s0 = S(id), sats = SATS[['16', '17', '18'].indexOf(id)], gung = bump(sats, sats + 0.8, t, 0.2);
      blick(id === '18' ? lerp(4, 14, mjuk((t - FALLA[0]) / FALLTID)) : 4, id === '18' ? lerp(-14, 6, mjuk((t - FALLA[0]) / FALLTID)) : -14 * mjuk(tl / 0.4));
      p.upp = 0.35 * mjuk(tl / 0.4); p = L.blandaPose(p, 'huka', 0.6 * gung * (0.75 + 0.25 * Math.sin((t - sats) * 7.8)));   // hukar och gungar i knäna före hoppen
      if (id === '18') { f = L.blanda(f, 'forvanad', bump(FALLA[0] + 0.2, FALLA[1] + 0.6, t, 0.3)); p.rikt = 0.3 * mjuk((t - FALLA[0]) / 0.6); }
      else f = L.blanda(f, 'jatteglad', bump(BLINK[+(id === '17')], BLINK[+(id === '17')] + 1.6, t, 0.15));
      break; }
    case '18c': {   // Fix 8 (Sanna 2026-12-06 "och kaninen som önskar något"): blundar med tassarna mot magen, önskar (mmm), öppnar ögonen jätteglad
      const w0 = SV('18c'), w1 = w0 + RM.ONSKA - 0.5, k = bump(w0, w1, t, 0.35), o = bump(w0, w1, t, 0.15);
      f = L.blanda(L.blanda(f, 'jatteglad', mjuk((t - w1 + 0.1) / 0.15)), { ...B('sover'), le: 1.2, leBred: 1.05, oron: [0, 0], armar: [0, 0], strack: 1 }, o);
      p = L.blandaPose(p, 'magen', 0.9 * k); p.luta = (p.luta || 0) + 2 * k * Math.sin((t - w0) * 1.6); p.upp = 0.25 * k; break; }
    case '19': { f = B('jatteglad'); const v = bump(S('19') + 0.2, S('19') + 1.0, t, 0.15); p.oron = [10 * v * Math.sin(tl * 16), -10 * v * Math.sin(tl * 16)]; break; }
    case '20': case '21': blick(0, 10); break;
    case '22': case '23': blick(-13, 5); p.rikt = -0.35; break;
    case '24': case '25': blick(13, 3); p.rikt = 0.35; break;
    case '26': { blick(0, 13); f = L.blanda(f, 'forvanad', mjuk((t - SV('26') + 0.4) / 0.4)); break; }
    case '27': { const k = bump(S('27') + 0.3, S('27') + 1.5, t, 0.3); blick(4, 14); p = L.blandaPose(p, 'stampar', 0.7 * k); f = L.blanda(f, 'fnissig', mjuk((t - M('27')) / 0.3)); break; }
    case '28': blick(0, 12); break;
    case '29': { f = gaspa(bump(GASP[0], GASP[1], t, 0.3), mjuk((t - GASP[0] - 0.1) / 0.15));   // blundar tills den ligger
      p.strack = 0.025 * bump(GASP[0], GASP[1], t, 0.3);
      p = L.blandaPose(p, 'huka', 0.85 * bump(HUK[0], LAGG[1] + 0.1, t, 0.2)); break; }
  }
  // hoppen: hukar före, sträcker i luften, landar mjukt
  for (const [top] of HOPP) { p = L.blandaPose(p, 'huka', 0.6 * bump(top - 0.45, top - 0.23, t, 0.1) + 0.4 * bump(top + 0.22, top + 0.42, t, 0.1)); p.strack = (p.strack || 0) + 0.02 * bump(top - 0.2, top + 0.2, t, 0.1); }
  for (const [a] of FLYG) { const k = bump(a - 0.25, a + 0.35, t, 0.15); if (k > 0) p.armar = [55 * k, 55 * k]; }   // armarna upp i det stora hoppet
  { const g = 1 - mjuk((t - FRAM[0]) / 0.3); if (g > 0) p.armar = p.armar.map(a => a + GOMARM * g); }   // Fix 11: armarna bakom kroppen medan den gömmer sig (tassarna stack ut på stubbens sidor)
  p = L.blandaPose(p, 'huka', 0.5 * bump(FRAM[0] - 0.25, FRAM[0] + 0.05, t, 0.1));
  const RE = REAKTION[id]; if (RE) { const k = bump(r.d - GLES - 0.15, r.d + 0.35, tl, 0.3); f = L.blanda(f, RE, /glad|skrattar/.test(RE) && RE !== 'glad' ? mjuk((tl - r.d + GLES + 0.15) / 0.15) : 0.85 * k);   // Fix 11: uttryck med stängda ögon blandas in helt, annars syns ögat halvt under bågen
    p.luta = (p.luta || 0) + (RAD.indexOf(r) % 2 ? 2.5 : -2.5) * k; }
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);
  if (ARMPROV) for (const i of [0, 1]) { const a = (f.armar?.[i] || 0) + p.armar[i]; p.armar[i] += VILA * (1 - k01(Math.abs(a) / 25)); }   // vila snett nedåt, gesterna tar över
  return [renaOgon(BL, f, t), p];
}

// ---- de liggande bilderna: vaken eller sover, en lugn nick, huttrar på brr, blinkar ----
function oppnaOgon(t) {
  if (t < LAGG[1]) return true;
  if (t < BRR - 0.15) return false;                     // försöker sova i snön
  if (t < MYS) return true;                             // brr: vaken och kall, ser täcket komma
  if (t < S('29d') + 0.1) return false;                 // myser under täcket
  return t < BLUNDA;                                    // tackar, tittar på oss, vinkar hej då med blicken, blundar
}
// kaninens ljud när den ligger (rad 29 brr, 29c och 31 mmm, 29d tack, 37 hej då): munnen följer dem
const LIGG_LJUD = RM.RADER.flatMap(r => (r.ljud || []).filter(([f]) => /kanin/.test(f)).map(([f, a]) => [S(r.id) + a, f])).filter(([a]) => a >= LAGG[1]);
const ANDAS = 3.2, andfas = t => 2 * Math.PI * t / ANDAS;
const sover = t => [0, 1, 2, 3, 4, 5, 6, 7].reduce((m, k) => m + (oppnaOgon(t - 0.1 * k) ? 0 : 1 / 8), 0);   // 0 vaken, 1 sover, mjukt över 0,8 s
function liggMun(t, vaken, titt, glad) {
  const sov = sover(t); let o = titt ? 0.35 : 0.09 * sov * (0.5 + 0.5 * Math.sin(andfas(t) + Math.PI)), w = glad ? 1.1 : 1, lyft = glad ? 6 : 0;   // sover: öppnar lite på utandningen
  for (const [a, f] of LIGG_LJUD) { const d = t - a;
    if (/brr/.test(f) && d > 0.1 && d < 1.33) o = 0.18 + 0.14 * Math.abs(Math.sin(d * 26));   // hackar tänder
    else if (/mmm/.test(f) && d > 0 && d < 1.5) { w = Math.max(w, 1 + 0.14 * Math.sin(Math.PI * d / 1.5)); lyft = Math.max(lyft, 7 * Math.sin(Math.PI * d / 1.5)); }   // nöjd: bredare leende
    else if (/tack/.test(f) && d > 0.03 && d < 0.73) o = 0.55 * Math.sin(Math.PI * (d - 0.03) / 0.7);
    else if (/hejda/.test(f) && d > 0.03 && d < 1.03) o = 0.5 * Math.abs(Math.sin(2 * Math.PI * (d - 0.03) / 1.0)); }   // hej – då
  return { o, w, lyft };
}
const liggRot = t => [SV('29d', '14') - 0.15, SV('31') - 0.1].reduce((m, a) => m + 0.035 * Math.sin(Math.PI * 2 * k01((t - a) / 0.9)) * (t > a && t < a + 0.9), 0)   // nickar (huvudet till vänster)
  + bump(BRR - 0.1, BRR + 1.2, t, 0.15) * 0.02 * Math.sin(t * 42)
  + 0.05 * bump(S('29b') + 0.3, TACK_KLAR, t, 0.5) + 0.03 * bump(TACK_KLAR, MYS, t, 0.25) * Math.sin((t - TACK_KLAR) * 5);   // huttrar, lutar huvudet mot teckningen, gungar glatt
// öronen i grader, medurs = bakåt mot ryggen. Svajar lugnt, släpar efter huvudets nick, vickar på brr, sjunker under täcket och när den sover,
// rycker till ibland i sömnen, reser sig lite när den pratar och vinkar hej då (rad 37)
function liggOron(t, under) {
  const sov = sover(t), slapp = (liggRot(t) - liggRot(t - 0.15)) * 180 / Math.PI * 1.6;
  const sjunk = 7 * mjuk((t - GLID_T[1]) / 0.8) * under + 3 * sov, prat = LIGG_LJUD.reduce((m, [a, f]) => /brr/.test(f) ? m : Math.max(m, bump(a - 0.1, a + 1.2, t, 0.25)), 0);
  const brr = bump(BRR, BRR + 1.3, t, 0.12), hej = bump(M('37') + 0.2, BLUNDA, t, 0.3);
  const ryck = sov * bump(0, 0.5, ((t + 1.7) % 5.3), 0.12) * Math.sin(((t + 1.7) % 5.3) * 25);   // ett litet ryck var 5,3 s i sömnen (det främre örat)
  return [0, 1].map(i => Math.max(-2, 1.5 + 1.5 * Math.sin(t * (1.3 - 0.2 * i) + 1.1 * i) + slapp * (1 + 0.3 * i) + sjunk * (1 - 0.6 * prat) - 2 * prat
    + brr * (3 + 4 * Math.sin(t * 30 + 1.5 * i)) + hej * (2 + 5 * Math.sin((t - M('37')) * 2 * Math.PI * 2.2 + 0.8 * i)) + (i ? 0 : 5 * ryck)) * Math.PI / 180);
}
function ligg(t) {
  const lagd = t >= LAGG[1] ? 1 : 0, under = mjuk((t - GLID_T[1] + 0.05) / 0.15);
  const vaken = oppnaOgon(t) && !(t % 3.3 > 3.15);   // blinkar
  // uttrycket (Fix 2): nyfiken mot kritans teckning medan den ritas (rad 29b), glad när täcket fylls i och glider över (29c, tills den myser)
  const titt = t >= S('29b') + 0.3 && t < TACK_KLAR, glad = t >= TACK_KLAR && t < MYS;
  const mun = liggMun(t, vaken, titt, glad);
  if (lagd) RIGG_L.rita(glad ? LIGG_G : !vaken ? LIGG_S : titt ? LIGG_T : LIGG_V, mun);
  if (under > 0) RIGG_T.rita(glad ? TACK_G : vaken ? TACK_V : TACK_S, mun);
  const rot = liggRot(t), [oA, oB] = liggOron(t, under), andas = (0.012 + 0.012 * sover(t)) * (0.5 + 0.5 * Math.sin(andfas(t)));   // djupare när den sover
  for (const R of [RIGG_L, RIGG_T]) { R.u.uOra.value.set(oA, oB); R.u.uAndas.value = andas; }
  const dl = t - LAGG[1], satt = dl > 0 ? 1 - 0.12 * Math.exp(-dl * 7) * Math.cos(dl * 13) : 1;   // landar i snön: trycks ihop och studsar mjukt tillbaka
  for (const [k, o] of [[LIGGER, lagd], [UNDER, under]]) {
    vik(k, FALL.e(k, t, 1)); k.m.rotation.z = rot; if (t < STANG) k.m.scale.set(1, satt, 1);
    if (o < 1 && o > 0) k.m.scale.y *= lerp(0.9, 1, o); }
  tona(LIGGER, lagd); tona(UNDER, under);
  return lagd;
}

// ---- täcket: står där kritan ritade det, glider i en båge och läggs över kaninen, blir täcket på bilden ----
function tacket(t) {
  const K = TACKET, mal = [PLATS.ligg[0] + 0.05, PLATS.ligg[1] + 0.006], u = k01((t - GLID_T[0]) / (GLID_T[1] - GLID_T[0])), e = mjuk(u);
  const syns = t >= TACK_KLAR - 0.05 && t < GLID_T[1] + 0.35;
  tona(K, syns ? 1 - mjuk((t - GLID_T[1] + 0.05) / 0.15) : 0); if (!syns) return; K.m.castShadow = false;   // ingen skugga över huvudet när det flyger
  K.m.rotation.x = 0; K.m.rotation.z = -0.08 * Math.sin(Math.PI * u);
  // upp och över till platsen ovanför kroppen, sedan rakt ner på den (förut en båge framför kaninen: täcket skymde huvudet)
  const v = mjuk(u / 0.6), y = u < 0.55 ? 0.2 * mjuk(u / 0.3) : lerp(0.2, 0.012, mjuk((u - 0.55) / 0.45));
  K.m.position.set(lerp(TACKPOS[0], mal[0], v), SIDA + y, lerp(TACKPOS[1], mal[1], v));
  const s = lerp(1, 0.6, mjuk(u / 0.4)) * (1 + 0.05 * bump(TACK_KLAR + 0.3, TACK_KLAR + 0.7, t, 0.12)); K.m.scale.set(s, s * lerp(1.08, 0.8, e), 1);   // Fix 11: 1,08: lika högt i bild som teckningen (kameran ser kortet lite uppifrån), förut syntes en dubbel kant när fyllningen tonade över
}

// ---- statisterna: fågeln kikar fram och skuttar ut, flyger upp till boet och somnar; ekorren kikar fram, kryper in i hålet och somnar där ----
// fågeln i rad 23 (Fix 2 "improve animation"): kikar fram bakom stenen och lutar sig, två skutt ut med ansats, sträckning och mjuk landning,
// sedan en nyfiken huvudlutning. FHOPP: [start, landar, från, till] längs gomd → fram (0–1)
// Fix 4 (Sanna 2026-12-05 "improve animation of bird coming out from behind rock"): helt gömd, huvudet kikar sakta fram och piper, sedan två skutt.
// I gisspausen (rad 22) kikar huvudet fram en gång och dras tillbaka: en ledtråd. KIK: bara huvudet syns bakom stenens kant
const a23 = S('23'), KIK = 0.5, FHOPP = [[a23 + 1.0, a23 + 1.3, KIK, 0.76], [a23 + 1.3, a23 + 1.6, 0.76, 1]];
function fagelUt(t) {
  if (t < a23) { const k = bump(a23 - 1.6, a23 - 0.45, t, 0.3); return { u: 0.85 * KIK * k, y: 0, sq: 0, rot: -0.1 * k }; }   // ledtråden i gisspausen
  let u = KIK * mjuk((t - a23 - 0.15) / 0.6), y = 0, sq = 0, rot = -0.14 * bump(a23 + 0.2, a23 + 1.0, t, 0.2) + 0.08 * bump(a23 + 0.75, a23 + 0.95, t, 0.08);   // kikar: lutar sig fram, rycker till på pipet
  for (const [h0, h1, u0, u1] of FHOPP) {
    const k = k01((t - h0) / (h1 - h0)); if (t >= h0) u = lerp(u0, u1, mjuk(k));
    if (k > 0 && k < 1) { y = 0.024 * Math.sin(Math.PI * k); rot = -0.1 * Math.sin(Math.PI * k); sq -= 0.6 * Math.sin(Math.PI * k); }   // sträcker sig i luften
    sq += bump(h0 - 0.1, h0 + 0.01, t, 0.04) + bump(h1 - 0.01, h1 + 0.14, t, 0.05);   // ansats och landning: trycks ihop
  }
  rot += 0.09 * bump(a23 + 1.75, a23 + 2.7, t, 0.2) * Math.sin(Math.PI * k01((t - a23 - 1.75) / 0.95));   // lutar huvudet nyfiket
  return { u, y, sq, rot };
}
// fågeln flyger till boet (rad 28d): in från vänster i en båge med fladdriga små studsar, landar i boet, ett litet skutt, sätter sig
function fagelFlyg(t) {
  const [f0, f1] = FAGEL_BO, ld = f0 + 0.8 * (f1 - f0), k = k01((t - f0) / (ld - f0)), e = 1 - (1 - k) ** 2;
  let x = lerp(-0.36, 0, e), y = lerp(0.16, 0.012, mjuk(k)) + 0.035 * Math.sin(Math.PI * k) + 0.01 * Math.abs(Math.sin(Math.PI * k * 5)) * (1 - k);
  let sq = -0.08 * Math.sin(t * 46) * (k < 1 ? 1 : 0), rot = (k < 1 ? 0.12 * (1 - k) - 0.05 * Math.sin(Math.PI * k) : 0);
  const s = k01((t - ld - 0.12) / 0.3); if (s > 0 && s < 1) y += 0.014 * Math.sin(Math.PI * s);   // ett litet skutt i boet
  sq += bump(ld - 0.02, ld + 0.15, t, 0.05) + 0.6 * bump(ld + 0.4, ld + 0.6, t, 0.05);
  y -= 0.004 * mjuk((t - f1) / 0.4);   // sätter sig ner i boet
  return { x, y, sq, rot, flyger: k < 1 };
}
// ekorren ut bakom stammen (rad 25). Fix 4: svansen sticker fram och viftar (en gång som ledtråd i gisspausen), sedan två skutt ut.
// Fix 7 (Sanna 2026-12-06 2:13 "polish animation jump out from behind tree"): förut gled den ut i sidled och skuttade platt. Nu kikar den fram
// och stannar ett ögonblick, tar sats (hukar och lutar sig bakåt), två skutt i en båge med sträckning i luften och lutning framåt, trycks ihop
// i landningarna (hopp-mjuk 0,85 och 1,15 s in) och fjädrar tillbaka med en liten översväng; svansen följer efter. EHOPP: [start, landar, från, till, höjd]
const a25 = S('25'), EHOPP = [[a25 + 0.55, a25 + 0.85, 0.3, 0.66, 0.034], [a25 + 0.9, a25 + 1.15, 0.66, 1, 0.024]];
function ekorreUt(t) {
  const hint = bump(a25 - 1.7, a25 - 0.45, t, 0.3);
  if (t < a25) return { u: 0.35 * hint, y: 0, sq: 0, rot: 0, luft: 0, vift: hint };
  let u = 0.3 * (1 - (1 - k01((t - a25 - 0.05) / 0.3)) ** 2), y = 0, luft = 0;
  let sq = 0.13 * bump(a25 + 0.38, a25 + 0.57, t, 0.08), rot = 0.07 * bump(a25 + 0.05, a25 + 0.36, t, 0.1) - 0.06 * bump(a25 + 0.38, a25 + 0.57, t, 0.08);   // kikar fram (lutar sig fram), sats (hukar, lutar sig bakåt)
  EHOPP.forEach(([h0, h1, u0, u1, hy], i) => {
    const k = k01((t - h0) / (h1 - h0)); if (t >= h0) u = lerp(u0, u1, k * k * (3 - 2 * k) * 0.6 + k * 0.4);
    if (k > 0 && k < 1) { const s = Math.sin(Math.PI * k); y = hy * s; luft = 1; sq -= 0.1 * s; rot += 0.14 * Math.sin(Math.PI * Math.min(1, k * 1.3)) * (1 - 0.6 * k); }
    const d = t - h1, nasta = EHOPP[i + 1]?.[0] ?? Infinity;
    if (d > 0 && t < nasta) sq += 0.17 * Math.exp(-d * 8) * Math.cos(d * 15);   // landar: trycks ihop och fjädrar tillbaka (första landningen är sats till nästa skutt)
  });
  return { u, y, sq, rot, luft, vift: bump(a25 + 0.05, a25 + 0.45, t, 0.1) };
}
function statister(t) {
  const E = ekorreUt(t), hint = t < a25 ? E.vift : 0;
  let eu = E.u, ey = E.y;
  const skutt = (a, h = 0.018) => { const u = (t - a) / 0.3; return u > 0 && u < 1 ? h * Math.sin(Math.PI * u) : 0; };
  const F = FAGELN.m, iBo = t >= FAGEL_BO[0];
  if (!iBo) { const o = fagelUt(t);
    F.position.set(lerp(FAGEL.gomd[0], FAGEL.fram[0], o.u), FAGELN.y + o.y, lerp(FAGEL.gomd[1], FAGEL.fram[1], k01((o.u - 0.6) / 0.4)));   // bakom stenen tills den är förbi kanten
    F.rotation.z = o.rot + (t > a23 + 2.7 ? 0.03 * Math.sin(t * 2.3) : 0); F.scale.set(1 + 0.08 * o.sq, 1 - 0.1 * o.sq, 1); }
  else {   // i trädet: boets plats i trädkortets ram, så att fågeln följer kortet när boken stängs
    const o = fagelFlyg(t); TRADET.m.updateMatrixWorld(true);
    F.position.copy(TRADET.m.localToWorld(v3(BOTRAD[0] + o.x, BOTRAD[1] + o.y, 0.0045 + (o.flyger ? 0.03 : 0))));
    F.rotation.x = TRADET.m.rotation.x;
    const hej = 0.07 * bump(HEJ_FAGEL - 0.1, HEJ_FAGEL + 0.8, t, 0.15) * Math.sin(t * 8);   // sover: andas, vickar på "Hej då, fågeln"
    F.rotation.z = o.flyger ? o.rot : o.rot + hej + 0.015 * Math.sin(t * 1.6);
    const andas = t >= FAGEL_SOV ? 0.02 * Math.sin(t * 1.9) : 0; F.scale.set(1 + 0.08 * o.sq, 1 - 0.1 * o.sq + andas, 1); }
  F.material.map = t >= FAGEL_SOV ? FAGEL_SOVER : FAGEL_VAKEN;
  if (t < EKORRE_HAL[0]) EKORREN.m.visible = t >= S('24');   // Fix 8 (Sanna 2026-12-06 1:08 "hide ekorre better behind tree"): syns inte bakom stammen förrän ledtråden i rad 24
  EKORREN.m.position.set(lerp(EKORRE.gomd[0], EKORRE.fram[0], eu), EKORREN.y + ey, lerp(EKORRE.gomd[1], EKORRE.fram[1], k01((eu - 0.4) / 0.6)));
  // ekorren skuttar två gånger mot stammen och upp i hålet, krymper in i det; sedan tittar huvudet upp över hålets kant och somnar där
  const hu = k01((t - EKORRE_HAL[0]) / (EKORRE_HAL[1] - EKORRE_HAL[0])), hx = TRAD[0] + HAL.dx, hz = TRAD[1] + 0.006, hy = HAL.upp;
  if (t >= EKORRE_HAL[0]) { const fot = mjuk((hu - 0.6) / 0.4), ks = 1 - mjuk((hu - 0.78) / 0.22), s1 = Math.max(0.001, ks);
    const x = lerp(EKORRE.fram[0], lerp(hx - 0.06, hx, fot), mjuk(hu / 0.6)), z = lerp(EKORRE.fram[1], hz, mjuk(hu / 0.6));
    const y = skutt(EKORRE_HAL[0], 0.025) + skutt(EKORRE_HAL[0] + 0.35, 0.03) + lerp(0, hy - 0.065 * s1, fot) + 0.04 * Math.sin(Math.PI * fot);
    EKORREN.m.position.set(x, EKORREN.y + y, z); EKORREN.m.scale.setScalar(s1); EKORREN.m.visible = ks > 0.01; }
  HALET.material.map = t < EKORRE_TITT ? HALT[0] : t < EKORRE_SOV ? HALT[1] : HALT[2];
  const titt = mjuk((t - EKORRE_TITT) / 0.25), pop = 0.08 * bump(EKORRE_TITT, EKORRE_TITT + 0.5, t, 0.15);   // huvudet dyker upp med en liten studs
  HALET.scale.set(1 + pop, 1 + pop + 0.05 * bump(HEJ_EKORRE - 0.1, HEJ_EKORRE + 0.7, t, 0.15) * Math.sin((t - HEJ_EKORRE) * 12), 1);   // vickar lite på "Hej då, ekorren"
  HALET.position.y = HAL.upp - 0.006 * (t >= EKORRE_SOV ? mjuk((t - EKORRE_SOV) / 0.5) : 0) * titt;   // sjunker lite när den somnar
  // riggen (Fix 4 "polish ekorre rig"): svansen svajar lugnt och viftar när den kikar fram, tassar och fötter dras upp i hoppen, blinkar
  const ute = t < EKORRE_HAL[0], luft = ute ? E.luft : (hu > 0 && hu < 1 ? 0.8 : 0), vift = hint + (ute && t >= a25 ? E.vift : 0) + bump(EKORRE_UT[1], EKORRE_UT[1] + 1.2, t, 0.2);
  if (ute) EKORREN.m.scale.set(1 + 0.6 * E.sq, 1 - E.sq, 1);   // fötterna står kvar: kortets fot är pivot
  U.EKRIG.rita({ svans: 3 * Math.sin(t * 2 * Math.PI / 2.4) + 9 * luft + 9 * vift * Math.sin(t * 9) + (ute ? 40 * E.sq : 0), tass: -14 * luft + 5 * vift * Math.sin(t * 7), fot: -12 * luft,
    blink: t % 3.4 > 3.27, glad: bump(EKORRE_UT[1], EKORRE_UT[1] + 2.2, t, 0.3) });
  EKORREN.m.rotation.z = 0.02 * Math.sin(t * 2 * Math.PI / 2.4) * (1 - luft) + (ute ? E.rot : 0);   // lutar sig framåt (åt vänster) i skutten
}

// ---- stjärnorna, månen, stjärnfallet ----
const TANDS = [STJ_KLAR, BLINK[0], BLINK[1]];
const RAKNA = ORD.rakna.map(x => M('17b') + x), DANS = [RAKNA[2] + 0.35, slut('17b') - 0.15];   // månen räknar och dansar (Fix 7)
// rad 12 (närbilden på månen). Fix 11 (Sanna 2026-12-12 "moon blinks", "not too much moon motion on kritan ritar"): månen står still medan kritan
// ritar, tittar bara lugnt mot stjärnans plats och blinkar; ett litet "oj" när stjärnan är klar och en blick på barnet i frågan.
// a = radens start, q = frågan (kritan är klar)
function manensLiv(t, a, q) {
  const ser = mjuk((t - a - 0.4) / 0.5) * (1 - bump(q + 1.5, q + 2.9, t, 0.4));
  return { x: 0.6 * ser, y: -0.35 * ser, blink: Math.max(...[a + 1.3, q + 1.5, q + 2.8].map(b => bump(b, b + 0.24, t, 0.09))), oj: 0.6 * bump(q + 0.1, q + 1.2, t, 0.25) };
}
const MANBLINK = t => ({ x: 0, y: 0, blink: bump(3.4, 3.64, t % 3.7, 0.09), oj: 0 });   // Fix 11: månen blinkar lugnt i alla andra bilder
function himlen(t) {
  // månen reagerar på stjärnfallet: stora ögon och rund mun när stjärnan lossnar, sedan ett stort leende och en liten gungning (rad 18b–19)
  const OJ = FALLA[0] + 0.3, GLAD = S('18b') + 1.0, oj = t >= OJ && t < GLAD, glad = (t >= GLAD && t < slut('19')) || (t >= RAKNA[0] - 0.25 && t < slut('17b'));
    if (!oj && !glad) MANE_LIV.rita(t >= S('12') && t < S('13') ? manensLiv(t, S('12'), M('12') + ORD.fraga12) : MANBLINK(t));
  MANEN.material.map = MANEN.material.emissiveMap = oj ? MANE_OJ : glad ? MANE_GLAD : MANE_LIV.T;
  MANEN.visible = t >= MANE_KLAR - 0.05; MANEN.scale.setScalar(1 + 0.05 * bump(MANE_KLAR - 0.05, MANE_KLAR + 0.4, t, 0.12) + 0.05 * bump(M('34') + 0.15, M('34') + 0.7, t, 0.15)
    + 0.06 * bump(OJ, OJ + 0.45, t, 0.12) + 0.05 * bump(GLAD, GLAD + 0.45, t, 0.12));
  MANEN.rotation.z = 0.1 * bump(GLAD, GLAD + 1.6, t, 0.3) * Math.sin((t - GLAD) * 6);
  // Fix 7 (Sanna 2026-12-06 1:34 "maybe moon react and dance a bit"): i 17b räknar månen med, glad, en studs och en lutning mot stjärnan på
  // varje tal, och på "Tre stjärnor!" gungar den lugnt i takt (lutar och fjädrar, inga snurrar)
  let hopp = 0, lut = 0; RAKNA.forEach((x, i) => { const b = bump(x - 0.04, x + 0.42, t, 0.1); hopp += b; lut += [-1, 1, -1][i] * b; });
  const dans = bump(DANS[0], DANS[1], t, 0.3), slag = (t - DANS[0]) * 2 * Math.PI / 1.1;
  const sy = 1 + 0.07 * hopp + 0.04 * dans * Math.abs(Math.sin(slag)), sx = 1 - 0.035 * hopp;
  MANEN.rotation.z += 0.07 * lut + 0.11 * dans * Math.sin(slag);
  MANEN.scale.set(MANEN.scale.x * sx, MANEN.scale.y * sy, 1);
  if (HALO) { HALO.visible = MANEN.visible; HALO.material.opacity = mjuk((t - MANE_KLAR + 0.05) / 0.8); }   // Fix 6: det varma skenet tänds med månen
  STJARNOR.forEach((m, i) => { const a = TANDS[i]; m.visible = t >= a - 0.02 && !(i === 2 && t >= FALLA[0]); if (!m.visible) return;   // den tredje är den som faller
    const hej = bump(M('35') + 0.1 + 0.4 * i, M('35') + 0.55 + 0.4 * i, t, 0.12);
    m.scale.setScalar(Math.max(0.01, (i ? reser((t - a) / 0.3) : 1) * (1 + 0.04 * Math.sin(t * 2.1 + i * 2)) * (1 + 0.12 * hej)));
    m.rotation.y = 0.06 * Math.sin(t * 1.3 + i); });
  SMA.forEach((m, i) => { const a = FALLA[0] + 0.3 + 2.6 * i / SMA.length, u = (t - a) / 0.35; m.visible = u > 0; if (!m.visible) return;
    m.scale.setScalar(Math.max(0.01, reser(u) * (0.75 + 0.25 * Math.sin(t * m.userData.fart + m.userData.fas)))); });
  // Fix 8 (Sanna 2026-12-06 1:38 "fade out falling star better"): stjärnan tonas mjukt bort under banans andra halva (förut krympte den på 0,4 s),
  // och svansen tonas med den och drar ihop sig 0,9 s efter
  const u = k01((t - FALLA[0]) / FALLTID), e = u * u * (3 - 2 * u) * 0.3 + u * 0.7, k = 1 - mjuk((u - 0.45) / 0.55);
  FALLSTJ.visible = t >= FALLA[0] && u < 1;
  if (FALLSTJ.visible) { FALLSTJ.position.set(FX0 + FDX * e, -0.016, FY0 + FDY * e); FALLSTJ.scale.setScalar(0.55 + 0.45 * k); FALLSTJ.material.opacity = k; FALLSTJ.rotation.z = -1.2 * e; }
  const hu = e * FL, ef = mjuk((t - FALLA[0] - 0.55 * FALLTID) / (0.45 * FALLTID + 0.9)), sv = Math.max(0, hu - SVW), sva = lerp(sv, hu, ef), len = hu - sva;
  SVANS.visible = t >= FALLA[0] && len > 0.004 && ef < 1;
  if (SVANS.visible) { const mx = FX0 + FDX / FL * (sva + len / 2), my = FY0 + FDY / FL * (sva + len / 2);
    SVANS.position.set(mx, -0.017, my); SVANS.scale.set(len / SVW, 1, 1); SVANS.material.opacity = 0.9 * (1 - ef); }
}

// ---- månskenet och spåren ----
function snon(t) {
  const k = mjuk((t - MANSKEN[0]) / (MANSKEN[1] - MANSKEN[0]));
  MANMARK.visible = k > 0 && t < STANG + 0.5; SVEP.offset.x = 0.56 - 0.62 * k;
  hemi.intensity = lerp(0.9, 1.6, k); ljus.intensity = lerp(0.35, 1.3, k);
  const r = rad(t), aktiv = { '22': 'fagel', '24': 'ekorre', '26': 'kanin', '28': 'kanin' }[r.id] || '';
  for (const [n, m] of Object.entries(SPAREN)) { m.visible = t > OPPNA + 0.8 && t < STANG + 0.3;
    m.material.opacity = aktiv && aktiv !== n ? 0.6 : 1;   // Fix 7 (Sanna 2026-12-06 0:44 "have spår i snön show from the start"): tydliga från början, förut 0,45 före rad 21
    m.material.color.set(aktiv === n ? '#FFF6D8' : '#FFFFFF'); }
  // spåren lyser upp steg för steg i gåriktningen (Fix 4, Sanna 2026-12-05 "highlight more what spår look like", "focus more on guessing")
  const STEG = { fagel: 0.1, ekorre: 0.28, kanin: 0.18 }, VAG = [['fagel', M('21') + 0.1], ['ekorre', M('21') + 0.1], ['kanin', M('21') + 0.1],
    ['fagel', M('22') + 0.1], ['fagel', GISS22 + 0.2], ['ekorre', M('24') + 0.1], ['ekorre', GISS24 + 0.2], ['kanin', M('26') + 0.2]];
  const L28 = M('28') + ORD.langa, S28 = M('28') + ORD.sma;
  SPARLJUS.rita((n, i, g) => { let k = 0;
    for (const [v, a] of VAG) if (v === n) { const d = t - a - i * STEG[n]; if (d > 0 && d < 0.8) k = Math.max(k, Math.sin(Math.PI * d / 0.8)); }   // från framkanten (grupp 0) mot gömstället
    if (n === 'kanin') k = Math.max(k, g.lang ? bump(L28 - 0.05, S28 - 0.1, t, 0.15) : bump(S28 - 0.05, S28 + 0.9, t, 0.15));
    return k; });
}
// glimtar: snön glittrar från vänster till höger, stjärnorna tänds, spåren, hej då
const SPARPUNKT = (n, u) => { const [[x0, z0], [x1, z1]] = SPAR[n]; return v3(lerp(x0, x1, u), SIDA + 0.01, lerp(z0, z1, u)); };
const GLIMTAR = [
  ...[-0.85, -0.55, -0.25, 0.05, 0.35, 0.65, 0.9].map((x, i) => [MANSKEN[0] + 0.15 * i + 0.1, () => v3(x, SIDA + 0.02, 0.15 + 0.18 * Math.sin(i * 2.1)), 70]),
  ...TANDS.map((a, i) => [a, () => STJARNOR[i].getWorldPosition(v3()), 40, 4, GNISTA]),   // Fix 4 "reduce glitter": mindre glimt; Fix 7: mindre gnistor
  ...ORD.rakna.map((x, i) => [M('17b') + x, () => STJARNOR[i].getWorldPosition(v3()), 36, 4, GNISTA]),   // varje stjärna glimtar på sitt tal (17b)
  // spåren glimtar inte längre (Fix 4): de lyser upp steg för steg i snon()
  [M('34') + 0.2, () => MANEN.getWorldPosition(v3()), 120],
];
// klistermärkena 1, 2, 3 vid stjärnorna (rad 15–17)
function siffror(t) {
  let h = ''; const R = M('17b');
  TANDS.forEach((_, i) => [[i ? TANDS[i] + 0.05 : S('15') + 0.3, slut('17') - 0.2], [R + ORD.rakna[i], slut('17b') - 0.2]].forEach(([t0, t1]) => {   // igen i 17b, på "en", "två", "tre"
    if (t < t0 - 0.4 || t > t1 + 0.4) return;
    const p = STJARNOR[i].getWorldPosition(v3()), [x, y] = skarm(p.clone().add(v3(0, -0.14, 0))), [y1, y2] = [skarm(p.clone().add(v3(0, -0.09, 0)))[1], skarm(p.clone().add(v3(0, -0.19, 0)))[1]];
    h += klistermarke(t, { x, y, d: Math.max(84, Math.abs(y1 - y2)), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }));
  return h;
}

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t);
  for (const k of ORDNING) stall(k, FALL.e(k, t));
  himlen(t); snon(t); statister(t);
  // stående kaninen: kortet syns från öronen (rad 07) tills den har lagt sig
  const [x, y, z] = kaninPos(t), lagd = ligg(t);
  kanin.position.set(x, FIG.y, z); vik(FIG, FALL.e(FIG, t, 1)); kanin.position.y += y - (t < S('08') + 1 ? sank(t) : 0);
  kanin.visible = t >= ORON[0] && lagd < 0.5 && !(t >= S('22') && t < S('26'));   // polish: spårens, stenens och trädets bilder utan kaninens tass i kanten (rad 26 börjar med klipp)
  const tipp = k01((t - LAGG[0]) / (LAGG[1] - LAGG[0]));   // tippar över mot huvudets sida (vänster) i en liten båge
  kanin.rotation.z = 0.55 * tipp * tipp; kanin.position.y += 0.025 * Math.sin(Math.PI * tipp);
  if (kanin.visible) { const [f, p] = kaninen(t); L.rita(G, f, p); await FIG.textur(t); }
  ljusboll(t);
  kanin.material.transparent = true; kanin.material.opacity = 1 - lagd;
  tacket(t);
  for (const m of [BOET, BOFRAM]) m.visible = t >= BO_KLAR - 0.05;
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + siffror(t);
  for (const [t0, p, r, n, st] of GLIMTAR) ov += glimt(t, t0, p(), r, n, st);
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: radernas vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
const SIKTE = [[125.59, 0.48, 2.6], [134.26, 0.48, 2.6], [134.49, 0.72, 1.6], [138.14, 0.72, 1.6], [139.74, 0.6, 2], [147.72, 0.56, 2], [147.95, 0.3, 1.6], [150.7, 0.3, 1.6], [152.37, 0.37, 2], [160.91, 0.38, 2], [161.14, 0.63, 2], [172.59, 0.61, 2]];
(await import('/produktion/three-rum/popupbok/uppslag.js')).markUt(scen, MW, MD, ['#CBDAF5', '#EEF4FE', '#9DB4E3']);
const KAM = kamera(cam, U.VY, { sikte: SIKTE, fovGlid: true, blur: n => /spar-/.test(n) ? 0.001 : /nara|stubbe/.test(n) ? 0.008 : /halv|ansats|ligg|tacke|hejda|sten|trad/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '23': [0, 0.9], '25': [0, 0.9], '03': [0, 1.6], '06': [0.3, 1.3], '10': [0, 1.0], '11': [0, 1.0], '20': [0, 1.2], '33': [0, 1.2], '15b': [0, 1.0] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy, pl = PLATS[r.st.plats] || PLATS.stubbe, g = v3(pl[0], SIDA, pl[1]), key = namn + (KAM.VY[namn].length ? r.st.plats : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in'; continue; }
  if (r.id === '02') continue;
  if (r.id === '38') { KAM.slutet(r.s, U.insida); continue; }
  if (r.id === '08') { glid(FRAM[1] - 0.1, 1.1, 'halv', g); forra = 'halv' + r.st.plats; continue; }   // följer kaninen när den skuttat fram (stubbens vy från rad 07)
  if (r.id === '22' || r.id === '24') { vy(r.s, namn, g); glid(M(r.id) + LN(N(r.id)) + 0.1, 1.4, namn + '-gom', g); forra = namn + '-gom'; continue; }   // Fix 4: närbild på spåren, sedan följer kameran dem till gömstället
  // Fix 6 (Visa, vänta, säg: "kameran står still i halvbild under laddningen och glider ut med hoppet"): ansatsen i halvbild, ut till 'hopp'
  // med hoppet, så att stjärnan tänds på "blink" med luft över; efter rad 16 glider kameran in igen, och in till jublet efter stjärna 3
  if (['16', '17', '18'].includes(r.id)) { const A = 'ansats' + r.st.plats;
    if (forra !== A) vy(r.s, 'ansats', g);
    glid(r.s + ANSATS - 0.1, 0.9, 'hopp', g); forra = 'hopp' + r.st.plats;
    if (r.id === '16') { glid(slut('16') - 1.0, 1.0, 'ansats', g); forra = A; }
    if (r.id === '17') { glid(r.s + ANSATS + LN(N('17')) - 0.2, 0.8, 'ansats', g); forra = A; }
    continue; }
  if (r.id === '29') { vy(r.s, 'halv', v3(PLATS.stubbe[0], SIDA, PLATS.stubbe[1])); vy(LAGG[1], namn, g); forra = key; continue; }   // klipp i landningen (Sanna 2026-12-05 "improve transition to laying down")
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet: kaninens ljud 3 dB under Malin (064:s mätningar), resten som i bokavsnitten ----
const KANIN_M = { 'gullig-2': -11.6, 'gullig-3': -12.6, 'gullig-5': -14.7, 'gullig-7': -11.0, 'hej-4': -9.0, 'hejda-2': -10.0, 'hejda-3': -9.7, 'ny-brr-1': -15.6, 'ny-fniss-1': -14.7, 'ny-fniss-2': -13.4, 'ny-fortjust-1': -12.0, 'ny-fortjust-2': -11.0, 'ny-fragande-1': -9.5, 'ny-fragande-2': -10.2, 'ny-hej-2': -11.6, 'ny-ja-1': -8.6, 'ny-jippi-1': -9.8, 'ny-jippi-2': -10.6, 'ny-mmm-1': -7.4, 'tack-1': -14.6 };
if (DE) Object.assign(KANIN_M, { 'ny-hej-2': -7.1, 'hej-4': -8.0, 'hejda-2': -8.8 });   // tyska tagningarna (kanin-ny-de/, kanin-gullig-de/, DE_FIL), ebur128 M 2026-12-15
const kaninVol = f => { const m = KANIN_M[f.match(/kanin-([\w-]+?)(\.m4a)?$/)[1]]; return m == null ? 1.2 : Math.min(3, 10 ** ((-6.4 - 3 - m) / 20)); };
const VOL = f => /kanin-/.test(f) ? kaninVol(f) : /(glitter|tindra|glimt|maansken)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /stjarnfall/.test(f) ? 0.8 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
