// Nya stilen (Sanna 2026-12-23: "use the updates to elks to all other characters"): älgens knän, fötter, handleder, kritskugga, sovställning,
// sneda bryn och mun, och de åtta rörelserna med personlighet, på ALLA v2-figurer. Ett skal runt den gamla riggen: uttryck.html läses som förut
// och ändras aldrig, så gamla scener ser likadana ut. Kräver blinka.js och produktion/youtube/shorts/godnatt/v2-rigg.js före.
//   const K = await v2riggNy('kaninen-kanel')      i stället för v2rigg(…); sedan samma API (figur, rita, blanda, ROR …)
//   K.ROR.gladhopp | klurig | skeptisk | overraskad | mallig | fnissar | suckar | busig (t) → [f, p], och uttrycken i K.UTTRYCK
// Mjuka öron och svansar (Sanna 2026-12-23, nät som taxens): figurer med mjuk i nystil.json böjs i öronen och svansen, spetsen efter roten. Alla K.ROR har det redan.
//   En egen rörelse lage(t) → [f, p] i en scen: K.rita(g, ...K.mjukt(lage)(t)). Utan det är de stela som förut.
// I Kritans bok och andra scener som gör om figuren till en bild (popupbok, figurKort): await v2riggNy(mapp, { bok: true }), se BOK nedan. Utan det är allt som förut.
//   K.ledVrid(fig, 'arm-l', { hand: grader }) efter K.rita böjer en led för hand (handleden mot ett skaft), K.ledPunkt('arm-l', { hand: grader }, [x, y]) ger var tassen hamnar
// Talen per figur (knä, ankel, handled, skuggans styrka): assets/karaktarer/nystil.json, görs med verktyg/nystil-bygg.py.
async function v2riggNy(mapp, { bok = false } = {}) {
  const K = await v2rigg(mapp), NY = (await (await fetch('/assets/karaktarer/nystil.json')).json())[mapp];
  if (!NY) throw new Error(`${mapp} finns inte i nystil.json (kör verktyg/nystil-bygg.py ${mapp})`);
  for (const [k, v] of Object.entries(NY.egna || {})) NY[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...NY[k], ...v } : v;   // figurens handinställda tal vinner över de uppmätta
  const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : a + (b - a) * k, kl = (a, b, x) => Math.max(a, Math.min(b, x)), mjuk = k => k * k * (3 - 2 * k);
  const puls = (u, a, b) => Math.sin(Math.PI * kl(0, 1, (u - a) / (b - a))), P = o => ({ ...K.POSE0, ...o }), SVG = 'http://www.w3.org/2000/svg';

  // Kroppsrörelser och saker i handen för en rigg som saknar dem (kropp: { hand: HAND, lagga, satta } i nystil.json, bara grisen): motorn körs en gång till med
  // figurens egna tal, och det som andra riggar gör sist i rita() görs här
  let kropp = null;
  if (NY.kropp && !K.HAND) { K.HAND = { ...NY.kropp.hand }; K.RORELSE = Object.assign(K.RORELSE || {}, { lagga: NY.kropp.lagga, satta: NY.kropp.satta });
    for (const [n, v] of Object.entries({ ligg: 0, golv: [0, 0], hall: [0, 0], rack: [0, 0], sakV: 0, sakGrepp: 0, sakLager: 1, sakFri: [512, K.FOTTER, 0], sakMun: 0, sakBett: 0, sakPa: 0 })) K.POSE0[n] ??= v;
    const DEL = ['sattaSig', 'laggaSig', 'plockaDel', 'sakIn', 'sakBild', 'sakKod', 'sakFramVag', 'ataDel', 'kroppTal', 'ARMROR', 'STUNDER'];
    const M = new Function('K', `${await (await fetch('/verktyg/rigg-motor.js')).text()}\nconst { figur, rita, blanda, blandaPose, param, UTTRYCK, NEUTRAL, POSER, POSE0, ROR, RIGG, FOTTER, RORELSE, HAND, blinka } = K;
      return { ${DEL.join(', ')}, kroppRita, sakRita, sattaSlinga, laggaSlinga, plockaSlinga };`)(K);
    DEL.forEach(n => { K[n] = M[n]; }); kropp = (fig, f, p) => { M.kroppRita(fig, f, p); M.sakRita(fig, p); };
    Object.assign(K.ROR, { satta: t => M.sattaSlinga(t), lagga: t => M.laggaSlinga(t), laggaVila: t => M.laggaSlinga(t, false), plocka: t => M.plockaSlinga(t, { fri: [170, K.FOTTER, 0], boj: K.HAND.golv }) }); }

  // ---- Lederna ---- delen är delad i 1 px band tvärs över genom ledens zon, och vinkeln växer band för band, så att konturen löper utan skarv (som älgen)
  const LED = {};
  for (const s of ['l', 'r']) {
    if (NY['leg-' + s]) LED['leg-' + s] = { p: [K.RIGG['leg-' + s][0], 0], v: 0, zon: { kna: NY['leg-' + s].kna, ankel: NY['leg-' + s].ankel } };
    if (NY['arm-' + s]) LED['arm-' + s] = { p: K.RIGG['arm-' + s], v: NY['arm-' + s].v, zon: { hand: NY['arm-' + s].hand } }; }
  for (const L of Object.values(LED)) { const z = Object.values(L.zon).flat(), a = Math.min(...z); L.s = Array.from({ length: Math.max(...z) - a + 1 }, (_, i) => a + i); }
  const ledIn = (fig, n, id) => { const L = LED[n];
    fig.querySelector('defs.nystil').insertAdjacentHTML('beforeend', [...L.s, 0].map((_, i) => { const a = i ? L.s[i - 1] : -3000, b = i < L.s.length ? L.s[i] + 1.5 : 3000;
      return `<clipPath id="${id}-${n}-${i}"><rect x="-1500" y="${a}" width="3000" height="${b - a}"/></clipPath>`; }).join(''));
    fig.querySelectorAll(`image.${n}, image.${n}2`).forEach(im => { const g = document.createElementNS(SVG, 'g');
      for (const a of [...im.attributes]) if (!['href', 'width', 'height'].includes(a.name)) g.setAttribute(a.name, a.value);
      const mitt = `transform="rotate(${-L.v}) translate(${-L.p[0]} ${-L.p[1]})"`; let bild = `<image href="${im.getAttribute('href')}" width="1024" height="1024" ${mitt}/>`;
      // BOK: boken bakar in varje bild som data i SVG:n. En egen bild per band blir hundratals MB per bildruta, så banden pekar på en bild i defs
      if (bok) { const bid = `${id}-${n}-b${v2riggNy.bild = (v2riggNy.bild || 0) + 1}`; fig.querySelector('defs.nystil').insertAdjacentHTML('beforeend', `<image id="${bid}" href="${im.getAttribute('href')}" width="1024" height="1024"/>`); bild = `<use href="#${bid}" ${mitt}/>`; }
      g.innerHTML = `<g transform="translate(${L.p[0]} ${L.p[1]}) rotate(${L.v})"><g>${bild}</g><g class="led-${n}" display="none">${[...L.s, 0].map((_, i) => `<g><g clip-path="url(#${id}-${n}-${i})">${bild}</g></g>`).join('')}</g></g>`;
      im.replaceWith(g); }); };
  const ledVrid = (fig, n, v) => { const L = LED[n]; if (!L) return; const rak = Object.values(v).every(g => Math.abs(g) < 0.05), M = [];
    if (!rak) { let x = 0, y = L.s[0]; M.push('translate(0 0)');
      const vid = s => { let a = 0; for (const [k, [fran, till]] of Object.entries(L.zon)) { const u = kl(0, 1, (s - fran) / (till - fran)); a += (v[k] || 0) * Math.PI / 180 * (0.7 * u + 0.3 * mjuk(u)); } return a; };
      L.s.forEach((s, i) => { const a = vid(i < L.s.length - 1 ? s + 0.5 : s), c = Math.cos(a), d = Math.sin(a); M.push(`matrix(${[c, d, -d, c, x + d * s, y - c * s].map(q => q.toFixed(5)).join(' ')})`); x -= d; y += c; }); }
    fig.querySelectorAll('.led-' + n).forEach(g => { g.setAttribute('display', rak ? 'none' : 'inline'); g.previousElementSibling.setAttribute('display', rak ? 'inline' : 'none'); M.forEach((m, i) => g.children[i].setAttribute('transform', m)); }); };

  // Var en punkt i delens 1024-ruta hamnar när leden är böjd (samma band som ledVrid), före delens egen transform
  const ledPunkt = (n, v, [px, py]) => { const L = LED[n], r = L.v * Math.PI / 180, c0 = Math.cos(r), s0 = Math.sin(r), dx = px - L.p[0], dy = py - L.p[1], lx = c0 * dx + s0 * dy, ly = -s0 * dx + c0 * dy;
    let x = 0, y = L.s[0], a = 0; if (ly <= y) return [px, py];
    for (const s of L.s) { a = 0; for (const [k, [f, t]] of Object.entries(L.zon)) { const u = kl(0, 1, (s + 0.5 - f) / (t - f)); a += (v[k] || 0) * Math.PI / 180 * (0.7 * u + 0.3 * mjuk(u)); } if (s + 1 > ly) break; x -= Math.sin(a); y += Math.cos(a); }
    const q = Math.max(0, ly - Math.min(Math.floor(ly), L.s.at(-1) + 1)), X = x + Math.cos(a) * lx - Math.sin(a) * q, Y = y + Math.sin(a) * lx + Math.cos(a) * q; return [L.p[0] + c0 * X - s0 * Y, L.p[1] + s0 * X + c0 * Y]; };

  // ---- Mjuka öron och svansar ---- delen ritas om i ett nät (verktyg/rigg-mesh.js) och böjs i en båge från roten till spetsen. mjuk: { ora: styrka, svans: styrka,
  // sida: 1 öron rakt upp (standard), 0 öron åt sidan, −1 hängande öron, delar: { tail: { rot, spets } } }. rigg-mesh.js läses in i en egen funktion, så att dess namn aldrig krockar med scenens
  const MJ = NY.mjuk, NAT = MJ && new Function('kl', 'mjuk', 'FOTTER', 'RIGG', `${await (v2riggNy.nat ??= fetch('/verktyg/rigg-mesh.js').then(r => r.text()))}\nreturn { meshIn, meshRita };`)(kl, mjuk, K.FOTTER, K.RIGG);
  K.POSE0.bojOra ??= [0, 0]; K.POSE0.bojSvans ??= 0;   // grader: öronen utåt (+) / inåt (−), svansen upp (+) / ner (−)
  const natIn = g => { const nat = { querySelectorAll: s => g.querySelectorAll(s), mesh: [] }, d = {};
    if (MJ.ora) for (const n of ['ear-l', 'ear-r']) if (K.RIGG[n]) d[n] = { typ: 'ora', ...MJ.delar?.[n] }; if (MJ.svans) d.tail = { typ: 'svans', ...MJ.delar?.tail };
    g.klar = NAT.meshIn(nat, d).then(() => { g.nat = nat;
      // BOK: canvasen (öron, svans) försvinner när SVG:n blir en bild. Den ligger kvar i minnet och visas som <image>
      if (bok) g.querySelectorAll('foreignObject').forEach(fo => { const cv = fo.querySelector('canvas'), im = document.createElementNS(SVG, 'image'); for (const a of fo.attributes) im.setAttribute(a.name, a.value);
        im.setAttribute('href', cv.toDataURL()); fo.replaceWith(im); nat.mesh.find(e => e.ctx.canvas === cv).im = im; });
      if (g.senast) rita(g, ...g.senast); }); };

  const figur = (x, y, skala, parent) => { const g = K.figur(x, y, skala, parent), id = 'ny' + (v2riggNy.nr = (v2riggNy.nr || 0) + 1);
    g.querySelectorAll('image').forEach(e => { const h = e.getAttribute('href') || ''; if (h.includes(`/${NY.mapp}/${NY.namn}-`)) e.setAttribute('href', h.replace(`/${NY.mapp}/`, '/cut-krita/')); });
    g.querySelectorAll('[id^="nosinre"] rect').forEach(e => [['x', -1], ['y', -1], ['width', 2], ['height', 2]].forEach(([n, d]) => e.setAttribute(n, +e.getAttribute(n) + d)));   // kaninens nosfläck är två halvor: 1 px överlapp, annars syns en hårfin skarv
    g.insertAdjacentHTML('afterbegin', '<defs class="nystil"></defs>'); Object.keys(LED).forEach(n => ledIn(g, n, id)); if (MJ) natIn(g); return g; };

  // Sitter: fötterna ett steg utåt, så att de aldrig göms helt (Sanna 2026-12-23). benX läggs på här för riggar som saknar det
  const harBenX = 'benX' in K.POSE0; K.POSE0.benX ??= [0, 0];
  // Lekarnas nycklar (verktyg/rigg-lek.js): hand2 höger hand flyttad i px · svansV 0–1 svansen på vänster sida · armMax högsta armhöjden (0 = figurens egen)
  const harHand2 = 'hand2' in K.POSE0, harSvansV = 'svansV' in K.POSE0; K.POSE0.hand2 ??= [0, 0]; K.POSE0.svansV ??= 0; K.POSE0.armMax ??= 0;
  for (const n in NY.poser || {}) K.POSER[n] = { ...K.POSER[n], ...NY.poser[n] };
  K.POSER.sitter = { ...K.POSER.sitter, ...(K.POSER.sitter.benY[0] < -60 ? { ben: [32, 32], benY: [-75, -75], benX: [-25, 25] } : { benX: [-24, 24] }), ...NY.sitter };
  // Sover på sidan (älgens SOVLIGG): ben och knän kurar ihop sig, ansiktet vrids lite mot tittaren, kroppen sjunker mot golvet
  // sov.arm [grader upp, x, y]: den undre armen bakom kroppen, som en kudde under huvudet · sov.pose: det som ändras i sittposen innan den lägger sig (motorns lagga.pose)
  const SOV = { lar: [4, 8], kna: [24, 34], ankel: 12, benY: [4, 6], ansikte: 34, tyngd: [0.04, 0.1], ...NY.sov };
  if (SOV.pose && K.RORELSE) K.RORELSE.lagga = { ...K.RORELSE.lagga, pose: SOV.pose };
  // Lyft arm (arm: { max, in }): höjden över vågrätt bromsas mjukt mot max, och armen glider in så långt att den runda roten göms bakom kroppen.
  // in: [[höjd, px], …] ur figurens egna bilder (minsta förskjutning som gömmer rotens rundning bakom kroppen). Armen är fortfarande bakom kroppen och ett rakt målat stycke
  const ARM = NY.arm, armIn = h => { const T = ARM.in; let i = 1; while (i < T.length - 1 && h > T[i][0]) i++; const [a, x] = T[i - 1], [b, y] = T[i]; return mix(x, y, kl(0, 1, (h - a) / (b - a))); };
  const broms = (A, n, p) => { const h = A + Math.abs(NY['arm-' + n].v) - 90, B0 = (p.armMax || ARM.max) - 18; return h > B0 ? B0 + 18 * Math.tanh((h - B0) / 18) - h : 0; };   // grader som en lyft arm hålls tillbaka
  // gom: [från, till, ramp, in] – figurens GOM i uttryck.html (grisen): armen göms inte bakom kroppen på väg upp, den syns hela vägen
  // vink: true – en rigg som gömmer armen på väg upp och sedan skjuter ut den (GOM och UT) vrider i stället armen kring axeln hela vägen, som när den vinkar
  const rita = (fig, f, p = K.POSE0) => {
    const egenVink = ARM?.vink ? p.vink || 0 : 0;   // en riktig vinkning (posens egen vink) är redan rätt och lämnas i fred
    if (ARM?.vink) p = { ...p, vink: Math.max(p.vink || 0, mjuk(kl(0, 1, (Math.max(f.armar[0] + p.armar[0], f.armar[1] + p.armar[1]) - 14) / 10)) * (1 - (p.bada || 0)) * (1 - (p.gang || 0))),
      armar: p.armar.map((v, i) => p.fram[i] || p.hall?.[i] || p.rack?.[i] || p.borste ? v : v + (1 - (p.vink || 0)) * broms(f.armar[i] + v, i ? 'r' : 'l', p)) };
    fig.senast = [f, p]; K.rita(fig, f, p); if (kropp) kropp(fig, f, p);
    if (fig.nat) NAT.meshRita(fig.nat, { oraBoj: (p.bojOra || [0, 0]).map(v => [v, 0.25]), svansBoj: p.bojSvans || 0 });
    if (fig.nat && bok) fig.nat.mesh.forEach(e => { if (e.im && e.ritad !== e.nyckel) { e.ritad = e.nyckel; e.im.setAttribute('href', e.ctx.canvas.toDataURL()); } });
    const q = s => fig.querySelector(s), r = kl(-1, 1, p.rikt + (fig.riktning || 0)), ligg = p.ligg || 0, benY = p.benY || [0, 0], L = mjuk(kl(0, 1, (Math.abs(ligg) / 90 - 0.45) / 0.55));
    const vinkel = (e, sist) => { const m = [...(e?.getAttribute('transform') || '').matchAll(/rotate\(\s*(-?[\d.e-]+)/g)]; return m.length ? +m[sist ? m.length - 1 : 0][1] : 0; };
    const lutning = vinkel(q('.figuren'), true), sitter = mjuk(kl(0, 1, (p.sank - 8) / 30)), klad = fig.klad ? 0 : 1;   // byxor och stövlar ritas ovanpå raka ben
    const lagt = kl(0, 1, Math.max(Math.abs(ligg) / 20, -benY[0] / 40, -benY[1] / 40));
    // kp: så mycket höften sjunker i en huk. I kvadrat, så att knävinkeln (roten ur kp) växer jämnt i stället för att rycka till
    ['l', 'r'].forEach((n, i) => { const s = i ? -1 : 1, B = NY['leg-' + n], ben = [...fig.querySelectorAll('.leg-' + n)]; if (!B || !ben.length) return;
      const lang = B.fot > 125, mk = lang ? 0.55 : 1, lyfts = !ligg ? kl(0, 1, -benY[i] / 40) * (1 - sitter) * klad * (1 - 0.5 * kl(0, 1, -p.lyft / 40)) : 0;   // långa fötter böjer och vickar mindre, och i luften böjs knäna hälften (lugnare landning)
      const y0 = K.RIGG['leg-' + n][1], KN = (B.kna[0] + B.kna[1]) / 2, LAR = Math.max(12, KN - y0), VAD = Math.max(12, B.ankel[1] - KN), kp = Math.min(3.5, 0.11 * VAD) * (kl(0, 1, -p.strack / 0.11) * (1 - lagt)) ** 2 * klad, D = LAR + VAD - kp;
      const t1 = kp > 0.01 ? Math.acos((LAR ** 2 + D ** 2 - VAD ** 2) / (2 * LAR * D)) * 180 / Math.PI : 0, t2 = kp > 0.01 ? Math.acos((VAD ** 2 + D ** 2 - LAR ** 2) / (2 * VAD * D)) * 180 / Math.PI : 0;
      const g = p.gang > 0 ? -Math.sign(r || 1) : s, extra = s * t1 + g * 12 * mk * lyfts, kna = -s * (t1 + t2) - g * 32 * mk * lyfts, T = ben[0].getAttribute('transform') || '', bas = vinkel(ben[0]);
      const platt = -(bas + extra + kna + lutning), slapp = g * 14 * mk * lyfts, max = lang ? 14 : 32;
      ben.forEach(e => e.setAttribute('transform', `translate(${harBenX ? 0 : (p.benX?.[i] || 0) * (1 - L)} ${kp + SOV.benY[i] * L - (i === +(ligg > 0) ? SOV.lyft || 0 : 0) * puls(Math.abs(ligg) / 90, 0.03, 0.75)}) ${T} rotate(${mix(extra, SOV.lar[i] - bas, L)} ${K.RIGG['leg-' + n].join(' ')})`));
      ledVrid(fig, 'leg-' + n, { kna: mix(kna, SOV.kna[i] * mk, L), ankel: ligg || sitter ? SOV.ankel * L : kl(-max, max, platt * (1 - lyfts) + slapp) * klad });
      // handen vrids lite i handleden: släpar när armen är uppe, följer med i gången. Armen är fortfarande ett rakt målat stycke
      const A = f.armar[i] + p.armar[i], fri = (1 - p.fram[i]) * (1 - (p.bada || 0)) * (1 - (p.gang || 0)) * (1 - L);
      if (ARM && fri > 0 && !p.borste && !p.hall?.[i] && !p.rack?.[i]) { const h = A + Math.abs(NY['arm-' + n].v) - 90, fria = fri * (1 - egenVink), h2 = ARM.vink ? h : h + broms(A, n, p), G = ARM.gom, ut = G ? G[3] * mjuk(kl(0, 1, (A - G[0]) / G[2])) * mjuk(kl(0, 1, (G[1] - A) / G[2])) * (1 - p.fram[i]) : 0;
        fig.querySelectorAll('.arm-' + n).forEach(e => e.setAttribute('transform', `translate(${s * (armIn(h2) * fria - ut)} 0) ${e.getAttribute('transform')} rotate(${s * (h2 - h) * fria} ${K.RIGG['arm-' + n].join(' ')})`)); }
      if (ARM?.vink && p.bada > 0 && !egenVink && !p.fram[i] && !p.borste && !L) { const u = mjuk(kl(0, 1, (A - 68) / 22)) * (1 - (p.vink || 0)), v = A * Math.PI / 180;   // sträcker sig åt sidan: samma arm som när den jublar, inte lös bredvid kroppen (36 och 20: gamla riggens UT)
        if (u) fig.querySelectorAll('.arm-' + n).forEach(e => e.setAttribute('transform', `translate(${s * u * (36 - 24 * Math.cos(v) + p.bada * armIn(A + Math.abs(NY['arm-' + n].v) - 90))} ${u * (20 - 24 * Math.sin(v))}) ${e.getAttribute('transform')}`)); }
      if (SOV.arm && L && !i) { const [g, x, y] = SOV.arm; fig.querySelectorAll('.arm-l').forEach((e, j) => { e.setAttribute('transform', `translate(${x + 60 * (1 - L)} ${y * L}) rotate(${g * L} ${K.RIGG['arm-l'].join(' ')})`); }); }
      // en fri arm följer inte med in när den andra bär en sak framför magen, och handen som håller syns hel (-fram, inte bara handen)
      if (p.hall?.[1 - i] > 0 && !p.hall[i] && !p.fram[i]) fig.querySelectorAll('.arm-' + n).forEach(e => e.setAttribute('transform', `translate(${-s * (p.klapp || 0)} ${-(p.armY || 0)}) ${e.getAttribute('transform')}`));
      if (i && !harHand2 && (p.hand2[0] || p.hand2[1])) fig.querySelectorAll('.arm-r').forEach(e => e.setAttribute('transform', `translate(${p.hand2.join(' ')}) ${e.getAttribute('transform')}`));
      if (K.HAND?.utanpa && p.hall?.[i] > 0 && p.fram[i] > 0.85 && p.hand > 0.5 && p.hand < 1.5) { const a = [...fig.querySelectorAll(':scope > g > .arm-' + n)]; if (a.length > 2 && a[2].getAttribute('opacity') !== '0') { a[1].setAttribute('opacity', a[2].getAttribute('opacity')); a[2].setAttribute('opacity', 0); } }
      const upp = kl, still = ligg || p.borste || p.hall?.[i] || p.rack?.[i];
      ledVrid(fig, 'arm-' + n, { hand: still ? 0 : p.gang > 0 ? 9 * p.sving : s * (1 - p.fram[i]) * (upp * kl(-18, 18, (A - 90) * 1.4) + (1 - upp) * kl(-10, 14, (A - 6) * 0.7)) }); });
    // Svansen (svans i nystil.json): i gången på sidan den går ifrån, i lekarna där posen vill (svansV). Den glider in bakom kroppen, byter sida gömd och glider ut
    const sv = !harSvansV && NY.svans && q('.tail'); if (sv) { const sg = Math.max(p.svansV, r > 0 ? mjuk(kl(0, 1, ((p.gang || 0) - 0.2) / 0.6)) : 0), inne = (NY.svans.inne || 130) * (1 - Math.abs(2 * sg - 1));
      if (sg > 0) sv.setAttribute('transform', `${sg > 0.5 ? `translate(${2 * (NY.svans.mitt || 512)} 0) scale(-1 1) ` : ''}translate(${-0.86 * inne} ${-0.51 * inne}) ${sv.getAttribute('transform')}`); }
    // Ögat är alltid helt svart eller helt borta (Sanna 2026-11-09 och 2026-12-23): där den gamla riggen tonar mellan öga och båge kläms ögat ihop till ett streck
    // och bågen fälls ut ur det, som hos kaninen
    const alla = c => fig.querySelectorAll(c), kram = (e, k) => e.setAttribute('transform', `${e.getAttribute('transform')} scale(1 ${k})`);
    alla('.oga').forEach((oga, i) => { const o = +(oga.getAttribute('opacity') ?? 1); if (!(o > 0 && o < 1)) return;
      const gl = f.glad?.[i] || 0, so = [f.sov].flat()[Array.isArray(f.sov) ? i : 0] || 0, st = Math.max(gl, so), byt = st >= 0.5, visa = so >= gl ? 'sov' : 'glad';
      oga.setAttribute('opacity', byt ? 0 : 1); if (!byt) kram(oga, 1 - 0.88 * mjuk(st / 0.5));
      [['glad', alla('.glad')[i]], ['sov', alla('.sov, .sovoga')[i]]].forEach(([n, e]) => { if (!e) return; const pa = byt && n === visa; e.setAttribute('opacity', pa ? 1 : 0); if (pa) kram(e, 0.15 + 0.85 * mjuk((st - 0.5) / 0.5)); }); });
    // Ansiktet: brynen lutar var för sig (brynV2) och munnen går att dra på sned (sned px, + = höger mungipa upp)
    if (f.brynV2) fig.querySelectorAll('.bryn').forEach((e, i) => f.brynV2[i] && e.setAttribute('transform', `${e.getAttribute('transform')} rotate(${(i ? 1 : -1) * f.brynV2[i]})`));
    const le = q('.le'); if (f.sned && le) { const d = le.getAttribute('d'), xs = [...d.matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)].map(m => +m[1]), a = Math.min(...xs), b = Math.max(...xs);
      if (b > a) le.setAttribute('d', d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, x, y) => `${x} ${+y - f.sned * (2 * (x - a) / (b - a) - 1)}`)); }
    if (L) { const d = q('.drag'), e = q('.figuren'), y = K.FOTTER - 10, x = 512 + p.x; if (d) d.setAttribute('transform', `${d.getAttribute('transform')} rotate(${SOV.ansikte * L * -Math.sign(ligg)} 512 430)`);
      if (e) e.setAttribute('transform', `translate(${x} ${y}) scale(${1 + SOV.tyngd[0] * L} ${1 - SOV.tyngd[1] * L}) translate(${-x} ${-y}) ${e.getAttribute('transform')}`); } };

  // ---- Uttrycken ---- älgens tal, men munnen i figurens egen storlek och höjd (ur dess förvånad och fnissig)
  const U = K.UTTRYCK, oj = U.forvanad.mun, fn = U.fnissig.mun, stor = (m, k) => [m[0] * k, m[1] * k, m[2], m[3]];
  Object.assign(K.NEUTRAL, { brynV2: [0, 0], sned: 0 });
  const NYA = {
    klurig: { namn: 'klurig', titt: [12, 1], lock: [0.34, 0.34], bryn: 0.9, brynY: [3, -9], brynV2: [-8, 6], kind: 1, le: 0.85, leBred: 0.78, leX: 6, sned: 8, oron: [4, -6] },
    skeptisk: { namn: 'skeptisk', titt: [-7, 1], lock: [0.42, 0.06], bryn: 1, brynY: [12, -17], brynV2: [-18, 6], kind: 0.75, le: -0.1, leBred: 0.55, leX: 5, sned: -7, oron: [12, -3] },
    overraskad: { namn: 'överraskad', ogonS: [1.3, 1.26], bryn: 1, brynY: [-15, -15], kind: 0.7, streck: 0, mun: stor(oj, 1.5), oron: [-13, -13], armar: [22, 22], strack: 1.02 },
    mallig: { namn: 'mallig', glad: [1, 1], bryn: 0.9, brynY: [-6, -6], brynV: 8, kind: 1, le: 1.05, leBred: 1.12, sned: 4, oron: [-7, -7] },
    uttrakad: { namn: 'uttråkad', titt: [7, 3], lock: [0.56, 0.56], bryn: 0.9, brynY: [2, 2], brynV: 10, kind: 0.7, le: -0.2, leBred: 0.6, leX: 4, sned: 4, oron: [18, 18], strack: 0.98 },
    busig: { namn: 'busig', glad: [0, 1], bryn: 0.9, brynY: [-10, 2], kind: 1, streck: 0, mun: stor(fn, 1.8), tungan: [0.85, 0.25, 14], oron: [-6, 6], armar: [16, 16] } };
  for (const n in NYA) U[n] ??= { ...NYA[n], ...NY.uttryck?.[n] };

  // ---- Rörelserna med personlighet ---- (älgens, godkända av Sanna 2026-12-23) Ögonen först, sedan ansiktet, kroppen, öronen och svansen
  const { blanda, blandaPose, param } = K, blinka = K.blinka || (f => f), RM = K.RORELSE || {}, ora = v => RM.oron === false ? [0, 0] : v, sv = v => RM.svans === null ? 0 : v;
  const stund = (T, ut) => (efter, d = 0.3) => mjuk(kl(0, 1, (T - 0.3 - efter) / d)) * (1 - mjuk(kl(0, 1, (T - ut - 0.5 * efter) / 0.45))), tid = T => (a, b) => mjuk(kl(0, 1, (T - a) / (b - a)));
  const UPP = K.POSER.hurra.armar[0], HOPP = [[0.8, 1.1, 250], [2.25, 0.75, 95]], hojd = T => HOPP.reduce((s, [t0, d, h]) => { const l = kl(0, 1, (T - t0) / d); return s + 4 * h * l * (1 - l); }, 0);
  const R = {
    gladhopp: t => { const T = t % 4.8, e = tid(T), luft = HOPP.map(([t0, d]) => { const l = kl(0, 1, (T - t0) / d); return mjuk(kl(0, 1, l / 0.15)) * mjuk(kl(0, 1, (1 - l) / 0.15)); }), L = luft[0] + 0.45 * luft[1];
      const huk = 0.11 * puls(T, 0.35, 0.85) + 0.085 * puls(T, 1.86, 2.3) + 0.05 * puls(T, 2.96, 3.35), fart = hojd(T - 0.03) - hojd(T - 0.13), slap = kl(-12, 12, 0.13 * fart);
      const upp = e(0.8, 1.05) * (1 - e(3.05, 3.35)), jubel = e(0.68, 0.83) * (1 - e(3.95, 4.1)), gung = Math.sin(2 * Math.PI * 1.25 * (T - 3.1)) * e(3.1, 3.3) * (1 - e(3.9, 4.3)), sikt = e(0.05, 0.22) * (1 - e(0.68, 0.8));
      const f = blanda(blanda('neutral', 'glad', e(0.15, 0.4) * (1 - e(4.2, 4.6))), 'jatteglad', jubel);
      return [blinka({ ...f, titt: [0, -9 * sikt] }, t), P({ lyft: -hojd(T), strack: -huk + 0.035 * L * Math.min(1, Math.abs(fart) / 50), bred: 0.7 * huk - 0.02 * L, armar: Array(2).fill(UPP * upp - 14 * puls(T, 0.35, 0.85)),
        ben: [23 * L, 23 * L], benY: [-24 * L, -24 * L], upp: 0.35 * sikt + 0.3 * luft[0], oron: ora([slap, slap]), boj: 2.5 * gung })]; },
    klurig: t => { const T = t % 4.4, k = stund(T, 3.2), o = k(0.6, 0.4), lyft = puls(T, 1.7, 2.05) + puls(T, 2.15, 2.5), f = blanda('neutral', 'klurig', k(0.2));
      return [blinka({ ...f, titt: mix([0, 0], [15, 1], k(0, 0.2)), brynY: [f.brynY[0], f.brynY[1] - 9 * lyft], oron: ora([4 * o, -6 * o]) }, t), P({ boj: 3 * k(0.4, 0.5), luta: k(0.4, 0.5), rikt: 0.4 * k(0.3, 0.45), oron: ora([0, -5 * lyft]), svans: sv(-14 * o + 5 * lyft) })]; },
    skeptisk: t => { const T = t % 4.6, k = stund(T, 3.4), a = k(0.2), o = k(0.6, 0.4), hm = puls(T, 2.0, 2.9), f = blanda('neutral', 'skeptisk', a);
      return [blinka({ ...f, titt: mix([0, 0], [-7 - 3 * hm, 1], k(0, 0.2)), lock: [f.lock[0] + 0.1 * hm * a, f.lock[1]], brynY: [f.brynY[0], f.brynY[1] - 5 * hm], oron: ora([12 * o, -3 * o]) }, t),
        P({ boj: 3.5 * k(0.4, 0.5) - 2 * hm, strack: 0.015 * k(0.4, 0.5), rikt: -0.18 * k(0.3, 0.45), upp: 0.15 * k(0.3, 0.45), skak: [-0.25 * hm, -0.2 * hm], svans: sv(8 * o) })]; },
    overraskad: t => { const T = t % 4.4, e = tid(T), h = puls(T, 0.5, 0.88), steg = puls(T, 3.3, 3.65), o1 = e(0.42, 0.56) * (1 - e(2.1, 2.45)), lugn = e(2.1, 2.45) * (1 - e(3.8, 4.2)), f = blanda(blanda('neutral', 'overraskad', o1), 'glad', lugn), o = e(0.6, 0.8) * (1 - e(2.2, 2.7));
      return [blinka({ ...f, titt: mix([0, 0], [10, 1], e(0.25, 0.4) * (1 - e(2.7, 3.0))), oron: ora(mix(f.oron, [-13, -13], o)) }, t),
        P({ x: -64 * e(0.5, 0.88) * (1 - e(3.3, 3.65)), lyft: -34 * h - 18 * steg, strack: 0.035 * h + 0.02 * o1 - 0.035 * puls(T, 0.84, 1.15) - 0.02 * puls(T, 3.62, 3.9), bred: 0.02 * puls(T, 0.84, 1.15), boj: -3.5 * e(0.5, 0.8) * (1 - e(2.2, 2.8)),
          armar: [14 * o1, 14 * o1], benY: [-14 * h - 8 * steg, -14 * h - 8 * steg], svans: sv(-20 * o) })]; },
    mallig: t => { const T = t % 4.8, k = stund(T, 3.7), b = k(0.4, 0.55), v = Math.sin(Math.PI * (T - 1)) * b, f = blanda('neutral', 'mallig', k(0.2, 0.18));
      return [blinka({ ...f, titt: mix([0, 0], [0, -8], k(0, 0.2)) }, t), { ...blandaPose('neutral', 'stolt', b), strack: 0.06 * b, bred: 0.03 * b, boj: 2.6 * v, oron: ora([-3 * b + 2 * v, -3 * b - 2 * v]), svans: sv(-12 * k(0.6, 0.4)) }]; },
    fnissar: t => { const T = t % 5, e = tid(T), k = stund(T, 4), b = k(0.35, 0.5), kik = e(2.05, 2.2) * (1 - e(2.85, 3)), sk = Math.sin(2 * Math.PI * 3.5 * T) * (puls(T, 0.95, 2.05) + puls(T, 3, 3.95));
      const blyg = { ...blanda('neutral', 'glad', 0.6), kind: 1, lock: [0.18, 0.18] }, f = blanda(blanda('neutral', blyg, k(0.15)), { ...param('fnissig'), mun: NY.mun?.fnissar || stor(fn, 1.6) }, e(0.75, 0.9) * (1 - kik) * (1 - e(3.95, 4.1)));
      return [blinka({ ...f, titt: mix(mix([0, 0], [-9, 9], k(0, 0.2)), [3, -2], kik), oron: [0, 0], luta: 0 }, t), { ...blandaPose('neutral', 'magen', b), boj: -3.5 * b + 1.5 * kik, luta: -b, upp: -0.3 * b * (1 - kik), strack: -0.02 * b + 0.009 * sk, oron: ora([8 * b + 2.5 * sk, 8 * b - 2.5 * sk]) }]; },
    suckar: t => { const T = t % 5.4, k = stund(T, 4.4), e = tid(T), inn = e(1.2, 2) * (1 - e(2.1, 2.6)), ut = e(2.1, 2.7) * (1 - e(4.4, 4.9)), pys = e(2.05, 2.2) * (1 - e(2.95, 3.2)), f = blanda('neutral', 'uttrakad', k(0.2, 0.4));
      return [blinka({ ...f, titt: mix(mix([0, 0], [8, -5], k(0, 0.35)), [7, 6], ut), lock: f.lock.map(v => v + 0.1 * ut), streck: 1 - pys, mun: [oj[0] * 1.1 * pys, oj[1] * 1.1 * pys, 0, oj[3]], oron: [0, 0] }, t),
        P({ strack: 0.035 * inn - 0.05 * ut, bred: 0.012 * inn + 0.02 * ut, boj: 2 * k(0.4, 0.6), upp: 0.15 * inn - 0.4 * ut, armar: [6 * inn - 6 * ut, 6 * inn - 6 * ut], oron: ora([8 * k(0.5) - 6 * inn + 12 * e(2.3, 2.9) * (1 - e(4.5, 5)), 8 * k(0.6) - 6 * inn + 12 * e(2.35, 2.95) * (1 - e(4.55, 5.05))]), svans: sv(14 * e(2.4, 3) * (1 - e(4.5, 5))) })]; },
    busig: t => { const T = t % 4.6, e = tid(T), k = stund(T, 3.5), a = k(0.2, 0.15), v = k(0.4, 0.4) * (1 - 2 * e(1.95, 2.4)), slick = Math.sin(2 * Math.PI * 1.5 * T) * a, f = blanda('neutral', 'busig', a);
      return [{ ...blinka(f, t), titt: mix([0, 0], [0, -3], k(0, 0.18)), ...(f.tungan ? { tungan: [f.tungan[0], -0.25 * v * a, -14 * v + 7 * slick] } : {}), oron: [0, 0] },
        P({ boj: -4 * v, luta: -1.5 * v, skak: [-0.2 * v, -0.15 * v], strack: -0.02 * puls(T, 1.9, 2.45), armar: [10 * a, 10 * a], oron: ora([-7 * v, 7 * v]), svans: sv(10 * Math.sin(4 * Math.PI * T) * k(0.6)) })]; },
  };
  // Ankans kvack håller 40 % glad i 1,3 s i den gamla riggen: ett öga som varken är öppet eller båge. Här är ögonen öppna (kinder och näbb som förut)
  if (K.ROR.kvacka) R.kvacka = t => { const [f, p] = K.ROR.kvacka(t); return [{ ...f, glad: [0, 0] }, p]; };
  const PERSON = [['gladhopp', 4.8], ['klurig', 4.4], ['skeptisk', 4.6], ['overraskad', 4.4], ['mallig', 4.8], ['fnissar', 5], ['suckar', 5.4], ['busig', 4.6]];
  R.personlighet = t => { let T = t % 38, i = 0; while (T >= PERSON[i][1]) T -= PERSON[i++][1]; return R[PERSON[i][0]](T); };
  // Svansen och öronen lever i alla rörelser (älgens medSvans), på figurens eget sätt: svans { vila: [grader, ggr/s], glad: [grader, ggr/s], slap: styrka, max: största utslaget i grader (annars tittar roten fram), inne: så långt in den göms vid sidbytet }, ora { slap: styrka }.
  // Eftersläpet läser kroppens fart 0,04–0,2 s bakåt (öronen 0,08–0,26 s). Gången och dansen har sin egen svans i takt med stegen
  const S = NY.svans, O = NY.ora, lev = fn => (t, ...mer) => { const ut = fn(t, ...mer); if (typeof t !== 'number' || mer.length) return ut; const [f, p] = ut, vaken = 1 - f.sov;
    const lage = u => { const q = fn(Math.max(0, t - u))[1]; return [(q.golv?.[0] || 0) - q.lyft + 300 * q.strack, q.luta + (q.boj || 0)]; }, fart = (u, v) => { const a = lage(u), b = lage(v), d = a[0] - b[0]; return [Math.abs(d) > 250 ? 0 : d, a[1] - b[1]]; };
    const q = { ...p }; if (S) { const [d, v] = fart(0.04, 0.2); q.svans = p.svans + kl(-20, 20, S.slap * (0.15 * d - 1.2 * v)) + vaken * S.vila[0] * Math.sin(2 * Math.PI * S.vila[1] * t) + S.glad[0] * Math.min(...f.glad) * vaken * Math.sin(2 * Math.PI * S.glad[1] * t); if (S.max) q.svans = S.max * Math.tanh(q.svans / S.max); }
    if (O) { const [d, v] = fart(0.08, 0.26), a = kl(-9, 9, 0.07 * O.slap * d), b = kl(-7, 7, 0.9 * O.slap * v); q.oron = [p.oron[0] + a + b, p.oron[1] + a - b]; }
    return [f, q]; };
  const ALLA = { ...K.ROR, ...R }; if (S || O) for (const n in ALLA) if (!['ga', 'dansa', 'personlighet'].includes(n)) ALLA[n] = lev(ALLA[n]); Object.assign(R, S || O ? ALLA : {});
  // Spetsen efter roten: en dämpad fjäder (1,6 Hz, som rigg-mesh.js folj) följer huvudet, och delens egen vridning når spetsen 0,12 s senare. Räknas om ur de senaste
  // 1,6 s av rörelsen varje bild (inget sparas) och jämnas ut över 0,3 s, så att en landning inte ger ett ryck
  const mjukt = fn => !MJ ? fn : (t, ...mer) => { const ut = fn(t, ...mer); if (typeof t !== 'number' || mer.length) return ut;
    const dt = 1 / 50, N = 80, M = 16, tak = (max, x) => max * Math.tanh(x / max), D = 6, w = 2 * Math.PI * 1.6, H = Array.from({ length: N + 2 }, (_, k) => { const [f, p] = fn(Math.max(0, t + (k - N) * dt));
      return { x: p.x + 10 * (p.luta + p.boj), y: p.lyft + p.sank - 600 * ((f.strack ?? 1) - 1 + p.strack), o: [0, 1].map(i => f.oron[i] + p.oron[i]), s: p.svans || 0 }; });
    let u = [0, 0], v = [0, 0], W = 0, o = [0, 0], s = 0;
    for (let k = 1; k <= N; k++) { ['x', 'y'].forEach((n, j) => { const a = kl(-20000, 20000, (H[k + 1][n] - 2 * H[k][n] + H[k - 1][n]) / dt ** 2); v[j] += (-w * w * u[j] - 1.4 * w * v[j] - a) * dt; u[j] += v[j] * dt; });
      if (k > N - M) { const g = Math.sin(Math.PI * (N - k + 0.5) / M), q = H[k], q0 = H[k - D]; W += g;
        o = o.map((e, i) => e + g * (tak(30, 0.6 * u[1] + (i ? 1 : -1) * 0.55 * (MJ.sida ?? 1) * u[0]) - 1.8 * kl(-14, 14, q.o[i] - q0.o[i]))); s += g * (tak(28, -0.6 * u[1]) + 1.8 * kl(-12, 12, q.s - q0.s)); } }
    const [f, p] = ut, still = 1 - kl(0, 1, Math.abs(p.ligg || 0) / 45);   // ligger: allt vilar
    return [f, { ...p, bojOra: o.map(e => (MJ.ora || 0) * still * e / W), bojSvans: (MJ.svans || 0) * still * (s / W + 8 * Math.sin(2.1 * t - 0.8)) }]; };
  if (MJ) for (const n in ALLA) ALLA[n] = mjukt(ALLA[n]);
  const vila = (f, p, t) => { const [g, q] = K.vila(f, p, t); return [g, MJ?.svans ? { ...q, bojSvans: (q.bojSvans || 0) + 8 * MJ.svans * (1 - f.sov) * Math.sin(2.1 * t - 0.8) } : q]; };
  return { ...K, figur, rita, vila, ledVrid, ledPunkt, ROR: ALLA, PERSON, NY, lev: fn => mjukt(S || O ? lev(fn) : fn), mjukt };
}
