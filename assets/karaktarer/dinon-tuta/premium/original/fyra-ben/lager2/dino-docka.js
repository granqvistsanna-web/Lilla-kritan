// dino-docka.js – pappersdockan av den rosa långhalsen (Sannas lager i lager2/), delad av rigg.html, poser.html och avsnitten.
// Laddas som vanligt skript (file:// tillåter inte moduler): <script src="dino-docka.js"></script>, sedan
//   const d = await DinoDocka.ladda('mapp/');      // lagren kropp/huvud/svans/ben-*.png
//   const st = DinoDocka.pose('sitta', t);          // läge vid tiden t (s) i en rörelse, eller DinoDocka.POSER.sitta (still)
//   const st2 = DinoDocka.blanda(a, b, k);          // blandning 0–1 mellan två lägen (alla tal blandas linjärt)
//   const info = d.rita(ctx, st);                   // ritar i lagrens koordinater (1344×756); skala ctx själv
//   info.mun = [x, y], info.munVinkel (rad), info.fot = marklinjens x-mitt – för saker i munnen och skuggan.
// Lagren: kropp (kropp+hals), huvud (tomt ansikte), svans, ben-bort-fram, ben-nara-fram, ben-nara-bak; bortre bakbenet och ansiktet ritas i kod.
// Halsen böjs i kod: den skärs i tunna remsor ovanför HALS.bas som läggs längs en båge (hals > 0 = framåt/nedåt).
// Marken: benen med p = 1 står på marken (glider upp/ner bakom magen, längden räknas fram), och ingen del får gå under sin marklinje
// (hela figuren lyfts då). Så går inget genom marken, hur poserna än blandas.
(function () {
const HULL = {"kropp":[[457,429],[592,250],[769,354],[856,437],[875,498],[874,523],[868,540],[846,564],[824,580],[813,587],[780,600],[753,607],[734,611],[708,614],[651,615],[627,613],[592,607],[555,595],[540,587],[518,573],[497,553],[477,525],[469,507],[464,490],[458,456]],"huvud":[[591,131],[610,198],[611,211],[589,287],[531,308],[501,315],[477,316],[441,314],[421,311],[391,301],[373,291],[363,282],[350,265],[345,254],[341,234],[342,218],[346,205],[390,145],[405,127],[410,123],[426,112],[443,105],[524,79],[539,86]],"svans":[[476,523],[578,393],[579,392],[627,362],[693,343],[699,344],[767,360],[994,441],[1002,448],[1002,459],[998,470],[992,480],[987,488],[977,501],[962,516],[943,533],[938,537],[913,553],[899,560],[873,570],[859,575],[856,576],[754,603],[726,610],[721,611],[710,613],[701,614],[685,615],[656,615],[638,614],[626,613],[607,610],[601,609],[597,608],[579,603],[564,598],[543,589],[537,586],[531,582],[512,568],[500,556],[494,549],[487,540]],"ben-bort-fram":[[487,634],[492,529],[496,514],[497,512],[500,507],[507,498],[512,495],[522,490],[527,488],[534,488],[539,489],[548,491],[554,495],[559,499],[564,504],[572,519],[574,523],[576,531],[577,537],[577,563],[568,622],[565,639],[562,645],[559,650],[557,651],[550,654],[544,656],[533,657],[519,657],[509,656],[501,654],[493,649],[492,648],[490,644],[488,639]],"ben-nara-fram":[[572,652],[573,546],[574,535],[578,523],[582,515],[591,506],[603,500],[611,498],[618,498],[631,500],[634,501],[639,504],[652,517],[657,527],[660,537],[662,554],[663,570],[663,612],[662,623],[661,631],[659,645],[656,655],[652,662],[649,667],[644,670],[636,673],[621,676],[600,676],[587,673],[581,670],[576,666],[575,665],[573,660],[572,655]],"ben-nara-bak":[[735,579],[735,558],[737,541],[738,537],[741,529],[745,519],[761,498],[763,496],[775,488],[779,486],[792,483],[799,483],[805,484],[821,493],[828,500],[831,504],[834,510],[836,515],[838,521],[839,529],[840,539],[833,635],[832,642],[829,650],[827,655],[824,658],[810,665],[803,667],[793,669],[772,669],[755,664],[753,663],[747,658],[745,650]]};
const HALSKANT = [[250,459,595],[260,460,600],[270,460,601],[280,461,597],[290,462,585],[300,462,576],[310,462,585],[320,463,588],[330,463,586],[340,462,578],[350,462,572],[360,462,589],[370,462,591],[380,461,589],[390,460,605],[400,459,605],[410,458,605]];
const MAGE = [[457,436],[465,490],[473,511],[481,525],[489,537],[497,547],[505,555],[513,562],[521,569],[529,575],[537,579],[545,584],[553,588],[561,591],[569,594],[577,596],[585,599],[593,601],[601,603],[609,604],[617,606],[625,607],[633,607],[641,608],[649,608],[657,609],[665,609],[673,609],[681,609],[689,609],[697,609],[705,608],[713,607],[721,607],[729,606],[737,604],[745,603],[753,601],[761,599],[769,597],[777,595],[785,592],[793,589],[801,586],[809,582],[817,578],[825,574],[833,569],[841,564],[849,557],[857,549],[865,539],[873,522]];   // kroppens underkant (6 px in), för benens klippning
const PI = Math.PI, rad = d => d * PI / 180, W = 1344, H = 756;
const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, t) => { t = kl((t - a) / (b - a)); return t * t * (3 - 2 * t); };
const puls = (t, a, b, in_ = 0.35, ut = 0.35) => ss(a, a + in_, t) * (1 - ss(b - ut, b, t));
// ben: vridpunkt gömd bakom magen, len = till sulan, fas i gången, mark = sulans marklinje (bortre benen står längre in i bilden)
const BEN = {
  BF: { lager: 'ben-bort-fram', v: [532, 560], len: 96, fas: 0.5, mark: 657 },
  BB: { kod: { x0: 691, x1: 751, topp: 500, botten: 649, farg: [196, 90, 110] }, v: [721, 566], len: 83, fas: 0.0, mark: 649 },
  NF: { lager: 'ben-nara-fram', v: [617, 560], len: 115, fas: 0.0, mark: 676 },
  NB: { lager: 'ben-nara-bak', v: [787, 560], len: 108, fas: 0.5, mark: 669 } };
const KMIN = -60, KMAX = 62;   // hur långt ett ben kan glida ner (toppen syns aldrig under magen) och upp (helt gömt)
BEN.BB.hull = [[691, 520], [751, 520], [751, 649], [691, 649]];
for (const k in BEN) if (BEN[k].lager) BEN[k].hull = HULL[BEN[k].lager];
const MARK = { kropp: 670, hals: 672, huvud: 674, svans: 668 };
const SVANS = [850, 530], HUVUD = [505, 300], HALS = { bas: 420, topp: 248, bojTopp: 300, x0: 430, x1: 606, sx: 530, steg: 2 };
const OGA = [[401, 175, 10, 14.5], [497, 198, 13, 18]], NOS = [[366, 214], [384, 218]], MUN = [[378, 256], [404, 270], [432, 258]], MUNP = [404, 266];
const T0 = 0.95, BETA = 0.6;
const NOLL = { x: 0, y: 0, rot: 0, pivX: 787, pivY: 560, lyft: 0, hals: 0, huvud: 0, svans: 0, sjunk: 0,
  gang: 0, tempo: 1 / T0, fas: 0, stegL: 34, stegH: 9,
  aNF: 0, aNB: 0, aBF: 0, aBB: 0, kNF: 0, kNB: 0, kBF: 0, kBB: 0, pNF: 1, pNB: 1, pBF: 1, pBB: 1,
  blund: 0, glad: 0, rop: 0, mun: 0, skratt: 0, titt: 0, tittY: 0, kind: 0 };
const L = s => ({ ...NOLL, ...s });
const blanda = (a, b, k) => { const o = {}; for (const n in NOLL) o[n] = (a[n] ?? NOLL[n]) * (1 - k) + (b[n] ?? NOLL[n]) * k; return o; };
// stilla poser (blanda dem, eller använd rörelserna nedan som lägger tid ovanpå)
const POSER = {
  sta: L({}),
  // reser sig på bakbenen: kroppen vrids bakåt kring bakhöften, bakbenen står lodrätt, frambenen hänger fritt, svansen stöder
  tvaBen: L({ rot: 34, pivX: 790, pivY: 575, svans: -8, hals: -12, huvud: -4, pNF: 0, pBF: 0, aNF: 40, aBF: 48, kNF: -45, kBF: -40 }),
  // sitter: baken ner (benen vikta under, gömda), frambenen raka på marken, svansen längs marken
  sitta: L({ rot: 21, pivX: 800, pivY: 600, y: 90, svans: -15, hals: -4, huvud: 2, pNB: 0, pBB: 0, kNB: KMAX, kBB: KMAX, aNB: -10, aBB: -10 }),
  // hukar: kroppen ner, alla ben vikta, halsen framåt och ner, ögonen kikar åt sidan
  huka: L({ y: 48, rot: -3, hals: 38, huvud: -4, titt: -4, tittY: -3 }),
  // ligger: magen på marken, benen gömda under, halsen böjd ner så att huvudet vilar på marken framför
  ligga: L({ y: 70, rot: -8, hals: 110, huvud: 80, svans: 4, pNF: 0, pNB: 0, pBF: 0, pBB: 0, kNF: KMAX, kNB: KMAX, kBF: KMAX, kBB: KMAX }),
  // böjer sig ner så lågt det går: munnen når ca 120 px över marken (en låg buske, en sten). Huvudet tar stopp mot bröstet,
  // så munnen når inte marken med den här halsen; det kräver ett eget hallager (se README-anteckningen i poser.html).
  plocka: L({ y: 40, rot: -20, pivX: 787, pivY: 560, hals: 100, huvud: 48, svans: 4 }),
  hukaHopp: L({ y: 26, rot: -3, hals: 6, huvud: -3 }),
  luft: L({ lyft: 74, rot: 4, hals: -6, huvud: 4, pNF: 0, pNB: 0, pBF: 0, pBB: 0, aNF: 14, aBF: 14, aNB: -16, aBB: -16, kNF: 6, kBF: 6, kNB: 6, kBB: 6 }) };
const blink = (t, tider) => tider.some(b => Math.abs(t - b) < 0.07) ? 1 : 0;
const andas = t => Math.sin(t * 2 * PI / 2.6);
const svansVift = (t, a = 2) => a * Math.sin(t * 2 * PI / 1.9);
// rörelser: läget vid tiden t (s, från rörelsens början). Alla loopar eller står kvar i slutläget.
const RORELSER = {
  sta: t => L({ sjunk: 2 * andas(t), svans: svansVift(t), blund: blink(t % 4.6, [1.0, 3.9]) }),
  ga: t => L({ gang: 1, tempo: 1 / T0, fas: t / T0, sjunk: 1.5 * andas(t), svans: svansVift(t) + 3 * Math.sin(t * 2 * PI / T0), blund: blink(t % 4.6, [2.1]) }),
  // springer: snabbare, längre och högre steg, lugn studs (två per steg) och lite gungning, halsen lite framåt
  springa: t => { const f = t * 1.55; return L({ gang: 1, tempo: 1.55, fas: f, stegL: 52, stegH: 15, y: -3 + 3 * Math.cos(4 * PI * f), rot: 1.5 * Math.sin(2 * PI * f),
    hals: 10, huvud: -2 + 2 * Math.sin(2 * PI * f - 0.6), svans: 6 * Math.sin(2 * PI * f - 1), glad: 0, blund: blink(t % 4.6, [1.5]) }); },
  // hopp (2,6 s): sätter sig ner 0–0,6, trycker ifrån 0,6–0,75, i luften 0,7–1,35, landar mjukt och fjädrar 1,35–2,1
  hoppa: t => { const u = t % 2.6, ner = puls(u, 0.05, 0.8, 0.5, 0.15), luft = kl((u - 0.68) / 0.7), h = Math.sin(PI * luft) * (luft > 0 && luft < 1 ? 1 : 0),
    land = puls(u, 1.32, 2.1, 0.12, 0.6), fri = puls(u, 0.66, 1.38, 0.08, 0.08);
    let s = blanda(POSER.sta, POSER.hukaHopp, Math.max(ner, land * 0.75));
    s = blanda(s, { ...POSER.luft, lyft: 0 }, fri); s.lyft = 74 * h; s.rot += 5 * Math.sin(2 * PI * luft) * h;
    s.glad = puls(u, 0.7, 1.6, 0.15, 0.3); s.svans = -10 * h + 6 * land; s.hals += -8 * h; return s; },
  tvaBen: t => { const k = ss(0, 1.1, t); const s = blanda(POSER.sta, POSER.tvaBen, k);
    s.aNF += 6 * Math.sin(t * 2 * PI / 1.4) * k; s.aBF += 6 * Math.sin(t * 2 * PI / 1.4 + 0.8) * k; s.sjunk = 1.5 * andas(t);
    s.glad = puls(t, 1.3, 2.6, 0.3, 0.3); return s; },
  // plocka upp med munnen (3 s): böjer sig ner 0–1,1, nyper 1,1–1,4, reser sig 1,4–2,4. info.sak (0–1) = saken sitter i munnen.
  plocka: t => { const k = ss(0.1, 1.1, t) * (1 - ss(1.45, 2.5, t)); const s = blanda(POSER.sta, POSER.plocka, k);
    s.mun = puls(t, 0.8, 1.35, 0.2, 0.15); s.sak = t > 1.3 ? 1 : 0; s.titt = -3 * k; s.tittY = 4 * k; s.glad = puls(t, 2.3, 3.2, 0.3, 0.3); return s; },
  // äta (3 s): tuggar (munnen öppnas och stängs 2,4 gånger/s) med små nickar, saken krymper (info.sakKvar)
  ata: t => { const c = Math.max(0, Math.sin(t * 2 * PI * 1.2)); const s = L({ hals: 12 + 3 * c, huvud: -3 * c, mun: 0.75 * c, sjunk: 1.5 * andas(t),
    glad: 0.35, kind: 0.6, sak: t < 2.7 ? 1 : 0, sakKvar: 1 - kl(t / 2.6), svans: svansVift(t) }); return s; },
  // fnissa (2,5 s): glada blundande ögon ^^, öppet leende, små snabba skakningar i huvud och kropp
  fnissa: t => { const k = puls(t, 0, 2.4, 0.25, 0.4), sk = Math.sin(t * 2 * PI * 5.5);
    return L({ glad: k, skratt: 0.8 * k, kind: k, huvud: 4 * k + 2.2 * sk * k, hals: -4 * k + 1.5 * sk * k, sjunk: 1.4 * sk * k, svans: svansVift(t, 6) }); },
  // gömma sig (3 s): hukar ihop 0–0,8, ögonen kikar åt vänster och höger, reser sig inte (blanda ut själv)
  gomma: t => { const k = ss(0, 0.8, t), s = blanda(POSER.sta, POSER.huka, k); 
    s.titt = k * (t < 1.3 ? -5 : t < 2.1 ? -5 + 10 * ss(1.3, 1.6, t) : 5 - 10 * ss(2.1, 2.4, t)); s.tittY = -3 * k; s.sjunk = andas(t);
    s.blund = blink(t, [1.0, 2.7]); return s; },
  sitta: t => { const k = ss(0, 1.2, t); const s = blanda(POSER.sta, POSER.sitta, k); s.sjunk = 1.5 * andas(t); s.svans += svansVift(t);
    s.blund = blink(t, [2.3]); s.glad = 0.25 * k; return s; },
  // sova: lägger sig (0–1,6), blundar (1,2–1,8), andas lugnt (ett andetag var 4:e s). Sovande figurer ligger alltid (LK).
  sova: t => { const k = ss(0, 1.6, t), and = (1 - Math.cos(2 * PI * Math.max(0, t - 1.6) / 4)) / 2;
    const s = blanda(POSER.sitta, POSER.ligga, k); s.blund = ss(1.0, 1.7, t); s.sjunk = 3 * and; s.huvud += 2 * and; return s; } };
const pose = (namn, t = 0) => RORELSER[namn] ? RORELSER[namn](t) : POSER[namn];

// ---- ritning ----
const img = s => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = s; });
const M = () => new DOMMatrix();
const pt = (m, x, y) => { const p = m.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
const lagst = (m, hull) => Math.max(...hull.map(([x, y]) => pt(m, x, y)[1]));
function kodben(c, k) {   // rundad topp, raka sidor, rundad fot med tre ljusa tår, mörk kontur som lagren
  const { x0, x1, topp, botten, farg } = k, w = x1 - x0, r = w / 2, rb = w * 0.28;
  const p = new Path2D(); p.moveTo(x0, topp + r); p.arc(x0 + r, topp + r, r, PI, 0); p.lineTo(x1, botten - rb);
  p.quadraticCurveTo(x1, botten, x1 - rb, botten); p.lineTo(x0 + rb, botten); p.quadraticCurveTo(x0 - 3, botten, x0 - 2, botten - rb); p.closePath();
  const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgb(${farg.map(v => v + 10)})`); g.addColorStop(1, `rgb(${farg.map(v => v - 14)})`);
  c.fillStyle = g; c.fill(p);
  c.save(); c.clip(p); c.fillStyle = 'rgb(250,218,205)'; c.strokeStyle = 'rgb(160,52,74)'; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const tx = x0 + w * (0.25 + i * 0.25); c.beginPath(); c.ellipse(tx, botten, w * 0.1, w * 0.13, 0, PI, 2 * PI); c.fill(); c.stroke(); }
  c.restore(); c.strokeStyle = 'rgb(160,52,74)'; c.lineWidth = 3.2; c.stroke(p);
}
function gangBen(b, st) {   // fotens framsteg (px, + bakåt) och lyft i gången
  if (!st.gang) return [0, 0];
  const p = ((st.fas + b.fas) % 1 + 1) % 1; let dx, ly = 0;
  if (p < BETA) dx = st.stegL * (0.5 - p / BETA);
  else { const q = (p - BETA) / (1 - BETA), e = q * q * (3 - 2 * q); dx = st.stegL * (-0.5 + e); ly = st.stegH * Math.sin(PI * q); }
  return [dx * st.gang, ly * st.gang];
}
// halsens remsor: vinkel och läge längs bågen. u = 0 vid basen, 1 vid huvudet (bojTopp, ovanför går halsen rakt); böjen samlas uppåt (u^1.5) så att skarven mot kroppen syns minst.
function halsBage(hals) {
  const B = rad(hals), Ls = HALS.bas - HALS.bojTopp, n = Math.ceil((HALS.bas - HALS.topp) / HALS.steg), ut = [];
  let x = HALS.sx, y = HALS.bas;
  for (let i = 0; i <= n; i++) { const s = i * HALS.steg, u = Math.min(1, s / Ls), th = B * Math.pow(u, 1.5);
    ut.push({ y0: HALS.bas - s, x, y, th }); x += -Math.sin(th) * HALS.steg; y += -Math.cos(th) * HALS.steg; }
  return ut;
}
const halsM = (bage, y0) => { const i = Math.max(0, Math.min(bage.length - 1, Math.round((HALS.bas - y0) / HALS.steg))), r = bage[i];
  return M().translate(r.x, r.y).rotate(-r.th * 180 / PI).translate(-HALS.sx, -r.y0); };

async function ladda(mapp = '') {
  const B = {};
  for (const n of ['kropp', 'huvud', 'svans', 'ben-bort-fram', 'ben-nara-bak', 'ben-nara-fram']) B[n] = await img(mapp + n + '.png');
  const F = document.createElement('canvas'), R = document.createElement('canvas'), Mk = document.createElement('canvas');
  for (const c of [F, R, Mk]) { c.width = W; c.height = H; }
  // geometri: alla matriser, benens glidning och lyftet ur marken
  function geometri(st) {
    const bage = halsBage(st.hals);
    const bas = lyftY => M().translate(st.x, st.y + lyftY - st.lyft).translate(st.pivX, st.pivY).rotate(st.rot).translate(-st.pivX, -st.pivY);
    const delar = lyftY => {
      const M0 = bas(lyftY), Mb = M0.translate(0, st.sjunk), ben = {};
      for (const k in BEN) {
        const b = BEN[k], [dx, ly] = gangBen(b, st), r = rad(st['a' + k]) - Math.atan2(dx, b.len);
        const [hx, hy] = pt(M0, ...b.v), kPl = b.len - (b.mark - hy) / Math.cos(r);
        const kk = kl(st['k' + k] * (1 - st['p' + k]) + kPl * st['p' + k], KMIN, KMAX) + ly;
        const m = M0.translate(...b.v).rotate((r - rad(st.rot)) * 180 / PI).translate(0, -kk).translate(-b.v[0], -b.v[1]);
        ben[k] = { m, k: kk };
      }
      const Ms = M0.translate(...SVANS).rotate(st.svans).translate(-SVANS[0], -SVANS[1]).translate(0, st.sjunk);
      const Mh = Mb.multiply(halsM(bage, HUVUD[1])).translate(...HUVUD).rotate(st.huvud).translate(-HUVUD[0], -HUVUD[1]);
      const halsPkt = HALSKANT.filter(([y]) => y < HALS.bas).flatMap(([y, a, b]) => { const m = Mb.multiply(halsM(bage, y)); return [pt(m, a, y), pt(m, b, y)]; });
      return { M0, Mb, Ms, Mh, ben, halsPkt };
    };
    let d = delar(0), dyp = -Infinity;
    for (const k in BEN) dyp = Math.max(dyp, lagst(d.ben[k].m, BEN[k].hull) - BEN[k].mark);
    dyp = Math.max(dyp, lagst(d.Mb, HULL.kropp.filter(([x, y]) => !(x < HALS.x1 && y < HALS.bas))) - MARK.kropp,
      lagst(d.Ms, HULL.svans) - MARK.svans, lagst(d.Mh, HULL.huvud) - MARK.huvud, Math.max(...d.halsPkt.map(p => p[1])) - MARK.hals);
    if (dyp > 0.01) d = delar(-dyp);   // lyft ur marken; benen som står räknas om (de når ner igen om de kan)
    return { ...d, bage };
  }
  function ansikte(c, st) {
    const stang = Math.max(st.blund, st.glad);
    for (const [x0, y0, rx, ry] of OGA) {
      const x = x0 + st.titt, y = y0 + st.tittY;
      c.strokeStyle = 'rgb(70,35,40)'; c.lineWidth = 3.4; c.lineCap = 'round';
      if (stang > 0.6) { c.beginPath();
        if (st.glad >= st.blund) { c.moveTo(x0 - rx, y0 + 4); c.quadraticCurveTo(x0, y0 - 11, x0 + rx, y0 + 4); }   // ^^
        else { c.moveTo(x0 - rx, y0 + 3); c.quadraticCurveTo(x0, y0 + 10, x0 + rx, y0 + 3); }   // sover/blinkar
        c.stroke(); continue; }
      const h = ry * (1 - stang * 1.2);
      c.fillStyle = 'rgb(62,34,36)'; c.beginPath(); c.ellipse(x, y + (ry - h) * 0.5, rx, h, 0, 0, 2 * PI); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x + rx * 0.3, y - h * 0.4, rx * 0.32, Math.min(ry * 0.26, h * 0.5), 0, 0, 2 * PI); c.fill();
      c.beginPath(); c.arc(x - rx * 0.25, y + h * 0.3, rx * 0.13, 0, 2 * PI); c.fill();
    }
    if (st.kind > 0.02) { c.fillStyle = `rgba(232,110,130,${0.35 * st.kind})`; for (const [x, y, r] of [[452, 238, 15], [360, 232, 9]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, 0, 2 * PI); c.fill(); } }
    c.fillStyle = 'rgba(150,50,70,0.75)'; for (const [x, y] of NOS) { c.beginPath(); c.ellipse(x, y, 3.6, 2.8, 0.2, 0, 2 * PI); c.fill(); }
    c.strokeStyle = 'rgb(110,40,55)'; c.lineWidth = 3.4; c.lineCap = 'round';
    const mork = 'rgb(120,40,58)';
    if (st.rop > 0.05) { c.fillStyle = mork; c.beginPath(); c.ellipse(405, 266, 6 + 4 * st.rop, 4 + 8 * st.rop, 0, 0, 2 * PI); c.fill(); }
    else if (st.skratt > 0.05) {   // öppet leende: halvmåne med tunga
      const s = st.skratt; c.fillStyle = mork; c.beginPath(); c.moveTo(380, 258); c.quadraticCurveTo(405, 258 - 2 * s, 432, 256);
      c.quadraticCurveTo(408, 258 + 26 * s, 380, 258); c.fill();
      c.fillStyle = 'rgb(225,120,135)'; c.beginPath(); c.ellipse(407, 258 + 12 * s, 9 * s, 4 * s, 0, 0, 2 * PI); c.fill();
      c.beginPath(); c.moveTo(380, 258); c.quadraticCurveTo(405, 258 - 2 * s, 432, 256); c.stroke(); }
    else if (st.mun > 0.05) {   // tuggar / nyper: munnen öppnas lite
      const s = st.mun; c.fillStyle = mork; c.beginPath(); c.ellipse(406, 263, 11, 2 + 7 * s, 0, 0, 2 * PI); c.fill();
      c.beginPath(); c.moveTo(378, 258); c.quadraticCurveTo(396, 262 - 3 * s, 410, 258 - 2 * s); c.stroke(); }
    else { c.beginPath(); c.moveTo(...MUN[0]); c.quadraticCurveTo(...MUN[1], ...MUN[2]); c.stroke(); }
  }
  // Inget gömt får titta fram: benen ritas bara under magens underkant och svansen bara bakom kroppens bakkant
  // (i kroppens ram), så att toppen av ett ben eller svansroten aldrig syns bredvid eller ovanför kroppen när de vrids eller glider.
  const UNDER = new Path2D(); UNDER.moveTo(-600, MAGE[0][1]); for (const [x, y] of MAGE) UNDER.lineTo(x, y);
  UNDER.lineTo(W + 600, MAGE[MAGE.length - 1][1]); UNDER.lineTo(W + 600, H + 900); UNDER.lineTo(-600, H + 900); UNDER.closePath();
  const BAKOM = new Path2D(); BAKOM.rect(836, -600, W, H + 1500);
  const SKUGGA = 'rgba(120,35,55,0.32)';
  function lagg(f, st, g, skugga) {   // alla lager bakifrån; skugga = mjuk skugga från varje lager på lagren under
    const sk = on => { f.shadowColor = on && skugga ? SKUGGA : 'transparent'; f.shadowBlur = 9; f.shadowOffsetX = -2; f.shadowOffsetY = 3; };
    const med = (m, fn, klipp) => { f.save(); if (klipp) { f.setTransform(g.Mb); f.clip(klipp); } f.setTransform(m); fn(); f.restore(); };
    sk(false); med(g.Ms, () => f.drawImage(B.svans, 0, 0), BAKOM);
    med(g.ben.BF.m, () => f.drawImage(B['ben-bort-fram'], 0, 0), UNDER); med(g.ben.BB.m, () => kodben(f, BEN.BB.kod), UNDER);
    sk(true); med(g.ben.NF.m, () => f.drawImage(B['ben-nara-fram'], 0, 0), UNDER); med(g.ben.NB.m, () => f.drawImage(B['ben-nara-bak'], 0, 0), UNDER);
    // kroppen utan halsen ovanför basen
    med(g.Mb, () => { const p = new Path2D(); p.rect(0, 0, W, H); p.rect(HALS.x0, 0, HALS.x1 - HALS.x0, HALS.bas); f.clip(p, 'evenodd'); f.drawImage(B.kropp, 0, 0); });
    // halsens remsor (överlappar 3 px så att inga glipor syns i böjen), ingen skugga mellan remsorna
    sk(false);
    for (const r of g.bage) { 
      med(g.Mb.multiply(M().translate(r.x, r.y).rotate(-r.th * 180 / PI).translate(-HALS.sx, -r.y0)), () =>
        f.drawImage(B.kropp, HALS.x0, r.y0 - HALS.steg - 1.5, HALS.x1 - HALS.x0, HALS.steg + 5 + (r.y0 === HALS.bas ? 3 : 0), HALS.x0, r.y0 - HALS.steg - 1.5, HALS.x1 - HALS.x0, HALS.steg + 5 + (r.y0 === HALS.bas ? 3 : 0))); }
    sk(true); med(g.Mh, () => { f.drawImage(B.huvud, 0, 0); sk(false); ansikte(f, st); });
    sk(false);
  }
  function rita(ctx, st, opt = {}) {
    st = { ...NOLL, ...st }; const g = geometri(st);
    const f = F.getContext('2d'), m = Mk.getContext('2d');
    f.setTransform(1, 0, 0, 1, 0, 0); m.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, W, H); m.clearRect(0, 0, W, H);
    lagg(f, st, g, true); lagg(m, st, g, false);
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'destination-in'; f.drawImage(Mk, 0, 0); f.globalCompositeOperation = 'source-over';
    const r = R.getContext('2d'); r.clearRect(0, 0, W, H); r.globalCompositeOperation = 'source-over';
    for (let a = 0; a < 360; a += 15) r.drawImage(Mk, 8 * Math.cos(rad(a)), 8 * Math.sin(rad(a)));
    r.globalCompositeOperation = 'source-in'; r.fillStyle = '#fcfbf7'; r.fillRect(0, 0, W, H); r.globalCompositeOperation = 'source-over';
    // markskugga under figuren: följer kroppens mitt, mindre och ljusare i luften
    const [kx] = pt(g.M0, 660, 600);
    const luft = kl(st.lyft / 120);
    ctx.save(); if (opt.filter) ctx.filter = opt.filter;
    if (opt.markskugga !== false) { ctx.fillStyle = `rgba(60,90,50,${0.18 * (1 - 0.6 * luft)})`; ctx.beginPath(); ctx.ellipse(kx, 680, 240 * (1 - 0.35 * luft), 12, 0, 0, 2 * PI); ctx.fill(); }
    ctx.shadowColor = 'rgba(40,60,30,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; ctx.drawImage(R, 0, 0); ctx.shadowColor = 'transparent';
    ctx.drawImage(F, 0, 0); ctx.restore();
    const mun = pt(g.Mh, ...MUNP), [ax, ay] = pt(g.Mh, 0, 0), [bx, by] = pt(g.Mh, 1, 0);
    return { mun, munVinkel: Math.atan2(by - ay, bx - ax), kropp: kx, g };
  }
  return { rita, geometri, bilder: B };
}
window.DinoDocka = { ladda, pose, blanda, POSER, RORELSER, NOLL, BEN, puls, ss };
})();
