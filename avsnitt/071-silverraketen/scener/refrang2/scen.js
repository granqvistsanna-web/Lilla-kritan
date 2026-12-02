// 071 Silversången: refräng 2 (storyboard 06a–06d), sångtid 60,6–75,6. Raketen har lyft från månen (05e, månscenen i scener/kullen/).
// Skarven från månscenen är ett hårt klipp på slaget (Sanna 2026-12-02: "less crayon transitions"): raketen är redan i farten. 06a: raketen stiger, månen sjunker bort nedanför. 06b: en lov runt månen, raketen och katten i ett stycke (som 008:s volt).
// 06c: ny vinkel, raketen kommer ut bakom månen och månen skrattar. 06d: katten vinkar i fönstret. Allt räknas ur sångtiden NU.
const T0 = 60.6, T1 = 75.6;
window.DURATION = T1 - T0; window.SANG = [T0, T1];

const RS = 1.05, C = [960, -4300], MR = 230;   // rymden högst upp i remsan; månens mitt i 06b–06c
const MITT = RAKET.fot - RAKET.mitt[1];
const ID = [['06a', 60.6], ['06b', 65.92], ['06b2', 68.68], ['06c', 70.87], ['06d', 73.1]];   // klippen på slagen (granskningen p. 9); 06b2: kattens ansikte när raketen kommer ur loven (p. 5)
const GLITTRAR = 63.2, LOV = [66.0, 68.55], UT = [70.87, 72.9], VINK = 73.5;
const LUTA_V = -9;

// --- raketen: { mitt x, y, lutning v, skala s } per sångtid, så att röken och glimtarna kan räkna bakåt -----------------------
const lovTh = t => Math.PI + 0.25 - (2 * Math.PI + 0.5) * ((u, e) => 0.45 * u + 0.55 * sm(u))(kl((t - LOV[0]) / (LOV[1] - LOV[0])));   // jämnare fart, mjuk start och slut   // åt vänster → under (framför) → höger → över (bakom)
function rk(t) {
  if (t < 65.92) { const u = sm((t - 60.6) / 5.32); return { x: C[0] - 120 + 30 * Math.sin(t * 0.9), y: C[1] + lerp(420, -80, u), v: 4 * Math.sin(t * 1.1), s: RS }; }
  if (t < 68.68) { const th = lovTh(t), rx = 500, ry = 180, vx = rx * Math.sin(th), vy = -ry * Math.cos(th);   // ett helt varv på 2,5 s, i halvnära (granskningen p. 5)
    return { x: C[0] + rx * Math.cos(th), y: C[1] + ry * Math.sin(th), v: Math.atan2(vx, -vy) * 180 / Math.PI, s: RS * (0.7 + 0.08 * Math.sin(th)), bak: Math.sin(th) < 0 }; }   // större raket i loven (kontrollen 23:07: minst 35 % av höjden)
  if (t < 70.87) return { x: C[0] - 700, y: C[1] + 120 + 10 * Math.sin(t * 1.3), v: 8 + 2 * Math.sin(t * 1.1), s: RS };   // 06b2: närbild på katten i fönstret
  if (t < 73.1) { const e = 1 - Math.pow(1 - kl((t - UT[0]) / (UT[1] - UT[0])), 2);   // 06c: raketen åker förbi framför månen åt höger, saktar in
    return { x: C[0] + lerp(-560, 380, e), y: C[1] + lerp(300, 170, e), v: 62 - 8 * e, s: RS * 0.62 }; }
  return { x: C[0] + 520, y: C[1] - 560 + 10 * Math.sin(t * 1.3), v: 10 + 2 * Math.sin(t * 1.1), s: RS };
}
const fot = r => [r.x - MITT * r.s * Math.sin(r.v * Math.PI / 180), r.y + MITT * r.s * Math.cos(r.v * Math.PI / 180)];
const nos = (r, [px, py]) => { const c = Math.cos(r.v * Math.PI / 180), si = Math.sin(r.v * Math.PI / 180), [fx, fy] = fot(r), dx = (px - RAKET.mitt[0]) * r.s, dy = (py - RAKET.fot) * r.s; return [fx + dx * c - dy * si, fy + dx * si + dy * c]; };

$('himmel').innerHTML = remsaBild();
let F, R;

