// 071 Silversången: det som scenerna delar – hjälparna, takten, riggarna, silverraketen med katten i fönstret, remsan (refrängens
// himmel), kameran, molnen och glansen. Kopierat och omskrivet från 012:s varld.js. Allt räknas ur sångtiden (NU).
const $ = id => document.getElementById(id), A = '/assets/', NS = 'http://www.w3.org/2000/svg';
const kl = (k, a = 0, b = 1) => Math.max(a, Math.min(b, k)), lerp = (a, b, k) => a + (b - a) * k;
const sm = k => (k = kl(k), k * k * (3 - 2 * k)), del = (a, b, t) => sm((t - a) / (b - a)), f1 = v => (+v).toFixed(2);
const bump = (a, b, t) => (t <= a || t >= b) ? 0 : Math.sin(Math.PI * (t - a) / (b - a));
const puls = (a, b, c, d, t) => del(a, b, t) * (1 - del(c, d, t));           // upp a–b, ner c–d
const slump = x => { const v = Math.sin(x * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const grupp = (p, h = '', id) => { const g = document.createElementNS(NS, 'g'); if (id) g.id = id; g.innerHTML = h; p.appendChild(g); return g; };
// takten ur librosa (../rader.txt): ca 108 bpm; de första 60 s ligger slagen på 2,206 + n × 0,5555
const BEAT = 0.5555, TAKT0 = 0.539; let NU = 0;

// --- riggarna (v2, ur figurens uttryck.html) ------------------------------------------------------------------------------------
const RIGG = {}, RIGGAR = { katt: 'katten-kaj', hund: 'hunden-hugo', uggla: 'ugglan-ulla' };   // ugglan: premium/uttryck.html (låst, ✅)
const laddaRiggar = async (namn = Object.keys(RIGGAR)) => { for (const k of namn) RIGG[k] = await v2rigg(RIGGAR[k]); };
// kattens svans i kod (Sanna 2026-12-03 "polish cat tail, looks odd. look at cat åker buss"): som 047:s kodsvans (SVANS34 i
// avsnitt/047-katten-aker-buss/scener/resan/kaj34.js), spegelvänd till den här riggens högra sida: en jämn S-båge upp bredvid kroppen med
// rund gräddvit spets, i stället för urklippet med den knöliga kroken och den raka roten. Roten börjar inne bakom kroppen (svansen ligger
// bakom .kropp), vridpunkten (758, 730) är densamma, så kattSvans och riggens svansvift fungerar som förut. kant.js lägger den vita kanten.
// Omgjord (Sanna 2026-12-03 "tail still needs work"): tunnare (30), roten ut ur kroppens nedre högra sida och en mjuk båge upp till ögonhöjd
// som 047:s, ett mjukt ljusare mittstråk som kroppens glans (kritkorn blev randigt), lite längre ut så att armen inte korsar den, och en mindre gräddvit spets som böjer sig ut.
// Tjockare igen (Sanna 2026-12-03 12:28 "cat tail looks a bit thin", "polish again, look at katt åker buss"): 48 i stället för 30, som 047:s svans i förhållande
// till kroppen, och en större gräddvit spets som kröker sig ut och ner som en krok (047).
const KATT_SVANS = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <path d="M600 772 L688 774 C772 778 850 756 880 708 C908 662 902 606 888 566 C874 526 876 486 902 462 C924 442 956 444 974 466" fill="none" stroke="#2b2622" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M700 770 C776 772 846 750 872 706 C898 662 892 610 879 570" fill="none" stroke="#3f3732" stroke-width="18" stroke-linecap="round" opacity="0.3"/>
  <path d="M896 470 C914 448 948 444 968 462 C980 473 986 488 986 504" fill="none" stroke="#efe8dc" stroke-width="50" stroke-linecap="round"/></svg>`);
function ny(namn, p, { kant = true } = {}) {   // en figur: .stall(x, y, skala) och .rita(f, pose, ben)
  const L = RIGG[namn], g = L.figur(512, L.FOTTER, 1, p), blink = skapaBlinka({ katt: 11, hund: 23, uggla: 37 }[namn]);
  if (namn === 'katt') g.querySelectorAll('image.tail').forEach(e => e.setAttribute('href', KATT_SVANS));
  if (kant) window.kant?.lagg(g.querySelector('.figuren') || g);
  return { L, g, vis: on => { g.style.display = on ? '' : 'none'; },
    stall: (x, y, k) => g.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(4)}) translate(-512 ${-L.FOTTER})`),
    rita: (f, pose, ben = true) => { L.rita(g, blink(f, NU), pose);
      g.querySelectorAll('.leg-l, .leg-r, .skugga').forEach(e => ben ? e.removeAttribute('display') : e.setAttribute('display', 'none')); } };
}
const ans = (L, a, b, k) => { k = kl(k); const f = L.blanda(a, b, k), o = L.blanda(a, b, sm((k - 0.4) / 0.2)); return { ...f, glad: o.glad, lock: o.lock, armar: [0, 0] }; };
// kawaiiögon (högst tre gånger i avsnittet): större ögonfläckar och en glimt
const kawaii = (f, k) => k < 0.01 ? f : { ...f, ogonS: f.ogonS.map(v => v * (1 + 0.22 * k)), glad: f.glad.map(v => v * (1 - k)), glimt: k };
// sittande liv i takt (lk-figur 3c, dämpat): tyngden på slaget, huvud och svans senare
function liv(k = 1) { const x = (NU - TAKT0) / BEAT / 2, g = Math.sin(Math.PI / 2 * Math.cos(Math.PI * x)), e = Math.cos(Math.PI * (x - 0.22)), ee = Math.cos(Math.PI * (x - 0.4)), n = (1 + Math.cos(2 * Math.PI * x)) / 2;
  return { x: 9 * g * k, luta: 1.8 * g * k, strack: (0.01 - 0.026 * n) * k, bred: 0.014 * n * k, rikt: 0.08 * e * k, svans: 5 * ee * k }; }
