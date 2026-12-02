// 071 Silversången: resan upp (refrängen). window.DEL = 1 är refräng 1, sångtid 24,4–41,0 (storyboard 03e–04e):
// raketen lyfter från den gröna kullen ("Wiii!"), stiger obrutet genom kobolt, molnbandet och det djupblå till rymden, där månen glider in, katten vinkar
// över fönsterkanten och molnen täcker uppifrån (ner till kullen). Allt räknas ur sångtiden NU. Storyboard: ../../storyboard-v2/storyboard.md
const T0 = 23.8, T1 = 41.0;   // 23,8: motorn tänds medan raketen står kvar (närbild), lyftet 24,4
window.DURATION = T1 - T0; window.SANG = [T0, T1];

// --- raketens bana: farten (px/s i världen) integreras en gång -------------------------------------------------------------------
const FOT0 = [960, 900], RS = 1.05;   // mitt i bild, större, som kullen (samma som scener/kullen: fot [960, 900], RS 1.05, djuren på y 905, alla 327 px höga; nosen syns i helbild)                    // raketens fot på kullen, skalan (ca 780 px hög i helbild; större, Sanna 2026-12-02)
const fart = t => t < 24.4 ? 0 : t < 25.7 ? 380 * sm((t - 24.4) / 1.3) : t < 35.0 ? 380 : t < 37.0 ? lerp(380, 70, sm((t - 35) / 2)) : 70;
const BANA = (() => { const b = [], dt = 1 / 120; let y = FOT0[1]; for (let t = T0 - 1; t <= T1 + 1; t += dt) { b.push(y); y -= fart(t) * dt; } return b; })();
const fotY = t => { const i = (t - (T0 - 1)) * 120, a = Math.floor(kl(i, 0, BANA.length - 2)); return lerp(BANA[a], BANA[a + 1], kl(i - a)); };
const fotX = t => FOT0[0] - 200 * del(24.9, 27.5, t) + 8 * Math.max(0, t - 27.5) + 26 * Math.sin((t - 24.4) * 0.9) * del(25, 26.5, t);
const lut = t => 8 * del(24.8, 26.2, t) + 2.2 * Math.sin((t - 24.4) * 1.3) * del(25, 26.5, t);
const MITT = (RAKET.fot - RAKET.mitt[1]) * RS;          // från foten upp till raketens mitt
const raketMitt = t => [fotX(t), fotY(t) - MITT];
const MANE_P = (() => { const [x, y] = raketMitt(37.8); return [x + 635, y - 365]; })(), MANE_R = 230;

// --- bilderna (sångtid) -----------------------------------------------------------------------------------------------------------
const ID = [['03d2', 23.8], ['03e', 24.4], ['04a', 25.4], ['04b', 30.6], ['04c', 35.5], ['04c2', 36.6], ['04d', 37.8], ['04e', 40.3]];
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
    h += `<line x1="${f1(mx + dx)}" y1="${f1(y0)}" x2="${f1(mx + dx)}" y2="${f1(y0 + l)}" stroke="#fff" stroke-width="${f1(12 + 8 * slump(i))}" stroke-linecap="round" opacity="${f1(0.7 * fs * tona)}"/>`; }
  // motorns låga: tänds liten, blir stor i lyftet, mindre när raketen saktar in vid månen
  const len = 150 * del(23.85, 24.1, NU) + 230 * del(24.3, 24.6, NU) - 200 * del(35.0, 37.0, NU), nz = R.tillVarld(RAKET.munstycke);
  h += laga(nz[0], nz[1] - 6, lut(NU), len, NU);
  $('rok').innerHTML = h; }

// glitterregnet (i bild, inte i världen): silverprickar och små stjärnor som singlar ner lugnt och glest
function glitter() { const k = del(REGN, REGN + 1.2, NU); if (k <= 0) return '';
  let h = ''; for (let i = 0; i < 22; i++) { const sp = 70 + 70 * slump(i + 3), x = 60 + 1800 * slump(i * 1.7) + 22 * Math.sin(NU * 1.1 + i), y = (slump(i * 2.3) * 1200 + sp * (NU - REGN)) % 1240 - 80, stor = slump(i * 5.1) > 0.7;
    h += stor ? silverGnista(x, y, 13 + 10 * slump(i * 9.3), 15 * Math.sin(NU + i)) : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 5 * slump(i * 4.4))}" fill="${slump(i * 6.1) > 0.5 ? '#fff' : '#DDE3EC'}"/>`; }
  return `<g opacity="${f1(k)}">${h}</g>`; }

