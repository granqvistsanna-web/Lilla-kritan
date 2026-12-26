// 078 Räven och paraplyet i boken, grind 6: hela scenen. Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget i ../../storyboard/uppslaget.js
// (samma som storyboarden), djuren i ../../storyboard/djur.js, raderna i ../../storyboard/rader.mjs. Scenens t = 0 är rad 01.
//   node avsnitt/078-…/scener/render.mjs avsnitt/078-…/scener/boken --snabb        (eller tider för stillbilder: 3 12 40)
import * as THREE from 'three';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan, ljuset, djupskarpa, kamera,
  starta, markUt, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { BOK, FH, FOT, TOPP, E, HEM, KOJA, KOJH, TASS, LUT, PB, GREPP, MUSH, IGH, UNDER, INNE, UTE, byggUppslaget } from '/avsnitt/078-raven-och-paraplyet-i-boken/storyboard/uppslaget.js';

const RM = await import('/avsnitt/078-raven-och-paraplyet-i-boken/storyboard/rader.mjs');
const RD = rader(RM), { RAD, S, MAL, LN, DURATION, rad, GLES, MATTA, ROSTMAPP } = RD, Y = SIDA, R = Object.fromEntries(RAD.map(r => [r.id, r]));
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const L = await v2rigg('raven-rut'), G = L.figur(512, FOT, 1, $('figurer'));
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: FH }), { m: rav, BL, nick } = FIG;
const LJ = ljuset(scen, { himmel: ['#FFF8EC', '#D8B892', 2.2], sol: ['#FFE8CC', 2.2] });
// höst: kullarna gyllene som i 063 och 069 (det delade ljusets blå dis nertonat), molnskuggan på marken svag
for (const k of U.BAK) { k.m.material.emissiveIntensity *= 0.25; k.m.material.color.lerp(new THREE.Color('#FFFFFF'), 0.8); }
scen.children.at(-1).material.opacity = 0.2;
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;
// EN: tider skrivna efter Malins repliker följer Shannys (TID i rader.mjs). T(id, x): x s in i raden; svTl: radens klocka i Malins tid
const T = (id, x) => S(id) + RM.TID(id, x), svTl = (r, t) => RM.TILLBAKA(r.id, t - r.s);
const slut = id => S(id) + R[id].d, GR = Math.PI / 180, STANG = S('59');
// [[tid, värde], …] där värdet är ett tal eller en lista; mjukt mellan punkterna
const KL = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = mjuk((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), [a, b] = [K[i - 1][1], K[i][1]]; return Array.isArray(a) ? a.map((x, j) => lerp(x, b[j], u)) : lerp(a, b, u); } return K.at(-1)[1]; };
const slump = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---- boken och korten ----
const FALL = fallning(U.satt, S('02'), STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
const ORDNING = FALL.upp([...U.BAK, ...U.SKOG]); FALL.ner([...ORDNING, U.koja, FIG]); FIG.upp = 0;

// ---- kritan: paraplyet (rad 10) och kojan (rad 33) ----
const RQ = '/assets/rekvisita/', FYLLP = [S('11'), T('11', 0.5)], FYLLK = [S('34'), T('34', 0.6)], LUFT = 0.07;   // LUFT: paraplyet ritas lite högre och glider ner i tassen
KR.teckning('paraply', RQ + 'paraply/cut/paraply-bok.png', await kontur(RQ + 'paraply/cut/paraply-bok-kontur.json'), U.YTA.paraply.r, U.para, { in: [T('10', 0.1), T('10', 0.5)], rit: [T('10', 0.6), T('10', 5.4)], vanta: [T('10', 5.5), S('11') - 0.05], ut: [T('11', 0.05), T('11', 0.8)] }, FYLLP, [190, -150]);
KR.teckning('koja', RQ + 'koja/cut/koja.png', await kontur(RQ + 'koja/cut/koja-kontur.json'), U.YTA.koja.r, U.YTA.koja.m, { in: [T('33', 0.1), T('33', 0.5)], rit: [T('33', 0.6), T('33', 4.4)], vanta: [T('33', 4.5), S('34') - 0.05], ut: [T('34', 0.05), T('34', 0.8)] }, FYLLK, [250, -170]);

// ---- gångarna: [start, slut, från, till]. Räven, musen och igelkotten; mellan gångarna står de kvar ----
const vid = INNE.rav, troskel = [vid[0] + 0.1, vid[1]], s = S;
const GR_ = [[T('04', 0.05), T('04', 2.0), [1.0, 0.3], HEM], [T('38', 0.75), T('38', 1.95), HEM, [0.3, 0.08]], [T('38', 1.95), T('38', 3.4), [0.3, 0.08], troskel], [T('40', 0.1), T('40', 0.95), troskel, vid],
  [T('46', 1.0), T('46', 2.1), vid, [0.42, 0.14]], [T('46', 2.1), T('46', 3.5), [0.42, 0.14], UTE.rav]];
const Mx = -0.7, GM = [[T('15', 0.2), T('15', 1.4), [-1.12, 0.34], [-0.88, 0.34]], [T('15', 3.5), T('15', 5.1), [-0.88, 0.34], [Mx, 0.34]], [T('20', 0.1), T('20', 2.0), [Mx, 0.34], UNDER.mus],
  [T('36', 0.3), T('36', 3.1), UNDER.mus, INNE.mus], [T('46', 0.5), T('46', 2.9), INNE.mus, UTE.mus]];
const GI = [[T('22', 0.05), T('22', 1.1), [-1.36, 0.34], [-1.11, 0.34]], [T('23', 0.05), T('23', 1.3), [-1.11, 0.34], [-0.78, 0.34]], [T('26', 0.1), T('26', 2.0), [-0.78, 0.34], UNDER.igNara], [T('28', 0.1), T('28', 0.95), UNDER.igNara, UNDER.ig],
  [T('37', 0.3), T('37', 3.2), UNDER.ig, INNE.ig], [T('46', 0.1), T('46', 2.5), INNE.ig, UTE.ig]];
const gaU = u => (u = k01(u), 0.2 * u + 0.8 * mjuk(u)), pos = (GA, t) => { let p = GA[0][2]; for (const [a, b, f, g] of GA) { if (t < a) break; const u = gaU((t - a) / (b - a)); p = [lerp(f[0], g[0], u), lerp(f[1], g[1], u)]; } return p; };
// djuren går in i kojan snett: först åt höger framför räven, sedan in mot väggen
const snett = (GA, t) => { const p = pos(GA, t), w = GA.find(([a, b]) => t >= a && t <= b); if (w && Math.abs(w[3][0] - w[2][0]) > 0.9) { const u = gaU((t - w[0]) / (w[1] - w[0])), inn = w[3][0] > w[2][0]; p[1] = inn ? lerp(Math.max(w[2][1], 0.34), w[3][1], mjuk((u - 0.5) / 0.5)) : lerp(w[2][1], w[3][1], mjuk(u * 2)); } return p; };
const gar = (GA, t) => GA.find(([a, b]) => t >= a && t <= b);

// ---- paraplyet: i luften (kritan ritar), i tassen, på marken på kroken ----
const STAR = R['38'].st.para.p, STALLT = [T('38', 0.05), T('38', 0.65)];
function hand([f, p]) {   // tassens spets, med rävens lutning, höjd och skutt
  const sy = f.strack + p.strack, a = (f.luta + p.luta) * GR, x = TASS[0], y = TASS[1] * sy; return [x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a) - p.lyft * E, -a];
}
function paraplyet(t, fp, e) {
  const syns = t >= s('10') && t < STANG + 0.9, m = U.para; m.visible = syns && t >= FYLLP[1] - 0.02 && e > 0.02 && !(t >= s('49') && t < s('50')); U.KSK.visible = t > STALLT[1] && e > 0.6; if (!syns) return;
  const h = fp ? hand(fp) : [...TASS, 0], k = mjuk((t - STALLT[0]) / (STALLT[1] - STALLT[0])), fall = mjuk((t - s('11') - 0.55) / 0.5);
  const H = [HEM[0] + h[0], h[1] + LUFT * (1 - fall), HEM[1] - 0.012], M = [STAR[0], U.PARANER, STAR[1]], q = k > 0 ? M.map((x, i) => lerp(i < 2 ? [HEM[0] + TASS[0], TASS[1]][i] : H[2], x, k)) : H;
  m.position.set(q[0], Y + q[1] * e, q[2]); m.scale.y = Math.max(0.01, e);
  m.rotation.z = lerp((t < FYLLP[1] ? LUT : LUT + h[2] + 0.012 * Math.sin(t * 1.3) * (1 - k)), 0.012 * Math.sin(t * 0.8) * mjuk((t - STALLT[1]) / 1), k);
  U.KSK.position.set(STAR[0] - 0.015, Y + 0.001, STAR[1] + 0.004);
}