const pos = (L, o, l = {}) => { const r = { armar: [8, 8], ...o }; for (const k of Object.keys(l)) r[k] = (r[k] || 0) + l[k]; return { ...L.POSE0, ...r }; };
// vinkande arm (som 012): upp a–a+0,35, ner b–b+0,35, 84° ± 12° i takt
const vink = (a, b, f = 0) => puls(a + f, a + f + 0.35, b, b + 0.35, NU) * (84 + 12 * Math.sin(2 * Math.PI * (NU - a - f) / 0.6));

// --- silverraketen ------------------------------------------------------------------------------------------------------------------
// Bilden: ../lager/raket.py (Sannas raket B, kant 8 px = 1 % av höjden, fönstret genomskinligt). Mått i bildens pixlar.
const HUNDRAKET = A + 'rekvisita/hundraketen/cut/raket.png';   // samma mått (lager/raket.py hund): stålsilver, ljusa fenor (2026-12-03)
const RAKET = { f: A + 'rekvisita/silverraketen/cut/raket.png', w: 608, h: 825, mitt: [303.7, 445.9], fonster: [302.7, 399.1], fonsterR: 113.0, fot: 812, munstycke: [304, 790] };   // sleek, utan glitter (Sanna 2026-12-03, raket-sleek-utan-glitter-3; lager/raket.py); förut äggraketen 612 × 825, fönstret (304.4, 403) r 117.2
// Fönstrets hål i raket.png börjar vid r 119 (mätt 2026-12-02). kant.js lade sin vita kant även på hålets insida, en tunn ring över katten
// som blinkade när kamerans zoom ändrade kantens bredd (Sanna 2026-12-02: "edge around window flickering white"); den klipps bort här.
const FHAL = 121;   // innanför r 121 är bilden halvgenomskinlig, och där lyste kantens vita igenom
const INSIDA = '#DDE2EC';   // fönstrets insida: ljust silver bakom svarta katten (Sanna 2026-12-02, bilddesign 04; förut #868F9E, före det solgul)
// katten i fönstret: ansiktets mitt (510, 420) lite under fönstrets mitt, öronen strax under ringens överkant
const KATT_I = { k: 0.3, dx: 4, dy: 12 };   // mindre (Sanna 2026-12-02): axlarna inne i öppningen, så att vinkarmen går ut över kanten
function byggRaket(p, fil = RAKET.f, id = '') {   // fil/id: hundens raket (Silverracet, id '-h') får egna id:n på klipp, mask och filter
  const r = { g: grupp(p, '', null) }, [fx, fy] = RAKET.fonster, R = RAKET.fonsterR;
  r.g.innerHTML = `<defs><clipPath id="fonsterklipp${id}"><circle cx="${fx}" cy="${fy}" r="${R + 6}"/></clipPath>
    <clipPath id="utanfonster${id}"><path clip-rule="evenodd" d="M-200 -200H${RAKET.w + 200}V${RAKET.h + 200}H-200Z M${fx - FHAL} ${fy}a${FHAL} ${FHAL} 0 1 0 ${2 * FHAL} 0a${FHAL} ${FHAL} 0 1 0 ${-2 * FHAL} 0Z"/></clipPath>
    <filter id="alfavit${id}" x="0" y="0" width="1" height="1"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
    <mask id="raketmask${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${RAKET.w}" height="${RAKET.h}"><image href="${fil}" width="${RAKET.w}" height="${RAKET.h}" filter="url(#alfavit${id})"/></mask>
    <linearGradient id="glansband${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.75"/><stop offset="0.55" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="fonsterljus${id}" gradientUnits="userSpaceOnUse" cx="${fx}" cy="${fy}" r="${f1(0.9 * R)}"><stop offset="0" stop-color="#EFF4FE"/><stop offset="1" stop-color="${INSIDA}"/></radialGradient></defs>
    <circle cx="${fx}" cy="${fy}" r="${R + 6}" fill="${INSIDA}"/><circle cx="${fx}" cy="${fy}" r="${f1(0.9 * R)}" fill="url(#fonsterljus${id})"/>
    <g class="inne" clip-path="url(#fonsterklipp${id})"></g>
    <path d="M${f1(fx + 0.62 * R * Math.cos(205 * Math.PI / 180))} ${f1(fy + 0.62 * R * Math.sin(205 * Math.PI / 180))} A${f1(0.62 * R)} ${f1(0.62 * R)} 0 0 1 ${f1(fx + 0.62 * R * Math.cos(245 * Math.PI / 180))} ${f1(fy + 0.62 * R * Math.sin(245 * Math.PI / 180))}" fill="none" stroke="#fff" stroke-opacity="0.78" stroke-width="${f1(0.07 * R)}" stroke-linecap="round"/>
    <g clip-path="url(#utanfonster${id})"><g class="kropp"><image href="${fil}" width="${RAKET.w}" height="${RAKET.h}"/></g></g>
    <g class="glans" mask="url(#raketmask${id})"></g><g class="glimt"></g><g class="over"></g>`;
  r.inne = r.g.querySelector('.inne'); r.glansG = r.g.querySelector('.glans'); r.over = r.g.querySelector('.over'); r.glimt = r.g.querySelector('.glimt');
  window.kant?.lagg(r.g.querySelector('.kropp'));
  return r;
}
// x, y: fotens mitt i världen; v: lutning i grader; s: skala. Ger transformen och en funktion som räknar raketens pixlar till världen.
function stallRaket(r, x, y, v, s, sy = 1) {   // sy: hukar (< 1) och sträcker (> 1) sig från foten
  const tr = `translate(${f1(x)} ${f1(y)}) rotate(${f1(v)}) scale(${s.toFixed(4)} ${(s * sy).toFixed(4)}) translate(${-RAKET.mitt[0]} ${-RAKET.fot})`;
  r.g.setAttribute('transform', tr);
  const c = Math.cos(v * Math.PI / 180), si = Math.sin(v * Math.PI / 180);
  r.tillVarld = ([px, py]) => { const dx = (px - RAKET.mitt[0]) * s, dy = (py - RAKET.fot) * s * sy; return [x + dx * c - dy * si, y + dx * si + dy * c]; };
  return tr;
}
// motorns låga i kritfärg: en droppe nedåt ur munstycket (x, y i världen, v lutning), len lång, fladdrar med t. Gul ytterst, krämvit inuti.
function laga(x, y, v, len, t) { if (len < 2) return '';
  const L = len * (1 + 0.12 * Math.sin(t * 41) + 0.06 * Math.sin(t * 67)), w = 46 + 0.1 * len, d = (l, b) => `M${f1(-b)} 0 Q${f1(-b * 1.15)} ${f1(l * 0.45)} 0 ${f1(l)} Q${f1(b * 1.15)} ${f1(l * 0.45)} ${f1(b)} 0 Z`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(v)})"><path d="${d(L, w)}" fill="#FFC93C"/><path d="${d(L * 0.68, w * 0.66)}" fill="#FFE68A"/><path d="${d(L * 0.36, w * 0.38)}" fill="#FFF8E2"/></g>`; }
