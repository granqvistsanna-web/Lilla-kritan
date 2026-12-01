// 008 Lila sången: hela sången i en scen. En funktion per bild, [starttid i sångtid, funktion(t, u)], u = sekunder in i bilden.
// Ordningen och tiderna kommer ur storyboard-v2/rader.mjs. Mellan raderna är det hårt klipp.
const G = 915, A = 930, VANT = 0.7, SLUT = 154, GULT = '#fcc300';   // golvlinjen på vägen och ängen; scenens 0 = sångtid −0,7
const halvC = (x, tx = 0.42) => kam(1.5, x + (0.5 - tx) * 1280, 640), nara = (x, golv, z = 2.5) => kam(z, x, golv - 520 + 540 / z);
const pk = (x, pt, y = G) => punkt(x, y, 0.62, pt), naraC = (x, z = 2.2, y = G) => { const [hx, hy] = pk(x, [345, -46], y); kam(z, hx, hy - 18 + 540 / z); };
const tid = n => 45.52 + n * SLAG, M = (t, ...l) => mim('hund', t, l), MF = (t, ...l) => mim('fia', t, l);
const svaj = (t, i = 0) => 3 * Math.sin(Math.PI * takt(t) + i);                  // blommorna gungar i takt
const radT = (xs, t, d = 0, y = 772, h = 160) => xs.forEach((x, i) => tulpan(F(), x - d, y + (i % 2) * 8, h * (1 + 0.1 * (i % 3)), { v: svaj(t, i) }));
// tulpaner som växer upp i takt till höger och åker med vägen (V px/s). Varannat slag.
const langs = (t, V, x0, h = 160, fran = -99) => { const n0 = Math.floor(takt(t) / 2); for (let n = n0 - 14; n <= n0; n++) { const tp = tid(n * 2), x = x0 - V * (t - tp); if (x > -160 && tp > fran - 12) tulpan(F(), x, 772 + (n & 1) * 8, h * (1 + 0.1 * (((n % 3) + 3) % 3)), { k: Math.max(0.01, pop((t - tp) / 0.4)), v: svaj(t, n) }); } };
const cyk = (x, o = {}, y = G) => cykel(F(), x, y, 0.62, { t: 0, ...o });
const paStyret = (x, t, o = {}, y = G) => { const [a, b] = pk(x, STYRE, y); fjaril(F(), a + 10, b + 30, 0.22, t, 'glad', { land: 1, ...o }); };
const hjalmStyr = x => { const [a, b] = pk(x, [690, 395]); hjalm(F(), a, b, 186, -10); };
const vidP = (xb, yb, v, [px, py], s = 0.62) => { const r = v * Math.PI / 180, a = (px - NAVB[0]) * s, b = (py - NAVB[1]) * s; return [xb + a * Math.cos(r) - b * Math.sin(r), yb + a * Math.sin(r) + b * Math.cos(r)]; };
const cykV = (xb, yb, v, o = {}) => cykel(F(), 0, 0, 0.62, { ...o, vid: [...NAVB, xb, yb, v] });
// svepet täcker hela bilden när platsen byts vid tc
const svepT = t => [t < 0 ? -400 : 3000 * Math.max(0, t - 0.08) - 400, 2200 + 3400 * t];
const studsar = (t, per = 2) => { const q = (((takt(t) / per) % 1) + 1) % 1; return [4 * q * (1 - q), 0.12 * Math.max(0, 1 - Math.min(q, 1 - q) / 0.07)]; };
const damp = (t, t0, w = 16, b = 6) => t < t0 ? 0 : Math.exp(-b * (t - t0)) * Math.sin(w * (t - t0));
const PO = (l, o = {}) => ({ ...L[l].POSE0, ...o });

