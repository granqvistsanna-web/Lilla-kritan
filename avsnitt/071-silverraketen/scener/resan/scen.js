// 071 Silversången: resan upp (refrängen). window.DEL = 1 är refräng 1, sångtid 24,4–41,0 (storyboard 03e–04d; 04e är en kritövergång i skarven, landningen är i månscenen):
// raketen lyfter från den gröna kullen ("Wiii!"), stiger obrutet genom kobolt, molnbandet och det djupblå till rymden, där månen glider in, katten vinkar
// över fönsterkanten och molnen täcker uppifrån (ner till kullen). Allt räknas ur sångtiden NU. Storyboard: ../../storyboard-v2/storyboard.md
// Silverracet (Sanna 2026-12-03 "skip the dog and second rocket overall"): den ensamma resan tillbaka, i nya sångens tider. Koden räknar i
// den gamla sångens tider; KARTA gör om. Ny sångtid 21,3 klipp från cockpit (motorn) · 21,9 "Wiii!" · 23,0 "Silver, silver" · 27,5 "Upp till månen" ·
// 32,5 "Hej, hej, månen!" · 34,9–36,3 "Här kommer vi!" (katten vinkar vid månen); sedan kritövergången till månen (racet-manen/).
// Supersnabba Silver Raket (2026-12-03, ../../rader.txt): klipp från cockpit 22,3 · "Wiii!" 22,5 · "Supersnabba silver raket!" 25,4 (04a) · "Upp, upp, upp till månen!" 29,9 (04b)
// · "Förbi månen, hej, hej, hej!" (vinken på första "hej" 34,7, 04c) · "Till en silver planet!" 36,4 (04d) · månscenen från ekot "Silver planet!" 38,7. Farten 0,5–1,4×.
const KARTA = [[22.3, 24.1], [25.4, 25.58], [29.9, 30.6], [34.7, 35.5], [36.4, 37.8], [38.7, 39.2]];   // [ny, gammal]
const kartlagg = (t, a, b) => { for (let i = 0; i < KARTA.length - 1; i++) if (t <= KARTA[i + 1][a] || i === KARTA.length - 2) { const [p, q] = [KARTA[i], KARTA[i + 1]]; return p[b] + (t - p[a]) * (q[b] - p[b]) / (q[a] - p[a]); } };
const tillGammal = t => kartlagg(t, 0, 1), tillNy = t => kartlagg(t, 1, 0), S0 = 22.3, S1 = 38.7;
const T0 = 23.89, T1 = 39.2;   // gammal tid (banan räknas från T0)   // 23,89: klippet från cockpit på slaget (granskningen p. 9, 2026-12-02); motorn och lyftet i en bild   // 23,8: motorn tänds medan raketen står kvar (närbild), lyftet 24,4
window.DURATION = S1 - S0; window.SANG = [S0, S1];

// --- raketens bana: farten (px/s i världen) integreras en gång -------------------------------------------------------------------
const FOT0 = [960, 900], RS = 1.05;   // mitt i bild, större, som kullen (samma som scener/kullen: fot [960, 900], RS 1.05, djuren på y 905, alla 327 px höga; nosen syns i helbild)                    // raketens fot på kullen, skalan (ca 780 px hög i helbild; större, Sanna 2026-12-02)
const fart = t => t < 24.4 ? 0 : t < 25.7 ? 380 * sm((t - 24.4) / 1.3) : t < 35.0 ? 380 : t < 37.0 ? lerp(380, 70, sm((t - 35) / 2)) : 70;
const BANA = (() => { const b = [], dt = 1 / 120; let y = FOT0[1]; for (let t = T0 - 1; t <= T1 + 1; t += dt) { b.push(y); y -= fart(t) * dt; } return b; })();
const fotY = t => { if (t < 25.58) return FOT0[1] - 1150 * Math.pow(kl((t - 24.8) / 0.6), 2.2);   // 03e: står kvar till "Wiii", accelererar sedan ut ur bildens överkant ca 25,3 (granskningen D1)
  const i = (t - (T0 - 1)) * 120, a = Math.floor(kl(i, 0, BANA.length - 2)); return lerp(BANA[a], BANA[a + 1], kl(i - a)); };   // 04a och framåt: samma bana som förut
