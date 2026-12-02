// 071 Silversången: sista refrängen, samlingen och silverspåret hem. Sångtid 119,4–163,0 (storyboard 09a–10a).
// 09a hela resan närmast och snabbast · 09b genom en ring av silverstjärnor, största glitterregnet · 09c månen glider in, katten vinkar ·
// 09d–09f samlingen: skeden, ringasken, raketen, var och en stor mitt i bild som klistermärke (bara märket), flyger upp i raden ·
// 09g närbild, alla tre glittrar, kawaiiögon (3 av 3), frysning på "glittrar så" · 09h "Hej då, månen!" · 10a ner hem, silverspåret
// förbi kameran (täcker bilden 163,0; kullen/landning öppnar det, samma silverspar.js). Allt räknas ur sångtiden NU.
// Ordens tider: whisper large-v3-turbo ord för ord på sångtid 119–160 (2026-12-02), ±0,3 s.
const T0 = 119.4, T1 = 163.0;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

// --- orden (sångtid) ---------------------------------------------------------------------------------------------------------------
const GLITTRAR_A = 121.5, MANEN_B = 124.7, HAR_C = 130.7, SKED = 135.45, RING = 139.95, RAKETORD = 143.15, GLITTRAR_G = 148.0, HEJDA = 149.75;
const EKO = { sked: 137.8, ring: 140.6, ring2: 142.0, raket: 144.6 };
const FRYS = [148.0, 149.0];   // D6: allt står still mitt i luften på "glittrar så" i 1,0 s, sången går vidare; släppet sätter sig 149,0–149,3
const GLITTRAR_1 = 146.8;      // första "glittrar" i 09g: ett litet hopp
const BYTE = 163.0;            // silverspåret täcker hela bilden; landningen tar över
// granskningen av grovklippet (Sanna 2026-12-02): samlingen med raketen och katten i bild och korta närbilder på kattens förvåning,
// fasta utsnitt (högst en åkning per rad), månen i bild på "månen", silverspåret direkt ur raketen åt samma håll
// granskning-dramatik.md (Sanna 2026-12-02 "Yes, send all"): D5 stor stjärnring, D6 frysning mitt i hoppet, D7 månen i bild på "Hej då, månen!",
// D8 jämn nedfärd hem med kullen och vännerna, M13 09a i kobolt, M15 märkena faller in och korsar aldrig varandra, M17 tydligt byte vid 10a
const ID = [['09a', 119.4], ['09b', 123.2], ['09c', 127.69], ['09d', 133.21], ['09dN', 136.6], ['09d', 137.6], ['09dN', 141.0], ['09d', 142.0], ['09g', 145.45],
  ['09h', 149.77], ['09hN', 153.34], ['09h', 154.44], ['10a', 155.84], ['10a2', 162.2]];   // klippen på slaget (0,18 + k × 0,552)

// --- raketen i världen (remsan: kobolt y > −1500, molnbandet ca −1700, djupblått −3100…−1900, rymd över −3400) -------------------
const H = RAKET.h, MITT = s => (RAKET.fot - RAKET.mitt[1]) * s;
// utsnitt.js räknar i en 1920 × 1080-platta; remsan är högre, så saken flyttas in i plattan och kameran tillbaka
const ram = (typ, x, fot, kropp, tx = 0.5) => { const [z, cx, cy] = utsnitt(typ, { x: 960, golv: 700, kropp }, tx); return [z, cx - 960 + x, cy - 700 + fot]; };
const fotA = t => -1950 - 1450 * sm((t - 119.0) / 4.6);            // 09a: kobolt → rymd på 4 s, närmast och snabbast; börjar i kobolt, ingen grön himmel efter discot (M13)
const fotB = t => -3150 - 300 * (t - 123.2);                          // 09b: lugnare uppåt genom ringen
const YS = -4300;                                                     // rymden vid månen

let F, R;
// zoomen (Sanna 2026-12-02 "more zoom effect for camera movements", hjälparna i varld.js): står still under kritövergången 119,4–120,6; fryser med bilden i 09g
const TZ = () => NU;   // hårt klipp på slaget 119,4 (ingen kritövergång längre, Sanna 2026-12-02)