// ---------- VERS 1 ----------
function s02a(t) {
  vagen(P(), 0); kam(1, 960, 540);
  [[820, 0.9], [960, 2.6], [1100, 4.4]].forEach(([x, tp], i) => t > tp && tulpan(F(), x, 772 + (i % 2) * 8, 170 * (1 + 0.1 * i), { k: Math.max(0.01, pop((t - tp) / 0.45)), v: svaj(t, i) }));
  cyk(1560, { hund: false }); hjalmStyr(1560);
  const k = Math.min(del(0.2, 0.6, t), 1 - del(4.3, 4.8, t)), x = mix(-230, 520, klm((t - 0.2) / 4.5)), [, p] = L.hund.steg(t, k, k);
  djur(F(), 'hund', x, G, 0.6, M(t, [-1, 'glad']), { ...p, x: 0 });
  if (t < 0.9) blomhal(t);
}
function blomhal(t) {      // papperet med tulpanen: bilden tonas till ett hål i tulpanens form, hålet växer
  const k = klm((t + 0.4) / 1.2), S = 0.708 * Math.pow(16 / 0.708, k * k * (2 - k)), cx = 960, cy = mix(424, 540, ease(k * 1.5)), m = `translate(${cx} ${cy}) scale(${S}) translate(-512 -291)`, op = 1 - del(-0.65, -0.3, t);
  form(O(), 'papper', { d: 'M-9000 -9000H9000V9000H-9000Z ' + KONT, 'fill-rule': 'evenodd', fill: '#FDFBF4', transform: m });
  form(O(), 'papperkant', { d: KONT, fill: 'none', stroke: '#9d5bd0', 'stroke-width': 20 / S, 'stroke-linejoin': 'round', transform: m });
  if (op > 0) stilla(O(), 'tulpO', bild(TULPAN, 1024, 1024), `translate(${cx} ${cy}) scale(${0.708}) translate(-512 -291)`, op);
}
function s02b(t) {
  vagen(P(), 0); kam(1.5, 640, 640); radT([820, 960, 1100], t, 0, 772, 170); cyk(1560, { hund: false }); hjalmStyr(1560);
  const k = bula(t, 5.3, 2.2) > 0 ? L.hund.ARMROR.inUt(t - 5.3, 2.2) : 0; let f = M(t, [5, 'glad'], [5.4, 'jatteglad']), p = PO('hund', { luta: 0 });
  [f, p] = L.hund.ARMROR.vinka(f, p, t - 5.3, k); djur(F(), 'hund', 520, G, 0.6, f, p);
}
function s03a(t) {
  vagen(P(), 100); kam(1.75, 1330, 690); radT([820, 960, 1100], t, 0, 772, 170);
  const x = mix(1140, 1430, del(7.5, 9.5, t)), k = Math.min(del(11.6, 12, t), 1 - del(13, 13.4, t)), hx = mix(640, 905, klm((t - 11.6) / 1.8)), [, p] = L.hund.steg(t - 11.6, k, k);
  cyk(x, { hund: false, rull: x - 1140, skumpa: 5 * damp(t, 9.6) }); { const [a, b] = pk(x, [690, 395]); hjalm(F(), a, b, 186, -10 + 5 * damp(t, 9.5)); }
  if (t > 11.5) djur(F(), 'hund', hx, G, 0.6, M(t, [11, 'glad'], [13.2, 'jatteglad']), { ...p, x: 0, upp: -0.2 });
}
function s03c(t) {
  vagen(P(), 0); nara(830, G - 70, 2.1); radT([820, 960, 1100], t, 0, 772, 170);
  const n = del(14.1, 15.7, t), upp = Math.min(del(13.9, 14.4, t), 1 - del(15.75, 16.15, t)), st = damp(t, 15.7, 18, 7);
  djur(F(), 'hund', 830, G, 0.6, M(t, [13, 'nyfiken'], [15.7, 'jatteglad']), { upp: 0.75 * (1 - n), armar: [58 * upp, 58 * upp], strack: -0.03 * st, bred: 0.02 * st, hjalm: { lyft: 330 * (1 - n), v: -5 * (1 - n), dy: 4 * st } });
}
function s03d(t) {
  const t1 = Math.max(t, tid(-61)), tt = Math.max(0, t - tid(-61)), d = 90 * tt * tt; vagen(P(), 300 + d); halvC(900, 0.45); radT([820, 960, 1100], t, d, 772, 170);
  cyk(900, { ...tramp(t1, d), tit: 0.7 * (1 - del(17.8, 18.2, t)), f: M(t, [16, 'jatteglad'], [18, 'glad']) });
}
// ---------- REFRÄNG 1 ----------
function s04a(t) { const d = 300 * t; vagen(P(), d); kam(1, 960, 540); langs(t, 300, 1780, 160, 31.2); cyk(760, { ...tramp(t, d), f: M(t, [19, 'glad'], [22, 'jatteglad']) }); }
function s04b(t) { const d = 130 * t; vagen(P(), d); fri(2.35, 735, 775, -9); langs(t, 130, 1300); cyk(760, { ...tramp(t, d), luta: 4, f: M(t, [23, 'glad']) }); }
function s04c(t) {
  const u = t - 25.6, d = 150 * u - 34 * u * u; vagen(P(), 1200 + d); backe(mix(-10, -3, del(26.4, 27.2, t))); radT([420, 1360, 1800], t, d, 772, 165);
  cyk(860, { ...tramp(t, d), luta: 4 - 3 * del(26.6, 27.2, t), f: { ...M(t, [25, 'glad']), bryn: 1, brynY: [6, 6], mun: [10, 8, 1, 458], streck: 0 } });
}
function s04d(t) {
  const d = 520 * t, fl = Math.sin(t * 15); vagen(P(), d); backe(10, 960); langs(t, 520, 2000, 165); fartstreck(F(), 720, 560, 3, t);
  cyk(1020, { ...rulla(t, d), luta: -3, oron: [28 + 4 * fl, 32 - 4 * fl], skumpa: 2.5 * Math.sin(d / 61), f: M(t, [27, 'jatteglad']) });
}
function s04e(t) { const d = 260 * t; vagen(P(), d); naraC(900); langs(t, 260, 1500); cyk(900, { ...tramp(t, d), tit: del(31, 31.4, t), f: M(t, [30, 'glad'], [31.4, 'jatteglad']) }); }
function s04f(t) {
  const d = 300 * t, h = klm((t - 35) / 0.55), y = 64 * 4 * h * (1 - h), st = damp(t, 35.55, 16, 7), k = Math.min(del(34.95, 35.15, t), 1 - del(35.6, 35.9, t));
  vagen(P(), d); kam(1.4, 900, 560); langs(t, 300, 1700, 170);
  skugga(F(), 860, G - 4, 240 * (1 - y / 300)); cyk(860, { ...tramp(t, d), ingenSkugga: 1, skumpa: 10 * st, tit: 0.9 * k, vink: k, t, oron: [4 + 16 * k, 4 + 16 * k], f: M(t, [34, 'jatteglad']) }, G - y);
}
// ---------- VERS 2: blomman, fjärilen ----------
const s05 = (t, cam) => { vagen(P(), 1900); if (cam) kam(1.5, 640, 640); cyk(330, { hund: false }); };
function s05a(t) {
  s05(t, 1); if (t > 37.4) tulpan(F(), 1205, 772, 190, { k: Math.max(0.01, pop((t - 37.4) / 0.55)), v: svaj(t) }); const k = del(37.4, 37.8, t); let f = M(t, [35, 'tanker'], [37.4, 'glad']), p = PO('hund', { rikt: 0.5 + 0.4 * k, upp: 0.4 - 0.8 * k });
  [f, p] = L.hund.ARMROR.peka(f, p, [1000, 620], k, { hand: 1 }); djur(F(), 'hund', 870, G, 0.6, f, { ...p, hjalm: true });
}
function s05b(t) { vagen(P(), 1900); kam(2.6, 1190, 640); tulpan(F(), 1190, 772, 250, { v: 2 * Math.sin(t * 1.5) + 9 * damp(t, 39.6, 5, 1.4) + 5 * damp(t, 41, 5, 2) }); }
function s05c(t) {
  const P1 = [1205, 629], zk = del(44.35, 45.22, t);
  s05(t, 1); if (t > 42.2 && t < 43.3) { const x = mix(1500, 180, (t - 42.2) / 1.0), o = bula(t, 42.2, 1.1);
    form(P(), 'vingskugga', { d: 'M0 -8C-30 -110 -170 -120 -165 -30C-160 25 -60 30 -8 10C-70 30 -110 70 -75 105C-40 125 -5 80 0 30C5 80 40 125 75 105C110 70 70 30 8 10C60 30 160 25 165 -30C170 -120 30 -110 0 -8Z', fill: '#8a5a00', opacity: 0.28 * Math.min(1, 1.6 * o), transform: `translate(${x} ${430 + 50 * Math.sin(t * 5)}) rotate(-10) scale(${1.1 * (0.7 + 0.3 * Math.abs(Math.sin(t * 9)))} 1.1)`, filter: 'url(#vax)' }); }
  const r = mix(0.2, -0.8, del(42.3, 42.6, t)) + 1.4 * del(43.95, 44.25, t);
  if (t < 44.36) tulpan(F(), ...[1205, 772], 190, { v: svaj(t) * (1 - del(43.6, 44.3, t)) });
  const z = 1.5 * Math.pow(32 / 1.5, zk);
  if (z < 6) { djur(F(), 'hund', 870, G, 0.6, M(t, [41, 'tanker'], [42.4, 'forvanad'], [43.3, 'jatteglad'], [44.1, 'forvanad']), { upp: 0.9 - 0.6 * del(42.9, 43.4, t) - 0.5 * del(44, 44.3, t), rikt: r, hjalm: true }); }
  // fjärilen: in i en båge, snuddar vid styret, dyker mot blomman
  const [sx, sy] = pk(330, STYRE), b = del(42.8, 43.75, t), q = del(43.9, 44.45, t), x = mix(mix(1500, sx + 10, b), P1[0], q), y = mix(mix(mix(340, sy + 30, b) - 70 * Math.sin(Math.PI * b), 350, del(43.9, 44.15, t)), 690, del(44.36, 44.7, t));
  if (zk <= 0) { if (t > 42.75) fjaril(F(), x, y, 0.22, t, MF(t, [42, 'glad']), { land: del(43.6, 43.8, t) * (1 - del(43.9, 44, t)), luta: -8 * (1 - b) * b * 4 + 14 * q * (1 - q) * 4, rikt: -0.6 * (1 - b) + 0.6 * q }); return; }
  const a = ease(zk * 1.4), X = mix(1807, 960, a), Y = mix(523, 540, a); fri(z, P1[0] - (X - 960) / z, P1[1] - (Y - 540) / z);
  stilla(O(), 'tulpO', bild(TULPAN, 1024, 1024), `translate(${X} ${Y}) scale(${z * 190 / 876}) translate(-512 -291)`);
  const fs = [960 + (x - (P1[0] - (X - 960) / z)) * z, 540 + (y - (P1[1] - (Y - 540) / z)) * z], g = del(44.5, 44.85, t);
  fjaril(O(), mix(fs[0], 960, g), mix(fs[1], 640, g), mix(0.33, 0.42, g), t, 'jatteglad', { luta: 8 * (1 - g) });
}
// ---------- REFRÄNG 2: inne i blomman, rampen, lila himlen ----------
function s06a(t) {
  blomman(P()); const d = 190 * (t - 45.2), x = 640 + d; kam(1, 960, 540);
  puffar(t, 190, x - 190, 922); cyk(x, { ...tramp(t, d), tit: 0.8 * bula(t, 46.6, 1.4), f: M(t, [45, 'jatteglad']) }, 930);
  const k = ease((t - 45.2) / 0.8), g = ease((t - 45.5) / 1.3);
  if (k < 1) halvor(960 - 2500 * k, 960 + 2500 * k, mix(6.94, 9.5, k));
  fjaril(g < 1 ? O() : F(), mix(960, x + 260, g), mix(640, 400 + 24 * Math.sin(t * 2.1), g), mix(0.42, 0.3, g), t, 'jatteglad', { rikt: -0.4 * g, luta: 6 * g });
}
// en puff gult frömjöl per slag bakom hjulet
const puffar = (t, V, x, y) => { const n = Math.floor(takt(t)); for (let i = 0; i < 3; i++) { const a = t - tid(n - i); puff(F(), x - V * a, y, a / 0.9); } };
function s06b(t) { blomman(P()); const d = 130 * (t - 48.8), x = 780 + d; kam(2.4, x + 20, 790); puffar(t, 130, x - 190, 922); cyk(x, { ...tramp(t, d), f: M(t, [48, 'glad']) }, 930); blomgrind(1 - ease((t - 50.3) / 0.48)); }
const blomgrind = k => { if (k < 1) halvor(960 - 2500 * k, 960 + 2500 * k, mix(6.94, 9.5, k)); };   // kronbladen stänger sig och öppnar sig igen på vägen
function s06c(t) {
  const d = 620 * t, fl = Math.sin(t * 16), n = Math.min(4, 1 + [52.4, 53, 53.5].filter(q => t > q).length); vagen(P(), d); backe(10, 1000); langs(t, 620, 2100, 165); fartstreck(F(), 640, 540, n, t, 260);
  cyk(1000, { ...rulla(t, d), luta: -3, oron: [28 + 4 * fl, 32 - 4 * fl], skumpa: 2.5 * Math.sin(d / 61), f: M(t, [50, 'jatteglad']) });
  fjaril(F(), 1400 + 40 * Math.sin(t * 1.7), 600 + 30 * Math.sin(t * 2.3), 0.28, t, 'jatteglad', { luta: 14, rikt: -0.4 });
  blomgrind(ease((t - 50.82) / 0.6));
}
// gul mur → lila himmel: muren slutar i ett varmt sken som tonar upp i himlen, och en bank av moln ligger över skarven (y = murens topp i bild)
function horisont(y) {
  stilla(P(), 'sken', `<defs><linearGradient id="skeng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3a6c8" stop-opacity="0"/><stop offset="0.45" stop-color="#f7a9b8" stop-opacity="0.55"/><stop offset="0.78" stop-color="#fbb765" stop-opacity="0.9"/><stop offset="1" stop-color="${GULT}"/></linearGradient></defs><rect x="-20" y="-560" width="1960" height="566" fill="url(#skeng)"/>`, `translate(0 ${y})`);
}
function molnbank(y, dx) { for (let i = 0; i < 9; i++) vitmoln(P(), ((i * 277 - dx * (1 + 0.12 * (i % 3))) % 2490 + 2490) % 2490 - 280, y - 70 + 62 * (i * 2 % 3), 118 + 26 * (i * 5 % 3)); }
const RV = 170, RX = 1130;           // rampen rullar in: vänsterfoten i x 1130 vid 57,6
function s06d(t) {
  const d = RV * (t - 57.6); vagen(P(), 3300 + d); halvC(760, 0.3); radT([250, 520, 800, 1060], t, d + 400, 772, 160); ramp(F(), RX - d, G);
  const se = del(54.5, 54.8, t), kul = del(56.2, 56.5, t); cyk(700, { ...tramp(t, d), f: { ...M(t, [54, 'glad'], [54.6, 'forvanad'], [56.2, 'jatteglad']), titt: [10 * se, 2] }, tit: 0.9 * bula(t, 56.1, 1.1) });
  fjaril(F(), 1060 + 30 * Math.sin(t * 2), 500 + 24 * Math.sin(t * 1.6), 0.3, t, MF(t, [54, 'glad'], [54.6, 'forvanad'], [56.3, 'jatteglad']), { rikt: 0.8 - 1.2 * bula(t, 56.1, 1.1) });
}
const T0 = 57.6, TT = 58.3, XT = 972;       // rampen, avstampet (bakhjulets nav vid toppen)
function s06f(t) {
  const wy = 1620 * ease((t - 58.05) / 1.45), wx = -250 * klm((t - T0) / (TT - T0)) - 900 * Math.max(0, t - TT) * (1 - 0.3 * ease((t - TT) / 2));
  const ner = klm((t - 61.0) / 0.9);
  himmel(P(), 0, -1936 - 10 + wy); if (wy < 1700) horisont(wy); sol(P(), 1560 - 26 * (t - 58), -820 + wy * 0.72 + 40 * ner, 170, t);
  [[300, -640, 95], [1100, -980, 120], [1900, -560, 100], [2500, -900, 110]].forEach(([x, y, r], i) => vitmoln(P(), x - (150 + 20 * i) * Math.max(0, t - 58), y + wy * 0.8, r));
  kam(1, 960, 540);
  if (wy < 1150) { vagen(P(), 3300 - wx * 0.6, wy); radT([330, 1500, 1900], t, -wx, 772 + wy, 160); ramp(F(), 520 + wx, G + wy); }
  if (wy > 4 && wy < 1500) molnbank(wy * 1.06 - 30, -wx);
  const o = { ...tramp(Math.min(t, 58.2), 0), rull: 1330 * Math.min(t - T0, 1.2) + 260 * t };
  let xb, yb, v;
  if (t < TT) { [xb, yb, v] = paRampen(mix(40, XT, (t - T0) / (TT - T0)), 520, G); xb += wx; yb += wy; }
  else { const [x1, y1, v1] = paRampen(XT, 520, G), u = t - TT, sv = klm(u / 2.2);       // från avstampet: hermite till svävläget, sedan ner
    const h = (a, b, m, k) => { const k2 = k * k, k3 = k2 * k; return a * (2 * k3 - 3 * k2 + 1) + m * (k3 - 2 * k2 + k) + b * (3 * k2 - 2 * k3); };
    const wT = 1620 * ease((TT - 58.05) / 1.45); xb = h(x1 - 250, 800, 420, sv); yb = h(y1 + wT, 660, -60, sv) + 16 * Math.sin(t * 2.2) * sv * (1 - ner) + 560 * ner * ner; v = mix(v1, 3 + 2 * Math.sin(t * 1.9), ease(u / 1.9)) + 8 * ease(ner); }
  const luft = del(58.3, 58.9, t), ink = Math.min(del(60.2, 60.5, t), 1 - del(61.2, 61.5, t)), fl = Math.sin(t * 13);
  if (t < TT) cykV(xb, yb, v, { ...o, oron: [10, 12], f: M(t, [57, 'glad'], [57.9, 'forvanad']) });
  else cykV(xb, yb, v, { ...o, fas: 70, sank: 0, luta: -1, oron: [10 + 26 * luft + 5 * fl * luft, 12 + 26 * luft - 5 * fl * luft], svans: 10 * Math.sin(t * 5), tit: ink, vink: ink, t, f: M(t, [57, 'forvanad'], [58.8, 'jatteglad']) });
  const fk = del(59.3, 60.5, t), fx = t < 59.2 ? 1560 - 60 * (t - 57.6) : mix(900, 1560, fk), fy = t < 59.2 ? 300 + wy * 1.1 : mix(1300, 720, fk) + 400 * ner * ner;      // hon blir kvar, sedan hinner hon ikapp underifrån
  fjaril(F(), fx + 24 * Math.sin(t * 1.8), fy + 22 * Math.sin(t * 2.4), 0.28, t, MF(t, [57, 'forvanad'], [58.9, 'jatteglad']), { luta: 12 * bula(t, 59.3, 1.2), rikt: mix(-0.5, -0.6, fk) });
  if (t > 59) blad(P(), 10, t, del(59, 59.6, t) * 0.95);
  if (t > 60.95) molnvagg(mix(1180, -560, ease((t - 61.05) / 0.75)));
}
// ---------- VERS 3: bollen, hjälmen ----------
const landar = (t, t0, h) => { const k = klm((t - t0 + 0.35) / 0.35), b = klm((t - t0) / 0.42); return -h * (1 - k * k) - h * 0.22 * 4 * b * (1 - b); };
function s07a(t) {
  angen(P()); kam(1, 960, 540); const y1 = landar(t, 62.35, 420), y2 = landar(t, 62.45, 420), st = damp(t, 62.35, 15, 6);
  cyk(420, { hund: false, skumpa: 5 * st, rull: 40 * ease((t - 62.3) / 0.8), skuggK: 1 + y1 / 500 }, A - 10 + y1);
  let f = M(t, [61, 'jatteglad'], [62.9, 'nyfiken'], [64.6, 'forvanad'], [65.6, 'jatteglad']), p = PO('hund', { rikt: mix(0.4, 0.95, del(63.9, 64.3, t)) * del(62.8, 63.2, t), strack: -0.05 * st, bred: 0.03 * st });
  [f, p] = L.hund.ARMROR.peka(f, p, [1050, 560], Math.min(del(63.9, 64.2, t), 1 - del(65.4, 65.8, t)), { hand: 1 });
  djur(F(), 'hund', 960, A + y2, 0.6, f, { ...p, hjalm: { dy: 6 * st } });
  fjaril(F(), 1280 + 30 * Math.sin(t * 1.4), 470 + 22 * Math.sin(t * 2) - 300 * (1 - del(62, 62.8, t)), 0.28, t, MF(t, [61, 'glad'], [64.6, 'forvanad']), { rikt: 0.5 * del(64, 64.4, t) });
  if (t > 64) { const [h, pl] = studsar(t), x = mix(2080, 1560, klm((t - 64) / 2.7)); boll(F(), x, A - 300 * h, 190, x * 0.55, A, pl); }
  if (t < 62.5) molnvagg(mix(-560, -2500, klm((t - 61.8) / 0.65) ** 1.2));
}
function s07c(t) {
  angen(P()); kam(1.5, 1130, 640); const [h, pl] = studsar(t), tl = tid(52), k = klm((t - tl) / 0.75), x = 1262 + 24 * Math.sin(Math.PI * takt(t) / 4);
  const nicka = h, upp = 0.15 + 0.35 * h;
  djur(F(), 'hund', 860, A, 0.6, M(t, [66, 'jatteglad'], [69.2, 'forvanad']), { rikt: 0.65, upp, armar: [22 + 14 * h, 26 + 14 * h], lyft: -10 * h, strack: 0.02 * h, svans: 12 * Math.sin(t * 9), hjalm: { dy: -3 * h } });
  fjaril(F(), 1520, 600 + 26 * h, 0.28, t, MF(t, [66, 'glad'], [69.2, 'forvanad']), { rikt: -0.6 });
  if (t < tl) boll(F(), x, A - 200 * h, 190, 60 * Math.sin(t), A, pl); else boll(F(), mix(1262, 1230, k), mix(A, 1000, k) - 260 * 4 * k * (1 - k) * 0.8, mix(190, 620, k * k), 60 + 120 * k, 5000);
}
function s08a(t) {
  angen(P()); kam(1.5, 1080, 640); djur(F(), 'hund', 900, A, 0.6, M(t, [69, 'tanker']), { upp: 0.2, luta: 2 * del(70.2, 70.6, t), rikt: 0.2, hjalm: true });
  boll(F(), 1230, A, 190, 80); fjaril(F(), 1440, 600 + 18 * Math.sin(t * 2), 0.28, t, MF(t, [69, 'tanker']), { rikt: -0.3 });
}
function s08b(t) {
  angen(P()); nara(900, A); const v = Math.min(del(75.1, 75.25, t), 1 - del(75.6, 75.75, t)), h = Math.min(del(75.6, 75.75, t), 1 - del(76.1, 76.25, t)), u = del(76.1, 76.25, t), l = Math.min(del(71.8, 72.1, t), 1 - del(73.2, 73.6, t)), n = Math.min(del(73.9, 74.2, t), 1 - del(74.8, 75, t));
  djur(F(), 'hund', 900, A, 0.6, { ...M(t, [71, 'glad'], [73.8, 'nyfiken']), titt: [14 * (h - v), -13 * u] }, { rikt: 0.9 * (h - v), upp: 0.9 * u - 0.2 * n, luta: 2.5 * l - 2 * n, armar: [26 * l, 26 * l], bred: 0.015 * n, strack: 0.015 * n, hjalm: true });
}
const ANGX = [770, 880, 990, 1095, 1155, 1220, 1285], angT = (t, o = () => 0) => ANGX.forEach((x, i) => { const k = pop((t - 76.85 - 0.11 * i) / 0.45); if (k > 0.01) tulpan(F(), x, A + 34 + (i % 2) * 12, 190, { k, v: svaj(t, i) + o(i) }); });
function s09a(t) {
  angen(P()); kam(1, 960, 540); cyk(420, { hund: false }, A - 10); const k = del(76.9, 77.4, t), sid = Math.sin((t - 77) * 2.6) * k;
  djur(F(), 'hund', 900, A - 40, 0.6, M(t, [76, 'nyfiken'], [78.1, 'forvanad'], [78.9, 'fnissig']), { rikt: mix(0.5 * sid, 0.8, del(78.05, 78.3, t)), upp: -0.6 * (1 - del(78.1, 78.4, t)), sank: 14 * k * (1 - del(78.1, 78.4, t)), luta: 2 * sid, hjalm: true });
  const hk = klm((t - 78.05) / 0.95), y = A + 26 - 400 * 4 * hk * (1 - hk); fjaril(F(), 1440, 470 + 20 * Math.sin(t * 2), 0.28, t, MF(t, [76, 'nyfiken'], [78.2, 'forvanad']), { rikt: -0.5 });
  boll(F(), 1220, y, 190, 40 + 150 * hk, A + 26, 0.1 * damp(t, 79, 18, 7));
  angT(t, i => i > 3 ? 8 * damp(t, 78.05, 14, 3) : 0);
}
function s09b(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); kam(1.5, 640, 640); cyk(400, { hund: false }, A - 10); const b = Math.min(del(79.7, 80.2, t), 1 - del(81, 81.45, t)), ner = del(81.6, 81.95, t), gu = t > 81.6 ? 3 * Math.sin((t - 81.95) * 14) * Math.exp(-5 * Math.max(0, t - 81.95)) : 0;
  const f = M(t, [79, 'nyfiken'], [81.6, 'forvanad']); djur(F(), 'hund', 950, A, 0.6, ner > 0.9 ? { ...f, lock: [0.6, 0.6] } : f, { rikt: -b, upp: -b, luta: -8 * b, sank: 16 * b, strack: -0.05 * b, armar: [30 * ner, 30 * ner], hjalm: { ner: mix(0.16 * b, 1, ner), v: gu - 4 * b } });
  angT(t);
}
function s09i(t) {
  angen(P()); kam(2.4, 400, 800); cyk(400, { hund: false }, A - 10); const y = 7 * Math.sin(t * 5) - 14 * del(83.5, 84, t), m = `translate(${10 * Math.sin(t * 2.3)} ${y})`;
  form(O(), 'hj1', { d: 'M-160 -160H2080V930Q960 610 -160 930Z', fill: '#9d5bd0', transform: m, filter: 'url(#vaxi)' }); form(O(), 'hj2', { d: 'M-160 930Q960 610 2080 930', fill: 'none', stroke: '#7d41ae', 'stroke-width': 90, transform: m, filter: 'url(#vaxi)' }); form(O(), 'hj3', { d: 'M-160 985Q960 665 2080 985', fill: 'none', stroke: '#fff', 'stroke-width': 26, transform: m, filter: 'url(#vaxi)' });
}
function s09d(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); kam(1.5, 640, 610); cyk(400, { hund: false }, A - 10); const ner = 1 - del(85.2, 86.2, t), inn = del(84.1, 85, t), sitt = del(86.4, 86.8, t), skr = damp(t, 86.3, 12, 4);
  const f = M(t, [84, 'forvanad'], [86.5, 'jatteglad']); djur(F(), 'hund', 950, A, 0.6, ner > 0.8 ? { ...f, lock: [0.6, 0.6] } : f, { upp: 0.7 * (1 - ner), armar: [22 * ner, 22 * ner], hjalm: { ner, v: -3 * ner + 2 * skr } });
  fjaril(F(), mix(1350, 952, inn), mix(300, mix(455, 468 + 78 * ner, 1 - sitt), inn) - 60 * Math.sin(Math.PI * inn), 0.25, t, MF(t, [84, 'glad'], [86.4, 'jatteglad']), { luta: 4 * inn * (1 - sitt), land: sitt, rikt: -0.5 * (1 - inn) });
  angT(t);
}
function s10a(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); kam(2, 900, 553); const s = Math.abs(Math.sin(Math.PI * takt(t) / 2)); djur(F(), 'hund', 900, A, 0.6, M(t, [87, 'jatteglad']), { upp: 0.5, strack: 0.02 * s, lyft: -8 * s, hjalm: true });
  fjaril(F(), 900, 455 - 4.5 * s - 8 * s * 0.6 - 4, 0.23, t, 'jatteglad', { land: 1 });
  angT(t);
}
function s10b(t) {
  angen(P()); kam(1.5, 900, 610); boll(F(), 1220, A - 20, 190, 190); let f = M(t, [89, 'glad'], [91.7, 'jatteglad']), p = PO('hund', { rikt: 0.2 * Math.sin(t * 1.5), upp: 0.5 * Math.min(del(91.7, 92, t), 1 - del(93, 93.4, t)) });
  const k = Math.min(del(91.6, 92, t), 1 - del(93, 93.4, t)); djur(F(), 'hund', 900, A, 0.6, f, { ...p, armar: [0, 46 * k], luta: -1.5 * k, hjalm: true }); fjaril(F(), 1260 + 24 * Math.sin(t * 1.3), 560 + 20 * Math.sin(t * 2.1), 0.28, t, 'glad', { rikt: -0.6 });
  angT(t);
}
function s10c(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); nara(900, A); const k = Math.min(del(93.4, 93.8, t), 1 - del(94.9, 95.3, t)), r = Math.sin((t - 93.8) * 8) * k * (t < 94.8 ? 1 : 0);
  djur(F(), 'hund', 900, A, 0.6, M(t, [93, 'glad'], [94.6, 'jatteglad']), { armar: [60 * k, 60 * k], upp: 0.3 * k, hjalm: { v: 3 * r, dy: -5 * k + 5 * damp(t, 94.9, 16, 7) } });
  angT(t);
}
function s10d(t) {
  angen(P()); kam(1, 960, 540); const tt = Math.max(0, t - 97.1), x = 760 + 283 * tt * tt; boll(F(), 1220, A - 60, 190, 190);
  if (x < 2350) { cyk(x, { ...tramp(Math.max(t, tid(113)), x - 760), tit: 0.5 * (1 - del(96.7, 97.1, t)), f: M(t, [95, 'jatteglad']) }, A); paStyret(x, t, {}, A); }
  angT(t); if (t > 99.5) cykelsvep(t - 100.5, t);
}
function cykelsvep(u, t) { const [a, b] = svepT(u); svep(a, b); if (b < 2100) cykel(O(), b + 150, 940, 0.78, { ...tramp(t, b), ingenSkugga: 1, f: M(t, [95, 'jatteglad']) }); }
// ---------- REFRÄNG 3: volten ----------
function s11a(t) {
  const d = 280 * t; vagen(P(), d); kam(1, 960, 540); langs(t, 280, 1780); ramp(F(), 1160 + 280 * (103.4 - t), G);
  cyk(760, { ...tramp(t, d), f: { ...M(t, [100, 'glad'], [102, 'jatteglad']), titt: [8 * del(101.8, 102.1, t), 2] } }); paStyret(760, t); if (t < 101.4) { const [a, b] = svepT(t - 100.5); svep(a, b); }
}
function s11b(t) {
  vagen(P(), 900); const [xb, yb, v] = paRampen(mix(430, 720, klm((t - 103.4) / 2)), 330, G + 20, 0.62, 900), [cx, cy] = vidP(xb, yb, v, [520, 520]); kam(1.55, cx, cy); radT([250, 1300], t); ramp(F(), 330, G + 20, 900);
  cykV(xb, yb, v, { ...tramp(t, 145 * (t - 103.4)), luta: 3, f: M(t, [103, 'glad']) }); const [a, b] = vidP(xb, yb, v, STYRE); fjaril(F(), a + 12, b + 30, 0.22, t, 'glad', { land: 1, luta: v * 0.5 });
}
function s11c(t) {
  const k = klm((t - 105.4) / 2.3), f = klm((t - 105.4) / 2.0), rot = -31 - 324 * (f + 0.55 * Math.sin(2 * Math.PI * f) / (2 * Math.PI)), fall = 1500 * ease((t - 105.4) / 0.95), upp = mix(1400, 520, ease((t - 106.9) / 0.8)), kant = t < 106.6 ? fall : upp;
  himmel(P(), 0, mix(-620, -300, ease(k))); if (kant < 1700) horisont(kant); sol(P(), 1600 - 40 * k * 2, mix(240, 330, k), 170, t); [[260, 230, 95], [1150, 160, 110], [1900, 420, 90]].forEach(([x, y, r], i) => vitmoln(P(), x - 120 * (t - 105.4), y + 60 * k, r)); kam(1, 960, 540);
  if (kant < 1150) { vagen(P(), 600 + 500 * k, kant); if (t < 106.6) { radT([900, 1300, 1700], t, 260 * (t - 105.4), 772 + kant, 160); ramp(F(), 80 - 260 * (t - 105.4), G + kant); } }
  if (kant > 4 && kant < 1500) molnbank(kant * 1.06 - 30, 400 * k);
  const X = mix(560, 1040, ease(k)), Y = 470 + Math.pow(Math.abs(2 * k - 0.95), 2.2) * (k < 0.475 ? -140 : 231), fl = Math.sin(t * 13);
  cykel(F(), 0, 0, 0.62, { fas: 90 + 60 * f, rull: 500 * t, luta: 0, oron: [26 + 5 * fl, 26 - 5 * fl], svans: 10 * Math.sin(t * 6), tit: 0.6 * bula(t, 105.9, 1.2), f: M(t, [105, 'forvanad'], [106.1, 'jatteglad']), vid: [420, 500, X, Y, rot] });
  const fu = ease((t - 105.4) / 0.8); fjaril(F(), mix(650, 1560 + 40 * Math.sin(t * 1.5), fu), mix(180, 860 - 120 * k + 20 * Math.sin(t * 2.2), fu), mix(0.22, 0.3, fu), t, MF(t, [105, 'forvanad'], [107, 'jatteglad']), { rikt: -0.6, upp: 0.6 });
}
function s11k(t) { const k = klm((t - 107.7) / 0.28), b = klm((t - 107.98) / 0.3), y = -125 * (1 - k * k) - 16 * 4 * b * (1 - b), d = 500 * t - 60 * (t - 107.7) ** 2; vagen(P(), 600 + d); kam(3.4, 1046, 797); cyk(860, { fas: 100, rull: d, f: M(t, [107, 'jatteglad']), skuggK: 1 + y / 400 }, G + y); }
// ---------- DISCOT ----------
const DISCO = bild(LAG + 'disco-lila.png', 1920, 1080), VK = 690;        // väggens underkant
function rummet(t) {        // tre bitar: golvet och två vägghalvor som glider isär vid "himla" (138,9)
  const k = del(138.85, 139.75, t), x = 1000 * k;
  if (k > 0) { himmel(P(), 0, -330 + 30 * Math.sin(t * 0.5)); [[420, 320, 40], [700, 180, 30], [960, 110, 46], [1180, 260, 28], [1330, 430, 34], [600, 480, 26], [1620, 340, 32], [220, 520, 26]].forEach(([a, b, r], i) => { const R = r * (0.85 + 0.15 * Math.sin(t * 3 + i * 1.9)) * pop((t - 139.1 - i * 0.12) / 0.4); if (R > 1) form(P(), 'stjarna', { d: `M0 ${-R}Q${R * .15} ${-R * .15} ${R} 0Q${R * .15} ${R * .15} 0 ${R}Q${-R * .15} ${R * .15} ${-R} 0Q${-R * .15} ${-R * .15} 0 ${-R}Z`, transform: `translate(${a} ${b})`, fill: '#ffd23f', stroke: '#fff', 'stroke-width': 8, 'paint-order': 'stroke', filter: 'url(#vax)' }); }); }
  if (k < 1) [['v', -x, 0], ['h', x, 960]].forEach(([n, dx, a]) => stilla(P(), 'vagg' + n, `<defs><clipPath id="vg${n}"><rect x="${a - 1}" y="-2" width="962" height="${VK + 3}"/></clipPath></defs><g clip-path="url(#vg${n})">${DISCO}</g>`, `translate(${dx} 0)`));
  stilla(P(), 'golv', `<defs><clipPath id="vgg"><rect y="${VK}" width="1920" height="400"/></clipPath></defs><g clip-path="url(#vgg)">${DISCO}</g>`);
}
function kula(t) { const k = ease((t - 108.5) / 1.0), b = mix(826, 190, k), x = mix(556, 865, k), y = mix(-182, -30, k), up = -330 * del(127.2, 127.9, t);
  if (up > -320) stilla(O(), 'kula', bild(LAG + 'discokula-lila.png', 826, 1077), `translate(${x + b / 2} ${y + up}) rotate(${2.2 * Math.sin(Math.PI * takt(t) / 2) * k}) scale(${b / 826}) translate(-413 0)`); }
