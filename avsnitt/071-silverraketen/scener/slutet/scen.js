// 071 Silverracet: sista refrängen, samlingen, tagningens extra slinga och silverspåret hem. Sångtid 106,0–161,0 (plan-silverracet.md).
// Båda raketerna hela vägen (hundens bredvid kattens). Förra sångens version: aldre/scen-silver-till-manen.js.
// Ordens tider (2026-12-03): whisper med texten som prompt i korta fönster, låsta mot takten (84,146 + n × 0,55928, 107,3 slag/min), ±0,3 s:
//   "Siiil-ver, siiil-ver" 106,0 · 110,45, "glittrar" 112,67, "Upp till månen" 117,15, "åka" 120,5, "Hej, hej, månen!" 121,65, "Här kommer vi" 124,5–126,6
//   samlingen ett takt var: raket 127,21 · sked 129,45 · mynt 131,69 · medalj 133,92 (ekot ca 1,1 s efter)
//   "Silver, silver, glittrar så!" ×2 137,28 · 139,52, mynt 141,75 · mynt 143,99 · medalj 146,23, "medalj, aj, aj" 148,46–149,9, "Silver glittrar så" 150,7–152,4
//   "Hej då, månen!" 153,0, "(Hej då!)" 158,0, "Nu åker vi hem igen!" 159,1–161,0
// Refrängen och hej då/hem är förra sångens finjusterade rörelser, omräknade med KARTA1/KARTA2 (ny sångtid → den gamla klockan NU).
// Samlingen och slingan är skrivna i den nya sångtiden. Kontrollerad i örat: nej.
const T0 = 106.0, T1 = 161.0;
// ENSAM (Sanna 2026-12-03: katten vann racet och fick medaljen, hunden flög hem): bara silverraketen; hunden väntar hemma med ugglan (10a).
const ENSAM = true;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

// --- den gamla klockan (förra sången) i refrängen och i hej då/hem --------------------------------------------------------------
const GLITTRAR_A = 121.5, MANEN_B = 124.7, HAR_C = 130.7, HEJDA = 149.75, BYTE = 163.0;
const KARTA1 = [[106.0, 119.4], [109.9, 120.63], [112.67, 121.5], [117.15, 123.2], [118.25, 124.7], [120.5, 125.2], [121.65, 127.69], [124.5, 130.7], [126.6, 133.21]];
const KARTA2 = [[152.94, 149.77], [155.0, 153.34], [156.1, 154.44], [157.9, 155.84], [161.0, 159.2]]   // feedback 2:46 (Sanna 2026-12-03): nedfärden slutar i himlen, landningen tar vid (inget svep åt vänster, inget silverspår);
const kartlagg = (K, t, a, b) => { for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][a] || i === K.length - 2) { const [p, q] = [K[i], K[i + 1]]; return p[b] + (t - p[a]) * (q[b] - p[b]) / (q[a] - p[a]); } };
const ID1 = [['09a', 119.4], ['09a2', 120.63], ['09a', 121.5], ['09b', 123.2], ['09c', 127.69]];   // gamla klockan
const ID2 = [['09h', 149.77], ['10a', 155.84], ['10a2', 162.2]];   // gamla klockan. QA 2026-12-03 21:28: närbilden 09hN (153,34–154,44, två korta klipp med raketen avkapad nertill) är nu en mjuk inåkning i 09h
// --- den nya sångtiden: samlingen och slingan ---------------------------------------------------------------------------------------
const IDN = [['09d', 126.95], ['09dN', 127.95], ['09d', 128.95], ['09dN', 134.7], ['09d', 135.8], ['09g', 137.28], ['09r', 141.6], ['09rN', 148.3], ['09g2', 150.0]];
const G1 = 138.2, G2 = 140.5, G3 = 151.0, FRYS = 152.2;   // "glittrar" i slingan, frysningen på "så"

// --- raketen i världen (remsan: kobolt y > −1500, molnbandet ca −1700, djupblått −3100…−1900, rymd över −3400) -------------------
const H = RAKET.h, MITT = s => (RAKET.fot - RAKET.mitt[1]) * s;
const ram = (typ, x, fot, kropp, tx = 0.5) => { const [z, cx, cy] = utsnitt(typ, { x: 960, golv: 700, kropp }, tx); return [z, cx - 960 + x, cy - 700 + fot]; };
const fotA = t => -1950 - 1450 * sm((t - 119.0) / 4.6);
const fotB = t => -3150 - 300 * (t - 123.2);
const YS = -4300;
// 09a och 09a2 (sångtid S; i den nya sången 120,2–127,0): raketen svänger ut i en mjuk båge åt vänster på "Supersnabba silver raket!" (filmen 2:10)
// och en mindre åt höger på "Upp, upp, upp" och ritar silverregnbågen efter sig (Sanna 2026-12-03, feedback 2:10). Bågen ligger kvar i världen,
// glider ner ur bild och tonas bort före 09b (117,15). Närbilden 09a2 emellan följer fönstret, så spåret syns bara i 09a.
const BAGAR = [[106.0, 109.9, -260], [112.67, 116.9, 170]];
const bageDx = S => BAGAR.reduce((h, [a, b, dx]) => h + dx * Math.sin(Math.PI * sm((S - a) / (b - a))), 0);
function raketA(S) { const N = kartlagg(KARTA1, S, 0, 1), d = 0.05, vx = (bageDx(S + d) - bageDx(S - d)) / (2 * d), vy = (fotA(kartlagg(KARTA1, S + d, 0, 1)) - fotA(kartlagg(KARTA1, S - d, 0, 1))) / (2 * d);
  const luta = Math.max(-12, Math.min(12, 0.4 * Math.atan2(vx, -vy) * 180 / Math.PI));   // lutar lugnt in i svängen
  return [960 - (ENSAM ? 0 : 0.61 * RAKET.w * 1.05) + 30 * Math.sin((N - 119) * 0.8) + bageDx(S), fotA(N), 6 + 2 * Math.sin((N - 119) * 1.1) + luta]; }
// bågen: munstyckets väg 106,0–115,0, smal ur munstycket och i den äldsta änden; hela tonas bort 115,4–116,9
const REGN_IN = 106.0, REGN_UT = 115.0, DRIFT = 260;   // världens px per S-sekund
function regnbage(S, RS) { if (S < REGN_IN || S > 116.95) return ''; const P = [];
  for (let s = Math.min(S, REGN_UT); s >= REGN_IN; s -= 1 / 30) { const [x, y, v] = raketA(s), a = v * Math.PI / 180, dy = (RAKET.munstycke[1] - RAKET.fot) * RS;
    const w = sm((Math.min(S, REGN_UT) - s) / 0.45) * sm((s - REGN_IN) / 0.5);   // växer ur munstycket, smal i båda ändarna
    P.push([x - dy * Math.sin(a), y + dy * Math.cos(a) + DRIFT * (S - s), w]); }   // glider bakåt (nedåt) som fartstrecken
  return regnbagsspar(P, 1 - sm((S - 115.4) / 1.5)); }