// ---- regnet: glest, lugnt. Dropparna går aldrig genom duken, kojan eller ett djur ----
const REGNK = t => KL(t, [[s('07'), 0], [T('07', 1.3), 1], [s('44'), 1], [T('44', 1.3), 0], [s('48'), 0], [T('48', 0.6), 0.25], [slut('48') - 0.5, 0.25], [slut('48'), 0]]);
const GRAK = t => KL(t, [[T('06', 0.1), 0], [T('06', 1.6), 0.8], [T('07', 0.8), 1], [T('44', 0.6), 1], [T('44', 4), 0.8], [T('45', 0.1), 0.8], [T('45', 1.5), 0]]);
let SKYDD = [];
const skydd = (x, z, d = 0) => SKYDD.some(([a, b, c]) => x > a && x < b && z > c - d);
function regnet(t) {
  const k = REGNK(t), H = 0.98;
  U.REGN.forEach((m, i) => { const d = 1.5 + 0.35 * slump(i, 3), f = t / d + slump(i, 4), n = Math.floor(f), u = f - n, x = -1.5 + 3.1 * slump(i + n * 7, 1), z = -0.42 + 0.98 * slump(i + n * 7, 2);
    m.visible = i / U.REGN.length < k && !skydd(x, z); if (m.visible) m.position.set(x, Y + 0.012 + H * (1 - u), z); });
  U.RINGAR.forEach((m, i) => { const f = t / 2.0 + i / U.RINGAR.length, n = Math.floor(f), u = f - n, x = -1.35 + 2.8 * slump(i + n * 13, 5), z = -0.1 + 0.66 * slump(i + n * 13, 6); m.visible = i / U.RINGAR.length < k && !skydd(x, z, 0.1); m.position.x = x; m.position.z = z; m.scale.setScalar(0.2 + 1.1 * u); m.material.opacity = 0.45 * (1 - u); });
}
// dropparna på duken och på lövtaket: faller på bågen, studsar till, rinner längs kanten och droppar av
function taket(t) {
  U.DROPPAR.forEach(m => { m.visible = false; }); if (REGNK(t) < 0.5) return;
  const satt = (i, x, y, z, v = 0, k = 1) => { const m = U.DROPPAR[i]; m.visible = true; m.position.set(x, y, z); m.rotation.z = v; m.scale.setScalar(k); };
  const bana = (i, o, [cx, cy], rx, ry, z, rot, golv) => { const d = 2.7, f = t / d + i / 7, n = Math.floor(f), u = (f - n) * d, sida = slump(i + n * 5, 8) < 0.5 ? -1 : 1, a0 = sida * (0.12 + 0.62 * slump(i + n * 5, 9)), aS = sida * 1.5;
    const P = a => { const x = rx * Math.sin(a), y = ry * Math.cos(a); return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; };
    if (u < 0.45) { const q = P(a0); satt(o + i, q[0], q[1] + 0.012 + 0.35 * (1 - (u / 0.45) ** 1.5), z); }
    else if (u < 0.75) { const q = P(a0), v = (u - 0.45) / 0.3; satt(o + i, q[0] + sida * 0.012 * v, q[1] + 0.01 + 0.03 * 4 * v * (1 - v), z, 0, 0.8); }
    else if (u < 1.9) { const v = ((u - 0.75) / 1.15) ** 1.6, a = lerp(a0, aS, v), q = P(a); satt(o + i, q[0] + sida * 0.012 * (1 - v), q[1] + 0.008, z, sida * Math.min(1.3, Math.abs(a)) * 0.8 * -1, 0.8); }
    else if (golv != null) { const q = P(aS), v = (u - 1.9) / 0.45, y = q[1] - (q[1] - golv) * v * v; if (v < 1) satt(o + i, q[0] + sida * 0.012, y, sida > 0 ? z - 0.03 : z, 0, 0.85); } };
  if (t >= T('11', 1.1) && t < STALLT[0]) { const r = U.para.rotation.z, p = U.para.position, dy = (GREPP[1] - 500) * PB, c = [p.x - dy * Math.sin(r), p.y + dy * Math.cos(r)]; for (let i = 0; i < 6; i++) bana(i, 0, c, 452 * PB, 452 * PB, p.z + 0.02, r, Y); }
  if (t >= s('35') && t < s('44')) for (let i = 0; i < 7; i++) bana(i, 8, [KOJA[0], Y + 0.14], 0.4, KOJH - 0.15, KOJA[1] + 0.02, 0, null);
}
// en droppe som landar på något (svansen, öronen) och skvätter; ritas i #ov. q: punkten i världen
const DROPP = (x, y, k, v = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${v.toFixed(0)}) scale(${k.toFixed(3)})"><path d="M0 -62C9 -20 40 4 40 34A40 40 0 1 1 -40 34C-40 4 -9 -20 0 -62Z" fill="#A9CFEA" stroke="#fff" stroke-width="7"/><ellipse cx="-13" cy="34" rx="8" ry="15" fill="#fff" opacity="0.85"/></g>`;
function landar(t, t0, q, hojd = 0.3) {   // t0: när den landar
  const u = (t - t0 + 0.4) / 0.4, v = (t - t0) / 0.45; if (u < 0 || v > 1) return '';
  const [x, y] = skarm(q), [, y2] = skarm(q.clone().add(v3(0, 0.1, 0))), px = (y - y2) / 0.1, k = 0.018 * px / 100;
  if (u < 1) return DROPP(x, y - hojd * px * (1 - u * u), k);
  return [-1, -0.35, 0.35, 1].map(a => DROPP(x + a * 0.045 * px * v, y - 0.035 * px * 4 * v * (1 - v) * (1.2 - 0.4 * Math.abs(a)) + 0.02 * px * v * v, k * 0.5 * (1 - 0.6 * v), a * 60)).join('');
}
function stank(t, t0, t1, q, n, r) {   // skakar av sig vattnet: droppar åt alla håll mellan t0 och t1
  if (t < t0 || t > t1 + 0.6) return ''; const [x, y] = skarm(q), [, y2] = skarm(q.clone().add(v3(0, 0.1, 0))), px = (y - y2) / 0.1; let h = '';
  for (let i = 0; i < n; i++) { const a0 = t0 + (t1 - t0) * i / n, v = (t - a0) / 0.6; if (v < 0 || v > 1) continue; const sida = i % 2 ? 1 : -1, a = sida * (0.3 + 1.1 * slump(i, 21)), l = r * (0.7 + 0.5 * slump(i, 22));
    h += DROPP(x + Math.sin(a) * l * px * (0.85 + 0.5 * v), y - Math.cos(a) * l * px * (0.85 + 0.5 * v) + 0.1 * px * v * v, 0.014 * px / 100 * (1 - 0.5 * v), a / GR + 90 * v * sida); }
  return h;
}
const SVANS = t => v3(rav.position.x + 0.135, Y + 0.115, rav.position.z + 0.02), ORA = (sida, y = 0.315) => v3(HEM[0] + sida * 0.068, Y + y, HEM[1] + 0.02);
const PASVANS = [T('14', 2.7), T('30', 0.3), T('30', 0.8), T('30', 1.3), T('30', 3.2), T('31', 0.2), T('31', 2.0), T('31', 4.2), T('32', 2.2), T('39', 0.4), T('39', 4.6)];   // när droppen landar på svansen
const DROPP6 = [[0.15, -0.42, 0.28], [0.85, 0.06, 0.34], [1.35, -0.5, 0.36], [4.75, 0.1, 0.24], [5.4, -0.38, 0.4], [5.95, 0.0, 0.42], [6.45, -0.47, 0.2], [6.9, 0.02, 0.3]];   // rad 06: en droppe landar på varje dropp i regn-borjan-1
const PAORON = [[T('08', 0.3), -1], [T('08', 0.65), 1], [T('08', 1.0), -1], [T('08', 3.2), 1], [T('09', 2.4), -1]];

