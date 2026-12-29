// Gissa teckningen: motorn för Shorts-serien (skill: gissa-teckningen, regler: format/shorts.md).
// Kritan ritar en sak streck för streck, frågar "Vad blir det?", väntar 4 s och sedan kommer svaret och ett riktigt läte.
// 9:16, 1080×1920. Krita, vaxfilter och streck() kommer från 006:s kritan-ritar, kanten från
// verktyg/kant.js. Varje Short är en index.html med bara teckningen och orden:
//   <script src="/produktion/youtube/shorts/gissa/gissa.js"></script>
//   <script src="/verktyg/kant.js"></script>
//   <script>gissa.kor({ svar: 'En ko!', lat: 'mu', fragaFore: 'huvud', streck: [...] })</script>
// Förhandsvisning: http://127.0.0.1:8765/<mapp>/ (python3 -m http.server 8765 i repots rot). Rendering:
//   node avsnitt/004-bussen-badar/scener/render.mjs <mapp> --staende   -> <mapp>/<namn>-staende.mp4
// 16:9 för mixarna (TV och surfplatta): --liggande -> ?liggande, <mapp>/<namn>-liggande.mp4. Papperet fyller 1920×1080,
// teckningen ritas mindre (LIGG_SKALA) mitt i bilden och allt som lämnar bilden går BRED gånger längre, ut ur den bredare bilden.
// Mixarna: --mix -> ?mix, ingen intro-replik och inget "Hej då": kritan poppar fram när kritsvepet har smulat bort (MIX_KRITA)
// och ritar direkt, och Shorten slutar strax efter att saken har gått ut. ?mix&sist (--sist) behåller "Hej då" (mixens sista Short).
window.kit = window.kit || {};   // kant.js kopplar in sig i kit.figur/kit.kor; Shortsen använder inte kit.js
(() => {
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const del = ([a, b], t) => clamp((t - a) / (b - a));
const inUt = k => k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
const pop = tau => tau <= 0 ? 0 : 1 - Math.exp(-7 * tau) * Math.cos(16 * tau);

// kritfärgerna ur stil/stilguide.md
const FARG = { svart: '#2A2421', rosa: '#F4B6B0', gul: '#F6C531', rod: '#E5302A', gron: '#3FA34D', bla: '#4696D2', orange: '#F38A34', brun: '#A8784E', gra: '#7A7D84' };

function spiral(cx, cy, r, varv = 2.4, n = 120) {   // fyller en rund fläck inifrån och ut, som en krita gör
  let d = '';
  for (let i = 0; i <= n; i++) {
    const u = i / n, th = varv * 2 * Math.PI * u, rr = r * (0.08 + 0.92 * u) * (1 + 0.06 * Math.sin(3 * th));
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(th)).toFixed(1) + ' ' + (cy + rr * Math.sin(th)).toFixed(1);
  }
  return d;
}
function sick(x0, x1, y0, y1, steg = 24) {   // fyller en yta med sicksack fram och tillbaka (klipp den med klipp: '<id>')
  let d = `M${x0} ${y0}`;
  for (let x = x0, upp = false; x < x1; x += steg, upp = !upp) d += ` L${x + steg / 2} ${upp ? y0 : y1}`;
  return d;
}
// ruta: lägger en urklippt bild (w × h px, alfans bbox [x0, y0, x1, y1]) i teckningens ruta, mitt på x 605 med botten på
// y 1240, högst `hojd` hög och 760 bred. Ger bild-läget (x, y, skala) och pa(d): en path ritad i bildens egna px flyttas dit,
// så att teckningen ligger exakt på bilden. i1024 ger bildens px i 1024-rutan (för oga och sving), steg sicksackens täthet.
function ruta(w, h, [x0, y0, x1, y1], hojd = 620) {
  const f = Math.min(760 / (x1 - x0), hojd / (y1 - y0)), s0 = 1024 / Math.max(w, h), X = 605 - f * (x0 + x1) / 2, Y = 1240 - f * y1;
  const ox = (1024 - w * s0) / 2, oy = (1024 - h * s0) / 2, P = (u, v) => [X + f * u, Y + f * v];
  return { x: X - f / s0 * ox, y: Y - f / s0 * oy, skala: f / s0, f, P, steg: 16 / f, i1024: (u, v) => [ox + u * s0, oy + v * s0],
    pa: d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, u, v) => P(+u, +v).map(n => n.toFixed(1)).join(' ')) };
}
function streck(parent, d, farg, bredd) {   // som streck() i 006:s kritan-ritar
  const p = el('path', { d, fill: 'none', stroke: farg, 'stroke-width': bredd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
  p.L = p.getTotalLength(); p.setAttribute('stroke-dasharray', `${p.L} ${p.L + 1}`);
  p.rita = k => { p.style.display = k > 0 ? '' : 'none'; p.setAttribute('stroke-dashoffset', (p.L * (1 - clamp(k))).toFixed(1)); };
  p.spets = k => { const q = p.getPointAtLength(p.L * clamp(k)); return [q.x, q.y]; };
  return p;
}

// mjuk: ett streck med flera drag (M … M …) ritas ett drag i taget, och kritan glider i en låg båge mellan dragen.
// (Med streck() ritas alla drag samtidigt, för streckningen börjar om i varje drag, medan kritan hoppar mellan dem.)
function mjuktStreck(parent, d, farg, bredd) {
  const G = el('g', {}, parent), delar = d.match(/M[^M]*/g).map(m => streck(G, m, farg, bredd));
  let L = 0;
  for (const [i, p] of delar.entries()) {
    p.luft = i ? Math.hypot(p.spets(0)[0] - delar[i - 1].spets(1)[0], p.spets(0)[1] - delar[i - 1].spets(1)[1]) : 0;
    p.fran = L += 0.6 * p.luft; L += p.L;
  }
  G.rita = k => delar.forEach(p => p.rita((k * L - p.fran) / p.L));
  G.spets = k => {
    const s = clamp(k) * L, i = Math.max(0, delar.findIndex(p => s <= p.fran + p.L + 1e-6)), p = delar[i];
    if (s >= p.fran || !i) return p.spets((s - p.fran) / p.L);
    const u = inUt(1 - (p.fran - s) / (0.6 * p.luft)), [x0, y0] = delar[i - 1].spets(1), [x1, y1] = p.spets(0);
    return [lerp(x0, x1, u), lerp(y0, y1, u) - Math.min(30, 0.25 * p.luft) * Math.sin(Math.PI * u)];
  };
  return G;
}

const DEFS = `
  <filter id="vax" x="-15%" y="-15%" width="130%" height="130%">
    <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="3" result="korn"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.035 0.55" numOctaves="2" seed="8" result="strak"/>
    <feComposite in="korn" in2="strak" operator="arithmetic" k2="0.55" k3="0.45" result="mix"/>
    <feColorMatrix in="mix" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -7 0 0 0 4.5" result="tand"/>
    <feComposite in="SourceGraphic" in2="tand" operator="in" result="fyll"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" result="kant"/>
    <feDisplacementMap in="fyll" in2="kant" scale="5" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="korn" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="2"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  1.1 0 0 0 -0.47"/>
  </filter>
  <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence id="boil-brus" type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="1"/>
    <feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <path id="krita-form" d="M-9 -2 Q0 4 9 -2 L19 -46 L19 -262 Q19 -270 11 -270 L-11 -270 Q-19 -270 -19 -262 L-19 -46 Z"/>`;

// Line boil enligt CLAUDE.md: 2,5 px i bild i varje bildruta (skalan delad med kamerazoomen) och ny brusbild 6 gånger/s.
// Anropas i varje bildruta; [id=…] för att DEFS kan finnas i flera svg:er.
function boil(t, zoom = 1) {
  for (const f of document.querySelectorAll('[id=boil-brus]')) f.setAttribute('seed', 1 + Math.floor(t * 6) % 4);
  for (const d of document.querySelectorAll('[id=boil] feDisplacementMap')) d.setAttribute('scale', (2.5 / zoom).toFixed(3));   // boil
}

const INTRO = 2.4;   // "Gissa teckningen!" medan kritan poppar fram, en takt i musiken (100 BPM), sedan börjar ritandet
const TEMPO_SV = 0.7;   // strecken ritas på 70 % av sina sekunder, så att Shorten ryms i musiken (ca 25 s)
const PAUS_MELLAN = 0.12, PAUS = 4;   // pausen efter frågan: regel 4 i format/regler.md (4–5 s)
const ROST = 'assets/ljud/roster';      // delade repliker, t.ex. vad-kan-det-vara.m4a
const VARIANTER = 5;   // hmm-1…5 och vad-kan-det-vara-1…5 i ROST; varje Short får sin egen, vald efter mappens namn
const BAD = 'assets/ljud/musik/abc-bad-lang.m4a';   // musiken under, samma i alla
const MIX_KRITA = 0.8, MIX_RITA = 1.3, MIX_SLUT = 1.0;   // mix: kritan poppar fram, ritandet börjar, tid efter att saken gått ut
const LIGG_SKALA = 0.95;   // 16:9: teckningen i 95 % av sin stående storlek, så att den ryms i 1080 px höjd med marginal
// en m4a-fils längd i sekunder ur dess mvhd-box (fungerar utan AAC i webbläsaren), eller reserv om filen saknas
const langd = async (fil, reserv) => {
  const r = await fetch('/' + fil).catch(() => null); if (!r?.ok) return reserv;
  const b = new DataView(await r.arrayBuffer());
  for (let i = 0; i < b.byteLength - 32; i++) if (b.getUint32(i) === 0x6d766864) {   // 'mvhd'
    const v1 = b.getUint8(i + 4) === 1, o = i + (v1 ? 24 : 16);
    return (v1 ? Number(b.getBigUint64(o + 4)) : b.getUint32(o + 4)) / b.getUint32(o);
  }
  return reserv;
};
const RITB = 1.2;   // sekunder för kritan att rita bokstaven på märket (Gissa A–E)
const effekt = n => `assets/ljud/effekter/${n}/${n}-1.m4a`;

// g: { svar, saga ("Kon säger muu.", berättaren före lätet; valfri), lat (effektmapp, t.ex. 'mu'), latText (talsyntes i förhandsvisningen), fragaFore (strecket som frågan
//      kommer före), mitt ([x, y] i teckningens ruta), skala, streck: [[id, d, färg, bredd, sekunder, klipp?], ...],
//      liv: { typ: 'ga' | 'kor' | 'studsa' | 'hoppa' | 'skutta' | 'gunga', riktning (1 = åt höger, dit saken tittar),
//             ben: [[par A], [par B]], hjul: [id, ...], del: [id, ...] och vridpunkt: [x, y] (det som gungar, och dess topp),
//             ljud (effektmapp), sek, vagga (grader åt sidorna per steg i ga, 1,5 om inget anges), hopp (antal skutt) },
//      bild: { fil, x, y, skala, radie, hjul: [[fil, [x, y], radie?], ...] } – på svaret blir teckningen en urklippt kritbild (fil i
//             1024-rutan, lagd på x, y i teckningens ruta i skala); hjulen rullar kring sina vridpunkter (radie i bildens px,
//             eget per hjul om de är olika stora; hjulBakom: true lägger dem under kroppen); sving: [fil, [x, y]] gungar med liv.del kring sin vridpunkt;
//             ben: [[[fil, [x, y]], ...], [...]] två benpar i egna bilder (bakom kroppen) som svänger kring sin topp som liv.ben;
//             oga: [x, y, r, färg?] eller en lista av dem: ritade ögon (i bildens px) som blinkar; bilden görs då utan ögon;
//             glans: true ger ögonen en vit prick; ansikte: SVG (nos, mun, kind) i bildens px ovanpå bilden },
//      lucka: 1–24 – julkalendern (produktion/youtube/shorts/jul/lucka.js, laddad före): Shorten börjar på kalendern, åker in i
//             dagens lucka och slutar där igen; kalendern har egna repliker i stället för "Gissa teckningen!" och "Hej då!" }
async function kor(g) {
  if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));
  const q = new URLSearchParams(location.search), LIGG = q.has('liggande'), render = q.has('staende') || LIGG;   // render.mjs --staende / --liggande
  // 16:9: halva bildbredden i teckningens ruta, jämfört med stående (540 px); vägarna ut ur bild sträcks lika mycket
  const [VW, VH] = LIGG ? [1920, 1080] : [1080, 1920], BRED = LIGG ? 960 / LIGG_SKALA / 540 : 1;
  const MIX = q.has('mix'), HEJ = !MIX || q.has('sist');   // mix: ingen intro-replik, "Hej då" bara i sista Shorten
  // ?mix&ljudforst (render.mjs --mix --ljudforst, mixen Gissa ljudet, 2026-12-17): före ritandet hörs lätet på tomt papper,
  // "Hör du?", lätet igen och "Vem låter så?"; sedan ritar kritan (ledtrådarna) utan "Vad blir det?", och resten som vanligt
  const LJF = MIX && q.has('ljudforst');
  // bokstav.mix: märket bara i mixen (D och E har inget i sina Shorts); bokstav.rad: Malins "Ankunge börjar på A!" efter märket,
  // bara i mixen (ABC-mixen A–J, 2026-12-08), filen <short>/rad.m4a. Shortsen renderas som förut
  if (g.bokstav?.mix && !MIX) delete g.bokstav;
  const RAD = MIX && g.bokstav?.rad;
  // ?mix&farg=bla (render.mjs --farg bla, Mix 10 Alla färgsångerna, Sanna 2026-12-17: "highlight colors … show color somehow",
  // "more clear en blå hink", "only en blå hink"): svaret blir färgen och saken ("En blå hink!", roster/fargord/<färg>-<mapp>.m4a, v4)
  // och ett klistermärke i sakens färg slås upp uppe till vänster, som färgorden i 092
  const FARGORD = { rod: '#DE4B2B', bla: '#3B8FE0', gul: '#F7C225', lila: '#8E44C9', orange: '#F28D3C', gron: '#4FAE4A',
    rosa: '#F3A1BB', silver: '#9AA1B0', brun: '#A8784E', turkos: '#1C9C9A' };
  const FG = MIX && FARGORD[q.get('farg')], FGLJUD = FG && `assets/ljud/roster/fargord/${q.get('farg')}-${location.pathname.split('/').at(-2)}.m4a`;
  if (FG && typeof klistermarke === 'undefined') await new Promise(r => { const e = document.createElement('script'); e.src = '/verktyg/klistermarke.js'; e.onload = r; document.head.append(e); });
  const N = !MIX && g.lucka;   // julkalendern: dagens lucka (inte i mixarna, som saknar intro)
  const EN = q.has('en');   // ?en (render.mjs --en): engelska repliker ur roster/en/ och <short>/en/, texterna ur g.en
  const DE = q.has('de');   // ?de (render.mjs --de): tyska repliker ur roster/de/ och <short>/de/, texterna ur de/rost.txt (Kleine Kreide)
  const PL = q.has('pl');   // ?pl (render.mjs --pl): polska repliker på samma sätt ur roster/pl/, <short>/pl/ och pl/rost.txt (Mała Kredka)
  const SPR = EN ? 'en' : DE ? 'de' : PL ? 'pl' : '', UTL = !!SPR;   // UTL: inte svenska
  if (EN) Object.assign(g, g.en);
  const mapp = decodeURIComponent(location.pathname).replace(/^\//, '').replace(/index\.html$/, '');
  if (DE || PL) {
    const rader = Object.fromEntries((await fetch(`/produktion/youtube/shorts/gissa/${SPR}/rost.txt`).then(r => r.text())).split('\n')
      .filter(Boolean).map(l => { const [, k, t] = l.match(/^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)$/); return [k, t]; }));
    const k = mapp.split('/gissa/')[1];
    if (!rader[k + 'svar']) throw new Error(`${k}: ingen text i gissa/${SPR}/rost.txt`);
    Object.assign(g, { svar: rader[k + 'svar'], saga: rader[k + 'saga'] });
    delete g.bokstav;   // märkets bokstav följer det svenska ordet
  }
  const TEMPO = UTL ? 0.9 : TEMPO_SV;   // engelska ritar lugnare (90 %); svenska som förut
  const R = UTL ? `${ROST}/${SPR}` : ROST;
  const rmapp = UTL ? `${mapp}${SPR}/` : mapp;   // Shortens egna repliker (svar, saga)
  document.documentElement.lang = SPR || 'sv';
  document.head.insertAdjacentHTML('beforeend', `<style>
    html,body{margin:0;height:100%;background:#2b2724;font:15px/1.4 system-ui,sans-serif;color:#eee}
    body{display:flex;gap:24px;align-items:center;justify-content:center}
    svg{height:${render ? '100vh' : '96vh'};aspect-ratio:${LIGG ? '16/9' : '9/16'};display:block}
    aside{width:260px} button{font:inherit;padding:8px 14px;margin:0 6px 8px 0;cursor:pointer}
    #tid{font-variant-numeric:tabular-nums} .zon{display:none} .visa-zon .zon{display:block}</style>`);
  document.body.innerHTML = `<svg viewBox="0 0 ${VW} ${VH}" xmlns="${NS}"><defs>${DEFS}</defs>
    <rect width="${VW}" height="${VH}" fill="#FBF7EE"/><rect width="${VW}" height="${VH}" filter="url(#korn)"/>
    <g id="marke"></g><g transform="${LIGG ? `translate(960 560) scale(${(g.skala ?? 1.2) * LIGG_SKALA})` : `translate(540 860) scale(${g.skala ?? 1.2})`} translate(${-(g.mitt ?? [603, 950])[0]} ${-(g.mitt ?? [603, 950])[1]})">
      <g filter="url(#boil)"><g id="ritning"></g></g><g filter="url(#boil)"><g id="krita"></g></g></g>
    ${LIGG ? '' : `<g class="zon"><rect y="1440" width="1080" height="480" fill="#e5302a" opacity=".12"/>
      <line x1="0" x2="1080" y1="1440" y2="1440" stroke="#e5302a" stroke-width="3" stroke-dasharray="14 10"/></g>`}</svg>`;
  const defs = document.querySelector('defs'), ritning = document.getElementById('ritning'), kritaG = document.getElementById('krita');
  const S = g.streck, id0 = S[0][0], sist = S.at(-1)[0];
  // kor-banan: [sekunder, dx (dit den kör), ljud?, 'hopp'?] i följd; dx över ca 1000 är ut till höger, under ca -900 in
  // från vänster, så att den kan köra runt utan att vända. Ett steg med 0 sekunder flyttar den direkt.
  const BANA = [];
  for (const [sek, dx, ljud, hopp] of g.liv?.bana ?? []) {
    const t0 = BANA.at(-1)?.t1 ?? 0;
    BANA.push({ t0, t1: t0 + sek, dx0: BANA.at(-1)?.dx ?? 0, dx: dx * BRED, ljud, hopp });
  }

  // tider: strecken i följd, frågan strax före fragaFore, sedan pausen, svaret medan saken står still, och sist
  // lätet: teckningen blir levande och lämnar bilden (liv), så att papperet är tomt och Shorten går runt
  // intro, hmm, frågan och hej då: en variant per Short (samma varje gång), så att Shortsen inte låter likadant efter
  // varandra; saknas varianten används reserven
  const nr = g.rost ?? [...mapp].reduce((h, c) => h * 31 + c.charCodeAt(0) >>> 0, 7) % VARIANTER + 1;   // rost: 1–5 i temats ordning
  // handplockade uppsättningar så att replikerna inte ekar varandra (två frågor efter varandra, "hej hej" i både intro och
  // hej då); hmm-5 är en fråga och används som fråga. Används inte: hmm-2, vad-kan-det-vara-5, hej-da-5, och sedan 2026-11-07
  // intro-3 och intro-4 (säger "kritan ritar" innan den har börjat), intro-2, vad-kan-det-vara-4 och hej-da-4 (stela)
  const KOMBO = [['intro-1', 'hmm-3', 'vad-kan-det-vara-2', 'hej-da-2'], ['intro-5', 'hmm-4', 'vad-kan-det-vara-1', 'hej-da-1'],
    ['intro-1', 'hmm-1', 'vad-kan-det-vara-3', 'hej-da-1'], ['intro-1', 'hmm-4', 'vad-kan-det-vara-1', 'hej-da-2'],
    ['intro-5', 'hmm-3', 'hmm-5', 'hej-da-3']][nr - 1];
  // engelska: "Hello!" (roster/en/hello-N) före introt; intro-2 och intro-5 hälsar redan, så de blir intro-1 när hello finns
  const HELLO = EN && !MIX && await langd(`${R}/hello-${nr}.m4a`, 0) ? `${R}/hello-${nr}.m4a` : null;
  if (HELLO && (nr === 2 || nr === 5)) KOMBO[0] = 'intro-1';
  const PE = UTL ? 0.2 : 0;   // Shanny (engelska) pratar fortare än Malin: längre andning mellan replikerna, aldrig långsammare röst (2026-12-05)
  const dHello = HELLO ? await langd(HELLO, 0) + 0.4 + PE : 0, T0 = 0.3 + dHello;   // T0: när introt börjar
  const variant = async (namn, reserv) => await langd(`${R}/${namn}.m4a`, 0) ? `${R}/${namn}.m4a` : reserv;
  // svenska frågan är alltid vad-blir-det-1 (Sanna 2026-11-08: "Vad kan det vara?" låter stelt, används aldrig); engelskan behåller sina
  if (!EN) KOMBO[2] = 'vad-blir-det-1';
  // engelska röst 5 (2026-12-05): hmm-5 är "Hmm. Drawing, drawing.", ingen fråga, så den blir hmm och vad-kan-det-vara-5 frågan
  if (EN && nr === 5) KOMBO[1] = 'hmm-5', KOMBO[2] = 'vad-kan-det-vara-5';
  const [INTROFIL, HMM, FRAGA, HEJDA] = await Promise.all([`${R}/gissa-teckningen.m4a`, null, `${R}/${EN ? 'vad-kan-det-vara' : 'vad-blir-det-1'}.m4a`, null]
    .map((reserv, i) => variant(KOMBO[i], reserv)));
  // replikerna följer varandra efter sina riktiga längder, med en lugn andning (0,5 s) emellan
  const [dIntro, dHmm, dFraga, dSvar, dSaga, dHejda] = await Promise.all([[INTROFIL, 1.3], [HMM, 0], [FRAGA, 1.5],
    [`${rmapp}svar.m4a`, 1.1], [`${rmapp}saga.m4a`, 1.6], [HEJDA, 0]].map(a => langd(...a)));
  const T = {}, KAL = N ? await lucka.bygg(document.querySelector('svg'), N) : null;   // julkalendern ligger överst i bilden
  const LJ = LJF && { lat: effekt(g.lat), hor: `${R}/hor-du-${(nr - 1) % 2 + 1}.m4a`, vem: `${R}/vem-later-sa-${(nr - 1) % 2 + 1}.m4a` };
  if (LJF) {   // lätet, "Hör du?", lätet, "Vem låter så?" (två varianter av varje, efter mappen), medan kritan väntar och gungar
    // lätets längd som det spelas: ljudniva.json kan byta fil, börja senare (ss) eller korta det (langd), som surret (15 s fil, 0,6 s spelas)
    const nv = (await (await fetch('/produktion/youtube/shorts/gissa/ljudniva.json')).json())[LJ.lat] ?? {};
    const [dFil, dHor, dVem] = await Promise.all([[nv.fil ?? LJ.lat, 1.5], [LJ.hor, 1.0], [LJ.vem, 1.3]].map(a => langd(...a)));
    const dLat = nv.langd ?? dFil - (nv.ss ?? 0);
    T.lat1 = MIX_RITA; T.hor = T.lat1 + dLat + 0.6 + PE; T.lat2 = T.hor + dHor + 0.5 + PE; T.vem = T.lat2 + dLat + 0.6 + PE;
    T.ljfKlar = T.vem + dVem + 0.6 + PE;
  }
  let t = KAL ? KAL.oppen + 0.2 : LJF ? T.ljfKlar : MIX ? MIX_RITA : Math.max(INTRO, T0 + dIntro + 0.4 + PE);   // ritandet börjar när introt är sagt (mix: direkt; kalendern: när luckan är öppen)
  // g.mjuk (frukt och grönsaker): glidningen mellan strecken tar tid efter avståndet, så att kritan aldrig rycker till nästa streck
  const andar = g.mjuk && S.map(s => { const q = document.createElementNS(NS, 'path'); q.setAttribute('d', s[1]); return [0, q.getTotalLength()].map(l => q.getPointAtLength(l)); });
  const lyft = i => !g.mjuk ? PAUS_MELLAN : i + 1 < S.length ? clamp(0.18 + Math.hypot(andar[i + 1][0].x - andar[i][1].x, andar[i + 1][0].y - andar[i][1].y) / 1500, 0.22, 0.5) : 0.2;
  for (const [i, s] of S.entries()) { T[s[0]] = [t, t + s[4] * TEMPO]; t += s[4] * TEMPO + lyft(i); }
  T.hmm = T[S[Math.floor(S.length / 3)][0]][0];   // en tredjedel in i ritandet "tänker" berättaren
  T.fraga = Math.max(T[g.fragaFore][0] - 0.2, T.hmm + dHmm + 0.4 + PE);   // aldrig ovanpå hmm:et
  T.klar = T[sist][1];
  T.tyst = Math.max(T.klar, T.fraga + dFraga) + 0.3;   // pausen börjar när både teckningen och frågan är klara
  T.svar = T.tyst + PAUS;
  const dFarg = FG ? await langd(FGLJUD, 0.9) : 0;
  T.farg = T.svar;   // FG: svaret är "En blå hink!" i stället för "En hink!" (Sanna: "only en blå hink, gets too cramped"), märket landar på färgordet
  T.saga = T.svar + Math.max(1.0, (FG ? dFarg : dSvar) + 0.5 + PE);   // "Kon säger muu." medan saken står still, sedan det riktiga lätet (namnet sägs inte en gång till)
  // bokstav: { tecken: 'A', ljud }: efter sagoraden slås bokstaven upp som klistermärke i hörnet (verktyg/klistermarke.js, kräver
  // kritan-ritar.js) och säger sin bokstav med ABC:s bokstavsröst; sedan lätet. Text i bild: medvetet undantag (format/shorts.md)
  const dBok = g.bokstav ? await langd(g.bokstav.ljud, 0.7) : 0, efterSaga = (g.saga ? T.saga + dSaga : T.saga) + 0.5;
  T.bokstav = efterSaga - 0.1;   // märket landar tomt; kritan flyger dit (0,5 s) och ritar bokstaven (RITB), och sedan säger den sin bokstav
  T.bokRit = [T.bokstav + 0.5, T.bokstav + 0.5 + RITB]; T.bokSag = T.bokRit[1] + 0.15;
  const dRad = RAD ? await langd(`${rmapp}rad.m4a`, 1.6) : 0;
  if (RAD) T.rad = T.bokSag + dBok + 0.4;
  T.lat = RAD ? T.rad + dRad + 0.5 : g.bokstav ? T.bokSag + dBok + 0.5 : efterSaga;
  T.liv = [T.lat + 0.5, T.lat + 0.5 + (BANA.at(-1)?.t1 ?? g.liv?.sek ?? 3.5)];
  T.ut = g.liv ? [T.liv[1], T.liv[1] + (['gunga', 'yra', 'glida', 'blinka', 'egen'].includes(g.liv.typ) ? 1 : 0)] : [T.lat + 1.5, T.lat + 2.5];   // det som stannar i bild tonar bort
  T.hejda = T.ut[1] - 0.8;   // "Hej då!" medan saken försvinner
  const SLUT = MIX ? Math.max(T.ut[1] + MIX_SLUT, HEJ ? T.hejda + dHejda + 0.4 : 0) : Math.max(T.ut[1] + 0.5, T.hejda + dHejda + 0.4);
  // kalendern: luckan stängs över det tomma papperet; kritan poppar fram bakom luckan när den öppnas
  const DURATION = KAL ? KAL.slut(T.ut[1] + 0.2) : SLUT, KRITA_IN = MIX ? MIX_KRITA : KAL ? KAL.oppnar + 0.3 : 0;

  // ritningen: ytor som klipps (klipp: '<id>') läggs först, så att konturen hamnar ovanpå sin fyllnad
  const vax = el('g', { filter: 'url(#vax)' }, ritning), klipp = {};
  for (const id of new Set(S.map(s => s[5]).filter(Boolean))) {
    el('path', { d: g.klippD?.[id] ?? S.find(s => s[0] === id)[1] }, el('clipPath', { id: 'k-' + id }, defs));
    klipp[id] = el('g', { 'clip-path': `url(#k-${id})` }, vax);
  }
  const drag = {};
  for (const [id, d, farg, bredd, , k] of S) drag[id] = (g.mjuk ? mjuktStreck : streck)(k ? klipp[k] : vax, d, farg, bredd);
  for (const id in klipp) if (drag[id]) g.under?.includes(id) ? klipp[id].after(drag[id]) : vax.appendChild(drag[id]);   // konturerna överst; under: ['skal'] = bakom det som fylls senare
  // bilden teckningen blir på svaret: kropp och hjul, laddade innan render.mjs börjar
  const B = g.bild, bildG = B && el('g', { opacity: 0, transform: `translate(${B.x} ${B.y}) scale(${B.skala})` }, ritning);
  const bildHjul = [...(B?.hjul ?? []), ...(B?.sving ? [B.sving] : [])].map(([fil, p, r]) => [p, fil, r ?? B.radie]);
  const ladda = fil => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = '/' + fil; });
  const bildBen = (B?.ben ?? []).map((par, i) => par.map(([fil, p]) => [i, p, fil]));   // benen först, så att kroppen ligger över
  for (const ben of bildBen.flat()) { await ladda(ben[2]); ben.push(el('image', { href: '/' + ben[2], width: 1024, height: 1024 }, bildG)); }
  const lager = [[0, B?.fil], ...bildHjul];   // hjulBakom: hjulen under kroppen (cykelns ram ligger över hjulen)
  if (B?.hjulBakom) lager.push(lager.shift());
  for (const [, fil] of lager.filter(([, f]) => f)) {
    await ladda(fil);
    const im = el('image', { href: '/' + fil, width: 1024, height: 1024 }, bildG);
    if (fil !== B.fil) bildHjul.find(h => h[1] === fil).push(im);
  }
  // liv.rotor [x, y, halv bredd] i bildens px: helikopterns huvudrotor från sidan, en grå list som blir smal och bred när den snurrar
  const rotorG = g.liv?.rotor && B && el('rect', { fill: '#8F9198', height: 20, rx: 10 }, bildG);
  const ogon = (B?.oga ? Array.isArray(B.oga[0]) ? B.oga : [B.oga] : []).map(([cx, cy, r, fill = '#2B2523']) =>
    [r, el('ellipse', { cx, cy, rx: r, ry: r, fill }, bildG),
     B.glans && el('circle', { cx: cx + r * 0.3, cy: cy - r * 0.35, r: r * 0.3, fill: '#fff' }, bildG)]);   // glans: vit prick i ögat, borta när det blinkar
  if (B?.ansikte) bildG.insertAdjacentHTML('beforeend', B.ansikte);   // ansikte: nos, mun, kind (SVG i bildens 1024-ruta), ovanpå bilden
  const VATTEN = g.liv?.vatten, vattenG = VATTEN && el("g", { opacity: 0, "pointer-events": "none" }, ritning);
  // egen (städmixen, 2026-12-29): saken gör något eget och tonar bort. liv.lager({ bak, inne, fram, el }) ritar en gång i bildens px (liv.px = ruta),
  // liv.rita(u) varje bildruta (u = sekunder sedan livet började, negativ före), liv.ror(u) flyttar saken, liv.krita(u) styr kritan
  let egna;
  if (g.liv?.typ === 'egen') {
    const [x0, y0] = g.liv.px.P(0, 0), nytt = () => el('g', { transform: `translate(${x0} ${y0}) scale(${g.liv.px.f})`, opacity: 0 });
    egna = { bak: nytt(), inne: nytt(), fram: nytt(), el };
    ritning.append(egna.inne); ritning.parentNode.before(egna.bak); ritning.parentNode.after(egna.fram);
    g.liv.lager?.(egna);
  }
  let skugga;   // mjuk: en svag skugga på papperet under saken, från svaret
  if (g.mjuk) {
    defs.insertAdjacentHTML('beforeend', '<radialGradient id="markskugga"><stop stop-color="#5B4A36" stop-opacity=".26"/><stop offset="1" stop-color="#5B4A36" stop-opacity="0"/></radialGradient>');
    const rx = vax.getBBox().width * (g.skugga ?? 0.52);
    skugga = el('ellipse', { rx, ry: rx * 0.16, fill: 'url(#markskugga)', opacity: 0 }); ritning.parentNode.before(skugga);
  }
  const kantG = kant.lagg(ritning, { andel: 0.025 }), KANT = kantG.getAttribute('filter');   // ritat i kod; 0,025 (inte 0,01) så att kanten syns på det ljusa papperet i 9:16
  // ton: 0.66 = en tonad linje längs sakens ytterkant, i sakens egna färger gånger 0,66 (ljusa saker på ljust papper, Sanna 2026-12-13).
  // Linjen ligger inne i saken, så formen och den vita kanten är som förut; nästan vita punkter (inbakad vit kant) får ingen linje.
  let tonB, tonA;
  if (g.ton) {
    const f = defs.querySelector(KANT.slice(4, -1)), m = f.querySelector('feMerge');
    m.insertAdjacentHTML('beforebegin', `<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="tb"/>
      <feComponentTransfer in="tb" result="ty"><feFuncA type="linear" slope="12" intercept="-7.7"/></feComponentTransfer>
      <feComponentTransfer in="tb" result="ti"><feFuncA type="linear" slope="20" intercept="-18"/></feComponentTransfer>
      <feComposite in="ty" in2="ti" operator="out" result="band"/>
      <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -5 -5 -5 0 14.5" result="ejvit"/>
      <feComposite in="band" in2="ejvit" operator="in" result="band"/>
      <feColorMatrix in="SourceGraphic" type="saturate" values="1.5" result="tf"/>
      <feColorMatrix in="tf" values="${g.ton} 0 0 0 0  0 ${g.ton} 0 0 0  0 0 ${g.ton} 0 0  0 0 0 1 0" result="tf"/>
      <feComposite in="tf" in2="band" operator="in" result="tl"/>
      <feComponentTransfer in="tl" result="ton"><feFuncA type="linear" slope="0"/></feComponentTransfer>`);
    m.insertAdjacentHTML('beforeend', '<feMergeNode in="ton"/>');
    tonB = f.querySelector('feGaussianBlur'); tonA = f.querySelector('[result="ton"] feFuncA');
  }
  kritaG.innerHTML = `<g><use href="#krita-form" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>
    <g filter="url(#vax)"><use class="farg" href="#krita-form" stroke-width="11" stroke-linejoin="round"/>
    <path d="M-19 -78 Q0 -84 19 -78 L19 -232 Q0 -238 -19 -232 Z" fill="#fff" opacity=".35"/></g></g>`;
  const kritfarg = f => f === FARG.svart ? '#3B3431' : f;
  const MK = {};   // klistermärkets linjeände (ut.spets), för kritan
  const VANTA = LIGG ? [1150, 820] : [930, 560], UT = [1250, 300];   // 16:9: kritan väntar till höger om teckningen (ovanför klipps den)

  function kritan(t) {
    const egen = t >= T.liv[0] && g.liv?.krita?.(t - T.liv[0]); if (egen) return egen;
    const i = S.findIndex(s => t < T[s[0]][1]);
    if (t < T[id0][0]) { const [x, y] = drag[id0].spets(0), t0 = KRITA_IN; return { p: [x, y - 10 * Math.sin(t * 4)], syns: t > t0 + 0.05, sk: pop((t - t0) / 0.5), farg: S[0][2] }; }   // väntar och gungar lätt under introt
    if (i >= 0) {
      const [id, , farg] = S[i], [a, b] = T[id];
      if (t >= a) { const p = drag[id].spets(inUt(del([a, b], t))); return { p: [p[0], p[1] + (g.mjuk ? 0 : Math.sin(t * 107) * 1.2)], farg }; }
      const q = drag[S[i - 1][0]].spets(1), r = drag[id].spets(0), k = inUt(del([T[S[i - 1][0]][1], a], t));   // lyfter till nästa streck
      const hojd = g.mjuk ? Math.min(110, 30 + 0.15 * Math.hypot(r[0] - q[0], r[1] - q[1])) : 50;
      return { p: [lerp(q[0], r[0], k), lerp(q[1], r[1], k) - hojd * Math.sin(Math.PI * k)], farg: g.mjuk ? `color-mix(in srgb, ${kritfarg(farg)} ${(100 * k).toFixed(1)}%, ${kritfarg(S[i - 1][2])})` : farg };
    }
    // gissningspausen: kritan väntar uppe till höger och gungar lugnt, och efter svaret lyfter den ut (före livet)
    const slut = drag[sist].spets(1), k = inUt(del([T.klar, T.klar + 0.8], t)), u = g.bokstav ? 0 : inUt(del([T.saga + 0.3, T.lat], t)) ** 1.6;
    const vila = [lerp(slut[0], VANTA[0], k), lerp(slut[1], VANTA[1], k) + Math.sin(t * 3.7) * 7 * k];
    // bokstaven: kritan flyger i en båge till märket, ritar bokstaven med spetsen i linjens ände och lyfter sedan ut
    if (g.bokstav && t >= T.bokstav && MK.spets) {
      const SKL = (g.skala ?? 1.2) * (LIGG ? LIGG_SKALA : 1), [mx, my] = g.mitt ?? [603, 950], [cx, cy] = LIGG ? [960, 560] : [540, 860];
      const sp = [(MK.spets[0] - cx) / SKL + mx, (MK.spets[1] - cy) / SKL + my], [a, b] = T.bokRit, LIN = '#6B3F1D';
      if (t < a) { const e = inUt(del([T.bokstav, a], t)); return { p: [lerp(vila[0], sp[0], e), lerp(vila[1], sp[1], e) - 80 * Math.sin(Math.PI * e)], farg: LIN }; }
      if (t < b) return { p: [sp[0], sp[1] + Math.sin(t * 107) * 1.2], farg: LIN };
      const e = inUt(del([b + 0.2, T.lat], t)) ** 1.6;
      return { p: [lerp(sp[0], UT[0], e), lerp(sp[1], UT[1], e)], syns: e < 1, farg: LIN };
    }
    return { p: [lerp(vila[0], UT[0], u), lerp(vila[1], UT[1], u)], syns: u < 1, farg: S.at(-1)[2] };
  }

  // livet: en enkel rörelse som passar saken, bara åt det håll den redan tittar (urklipp vänds aldrig och snurrar inte).
  // ga: går ut ur bild med lugna steg; benparen (liv.ben) svänger växelvis kring sin topp.
  function liv(t) {
    const L = g.liv, k = del(T.liv, t), r = L?.riktning ?? 1;
    if (!L || k <= 0) return { dx: 0, dy: 0, vrid: 0, ben: 0 };
    if (L.typ === 'egen') return { dx: 0, dy: 0, vrid: 0, ben: 0, ...L.ror?.(t - T.liv[0]) };
    // takt = steg i sekunden (2,4), studs = px upp i varje steg (9), pick = så många gånger den först pickar (hönan; 0,6 s
    // styck, hela teckningen lutar fram kring fötterna) innan den går.
    if (L.typ === 'ga') {
      const pk = (L.pick ?? 0) * 0.6, tt = t - T.liv[0] - pk, kg = clamp(tt / (T.liv[1] - T.liv[0] - pk));
      if (tt < 0) return { dx: 0, dy: 0, vrid: 20 * Math.sin(Math.PI * ((t - T.liv[0]) / 0.6 % 1)) ** 2, ben: 0 };
      const fas = tt * (L.takt ?? 2.4) * Math.PI, start = clamp(kg / 0.15);   // mjuk start
      return { dx: r * 950 * BRED * (kg < 0.2 ? kg * kg / 0.4 : kg - 0.1) / 0.9, dy: -(L.studs ?? 9) * Math.abs(Math.sin(fas)) * start,
        vrid: (L.vagga ?? 1.5) * Math.sin(fas) * start, ben: 12 * Math.sin(fas) * start };
    }
    // skuttaut: liv.hopp mjuka skutt ut ur bild; på marken hukar den (landning och ansats i ett), i luften flyger den i en båge
    // och sträcker på sig lite. Den rör sig bara framåt i luften, så den glider aldrig på marken.
    if (L.typ === 'skuttaut') {
      const n = L.hopp ?? 5, h = k * n, i = Math.min(n - 1, Math.floor(h)), u = h - i, MARK = 0.32, v = clamp((u - MARK) / (1 - MARK)), hj = 4 * v * (1 - v);
      const huk = u < MARK ? Math.sin(Math.PI * u / MARK) ** 2 : 0, ut = VW / 2 / (g.skala ?? 1.2) + 420;
      return { dx: r * ut * (i + v) / n, dy: -(L.studs ?? 70) * hj, vrid: r * 4 * Math.sin(2 * Math.PI * v) * -1, ben: 0,
        sx: 1 + 0.045 * huk - 0.025 * hj, sy: 1 - 0.06 * huk + 0.035 * hj };
    }
    // kor: kör iväg, långsamt först och sedan fortare, med små skumpningar; hjulen (liv.hjul) rullar med vägen
    if (L.typ === 'kor') {
      const tt = t - T.liv[0], b = BANA.find(b => tt < b.t1) ?? BANA.at(-1), kb = inUt(del([b.t0, b.t1], tt));
      const dx = r * lerp(b.dx0, b.dx, kb), rullar = b.dx !== b.dx0 && kb < 1;
      const dy = (rullar ? -4 * Math.abs(Math.sin(tt * 9)) : 0) - (b.hopp ? 34 * Math.sin(Math.PI * del([0.4, 0.6], kb)) : 0);
      return { dx, dy, vrid: 0, ben: 0, rull: dx / 58 * 180 / Math.PI };
    }
    // studsa: varje steg i banan är ett skutt i en båge, [sekunder, dx, ljud vid landningen, höjd]; bollen rullar med
    // sträckan kring sin mitt (liv.mitt, liv.radie)
    if (L.typ === 'studsa') {
      const tt = t - T.liv[0], b = BANA.find(b => tt < b.t1) ?? BANA.at(-1), kb = del([b.t0, b.t1], tt);
      const dx = r * lerp(b.dx0, b.dx, kb);
      return { dx, dy: -(b.hopp ?? 0) * 4 * kb * (1 - kb), vrid: 0, ben: 0, snurr: dx / L.radie * 180 / Math.PI };
    }
    // hoppa: ett hopp per steg i liv.bana ([sekunder, dx, ljud?]; ljudet kommer i landningen före steget), på platsen med
    // dx 0 och ut med dx ca 1100; i varje landning puffar lite sand upp ur öppningen (liv.sand = [x, y]) och tonar bort.
    // Ett steg [sekunder, 0, ljud, 'hall'] häller i stället: saken tippar åt höger kring sitt nedre högra hörn (liv.horn),
    // sanden rinner ut i en stråle och blir en liten hög på marken, och den reser sig igen; högen tonar bort i sista steget
    if (L.typ === 'hoppa') {
      const tt = t - T.liv[0], b = BANA.find(b => tt < b.t1) ?? BANA.at(-1), kb = del([b.t0, b.t1], tt), [sx, sy] = L.sand;
      L.sandG ??= ritning.parentNode.insertBefore(el('g', { filter: 'url(#vax)' }), L.farg ? ritning.nextSibling : ritning);   // snö (farg) framför; sand bakom och utanför ritning: ingen vit kant, sanden stannar där den kom, och hinken hoppar framför högen
      const SAND = L.farg ?? '#D9AE6A';   // sandfärgad krita (farg: snö för snögubben)
      let svg = BANA.slice(1).filter((b, i) => !b.hopp && BANA[i].hopp !== 'hall').flatMap(({ t0, dx0 }) => [-1.6, -0.9, -0.3, 0.3, 0.9, 1.6].map(v => {
        const u = tt - t0, upp = 640 - 90 * Math.abs(v), uMax = upp / 1400;   // sekunder sedan landningen; slut när den är nere i hinken
        return u < 0 || u > uMax ? '' : `<circle cx="${sx + r * dx0 + v * (30 + 200 * u)}" cy="${sy - upp * u + 1400 * u * u}"
          r="15" fill="${SAND}" opacity="${1 - u / uMax}"/>`;
      })).join('');
      const H = BANA.find(b => b.hopp === 'hall'), [hx, hy] = L.horn, MARK = hy + 2, GRAD = 65;   // 65°: öppningen hamnar en bit över marken, så att sanden hinner rinna
      const tipp = s => s < 0.22 ? inUt(s / 0.22) : s < 0.78 ? 1 : 1 - inUt((s - 0.78) / 0.22);   // tippar, häller, reser sig
      const lapp = s => {   // öppningens kant (sanden rinner ut där), vriden kring hörnet
        const a = tipp(s) * GRAD * Math.PI / 180, x = sx + 230 - hx, y = sy - hy;   // högra hörnet av öppningen
        return [hx + H.dx0 + x * Math.cos(a) - y * Math.sin(a), hy + x * Math.sin(a) + y * Math.cos(a)];
      };
      if (H) {
        const u = tt - H.t0, sek = H.t1 - H.t0, fall = 0.35, rinn = [0.3 * sek, 0.75 * sek];   // rinner medan den ligger tippad
        for (let e = rinn[0]; e < rinn[1]; e += 0.03) {   // sandkorn: släpps ur öppningen och faller till marken
          const a = u - e; if (a < 0 || a > fall) continue;
          const [x0, y0] = lapp(e / sek), j = Math.sin(e * 91) * 10;
          svg += `<circle cx="${x0 + 40 + 120 * a + j}" cy="${Math.min(MARK - 10, y0 + 2400 * a * a)}" r="${13 + (e * 97 % 5)}" fill="${SAND}"/>`;
        }
        const mangd = clamp((u - rinn[0] - fall) / (rinn[1] - rinn[0])), [px] = lapp(0.5), bort = 1 - del([BANA.at(-1).t0, BANA.at(-1).t1], tt);
        if (mangd > 0) svg += `<path d="M${px - 10 - 100 * mangd} ${MARK} Q${px + 50} ${MARK - 260 * mangd} ${px + 90 + 30 * mangd} ${MARK} Z"
          fill="${SAND}" opacity="${bort}"/>`;   // högen växer medan sanden kommer
      }
      L.sandG.innerHTML = svg;
      if (b.hopp === 'hall') {   // vrid kring hörnet: samma som att vrida kring mitten och flytta
        const a = tipp(kb) * GRAD, rad = a * Math.PI / 180, [mx, my] = g.mitt ?? [603, 950], ox = hx - mx, oy = hy - my - 290;
        return { dx: r * b.dx0 + ox - ox * Math.cos(rad) + oy * Math.sin(rad), dy: oy - ox * Math.sin(rad) - oy * Math.cos(rad), vrid: a, ben: 0 };
      }
      return { dx: r * lerp(b.dx0, b.dx, kb), dy: -70 * Math.sin(Math.PI * kb), vrid: 0, ben: 0 };
    }
    // skutta: skuttar ut med små lugna hopp (liv.hopp, 5) och lutar nosen upp i språnget; benen (liv.ben) dras in i luften
    if (L.typ === 'skutta') {
      const u = k * (L.hopp ?? 5) % 1, luft = Math.sin(Math.PI * u);
      return { dx: r * 1000 * BRED * k, dy: -60 * luft, vrid: -4 * r * Math.sin(2 * Math.PI * u), ben: 14 * luft };
    }
    // gunga: gungar fram och tillbaka kring toppen (liv.vridpunkt), lugnar sig och står still; bara liv.del rör sig
    if (L.typ === 'gunga') {
      const tt = t - T.liv[0];
      // grad/period: mindre och lugnare för saker som står på bordet (mjölkglaset vickar 4°)
      return { dx: 0, dy: 0, vrid: 0, ben: 0, sving: (L.grad ?? 16) * Math.sin(tt * 2 * Math.PI / (L.period ?? 1.7)) * (1 - k) * clamp(tt / 0.5) };
    }
    // flyta: guppar på vågorna och glider efter liv.bana ([sekunder, dx], som kor); flyga: rullar fram, lyfter snett
    // uppåt med nosen lite upp och flyger ut åt höger (liv.sek)
    if (L.typ === 'flyta') {
      const tt = t - T.liv[0], b = BANA.find(b => tt < b.t1) ?? BANA.at(-1), s = clamp(tt / 0.5);
      return { dx: r * lerp(b.dx0, b.dx, inUt(del([b.t0, b.t1], tt))), dy: 12 * Math.sin(tt * 3.4) * s, vrid: 2.5 * Math.sin(tt * 3.4 - 1) * s, ben: 0 };
    }
    if (L.typ === 'flyga') {
      const dx = 1500 * BRED * k * k, upp = Math.max(0, dx - 250), tt = t - T.liv[0];
      // flax: bildens sving (vingen) slår 4 gånger i sekunden, uppslaget långsammare än nedslaget (som 043:s fåglar)
      const f = (tt * 4) % 1, slag = f < 0.6 ? f / 0.6 : 1 - (f - 0.6) / 0.4;
      return { dx: r * dx, dy: -0.5 * upp, vrid: -12 * r * clamp(upp / 250), ben: 0, sving: L.flax ? L.flax * inUt(slag) * clamp(tt / 0.3) : 0 };
    }
    // lyfta (helikoptern, 2026-12-08): rotorn (liv.rotor, ritas i kod) varvar upp, den lyfter rakt upp och svävar en stund,
    // och flyger sedan ut uppe till höger med nosen lite nedåt
    if (L.typ === 'lyfta') {
      const tt = t - T.liv[0], upp = inUt(clamp((tt - 0.8) / 1.2)), ut = clamp((tt - 2.2) / ((L.sek ?? 4.4) - 2.2)) ** 2, sv = clamp(tt - 0.8);
      return { dx: r * 1400 * BRED * ut, dy: -150 * upp - 700 * ut + 8 * Math.sin(tt * 5) * sv, vrid: 7 * r * clamp(ut * 6) + 1.5 * Math.sin(tt * 3.1) * sv, ben: 0 };
    }
    // raket (Mix 10, 2026-12-17): skakar en sekund på marken och åker sedan rakt upp ur bild, fortare och fortare (liv.sek)
    if (L.typ === 'raket') {
      const tt = t - T.liv[0], sk = clamp(tt / 0.3) * (1 - clamp((tt - 1.0) / 0.4)), upp = clamp((tt - 1.0) / ((L.sek ?? 3.4) - 1.0)) ** 2;
      return { dx: 4 * Math.sin(tt * 47) * sk, dy: -1900 * upp, vrid: 0.8 * Math.sin(tt * 39) * sk, ben: 0 };
    }
    // drake: dansar i vinden (lutar fram och tillbaka kring snörets fäste nedtill), stiger och seglar ut uppe till höger
    if (L.typ === 'drake') {
      const tt = t - T.liv[0], ut = inUt(clamp((k - 0.3) / 0.7));
      return { dx: r * (60 * Math.sin(tt * 1.6) + 1300 * BRED * ut), dy: -90 * inUt(clamp(tt / 1.2)) - 25 * Math.sin(tt * 2.6) - 1000 * ut,
        vrid: 10 * Math.sin(tt * 2.3) * clamp(tt / 0.6), ben: 0 };
    }
    // yra: saken står kvar; lite sand yr upp ur den vid liv.puffar (sekunder) från punkterna i liv.sand och lägger sig igen
    if (L.typ === 'yra') {
      const tt = t - T.liv[0];
      L.sandG ??= ritning.parentNode.insertBefore(el('g', { filter: 'url(#vax)' }), ritning.nextSibling);   // framför lådan
      L.sandG.innerHTML = L.puffar.flatMap(p => L.sand.flatMap(([sx, sy], j) => [-1.6, -1, -0.4, 0.3, 0.9, 1.5].map(v => {
        const u = tt - p - j * 0.08, upp = 1150 - 150 * Math.abs(v), uMax = upp / 1400;
        return u < 0 || u > uMax ? '' : `<circle cx="${sx + v * (20 + 90 * u)}" cy="${sy - upp * u + 1400 * u * u}" r="16" fill="#D9AE6A"/>`;
      }))).join('');
      return { dx: 0, dy: 0, vrid: 0, ben: 0 };
    }
    // glida: kritan kommer tillbaka, sätter sig överst på liv.spar (en path i teckningens ruta) och glider ner och ut;
    // banan är fyra faser [[sek, 0], [sek, 0], [sek, 0, 'wiii'], [sek, 0]]: flyger dit, sitter, glider ner, åker ut
    if (L.typ === 'glida') {
      const tt = t - T.liv[0], i = BANA.findIndex(b => tt < b.t1), b = BANA.at(i) ?? BANA.at(-1), kb = del([b.t0, b.t1], tt);
      L.p ??= el('path', { d: L.spar }, defs);
      L.kG ??= kritaG.parentNode.appendChild(kritaG.firstChild.cloneNode(true));
      L.kG.querySelector('.farg').setAttribute('fill', kritfarg(S.at(-1)[2]));
      const pa = s => { const q = L.p.getPointAtLength(L.p.getTotalLength() * clamp(s)); return [q.x, q.y]; };
      const pos = s => {   // punkt på spåret, kritan ligger längs det med spetsen först, en bit ovanför
        const [x, y] = pa(s), [x1, y1] = pa(Math.min(s, 0.99)), [x2, y2] = pa(Math.min(s, 0.99) + 0.01), n = Math.hypot(x2 - x1, y2 - y1), tx = (x2 - x1) / n, ty = (y2 - y1) / n;
        return [x + ty * 26, y - tx * 26, Math.atan2(-tx, ty) * 180 / Math.PI];
      };
      let x, y, a;
      if (i === 0) { const [x1, y1, a1] = pos(0), e = inUt(kb); x = lerp(UT[0], x1, e); y = lerp(UT[1], y1, e) - 120 * Math.sin(Math.PI * e); a = lerp(38, a1, e); }
      else if (i === 1) [x, y, a] = pos(0);
      else if (i === 2) [x, y, a] = pos(kb * kb);
      else { [x, y, a] = pos(1); x += 1000 * BRED * kb; }
      L.kG.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(0.7)`);
      return { dx: 0, dy: 0, vrid: 0, ben: 0 };
    }
    // blinka: saken står kvar och tindrar: för varje steg i liv.bana ([sekunder, 0, ljud]) sväller den lugnt kring sin
    // mitt (liv.mitt) och vaggar lite, och sedan tonar den bort
    if (L.typ === 'blinka') {
      const tt = t - T.liv[0], b = BANA.find(b => tt < b.t1) ?? BANA.at(-1), kb = del([b.t0, b.t1], tt), s = 0.1 * Math.sin(Math.PI * kb) ** 2;
      return { dx: 0, dy: s * ((g.mitt ?? [603, 950])[1] + 290 - L.mitt[1]), vrid: 4 * Math.sin(2 * Math.PI * kb), ben: 0, skala: 1 + s };
    }
    // falla: seglar lugnt ner och ut ur bild i pendelsvängar, som ett löv (liv.sek); lutar åt det håll den svänger
    if (L.typ === 'falla') {
      const s = Math.sin(3 * Math.PI * k) * clamp(k / 0.15);
      return { dx: 160 * BRED * s, dy: 1300 * k * k, vrid: 14 * s, ben: 0 };
    }
    throw new Error(`liv.typ "${L.typ}" finns inte än; se gissa-teckningen/SKILL.md`);
  }

  function rita(t) {
    for (const [id] of S) drag[id].rita(inUt(del(T[id], t)));
    // svaret: teckningen poppar och får den vita kanten; på lätet ett litet hopp, sedan blir den levande
    const p = t > T.svar ? 1 + 0.08 * Math.sin(Math.PI * clamp((t - T.svar) / 0.5)) : 1;
    const hopp = (g.lat ? -28 : 0) * Math.sin(Math.PI * del([T.lat, T.lat + 0.45], t)), [mx, my] = g.mitt ?? [603, 950], L = liv(t);
    // mjuk: teckningen vaggar svagt kring foten medan barnet gissar, och stilla igen till svaret
    if (g.mjuk) L.vrid += 1.1 * Math.sin(2 * Math.PI * 0.45 * (t - T.tyst)) * clamp((t - T.tyst) / 0.6) * clamp((T.svar - t) / 0.6);
    if (skugga) {
      const luft = clamp(-(hopp + L.dy) / 110), s = 1 - 0.3 * luft;
      skugga.setAttribute('transform', `translate(${mx + L.dx} ${my + 288}) scale(${s} ${s})`);
      skugga.setAttribute('opacity', (inUt(del([T.svar + 0.2, T.svar + 0.7], t)) * (1 - 0.5 * luft) * (1 - del(T.ut, t))).toFixed(3));   // tonar bort med saken
    }
    t >= T.svar ? kantG.setAttribute('filter', KANT) : kantG.removeAttribute('filter');
    ritning.setAttribute('transform', `translate(${mx + L.dx} ${my + 290 + hopp + L.dy}) rotate(${L.vrid}) scale(${p * (L.skala ?? 1) * (L.sx ?? 1)} ${p * (L.skala ?? 1) * (L.sy ?? 1)}) translate(${-mx} ${-my - 290})`);
    KAL?.rita(t);
    if (egna) {
      g.liv.rita?.(t - T.liv[0]);
      const syns = 1 - del(T.ut, t); egna.inne.setAttribute('opacity', del([T.svar, T.svar + 0.35], t)); for (const n of ['bak', 'fram']) egna[n].setAttribute('opacity', syns);
    }
    if (FG) document.getElementById('marke').innerHTML = klistermarke(t, { x: LIGG ? 230 : 210, y: LIGG ? 230 : 330, d: LIGG ? 250 : 260,   // vänster hörn: kritan väntar till höger
      t0: T.farg + 0.3, t1: T.ut[1], skiva: FG, tilt: -5 });
    if (g.bokstav) document.getElementById('marke').innerHTML = klistermarke(t, { x: LIGG ? 1720 : 210, y: LIGG ? 210 : 330, d: LIGG ? 230 : 260,
      t0: T.bokstav, t1: T.ut[1], bokstav: g.bokstav.tecken, tilt: -5, ritFran: 0.5, ritSek: RITB, ut: MK });
    (g.liv?.ben ?? []).forEach((par, i) => par.forEach(id => {
      if (!drag[id]) return;   // teckningen kan rita benen i kroppens kontur (bokstäverna F–I); då svänger bara bildens ben
      const [x, y] = drag[id].spets(0);
      drag[id].setAttribute('transform', `rotate(${(i ? -L.ben : L.ben).toFixed(2)} ${x} ${y})`);
    }));
    for (const id of g.liv?.del ?? []) for (const e of [drag[id], klipp[id]])   // klipp[id]: fyllnaden som klipps av konturen
      e?.setAttribute('transform', `rotate(${(L.sving ?? 0).toFixed(2)} ${g.liv.vridpunkt.join(' ')})`);
    for (const id of g.liv?.hjul ?? []) {   // spiralerna börjar i mitten, så spets(0) är navet
      const [x, y] = drag[id].spets(0);
      drag[id].setAttribute('transform', `rotate(${(L.rull ?? 0).toFixed(1)} ${x} ${y})`);
    }
    if (B) {   // på svaret tonar teckningen över i bilden, mitt i poppen
      const b = del([T.svar, T.svar + 0.35], t);
      // mjuk: bilden tonar in ovanpå den täckande teckningen, som sedan tonar bort under (annars syns papperet igenom mitt i)
      vax.style.opacity = g.mjuk ? 1 - del([T.svar + 0.35, T.svar + 0.6], t) : 1 - b; bildG.setAttribute('opacity', b);
      for (const [i, [x, y], , im] of bildBen.flat()) im.setAttribute('transform', `rotate(${(i ? -L.ben : L.ben).toFixed(2)} ${x} ${y})`);
      const f = ((t - T.svar) % 3 + 3) % 3, slut = f > 1.2 && f < 1.35 ? Math.abs(Math.cos(Math.PI * (f - 1.2) / 0.15)) : 1;
      if (rotorG) {   // varvar upp på 0,8 s (vinkeln växer med tiden i kvadrat), sedan jämnt fort
        const [rx, ry, hw] = g.liv.rotor, u = Math.max(0, t - T.liv[0]), v = u < 0.8 ? 14 * u * u : 8.96 + 22.4 * (u - 0.8);
        const w = hw * Math.max(0.08, Math.abs(Math.cos(v)));
        rotorG.setAttribute('x', (rx - w).toFixed(1)); rotorG.setAttribute('y', ry - 10); rotorG.setAttribute('width', (2 * w).toFixed(1));
      }
      for (const [r, e, gl] of ogon) { e.setAttribute('ry', (r * Math.max(0.12, slut)).toFixed(1)); gl?.setAttribute('opacity', slut > 0.6 ? 1 : 0); }   // blinkar var tredje sekund (0,15 s)
      for (const [[x, y], fil, r, im] of bildHjul) im.setAttribute('transform',
        `rotate(${(fil === B.sving?.[0] ? L.sving ?? 0 : L.dx / r * 180 / Math.PI).toFixed(1)} ${x} ${y})`);
    }
    if (g.liv?.typ === 'studsa') {   // bollen rullar kring sin mitt, både teckningen och bilden
      const [cx, cy] = g.liv.mitt, a = (L.snurr ?? 0).toFixed(1);
      vax.setAttribute('transform', `rotate(${a} ${cx} ${cy})`);
      B && bildG.setAttribute('transform', `translate(${B.x} ${B.y}) scale(${B.skala}) rotate(${a} ${(cx - B.x) / B.skala} ${(cy - B.y) / B.skala})`);
    }
    // Valfritt vatten: deterministiskt även vid seek och bildruterendering.
    if (vattenG) {
      const u = t - T.liv[0], a = clamp(u / .45) * clamp((T.liv[1] - t) / .55);
      vattenG.setAttribute('opacity', a.toFixed(3));
      if (!a) vattenG.innerHTML = '';
      else if (VATTEN.typ === 'kran') {
        const [x0, y0] = VATTEN.fran, [x1, y1] = VATTEN.till;
        const w = VATTEN.bredd ?? 8, f = Math.sin(u * 11) * 2;
        vattenG.innerHTML = `<path d="M${x0} ${y0} Q${(x0+x1)/2+f} ${(y0+y1)/2} ${x1} ${y1}" fill="none" stroke="#77BFDF" stroke-width="${w}" stroke-linecap="round"/>`
          + `<path d="M${x0} ${y0} Q${(x0+x1)/2+f} ${(y0+y1)/2} ${x1} ${y1}" fill="none" stroke="#E3F4FB" stroke-width="${w*.4}" stroke-linecap="round" stroke-dasharray="14 22" stroke-dashoffset="${(-u*110).toFixed(1)}"/>`;   // ljusa stänk som rinner nedåt
      } else if (VATTEN.typ === 'spola') {
        const [cx, cy] = VATTEN.mitt, { rx, ry } = VATTEN;
        const pt = a => [cx+rx*Math.cos(a), cy+ry*Math.sin(a)].join(' ');
        vattenG.innerHTML = [0, Math.PI].map(o => {
          const a = u*3+o;
          return `<path d="M${pt(a)} A${rx} ${ry} 0 0 1 ${pt(a+1.6)}" fill="none" stroke="#8DBDD8" stroke-width="6" stroke-linecap="round"/>`;
        }).join('');
      }
    }
    ritning.style.opacity = 1 - del(T.ut, t);
    const k = kritan(t);
    kritaG.style.display = k.syns === false ? 'none' : '';
    const kf = kritaG.querySelector('.farg'); kf.setAttribute('fill', kritfarg(k.farg));
    if (g.mjuk) {   // mycket ljus krita (vit, gräddvit, ljusblå): en tonad kontur, annars syns den inte mot papperet (Sanna 2026-12-13)
      const f = getComputedStyle(kf).fill, [R, G, B] = f.match(/[\d.]+/g).map(v => f.startsWith('rgb') ? v / 255 : +v), ljus = 0.3 * R + 0.59 * G + 0.11 * B;
      kf.setAttribute('stroke', `color-mix(in srgb, ${kritfarg(k.farg)} 45%, ${R - B > 0.02 ? '#7A4E28' : '#4A5560'})`); kf.setAttribute('stroke-opacity', del([0.84, 0.9], ljus).toFixed(2));
      kritaG.querySelector('use').setAttribute('stroke-width', 12 + 9 * del([0.84, 0.9], ljus));   // den vita kanten utanför linjen
    }
    kritaG.firstChild.setAttribute('transform', `translate(${k.p[0].toFixed(1)} ${k.p[1].toFixed(1)}) rotate(38) scale(${0.8 * (k.sk ?? 1)})`);
    boil(t);
    kant.uppdatera();
    tonA?.setAttribute('slope', del([T.svar + 0.35, T.svar + 0.6], t).toFixed(3));   // först när bilden täcker teckningen: i kritkornet blir annars hela teckningen mörk
    if (tonB) { const c = kantG.getScreenCTM(), r = kantG.ownerSVGElement.getBoundingClientRect(); tonB.setAttribute('stdDeviation', (9 * Math.max(r.width, r.height) / 1920 / Math.hypot(c.a, c.b)).toFixed(1)); }   // 9 px i bild
  }

  // ljud, i render.mjs format (t, fil från repots rot, vol × 0,4, loop, langd, fade); ss = var i filen den börjar.
  // Musiken sänks under pausen så att barnet hör tystnaden. Filer som saknas hoppas över; i förhandsvisningen läser
  // talsyntesen repliken i stället.
  // musiken ligger lågt och jämnt hela vägen, så att rösten alltid hörs; den tonas bara ut på slutet
  const musik = [{ t: 0, fil: BAD, musik: true, vol: UTL ? 0.4 : 0.55, langd: g.liv?.egenMusik ? T.liv[0] + 0.4 : DURATION, fade: 0.8 }];
  const ljud = [
    ...musik,
    { t: KRITA_IN + 0.05, fil: effekt('pop'), vol: 0.6 },
    ...(KAL ? KAL.ljud() : []),
    ...(HELLO ? [{ t: 0.3, fil: HELLO, vol: 2.5, tal: 'Hello!' }] : []),
    ...(MIX || N ? [] : [{ t: T0, fil: INTROFIL, vol: 2.5, tal: EN ? 'Guess the drawing!' : DE ? 'Rate mal, was der Malstift malt!' : PL ? 'Zgadnij, co rysuje kredka!' : 'Gissa teckningen!' }]),
    ...(HEJ && !N ? [{ t: T.hejda, fil: HEJDA, vol: 2.5, tal: EN ? 'Bye-bye!' : DE ? 'Tschüss!' : PL ? 'Pa, pa!' : 'Hej då!' }] : []),
    ...S.map(s => ({ t: T[s[0]][0], fil: effekt('skrrrrt-lang'), loop: true, langd: s[4] * TEMPO, vol: 4, fade: 0.1 })),
    { t: T.hmm, fil: HMM, vol: 2.2, tal: 'Hmm…' },
    ...(LJF ? [{ t: T.lat1, fil: LJ.lat, vol: 1.5, tal: g.latText }, { t: T.hor, fil: LJ.hor, vol: 2.5, tal: EN ? 'Do you hear that?' : 'Hör du?' },
      { t: T.lat2, fil: LJ.lat, vol: 1.5, tal: g.latText }, { t: T.vem, fil: LJ.vem, vol: 2.5, tal: EN ? 'Who makes that sound?' : 'Vem låter så?' }] : []),
    ...(LJF ? [] : [{ t: T.fraga, fil: FRAGA, vol: 2.5, tal: EN ? 'What can it be?' : DE ? 'Was wird das wohl?' : PL ? 'Co to będzie?' : 'Vad blir det?' }]),
    { t: T.svar, fil: effekt('pop'), vol: 0.7 }, { t: T.svar + 0.1, fil: effekt('pling'), vol: 0.5 },
    { t: T.svar, fil: FG ? FGLJUD : `${rmapp}svar.m4a`, vol: 2.5, tal: g.svar },
    ...(FG ? [{ t: T.farg + 0.3, fil: effekt('pop'), vol: 0.6 }] : []),
    ...(g.saga ? [{ t: T.saga, fil: `${rmapp}saga.m4a`, vol: 2.5, tal: g.saga }] : []),
    ...(g.bokstav ? [{ t: T.bokstav, fil: effekt('pop'), vol: 0.6 }, { t: T.bokSag, fil: g.bokstav.ljud, vol: 2.5, tal: g.bokstav.tecken }] : []),
    ...(RAD ? [{ t: T.rad, fil: `${rmapp}rad.m4a`, vol: 2.5, tal: g.bokstav.rad }] : []),
    ...(g.lat ? [{ t: T.lat, fil: effekt(g.lat), vol: 1.5, tal: g.latText }] : []),
    ...(g.liv?.klipp ?? []).map(([u, fil, mer]) => ({ t: T.liv[0] + u, fil, vol: 1.5, ...mer })),   // egen: [sekund i livet, fil, { vol, langd, fade, loop, tal }]
    ...(g.liv?.typ === 'skuttaut' ? Array.from({ length: (g.liv.hopp ?? 5) - 1 }, (_, i) => ({   // varje skutt, svagare ju längre bort
      t: T.liv[0] + (i + 0.32) * (T.liv[1] - T.liv[0]) / (g.liv.hopp ?? 5), fil: effekt('hopp-mjuk'), vol: 0.9 - 0.12 * i })) : []),
    ...[g.liv?.ljud ?? []].flat().map(l => ({ t: T.liv[0] + (g.liv.pick ?? 0) * 0.6, fil: effekt(l), loop: true, langd: T.liv[1] - T.liv[0] - (g.liv.pick ?? 0) * 0.6, vol: 1.5, fade: 0.6 })),   // ljud: en effekt eller flera samtidigt
    ...Array.from({ length: g.liv?.pick ?? 0 }, (_, i) => ({ t: T.liv[0] + i * 0.6 + 0.3, fil: effekt('pick'), vol: 1.5 })),   // näbben i marken
    ...BANA.filter(b => b.ljud).map(b => ({   // studsa: ljudet när skuttet landar; kor: i början, eller mitt på guppet; hall: när sanden börjar rinna
      t: T.liv[0] + (g.liv.typ === 'studsa' ? b.t1 : b.hopp === 'hall' ? b.t0 + 0.3 * (b.t1 - b.t0) : b.hopp ? (b.t0 + b.t1) / 2 : b.t0), fil: effekt(b.ljud), vol: 1.5 })),
  ];
  // nivåer per ljudfil, samma tabell för alla språk (x = gånger volymen; ss, langd, fade, fil ersätter; liv = samma fil som loop)
  const niva = await (await fetch('/produktion/youtube/shorts/gissa/ljudniva.json')).json();
  for (const c of ljud) {
    const { x = 1, liv, ...byt } = (c.loop ? niva[c.fil]?.liv : niva[c.fil]) ?? {};
    c.vol *= x; Object.assign(c, byt);
  }
  await Promise.all(ljud.map(async c => { if (!(await fetch('/' + c.fil, { method: 'HEAD' }).catch(() => ({}))).ok) c.fil = null; }));
  window.LJUD = ljud.filter(c => c.fil);
  window.DURATION = DURATION;
  window.seek = rita;
  window.render = rita;
  window.GISSA = { g, T, VANTA, UT, KRITA_IN, skala: (g.skala ?? 1.2) * (LIGG ? LIGG_SKALA : 1) };   // fframes/exportera.mjs läser den
  window.ready = true;   // render.mjs väntar på den
  if (render) { rita(0); return; }

  // ---------- förhandsvisningen ----------
  document.body.insertAdjacentHTML('beforeend', `<aside><button id="spela">▶ Spela</button><button id="om">↺ Om</button>
    <div id="tid"></div><p id="fas"></p><label><input type="checkbox" id="zon"> visa YouTube-zonen</label>
    <p style="opacity:.7">Saknade ljudfiler läses av talsyntesen.</p></aside>`);
  const sag = text => { const u = new SpeechSynthesisUtterance(text); u.lang = EN ? 'en-US' : DE ? 'de-DE' : PL ? 'pl-PL' : 'sv-SE'; u.rate = 0.8; speechSynthesis.speak(u); };
  const spela = c => {
    if (!c.fil) return c.tal && sag(c.tal);
    const a = new Audio('/' + c.fil); a.currentTime = c.ss ?? 0; a.volume = Math.min(1, c.vol * 0.4); a.loop = !!c.loop; a.play();
    if (c.langd) setTimeout(() => a.pause(), c.langd * 1000);
  };
  const FASER = [[T[id0][0], 'Kritan ritar (ledtrådar)'], [T.fraga, EN ? '"What can it be?"' : '"Vad blir det?"'], [T.tyst, `Paus ${PAUS} s – barnet gissar`],
    [T.svar, `Svaret: "${g.svar}"`], ...(g.saga ? [[T.saga, `"${g.saga}"`]] : []), [T.lat, 'Lätet'], [T.liv[0], 'Den blir levande'],
    [T.ut[1], 'Tomt papper (går runt)']];
  let start = null, senast = 0;
  const ruta = nu => {
    const tt = start === null ? senast : (nu - start) / 1000;
    if (start !== null) for (const c of ljud) if (c.t > senast - 1e-6 && c.t <= tt && (c.fil || c.tal)) spela(c);
    senast = tt;
    rita(Math.min(tt, DURATION));
    document.getElementById('tid').textContent = `${tt.toFixed(1)} / ${DURATION.toFixed(1)} s`;
    document.getElementById('fas').textContent = (FASER.filter(([a]) => tt >= a).at(-1) || [0, ''])[1];
    if (start !== null && tt >= DURATION) start = performance.now(), senast = -1e-3;   // går runt, som en Short
    requestAnimationFrame(ruta);
  };
  document.getElementById('spela').onclick = () => { start = performance.now() - senast * 1000; };
  document.getElementById('om').onclick = () => { speechSynthesis.cancel(); start = performance.now(); senast = -1e-3; };
  document.getElementById('zon').onchange = e => document.body.classList.toggle('visa-zon', e.target.checked);
  window.hoppa = t => { senast = t; };   // för att granska en bildruta: hoppa(12)
  requestAnimationFrame(ruta);
}

window.gissa = { kor, spiral, sick, ruta, FARG, streck, DEFS, boil };   // streck och DEFS: ABC-provet (alfabet/abc-prov)
})();
