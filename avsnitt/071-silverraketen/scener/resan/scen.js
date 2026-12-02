// 071 Silversången: resan upp (refrängen). window.DEL = 1 är refräng 1, sångtid 24,4–41,0 (storyboard 03e–04d; 04e är en kritövergång i skarven, landningen är i månscenen):
// raketen lyfter från den gröna kullen ("Wiii!"), stiger obrutet genom kobolt, molnbandet och det djupblå till rymden, där månen glider in, katten vinkar
// över fönsterkanten och molnen täcker uppifrån (ner till kullen). Allt räknas ur sångtiden NU. Storyboard: ../../storyboard-v2/storyboard.md
const T0 = 23.89, T1 = 41.0;   // 23,89: klippet från cockpit på slaget (granskningen p. 9, 2026-12-02); motorn och lyftet i en bild   // 23,8: motorn tänds medan raketen står kvar (närbild), lyftet 24,4
window.DURATION = T1 - T0; window.SANG = [T0, T1];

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
const ID = [['03e', 23.89], ['04a', 25.58], ['04b', 30.6], ['04c', 35.5], ['04c2', 36.6], ['04d', 37.8]];   // 04e är kritövergången (b, snurra) till månscenen, läggs på i skarven 40,1–42,2 (kritovergang, Sanna 2026-12-02)
const GLITTRAR = 28.0, REGN = 32.3;