// ---- musen och igelkotten: st ur raden, gången, andningen, blinkningen ----
const hopp = (t, t0, h, d = 0.42) => { const u = (t - t0) / d; return u > 0 && u < 1 ? h * Math.sin(Math.PI * u) : 0; };
function liv(t, GA, st, fas, takt) {   // gemensamt: steg, blink, andning
  const w = gar(GA, t), o = { oga: st.oga, mun: st.mun, hg: st.hg || 0, hoger: st.hoger, ben: [0, 0], svans: 5 * Math.sin(t * 1.7 + fas), nos: 0, oron: [2 * Math.sin(t * 0.9 + fas), -2 * Math.sin(t * 0.9 + fas)], dy: 0, sy: 1 + 0.012 * Math.sin(t * 2.4 + fas), rz: 0, dx: 0 };
  o.hg += 1.5 * Math.sin(t * 0.8 + fas);
  if (w) { const [a, b, f, g] = w, k = bump(a, b, t, 0.18), v = (t - a) * takt * Math.PI; o.ben = [k * Math.max(0, Math.sin(v)), k * Math.max(0, -Math.sin(v))].map(x => +x.toFixed(3)); o.dy = 0.004 * k * Math.abs(Math.sin(v)); o.rz = 0.025 * k * Math.sin(v); o.hg += 2 * k * Math.sin(v); o.hoger = g[0] > f[0]; }
  if ((!o.oga || o.oga === 'oppen') && (t + fas) % 3.1 < 0.13) o.oga = 'blund';
  return o;
}
const PRATAR = (t, t0, d = 0.5) => t > t0 && t < t0 + d;
function musen(t) {
  if (t < s('15') || t >= STANG + 0.9) return null; const r = rad(t), tl = svTl(r, t), o = liv(t, GM, (r.id === '59' ? R['58'] : r).st.mus || {}, 0.4, 5.2); let [x, z] = snett(GM, t); delete o.oga0;
  switch (r.id) {
    case '15': case '16': o.ben = r.id === '16' ? [Math.max(0, Math.sin(t * 9)) * bump(T('16', 1.6), T('16', 2.6), t, 0.2), 0] : o.ben; break;
    case '17': if (tl > 0.7) o.hg += -5 * mjuk((tl - 0.7) / 0.4); o.oga = tl > 3.6 ? 'glad' : o.oga === 'blund' ? 'blund' : 'stor'; o.dy += hopp(t, T('17', 3.85), 0.02); break;
    case '18': { const k = bump(0.1, 1.15, tl, 0.1) + 0.8 * bump(2.3, 2.8, tl, 0.1); o.dx = 0.0022 * k * Math.sin(t * 58); o.oron = [-9 * k, 9 * k]; o.sy *= 1 - 0.04 * k; o.oga = k > 0.3 ? 'blund' : o.oga === 'blund' ? 'blund' : 'oppen'; o.ned = 12 * bump(2.85, 3.4, tl, 0.2) + 12 * bump(3.4, 3.95, tl, 0.2); if (tl > 2.8) o.mun = 'le'; break; }
    case '19': o.hg -= 4 * mjuk(tl / 0.5); break;
    case '20': if (tl > 2.1) { o.mun = 'glad'; o.oga = 'glad'; o.dy += hopp(t, T('20', 2.6), 0.014); } break;
    case '21': o.sy *= 1 + 0.05 * bump(0.3, 1.4, tl, 0.4) - 0.04 * bump(1.9, 3.0, tl, 0.4); break;
    case '27': o.dy += hopp(t, T('27', 0.15), 0.012, 0.3); if (tl > 2.5) { o.oga = 'glad'; o.mun = 'glad'; } break;
    case '35': o.dy += hopp(t, T('35', 2.6), 0.022) + hopp(t, T('35', 3.1), 0.016); break;
    case '54': o.mun = PRATAR(t, T('54', 1.7), 0.6) ? 'glad' : 'le'; o.hg += 4 * Math.sin(tl * 5) * bump(0.3, 1.8, tl); break;
  }
  if (['29', '41'].includes(r.id)) { const t0 = r.id === '29' ? T('29', 0.9) : TAL[1]; o.dy += hopp(t, t0, 0.02); }
  return { ...o, p: [x, z] };
}
const SKAK = [T('24', 0.1), T('24', 1.25)], STICK = T('27', 0.1);
function igelkotten(t) {
  if (t < s('22') || t >= STANG + 0.9) return null; const r = rad(t), tl = svTl(r, t), o = liv(t, GI, (r.id === '59' ? R['58'] : r).st.ig || {}, 1.9, 3.8), [x, z] = snett(GI, t), sniff = (a, b) => { const k = bump(a, b, tl, 0.15); o.nos += 7 * k * Math.sin(t * 26); o.hg += 2.5 * k * Math.sin(t * 5); };
  switch (r.id) {
    case '22': o.nos = 0; sniff(0.1, 4.8); break;
    case '24': { const k = bump(...SKAK, t, 0.12); o.rz += 0.09 * k * Math.sin(t * 34); o.hg += 5 * k * Math.sin(t * 34 + 1); o.oga = t < SKAK[1] ? 'blund' : o.oga === 'blund' && tl % 3 < 0.2 ? 'blund' : 'oppen'; o.svans = 20 * k * Math.sin(t * 30); if (tl > 3) o.mun = 'glad'; break; }
    case '25': sniff(2.7, 3.6); break;
    case '27': o.hoger = false; o.hg += tl > 2.4 ? -3 : 0;   // ryggen mot räven: taggarna nuddar
      if (tl > 2.6) { o.oga = undefined; o.mun = 'le'; } break;
    case '28': o.hoger = tl > 1.15; if (tl > 1.1) o.mun = 'glad'; break;
    case '35': o.dy += hopp(t, T('35', 2.75), 0.016); break;
    case '43': o.hg += 5 * bump(0.5, 4.8, tl); break;
    case '55': sniff(1.6, 3.0); break;
  }
  if (['29', '41'].includes(r.id)) { const t0 = r.id === '29' ? T('29', 0.6) : TAL[0]; o.dy += hopp(t, t0, 0.018); }
  return { ...o, p: [x, z] };
}
function stallDjur(D, o, e) {
  D.satt(o && e > 0.02 ? [o.p[0] + o.dx, o.p[1], o.dy * e] : null, o ? { ...o, hg: +o.hg.toFixed(2), svans: +o.svans.toFixed(1), nos: +o.nos.toFixed(1), oron: o.oron.map(x => +x.toFixed(1)) } : {}); if (!o) return;
  D.m.scale.y = Math.max(0.01, e * o.sy); D.m.rotation.z = o.rz;
}

