// 012 Blå sången: det som ralsen/ och discot/ delar – tåget med vagnar, riggarna, rörelsehjälparna, kameran, molnet, sakerna.
// Allt räknas ur sångtiden s (samma s = samma bild). Måtten: ../scener/tunnelprov (godkänt 2026-12-01), räven sitter som bild 1.
const $ = id => document.getElementById(id), A = '/assets/', NS = 'http://www.w3.org/2000/svg';
const kl = (k, a = 0, b = 1) => Math.max(a, Math.min(b, k)), lerp = (a, b, k) => a + (b - a) * k;
const sm = k => (k = kl(k), k * k * (3 - 2 * k)), del = (a, b, t) => sm((t - a) / (b - a)), f1 = v => (+v).toFixed(2);
const bump = (a, b, t) => (t <= a || t >= b) ? 0 : Math.sin(Math.PI * (t - a) / (b - a));
const puls = (a, b, c, d, t) => del(a, b, t) * (1 - del(c, d, t));           // upp a–b, ner c–d
const mjukmin = (a, b, w) => { const k = kl(0.5 + (b - a) / (2 * w)); return lerp(b, a, k) - w * k * (1 - k); };
const mjukmax = (a, b, w) => -mjukmin(-a, -b, w);
const grupp = (p, h = '', id) => { const g = document.createElementNS(NS, 'g'); if (id) g.id = id; g.innerHTML = h; p.appendChild(g); return g; };
const BEAT = 0.5619, TAKT0 = 0.12; let NU = 0;   // NU = sångtiden nu: det som går i takt följer den, också när scenens egen tid s är omräknad
// Engelska versionen (index.html?en, render.mjs --en, 2026-12-05): The Blue Song, ../en/sang.m4a, orden i ../en/rader.txt. Scenerna är skrivna i den svenska
// sångtiden; KARTA_EN gör om engelsk sångtid E till svensk sångtid (styckvis linjärt, [E, svensk tid]). Samma E två gånger = klipp: bilden emellan hoppas över.
// Mellanspelet är 19 s på engelska (27 s på svenska): bärhistorien 07a–07d går lite fortare, 07e (de andra äter) hoppas över och 07f klipps in mot slutet.
// Dansdelen sjungs två gånger: andra varvet hoppar tillbaka till klapp och stamp, sedan vinka, och "Spin around" blir hoppen (figurer snurrar inte).
// ENU = engelska sångtiden nu; takten (FAS) följer den, så att gunget går i den engelska tagningens takt. Utan ?en är allt som förut.
const EN = new URLSearchParams(location.search).has('en'), BEAT_EN = 0.5573, TAKT0_EN = 0.29; let ENU = 0;
const KARTA_EN = [[0, 0], [6.05, 6.3], [6.85, 7.1], [6.85, 13.8], [8.25, 16.1], [10.4, 18.8], [11.35, 19.6], [12.65, 21.0], [15.0, 23.2], [17.15, 25.6], [18.45, 27.2], [21.0, 27.95], [22.2, 28.4],
  [23.1, 29.55], [24.0, 30.4], [27.3, 32.3], [31.0, 36.0], [31.0, 36.7], [35.8, 37.25], [37.8, 39.5], [39.3, 41.2], [40.75, 41.75], [46.4, 43.6], [47.0, 44.2], [48.1, 45.3],
  [49.7, 46.0], [49.7, 46.2], [55.3, 46.5], [56.9, 48.1], [61.8, 52.8], [64.15, 54.5], [66.3, 57.5], [70.4, 59.7], [71.35, 60.1], [72.25, 61.2], [73.15, 62.1], [76.45, 63.5], [78.3, 65.1],
  [92.4, 80.6], [92.4, 87.4], [93.2, 88.2], [93.9, 88.9],
  // discot: rörelserna på orden (klapp, stamp, tittut, hopp, vinka), andra varvet, samlingens märken, tungan
  [96.9, 92.1], [97.3, 92.66], [97.95, 93.25], [98.45, 93.55], [98.6, 94.1], [99.2, 94.9], [99.5, 95.5], [99.75, 95.8], [100.3, 96.25], [102.1, 98.0], [103.2, 100.5], [104.2, 101.4],
  [105.0, 101.95], [105.3, 102.4], [105.7, 102.8], [106.3, 104.5], [106.8, 104.85], [107.1, 105.3], [108.1, 107.0], [109.5, 109.5], [111.0, 110.4], [112.2, 110.95], [112.8, 111.45],
  [112.95, 111.6], [112.95, 91.7], [113.2, 92.1], [113.6, 92.66], [114.85, 93.25], [115.25, 93.55], [115.9, 94.1], [116.9, 94.9], [117.35, 95.5], [117.85, 95.8], [117.95, 96.0],
  [117.95, 102.65], [118.1, 102.8], [119.1, 104.5], [119.45, 104.85], [119.6, 104.95], [119.6, 110.2], [119.8, 110.4], [120.9, 110.95], [121.45, 111.45],
  [122.0, 112.2], [124.15, 113.3], [126.4, 114.3], [129.3, 115.6], [131.1, 116.45],
  // slutet: sista refrängen, choo-choo, hej då, tåget kör hem (13f hoppas över), irisen; slutet tar slut 1,6 s före sångens slut (2:50,4)
  [132.2, 118.2], [135.1, 120.3], [137.45, 122.2], [139.55, 124.7], [140.85, 126.0], [143.4, 126.95], [144.6, 127.3], [145.4, 128.45], [146.25, 129.3], [149.6, 131.0], [151.5, 133.6],
  [151.5, 136.6], [151.9, 137.4], [154.0, 137.95], [155.7, 138.7], [158.8, 141.7], [160.8, 143.0], [162.3, 143.9], [165.0, 146.6], [165.0, 149.4], [168.8, 153.2]];