const TUR = { hund: [[109, 'gung'], [110.6, 'trampa'], [112.6, 'gung'], [116, 'titta'], [119.4, 'trampa'], [121.6, 'gunga'], [123.5, 'vinka'], [125.5, 'hopp'], [127.95, 'gung'], [144.1, 'hurra']],
  kanin: [[109, 'gung'], [112.5, 'gunga'], [114, 'gung'], [116, 'titta'], [119.4, 'trampa'], [121.6, 'gunga'], [123.5, 'vinka'], [125.5, 'hopp'], [127.95, 'gung'], [144.1, 'hurra']],
  rav: [[109, 'gung'], [113.4, 'vinka'], [116, 'titta'], [119.4, 'trampa'], [121.6, 'gunga'], [123.5, 'vinka'], [125.5, 'hopp'], [127.95, 'gung'], [144.1, 'hurra']] };
const HOPP = [[tid(177), tid(178) - 0.04, 44], [tid(178), tid(180) + 0.12, 330]];     // [från, till, höjd]: litet, sedan jättestort
function rorelse(l, typ, t, t0, f) {
  const x = takt(t), s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), ner = (1 + Math.cos(2 * Math.PI * x)) / 2, sl = Math.sin(Math.PI / 2 * Math.cos(Math.PI * (x - 0.25))), P0 = PO(l), i = { hund: 0, kanin: 1, rav: 2 }[l];
  const bas = { ...P0, x: 26 * s, luta: 3 * s, lyft: -12 * (1 - ner), strack: -0.024 * ner, bred: 0.016 * ner, svans: -9 * sl, oron: [5 * sl, 5 * sl] };
  if (typ === 'trampa') { const n = Math.floor(x), q = Math.sin(Math.PI * (x - n)), m = n & 1; return [f, { ...bas, x: (m ? -14 : 14) * q, luta: (m ? -3 : 3) * q, lyft: -6 * q, benY: m ? [0, -54 * q] : [-54 * q, 0], ben: m ? [0, 8 * q] : [8 * q, 0], armar: m ? [14 * q, 0] : [0, 14 * q] }]; }
  if (typ === 'gunga') return [f, { ...bas, x: 56 * s, luta: 8 * s, armar: [18 - 22 * s, 18 + 22 * s] }];
  if (typ === 'vinka' && l === 'rav') return [f, { ...bas, x: 12 * s, armar: [0, 66 + 14 * Math.sin(8.2 * (t - t0))], luta: -2 + 1.5 * Math.sin(8.2 * (t - t0)) }];   // räven saknar HAND
  if (typ === 'vinka') return L[l].ARMROR.vinka(f, { ...bas, x: 12 * s, luta: 2 * s }, t - t0, 1);
  if (typ === 'titta') { const h = klm((t - 118.2 - i * 0.14) / 0.5); return [f, { ...bas, x: 14 * s, luta: 2 * s, rikt: l === 'kanin' ? 0.8 : l === 'rav' ? -0.8 : 0.8 * Math.sin((t - 116) * 1.9), lyft: -8 * (1 - ner) - 50 * 4 * h * (1 - h) }]; }
  if (typ === 'hopp') { let y = 0, st = 0, arm = 0; for (const [a, b, h] of HOPP) { const k = klm((t - a) / (b - a)), hk = h > 100 ? Math.pow(1 - Math.abs(2 * k - 1) ** 2.6, 1) : 4 * k * (1 - k); y += h * hk; arm = Math.max(arm, h > 100 ? 60 * hk : 18 * hk); st += 1.0 * damp(t, b, 15, 7) * (h > 100 ? 1 : 0.4); }
    const huk = bula(t, HOPP[1][0] - 0.16, 0.2); return [f, { ...P0, lyft: -y, armar: [arm, arm], strack: -0.07 * huk - 0.06 * st + 0.04 * (y / 330), bred: 0.05 * huk + 0.04 * st, oron: [-0.05 * y, -0.05 * y], benY: [-0.05 * y, -0.05 * y] }]; }
  if (typ === 'hurra') { const k = t < 144.5 ? Math.sin(Math.PI / 2 * klm((t - 144.15) / 0.35)) : 1 - klm((t - 145.0) / 0.22) ** 2, st = damp(t, 145.22, 15, 6); return [f, { ...P0, lyft: -250 * k, armar: [62 * k, 62 * k], strack: 0.03 * k - 0.05 * st, bred: 0.03 * st, oron: [-7 * k, -7 * k] }]; }
  return [f, bas];
}
function dansare(l, x, t, sk = 1) {
  const T = TUR[l]; let i = 0; while (i + 1 < T.length && t >= T[i + 1][0]) i++;
  let f = mim(l, t, l === 'hund' ? [[109, 'jatteglad'], [112.6, 'glad'], [116, 'fnissig'], [119.4, 'jatteglad'], [127, 'forvanad'], [129, 'jatteglad']] : l === 'kanin' ? [[109, 'glad'], [112.5, 'jatteglad'], [114, 'glad'], [116, 'fnissig'], [119.4, 'glad'], [126.3, 'jatteglad'], [127, 'forvanad'], [128.4, 'jatteglad']] : [[109, 'glad'], [113.4, 'jatteglad'], [116, 'fnissig'], [119.4, 'glad'], [126.3, 'jatteglad'], [127, 'forvanad'], [128.5, 'jatteglad']]);
  const k = del(T[i][0], T[i][0] + (T[i][1] === 'hurra' ? 0.05 : 0.4), t), [f1, p1] = rorelse(l, T[i][1], t, T[i][0], f), [f0, p0] = k < 1 && i ? rorelse(l, T[i - 1][1], t, T[i - 1][0], f) : [f1, p1];
  let p = L[l].blandaPose(p0, p1, k); const arm = [0, 1].map(j => mix((f0.armar || [0, 0])[j], (f1.armar || [0, 0])[j], k));
  const u = t > 127 && t < 135.4 ? 0.7 * Math.min(del(127, 127.3, t), 1 - del(135, 135.4, t)) : t > 138.8 && t < 140.5 ? 0.8 * Math.min(del(138.8, 139.1, t), 1 - del(140.1, 140.5, t)) : 0;
  p = { ...p, upp: Math.max(p.upp || 0, u) }; const inn = l === 'hund' ? 1 : klm((t - 108.6) / 1.8), sida = l === 'kanin' ? -1 : 1; x += sida * 760 * (1 - ease(inn)); if (inn < 1) p = { ...p, x: 0, rikt: -0.6 * sida * (1 - del(0.7, 1, inn)), lyft: (p.lyft || 0) - 46 * Math.abs(Math.sin(Math.PI * takt(t))) * (1 - del(0.85, 1, inn)) };   // gästerna hoppar in från var sin sida
  djur(F(), l, x, 985, (l === 'hund' ? 0.62 : 0.6) * sk, { ...f, armar: arm }, { ...p, ...(l === 'hund' ? { hjalm: true } : {}) });
}
const FX = { kanin: 480, hund: 960, rav: 1440 };
const SOLO = [[109.5, 'hund'], [112.5, 'kanin'], [113.4, 'rav']];
function dansen(t) {
  const w = { kanin: 0, hund: 0, rav: 0 }; SOLO.forEach(([a, l], i) => { const b = i < 2 ? SOLO[i + 1][0] : 115.9; w[l] = Math.min(del(i ? a - 0.1 : 110.3, i ? a + 0.4 : 110.8, t), 1 - del(b - 0.1, b + 0.4, t)); });
  const sum = Math.min(1, w.kanin + w.hund + w.rav); ['kanin', 'rav', 'hund'].forEach(l => dansare(l, FX[l], t, 1 + 0.14 * w[l] - 0.05 * (sum - w[l])));
  // solot: bara ett mjukt ljus runt den som dansar, utan kant, kompisarna blir aldrig mörka (Sanna 2026-12-01: "less obvious")
  const o = 0.5 * Math.min(del(109.8, 110.8, t), 1 - del(115.2, 116.3, t)); if (o > 0.01) stilla(P(), 'solsken', '<defs><radialGradient id="solljus"><stop offset="0" stop-color="#fff8dc" stop-opacity="0.9"/><stop offset="0.55" stop-color="#fff8dc" stop-opacity="0.35"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient></defs><ellipse rx="430" ry="430" fill="url(#solljus)"/>', `translate(${mix(mix(960, 480, del(112.3, 113, t)), 1440, del(113.2, 114, t))} 720)`, o);
}
// raden: saken slås upp som klistermärke mitt i bild på sitt ord (t1) och flyger till sin plats när nästa kommer (t2); skillen klistermarken
const LAGER = '/avsnitt/008-lila-cykeln/scener/lager/marke-', RAD = [['tulpan-lila', 128.9, 130.3, 130, 900 / 564, -5], ['fjaril', 130.7, 132.3, 335, 621 / 795, 4], ['boll-lila', 132.7, 133.25, 1585, 700 / 692, -4], ['hjalm-lila', 133.6, 135.0, 1790, 666 / 947, 5]];
function raden(t) {
  $('marken').innerHTML = RAD.map(([n, a, b, X, hb, tilt]) => { const k = ease((t - b) / 0.6), d = mix(350, 185, k);
    return klistermarke(t, { x: mix(960, X, k), y: mix(212, 150, k) - 70 * Math.sin(Math.PI * k), d, t0: a, bild: LAGER + n + '.png', hb, tilt }); }).join('');
}
function s12(t) {
  rummet(t); kam(1, 960, 540); dansen(t);
  if (t < 128.2) { const x = 1230 + 100 * Math.sin((t - 109) * 0.9) * (1 - del(125, 126, t)) + 100 * del(125, 126, t), y = 330 + 26 * Math.sin(t * 2.2) - 110 * del(125, 126, t) - 420 * del(127.3, 128.1, t);
    if (t > 109) fjaril(F(), mix(1230, x, del(109, 110, t)), y - 300 * (1 - del(109, 110, t)), 0.24, t, 'glad', { luta: 6 * Math.sin(Math.PI * takt(t)) }); }
  raden(t); if (t > 138.9) blad(P(), 22, t - 138.9, 1, -1300 + 0); kula(t);
}
function s15b(t) { rummet(Math.max(t, 140)); nara(960, 985, 2.3); const x = takt(t), s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)); djur(F(), 'hund', 960, 985, 0.62, M(t, [141, 'jatteglad'], [141.9, 'kawaii']), { luta: 3 * s, x: 14 * s, armar: [20, 20], oron: [4 * s, 4 * s], hjalm: true }); blad(P(), 10, t, 1); }
function s15c(t) {
  const tf = t < 144.5 ? t : t < 145 ? 144.5 : t - 0.5; rummet(t < 145 ? Math.min(t, 144.5) : t); kam(1, 960, 540); ['kanin', 'rav', 'hund'].forEach(l => dansare(l, FX[l], t)); raden(Math.min(t, 144.5)); blad(P(), 34, tf - 138.9, 1);
  if (t > 144.7) fjarilsvep(t - 145.5, t);
}
function fjarilsvep(u, t) { const [a, b] = svepT(u); svep(a, b); if (b < 2300) fjaril(O(), b + 60, 700 + 50 * Math.sin(t * 9), 0.55, t, 'jatteglad', { luta: 12, rikt: 0.7 }); }
function s16a(t) {
  const d = 290 * t; vagen(P(), d); kam(1, 960, 540); const n0 = Math.floor(d / 140); for (let n = n0; n < n0 + 16; n++) tulpan(F(), n * 140 - d + 60, 772 + (n & 1) * 8, 165 * (1 + 0.1 * (n % 3)), { v: svaj(t, n) });
  cyk(860, { ...tramp(t, d), tit: 0.5 * bula(t, 147.2, 1.6), f: M(t, [145, 'glad'], [147, 'jatteglad']) }); const q = tramp(t, d); const [x, y] = pk(860, HJALMTOPP); fjaril(F(), x + 4, y + 28 + (q.sank + q.hjdy) * 0.5, 0.2, t, 'glad', { land: 1 }); if (t < 146.4) { const [a, b] = svepT(t - 145.5); svep(a, b); }
}
function s16b(t) {
  const d = 200 * t; vagen(P(), d); const [hx, hy] = pk(860, [345, -46]); kam(1.85, hx, hy - 60 + 540 / 1.85); langs(t, 200, 1500, 165);
  const vk = del(149.4, 149.8, t), q = tramp(t, d), [x, y] = pk(860, HUVUD), nk = del(149.9, 150.8, t), [tx, ty] = pk(860, HJALMTOPP);
  cyk(860, { ...q, luta: q.luta * 0.4, sank: q.sank * 0.4, tit: 1, vink: vk, t, f: M(t, [149, 'jatteglad']) });
  fjaril(F(), mix(tx + 4, x + 8, nk) + 130 * Math.sin(Math.PI * nk), mix(ty + 28, y + 22 + q.sank * 0.25, nk), mix(0.2, 0.085, nk), t, 'glad', { land: 1 - Math.min(1, 4 * nk * (1 - nk) * 2) });
  const r = t < 152.4 ? mix(1250, 540, del(151.3, 152.2, t)) : mix(540, 0, del(152.5, 153.1, t)); if (t > 151.3) iris(936, 530, Math.max(1, r)); if (t > 153.1) form(O(), 'svart', { d: 'M-9 -9H1930V1090H-9Z', fill: '#3a1d5c' });
}
const BILDER = [[-9, s02a], [5.2, s02b], [7.5, s03a], [13.9, s03c], [16.6, s03d], [19.7, s04a], [23.3, s04b], [25.6, s04c], [27.2, s04d], [30.9, s04e], [34.9, s04f], [36, s05a], [38.9, s05b], [41.5, s05c], [45.22, s06a], [48.8, s06b], [50.8, s06c], [54.1, s06d], [57.6, s06f], [61.8, s07a],
  [66.7, s07c], [69.9, s08a], [71.5, s08b], [76.8, s09a], [79.6, s09b], [82.8, s09i], [84, s09d], [87.5, s10a], [89.6, s10b], [93.4, s10c], [95.5, s10d], [100.5, s11a], [103.4, s11b], [105.4, s11c], [107.7, s11k], [108.4, s12], [141.3, s15b], [144.1, s15c], [145.5, s16a], [149.3, s16b]];