// ---- musens löv: går med musen under, glider av, lägger sig, är med vid hej då ----
function lovet(t, mus, e) {
  const m = U.LOV; m.visible = t >= s('15') && t < s('56') && !(t >= s('44') && t < s('54')) && e > 0.02; if (!m.visible) return; m.rotation.set(0, 0, 0);
  const A = R['15'].st.lov, B = R['17'].st.lov, C = R['54'].st.lov, AV = [T('17', 0.1), T('17', 0.8)], NER = [T('17', 1.0), T('17', 1.45)];
  if (t < AV[0]) { const k = bump(T('16', 1.6), T('16', 2.6), t, 0.2) + 0.6 * bump(T('16', 4.7), T('16', 5.4), t, 0.15); m.position.set(mus.p[0], Y + A[2] + 1.6 * mus.dy, A[1]); m.rotation.z = A[3] + 1.4 * mus.rz + 0.05 * k * Math.sin(t * 13) + 0.012 * Math.sin(t * 2); return; }
  if (t < s('54')) { const u = mjuk((t - AV[0]) / (AV[1] - AV[0])), n = mjuk((t - NER[0]) / (NER[1] - NER[0])); m.position.set(lerp(Mx, B[0], u), Y + lerp(A[2], B[2] + 0.022, u) + 0.07 * 4 * u * (1 - u), lerp(A[1], 0.375, u)); m.rotation.z = lerp(A[3], B[3], u);
    if (n > 0) { m.position.y = Y + lerp(B[2] + 0.022, 0.003, n); m.position.z = lerp(0.375, 0.42, n); m.rotation.x = -Math.PI / 2 * n; } return; }   // lägger sig platt på marken
  m.position.set(C[0], Y + C[2] + 0.036, C[1]); m.rotation.z = C[3] + 0.06 * Math.sin((t - s('54')) * 3.2) * bump(T('54', 0.3), T('54', 2.6), t);
}