const fotX = t => FOT0[0] - 200 * del(24.9, 27.5, t) + 8 * Math.max(0, t - 27.5) + 26 * Math.sin((t - 24.4) * 0.9) * del(25, 26.5, t);
const lut = t => 8 * del(24.8, 26.2, t) + 2.2 * Math.sin((t - 24.4) * 1.3) * del(25, 26.5, t);
const MITT = (RAKET.fot - RAKET.mitt[1]) * RS;          // från foten upp till raketens mitt
const raketMitt = t => [fotX(t), fotY(t) - MITT];
const MANE_P = (() => { const [x, y] = raketMitt(37.8); return [x + 635, y - 365]; })(), MANE_R = 230;

// --- bilderna (sångtid) -----------------------------------------------------------------------------------------------------------
const ID = [['03e', 23.89], ['04a', 25.58], ['04b', 30.6], ['04c', 35.5], ['04d', 37.8]]   // 04c2 (kattens blick genom fönstret) utgick (Sanna 2026-12-03 feedback 0:42 "polish flow"): tre klipp på 2 s blev hackigt;   // 04e är kritövergången (b, snurra) till månscenen, läggs på i skarven 40,1–42,2 (kritovergang, Sanna 2026-12-02)
const GLITTRAR = 28.0, REGN = 32.3, BLAND = [37.3, 38.4];   // åkningen från månbilden in till fönstret (gammal tid)

// --- världen -----------------------------------------------------------------------------------------------------------------------
$('himmel').innerHTML = remsaBild();
let F, R;

// rökpuffar: en per slag ur munstycket, de stannar i världen och växer, så att raketen lämnar ett spår
function rok() { let h = '';
  for (let i = Math.ceil((NU - 1.5 - TAKT0) / BEAT); i * BEAT + TAKT0 <= NU; i++) { const t0 = i * BEAT + TAKT0, u = (NU - t0) / 1.5; if (t0 < 24.35 || u < 0 || u >= 1) continue;
    const r0 = raketMitt(t0), v = lut(t0) * Math.PI / 180, d = RAKET.munstycke[1] - RAKET.mitt[1], x = r0[0] - Math.sin(v) * d * RS, y = r0[1] + Math.cos(v) * d * RS;
    h += puff(x - 30 * u * Math.sin(i), y + 40 + 60 * sm(u), 34 + 56 * Math.sqrt(u), 1 - sm((u - 0.45) / 0.55)); }
  // lyftet: ett moln av puffar runt foten som breder ut sig längs golvet
  for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const u = (NU - 23.95 - 0.12 * k) / 2.2; if (u > 0 && u < 1) h += puff(FOT0[0] + dx * (40 + 230 * sm(u)), FOT0[1] - 10 - 40 * sm(u), 30 + 50 * sm(u), 1 - sm((u - 0.55) / 0.45)); }
  // fartstreck: vita kritstreck som susar förbi bredvid raketen i farten (i världen, så de följer kameran)
  const fs = del(25.0, 25.6, NU) * (1 - del(34.6, 35.6, NU)), [mx, my] = raketMitt(NU);
  if (fs > 0) for (let i = 0; i < 12; i++) { const sida = i % 2 ? 1 : -1, dx = sida * (320 + 380 * slump(i * 1.9)), fas = ((slump(i * 3.7) * 1700 + 900 * NU) % 1700) / 1700, y0 = my - 800 + fas * 1700, l = 220 + 260 * slump(i * 5.3), tona = Math.sin(Math.PI * fas);   // tonar in och ut, hoppar aldrig (flimmer)
    h += fartStreck(mx + dx, y0, l, slump(i), fs * tona); }
  // motorns låga: tänds liten, blir stor i lyftet, mindre när raketen saktar in vid månen
  const len = 150 * del(23.85, 24.1, NU) + 170 * del(24.3, 24.6, NU) + 120 * del(24.75, 24.9, NU) - 200 * del(35.0, 37.0, NU), nz = R.tillVarld(RAKET.munstycke);
  h += laga(nz[0], nz[1] - 6, lut(NU), len, NU);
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
  if (id === '03e' || id === '04a') { f = ans(L, 'glad', 'jatteglad', Math.max(jubel, gl)); p = { armar: [8 + 70 * jubel, 8 + 70 * jubel] }; }
  else if (id === '04b') { const m = del(30.75, 31.1, NU); f = { ...ans(L, 'nyfiken', 'jatteglad', bump(31.6, 32.6, NU) * 0.8 + 0.2), titt: [9 * m, -10 * m] }; p = { upp: 0.5, rikt: 0.35 * m }; }   // tittar upp mot månen uppe till höger (granskningen p. 4)
  else if (id === '04c') { f = ans(L, 'glad', 'jatteglad', del(35.6, 35.9, NU)); p = { rikt: 0.4 * del(35.5, 35.9, NU), upp: 0.4 }; }   // glad och vinkar till månen på "hej, hej, hej" (bilden på orden)
  else { f = kawaii(ans(L, 'glad', 'glad', 0), puls(37.85, 38.1, 40.0, 40.3, NU)); p = { rikt: 0.3, upp: 0.2 }; }
  let P = pos(L, p, l);
  // vinken i 04d: som ARMROR.vinka men högre i fönstret (höjd 82° ± 22° i bild: armen är kort, tassen ska upp bredvid kinden; Sanna 2026-12-02 "better wave"; 1,3 gånger/s, kroppen lutar med), räknad här eftersom kattens låsta
  // rigg saknar HAND. Armens vila −40,8° mätt ur kaj-arm-r.png (tassen (879, 632), axeln (813, 575)). In och ut på 0,35 s.
  let lyft = 0, dx = 0;
  if (id === '04c' || id === '04d') {   // vinken (från "hej, hej, hej" i 04c och vidare över klippet i 04d, feedback 0:42 "polish flow") (Sanna 2026-12-02): katten lutar kroppen åt vänster och glider lite åt vänster i fönstret,
    // så att högerarmen syns inne i fönstret och vinkar vanligt bredvid huvudet (mjuk sinus, 1,25 gånger/s)
    const k = puls(35.6, 36.0, 40.0, 40.4, NU), w = 2 * Math.PI * 1.25 * (NU - 35.95), s = NU < 35.95 ? 0 : Math.sin(w) * del(35.95, 36.2, NU);
    lyft = -14 * k; dx = -22 * k;
    P = { ...P, armar: [P.armar[0], lerp(P.armar[1], 62 + 14 * s + 40.8, k)], fram: [P.fram?.[0] || 0, 0], luta: (P.luta || 0) + k * (LUTA_V + 1.5 * s) }; }
  stallKatt(F.katt, lyft, dx); F.katt.rita(f, P, false);
  // vinken: kattens målade högerarm sträcker sig ut ur fönsteröppningen och över kanten (axeln inne i öppningen, aldrig genom skrovet)
  const ut = false; F.arm.vis(false);   // ingen armkopia framför kroppen (Sanna 2026-12-02: armen bakom kroppen, kanten ändras inte): kattens egen arm vinkar bakom kroppen
  if (ut) { stallKatt(F.arm, lyft, dx); F.arm.rita(f, P, false); }   // samma axel som katten inne i fönstret: armen fortsätter ut över kanten
}