const E = (t, n, vol = 1, o = {}) => ({ t: t + VANT, fil: 'assets/ljud/effekter/' + n + '.m4a', vol, ...o });
window.DURATION = SLUT + VANT; window.SANG = [-VANT, SLUT];
window.LJUD = [E(-0.6, 'swoosh/swoosh-1', 0.5), E(0.9, 'plopp/plopp-1', 0.5), E(2.6, 'plopp/plopp-1', 0.5), E(4.4, 'plopp/plopp-1', 0.5), E(9.6, 'cykelklocka/cykelklocka-1', 0.9), E(15.7, 'landa-mjuk/landa-mjuk-1', 0.9), E(27.2, 'swoosh/swoosh-2', 0.5), E(35, 'hopp-mjuk/hopp-mjuk-1', 0.8), E(35.55, 'landa-mjuk/landa-mjuk-2', 0.7),
  E(42.4, 'fladder/fladder-1', 0.8), E(44.4, 'swoosh/swoosh-3', 0.7), E(45.3, 'tindra/tindra-1', 0.5), E(54.6, 'ohoh/ohoh-1', 0.01), E(58.25, 'wiii/wiii-1', 0.6), E(58.7, 'tindra/tindra-2', 0.6), E(61.2, 'moln-puff/moln-puff-1', 0.9), E(62.35, 'landa-mjuk/landa-mjuk-3', 0.8), E(37.4, 'plopp/plopp-1', 0.5), E(76.9, 'plopp/plopp-1', 0.4), E(77.12, 'plopp/plopp-1', 0.35), E(77.34, 'plopp/plopp-1', 0.3), E(78.05, 'boing/boing-1', 0.8), E(50.4, 'swoosh/swoosh-1', 0.4), E(81.6, 'glid/glid-1', 0.8), E(84.2, 'fladder/fladder-2', 0.7),
  ...[64.61, 65.52, 66.43, 67.33, 68.24].map((t, i) => E(t, 'studs/studs-1', 0.6)), E(69.15, 'boing/boing-2', 0.9), E(99.6, 'swoosh/swoosh-1', 0.9), E(105.4, 'wiii/wiii-2', 0.6), E(107.98, 'landa-mjuk/landa-mjuk-1', 1), E(126.43, 'hopp-mjuk/hopp-mjuk-3', 0.9), E(127.46, 'landa-mjuk/landa-mjuk-2', 0.7), E(138.9, 'swoosh/swoosh-2', 0.6), E(139.2, 'tindra/tindra-3', 0.6), E(144.15, 'hopp-mjuk/hopp-mjuk-2', 0.9), E(144.9, 'swoosh/swoosh-3', 0.8)].filter(e => e.vol > 0.05);
let KONT = '';
window.seek = s => { const t = s - VANT; let i = 0; while (i + 1 < BILDER.length && t >= BILDER[i + 1][0]) i++; $('marken').innerHTML = ''; borja(); BILDER[i][1](t, t - BILDER[i][0]); sluta(); $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1); };
window.ready = (async () => { KONT = (await (await fetch('/assets/rekvisita/tulpan-lila/cut/tulpan-lila-kontur.json')).json()).d; await laddaKit();
  for (let s = 0.1; s < SLUT; s += 0.45) window.seek(s);      // bygger allt en gång, så att alla bilder är laddade före första rutan
  await Promise.all([...new Set([...document.querySelectorAll('image')].map(i => i.href.baseVal))].map(h => { const i = new Image(); i.src = h; return i.decode().catch(() => console.error('bild saknas', h)); })); window.seek(0); return true; })();
if (!navigator.webdriver) window.ready.then(() => { const q = +new URLSearchParams(location.search).get('t'); if (q) window.seek(q + VANT); });
