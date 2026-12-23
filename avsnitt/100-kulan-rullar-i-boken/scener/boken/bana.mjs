// 100: kulans väg och fart, ren matematik (ingen three.js), så att den går att stämma av i node:
//   node avsnitt/100-kulan-rullar-i-boken/scener/boken/bana.mjs      → tiderna för de tre rullningarna
// Kulans mitt ligger alltid exakt RK ovanför banan: höjden räknas som det högsta av alla ytans punkter inom RK (rutschkanans bädd,
// marken och brons däck), så kulan rullar runt kanter och upp på bron utan att gå in i något. Farten är energi med friktion
// (v² = v0² + 2g(h0 − h) − 2μs), och tiden skalas så att rullningen börjar och slutar på radernas tider.
export const RK = 0.035 * 1.045;                // kulans radie med den vita kanten (den ligger an)
export const RX0 = -1.31, RX1 = -1.05, RXE = -0.99, RH = 0.3, RY1 = 0.016;   // rutschkanan (som storyboardens scen.js)
export const rutschY = x => x <= RX0 ? RH : x >= RX1 ? RY1 : RY1 + (RH - RY1) * (1 + Math.cos(Math.PI * (x - RX0) / (RX1 - RX0))) / 2;
// bron (bro-tra, 1673 × 752 px efter beskärning, 0,36 m bred): däckets bakkant mätt i bilden, px 837 → y 337 mitt på,
// (42, 670), (126, 607), (251, 523), (482, 415), (565, 387) mot ändarna: y = 752 − 415 · sin(π f)^0,7
export const XB = -0.72, BROB = 0.36, BK = BROB / 1672;
export const LYFT = 0.012;   // kulan står 0,045 framför brons kort; kameran ser ovanifrån, så den lyfts så mycket att den ser ut att stå på däcket
export const dack = x => { const f = (x - XB + BROB / 2) / BROB; if (f <= 0 || f >= 1) return 0; const s = Math.sin(Math.PI * f) ** 0.7; return 415 * BK * s + LYFT * s; };
const yta = (x, bro) => Math.max(0, x >= -1.37 && x <= RXE ? rutschY(x) : 0, bro ? dack(x) : 0);
function mittY(x, bro) { let m = 0; for (let i = -40; i <= 40; i++) { const dx = RK * i / 40; m = Math.max(m, yta(x + dx, bro) + Math.sqrt(RK * RK - dx * dx)); } return m; }

// väg från x0 till x1: punkter var 2 mm med höjd och båglängd
export function vag(x0, x1, bro) {
  const P = []; let s = 0;
  for (let i = 0, n = Math.ceil((x1 - x0) / 0.002); i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = mittY(x, bro); if (P.length) s += Math.hypot(x - P.at(-1).x, y - P.at(-1).y); P.push({ x, y, s }); }
  return P;
}
// tiderna längs vägen: v0 (puttens fart), g, mu. stopp: mu så att kulan stannar precis i slutet
function tider(P, v0, g, mu, sb = 0) {   // sb: friktionen (gräset) börjar efter båglängden sb
  const h0 = P[0].y, v2 = p => v0 * v0 + 2 * g * (h0 - p.y) - 2 * mu * Math.max(0, p.s - sb); let t = 0; P[0].tp = 0;
  for (let i = 1; i < P.length; i++) { const m = (v2(P[i - 1]) + v2(P[i])) / 2; if (m <= 1e-9 && i < P.length - 1) return null; t += (P[i].s - P[i - 1].s) / Math.sqrt(Math.max(m, 1e-9)); P[i].tp = t; }
  return t;
}
// en rullning: kulan lämnar x0 vid T0 och når x1 vid T1. ankare [x, T]: μ stäms så att kulan passerar x vid T (annars stopp: μ så att v = 0 i x1)
export function rullning(x0, x1, T0, T1, { bro = false, v0 = 0.05, g = 1, ankare = null, mu = null, broms = x0 }) {
  const P = vag(x0, x1, bro), S1 = P.at(-1).s, sb = P.find(p => p.x >= broms).s;
  let m = mu;
  if (m == null && !ankare) m = (v0 * v0 + 2 * g * (P[0].y - P.at(-1).y)) / (2 * (S1 - sb)) * 0.99999;
  if (ankare) {   // bisektion: större μ → slutet tar längre tid → ankaret kommer tidigare i andel
    const vill = (ankare[1] - T0) / (T1 - T0), andel = mu_ => { const T = tider(P, v0, g, mu_, sb); if (T == null) return null; const j = P.findIndex(p => p.x >= ankare[0]); return P[j].tp / T; };
    let a = 0, b = (v0 * v0 + 2 * g * (P[0].y - Math.max(...P.map(p => p.y)))) / (2 * S1) + 2 * g;
    for (let k = 0; k < 60; k++) { const c = (a + b) / 2, r = andel(c); if (r == null || r < vill) b = c; else a = c; }
    m = a;
  }
  const T = tider(P, v0, g, m, sb), k = (T1 - T0) / T;
  for (const p of P) p.t = T0 + p.tp * k;
  return { P, T0, T1, mu: m, S1,
    vid(t) {   // { x, y, s } vid tiden t (före: start, efter: slut)
      if (t <= T0) return P[0]; if (t >= T1) return P.at(-1);
      let a = 0, b = P.length - 1; while (b - a > 1) { const c = (a + b) >> 1; P[c].t <= t ? a = c : b = c; }
      const f = (t - P[a].t) / (P[b].t - P[a].t); return { x: P[a].x + (P[b].x - P[a].x) * f, y: P[a].y + (P[b].y - P[a].y) * f, s: P[a].s + (P[b].s - P[a].s) * f };
    },
    nar: x => { const j = P.findIndex(p => p.x >= x); return j < 0 ? T1 : P[j].t; } };
}

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
  const { RADER } = await import('../../storyboard/rader.mjs'); let t = 0; const S = {}; for (const r of RADER) { S[r.id] = t; t += r.d; }
  const STOPP = XB - 0.1 - 0.08 - RK, TOPP = -1.32;
  const a = rullning(TOPP, STOPP, S['06'] + 0.6, S['08'] + 0.6, { v0: 0.25, broms: RX1 });
  const TRAFF = -0.55 + 0.2 + 0.016 - 0.032 - RK;   // röda brickans framsida − RK
  for (const v0 of [0.6, 0.8, 1.2]) { const b = rullning(STOPP, TRAFF, S['13'] + 0.6, S['16a'], { bro: true, v0, ankare: [XB, S['14'] + 1.6] });
    console.log('1b v0', v0, 'mu', b.mu.toFixed(3), ': brons topp', (b.nar(XB) - S['14']).toFixed(2), 's in i rad 14, brons slut', (b.nar(XB + BROB / 2 + RK) - S['15']).toFixed(2), 's in i rad 15'); }
  const FARG0 = 0.07;
  for (const v0 of [0.15, 0.3]) { const c = rullning(TOPP, TRAFF, S['25'], S['27a'] + FARG0 - 0.05, { bro: true, v0, ankare: [RXE + 0.03, S['26'] + 0.25] });
    console.log('2 v0', v0, 'mu', c.mu.toFixed(3), ': botten', (c.nar(RX1) - S['25']).toFixed(2), 's in i rad 25, brons topp', (c.nar(XB) - S['26']).toFixed(2), 's in i rad 26'); }
  console.log('1a: botten (RX1)', (a.nar(RX1) - S['07']).toFixed(2), 's in i rad 07; foten (RXE)', (a.nar(RXE) - S['07']).toFixed(2), '; mu', a.mu.toFixed(3));
}
