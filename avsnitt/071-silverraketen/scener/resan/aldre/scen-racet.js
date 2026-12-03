// 071 Silversången: resan upp (refrängen). window.DEL = 1 är refräng 1, sångtid 24,4–41,0 (storyboard 03e–04d; 04e är en kritövergång i skarven, landningen är i månscenen):
// raketen lyfter från den gröna kullen ("Wiii!"), stiger obrutet genom kobolt, molnbandet och det djupblå till rymden, där månen glider in, katten vinkar
// över fönsterkanten och molnen täcker uppifrån (ner till kullen). Allt räknas ur sångtiden NU. Storyboard: ../../storyboard-v2/storyboard.md
// Silverracet (Sanna 2026-12-03, plan-silverracet.md): ny sång, två raketer (katten i silverraketen, hunden i den i stålsilver), mållinjen.
// Koden räknar fortfarande i den gamla sångens tider (allt som var finjusterat följer med); KARTA gör om den nya sångtiden till den gamla.
// Ny sångtid 21,9 "Wiii!" (klipp från ../racet-start/) · 23,0 "Silver, silver" · 27,5 "Upp till månen" · 32,5 "Hej, hej, månen!" · 34,9–36,3 "Här kommer vi!": mållinjen.
const KARTA = [[21.9, 24.8], [23.0, 25.4], [27.5, 30.6], [32.5, 35.5], [34.9, 37.8], [36.3, 39.2]];   // [ny, gammal]
const kartlagg = (t, a, b) => { for (let i = 0; i < KARTA.length - 1; i++) if (t <= KARTA[i + 1][a] || i === KARTA.length - 2) { const [p, q] = [KARTA[i], KARTA[i + 1]]; return p[b] + (t - p[a]) * (q[b] - p[b]) / (q[a] - p[a]); } };
const tillGammal = t => kartlagg(t, 0, 1), tillNy = t => kartlagg(t, 1, 0);
const T0 = 24.8, T1 = 39.2;   // gammal tid
window.DURATION = 36.3 - 21.9; window.SANG = [21.9, 36.3];

// --- raketens bana: farten (px/s i världen) integreras en gång -------------------------------------------------------------------
const FOT0 = [610, 900], RS = 1.05, DX = 700;   // silverraketen till vänster, hundens raket DX till höger (som i ../racet-start/, närmare)   // mitt i bild, större, som kullen (samma som scener/kullen: fot [960, 900], RS 1.05, djuren på y 905, alla 327 px höga; nosen syns i helbild)                    // raketens fot på kullen, skalan (ca 780 px hög i helbild; större, Sanna 2026-12-02)
const fart = t => t < 24.4 ? 0 : t < 25.7 ? 380 * sm((t - 24.4) / 1.3) : t < 35.0 ? 380 : t < 37.0 ? lerp(380, 200, sm((t - 35) / 2)) : 200;   // genom mållinjen med fart
const BANA = (() => { const b = [], dt = 1 / 120; let y = FOT0[1]; for (let t = T0 - 1; t <= T1 + 1; t += dt) { b.push(y); y -= fart(t) * dt; } return b; })();
const fotY = t => { if (t < 25.58) return FOT0[1] - 1150 * Math.pow(kl((t - 24.8) / 0.6), 2.2);   // 03e: står kvar till "Wiii", accelererar sedan ut ur bildens överkant ca 25,3 (granskningen D1)
  const i = (t - (T0 - 1)) * 120, a = Math.floor(kl(i, 0, BANA.length - 2)); return lerp(BANA[a], BANA[a + 1], kl(i - a)); };   // 04a och framåt: samma bana som förut