let F, R, RH, CUR_ID = '', SIST_LAGA = 0, HVINK = null, S_NU = 0;
// feedback 2:17 (Sanna 2026-12-03 "sometimes a bit of shine to silver things"): ibland ett lugnt skimmer, saker turas om var 4,2 s (S-tid):
// glanssvepet över raketen (fas 0), glimten i halsbandet (1,4), en gnista som glider längs planetens ring (2,8). Aldrig två samtidigt, inget blinkar.
const SKIM = 4.2, skim = fas => { const u = (((S_NU - 121.0 - fas) % SKIM) + SKIM) % SKIM; return u; };
const glansS = (r, u, t) => { const p = skim(0) / 1.0; glans(r, u > 0 && u < 1 ? u : p, t);
  const g = bump(0.55, 1.5, p); if (g > 0 && t !== undefined) r.glimt.insertAdjacentHTML('beforeend', silverGnista(470, 225, 48 * g, 40 * S_NU)); };   // efter svepet en glimt vid nosen
const ringGlimt = (x, y, r) => { const u = skim(2.8) / 1.3; if (u >= 1) return ''; const a = Math.PI * (1.15 - 1.3 * sm(u)), rx = r * 1.75 * 0.9, ry = r * 0.38 * 0.9, v = -14 * Math.PI / 180,
  px = rx * Math.cos(a), py = ry * Math.sin(a); return silverGnista(x + px * Math.cos(v) - py * Math.sin(v), y + px * Math.sin(v) + py * Math.cos(v), r * 0.16 * Math.sin(Math.PI * u), 40 * S_NU); };
// hundens raket bredvid kattens: samma lutning och skala, OFF raketbredder åt sidan och rakethöjder ner (minus: till vänster), gungar lite för sig
const OFF = { '09a': [1.22, 0.03], '09a2': [1.22, 0.03], '09b': [1.24, 0.05], '09c': [-1.15, 0.04], '09h': [1.2, 0.03], '09hN': [1.2, 0.03], '10a': [1.2, 0.04], '10a2': [1.2, 0.04] };
const stallR = (x, y, v, s) => { stallRaket(R, x, y, v, s); if (ENSAM) return;
  const [ox, oy] = OFF[CUR_ID] || [1.2, 0.04], a = v * Math.PI / 180, dx = ox * RAKET.w * s, dy = oy * RAKET.h * s;
  stallRaket(RH, x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a) + 5 * s * Math.sin(NU * 1.3 + 1), v + 1.5 * Math.sin(NU * 1.1 + 2), s); };

// --- figurerna i fönstren: medaljerna på (kullen/saker.js medaljPa), ingen ring längre ------------------------------------------
const medaljer = () => { medaljPa(F.katt, 4 * Math.sin(NU * 3.4), 0.8 * bump(0, 1.0, skim(1.4))); if (!ENSAM) medaljPa(F.hund, 4 * Math.sin(NU * 3.4 + 1)); };
const katt = (f, p = {}, l = liv(0.6), lyft = 0, dx = 0) => { const L = F.katt.L; stallKatt(F.katt, lyft, dx); F.katt.rita(f, pos(L, p, l), false); };
// vinken i fönstret, som resan 04d: kroppen lutar åt vänster, högerarmen vinkar bredvid huvudet bakom kroppen; hunden vinkar samtidigt (se hund)
function vinkKatt(f, a, b, extra = {}) {
  HVINK = [a + 0.2, b];
  const L = F.katt.L, k = puls(a, a + 0.4, b, b + 0.4, NU), w = 2 * Math.PI * 1.25 * (NU - a - 0.35), s = NU < a + 0.35 ? 0 : Math.sin(w) * del(a + 0.35, a + 0.6, NU);
  let P = pos(L, { rikt: 0.3, upp: 0.2, ...extra }, liv(0.6));
  P = { ...P, armar: [P.armar[0], lerp(P.armar[1], 82 + 16 * s + 40.8, k)], fram: [P.fram?.[0] || 0, 0], luta: (P.luta || 0) + k * (-9 + 1.5 * s) };
  stallKatt(F.katt, -14 * k, -22 * k); F.katt.rita(f, P, false);
}
// hunden i sitt fönster i refrängen och i hej då/hem: glad, tittar mot katten, jublar på "glittrar", vinkar när katten vinkar (spegelvänt, som refräng 2)
function hund(id) {
  const L = F.hund.L, sida = (OFF[id] || [1])[0] > 0 ? 1 : -1, jubel = puls(GLITTRAR_A - 0.05, GLITTRAR_A + 0.25, 122.6, 123.0, NU);
  let P = pos(L, { rikt: -0.3 * sida, upp: 0.3, armar: [8 + 60 * jubel, 8 + 60 * jubel] }, liv(0.7)), vk = 0;
  if (HVINK) { const [a, b] = HVINK; vk = puls(a, a + 0.4, b, b + 0.4, NU); const s = NU < a + 0.35 ? 0 : Math.sin(2 * Math.PI * 1.25 * (NU - a - 0.35)) * del(a + 0.35, a + 0.6, NU);
    P = { ...P, armar: [lerp(P.armar[0], 82 + 16 * s + 40.8, vk), P.armar[1]], luta: (P.luta || 0) + vk * (9 - 1.5 * s) }; }
  stallKatt(F.hund, -14 * vk, 22 * vk); F.hund.rita({ ...ans(L, 'glad', 'jatteglad', Math.max(0.5, jubel)), titt: [-8 * sida, -3] }, P, false);
}
// fartstreck (vita kritstreck i världen bredvid raketen, tonar in och ut), som resan
function fartstreck(mx, my, s, k, v) { let h = ''; if (k <= 0) return h;
  for (let i = 0; i < 14; i++) { const sida = i % 2 ? 1 : -1, dx = sida * (330 + 420 * slump(i * 1.9)) * s, fas = ((slump(i * 3.7) * 1800 + v * NU) % 1800) / 1800, y0 = my - 850 + fas * 1800, l = 240 + 300 * slump(i * 5.3), tona = Math.sin(Math.PI * fas);
    const x = mx + dx, w = 2 + 1.3 * slump(i);   // tunna (en tredjedel), spetsiga mjuka ändar, lite svagare (Sanna 2026-12-02: "avoid thick speed lines")
    h += `<path d="M${f1(x)} ${f1(y0)}Q${f1(x + 2 * w)} ${f1(y0 + l / 2)} ${f1(x)} ${f1(y0 + l)}Q${f1(x - 2 * w)} ${f1(y0 + l / 2)} ${f1(x)} ${f1(y0)}Z" fill="#fff" opacity="${f1(0.55 * k * tona)}"/>`; }
  return h; }