// --- röken, lågan, fartstrecken ----------------------------------------------------------------------------------------------------
function rok(id) { let h = '';
  const r = rk(NU), ny = nos(r, RAKET.munstycke), k = r.s / RS;
  if (id === '06a' || id === '06b2' || id === '06d') {   // en puff per slag ur munstycket, de stannar i världen
    for (let i = Math.ceil((NU - 1.5 - TAKT0) / BEAT); i * BEAT + TAKT0 <= NU; i++) { const t0 = i * BEAT + TAKT0, u = (NU - t0) / 1.5; if (u < 0 || u >= 1 || t0 < { '06a': 60.6, '06b2': 68.68, '06d': 73.1 }[id]) continue;
      const [x, y] = nos(rk(t0), RAKET.munstycke); h += puff(x - 30 * u * Math.sin(i), y + 40 + 60 * sm(u), 34 + 56 * Math.sqrt(u), 1 - sm((u - 0.45) / 0.55)); }
    const fs = id === '06a' ? del(60.6, 61.0, NU) : id === '06b2' ? 0.4 : 0.6;   // fartstreck bredvid raketen
    for (let i = 0; i < 12; i++) { const sida = i % 2 ? 1 : -1, dx = sida * (320 + 380 * slump(i * 1.9)), fas = ((slump(i * 3.7) * 1700 + 900 * NU) % 1700) / 1700, y0 = r.y - 800 + fas * 1700, l = 220 + 260 * slump(i * 5.3), tona = Math.sin(Math.PI * fas);
      h += fartStreck(r.x + dx, y0, l, slump(i), fs * tona); }
  } else {   // loven och ut: ett spår av små silverpuffar och gnistor efter raketen
    const s0 = id === '06c' ? UT[0] : LOV[0]; for (let i = Math.ceil((NU - 1.0 - s0) / 0.12); s0 + i * 0.12 <= NU; i++) { const t0 = s0 + i * 0.12, u = (NU - t0) / 1.0; if (u < 0 || u >= 1) continue;
      const r0 = rk(t0); if ((r0.bak && id === '06b') !== (r.bak && id === '06b') && id === '06b') continue;   // spåret bakom månen ritas inte framför den
      const [x, y] = nos(r0, RAKET.munstycke), q = r0.s / RS;
      h += i % 5 === 0 ? silverGnista(x, y, 16 * q * Math.sin(Math.PI * u), 90 * u) : puff(x, y, q * (20 + 34 * Math.sqrt(u)), 0.9 * (1 - sm(u))); }
  }
  h += `<g transform="translate(${f1(ny[0])} ${f1(ny[1])}) scale(${k.toFixed(3)}) translate(${f1(-ny[0])} ${f1(-ny[1])})">${laga(ny[0], ny[1] - 6, r.v, id === '06d' || id === '06b2' ? 170 : 230, NU)}</g>`;
  return h; }

// --- katten i fönstret ------------------------------------------------------------------------------------------------------------
function katt(id) {
  const L = F.katt.L, l = liv(0.6); let f, p = {}, lyft = 0, dx = 0;
  if (id === '06a') { const j = puls(60.65, 60.95, 62.0, 62.5, NU), g = puls(GLITTRAR - 0.1, GLITTRAR + 0.15, GLITTRAR + 1.0, GLITTRAR + 1.4, NU);
    f = ans(L, 'glad', 'jatteglad', Math.max(j, g)); p = { armar: [8 + 70 * j, 8 + 70 * j], upp: 0.3 }; }
  else if (id === '06b') f = ans(L, 'glad', 'jatteglad', 0.6 + 0.4 * Math.sin(NU * 2.2) ** 2);
  else if (id === '06b2') { const o = puls(68.7, 68.9, 69.5, 69.9, NU); f = ans(L, o > 0.5 ? 'forvanad' : 'glad', o > 0.5 ? 'forvanad' : 'jatteglad', o > 0.5 ? 1 : del(69.6, 70.0, NU)); p = { armar: [8 + 60 * del(69.7, 70.0, NU), 8 + 60 * del(69.7, 70.0, NU)], upp: 0.3 }; }   // wow → jubel efter loven
  else if (id === '06c') f = ans(L, 'jatteglad', 'jatteglad', 1);
  else f = ans(L, 'glad', 'glad', 0);
  let P = pos(L, p, l);
  if (id === '06d') {   // vinken som i 04d: kroppen lutar åt vänster, högertassen vinkar bredvid huvudet bakom kroppen, 1,25 gånger/s
    const k = puls(73.15, 73.55, 75.15, 75.55, NU), w = 2 * Math.PI * 1.25 * (NU - VINK), s = NU < VINK ? 0 : Math.sin(w) * del(VINK, VINK + 0.25, NU);
    lyft = -14 * k; dx = -22 * k;
    P = { ...P, armar: [P.armar[0], lerp(P.armar[1], 62 + 14 * s + 40.8, k)], fram: [P.fram?.[0] || 0, 0], luta: (P.luta || 0) + k * (LUTA_V + 1.5 * s) }; }
  stallKatt(F.katt, lyft, dx); F.katt.rita(f, P, false);
}