const fotX = t => FOT0[0] - 200 * del(24.9, 27.5, t) + 8 * Math.max(0, t - 27.5) + 26 * Math.sin((t - 24.4) * 0.9) * del(25, 26.5, t);
const lut = t => 8 * del(24.8, 26.2, t) + 2.2 * Math.sin((t - 24.4) * 1.3) * del(25, 26.5, t);
const MITT = (RAKET.fot - RAKET.mitt[1]) * RS;          // från foten upp till raketens mitt
const raketMitt = t => [fotX(t), fotY(t) - MITT];
// hundens raket: turas om att ligga en nos före (aldrig mer), helt jämsides från 37,6 (mållinjen)
// Mer dramatik (Sanna 2026-12-03 "more drama in the race"): ledningen byter tydligt. Små byten på "glittrar så", i molnen drar hunden ifrån
// med en extra låga (BOOST.h), katten blir förvånad, och i fönstret bestämmer den sig; i helbilden 04b3 kommer silverraketen ikapp med sin låga
// (BOOST.k), de vickar jämsides, och vid månen drar silverraketen en nos före över mållinjen: katten vinner. Negativt dyH = hunden före (högre upp).
const DYH = [[25.4, 0], [26.4, 0], [27.2, -60], [28.1, 55], [28.9, 0], [29.9, -210], [33.0, -210], [34.3, -190], [35.0, -40], [35.3, 30], [35.6, 0], [36.0, -28], [36.6, 18], [37.4, 0], [38.2, 62], [39.4, 62]];   // katten vinner med en nos (Sanna 2026-12-03: bara katten får medaljen): hunden ligger 62 px efter över mållinjen
const dyH = t => { if (t <= DYH[0][0]) return 0; for (let i = 0; i < DYH.length - 1; i++) { const [a, va] = DYH[i], [b, vb] = DYH[i + 1]; if (t <= b) return lerp(va, vb, sm((t - a) / (b - a))); } return 0; };
const BOOST = { h: [29.15, 30.4], k: [34.15, 35.35] };
const boost = n => puls(BOOST[n][0], BOOST[n][0] + 0.15, BOOST[n][1] - 0.3, BOOST[n][1], NU);
const skak = () => 5 * Math.max(boost('h'), boost('k'));   // kameran skakar lite i extralågorna
const dxH = t => DX + 18 * Math.sin((t - 24.4) * 0.7) * del(25, 26.5, t);
const raketMittH = t => { const [x, y] = raketMitt(t); return [x + dxH(t), y + dyH(t)]; };
const mittPar = t => { const [a, b] = raketMitt(t), [c, d] = raketMittH(t); return [(a + c) / 2, (b + d) / 2]; };
const nosY = t => fotY(t) - (RAKET.fot - 20) * RS;
const LINJE_T = 38.5, LINJE_Y = nosY(LINJE_T);   // nosarna passerar stjärnraden samtidigt
const MANE_P = (() => { const [x, y] = mittPar(37.8); return [x + 720, y - 900]; })(), MANE_R = 230;   // högt upp till höger: aldrig bakom hundens raket

// --- bilderna (sångtid) -----------------------------------------------------------------------------------------------------------
const ID = [['03e', 23.89], ['04a', 25.58], ['04b', 30.6], ['04b2', 33.0], ['04b3', 34.3], ['04c', 35.5], ['04c2', 36.6], ['04d', 37.8]];   // 04b2: hunden i sitt fönster; 04d: mållinjen   // 04e är kritövergången (b, snurra) till månscenen, läggs på i skarven 40,1–42,2 (kritovergang, Sanna 2026-12-02)
const GLITTRAR = 28.0, REGN = 32.3;

// --- världen -----------------------------------------------------------------------------------------------------------------------
$('himmel').innerHTML = remsaBild();
let F, R, RH;

