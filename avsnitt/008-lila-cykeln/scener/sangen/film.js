// 008 Lila sången: hela sången i en scen. En funktion per bild, [starttid i sångtid, funktion(t, u)], u = sekunder in i bilden.
// Tiderna i bilderna från tagning 2 (02a–11k) är tagning 2:s; BILDER längst ner lägger dem i tagning 3. Nya bilder och allt från discot räknar i tagning 3:s tid. Mellan raderna är det hårt klipp.
const G = 915, A = 930, VANT = -6.5, SLUT = 222.4, GULT = '#fcc300';   // golvlinjen på vägen och ängen; scenens 0 = sångtid 6,5: förspelet ligger under ritandet (Sanna 2026-12-01)
const halvC = (x, tx = 0.42) => kam(1.5, x + (0.5 - tx) * 1280, 640), nara = (x, golv, z = 2.5) => kam(z, x, golv - 520 + 540 / z);
const pk = (x, pt, y = G) => punkt(x, y, 0.62, pt), naraC = (x, z = 2.2, y = G) => { const [hx, hy] = pk(x, [345, -46], y); kam(z, hx, hy - 18 + 540 / z); };
const tid = n => varp(slagTid(n), 0, 1), M = (t, ...l) => mim('hund', t, l), MF = (t, ...l) => mim('fia', t, l);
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
function s02a(t) {       // pappret öppnas runt cykeln som kritan ritade (samma läge och storlek), kameran glider ut till hela vägen
  const k = ease((t - 6.75) / 1.5), z = mix(1.37, 1, k), cx = mix(1573, 960, k), cy = mix(713 - 40 / 1.37, 540, k);
  vagen(P(), 0); fri(z, cx, cy);
  [[820, 7.6], [960, 8.1], [1100, 8.6]].forEach(([x, tp], i) => t > tp && tulpan(F(), x, 772 + (i % 2) * 8, 170 * (1 + 0.1 * i), { k: Math.max(0.01, pop((t - tp) / 0.45)), v: svaj(t, i) }));
  cyk(1560, { hund: false }); if (t > 7.85) { const [a, b] = pk(1560, [690, 395]); hjalm(F(), a, b, 186 * Math.max(0.01, pop((t - 7.85) / 0.45)), -10); }
  const g = 1 - del(8.6, 8.95, t), x = mix(150, 520, klm((t - 6.5) / 2.4)), [, p] = L.hund.steg(t, g, g);
  djur(F(), 'hund', x, G, 0.6, M(t, [-1, 'glad']), { ...p, x: 0 });
  const u = (t - 6.55) / 1.05, r = 1450 * klm(u) ** 1.7; if (u < 1) { const X = 960 + (1573 - cx) * z, Y = 540 + (713 - cy) * z;
    const R = Math.max(1, r), hal = `M${X - R} ${Y}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0Z`;
    form(O(), 'papper', { d: 'M-40 -40H1960V1120H-40Z ' + hal, 'fill-rule': 'evenodd', fill: '#FDFBF4', filter: 'url(#vaxi)' });
    form(O(), 'papperkant', { d: hal, fill: 'none', stroke: '#9d5bd0', 'stroke-width': 18, opacity: klm(r / 60), filter: 'url(#vaxi)' });
    const op = 1 - klm((r - 560) / 120); if (op > 0) stilla(O(), 'cykO', bild('/avsnitt/008-lila-cykeln/scener/lager/cykel-hel.png', 1024, 1024), `translate(${X} ${Y}) scale(${0.62 * z}) translate(-511 -600)`, op); }
}
function s02b(t) {
  vagen(P(), 0); kam(1.5, 640, 640); radT([820, 960, 1100], t, 0, 772, 170); cyk(1560, { hund: false }); hjalmStyr(1560);
  const f = M(t, [5, 'glad'], [5.4, 'jatteglad']); djur(F(), 'hund', 520, G, 0.6, { ...f, armar: [0, 0] }, vinkV(t - 5.3, 2.4));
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
  const t1 = Math.max(t, 17.8), tt = Math.max(0, t - 17.8), d = 90 * tt * tt; vagen(P(), 300 + d); halvC(900, 0.45); radT([820, 960, 1100], t, d, 772, 170);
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
const skutt = (H, D, z = 1.4, fia = 0) => t => {      // Hurra!: skuttet, H px högt och D s långt (en gång per "Hurra!", lite större varje gång)
  const d = 300 * t, h = klm((t - 35) / D), y = H * 4 * h * (1 - h), st = damp(t, 35 + D, 16, 7), k = Math.min(del(34.95, 35.15, t), 1 - del(35 + D, 35.4 + D, t));
  vagen(P(), d); kam(z, 900, 560); langs(t, 300, 1700, 170);
  skugga(F(), 860, G - 4, 240 * (1 - y / 300)); cyk(860, { ...tramp(t, d), ingenSkugga: 1, skumpa: 10 * st, tit: 0.9 * k, vink: k, t, oron: [4 + 16 * k, 4 + 16 * k], f: M(t, [34, 'jatteglad']) }, G - y);
};
function s04g(t) { const d = 300 * t; vagen(P(), d); kam(1.25, 900, 620); langs(t, 300, 1600, 165); cyk(820, { ...tramp(t, d), tit: 0.7 * bula(t, 27, 1.5), f: M(t, [25, 'glad'], [26.8, 'jatteglad']) }); }
// ---------- VERS 2: blomman, fjärilen ----------
const s05 = (t, cam) => { vagen(P(), 1900); if (cam) kam(1.5, 640, 640); cyk(330, { hund: false }); };
function s05a(t) {
  s05(t, 1); if (t > 37.4) tulpan(F(), 1205, 772, 190, { k: Math.max(0.01, pop((t - 37.4) / 0.55)), v: svaj(t) }); const k = del(37.4, 37.8, t); let f = M(t, [35, 'tanker'], [37.4, 'glad']), p = PO('hund', { rikt: 0.5 + 0.4 * k, upp: 0.4 - 0.8 * k, luta: 2.5 * Math.sin(Math.PI * takt(t) / 2), svans: 8 * Math.sin(NU * 5) });
  [f, p] = L.hund.ARMROR.peka(f, p, [1000, 620], k, { hand: 1 }); djur(F(), 'hund', 870, G, 0.6, f, { ...p, hjalm: true });
}
function s05n(t) { s05(t); kam(1.9, 960, 640); tulpan(F(), 1205, 772, 190, { v: svaj(t) }); const k = del(47.3, 47.8, t); djur(F(), 'hund', 870, G, 0.6, M(t, [46, 'glad'], [47.4, 'jatteglad']), { rikt: 0.9 - 0.8 * k, upp: -0.3 + 0.3 * k, luta: 2.5 * Math.sin(Math.PI * takt(t) / 2), armar: [18, 18], hjalm: true }); }
function s05f(t) { s05(t); const [x, y] = pk(330, STYRE); kam(3, x + 10, y - 40); fjaril(F(), x + 10, y + 30, 0.22, t, 'jatteglad', { land: 1, luta: 3 * Math.sin(Math.PI * takt(t)) }); }
function s05b(t) { vagen(P(), 1900); kam(2.6, 1190, 640); tulpan(F(), 1190, 772, 250, { v: 2 * Math.sin(t * 1.5) + 9 * damp(t, 39.6, 5, 1.4) + 5 * damp(t, 41, 5, 2) }); }
const FORBIP = [[51.9, 1580, 430], [53, 1010, 415], [53.75, 560, 405], [54.2, 300, 420], [54.5, 240, 520], [54.75, 340, 565], [55, 464, 557]];
function FORBI(t) { const n = FORBIP.length - 1; let i = 0; while (i < n - 1 && t >= FORBIP[i + 1][0]) i++;      // Hermite genom punkterna, [x, y, fart i x]
  const p = FORBIP[i], q = FORBIP[i + 1], h = q[0] - p[0], k = klm((t - p[0]) / h), m = (j, c) => j <= 0 ? (FORBIP[1][c] - FORBIP[0][c]) / (FORBIP[1][0] - FORBIP[0][0]) : j >= n ? 0 : (FORBIP[j + 1][c] - FORBIP[j - 1][c]) / (FORBIP[j + 1][0] - FORBIP[j - 1][0]);
  const H = c => { const k2 = k * k, k3 = k2 * k; return p[c] * (2 * k3 - 3 * k2 + 1) + m(i, c) * h * (k3 - 2 * k2 + k) + q[c] * (3 * k2 - 2 * k3) + m(i + 1, c) * h * (k3 - k2); }; return [H(1), H(2), mix(m(i, 1), m(i + 1, 1), k)]; }
function s05c(t) {
  const P1 = [1205, 629], zk = del(44.35, 45.22, t);
  s05(t, 1); if (NU > 50.6 && NU < 52.6) { const x = mix(1500, 180, (NU - 50.6) / 2), o = bula(NU, 50.6, 2);
    form(P(), 'vingskugga', { d: 'M0 -8C-30 -110 -170 -120 -165 -30C-160 25 -60 30 -8 10C-70 30 -110 70 -75 105C-40 125 -5 80 0 30C5 80 40 125 75 105C110 70 70 30 8 10C60 30 160 25 165 -30C170 -120 30 -110 0 -8Z', fill: '#8a5a00', opacity: 0.28 * Math.min(1, 1.6 * o), transform: `translate(${x} ${430 + 50 * Math.sin(t * 5)}) rotate(-10) scale(${1.1 * (0.7 + 0.3 * Math.abs(Math.sin(t * 9)))} 1.1)`, filter: 'url(#vax)' }); }
  if (NU < 56) kam(1.25, 690, 640); const forbi = NU > 51.9 && NU < 56 ? FORBI(NU) : null;
  const r = NU < 56 ? (forbi ? klm((forbi[0] - 870) / 420, -0.85, 0.85) : mix(0.2, -0.8, del(42.3, 42.6, t)) * (1 - 2 * del(51.5, 51.9, NU))) : -0.8 + 1.4 * del(43.95, 44.25, t);
  if (t < 44.36) tulpan(F(), ...[1205, 772], 190, { v: svaj(t) * (1 - del(43.6, 44.3, t)) });
  const z = 1.5 * Math.pow(32 / 1.5, zk);
  if (z < 6) { djur(F(), 'hund', 870, G, 0.6, M(t, [41, 'tanker'], [42.4, 'forvanad'], [43.0, 'jatteglad'], [44.1, 'forvanad']), { upp: NU < 56 ? 0.9 - 0.8 * del(54, 55, NU) : 0.3 - 0.5 * del(44, 44.3, t), rikt: r, hjalm: true }); }
  // fjärilen: flyger förbi framför ("En fjäril flyger förbi", sångtid 52,9), vänder och landar på styret; andra gången dyker hon mot blomman
  const [sx, sy] = pk(330, STYRE), q = del(43.9, 44.45, t), x = mix(sx + 10, P1[0], q), y = mix(mix(sy + 30, 440, del(43.9, 44.15, t)), 690, del(44.36, 44.7, t));
  if (zk <= 0) { if (NU > 56) fjaril(F(), x, y, 0.22, t, MF(t, [42, 'glad']), { land: 1 - del(43.9, 44, t), luta: 14 * q * (1 - q) * 4, rikt: 0.6 * q });
    else if (forbi) { const [fx, fy, dx] = forbi, l = del(54.75, 55.1, NU); fjaril(F(), fx, fy, mix(0.27, 0.22, del(53.6, 55, NU)), t, NU < 54.9 ? 'glad' : 'jatteglad', { land: l, luta: klm(dx / 60, -10, 10) * (1 - l), rikt: klm(dx / 500, -0.6, 0.6) * (1 - l) }); } return; }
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
  const d = 620 * t, fl = Math.sin(t * 16), n = Math.min(4, 1 + [51.4, 51.7, 52].filter(q => t > q).length); vagen(P(), d); backe(10, 1000); langs(t, 620, 2100, 165); fartstreck(F(), 640, 540, n, t, 260);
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
function s06h(t) {      // tredje "himla": nära uppe i den lila himlen
  himmel(P(), 0, -316); sol(P(), 1456 - 26 * (t - 72), 300, 170, t); [[300, 330, 95], [1180, 200, 110], [1900, 420, 100]].forEach(([x, y, r], i) => vitmoln(P(), x - (70 + 14 * i) * (t - 71), y, r)); kam(1.35, 900, 520);
  const k = del(72.4, 72.8, t), fl = Math.sin(t * 13); cykV(800, 660 + 16 * Math.sin(t * 2.2), 3 + 2 * Math.sin(t * 1.9), { ...tramp(67, 0), rull: 260 * t, fas: 70, sank: 0, luta: -1, oron: [36 + 5 * fl, 38 - 5 * fl], svans: 10 * Math.sin(t * 5), tit: k, f: M(t, [70, 'jatteglad']) });
  fjaril(F(), 1240 + 24 * Math.sin(t * 1.8), 560 + 22 * Math.sin(t * 2.4), 0.28, t, 'jatteglad', { rikt: -0.6 }); blad(P(), 14, t, 0.95);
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
  if (t > 63.94) { kam(1.2, 1120, 590); const [h, pl] = studsar(t), x = mix(2080, 1500, 1 - (1 - klm((t - 63.95) / 1.4)) ** 2); boll(F(), x, A - 300 * h, 190, x * 0.55, A, pl); }
  if (t < 62.5) molnvagg(mix(-560, -2500, klm((t - 61.8) / 0.65) ** 1.2));
}
// bollen, sångtid: högt (uppåt, hunden på tå), lågt (nära marken, hunden kryper ihop), boing × 3 (marken, hjälmen, marken → kameran)
function s07g(t) {
  angen(P()); kam(1.15, 1080, 540); const [h, pl] = studsar(t), H = 470 * h;
  djur(F(), 'hund', 860, A, 0.6, M(t, [85, 'jatteglad']), { rikt: 0.6, upp: 0.9 * h, armar: [60 * h, 60 * h], lyft: -26 * h, strack: 0.05 * h - 0.03 * (1 - h), bred: 0.02 * (1 - h), svans: 12 * Math.sin(t * 9), hjalm: { dy: -3 * h } });
  fjaril(F(), 1560, 640 - 230 * h, 0.28, t, 'glad', { rikt: -0.6 }); boll(F(), 1240, A - H, 190, 60 * Math.sin(t), A, pl);
}
function s07l(t) {
  angen(P()); kam(1.9, 1080, 730); const [h, pl] = studsar(t, 1), n = del(87.3, 87.6, t);
  djur(F(), 'hund', 880, A, 0.6, M(t, [87, 'nyfiken'], [88.9, 'fnissig']), { rikt: 0.7, upp: -0.5 * n, sank: 12 * n, strack: -0.07 * n + 0.02 * h, bred: 0.05 * n - 0.01 * h, armar: [8, 12 + 6 * h], svans: 12 * Math.sin(t * 9), hjalm: { dy: 4 * (1 - h) } });
  fjaril(F(), 1440, 840 - 18 * h, 0.26, t, MF(t, [87, 'nyfiken']), { rikt: -0.7 }); boll(F(), 1200, A - 62 * h, 190, 14 * Math.sin(t * 2), A, pl);
}
const HJT = 478;        // hjälmens ovansida när hunden står på A
// Tredje boing: bollen studsar mot kameran och fyller hela bilden (O(), bildens egna mått). Blomdansen (s09v) börjar bakom den,
// och bollen studsar vidare upp till höger och ut. Den kommer tillbaka från höger i s09w. (Sanna 2026-12-04: bättre övergång)
const LINS0 = 93.66, LINS1 = 94.4;
function linsboll(t) { const k = klm((t - BOING[2]) / 0.62), u = klm((t - LINS0) / (LINS1 - LINS0)), e = ease(k);
  const h = u > 0 ? 130 + 2870 * (1 - u) ** 3 : mix(247, 3000, k ** 2.4), cx = u > 0 ? mix(960, 2150, u ** 1.3) : mix(1184, 960, e), cy = u > 0 ? mix(540, -200, u ** 1.1) : mix(878, 540, e) - 150 * Math.sin(Math.PI * k) * (1 - k);
  boll(O(), cx, cy + h / 2, h, 60 + 190 * (t - BOING[2]), 5000); }
function s07b(t) {
  angen(P()); kam(1.3, 1090, 575); const [B1, B2, B3] = BOING, q1 = klm((t - B1) / (B2 - B1)), q2 = klm((t - B2) / (B3 - B2)), st = damp(t, B2, 15, 6);
  let x, y, pl = 0; const lag = (t - B1 + 0.54) / 0.54;
  if (t < B1) { x = 1200; y = A - 62 * 4 * klm(lag) * (1 - klm(lag)); }
  else if (t < B2) { x = mix(1200, 888, q1 ** 1.6); y = mix(A, HJT, q1) - 300 * 4 * q1 * (1 - q1); }
  else { x = mix(888, 1262, 1 - (1 - q2) ** 1.6); y = mix(HJT, A, q2) - 300 * 4 * q2 * (1 - q2); }
  for (const b of BOING) pl = Math.max(pl, 0.13 * (1 - klm(Math.abs(t - b) / 0.06)));
  djur(F(), 'hund', 880, A, 0.6, M(t, [90, 'jatteglad'], [91.1, 'nyfiken'], [B2, 'forvanad'], [B2 + 0.65, 'fnissig'], [B3 + 0.05, 'forvanad']), { rikt: t < B2 ? mix(0.6, 0.1, q1) : mix(0, 0.7, klm(q2 * 2)), upp: t < B2 ? 0.9 * q1 : 0.7 * (1 - q2), strack: -0.06 * st, bred: 0.04 * st, armar: [14 + 20 * Math.abs(st), 14 + 20 * Math.abs(st)], oron: [6 * st, 6 * st], svans: 12 * Math.sin(t * 9), hjalm: { dy: 12 * Math.max(0, st) } });
  fjaril(F(), 1540, 600 + 26 * Math.sin(t * 2), 0.28, t, MF(t, [90, 'glad'], [B2, 'jatteglad'], [B3, 'forvanad']), { rikt: -0.6 });
  if (t < B3) boll(F(), x, y, 190, 60 + 40 * Math.sin(t), t < B1 || q2 > 0.45 ? A : 5000, pl); else linsboll(t);
}
function s08a(t) {
  angen(P()); kam(1.5, 1080, 640); djur(F(), 'hund', 900, A, 0.6, M(t, [69, 'tanker']), { upp: 0.2, luta: 2 * del(70.2, 70.6, t), rikt: 0.2, hjalm: true });
  boll(F(), 1230, A, 190, 80); fjaril(F(), 1440, 600 + 18 * Math.sin(t * 2), 0.28, t, MF(t, [69, 'tanker']), { rikt: -0.3 });
}
function s08b(t) {
  angen(P()); nara(900, A); const v = Math.min(del(75.1, 75.25, t), 1 - del(75.6, 75.75, t)), h = Math.min(del(75.6, 75.75, t), 1 - del(76.1, 76.25, t)), u = del(76.1, 76.25, t), l = Math.min(del(71.8, 72.1, t), 1 - del(73.2, 73.6, t)), n = Math.min(del(73.9, 74.2, t), 1 - del(74.8, 75, t));
  djur(F(), 'hund', 900, A, 0.6, { ...M(t, [71, 'glad'], [73.8, 'nyfiken']), titt: [14 * (h - v), -13 * u] }, { rikt: 0.9 * (h - v), upp: 0.9 * u - 0.2 * n, luta: 2.5 * l - 2 * n, armar: [26 * l, 26 * l], bred: 0.015 * n, strack: 0.015 * n, hjalm: true });
}
// instrumentalt 1:33.7–2:00: blomdansen (röda sångens äppelmarsch, men på rot), kurragömman (tagning 3:s tid)
const TB0 = 174, TULPT = i => slagTid(TB0 + i), ANGX = [1116, 1238, 1360, 1482, 1604], DX = 900;
// raden: per blomma lut (grader), strack (höjd), min, titt. Växer upp en per slag, foten står alltid kvar i marken.
const ANGH = i => 250 + (i % 2) * 14, vaxt = i => pop((NU - TULPT(i)) / 0.45), tb = i => klm((NU - TULPT(i) - 0.2) / 0.3);
const rad = (n, fn) => [0, 1, 2, 4, 3].filter(i => i < n).forEach(i => { const x = ANGX[i], k = vaxt(i); if (k > 0.01) tulpanF(F(), x, A + 30 + (i % 2) * 10, ANGH(i), { k, blund: ((NU + i * 0.83) % 3.4) > 3.27 || tb(i) < 0.4, ...fn(i) }); });
const angT = (t, o = () => 0, n = 5) => rad(n, i => ({ v: svaj(t, i) + o(i), titt: [-0.7, -0.3] }));
// dansens fem delar glider in i varandra (DSTART, 0,5 s). Tyngden på slaget, stjälken först, huvudet ett snäpp efter, bladen som armar.
const DSTART = [0, 98.1, 100.2, 103.35, 105.7], GU = x => Math.sin(Math.PI / 2 * Math.cos(Math.PI * x));
const DDEL = [
  (x, i, b) => ({ v: 8 * GU(x) * tb(i), huv: 7 * GU(x - 0.3) * tb(i), tryck: 0.05 * (0.5 - b), bl: 5 * GU(x - 0.15), br: -5 * GU(x - 0.15) }),                        // växer upp, gungar åt samma håll
  (x, i, b) => { const m = i % 2 ? 1 : -1, u = (1 + m * GU(x)) / 2; return { v: 1.5 * m * GU(x), huv: 4 * m * GU(x - 0.28), tryck: 0.02 - 0.15 * u, bl: 7 - 14 * u, br: 7 - 14 * u }; },   // varannan upp, varannan ner, bladen lyfter med
  (x, i, b) => { const s = i === 3 ? mix(-1, 1, ease((NU - 101.9) / 0.7)) : 1; return { v: 3 * GU(x) * s, huv: 4.5 * GU(x - 0.3) * s, tryck: 0.06 * (0.5 - b), bl: 5 * GU(x - 0.15) * s, br: -5 * GU(x - 0.15) * s }; },   // alla lika, utom en som kommer ikapp
  (x, i, b) => { const q = (NU - 103.5) / 0.268 - i, w = q < -2 ? 0 : Math.exp(-((((q + 2.5) % 5 + 5) % 5 - 2.5) ** 2) / 0.9), f = q < -2 ? 0 : Math.exp(-((((q + 1.8) % 5 + 5) % 5 - 2.5) ** 2) / 0.9); return { v: 3 * GU(x), huv: 9 * (w - f) + 3 * GU(x - 0.3), tryck: 0.05 - 0.25 * w, bl: 4 - 14 * w, br: 4 - 14 * w }; },   // vågen: sträcker på sig, bladen upp, huvudet efter
  (x, i, b) => ({ v: 9 * GU(x - 0.05 * i), huv: 9 * GU(x - 0.05 * i - 0.3), tryck: 0.05 * (0.5 - b), bl: 6 * GU(x - 0.05 * i - 0.15), br: -6 * GU(x - 0.05 * i - 0.15) })];
const DANS = (t, i) => { const x = takt(t), b = Math.abs(Math.sin(Math.PI * x)), P = DDEL.map(f => f(x, i, b)), d = { ...P[0] };
  for (let n = 1; n < 5; n++) { const k = ease((NU - DSTART[n] + 0.25) / 0.5); for (const q in d) d[q] = mix(d[q], P[n][q], k); }
  const med = ease((NU - 101.9) / 0.7), ser = del(101.3, 101.6, NU) * (1 - med), n = DSTART.filter(s => NU >= s).length - 1;
  const min = [tb(i) > 0.9 ? 'glad' : 'le', 'glad', i === 3 ? (NU < 101.3 ? 'glad' : NU < 102.2 ? 'o' : 'skratt') : NU > 102.3 ? 'skratt' : 'le', 'glad', 'glad'][n];
  return { v: d.v, huv: d.huv, tryck: d.tryck, blad: [d.bl, d.br], min, titt: n === 2 ? (i === 3 ? [-ser, 0] : [Math.sign(3 - i) * ser, 0]) : [0, 0] }; };
const dansT = (t, n = 5) => rad(n, i => DANS(t, i));
const gungHund = (t, u = 1) => { const s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * takt(t))), sl = Math.sin(Math.PI / 2 * Math.cos(Math.PI * (takt(t) - 0.25))); return { luta: 7 * s * u, x: 26 * s * u, armar: [18 - 22 * s * u, 18 + 22 * s * u], oron: [5 * sl, 5 * sl], svans: -10 * sl, hjalm: true }; };
function s09v(t) {       // en tulpan per slag, hunden tittar på var och en
  angen(P()); kam(1, 960, 540); cyk(400, { hund: false }, A - 10); const k = del(94, 97, t), ner = del(94.2, 94.65, t);      // först följer de bollen upp till höger, sedan ser de blomman
  djur(F(), 'hund', DX, A, 0.6, { ...M(t, [93, 'forvanad'], [94.6, 'nyfiken'], [95.4, 'jatteglad']), ...(ner < 1 ? { titt: [11 * (1 - ner), -11 * (1 - ner)] } : {}) }, { rikt: mix(0.8, mix(0.55, 0.95, k), ner), upp: mix(0.8, -0.4, ner), strack: 0.02 * Math.cos(2 * Math.PI * takt(t)), luta: 2 * Math.sin(Math.PI * takt(t)), hjalm: true });
  fjaril(F(), mix(1190, 1560, k), 480 + 30 * Math.sin(Math.PI * takt(t)), 0.28, t, MF(t, [93, 'forvanad'], [94.7, 'jatteglad']), { rikt: mix(0.5, -0.2, ner), upp: 0.6 * (1 - ner) }); dansT(t);
  if (t < LINS1) linsboll(t);
}
function s09m(t) {       // marschen: hunden gungar bredvid raden
  angen(P()); kam(1.35, 1170, 650); djur(F(), 'hund', DX, A, 0.6, M(t, [97, 'jatteglad']), { ...gungHund(t), rikt: 0.5 }); fjaril(F(), 1560, 490 + 26 * Math.sin(Math.PI * takt(t)), 0.28, t, 'jatteglad', { rikt: -0.6 }); dansT(t);
}
function s09n(t) { angen(P()); kam(2.6, 1360, 800); dansT(t); }        // närbild: en är i otakt
// 103,45–115,1 är en enda bild (Sanna 2026-12-01, 1:57: inga hopp): kameran, hunden, bollen, blommorna och fjärilen går mjukt vidare från del till del
const KAMANG = () => { const k = ease((NU - 111.4) / 1.4); kam(mix(1.1, 1.17, k), mix(1060, 890, k), mix(600, 615, k)); };
const FJ = n => { const u = (n - 103.5) / 1.34, a = ease((n - 105.6) / 1.4), b = ease((n - 108.6) / 1.4);      // följer vågen fram och tillbaka, stiger undan för bollen, sjunker och tittar på
  return [mix(1360 - 220 * Math.cos(Math.PI * u), 1515, a), mix(mix(500 - 35 * (1 - Math.cos(2 * Math.PI * u)), 345, a), 470, b) + 14 * Math.sin(n * 2) * a]; };