// katten i fönstret: uttryck och pose per bild
function katt(id) {
  const L = F.katt.L, l = liv(0.6); let f, p = {};
  const jubel = puls(24.5, 24.8, 26.2, 26.7, NU), gl = puls(GLITTRAR - 0.1, GLITTRAR + 0.15, GLITTRAR + 1.0, GLITTRAR + 1.4, NU);
  if (id === '03d2' || id === '03e' || id === '04a') { f = ans(L, 'glad', 'jatteglad', Math.max(jubel, gl)); p = { armar: [8 + 70 * jubel, 8 + 70 * jubel] }; }
  else if (id === '04b') { const t = del(REGN + 0.3, REGN + 0.8, NU) * (1 - del(34.2, 34.7, NU)); f = { ...ans(L, 'glad', 'jatteglad', 0.6 * t), titt: [9 * Math.sin((NU - REGN) * 1.6) * t, -6] }; p = { upp: 0.5, rikt: 0.2 * Math.sin((NU - REGN) * 1.6) * t }; }
  else if (id === '04c') { const o = puls(35.6, 35.85, 36.2, 36.5, NU); f = ans(L, o > 0.5 ? 'forvanad' : 'glad', o > 0.5 ? 'forvanad' : 'jatteglad', o > 0.5 ? 1 : del(36.2, 36.6, NU)); p = { rikt: 0.55 * del(35.6, 36.0, NU), upp: 0.5 }; }
  else { f = kawaii(ans(L, 'glad', 'glad', 0), puls(37.85, 38.1, 40.0, 40.3, NU)); p = { rikt: 0.3, upp: 0.2 }; }
  let P = pos(L, p, l);
  // vinken i 04d: som ARMROR.vinka men högre i fönstret (höjd 82° ± 22° i bild: armen är kort, tassen ska upp bredvid kinden; Sanna 2026-12-02 "better wave"; 1,3 gånger/s, kroppen lutar med), räknad här eftersom kattens låsta
  // rigg saknar HAND. Armens vila −40,8° mätt ur kaj-arm-r.png (tassen (879, 632), axeln (813, 575)). In och ut på 0,35 s.
  let lyft = 0, dx = 0;
  if (id === '04d' || id === '04e') {   // vinken (Sanna 2026-12-02): katten lutar kroppen åt vänster och glider lite åt vänster i fönstret,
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
  let h = `<defs><linearGradient id="skimband" x1="0" x2="1"><stop offset="0" stop-color="#E6ECF5" stop-opacity="0"/><stop offset="0.5" stop-color="#F4F7FC" stop-opacity="0.55"/><stop offset="1" stop-color="#E6ECF5" stop-opacity="0"/></linearGradient></defs>`;
  h += `<rect x="${(x - 170).toFixed(1)}" y="${(cy - 900).toFixed(1)}" width="340" height="1800" fill="url(#skimband)" opacity="${o.toFixed(2)}" transform="rotate(22 ${x.toFixed(1)} ${cy.toFixed(1)})"/>`;
  for (let i = 0; i < 6; i++) { const yy = cy - 420 + i * 170, xx = x + (yy - cy) * Math.tan(22 * Math.PI / 180) * -1 + 40 * Math.sin(i * 2.3); h += silverGnista(xx, yy, (14 + 8 * (i % 3)) * o, 40 * t + i * 30); }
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
  const darr = puls(23.9, 24.05, 24.45, 24.7, NU), sy = 1 - 0.05 * bump(24.15, 24.45, NU) + 0.06 * bump(24.45, 25.1, NU);   // darrar när motorn tänds, hukar, sträcker sig i lyftet
  stallRaket(R, x + 3.5 * Math.sin(NU * 57) * darr, y, v + 0.8 * Math.sin(NU * 43) * darr, RS, sy); glans(R, (NU - GLITTRAR + 0.2) / 0.9, NU); katt(id); rok();
  const vf = R.tillVarld(RAKET.fonster);
  // hunden och ugglan vinkar av på kullen, 0,25 s isär
  F.hund.stall(1430, 905, 0.46); F.hund.rita(ans(F.hund.L, 'glad', 'jatteglad', del(24.4, 24.7, NU)), pos(F.hund.L, { armar: [8, 8 + vink(24.45, 26.5)], rikt: -0.3, upp: 0.6 * del(24.6, 25.2, NU) }, liv(0.5)));
  F.uggla.stall(1705, 905, 0.43); F.uggla.rita(ans(F.uggla.L, 'glad', 'jatteglad', del(24.65, 24.95, NU)), pos(F.uggla.L, { armar: [8, 8 + vink(24.7, 26.5)], rikt: -0.3, upp: 0.6 * del(24.85, 25.45, NU) }, liv(0.5)));
  // kameran per bild (z, mitt i världen)
  let K;
  // kullen slutar i y 1072: kameran står kvar i x och går aldrig ner, tills kullen är ute ur bild
  const cyU = Math.min(540, lerp(540, my + 60, del(24.65, 25.4, NU))), cxU = lerp(960, mx + 40, del(-150, -700, cyU));
  // enklare och närmare (Sanna 2026-12-02): helbild bara i lyftet, sedan halvnära, närbilder på katten och raketen + månen
  if (id === '03d2') { const u = sm((NU - 23.8) / 0.6); K = kamera(lerp(2.35, 2.75, u), FOT0[0] - 130 + 30 * u, FOT0[1] - 60 + 20 * u); }   // tryck in mot motorn   // närbild: motorn tänds, rök på kullen
  else if (id === '03e') { const u = sm((NU - 24.4) / 1.0); K = kamera(lerp(1.0, 1.12, u), cxU, cyU - 20 * u); }   // lite in medan den lyfter
  else if (id === '04a') { const u = sm((NU - 25.4) / 5.2); K = kamera(lerp(1.65, 1.35, u), mx + lerp(-90, 140, u), my - lerp(40, 130, u)); }   // svänger runt raketen och drar ut
  else if (id === '04b') { const u = sm((NU - 30.6) / 4.9); K = kamera(lerp(2.25, 2.75, u), vf[0] + lerp(90, -10, u), vf[1] + lerp(50, 0, u)); }   // långsam åkning in mot katten
  else if (id === '04c') { const pk = sm((NU - 35.5) / 1.1); K = kamera(lerp(1.0, 1.14, pk), mx + lerp(300, 360, pk), my - lerp(190, 230, pk)); }   // långsam åkning mot månen
  else if (id === '04c2') K = kamera(lerp(1.35, 1.75, sm((NU - 36.6) / 1.2)), MANE_P[0], MANE_P[1] + 20);   // kattens blick: månen kommer närmare
  else { const u = sm((NU - 37.8) / 3.2); K = kamera(lerp(2.7, 2.25, u), vf[0] - lerp(30, 120, u), vf[1] + lerp(-10, 30, u)); }   // drar ut medan katten vinkar
  const pov = id === '04c2'; for (const g of ['raket', 'figurer', 'rok', 'gnistor']) $(g).style.visibility = pov ? 'hidden' : '';
  // månen glider in från höger i rymden och ler; blinkar på "Hej, hej"
  // månen kommer långt bortifrån: liten, snurrar och växer till full storlek, mjukt ut (filmiskt, Sanna 2026-12-02)
  const mk = kl((NU - 35.6) / 1.5), me = 1 - Math.pow(1 - mk, 3), mr = MANE_R * (0.1 + 0.9 * me), mrot = -540 * (1 - me) + 6 * Math.sin(NU * 0.9);
  const mg = 0, mb = Math.max(bump(36.55, 36.75, NU), bump(38.4, 38.6, NU));
  $('mane').innerHTML = skimmer(NU, mx + 300, my - 190) + (NU > 35.6 ? mane(MANE_P[0] + 240 * (1 - me), MANE_P[1] + 60 * (1 - me) + 6 * Math.sin(NU * 1.2), mr, { rot: mrot, sken: me * (0.7 + 0.3 * Math.sin(NU * 2.4)),  le: 1 + 0.4 * del(36.0, 36.4, NU) + 0.6 * del(36.7, 37.5, NU), blink: mb, titt: pov ? [0, 6] : [-8, 4] }) : '');
  // gnistor runt raketen på "glittrar"
  $('gnistor').innerHTML = [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(mx + a * 300 * RS, my + b * 420 * RS, 34 * bump(GLITTRAR + d, GLITTRAR + d + 0.9, NU), 20 * (NU - GLITTRAR))).join('');
  $('over').innerHTML = molnband(NU) + glitter() + (pov ? fonsterRam(NU) : '') + moln(del(40.3, 41.0, NU), 'upp');
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['pschhh/pschhh-3', 23.85, 12, 2.4], ['sus/sus-1', 24.45, 0.5, 2.2], ['moln-puff/moln-puff-1', 24.5, 0.3, 1.2], ['moln-puff/moln-puff-2', 29.1, 0.35, 1.4], ['tindra/tindra-1', GLITTRAR, 0.35, 1.6], ['swoosh/swoosh-2', 30.8, 0.25, 1.2], ['glitter/glitter-1', REGN + 0.3, 0.25, 2.5], ['tindra/tindra-2', 36.6, 0.3, 1.6], ['moln-puff/moln-puff-2', 40.4, 0.3, 1.2]]
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd }))
  // raketstarten (Sannas egen tagning, rocket_launch_#2): toppen på lyftet 24,6, tonas ner innan "Silver, silver" (25,4) så att den aldrig täcker sången
  .concat([{ fil: `${E}wiii/wiii-4.m4a`, t: 24.77 - T0, vol: 1.0, langd: 3.75, fade: 0.05 },   // hela wiii:et, sänks inte när sången kommer (Sanna 2026-12-02)
    { fil: `${E}raket-start/raket-start-2.m4a`, t: 23.85 - T0, ss: 0.45, vol: 0.6, langd: 2.4, fade: 1.1, fadeIn: 0.15 }]);
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }), arm: ny('katt', R.over), hund: ny('hund', $('figurer')), uggla: ny('uggla', $('figurer')) };
  stallKatt(F.katt); F.arm.g.classList.add('bara-arm');
  await bilderKlara(); window.seek(0); return true;
})();