// rökpuffar: en per slag ur munstycket, de stannar i världen och växer, så att raketen lämnar ett spår
function rok() { let h = '';
  for (const [mitt, fas, fot] of [[raketMitt, 0, FOT0[0]], [raketMittH, 0.27, FOT0[0] + DX]]) {
    for (let i = Math.ceil((NU - 1.5 - TAKT0 - fas) / BEAT); i * BEAT + TAKT0 + fas <= NU; i++) { const t0 = i * BEAT + TAKT0 + fas, u = (NU - t0) / 1.5; if (t0 < 24.35 || u < 0 || u >= 1) continue;
      const r0 = mitt(t0), v = lut(t0) * Math.PI / 180, d = RAKET.munstycke[1] - RAKET.mitt[1], x = r0[0] - Math.sin(v) * d * RS, y = r0[1] + Math.cos(v) * d * RS;
      h += puff(x - 30 * u * Math.sin(i), y + 40 + 60 * sm(u), 30 + 48 * Math.sqrt(u), 1 - sm((u - 0.45) / 0.55)); }
    // lyftet: ett moln av puffar runt foten som breder ut sig längs golvet
    for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const u = (NU - 24.5 - 0.12 * k) / 2.2; if (u > 0 && u < 1) h += puff(fot + dx * (40 + 200 * sm(u)), FOT0[1] - 10 - 40 * sm(u), 30 + 50 * sm(u), 1 - sm((u - 0.55) / 0.45)); } }
  // fartstreck: vita kritstreck som susar förbi bredvid raketen i farten (i världen, så de följer kameran)
  const fs = Math.min(1, del(25.0, 25.6, NU) * (1 - del(35.3, 35.9, NU)) + 0.5 * Math.max(boost('h'), boost('k'))), [mx, my] = mittPar(NU);
  if (fs > 0) for (let i = 0; i < 12; i++) { const sida = i % 2 ? 1 : -1, dx = sida * (700 + 380 * slump(i * 1.9)), fas = ((slump(i * 3.7) * 1700 + 900 * NU) % 1700) / 1700, y0 = my - 800 + fas * 1700, l = 220 + 260 * slump(i * 5.3), tona = Math.sin(Math.PI * fas);   // tonar in och ut, hoppar aldrig (flimmer)
    h += fartStreck(mx + dx, y0, l, slump(i), fs * tona); }
  // motorns låga: tänds liten, blir stor i lyftet, mindre när raketen saktar in vid månen
  const len = 150 * del(23.85, 24.1, NU) + 170 * del(24.3, 24.6, NU) + 120 * del(24.75, 24.9, NU) - 120 * del(35.0, 37.0, NU);
  for (const [Q, dv, n] of [[R, 0, 'k'], [RH, 1.2, 'h']]) { const nz = Q.tillVarld(RAKET.munstycke), b = boost(n); h += laga(nz[0], nz[1] - 6, lut(NU) + dv, len + 170 * b, NU + dv);
    for (let i = 0; i < 3; i++) { const u = (NU - BOOST[n][0] - 0.08 * i) / 1.1; if (u > 0 && u < 1) h += puff(nz[0] + (i - 1) * 50 * sm(u), nz[1] + 60 + 130 * sm(u), 26 + 34 * sm(u), 1 - sm((u - 0.4) / 0.6)); } }   // extralågan: en puffring när den tänds
  $('rok').innerHTML = h; }

// glitterregnet (i bild, inte i världen): silverprickar och små stjärnor som singlar ner lugnt och glest
function glitter() { const k = del(REGN, REGN + 1.2, NU); if (k <= 0) return '';
  let h = ''; for (let i = 0; i < 12; i++) { const sp = 70 + 70 * slump(i + 3), x = 60 + 1800 * slump(i * 1.7) + 22 * Math.sin(NU * 1.1 + i), y = (slump(i * 2.3) * 1200 + sp * (NU - REGN)) % 1240 - 80, stor = slump(i * 5.1) > 0.7;
    h += stor ? silverGnista(x, y, 13 + 10 * slump(i * 9.3), 15 * Math.sin(NU + i)) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 5 * slump(i * 4.4))}" fill="${slump(i * 6.1) > 0.5 ? '#fff' : '#DDE3EC'}"/>`; }
  return `<g opacity="${f1(0.7 * k)}">${h}</g>`; }   // glesare och svagare (Sanna 2026-12-02: "a bit less light effects")