const fjAng = (t, f) => { const [x, y] = FJ(NU), dx = (FJ(NU + 0.1)[0] - FJ(NU - 0.1)[0]) * 5; fjaril(F(), x, y, 0.28, t, f, { rikt: klm(dx / 700, -0.4, 0.4) - 0.5 * del(107, 108, NU), luta: klm(dx / 90, -6, 6) }); };
const bollAng = (y, v, p = 0) => boll(F(), 1220, y, 190, v, A - 20, p);
function s09o(t) {       // vågen
  angen(P()); KAMANG(); cyk(400, { hund: false }, A - 10);
  djur(F(), 'hund', DX, A, 0.6, M(t, [103, 'jatteglad']), { ...gungHund(t), rikt: 0.6 }); fjAng(t, 'jatteglad'); dansT(t);
}
function s09w(t) {       // bollen studsar in från höger och gömmer sig bakom tulpanerna
  angen(P()); KAMANG(); cyk(400, { hund: false }, A - 10); const k = klm((t - 106) / 2.2), n = k * 2 % 1;
  boll(F(), mix(2000, 1220, k), A - 20 - (k < 1 ? 300 * 4 * n * (1 - n) : 0), 190, 190 - 300 * (1 - k), A - 20, 0.1 * Math.abs(damp(t, 108.2, 16, 8)));
  djur(F(), 'hund', DX, A, 0.6, M(t, [105, 'jatteglad'], [108, 'nyfiken']), { ...gungHund(t, 1 - 0.6 * del(107.6, 108.2, t)), rikt: 0.6 + 0.2 * del(107.8, 108.2, t) }); fjAng(t, MF(t, [105, 'jatteglad'], [108, 'nyfiken'])); dansT(t);
}
function s09a(t) {
  angen(P()); KAMANG(); cyk(400, { hund: false }, A - 10); const w = 1 - del(109, 109.6, NU), g = gungHund(t, 0.4 * w), k = del(76.9, 77.4, t), sid = Math.sin((t - 77) * 2.6) * k;
  const hk = klm((t - 78.05) / 0.95); bollAng(A - 20 - 400 * 4 * hk * (1 - hk), 190 + 150 * hk, 0.1 * damp(t, 79, 18, 7));
  djur(F(), 'hund', DX, A, 0.6, M(t, [76, 'nyfiken'], [78.1, 'forvanad'], [78.9, 'fnissig']), { ...g, rikt: mix(mix(0.5 * sid, 0.8, del(78.05, 78.3, t)), 0.8, w), upp: -0.6 * (1 - w) * (1 - del(78.1, 78.4, t)), sank: 14 * k * (1 - del(78.1, 78.4, t)), luta: g.luta + 2 * sid, armar: g.armar.map(a => mix(8, a, w)) });
  fjAng(t, MF(t, [76, 'nyfiken'], [78.2, 'forvanad']));
  rad(5, i => { const d = DANS(t, i); return { v: mix(svaj(t, i) + (i < 3 ? 8 * damp(t, 78.05, 14, 3) : 0), d.v, w), huv: d.huv * w, blad: d.blad.map(q => q * w), tryck: d.tryck * w, min: w > 0.5 ? d.min : 'le', titt: [-0.7 * (1 - w), -0.3 * (1 - w)] }; });
}
function s09b(t) {
  angen(P()); KAMANG(); cyk(400, { hund: false }, A - 10); bollAng(A - 20, 340); const b = Math.min(del(79.7, 80.2, t), 1 - del(81, 81.45, t)), ner = del(81.6, 81.95, t), fr = 1 - del(79.6, 80.1, t), gu = t > 81.6 ? 3 * Math.sin((t - 81.95) * 14) * Math.exp(-5 * Math.max(0, t - 81.95)) : 0;
  const f = M(t, [78.9, 'fnissig'], [79.75, 'nyfiken'], [81.6, 'forvanad']); djur(F(), 'hund', DX, A, 0.6, ner > 0.9 ? { ...f, lock: [0.6, 0.6] } : f, { rikt: 0.8 * fr - b, upp: -b, luta: 2 * Math.sin(2.6 * 2.6) * fr - 8 * b, sank: 16 * b, strack: -0.05 * b, armar: [8, 8].map(a => mix(a, 30, ner)), hjalm: { ner: mix(0.16 * b, 1, ner), v: gu - 4 * b } });
  fjAng(t, MF(t, [78.2, 'forvanad'], [79.8, 'glad'], [81.7, 'forvanad'])); angT(t);
}
function s09i(t) {
  angen(P()); kam(2.4, 400, 800); cyk(400, { hund: false }, A - 10); const y = 7 * Math.sin(t * 5) - 14 * del(83.5, 84, t), m = `translate(${10 * Math.sin(t * 2.3)} ${y})`;
  form(O(), 'hj1', { d: 'M-160 -160H2080V930Q960 610 -160 930Z', fill: '#9d5bd0', transform: m, filter: 'url(#vaxi)' }); form(O(), 'hj2', { d: 'M-160 930Q960 610 2080 930', fill: 'none', stroke: '#7d41ae', 'stroke-width': 90, transform: m, filter: 'url(#vaxi)' }); form(O(), 'hj3', { d: 'M-160 985Q960 665 2080 985', fill: 'none', stroke: '#fff', 'stroke-width': 26, transform: m, filter: 'url(#vaxi)' });
}
function s09d(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); kam(1.17, 890, 600); cyk(400, { hund: false }, A - 10); const ner = 1 - del(85.2, 86.2, t), inn = del(84.1, 85, t), sitt = del(86.4, 86.8, t), skr = damp(t, 86.3, 12, 4);
  const f = M(t, [84, 'forvanad'], [86.5, 'jatteglad']); djur(F(), 'hund', 950, A, 0.6, ner > 0.8 ? { ...f, lock: [0.6, 0.6] } : f, { upp: 0.7 * (1 - ner), armar: [22 * ner, 22 * ner], hjalm: { ner, v: -3 * ner + 2 * skr } });
  fjaril(F(), mix(1350, 952, inn), mix(300, mix(455, 468 + 78 * ner, 1 - sitt), inn) - 60 * Math.sin(Math.PI * inn), 0.25, t, MF(t, [84, 'glad'], [86.4, 'jatteglad']), { luta: 4 * inn * (1 - sitt), land: sitt, rikt: -0.5 * (1 - inn) });
  angT(t);
}
function s10a(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); kam(2, 885, 553); const s = Math.abs(Math.sin(Math.PI * takt(t) / 2)); djur(F(), 'hund', 900, A, 0.6, M(t, [87, 'jatteglad']), { upp: 0.5, strack: 0.02 * s, lyft: -8 * s, hjalm: true });
  fjaril(F(), 900, 455 - 4.5 * s - 8 * s * 0.6 - 4, 0.23, t, 'jatteglad', { land: 1 });
  angT(t, undefined, 3);
}
function s10b(t) {
  angen(P()); kam(2, 900, 590); boll(F(), 1220, A - 20, 190, 190); let f = M(t, [89, 'glad'], [91.7, 'jatteglad']), p = PO('hund', { rikt: 0.2 * Math.sin(t * 1.5), upp: 0.5 * Math.min(del(91.7, 92, t), 1 - del(93, 93.4, t)) });
  const k = Math.min(del(91.6, 92, t), 1 - del(93, 93.4, t)); djur(F(), 'hund', 900, A, 0.6, f, { ...p, armar: [0, 46 * k], luta: -1.5 * k, hjalm: true }); const lu = ease((NU - 122.3) / 1.2); fjaril(F(), mix(900, 1190, lu) + 10 * Math.sin(t * 1.3) * lu, mix(446, 560, lu) - 10 * Math.sin(Math.PI * lu) + 12 * Math.sin(t * 2.1) * lu, mix(0.23, 0.26, lu), t, 'glad', { land: lu < 0.02 ? 1 : 0, rikt: -0.5 * lu, luta: 8 * Math.sin(Math.PI * lu) });
  angT(t);
}
function s10c(t) {
  angen(P()); boll(F(), 1220, A - 20, 190, 190); nara(900, A); const k = Math.min(del(93.4, 93.8, t), 1 - del(94.9, 95.3, t)), r = Math.sin((t - 93.8) * 8) * k * (t < 94.8 ? 1 : 0);
  djur(F(), 'hund', 900, A, 0.6, M(t, [93, 'glad'], [94.6, 'jatteglad']), { armar: [60 * k, 60 * k], upp: 0.3 * k, hjalm: { v: 3 * r, dy: -5 * k + 5 * damp(t, 94.9, 16, 7) } });
  fjaril(F(), 1180 + 10 * Math.sin(t * 1.3), 645 + 12 * Math.sin(t * 2.1), 0.26, t, 'jatteglad', { rikt: -0.5 }); angT(t, undefined, 2);
}
function s10d(t) {
  angen(P()); kam(1, 960, 540); const tt = Math.max(0, t - 97.1), x = 760 + 283 * tt * tt; boll(F(), 1220, A - 60, 190, 190);
  if (x < 2350) { cyk(x, { ...tramp(Math.max(t, 96.9), x - 760), tit: 0.5 * (1 - del(96.7, 97.1, t)), f: M(t, [95, 'jatteglad']) }, A); paStyret(x, t, {}, A); }
  angT(t); if (t > 99.5) cykelsvep(t - 100.5, t);
}
function cykelsvep(u, t) { const [a, b] = svepT(u); svep(a, b); if (b < 2100) cykel(O(), b + 150, 940, 0.78, { ...tramp(t, b), ingenSkugga: 1, f: M(t, [95, 'jatteglad']) }); }
// ---------- REFRÄNG 3: volten ----------
function s11a(t) {
  const d = 280 * t; vagen(P(), d); kam(1, 960, 540); langs(t, 280, 1780); ramp(F(), 1160 + 280 * (102.1 - t), G);
  cyk(760, { ...tramp(t, d), f: { ...M(t, [100, 'glad'], [102, 'jatteglad']), titt: [8 * del(101.3, 101.6, t), 2] } }); paStyret(760, t); if (t < 101.4) { const [a, b] = svepT(t - 100.5); svep(a, b); }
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
function rummet(t) {        // tre bitar: golvet och två vägghalvor som glider isär vid "himla" (182,4)
  const k = del(182.2, 183.1, t), x = 1000 * k;
  if (k > 0) { himmel(P(), 0, -330 + 30 * Math.sin(t * 0.5)); [[420, 320, 40], [700, 180, 30], [960, 110, 46], [1180, 260, 28], [1330, 430, 34], [600, 480, 26], [1620, 340, 32], [220, 520, 26]].forEach(([a, b, r], i) => { const R = r * (0.85 + 0.15 * Math.sin(t * 3 + i * 1.9)) * pop((t - 182.6 - i * 0.12) / 0.4); if (R > 1) form(P(), 'stjarna', { d: `M0 ${-R}Q${R * .15} ${-R * .15} ${R} 0Q${R * .15} ${R * .15} 0 ${R}Q${-R * .15} ${R * .15} ${-R} 0Q${-R * .15} ${-R * .15} 0 ${-R}Z`, transform: `translate(${a} ${b})`, fill: '#ffd23f', stroke: '#fff', 'stroke-width': 8, 'paint-order': 'stroke', filter: 'url(#vax)' }); }); }
  if (k < 1) [['v', -x, 0], ['h', x, 960]].forEach(([n, dx, a]) => stilla(P(), 'vagg' + n, `<defs><clipPath id="vg${n}"><rect x="${a - 1}" y="-2" width="962" height="${VK + 3}"/></clipPath></defs><g clip-path="url(#vg${n})">${DISCO}<rect class="dim" width="1920" height="${VK}" fill="#7A38BE"/></g>`, `translate(${dx} 0)`).g.querySelector('.dim').setAttribute('opacity', 0.5 * tand(t)));
  stilla(P(), 'golv', `<defs><clipPath id="vgg"><rect y="${VK}" width="1920" height="400"/></clipPath></defs><g clip-path="url(#vgg)">${DISCO}</g>`); ljus(t);
}
// discoljuset (013:s ljus i lila): väggen mörknar när kulan kommer ner, mjuka käglor svänger från kulan, fläckar glider och byter ton
// var fjärde slag, kulans små prickar vandrar över vägg och golv. Ljust på slaget. Allt bakom figurerna, kompisarna blir aldrig mörka.
const DL = ['#FFE68A', '#F7A8F0', '#C79BFF', '#FFE9A0', '#B07BFF', '#FFB8D8'], DFL = [[420, 900, 210, 60, 320, 30, 13, 0], [1300, 960, 240, 66, 380, 30, 16, 2.1], [900, 820, 180, 50, 480, 25, 11, 4], [330, 400, 110, 110, 200, 110, 14, 1], [1580, 350, 105, 105, 220, 120, 12, 3.2], [980, 300, 120, 120, 420, 60, 17, 5.1]];
const tand = t => del(140.9, 142, t);
function ljus(t) {
  const on = tand(t), x = takt(t), sl = Math.exp(-3 * (((x % 1) + 1) % 1)), bort = del(182.2, 183.1, t), n = Math.floor(x / 4), ov = klm((x / 4 - n) * 4 / 1.1); if (on < 0.01) return;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), ton = j => { const a = hex(DL[(j + 600) % 6]), b = hex(DL[(j + 601) % 6]); return 'rgb(' + a.map((v, q) => Math.round(mix(v, b[q], ov))) + ')'; };
  const apex = -20 - 260 * del(166.2, 166.9, t);
  [-60, -32, 32, 60, 0].forEach((v, i) => { const e = stilla(P(), 'kagla', '<path d="M-20 0L20 0L210 1250L-210 1250Z" fill="url(#kagla)" filter="url(#kaglaoskarpa)"/>', `translate(960 ${apex + 130}) rotate(${v + 14 * Math.sin(Math.PI * x / 8 + i * 1.7)})`, on * (1 - bort) * (0.5 + 0.3 * sl)); e.g.style.color = ton(n + i); });
  const g = stilla(P(), 'flackar', '<g filter="url(#ljusoskarpa)">' + DFL.map(() => '<ellipse/>').join('') + '</g>', '', on * (0.5 + 0.14 * sl)); DFL.forEach(([X, Y, rx, ry, ax, ay, p, f], i) => { const v = 2 * Math.PI * t / p + f; satt(g.g.firstChild.children[i], { cx: X + ax * Math.sin(v), cy: Y + ay * Math.sin(2 * v + 1), rx, ry, fill: ton(n + i), opacity: i > 2 ? 1 - bort : 1 }); });
  const d = stilla(P(), 'prickar', '<g filter="url(#prickoskarpa)">' + '<ellipse/>'.repeat(40) + '</g>', '', on * (0.5 + 0.3 * sl)); for (let i = 0; i < 40; i++) { const r = i % 5, golv = r > 2, X = ((i * 251 + (r % 2 ? -1 : 1) * 46 * t) % 2080 + 2080) % 2080 - 80, Y = golv ? 770 + (r - 3) * 170 + 30 * Math.sin(i * 2.3) : 110 + r * 190 + 46 * Math.sin(i * 1.7); satt(d.g.firstChild.children[i], { cx: X, cy: Y, rx: golv ? 30 : 17, ry: golv ? 10 : 17, fill: i % 3 ? '#fff' : '#FFE27A', opacity: golv ? 0.7 : (1 - bort) * 0.8 }); }
}
function kula(t) { const k = ease((t - 140.3) / 1.0), b = mix(826, 190, k), x = mix(556, 865, k), y = mix(-182, -30, k), up = -330 * del(166.2, 166.9, t);
  if (up > -320) stilla(O(), 'kula', bild(LAG + 'discokula-lila.png', 826, 1077), `translate(${x + b / 2} ${y + up}) rotate(${2.2 * Math.sin(Math.PI * takt(t) / 2) * k}) scale(${b / 826}) translate(-413 0)`);
  const gl = Math.max(0, 1 - (((takt(t) % 1) + 1) % 1) / 0.6); if (up > -320 && k > 0.9) [[-38, 112, 26, gl], [44, 168, 16, 0.6 * gl], [-70, 190, 13, 1 - gl], [66, 100, 14, 1 - gl]].forEach(([dx, dy, r, o]) => form(O(), 'glimt', { d: `M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z`, fill: '#fff', opacity: o, transform: `translate(${960 + dx} ${y + up + dy}) scale(${0.6 + 0.5 * o})` })); }
