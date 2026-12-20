// DA-1 stilprov: ängen i avsnitt 101 ritad med krita (Sannas förlaga 2026-12-20):
// blå himmel som ljusnar mot horisonten, två moln, lila kullar långt bort, Vattenfallsberget,
// gröna kullar och en öppen äng. Allt fyllt med täta korta kritdrag och papperskorn.
// ritaBakgrund(w, h) ger en canvas, samma bild varje gång (fast frö), inga filer utifrån.

export const PALETT = {
  himmelUppe: '#5FC6FA',
  himmelNere: '#BDE8FC',
  moln: '#F8F3E7',
  kullarLangt: '#D3C8F3',
  berg: '#B9A5E3',
  fallet: '#CFE9F8',
  kullarGrona: '#73C178',
  angUppe: '#C2E378',
  angMitt: '#A4D670',
  angNere: '#7EC66F',
  papper: '#FBF8EF',
};

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
// ljusare (k > 0) eller mörkare (k < 0) ton
const ton = ([r, g, b], k) => {
  const f = (c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
};

export function ritaBakgrund(w = 1920, h = 1080) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const c = cv.getContext('2d');
  const rnd = mulberry32(1012026);
  const S = h / 1080, P = PALETT;
  const X = (f) => f * w, Y = (f) => f * h;
  const HORISONT = Y(0.585); // där ängen börjar

  // ---- kritfyllning: grundfärg, sedan täta korta krumelurer i ljusare och mörkare toner.
  // Dragen börjar inne i formen men får gå lite utanför, så kanten blir mjuk som krita.
  function krita(path, fyll, box, { tathet = 1, ljus = 0.22, mork = -0.1, bas } = {}) {
    c.fillStyle = fyll; c.fill(path);
    const [x0, y0, x1, y1] = box;
    const n = Math.round((x1 - x0) * (y1 - y0) / (6 * S * S) * tathet);
    const farg = bas || rgb(typeof fyll === 'string' ? fyll : '#888888');
    const lager = [[ton(farg, ljus), 0.3], [ton(farg, ljus * 0.45), 0.28], [ton(farg, mork), 0.24], [P.papper, 0.2]];
    const banor = lager.map(() => new Path2D());
    for (let i = 0; i < n; i++) {
      const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
      if (!c.isPointInPath(path, x, y)) continue;
      const p = banor[Math.floor(rnd() * rnd() * 4.6) % 4];
      const a = rnd() * 6.283, l = (2 + rnd() * 4.5) * S;
      const mx = x + Math.cos(a) * l, my = y + Math.sin(a) * l;
      const b2 = a + (rnd() - 0.5) * 2.4;
      p.moveTo(x, y);
      p.quadraticCurveTo(mx, my, mx + Math.cos(b2) * l * 0.8, my + Math.sin(b2) * l * 0.8);
    }
    c.lineCap = 'round';
    lager.forEach(([fg, a], i) => { c.strokeStyle = fg; c.globalAlpha = a; c.lineWidth = (1.5 + (i === 3 ? 0.3 : 0)) * S; c.stroke(banor[i]); });
    c.globalAlpha = 1;
  }

  // form ur en funktion för övre kanten, ner till en baslinje
  function kant(topp, xa, xb, bas, steg = 6 * S) {
    const p = new Path2D();
    p.moveTo(xa, bas);
    for (let x = xa; x <= xb + 0.1; x += steg) p.lineTo(x, Math.min(bas, topp(x)));
    p.lineTo(xb, bas); p.closePath();
    return p;
  }
  const kulle = (x, cx, r, t, bas) => { const u = (x - cx) / r; return Math.abs(u) >= 1 ? bas : bas - (bas - t) * Math.pow(1 - u * u, 1.1); };
  const kullar = (lista, bas) => (x) => Math.min(bas, ...lista.map(([cx, r, t]) => kulle(x, X(cx), X(r), Y(t), bas)));

  // ---- himlen: blå uppe, ljusnar mot horisonten ----
  {
    const g = c.createLinearGradient(0, 0, 0, HORISONT);
    g.addColorStop(0, P.himmelUppe); g.addColorStop(0.55, '#86D5FC'); g.addColorStop(1, P.himmelNere);
    const p = new Path2D(); p.rect(0, 0, w, HORISONT + 10 * S);
    krita(p, g, [0, 0, w, HORISONT], { bas: rgb('#86D5FC'), ljus: 0.28, mork: -0.06 });
  }

  // ---- två moln, platt botten och runda puffar ----
  function moln(x0, x1, yb, hojd) {
    const p = new Path2D(), bw = x1 - x0, r = hojd * 0.5;
    p.roundRect(x0, yb - hojd * 0.62, bw, hojd * 0.62, hojd * 0.31);
    for (const [u, rr, v] of [[0.3, 0.62, 0.5], [0.55, 0.78, 0.66], [0.78, 0.5, 0.45]]) {
      p.moveTo(x0 + u * bw + rr * r * 1.4, yb - v * hojd);
      p.ellipse(x0 + u * bw, yb - v * hojd, rr * r * 1.4, rr * r * 1.15, 0, 0, 6.283);
    }
    krita(p, P.moln, [x0 - 10, yb - hojd * 1.3, x1 + 10, yb + 5], { ljus: 0.5, mork: -0.05, tathet: 1.2 });
  }
  moln(X(0.065), X(0.325), Y(0.262), Y(0.15));
  moln(X(0.735), X(0.89), Y(0.278), Y(0.1));

  // ---- lila kullar långt bort ----
  const langt = kullar([[0.05, 0.14, 0.475], [0.32, 0.15, 0.465], [0.5, 0.12, 0.49], [0.95, 0.14, 0.465]], HORISONT);
  krita(kant(langt, 0, w, HORISONT + 4 * S), P.kullarLangt, [0, Y(0.44), w, HORISONT], { ljus: 0.3 });

  // ---- Vattenfallsberget: liten puckel, stor topp, skåran med fallet, puckel till höger ----
  const BERG = kullar([[0.575, 0.075, 0.425], [0.655, 0.105, 0.35], [0.775, 0.095, 0.39]], HORISONT);
  const bergTopp = (x) => {
    // en grund skåra där fallet går över kanten
    const u = (x - X(0.705)) / X(0.022);
    return BERG(x) + (Math.abs(u) < 1 ? (1 - u * u) * Y(0.018) : 0);
  };
  krita(kant(bergTopp, X(0.48), X(0.875), HORISONT + 4 * S), P.berg, [X(0.48), Y(0.34), X(0.875), HORISONT], { ljus: 0.26, mork: -0.12 });

  // fallet: ett böjt band i ljusblått med vita strimmor, dimma vid foten
  {
    const fx = (t, sida) => X(0.701 + sida * 0.018 - 0.025 * Math.pow(t, 0.6) + sida * 0.006 * t);
    const fy = (t) => Y(0.412) + t * (HORISONT - Y(0.412));
    const p = new Path2D();
    for (let i = 0; i <= 20; i++) { const t = i / 20; i ? p.lineTo(fx(t, -1), fy(t) + Y(0.012) * (1 - t)) : p.moveTo(fx(t, -1), fy(t) + Y(0.012)); }
    for (let i = 20; i >= 0; i--) { const t = i / 20; p.lineTo(fx(t, 1), fy(t) - Y(0.004) * (1 - t)); }
    p.closePath();
    krita(p, P.fallet, [X(0.66), Y(0.37), X(0.74), HORISONT], { ljus: 0.6, mork: -0.08, tathet: 1.3 });
    c.save(); c.clip(p);
    c.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const s = -0.8 + k * 0.27 + (rnd() - 0.5) * 0.08;
      c.strokeStyle = k % 2 ? '#FFFFFF' : '#E9F6FD'; c.globalAlpha = 0.85; c.lineWidth = (3 + rnd() * 3) * S;
      c.beginPath();
      for (let i = 0; i <= 24; i++) {
        const t = i / 24, x = fx(t, 0) + s * X(0.021) * (1 + 0.3 * t) + (rnd() - 0.5) * 1.5 * S;
        i ? c.lineTo(x, fy(t)) : c.moveTo(x, fy(t));
      }
      c.stroke();
    }
    c.restore(); c.globalAlpha = 1;
    // dimman: ett vitt litet moln över fallets fot, mjukt i kanten
    const dimma = new Path2D();
    for (const [u, rx, ry] of [[0.640, 0.03, 0.018], [0.668, 0.034, 0.03], [0.70, 0.03, 0.022], [0.725, 0.025, 0.014], [0.615, 0.022, 0.01]]) {
      dimma.moveTo(X(u) + X(rx), HORISONT);
      dimma.ellipse(X(u), HORISONT, X(rx), Y(ry), 0, 0, 6.283);
    }
    krita(dimma, '#F6F9F8', [X(0.58), HORISONT - Y(0.04), X(0.76), HORISONT + Y(0.01)], { bas: rgb('#F6F9F8'), ljus: 0.6, mork: -0.06, tathet: 1.4 });
  }

  // ---- gröna kullar, öppning vid bergets fot ----
  const grona = kullar([[0.0, 0.08, 0.53], [0.18, 0.16, 0.48], [0.38, 0.1, 0.535], [0.5, 0.07, 0.535], [0.79, 0.07, 0.535], [0.92, 0.14, 0.502]], HORISONT);
  krita(kant(grona, 0, w, HORISONT + 4 * S), P.kullarGrona, [0, Y(0.47), w, HORISONT], { ljus: 0.24, mork: -0.1 });

  // ---- ängen: gulgrön uppe vid horisonten, djupare grön nertill ----
  {
    const g = c.createLinearGradient(0, HORISONT, 0, h);
    g.addColorStop(0, P.angUppe); g.addColorStop(0.4, P.angMitt); g.addColorStop(1, P.angNere);
    const p = new Path2D(); p.rect(0, HORISONT, w, h - HORISONT);
    krita(p, g, [0, HORISONT, w, h], { bas: rgb(P.angMitt), ljus: 0.24, mork: -0.1 });
  }

  // ---- papperskorn: fina ljusa prickar där kritan inte fäst ----
  {
    const id = c.getImageData(0, 0, w, h), d = id.data, [pr, pg, pb] = rgb(P.papper);
    for (let i = 0; i < d.length; i += 4) {
      const r = rnd();
      if (r > 0.8) {
        const k = (r - 0.8) * 1.9; // 0..0.38
        d[i] += (pr - d[i]) * k; d[i + 1] += (pg - d[i + 1]) * k; d[i + 2] += (pb - d[i + 2]) * k;
      }
    }
    c.putImageData(id, 0, 0);
  }
  return cv;
}