// katten i fönstret: uttryck och pose per bild
function katt(id) {
  const L = F.katt.L, l = liv(0.6); let f, p = {};
  const jubel = puls(24.5, 24.8, 26.2, 26.7, NU), gl = puls(GLITTRAR - 0.1, GLITTRAR + 0.15, GLITTRAR + 1.0, GLITTRAR + 1.4, NU);
  if (id === '03e' || id === '04a' || id === '04b3') { const o = puls(29.4, 29.6, 30.6, 30.7, NU); f = o > 0.5 ? { ...ans(L, 'forvanad', 'forvanad', 1), titt: [9, -9] } : ans(L, 'glad', 'jatteglad', Math.max(jubel, gl)); p = { armar: [8 + 70 * jubel, 8 + 70 * jubel], rikt: 0.4 * o, upp: 0.5 * o }; }   // hunden drar ifrån: katten tittar upp efter den
  else if (id === '04b') { const b = del(31.7, 32.0, NU), j = puls(32.0, 32.25, 32.7, 32.95, NU); f = b < 0.5 ? { ...ans(L, 'forvanad', 'forvanad', 1), titt: [9, -10] } : { ...ans(L, 'glad', 'jatteglad', Math.max(0.6, j)), titt: [9 * (1 - b), -10 * (1 - b)] }; p = { upp: 0.5 * (1 - b) + 0.3 * j, rikt: 0.35 * (1 - b), armar: [8 + 75 * j, 8 + 75 * j] }; }   // hunden ligger före (uppe till höger, där månen är): förvånad, sedan bestämd och ivrig, armarna upp: nu kör vi!
  else if (id === '04c') { const o = puls(35.6, 35.85, 36.2, 36.5, NU); f = ans(L, o > 0.5 ? 'forvanad' : 'glad', o > 0.5 ? 'forvanad' : 'jatteglad', o > 0.5 ? 1 : del(36.2, 36.6, NU)); p = { rikt: 0.55 * del(35.6, 36.0, NU), upp: 0.5 }; }
  else { f = kawaii(ans(L, 'glad', 'glad', 0), puls(37.85, 38.1, 40.0, 40.3, NU)); p = { rikt: 0.3, upp: 0.2 }; }
  let P = pos(L, p, l);
  // vinken i 04d: som ARMROR.vinka men högre i fönstret (höjd 82° ± 22° i bild: armen är kort, tassen ska upp bredvid kinden; Sanna 2026-12-02 "better wave"; 1,3 gånger/s, kroppen lutar med), räknad här eftersom kattens låsta
  // rigg saknar HAND. Armens vila −40,8° mätt ur kaj-arm-r.png (tassen (879, 632), axeln (813, 575)). In och ut på 0,35 s.
  let lyft = 0, dx = 0;
  if (id === '04d') { const j = puls(LINJE_T - 0.1, LINJE_T + 0.2, 39.6, 39.9, NU); P = { ...P, armar: [8 + 70 * j, 8 + 70 * j] }; f = ans(L, 'glad', 'jatteglad', Math.max(0.3, j)); }   // mållinjen: jublar med armarna upp (helbild)
  if (false) {   // vinken (förra sången, närbild) (Sanna 2026-12-02): katten lutar kroppen åt vänster och glider lite åt vänster i fönstret,
    // så att högerarmen syns inne i fönstret och vinkar vanligt bredvid huvudet (mjuk sinus, 1,25 gånger/s)
    const k = puls(37.85, 38.25, 40.0, 40.4, NU), w = 2 * Math.PI * 1.25 * (NU - 38.2), s = NU < 38.2 ? 0 : Math.sin(w) * del(38.2, 38.45, NU);
    lyft = -14 * k; dx = -22 * k;
    P = { ...P, armar: [P.armar[0], lerp(P.armar[1], 62 + 14 * s + 40.8, k)], fram: [P.fram?.[0] || 0, 0], luta: (P.luta || 0) + k * (LUTA_V + 1.5 * s) }; }
  stallKatt(F.katt, lyft, dx); F.katt.rita(f, P, false);
  // vinken: kattens målade högerarm sträcker sig ut ur fönsteröppningen och över kanten (axeln inne i öppningen, aldrig genom skrovet)
  const ut = false; F.arm.vis(false);   // ingen armkopia framför kroppen (Sanna 2026-12-02: armen bakom kroppen, kanten ändras inte): kattens egen arm vinkar bakom kroppen
  if (ut) { stallKatt(F.arm, lyft, dx); F.arm.rita(f, P, false); }   // samma axel som katten inne i fönstret: armen fortsätter ut över kanten
}