// ---- räven: ansikte och pose ur raden, plus det som rör sig ----
const REAKTION = { '05': 'jatteglad', '07': 'forvanad', '11': 'jatteglad', '14': 'jatteglad', '20': 'jatteglad', '26': 'jatteglad', '28': 'fnissig', '34': 'jatteglad', '40': 'skrattar', '45': 'jatteglad', '47b': 'jatteglad' };
const skutt = (t, t0, n = 2, h = 40) => { const u = t - t0; return u < 0 || u > 0.55 * n ? 0 : -h * Math.abs(Math.sin(Math.PI * u / 0.55)); };
const HALLER = t => t >= s('11') && t < STALLT[1];
const SVAR = (id, n, d = 0.15) => MAL(id, n) + LN(n) + d;
function gang(f, p, t, w) {
  const [a, b, fr, ti] = w, d = b - a, tl = t - a, kant = Math.min(tl, d - tl), dx = ti[0] - fr[0], n = 2 * Math.max(1, Math.round(Math.hypot(dx, ti[1] - fr[1]) / 0.15));
  const [, gp] = L.steg(n * gaU(tl / d) / 2.4, mjuk((kant + 0.05) / 0.2), 0.8 * Math.sign(dx) * mjuk((kant + 0.1) / 0.3)); return [f, L.blandaPose(p, gp, mjuk((kant + 0.1) / 0.2))];
}
function rawPose(t) {
  const r = rad(t), tl = svTl(r, t), id = r.id, st = r.st.fig ?? { e: 'glad', po: {} }, B = n => L.blanda('neutral', n, 1);
  let f = B(st.e), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }; [f, p] = L.vila(f, p, t); p = { ...p, ...st.po, armar: [0, 0], fram: [0, 0] };
  const blick = (x, y) => { f = { ...f, titt: [x, y] }; }, nicka = t0 => { [f, p] = nick(f, p, t - t0); }, till = (u, t0, d = 0.3) => { f = L.blanda(f, u, mjuk((t - t0) / d)); };
  const skaks = (a, b) => bump(a, b, t, 0.12) * Math.sin(t * 30);
  switch (id) {
    case '04': f = B('glad'); [f, p] = vink(f, p, t - s('04') - 2.2, 2.4); till('jatteglad', T('04', 4.1)); break;
    case '05': nicka(SVAR('05', 5)); till('jatteglad', SVAR('05', 5)); break;
    case '06': { const k = mjuk(tl / 0.3); f = { ...f, oron: [-6 + 14 * bump(0.3, 1.3, tl), -6 + 10 * bump(1.1, 2.4, tl)] }; blick(10 * bump(0.4, 1.5, tl) - 10 * bump(1.7, 3.2, tl), -10 * k * bump(0.3, 6.5, tl)); p.upp = 0.45 * bump(2.6, 6.8, tl); break; }
    case '07': p.upp = 0.5 * bump(0.3, 2.6, tl); blick(0, -8 * bump(0.3, 2.6, tl)); break;
    case '08': { f = L.blanda('forvanad', 'ledsen', mjuk((tl - 1.1) / 0.5)); for (const [t0] of PAORON) p.strack -= 0.018 * bump(t0, t0 + 0.28, t, 0.08); nicka(SVAR('08', 8)); break; }
    case '09': { const k = bump(2.6, 3.6, tl, 0.15); p.luta += 2.2 * k * Math.sin(t * 22); break; }
    case '10': { const u = k01((tl - 0.6) / 4.8); blick(-12, -8 + 12 * u); p.rikt = -0.35; p.upp = 0.35 * (1 - u); break; }
    case '11': blick(-9, -8 + 10 * mjuk((tl - 0.6) / 0.6)); p.lyft = skutt(t, T('11', 1.4), 1, 26); break;
    case '12': nicka(MAL('12', 12) + 0.3); nicka(MAL('12', 12) + 1.4); break;
    case '13': blick(-6, -11); p.upp = 0.5 * bump(0.1, 4.6, tl); break;
    case '14': f = L.blanda('glad', 'jatteglad', mjuk((tl - 1.2) / 0.3)); if (tl > 2.7) { f = B('forvanad'); blick(11, 5); } if (tl > 3.7) f = B('glad'); break;
    case '15': case '16': blick(-12, 5); p.rikt = -0.5; break;
    case '19': blick(-12, 6); p.rikt = -0.5 + 0.5 * mjuk((t - SVAR('19', 19)) / 0.3); nicka(SVAR('19', 19, 0.25)); till('jatteglad', SVAR('19', 19, 0.5)); break;
    case '20': blick(-12 + 10 * k01(tl / 2), 9); p.rikt = -0.4 * (1 - mjuk((tl - 1.6) / 0.4)); break;
    case '21': blick(-2, 10); break;
    case '22': blick(-12, 3); f = { ...f, oron: [-6, 6] }; break;
    case '25': blick(-11 + 9 * bump(0.6, 2.2, tl), 9 * bump(0.2, 2.3, tl)); nicka(SVAR('25', 25, 0.25)); till('glad', SVAR('25', 25)); till('jatteglad', SVAR('25', 25, 0.5)); break;
    case '26': blick(-12, 8); break;
    case '27': p.lyft = skutt(t, STICK, 1, 46); blick(-9 * mjuk((tl - 0.7) / 0.3), 8 * mjuk((tl - 0.7) / 0.3)); if (tl > 2.3) till('fnissig', T('27', 4.6)); break;
    case '28': f = B('glad'); blick(-11, 8); till('fnissig', T('28', 2.9)); p.lyft = tl > 3.5 ? -6 * Math.abs(Math.sin(t * 9)) * bump(3.6, 4.9, tl) : 0; break;
    case '29': p.lyft = skutt(t, T('29', 1.2), 1, 22); break;
    case '30': f = L.blanda('glad', 'forvanad', mjuk((tl - 0.3) / 0.2)); blick(13 * mjuk((tl - 0.4) / 0.3), 8 * mjuk((tl - 0.4) / 0.3)); p.rikt = 0.55 * mjuk((tl - 0.5) / 0.4); break;
    case '31': blick(12, 9); p.rikt = 0.5; break;
    case '32': blick(12 * (1 - mjuk((tl - 1.4) / 0.3)), 7 * (1 - mjuk((tl - 1.4) / 0.3))); p.rikt = 0.5 * (1 - mjuk((tl - 1.4) / 0.3)); break;
    case '33': blick(13, -8 + 10 * k01((tl - 0.6) / 3.8)); p.rikt = 0.45; break;
    case '34': blick(12, 0); p.rikt = 0.4 * (1 - mjuk((tl - 3.4) / 0.4)); p.lyft = skutt(t, T('34', 0.9), 1, 28); break;
    case '35': nicka(MAL('35', 35) + 0.4); nicka(MAL('35', 35) + 1.6); break;
    case '36': case '37': blick(-6 + 18 * mjuk((tl - 0.5) / 1.6), 6); p.rikt = -0.2 + 0.6 * mjuk((tl - 0.5) / 1.6); break;
    case '39': blick(12, 9); p.rikt = 0.5 * mjuk(tl / 0.3); break;
    case '40': f = B('glad'); till('jatteglad', T('40', 0.9)); till('skrattar', T('40', 3.7)); p.lyft = -7 * Math.abs(Math.sin(t * 8)) * bump(3.8, 5.3, tl); break;
    case '41': p.lyft = skutt(t, TAL[2], 1, 26); break;
    case '42': blick(-9 * bump(0.3, 2.6, tl), -3); till('jatteglad', T('42', 3.6)); break;
    case '43': blick(0, -11 * bump(0.2, 3.4, tl)); p.upp = 0.6 * bump(0.2, 3.6, tl); till('jatteglad', T('43', 3.6)); break;
    case '44': { const k = mjuk((tl - 1.3) / 0.4); f = { ...f, oron: [-7 * k, -7 * k] }; blick(10 * Math.sin(tl * 1.1) * k, -7 * k); p.upp = 0.25 * k; till('forvanad', T('44', 4.8), 0.4); break; }
    case '46': f = B('glad'); break;
    case '47': blick(8, -11); p.upp = 0.7 * mjuk(tl / 0.5); break;
    case '47b': case '48': blick(6, -11); p.upp = 0.6; break;
    case '50': p.upp = 0.3 * bump(0.1, 2.4, tl); p.lyft = skutt(t, T('50', 2.9), 1, 22); break;
    case '51': { f = L.blanda('forvanad', 'nyfiken', mjuk((tl - 1.2) / 0.4)); blick(12 * (1 - mjuk((tl - 2.2) / 0.4)), 8 * (1 - mjuk((tl - 2.2) / 0.4))); p.rikt = 0.5 * (1 - mjuk((tl - 2.2) / 0.4)); nicka(SVAR('51', 51, 0.25)); till('jatteglad', SVAR('51', 51, 0.5)); break; }
    case '52': nicka(MAL('52', 52) + 0.3); break;
    case '53': till('jatteglad', T('53', 1.4)); break;
    case '58': case '59': f = B('glad'); [f, p] = vink(f, p, t - s('58') - 0.5, 4.4, true); till('jatteglad', MAL('58', 58) + 1.0); break;
  }
  if (HALLER(t)) { p.luta *= 0.4; p.armar = [92 * mjuk((t - s('11') - 0.15) / 0.5) * (1 - mjuk((t - STALLT[0] - 0.2) / 0.4)), 0]; f = { ...f, armar: [0, f.armar[1]], luta: 0.4 * f.luta }; }   // armen står stilla på skaftet
  const w = gar(GR_, t); if (w) [f, p] = gang(f, p, t, w);
  if (REAKTION[id]) { const k = bump(r.d - GLES - 0.15, r.d + 0.1, t - r.s, 0.3); f = { ...L.blanda(f, REAKTION[id], k), titt: f.titt, ...(HALLER(t) && { armar: f.armar }) }; }
  for (const t0 of PASVANS) p.svans += 16 * bump(t0, t0 + 0.75, t, 0.12) * Math.sin((t - t0) * 17);   // svansen rycker till
  p.svans += 24 * skaks(T('51', 0.1), T('51', 1.3)); p.strack += 0.006 * Math.sin(t * 2.4);
  return [f, p];
}
// öronen högst ±6°: mer fäller ut dem så att rötterna syns (Sanna 2026-12-13, ledsen i rad 08)
const tam = ([f, p]) => { const o = f.oron.map((x, i) => x + (p.oron?.[i] || 0)); return [{ ...f, oron: o.map(x => Math.max(-6, Math.min(6, x))) }, { ...p, oron: [0, 0] }]; };
function raven(t) {
  const r = rad(t), u = mjuk((t - r.s) / 0.3), klipp = R[r.id].st.vy !== RAD[Math.max(0, RAD.indexOf(r) - 1)].st.vy && !GLID[r.id], [f1, p1] = rawPose(t); if (u >= 1 || r.s <= 0 || klipp && !HALLER(t)) { const [f, p] = tam([f1, p1]); return [renaOgon(BL, f, t), p]; }
  const [f0, p0] = rawPose(r.s - 0.001), [f, p] = tam([L.blanda(f0, f1, u), L.blandaPose(p0, p1, u)]); return [renaOgon(BL, f, t), p];
}

