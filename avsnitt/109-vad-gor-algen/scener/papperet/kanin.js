// 109 Vad gör älgen?, grind 6: kaninens lager. Körs inne i assets/karaktarer/kaninen-kanel/premium/uttryck.html (läggs in av index.html),
// ovanpå älgens lager med samma kamera. Här finns kaninen (rad 25s–38), den röda spaden i tassen, sandkornen och sandhögarna
// (högarna ligger framför både kaninens och älgens fötter, därför här). Tiderna ur rader.json, platserna ur parent.S.
{
const S = parent.S, RADER = parent.RADER, $ = s => document.querySelector(s), svg = $('svg'), FIGURER = $('#figurer'), MARK = 900, SANDY = parent.SANDY, HOGY = SANDY + 43;   // högarnas underkant: strax framför fötterna
const e = (x, a, b) => mjuk(kl(0, 1, (x - a) / (b - a))), stund = (x, a, b, d = 0.3) => e(x, a, a + d) * (1 - e(x, b - d, b));
const rad = id => RADER.find(r => r.id === id), T0 = id => rad(id).t, D = id => rad(id).d;
window.stilla = true;
document.documentElement.style.background = 'transparent'; document.body.style.cssText = 'margin:0;background:transparent;display:block;overflow:hidden';
svg.style.cssText = 'display:block;width:100vw;height:100vh';
svg.querySelector(':scope > rect').remove(); $('#etiketter').remove(); FIGURER.innerHTML = ''; $('#scen').innerHTML = ''; $('#forgrund').innerHTML = '';

const fig = figur(960, 1000, 0.7), LADAN = [S.sand + 180, SANDY], BREDVID = [S.sand + 1890, MARK];   // i sandlådan · bredvid den (hoppen)
fig.querySelector('.kropp').parentNode.insertAdjacentHTML('beforeend', '<image class="egen" href="/assets/rekvisita/spade-rod/cut/spade-rod-tunn.png" width="1024" height="1024"/>');
const SPADE = fig.querySelector('.egen'), HOG = '/avsnitt/103-vad-gor-djuren-i-boken/fframes/media/sandhog.png', hog = (id, x, w) => `<image id="${id}" href="${HOG}" x="${x - w / 2}" y="${HOGY - w * 0.24}" width="${w}" height="${w * 0.24}"/>`;
$('#forgrund').innerHTML = `${hog('hog1', S.sand + 210, 520)}${hog('hog2', S.sand - 385, 620)}<g id="korn"></g>`;

// line boil som älgens sida: 2,5 px i bild (delat med kamerazoomen), ny brusbild 6 gånger/s
const BOIL = $('#boil feDisplacementMap'), boil = (t, z) => { BOIL.setAttribute('scale', 2.5 / z); $('#brus').setAttribute('seed', Math.floor(t * 6) % 50 + 1); };

// ---- byggstenar ----
const star = (u = 'glad', pose = 'neutral', mer = {}, fm = {}) => [{ ...blanda('neutral', u, 1), ...fm }, { ...blandaPose('neutral', pose, 1), ...mer }];
const bl = (A, B, k) => k <= 0 ? A : k >= 1 ? B : [blanda(A[0], B[0], k), blandaPose(A[1], B[1], k)];
const lev = ([f, p], t) => { [f, p] = vila(f, p, t); return [blinka(f, t), p]; };
const MOT = (u = 'glad') => star(u, 'neutral', { rikt: -0.4 }, { titt: [-8, 0] });   // tittar på älgen (till vänster)
// gräver (1,3 s per tag): bladet nere i högen, lyfter och kastar, sandkornen flyger. k 0–1 hur mycket den gräver (0 = spaden står i sanden)
const G0 = T0('25s'), fas = t => ((t - G0) / 1.3 % 1 + 1) % 1;
const grav = (t, u = 'glad', k = 1, fm = {}) => { const c = fas(t), a = e(c, 0.35, 0.55) * (1 - e(c, 0.7, 1)) * k;
  return { fp: [{ ...blanda('neutral', u, 1), ...fm }, { ...blandaPose('neutral', 'huka', 0.5), strack: -0.04 - 0.02 * puls(c, 0, 0.3) * k + 0.015 * a }], sp: [mix(-24, 2, a), mix(-8, -28, a)], korn: k > 0.5 ? (c - 0.5) / 0.4 : -1 }; };
const iLadan = o => ({ pos: LADAN, ...o }), bredvid = (fp, o = {}) => ({ pos: BREDVID, fp, ...o });
const hopp = s => { const [a, b] = parent.HOPP37, tau = s < (a + b) / 2 + 0.5 ? a : b, [f, p] = ROR.hoppa(kl(0, 1.65, 0.35 + s - tau)); return [{ ...f, armar: NEUTRAL.armar }, p]; };   // hukar, 1 s i luften, landar

// ---- raderna ---- (s sekunder in i raden, d radens längd, t filmens tid)
const A = {
  '25s': (s, d, t) => iLadan(grav(t)),
  '26': (s, d, t) => { const k = 1 - e(s, 1.6, 1.9), g = grav(t, 'glad', k), v = ARMROR.inUt(s - 2.6, 1.8, 0.35);   // slutar gräva, ser älgen, vinkar med den fria tassen
    let fp = bl(g.fp, [blinka({ ...blanda('neutral', 'jatteglad', 1), titt: [-8, 0] }, t), { ...g.fp[1], rikt: -0.35, oron: [-6, -6] }], e(s, 1.9, 2.05));
    if (v > 0) fp = ARMROR.vinka(fp[0], fp[1], s - 2.6, v, { hand: 0 }); return iLadan({ ...g, fp }); },
  '27': (s, d, t) => iLadan(grav(t)),
  '28': (s, d, t) => { const g = grav(t, 'nyfiken'), k = e(s, 0, 0.3); return iLadan({ fp: g.fp, sp: [mix(g.sp[0], 18, k), mix(g.sp[1], -40, k)], korn: k > 0.2 ? -1 : g.korn }); },   // stannar med spaden i luften
  '29': (s, d, t) => { if (s >= 2.17) return iLadan(grav(t, 'jatteglad'));   // ruskar på öronen (nej); klipp ut: gräver vidare
    const k = e(s, 0, 0.3), g = grav(t, 'nyfiken', 0), [f, p] = skakaHuvud(g.fp[0], g.fp[1], s - 0.1, 1.2, 2), r = Math.sin(2 * Math.PI * 1.67 * (s - 0.1)) * stund(s, 0.1, 1.3, 0.2);
    return iLadan({ fp: [f, { ...p, oron: [p.oron[0] + 8 + 16 * r, p.oron[1] + 8 - 16 * r] }], sp: [mix(18, -20, k), mix(-40, -10, k)] }); },
  '30': (s, d, t) => iLadan(grav(t)),
  '31': (s, d, t) => iLadan(grav(t)),
  '32': (s, d, t) => { const g = grav(t, 'glad', 0); return iLadan({ ...g, fp: lev([{ ...g.fp[0], titt: [-9, 0] }, { ...g.fp[1], rikt: -0.3 }], t) }); },   // tittar på älgen som gräver
  '33': (s, d, t) => iLadan(grav(t)),
  '33s': (s, d, t) => { const g = grav(t, 'glad', 1 - e(s, 0, 0.3)), k = e(s, 0.25, 0.4); return iLadan({ ...g, fp: [{ ...blanda(g.fp[0], 'jatteglad', k), titt: [-9 * e(s, 0.1, 0.35), 0] }, { ...g.fp[1], rikt: -0.3 * k }] }); },   // de tittar på varandra
  '34': (s, d, t) => bredvid(lev(MOT(), t)),
  '35': (s, d, t) => bredvid(bl(lev(MOT(), t), MOT('jatteglad'), stund(s, 1.0, 2.6, 0.15))),
  '36': (s, d, t) => bredvid(lev(MOT(), t)),
  '37': s => bredvid(hopp(s)),
  '38': (s, d, t) => { const [f, p] = lev(MOT(), t), k = ARMROR.inUt(s - 0.5, 2.3, 0.35); return bredvid(ARMROR.vinka(f, p, s - 0.5, k, { hand: 0 })); },   // vinkar hej då med tassen närmast älgen
};
const H1 = T0('32') + 0.68 * D('32'), H2 = T0('33') + 0.68 * D('33');   // älgen tippar spaden: dess hög växer
const kornL = k => k > 0 && k < 1 ? Array.from({ length: 9 }, (_, i) => { const a = -0.3 - i * 0.28, r = 95 * (0.5 + ((i * 0.618) % 1) * 0.7) * (0.35 + 0.65 * k);
  return [+(S.sand + 410 + Math.cos(a) * r * 1.3).toFixed(1), +(SANDY - 115 + Math.sin(a) * r + 120 * k * k).toFixed(1), 7 + (i % 3) * 3, +(1 - k * k * k).toFixed(2)]; }) : [];   // [x, y, r, täckning]
const korn = k => kornL(k).map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E8C77E" stroke="#FFFDF6" stroke-width="2" opacity="${o}"/>`).join('');
let kornNu = [];
window.bild = (t, k) => { let i = RADER.length - 1; while (RADER[i].t > t + 1e-9) i--; const r = RADER[i], fn = A[r.id], st = fn && fn(t - r.t, r.d, t), B = 960 / k.z;
  fig.setAttribute('display', st ? 'inline' : 'none'); kornNu = st ? kornL(st.korn ?? -1) : []; $('#korn').innerHTML = st ? korn(st.korn ?? -1) : '';
  if (st) { let [f, p] = st.fp; SPADE.setAttribute('display', st.sp ? 'inline' : 'none');
    if (st.sp) { const [h, rot] = st.sp; [f, p] = ARMROR.satt(f, p, 1, h); const [x, y] = ARMROR.tass('r', h); SPADE.setAttribute('transform', `translate(${x + 6} ${y + 4}) rotate(${rot}) scale(0.36) translate(-512 -150)`); }
    FIGURER.setAttribute('transform', `translate(${st.pos[0]} ${st.pos[1]}) translate(-960 -1000)`); p = liv(f, p, t); fig.ansikte = f; fig.pose = p; rita(fig, f, p); }
  const h2 = 0.6 * e(t, H1, H1 + 0.3) + 0.4 * e(t, H2, H2 + 0.3), hx = S.sand - 385;   // älgens hög: syns från första kastet och ligger kvar
  $('#hog2').setAttribute('display', h2 > 0 ? 'inline' : 'none'); $('#hog2').setAttribute('transform', `translate(${hx} ${HOGY}) scale(${h2.toFixed(3)}) translate(${-hx} ${-HOGY})`);
  svg.setAttribute('viewBox', `${(k.x - B).toFixed(2)} ${(k.y - 540 / k.z).toFixed(2)} ${(2 * B).toFixed(2)} ${(1080 / k.z).toFixed(2)}`); boil(t, k.z); };
// det fframes behöver för en bildruta: kaninen som den ritades, spaden i tassen, sandkornen och älgens hög
window.data = (t, k) => { window.bild(t, k); const syns = fig.getAttribute('display') !== 'none';
  return { syns, f: syns ? fig.ansikte : null, p: syns ? fig.pose : null, plats: syns ? FIGURER.getAttribute('transform') : null, tr: fig.getAttribute('transform'),
    spade: syns && SPADE.getAttribute('display') !== 'none' ? SPADE.getAttribute('transform') : null, korn: kornNu, hog2: $('#hog2').getAttribute('display') !== 'none' ? $('#hog2').getAttribute('transform') : null, boil: [+BOIL.getAttribute('scale'), +$('#brus').getAttribute('seed')] }; };
window.VARLD = { hog1: ['x', 'y', 'width', 'height'].map(k => +$('#hog1').getAttribute(k)), hog2: ['x', 'y', 'width', 'height'].map(k => +$('#hog2').getAttribute(k)) };
}