// hunden i sitt fönster: jublar i lyftet och på "glittrar", tittar upp mot månen i 04b2, jublar över mållinjen
function hund(id) {
  const L = F.hund.L, jubel = Math.max(puls(24.6, 24.9, 26.2, 26.7, NU), puls(GLITTRAR, GLITTRAR + 0.25, GLITTRAR + 1.0, GLITTRAR + 1.4, NU), puls(LINJE_T - 0.1, LINJE_T + 0.2, 39.6, 39.9, NU));
  const ser = id === '04b2' ? del(33.7, 33.95, NU) : 0, kom = id === '04b2' ? puls(33.1, 33.3, 33.55, 33.7, NU) : 0;   // 04b2: jublar att den ligger före, ser sedan silverraketen komma bakifrån (ner till vänster)
  const f = ser > 0.5 ? { ...ans(L, 'forvanad', 'forvanad', 1), titt: [-9, 8] } : ans(L, 'glad', 'jatteglad', Math.max(jubel, kom));
  stallKatt(F.hund); F.hund.rita(f, pos(L, { rikt: -0.2 - 0.25 * ser, upp: 0, armar: [8 + 70 * Math.max(jubel, kom), 8 + 70 * Math.max(jubel, kom)] }, liv(0.6)), false);
}
// mållinjen: en rad silverstjärnor med ansikten tvärs över himlen, nosarna passerar den exakt samtidigt (LINJE_T); stjärnorna hoppar och jublar.
// Raketerna går mellan stjärnorna, aldrig genom dem. Prickarna mellan stjärnorna ligger bakom raketerna.
const LINJE_X = [-1010, -800, 0, 800, 1010];
function mallinje() { if (NU < 37.5) return '';
  const px = mittPar(LINJE_T)[0], y0 = LINJE_Y;
  let h = '';
  for (let k = -15; k <= 15; k++) h += `<circle cx="${f1(px + k * 70)}" cy="${f1(y0 + 5 * Math.sin(k * 1.3 + NU * 2))}" r="7" fill="#E6EBF2" opacity="0.85"/>`;
  LINJE_X.forEach((dx, i) => { const a = LINJE_T + 0.05 * Math.abs(i - 2), hopp = 46 * bump(a, a + 0.45, NU) + 26 * bump(a + 0.5, a + 0.85, NU), gl = NU > LINJE_T - 0.05 ? 1 : 0;
    h += stjarna(px + dx, y0 - hopp + 6 * Math.sin(NU * 2.1 + i), dx ? 66 : 58, 7 * Math.sin(NU * 2.6 + i * 1.7) + 12 * gl * Math.sin(2 * Math.PI * (NU - a) / 0.5) * bump(a, a + 1.2, NU), gl); });
  return h; }

// silverskimret sveper snett över himlen innan månen glider in (som vingskuggan i 008), i världen bakom raketen
function skimmer(t, cx, cy) { const u = (t - 35.45) / 0.6; if (u <= 0 || u >= 1) return ''; const x = cx + lerp(-1300, 1300, sm(u)), o = Math.sin(Math.PI * u);
  let h = `<defs><linearGradient id="skimband" x1="0" x2="1"><stop offset="0" stop-color="#E6ECF5" stop-opacity="0"/><stop offset="0.5" stop-color="#F4F7FC" stop-opacity="0.35"/><stop offset="1" stop-color="#E6ECF5" stop-opacity="0"/></linearGradient></defs>`;
  h += `<rect x="${(x - 170).toFixed(1)}" y="${(cy - 900).toFixed(1)}" width="340" height="1800" fill="url(#skimband)" opacity="${o.toFixed(2)}" transform="rotate(22 ${x.toFixed(1)} ${cy.toFixed(1)})"/>`;
  for (let i = 0; i < 6; i += 2) { const yy = cy - 420 + i * 170, xx = x + (yy - cy) * Math.tan(22 * Math.PI / 180) * -1 + 40 * Math.sin(i * 2.3); h += silverGnista(xx, yy, (14 + 8 * (i % 3)) * o, 40 * t + i * 30); }
  return h; }