// ---- himlen: solen går ner bakom kullen före regnet och upp igen, regnbågen växer från vänster ----
const SOLY = U.SOLEN.position.z, BC = U.BAGEN[4].image, BX = BC.getContext('2d'), BK = Object.assign(document.createElement('canvas'), { width: BC.width, height: BC.height }); BK.getContext('2d').drawImage(BC, 0, 0); let bagU = -1;
const BAGE = [T('47', 0.9), T('47b', 0.1)];
function himlen(t, oppen) {
  const g = GRAK(t); U.GRA.material.opacity = g; U.GRA.visible = g > 0.003;
  U.SOLEN.position.z = SOLY - 0.75 * KL(t, [[T('06', 0.1), 0], [T('06', 1.7), 1], [T('45', 0.2), 1], [T('45', 1.7), 0]]); U.SOLEN.rotation.z = 0.03 * Math.sin(t * 0.9);
  U.MOLNEN.forEach(k => { k.m.position.x = k.x + 0.05 * Math.sin(t * 0.25 + k.i * 2); k.m.material.color.set('#FFFFFF').lerp(new THREE.Color('#B4BDC6'), g); });
  LJ.ljus.intensity = 2.2 - 0.75 * g; LJ.ljus.color.set('#FFE8CC').lerp(new THREE.Color('#DCE6EE'), g);
  const u = mjuk((t - BAGE[0]) / (BAGE[1] - BAGE[0])); U.RBAGE.visible = u > 0.001 && oppen;
  if (U.RBAGE.visible && u !== bagU) { bagU = u; const W = BC.width, H = BC.height; BX.clearRect(0, 0, W, H); BX.save(); if (u < 1) { BX.beginPath(); BX.moveTo(W / 2, H); BX.arc(W / 2, H, 1200, Math.PI, Math.PI * (1 + u)); BX.closePath(); BX.clip(); } BX.drawImage(BK, 0, 0); BX.restore(); U.RBAGE.material.map.needsUpdate = true; }
}
U.RBAGE.material.map = U.RBAGE.customDepthMaterial.map = U.BAGEN[4]; BAGE.push(s('47b'));
const iBage = (k, a) => U.RBAGE.localToWorld(v3((985 - (k + 0.5) * 98) / 1010 * 0.8 * Math.cos(a), -0.4 + (985 - (k + 0.5) * 98) / 1010 * 0.8 * Math.sin(a), 0.01));
const FARGT = RM.ORD.farg.map(x => MAL('49', 49) + x);