// varv 1: en dansare per rörelse (trampa, gunga, klappa), alla på hoppet. Mellanspelet: en i taget nära. Varv 2: alla.
const V2 = [[159.4, 'trampa'], [161.5, 'gunga'], [163.2, 'klapp'], [166.5, 'hopp'], [168.6, 'gung'], [177.6, 'trampa'], [179.5, 'gunga'], [180.7, 'gung'], [183.6, 'skutt'], [184.5, 'gung'], [192.9, 'hurra'], [195.1, 'gung']];
const TUR = { hund: [[140, 'gung'], [142.5, 'trampa'], [144.7, 'gung'], [149.8, 'hopp'], [151.3, 'gung'], [155.6, 'vinka'], [158, 'gung'], ...V2],
  kanin: [[140, 'gung'], [144.7, 'gunga'], [146.8, 'gung'], [149.8, 'hopp'], [151.3, 'gunga'], [153.6, 'gung'], ...V2],
  rav: [[140, 'gung'], [146.4, 'klapp'], [149.6, 'hopp'], [151.3, 'gung'], [153.5, 'trampa'], [155.7, 'gung'], ...V2] };
const HOPP = [[150.4, 150.95, 60], [167.0, 168.3, 330]];     // [från, till, höjd]: litet, sedan jättestort
// Orange sångens dans (006 v2, lk-figur 3c): tyngden landar på slaget (s), kroppen sjunker på slaget (ner), huvudet 0,22 och svans, öron
// och lediga armar 0,4 slag senare i samma gung. Andra foten lyfts. Armarna turas om i fyra slag och är uppe i fyra. Allt är mjuka kurvor
// i takten, inga |sin|-knyckar. hoj = armarna i höjd (kit.js armHojd).
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y)), HV = { hund: 22, kanin: 18, rav: 26 };
function rorelse(l, typ, t, t0, f) {
  const x = takt(t), s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2, P0 = PO(l), i = { hund: 0, kanin: 1, rav: 2 }[l], top = HV[l];
  const c = ((x % 8) + 8) % 8, upp = del(4, 5, c) * (1 - del(7, 8, c)), tur = [klm(0.5 + 0.5 * ee), klm(0.5 - 0.5 * ee)];
  const kropp = { ...P0, x: 34 * s, luta: 4 * s, lyft: -16 * (1 - ner), strack: -0.028 * ner, bred: 0.018 * ner, rikt: 0.1 * e, upp: 0.12 * (0.5 - ner), svans: -9 * ee, oron: [5 * e, 5 * e], benY: [-26 * Math.max(0, s), -26 * Math.max(0, -s)], ben: [5 * Math.max(0, s), 5 * Math.max(0, -s)] };
  const bas = { ...kropp, hoj: { h: [0, 1].map(j => mix(-30 + 40 * tur[j], top + 6 * ee * (j ? -1 : 1), upp)), k: [0.9, 0.9] } }, lugn = { ...kropp, hoj: { h: [-18 + 14 * ee, -18 - 14 * ee], k: [0.9, 0.9] } };
  if (typ === 'trampa') { const q = Math.sin(Math.PI * x), L0 = Math.max(0, q) ** 1.4, R0 = Math.max(0, -q) ** 1.4, q2 = Math.sin(Math.PI * (x - 0.22));     // en fot per slag: uppe mitt emellan, ner på slaget, tyngden över den andra
    return [f, { ...P0, x: 24 * q, luta: 4 * q, lyft: -8 * Math.abs(q) ** 1.4, strack: -0.026 * ner, bred: 0.016 * ner, rikt: 0.1 * q2, upp: 0.1 * (0.5 - ner), svans: -9 * q2, oron: [5 * q2, 5 * q2], benY: [-58 * L0, -58 * R0], ben: [7 * L0, 7 * R0], hoj: { h: [-22 + 26 * q2, -22 - 26 * q2], k: [0.9, 0.9] } }]; }
  if (typ === 'gunga') return [f, { ...kropp, x: 58 * s, luta: 8 * s, rikt: 0.14 * e, svans: -11 * ee, oron: [8 * e, 8 * e], hoj: { h: [-4 - 24 * ee, -4 + 24 * ee], k: [1, 1] } }];
  if (typ === 'vinka') { const v = vinkV(t - t0, 2.5); return [f, { ...kropp, x: 14 * s + v.x, luta: 2 * s + v.luta, benY: [0, 0], ben: [0, 0], rikt: v.rikt, hoj: { h: [v.hoj.h[0], -18], k: [v.hoj.k[0], 0.9 * (1 - v.hoj.k[0])] } }]; }
  if (typ === 'klapp') { const b0 = t < 155 ? 275 : 307, T = 1 + 0.5 * (x - b0), w = del(0.15, 0.6, T) * (1 - del(2.55, 2.95, T)); if (w <= 0) return [f, lugn];      // tre klapp på slaget (riggens klapp), hela kroppen gungar med
    const [fk, pk0] = L[l].ROR.klappa(klm(T, 0.01, 2.99)), k = { ...pk0, x: 18 * s, luta: (pk0.luta || 0) + 3 * s, lyft: -12 * (1 - ner), strack: (pk0.strack || 0) - 0.022 * ner, bred: 0.014 * ner, svans: -8 * ee, oron: [5 * e, 5 * e], benY: kropp.benY.map(v => v * 0.6) };
    return [L[l].blanda(f, fk, w), { ...L[l].blandaPose(lugn, k, w), hoj: { h: lugn.hoj.h, k: [0.9 * (1 - del(0.15, 0.4, T)) + 0.9 * del(2.7, 2.95, T), 0.9 * (1 - del(0.15, 0.4, T)) + 0.9 * del(2.7, 2.95, T)] } }]; }
  if (typ === 'skutt') { const h = klm((t - t0 - 0.1) / 0.7), k = bula(t, t0, 1), y = Math.sin(Math.PI * h); return [f, { ...kropp, lyft: kropp.lyft - 90 * y, benY: [0, 0], hoj: { h: [mix(-18, top + 8, k), mix(-18, top + 8, k)], k: [0.9, 0.9] }, strack: kropp.strack + 0.02 * y - 0.03 * bula(t, t0 + 0.75, 0.35) }]; }
  if (typ === 'hopp') { let y = 0, st = 0, arm = 0, luft = 0; for (const [a, b, h] of HOPP) { const k = klm((t - a) / (b - a)), hk = h > 100 ? 1 - Math.abs(2 * k - 1) ** 2.6 : 4 * k * (1 - k); y += h * hk; arm = Math.max(arm, h > 100 ? hk : 0.5 * hk); luft = Math.max(luft, del(a - 0.35, a - 0.1, t) * (1 - del(b, b + 0.4, t))); st += bula(t, b, 0.4) * (h > 100 ? 1 : 0.5); }
    const huk = bula(t, HOPP[1][0] - 0.35, 0.38) + 0.6 * bula(t, HOPP[0][0] - 0.32, 0.34), g = 1 - luft;      // gungar fram till hoppet, hukar mjukt, landar mjukt och gungar vidare
    return [f, { ...kropp, x: 24 * s * g, luta: 3 * s * g, lyft: kropp.lyft * g - y, rikt: 0.1 * e * g, upp: 0, strack: kropp.strack * g - 0.07 * huk - 0.06 * st + 0.04 * (y / 330), bred: kropp.bred * g + 0.05 * huk + 0.04 * st, oron: [5 * e * g - 0.05 * y, 5 * e * g - 0.05 * y], svans: -9 * ee * g, benY: kropp.benY.map(v => v * 0.6 * g - 0.05 * y), ben: [0, 0], hoj: { h: [0, 1].map(j => mix(-18 + 12 * ee * (j ? -1 : 1) * g - 14 * huk, top + 10, arm)), k: [0.9, 0.9] } }]; }
  if (typ === 'hurra') { const k = t < 193.4 ? Math.sin(Math.PI / 2 * klm((t - 193.0) / 0.35)) : 1 - klm((t - 194.5) / 0.22) ** 2, st = bula(t, 194.7, 0.45); return [f, { ...P0, lyft: -250 * k, hoj: { h: [mix(-18, top + 10, k), mix(-18, top + 10, k)], k: [0.9, 0.9] }, strack: 0.03 * k - 0.05 * st, bred: 0.03 * st, oron: [-7 * k, -7 * k] }]; }
  return [f, bas];
}
function dansare(l, x, t, sk = 1) {
  const T = TUR[l]; let i = 0; while (i + 1 < T.length && t >= T[i + 1][0]) i++;
  let f = mim(l, t, l === 'hund' ? [[140, 'jatteglad'], [144.7, 'glad'], [150, 'jatteglad'], [153.5, 'fnissig'], [155.6, 'jatteglad'], [168.2, 'forvanad'], [169.4, 'jatteglad']] : l === 'kanin' ? [[140, 'glad'], [144.7, 'jatteglad'], [147, 'glad'], [150, 'jatteglad'], [153.5, 'fnissig'], [159.4, 'glad'], [166.5, 'jatteglad'], [168.2, 'forvanad'], [169, 'jatteglad']] : [[140, 'glad'], [146.8, 'jatteglad'], [151.4, 'fnissig'], [153.5, 'jatteglad'], [156, 'glad'], [166.5, 'jatteglad'], [168.2, 'forvanad'], [169.2, 'jatteglad']]);
  const k = del(T[i][0], T[i][0] + (T[i][1] === 'hurra' ? 0.05 : 0.55), t), [f1, p1] = rorelse(l, T[i][1], t, T[i][0], f), [f0, p0] = k < 1 && i ? rorelse(l, T[i - 1][1], t, T[i - 1][0], f) : [f1, p1];
  let p = { ...L[l].blandaPose(p0, p1, k), hoj: { h: [0, 1].map(j => mix(p0.hoj.h[j], p1.hoj.h[j], k)), k: [0, 1].map(j => mix(p0.hoj.k[j], p1.hoj.k[j], k)) } }; const arm = [0, 1].map(j => mix((f0.armar || [0, 0])[j], (f1.armar || [0, 0])[j], k));
  const u = t > 168.3 && t < 176.4 ? 0.7 * Math.min(del(168.3, 168.6, t), 1 - del(176, 176.4, t)) : t > 182.1 && t < 183.5 ? 0.8 * Math.min(del(182.1, 182.4, t), 1 - del(183.1, 183.5, t)) : 0;
  const se = t > 168.5 && t < 175 ? (t < 170.2 ? 722 : t < 172.3 ? FIAP(t)[0] : 1200) : null, sk0 = del(168.5, 168.9, t) * (1 - del(174.5, 175, t)); if (se !== null) p = { ...p, rikt: mix(p.rikt || 0, klm((se - x) / 420, -0.6, 0.6), sk0) };
  p = { ...p, upp: Math.max(p.upp || 0, u) }; const inn = l === 'hund' ? 1 : klm((t - 140.4) / 1.8), sida = l === 'kanin' ? -1 : 1; x += sida * 760 * (1 - ease(inn)); if (inn < 1) p = { ...p, x: 0, rikt: -0.6 * sida * (1 - del(0.7, 1, inn)), lyft: (p.lyft || 0) - 46 * Math.abs(Math.sin(Math.PI * takt(t))) * (1 - del(0.85, 1, inn)) };   // gästerna hoppar in från var sin sida
  djur(F(), l, x, 985, (l === 'hund' ? 0.62 : 0.6) * sk, { ...f, armar: arm }, { ...p, ...(l === 'hund' ? { hjalm: { lyft: 70 * bula(t, 174.95, 0.55), dy: 8 * damp(t, 175.5, 16, 7) } } : {}) });
}
const FX = { kanin: 480, hund: 960, rav: 1440 };
const SOLO = [[142.4, 'hund'], [144.7, 'kanin'], [146.6, 'rav']];
function dansen(t) {
  const w = { kanin: 0, hund: 0, rav: 0 }; SOLO.forEach(([a, l], i) => { const b = i < 2 ? SOLO[i + 1][0] : 149.7; w[l] = Math.min(del(a - 0.1, a + 0.4, t), 1 - del(b - 0.1, b + 0.4, t)); });
  const sum = Math.min(1, w.kanin + w.hund + w.rav); ['kanin', 'rav', 'hund'].forEach(l => dansare(l, FX[l], t, 1 + 0.14 * w[l] - 0.05 * (sum - w[l])));
  // solot: bara ett mjukt ljus runt den som dansar, utan kant, kompisarna blir aldrig mörka (Sanna 2026-12-01: "less obvious")
  const o = 0.5 * Math.min(del(141.8, 142.8, t), 1 - del(149, 150, t)); if (o > 0.01) stilla(P(), 'solsken', '<defs><radialGradient id="solljus"><stop offset="0" stop-color="#fff8dc" stop-opacity="0.9"/><stop offset="0.55" stop-color="#fff8dc" stop-opacity="0.35"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient></defs><ellipse rx="430" ry="430" fill="url(#solljus)"/>', `translate(${mix(mix(960, 480, del(144.4, 145.1, t)), 1440, del(146.4, 147.1, t))} 720)`, o);
}
// raden: saken slås upp som klistermärke mitt i bild på sitt ord (t1) och flyger till sin plats när nästa kommer (t2); skillen klistermarken
const LAGER = '/avsnitt/008-lila-cykeln/scener/lager/marke-', RAD = [['tulpan-lila', 168.75, 170.0, 130, 900 / 564, -5], ['fjaril', 170.8, 172.0, 335, 621 / 795, 4], ['boll-lila', 172.8, 173.7, 1585, 700 / 692, -4], ['hjalm-lila', 175.0, 175.8, 1790, 666 / 947, 5]];
function raden(t) {
  $('marken').innerHTML = RAD.map(([n, a, b, X, hb, tilt]) => { const k = ease((t - b) / 0.6), d = mix(480, 185, k);
    return klistermarke(t, { x: mix(960, X, k), y: mix(540, 150, k) - 70 * Math.sin(Math.PI * k), d, t0: a, bild: LAGER + n + '.png', hb, tilt }); }).join('');
}
// på orden (168,6–176,4) syns bara klistermärket, stort mitt i bild, inga djur (som röda sången, Sanna 2026-12-01)
const SAML = [168.6, 176.4];
const FIAP = t => { const k = ease((t - 170.1) / 1.5), g = GUNG(takt(t) - 0.2); return [mix(-160, 690, k) + 34 * g * k, mix(545, 470, k) - 30 * Math.sin(Math.PI * k) + 16 * Math.sin(t * 2.4) * k, k]; };
const fiaDans = t => { if (t < 170.1) return; const [x, y, k] = FIAP(t); fjaril(F(), x, y, 0.3, t, 'jatteglad', { luta: 6 * GUNG(takt(t) - 0.3) * k + 12 * Math.sin(Math.PI * k), rikt: 0.5 * (1 - k) }); };
// kameran i discot: hårda klipp, och alla som syns är hela i bild
const DK = [[0, 1, 960, 540], [151.4, 1.7, 480, 720, 'kanin'], [153.55, 1.7, 1440, 720, 'rav'], [155.65, 1.7, 960, 720, 'hund'], [158.4, 1, 960, 540], [176.4, 1.22, 960, 660], [180.6, 1, 960, 540], [186.6, 1.22, 960, 660]];
function s12(t) {
  let c = DK[0]; for (const q of DK) if (t >= q[0]) c = q; const vid = c[1] === 1;
  rummet(t); kam(...c.slice(1, 4)); if (c[4]) dansare(c[4], FX[c[4]], t); else if (t < SAML[0] || t >= SAML[1]) { dansen(t); fiaDans(t); }
  if (t < 168.6 && vid) { const u = del(166, 167, t), x = 1230 + 100 * Math.sin((t - 141) * 0.9) * (1 - u) + 100 * u, y = 330 + 26 * Math.sin(t * 2.2) - 110 * u - 420 * del(167.8, 168.5, t);
    fjaril(F(), mix(1230, x, del(141, 142, t)), y - 300 * (1 - del(141, 142, t)), 0.24, t, 'glad', { luta: 6 * Math.sin(Math.PI * takt(t)) }); }
  if (vid) raden(t); $('marken').innerHTML += dansmarke(t); if (t > 182.4) blad(P(), 22, t - 182.4, 1, -1300); if (vid) kula(t);
}
function s15b(t) { rummet(t); nara(960, 985, 2.3); const x = takt(t), s = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)); djur(F(), 'hund', 960, 985, 0.62, M(t, [188, 'jatteglad'], [190.4, 'kawaii']), { luta: 3 * s, x: 14 * s, armar: [20, 20], oron: [4 * s, 4 * s], hjalm: true }); blad(P(), 10, t, 1); }
function s15c(t) {       // Hurra: alla fryser i luften medan bandet tystnar, landar före Li-la
  const tf = t < 193.4 ? t : t < 194.5 ? 193.4 : t - 1.1; rummet(tf); kam(1, 960, 540); ['kanin', 'rav', 'hund'].forEach(l => dansare(l, FX[l], t)); fiaDans(tf); raden(Math.min(t, 193.4)); blad(P(), 34, tf - 182.4, 1);
  if (t > 196.3) fjarilsvep(t - 197.2, t);
}
function fjarilsvep(u, t) { const [a, b] = svepT(u); svep(a, b); if (b < 2300) fjaril(O(), b + 60, 700 + 50 * Math.sin(t * 9), 0.55, t, 'jatteglad', { luta: 12, rikt: 0.7 }); }
// ---------- HEMÅT (Sanna 2026-12-04: slutet kändes utdraget; nya bilder från 204,9, en händelse per sekund) ----------
const gnist = (p, typ, html) => { nod(p, typ, () => {}).g.innerHTML = html; };
const pling = (x, t, ...ts) => { const [a, b] = pk(x, STYRE); gnist(F(), 'pling', ts.map((q, i) => gnistor(a + 6, b - 34, 74, (t - q) * 1.6, 3 + i)).join('')); };      // klockan plingar: gnistor vid styret
// vägens tulpaner har ansikten på hemvägen: de tittar på det som åker förbi (nara = [x, …]), skrattar och vinkar med bladen när det är nära
function hejT(x, y, h, t, nara, i, o = {}) { let w = o.alla || 0, dx = 9e9; for (const c of nara) { w = Math.max(w, ease(1 - Math.abs(x - c) / 300)); if (Math.abs(c - x) < Math.abs(dx)) dx = c - x; }
  const s = Math.sin(2 * Math.PI * 1.5 * t + i * 2.1), g = GUNG(takt(t) - 0.3 - 0.1 * i);
  tulpanF(F(), x, y, h, { k: o.k ?? 1, v: svaj(t, i) * (1 - w) + 4 * g * w, huv: 5 * g * w + 5 * klm(dx / 500, -1, 1) * (1 - w), tryck: -0.04 * w, blad: [w * (15 + 13 * s), w * (15 - 13 * s)], min: w > 0.35 ? 'glad' : 'le', blund: ((NU + i * 0.83) % 3.4) > 3.27, titt: [klm(dx / 420, -1, 1) * (1 - w), -0.25 * (1 - w)] }); }