// glansen sveper över raketen: u 0–1 (ett vitt snett band från vänster till höger)
// t: silverglansen hela tiden (fasta blänk, svep var sjätte takt, glimtar; silverglans.js, Sanna 2026-12-02)
function glans(r, u, t) {
  const x = lerp(-260, RAKET.w + 260, sm(u)), stor = u > 0 && u < 1;
  r.glansG.innerHTML = (t === undefined ? '' : silverGlans(t, { svep: !stor }))   // ett mjukt svep var åttonde takt även utan ord (Sanna 2026-12-03 21:28, 0:29 "add some shine effect to rocket"), plus svepet på ordet (glans(r, u)) + (stor ? `<rect x="${f1(x - 110)}" y="-200" width="220" height="${RAKET.h + 400}" fill="url(#glansband)" transform="rotate(18 ${f1(x)} ${RAKET.h / 2})" opacity="${f1(0.6 * Math.sin(Math.PI * u))}"/>` : '');   // svepet på ordet: mjukare (Sanna 2026-12-02: "a bit less light effects")
  r.glimt.innerHTML = t === undefined ? '' : silverGlimtar(t);
}
// katten i fönstret (rita med ny('katt', r.inne) och stallKatt). Armen över fönsterkanten: en andra katt i r.over med bara armen.
const stallKatt = (F, lyft = 0, dx = 0) => F.stall(RAKET.fonster[0] + KATT_I.dx + dx + 2 * KATT_I.k, RAKET.fonster[1] + KATT_I.dy + lyft + (RIGG.katt.FOTTER - 420) * KATT_I.k, KATT_I.k);

