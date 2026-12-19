// 101 Var är mamma? – utkast 2 (2026-12-19): ängen som bild. Himmel, sol, moln, Vattenfallsberget, kullar, högt gräs i lager,
// ljus och skuggor, dis och förgrund. Figurer, saker, kritan och raderna ligger i scen.js.
// Solen står lågt till vänster. Längre bort = ljusare och blåare. Inget korn på saker; pappret läggs en gång över hela bilden.
// Allt räknas ur T (ingen slump i rörelsen). Riktningen väljs med ?r=a|b|c (PAL).
const PI = Math.PI;
export const G = 900;   // marken (fötterna) i figurernas lager
export const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const kl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mjuk = t => (t = kl(t), t * t * (3 - 2 * t)), lerp = (a, b, t) => a + (b - a) * t;
const hash = (i, k = 0) => { let h = Math.imul(Math.round(i) ^ Math.imul(k + 1, 0x9E3779B1), 0x85EBCA6B); h ^= h >>> 15; h = Math.imul(h, 0xC2B2AE35); h ^= h >>> 13; h = Math.imul(h, 0x27D4EB2F); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const brus = (x, k = 0) => { const i = Math.floor(x); return lerp(hash(i, k), hash(i + 1, k), mjuk(x - i)); };   // mjukt brus 0–1 längs x
const slump = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ha = (h, a) => `rgba(${rgb(h).join(',')},${a})`;
const bland = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

// ---- riktningarna. gras: långt bort → nära. kanter: 2 = krämvit kant runt varje blad nära, 1 = bara runt tuvan, 0 = ingen ----
const PAL = {
  a: { namn: 'Salvia',   // Sannas referens 5: salvia och teal på krämvitt papper, luftig äng, låg horisont
    himmel: ['#C9E0EA', '#E6EFE9', '#FAF1DD'], sol: '#FFEFC8', solA: 0.9, moln: ['#FFFFFF', '#F1ECE4'], fjall: ['#CDD9E6', '#E2E8E6'],
    berg: ['#CFD1EA', '#B5B8DB', '#9DA1CC'], vatten: '#C4E4EC', kulle: [['#CFE2CE', '#C2DBC8'], ['#B4D3BA', '#A6CBB0']], band: { fjarr: ['#BFDABF', '#B0D1B5'], mitt: ['#A8CDAC', '#9AC4A3'] },
    gras: { fjarr: ['#97C6A8', '#A6D0B3', '#8ABC9C'], mitt: ['#6CAB8B', '#7DB898', '#5F9F7F'], bak: ['#52987A', '#62A686', '#458B6D', '#72B091'], fram: ['#327E62', '#408D6C', '#519A78'], sudd: ['#2A6C57', '#357A61'] },
    mark: ['#B9D8B0', '#9DC8A0'], ljus: '#F2F4CC', stig: '#D6E6C4', kant: '#F7F3E6', kanter: 2, skugga: '#22503F', dis: '#F7F7F1', disA: 1,
    stam: '#9C8C70', blomma: ['#FFFDF4', '#F2C25A'], orm: 0, tat: 0.85, hojd: 0.9, ram: 0.85, stral: 0.8, motljus: 0.6 },
  b: { namn: 'Sommaräng',   // gulgrönt nära, teal längre bort, blå himmel med stora moln, ormbunkar bland gräset
    himmel: ['#A6D6E8', '#D4ECEC', '#F6F2DE'], sol: '#FFF0C4', solA: 0.85, moln: ['#FFFFFF', '#E6EEF0'], fjall: ['#C3D9EA', '#DDEBEA'],
    berg: ['#CDBEEE', '#B5A1E0', '#9B84D0'], vatten: '#BFE6F2', kulle: [['#BFE3CF', '#ACD9C6'], ['#9FD3B4', '#8AC6A6']], band: { fjarr: ['#A9DBB8', '#98D0AC'], mitt: ['#8CCB8E', '#7CBF84'] },
    gras: { fjarr: ['#86CBAC', '#98D5B8', '#78BFA0'], mitt: ['#4FAE84', '#62BB90', '#429F77'], bak: ['#57A548', '#6DB54E', '#489640', '#84C25A'], fram: ['#3E8E3C', '#55A340', '#6FB548'], sudd: ['#2F7D3A', '#3F8E40'] },
    mark: ['#C6E292', '#A6D07C'], ljus: '#F6F6B4', stig: '#DDEBA8', kant: '#FBF8EC', kanter: 2, skugga: '#1F5A30', dis: '#F0F8F4', disA: 0.8,
    stam: '#B98552', blomma: ['#FFFDF4', '#F4C542'], orm: 0.28, tat: 1, hojd: 1, ram: 1, stral: 1, motljus: 0.8 },
  c: { namn: 'Dis och motljus',   // djup teal nära, persikovarm dis och ett lysande berg långt bort, inga vita kanter på gräset
    himmel: ['#BEDDE3', '#F2E9D4', '#FCE5C2'], sol: '#FFE9BC', solA: 1, moln: ['#FFFBF2', '#F4DFC8'], fjall: ['#E4DDE2', '#F4E8DA'],
    berg: ['#D8CDEC', '#BDB0DE', '#A394CB'], vatten: '#CDEAEE', kulle: [['#DDE7CC', '#D0E0C6'], ['#BCD9B8', '#A8CCAB']], band: { fjarr: ['#B9D8B2', '#A8CDA8'], mitt: ['#8DC29E', '#7CB692'] },
    gras: { fjarr: ['#AFD3AE', '#BEDCB8', '#A2C9A4'], mitt: ['#68AD8C', '#7ABA98', '#5AA080'], bak: ['#2F8C74', '#3E9B80', '#267E68', '#52A98C'], fram: ['#1F6F62', '#2B7F6E', '#3A8E7A'], sudd: ['#185C54', '#226B60'] },
    mark: ['#C2DEA6', '#8FC49A'], ljus: '#FFF2B8', stig: '#E2E8B8', kant: '#F7F3E6', kanter: 0, skugga: '#15473F', dis: '#FBF3E4', disA: 1.5,
    stam: '#8E7B66', blomma: ['#FFFDF4', '#F6CF6A'], orm: 0, tat: 1.1, hojd: 1.15, ram: 1.25, stral: 1.5, motljus: 1 },
};

// kameran (scen.js sätter den) och lagren: p = parallax (0 = himlen står still, 1 = figurernas lager)
export const kam = { x: 760, y: 540, z: 1 };
export const lag = p => { const z = Math.pow(kam.z, p), cx = kam.x * p, cy = 540 + (kam.y - 540) * p; return { z, X: wx => 960 + (wx - cx) * z, Y: wy => 540 + (wy - cy) * z }; };

export async function byggVarld(X, R, { spar }) {
  const P = PAL[R] || PAL.a;
  const PAPPER = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = '/verktyg/papper-textur.png'; });
  const bana = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
  const rund = (x, y, r, farg, a, sy = 1) => { X.save(); X.translate(x, y); X.scale(1, sy); const g = X.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, ha(farg, a)); g.addColorStop(0.5, ha(farg, a * 0.55)); g.addColorStop(1, ha(farg, 0)); X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); X.restore(); };

  // ---- tuvan: några få breda blad ur en smal rot (Sannas gräsband), vänstra halvan i sol, mörkare vid roten, sol i toppen ----
  function tuva(fro, farger, { n = 5, H = 800, kant = 0, yttre = 0, kontrast = 1, bred = 1 } = {}) {
    const W = Math.round(H * 0.9), c = duk(W, H), x = c.getContext('2d'), g = slump(fro * 7919 + 13), bas = H - 4 - kant - yttre;
    const stran = [...Array(n)].map((_, i) => { const u = kl((i + 0.5) / n * 2 - 1 + (g() - 0.5) / n, -1, 1);
      return { b: W / 2 + u * W * 0.1, a: u * 0.26, h: (bas - 16) * (1 - 0.34 * Math.abs(u) - 0.14 * g()), bo: u * 0.26 + (g() - 0.5) * 0.08, dr: g() < 0.4 ? 0.05 + g() * 0.1 : 0.01, w: W * (0.17 + g() * 0.06) * bred, f: farger[Math.floor(g() * farger.length)] }; });
    stran.sort((p, q) => q.h - p.h);   // de längsta bakom
    for (const st of stran) {
      const Pt = t => [st.b + Math.sin(st.a) * st.h * t + st.bo * st.h * 0.45 * t * t, bas - st.h * t + st.dr * st.h * t ** 3], VA = [], HO = [], M = [];
      for (let k = 0; k <= 26; k++) { const t = k / 26, [px, py] = Pt(t), [qx, qy] = Pt(Math.min(1, t + 0.02)), [rx, ry] = Pt(Math.max(0, t - 0.02)), an = Math.atan2(qy - ry, qx - rx) + PI / 2,
        w = st.w * (0.5 + 0.5 * Math.sin(PI * Math.min(1, 0.1 + t * 0.9))) * Math.sqrt(Math.max(0, 1 - t ** 5)) * (1 - 0.25 * t) / 2;
        HO.push([px + Math.cos(an) * w, py + Math.sin(an) * w]); VA.push([px - Math.cos(an) * w, py - Math.sin(an) * w]); M.push([px, py]); }
      const form = bana([...VA, ...[...HO].reverse()]);
      if (kant) { x.strokeStyle = P.kant; x.lineWidth = 2 * kant; x.lineJoin = 'round'; x.stroke(form); }
      x.fillStyle = st.f; x.fill(form); x.save(); x.clip(form);
      x.fillStyle = ha(P.skugga, 0.17 * kontrast); x.fill(bana([...M, ...[...HO].reverse()]));   // skuggsidan, till höger om mittnerven
      const gr = x.createLinearGradient(0, bas, 0, bas - st.h); gr.addColorStop(0, ha(P.skugga, 0.4 * kontrast)); gr.addColorStop(0.45, ha(P.skugga, 0)); gr.addColorStop(0.65, ha(P.ljus, 0)); gr.addColorStop(1, ha(P.ljus, 0.34 * kontrast));
      x.fillStyle = gr; x.fillRect(0, 0, W, H); x.restore();
    }
    return fardig(c, yttre, bas);
  }
  // ormbunken (bara riktning b): fem bågar med småblad, samma ljus som tuvan
  function ormbunke(fro, farger, { H = 800, yttre = 0, kontrast = 1 } = {}) {
    const W = Math.round(H * 0.9), c = duk(W, H), x = c.getContext('2d'), g = slump(fro * 331 + 7), bas = H - 4 - yttre, n = 5;
    const blad = [...Array(n)].map((_, i) => ({ a: lerp(-58, 58, (i + 0.5) / n) * PI / 180, l: (bas - 20) * lerp(0.74, 0.97, g()), f: farger[Math.floor(g() * farger.length)] })).sort((p, q) => Math.abs(q.a) - Math.abs(p.a));
    for (const b of blad) { const bx = W / 2, ex = bx + Math.sin(b.a) * b.l * 0.52, ey = bas - Math.cos(b.a) * b.l, cx = bx + Math.sin(b.a) * b.l * 0.12, cy = bas - b.l * 0.72;
      const Pt = s => [(1 - s) ** 2 * bx + 2 * (1 - s) * s * cx + s * s * ex, (1 - s) ** 2 * bas + 2 * (1 - s) * s * cy + s * s * ey];
      x.fillStyle = b.f;
      for (let s = 0.14; s < 0.98; s += 0.085) { const [px, py] = Pt(s), [qx, qy] = Pt(s + 0.01), an = Math.atan2(qy - py, qx - px), L = W * 0.17 * (1 - s * 0.8) + 6;
        for (const sid of [-1, 1]) { x.save(); x.translate(px, py); x.rotate(an + sid * 1.05); x.beginPath(); x.ellipse(L * 0.55, 0, L * 0.62, L * 0.24 + 3, 0, 0, 2 * PI); x.fill(); x.restore(); } }
      x.strokeStyle = bland(b.f, P.skugga, 0.25); x.lineWidth = Math.max(3, W * 0.012); x.lineCap = 'round'; x.beginPath(); x.moveTo(bx, bas); x.quadraticCurveTo(cx, cy, ex, ey); x.stroke(); }
    x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(0, bas, 0, 0); gr.addColorStop(0, ha(P.skugga, 0.4 * kontrast)); gr.addColorStop(0.4, ha(P.skugga, 0)); gr.addColorStop(0.7, ha(P.ljus, 0)); gr.addColorStop(1, ha(P.ljus, 0.3 * kontrast));
    x.fillStyle = gr; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    return fardig(c, yttre, bas);
  }
  // roten tonas mjukt ner i marken, och en krämvit kant runt hela tuvan om den ska ha en
  function fardig(c, yttre, bas) { const W = c.width, H = c.height; let u = c;
    if (yttre) { u = duk(W, H); const y = u.getContext('2d'); for (let i = 0; i < 20; i++) y.drawImage(c, yttre * Math.cos(i / 20 * 2 * PI), yttre * Math.sin(i / 20 * 2 * PI));
      y.globalCompositeOperation = 'source-in'; y.fillStyle = P.kant; y.fillRect(0, 0, W, H); y.globalCompositeOperation = 'source-over'; y.drawImage(c, 0, 0); }
    const x = u.getContext('2d'), g = x.createLinearGradient(0, bas - H * 0.07, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; return u; }
  // palmen: en lätt böjd stam och fem breda, platta blad (som i ängens referens 5)
  function palmbild(fro, f, stam) { const W = 800, H = 1900, c = duk(W, H), x = c.getContext('2d'), g = slump(fro), lut = (g() - 0.5) * 120, tx = W / 2 + lut, ty = 430;
    x.strokeStyle = stam; x.lineWidth = 44; x.lineCap = 'round'; x.beginPath(); x.moveTo(W / 2 - lut * 0.6, H + 20); x.quadraticCurveTo(W / 2 - lut * 0.7, (H + ty) / 2, tx, ty); x.stroke();
    for (const [a, l, k] of [[-172, 330, 0], [-8, 330, 0], [-148, 350, 1], [-32, 350, 1], [-120, 330, 2], [-60, 330, 2], [-90, 280, 0]]) { const r = a * PI / 180, c = Math.cos(r), ex = tx + c * l, ey = ty + Math.sin(r) * l * 0.7 + Math.abs(c) * l * 0.62, mx = tx + c * l * 0.5, my = ty + Math.sin(r) * l * 0.62 - 40 - 50 * Math.abs(c), w = 46;
      x.fillStyle = f[k % f.length]; x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(mx, my - w, ex, ey); x.quadraticCurveTo(mx, my + w * 1.3, tx, ty); x.fill(); }
    x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(tx - 330, 0, tx + 330, 0); gr.addColorStop(0, ha(P.ljus, 0.3)); gr.addColorStop(0.5, ha(P.ljus, 0)); gr.addColorStop(0.55, ha(P.skugga, 0)); gr.addColorStop(1, ha(P.skugga, 0.22)); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    return c; }
  function blombild(fro) { const c = duk(120, 300), x = c.getContext('2d'), g = slump(fro), bx = 60, by = 44, r = 34;
    x.strokeStyle = P.gras.bak[0]; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(bx + 10 * (g() - 0.5), 300); x.quadraticCurveTo(bx + 30 * (g() - 0.5), 170, bx, by); x.stroke();
    x.fillStyle = P.blomma[0]; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; x.beginPath(); x.ellipse(bx + Math.cos(a) * r * 0.62, by + Math.sin(a) * r * 0.62, r * 0.5, r * 0.36, a, 0, 2 * PI); x.fill(); }
    x.fillStyle = P.blomma[1]; x.beginPath(); x.arc(bx, by, r * 0.32, 0, 2 * PI); x.fill(); return c; }
  const sudda = (c, px) => { const u = duk(c.width + 6 * px, c.height + 3 * px), x = u.getContext('2d'); x.filter = `blur(${px}px)`; x.drawImage(c, 3 * px, 3 * px); return u; };

  const K2 = P.kanter === 2, K1 = P.kanter >= 1;
  const SPR = {
    fjarr: [0, 1, 2, 3, 4].map(i => tuva(11 + i, P.gras.fjarr, { n: 4, H: 360, kontrast: 0.45, bred: 1.15 })),
    mitt: [0, 1, 2, 3, 4, 5].map(i => tuva(21 + i, P.gras.mitt, { n: 5, H: 620, yttre: K1 ? 5 : 0, kontrast: 0.75 })),
    bak: [0, 1, 2, 3, 4, 5, 6].map(i => tuva(31 + i, P.gras.bak, { n: 4 + i % 3, H: 1000, kant: K2 ? 13 : 0, yttre: P.kanter === 1 ? 11 : 0 })),
    fram: [0, 1, 2, 3].map(i => tuva(41 + i, P.gras.fram, { n: 5, H: 440, kant: K2 ? 13 : 0, yttre: P.kanter === 1 ? 11 : 0, bred: 1.1 })),
    sudd: [0, 1, 2].map(i => sudda(tuva(51 + i, P.gras.sudd, { n: 3, H: 760, kontrast: 0.6, bred: 1.5 }), 9)),
    orm: { mitt: [0, 1].map(i => ormbunke(61 + i, P.gras.mitt, { H: 620, yttre: K1 ? 5 : 0, kontrast: 0.75 })), bak: [0, 1, 2].map(i => ormbunke(71 + i, P.gras.bak, { H: 1000, yttre: K1 ? 11 : 0 })) },
    palm: { fjarr: [0, 1].map(i => palmbild(81 + i, P.gras.fjarr.map(f => bland(f, P.gras.mitt[0], 0.35)), bland(P.stam, P.dis, 0.45))), mitt: [0, 1].map(i => palmbild(91 + i, P.gras.mitt.map(f => bland(f, P.gras.bak[0], 0.4)), bland(P.stam, P.dis, 0.18))) },
    blomma: [0, 1, 2].map(i => blombild(101 + i)),
  };

  // ---- himlen: mjuk toning, varmt ljus kring solen nere till vänster, tre stora långsamma moln ----
  function molnbild(fro, W, H) { const c = duk(W, H), x = c.getContext('2d'), g = slump(fro), bas = H * 0.76; x.filter = 'blur(6px)'; x.fillStyle = P.moln[0];
    for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, r = H * (0.16 + 0.24 * Math.sin(PI * u) + 0.07 * g()); x.beginPath(); x.ellipse(W * (0.14 + 0.72 * u), bas - r * 0.8, r * 1.3, r, 0, 0, 2 * PI); x.fill(); }
    x.beginPath(); x.roundRect(W * 0.07, bas - H * 0.2, W * 0.86, H * 0.2, H * 0.1); x.fill(); x.filter = 'none';
    x.globalCompositeOperation = 'source-atop'; const gr = x.createLinearGradient(0, H * 0.3, 0, bas); gr.addColorStop(0.3, ha(P.moln[1], 0)); gr.addColorStop(1, ha(P.moln[1], 1)); x.fillStyle = gr; x.fillRect(0, 0, W, H); return c; }
  const MOLN = [[molnbild(3, 760, 230), -480, 150], [molnbild(5, 560, 180), 330, 70], [molnbild(8, 680, 210), 1180, 215]];
  function himmel(T) {
    const l = lag(0.1), g = X.createLinearGradient(0, l.Y(-500), 0, l.Y(660)); g.addColorStop(0, P.himmel[0]); g.addColorStop(0.62, P.himmel[1]); g.addColorStop(1, P.himmel[2]); X.fillStyle = g; X.fillRect(-10, -10, 1940, 1100);
    const s = lag(0.05), sx = s.X(-770), sy = s.Y(300), sg = X.createRadialGradient(sx, sy, 0, sx, sy, 1250 * s.z);
    sg.addColorStop(0, ha(P.sol, P.solA)); sg.addColorStop(0.1, ha(P.sol, P.solA * 0.7)); sg.addColorStop(0.4, ha(P.sol, P.solA * 0.28)); sg.addColorStop(1, ha(P.sol, 0)); X.fillStyle = sg; X.fillRect(-10, -10, 1940, 1100);
    rund(sx, sy, 150 * s.z, '#FFFCEC', 1);   // solskivan: blek och mjuk
    const m = lag(0.06); for (const [b, wx, wy] of MOLN) X.drawImage(b, m.X(wx + T * 2.2), m.Y(wy), b.width * m.z, b.height * m.z);
  }
  // en rad kullar: långa, lugna linjer, ljusare upptill
  function kulle(p, y0, amp, vag, farger, k) { const l = lag(p); X.beginPath(); X.moveTo(-20, 1100); let topp = 1e9;
    for (let sx = -20; sx <= 1948; sx += 28) { const wx = (sx - 960) / l.z + kam.x * p, y = l.Y(y0 - amp * brus(wx / vag, k) - amp * 0.22 * brus(wx / (vag * 0.37), k + 1)); topp = Math.min(topp, y); X.lineTo(sx, y); }
    X.lineTo(1948, 1100); X.closePath(); const g = X.createLinearGradient(0, topp, 0, topp + 300 * l.z); g.addColorStop(0, farger[0]); g.addColorStop(1, farger[1]); X.fillStyle = g; X.fill(); }
  const disband = (y, h, a) => { const g = X.createLinearGradient(0, y - h, 0, y + h * 0.7); g.addColorStop(0, ha(P.dis, 0)); g.addColorStop(0.6, ha(P.dis, kl(a * P.disA))); g.addColorStop(1, ha(P.dis, 0)); X.fillStyle = g; X.fillRect(-10, y - h, 1940, h * 1.7); };

  // ---- Vattenfallsberget: tre runda kupoler, vattenfallet som mjuka vita band som rör sig, dis och glitter vid foten ----
  const BERG = { x: 318, y: 648, b: 680, p: 0.05 }, BW = 1400, BH = 900, BBAS = 860, FALL = [690, 322, 790];
  const kupol = (x, cx, topp, hw) => { x.moveTo(cx - hw, BBAS); x.bezierCurveTo(cx - hw * 0.55, BBAS, cx - hw * 0.6, topp, cx, topp); x.bezierCurveTo(cx + hw * 0.6, topp, cx + hw * 0.55, BBAS, cx + hw, BBAS); x.closePath(); };
  const BERGB = (() => { const c = duk(BW, BH), x = c.getContext('2d');
    const en = (cx, topp, hw, bort) => { const p = new Path2D(); kupol(p, cx, topp, hw); const f = P.berg.map(v => bland(v, P.dis, bort));
      const g = x.createLinearGradient(cx - hw, 0, cx + hw, 0); g.addColorStop(0.2, f[0]); g.addColorStop(0.8, f[1]); x.fillStyle = g; x.fill(p);
      x.save(); x.clip(p); x.filter = 'blur(16px)'; x.fillStyle = ha(f[2], 0.85); x.beginPath(); kupol(x, cx + hw * 0.5, topp + (BBAS - topp) * 0.1, hw * 0.95); x.fill();   // skuggsidan: en mjuk skära åt höger
      x.fillStyle = ha('#FFFFFF', 0.28); x.beginPath(); kupol(x, cx - hw * 0.62, topp + (BBAS - topp) * 0.16, hw * 0.7); x.fill(); x.filter = 'none'; x.restore(); };   // solsidan
    en(1020, 390, 400, 0.32); en(330, 500, 350, 0.2); en(690, 110, 440, 0);
    { const [fx, ft, fb] = FALL, yl = ft + 0.42 * (fb - ft); x.save(); x.globalCompositeOperation = 'source-atop'; x.filter = 'blur(9px)'; x.fillStyle = ha(P.berg[2], 0.75);   // klyftan bakom vattnet
      x.beginPath(); x.moveTo(fx - 44, ft - 6); x.bezierCurveTo(fx - 40, ft - 60, fx + 40, ft - 60, fx + 44, ft - 6); x.bezierCurveTo(fx + 70, yl - 60, fx + 150, yl + 60, fx + 190, fb); x.lineTo(fx - 190, fb); x.bezierCurveTo(fx - 150, yl + 60, fx - 70, yl - 60, fx - 44, ft - 6); x.fill();
      x.filter = 'blur(3px)'; x.fillStyle = ha(P.berg[2], 0.95); for (const [dx, dy, rx] of [[-78, 26, 40], [82, 38, 36]]) { x.beginPath(); x.ellipse(fx + dx, yl + dy, rx, 26, 0, PI, 2 * PI); x.fill(); }   // klipphyllan: två runda klippor
      x.restore(); }
    x.globalCompositeOperation = 'source-atop'; const d = x.createLinearGradient(0, 540, 0, BBAS); d.addColorStop(0, ha(P.dis, 0)); d.addColorStop(1, ha(P.dis, 0.92)); x.fillStyle = d; x.fillRect(0, 0, BW, BH); return c; })();
  const stjarna = (x, y, r, a) => { if (a <= 0.02) return; X.fillStyle = `rgba(255,255,255,${a})`; X.beginPath(); X.moveTo(x, y - r); X.quadraticCurveTo(x + r * 0.16, y - r * 0.16, x + r, y); X.quadraticCurveTo(x + r * 0.16, y + r * 0.16, x, y + r); X.quadraticCurveTo(x - r * 0.16, y + r * 0.16, x - r, y); X.quadraticCurveTo(x - r * 0.16, y - r * 0.16, x, y - r); X.fill(); };
  const HYLLA = FALL[1] + 0.42 * (FALL[2] - FALL[1]);
  // ett band: mittlinjen [x, y] och bredden vid t (0 uppe, 1 nere). Faller rakt först och böjer utåt
  const BAND = [[0, 0, 0, FALL[1], HYLLA + 8, 30, 46], [0, 0, 1, HYLLA, FALL[2], 60, 100], [-34, -116, 1, HYLLA + 2, FALL[2], 16, 42], [32, 108, 1, HYLLA + 6, FALL[2], 14, 36]]
    .map(([x0, x1, , y0, y1, w0, w1]) => t => [FALL[0] + lerp(x0, x1, t ** 1.4), lerp(y0, y1, t), lerp(w0, w1, Math.sqrt(t))]);
  function vattenfall(T, glimt) { const [fx, , fb] = FALL; X.lineCap = 'round';
    // dammen med ringar som sakta växer
    X.fillStyle = bland(P.vatten, '#FFFFFF', 0.25); X.beginPath(); X.ellipse(fx, fb + 26, 250, 30, 0, 0, 2 * PI); X.fill();
    for (let i = 0; i < 3; i++) { const u = (T * 0.16 + i / 3) % 1; X.strokeStyle = `rgba(255,255,255,${0.75 * Math.sin(PI * u)})`; X.lineWidth = 4; X.beginPath(); X.ellipse(fx, fb + 26, 90 + 150 * u, 9 + 19 * u, 0, 0, 2 * PI); X.stroke(); }
    // banden: vitt, med en svag blå skugga längs högra kanten (solen kommer från vänster) och en ljus rygg
    BAND.forEach((f, bi) => { const V = [], H = [], M = [];
      for (let i = 0; i <= 14; i++) { const [x, y, w] = f(i / 14); V.push([x - w / 2, y]); H.push([x + w / 2, y]); M.push([x, y, w]); }
      X.fillStyle = '#FFFFFF'; X.fill(bana([...V, ...[...H].reverse()])); X.beginPath(); X.arc(M[0][0], M[0][1], M[0][2] / 2, 0, 2 * PI); X.fill();
      X.strokeStyle = ha(P.vatten, 0.75); X.lineWidth = M[7][2] * 0.2; X.beginPath(); M.forEach(([x, y, w], i) => i > 0 && X.lineTo(x + w * 0.36, y)); X.stroke();
      // vattnet faller: långa mjuka strimmor som glider nedåt
      X.setLineDash([54, 82]); [[-0.2, 0], [0.12, 61]].forEach(([s, fa], k) => { if (bi > 1 && k) return; X.lineDashOffset = -(T * (bi ? 120 : 96) + fa + bi * 37); X.strokeStyle = ha(P.vatten, 0.6); X.lineWidth = Math.max(3, M[7][2] * 0.09); X.beginPath(); M.forEach(([x, y, w], i) => i > 0 && X.lineTo(x + w * s, y)); X.stroke(); }); X.setLineDash([]); });
    // skummet på hyllan och vid foten, och diset som stiger
    for (let i = 0; i < 4; i++) rund(fx + (i - 1.5) * 30, HYLLA + 8 - 4 * Math.sin(T * 1.1 + i * 2), 44 + 5 * Math.sin(T * 0.9 + i), '#FFFFFF', 0.95);
    for (let i = 0; i < 7; i++) rund(fx + (i - 3) * 56 + 10 * Math.sin(T * 0.5 + i * 1.7), fb + 2 - 16 * (i % 2) - 5 * Math.sin(T * 0.4 + i), 66 + 14 * Math.sin(T * 0.35 + i * 2.1), '#FFFFFF', 0.95);
    rund(fx, fb - 40, 330, '#FFFFFF', 0.4 + 0.2 * glimt, 0.5);
    // glittret: små stjärnor som tänds och släcks i fallet och i dammen
    [[-4, 0.2], [8, 0.38], [-20, 0.62], [22, 0.78], [-96, 0.86], [92, 0.9], [-150, 1.06], [130, 1.05], [10, 1.07]].forEach(([dx, v], i) => stjarna(fx + dx, lerp(FALL[1], fb, v), 12 + 5 * (i % 2), kl(Math.max(0, Math.sin(T * 2.1 + i * 1.9)) ** 3 + glimt * 0.7 * (0.6 + 0.4 * Math.sin(T * 5 + i)))));
  }
  // o: { x, y, s } i bild (utsikten) eller lagret BERG.p. Ger [fallets x, fallets mitt y, bredden, dammens x, dammens y] i bild
  function berg(T, glimt = 0, sk = 1, o = null) {
    const l = lag(BERG.p), s = o ? o.s : BERG.b / BW * l.z * sk, x0 = (o ? o.x : l.X(BERG.x)) - BW / 2 * s, y0 = (o ? o.y : l.Y(BERG.y)) - BBAS * s;
    rund(x0 + 690 * s, y0 + 430 * s, 1000 * s, bland(P.dis, '#FFFFFF', 0.6), 0.9 + 0.1 * glimt); rund(x0 + 690 * s, y0 + 300 * s, 560 * s, '#FFFFFF', 0.7 + 0.2 * glimt);   // ljuset bakom berget: den ljusaste punkten långt bort
    X.drawImage(BERGB, x0, y0, BW * s, BH * s);
    X.save(); X.translate(x0, y0); X.scale(s, s); vattenfall(T, glimt); X.restore();
    return [x0 + FALL[0] * s, y0 + 560 * s, BW * s, x0 + FALL[0] * s, y0 + (FALL[2] + 24) * s];
  }
  // bäcken från dammen ner över kullarna: en ljus, slingrande linje som leder ögat till berget
  function back(B, ex, ey, w1 = 44) { const [, , , bx, by] = B, c1 = [bx - 60, by + (ey - by) * 0.5], c2 = [ex + 230, by + (ey - by) * 0.42], V = [], H = [];
    for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t, x = u ** 3 * bx + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * ex, y = u ** 3 * by + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * ey, w = lerp(5, w1, t * t) / 2;
      V.push([x - w, y]); H.push([x + w, y]); }
    X.fillStyle = bland(P.vatten, '#FFFFFF', 0.3); X.fill(bana([...V, ...H.reverse()])); }

  // ---- ängens lager: varje lager är en remsa mark med mjuk rygg och gräs i olika höjd, med gläntor ----
  const LAGER = {
    fjarr: { p: 0.45, y0: 748, amp: 30, vag: 900, gv: 260, steg: 84, h: 210, k: 21, glanta: 0.3 },
    mitt: { p: 0.68, y0: 812, amp: 24, vag: 1100, gv: 330, steg: 128, h: 350, k: 31, glanta: 0.3 },
    bak: { p: 0.9, y0: G, amp: 0, vag: 900, gv: 380, steg: 170, h: 300, k: 41, glanta: 0.2 },
    fram: { p: 1.12, y0: 1078, amp: 0, vag: 800, gv: 500, steg: 300, h: 120, k: 51, glanta: 0.42 },
  };
  const markY = (L, wx) => L.y0 - L.amp * brus(wx / L.vag, L.k);
  function band(n) { const L = LAGER[n], l = lag(L.p); X.beginPath(); X.moveTo(-20, 1100); let topp = 1e9;
    for (let sx = -20; sx <= 1948; sx += 28) { const y = l.Y(markY(L, (sx - 960) / l.z + kam.x * L.p)); topp = Math.min(topp, y); X.lineTo(sx, y); }
    X.lineTo(1948, 1100); X.closePath(); const g = X.createLinearGradient(0, topp, 0, topp + 200 * l.z); g.addColorStop(0, P.band[n][0]); g.addColorStop(1, P.band[n][1]); X.fillStyle = g; X.fill(); return topp; }
  // o: h (höjden), glanta (0–1, hur mycket som är glänta), tat [x0, x1] (tätt och högt, inga gläntor), glest [x0, x1] (glesnar), hal [[x0, x1]], svaj [x0, x1, vinkel, isär]
  function rad(n, T, o = {}) {
    const L = LAGER[n], l = lag(L.p), w0 = -960 / l.z + kam.x * L.p - 500, w1 = 960 / l.z + kam.x * L.p + 500, hbas = (o.h ?? L.h) * (n === 'bak' || n === 'fram' ? 1 : P.hojd), orm = SPR.orm[n];
    for (let i = Math.floor(w0 / L.steg); i * L.steg < w1; i++) {
      const r1 = hash(i, L.k), r2 = hash(i, L.k + 1), r3 = hash(i, L.k + 2), r4 = hash(i, L.k + 3);
      let wx = i * L.steg + (r1 - 0.5) * L.steg * 0.7;
      const tat = o.tat && wx > o.tat[0] && wx < o.tat[1], n1 = brus(wx / (L.vag * 0.8), L.k + 5);
      if (!tat && brus(wx / L.gv, L.k + 9) < (o.glanta ?? L.glanta) / P.tat) continue;   // gläntorna
      if (o.glest && wx > o.glest[0] && r4 < kl((wx - o.glest[0]) / (o.glest[1] - o.glest[0]))) continue;
      if (o.hal && o.hal.some(([a, b]) => wx > a && wx < b)) continue;
      const hh = hbas * (tat ? 0.95 + 0.4 * n1 : 0.6 + 0.8 * n1) * (0.82 + 0.36 * r2);
      let v = 0.03 * Math.sin(T * 0.9 + wx / 240 + L.k);   // vinden går som en våg över fältet
      if (o.svaj && wx > o.svaj[0] && wx < o.svaj[1]) { v += o.svaj[2] * Math.sin(T * 9 + i); wx += o.svaj[3] ? o.svaj[3] * Math.sign(wx - (o.svaj[0] + o.svaj[1]) / 2) : 0; }
      const sp = orm && r4 < P.orm ? orm[Math.floor(r3 * orm.length)] : SPR[n][Math.floor(r3 * SPR[n].length)], x = l.X(wx), y = l.Y(markY(L, wx) + 8), sh = hh * l.z, sw = sh * sp.width / sp.height;
      if (x < -sw || x > 1920 + sw) continue;
      X.save(); X.translate(x, y); X.rotate(v); X.drawImage(sp, -sw / 2, -sh, sw, sh); X.restore();
      if (n === 'fram' && r2 > 0.62) { const b = SPR.blomma[Math.floor(r1 * 3)], bh = (70 + 60 * r3) * l.z; X.save(); X.translate(x + sw * 0.42, y); X.rotate(v * 1.6); X.drawImage(b, -bh * 0.2, -bh, bh * 0.4, bh); X.restore(); }   // några få blommor längst fram
    }
  }
  function palmer(n, p, y0, h, steg, T, fri) { const l = lag(p), cx = kam.x * p;
    for (let i = Math.floor((cx - 960 / l.z - 500) / steg); i * steg < cx + 960 / l.z + 500; i++) { if (hash(i, 61 + h) < 0.3) continue;
      const wx = i * steg + (hash(i, 62) - 0.5) * steg * 0.5; if (fri && Math.abs(l.X(wx) - fri) < 330 * l.z) continue; const sp = SPR.palm[n][i & 1], hh = h * (0.85 + 0.25 * hash(i, 63)) * l.z;
      X.save(); X.translate(l.X(wx), l.Y(y0)); X.rotate(0.012 * Math.sin(T * 0.7 + i)); X.drawImage(sp, -hh * 0.21, -hh, hh * 0.42, hh); X.restore(); } }

  // ---- ljuset: solstrålar snett in från vänster, ljusfläckar på marken, frön i ljuset ----
  const STRALE = (() => { const c = duk(1300, 200), x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, ha(P.sol, 0)); g.addColorStop(0.5, ha(P.sol, 1)); g.addColorStop(1, ha(P.sol, 0)); x.fillStyle = g; x.fillRect(0, 0, 1300, 200);
    g = x.createLinearGradient(0, 0, 1300, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.3, 'rgba(0,0,0,1)'); g.addColorStop(0.7, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, 1300, 200); return c; })();
  function stralar(T, styrka = 1) { const l = lag(0.6); X.save(); X.globalCompositeOperation = 'screen';
    for (let i = Math.floor((kam.x * 0.6 - 1700) / 620); i * 620 < kam.x * 0.6 + 1700; i++) { if (hash(i, 71) < 0.3) continue; const wx = i * 620 + 240 * hash(i, 72), w = (90 + 110 * hash(i, 73)) * l.z;
      X.save(); X.translate(l.X(wx), l.Y(820)); X.rotate(0.5); X.globalAlpha = 0.27 * styrka * P.stral * (0.75 + 0.25 * Math.sin(T * 0.45 + i * 2.3)); X.drawImage(STRALE, -1300 * l.z, -w / 2, 1300 * l.z, w); X.restore(); }
    X.restore(); }
  function mark(T) { const l = lag(1), y = l.Y(G - 70), g = X.createLinearGradient(0, y, 0, y + 340 * l.z); g.addColorStop(0, P.mark[0]); g.addColorStop(1, P.mark[1]); X.fillStyle = g;
    X.beginPath(); X.moveTo(-20, 1100); for (let sx = -20; sx <= 1948; sx += 28) X.lineTo(sx, l.Y(G - 46 - 26 * brus(((sx - 960) / l.z + kam.x) / 620, 74))); X.lineTo(1948, 1100); X.closePath(); X.fill();
    const st = X.createLinearGradient(0, l.Y(G - 34), 0, l.Y(G + 80)); st.addColorStop(0, ha(P.stig, 0)); st.addColorStop(0.4, ha(P.stig, 0.6)); st.addColorStop(1, ha(P.stig, 0)); X.fillStyle = st; X.fillRect(-10, l.Y(G - 34), 1940, 114 * l.z);   // den nedtrampade stigen där de går
    for (let i = Math.floor((kam.x - 960 / l.z - 400) / 230); i * 230 < kam.x + 960 / l.z + 400; i++) { if (hash(i, 75) < 0.38) continue;   // ljusfläckar: solen genom bladen
      const r = (150 + 190 * hash(i, 76)) * l.z; rund(l.X(i * 230 + 160 * hash(i, 77)), l.Y(G - 20 + 150 * hash(i, 78) ** 1.5), r, P.ljus, 0.85 * (0.8 + 0.2 * Math.sin(T * 0.8 + i * 1.3)), 0.13); } }
  function fron(T) { const z = Math.sqrt(kam.z); for (let i = 0; i < 18; i++) { const x = ((hash(i, 81) * 2500 + T * (7 + 9 * hash(i, 83)) - kam.x * 1.25) % 2500 + 2500) % 2500 - 290, y = 330 + hash(i, 82) * 470 + 16 * Math.sin(T * 0.6 + i) - (kam.y - 540) * 0.6;
    rund(x, y, (5 + 5 * hash(i, 84)) * z, '#FFFBE0', 0.55 + 0.35 * Math.sin(T * 1.3 + i * 2.7)); } }

  // ---- skuggor: en lång mjuk slagskugga åt höger (låg sol från vänster), en kontaktskugga under kroppen och en under varje fot ----
  function skugga(x, h, { lyft = 0, y = G, fotter = [], bred = 1 } = {}) { const l = lag(1), k = 1 - 0.4 * kl(lyft / 70), sx = l.X(x), sy = l.Y(y + 6), hz = h * l.z;
    rund(sx + 0.36 * hz * bred, sy + 0.012 * hz, 0.85 * hz * k * bred, P.skugga, 0.5 * k, 0.085);
    rund(sx, sy, 0.42 * hz * k * bred, P.skugga, 0.55 * k, 0.12);
    if (lyft < 4) for (const fx of fotter) rund(l.X(x + fx), sy - 0.012 * hz, 0.095 * hz, P.skugga, 0.8, 0.3); }
  // förgrunden: stora oskarpa blad nära kameran. Rotade under bildkanten, rör sig 1,5 gånger kameran i sidled. o.dx flyttar dem (per rad), o.h höjden
  function forgrund(T, o = {}) { const zp = Math.sqrt(kam.z), S = 1840, cx = kam.x * 1.5 + (o.dx || 0);
    for (let i = Math.floor((cx - 960 / zp - 800) / S); i * S < cx + 960 / zp + 800; i++) { const sp = SPR.sudd[((i % 3) + 3) % 3], h = (o.h || 1) * (420 + 200 * hash(i, 92)) * P.ram * zp, w = h * sp.width / sp.height;
      X.save(); X.translate(960 + (i * S - cx) * zp, 1080 + 60 * zp); X.rotate(0.035 * Math.sin(T * 0.7 + i) + (hash(i, 93) - 0.5) * 0.2); X.drawImage(sp, -w / 2, -h, w, h); X.restore(); } }
  // två stora blad som viker undan (rad 02, Genom bladen)
  function blad(s) { for (const sid of [-1, 1]) { const sp = SPR.sudd[sid < 0 ? 0 : 1], h = 1700, w = h * sp.width / sp.height;
    X.save(); X.translate(960 + sid * (240 + 1250 * mjuk(s)), 1330); X.rotate(sid * (0.12 + 0.42 * mjuk(s))); X.drawImage(sp, -w / 2, -h, w, h); X.restore(); } }
  function glimt(x, y, r, a = 1) { if (a <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,246,200,${0.9 * a})`); g.addColorStop(0.35, `rgba(255,232,150,${0.45 * a})`); g.addColorStop(1, 'rgba(255,230,150,0)');
    X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }

  // ---- allt bakom figurernas rad. s.orm: 'lag' (öppet), 'hog' (gräset är högre än dinon), 'gles' (kanten av ängen) ----
  function bakgrund(T, s = {}) {
    const hog = s.orm === 'hog', gles = s.orm === 'gles';
    himmel(T); kulle(0.09, 668, 170, 560, P.fjall, 3);
    const B = berg(T, s.glimtBerg || 0, gles ? 1.25 : 1); disband(B[4] + 6, 110, 0.5);
    kulle(0.16, 706, 96, 780, P.kulle[0], 11); kulle(0.24, 748, 74, 560, P.kulle[1], 13);
    // gläntan framför fallet: inget gräs skymmer foten, och bäcken rinner genom den ner mot ängen (vägen ögat följer)
    const hal = (n, a, b) => { const L = LAGER[n], l = lag(L.p); return hog ? null : [[(B[3] + a * l.z - 960) / l.z + kam.x * L.p, (B[3] + b * l.z - 960) / l.z + kam.x * L.p]]; };
    palmer('fjarr', 0.34, 770, 500, 620, T, B[3]);
    const t1 = band('fjarr'); if (!hog) back(B, B[3] - 150 * kam.z ** 0.5, lag(0.68).Y(826), 60 * kam.z ** 0.5);
    rad('fjarr', T, { h: hog ? 280 : undefined, hal: hal('fjarr', -250, 190) }); disband(t1 + 26, 110, 0.26);
    palmer('mitt', 0.56, 838, 720, 800, T, B[3] - 120);
    const t2 = band('mitt'); rad('mitt', T, { h: hog ? 420 : gles ? 230 : undefined, glanta: hog ? 0.12 : gles ? 0.42 : undefined, hal: hal('mitt', -430, 150) }); disband(t2 + 30, 90, 0.1);
    stralar(T, hog ? 1.2 : 1); mark(T); return B;
  }

  // ---- utsikten (rad 12, 33–35): ängen uppifrån stenen. Grästopparna i rader mot horisonten, den trampade stigen, bäcken och berget ----
  const STIG = [[250, 1120], [500, 950], [740, 860], [960, 770], [1130, 708], [1270, 660], [1352, 636]];
  const stigP = u => { const n = STIG.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i; return [lerp(STIG[i][0], STIG[i + 1][0], f), lerp(STIG[i][1], STIG[i + 1][1], f)]; };
  const stigX = y => { for (let i = 1; i < STIG.length; i++) if ((y - STIG[i - 1][1]) * (y - STIG[i][1]) <= 0) return lerp(STIG[i - 1][0], STIG[i][0], (y - STIG[i - 1][1]) / (STIG[i][1] - STIG[i - 1][1])); return y > STIG[0][1] ? STIG[0][0] : STIG.at(-1)[0]; };
  const SPAR = [...Array(14)].map((_, i) => { const u = i / 13, p = stigP(u); return { u, x: p[0] + (i % 2 ? 16 : -16) * (1 - u), y: p[1], s: lerp(0.15, 0.03, u), stor: i % 3 !== 2 }; });
  function utsikt(o, T) {
    const { z = 1, fx = 960, fy = 540 } = o, sb = { ...kam }; Object.assign(kam, { x: 1100, y: 540, z: 1 });
    X.save(); X.translate(fx, fy); X.scale(z, z); X.translate(-fx, -fy);
    himmel(T); kulle(0.09, 640, 150, 560, P.fjall, 3);
    const B = berg(T, o.glimtBerg || 0, 1, { x: 1380, y: 640, s: 0.6 }); disband(B[4] + 4, 110, 0.7);
    kulle(0.16, 668, 60, 780, P.kulle[0], 11);
    const mg = X.createLinearGradient(0, 640, 0, 1080); mg.addColorStop(0, P.band.fjarr[0]); mg.addColorStop(0.3, P.band.mitt[0]); mg.addColorStop(1, P.mark[1]);
    X.beginPath(); X.moveTo(-400, 1500); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 664 - 18 * brus(x / 420, 5)); X.lineTo(2400, 1500); X.closePath(); X.fillStyle = mg; X.fill();
    back(B, 1352, 640, 14);
    if (o.stig) {   // den nedtrampade stigen: ljus, mjuk i kanterna, smalnar mot berget
      const V = [], H = []; for (let i = 0; i <= 30; i++) { const [x, y] = stigP(i / 30), w = lerp(120, 9, (i / 30) ** 0.7); V.push([x - w, y]); H.push([x + w * 0.9, y + w * 0.12]); }
      X.save(); X.filter = 'blur(5px)'; X.fillStyle = ha(P.stig, 0.55); X.fill(bana([...V.map(([a, b]) => [a - 16, b]), ...[...H].reverse().map(([a, b]) => [a + 16, b])])); X.filter = 'none'; X.fillStyle = P.stig; X.fill(bana([...V, ...[...H].reverse()])); X.restore(); }
    const RAD = [[670, 0.12, 'fjarr'], [690, 0.17, 'fjarr'], [716, 0.23, 'fjarr'], [752, 0.3, 'mitt'], [800, 0.4, 'mitt'], [866, 0.54, 'bak'], [956, 0.72, 'bak'], [1085, 0.95, 'bak']];
    RAD.forEach(([y, s, n], ri) => { const hb = 1000 * s * 0.52, steg = hb * 0.62;
      for (let i = Math.floor(-400 / steg); i * steg < 2400; i++) { const x = i * steg + (hash(i, 110 + ri) - 0.5) * steg * 0.7, n1 = brus(x / (700 * s + 160), 120 + ri);
        if (o.stig && Math.abs(x - stigX(y) - 20 * s) < (150 * s / 0.3) * 0.62 + 30) continue;
        if (brus(x / (520 * s + 200), 130 + ri) < 0.26 / P.tat) continue;
        const orm = SPR.orm[n], sp = orm && hash(i, 140 + ri) < P.orm ? orm[i & 1] : SPR[n][Math.floor(hash(i, 150 + ri) * SPR[n].length)], h = hb * (0.6 + 0.75 * n1);
        X.save(); X.translate(x, y + 10 * s); X.rotate(0.028 * Math.sin(T * 0.9 + x / 240 + ri)); X.drawImage(sp, -h * 0.45, -h, h * 0.9, h); X.restore(); }
      if (ri === 2 || ri === 4) disband(y + 30, 70, ri === 2 ? 0.34 : 0.16);
      if (ri === 3) for (const [px, ph] of [[430, 560], [1700, 680]]) X.drawImage(SPR.palm.mitt[px > 1000 ? 1 : 0], px - ph * 0.21, y - ph, ph * 0.42, ph);   // två stora palmer
      if (ri === 5 && o.stig) { for (const sp of SPAR) { const w = spar.width * sp.s * (sp.stor ? 1 : 0.65), h = w * spar.height / spar.width; X.globalAlpha = 0.9; X.drawImage(spar, sp.x - w / 2, sp.y - h / 2, w, h); X.globalAlpha = 1;
        if (o.glimtSpar !== undefined) glimt(sp.x, sp.y, 120 * sp.s / 0.1, (1 - mjuk((o.glimtSpar - sp.u * 1.1 - 0.35) / 0.12)) * mjuk((o.glimtSpar - sp.u * 1.1) / 0.12)); } }
    });
    for (const [x, y, r] of [[620, 905, 150], [1010, 765, 80], [330, 1040, 190]]) rund(x, y, r, P.ljus, 0.5, 0.2);   // sol på stigen
    X.save(); X.globalCompositeOperation = 'screen'; for (const [x, y, w] of [[900, 620, 150], [1500, 700, 110], [420, 760, 180]]) { X.save(); X.translate(x, y); X.rotate(0.5); X.globalAlpha = 0.13 * P.stral; X.drawImage(STRALE, -1300, -w / 2, 1300, w); X.restore(); } X.restore();
    X.restore(); Object.assign(kam, sb);
  }
  // ---- sist: solen värmer högst 0,03, grå vinjett 0,12, pappret svagt en gång över hela bilden (0,2 overlay; inget korn på sakerna) ----
  function yta() { X.fillStyle = 'rgba(255,232,204,0.03)'; X.fillRect(0, 0, 1920, 1080);
    const vg = X.createRadialGradient(960, 540, 560, 960, 540, 1180); vg.addColorStop(0, 'rgba(66,70,78,0)'); vg.addColorStop(1, 'rgba(66,70,78,0.12)'); X.fillStyle = vg; X.fillRect(0, 0, 1920, 1080);
    if (PAPPER) { X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = 0.2; X.drawImage(PAPPER, 0, 0, 1920, 1080, 0, 0, 1920, 1080); X.restore(); } }

  return { P, SPR, bakgrund, rad, skugga, forgrund, fron, blad, glimt, utsikt, yta, berg };
}