// silverskimret sveper snett över himlen innan månen glider in (som vingskuggan i 008), i världen bakom raketen
function skimmer(t, cx, cy) { const u = (t - 35.45) / 0.6; if (u <= 0 || u >= 1) return ''; const x = cx + lerp(-1300, 1300, sm(u)), o = Math.sin(Math.PI * u);
  let h = `<defs><linearGradient id="skimband" x1="0" x2="1"><stop offset="0" stop-color="#E6ECF5" stop-opacity="0"/><stop offset="0.5" stop-color="#F4F7FC" stop-opacity="0.35"/><stop offset="1" stop-color="#E6ECF5" stop-opacity="0"/></linearGradient></defs>`;
  h += `<rect x="${(x - 170).toFixed(1)}" y="${(cy - 900).toFixed(1)}" width="340" height="1800" fill="url(#skimband)" opacity="${o.toFixed(2)}" transform="rotate(22 ${x.toFixed(1)} ${cy.toFixed(1)})"/>`;
  for (let i = 0; i < 6; i += 2) { const yy = cy - 420 + i * 170, xx = x + (yy - cy) * Math.tan(22 * Math.PI / 180) * -1 + 40 * Math.sin(i * 2.3); h += silverGnista(xx, yy, (14 + 8 * (i % 3)) * o, 40 * t + i * 30); }
  return h; }
// månen i silver mot den blå himlen (feedback 0:39): en smal kall kant precis utanför och ett litet blänk uppe till vänster som tindrar sakta (var 2,4 s)
function maneGlans(x, y, r, z) { const q = ((NU % 2.4) + 2.4) % 2.4 / 2.4, g = Math.sin(Math.PI * kl(q / 0.4)) ** 2;
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.03)}" fill="none" stroke="#DCE6FF" stroke-width="${f1(r * 0.06)}" opacity="0.3"/>` +
    (g > 0.02 ? silverGnista(x - 0.55 * r, y - 0.6 * r, (16 / z) * g, 30 * NU) : ''); }