// --- remsan -------------------------------------------------------------------------------------------------------------------------
// ../lager/remsa.py: 2800 × 5400, världens x −440…2360, y −5400…0. Nerifrån: kobolt (y > −1500), molnbandet (ca −1700),
// djupblått (−3100…−1900), rymd (över −3400). Under y 0: den gröna kullen (toppen ca y 800), samma bild.
const REMSA = { f: A + `bakgrunder/stjarnhimlen/remsa${new URLSearchParams(location.search).get('bg') === 'orange' ? '-orange' : ''}.jpg`, x: -440, y: -5400, w: 2800, h: 6472, band: -1700 };   // ner till y 1072: kullen
const PLATS = { f: A + 'bakgrunder/lekplatsen/lekplatsen.png', w: 1920, h: 1072, golv: 804 };   // lekplatsen (Sanna 2026-12-02: inte dammen)
// ett fartstreck: tunt vitt kritstreck med runda ändar (Sanna 2026-12-02: "avoid thick speed lines", en tredjedel av förut och lite svagare)
const fartStreck = (x, y0, l, b, o) => `<line x1="${f1(x)}" y1="${f1(y0)}" x2="${f1(x)}" y2="${f1(y0 + l)}" stroke="#fff" stroke-width="${f1(4 + 3 * b)}" stroke-linecap="round" opacity="${f1(0.55 * o)}"/>`;
const remsaBild = () => `<rect x="${REMSA.x}" y="${REMSA.y + REMSA.h - 8}" width="${REMSA.w}" height="600" fill="#FAF9F5"/><image href="${REMSA.f}" x="${REMSA.x}" y="${REMSA.y}" width="${REMSA.w}" height="${REMSA.h}"/>`;   // marken fortsätter under bildens nederkant (y 1072), annars en svart rand i helbild (kullen, 2026-12-02)
// molnen vid skarven mellan lekplatsens vägg och himlen (delas med lekplatsens scen, så att skarven ser likadan ut)
const SKARV = [[-80, -10, 300], [200, 20, 360], [560, -20, 320], [880, 10, 380], [1220, -15, 330], [1540, 15, 370], [1880, -5, 330], [2100, 10, 300]];
const skarvMoln = () => `<g fill="#FAF3E0">${SKARV.map(([x, y, b]) => [0, 1, 2, 3, 4].map(i => { const f = i / 4, r = b * (0.16 + 0.10 * Math.sin(f * Math.PI)); return `<circle cx="${f1(x - b / 2 + f * b)}" cy="${f1(y - r * 0.55)}" r="${f1(r)}"/>`; }).join('') + `<rect x="${f1(x - b * .62)}" y="${f1(y - b * .1)}" width="${f1(b * 1.24)}" height="${f1(b * .17)}" rx="${f1(b * .09)}"/>`).join('')}</g>`;
// månen: Flow-bilden (mane-flow-2.jpg, utklippt till cut/mane-flow.png med kant 9 px vid r 300, Sanna 2026-12-02 "create google flow moon") med ett glatt ansikte i kod.
// Bildens yttre kant ligger på r 506,5 av 512, så bilden ritas 1,011 gånger större: månens kant hamnar exakt på r.
const MANE = { f: A + 'bakgrunder/stjarnhimlen-saker/cut/mane-flow.png', k: 512 / 506.5 };
function mane(x, y, r, { le = 1, blink = 0, titt = [0, 0], rot = 0, sken = 0 } = {}) {   // rot: kratrarna snurrar, ansiktet står upprätt; sken: bara en smal, svag ring (Sanna 2026-12-02: "less aura around moon"; förut tre ringar ut till 1,55 r)
  // Ansiktet putsat (Sanna 2026-12-03 12:28, 0:45 "polish face of silver planet", 1:24 "polish moon face"): större runda ögon med två glimtar,
  // en ljus mjuk fläck under ansiktet så att kratrarna inte stör, hela ansiktet (inte bara ögonen) följer blicken, rundare kinder och ett mjukare leende.
  // Luft mellan delarna (Sanna 2026-12-03: munnen får inte röra ögonen eller kinderna): ögonen högre, munnen smalare och grundare, kinderna längre ut och lägre.
  const R = r * MANE.k, fx = x + titt[0], fy = y + titt[1], ox = r * 0.27, oy = fy - r * 0.1, ew = r * 0.08, eh = r * 0.1, lw = f1(r * 0.045);
  const ogon = [-1, 1].map(s => { const ex = fx + s * ox, ey = oy;
    return blink > 0.5 ? `<path d="M${f1(ex - ew * 1.2)} ${f1(ey)} Q${f1(ex)} ${f1(ey - eh)} ${f1(ex + ew * 1.2)} ${f1(ey)}" fill="none" stroke="#4a5266" stroke-width="${lw}" stroke-linecap="round"/>`
      : `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(ew)}" ry="${f1(eh)}" fill="#353b4d"/><circle cx="${f1(ex + ew * 0.32)}" cy="${f1(ey - eh * 0.38)}" r="${f1(ew * 0.42)}" fill="#fff"/><circle cx="${f1(ex - ew * 0.35)}" cy="${f1(ey + eh * 0.42)}" r="${f1(ew * 0.18)}" fill="#fff" opacity="0.85"/>`; }).join('');
  const my = fy + r * 0.12, mw = r * 0.12, mund = `<path d="M${f1(fx - mw)} ${f1(my)} Q${f1(fx)} ${f1(my + r * (0.07 + 0.06 * Math.min(le, 1.5)))} ${f1(fx + mw)} ${f1(my)}" fill="none" stroke="#4a5266" stroke-width="${lw}" stroke-linecap="round"/>`;
  const id = 'mf' + Math.round(r * 10);   // ljus fläck under ansiktet (samma för samma storlek)
  return `<g><image href="${MANE.f}" filter="url(#silvermane)" x="${f1(x - R)}" y="${f1(y - R)}" width="${f1(2 * R)}" height="${f1(2 * R)}" transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})"/>
    <defs><radialGradient id="${id}"><stop offset="0" stop-color="#F6F7FA" stop-opacity="0.75"/><stop offset="0.6" stop-color="#F6F7FA" stop-opacity="0.5"/><stop offset="1" stop-color="#F6F7FA" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${f1(fx)}" cy="${f1(fy + r * 0.03)}" rx="${f1(r * 0.56)}" ry="${f1(r * 0.4)}" fill="url(#${id})"/>${ogon}
    ${[-1, 1].map(s => `<ellipse cx="${f1(fx + s * r * 0.47)}" cy="${f1(fy + r * 0.1)}" rx="${f1(r * 0.08)}" ry="${f1(r * 0.055)}" fill="#f0a7b8" opacity="0.65"/>`).join('')}${mund}</g>`;
}