// --- hjälpare --------------------------------------------------------------------------------------------------------------------
const katt = (f, p = {}, l = liv(0.6), lyft = 0, dx = 0) => { const L = F.katt.L; stallKatt(F.katt, lyft, dx); F.katt.rita(f, pos(L, p, l), false); ringTass(F.katt, 1, null, ringGlans()); };
// silverringen på kattens högra tass sedan månen (kullen/saker.js ringTass, Sanna 2026-12-02 "cat putting ring on tass"); stenen glimtar på "ring" och "glittrar"
const ringGlans = () => Math.max(bump(RING - 0.1, RING + 0.7, NU), bump(GLITTRAR_G - 0.1, GLITTRAR_G + 0.7, NU));
// vinken i fönstret, som resan 04d: kroppen lutar åt vänster, högerarmen vinkar bredvid huvudet bakom kroppen (aldrig en armkopia framför)
function vinkKatt(f, a, b, extra = {}) {
  const L = F.katt.L, k = puls(a, a + 0.4, b, b + 0.4, NU), w = 2 * Math.PI * 1.25 * (NU - a - 0.35), s = NU < a + 0.35 ? 0 : Math.sin(w) * del(a + 0.35, a + 0.6, NU);
  let P = pos(L, { rikt: 0.3, upp: 0.2, ...extra }, liv(0.6));
  P = { ...P, armar: [P.armar[0], lerp(P.armar[1], 62 + 14 * s + 40.8, k)], fram: [P.fram?.[0] || 0, 0], luta: (P.luta || 0) + k * (-9 + 1.5 * s) };
  stallKatt(F.katt, -14 * k, -22 * k); F.katt.rita(f, P, false); ringTass(F.katt, 1, null, ringGlans());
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
const lagaUr = (len, v) => { const nz = R.tillVarld(RAKET.munstycke); return laga(nz[0], nz[1] - 6, v, len, NU); };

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

// --- samlingen (09d–09g) ---------------------------------------------------------------------------------------------------------
// Halvnära (M): raketen med katten till vänster hela samlingen, märket stort mitt i bild (lite till höger om raketen), bara märket,
// inga riktiga saker bredvid (Sanna 2026-12-02: "only in stickers"), månen liten uppe till höger. Efter skeden och ringen ett klipp (1 s) till kattens förvånade ansikte i fönstret (N).
// [namn, ordet, eko, flyger, platsens x, bild, hb, tilt]. Nästa märke slås upp precis när det förra har flugit upp i raden.
const MX = 1080, MY = 520;   // det stora märkets plats i bild
// ringens märke: den stora silverringen och stenen fyller märket (asken syntes som "rosa ask" i telefonen)
const RINGMARKE = svgUrl(`<g transform="translate(100 112)"><path d="${ellD(0, 18, 60, 64)} ${ellD(0, 20, 40, 45)}" fill="#C9CED6" fill-rule="evenodd" stroke="#8E97A5" stroke-width="3"/>
  <path d="M-55 6Q-50 -38 -12 -44L-10 -34Q-40 -28 -44 8Z" fill="#fff" opacity="0.85"/><path d="M-14 -44L14 -44L18 -58L-18 -58Z" fill="#AEB5C1"/>
  <path d="M-38 -66L-22 -86H22L38 -66L0 -36Z" fill="#CFEAFB" stroke="#7FB5DA" stroke-width="2.5"/><path d="M-38 -66H38L0 -36Z" fill="#A8D3F0"/><path d="M-12 -66L0 -36L12 -66Z" fill="#E6F5FE"/>
  <path d="M-22 -86L-12 -66H12L22 -86Z" fill="#F4FBFF"/><path d="M-18 -80L-10 -70L-6 -80Z" fill="#fff"/></g>`);
const SAML = [['sked', SKED, [EKO.sked], 139.15, 640, SKED_BILD, 1, -5], ['ring', RING, [EKO.ring, EKO.ring2], 142.55, 960, RINGMARKE, 1, 4],
  ['raket', RAKETORD, [EKO.raket], 144.75, 1280, '/avsnitt/071-silverraketen/lager/marke-raket.png', RAKET.h / RAKET.w, -4]];
const markePos = ([, t0, eko, b, X], t) => { const k = sm((t - b) / 0.55), puls = 1 + 0.07 * Math.max(...eko.map(e => bump(e, e + 0.45, t)));
  return { x: lerp(MX, X, k), y: lerp(MY, 150, k), d: lerp(440, 185, Math.min(1, 1.5 * k)) * puls, k }; };   // M15: krymper först, rak bana, så att raketmärket inte går över ringmärket
function marken(t, { hopp = 0, glitter = -1, rad = 0 } = {}) {   // rad 0…1: raden växer till radie 12 % av höjden (09g, D6)
  let h = '';
  for (const m of SAML) { const p = markePos(m, t), q = t - m[1];
    if (p.k >= 1 && rad > 0) { p.d = lerp(p.d, 260, rad); p.y = lerp(p.y, 178, rad); }
    // M15: faller in synligt (ca 300 px på 0,18 s, sedan klistermarke.js egen sättning och ihoptryckning, som 013)
    const fall = q < 0 && q > -0.18 ? -300 * (1 - Math.pow(1 + q / 0.18, 2)) : 0;
    h += klistermarke(t, { x: p.x, y: p.y + fall - hopp * (1 + 0.3 * SAML.indexOf(m) % 2), d: p.d, t0: m[1], bild: m[5], hb: m[6], tilt: m[7] });
    if (glitter > 0 && t > m[1]) { const g = bump(glitter + 0.12 * SAML.indexOf(m), glitter + 0.12 * SAML.indexOf(m) + 1.1, t);
      h += [[-1, -0.9], [1, -0.6], [0.8, 1], [-0.9, 0.8]].map(([a, b], j) => silverGnista(p.x + a * (p.d / 2 + 14), p.y - hopp + b * (p.d / 2 + 6), 14 * g, 30 * t + j * 40)).join(''); } }
  return h; }
// kattens blick i samlingen: upp mot märket (011:s blickar), förvånad med öppen mun när märket landar, glad efteråt
const SAML_RS = 0.75, SAML_CY = YS - 200, SAML_FOT = [400, 1015];   // raketens fot i bild (halvnära, till vänster)
// glittret som samlas mitt i bild före skeden (134,0–135,45, så att mitten inte står tom): snurrar inåt, poppar till märket på "sked"
const GLITTER_IN = 134.0;
function glitterSamlas(t) { if (t < GLITTER_IN || t > SKED + 0.35) return ''; let h = '';
  const k = sm((t - GLITTER_IN) / (SKED - GLITTER_IN)), pop = sm((t - SKED) / 0.35), tona = sm((t - GLITTER_IN) / 0.4) * (1 - pop);
  for (let i = 0; i < 9; i++) { const a = i * 40 + 220 * (t - GLITTER_IN) * (1 + 0.15 * (i % 3)), r = lerp(300 + 40 * (i % 2), 130, k) + 220 * pop, rad = a * Math.PI / 180;
    const x = MX + r * Math.cos(rad), y = MY + 0.8 * r * Math.sin(rad), st = (16 + 14 * k + 5 * Math.sin(t * 6 + i)) * tona;
    h += silverGnista(x, y, st, 60 * t + i * 30); }
  return h; }
function samlingKatt(narbild) {
  const L = F.katt.L, ord = SAML.map(m => m[1]), senaste = ord.filter(o => o - 0.15 <= NU).at(-1), q = senaste ? NU - senaste : 99;
  const fore = NU >= GLITTER_IN + 0.15 && NU < SKED ? sm((NU - GLITTER_IN - 0.15) / 0.3) : 0;   // tittar på glittret med öppen mun
  const ov = narbild ? 1 : Math.max(fore, puls(-0.15, 0.1, 1.0, 1.4, q)), f = ans(L, ov > 0.5 ? 'forvanad' : 'glad', ov > 0.5 ? 'forvanad' : 'jatteglad', ov > 0.5 ? 1 : (senaste ? 1 : 0));
  const blick = senaste ? [11, -9] : fore > 0 ? [12, -3] : [8 * Math.sin((NU - 133.4) * 1.3), -4];   // upp mot märket (till höger) eller tittar runt i början
  // närbilderna blinkar inte (kattens blinkningar 141,42 och 141,72 hamnade i ringens närbild och såg skeptiska ut): blinkens klocka på 140,5
  const nu = NU, l = liv(0.6); if (narbild) NU = 140.5; katt({ ...f, titt: blick }, { rikt: 0.45, upp: 0.6 + 0.3 * ov, armar: [8 + 30 * ov, 8 + 30 * ov] }, l); NU = nu;
}

// --- kameran per bild, världen och figurerna -------------------------------------------------------------------------------------
function bild(id, T) {   // T = verkliga sångtiden (NU kan stå still i frysningen)
  let mane = '', rok = '', gn = '', regnH = '', over = '', ringB = '', ringF = '', spar = '', sked = '', ask = '';
  const glad = (k) => ans(F.katt.L, 'glad', 'jatteglad', k);
  // närbild på fönstret i ett fast utsnitt (halvnära på fönstret: ca 60 % av bildhöjden)
  const naraFonster = (RS, x, fot, k = 1.25) => { const fy = fot - (RAKET.fot - RAKET.fonster[1] - RAKET.fonsterR) * RS, [z, cx, cy] = ram('halv', x + (RAKET.fonster[0] - RAKET.mitt[0]) * RS, fy, 2 * RAKET.fonsterR * RS * k); return kamera(z, cx, cy); };
  if (id === '09a') {   // hela resan, närmast och snabbast: kobolt → molnbandet → djupblått → rymd. Fast utsnitt, en zoom på "glittrar"
    const RS = 1.05, y = fotA(NU), x = 960 + 30 * Math.sin((NU - 119) * 0.8), v = 6 + 2 * Math.sin((NU - 119) * 1.1);
    stallRaket(R, x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    const [z, cx, cy] = ram('nara', 960, y, H * RS); kamera(z * zTopp(NU, [[GLITTRAR_A, 0.12]]), cx, cy);
    glans(R, (NU - GLITTRAR_A + 0.2) / 0.9, NU);
    katt(ans(F.katt.L, 'jatteglad', 'jatteglad', 1), { armar: [8 + 60 * puls(GLITTRAR_A - 0.1, GLITTRAR_A + 0.2, 122.6, 123.0, NU), 8 + 60 * puls(GLITTRAR_A - 0.1, GLITTRAR_A + 0.2, 122.6, 123.0, NU)], upp: 0.5 });
    rok = fartstreck(mx, my, RS, 1, 1500) + lagaUr(260, v); gn = gnistorRunt(mx, my, RS, GLITTRAR_A);
    regnH = regn(NU, 121.6, 14, 0.7 * del(121.6, 122.3, NU));   // på "glittrar"
    // hårt klipp in på slaget 119,4 (ingen kritövergång eller molnöppning, Sanna 2026-12-02)
  } else if (id === '09b') {   // genom ringen av silverstjärnor, månen bakom ringen på "månen", det största glitterregnet
    const RS = 0.75, y = fotB(NU), x = 960, v = 4 + 1.5 * Math.sin((NU - 123) * 1.2);
    stallRaket(R, x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    const [z] = ram('halv', x, y, H * RS), K = kamera(z * zTopp(NU, [[MANEN_B, 0.10]]), 960, my - 40);
    const genom = puls(124.4, 124.7, 125.6, 126.1, NU);
    // månen långt bort uppe till höger (står nästan still i bild), glider ner i bild strax före "månen", ler och blinkar på ordet
    const mi = sm((NU - 123.5) / 0.9), sx = 1500, sy = lerp(-200, 250, mi), [wx, wy] = [K.cx + (sx - 960) / K.z, K.cy + (sy - 540) / K.z];
    if (mi > 0) mane = mane0(wx, wy, 150 / K.z, { rot: 6 * Math.sin(NU * 0.9), sken: 0.8, le: 1 + 0.5 * del(124.6, 125.0, NU), blink: bump(124.75, 124.95, NU), titt: [-10, 8] });
    katt({ ...glad(genom), titt: [10 * del(124.2, 124.5, NU), -9] }, { rikt: 0.4 * del(124.2, 124.5, NU), upp: 0.7 * (1 - genom), armar: [8 + 55 * genom, 8 + 55 * genom] });   // tittar upp mot månen
    [ringB, ringF] = stjarnring(NU, K, 540 + (my - K.cy) * K.z); rok = fartstreck(mx, my, RS, 1 - del(126.5, 127.5, NU), 700) + lagaUr(190, v);
    glans(R, (NU - GENOM + 0.1) / 0.9, NU);   // skimret när raketen går genom ringen
    regnH = regn(NU, 124.6, 12, 0.7 * del(124.6, 125.3, NU), 1.3, 1.3) + regn(NU, 125.5, 12, 0.6 * puls(125.5, 125.9, 127.0, 127.5, NU), 1.1, 1.6);   // glitterregnet 125,5–127,5 (D5), glesare (Sanna 2026-12-02: "a bit less stars"), borta före skarven
  } else if (id === '09c') {   // helbild rymden: månen glider in och ler; på "Här kommer vi" en åkning in (1,4 s, stopp) och katten vinkar
    const RS = 0.6, x = 700, y = YS + 40 - 60 * (NU - 128.0), v = 3;
    stallRaket(R, x, y, v, RS); const [mx, my] = R.tillVarld(RAKET.mitt), vf = R.tillVarld(RAKET.fonster);
    // mjuk skarv från 09b (Sanna 2026-12-02: "abrupt cut, polish"): första bilden har raketen lika stor och på samma plats som 09b:s sista,
    // och månen kvar uppe till höger; kameran drar ut till helbilden 127,69–129,0 och månen glider till sin plats bredvid raketen
    const [z0, cx0, cy0] = ram('hel', x + 380, y, H * RS), pk = sm((NU - 130.5) / 1.4);
    const zb = ram('halv', 960, fotB(127.69), H * 0.75)[0], zs = zb * 0.75 / RS, ut = sm((NU - 127.69) / 1.3);
    const zh = Math.exp(lerp(Math.log(zs), Math.log(z0), ut)), cxh = lerp(mx, cx0, ut), cyh = lerp(my - 40 * zb / zs, cy0, ut);
    const K = kamera(lerp(zh, 1.9, pk), lerp(cxh, vf[0] + 330, pk), lerp(cyh, vf[1] + 20, pk));
    glans(R, -1, NU); rok = lagaUr(110 - 40 * del(129.5, 131.0, NU), v);
    vinkKatt(kawaii(glad(del(128.8, 129.3, NU)), 0), HAR_C, 132.9);
    // månen: från 09b:s plats i bild (1500, 250, radie 150) till sin plats i världen, samma rörelse som kameran
    const MP = [mx + 700, my - 40], sx = lerp(1500, 960 + (MP[0] - K.cx) * K.z, ut), sy = lerp(250, 540 + (MP[1] - K.cy) * K.z, ut), sr = lerp(150, 230 * K.z, ut);
    mane = mane0(K.cx + (sx - 960) / K.z, K.cy + (sy - 540) / K.z + 6 * Math.sin(NU * 1.2), sr / K.z, { rot: 6 * Math.sin(NU * 0.9), sken: 0.8 + 0.2 * Math.sin(NU * 2.4) * ut, le: 1 + 0.5 * del(129.3, 129.8, NU), blink: bump(129.45, 129.65, NU), titt: [-8, 4] });
  } else if (id === '09d') {   // samlingen, halvnära: raketen med katten till vänster, märket stort i mitten, bara märken (Sanna 2026-12-02: inga dubbla saker), månen uppe till höger
    const W = ([sx, sy]) => [sx, sy + SAML_CY - 540];
    kamera(zTopp(NU, [[SKED, 0.06], [RING, 0.06], [RAKETORD, 0.06]]), 960, SAML_CY);   // fast utsnitt; märkena ligger i bild och zoomar inte
    const [ex, ey] = W([1720, 250]);
    mane = mane0(ex, ey + 5 * Math.sin(NU * 1.2), 120, { rot: 6 * Math.sin(NU * 0.9), sken: 0.7, le: 1.2 + 0.4 * Math.max(...SAML.map(m => bump(m[1], m[1] + 1, NU))), blink: bump(138.6, 138.8, NU) + bump(143.5, 143.7, NU), titt: [-12, 8] });
    const [rx, ry] = W([SAML_FOT[0], SAML_FOT[1] + 6 * Math.sin(NU * 1.4)]);
    stallRaket(R, rx, ry, 3, SAML_RS); glans(R, (NU - RAKETORD - 0.1) / 0.9, NU); rok = lagaUr(40, 3);
    samlingKatt(false);
    over = glitterSamlas(NU) + marken(NU);
  } else if (id === '09dN') {   // klipp (1 s): kattens förvånade ansikte i fönstret, öppen mun, blicken upp mot märket
    const [rx, ry] = [SAML_FOT[0], SAML_FOT[1] + SAML_CY - 540 + 6 * Math.sin(NU * 1.4)];
    stallRaket(R, rx, ry, 3, SAML_RS); glans(R, -1, NU); naraFonster(SAML_RS, rx, ry);
    samlingKatt(true);
  } else if (id === '09g') {   // D6: samma halvnära som samlingen, raketen till vänster, alla tre märken hela i raden (radie 12 %); litet hopp på första
    // "glittrar" (146,8), ett stort hopp till "glittrar så": allt står still mitt i luften 148,0–149,0 (seek fryser NU), släppet sätter sig 149,0–149,3
    const W = ([sx, sy]) => [sx, sy + SAML_CY - 540];
    kamera(1, 960, SAML_CY);
    const litet = bump(GLITTRAR_1 - 0.05, GLITTRAR_1 + 0.4, NU), upp = sm((NU - 147.62) / 0.38), ner = NU > FRYS[0] ? kl((NU - FRYS[0]) / 0.3) : 0;
    const stort = NU < FRYS[0] ? upp : 1 - ner * ner, satt = NU > FRYS[0] + 0.25 ? 6 * Math.exp(-(NU - FRYS[0] - 0.25) * 9) * Math.sin((NU - FRYS[0] - 0.25) * 26) : 0;
    const lyft = 40 * litet + 150 * stort - satt;
    const [ex, ey] = W([1720, 250]);
    mane = mane0(ex, ey + 5 * Math.sin(NU * 1.2), 120, { rot: 6 * Math.sin(NU * 0.9), le: 1.4, titt: [-12, 8] });
    const [rx, ry] = W([SAML_FOT[0] + 60, SAML_FOT[1] - lyft]);
    stallRaket(R, rx, ry, 3 + 4 * stort, SAML_RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    glans(R, (NU - GLITTRAR_G + 0.2) / 0.9, NU); rok = lagaUr(40 + 120 * Math.max(litet, stort), 3 + 4 * stort);
    const jubel = Math.max(puls(GLITTRAR_1 - 0.1, GLITTRAR_1 + 0.2, 147.3, 147.6, NU), puls(147.6, 147.9, 149.3, 149.6, NU));
    // kawaiiögonen (3 av 3) blinkar inte i hoppet och frysningen: blinkens klocka står på 147,0
    { const nu = NU, l = liv(0.6); NU = NU > 147.0 ? 147.0 : NU; katt(kawaii(glad(1), puls(145.6, 145.95, 149.6, 149.9, nu)), { armar: [8 + 70 * jubel, 8 + 70 * jubel], upp: 0.6, strack: 0.04 * stort }, l, -10 * stort); NU = nu; }
    gn = gnistorRunt(mx, my, SAML_RS, GLITTRAR_G);
    over = marken(NU, { hopp: 14 * stort, glitter: GLITTRAR_G, rad: sm((NU - 145.45) / 0.6) });
    regnH = regn(NU, GLITTRAR_1, 22, del(GLITTRAR_1, GLITTRAR_1 + 0.5, NU), 1.2);   // glittret hänger stilla i frysningen
  } else if (id === '09h') {   // D7 "Hej då, månen!": helbild med raketen och månen först, katten vinkar (armen bakom kroppen), månen blinkar 151,5
    const RS = 0.6, x = 560, y = YS + 20 * Math.sin((NU - 150) * 0.7);
    stallRaket(R, x, y, 3, RS); const [mx, my] = R.tillVarld(RAKET.mitt);
    kamera(1.15, x + 520, my - 20); glans(R, -1, NU); rok = lagaUr(90, 3);
    vinkKatt(glad(1), HEJDA + 0.15, 155.6);
    mane = mane0(mx + 780, my - 30 + 6 * Math.sin(NU * 1.2), 290, { rot: 6 * Math.sin(NU * 0.9), le: 1.3 + 0.3 * Math.sin(NU * 1.3), blink: bump(151.5, 151.95, NU) + bump(155.0, 155.45, NU), titt: [-14, 6] });
  } else if (id === '09hN') {   // närbild (1,1 s): katten vinkar i fönstret
    const RS = 0.6, x = 560, y = YS + 20 * Math.sin((NU - 150) * 0.7);
    stallRaket(R, x, y, 3, RS); glans(R, -1, NU); naraFonster(RS, x, YS, 1.6);
    vinkKatt({ ...glad(1), titt: [10, -4] }, HEJDA + 0.15, 155.6);
  } else {   // 10a (D8): närmare än helbilden före (M17), sedan en jämn, mjuk nedfärd hem (ease-in-out 155,84–159,9): rymden → blått → kullen,
    // trädtopparna nertill från ca 159 och hunden och ugglan små på marken, tittar upp och vinkar. Raketen svänger åt vänster och skjuter iväg med silverspåret.
    const RS = 0.75, sw = NU - BYTE, svep = id === '10a2', [z, cy] = camD(NU), K = kamera(z, 960, cy), [sx, sfot, v] = raketD(NU), [wx, wf] = tillV(sx, sfot, NU);
    stallRaket(R, wx, wf, v, RS);
    glans(R, -1, NU); rok = lagaUr(svep ? 170 : 70, v);
    katt(glad(1), { rikt: svep ? 0.5 : -0.2, upp: svep ? 0.4 : -0.3 });
    vannerna();
    if (svep) spar = `<g transform="translate(${f1(K.cx - 960)} ${f1(K.cy - 540)})">${silverspar(sw)}</g>`;   // spåret i bild, under raketen (z = 1 då)
    else for (let i = Math.ceil((NU - 1.6 - ID_10A) / 0.25); i * 0.25 + ID_10A <= NU; i++) { const ti = ID_10A + i * 0.25, q = (NU - ti) / 1.6; if (ti < ID_10A || q < 0 || q >= 1) continue;
      // glittrigt spår: gnistor där raketen var (stannar i världen ovanför den och tonar bort)
      const [px, pf] = tillV(...raketD(ti).slice(0, 2), ti);
      gn += silverGnista(px + (slump(i) - 0.5) * 220, pf - (0.5 + 0.4 * slump(i * 2.1)) * H * RS, (11 + 7 * slump(i * 3.3)) * Math.sin(Math.PI * q), 50 * NU + i * 30); }
  }
  $('mane').innerHTML = mane; $('rok').innerHTML = rok; $('gnistor').innerHTML = gn; $('regn').innerHTML = regnH; $('over').innerHTML = over;
  $('ringbak').innerHTML = ringB; $('ringfram').innerHTML = ringF; $('spar').innerHTML = spar; $('sked').innerHTML = sked; $('ask').innerHTML = ask;
}
// 10a: kameran glider jämnt ner 155,84–159,9 (ease-in-out) och zoomar ut från 1,3 till 1; raketen mitt i bild under nerfärden, svänger sedan
// åt vänster till (330, fot 700) och stannar 162,2, sedan i silverspårets spets (+50). Slutläget: marken (y 836) nertill, träden bakom.
const ID_10A = 155.84, NER = [ID_10A, 159.9], CY_HEM = 836 + 120 - 540;
const camD = t => { const k = sm((t - NER[0]) / (NER[1] - NER[0])); return [lerp(1.3, 1, k), lerp(YS - MITT(0.75), CY_HEM, k)]; };
const raketD = t => { if (t >= 162.2) { const sw = t - BYTE; return [silversparSpets(sw)[0] + 50, 700, lerp(2, 10, sm((sw + 0.8) / 0.3))]; }
  const [z] = camD(t), k = sm((t - 159.6) / 2.6); return [lerp(960, 330, k), lerp(540 + MITT(0.75) * z - 130 * sm((t - 158.2) / 1.7), 700, k), 2]; };   // stiger lite i bild när kameran stannar, så att den inte hänger bland träden
const tillV = (sx, sy, t) => { const [z, cy] = camD(t); return [960 + (sx - 960) / z, cy + (sy - 540) / z]; };   // skärm → värld
// hunden och ugglan hemma på kullen, små (ca 185 px), tittar upp mot raketen och vinkar (riggens vink)
const VAN = { hund: [1240, 0.26], uggla: [1440, 0.26 * 711 / 760] };
function vannerna() { for (const [n, [x, k]] of Object.entries(VAN)) { const G = F[n], f = n === 'hund' ? 0 : 0.25;
  G.stall(x, 836, k); G.rita(ans(G.L, 'glad', 'jatteglad', del(159.4 + f, 159.8 + f, NU)), pos(G.L, { rikt: -0.4, upp: 0.8, armar: [8 + vink(159.6, 162.4, f), 8] }, liv(0.5))); } }
const mane0 = (x, y, r, o) => mane(x, y, r, { ...o, sken: (o.sken || 0) * 0.8 });   // ljuset lägre (månens sken är redan 40 % svagare i varld.js)

window.seek = t => {
  const T = Math.min(T0 + t, T1 - 0.001), id = ID.findLast(k => k[1] <= T)[0];
  NU = id === '09g' ? (T < FRYS[0] ? T : T < FRYS[1] ? FRYS[0] : T - (FRYS[1] - FRYS[0])) : T;   // frysningen: bara bilden
  $('raket').style.visibility = '';
  bild(id, T);
  boil(NU); window.kant?.uppdatera();
};

const E = 'assets/ljud/effekter/';
window.LJUD = [['sus/sus-1', 119.4, 0.35, 2.0], ['tindra/tindra-1', GLITTRAR_A, 1.55, 1.6], ['glitter/glitter-1', 124.6, 0.36, 2.5], ['disco-skimmer/disco-skimmer-1', 124.5, 0.4, 1.8],
  ['swoosh/swoosh-3', 125.2, 1.2, 1.0], ['tindra/tindra-2', 129.45, 0.85, 1.6], ['tindra/tindra-2', GLITTER_IN, 0.4, 1.4], ['klistra/klistra-2', SKED, 0.42, 0.8], ['klistra/klistra-2', RING, 0.42, 0.8],
  ['klistra/klistra-2', RAKETORD, 0.42, 0.8], ['tindra/tindra-3', GLITTRAR_G, 0.28, 1.6], ['ding/ding-1', FRYS[0], 0.27, 1.4], ['tindra/tindra-4', 150.9, 0.27, 1.4], ['sus/sus-1', ID_10A + 0.2, 0.6, 3.5], ['glitter/glitter-3', 156.3, 0.25, 2.5],
  ['glitter/glitter-4', 159.0, 0.2, 2.5], ['swoosh/swoosh-2', 162.25, 1.2, 1.2]]   // toppar ca −20 till −24 dB i slutet-effekter.wav (granskningen p. 3, mätt 2026-12-02); klistra-1 tappar sin attack, därför klistra-2
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd }));

window.ready = (async () => {
  await laddaRiggar(['katt', 'hund', 'uggla']);
  $('himmel').innerHTML = remsaBild();
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }), hund: ny('hund', $('figurer')), uggla: ny('uggla', $('figurer')) };
  window.kant?.lagg($('sked'), { andel: 0.01 }); window.kant?.lagg($('ask'), { andel: 0.01 });
  await bilderKlara(); window.seek(0); return true;
})();