// --- månen --------------------------------------------------------------------------------------------------------------------------
function manen(id) {
  const r = rk(NU);
  if (id === '06a') { const u = sm((NU - 60.6) / 2.6); return u >= 1 ? '' : mane(C[0] + 330, C[1] + 820 + 700 * u, 210 * (1 - 0.35 * u), { rot: -40 * u, titt: [-6, -6], le: 1.3 }); }
  if (id === '06d' || id === '06b2') return '';
  const d = Math.hypot(r.x - C[0], r.y - C[1]) || 1, titt = [9 * (r.x - C[0]) / d, 7 * (r.y - C[1]) / d];
  const skratt = id === '06c' ? puls(71.0, 71.25, 72.6, 72.9, NU) : 0;   // skrattar när raketen åker förbi
  return mane(C[0], C[1] + 6 * Math.sin(NU * 1.2) - 10 * skratt * Math.abs(Math.sin(NU * 13)), MR, { rot: 4 * Math.sin(NU * 0.8), sken: 0.8 + 0.2 * Math.sin(NU * 2.4), le: 1.4 + 0.9 * skratt, blink: Math.max(bump(67.4, 67.6, NU), skratt * 0.85), titt });
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001); const id = ID.findLast(k => k[1] <= NU)[0];
  const r = rk(NU), [fx, fy] = fot(r);
  stallRaket(R, fx, fy, r.v, r.s); glans(R, (NU - GLITTRAR + 0.2) / 0.9, NU); katt(id);
  const vf = R.tillVarld(RAKET.fonster);
  let K;
  // stilla, närmare utsnitt; högst en åkning per rad, 0,6–1,7 s, med stopp (granskningen p. 11, 2026-12-02)
  if (id === '06a') { const u = sm((NU - (GLITTRAR - 0.2)) / 1.0); K = kamera(lerp(1.4, 1.65, u), r.x + lerp(80, 60, u), r.y - lerp(40, 110, u)); }   // halvnära, en åkning in på "glittrar"
  else if (id === '06b') K = kamera(1.15, C[0], C[1] + 20);   // halvnära: månen ca 45 % av höjden, raketen minst 35 %, kameran står still
  else if (id === '06b2') K = kamera(2.5, vf[0] - 40, vf[1] + 10);   // närbild: kattens ansikte när raketen kommer ur loven
  else if (id === '06c') K = kamera(1.12, C[0] - 40, C[1] + 60);   // månen skrattar, raketen åker förbi framför
  else { const u = sm((NU - 73.1) / 1.5); K = kamera(lerp(2.7, 2.3, u), vf[0] - lerp(30, 110, u), vf[1] + lerp(-10, 25, u)); }   // närbild katten, drar ut lite och stannar
  const mn = manen(id);
  $('mane').innerHTML = mn;
  $('rok').innerHTML = rok(id);
  // bakom månen: en kopia av månen ovanpå raketen, så att raketen åker in bakom skivan (aldrig genom den)
  $('frammoln').innerHTML = id === '06b' && r.bak ? mn : '';
  $('gnistor').innerHTML = id === '06a' ? [[0, -1.0, -0.62], [0.12, 0.95, -0.4], [0.24, -0.9, 0.35], [0.36, 1.0, 0.45]].map(([d, a, b]) => silverGnista(r.x + a * 300 * RS, r.y + b * 420 * RS, 34 * bump(GLITTRAR + d, GLITTRAR + d + 0.9, NU), 20 * (NU - GLITTRAR))).join('') : '';
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
window.LJUD = [['sus/sus-1', 60.6, 0.7, 2.2], ['tindra/tindra-3', GLITTRAR, 0.3, 1.6], ['maansken/maansken-2', 65.95, 0.3, 3.0], ['swoosh/swoosh-3', 66.4, 3.5, 1.2], ['swoosh/swoosh-4', 67.7, 3.7, 1.2], ['swoosh/swoosh-2', 70.95, 1.2, 1.2],
  ['fniss/fniss-6', 71.05, 1.0, 1.6], ['glitter/glitter-2', 73.2, 0.4, 2.0]]   // varje effekt toppar ca −20 till −24 dB (granskningen p. 3); maansken-1 och fniss-3 var nästan tysta
  .map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol, langd, fadeIn: 0.002 }));
window.ready = (async () => {
  await laddaRiggar();
  R = byggRaket($('raket'));
  F = { katt: ny('katt', R.inne, { kant: false }) };
  stallKatt(F.katt); hjalm(F.katt);   // hjälmen ur ../kullen/saker.js, som i månscenen
  await bilderKlara(); window.seek(0); return true;
})();