// silverplaneten (Supersnabba Silver Raket, 2026-12-03: "Förbi månen … Till en silver planet!"): månens bild i silver (filtret #silverplanet)
// med samma glada ansikte och en ljus ring runt, lutad. Bakre halvan av ringen ritas före planeten, främre efter. Uppe till höger, bortom månen.
function planet(x, y, r, o = {}) {
  const v = -14, rx = r * 1.75, ry = r * 0.38, w = r * 0.24, ly = y + r * 0.34;   // ringen under munnen, inte genom ansiktet (Sanna 2026-12-03 0:45)
  const halv = upp => { const y = ly; const a = `M${f1(x - rx)} ${f1(y)} A${f1(rx)} ${f1(ry)} 0 0 ${upp ? 1 : 0} ${f1(x + rx)} ${f1(y)}`, b = `L${f1(x + rx - w)} ${f1(y)} A${f1(rx - w)} ${f1(ry - w * 0.3)} 0 0 ${upp ? 0 : 1} ${f1(x - rx + w)} ${f1(y)} Z`;
    return `<g transform="rotate(${v} ${f1(x)} ${f1(ly)})"><path d="${a} ${b}" fill="${upp ? '#AEB6C4' : '#DCE1E9'}"/><path d="M${f1(x - rx + w * 0.35)} ${f1(y)} A${f1(rx - w * 0.35)} ${f1(ry - w * 0.1)} 0 0 ${upp ? 1 : 0} ${f1(x + rx - w * 0.35)} ${f1(y)}" fill="none" stroke="${upp ? '#C9CFD9' : '#F4F6F9'}" stroke-width="${f1(w * 0.22)}"/></g>`; };
  return `<g>${halv(true)}${mane(x, y, r, o).replace('url(#silvermane)', 'url(#silverplanet)')}${planetGlans(x, y, r, o.t ?? (typeof NU === 'number' ? NU : 0))}${halv(false)}</g>`;
}
// glansen på silverplaneten (Sanna 2026-12-03 21:28, 2:19 "shine effect to planet"): en ljus kant uppe till vänster, en mörkare nere till höger,
// och ett mjukt snett glanssvep över klotet var 3,6 s (klippt i klotet, 1,2 s långt).
function planetGlans(x, y, r, t) {
  const id = 'pg' + Math.round(r * 10), arc = (a0, a1, rr) => { const p = a => [x + rr * Math.cos(a * Math.PI / 180), y + rr * Math.sin(a * Math.PI / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${f1(x0)} ${f1(y0)} A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x1)} ${f1(y1)}`; };
  const u = (((t - 0.6) % 3.6) + 3.6) % 3.6 / 1.2, sx = x - 1.6 * r + 3.2 * r * sm(Math.min(u, 1));
  return `<defs><clipPath id="${id}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.97)}"/></clipPath></defs>
    <path d="${arc(195, 255, r * 0.84)}" fill="none" stroke="#fff" stroke-width="${f1(r * 0.07)}" stroke-linecap="round" opacity="0.5"/>
    <circle cx="${f1(x - r * 0.36)}" cy="${f1(y - r * 0.66)}" r="${f1(r * 0.045)}" fill="#fff" opacity="0.75"/>
    <path d="${arc(15, 80, r * 0.9)}" fill="none" stroke="#5d6677" stroke-width="${f1(r * 0.12)}" stroke-linecap="round" opacity="0.12"/>
    ${u < 1 ? `<g clip-path="url(#${id})"><rect x="${f1(sx - r * 0.22)}" y="${f1(y - 1.5 * r)}" width="${f1(r * 0.44)}" height="${f1(3 * r)}" fill="url(#glansband)" transform="rotate(22 ${f1(sx)} ${f1(y)})" opacity="${f1(0.55 * Math.sin(Math.PI * u))}"/></g>` : ''}`;
}

// --- saker i kod --------------------------------------------------------------------------------------------------------------------
const stjarnaD = (x, y, r) => `M${f1(x)} ${f1(y - r)}Q${f1(x + r * .15)} ${f1(y - r * .15)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .15)} ${f1(y + r * .15)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .15)} ${f1(y + r * .15)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .15)} ${f1(y - r * .15)} ${f1(x)} ${f1(y - r)}Z`;
// krit-gnista i silver (vit med kall kant), som klistermärkenas
const silverGnista = (x, y, r, v = 0) => r < 0.5 ? '' : `<path d="${stjarnaD(x, y, r)}" fill="#fff" stroke="#c9d1dd" stroke-width="${f1(Math.max(2, r * 0.14))}" stroke-linejoin="round" paint-order="stroke" transform="rotate(${f1(v)} ${f1(x)} ${f1(y)})"/>`;
const puff = (x, y, r, o) => { const c = d => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + d)}"/><circle cx="${f1(x + r * .75)}" cy="${f1(y + r * .25)}" r="${f1(r * .72 + d)}"/><circle cx="${f1(x - r * .7)}" cy="${f1(y + r * .3)}" r="${f1(r * .6 + d)}"/>`; return o < 0.01 ? '' : `<g opacity="${f1(o)}"><g fill="#E9DFC8">${c(3)}</g><g fill="#FFFDF6">${c(0)}</g></g>`; };
// molnpassagen: k 0 = öppet, 1 = helt täckt. fran 'upp' = molnen kommer uppifrån (resan går ner), 'ner' = underifrån
const MOLN = [[130, 330], [460, 300], [800, 360], [1130, 340], [1480, 320], [1800, 350], [300, 340], [980, 310], [1650, 360]];
function moln(k, fran = 'upp') { if (k < 0.01) return ''; const s = fran === 'upp' ? 1 : -1; let h = '';
  for (const [i, [x, r]] of MOLN.entries()) { const rad = i < 6 ? 0 : 1, y0 = 540 - s * (1080 + r * 2.2 + rad * 300), y1 = 540 - s * (rad ? 230 : -300), y = lerp(y0, y1, sm(k * (rad ? 1 : 1.15)));
    h += `<g fill="${rad ? '#F3EAD3' : '#FFFBEF'}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r * 1.6)}" ry="${f1(r * .85)}"/><circle cx="${f1(x - r * .7)}" cy="${f1(y - s * 40)}" r="${f1(r * .7)}"/><circle cx="${f1(x + r * .6)}" cy="${f1(y - s * 60)}" r="${f1(r * .62)}"/><rect x="${f1(x - r * 1.6)}" y="${f1(s > 0 ? y - 3000 : y)}" width="${f1(r * 3.2)}" height="3000"/></g>`; }
  return h; }

