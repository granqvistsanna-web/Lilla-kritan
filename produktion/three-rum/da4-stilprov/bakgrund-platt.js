// DA-1 stilprov: ängen i avsnitt 101 som platt kollage av klippt papper och krita.
// ritaBakgrund(w, h) ger en canvas. Fast frö: samma bild varje gång, inga filer utifrån.
// Grundpapperet (det globala kornet över hela bilden) lägger huvudsidan på själv.

export const PALETT = {
  papper: '#F6F0E2', // himlen och pappret mellan bitarna
  lila: '#C9B5E4',   // Vattenfallsberget långt bort, ljusast av allt bakom
  lilaLjus: '#DDD0EF', // bergets bakre kupoler
  teal: '#2C9A92',   // kullen bakom hjälten
  morkgron: '#1D5C47', // kullarna vid sidorna och förgrundsbladen
  gras: '#8DC456',   // marken, frisk mellangrön
  grasMork: '#74B04A', // markbandet närmast
  korall: '#EF7B5C', // busken till vänster
  gul: '#F4C34A',    // kupolen till höger
  vatten: '#A7D7EA', // fallet, dammen och bäcken
  vit: '#FFFDF7',    // fallet, kritkludd, blommor
};

// ---- slump med fast frö ----
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// mjukt brus i en dimension (för klippta kanter)
function brus1d(rnd, n = 512) {
  const v = Array.from({ length: n }, () => rnd() * 2 - 1);
  return (x) => {
    const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f);
    const a = v[((i % n) + n) % n], b = v[(((i + 1) % n) + n) % n];
    return a + (b - a) * s;
  };
}