// växer upp i takt till höger och åker med vägen, som langs
const langsF = (t, V, x0, nara, h = 176) => { const n0 = Math.floor(takt(t) / 2); for (let n = n0 - 8; n <= n0; n++) { const tp = tid(n * 2), x = x0 - V * (t - tp); if (x > -170) hejT(x, 772 + (n & 1) * 8, h * (1 + 0.08 * (((n % 3) + 3) % 3)), t, nara, n, { k: Math.max(0.01, pop((t - tp) / 0.4)) }); } };
function s16a(t) {
  const d = 290 * t; vagen(P(), d); kam(1, 900, 640); const n0 = Math.floor(d / 140); for (let n = n0; n < n0 + 16; n++) tulpan(F(), n * 140 - d + 60, 772 + (n & 1) * 8, 165 * (1 + 0.1 * (n % 3)), { v: svaj(t, n) });
  const q = tramp(t, d), [x, y] = pk(860, HJALMTOPP); cyk(860, { ...q, tit: 0.5 * bula(t, 199.2, 1.4), f: M(t, [195, 'glad'], [199, 'jatteglad']) }); fjaril(F(), x + 4, y + 28 + (q.sank + q.hjdy) * 0.5, 0.2, t, 'glad', { land: 1 });
  pling(860, t, 199.55, 200.075); if (t < 198.1) { const [a, b] = svepT(t - 197.2); svep(a, b); }
}
function s16b(t) {
  const d = 200 * t; vagen(P(), d); const [hx, hy] = pk(860, [345, -46]); kam(1.85, hx, hy - 60 + 540 / 1.85); langs(t, 200, 1500, 165);
  const vk = del(200.6, 201.2, t) * (1 - del(204.2, 204.8, t)), q = tramp(t, d), [tx, ty] = pk(860, HJALMTOPP);
  cyk(860, { ...q, luta: q.luta * 0.4, sank: q.sank * 0.4, tit: 1, vink: vk, vinkU: t - 200.6, vinkW: 4.2, t, f: M(t, [199, 'jatteglad']) });
  const gx = vinkV(t - 200.6, 4.2, { bas: 14 }).luta * vk; fjaril(F(), tx + 4 + 6.8 * gx, ty + 28, 0.2, t, 'glad', { land: 1 });
}
// bollen kommer studsande efter cykeln (en studs på två slag) och stannar 530 px bakom den; fjärilen lyfter från hjälmen och följer bollen
const BX = t => mix(-170, 330, 1 - (1 - klm((t - 205.05) / 1.5)) ** 2), BY = G + 44;
const hemboll = (t, d, x = BX(t), hk = 1) => { const [h, pl] = studsar(t); boll(F(), x, BY - 200 * h * hk, 190, (d + x) * 0.5, BY, pl * hk); return h; };
const FLYG = t => ease((t - 205.75) / 1.15);
function s17a(t) {       // helbild: tulpanerna vinkar när cykeln går förbi, hunden ser bollen komma
  const d = 290 * t; vagen(P(), d); kam(1, 960, 540); langsF(t, 290, 1840, [860, BX(t)]);
  const q = tramp(t, d), [x, y] = pk(860, HJALMTOPP), ser = bula(t, 205.55, 1.35), lu = FLYG(t);
  cyk(860, { ...q, tit: 0.8 * ser, f: { ...M(t, [204, 'glad'], [205.6, 'forvanad'], [206.2, 'jatteglad']), titt: [-11 * ser, 3 * ser] } });
  const h = hemboll(t, d); fjaril(F(), mix(x + 4, 130, lu), mix(y + 28 + (q.sank + q.hjdy) * 0.5, 790 - 50 * h, lu) - 70 * Math.sin(Math.PI * lu), mix(0.2, 0.25, lu), t, MF(t, [204, 'glad'], [205.7, 'jatteglad']), { land: lu < 0.02 ? 1 : 0, rikt: -0.6 * lu, luta: -8 * Math.sin(Math.PI * lu) });
}
function s17b(t) {       // nära marken: bollen studsar efter bakhjulet, fjärilen bredvid, tulpanerna skrattar
  const d = 290 * t; vagen(P(), d); fri(2.3, 450, 810, -4); langsF(t, 290, 1840, [860, 330]);
  cyk(860, { ...tramp(t, d), f: M(t, [206, 'jatteglad']) }); const h = hemboll(t, d, 330);
  fjaril(F(), 130 + 8 * Math.sin(t * 1.7), 790 - 50 * h, 0.25, t, 'jatteglad', { rikt: 0.5, luta: 5 * Math.sin(Math.PI * takt(t)) });
}
// hemma står vägen still: kaninen och räven väntar vid kanten och ser cykeln komma (s16v), cykeln rullar in från vänster och stannar,
// bollen studsar efter och lägger sig, fjärilen flyger upp på hjälmen (s16c), och sist nära (s16d)
const VAN = [['kanin', 1165, 209.85], ['rav', 1640, 210.1]], HEMT = [96, 925, 1400, 1875], HV0 = 212.2, HVW = 3.1;      // hunden vinkar HV0–HV0 + HVW, över klippet till närbilden
const INU = t => klm((t - 210.5) / 2.1), CXH = t => mix(40, 560, 1 - (1 - INU(t)) ** 2), FASIN = t => 630 * (INU(t) - INU(t) ** 2 / 2);      // cykeln stannar 212,6, trampen saktar in med den
function hemma(t, bild) {
  const cx = CXH(t), bx = cx - 410, vagg = del(209.6, 210.0, t); vagen(P(), 1635);
  HEMT.forEach((x, i) => hejT(x, 772 + (i & 1) * 8, 196 * (1 + 0.08 * (i % 3)), t, [cx], i, { alla: bild === 'nara' ? 0 : vagg }));
  if (bild !== 'nara') VAN.forEach(([l, x, T0], i) => { const kom = del(209.4 + 0.12 * i, 209.7 + 0.12 * i, t), f = mim(l, t, [[208, 'nyfiken'], [209.45 + 0.12 * i, 'jatteglad']]), v = vinkV(t - T0, 7, { bas: l === 'rav' ? 28 : 24, amp: 18 }), g = Math.sin(Math.PI * takt(t)), skutt = bula(t, 209.45 + 0.12 * i, 0.42);
    djur(F(), l, x, G, 0.6, { ...f, armar: [0, 0], titt: [-10, 0] }, { ...v, rikt: mix(-0.75, v.rikt - 0.2, kom), lyft: -34 * skutt, strack: (v.strack || 0) + 0.03 * skutt, luta: v.luta + 0.8 * g, oron: [v.oron[0] + 2 * g, v.oron[1] + 2 * g] }); });
  if (bild === 'vanner') return;
  const q = tramp(t, cx), k = del(211.5, 212.5, t), vk = del(HV0, HV0 + 0.5, t) * (1 - del(HV0 + HVW - 0.6, HV0 + HVW, t)), [tx, ty] = pk(cx, HJALMTOPP), [nx, ny] = pk(cx, HUVUD), nara = bild === 'nara';
  const nos = del(215.1, 216.1, t), ser = del(215.9, 216.2, t) * (1 - del(217.3, 217.7, t)), gung = nara ? 0.5 * Math.sin(t * 2) : 0;
  cyk(cx, { fas: FASIN(t), rull: cx, luta: nara ? gung : mix(q.luta, 1.2, k), sank: q.sank * (1 - k), strack: q.strack * (1 - k), bred: q.bred * (1 - k), armTryck: q.armTryck * (1 - k), skumpa: q.skumpa * (1 - k), hjdy: q.hjdy * (1 - k), svans: mix(q.svans, 6 * Math.sin(t * 5), k), oron: [mix(q.oron[0], 3, k), mix(q.oron[1], 6, k)],
    tit: mix(0.3, 1, del(HV0 - 0.3, HV0 + 0.2, t)), vink: vk, vinkU: t - HV0, vinkW: HVW, t,
    f: { ...M(t, [208, 'glad'], [210.9, 'jatteglad'], [215.9, 'forvanad'], [216.55, 'fnissig'], [217.6, 'kawaii']), luta: 0, leX: 0, titt: [0, 9 * ser], ...(t > 219.0 && t < 219.65 ? { glad: [0, 1] } : {}) } });      // en blinkning med ena ögat inne i irisen
  const gx = vinkV(t - HV0, HVW, { bas: 14 }).luta * vk + gung, upp = ease((t - 211.7) / 1.3), lugn = 1 - del(211.9, 213.2, t);
  if (!nara) { const [h, pl] = studsar(t); boll(F(), bx, BY - 200 * h * lugn, 190, bx * 0.5, BY, pl * lugn);
    if (upp < 1) { fjaril(F(), mix(bx - 200, tx + 4, upp), mix(790 - 50 * h, ty + 28, upp) - 110 * Math.sin(Math.PI * upp), mix(0.25, 0.2, upp), t, 'jatteglad', { rikt: 0.5 * (1 - upp), luta: 8 * Math.sin(Math.PI * upp) }); return; } }
  fjaril(F(), mix(tx + 4 + 6.8 * gx, nx + 4 + 5 * gx, nos) + 130 * Math.sin(Math.PI * nos), mix(ty + 28, ny + 38, nos), mix(0.2, 0.135, nos), t, MF(t, [212, 'glad'], [216.5, 'jatteglad']), { land: 1 - Math.min(1, 4 * nos * (1 - nos) * 2) });
}
function s16v(t) { kam(1.5, 1400, 640); hemma(t, 'vanner'); }      // halvnära: kaninen och räven tittar dit cykeln kommer ifrån, blir glada och börjar vinka
function s16c(t) { kam(1, 960, 540); hemma(t, 'hel'); pling(560, t, 213.0, 213.5); }
function s16d(t) {       // sist: nära. Vinkningen klingar av, fjärilen landar på nosen, hunden fnissar. Kritirisen sluter sig om ansiktet på sångens sista ackord (218,6)
  const [hx, hy] = pk(560, [345, -46]); kam(1.85, hx, hy - 60 + 540 / 1.85); hemma(t, 'nara');
  const ix = Math.min(960, hx * 1.85), r = t < 220.3 ? mix(1300, 350, del(217.4, 218.6, t)) : mix(350, 0, del(220.3, 221.1, t)); if (t > 217.4) iris(ix - 24, mix(455, 505, del(220.3, 221.1, t)), Math.max(1, r)); if (t > 221.1) form(O(), 'svart', { d: 'M-9 -9H1930V1090H-9Z', fill: '#3a1d5c' });
}
// [sångtid, bild, [[sångtid, bildens egen tid], …]]. Utan lista räknar bilden i sångtid.
const BOING = [168, 170, 172].map(n => SLAGEN[n]);      // "boing, boing, boing": marken, hjälmen, marken
// bollens nedslag (vartannat slag) medan den studsar i bild
const STUDSTID = SLAGEN.filter((s, i) => s > 81.3 && s < 90.4 && (i % 2 === 0 || s > 87.7));
const BILDER = [
  [-9, s02a], [9.1, s02b, [[9.1, 5.2], [10.6, 6.6], [13, 8]]], [12.9, s03a, [[12.9, 7.5], [14.5, 9.6], [15.4, 11.6], [17.2, 13.5]]], [17.3, s03c, [[17.3, 13.9], [18.6, 15.7], [19.5, 16.6]]], [19.5, s03d, [[19.5, 16.6], [20.7, 17.8], [22, 19.1]]],
  // refräng 1
  [22, s04a, [[22, 19.7], [23.35, 21.05]]], [23.35, s04b, [[23.35, 23.3], [24.2, 24.15]]], [24.2, s04c, [[24.2, 25.9], [25.4, 27.15]]], [25.4, s04d, [[25.4, 27.2], [27.4, 29.2]]], [27.4, s04e, [[27.4, 30.7], [29.4, 32.7]]], [29.4, skutt(64, 0.55), [[29.4, 34.8], [30.6, 36]]],
  [30.6, s04g, [[30.6, 26], [33.6, 29]]], [33.6, skutt(100, 0.65), [[33.6, 34.8], [34.9, 36.1]]], [34.9, s04d, [[34.9, 28], [36.6, 29.7]]], [36.6, s04e, [[36.6, 30.9], [38, 32.3]]], [38, skutt(140, 0.8, 1.25), [[38, 34.75], [39.7, 36.45]]],
  // blomman, fjärilen
  [39.7, s05a, [[39.7, 35.2], [42.9, 37.4], [44.4, 38.9]]], [44.4, s05b, [[44.4, 38.9], [45.8, 39.6], [47.3, 41]]], [47.3, s05n, [[47.3, 47.3], [48.3, 48.3]]], [49.3, s05c, [[49.3, 41.5], [50.8, 42.1], [52.2, 42.75], [54.6, 43.75], [55.6, 43.88]]], [55.6, s05f], [57, s05c, [[57, 43.9], [57.5, 44.4], [58.35, 45.22]]],
  // refräng 2
  [58.35, s06a, [[58.35, 45.22], [59.85, 46.72]]], [59.85, s06b, [[59.85, 49.2], [61.45, 50.8]]], [61.45, s06c, [[61.45, 50.82], [63.8, 53.17]]], [63.8, s06d, [[63.8, 54.4], [67, 57.6]]], [67, s06f, [[67, 57.6], [67.7, 58.3], [69.2, 59.4], [70.4, 60.3], [71.2, 60.85]]], [71.2, s06h], [74.6, s06f, [[74.6, 60.25], [75.6, 60.95], [76.9, 61.8]]],
  // bollen
  [76.9, s07a, [[76.9, 61.8], [77.5, 62.4], [79.2, 63.6]]], [79.1, s08b, [[79.1, 71.6], [80.9, 73.4]]], [80.9, s07a, [[80.9, 63.95], [83.4, 65.4], [85.6, 66.9]]], [85.6, s07g], [87.65, s07l], [90.2, s07b], [93.6, s09v], [98.14, s09m], [100.28, s09n], [103.45, s09o], [105.7, s09w], [109, s09a, [[109, 76.9], [112, 79.6]]], [112, s09b, [[112, 79.6], [115.1, 82.8]]], [115.1, s09i, [[115.1, 82.8], [116.3, 84]]], [116.3, s09d, [[116.3, 84], [120, 87.5]]],
  [120, s10a, [[120, 87.5], [122.2, 89.6]]], [122.2, s10b, [[122.2, 90.6], [123.4, 91.7], [124.5, 93]]], [124.5, s10c, [[124.5, 93.4], [126.5, 95.3]]], [126.5, s10d, [[126.5, 95.5], [128.1, 97.1], [131.9, 100.5]]],
  // refräng 3
  [131.9, s11a, [[131.9, 100.5], [133.5, 102.1]]], [133.5, s11b, [[133.5, 103.4], [135.4, 105.4]]], [135.4, s11c, [[135.4, 105.4], [137.4, 106.6], [139.3, 107.7]]], [139.3, s11k, [[139.3, 107.7], [140.2, 108.5]]],
  [140.2, s12], [189.9, s15b], [192.7, s15c], [197.2, s16a], [200.6, s16b], [204.9, s17a], [207.0, s17b], [209.0, s16v], [210.575, s16c], [213.746, s16d]];