// --- världen -----------------------------------------------------------------------------------------------------------------------
$('himmel').innerHTML = remsaBild();
// molnbandet framför raketen: några stora moln i bandets höjd som raketen åker igenom (bakom finns bandet i remsan)
const FRAMMOLN = [];   // inga moln framför raketen (enklare, Sanna 2026-12-02); bandet finns i remsan   // raketen åker mellan dem
$('frammoln').innerHTML = `<g fill="#FAF3E0">${FRAMMOLN.map(([x, y, b]) => [0, 1, 2, 3, 4].map(i => { const f = i / 4, r = b * (0.16 + 0.10 * Math.sin(f * Math.PI)); return `<circle cx="${f1(x - b / 2 + f * b)}" cy="${f1(y - r * 0.55)}" r="${f1(r)}"/>`; }).join('') + `<rect x="${f1(x - b * .62)}" y="${f1(y - b * .1)}" width="${f1(b * 1.24)}" height="${f1(b * .17)}" rx="${f1(b * .09)}"/>`).join('')}</g>`;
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
  else if (id === '04c') { const o = puls(35.6, 35.85, 36.2, 36.5, NU); f = ans(L, o > 0.5 ? 'forvanad' : 'glad', o > 0.5 ? 'forvanad' : 'jatteglad', o > 0.5 ? 1 : del(36.2, 36.6, NU)); p = { rikt: 0.55 * del(35.6, 36.0, NU), upp: 0.5 }; }
  else { f = kawaii(ans(L, 'glad', 'glad', 0), puls(37.85, 38.1, 40.0, 40.3, NU)); p = { rikt: 0.3, upp: 0.2 }; }
  let P = pos(L, p, l);
  // vinken i 04d: som ARMROR.vinka men högre i fönstret (höjd 82° ± 22° i bild: armen är kort, tassen ska upp bredvid kinden; Sanna 2026-12-02 "better wave"; 1,3 gånger/s, kroppen lutar med), räknad här eftersom kattens låsta
  // rigg saknar HAND. Armens vila −40,8° mätt ur kaj-arm-r.png (tassen (879, 632), axeln (813, 575)). In och ut på 0,35 s.
  let lyft = 0, dx = 0;
  if (id === '04d') {   // vinken (Sanna 2026-12-02): katten lutar kroppen åt vänster och glider lite åt vänster i fönstret,
    // så att högerarmen syns inne i fönstret och vinkar vanligt bredvid huvudet (mjuk sinus, 1,25 gånger/s)
    const k = puls(37.85, 38.25, 40.0, 40.4, NU), w = 2 * Math.PI * 1.25 * (NU - 38.2), s = NU < 38.2 ? 0 : Math.sin(w) * del(38.2, 38.45, NU);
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
// kattens blick: insidan runt det runda fönstret (skärmens koordinater, mellangrå som insidan, silverring)
function fonsterRam(t) { const r = 430, cx = 960, cy = 540 + 6 * Math.sin(t * 9);
  return `<path d="M-20 -20H1940V1100H-20Z M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z" fill="#868F9E" fill-rule="evenodd"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="none" stroke="#C9D1DD" stroke-width="48"/><circle cx="${cx}" cy="${cy}" r="${r + 44}" fill="none" stroke="#747C8A" stroke-width="6" opacity="0.6"/>
    <path d="M${cx - r * 0.62} ${cy - r * 0.55} A${r * 0.85} ${r * 0.85} 0 0 1 ${cx - r * 0.05} ${cy - r * 0.84}" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="0.35"/>
    ${[[220, 300], [1700, 260], [1760, 820]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#B9C1CD"/>`).join('')}`; }
const LUTA_V = Number(new URLSearchParams(location.search).get('luta') ?? -9);   // kroppen lutar åt vänster i vinken
// molnbandet sveper förbi FRAMFÖR raketen i klättringen (Sanna 2026-12-02: "cloud band pass over rocket"), två rader i olika fart,
// luckor mellan molnen så att katten skymtar, aldrig helt täckt
const MOLNBAND = [[40, 0, 125], [520, 50, 105], [1010, -10, 130], [1480, 40, 110], [1930, 0, 125], [280, 330, 80], [1250, 360, 85], [1720, 300, 70]];
function molnband(t) { const u = (t - 28.9) / 1.3; if (u <= 0 || u >= 1) return '';
  return MOLNBAND.map(([x, dy, r], i) => { const bak = i >= 5, y = lerp(-420, 1500, u * (bak ? 0.85 : 1.1) + (bak ? 0.08 : 0)) + dy;
    return `<g fill="${bak ? '#F3EAD3' : '#FFFBEF'}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 1.6)}" ry="${f1(r * .8)}"/><circle cx="${f1(x - r * .6)}" cy="${f1(y - r * .35)}" r="${f1(r * .65)}"/><circle cx="${f1(x + r * .55)}" cy="${f1(y - r * .45)}" r="${f1(r * .6)}"/><circle cx="${f1(x)}" cy="${f1(y - r * .6)}" r="${f1(r * .7)}"/></g>`; }).join(''); }
window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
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
  else if (id === '04b') K = kamera(2.0, vf[0] + 260, vf[1] - 120);   // stilla: katten nere till vänster, månen uppe till höger
  else if (id === '04c') { const pk = sm((NU - 35.5) / 1.1); K = kamera(lerp(1.0, 1.2, pk), mx + lerp(300, 360, pk), my - lerp(190, 230, pk)); }   // en åkning mot månen
  else if (id === '04c2') K = kamera(lerp(1.35, 1.75, sm((NU - 36.6) / 1.2)), MANE_P[0], MANE_P[1] + 20);   // kattens blick: månen kommer närmare
  else { const u = sm((NU - 37.8) / 1.5); K = kamera(lerp(2.7, 2.25, u), vf[0] - lerp(30, 120, u), vf[1] + lerp(-10, 30, u)); }   // drar ut medan katten vinkar, stannar
  const pov = id === '04c2'; for (const g of ['raket', 'figurer', 'rok', 'gnistor']) $(g).style.visibility = pov ? 'hidden' : '';
  // månen glider in från höger i rymden och ler; blinkar på "Hej, hej"
  // månen kommer långt bortifrån: liten, snurrar och växer till full storlek, mjukt ut (filmiskt, Sanna 2026-12-02)
  const mk = kl((NU - 35.6) / 1.5), me = 1 - Math.pow(1 - mk, 3), mr = MANE_R * (0.7 + 0.3 * me), mrot = -180 * (1 - me) + 6 * Math.sin(NU * 0.9);
  const mg = 0, mb = Math.max(bump(36.55, 36.75, NU), bump(38.4, 38.6, NU));
  const m4b = id === '04b' ? (() => { const g = 150 + 30 * del(31.5, 31.9, NU) + 30 * del(33.3, 33.7, NU), [wx, wy] = [K.cx + (1500 - 960) / K.z, K.cy + (250 - 540) / K.z];   // 04b: månen uppe till höger, växer lite på varje rad (granskningen p. 4)
    return mane(wx, wy + 4 * Math.sin(NU * 1.2) / K.z, g / K.z, { sken: 0.8, le: 1 + 0.4 * del(31.6, 32.0, NU), titt: [-8, 6], blink: bump(33.9, 34.1, NU) }); })() : '';
  $('mane').innerHTML = m4b + skimmer(NU, mx + 300, my - 190) + (NU > 35.6 ? mane(MANE_P[0] + 240 * (1 - me), MANE_P[1] + 60 * (1 - me) + 6 * Math.sin(NU * 1.2), mr, { rot: mrot, sken: me * (0.7 + 0.3 * Math.sin(NU * 2.4)),  le: 1 + 0.4 * del(36.0, 36.4, NU) + 0.6 * del(36.7, 37.5, NU), blink: mb, titt: pov ? [0, 6] : [-8, 4] }) : '');
  // gnistor runt raketen på "glittrar"
  $('gnistor').innerHTML = [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(mx + a * 300 * RS, my + b * 420 * RS, 34 * bump(GLITTRAR + d, GLITTRAR + d + 0.9, NU), 20 * (NU - GLITTRAR))).join('');
  $('over').innerHTML = molnband(NU) + glitter() + (pov ? fonsterRam(NU) : '');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['pschhh/pschhh-3', 24.3, 4, 2.4], ['swoosh/swoosh-1', 25.0, 0.45, 1.4], ['sus/sus-1', 24.45, 0.7, 2.2], ['moln-puff/moln-puff-1', 24.5, 1.4, 1.2], ['moln-puff/moln-puff-2', 29.1, 0.8, 1.4], ['tindra/tindra-1', GLITTRAR, 0.25, 1.6], ['swoosh/swoosh-2', 30.8, 1.2, 1.2], ['glitter/glitter-1', REGN + 0.3, 0.38, 2.5], ['tindra/tindra-2', 36.6, 0.4, 1.6]]   // varje effekt toppar ca −20 till −24 dB i effekter.wav (granskningen p. 3, 2026-12-02)
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd, fadeIn: 0.002 }))   // ingen 20 ms intoning: den åt upp attacken i tindra och puff
  // raketstarten (Sannas egen tagning, rocket_launch_#2): toppen på lyftet 24,6, tonas ner innan "Silver, silver" (25,4) så att den aldrig täcker sången
  .concat([{ fil: `${E}wiii/wiii-4.m4a`, t: 24.77 - T0, vol: 1.0, langd: 3.75, fade: 0.05 },   // hela wiii:et, sänks inte när sången kommer (Sanna 2026-12-02)
    { fil: `${E}raket-start/raket-start-2.m4a`, t: 23.9 - T0, ss: 0.45, vol: 0.6, langd: 2.4, fade: 1.1, fadeIn: 0.15 }]);
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }), arm: ny('katt', R.over) };   // inga vänner på kullen (Sanna 2026-12-02)
  stallKatt(F.katt); F.arm.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