const enTillSv = e => { const K = KARTA_EN, i = K.findLastIndex(p => p[0] <= e); if (i < 0) return e - K[0][0] + K[0][1]; if (i === K.length - 1) return e - K[i][0] + K[i][1];
  const [a, A] = K[i], [b, B] = K[i + 1]; return A + (B - A) * (e - a) / (b - a); };
const svTillEn = (t, klipp = false) => { const K = KARTA_EN; if (t <= K[0][1]) return t - K[0][1] + K[0][0];
  for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t >= A && t <= B) return b === a ? (klipp ? null : a) : a + (b - a) * (t - A) / (B - A); }
  return t - K.at(-1)[1] + K.at(-1)[0]; };
const FAS = (s = NU) => EN ? (ENU + s - NU - TAKT0_EN) / BEAT_EN : (s - TAKT0) / BEAT;   // slag nr (s = en tid nära NU, t.ex. NU minus en eftersläpning)
// scenens längd och sångbit: sv [T0, T1] i svensk sångtid; på engelska samma bild i engelsk sångtid. Effekternas t (sekunder in i scenen) görs om; de i ett klipp faller bort.
function scenTid(T0, T1, ljud = []) { if (!EN) { window.DURATION = T1 - T0; window.SANG = [T0, T1]; window.LJUD = ljud; return; }
  const e0 = svTillEn(T0), e1 = svTillEn(T1); window.DURATION = e1 - e0; window.SANG = [e0, e1];
  window.LJUD = ljud.map(c => ({ ...c, t: svTillEn(T0 + c.t, true) })).filter(c => c.t != null).map(c => ({ ...c, t: c.t - e0 })); }