// ---- siffrorna i kojan ----
const TAL = (RM.ORD.tal ?? [0, 0.41, 1.4]).map(x => MAL('41', 41) + x);
function siffror(t) { let h = ''; R['41'].st.siffra.forEach(([n, q], i) => { const t0 = TAL[i], t1 = slut('41') - 0.35; if (t < t0 - 0.4 || t > t1 + 0.4) return; const p = v3(q[0], q[1] + 0.02, q[2]), [x, y] = skarm(p), [, y2] = skarm(p.clone().add(v3(0, 0.085, 0))); h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(n), tilt: [-5, 4, -3][i] }); }); return h; }

// ---- ett löv faller från trädet (rad 03) ----
const FALLOV = U.MARKLOV[0].clone(); FALLOV.castShadow = true; scen.add(FALLOV);
function fallov(t) { const u = (t - s('03') - 0.1) / 2.6; FALLOV.visible = u > 0 && u < 1; if (!FALLOV.visible) return; FALLOV.position.set(-0.98 + 0.09 * Math.sin(u * 8), Y + 0.5 - 0.49 * u, -0.2 + 0.25 * u); FALLOV.rotation.set(-0.3 - 1.27 * u * u, 0, 0.6 * Math.sin(u * 8) + 0.5); }

// ---- skärpan täcker alla djur i bild (076) ----
const BP = DOF.komp.passes.find(p => p.uniforms?.focus), BOKEH = BP.uniforms;
{ const m = BP.materialBokeh, rad_ = 'float factor = ( focus + viewZ );'; if (!m.fragmentShader.includes(rad_)) throw new Error('BokehShader har ändrats: zonen passar inte');
  BOKEH.zon = { value: 0 }; m.fragmentShader = 'uniform float zon;\n' + m.fragmentShader.replace(rad_, 'float factor = focus + viewZ; factor = sign( factor ) * max( 0.0, abs( factor ) - zon );'); m.needsUpdate = true; }
function skarpZon() {
  cam.updateMatrixWorld(); const bas = BOKEH.focus.value, fram = cam.getWorldDirection(v3()); let a = bas, b = bas;
  for (const [m, h] of [[rav, FH], [U.mus.m, MUSH], [U.ig.m, IGH]]) { if (!m.visible) continue; const p = m.position.clone().add(v3(0, h * 0.6, 0)), d = p.clone().sub(cam.position).dot(fram); if (d <= 0) continue;
    const q = p.project(cam), w = mjuk((1.15 - Math.max(Math.abs(q.x), Math.abs(q.y))) / 0.25); a = Math.min(a, lerp(bas, d, w)); b = Math.max(b, lerp(bas, d, w)); }
  BOKEH.focus.value = (a + b) / 2; BOKEH.zon.value = b > a ? (b - a) / 2 + 0.03 : 0;
}

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t); const e = 1 - mjuk((t - STANG - SLUTET.ner[0]) / 0.3), oppen = t < STANG + 1.0;
  for (const k of ORDNING) stall(k, FALL.e(k, t)); U.SKOG.slice(4, 8).forEach((k, i) => { k.m.rotation.z = 0.008 * Math.sin(t * 1.1 + i * 2); });
  himlen(t, oppen); fallov(t);
  const kj = t >= FYLLK[1] - 0.02; stall(U.koja, kj ? FALL.e(U.koja, t, 1) : 0); U.koja.m.visible = kj && e > 0.02; U.koja.m.scale.y = 1 + 0.03 * bump(T('40', 0.75), T('40', 1.2), t, 0.15) + 0.012 * Math.sin(t * 9) * bump(T('56', 0.2), T('56', 1.5), t);
  const vis = t >= s('04') && t < STANG + 1.0, g = pos(GR_, t); rav.visible = vis; rav.position.set(g[0], FIG.y, g[1]); vik(FIG, FALL.e(FIG, t, 1));
  let fp = null; if (vis) { fp = raven(t); L.rita(G, ...fp); await FIG.textur(t); }
  const mus = musen(t), ig = igelkotten(t); stallDjur(U.mus, mus, e); stallDjur(U.ig, ig, e);
  paraplyet(t, fp, e); lovet(t, mus, e);
  SKYDD = [...(vis ? [[g[0] - 0.16, g[0] + 0.2, g[1] - 0.04]] : []), ...(t >= s('10') && t < STALLT[1] ? [[HEM[0] - 0.4, HEM[0] + 0.12, HEM[1] - 0.07]] : t >= STALLT[1] ? [[STAR[0] - 0.25, STAR[0] + 0.25, STAR[1] - 0.05]] : []),
    ...(t >= s('33') ? [[KOJA[0] - 0.45, KOJA[0] + 0.45, KOJA[1] - 0.05]] : []), ...[mus, ig].filter(Boolean).map(o => [o.p[0] - 0.13, o.p[0] + 0.13, o.p[1] - 0.04]), ...(U.LOV.visible ? [[U.LOV.position.x - 0.12, U.LOV.position.x + 0.12, 0.3]] : [])];
  regnet(t); taket(t);
  scen.updateMatrixWorld(true); DOF.fokus(KAM.aktiv(t)); skarpZon();
  let ov = KR.rita(t) + siffror(t);
  for (const t0 of PASVANS) ov += landar(t, t0, SVANS(t)); for (const [t0, sida] of PAORON) ov += landar(t, t0, ORA(sida), 0.2);
  for (const [o, x, z] of DROPP6) ov += landar(t, s('06') + o, v3(x, Y, z), 0.45);
  if (t < s('25')) ov += stank(t, ...SKAK, v3(-0.78, Y + 0.08, 0.36), 18, 0.13); ov += stank(t, T('09', 2.65), T('09', 3.5), v3(HEM[0], Y + 0.28, HEM[1] + 0.02), 8, 0.12);
  if (t > s('51')) ov += stank(t, T('51', 0.15), T('51', 1.2), v3(UTE.rav[0] + 0.16, Y + 0.08, 0.46), 12, 0.09);
  for (const [t0, P, rr] of [[T('29', 0.2), [HEM[0] - 0.1, Y + 0.5, 0.26], 170], [T('57', 0.3), iBage(0, 2.0).toArray(), 90], [T('57', 0.8), iBage(0, 1.2).toArray(), 90]]) ov += glimt(t, t0, v3(...P), rr);
  FARGT.forEach((t0, k) => { for (const a of [2.1, 1.57, 1.05]) ov += glimt(t, t0 + 0.08 * (2.1 - a), iBage(k, a), 34, 4, 30); });
  $('ov').innerHTML = ov; DOF.komp.render();
}