// kattens blick: insidan runt det runda fönstret (skärmens koordinater, mellangrå som insidan, silverring)
function fonsterRam(t) { const r = 430, cx = 960, cy = 540 + 6 * Math.sin(t * 9);
  return `<path d="M-20 -20H1940V1100H-20Z M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z" fill="#868F9E" fill-rule="evenodd"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="#C9D1DD" stroke-width="48"/><circle cx="${cx}" cy="${cy}" r="${r + 44}" fill="none" stroke="#747C8A" stroke-width="6" opacity="0.6"/>
    <path d="M${cx - r * 0.62} ${cy - r * 0.55} A${r * 0.85} ${r * 0.85} 0 0 1 ${cx - r * 0.05} ${cy - r * 0.84}" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="0.35"/>
    ${[[220, 300], [1700, 260], [1760, 820]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#B9C1CD"/>`).join('')}`; }
const LUTA_V = Number(new URLSearchParams(location.search).get('luta') ?? -9);   // kroppen lutar åt vänster i vinken
// tre stora moln med luckor emellan sveper förbi i klättringen (Sanna 2026-12-02: "remove cloud band", "maybe 3 spaced out bigger clouds"):
// ett till vänster och ett till höger framför raketen, ett i mitten bakom den (katten syns hela tiden). Räknas i bild, läggs i världen genom K.
const MOLNBAND = [[90, 0, 1.0, 215, 1], [960, 520, 0.8, 190, 0], [1850, 250, 1.1, 230, 1]];   // ytterkanterna och mitten (bakom): fönstren syns hela tiden   // [x, försprång, fart, storlek, framför]
function molnband(t, K) { const u = (t - 28.6) / 1.9; if (u <= 0 || u >= 1) return ['', ''];
  const ut = ['', ''];
  MOLNBAND.forEach(([x, dy, v, r, fram]) => { const sy = lerp(-380, 1460, u * v) + dy - 260, wx = K.cx + (x - 960) / K.z, wy = K.cy + (sy - 540) / K.z, q = r / K.z;
    ut[fram] += `<g fill="${fram ? '#FFFBEF' : '#F3EAD3'}"><ellipse cx="${f1(wx)}" cy="${f1(wy)}" rx="${f1(q * 1.6)}" ry="${f1(q * .8)}"/><circle cx="${f1(wx - q * .6)}" cy="${f1(wy - q * .35)}" r="${f1(q * .65)}"/><circle cx="${f1(wx + q * .55)}" cy="${f1(wy - q * .45)}" r="${f1(q * .6)}"/><circle cx="${f1(wx)}" cy="${f1(wy - q * .6)}" r="${f1(q * .7)}"/></g>`; });
  return ut; }
window.seek = t => {
  NU = Math.min(tillGammal(21.9 + t), T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
  const [x, y] = [fotX(NU), fotY(NU)], v = lut(NU), [mx, my] = raketMitt(NU), [px, py] = mittPar(NU);
  const darr = 0.6 * puls(23.9, 24.0, 24.3, 24.4, NU) + puls(24.3, 24.4, 24.75, 24.85, NU), sy = 1 - 0.07 * del(24.3, 24.55, NU) * (1 - del(24.78, 24.88, NU)) + 0.08 * bump(24.8, 25.3, NU);   // mullret (lätt darr), huk till "Wiii", sträcker sig i lyftet (granskningen D1)
  stallRaket(R, x + 3.5 * Math.sin(NU * 57) * darr, y, v + 0.8 * Math.sin(NU * 43) * darr, RS, sy); glans(R, (NU - GLITTRAR + 0.2) / 0.9, NU); katt(id);
  stallRaket(RH, x + dxH(NU) + 3.5 * Math.sin(NU * 53 + 1) * darr, y + dyH(NU), v + 1.2 * Math.sin((NU - 24.4) * 1.1) * del(25, 26.5, NU) + 0.8 * Math.sin(NU * 47) * darr, RS, sy); glans(RH, -1, NU); hund(id); rok();
  const vf = R.tillVarld(RAKET.fonster), vfH = RH.tillVarld(RAKET.fonster);
  // kameran per bild (z, mitt i världen)
  let K;
  // kullen slutar i y 1072: kameran står kvar i x och går aldrig ner, tills kullen är ute ur bild
  const cyU = Math.min(540, lerp(540, my + 60, del(24.65, 25.4, NU))), cxU = lerp(960, mx + 40, del(-150, -700, cyU));
  // enklare och närmare (Sanna 2026-12-02): helbild bara i lyftet, sedan halvnära, närbilder på katten och raketen + månen
  // stilla, närmare utsnitt; högst en åkning per rad, 0,6–1,7 s, med stopp (granskningen p. 11, 2026-12-02)
  if (id === '03e') K = kamera(1.0, 960, 510);   // stilla: raketen lämnar bilden uppåt, röken ligger kvar på kullen   // helbild: motorn tänds, raketen darrar och lyfter (kameran följer bara uppåt)
  else if (id === '04a') { const u = sm((NU - (GLITTRAR - 0.2)) / 1.0); K = kamera(lerp(1.0, 1.12, u), px, py - lerp(40, 90, u)); }   // båda raketerna sida vid sida, en åkning in på "glittrar"
  else if (id === '04b') K = kamera(2.0 * zSkott(NU, 31.7, 33.0, 0.05), vf[0] + 170, vf[1] - 120);   // katten till vänster i bild, tittar upp till höger (hunden före, månen); månen är alltid uppe till höger (Sanna 2026-12-03)
  else if (id === '04b2') K = kamera(2.0, vfH[0] + 170, vfH[1] - 120);
  else if (id === '04b3') K = kamera(1.0, px, py - 60);   // helbild: silverraketen kommer ikapp med extralågan, jämsides och vickar   // hunden i sitt fönster, månen uppe till höger   // stilla: katten nere till vänster, månen uppe till höger
  else if (id === '04c') { const pk = sm((NU - 35.5) / 1.1); K = kamera(lerp(0.95, 1.05, pk), px + lerp(220, 280, pk), py - lerp(240, 300, pk)); }   // en åkning mot månen
  else if (id === '04c2') K = kamera(lerp(1.35, 1.75, sm((NU - 36.6) / 1.2)), MANE_P[0], MANE_P[1] + 20);   // kattens blick: månen kommer närmare
  else K = kamera(0.92, mittPar(LINJE_T)[0], LINJE_Y + 200);   // 04d mållinjen: stilla helbild, raketerna stiger in och genom stjärnraden
  if (skak() > 0) K = kamera(K.z, K.cx + skak() * Math.sin(NU * 61) / K.z, K.cy + skak() * Math.sin(NU * 47 + 1) / K.z);
  const pov = id === '04c2'; for (const g of ['raket', 'figurer', 'rok', 'gnistor']) $(g).style.visibility = pov ? 'hidden' : '';
  // månen glider in från höger i rymden och ler; blinkar på "Hej, hej"
  // månen kommer långt bortifrån: liten, snurrar och växer till full storlek, mjukt ut (filmiskt, Sanna 2026-12-02)
  const mk = kl((NU - 35.6) / 1.5), me = 1 - Math.pow(1 - mk, 3), mr = MANE_R * (0.7 + 0.3 * me), mrot = -180 * (1 - me) + 6 * Math.sin(NU * 0.9);
  const mg = 0, mb = Math.max(bump(36.55, 36.75, NU), bump(38.4, 38.6, NU));
  const m4b = id === '04b2' ?   // 04b: ingen måne (hundens raket ligger före uppe till höger, månen skulle hamna bakom den)
    (() => { const g = 150 + 30 * del(31.5, 31.9, NU) + 30 * del(33.3, 33.7, NU), [wx, wy] = [K.cx + (1500 - 960) / K.z, K.cy + (250 - 540) / K.z];   // 04b: uppe till vänster om katten, 04b2: uppe till höger om hunden   // 04b: månen uppe till höger, växer lite på varje rad (granskningen p. 4)
    return mane(wx, wy + 4 * Math.sin(NU * 1.2) / K.z, g / K.z, { sken: 0.8, le: 1 + 0.4 * del(31.6, 32.0, NU), titt: [-8, 6], blink: bump(33.9, 34.1, NU) }); })() : '';
  $('mane').innerHTML = mallinje() + m4b + skimmer(NU, px + 300, py - 190) + (id === '04c' ? mane(K.cx + (1470 + 170 * (1 - me) - 960) / K.z, K.cy + (270 + 40 * (1 - me) - 540) / K.z + 6 * Math.sin(NU * 1.2), (120 + 90 * me) / K.z, { rot: mrot, sken: me * 0.8, le: 1 + 0.4 * del(36.0, 36.4, NU), blink: mb, titt: [-8, 4] }) : '')   // 04c "Hej, hej, månen!": månen kommer in uppe till höger i bild
    + (NU > 36.6 ? mane(MANE_P[0], MANE_P[1] + 6 * Math.sin(NU * 1.2), mr, { rot: mrot, sken: me * (0.7 + 0.3 * Math.sin(NU * 2.4)),  le: 1 + 0.4 * del(36.0, 36.4, NU) + 0.6 * del(36.7, 37.5, NU), blink: mb, titt: pov ? [0, 6] : [-8, 4] }) : '');
  // gnistor runt raketen på "glittrar"
  const [hx, hy] = raketMittH(NU);
  $('gnistor').innerHTML = [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(mx + a * 300 * RS, my + b * 420 * RS, 30 * bump(GLITTRAR + d, GLITTRAR + d + 0.9, NU), 20 * (NU - GLITTRAR))
    + silverGnista(hx + a * 300 * RS, hy + b * 420 * RS, 26 * bump(GLITTRAR + d + 0.06, GLITTRAR + d + 0.96, NU), 20 * (NU - GLITTRAR))).join('')
    + [[mx, -1], [mx, 1], [hx, -1], [hx, 1]].map(([gx, s2], i) => silverGnista(gx + s2 * 90, LINJE_Y - 40 - 30 * (i % 2), 34 * bump(LINJE_T, LINJE_T + 0.9, NU), 30 * NU)).join('');   // gnistor vid nosarna när de passerar mållinjen
  const [mb0, mb1] = molnband(NU, K); $('bakmoln').innerHTML = mb0; $('frammoln').innerHTML = mb1;
  $('over').innerHTML = glitter() + (pov ? fonsterRam(NU) : '');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['glitter/glitter-4', LINJE_T, 0.5, 1.2], ['tindra/tindra-3', LINJE_T + 0.12, 0.35, 1.6], ['swoosh/swoosh-1', 25.0, 0.45, 1.4], ['sus/sus-1', 24.45, 0.7, 2.2], ['moln-puff/moln-puff-1', 24.5, 1.4, 1.2], ['moln-puff/moln-puff-2', 29.1, 0.8, 1.4], ['tindra/tindra-1', GLITTRAR, 0.25, 1.6], ['swoosh/swoosh-2', 30.8, 1.2, 1.2], ['glitter/glitter-1', REGN + 0.3, 0.38, 2.5], ['tindra/tindra-2', 36.6, 0.4, 1.6]]   // varje effekt toppar ca −20 till −24 dB i effekter.wav (granskningen p. 3, 2026-12-02)
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: Math.max(0, tillNy(s) - 21.9), vol, langd, fadeIn: 0.002 }))   // sus och puffen i lyftet (före 24,8) börjar direkt i klippet   // ingen 20 ms intoning: den åt upp attacken i tindra och puff
  // raketstarten (Sannas egen tagning, rocket_launch_#2): toppen på lyftet 24,6, tonas ner innan "Silver, silver" (25,4) så att den aldrig täcker sången
  .concat([{ fil: `${E}wiii/wiii-4.m4a`, t: 0, vol: 1.0, langd: 3.75, fade: 0.05 },   // hela wiii:et, sänks inte när sången kommer (Sanna 2026-12-02)
    { fil: `${E}raket-start/raket-start-2.m4a`, t: 0, ss: 1.35, vol: 0.55, langd: 1.6, fade: 1.1, fadeIn: 0.02 }]);   // mullret fortsätter från ../racet-start/
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket')); RH = byggRaket($('raket'), HUNDRAKET, '-h');
  F = { katt: ny('katt', R.inne, { kant: false }), arm: ny('katt', R.over), hund: ny('hund', RH.inne, { kant: false }) };
  stallKatt(F.katt); stallKatt(F.hund); F.arm.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