// --- kameran och boilen -------------------------------------------------------------------------------------------------------------
// Kamerans zoom (Sanna 2026-12-02: "more zoom effect for camera movements"): mjuka faktorer att multiplicera kamerans z med.
// Lugnt, aldrig studsigt (011): ease in/out överallt, inga hopp. Boilen (2,5 px / z) och de vita kanterna (kant.js) räknas om varje bildruta,
// så de är lika i bild hur mycket kameran än zoomar.
//   zSkott(t, t0, t1, push = 0.06)   långsam inåkning över hela bilden (0,04–0,08)
//   zTopp(t, [[tid, amp], …])        tydlig inzoomning på toppord ("raket", "månen", "glittrar", saken på sitt ord): in 0,45 s före ordet,
//                                    håller 0,5 s, tillbaka på 1,0 s; amp 0,10 om inget annat anges
//   zOppna(t, t0, fran = 1.12)       en ny plats öppnas: zoomar ut från fran till 1 på 1,6 s
//   zLugn(t, skarvar)                fryser tiden 0,9 s före och 1,2 s efter varje kritövergång (sångtid för skarven), så att zoomen står still där
// Exempel: K = kamera(z * zSkott(T, 30.6, 35.5) * zTopp(T, [[31.7]]), cx, cy) med T = zLugn(NU, [41.0]).
const zSkott = (t, t0, t1, push = 0.06) => 1 + push * sm(kl((t - t0) / (t1 - t0)));
const zTopp = (t, toppar, amp0 = 0.1) => toppar.reduce((m, [tt, amp = amp0]) => m * (1 + amp * sm(kl((t - tt + 0.45) / 0.45)) * (1 - sm(kl((t - tt - 0.5) / 1.0)))), 1);
const zOppna = (t, t0, fran = 1.12) => lerp(fran, 1, sm(kl((t - t0) / 1.6)));
const zLugn = (t, skarvar = []) => { for (const s of skarvar) { if (t >= s - 0.9 && t < s) return s - 0.9; if (t >= s && t < s + 1.2) return s + 1.2; } return t; };
function kamera(z, cx, cy) { $('kamera').setAttribute('transform', `translate(${f1(960 - cx * z)} ${f1(540 - cy * z)}) scale(${z.toFixed(4)})`);
  $('flytt').setAttribute('scale', (2.5 / z).toFixed(3)); return { z, cx, cy, skarm: ([x, y]) => [960 + (x - cx) * z, 540 + (y - cy) * z] }; }