const sattNu = (t, T0, T1) => { if (EN) { ENU = svTillEn(T0) + t; NU = enTillSv(ENU); } else NU = T0 + t; return NU = Math.max(T0, Math.min(NU, T1)); };   // max: avrundning i kartan får inte hamna före scenens första bild
const RALS = 897, LS = 0.6, FS = 0.476, TY = RALS - 845 * LS;     // TY: vagnsrutans överkant i världen
const TG = A + 'rekvisita/taget-blatt/cut/', HJ = { lok: [[286.9, 743.9], [522.5, 744.2], [761.6, 744]], vagn: [[286.9, 744], [761.7, 744.1]] }, HR = 102;
const VX = (103.5 - 933.5 + 34) * LS;
const im = f => `<image href="${TG}${f}.png" width="1024" height="1024"/>`;
const NAV = [0, 1, 2, 3, 4].map(i => `<circle cx="${f1(24 * Math.cos(i * 1.2566))}" cy="${f1(24 * Math.sin(i * 1.2566))}" r="5" fill="#8E8E8A"/>`).join('') + '<circle r="9" fill="#9C9C98"/>';
const navar = n => HJ[n].map(([x, y], i) => `<g class="hjul" data-x="${x}" data-y="${y}">${im(`${n}-hjul-${i}`)}<g transform="translate(${x} ${y})">${NAV}</g></g>`).join('');

// tåget: lok + n vagnar, vagnarnas innehåll ligger i .inne (mellan bak- och framlagret, i vagnens ruta)
function byggTag(p, n) {
  const t = { skugga: grupp(p, `<ellipse ry="10" fill="#3f5a22" opacity="0.18"/>`).firstChild, v: [] };
  for (let i = n; i >= 1; i--) { const g = grupp(p, `${im('vagn-bak')}<g class="inne"></g>${im('vagn-fram')}${navar('vagn')}`); t.v[i] = { g, inne: g.querySelector('.inne'), dx: VX * i, fas: 0.35 * i }; }
  const g = grupp(p, `${im('lok-tak-bak')}<g clip-path="url(#karet)"><g class="inne"></g></g>${im('lok-tak-fram')}${navar('lok')}`);
  t.v[0] = { g, inne: g.querySelector('.inne'), dx: 0, fas: 0 };
  return t;
}
const gupp = (s, fas = 0) => 1.6 * Math.pow(Math.abs(Math.sin(Math.PI * (FAS() + fas))), 4);
function stallTag(t, x, s, rull, antal = t.v.length - 1, extra = () => 0) {   // rull 0–1, extra(i) = hopp över en skarv (px)
  t.v.forEach((d, i) => { d.g.style.display = i > antal ? 'none' : '';
    if (i > antal) return;
    const e = extra(i), [a, b] = Array.isArray(e) ? e : [e, e];   // lyft vid bakre och främre hjulet: vagnen lutar mellan dem
    const pu = rull * Math.sin(2 * Math.PI * (FAS() - d.fas));   // pulsen: ett andetag per slag, vagnarna följer efter loket en i taget
    d.g.setAttribute('transform', `translate(${f1(x + d.dx)} ${f1(TY - rull * gupp(s, d.fas) - (a + b) / 2)}) scale(${LS}) rotate(${f1(Math.atan((a - b) / (475 * LS)) * 57.2958)} 524 744) translate(524 845) scale(${(1 - 0.004 * pu).toFixed(4)} ${(1 + 0.008 * pu).toFixed(4)}) translate(-524 -845)`);
    for (const h of d.g.querySelectorAll('.hjul')) h.setAttribute('transform', `rotate(${f1((x + 9000) / (HR * LS) * 57.2958 % 360)} ${h.dataset.x} ${h.dataset.y})`); });
  t.skugga.setAttribute('rx', 270 - antal * VX / 2); t.skugga.setAttribute('cx', f1(x + 310 + antal * VX / 2)); t.skugga.setAttribute('cy', RALS + 6);
}