function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
// mörkare/ljusare ton av samma färg (k < 0 mörkare)
function ton(h, k) {
  const [r, g, b] = hex2rgb(h);
  const f = (c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

export function ritaBakgrund(w = 1920, h = 1080) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const c = cv.getContext('2d');
  const rnd = mulberry32(101_2026);
  const S = h / 1080; // skala för pixelmått
  const P = PALETT;

  // ---- klippt kant: punkterna får en ojämn förskjutning längs kanten ----
  function klipp(pts, amp = 2.2 * S, sluten = true) {
    const n1 = brus1d(rnd), n2 = brus1d(rnd);
    let d = 0;
    const ut = [];
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i) d += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]);
      const q = d / (70 * S);
      ut.push([x + amp * (n1(q) + 0.3 * n2(q * 7)), y + amp * (n2(q + 50) + 0.3 * n1(q * 7 + 9))]);
    }
    if (sluten) {
      let A = 0;
      for (let i = 0; i < ut.length; i++) { const [x1, y1] = ut[i], [x2, y2] = ut[(i + 1) % ut.length]; A += x1 * y2 - x2 * y1; }
      if (A < 0) ut.reverse();
    }
    const p = new Path2D();
    ut.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    if (sluten) p.closePath();
    return p;
  }

  // ---- korn inuti en form: pappersprickar och prickar i formens mörkare ton ----
  // tat: 0..1, hur mycket tätare kornet blir mot kanten i riktningen (dx, dy)
  function korn(path, farg, box, { tathet = 1, tat = 0.6, dx = 0, dy = 1, mork = -0.16 } = {}) {
    const [x0, y0, x1, y1] = box;
    const yta = (x1 - x0) * (y1 - y0);
    c.save();
    c.clip(path);
    const lagar = [
      [P.papper, 0.010 * tathet, 0.5],
      [ton(farg, mork), 0.020 * tathet, 0.55],
      [ton(farg, 0.14), 0.006 * tathet, 0.45],
    ];
    for (const [fg, tath, alfa] of lagar) {
      const n = Math.round(yta * tath / (S * S));
      c.fillStyle = fg; c.globalAlpha = alfa;
      c.beginPath();
      for (let i = 0; i < n; i++) {
        const u = rnd(), v = rnd();
        const x = x0 + u * (x1 - x0), y = y0 + v * (y1 - y0);
        // tätare mot ena kanten: avvisa prickar på andra sidan
        const pos = (dx * (u - 0.5) + dy * (v - 0.5)) + 0.5;
        if (rnd() > 1 - tat + tat * pos) continue;
        const r = (0.45 + rnd() * rnd() * 1.3) * S;
        c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832);
      }
      c.fill();
    }
    c.restore();
  }

  // ---- en bit papper: (pappersglipa) + fyllning + kludd + korn ----
  function bit(path, farg, box, opt = {}) {
    if (opt.glipa) { // ojämn glipa av papper längs övre kanten, som när två bitar inte möts helt
      c.save(); c.translate(0, -2.2 * S);
      c.fillStyle = P.papper; c.fill(klipp(opt.glipa, 3.2 * S)); c.restore();
    }
    c.fillStyle = farg; c.fill(path);
    if (opt.kludd) { c.save(); c.clip(path); opt.kludd(); c.restore(); }
    korn(path, farg, box, opt.korn);
  }

  // kupol: rundad, hög form (superellips) som står på en baslinje
  function kupol(cx, r, topp, bas, k = 2.3, steg = 6 * S) {
    const pts = [];
    for (let x = cx - r; x <= cx + r + 0.1; x += steg) {
      const u = Math.min(1, Math.abs((x - cx) / r));
      pts.push([x, bas - (bas - topp) * Math.pow(1 - Math.pow(u, k), 1 / k)]);
    }
    pts.push([cx + r, bas + 60 * S], [cx - r, bas + 60 * S]);
    return pts;
  }

  // kritstreck: bryts upp i bitar så att pappret syns igenom
  function krita(pts, farg, bredd, alfa = 0.9) {
    c.strokeStyle = farg; c.lineCap = 'round'; c.lineJoin = 'round';
    for (const pass of [0, 1]) {
      c.lineWidth = bredd * (pass ? 0.55 : 1) * S;
      c.globalAlpha = alfa * (pass ? 0.8 : 0.7);
      c.beginPath();
      let ner = false;
      for (let i = 0; i < pts.length; i++) {
        const [x, y] = pts[i];
        const ox = (rnd() - 0.5) * 1.4 * S, oy = (rnd() - 0.5) * 1.4 * S;
        if (rnd() < 0.08) { ner = false; continue; } // glapp i strecket
        if (!ner) { c.moveTo(x + ox, y + oy); ner = true; } else c.lineTo(x + ox, y + oy);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  // lösa öglor längs en linje
  function oglor(xa, ya, xb, yb, varv, R, farg = P.vit, bredd = 4) {
    const pts = [], n = varv * 26;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * varv * 6.2832 + 1.2;
      const rr = R * (0.75 + 0.35 * Math.sin(t * 9.1)) * S;
      pts.push([xa + (xb - xa) * t + Math.cos(a) * rr * 1.3, ya + (yb - ya) * t + Math.sin(a) * rr * 0.6]);
    }
    krita(pts, farg, bredd);
  }

  // ======================= BILDEN =======================
  const X = (f) => f * w, Y = (f) => f * h;
  const MARK = Y(0.72); // där närmaste kullraden möter marken, under hjälten

  // himlen: pappret självt
  c.fillStyle = P.papper; c.fillRect(0, 0, w, h);

  // två platta moln: ett uppe till vänster, ett litet över berget
  for (const [bas, x0, x1, hh] of [[Y(0.205), X(0.045), X(0.195), 1], [Y(0.255), X(0.835), X(0.925), 0.7]]) {
    const pts = [];
    const puff = [[0.0, 0.32], [0.3, 0.62], [0.62, 1], [0.88, 0.5], [1, 0.3]];
    for (let x = x0; x <= x1; x += 5 * S) {
      const u = (x - x0) / (x1 - x0);
      let y = 0;
      for (const [cu, hh] of puff) y = Math.max(y, hh * Math.max(0, 1 - ((u - cu) / 0.24) ** 2));
      pts.push([x, bas - Math.sqrt(y) * Y(0.075) * hh]);
    }
    pts.push([x1, bas], [x0, bas]);
    bit(klipp(pts), P.vit, [x0, bas - Y(0.08), x1, bas], { korn: { tathet: 0.5, mork: -0.06 } });
  }

  // Vattenfallsberget: tre rundade kupoler med bred fot, fallet ur den mittersta.
  // Sidokupolerna ligger bakom i ljusare lila, som två lager papper.
  const BX = X(0.80);
  // klockform: rund topp och utsvängd fot
  const kupolTopp = (x, cx, r, t, k) => { const u = Math.abs((x - cx) / r); return u >= 1 ? MARK : MARK - (MARK - t) * Math.pow(1 - u * u, k); };
  {
    const sidor = [], mitt = [];
    for (let x = BX - X(0.115); x <= BX + X(0.115); x += 5 * S) {
      sidor.push([x, Math.min(kupolTopp(x, BX - X(0.062), X(0.062), Y(0.45), 1.1), kupolTopp(x, BX + X(0.066), X(0.06), Y(0.43), 1.1))]);
    }
    sidor.push([BX + X(0.115), MARK + 20 * S], [BX - X(0.115), MARK + 20 * S]);
    bit(klipp(sidor, 1.8 * S), P.lilaLjus, [BX - X(0.1), Y(0.41), BX + X(0.1), MARK], { korn: { tathet: 0.9, dx: 1, dy: 0, mork: -0.1 } });
    for (let x = BX - X(0.088); x <= BX + X(0.088); x += 5 * S) mitt.push([x, kupolTopp(x, BX, X(0.088), Y(0.37), 1.25)]);
    mitt.push([BX + X(0.088), MARK + 20 * S], [BX - X(0.088), MARK + 20 * S]);
    bit(klipp(mitt, 1.8 * S), P.lila, [BX - X(0.06), Y(0.33), BX + X(0.06), MARK], {
      glipa: mitt,
      korn: { tathet: 1.1, tat: 0.75, dx: 1, dy: 0.2, mork: -0.13 },
    });
    // fallet: en platt vit remsa från toppen, bredare nertill
    const fx = BX + X(0.006), ft = Y(0.392);
    const fall = klipp([[fx - 8 * S, ft + 2 * S], [fx + 8 * S, ft], [fx + 18 * S, MARK], [fx - 16 * S, MARK]], 1.2 * S);
    bit(fall, P.vit, [fx - 20 * S, ft, fx + 20 * S, MARK], { korn: { tathet: 0.5, mork: -0.08 } });
    // några lodräta kritdrag bredvid fallet
    for (const [ox, a, b] of [[-22, 0.44, 0.51], [24, 0.47, 0.57], [-27, 0.55, 0.63]]) {
      const pts2 = [];
      for (let t = 0; t <= 1; t += 0.1) pts2.push([fx + ox * S + Math.sin(t * 7) * 2 * S, Y(a + (b - a) * t)]);
      krita(pts2, P.vit, 3.4, 0.85);
    }
  }

  // ---- kullar: teal bakom hjälten, mörkgröna vid sidorna ----
  // teal: en stor kulle bakom hjälten och en liten till höger
  const teal = [
    [X(0.40), X(0.245), Y(0.205), 2.5],
    [X(0.665), X(0.1), Y(0.47), 2.2],
  ];
  for (const [cx, r, t, k] of teal) {
    const pts = kupol(cx, r, t, MARK + 8 * S, k);
    bit(klipp(pts), P.teal, [cx - r, t, cx + r, MARK + 8 * S], { glipa: pts, korn: { tat: 0.7, dx: 0.4, dy: -1 } });
  }
  // mörkgröna kullar framför vid sidorna; den vänstra har krit-skrafferingen
  const morka = [
    [X(0.075), X(0.135), Y(0.38), 2.2, true],
    [X(0.705), X(0.062), Y(0.6), 2.3, false],
    [X(0.975), X(0.11), Y(0.5), 2.2, false],
  ];
  for (const [cx, r, t, k, skraff] of morka) {
    const pts = kupol(cx, r, t, MARK + 10 * S, k);
    const p = klipp(pts);
    const kludd = skraff ? () => {
      // snedstreck i ljusare grönt, i en lös rad längs kullen
      for (let i = 0; i < 26; i++) {
        const x = cx - r * 0.75 + i * (r * 1.5 / 26) + (rnd() - 0.5) * 6 * S;
        const yb = MARK - Y(0.03) - Math.abs(Math.sin(i * 0.7)) * Y(0.04) - rnd() * Y(0.02);
        const len = (34 + rnd() * 22) * S;
        krita([[x, yb], [x + len * 0.45, yb - len * 0.5], [x + len * 0.8, yb - len]], ton(P.morkgron, 0.32), 3.4, 0.8);
      }
    } : null;
    bit(p, P.morkgron, [cx - r, t, cx + r, MARK + 10 * S], { glipa: pts, kludd, korn: { tat: 0.5, dx: -0.5, dy: -1, mork: -0.25 } });
  }

  // ---- små varma accenter vid sidorna ----
  {
    const kp = kupol(X(0.165), X(0.042), Y(0.64), MARK + 6 * S, 2.0);
    bit(klipp(kp), P.korall, [X(0.12), Y(0.64), X(0.21), MARK + 6 * S], { glipa: kp, korn: { dx: 1, dy: 0 } });
    const gp = kupol(X(0.64), X(0.032), Y(0.655), MARK + 6 * S, 2.0);
    bit(klipp(gp), P.gul, [X(0.6), Y(0.65), X(0.68), MARK + 6 * S], { glipa: gp, korn: { dx: -1, dy: 0, mork: -0.12 } });
  }

  // ---- marken ----
  {
    const pts = [];
    for (let x = -10 * S; x <= w + 10 * S; x += 8 * S) {
      const u = x / w;
      // rak under hjälten, en svag våg ute vid kanterna
      const vag = (u < 0.2 ? (0.2 - u) * 0.05 : 0) + (u > 0.6 ? -(u - 0.6) * 0.01 : 0);
      pts.push([x, MARK - vag * h + Math.sin(u * 9) * 1.5 * S]);
    }
    pts.push([w + 10 * S, h + 10 * S], [-10 * S, h + 10 * S]);
    bit(klipp(pts, 1.6 * S), P.gras, [0, MARK - 20 * S, w, h], { korn: { tat: 0.55, dy: 1, mork: -0.14 } });
  }

  // ---- ett lägre markband närmast, en mörkare ton av gräset (under 88 % i mitten) ----
  {
    const pts = [];
    for (let x = -10 * S; x <= w + 10 * S; x += 8 * S) {
      const u = x / w;
      pts.push([x, Y(0.905) - Math.pow(Math.abs(u - 0.42) / 0.58, 2) * Y(0.07)]);
    }
    pts.push([w + 10 * S, h + 10 * S], [-10 * S, h + 10 * S]);
    bit(klipp(pts, 2 * S), P.grasMork, [0, Y(0.83), w, h], { korn: { tat: 0.5, dy: 1, mork: -0.14 } });
  }

  // ---- vattnet: dammen under fallet och bäcken ner till höger ----
  {
    // mittlinje och bredd längs bäcken (t = 0 vid dammen)
    const mitt = (t) => {
      const p = [[0.797, 0.722], [0.83, 0.775], [0.79, 0.85], [0.87, 0.94], [0.93, 1.04]];
      const s = t * (p.length - 1), i = Math.min(p.length - 2, Math.floor(s)), f = s - i;
      // Catmull-Rom
      const P0 = p[Math.max(0, i - 1)], P1 = p[i], P2 = p[i + 1], P3 = p[Math.min(p.length - 1, i + 2)];
      const cr = (a, b, cc, d) => 0.5 * (2 * b + (-a + cc) * f + (2 * a - 5 * b + 4 * cc - d) * f * f + (-a + 3 * b - 3 * cc + d) * f * f * f);
      return [X(cr(P0[0], P1[0], P2[0], P3[0])), Y(cr(P0[1], P1[1], P2[1], P3[1]))];
    };
    const bredd = (t) => (26 + 190 * t * t) * S;
    const L = [], R = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, [x, y] = mitt(t), [x2, y2] = mitt(Math.min(1, t + 0.01)), [x1, y1] = mitt(Math.max(0, t - 0.01));
      let nx = -(y2 - y1), ny = x2 - x1; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      L.push([x + nx * bredd(t) / 2, y + ny * bredd(t) / 2]); R.push([x - nx * bredd(t) / 2, y - ny * bredd(t) / 2]);
    }
    const bak = klipp([...L, ...R.reverse()], 2 * S);
    // dammen: en platt oval vid fallets fot
    const damm = [];
    for (let a = 0; a < 6.283; a += 0.12) damm.push([BX + Math.cos(a) * X(0.03), MARK + 2 * S + Math.sin(a) * Y(0.016)]);
    const dp = klipp(damm, 1.5 * S);
    const vatten = new Path2D(); vatten.addPath(bak); vatten.addPath(dp);
    bit(vatten, P.vatten, [X(0.74), MARK - Y(0.02), w, h], {
      kludd: () => {
        oglor(BX - X(0.02), MARK + 2 * S, BX + X(0.02), MARK + 3 * S, 3, 7, P.vit, 3.5);
        for (const [t0, t1, v, R] of [[0.18, 0.32, 2, 9], [0.42, 0.58, 3, 13], [0.66, 0.84, 3, 17], [0.86, 0.98, 2, 20]]) {
          const [xa, ya] = mitt(t0), [xb, yb] = mitt(t1);
          oglor(xa, ya, xb, yb, v, R, P.vit, 4 + t0 * 3);
        }
      },
      korn: { tathet: 0.8, dy: 1, mork: -0.12 },
    });
  }

  // ---- blommor: få, platta, vid sidorna ----
  function blomma(x, y, r, kronblad, mitt) {
    const p = new Path2D();
    const vrid = rnd() * 6.28;
    for (let i = 0; i < 5; i++) {
      const a = vrid + i * 1.2566;
      p.ellipse(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62 * 0.8, r * 0.48, r * 0.36, a, 0, 6.2832);
    }
    c.fillStyle = kronblad; c.fill(p);
    korn(p, kronblad, [x - r * 1.2, y - r, x + r * 1.2, y + r], { tathet: 0.8, mork: -0.08 });
    c.fillStyle = mitt; c.beginPath(); c.arc(x, y, r * 0.3, 0, 6.2832); c.fill();
  }
  for (const [fx, fy, fr, kb] of [
    [0.045, 0.80, 15, P.vit], [0.125, 0.765, 12, P.vit], [0.185, 0.835, 14, P.korall],
    [0.625, 0.80, 13, P.vit], [0.705, 0.775, 11, P.korall], [0.675, 0.865, 15, P.vit],
  ]) blomma(X(fx), Y(fy), fr * 1.7 * S, kb, kb === P.vit ? P.gul : P.gul);

  // ---- förgrundsblad i hörnen, över bildkanten ----
  // ett blad: mandelform från basen (x, y) i riktningen a, längd L, bredd B
  function blad(x, y, a, L, B) {
    const pts = [];
    for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([t, B * Math.pow(Math.sin(Math.PI * t), 0.85) * (1 - 0.3 * t)]); }
    for (let i = 23; i >= 1; i--) { const [t, b] = pts[i]; pts.push([t, -b]); }
    return pts.map(([t, b]) => [x + Math.cos(a) * t * L - Math.sin(a) * b, y + Math.sin(a) * t * L + Math.cos(a) * b]);
  }
  // ormbunke: böjd stjälk med 4–5 breda småblad omväxlande och ett toppblad
  function ormbunke(bx, by, vinkel, lang, antal, bred, boj) {
    const rib = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, a = vinkel + boj * t;
      rib.push([bx + Math.cos(vinkel) * lang * t + Math.cos(a + 1.57) * boj * lang * 0.25 * t * t, by - Math.sin(vinkel) * lang * t - Math.sin(a + 1.57) * boj * lang * 0.25 * t * t]);
    }
    const p = new Path2D();
    const sj = [...rib.map(([x, y]) => [x - 6 * S, y]), ...[...rib].reverse().map(([x, y]) => [x + 6 * S, y])];
    p.addPath(klipp(sj, 0.8 * S));
    for (let j = 0; j < antal; j++) {
      const t = 0.3 + j * (0.6 / antal);
      const k = Math.round(t * 20), [x, y] = rib[k], [x2, y2] = rib[k + 1];
      const ra = Math.atan2(y2 - y, x2 - x), sida = j % 2 ? 1 : -1;
      p.addPath(klipp(blad(x, y, ra + sida * 0.85, bred * (1.1 - 0.45 * t), bred * 0.3 * (1.1 - 0.45 * t)), 1.3 * S));
    }
    const [tx, ty] = rib[20], [px, py] = rib[19];
    p.addPath(klipp(blad(tx - (tx - px) * 2, ty - (ty - py) * 2, Math.atan2(ty - py, tx - px), bred * 0.75, bred * 0.25), 1.3 * S));
    c.fillStyle = P.morkgron; c.fill(p);
    const xs = [bx, tx], ys = [by, ty];
    korn(p, P.morkgron, [Math.min(...xs) - bred, Math.min(...ys) - bred, Math.max(...xs) + bred, Math.max(...ys) + 10 * S], { tat: 0.5, dy: 1, mork: -0.3 });
  }
  ormbunke(X(0.0), Y(1.05), 1.1, 330 * S, 4, 210 * S, -0.25);
  ormbunke(X(0.11), Y(1.08), 1.55, 210 * S, 3, 165 * S, -0.35);
  ormbunke(X(1.0), Y(1.05), Math.PI - 1.1, 340 * S, 4, 210 * S, 0.25);
  ormbunke(X(0.895), Y(1.08), Math.PI - 1.55, 200 * S, 3, 160 * S, 0.35);

  c.globalAlpha = 1;
  return cv;
}