const boil = s => $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1);
const DEFS = `<!-- gulare: månen och stjärnorna ljust smörgula (Sanna 2026-12-03 "stars and moon more yellow", sedan "more light yellow moon and stars"; förut 1.04/0.99/0.5) --><!-- silvermane: månen i ljust varmt silver (Sanna 2026-12-03 feedback 1:22 "make moon more silver"), ljusare och varmare än silverplaneten --><filter id="silvermane" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.33 0.47 0.12 0 0.15  0.33 0.47 0.12 0 0.16  0.33 0.47 0.12 0 0.2  0 0 0 1 0"/></filter><filter id="silverplanet" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.3 0.45 0.12 0 0.08  0.3 0.45 0.12 0 0.1  0.3 0.45 0.12 0 0.16  0 0 0 1 0"/></filter><filter id="gulare" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.94 0 0 0 0.1  0 0.93 0 0 0.08  0 0 0.42 0 0.12  0 0 0 1 0"/></filter><filter id="boil" filterUnits="userSpaceOnUse" x="-4000" y="-7000" width="11000" height="9000"><feTurbulence id="brus" type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="1"/><feDisplacementMap id="flytt" in="SourceGraphic" scale="2.5"/></filter>`;
document.querySelector('defs').innerHTML = DEFS;
const bilderKlara = () => Promise.all([...document.querySelectorAll('image')].map(async e => { for (let i = 0; i < 5; i++) { try { await e.decode(); return; } catch { const h = e.getAttribute('href'); e.setAttribute('href', ''); await new Promise(r => setTimeout(r, 300)); e.setAttribute('href', h); } } throw new Error('bilden laddades inte: ' + e.getAttribute('href')); }));
// kritirisen, samma som prenumerera-kortets: svart utanför, krämvit vinglig ring. r ≥ 1400 = öppet
function kritiris(r, cx, cy, t) { if (r >= 1400) return '';
  const ring = 'M' + Array.from({ length: 145 }, (_, j) => { const a = j / 144 * 2 * Math.PI, rr = r * (1 + 0.07 * Math.sin(9 * a + t * 0.8)); return `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`; }).join('L') + 'Z';
  return `<path d="M-50 -50H1970V1130H-50Z ${r > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>${r > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, r / 4)}" stroke-linejoin="round"/>` : ''}`; }