// --- riggarna --------------------------------------------------------------------------------------------------------------------
const RIGG = {}, RIGGAR = { rav: 'raven-rut', tilda: 'tvattbjornen-tilda', pim: 'pandan-pim' };
const laddaRiggar = async () => { for (const [k, m] of Object.entries(RIGGAR)) RIGG[k] = await v2rigg(m); };
function ny(namn, p) {           // en figur: .stall(x, y, skala) och .rita(s, f, pose, ben)
  const L = RIGG[namn], g = L.figur(512, L.FOTTER, 1, p), blink = skapaBlinka({ rav: 18, tilda: 7, pim: 31 }[namn]);
  window.kant?.lagg(g.querySelector('.figuren'));
  return { L, g, vis: on => { g.style.display = on ? '' : 'none'; },
    stall: (x, y, k) => g.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(4)}) translate(-512 ${-L.FOTTER})`),
    rita: (s, f, pose, ben = true, skugga = ben) => { 
      // rävens ledsna öron: bilden är rakt avskuren vid roten, så örat vrids lite och glider ner längs huvudet i stället (roten stannar bakom)
      const o = namn === 'rav' && f.oron ? Math.max(0, f.oron[0] - 8) : 0;
      L.rita(g, blink(o ? { ...f, oron: [8, 8] } : f, s), pose);
      if (o) [['.ear-l', -1], ['.ear-r', 1]].forEach(([q, d]) => g.querySelectorAll(q).forEach(e => e.setAttribute('transform', `rotate(${f1(0.8 * d * o)} 512 470) translate(${f1(-d * 1.3 * o)} ${f1(0.9 * o)}) ${e.getAttribute('transform') || ''}`)));
      g.querySelectorAll('.leg-l, .leg-r, .skugga').forEach(e => (e.matches('.skugga') ? skugga : ben) ? e.removeAttribute('display') : e.setAttribute('display', 'none'));
      const t = g.querySelector('.tunga2'); if (t) { t.setAttribute('fill', '#3E7BDE'); t.setAttribute('stroke', '#27529e'); } } };
}
const ans = (L, a, b, k) => { k = kl(k); const f = L.blanda(a, b, k), o = L.blanda(a, b, sm((k - 0.4) / 0.2)); const q = [a, b].includes('jatteglad') && ![a, b].includes('skrattar') && ![a, b].includes('fnissig') ? blundar(L) : 1;
  return { ...f, glad: o.glad.map(g => g * q), lock: o.lock, armar: [0, 0] }; };
// jätteglad blundar bara en kort stund per åtta slag, annars öppna ögon och stor mun (Sanna 2026-12-01: "less closed eyes"); figurerna blundar inte samtidigt
const blundar = L => { const c = (((FAS() + 3 * Object.values(RIGG).indexOf(L)) % 8) + 8) % 8; return del(5.2, 5.5, c) * (1 - del(6.9, 7.2, c)); };
const TUNGA = k => k <= 0.02 ? {} : { mun: [20, 14 * k, 1, 456], streck: 0, tungan: [1.35 * k, 0, 0] };
// sittande liv i takt (lk-figur 3c, dämpat): tyngden på slaget, huvud och svans senare
function liv(s, k = 1) { const x = FAS() / 2, g = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), e = Math.cos(Math.PI * (x - 0.22)), ee = Math.cos(Math.PI * (x - 0.4)), n = (1 + Math.cos(2 * Math.PI * x)) / 2;
  return { x: 8 * g * k, luta: 1.1 * g * k, boj: 2.8 * g * k, strack: (0.012 - 0.03 * n) * k, bred: 0.015 * n * k, rikt: 0.1 * e * k, upp: 0.1 * (0.5 - n) * k, svans: 7 * ee * k, oron: [5 * ee * k, -5 * ee * k], arm: 5 * ee * k }; }
// stående dans (lk-figur 3c: 36 px, 4°, sjunker på slaget)
function dans(s, k = 1) { const x = FAS() / 2, g = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), e = Math.cos(Math.PI * (x - 0.22)), ee = Math.cos(Math.PI * (x - 0.4)), n = (1 + Math.cos(4 * Math.PI * x)) / 2;
  return { x: 32 * g * k, luta: 1.6 * g * k, boj: 3 * g * k, strack: -0.026 * n * k, bred: 0.017 * n * k, rikt: 0.1 * e * k, svans: 7 * ee * k, upp: 0.12 * (0.5 - n) * k, oron: [5 * ee * k, -5 * ee * k], arm: 6 * ee * k }; }
// skottets pose o + gunget l. Bara lediga armar (nära vilan) svajar med, mjukt avtagande upp till 22°: en arm som vinkar eller jublar rörs inte
const pos = (L, o, l) => { const r = { armar: [8, 8], ...o }, { arm = 0, ...g } = l;
  for (const k of Object.keys(g)) r[k] = Array.isArray(g[k]) ? g[k].map((v, i) => v + (r[k]?.[i] ?? L.POSE0[k]?.[i] ?? 0)) : (r[k] || 0) + g[k];
  r.armar = r.armar.map((v, i) => v + arm * (i ? -1 : 1) * (1 - kl((v - 12) / 10))); return { ...L.POSE0, ...r }; };

// --- sakerna ------------------------------------------------------------------------------------------------------------------------
const bar = (x, y, r = 22) => `<g transform="translate(${f1(x)} ${f1(y)})"><circle r="${f1(r * 1.16)}" fill="#FFFDF6"/><circle r="${f1(r)}" fill="#3F5FA8"/><path d="M${f1(-r * .35)} ${f1(-r * .7)} L0 ${f1(-r * .45)} L${f1(r * .35)} ${f1(-r * .7)}" fill="none" stroke="#2A4178" stroke-width="${f1(r * .22)}" stroke-linecap="round"/><circle cx="${f1(-r * .38)}" cy="${f1(-r * .2)}" r="${f1(r * .22)}" fill="#fff" opacity=".75"/></g>`;
const fagel = (x, y, w, o = {}, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(w / 800).toFixed(4)}) translate(-400 -689)">${fagelSvg('bla', o)}</g>`;
const strumpa = (x, y, h, v = 0, n = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${(h / 705).toFixed(4)}) translate(-190 -350)"><image href="${A}rekvisita/strumpor-bla/cut/strumpa-bla-${n + 1}.png" width="${[485, 482][n]}" height="${[697, 713][n]}"/></g>`;
const stjarna = (x, y, r) => r < 0.5 ? '' : `<path d="M${f1(x)} ${f1(y - r)}Q${f1(x + r * .15)} ${f1(y - r * .15)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .15)} ${f1(y + r * .15)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .15)} ${f1(y + r * .15)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .15)} ${f1(y - r * .15)} ${f1(x)} ${f1(y - r)}Z" fill="#FFF6D8" stroke="#F2C94C" stroke-width="3"/>`;
const puff = (x, y, r, o) => { const c = (k, d) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + d)}"/><circle cx="${f1(x + r * .75)}" cy="${f1(y + r * .25)}" r="${f1(r * .72 + d)}"/><circle cx="${f1(x - r * .7)}" cy="${f1(y + r * .3)}" r="${f1(r * .6 + d)}"/>`; return o < 0.01 ? '' : `<g opacity="${f1(o)}"><g fill="#E9DFC8">${c(1, 3)}</g><g fill="#fff">${c(1, 0)}</g></g>`; };
// en båge: från (x0,y0) till (x1,y1) med toppen h px över den högsta änden
const bage = (u, x0, y0, x1, y1, h) => { u = kl(u); const top = Math.min(y0, y1) - h, a = Math.sqrt(y0 - top), b = Math.sqrt(y1 - top), v = u * (a + b) - a; return [lerp(x0, x1, u), top + v * v]; };
// molnpassagen (007 v2:s putsade kritmoln, Sanna 2026-11-09): moln i olika storlek och två toner med mjuk skugga glider in från sidorna, guppar lite på vägen,
// täcker bilden helt en kort stund och delar sig från mitten som en ridå. k 0 = öppet, 1 = helt täckt; ut = öppnar. Samma bild vid k = 1 i båda scenerna.
const MOLNBILD = '/avsnitt/007-bruna-ladbilen/film/moln/moln.png', MOLNKLAR = Object.assign(new Image(), { src: MOLNBILD });
const MOLN = [[-1, 150, 120, 1.15], [1, 560, 80, 0.95], [-1, 380, 320, 1.2], [1, 980, 290, 1.1], [-1, 240, 540, 1.05], [1, 780, 560, 1.25], [-1, 620, 740, 1.1], [1, 1180, 720, 1.2], [1, 1250, 110, 1.05], [-1, 60, 700, 1], [1, 1300, 450, 1.15], [-1, 700, 420, 0.95], [-1, 980, 40, 0.9], [1, 420, 660, 0.9]];
function moln(k, ut) { if (k < 0.005) return ''; k = kl(k / 0.9);
  return `<g transform="scale(${1920 / 1376})"><rect x="-30" y="-30" width="1440" height="830" fill="#EDF4FE" opacity="${f1(sm((k - 0.8) / 0.2))}"/>` + MOLN.map(([fran, x, y, sk], i) => { const q = sm(k * 1.3 - i * 0.022), sida = ut ? (x < 688 ? -1 : 1) : fran, w = 450 * sk;
    return `<image href="${MOLNBILD}" x="${f1(lerp(sida < 0 ? -2 * w - 100 : 1476, x - w, q) + Math.sin(i * 2.3) * 10)}" y="${f1(y - 163 * sk - (i % 2 ? 14 : -14) * Math.sin(Math.PI * q))}" width="${900 * sk}" height="${326 * sk}" filter="url(#moln${i % 3 ? 'F' : 'B'})"/>`; }).join('') + '</g>'; }