const E = (t, n, vol = 1, o = {}) => ({ t: t + VANT, fil: 'assets/ljud/effekter/' + n + '.m4a', vol, ...o });
window.DURATION = SLUT + VANT; window.SANG = [-VANT, SLUT];
window.LJUD = [E(6.6, 'swoosh/swoosh-1', 0.5), ...[7.6, 7.85, 8.1, 8.6].map(t => E(t, 'plopp/plopp-1', 0.5)), E(14.5, 'cykelklocka/cykelklocka-1', 0.9), E(18.6, 'landa-mjuk/landa-mjuk-1', 0.9), E(25.4, 'swoosh/swoosh-2', 0.5),
  ...[[29.6, 0.55], [33.8, 0.65], [38.25, 0.8]].flatMap(([t, d]) => [E(t, 'hopp-mjuk/hopp-mjuk-1', 0.8), E(t + d, 'landa-mjuk/landa-mjuk-2', 0.7)]),
  E(42.9, 'plopp/plopp-1', 0.5), E(52.4, 'fladder/fladder-1', 0.8), E(57.5, 'swoosh/swoosh-3', 0.7), E(58.4, 'tindra/tindra-1', 0.5), E(61.0, 'swoosh/swoosh-1', 0.4), E(67.65, 'wiii/wiii-1', 0.6), E(68.4, 'tindra/tindra-2', 0.6), E(75.9, 'moln-puff/moln-puff-1', 0.9), E(77.45, 'landa-mjuk/landa-mjuk-3', 0.8),
  ...STUDSTID.map(t => E(t, 'studs/studs-1', 0.5)), ...BOING.map((b, i) => E(b, 'boing/boing-' + [2, 1, 2][i], 0.8)), ...[0, 1, 2, 3, 4].map(i => E(TULPT(i), 'plopp/plopp-1', 0.4)), E(107.1, 'studs/studs-1', 0.5), E(108.2, 'prassel-gras/prassel-gras-1', 0.5), E(93.37, 'landa-mjuk/landa-mjuk-1', 0.6), E(93.68, 'swoosh/swoosh-2', 0.4), E(110.28, 'boing/boing-1', 0.8), E(113.9, 'glid/glid-1', 0.8), E(116.5, 'fladder/fladder-2', 0.7), E(125.9, 'landa-mjuk/landa-mjuk-1', 0.6),
  E(131.0, 'swoosh/swoosh-1', 0.9), E(135.4, 'wiii/wiii-2', 0.6), E(139.65, 'landa-mjuk/landa-mjuk-1', 1), E(150.4, 'hopp-mjuk/hopp-mjuk-1', 0.7), E(167.0, 'hopp-mjuk/hopp-mjuk-3', 0.9), E(168.3, 'landa-mjuk/landa-mjuk-2', 0.7), E(168.75, 'plopp/plopp-1', 0.45), E(170.3, 'fladder/fladder-2', 0.6), E(173.3, 'studs/studs-1', 0.45), E(175.5, 'landa-mjuk/landa-mjuk-1', 0.5), E(182.3, 'swoosh/swoosh-2', 0.6), E(182.7, 'tindra/tindra-3', 0.6),
  ...DMARKE.map(([a], i) => E(a, 'klistra/klistra-' + (1 + i % 2), 0.45)), E(193.0, 'hopp-mjuk/hopp-mjuk-2', 0.9), E(194.72, 'landa-mjuk/landa-mjuk-2', 0.7), E(196.5, 'swoosh/swoosh-3', 0.8), E(199.4, 'cykelklocka/cykelklocka-1', 0.7), E(205.8, 'fladder/fladder-2', 0.5), ...[386, 388, 390, 398].map(n => E(SLAGEN[n], 'studs/studs-1', 0.4)), E(213.0, 'cykelklocka/cykelklocka-1', 0.7), E(215.2, 'fladder/fladder-1', 0.4)];
let KONT = '';
window.seek = s => { NU = s - VANT; let i = 0; while (i + 1 < BILDER.length && NU >= BILDER[i + 1][0]) i++; VARP = BILDER[i][2] || [[0, 0], [1, 1]]; $('marken').innerHTML = ''; borja(); BILDER[i][1](varp(NU, 0, 1)); sluta(); $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1); };
window.ready = (async () => { KONT = (await (await fetch('/assets/rekvisita/tulpan-lila/cut/tulpan-lila-kontur.json')).json()).d; await laddaKit();
  for (let s = 0.1; s < SLUT; s += 0.45) window.seek(s);      // bygger allt en gång, så att alla bilder är laddade före första rutan
  await Promise.all([...new Set([...document.querySelectorAll('image')].map(i => i.href.baseVal))].map(h => { const i = new Image(); i.src = h; return i.decode().catch(() => console.error('bild saknas', h)); })); window.seek(0); return true; })();
if (!navigator.webdriver) window.ready.then(() => { const q = +new URLSearchParams(location.search).get('t'); if (q) window.seek(q + VANT); });