// glitterregnet i bild: n prickar och stjärnor som singlar ner; t = tiden (frysningen ger samma t), st = storlek
function regn(t, t0, n, o, st = 1, fart = 1) { if (o <= 0.01) return ''; let h = '';
  for (let i = 0; i < n; i++) { const sp = (70 + 80 * slump(i + 3)) * fart, x = 40 + 1840 * slump(i * 1.7) + 22 * Math.sin(t * 1.1 + i), y = (slump(i * 2.3) * 1240 + sp * (t - t0)) % 1240 - 80, stor = slump(i * 5.1) > 0.65;
    h += stor ? silverGnista(x, y, (14 + 12 * slump(i * 9.3)) * st, 15 * Math.sin(t + i)) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((5 + 5 * slump(i * 4.4)) * st)}" fill="${slump(i * 6.1) > 0.5 ? '#fff' : '#DDE3EC'}"/>`; }
  return `<g opacity="${f1(0.7 * o)}">${h}</g>`; }   // lägre ljus: regnet 70 %
const gnistorRunt = (mx, my, s, t0) => [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(mx + a * 300 * s, my + b * 420 * s, 18 * s * bump(t0 + d, t0 + d + 0.9, NU), 20 * (NU - t0))).join('');
const lagaUr = (len, v, r0 = R) => { if (r0 === R) SIST_LAGA = len; const nz = r0.tillVarld(RAKET.munstycke); return laga(nz[0], nz[1] - 6, v, len, NU); };   // hundens låga får samma längd (se seek)

// --- 09b: ringen av silverstjärnor (D5): kommer långt ovanifrån på "Upp till månen" och växer, raketen flyger igenom på "åka" (125,2),
// sedan glider ringen ner förbi kameran och stjärnorna sveper ut förbi bildkanterna 125,6–126,2 (ingen försvinner i bild).
// Räknas i skärmens px och läggs i världen genom kameran K, så att bakre halvan går bakom raketen och främre framför.
const GENOM = 125.2, RING_UT = 126.25;
function stjarnring(t, K, mid) {
  if (t < 123.3 || t > RING_UT) return ['', ''];
  const u = sm((t - 123.3) / (GENOM - 123.3)), v = Math.pow(kl((t - GENOM) / (RING_UT - GENOM)), 1.5);
  const cy = t < GENOM ? lerp(-320, mid, u) : lerp(mid, 1950, v), rx = t < GENOM ? lerp(260, 600, u) : lerp(600, 1900, v), ry = 0.3 * rx;
  const r = t < GENOM ? lerp(55, 100, u) : lerp(100, 210, v), n = 8, W = (x, y) => [K.cx + (x - 960) / K.z, K.cy + (y - 540) / K.z];
  const band = (a0, a1) => { const [x0, y0] = W(960 + rx * Math.cos(a0), cy + ry * Math.sin(a0)), [x1, y1] = W(960 + rx * Math.cos(a1), cy + ry * Math.sin(a1));
    return `<path d="M${f1(x0)} ${f1(y0)} A${f1(rx / K.z)} ${f1(ry / K.z)} 0 0 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="#DDE3EC" stroke-width="${f1(0.28 * r / K.z)}" stroke-linecap="round" opacity="0.35"/>`; };
  let bak = band(Math.PI, 2 * Math.PI), fram = band(0, Math.PI);
  for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n + 0.35 * (t - 123), [x, y] = W(960 + rx * Math.cos(a), cy + ry * Math.sin(a)), rr = r * (0.85 + 0.15 * Math.sin(a)) * (1 + 0.08 * Math.sin(t * 3 + i)) / K.z;
    const h = silverGnista(x, y, rr, 20 * t + i * 30); if (Math.sin(a) < 0) bak += h; else fram += h; }
  return [bak, fram];
}

// --- samlingen (126,6–137,3): båda raketerna till vänster, märket stort i mitten, raden överst till höger ---------------------------
// Märket slås upp på ordet, sväller lite på ekot och flyger upp i raden innan nästa ord (en takt var). Efter "Silverraket" och "Silvermedalj"
// ett klipp (1 s) till båda fönstren: förvånade ansikten. [namn, ordet, ekot, flyger, radens x, bild, hb, tilt]
const SAML_RS = 0.62, SAML_CY = YS - 200, FOT_K = ENSAM ? [380, 1015] : [250, 1015], FOT_H = [660, 1015];   // ensam: silverraketen lite in från kanten, månen uppe till höger om den
const WS = ([sx, sy]) => [sx, sy + SAML_CY - 540];   // skärm → värld (kameran står på z 1, (960, SAML_CY))
const MX = 960, MY = 560, RAD_Y = 170, RAD_MITT = 960;   // märkena i mitten, raden mitt överst (Sanna 2026-12-03 2:32 "stickers center no planet or rocket with cat"); förut 1240/520 och raden till höger   // tre märken (995 · 1225 · 1455), raden har samma mitt som förut
const SAML = [['raket', 127.21, 128.3, 128.95, 700, '/avsnitt/071-silverraketen/lager/marke-raket.png', RAKET.h / RAKET.w, -4], ['smycken', 129.45, 130.55, 130.95, 960, MEDALJ_BILD, 1, -5],
  ['aliens', 131.69, 132.8, 133.2, 1220, ALIEN_BILD, 1, 4]];
// feedback 2:37 (Sanna 2026-12-03 "raket is mentioned twice"): tre märken; på "Supersnabba silver raket!" (133,92) hoppar raketmärket igen och glittrar
const OM_RAKET = 133.92, ORDEN = [...SAML.map(m => m[1]), OM_RAKET];
// Supersnabba Silver Raket (2026-12-03): samlingen följer sången – "Silver raket!", "Silver smycken!", "Silver aliens!", "Supersnabba silver raket!"
// (förut raket, sked, mynt, medalj); den sista raketen lutar åt andra hållet. STUDS och AJ hör till slingan, som den nya sången inte har.
const STUDS = { mynt: [141.75, 143.99], medalj: [146.23] }, AJ = [148.46, 149.3, 149.9];   // slingan: märkena studsar på sina ord, medaljen "aj, aj"
const markePos = ([, t0, eko, fly, X], t) => { const k = sm((t - fly) / 0.55), p = 1 + 0.07 * bump(eko, eko + 0.45, t);
  return { x: lerp(MX, X, k), y: lerp(MY, RAD_Y, k), d: lerp(440, 185, Math.min(1, 1.5 * k)) * p, k }; };