// kattens blick: insidan runt det runda fönstret (skärmens koordinater, mellangrå som insidan, silverring)
function fonsterRam(t) { const r = 430, cx = 960, cy = 540 + 6 * Math.sin(t * 9);
  return `<path d="M-20 -20H1940V1100H-20Z M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z" fill="#868F9E" fill-rule="evenodd"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="#C9D1DD" stroke-width="48"/><circle cx="${cx}" cy="${cy}" r="${r + 44}" fill="none" stroke="#747C8A" stroke-width="6" opacity="0.6"/>
    <path d="M${cx - r * 0.62} ${cy - r * 0.55} A${r * 0.85} ${r * 0.85} 0 0 1 ${cx - r * 0.05} ${cy - r * 0.84}" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="0.35"/>
    ${[[220, 300], [1700, 260], [1760, 820]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#B9C1CD"/>`).join('')}`; }
const LUTA_V = Number(new URLSearchParams(location.search).get('luta') ?? -9);   // kroppen lutar åt vänster i vinken
// tre stora moln med luckor emellan sveper förbi i klättringen (Sanna 2026-12-02: "remove cloud band", "maybe 3 spaced out bigger clouds"):
// ett till vänster och ett till höger framför raketen, ett i mitten bakom den (katten syns hela tiden). Räknas i bild, läggs i världen genom K.
const MOLNBAND = [[250, 0, 1.0, 215, 1], [960, 520, 0.8, 190, 0], [1680, 250, 1.1, 230, 1]];   // [x, försprång, fart, storlek, framför]
function molnband(t, K) { const u = (t - 28.6) / 1.9; if (u <= 0 || u >= 1) return ['', ''];
  const ut = ['', ''];
  MOLNBAND.forEach(([x, dy, v, r, fram]) => { const sy = lerp(-380, 1460, u * v) + dy - 260, wx = K.cx + (x - 960) / K.z, wy = K.cy + (sy - 540) / K.z, q = r / K.z;
    ut[fram] += `<g fill="${fram ? '#FFFBEF' : '#F3EAD3'}"><ellipse cx="${f1(wx)}" cy="${f1(wy)}" rx="${f1(q * 1.6)}" ry="${f1(q * .8)}"/><circle cx="${f1(wx - q * .6)}" cy="${f1(wy - q * .35)}" r="${f1(q * .65)}"/><circle cx="${f1(wx + q * .55)}" cy="${f1(wy - q * .45)}" r="${f1(q * .6)}"/><circle cx="${f1(wx)}" cy="${f1(wy - q * .6)}" r="${f1(q * .7)}"/></g>`; });
  return ut; }
window.seek = t => {
  NU = Math.min(tillGammal(S0 + t), T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
  const [x, y] = [fotX(NU), fotY(NU)], v = lut(NU), [mx, my] = raketMitt(NU);
  const darr = 0.6 * puls(23.9, 24.0, 24.3, 24.4, NU) + puls(24.3, 24.4, 24.75, 24.85, NU), sy = 1 - 0.07 * del(24.3, 24.55, NU) * (1 - del(24.78, 24.88, NU)) + 0.08 * bump(24.8, 25.3, NU);   // mullret (lätt darr), huk till "Wiii", sträcker sig i lyftet (granskningen D1)
  stallRaket(R, x + 3.5 * Math.sin(NU * 57) * darr, y, v + 0.8 * Math.sin(NU * 43) * darr, RS, sy); glans(R, (NU - GLITTRAR + 0.2) / 0.9, NU); katt(id); rok();
  const vf = R.tillVarld(RAKET.fonster);
  // kameran per bild (z, mitt i världen)
  let K;
  // kullen slutar i y 1072: kameran står kvar i x och går aldrig ner, tills kullen är ute ur bild
  const cyU = Math.min(540, lerp(540, my + 60, del(24.65, 25.4, NU))), cxU = lerp(960, mx + 40, del(-150, -700, cyU));
  // enklare och närmare (Sanna 2026-12-02): helbild bara i lyftet, sedan halvnära, närbilder på katten och raketen + månen
  // stilla, närmare utsnitt; högst en åkning per rad, 0,6–1,7 s, med stopp (granskningen p. 11, 2026-12-02)
  if (id === '03e') K = kamera(1.0, 960, 510);   // stilla: raketen lämnar bilden uppåt, röken ligger kvar på kullen   // helbild: motorn tänds, raketen darrar och lyfter (kameran följer bara uppåt)
  else if (id === '04a') { const u = sm((NU - (GLITTRAR - 0.2)) / 1.0); K = kamera(lerp(1.55, 1.85, u), mx + lerp(20, 60, u), my - lerp(80, 150, u)); }   // halvnära, en åkning in på "glittrar"
  else if (id === '04b') { const u = sm((NU - 30.6) / 4.9); K = kamera(lerp(1.6, 1.66, u), vf[0] + 200, vf[1] - 125); }   // QA 2026-12-03 kväll: hela raketen i sidled (minst 5 % luft till vänster), nosen i bild (förut 2,0–2,1 kring vf + 260: vänsterkanten kapad 0:38–0:43)   // en långsam åkning in (inte stilla i 4,8 s)   // stilla: katten nere till vänster, månen uppe till höger
  // 04c → 04d utan hårt klipp (Sanna 2026-12-03 12:28, 0:44 "improve transition"): kameran åker in från månbilden till fönstret på 1,1 s, månen glider ut till höger
  // och silverplaneten växer fram; förut ett klipp från helbild till närbild på 37,8
  else if (id === '04c' || NU < BLAND[1]) { const pk = sm((NU - 35.5) / 2.2), c = [lerp(1.0, 1.3, pk), mx + lerp(300, 380, pk), my - 300], b = sm((NU - BLAND[0]) / (BLAND[1] - BLAND[0])), d = [1.8, vf[0] + 150, vf[1] - 141];   // = 04d:s början
    K = kamera(c[0] * Math.pow(d[0] / c[0], b), lerp(c[1], d[1], b), lerp(c[2], d[2], b)); }   // en lång, jämn åkning mot månen till planeten (04c2 utgick)
  else if (id === '04c2') K = kamera(lerp(1.35, 1.75, sm((NU - 36.6) / 1.2)), MANE_P[0], MANE_P[1] + 20);   // kattens blick: månen kommer närmare
  else { const u = sm((NU - BLAND[1]) / 1.5); K = kamera(lerp(1.8, 1.6, u), vf[0] + 150, vf[1] - 141); }   // QA 2026-12-03 kväll: hela raketen i sidled (minst 5 % luft till vänster), nosen i bild (förut 2,4 → 2,0)   // 04d: fönstret till vänster, silverplaneten uppe till höger (2026-12-03; förut fönstret i mitten)   // drar ut medan katten vinkar, stannar
  const pov = id === '04c2'; for (const g of ['raket', 'figurer', 'rok', 'gnistor']) $(g).style.visibility = pov ? 'hidden' : '';
  // månen glider in från höger i rymden och ler; blinkar på "Hej, hej"
  // månen kommer långt bortifrån: liten, snurrar och växer till full storlek, mjukt ut (filmiskt, Sanna 2026-12-02)
  // månen syns redan i 04b, så den snurrar inte in längre i 04c (feedback 0:39 "polish moon"): den står kvar och gungar lite, växer en aning
  const mk = kl((NU - 35.3) / 1.2), me = 1 - Math.pow(1 - mk, 3), mr = MANE_R * (0.92 + 0.08 * me), mrot = 6 * Math.sin(NU * 0.9);
  const mb_ = sm((NU - BLAND[0]) / (BLAND[1] - BLAND[0])) ** 1.6, MUT = [1300 * mb_, -420 * mb_];   // månen glider ut uppåt till höger i åkningen
  const mg = 0, mb = Math.max(bump(36.55, 36.75, NU), bump(38.4, 38.6, NU));
  // Sanna 2026-12-03 17:25, 0:40 "tajma upp upp upp med månens animation": månen hoppar upp ett steg och växer på varje "Upp" (UPPS, gammal tid för
  // ny sångtid 29,92 · 30,48 · 31,03), med en liten studs, och ler stort på "månen" (ny 31,7 → gammal 32,43); växer en sista gång på ekot "Månen!"
  const UPPS = [30.62, 31.19, 31.75], M_ORD = 32.43;
  const m4b = id === '04b' ? (() => { const st = UPPS.reduce((m, a) => m + del(a - 0.06, a + 0.16, NU), 0), st2 = UPPS.reduce((m, a) => m + bump(a + 0.1, a + 0.4, NU), 0);
    const g = 140 + 18 * st + 8 * st2 + 26 * del(33.3, 33.7, NU), [wx, wy0] = [K.cx + (1500 - 960) / K.z, K.cy + (305 - 540) / K.z], wy = wy0 - (16 * st - 5 * st2) / K.z;   // 04b: månen uppe till höger
    return maneGlans(wx, wy + 4 * Math.sin(NU * 1.2) / K.z, g / K.z, K.z) + mane(wx, wy + 4 * Math.sin(NU * 1.2) / K.z, g / K.z, { sken: 0.8, le: 1 + 0.5 * del(M_ORD - 0.1, M_ORD + 0.2, NU) + 0.15 * st2, titt: [-8, 6], blink: bump(33.9, 34.1, NU) }); })() : '';
  // 04d "Till en silver planet!" (Supersnabba Silver Raket, 2026-12-03): silverplaneten kommer fram uppe till höger, bortom månen, och växer; katten vinkar till den
  const p4d = NU >= 37.9 ? (() => { const u = sm((NU - 37.9) / 1.4), [wx, wy] = [K.cx + (1500 - 960) / K.z, K.cy + (270 - 540) / K.z];
    return planet(wx, wy + 4 * Math.sin(NU * 1.2) / K.z, (40 + 160 * u) / K.z, { le: 1.2 + 0.3 * u, titt: [-10, 6], blink: bump(38.55, 38.75, NU) }); })() : '';
  $('mane').innerHTML = p4d + m4b + skimmer(NU, mx + 300, my - 190) + (id === '04c' || NU < BLAND[1] ? maneGlans((MANE_P[0] + MUT[0]), (MANE_P[1] + MUT[1]) + 6 * Math.sin(NU * 1.2), mr, 1) + mane((MANE_P[0] + MUT[0]) + 40 * (1 - me), (MANE_P[1] + MUT[1]) + 6 * Math.sin(NU * 1.2), mr, { rot: mrot, sken: me * (0.7 + 0.3 * Math.sin(NU * 2.4)),  le: 1 + 0.4 * del(36.0, 36.4, NU) + 0.6 * del(36.7, 37.5, NU), blink: mb, titt: pov ? [0, 6] : [-8, 4] }) : '');
  // gnistor runt raketen på "glittrar"
  $('gnistor').innerHTML = [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(mx + a * 300 * RS, my + b * 420 * RS, 34 * bump(GLITTRAR + d, GLITTRAR + d + 0.9, NU), 20 * (NU - GLITTRAR))).join('');
  const [mb0, mb1] = molnband(NU, K); $('bakmoln').innerHTML = mb0; $('frammoln').innerHTML = mb1;
  $('over').innerHTML = glitter() + (pov ? fonsterRam(NU) : '');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['pschhh/pschhh-3', 24.3, 4, 2.4], ['swoosh/swoosh-1', 25.0, 0.45, 1.4], ['sus/sus-1', 24.45, 0.7, 2.2], ['moln-puff/moln-puff-1', 24.5, 1.4, 1.2], ['moln-puff/moln-puff-2', 29.1, 0.8, 1.4], ['tindra/tindra-1', GLITTRAR, 0.25, 1.6], ['swoosh/swoosh-2', 30.8, 1.2, 1.2], ['glitter/glitter-1', REGN + 0.3, 0.38, 2.5], ['tindra/tindra-2', 36.6, 0.4, 1.6]]   // varje effekt toppar ca −20 till −24 dB i effekter.wav (granskningen p. 3, 2026-12-02)
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: Math.max(0, tillNy(s) - S0), vol, langd, fadeIn: 0.002 }))   // ingen 20 ms intoning: den åt upp attacken i tindra och puff
  // raketstarten (Sannas egen tagning, rocket_launch_#2): toppen på lyftet 24,6, tonas ner innan "Silver, silver" (25,4) så att den aldrig täcker sången
  .concat([{ fil: `${E}raket-start/raket-start-2.m4a`, t: 0, ss: 0.65, vol: 0.6, langd: 2.4, fade: 1.1, fadeIn: 0.15 }]);
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }), arm: ny('katt', R.over) };   // inga vänner på kullen (Sanna 2026-12-02)
  stallKatt(F.katt); F.arm.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
