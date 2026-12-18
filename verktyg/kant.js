// Vita klistermärkeskanter för alla Lilla Kritan-scener (skill: vita-kanter). Läses in direkt efter kit.js:
//   <script src="../../../../verktyg/kant.js"></script>
// Regel (Sanna, 2026-11-05): kanten i färdig bild = 3 px + 1 % av sakens höjd i bild. Stora saker får lite tjockare kant,
// små och långt borta behåller alltid sin. Nästan hel vit, lite kritkorn, lätt handklippt kant.
// PNG-figurer och -saker har redan en inbakad kant på ca 1 % av höjden (klippsteget, vit_kant i bygg.py), så de får bara
// grundkanten ovanpå (andel 0, standard). Saker utan inbakad kant (ritade i kod) får andel 0,01.
// Kanten räknas om varje bildruta efter hur stor saken är i bild, så den blir rätt både i närbild och långt bort.
//   kant.lagg(g)                  en sak (g = gruppen eller bilden); returnerar elementet som fick filtret
//   kant.lagg(g, { andel: 0.01 }) en sak utan inbakad kant
//   kant.lagg(g, { bas: 1 })     en tunnare grundkant (px i bild) än BAS, när den inbakade kanten redan räcker (039:s kanin)
//   kant.lagg(g, { rensa: 4 })    tar bort lösa kritsmulor (mindre än ca 2 × rensa, i sakens egna enheter) runt en bild
//                                 innan kanten läggs, både i kanten och i bilden; bilden själv ändras inte
//   kant.lagg(g, { ton: '#8FB0CC' }) en tonad linje (sakens egen färg, mörkare) mellan saken och den vita kanten, 4 px i bild;
//                                 { tonUt: true } lägger den utanför den vita kanten. För ljusa saker på ljust papper.
// Alla kit.figur får kanten av sig själva ({ kant: false } stänger av). kit.kor räknar om kanterna efter varje render.
(() => {
const NS = 'http://www.w3.org/2000/svg';
const BAS = 3, ANDEL = 0.01;     // px i en 1920 bred bild
const VAG = 0.05, KORN = 0.35;   // kantens vågighet och kritkorn, per px i bild
const lista = [];
let nr = 0;

function lagg(g, { andel = 0, rensa = 0, bas = BAS, ton, tonUt = false, tonPx = 4 } = {}) {
  if (!g) return g;
  if (g.getAttribute('filter')) {   // har redan ett filter (t.ex. ljusare vinge): kanten läggs på en grupp runt om
    const w = document.createElementNS(NS, 'g');
    g.replaceWith(w); w.append(g); g = w;
  }
  const defs = g.ownerSVGElement.querySelector('defs'), id = `kant-${nr++}`;
  defs.insertAdjacentHTML('beforeend', `
    <filter id="${id}" x="-0.1" y="-0.1" width="1.2" height="1.2" color-interpolation-filters="sRGB">
      ${rensa ? `<feMorphology in="SourceAlpha" operator="erode" radius="${rensa}" result="er"/>
      <feMorphology in="er" operator="dilate" radius="${rensa}" result="ren"/>
      <feComposite in="SourceGraphic" in2="ren" operator="in" result="kalla"/>` : ''}
      <feMorphology in="${rensa ? 'ren' : 'SourceAlpha'}" operator="dilate" radius="3" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="${7 + nr % 5}" result="b"/>
      <feDisplacementMap in="d" in2="b" scale="1" xChannelSelector="R" yChannelSelector="G" result="dd"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="1" seed="2" result="k"/>
      <feColorMatrix in="k" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -0.9 1.45" result="kk"/>
      <feComposite in="kk" in2="dd" operator="in" result="vit"/>
      ${ton ? `<feMorphology in="${tonUt ? 'dd' : 'SourceAlpha'}" operator="dilate" radius="1" result="td"/>
      <feFlood flood-color="${ton}"/><feComposite in2="td" operator="in" result="ton"/>` : ''}
      <feMerge>${ton && tonUt ? '<feMergeNode in="ton"/>' : ''}<feMergeNode in="vit"/>${ton && !tonUt ? '<feMergeNode in="ton"/>' : ''}<feMergeNode in="${rensa ? 'kalla' : 'SourceGraphic'}"/></feMerge>
    </filter>`);
  const f = defs.lastElementChild;
  g.setAttribute('filter', `url(#${id})`);
  lista.push({ g, f, andel, bas, tonUt, tonPx: ton ? tonPx : 0, tm: f.querySelector('feMorphology[result="td"]'), m: f.querySelector('feMorphology[result="d"]'), t: f.querySelectorAll('feTurbulence'), dm: f.querySelector('feDisplacementMap'), r: 0, s: 0 });
  return g;
}

// efter varje render: kantens bredd i sakens egna enheter, så att den blir BAS + andel × höjden i bild
function uppdatera() {
  for (const k of lista) {
    if (!k.g.isConnected) continue;
    // kanten mäts i en bild vars långsida är 1920 (liggande 1920×1080 och stående 1080×1920 Shorts, --snabb i halv storlek)
    const ruta = k.g.ownerSVGElement.getBoundingClientRect(), px = 1920 / (Math.max(ruta.width, ruta.height) || innerWidth);
    const c = k.g.getScreenCTM();
    if (!c) continue;
    const s = Math.hypot(c.a, c.b) * px;   // px i bild per enhet
    if (!s) continue;
    let bb;
    try { bb = k.g.getBBox(); } catch { continue; }
    if (!bb.width || !bb.height) continue;
    const r = k.bas + k.andel * bb.height * s + (k.tonUt ? 0 : k.tonPx);   // linjen innanför äter annars av det vita
    const inne = k.ruta && bb.x >= k.ruta[0] && bb.y >= k.ruta[1] && bb.x + bb.width <= k.ruta[2] && bb.y + bb.height <= k.ruta[3];   // en sak som flyttar sig utan att ändra storlek (092:s korg) måste också få rutan större
    if (inne && Math.abs(r - k.r) < 0.05 && Math.abs(s - k.s) < 0.01 * s && k.bw === bb.width && k.bh === bb.height) continue;
    Object.assign(k, { r, s, bw: bb.width, bh: bb.height });
    const ru = r / s;
    k.m.setAttribute('radius', ru.toFixed(3));
    k.tm?.setAttribute('radius', (k.tonPx / s).toFixed(3));
    k.dm.setAttribute('scale', (0.35 * ru).toFixed(3));
    // Kornet och vågen sätts EN gång (första bildrutan) och ändras aldrig: om baseFrequency följer kamerans zoom ritas hela
    // kornmönstret om i varje bildruta och kanten glittrar/hoppar under åkningar (071, Sanna 2026-12-02: "white rims blinking glitchy").
    if (!k.fast) { k.t[0].setAttribute('baseFrequency', (VAG * s).toFixed(5)); k.t[1].setAttribute('baseFrequency', (KORN * s).toFixed(5)); k.fast = 1; }
    // Filtrets ruta i sakens egna enheter, och den får bara växa: en ruta som följer bboxen flyttar filtrets pixelrutnät
    // varje gång en arm eller ett öra rör sig, och då darrar kanten.
    const p = 1.6 * ru + (4 + k.tonPx) / s, x0 = bb.x - p, y0 = bb.y - p, x1 = bb.x + bb.width + p, y1 = bb.y + bb.height + p;
    if (!k.ruta || x0 < k.ruta[0] || y0 < k.ruta[1] || x1 > k.ruta[2] || y1 > k.ruta[3]) {
      const m = 0.15 * Math.max(bb.width, bb.height);   // lite marginal, så att rutan sällan behöver växa
      k.ruta = k.ruta ? [Math.min(k.ruta[0], x0 - m), Math.min(k.ruta[1], y0 - m), Math.max(k.ruta[2], x1 + m), Math.max(k.ruta[3], y1 + m)] : [x0 - m, y0 - m, x1 + m, y1 + m];
      k.f.setAttribute('filterUnits', 'userSpaceOnUse');
      k.f.setAttribute('x', k.ruta[0].toFixed(1)); k.f.setAttribute('y', k.ruta[1].toFixed(1));
      k.f.setAttribute('width', (k.ruta[2] - k.ruta[0]).toFixed(1)); k.f.setAttribute('height', (k.ruta[3] - k.ruta[1]).toFixed(1));
    }
  }
}

if (window.kit?.figur) {   // utan kit.js (t.ex. godnattsagorna): scenen anropar kant.uppdatera() själv efter varje bildruta
  const figur0 = kit.figur, kor0 = kit.kor;
  kit.figur = async (slug, opt = {}) => { const f = await figur0(slug, opt); if (opt.kant !== false) lagg(f.g); return f; };
  kit.kor = (render, DURATION, opt) => kor0(t => { const v = render(t); uppdatera(); return v; }, DURATION, opt);
}
window.kant = { lagg, uppdatera, BAS, ANDEL };
})();