// rad 0…1: raden växer (slingan); nara: raden stor över hela bilden (09r)
// samlingen 126,95–137,2 i gamla klockan (QA 2026-12-03 21:28, 2:24–2:43 stod nästan stilla i 19 s): en långsam inåkning (1 → 1,06) och ett mjukt svaj i sidled
const samlKam = () => { const u = NU - 126.95; kamera(1 + 0.06 * sm(u / 10.25), 960 + 22 * Math.sin(u * 0.7), SAML_CY + 12 * Math.sin(u * 0.5)); };
function marken(t, { rad = 0, nara = false, glitter = -1, hopp = 0 } = {}) { let h = '';
  SAML.forEach((m, i) => { const p = markePos(m, t), q = t - m[1];
    if (p.k >= 1 && rad > 0) { p.d = lerp(p.d, 320, rad); p.y = lerp(p.y, 540, rad); p.x = lerp(p.x, 960 + (m[4] - RAD_MITT) * 1.45, rad); }   // raden glider ner till mitten och växer (2026-12-03 2:32)
    if (nara) { p.x = 960 + (m[4] - RAD_MITT) * 2.05; p.y = 560; p.d = 380; }
    let tilt = m[7], dy = 0, sq = 1;
    for (const s0 of STUDS[m[0]] || []) { const u = t - s0; if (u > -0.05 && u < 0.6) { dy -= 90 * Math.sin(Math.PI * kl(u / 0.45)) * (u < 0.45 ? 1 : 0); sq *= 1 + 0.08 * Math.exp(-u * 8) * Math.sin(u * 30); } }
    if (m[0] === 'raket') { const u = t - OM_RAKET; sq *= 1 + 0.3 * bump(OM_RAKET - 0.05, OM_RAKET + 1.1, t); dy += 45 * (u > 0 && u < 0.6 ? Math.sin(Math.PI * u / 0.6) : 0); tilt += 10 * (u > 0 && u < 0.9 ? Math.exp(-u * 4) * Math.sin(u * 14) : 0); }   // omtaget: sväller, hoppar och vickar
    if (m[0] === 'medalj') for (const a of AJ) { const u = t - a; if (u > 0 && u < 0.6) tilt += 14 * Math.exp(-u * 5) * Math.sin(u * 22); }   // "aj!": medaljen vickar till
    const fall = q < 0 && q > -0.18 ? -300 * (1 - Math.pow(1 + q / 0.18, 2)) : 0;
    h += klistermarke(t, { skiva: '#4C6FE0', linje: '#FFF8E0', x: p.x, y: p.y + fall + dy - hopp * (1 + 0.3 * (i % 2)), d: p.d * sq, t0: m[1], bild: m[5], hb: m[6], tilt });
    const gl = Math.max(bump(m[1] + 0.02, m[1] + 0.75, t), bump(m[3] - 0.05, m[3] + 0.7, t), glitter > 0 ? bump(glitter + 0.12 * i, glitter + 0.12 * i + 1.1, t) : 0, ...(STUDS[m[0]] || []).map(s0 => bump(s0 + 0.2, s0 + 0.9, t)), m[0] === 'raket' ? bump(OM_RAKET + 0.1, OM_RAKET + 1.2, t) : 0);
    if (gl > 0 && t > m[1]) h += [[-1, -0.9], [1, -0.6], [0.8, 1], [-0.9, 0.8]].map(([a, b], j) => silverGnista(p.x + a * (p.d / 2 + 14), p.y + dy - hopp + b * (p.d / 2 + 6), (nara ? 26 : 14) * gl, 30 * t + j * 40)).join(''); });
  return h; }
// glittret som samlas mitt i bild före "Silverraket" (126,6–127,21) och poppar till märket
const GLITTER_IN = 126.6, ORD1 = SAML[0][1];
function glitterSamlas(t) { if (t < GLITTER_IN || t > ORD1 + 0.35) return ''; let h = '';
  const k = sm((t - GLITTER_IN) / (ORD1 - GLITTER_IN)), pop = sm((t - ORD1) / 0.35), tona = sm((t - GLITTER_IN) / 0.25) * (1 - pop);
  for (let i = 0; i < 9; i++) { const a = i * 40 + 260 * (t - GLITTER_IN) * (1 + 0.15 * (i % 3)), rr = lerp(300 + 40 * (i % 2), 130, k) + 220 * pop, rad = a * Math.PI / 180;
    h += silverGnista(MX + rr * Math.cos(rad), MY + 0.8 * rr * Math.sin(rad), (16 + 14 * k + 5 * Math.sin(t * 6 + i)) * tona, 60 * t + i * 30); }
  return h; }
// katten och hunden i fönstren i samlingen och slingan: upp mot märket, förvånade när det landar, glada efteråt; hopp: jublar
function samlingFig(narbild, jubel = 0, skratt = 0) {
  const senaste = ORDEN.filter(o => o - 0.15 <= NU).at(-1), q = senaste ? NU - senaste : 99;
  const fore = NU >= GLITTER_IN && NU < ORD1 ? sm((NU - GLITTER_IN) / 0.3) : 0;
  const ov = jubel || skratt ? 0 : narbild ? 1 : Math.max(fore, puls(-0.15, 0.1, 0.9, 1.3, q));
  for (const [fig, n] of ENSAM ? [[F.katt, 0]] : [[F.katt, 0], [F.hund, 1]]) { const L = fig.L;
    let f = ans(L, ov > 0.5 ? 'forvanad' : 'glad', ov > 0.5 ? 'forvanad' : 'jatteglad', ov > 0.5 ? 1 : Math.max(jubel, senaste ? 1 : 0));
    if (skratt) f = kawaii(ans(L, 'jatteglad', 'jatteglad', 1), skratt);
    const blick = NU >= 141.6 && NU < 148.3 ? [0, -10] : [n ? 7 : 11, -9];
    stallKatt(fig); fig.rita({ ...f, titt: blick }, pos(L, { rikt: n ? 0.25 : 0.45, upp: 0.6 + 0.3 * ov, armar: [8 + 30 * ov + 60 * jubel, 8 + 30 * ov + 60 * jubel] }, liv(0.6 + 0.1 * n)), false); }
}
// båda raketerna på sina platser i samlingen och slingan; lyft: hopp (skärmens px)
function samlingRaketer(lyft = [0, 0], v = 0) {
  const [kx, ky] = WS([FOT_K[0], FOT_K[1] + 6 * Math.sin(NU * 1.4) - lyft[0]]), [hx, hy] = WS([FOT_H[0], FOT_H[1] + 6 * Math.sin(NU * 1.4 + 1) - lyft[1]]);
  stallRaket(R, kx, ky, 3 + v, SAML_RS); if (ENSAM) return lagaUr(40 + 0.8 * lyft[0], 3 + v); stallRaket(RH, hx, hy, -2 - v, SAML_RS);
  return lagaUr(40 + 0.8 * Math.max(...lyft), 3 + v) + lagaUr(40 + 0.8 * Math.max(...lyft), -2 - v, RH); }