// ---- kameran ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
const VY = { ...U.VY, slutvink: U.VY.slut, slut: () => [v3(-0.28, 2.75, 4.65), v3(0, 0.25, -0.1), 32] };
// shortsen i helskärm (bara ?short): vad som står mitt i den stående bilden, se sikte i uppslag.js. Klippen: avsnitt/gor-shorts-ur-srt.py
markUt(scen, 2.26 * BOK, 1.4 * BOK, ['#B99A45', '#CDB264', '#8F8A3A']);   // marken över bokens kant, bara i ?short
SHORT && U.MOLNEN.forEach(k => { k.m.position.z -= 0.16; });   // molnen lägre, så att regnmolnet är kvar när räven flyttas upp i bilden (bara i ?short)
const SIKTE = [[27.68, 0.49, 1.25, 0.08], [34.8, 0.49, 1.25, 0.08], [35.6, 0.45, 1, 0.12], [39.79, 0.45, 1, 0.12], [40.58, 0.525, 1.8, 0.12], [52.36, 0.525, 1.8, 0.12], [53.21, 0.53, 1.4, 0.08], [62.81, 0.53, 1.4, 0.08], [64.28, 0.5, 1.4, 0.08], [67.65, 0.485, 1.5, 0.08], [69.51, 0.42, 1.5, 0.08], [84.6, 0.2, 1.2], [86.78, 0.22, 1.25], [87.4, 0.27, 1.25], [87.92, 0.47, 1.25], [89.16, 0.5, 1.3], [90.4, 0.5, 1.55], [95.03, 0.5, 1.55], [95.94, 0.46, 1.6], [96.04, 0.5, 1.55, 0.05], [97.26, 0.52, 1.3, 0.08], [106.16, 0.52, 1.3, 0.08], [106.94, 0.575, 2.2, 0.05], [111.89, 0.575, 2.2, 0.05], [112.71, 0.44, 2, 0.05], [114.34, 0.44, 2, 0.05], [115.72, 0.485, 1.65, 0.05]];
const KAM = kamera(cam, VY, { fovGlid: true, sikte: SIKTE, blur: n => /nara|oron|lov|musen|igel|svans|ig2|mus2/.test(n) ? 0.005 : /halv|under|duk|koja-in|tak|slutvink/.test(n) ? 0.004 : 0.002 }), { vy, glid } = KAM;
const GLID = { '03': [0, 1.6], '05': [0, 1.2], '11': [0.6, 1.4], '22': [0, 0.9], '29': [0, 1.2], '30': [0, 1.0], '32': [0, 1.2], '40': [0, 1.0], '47': [0, 1.8], '49': [0, 1.0], '53': [0, 1.2] };
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy === 'slut' ? 'slutvink' : r.st.vy, pl = r.st.fig?.p ?? HEM, g = v3(pl[0], SIDA, pl[1]), key = namn + (VY[namn]?.length ? pl : '');
  if (r.id === '01') { KAM.oppning(r.s, T('02', 0.6), 'in'); forra = 'in'; continue; }
  if (r.id === '02') continue;
  if (r.id === '07') { vy(r.s, 'regn', g); forra = key; continue; }
  if (r.id === '42') { vy(r.s, 'koja', g); glid(MAL('42', 42) + RM.ORD.kojan, 1.5, 'koja-in', g); forra = 'koja-in'; continue; }
  if (r.id === '59') { KAM.slutet(r.s, U.insida); continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
}

// ---- ljudet: radernas ljud i animatikens styrka (Malin 1,0 där = 2,5 här). De med langd läggs som egna ljud ----
const EXTRA = RAD.flatMap(r => r.ljud.filter(l => l[3] && !l[0].startsWith('krita-ritar')).map(([fil, o, v, val]) => ({ t: r.s + o, fil: `assets/ljud/effekter/${fil}.m4a`, vol: 2.5 * v, ...val })));
starta({ ...RD, RAD: RAD.map(r => ({ ...r, ljud: r.ljud.filter(l => !l[3]) })) }, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: () => 1.75, matta: MATTA, RIT: KR.RIT, extra: EXTRA });