function kamera(z, cx, cy) { $('kamera').setAttribute('transform', `translate(${f1(960 - cx * z)} ${f1(540 - cy * z)}) scale(${z.toFixed(4)})`);
  $('fjarran')?.setAttribute('transform', `translate(${f1(cx * (1 - DJUP))} 0)`);   // himlen och kullarna glider långsammare än spåret
  $('flytt').setAttribute('scale', (2.5 / z).toFixed(3)); }
const DJUP = 0.45;
const boil = s => $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1);
const DEFS = `<filter id="boil" filterUnits="userSpaceOnUse" x="-4000" y="-400" width="11000" height="2000"><feTurbulence id="brus" type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="1"/><feDisplacementMap id="flytt" in="SourceGraphic" scale="2.5"/></filter>
<filter id="vax" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="8"/></filter>
<clipPath id="karet"><rect x="-400" y="-900" width="1900" height="1625"/></clipPath>
<filter id="molnF" x="-10%" y="-25%" width="120%" height="160%"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#1f56a8" flood-opacity="0.24"/></filter>
<filter id="molnB" x="-10%" y="-25%" width="120%" height="160%"><feColorMatrix type="matrix" values="0 0 0 0 0.84  0 0 0 0 0.91  0 0 0 0 0.99  0 0 0 1 0"/><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#1f56a8" flood-opacity="0.16"/></filter>`;
document.querySelector('defs').innerHTML = DEFS;
const bilderKlara = () => Promise.all([MOLNKLAR.decode(), ...[...document.querySelectorAll('image')].map(async e => { for (let i = 0; i < 5; i++) { try { await e.decode(); return; } catch { const h = e.getAttribute('href'); e.setAttribute('href', ''); await new Promise(r => setTimeout(r, 300)); e.setAttribute('href', h); } } throw new Error('bilden laddades inte: ' + e.getAttribute('href')); })]);
// kritsvep.js (006) behöver de här
window.kit = { el: (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.appendChild(e); return e; }, lerp, clamp: kl,
  inUt: k => (k = kl(k), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), del: (a, b, t) => kl((t - a) / (b - a)), lager: { overst: $('svep') } };
// kritirisen, samma som prenumerera-kortets: svart utanför, krämvit vinglig ring. r ≥ 1400 = öppet
function kritiris(r, cx, cy, t) { if (r >= 1400) return '';
  const ring = 'M' + Array.from({ length: 145 }, (_, j) => { const a = j / 144 * 2 * Math.PI, rr = r * (1 + 0.07 * Math.sin(9 * a + t * 0.8)); return `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; }).join('L') + 'Z';
  return `<path d="M-50 -50H1970V1130H-50Z ${r > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>${r > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, r / 4)}" stroke-linejoin="round"/>` : ''}`; }