const SAML_MANE = (le = 1.2, blink = 0) => { const [ex, ey] = WS(ENSAM ? [640, 340] : [455, 215]), py = ey + 5 * Math.sin(NU * 1.2); return planet(ex, py, 90, { rot: 6 * Math.sin(NU * 0.9), le, blink, titt: [10, 8] }) + ringGlimt(ex, py, 90); };
const tvaFonster = (z) => { const vf = R.tillVarld(RAKET.fonster), vh = ENSAM ? vf : RH.tillVarld(RAKET.fonster); return kamera(z, (vf[0] + vh[0]) / 2, (vf[1] + vh[1]) / 2 + 40); };

function bildNy(id) {
  let mane = '', rok = '', gn = '', regnH = '', over = '';
  if (id === '09d' || id === '09dN') {   // samlingen: bara märkena mitt i bild mot stjärnhimlen, ingen planet och ingen raket (Sanna 2026-12-03 2:32).
    // 09dN (förut klippen till kattens fönster) är samma bild här; filmen klipper in katten som dansar inne i raketen (../cockpit-dans, film/satt-ihop.sh).
    // Sanna 2026-12-03 15:10, 2:22 "looks too jagged and short clips": samlingen är en lugn bild utan zoomknyckar och utan inklippta dansbitar
    // (dansen ligger i stället i 09a2, 2:12), och den börjar 126,95 i stället för 126,6 så att ingen tom stjärnhimmel syns efter 09c.
    samlKam(); $('raket').style.display = 'none';
    over = glitterSamlas(NU) + marken(NU, { rad: sm((NU - SAML[2][3] - 0.6) / 0.6) });   // när alla tre sitter i raden: raden till mitten
  } else if (id === '09g' || id === '09g2') {   // slingan i samlingens utsnitt: raden växer, små hopp på "glittrar"; 09g2: ett stort hopp och frysning på "så"
    if (id === '09g') samlKam(); else kamera(1, 960, SAML_CY);
    const litet = Math.max(...[G1, G2, G3].map(g => bump(g - 0.05, g + 0.4, NU))), stort = id === '09g2' ? sm((NU - 151.75) / 0.45) : 0;
    const l = 40 * litet + 150 * stort, lyft = [l, 40 * Math.max(...[G1, G2, G3].map(g => bump(g + 0.07, g + 0.52, NU))) + 150 * sm((NU - 151.85) / 0.45) * (id === '09g2')];
    mane = SAML_MANE(1.4);
    rok = samlingRaketer(lyft, 4 * stort); glansS(R, (NU - (id === '09g' ? G1 : G3) + 0.2) / 0.9, NU); glans(RH, (NU - (id === '09g' ? G1 : G3) + 0.05) / 0.9, NU);
    const jubel = Math.max(...[G1, G2, G3].map(g => puls(g - 0.1, g + 0.2, g + 0.9, g + 1.2, NU)), stort);
    { const nu = NU; if (stort > 0) NU = Math.min(NU, 151.7); samlingFig(false, jubel); NU = nu; }   // ingen blinkning i hoppet och frysningen
    over = marken(NU, { rad: sm((NU - 137.28) / 0.6), glitter: id === '09g' ? G1 : G3, hopp: 14 * stort });
    regnH = regn(NU, id === '09g' ? G1 : G3, 20, del(id === '09g' ? G1 : G3, (id === '09g' ? G1 : G3) + 0.5, NU), 1.2);
  } else if (id === '09r') {   // närbild på raden: myntet studsar på "Silvermynt!" två gånger, medaljen på "Silvermedalj!", vickar på "aj, aj"
    const [cx, cy] = WS([1500, RAD_Y - 60]); kamera(lerp(2.05, 2.15, sm((NU - 141.6) / 6.7)), cx, cy);   // bara himmel bakom raden (inga raketkanter i bild)
    over = marken(NU, { nara: true });
    regnH = regn(NU, 141.6, 10, 0.6, 1.0, 0.6);
  } else {   // 09rN: båda fönstren, de skrattar åt "aj, aj"
    rok = samlingRaketer(); glansS(R, -1, NU); glans(RH, -1, NU); tvaFonster(2.0); samlingFig(false, 0, puls(148.35, 148.6, 149.7, 150.0, NU));
  }
  medaljer();
  $('mane').innerHTML = mane; $('rok').innerHTML = rok; $('gnistor').innerHTML = gn; $('regn').innerHTML = regnH; $('over').innerHTML = over;
  $('ringbak').innerHTML = ''; $('ringfram').innerHTML = ''; $('spar').innerHTML = '';
}

// --- kameran per bild i refrängen och hej då/hem (gamla klockan NU) ------------------------------------------------------------------
function bild(id) {
  let mane = '', rok = '', gn = '', regnH = '', over = '', ringB = '', ringF = '', spar = '';
  const glad = (k) => ans(F.katt.L, 'glad', 'jatteglad', k);
  const naraFonster = (RS, x, fot, k = 1.25) => { const fy = fot - (RAKET.fot - RAKET.fonster[1] - RAKET.fonsterR) * RS, [z, cx, cy] = ram('halv', x + (RAKET.fonster[0] - RAKET.mitt[0]) * RS, fy, 2 * RAKET.fonsterR * RS * k); return kamera(z, cx, cy); };
  if (id === '09a') {   // hela resan, närmast och snabbast: kobolt → molnbandet → djupblått → rymd. Fast utsnitt, en zoom på "glittrar"
    const RS = 1.05, [x, y, v] = raketA(S_NU);
    stallR(x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    spar = regnbage(S_NU, RS);
    const [z, cx, cy] = ram('halv', 960, y, H * RS); kamera(0.82 * z * zTopp(NU, [[GLITTRAR_A, 0.12]]), cx, cy);   // halvnära, lite längre ut (Sanna 2026-12-03 15:10, 2:15 "zoom out a bit"), så att silverregnbågen syns
    glansS(R, (NU - GLITTRAR_A + 0.2) / 0.9, NU);
    katt(ans(F.katt.L, 'jatteglad', 'jatteglad', 1), { armar: [8 + 60 * puls(GLITTRAR_A - 0.1, GLITTRAR_A + 0.2, 122.6, 123.0, NU), 8 + 60 * puls(GLITTRAR_A - 0.1, GLITTRAR_A + 0.2, 122.6, 123.0, NU)], upp: 0.5 });
    rok = fartstreck(mx, my, RS, 1, 1500) + lagaUr(260, v); gn = gnistorRunt(mx, my, RS, GLITTRAR_A);
    regnH = regn(NU, 121.6, 14, 0.7 * del(121.6, 122.3, NU));   // på "glittrar"
    // hårt klipp in på slaget 119,4 (ingen kritövergång eller molnöppning, Sanna 2026-12-02)
  } else if (id === '09a2') {   // "siiil-ver": närbild på båda fönstren, samma raketer som 09a
    const RS = 1.05, [x, y, v] = raketA(S_NU);
    stallR(x, y, v, RS); const vf = R.tillVarld(RAKET.fonster), vh = ENSAM ? vf : RH.tillVarld(RAKET.fonster);
    kamera(1.5, (vf[0] + vh[0]) / 2, (vf[1] + vh[1]) / 2 + 70); rok = lagaUr(200, v);
    katt({ ...ans(F.katt.L, 'glad', 'jatteglad', 0.8), titt: [8, -2] }, { upp: 0.4, rikt: 0.3 });
  } else if (id === '09b') {   // genom ringen av silverstjärnor, månen bakom ringen på "månen", det största glitterregnet
    const RS = 0.75, y = fotB(NU), x = 960 - (ENSAM ? 0 : 0.62 * RAKET.w * RS), v = 4 + 1.5 * Math.sin((NU - 123) * 1.2);
    stallR(x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    const [z] = ram('halv', x, y, H * RS), K = kamera(z * zTopp(NU, [[MANEN_B, 0.10]]), 960, my - 40);
    const genom = puls(124.4, 124.7, 125.6, 126.1, NU);
    // månen långt bort uppe till höger (står nästan still i bild), glider ner i bild strax före "månen", ler och blinkar på ordet
    const mi = sm((NU - 123.5) / 0.9), sx = 1500, sy = lerp(-200, 250, mi), [wx, wy] = [K.cx + (sx - 960) / K.z, K.cy + (sy - 540) / K.z];
    if (mi > 0) mane = mane0(wx, wy, 150 / K.z, { rot: 6 * Math.sin(NU * 0.9), sken: 0.8, le: 1 + 0.5 * del(124.6, 125.0, NU), blink: bump(124.75, 124.95, NU), titt: [-10, 8] });
    katt({ ...glad(genom), titt: [10 * del(124.2, 124.5, NU), -9] }, { rikt: 0.4 * del(124.2, 124.5, NU), upp: 0.7 * (1 - genom), armar: [8 + 55 * genom, 8 + 55 * genom] });   // tittar upp mot månen
    [ringB, ringF] = stjarnring(NU, K, 540 + (my - K.cy) * K.z); rok = fartstreck(mx, my, RS, 1 - del(126.5, 127.5, NU), 700) + lagaUr(190, v);
    glansS(R, (NU - GENOM + 0.1) / 0.9, NU);   // skimret när raketen går genom ringen
    regnH = regn(NU, 124.6, 12, 0.7 * del(124.6, 125.3, NU), 1.3, 1.3) + regn(NU, 125.5, 12, 0.6 * puls(125.5, 125.9, 127.0, 127.5, NU), 1.1, 1.6);   // glitterregnet 125,5–127,5 (D5), glesare (Sanna 2026-12-02: "a bit less stars"), borta före skarven
  } else if (id === '09c') {   // helbild rymden: månen glider in och ler; på "Här kommer vi" en åkning in (1,4 s, stopp) och katten vinkar
    const RS = 0.6, x = 700, y = YS + 40 - 60 * (NU - 128.0), v = 3;
    stallR(x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt), vf = R.tillVarld(RAKET.fonster);
    // mjuk skarv från 09b (Sanna 2026-12-02: "abrupt cut, polish"): första bilden har raketen lika stor och på samma plats som 09b:s sista,
    // och månen kvar uppe till höger; kameran drar ut till helbilden 127,69–129,0 och månen glider till sin plats bredvid raketen
    const [z0, cx0, cy0] = ram('hel', x + 380, y, H * RS), pk = sm((NU - 130.5) / 1.4);
    const zb = ram('halv', 960, fotB(127.69), H * 0.75)[0], zs = zb * 0.75 / RS, ut = sm((NU - 127.69) / 1.3);
    const zh = Math.exp(lerp(Math.log(zs), Math.log(z0), ut)), cxh = lerp(mx, cx0, ut), cyh = lerp(my - 40 * zb / zs, cy0, ut);
    const K = kamera(lerp(zh, 1.9, pk), lerp(cxh, vf[0] + 330, pk), lerp(cyh, vf[1] + 20, pk));
    glansS(R, -1, NU); rok = lagaUr(110 - 40 * del(129.5, 131.0, NU), v);
    vinkKatt(kawaii(glad(del(128.8, 129.3, NU)), 0), HAR_C, 132.9);
    // månen: från 09b:s plats i bild (1500, 250, radie 150) till sin plats i världen, samma rörelse som kameran
    const MP = [mx + 700, my - 40], sx = lerp(1500, 960 + (MP[0] - K.cx) * K.z, ut), sy = lerp(250, 540 + (MP[1] - K.cy) * K.z, ut), sr = lerp(150, 230 * K.z, ut);
    const PX = K.cx + (sx - 960) / K.z, PY = K.cy + (sy - 540) / K.z + 6 * Math.sin(NU * 1.2);
    // planeten dansar i takt (Sanna 2026-12-03 15:20 "maybe moon is dancing"): gungar ±9° kring sin nederkant, tyngden på slaget, en liten
    // nigning på varje slag; tonas in när den har glidit på plats (ut), så att skarven från 09b står still. Takten ur discot (ny sångtid).
    const xb = ((window.NYT ?? NU) - 88.5553) / 0.54671, dans = ut, r0 = sr / K.z, gung = Math.sin(Math.PI / 2 * Math.cos(Math.PI * xb)), nig = (1 + Math.cos(2 * Math.PI * xb)) / 2;
    mane = `<g transform="translate(0 ${f1(dans * 0.07 * r0 * nig)}) rotate(${f1(dans * 9 * gung)} ${f1(PX)} ${f1(PY + r0)})">` + planet(PX, PY, r0, { rot: 6 * Math.sin(NU * 0.9), sken: 0.8 + 0.2 * Math.sin(NU * 2.4) * ut, le: 1 + 0.5 * del(129.3, 129.8, NU) + 0.3 * dans, blink: bump(129.45, 129.65, NU), titt: [-8 + 6 * gung * dans, 4] }) + ringGlimt(PX, PY, r0) + '</g>';
  } else if (id === '09h') {   // D7 "Hej då, månen!": helbild med raketen och månen först, katten vinkar (armen bakom kroppen), månen blinkar 151,5
    const RS = 0.6, x = 560, y = YS + 20 * Math.sin((NU - 150) * 0.7);
    stallR(x, y, 3, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    { const q = sm(del(153.0, 153.65, NU)) * (1 - sm(del(154.45, 155.15, NU)));   // in till hela raketen med lågan på vinken, sedan ut igen
      kamera(Math.exp(lerp(Math.log(1.15), Math.log(1.65), q)), lerp(x + 620, x - 40, q), lerp(my - 20, y - 225, q)); }   // 1,65 kring x − 40: planetens ring helt utanför till höger
    glansS(R, -1, NU); rok = lagaUr(90, 3);
    vinkKatt(glad(1), HEJDA + 0.15, 155.6);
    // Dramatik 2026-12-03 (../../drama-forslag.md 4): rymdvarelserna tittar upp bakom planetens överkant på "Hej då" och vinkar med antennerna på
    // "planet" (151,0) och i bilden efter närbilden; den mintgröna först, den lila (blyg) strax efter. Tiderna i den nya sångtiden (window.NYT), så
    // att gunget och vinken går i vanlig fart. Ritas i #alienhej bakom planeten, som täcker dem tills de har rest sig.
    { const tn = window.NYT ?? NU, px = mx + 1000, py = my - 30 + 6 * Math.sin(NU * 1.2);
      $('alienhej').innerHTML = [0, 1].map(i => { const u = 1 - (1 - del(149.75 + 0.3 * i, 150.2 + 0.45 * i, tn)) ** 3;
        return `<g transform="translate(${f1(px - 74 + 148 * i)} ${f1(py - 96 + (1 - u) * 300)}) scale(0.74)">${alienSvg(tn + 0.45 * i, { pal: i ? ALIEN2 : ALIEN, vagga: 0.5, glad: tn > 152.4 ? 1 : 0, blick: [-10, 2],
          vink: puls(150.75 + 0.3 * i, 150.95 + 0.3 * i, 153.7, 153.95, tn) })}</g>`; }).join(''); }
    mane = planet(mx + 1000, my - 30 + 6 * Math.sin(NU * 1.2), 250, { rot: 6 * Math.sin(NU * 0.9), le: 1.3 + 0.3 * Math.sin(NU * 1.3), blink: bump(151.5, 151.95, NU) + bump(155.0, 155.45, NU), titt: [-14, 6] }) + ringGlimt(mx + 1000, my - 30 + 6 * Math.sin(NU * 1.2), 250);
  } else if (id === '09hN') {   // närbild (1,1 s): katten vinkar i fönstret
    const RS = 0.6, x = 560, y = YS + 20 * Math.sin((NU - 150) * 0.7);
    stallR(x, y, 3, RS); glansS(R, -1, NU); naraFonster(RS, x, YS, 1.6);
    vinkKatt({ ...glad(1), titt: [10, -4] }, HEJDA + 0.15, 155.6);
  } else {   // 10a (D8): närmare än helbilden före (M17), sedan en jämn, mjuk nedfärd hem (ease-in-out 155,84–159,9): rymden → blått → kullen,
    // trädtopparna nertill från ca 159 och hunden och ugglan små på marken, tittar upp och vinkar. Raketen svänger åt vänster och skjuter iväg med silverspåret.
    const RS = 0.75, sw = NU - BYTE, svep = id === '10a2', [z, cy] = camD(NU), K = kamera(z, 960, cy), [sx, sfot, v] = raketD(NU), [wx, wf] = tillV(sx, sfot, NU);
    stallR(wx, wf, v, RS);
    glansS(R, -1, NU); rok = lagaUr(svep ? 170 : 70, v);
    katt(glad(1), { rikt: svep ? 0.5 : -0.2, upp: svep ? 0.4 : -0.3 });
    vannerna();
    regnH = hemfart(NU);
    if (svep) spar = `<g transform="translate(${f1(K.cx - 960)} ${f1(K.cy - 540)})">${silverspar(sw)}</g>`;   // spåret i bild, under raketen (z = 1 då)
    else for (let i = Math.ceil((NU - 1.6 - ID_10A) / 0.25); i * 0.25 + ID_10A <= NU; i++) { const ti = ID_10A + i * 0.25, q = (NU - ti) / 1.6; if (ti < ID_10A || q < 0 || q >= 1) continue;
      // glittrigt spår: gnistor där raketen var (stannar i världen ovanför den och tonar bort)
      const [px, pf] = tillV(...raketD(ti).slice(0, 2), ti);
      gn += silverGnista(px + (slump(i) - 0.5) * 220, pf - (0.5 + 0.4 * slump(i * 2.1)) * H * RS, (11 + 7 * slump(i * 3.3)) * Math.sin(Math.PI * q), 50 * NU + i * 30); }
  }

  if (!ENSAM) hund(id); medaljer();
  if (!ENSAM) rok += lagaUr(SIST_LAGA, 2, RH);   // hundens låga, samma längd som kattens
  $('mane').innerHTML = mane; $('rok').innerHTML = rok; $('gnistor').innerHTML = gn; $('regn').innerHTML = regnH; $('over').innerHTML = over;
  $('ringbak').innerHTML = ringB; $('ringfram').innerHTML = ringF; $('spar').innerHTML = spar;
}
// 10a: kameran glider jämnt ner 155,84–159,9 (ease-in-out) och zoomar ut från 1,3 till 1; raketen mitt i bild under nerfärden, svänger sedan
// åt vänster till (330, fot 700) och stannar 162,2, sedan i silverspårets spets (+50). Slutläget: marken (y 836) nertill, träden bakom.
const ID_10A = 155.84, NER = [ID_10A, 159.2], CY_HEM = 836 + 120 - 540 - 900;   // kameran stannar i den ljusblå himlen ovanför kullen (landningen visar marken)
const camD = t => { const k = sm((t - NER[0]) / (NER[1] - NER[0])); return [lerp(1.3, 1, k), lerp(YS - MITT(0.75), CY_HEM, k)]; };
const raketD = t => { if (t >= 162.2) { const sw = t - BYTE; return [silversparSpets(sw)[0] + 50, 700, lerp(2, 10, sm((sw + 0.8) / 0.3))]; }
  const [z] = camD(t), k = sm((t - 159.6) / 2.6); return [lerp(960, 330, k), lerp(540 + MITT(0.75) * z - 130 * sm((t - 158.2) / 1.7), 700, k), 2]; };   // stiger lite i bild när kameran stannar, så att den inte hänger bland träden
// fart i nerfärden (QA 2026-12-03 21:28, 2:42–2:48: raketen stod mitt i bild och bara himlen bytte färg): tunna fartstreck som far uppåt
// 156,2–159,4 och tre moln vid sidorna som susar förbi uppåt när himlen blir blå (157,5–159,3). I bildens mått (#regn, utanför kameran).
function hemfart(t) { const o = bump(156.0, 159.4, t); if (o <= 0) return ''; let h = '';
  for (let i = 0; i < 12; i++) { const x = 120 + 1680 * slump(i * 7.1), x2 = Math.abs(x - 960) < 230 ? x + Math.sign(x - 960 || 1) * 260 : x, l = 120 + 140 * slump(i * 2.3),
    y = 1300 - (((t - 156) * (1500 + 400 * slump(i * 4.7)) + 1600 * slump(i * 3.9)) % 1700); h += fartStreck(x2, y, l, slump(i * 1.3), o); }
  for (const [x, r, t0] of [[260, 95, 157.5], [1690, 120, 157.95], [1500, 80, 158.5]]) { const u = (t - t0) / 0.9; if (u < 0 || u > 1) continue; h += puff(x, lerp(1250, -250, u), r, 0.95); }
  return h; }   // #regn ligger utanför kameran, alltså redan i bildens mått
const tillV = (sx, sy, t) => { const [z, cy] = camD(t); return [960 + (sx - 960) / z, cy + (sy - 540) / z]; };   // skärm → värld
// ugglan hemma på kullen, liten (ca 185 px), tittar upp mot raketerna och vinkar (riggens vink)
const VAN = { uggla: [1300, 0.26 * 711 / 760] };   // utan hunden (Sanna 2026-12-03): ugglan väntar hemma
function vannerna() { for (const [n, [x, k]] of Object.entries(VAN)) { const G = F[n], f = n === 'hundUte' ? 0 : 0.25;
  G.stall(x, 836, k); G.rita(ans(G.L, 'glad', 'jatteglad', del(159.4 + f, 159.8 + f, NU)), pos(G.L, { rikt: -0.4, upp: 0.8, armar: [8 + vink(159.6, 162.4, f), 8] }, liv(0.5))); } }
// Supersnabba Silver Raket (2026-12-03): 09c ("Till en silver planet!"), samlingen och 09h ("Hej då, silver planet!") visar silverplaneten (varld.js planet) i stället för månen
const mane0 = (x, y, r, o) => mane(x, y, r, { ...o, sken: (o.sken || 0) * 0.8 });   // ljuset lägre (månens sken är redan 40 % svagare i varld.js)


window.seek = t => {
  const S = Math.min(T0 + t, T1 - 0.001); HVINK = null; S_NU = S; let id;
  if (S < IDN[0][1]) { NU = kartlagg(KARTA1, S, 0, 1);   // 09c går vidare till samlingen (126,95)
  id = ID1.findLast(k => k[1] <= NU)[0]; }
  else if (S < 152.94) { id = IDN.findLast(k => k[1] <= S)[0]; NU = id === '09g2' ? Math.min(S, FRYS) : S; }   // frysningen: bilden står still 152,2–152,94, sången går vidare
  else { NU = kartlagg(KARTA2, S, 0, 1); id = ID2.findLast(k => k[1] <= NU)[0]; }
  CUR_ID = id; $('raket').style.display = ''; $('alienhej').innerHTML = '';
  if (IDN.some(k => k[0] === id)) bildNy(id); else bild(id);
  boil(NU); window.kant?.uppdatera();
};

const E = 'assets/ljud/effekter/';
// refrängen och hej då/hem: förra slutets effekter (gamla klockan), omräknade till den nya sångtiden; samlingen och slingan: nya
const gammal = t => t < 140 ? kartlagg(KARTA1, t, 1, 0) : kartlagg(KARTA2, t, 1, 0);
window.LJUD = [['sus/sus-1', 119.4, 0.35, 2.0], ['tindra/tindra-1', GLITTRAR_A, 1.55, 1.6], ['glitter/glitter-1', 124.6, 0.36, 2.5], ['disco-skimmer/disco-skimmer-1', 124.5, 0.4, 1.8],
  ['swoosh/swoosh-3', 125.2, 1.2, 1.0], ['tindra/tindra-2', 129.45, 0.85, 1.6], ['tindra/tindra-4', 150.9, 0.27, 1.4], ['sus/sus-1', ID_10A + 0.2, 0.6, 3.5], ['glitter/glitter-3', 156.3, 0.25, 2.5],
  ['glitter/glitter-4', 159.0, 0.2, 2.5], ['swoosh/swoosh-2', 162.25, 1.2, 1.2]].map(([n, s, vol, langd]) => [n, gammal(s), vol, langd])
  .concat([['tindra/tindra-2', GLITTER_IN, 0.4, 1.0], ...SAML.map(m => ['klistra/klistra-2', m[1], 0.42, 0.8]), ['pling/pling-2', OM_RAKET + 0.05, 0.3, 0.8], ['tindra/tindra-3', OM_RAKET + 0.2, 0.25, 1.4], ['tindra/tindra-3', G1, 0.28, 1.6], ['tindra/tindra-3', G3, 0.28, 1.6],
    ...[141.75, 143.99, 146.23].map(s => ['pling/pling-2', s + 0.2, 0.25, 0.8]), ['ding/ding-1', FRYS, 0.27, 1.4], ['hej-babbel/hej-babbel-3', 156.3, 0.45, 1.4]])   // toppar ca −20 till −24 dB som förut; studsen: ett litet pling
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd }));

window.ready = (async () => {
  await laddaRiggar(['katt', 'hund', 'uggla']);
  $('himmel').innerHTML = remsaBild();
  R = byggRaket($('raket')); RH = byggRaket($('raket'), HUNDRAKET, '-h');
  F = { katt: ny('katt', R.inne, { kant: false }), hund: ny('hund', RH.inne, { kant: false }), uggla: ny('uggla', $('figurer')) };
  if (ENSAM) RH.g.style.display = 'none';
  stallKatt(F.katt); stallKatt(F.hund);
  $('mane').insertAdjacentHTML('beforebegin', '<g id="alienhej" filter="url(#boil)"></g>'); window.kant?.lagg($('alienhej'), { andel: 0.0045 });   // rymdvarelserna bakom planeten i 09h
  await bilderKlara(); window.seek(0); return true;
})();
